# House of Aikyaa website

Next.js 15 (App Router, React, TypeScript), Sanity for content and the Journal, Supabase for form data, hosted on Vercel.

## What lives where

| Thing | Where |
| --- | --- |
| Page copy, services, case studies, articles, logos, testimonials, team, properties, events, contact details | Sanity Studio at `/studio` |
| Contact form messages and newsletter sign-ups | Supabase tables `contact_submissions` and `newsletter_signups` |
| Design (layout, colours, fonts) | `src/styles/site.css`, `src/components`, `src/app` |
| Built-in fallback copy (used until Sanity has a value) | `src/content` |

Headlines accept `*stars*` for the italic accent, `~tildes~` for faded grey words and new lines for line breaks.

## One-time setup

1. **Supabase**: create a project, open SQL Editor and run `supabase/migrations/0001_init.sql`.
2. **Vercel**: import this repository, then add the environment variables from `.env.example` under Project Settings > Environment Variables:
   - `NEXT_PUBLIC_SITE_URL` (your live address, no trailing slash)
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = `7m31959u`, `NEXT_PUBLIC_SANITY_DATASET` = `production`
   - `SANITY_REVALIDATE_SECRET` (any long random string)
   - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SHOW_PLACEHOLDERS` = `true` while building, `false` at launch
   - Do **not** add `SANITY_API_WRITE_TOKEN` to Vercel.
3. **Sanity CORS**: sanity.io/manage > API > CORS origins. Add your Vercel address and `http://localhost:3000`, both with "Allow credentials" ticked, so the Studio at `/studio` can sign in.
4. **Sanity webhook** (so edits go live within seconds): sanity.io/manage > API > Webhooks > Create.
   - URL: `https://YOUR-SITE/api/revalidate`
   - Dataset `production`, trigger on create, update and delete, HTTP method POST
   - Secret: the same value as `SANITY_REVALIDATE_SECRET`
   Without the webhook, changes still appear within an hour.
5. **Load the built-in content into Sanity** (on your computer, once):
   ```bash
   npm install
   SANITY_API_WRITE_TOKEN=your-editor-token npm run seed
   ```
   This uploads the placeholder photos and creates the pages, the 9 services and the sample case study and article. Running it again only adds what is missing; `-- --force` overwrites.

## Local development

```bash
cp .env.example .env.local   # fill in what you have
npm install
npm run dev                  # http://localhost:3000, Studio at /studio
```

Leave `NEXT_PUBLIC_SANITY_PROJECT_ID=` empty in `.env.local` to work offline from the built-in content.

## Before launch

- Replace the sample case study and article (marked "Sample", hidden from Google) with real ones, or untick "Sample" on real content.
- Fill in Site settings: email, phone, WhatsApp, address, socials, service area, fee approach, response time.
- Add client logos, testimonials, team, managed properties and upcoming experiences in the Studio.
- Set `NEXT_PUBLIC_SHOW_PLACEHOLDERS=false` on Vercel and redeploy. Sections without real content then hide themselves.

## Scripts

`npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`, `npm run seed`.
