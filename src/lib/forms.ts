import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'

export const clean = (v: unknown, max = 500) => (typeof v === 'string' ? v.replace(/\u0000/g, '').trim().slice(0, max) : '')
export const isEmail = (v: string) => v.length <= 200 && /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/.test(v)

/* ---------- Per-instance burst limit (fast first line of defence) ---------- */

const hits = new Map<string, number[]>()
export function rateLimited(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now()
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs)
  list.push(now)
  hits.set(key, list)
  // keep memory bounded on long-lived instances
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k)
  return list.length > limit
}

/** Client IP as set by Vercel's edge (x-real-ip cannot be supplied by the visitor on Vercel). */
export const ipOf = (req: Request) =>
  req.headers.get('x-real-ip')?.trim() || req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'

/* ---------- Request checks shared by the public form endpoints ---------- */

const MAX_BODY = 20_000 // bytes; the largest legitimate form is well under this

/**
 * Rejects cross-site browser posts and oversized bodies, then parses JSON.
 * Returns the parsed body, or an error message with its HTTP status.
 */
export async function readForm(req: Request): Promise<{ body: Record<string, unknown> } | { error: string; status: number }> {
  const origin = req.headers.get('origin')
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host')
  if (origin) {
    let originHost = ''
    try {
      originHost = new URL(origin).host
    } catch {}
    if (!host || originHost !== host) return { error: 'Forbidden.', status: 403 }
  }
  if (!(req.headers.get('content-type') || '').includes('application/json')) return { error: 'Invalid request.', status: 415 }
  const len = Number(req.headers.get('content-length') || 0)
  if (len > MAX_BODY) return { error: 'Message too long.', status: 413 }
  let text = ''
  try {
    text = await req.text()
  } catch {
    return { error: 'Invalid request.', status: 400 }
  }
  if (text.length > MAX_BODY) return { error: 'Message too long.', status: 413 }
  try {
    const body = JSON.parse(text)
    if (!body || typeof body !== 'object' || Array.isArray(body)) return { error: 'Invalid request.', status: 400 }
    return { body: body as Record<string, unknown> }
  } catch {
    return { error: 'Invalid request.', status: 400 }
  }
}

/**
 * Durable limit across all server instances, counted in the database itself:
 * how many rows matching `match` were created in the last `minutes`.
 */
export async function recentCount(db: SupabaseClient, table: string, minutes: number, match: Record<string, string> = {}) {
  const since = new Date(Date.now() - minutes * 60_000).toISOString()
  let q = db.from(table).select('id', { count: 'exact', head: true }).gte('created_at', since)
  for (const [k, v] of Object.entries(match)) q = q.eq(k, v)
  const { count, error } = await q
  if (error) return 0 // never block real people because the check itself failed
  return count ?? 0
}
