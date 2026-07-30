-- ============================================
-- BRIFFORD PHOTOGRAPHY — SUPABASE SCHEMA
-- Run this in Supabase → SQL Editor
-- ============================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- PROFILES (extends auth.users)
-- ============================================
create table if not exists profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text,
  role text not null default 'viewer' check (role in ('admin', 'viewer')),
  avatar_url text,
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================
-- SITE SETTINGS
-- ============================================
create table if not exists site_settings (
  key text primary key,
  value text,
  updated_at timestamptz default now()
);

-- Seed default settings
insert into site_settings (key, value) values
  ('hero_title', 'Capturing Stories That Last Forever'),
  ('hero_subtitle', 'Premium Photography & Film Production in Kenya'),
  ('about_headline', 'We Tell Stories Through Light'),
  ('about_body', 'Brifford Media Company is a premier photography and film production house based in Nairobi, Kenya. With over a decade of experience, we specialize in weddings, corporate events, fashion, and cinematic films.'),
  ('contact_email', 'hello@briffordphotography.com'),
  ('contact_phone', '+254 700 000 000'),
  ('instagram_url', 'https://instagram.com/briffordphotography'),
  ('facebook_url', 'https://facebook.com/briffordphotography'),
  ('youtube_url', 'https://youtube.com/@briffordphotography')
on conflict (key) do nothing;

-- ============================================
-- CATEGORIES
-- ============================================
create table if not exists categories (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text not null unique,
  description text,
  cover_image text,
  cloudinary_id text,
  sort_order int default 0,
  project_count int default 0,
  created_at timestamptz default now()
);

-- ============================================
-- PROJECTS
-- ============================================
create table if not exists projects (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text not null unique,
  category_id uuid references categories(id) on delete set null,
  location text,
  date date,
  story text,
  cover_image text,
  cloudinary_cover_id text,
  is_featured boolean default false,
  is_published boolean default false,
  seo_title text,
  seo_description text,
  equipment_used text[],
  bride_name text,
  groom_name text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- PROJECT IMAGES
-- ============================================
create table if not exists project_images (
  id uuid default uuid_generate_v4() primary key,
  project_id uuid references projects(id) on delete cascade,
  url text not null,
  cloudinary_id text,
  alt_text text,
  sort_order int default 0,
  width int,
  height int,
  created_at timestamptz default now()
);

-- ============================================
-- TESTIMONIALS
-- ============================================
create table if not exists testimonials (
  id uuid default uuid_generate_v4() primary key,
  client_name text not null,
  client_photo text,
  cloudinary_photo_id text,
  role text,
  content text not null,
  rating int default 5 check (rating between 1 and 5),
  project_id uuid references projects(id) on delete set null,
  is_featured boolean default false,
  is_approved boolean default false,
  created_at timestamptz default now()
);

-- ============================================
-- PACKAGES
-- ============================================
create table if not exists packages (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  tier text not null,
  service_type text not null,
  description text,
  hours int,
  photo_count int,
  includes text[],
  price int not null,
  currency text default 'KES',
  is_featured boolean default false,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- ============================================
-- BOOKINGS
-- ============================================
create table if not exists bookings (
  id uuid default uuid_generate_v4() primary key,
  client_name text not null,
  email text not null,
  phone text not null,
  service_type text not null,
  date date,
  time text,
  location text,
  package_id uuid references packages(id) on delete set null,
  status text default 'pending' check (status in ('pending','approved','rejected','completed','cancelled')),
  deposit_status text default 'pending' check (deposit_status in ('pending','paid','refunded')),
  notes text,
  admin_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- CONTACT MESSAGES
-- ============================================
create table if not exists contact_messages (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  is_read boolean default false,
  is_archived boolean default false,
  created_at timestamptz default now()
);

-- ============================================
-- BLOG POSTS
-- ============================================
create table if not exists blog_posts (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text not null unique,
  content text,
  excerpt text,
  cover_image text,
  cloudinary_cover_id text,
  category text,
  tags text[],
  is_published boolean default false,
  seo_title text,
  seo_description text,
  read_time int,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- MOVIES / FILMS
-- ============================================
create table if not exists movies (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text not null unique,
  poster text,
  cloudinary_poster_id text,
  trailer_url text,
  description text,
  duration text,
  resolution text,
  price int,
  genre text,
  rating numeric(3,1),
  download_size text,
  streaming_url text,
  is_published boolean default false,
  created_at timestamptz default now()
);

-- ============================================
-- PRODUCTS
-- ============================================
create table if not exists products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text not null unique,
  description text,
  images text[],
  cloudinary_ids text[],
  price int not null,
  currency text default 'KES',
  category text,
  stock int,
  is_digital boolean default false,
  file_url text,
  is_published boolean default false,
  created_at timestamptz default now()
);

-- ============================================
-- FAQS
-- ============================================
create table if not exists faqs (
  id uuid default uuid_generate_v4() primary key,
  question text not null,
  answer text not null,
  category text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Helper: is the current user an admin?
create or replace function is_admin()
returns boolean language sql security definer
as $$
  select exists (
    select 1 from profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- PROFILES
alter table profiles enable row level security;
create policy "Users can read own profile" on profiles for select using (auth.uid() = id);
create policy "Admins can read all profiles" on profiles for select using (is_admin());

-- CATEGORIES (public read)
alter table categories enable row level security;
create policy "Public read categories" on categories for select using (true);
create policy "Admin full access categories" on categories for all using (is_admin());

-- PROJECTS (published = public)
alter table projects enable row level security;
create policy "Public read published projects" on projects for select using (is_published = true);
create policy "Admin full access projects" on projects for all using (is_admin());

-- PROJECT IMAGES
alter table project_images enable row level security;
create policy "Public read project images" on project_images for select using (true);
create policy "Admin full access project images" on project_images for all using (is_admin());

-- TESTIMONIALS (approved = public)
alter table testimonials enable row level security;
create policy "Public read approved testimonials" on testimonials for select using (is_approved = true);
create policy "Public insert testimonials" on testimonials for insert with check (true);
create policy "Admin full access testimonials" on testimonials for all using (is_admin());

-- PACKAGES (public read)
alter table packages enable row level security;
create policy "Public read packages" on packages for select using (true);
create policy "Admin full access packages" on packages for all using (is_admin());

-- BOOKINGS
alter table bookings enable row level security;
create policy "Public insert bookings" on bookings for insert with check (true);
create policy "Admin full access bookings" on bookings for all using (is_admin());

-- CONTACT MESSAGES
alter table contact_messages enable row level security;
create policy "Public insert contact messages" on contact_messages for insert with check (true);
create policy "Admin full access contact messages" on contact_messages for all using (is_admin());

-- BLOG POSTS (published = public)
alter table blog_posts enable row level security;
create policy "Public read published posts" on blog_posts for select using (is_published = true);
create policy "Admin full access blog posts" on blog_posts for all using (is_admin());

-- MOVIES (published = public)
alter table movies enable row level security;
create policy "Public read published movies" on movies for select using (is_published = true);
create policy "Admin full access movies" on movies for all using (is_admin());

-- PRODUCTS (published = public)
alter table products enable row level security;
create policy "Public read published products" on products for select using (is_published = true);
create policy "Admin full access products" on products for all using (is_admin());

-- FAQS (public read)
alter table faqs enable row level security;
create policy "Public read faqs" on faqs for select using (true);
create policy "Admin full access faqs" on faqs for all using (is_admin());

-- SITE SETTINGS (public read)
alter table site_settings enable row level security;
create policy "Public read site settings" on site_settings for select using (true);
create policy "Admin update site settings" on site_settings for all using (is_admin());

-- ============================================
-- STORAGE BUCKETS
-- Run these separately if the SQL editor doesn't support storage API
-- ============================================
-- insert into storage.buckets (id, name, public) values ('portfolio-images', 'portfolio-images', true);
-- insert into storage.buckets (id, name, public) values ('blog-covers', 'blog-covers', true);
-- insert into storage.buckets (id, name, public) values ('product-assets', 'product-assets', true);
-- insert into storage.buckets (id, name, public) values ('film-posters', 'film-posters', true);
