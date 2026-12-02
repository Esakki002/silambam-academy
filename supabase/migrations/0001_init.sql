-- Supabase Initial Migration for TEAM J Silambam Academy
-- 0001_init.sql

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Function to handle auto updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Site Settings
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL DEFAULT 'TEAM J Silambam Academy',
  tagline TEXT NOT NULL DEFAULT 'Preserving Tradition, Developing Champions.',
  motto TEXT NOT NULL DEFAULT 'Discipline in Every Step. Strength in Every Move. Tradition in Every Heart.',
  description TEXT NOT NULL DEFAULT '',
  vision TEXT NOT NULL DEFAULT '',
  pull_quote TEXT NOT NULL DEFAULT '',
  coach_name TEXT NOT NULL DEFAULT 'Dr.G. Jagadeesh',
  coach_title TEXT NOT NULL DEFAULT 'Chief Coach | Silambam Master | Founder/Leader of TEAM J Silambam Academy',
  coach_bio TEXT NOT NULL DEFAULT '',
  coach_philosophy TEXT NOT NULL DEFAULT '',
  coach_photo_url TEXT DEFAULT '',
  email TEXT NOT NULL DEFAULT 'teamjoffcial@gmail.com',
  phone TEXT NOT NULL DEFAULT '99434 88114',
  whatsapp TEXT NOT NULL DEFAULT '99434 88114',
  address TEXT NOT NULL DEFAULT 'RTO Beach, Water Land Dr Rd, Valmiki Nagar, Kaveri Nagar, Lakshman Perumal Nagar, Chennai, Tamil Nadu 600041',
  map_embed_url TEXT DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.4854580221377!2d80.2618!3d12.9832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzU5LjUiTiA4MMKwMTUnNDIuNSJF!5e0!3m2!1sen!2sin!4v1620000000000',
  map_directions_url TEXT DEFAULT 'https://maps.google.com/?q=RTO+Beach+Valmiki+Nagar+Chennai',
  instagram_url TEXT DEFAULT 'https://instagram.com',
  youtube_url TEXT DEFAULT 'https://youtube.com',
  facebook_url TEXT DEFAULT 'https://facebook.com',
  ga_tracking_id TEXT DEFAULT '',
  meta_title TEXT NOT NULL DEFAULT 'TEAM J Silambam Academy | Traditional Tamil Martial Arts in Chennai',
  meta_description TEXT NOT NULL DEFAULT 'Premier Silambam academy in Chennai led by Chief Coach Dr.G. Jagadeesh. Preserving Tamil heritage, training champions from district to international levels.',
  hero_type TEXT NOT NULL DEFAULT 'sequence', -- 'sequence' | 'video' | 'image'
  hero_video_url TEXT DEFAULT '',
  hero_image_url TEXT DEFAULT '',
  hero_focal_point TEXT DEFAULT 'center',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER update_site_settings_updated_at
BEFORE UPDATE ON site_settings
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 2. Theme Settings (Crimson & Obsidian Red & Black)
CREATE TABLE IF NOT EXISTS theme (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  color_navy TEXT NOT NULL DEFAULT '#111111',
  color_saffron TEXT NOT NULL DEFAULT '#C41218',
  color_steel TEXT NOT NULL DEFAULT '#52525B',
  color_sand TEXT NOT NULL DEFAULT '#F3F1F1',
  color_warm TEXT NOT NULL DEFAULT '#FCFCFC',
  font_pair TEXT NOT NULL DEFAULT 'Cinzel / Inter',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER update_theme_updated_at
BEFORE UPDATE ON theme
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 3. Navigation Items
CREATE TABLE IF NOT EXISTS nav_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  label TEXT NOT NULL,
  path TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  is_cta BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Sections Config
CREATE TABLE IF NOT EXISTS sections (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT DEFAULT '',
  content JSONB DEFAULT '{}'::jsonb,
  is_visible BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER update_sections_updated_at
BEFORE UPDATE ON sections
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 5. Hero Frames
CREATE TABLE IF NOT EXISTS hero_frames (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  filename TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  sort_order INT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Weapons
CREATE TABLE IF NOT EXISTS weapons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tamil_name TEXT DEFAULT '',
  description TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'weapon', -- 'weapon' | 'specialised'
  image_url TEXT NOT NULL DEFAULT '',
  video_url TEXT DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_weapons_slug ON weapons(slug);
CREATE TRIGGER update_weapons_updated_at
BEFORE UPDATE ON weapons
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 7. Training Programs
CREATE TABLE IF NOT EXISTS training_programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  badge TEXT DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Media Library
CREATE TABLE IF NOT EXISTS media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  file_name TEXT NOT NULL,
  file_key TEXT NOT NULL UNIQUE,
  r2_url TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  alt_text TEXT DEFAULT '',
  category TEXT DEFAULT 'general',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Gallery Albums
CREATE TABLE IF NOT EXISTS gallery_albums (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  cover_image TEXT DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Gallery Items
CREATE TABLE IF NOT EXISTS gallery_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  album_id UUID REFERENCES gallery_albums(id) ON DELETE CASCADE,
  media_type TEXT NOT NULL DEFAULT 'image', -- 'image' | 'video' | 'embed'
  url TEXT NOT NULL,
  caption TEXT DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Events
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  event_date TIMESTAMPTZ NOT NULL,
  venue TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Demonstration',
  cover_image TEXT DEFAULT '',
  description TEXT NOT NULL,
  registration_url TEXT DEFAULT '',
  is_upcoming BOOLEAN NOT NULL DEFAULT TRUE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_events_slug ON events(slug);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);
CREATE TRIGGER update_events_updated_at
BEFORE UPDATE ON events
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 12. FAQs
CREATE TABLE IF NOT EXISTS faqs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Admissions
CREATE TABLE IF NOT EXISTS admissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference_id TEXT UNIQUE NOT NULL,
  student_name TEXT NOT NULL,
  dob DATE NOT NULL,
  gender TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  parent_phone TEXT NOT NULL,
  parent_whatsapp TEXT NOT NULL,
  parent_email TEXT NOT NULL,
  address TEXT NOT NULL,
  program_interest TEXT NOT NULL,
  previous_experience TEXT DEFAULT '',
  medical_notes TEXT DEFAULT '',
  hear_about_us TEXT DEFAULT '',
  consent_agreed BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'New', -- 'New' | 'Contacted' | 'Enrolled' | 'Rejected'
  admin_notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_admissions_status ON admissions(status);
CREATE INDEX IF NOT EXISTS idx_admissions_created ON admissions(created_at);
CREATE TRIGGER update_admissions_updated_at
BEFORE UPDATE ON admissions
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 14. Enquiries
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New', -- 'New' | 'Replied' | 'Closed'
  admin_notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
CREATE TRIGGER update_enquiries_updated_at
BEFORE UPDATE ON enquiries
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 15. Admin Users
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT DEFAULT '',
  role TEXT NOT NULL DEFAULT 'admin',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE theme ENABLE ROW LEVEL SECURITY;
ALTER TABLE nav_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_frames ENABLE ROW LEVEL SECURITY;
ALTER TABLE weapons ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE admissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Helper function to check if caller is an admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE email = auth.jwt() ->> 'email'
    )
    OR (auth.jwt() ->> 'email' IS NOT NULL AND auth.jwt() ->> 'email' = current_setting('app.admin_email', true))
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Public read policies
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public read theme" ON theme FOR SELECT USING (true);
CREATE POLICY "Public read nav_items" ON nav_items FOR SELECT USING (is_active = true);
CREATE POLICY "Public read sections" ON sections FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read hero_frames" ON hero_frames FOR SELECT USING (is_active = true);
CREATE POLICY "Public read weapons" ON weapons FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read training_programs" ON training_programs FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read media" ON media FOR SELECT USING (true);
CREATE POLICY "Public read gallery_albums" ON gallery_albums FOR SELECT USING (is_published = true);
CREATE POLICY "Public read gallery_items" ON gallery_items FOR SELECT USING (true);
CREATE POLICY "Public read events" ON events FOR SELECT USING (is_published = true);
CREATE POLICY "Public read faqs" ON faqs FOR SELECT USING (is_published = true);

-- Public insert policies for forms
CREATE POLICY "Public insert admissions" ON admissions FOR INSERT WITH CHECK (true);
CREATE POLICY "Public insert enquiries" ON enquiries FOR INSERT WITH CHECK (true);

-- Admin full access policies
CREATE POLICY "Admin full site_settings" ON site_settings FOR ALL USING (is_admin());
CREATE POLICY "Admin full theme" ON theme FOR ALL USING (is_admin());
CREATE POLICY "Admin full nav_items" ON nav_items FOR ALL USING (is_admin());
CREATE POLICY "Admin full sections" ON sections FOR ALL USING (is_admin());
CREATE POLICY "Admin full hero_frames" ON hero_frames FOR ALL USING (is_admin());
CREATE POLICY "Admin full weapons" ON weapons FOR ALL USING (is_admin());
CREATE POLICY "Admin full training_programs" ON training_programs FOR ALL USING (is_admin());
CREATE POLICY "Admin full media" ON media FOR ALL USING (is_admin());
CREATE POLICY "Admin full gallery_albums" ON gallery_albums FOR ALL USING (is_admin());
CREATE POLICY "Admin full gallery_items" ON gallery_items FOR ALL USING (is_admin());
CREATE POLICY "Admin full events" ON events FOR ALL USING (is_admin());
CREATE POLICY "Admin full faqs" ON faqs FOR ALL USING (is_admin());
CREATE POLICY "Admin full admissions" ON admissions FOR ALL USING (is_admin());
CREATE POLICY "Admin full enquiries" ON enquiries FOR ALL USING (is_admin());
CREATE POLICY "Admin full admin_users" ON admin_users FOR ALL USING (is_admin());

