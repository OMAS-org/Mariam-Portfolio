-- ============================================================================
-- Mariam Sayed Portfolio — Phase 1 CMS & Certificates Migration
-- Run after 001_initial_schema.sql in Supabase SQL Editor.
-- ============================================================================

-- 1. Expand portfolio_content section keys to cover all CMS modules
alter table public.portfolio_content
  drop constraint if exists portfolio_content_section_key_check;

alter table public.portfolio_content
  add constraint portfolio_content_section_key_check
  check (
    section_key in (
      'general',
      'intro',
      'hero',
      'about',
      'skills',
      'certificates',
      'social_links',
      'timeline',
      'branding',
      'navigation',
      'seo',
      'footer'
    )
  );

-- 2. Certificates table
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  issuer text not null check (char_length(trim(issuer)) > 0),
  category text not null default 'General',
  issue_date text,
  description text,
  file_url text not null,
  preview_url text,
  verification_url text,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_certificates_published_order
  on public.certificates (is_published, is_featured desc, sort_order, created_at desc);

alter table public.certificates enable row level security;

drop trigger if exists trg_certificates_updated_at on public.certificates;
create trigger trg_certificates_updated_at
  before update on public.certificates
  for each row execute function public.set_updated_at();

drop policy if exists "Public can read published certificates" on public.certificates;
create policy "Public can read published certificates"
  on public.certificates
  for select
  to anon, authenticated
  using (is_published = true or public.is_admin());

drop policy if exists "Admins can insert certificates" on public.certificates;
create policy "Admins can insert certificates"
  on public.certificates
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update certificates" on public.certificates;
create policy "Admins can update certificates"
  on public.certificates
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete certificates" on public.certificates;
create policy "Admins can delete certificates"
  on public.certificates
  for delete
  to authenticated
  using (public.is_admin());

-- 3. Media Library metadata table
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  folder text not null default 'other',
  mime_type text not null,
  size_bytes integer not null default 0,
  storage_path text not null unique,
  public_url text not null,
  created_at timestamptz not null default now()
);

alter table public.media_assets enable row level security;

drop policy if exists "Admins can manage media_assets" on public.media_assets;
create policy "Admins can manage media_assets"
  on public.media_assets
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 4. Add certificate_click event type to analytics_events
alter table public.analytics_events
  drop constraint if exists analytics_events_event_type_check;

alter table public.analytics_events
  add constraint analytics_events_event_type_check
  check (
    event_type in (
      'page_view',
      'section_view',
      'project_click',
      'social_click',
      'certificate_click'
    )
  );

drop view if exists public.analytics_daily_summary;
create view public.analytics_daily_summary as
select
  date_trunc('day', created_at)::date as day,
  count(*) filter (where event_type = 'page_view')::integer as page_views,
  count(*) filter (where event_type = 'section_view')::integer as section_views,
  count(*) filter (where event_type = 'project_click')::integer as project_clicks,
  count(*) filter (where event_type = 'social_click')::integer as social_clicks,
  count(*) filter (where event_type = 'certificate_click')::integer as certificate_clicks
from public.analytics_events
group by date_trunc('day', created_at)::date
order by day asc;
