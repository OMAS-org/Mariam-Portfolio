-- ============================================================================
-- Mariam Sayed Portfolio — Initial Supabase Schema & RLS Policies
-- Run in Supabase SQL Editor or via `supabase db push`.
-- Does NOT auto-create an admin user; see docs/final-project/deployment.md
-- for creating the first authorized admin safely.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Admin Users (Server-verified authorization table; no public registration)
-- ----------------------------------------------------------------------------
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('owner', 'admin')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Helper function executed with SECURITY DEFINER so RLS policies can check
-- admin membership without recursive policy evaluation.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
      and is_active = true
  );
$$;

drop policy if exists "Admins can read own admin_users row" on public.admin_users;
create policy "Admins can read own admin_users row"
  on public.admin_users
  for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- ----------------------------------------------------------------------------
-- 2. Shared updated_at trigger
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 3. Portfolio Content (Single-row or keyed JSONB sections)
-- ----------------------------------------------------------------------------
create table if not exists public.portfolio_content (
  section_key text primary key check (section_key in ('hero', 'about', 'skills', 'social_links', 'timeline', 'footer')),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

alter table public.portfolio_content enable row level security;

drop trigger if exists trg_portfolio_content_updated_at on public.portfolio_content;
create trigger trg_portfolio_content_updated_at
  before update on public.portfolio_content
  for each row execute function public.set_updated_at();

drop policy if exists "Public can read portfolio_content" on public.portfolio_content;
create policy "Public can read portfolio_content"
  on public.portfolio_content
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert portfolio_content" on public.portfolio_content;
create policy "Admins can insert portfolio_content"
  on public.portfolio_content
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update portfolio_content" on public.portfolio_content;
create policy "Admins can update portfolio_content"
  on public.portfolio_content
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 4. Projects
-- ----------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null check (char_length(trim(title)) > 0),
  summary text not null default '',
  variant text not null default 'standard' check (variant in ('featured', 'standard', 'archive')),
  category text,
  role text,
  year text,
  stack text[] not null default '{}',
  image_url text,
  image_alt text,
  repository_url text,
  live_demo_url text,
  external_url text,
  download_url text,
  download_label text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_published_order
  on public.projects (is_published, sort_order, created_at desc);

alter table public.projects enable row level security;

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects
  for select
  to anon, authenticated
  using (is_published = true or public.is_admin());

drop policy if exists "Admins can insert projects" on public.projects;
create policy "Admins can insert projects"
  on public.projects
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update projects" on public.projects;
create policy "Admins can update projects"
  on public.projects
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete projects" on public.projects;
create policy "Admins can delete projects"
  on public.projects
  for delete
  to authenticated
  using (public.is_admin());

-- ----------------------------------------------------------------------------
-- 5. Image Framing Configurations (Independent Desktop & Mobile transforms)
-- ----------------------------------------------------------------------------
create table if not exists public.image_framing_configs (
  id uuid primary key default gen_random_uuid(),
  target_key text not null unique,
  image_url text not null,
  frame_width integer not null check (frame_width > 0),
  frame_height integer not null check (frame_height > 0),
  mobile_frame_width integer not null check (mobile_frame_width > 0),
  mobile_frame_height integer not null check (mobile_frame_height > 0),
  desktop_transform jsonb not null default '{"zoom":1,"offsetX":0,"offsetY":0}'::jsonb,
  mobile_transform jsonb not null default '{"zoom":1,"offsetX":0,"offsetY":0}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.image_framing_configs enable row level security;

drop trigger if exists trg_framing_updated_at on public.image_framing_configs;
create trigger trg_framing_updated_at
  before update on public.image_framing_configs
  for each row execute function public.set_updated_at();

drop policy if exists "Public can read framing configs" on public.image_framing_configs;
create policy "Public can read framing configs"
  on public.image_framing_configs
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can manage framing configs" on public.image_framing_configs;
create policy "Admins can manage framing configs"
  on public.image_framing_configs
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 6. Privacy-Conscious Analytics Events & Daily Aggregates
-- ----------------------------------------------------------------------------
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('page_view', 'section_view', 'project_click', 'social_click')),
  path text not null default '/',
  section_id text,
  target_label text,
  project_id uuid references public.projects(id) on delete set null,
  device_type text not null default 'desktop' check (device_type in ('desktop', 'tablet', 'mobile')),
  created_at timestamptz not null default now()
);

create index if not exists idx_analytics_events_created_at
  on public.analytics_events (created_at desc);

create index if not exists idx_analytics_events_type_created
  on public.analytics_events (event_type, created_at desc);

alter table public.analytics_events enable row level security;

-- Ingestion happens through Next.js API route (server-validated) or anon insert
-- without allowing public reads of raw event records.
drop policy if exists "Public can insert analytics events" on public.analytics_events;
create policy "Public can insert analytics events"
  on public.analytics_events
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Only admins can read analytics events" on public.analytics_events;
create policy "Only admins can read analytics events"
  on public.analytics_events
  for select
  to authenticated
  using (public.is_admin());

create or replace view public.analytics_daily_summary as
select
  date_trunc('day', created_at)::date as day,
  count(*) filter (where event_type = 'page_view')::integer as page_views,
  count(*) filter (where event_type = 'section_view')::integer as section_views,
  count(*) filter (where event_type = 'project_click')::integer as project_clicks,
  count(*) filter (where event_type = 'social_click')::integer as social_clicks
from public.analytics_events
group by date_trunc('day', created_at)::date
order by day asc;

-- ----------------------------------------------------------------------------
-- 7. Supabase Storage Bucket ("portfolio-assets")
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-assets',
  'portfolio-assets',
  true,
  10485760,
  array['image/webp', 'image/png', 'image/jpeg', 'image/svg+xml', 'application/pdf']
)
on conflict (id) do nothing;

drop policy if exists "Public can view portfolio-assets" on storage.objects;
create policy "Public can view portfolio-assets"
  on storage.objects
  for select
  to public
  using (bucket_id = 'portfolio-assets');

drop policy if exists "Admins can upload portfolio-assets" on storage.objects;
create policy "Admins can upload portfolio-assets"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'portfolio-assets' and public.is_admin());

drop policy if exists "Admins can update portfolio-assets" on storage.objects;
create policy "Admins can update portfolio-assets"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'portfolio-assets' and public.is_admin())
  with check (bucket_id = 'portfolio-assets' and public.is_admin());

drop policy if exists "Admins can delete portfolio-assets" on storage.objects;
create policy "Admins can delete portfolio-assets"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'portfolio-assets' and public.is_admin());
