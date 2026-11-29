-- House of Aikyaa: least-privilege lock-down for the form tables.
-- Run once in Supabase > SQL Editor after 0001_init.sql. Safe to run again.
--
-- How the app uses the database (and nothing else does):
--   * Only the website's server talks to Supabase, with the service_role key (Vercel env var, never sent to browsers).
--   * The public contact form INSERTs into contact_submissions; the newsletter form INSERTs into newsletter_signups
--     (ON CONFLICT DO NOTHING, so a repeat sign-up changes nothing).
--   * The Studio's Enquiries tab (server route, Sanity members only) SELECTs both tables and UPDATEs one column:
--     contact_submissions.status.
--   * There are no user accounts, so no row belongs to a visitor: the anon and authenticated roles get no access at all.
-- The Supabase dashboard (role postgres) keeps full access for exports and deleting records on request.

begin;

-- 1. Row level security on, and forced even for the table owner. service_role bypasses RLS by design.
alter table public.contact_submissions enable row level security;
alter table public.contact_submissions force row level security;
alter table public.newsletter_signups enable row level security;
alter table public.newsletter_signups force row level security;

-- 2. No policies at all: the public API must not reach these tables. Drops any added by hand in the dashboard.
do $$
declare p record;
begin
  for p in
    select policyname, tablename from pg_policies
    where schemaname = 'public' and tablename in ('contact_submissions', 'newsletter_signups')
  loop
    execute format('drop policy if exists %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

-- 3. Table privileges. Supabase grants ALL on new tables to anon and authenticated by default and relies on RLS alone;
--    take those grants away so access is denied twice over, and give the server only what it uses.
revoke all on table public.contact_submissions, public.newsletter_signups from public, anon, authenticated, service_role;
grant select, insert on table public.contact_submissions to service_role;
grant update (status) on table public.contact_submissions to service_role;
grant select, insert on table public.newsletter_signups to service_role;

-- 4. The database checks the same limits the website does, so bad data is refused even if the app is bypassed.
--    NOT VALID = enforced for every new or changed row without failing on any older row.
alter table public.contact_submissions
  drop constraint if exists contact_name_len,
  drop constraint if exists contact_email_fmt,
  drop constraint if exists contact_text_len,
  drop constraint if exists contact_topic_list,
  drop constraint if exists contact_pref_list;
alter table public.contact_submissions
  add constraint contact_name_len check (char_length(name) between 1 and 120) not valid,
  add constraint contact_email_fmt check (char_length(email) <= 200 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$') not valid,
  add constraint contact_text_len check (
    char_length(message) between 1 and 5000
    and char_length(coalesce(phone, '')) <= 40
    and char_length(coalesce(city, '')) <= 120
    and char_length(coalesce(business, '')) <= 200
    and char_length(coalesce(source_page, '')) <= 300
    and char_length(coalesce(user_agent, '')) <= 300
  ) not valid,
  add constraint contact_topic_list check (topic is null or topic in ('', 'idea', 'grow', 'exp', 'prop', 'other')) not valid,
  add constraint contact_pref_list check (preferred_contact is null or preferred_contact in ('Email', 'Phone', 'WhatsApp')) not valid;

alter table public.newsletter_signups
  drop constraint if exists newsletter_email_fmt,
  drop constraint if exists newsletter_source_len;
alter table public.newsletter_signups
  add constraint newsletter_email_fmt check (char_length(email) <= 200 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$') not valid,
  add constraint newsletter_source_len check (source is null or char_length(source) <= 60) not valid;

-- 5. Private by default: tables and functions created later in public are not opened to the public API automatically.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;

commit;
