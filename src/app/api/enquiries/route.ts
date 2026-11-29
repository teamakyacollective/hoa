import { type NextRequest, NextResponse } from 'next/server'
import { sanityProjectId } from '@/lib/env'
import { ipOf, rateLimited } from '@/lib/forms'
import { supabaseAdmin } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

const STATUSES = ['new', 'replied', 'closed']

/**
 * Lets signed-in Sanity Studio members read contact messages and newsletter sign-ups.
 * The Studio sends the member's Sanity token; we ask Sanity whether that token belongs to a member of this project.
 */
async function isProjectMember(req: NextRequest) {
  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '').trim()
  if (!token || token.length > 400 || !/^[\w.-]+$/.test(token) || !sanityProjectId) return false
  try {
    const res = await fetch(`https://api.sanity.io/v2021-06-07/projects/${sanityProjectId}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    })
    return res.ok
  } catch {
    return false
  }
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const denied = () => NextResponse.json({ error: 'Please sign in to the Studio again.' }, { status: 401 })
const tooMany = () => NextResponse.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429 })

export async function GET(req: NextRequest) {
  if (rateLimited(`enq:${ipOf(req)}`, 60, 60_000)) return tooMany()
  if (!(await isProjectMember(req))) return denied()
  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ error: 'Supabase is not set up on Vercel yet.' }, { status: 503 })
  const [messages, signups] = await Promise.all([
    db.from('contact_submissions').select('*').order('created_at', { ascending: false }).limit(500),
    db.from('newsletter_signups').select('*').order('created_at', { ascending: false }).limit(2000),
  ])
  if (messages.error || signups.error) {
    console.error('[enquiries] read failed', (messages.error || signups.error)!.message)
    return NextResponse.json({ error: 'Could not load enquiries. Please try again.' }, { status: 500 })
  }
  return NextResponse.json({ messages: messages.data, signups: signups.data }, { headers: { 'Cache-Control': 'no-store' } })
}

export async function PATCH(req: NextRequest) {
  if (rateLimited(`enq:${ipOf(req)}`, 60, 60_000)) return tooMany()
  if (!(await isProjectMember(req))) return denied()
  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ error: 'Supabase is not set up on Vercel yet.' }, { status: 503 })
  const body = (await req.json().catch(() => ({}))) as { id?: string; status?: string }
  if (typeof body.id !== 'string' || !UUID.test(body.id) || !STATUSES.includes(body.status || '')) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  const { error } = await db.from('contact_submissions').update({ status: body.status }).eq('id', body.id)
  if (error) {
    console.error('[enquiries] update failed', error.message)
    return NextResponse.json({ error: 'Could not update. Please try again.' }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
