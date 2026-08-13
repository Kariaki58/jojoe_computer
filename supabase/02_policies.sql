-- ============================================================================
-- JoJoe Computer Services — 02. Row Level Security
-- Run this after 01_schema.sql.
--
-- Design:
--   * The public (anon key, used in the browser) can READ published content
--     and nothing else. There is no public write path anywhere.
--   * All writes go through Next.js Server Actions using the SECRET key, which
--     bypasses RLS. Those actions verify an admin session first.
--   * The admin policies below exist so the same rules apply if you ever work
--     through the Supabase dashboard or a normal authenticated client.
--
-- No trigger functions and no helper functions are used — every admin check is
-- an inline EXISTS against public.admins, matched on the session email.
-- ============================================================================

alter table public.admins       enable row level security;
alter table public.services     enable row level security;
alter table public.products     enable row level security;
alter table public.projects     enable row level security;
alter table public.testimonials enable row level security;
alter table public.enquiries    enable row level security;
alter table public.orders       enable row level security;

-- ---------------------------------------------------------------------------
-- admins — readable only by admins, never writable through the API.
-- Add and remove admins from the SQL editor.
-- ---------------------------------------------------------------------------
drop policy if exists "admins readable by admins" on public.admins;
create policy "admins readable by admins"
  on public.admins for select
  to authenticated
  using (
    exists (
      select 1 from public.admins a
      where a.email = (auth.jwt() ->> 'email')
    )
  );

-- ---------------------------------------------------------------------------
-- Published content — world readable
-- ---------------------------------------------------------------------------
drop policy if exists "services are publicly readable" on public.services;
create policy "services are publicly readable"
  on public.services for select
  to anon, authenticated
  using (published = true);

drop policy if exists "products are publicly readable" on public.products;
create policy "products are publicly readable"
  on public.products for select
  to anon, authenticated
  using (published = true);

drop policy if exists "projects are publicly readable" on public.projects;
create policy "projects are publicly readable"
  on public.projects for select
  to anon, authenticated
  using (published = true);

drop policy if exists "testimonials are publicly readable" on public.testimonials;
create policy "testimonials are publicly readable"
  on public.testimonials for select
  to anon, authenticated
  using (published = true);

-- ---------------------------------------------------------------------------
-- Admin full access to content tables
-- ---------------------------------------------------------------------------
drop policy if exists "admins manage services" on public.services;
create policy "admins manage services"
  on public.services for all
  to authenticated
  using (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  )
  with check (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  );

drop policy if exists "admins manage products" on public.products;
create policy "admins manage products"
  on public.products for all
  to authenticated
  using (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  )
  with check (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  );

drop policy if exists "admins manage projects" on public.projects;
create policy "admins manage projects"
  on public.projects for all
  to authenticated
  using (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  )
  with check (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  );

drop policy if exists "admins manage testimonials" on public.testimonials;
create policy "admins manage testimonials"
  on public.testimonials for all
  to authenticated
  using (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  )
  with check (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  );

-- ---------------------------------------------------------------------------
-- Enquiries and orders — admin read/write only.
-- Customer submissions are inserted server-side with the secret key, so no
-- anon INSERT policy is needed (and deliberately isn't granted: it would let
-- anyone spam the table straight from the browser).
-- ---------------------------------------------------------------------------
drop policy if exists "admins manage enquiries" on public.enquiries;
create policy "admins manage enquiries"
  on public.enquiries for all
  to authenticated
  using (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  )
  with check (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  );

drop policy if exists "admins manage orders" on public.orders;
create policy "admins manage orders"
  on public.orders for all
  to authenticated
  using (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  )
  with check (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  );
