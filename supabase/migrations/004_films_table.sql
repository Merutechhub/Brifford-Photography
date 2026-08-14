-- ============================================
-- MIGRATION 004: FILMS TABLE
-- Run this in Supabase → SQL Editor
-- ============================================

create table if not exists films (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text not null unique,
  description text,
  poster_url text,
  trailer_url text,
  streaming_url text,
  duration text,
  resolution text default '4K',
  genre text default 'Wedding Film',
  price int default 0,
  download_size text,
  rating numeric(2,1),
  is_published boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table films enable row level security;

-- Public can read published films
drop policy if exists "Public read published films" on films;
create policy "Public read published films"
  on films for select
  using (is_published = true);

-- Admins have full access
drop policy if exists "Admin full access films" on films;
create policy "Admin full access films"
  on films for all
  using (is_admin());
