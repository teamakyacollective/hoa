import { NextResponse } from 'next/server'
import { clean, ipOf, isEmail, rateLimited } from '@/lib/forms'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  if (clean(body.company)) return NextResponse.json({ ok: true })
  if (rateLimited(ipOf(req), 5)) return NextResponse.json({ error: 'Please try again in a few minutes.' }, { status: 429 })

  const email = clean(body.email, 200).toLowerCase()
  if (!isEmail(email)) return NextResponse.json({ error: 'Please check your email address.' }, { status: 400 })

  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ error: 'Sign-ups open soon. Please check back.' }, { status: 503 })
  const { error } = await db
    .from('newsletter_signups')
    .upsert({ email, source: clean(body.source, 60) || 'site' }, { onConflict: 'email', ignoreDuplicates: true })
  if (error) {
    console.error('[newsletter] insert failed', error.message)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
