-- ==========================================================================
-- ClicknHub leads table
-- Run this in the Supabase SQL editor to set up lead storage.
-- The website inserts leads with the public anon key, protected by an
-- INSERT-only Row Level Security policy so the anon key can create rows but
-- never read, update or delete them.
-- ==========================================================================

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  type text not null default 'consultation',
  full_name text not null,
  company text,
  phone text,
  email text not null,
  service text,
  timeline text,
  budget integer,
  message text,
  source text
);

-- Enable Row Level Security.
alter table public.leads enable row level security;

-- Allow anonymous inserts only (form submissions). No select/update/delete.
drop policy if exists "Allow anonymous inserts" on public.leads;
create policy "Allow anonymous inserts"
  on public.leads
  for insert
  to anon
  with check (true);

-- ==========================================================================
-- After creating the table:
-- 1. Deploy the Edge Function in supabase/functions/lead-notify.
-- 2. Create a Database Webhook (Database > Webhooks) on INSERT of public.leads
--    that calls the lead-notify function. This sends the email notification to
--    info@clicknhub.com and appends a backup row to Google Sheets.
-- ==========================================================================
