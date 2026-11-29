import 'server-only'

export const clean = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

/* A small in-memory rate limit per server instance (blocks rapid repeat posts). */
const hits = new Map<string, number[]>()
export function rateLimited(ip: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs)
  list.push(now)
  hits.set(ip, list)
  return list.length > limit
}

export const ipOf = (req: Request) => req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
