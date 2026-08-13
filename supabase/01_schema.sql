-- ============================================================================
-- JoJoe Computer Services — 01. Schema
-- Run this first, in the Supabase SQL Editor.
--
-- NOTE: this project uses NO trigger functions. `updated_at` is set explicitly
-- by the application on every update (see lib/supabase/admin-actions.ts).
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Admins
-- Dashboard access is granted by email. Add a row here BEFORE (or after) the
-- person signs up at /login — the check is done on the email in their session.
-- ---------------------------------------------------------------------------
create table if not exists public.admins (
  email      text primary key,
  full_name  text,
  created_at timestamptz not null default now()
);

comment on table public.admins is
  'Emails allowed into /dashboard. Insert your own email here, then create the matching account at /login.';

-- ---------------------------------------------------------------------------
-- Services (repairs & support offering shown on the site)
-- ---------------------------------------------------------------------------
create table if not exists public.services (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  title       text not null,
  description text not null,
  highlights  text[] not null default '{}',
  -- Key into the icon map in lib/icons.ts. Unknown values fall back safely.
  icon        text not null default 'wrench',
  sort_order  integer not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists services_published_sort_idx
  on public.services (published, sort_order);

-- ---------------------------------------------------------------------------
-- Products (shop stock)
-- price is nullable: leave it empty for "Request price".
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  name         text not null,
  summary      text,
  description  text,
  price        numeric(12, 2),
  category     text not null default 'Accessories',
  brand        text,
  condition    text not null default 'New'
                 check (condition in ('New', 'Refurbished', 'Used')),
  image_url    text,
  gallery      text[] not null default '{}',
  specs        jsonb  not null default '{}'::jsonb,
  in_stock     boolean not null default true,
  featured     boolean not null default false,
  published    boolean not null default true,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists products_published_idx on public.products (published);
create index if not exists products_category_idx  on public.products (category);
create index if not exists products_featured_idx  on public.products (featured);

-- ---------------------------------------------------------------------------
-- Projects (completed work / portfolio)
-- ---------------------------------------------------------------------------
create table if not exists public.projects (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null,
  summary      text not null,
  body         text,
  service_type text not null default 'Repair',
  cover_image  text,
  gallery      text[] not null default '{}',
  completed_on date,
  featured     boolean not null default false,
  published    boolean not null default true,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists projects_published_idx on public.projects (published, sort_order);

-- ---------------------------------------------------------------------------
-- Testimonials
-- `is_sample` marks placeholder entries so the site can show a disclaimer.
-- Set it to false once the words are a real, permission-granted quote.
-- ---------------------------------------------------------------------------
create table if not exists public.testimonials (
  id         uuid primary key default gen_random_uuid(),
  quote      text not null,
  name       text not null,
  context    text,
  rating     smallint not null default 5 check (rating between 1 and 5),
  is_sample  boolean not null default true,
  published  boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Enquiries (contact form submissions)
-- ---------------------------------------------------------------------------
create table if not exists public.enquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  phone      text,
  service    text,
  message    text not null,
  status     text not null default 'new'
               check (status in ('new', 'in_progress', 'closed')),
  source     text not null default 'website',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists enquiries_status_idx on public.enquiries (status, created_at desc);

-- ---------------------------------------------------------------------------
-- Orders (shop baskets handed off to WhatsApp)
-- The order is recorded here first, then WhatsApp opens with the same details,
-- so nothing is lost if the customer never sends the message.
-- ---------------------------------------------------------------------------
create table if not exists public.orders (
  id            uuid primary key default gen_random_uuid(),
  reference     text not null unique,
  customer_name text not null,
  phone         text not null,
  note          text,
  items         jsonb not null default '[]'::jsonb,
  total         numeric(12, 2) not null default 0,
  status        text not null default 'new'
                  check (status in ('new', 'confirmed', 'fulfilled', 'cancelled')),
  channel       text not null default 'whatsapp',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists orders_status_idx on public.orders (status, created_at desc);
