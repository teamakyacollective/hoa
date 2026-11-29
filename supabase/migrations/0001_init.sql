-- House of Aikyaa: tables for the contact form and newsletter.
-- Run once in Supabase > SQL Editor (or with the Supabase CLI).
-- The website writes with the service role key from the server only, so no public policies are needed.

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  city text,
  topic text,
  business text,
  message text not null,
  preferred_contact text,
  source_page text,
  user_agent text,
  status text not null default 'new' check (status in ('new', 'replied', 'closed'))
);

create index if not exists contact_submissions_created_at_idx on public.contact_submissions (created_at desc);

create table if not exists public.newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique,
  source text
);

-- Row level security on, with no policies: the public (anon) key can neither read nor write.
alter table public.contact_submissions enable row level security;
alter table public.newsletter_signups enable row level security;
