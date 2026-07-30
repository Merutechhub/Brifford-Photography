-- ============================================
-- MIGRATION 002: CMS TABLES
-- Run this in Supabase → SQL Editor
-- ============================================

-- ============================================
-- HERO SLIDES
-- ============================================
create table if not exists hero_slides (
  id uuid default gen_random_uuid() primary key,
  image_url text not null,
  title text not null,
  subtitle text,
  sort_order int default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

alter table hero_slides enable row level security;
create policy "Public read hero slides" on hero_slides for select using (true);
create policy "Admin full access hero slides" on hero_slides for all using (is_admin());

-- Seed default hero slides from data.ts
insert into hero_slides (image_url, title, subtitle, sort_order) values
  ('https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80', 'Capturing Stories That Last Forever', 'Wedding Photography', 1),
  ('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920&q=80', 'Every Frame Tells a Story', 'Cinematic Films', 2),
  ('https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1920&q=80', 'Moments Worth Remembering', 'Engagements & Events', 3),
  ('https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1920&q=80', 'Elegance in Every Detail', 'Traditional Weddings', 4)
on conflict do nothing;

-- ============================================
-- AWARDS
-- ============================================
create table if not exists awards (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  organization text not null,
  year text not null,
  sort_order int default 0,
  created_at timestamptz default now()
);

alter table awards enable row level security;
create policy "Public read awards" on awards for select using (true);
create policy "Admin full access awards" on awards for all using (is_admin());

-- Seed default awards
insert into awards (title, organization, year, sort_order) values
  ('Best Wedding Photography Studio', 'Nairobi Wedding Industry Awards', '2023', 1),
  ('Outstanding Portraiture', 'East African Photography Guild', '2024', 2),
  ('Official Media Partner', 'Nairobi Fashion Week', '2025', 3),
  ('Excellence in Corporate Media', 'Kenya Corporate Brands Association', '2025', 4)
on conflict do nothing;

-- ============================================
-- TEAM MEMBERS
-- ============================================
create table if not exists team_members (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  role text not null,
  photo text,
  bio text,
  instagram_url text,
  sort_order int default 0,
  created_at timestamptz default now()
);

alter table team_members enable row level security;
create policy "Public read team members" on team_members for select using (true);
create policy "Admin full access team members" on team_members for all using (is_admin());

-- Seed default team
insert into team_members (name, role, photo, bio, instagram_url, sort_order) values
  ('Brifford', 'Founder & Lead Photographer', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', 'With over a decade of experience, Brifford has captured thousands of moments across Kenya and beyond. His signature cinematic style and attention to detail have earned him recognition as one of East Africa''s premier photographers.', 'https://instagram.com/brifford', 1),
  ('Amara Osei', 'Senior Photographer', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80', 'Amara specializes in portrait and fashion photography. Her work has been featured in major publications across Africa and she brings a unique editorial perspective to every shoot.', 'https://instagram.com/amaraosei', 2),
  ('David Kamau', 'Cinematographer & Editor', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80', 'David is the creative force behind our film division. With a background in broadcast television, he brings cinematic storytelling to every project, from wedding films to commercial productions.', 'https://instagram.com/davidkamau', 3)
on conflict do nothing;

-- ============================================
-- EXTEND SITE_SETTINGS WITH NEW KEYS
-- ============================================
insert into site_settings (key, value) values
  -- General
  ('site_name', 'Brifford Photography'),
  ('company_name', 'Brifford Media Company Ltd.'),
  ('tagline', 'Capturing Moments. Creating Memories.'),
  ('footer_description', 'Premium photography and cinematic films based in Nairobi, Kenya.'),
  -- Socials
  ('twitter_url', 'https://twitter.com/briffordphoto'),
  ('tiktok_url', 'https://tiktok.com/@briffordphotography'),
  -- Contact
  ('location', 'Nairobi, Kenya'),
  ('hours_weekdays', '8:00 AM – 6:00 PM'),
  ('hours_saturday', '9:00 AM – 4:00 PM'),
  ('hours_sunday', 'By Appointment'),
  -- Hero CTA buttons
  ('hero_cta_primary_text', 'View Portfolio'),
  ('hero_cta_primary_href', '/portfolio'),
  ('hero_cta_secondary_text', 'Book Session'),
  ('hero_cta_secondary_href', '/book'),
  -- Booking CTA Section
  ('cta_label', 'Ready to Create Something Beautiful?'),
  ('cta_headline', 'Let''s Capture Your Story'),
  ('cta_body', 'Whether it''s your wedding day, a corporate event, or a personal shoot — we''re here to create timeless memories that you''ll cherish forever.'),
  ('cta_primary_text', 'Book Your Session'),
  ('cta_primary_href', '/book'),
  ('cta_secondary_text', 'Explore Portfolio'),
  ('cta_secondary_href', '/portfolio'),
  ('cta_bg_image', 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1920&q=80'),
  -- About Page
  ('about_hero_image', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1920&q=80'),
  ('about_story_image', 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80'),
  ('about_years_experience', '10+'),
  ('about_stat_projects', '500+'),
  ('about_stat_couples', '300+'),
  ('about_stat_corporates', '50+'),
  ('about_stat_awards', '12'),
  ('about_story_p1', 'Founded in Nairobi, Kenya, Brifford Media Company Ltd. is a premier photography and film production studio dedicated to capturing life''s most meaningful moments with artistry and authenticity.'),
  ('about_story_p2', 'With over a decade of experience, our team of passionate creatives has documented hundreds of weddings, corporate events, fashion shoots, and cinematic projects across East Africa and beyond.'),
  ('about_story_p3', 'We believe every moment has a story worth telling. Our approach combines technical excellence with creative vision, ensuring that every image and frame we produce resonates with emotion and timeless beauty.'),
  -- Section headings
  ('section_featured_label', 'Portfolio'),
  ('section_featured_title', 'Featured Shoots'),
  ('section_films_label', 'Cinematic'),
  ('section_films_title', 'Latest Films'),
  ('section_testimonials_label', 'Testimonials'),
  ('section_testimonials_title', 'What Our Clients Say'),
  ('section_awards_label', 'Recognition'),
  ('section_awards_title', 'Awards & Achievements'),
  ('section_faq_label', 'FAQ'),
  ('section_faq_title', 'Common Questions')
on conflict (key) do nothing;

-- Seed FAQs if table is empty
insert into faqs (question, answer, category, sort_order) values
  ('How far in advance should I book?', 'We recommend booking at least 3-6 months in advance for weddings and major events. For other sessions, 2-4 weeks is usually sufficient. Popular dates fill up quickly, especially during peak wedding season (October - March).', 'booking', 1),
  ('What is your turnaround time for edited photos?', 'For weddings, you''ll receive a sneak peek within 48 hours and the full gallery within 3-4 weeks. Corporate and portrait sessions are typically delivered within 1-2 weeks. Rush delivery is available for an additional fee.', 'delivery', 2),
  ('Do you travel for destination weddings?', 'Absolutely! We love destination weddings and have shot across East Africa and internationally. Travel fees vary depending on location. Contact us for a custom quote — we''d love to discuss your destination wedding dreams.', 'booking', 3),
  ('Can I purchase individual prints or digital files?', 'Yes! All prints, canvases, albums, and digital files can be purchased through our online store or your private client gallery. We offer a range of premium print options with archival-quality materials.', 'store', 4),
  ('What equipment do you use?', 'We shoot with Sony and Canon professional mirrorless systems, including the Sony A7R V, A1, and Canon R5. Our lens collection includes premium primes and zooms, and we use Profoto lighting systems for studio and event work. For aerial coverage, we use DJI Mavic 3 Pro drones.', 'general', 5),
  ('How does the booking deposit work?', 'A 30% non-refundable deposit is required to secure your date. The remaining balance is due 7 days before your event. We accept M-Pesa, bank transfer, and international payments via Stripe.', 'payment', 6),
  ('Do you offer videography as well?', 'Yes! We are a full-service media company offering both photography and cinematic videography. Our film team creates stunning wedding films, corporate videos, documentaries, and short films. Check out our Films page to see our work.', 'services', 7),
  ('What happens if it rains on my outdoor session?', 'Weather is unpredictable, but great photos aren''t! We always have backup plans, and some of our most dramatic shots have been in the rain. If conditions are truly unsafe, we''ll reschedule at no extra cost within 30 days.', 'general', 8)
on conflict do nothing;
