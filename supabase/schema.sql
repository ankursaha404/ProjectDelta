-- WARNING: historical script. It does not match the current live database. Do not run it there.
-- (public-content-migration.sql also publishes SAMPLE projects that are not real client work.)
-- ProjectDelta database schema
create extension if not exists pgcrypto;

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  service text not null,
  service_slug text not null,
  budget text,
  message text not null,
  status text not null default 'new' check (status in ('new','reviewing','quoted','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text,
  description text,
  category text,
  cover_image text,
  live_url text,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text,
  description text,
  icon text,
  status text not null default 'published' check (status in ('draft','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  author_name text not null,
  author_role text,
  author_company text,
  status text not null default 'draft' check (status in ('draft','published')),
  created_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null default '',
  cover_image text,
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_content (
  id uuid primary key default gen_random_uuid(),
  content_key text not null unique,
  content_value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
alter table public.quote_requests enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_posts enable row level security;
alter table public.site_content enable row level security;

-- Public clients can only read published content. All writes and private inbox
-- access are performed by server routes using the service-role key.
create policy "Published blog posts are public" on public.blog_posts
  for select to anon, authenticated using (status = 'published');
create policy "Published projects are public" on public.projects
  for select to anon, authenticated using (status = 'published');
create policy "Published services are public" on public.services
  for select to anon, authenticated using (status = 'published');
create policy "Published testimonials are public" on public.testimonials
  for select to anon, authenticated using (status = 'published');

-- Set the role claim for the admin user after creating that user in
-- Supabase Authentication > Users. Replace the UUID below.
-- update auth.users
-- set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
-- where id = 'YOUR-AUTH-USER-UUID';
