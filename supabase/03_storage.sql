-- ============================================================================
-- JoJoe Computer Services — 03. Storage
-- Run this after 02_policies.sql.
--
-- Creates the public "media" bucket used for product photos and project
-- images. You can also create it from Storage → New bucket (name: media,
-- Public: on) — this file just makes it reproducible.
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  10485760, -- 10 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
)
on conflict (id) do update
  set public             = excluded.public,
      file_size_limit    = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Anyone can read the images (they are shown on the public site).
drop policy if exists "media is publicly readable" on storage.objects;
create policy "media is publicly readable"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'media');

-- Only admins can write. Uploads from the dashboard use the secret key and
-- bypass this, but the policy keeps the bucket safe from the public API.
drop policy if exists "admins upload media" on storage.objects;
create policy "admins upload media"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'media'
    and exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  );

drop policy if exists "admins update media" on storage.objects;
create policy "admins update media"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'media'
    and exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  );

drop policy if exists "admins delete media" on storage.objects;
create policy "admins delete media"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'media'
    and exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email'))
  );
