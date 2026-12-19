-- Run this entire script in Supabase Dashboard > SQL Editor.
create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text not null default '',
  category text not null default 'Other',
  description text not null default '',
  cover_url text,
  pdf_path text not null,
  created_at timestamptz not null default now()
);
alter table public.books enable row level security;

-- Anyone can browse published summaries.
drop policy if exists "Public can read books" on public.books;
create policy "Public can read books" on public.books for select using (true);

-- Only a user whose Supabase app_metadata role is admin can insert/update/delete.
drop policy if exists "Admins can insert books" on public.books;
create policy "Admins can insert books" on public.books for insert
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
drop policy if exists "Admins can update books" on public.books;
create policy "Admins can update books" on public.books for update
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
drop policy if exists "Admins can delete books" on public.books;
create policy "Admins can delete books" on public.books for delete
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Public read bucket for browser-based PDF preview and download.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('summaries', 'summaries', true, 26214400, array['application/pdf'])
on conflict (id) do update set public = true, file_size_limit = 26214400, allowed_mime_types = array['application/pdf'];

drop policy if exists "Anyone can view summary PDFs" on storage.objects;
create policy "Anyone can view summary PDFs" on storage.objects for select
using (bucket_id = 'summaries');

drop policy if exists "Admins can upload summary PDFs" on storage.objects;
create policy "Admins can upload summary PDFs" on storage.objects for insert
with check (bucket_id = 'summaries' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can delete summary PDFs" on storage.objects;
create policy "Admins can delete summary PDFs" on storage.objects for delete
using (bucket_id = 'summaries' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- After creating your account in Authentication > Users, replace the email below
-- and run this statement to grant admin role to your account.
-- update auth.users
-- set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
-- where email = 'YOUR-ADMIN-EMAIL@example.com';
