-- ============================================
-- MIGRATION 003: CMS MEDIA STORAGE BUCKET
-- Run this in Supabase → SQL Editor
-- ============================================

-- Create public storage bucket for CMS media uploads
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'cms-media',
  'cms-media',
  true,
  10485760, -- 10 MB limit
  array['image/jpeg','image/jpg','image/png','image/webp','image/gif','image/svg+xml']
)
on conflict (id) do nothing;

-- Allow public read of all objects in the bucket
create policy "Public read cms-media"
  on storage.objects for select
  using (bucket_id = 'cms-media');

-- Allow anyone to upload (service role enforced in Next.js action)
create policy "Authenticated upload cms-media"
  on storage.objects for insert
  with check (bucket_id = 'cms-media');

-- Allow delete via service role
create policy "Authenticated delete cms-media"
  on storage.objects for delete
  using (bucket_id = 'cms-media');
