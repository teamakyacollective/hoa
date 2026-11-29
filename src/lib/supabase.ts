import 'server-only'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let client: SupabaseClient | null = null

/** Server-only Supabase client (service role). Returns null until SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set. */
export function supabaseAdmin() {
  const raw = process.env.SUPABASE_URL
  // Accept the project URL with or without extra paths such as /rest/v1/ pasted from the dashboard.
  let url = ''
  try {
    url = raw ? new URL(raw.trim()).origin : ''
  } catch {}
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  client ??= createClient(url, key.trim(), { auth: { persistSession: false, autoRefreshToken: false } })
  return client
}
