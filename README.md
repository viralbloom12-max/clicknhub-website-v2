# ClicknHub Website

A premium, SEO-focused website for ClicknHub, a global digital solutions and
technology agency. Built with Next.js (App Router), TypeScript, Tailwind CSS and
Framer Motion, and deployed as a fully static site to Hostinger.

- Dark-premium design with strategic light sections
- 20+ pages: home, 11 service pages, IT outsourcing, about, our work, insights
  (blog), contact, legal and more
- Server Components by default, static generation everywhere (great for SEO)
- Global consultation popup shared by every call to action
- Supabase lead storage with email + Google Sheets backup (via Edge Function)
- Sanity CMS blog for the SEO team, with static fallback content

---

## Table of contents

1. [Tech stack](#tech-stack)
2. [Local development](#local-development)
3. [Building for production](#building-for-production)
4. [Deploying to Hostinger](#deploying-to-hostinger)
5. [Remaining configuration](#remaining-configuration)
6. [Project structure](#project-structure)
7. [Replacing assets](#replacing-assets)

---

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| CMS (blog) | Sanity |
| Database (leads) | Supabase |
| Email + Sheets | Supabase Edge Function (Resend + Google Sheets) |
| Hosting | Hostinger (static export) |

---

## Local development

Requires **Node.js 22+** (see `.nvmrc`).

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables (optional for first run)
cp .env.example .env.local

# 3. Start the dev server
npm run dev
```

Open http://localhost:3000.

The site runs fully without any environment variables. Until they are set:

- The consultation and contact forms show the success state and log the payload
  to the console (no data is stored).
- The blog shows built-in sample articles.

Useful scripts:

```bash
npm run dev         # start the dev server
npm run build       # production build + static export to /out
npm run lint        # run ESLint
npm run typecheck   # TypeScript type checking
```

---

## Building for production

```bash
npm run build
```

This produces a fully static site in the **`out/`** folder (configured via
`output: "export"` in `next.config.ts`). The `out/` folder is what you upload to
Hostinger. No Node server is required to host it.

---

## Deploying to Hostinger

The site is a static export, so it deploys to any Hostinger plan that serves
static files (Business account recommended).

### Option A: Manual upload (simplest)

1. Run `npm run build` locally.
2. Open **hPanel > Files > File Manager** and go to `public_html`.
3. Delete the default placeholder files in `public_html`.
4. Upload the **contents of the `out/` folder** (not the folder itself) into
   `public_html`. You can zip `out/`, upload the zip, and extract it in place.
5. Visit your domain to confirm the site is live.

### Option B: Deploy via Git / CI (recommended for ongoing updates)

1. Push this repository to GitHub (already set up).
2. Use a GitHub Action or Hostinger's Git deployment to run `npm ci && npm run
   build` and upload `out/` to `public_html` over FTP/SFTP on each push.
3. Store your Hostinger FTP credentials as GitHub Action secrets.

### Important Hostinger notes

- `trailingSlash: true` is enabled so routes map cleanly to folders
  (`/about/` -> `/about/index.html`), which Hostinger serves correctly.
- The custom 404 is exported to `404.html`; Hostinger serves it automatically.
- Point your domain's DNS to Hostinger and enable free SSL in hPanel.

---

## Remaining configuration

Everything below is optional to see the site, but required for full
functionality before launch. All keys go in `.env.local` (and in your host /
CI environment). See `.env.example` for the full list.

### 1. Supabase (lead + contact storage)

1. Create a project at https://supabase.com.
2. In the SQL editor, run `supabase/schema.sql` to create the `leads` table and
   its INSERT-only RLS policy.
3. Copy the project URL and anon key into:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

### 2. Email + Google Sheets backup (Supabase Edge Function)

The static site never handles secrets. Notifications run in a Supabase Edge
Function instead.

1. Install the Supabase CLI and deploy the function:
   ```bash
   supabase functions deploy lead-notify --no-verify-jwt
   ```
2. Set the function secrets:
   ```bash
   supabase secrets set \
     RESEND_API_KEY=your_resend_key \
     LEAD_NOTIFY_TO=info@clicknhub.com \
     GOOGLE_SERVICE_ACCOUNT_JSON='{...}' \
     GOOGLE_SHEETS_ID=your_sheet_id
   ```
   - Get a Resend API key at https://resend.com and verify your sending domain.
   - Create a Google Cloud service account with the Sheets API enabled, share
     the target Google Sheet with the service account email, and paste the JSON.
3. In Supabase, create a **Database Webhook** (Database > Webhooks) that fires on
   `INSERT` into `public.leads` and calls the `lead-notify` function.

Email delivery and the Sheets backup are best-effort and independent, so if one
provider is not configured the other still works. The lead is always stored in
Supabase regardless.

### 3. Sanity CMS (blog / insights)

1. Create a free project at https://sanity.io and note the project ID.
2. Add to `.env.local`:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
3. Run the Studio so the SEO team can write posts:
   ```bash
   npm run studio:dev      # local Studio at http://localhost:3333
   npm run studio:deploy   # hosted Studio at your-project.sanity.studio
   ```
   The Studio schema already supports posts, drafts, categories, tags, featured
   images, authors and SEO metadata (SEO title, meta description, OG image).
4. Because the site is statically exported, **new or edited posts appear after a
   rebuild**. Set up a Sanity webhook to trigger your deploy pipeline (Option B
   above) on publish. Until Sanity is connected, the blog shows built-in sample
   articles automatically.

### 4. Site URL

Set your production URL so canonical, sitemap and Open Graph tags are correct:

```
NEXT_PUBLIC_SITE_URL=https://clicknhub.com
```

---

## Project structure

```
app/                     Routes (App Router). One folder per page.
  services/[slug]/       Data-driven template for all 11 service pages
  insights/[slug]/       Blog post pages (Sanity + static fallback)
  sitemap.ts, robots.ts  SEO files generated at build
components/
  ui/                    Design-system primitives (Button, Modal, fields, ...)
  layout/                Header, MobileNav, Footer, WhatsApp button
  sections/              Page sections (home/, service/, shared/)
  cards/                 Service, Team, Testimonial cards
  forms/                 Consultation + Contact forms
  blog/                  Portable Text renderer
content/                 All site copy and data (typed, no CMS)
  assets.ts              CENTRALIZED asset config (swap assets here)
context/                 Global consultation modal provider
lib/                     seo, schema, supabase, validation, sanity, utils
sanity/                  Sanity Studio schema (post, author, category, ...)
supabase/                leads schema.sql + lead-notify Edge Function
```

---

## Replacing assets

All brand assets (logo, hero video, founder and team photos, client logos,
WhatsApp icon, OG image) are referenced through a single file:

**`content/assets.ts`**

To replace any asset, drop the new file into `public/` and update its path in
that file. Nothing else needs to change. See `public/README.md` for the
recommended files to add before launch (hero poster, default OG image).
