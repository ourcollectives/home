-- Execute once in your own Supabase SQL Editor, after reviewing legal/retention policy.
-- No public read or write policies. Only the trusted Cloudflare server has the service-role key.
create extension if not exists pgcrypto;
create table if not exists public.site_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new' check(status in ('new','qualified','proposal','won','lost','archived')),
  name text not null, email text not null, organization text not null default '',
  phone text not null default '', collective text not null,
  timeline text not null, budget text not null,
  message text not null, source_url text not null default '',
  consent_at timestamptz not null,
  pricing_snapshot jsonb
);
create index if not exists site_leads_created_at_idx on public.site_leads(created_at desc);
create index if not exists site_leads_status_idx on public.site_leads(status,created_at desc);
alter table public.site_leads enable row level security;
revoke all on public.site_leads from anon, authenticated;
-- Service-role is used on the server and bypasses RLS. Do not expose its secret to browsers.
