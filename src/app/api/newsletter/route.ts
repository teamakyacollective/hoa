import { NextResponse } from 'next/server'
import { clean, ipOf, isEmail, rateLimited, readForm, recentCount } from '@/lib/forms'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: Request) {
  const parsed = await readForm(req)
  if ('error' in parsed) return NextResponse.json({ error: parsed.error }, { status: parsed.status })
  const body = parsed.body
  if (clean(body.company)) return NextResponse.json({ ok: true })
  if (rateLimited(ipOf(req), 5)) return NextResponse.json({ error: 'Please try again in a few minutes.' }, { status: 429 })

  const email = clean(body.email, 200).toLowerCase()
  if (!isEmail(email)) return NextResponse.json({ error: 'Please check your email address.' }, { status: 400 })

  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ error: 'Sign-ups open soon. Please check back.' }, { status: 503 })
  // Site-wide flood cap shared by every server instance.
  if ((await recentCount(db, 'newsletter_signups', 10)) >= 60)
    return NextResponse.json({ error: 'Please try again in a few minutes.' }, { status: 429 })
  const source = clean(body.source, 60).replace(/[^\w-]/g, '') || 'site'
  const { error } = await db
    .from('newsletter_signups')
    .upsert({ email, source }, { onConflict: 'email', ignoreDuplicates: true })
  if (error) {
    console.error('[newsletter] insert failed', error.message)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
