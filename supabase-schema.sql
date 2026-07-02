-- =============================================
-- Photography Studio - Supabase Database Schema
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- TABLES
-- =============================================

-- Gallery Images
CREATE TABLE gallery_images (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'weddings',
  image_url TEXT NOT NULL,
  thumbnail_url TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Packages
CREATE TABLE packages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT DEFAULT '',
  price TEXT NOT NULL,
  price_period TEXT DEFAULT 'per session',
  description TEXT DEFAULT '',
  features JSONB DEFAULT '[]'::jsonb,
  is_featured BOOLEAN DEFAULT FALSE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Testimonials
CREATE TABLE testimonials (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT DEFAULT '',
  text TEXT NOT NULL,
  rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  image_url TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Inquiries (Contact Form Submissions)
CREATE TABLE inquiries (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  service TEXT DEFAULT '',
  message TEXT DEFAULT '',
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Site Settings (key-value store)
CREATE TABLE site_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT DEFAULT '',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- DEFAULT SETTINGS
-- =============================================

INSERT INTO site_settings (key, value) VALUES
  ('hero_heading', 'Capturing Moments That Last Forever'),
  ('hero_subheading', 'Specializing in weddings, portraits, family, maternity, fashion, events & commercial photography — we transform your most precious moments into timeless works of art.'),
  ('hero_image', 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80'),
  ('hero_cta_text', 'Book a Session'),
  ('about_title', 'Where Passion Meets the Perfect Frame'),
  ('about_description', 'For over a decade, Photography Studio has been the trusted name in premium photography. Founded on a deep passion for visual storytelling, we believe every photograph should evoke emotion, preserve memory, and stand as a work of art. Our creative vision is rooted in cinematic aesthetics and authentic connection. We don''t just take photos — we craft personalized experiences tailored to your unique story, ensuring every session feels natural, intimate, and unforgettable.'),
  ('about_image', 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80'),
  ('about_years', '12'),
  ('about_sessions', '2500'),
  ('about_satisfaction', '98'),
  ('contact_phone', '+91 98765 43210'),
  ('contact_email', 'hello@photographystudio.in'),
  ('contact_whatsapp', '919876543210'),
  ('contact_address', '42, Creative Lane, Bandra West, Mumbai, Maharashtra 400050'),
  ('contact_map_embed', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.067392839832!2d72.8296!3d19.0596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9b888ae6f97%3A0x6f2b1e6e3a7c1e9e!2sBandra%20West%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin'),
  ('contact_hours', 'Mon – Fri: 9:00 AM – 7:00 PM | Sat: 10:00 AM – 5:00 PM | Sun: By appointment only'),
  ('social_instagram', ''),
  ('social_facebook', ''),
  ('social_pinterest', ''),
  ('social_youtube', ''),
  ('brand_logo', ''),
  ('brand_favicon', ''),
  ('brand_primary_color', '#c9a96e'),
  ('brand_footer_text', '© 2026 Photography Studio. All rights reserved.'),
  ('custom_gallery_categories', '[]');

-- =============================================
-- DEFAULT PACKAGES
-- =============================================

INSERT INTO packages (name, tagline, price, features, is_featured, order_index) VALUES
  ('Basic', 'Essential Coverage', '₹25,000', '[{"text":"2-hour session","included":true},{"text":"30 edited photos","included":true},{"text":"Online gallery","included":true},{"text":"Digital download","included":true},{"text":"2-week delivery","included":true},{"text":"Prints or albums","included":false},{"text":"Second photographer","included":false}]'::jsonb, false, 0),
  ('Premium', 'Complete Experience', '₹55,000', '[{"text":"4-hour session","included":true},{"text":"75 edited photos","included":true},{"text":"Online gallery","included":true},{"text":"Digital download","included":true},{"text":"10-day delivery","included":true},{"text":"Premium print album","included":true},{"text":"Second photographer","included":false}]'::jsonb, true, 1),
  ('Luxury', 'The Full Experience', '₹1,25,000', '[{"text":"Full-day coverage (8hrs)","included":true},{"text":"150+ edited photos","included":true},{"text":"Online gallery","included":true},{"text":"Digital download","included":true},{"text":"7-day priority delivery","included":true},{"text":"Luxury leather album","included":true},{"text":"Second photographer","included":true}]'::jsonb, false, 2);

-- =============================================
-- DEFAULT GALLERY IMAGES
-- =============================================

INSERT INTO gallery_images (title, category, image_url, order_index) VALUES
  ('Eternal Vows', 'weddings', 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80', 0),
  ('Golden Hour', 'portraits', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80', 1),
  ('Haute Couture', 'fashion', 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80', 2),
  ('Together Forever', 'family', 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80', 3),
  ('Blooming', 'maternity', 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80', 4),
  ('Grand Gala', 'events', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80', 5),
  ('Brand Story', 'commercial', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80', 6),
  ('First Dance', 'weddings', 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80', 7),
  ('The Executive', 'portraits', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', 8),
  ('Runway Ready', 'fashion', 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80', 9),
  ('Gentle Bonds', 'family', 'https://images.unsplash.com/photo-1475503572774-15a45e5d6029?w=800&q=80', 10),
  ('Luxury Defined', 'commercial', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', 11);

-- =============================================
-- DEFAULT TESTIMONIALS
-- =============================================

INSERT INTO testimonials (name, role, text, image_url, order_index) VALUES
  ('Arjun & Priya', 'Wedding Photography', 'Photography Studio captured our wedding day beyond our wildest dreams. Every photo tells a story, and the emotions in each frame are absolutely breathtaking.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80', 0),
  ('Rahul Sharma', 'Portrait Session', 'The portrait session was an incredible experience. They made me feel so comfortable and the results were stunning. The attention to lighting and detail is truly world-class.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80', 1),
  ('Ananya Iyer', 'Maternity Photography', 'Our maternity shoot was pure magic. The team was so gentle, creative, and professional. The photos are now the centerpiece of our nursery.', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80', 2),
  ('Vikram Singh', 'Event Coverage', 'We hired Photography Studio for our corporate event and the coverage was impeccable. They captured every key moment and delivered an outstanding gallery within days.', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80', 3),
  ('Kavya Reddy', 'Fashion Photography', 'The fashion editorial shoot exceeded all expectations. The creative direction was on point, and the final images were magazine-worthy.', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80', 4);

-- =============================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================

-- Enable RLS on all tables
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public read access for gallery, packages, testimonials, settings
CREATE POLICY "Public read access for gallery" ON gallery_images FOR SELECT USING (true);
CREATE POLICY "Public read access for packages" ON packages FOR SELECT USING (true);
CREATE POLICY "Public read access for testimonials" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Public read access for settings" ON site_settings FOR SELECT USING (true);

-- Public insert for inquiries (contact form)
CREATE POLICY "Public insert for inquiries" ON inquiries FOR INSERT WITH CHECK (true);

-- Authenticated admin access for all write operations
CREATE POLICY "Admin write access for gallery" ON gallery_images FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Admin write access for packages" ON packages FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Admin write access for testimonials" ON testimonials FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Admin read access for inquiries" ON inquiries FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admin write access for inquiries" ON inquiries FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Admin write access for settings" ON site_settings FOR ALL USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');

-- =============================================
-- FUNCTIONS & TRIGGERS
-- =============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_gallery_images_updated_at BEFORE UPDATE ON gallery_images
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_packages_updated_at BEFORE UPDATE ON packages
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON site_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================
-- STORAGE BUCKETS
-- =============================================
-- Create these in Supabase Dashboard > Storage:
-- 1. "gallery" bucket - for gallery images (public)
-- 2. "uploads" bucket - for logos, favicons, testimonial photos (public)
--
-- Set both buckets to PUBLIC access.
-- Storage RLS policies:
--   - Allow public read on both buckets
--   - Allow authenticated users to insert/update/delete on both buckets
