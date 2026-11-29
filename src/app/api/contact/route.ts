import { NextResponse } from 'next/server'
import { clean, ipOf, isEmail, rateLimited } from '@/lib/forms'
import { supabaseAdmin } from '@/lib/supabase'

const TOPICS = ['idea', 'grow', 'exp', 'prop', 'other', '']
const PREFS = ['Email', 'Phone', 'WhatsApp']

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  // honeypot: real people never fill this hidden field
  if (clean(body.company)) return NextResponse.json({ ok: true })
  if (rateLimited(ipOf(req))) return NextResponse.json({ error: 'Too many messages in a short time. Please try again later.' }, { status: 429 })

  const row = {
    name: clean(body.name, 120),
    email: clean(body.email, 200).toLowerCase(),
    phone: clean(body.phone, 40),
    city: clean(body.city, 120),
    topic: TOPICS.includes(clean(body.topic)) ? clean(body.topic) : 'other',
    business: clean(body.business, 200),
    message: clean(body.message, 5000),
    preferred_contact: PREFS.includes(clean(body.preferred)) ? clean(body.preferred) : 'Email',
    source_page: clean(body.page, 300),
    user_agent: clean(req.headers.get('user-agent'), 300),
  }
  if (!row.name || !row.message) return NextResponse.json({ error: 'Please add your name and a short message.' }, { status: 400 })
  if (!isEmail(row.email)) return NextResponse.json({ error: 'Please check your email address.' }, { status: 400 })

  const db = supabaseAdmin()
  if (!db) {
    console.error('[contact] Supabase is not configured; message not stored', { email: row.email })
    return NextResponse.json({ error: 'Our form is being set up. Please email us directly for now.' }, { status: 503 })
  }
  const { error } = await db.from('contact_submissions').insert(row)
  if (error) {
    console.error('[contact] insert failed', error.message)
    return NextResponse.json({ error: 'Something went wrong. Please try again, or write to us directly.' }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
