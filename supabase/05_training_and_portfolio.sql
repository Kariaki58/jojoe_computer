-- ============================================================================
-- JoJoe Computer Services — 05. Training courses + portfolio fields
-- Run this after 04_seed.sql.
--
-- Adds:
--   * public.courses — the training programmes (full-stack development,
--     online marketing, anything else added later from /dashboard/training)
--   * extra columns on public.projects so completed work can be a website,
--     with a live link, client name and tags — not just a repair job.
--
-- Still no trigger functions: `updated_at` is written by the application.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Courses
-- ---------------------------------------------------------------------------
create table if not exists public.courses (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  title       text not null,
  summary     text not null,
  description text,
  -- What the course covers, one module per array entry.
  outline     text[] not null default '{}',
  -- Free text so it can say "8 weeks", "Weekends, 6 weeks", "Flexible".
  duration    text,
  format      text not null default 'In person'
                check (format in ('In person', 'Online', 'Hybrid')),
  level       text not null default 'Beginner'
                check (level in ('Beginner', 'Intermediate', 'Advanced')),
  -- Leave null to show "Request price" rather than committing to a figure.
  price       numeric(12, 2),
  image_url   text,
  featured    boolean not null default false,
  published   boolean not null default true,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists courses_published_sort_idx
  on public.courses (published, sort_order);

alter table public.courses enable row level security;

drop policy if exists "courses are publicly readable" on public.courses;
create policy "courses are publicly readable"
  on public.courses for select
  to anon, authenticated
  using (published = true);

drop policy if exists "admins manage courses" on public.courses;
create policy "admins manage courses"
  on public.courses for all
  to authenticated
  using (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  )
  with check (
    exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  );

-- ---------------------------------------------------------------------------
-- Portfolio fields on projects
-- ---------------------------------------------------------------------------
alter table public.projects
  add column if not exists project_url text,
  add column if not exists client      text,
  add column if not exists tags        text[] not null default '{}';

comment on column public.projects.project_url is
  'Live URL for websites and web apps. Shown as a "Visit site" button.';

-- ---------------------------------------------------------------------------
-- Seed — PLACEHOLDER COURSES.
-- The outlines below describe what is taught. They deliberately make no claim
-- about certification, job placement, graduate numbers or instructor
-- credentials — add those only if they can be backed up.
-- Edit or replace everything from /dashboard/training.
-- ---------------------------------------------------------------------------
insert into public.courses
  (slug, title, summary, description, outline, duration, format, level, price, featured, sort_order)
values
  (
    'full-stack-web-development',
    'Full-Stack Web Development',
    'Learn to build and deploy complete web applications, from the first line of HTML to a live site.',
    'A practical, project-based course. You build real things as you go rather than only following along, and you finish with work you can show. Bring a laptop; we will help you set it up properly on day one.',
    array[
      'How the web works: browsers, servers, HTTP and hosting',
      'HTML and CSS: structure, layout, and responsive design',
      'JavaScript fundamentals: logic, the DOM, and debugging',
      'React and Next.js: components, state, routing and rendering',
      'TypeScript: safer code and fewer runtime surprises',
      'Databases and APIs: Postgres, Supabase, authentication and access rules',
      'Git and GitHub: version control and working with others',
      'Deployment: taking a project live and keeping it running',
      'Final project: plan, build and ship an application end to end'
    ],
    'Placeholder duration — set your own',
    'Hybrid',
    'Beginner',
    null,
    true,
    10
  ),
  (
    'online-marketing',
    'Online Marketing',
    'Get a business found and followed online — social media, content, search and paid ads that actually convert.',
    'Built around how businesses in Port Harcourt really sell online. You work on a live business account through the course, so what you learn is applied immediately rather than left in a notebook.',
    array[
      'Marketing foundations: audience, offer and positioning',
      'Building a brand presence on Instagram, Facebook and WhatsApp',
      'Content that sells: photos, captions, and a posting rhythm you can keep',
      'WhatsApp Business: catalogues, broadcasts and customer conversations',
      'Search basics: getting found on Google and Google Business Profile',
      'Paid ads: budgets, targeting, and reading the results honestly',
      'Analytics: which numbers matter and which ones are noise',
      'Running a campaign start to finish, then reviewing what worked'
    ],
    'Placeholder duration — set your own',
    'Hybrid',
    'Beginner',
    null,
    true,
    20
  )
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- Seed — one PLACEHOLDER website project, to show how the portfolio fields
-- are used. Replace it from /dashboard/projects.
-- ---------------------------------------------------------------------------
insert into public.projects
  (slug, title, summary, body, service_type, client, project_url, tags, featured, sort_order)
values
  (
    'business-website-build',
    'Business Website Build',
    'Sample project. A responsive website designed, built and deployed for a local business.',
    'Replace this write-up with the real brief: what the client needed, what was built, and what changed for them afterwards.',
    'Website',
    'Sample client',
    null,
    array['Next.js', 'TypeScript', 'Responsive', 'SEO'],
    true,
    5
  )
on conflict (slug) do nothing;
