-- Supabase Seed Data for TEAM J Silambam Academy
-- supabase/seed.sql

-- 1. Seed Site Settings
INSERT INTO site_settings (
  name, tagline, motto, description, vision, pull_quote,
  coach_name, coach_title, coach_bio, coach_philosophy, coach_photo_url,
  email, phone, whatsapp, address, map_embed_url, map_directions_url,
  meta_title, meta_description
) VALUES (
  'TEAM J Silambam Academy',
  'Preserving Tradition, Developing Champions.',
  'Discipline in Every Step. Strength in Every Move. Tradition in Every Heart.',
  'TEAM J Silambam Academy is dedicated to preserving, promoting, and teaching Silambam, the traditional Tamil martial art of Tamil Nadu. Our academy combines traditional martial arts techniques with discipline, physical fitness, confidence, self-control, and character development.

Under the leadership of Chief Coach Dr.G. Jagadeesh, TEAM J has trained thousands of students and encouraged young talents to participate in district, state, national, and international-level competitions.

Through structured training, performances, competitions, and continuous mentorship, our mission is to develop skilled martial artists, responsible individuals, and future champions while keeping our rich Tamil martial arts heritage alive for generations to come.',
  'Our vision is to establish TEAM J Silambam Academy as a leading centre for traditional Silambam training, athlete development, and cultural preservation.',
  'Our mission is not just to train fighters, but to build confident individuals, disciplined minds, and future leaders through Silambam.',
  'Dr.G. Jagadeesh',
  'Chief Coach | Silambam Master | Founder/Leader of TEAM J Silambam Academy',
  'Dr.G. Jagadeesh is a dedicated Silambam practitioner, coach, and mentor with approximately 15 years of experience in the traditional Tamil martial art of Silambam. Beginning his journey at the age of seven, he has devoted his life to learning, teaching, and promoting this valuable cultural heritage.

With more than 5,000 stage performances and experience training thousands of students, he has worked to bring Silambam to wider audiences and inspire young practitioners to pursue excellence.

As Chief Coach of TEAM J Silambam Academy, he focuses on developing students'' martial arts skills, discipline, confidence, and competitive abilities. His students have earned achievements at various competition levels, including state, national, and international platforms, with world-record achievements among those associated with his students.

His professional journey also includes recognition as a Silambam Master by the Tamil Nadu Department of Art and Culture, teaching-related involvement in the Diploma in Silambam programme at Tamil Nadu Open University, and an honorary doctorate from International Tamil Cultural University.',
  'Silambam is more than a martial art; it is a tradition, a discipline, and a responsibility to future generations.',
  '/coach/jagadeesh-placeholder.webp',
  'teamjoffcial@gmail.com',
  '99434 88114',
  '99434 88114',
  'RTO Beach, Water Land Dr Rd, Valmiki Nagar, Kaveri Nagar, Lakshman Perumal Nagar, Chennai, Tamil Nadu 600041',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.4854580221377!2d80.2618!3d12.9832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzU5LjUiTiA4MMKwMTUnNDIuNSJF!5e0!3m2!1sen!2sin!4v1620000000000',
  'https://maps.google.com/?q=RTO+Beach+Valmiki+Nagar+Chennai',
  'TEAM J Silambam Academy | Traditional Tamil Martial Arts in Chennai',
  'Premier Silambam academy in Chennai led by Chief Coach Dr.G. Jagadeesh. Preserving Tamil heritage, training champions from district to international levels.'
);

-- 2. Seed Theme (Crimson & Obsidian Red & Black)
INSERT INTO theme (
  color_navy, color_saffron, color_steel, color_sand, color_warm, font_pair, is_active
) VALUES (
  '#111111', '#C41218', '#52525B', '#F3F1F1', '#FCFCFC', 'Cinzel / Inter', true
);

-- 3. Seed Nav Items
INSERT INTO nav_items (label, path, sort_order, is_active, is_cta) VALUES
('Home', '/', 1, true, false),
('About', '/about', 2, true, false),
('Weapons', '/weapons', 3, true, false),
('Gallery', '/gallery', 4, true, false),
('Events', '/events', 5, true, false),
('Contact', '/contact', 6, true, false),
('Join Academy', '/admission', 7, true, true);

-- 4. Seed Sections
INSERT INTO sections (id, title, subtitle, content, is_visible, sort_order) VALUES
('hero', 'TEAM J Silambam Academy', 'Preserving Tradition, Developing Champions.', '{"tamil": "சிலம்பம்", "cta_text": "Join the Academy", "cta_link": "/admission", "secondary_text": "Watch Performances", "secondary_link": "/gallery"}'::jsonb, true, 1),
('intro', 'Rooted in Heritage. Driven by Excellence.', 'Discipline in Every Step. Strength in Every Move. Tradition in Every Heart.', '{"text": "TEAM J Silambam Academy is dedicated to preserving, promoting, and teaching Silambam, the traditional Tamil martial art of Tamil Nadu. Under the leadership of Chief Coach Dr.G. Jagadeesh, we combine ancient weapon skills with modern athletic conditioning to shape responsible athletes and future champions."}'::jsonb, true, 2),
('facts', 'Proven Heritage in Numbers', 'Over a decade and a half of dedicated practice and mentorship', '{"items": [{"number": "15", "prefix": "~", "suffix": "+", "label": "Years of Experience"}, {"number": "5000", "prefix": "", "suffix": "+", "label": "Stage Performances"}, {"number": "1000", "prefix": "Thousands of", "suffix": "+", "label": "Students Trained"}, {"number": "100", "prefix": "", "suffix": "%", "label": "Medals from District to World Levels"}]}'::jsonb, true, 3),
('weapons', 'Traditional Weapons Training', 'Authentic martial techniques taught with progressive discipline', '{"link_text": "Explore All Weapons & Training"}'::jsonb, true, 4),
('coach', 'Meet the Chief Coach', 'Dr.G. Jagadeesh', '{"title": "Chief Coach | Silambam Master | Founder/Leader of TEAM J Silambam Academy"}'::jsonb, true, 5),
('events_gallery', 'Academy in Action', 'Demonstrations, tournaments, and field training', '{"events_limit": 3, "gallery_limit": 6}'::jsonb, true, 6),
('admission_cta', 'Begin Your Martial Journey', 'Enroll today at Chennai''s premier traditional Silambam academy', '{"button_text": "Apply for Admission", "button_link": "/admission"}'::jsonb, true, 7);

-- 5. Seed Weapons
INSERT INTO weapons (slug, name, tamil_name, description, category, image_url, sort_order, is_visible) VALUES
('silambam-staff', 'Silambam Staff', 'சிலம்பம் நெடுங்கம்பு', 'Traditional staff techniques, strikes, blocks, and coordinated movements.', 'weapon', '/weapons/silambam-staff.webp', 1, true),
('surul-pattai', 'Surul (Surul Pattai)', 'சுருள்வாள் / சுருள்பட்டை', 'Traditional flexible weapon handling and movement techniques.', 'weapon', '/weapons/surul-pattai.webp', 2, true),
('maan-kombu', 'Maan Kombu', 'மான் கொம்பு', 'Traditional deer-horn weapon techniques.', 'weapon', '/weapons/maan-kombu.webp', 3, true),
('sword-vaal', 'Sword (Vaal)', 'வாள் வீச்சு', 'Traditional sword-handling skills, defensive movements, and coordination.', 'weapon', '/weapons/sword-vaal.webp', 4, true),
('eetti-spear', 'Eetti (Spear)', 'ஈட்டி', 'Traditional spear-handling techniques and controlled movements.', 'weapon', '/weapons/eetti-spear.webp', 5, true),
('valari', 'Valari', 'வளரி', 'Introduction to traditional Valari weapon skills and techniques.', 'weapon', '/weapons/valari.webp', 6, true),
('pichuva-knife', 'Pichuva (Pichuva Knife)', 'பிச்சுவா கத்தி', 'Traditional weapon familiarisation and controlled practice.', 'weapon', '/weapons/pichuva-knife.webp', 7, true),
('alangara-silambam', 'Alangara Silambam', 'அலங்கார சிலம்பம்', 'Artistic Silambam demonstrations featuring rhythm, coordination, agility, and graceful weapon movements.', 'specialised', '/weapons/alangara-silambam.webp', 8, true),
('combat-fighting', 'Combat Fighting', 'போர்முறை சண்டை', 'Structured combat training focused on timing, distance, defensive skills, reflexes, and controlled sparring.', 'specialised', '/weapons/combat-fighting.webp', 9, true),
('martial-arts-techniques', 'Martial Arts Techniques', 'அடிவரிசை & மெய்வரிசை', 'Footwork, attack and defence movements, blocks, counters, body coordination, balance, agility, and practical application of traditional techniques.', 'specialised', '/weapons/martial-arts-techniques.webp', 10, true);

-- 6. Seed Training Programs
INSERT INTO training_programs (title, description, badge, sort_order, is_visible) VALUES
('Beginners Foundation', 'Fundamental footwork (Kaalvari), basic staff stances, single-hand spins, and agility drills designed for newcomers.', 'All Ages', 1, true),
('Traditional Weapons Mastery', 'Comprehensive study of staff, sword, eetti, surul pattai, and curved defensive weapons.', 'Intermediate', 2, true),
('Combat & Tournament Squad', 'Point-sparring, timed defensive blocks, tournament forms, and national competition readiness.', 'Advanced', 3, true),
('Artistic Performance (Alangara)', 'Rhythmic synchronization, stage choreography, multi-weapon sequences, and cultural demonstration.', 'Performance', 4, true);

-- 7. Seed FAQs
INSERT INTO faqs (question, answer, sort_order, is_published) VALUES
('Who can join TEAM J Silambam Academy?', 'Our academy welcomes children (ages 5 and above), teenagers, and adults of all fitness levels. Training batches are separated by age and progressive skill tiers.', 1, true),
('What should I bring to my first session?', 'Wear comfortable athletic attire (track pants and breathable t-shirt) that permits flexible footwork. Training staffs and specialised equipment are provided during initial guidance.', 2, true),
('Is Silambam safe for young children?', 'Yes. Silambam instills discipline, hand-eye coordination, balance, and spatial awareness. Beginner training focuses strictly on basic stances, footwork, and controlled dummy movements under close personal supervision.', 3, true),
('How are classes and training batches structured?', 'Classes are conducted in progressive cohorts with morning and evening slots available across weekdays and weekends. Details on current batch timings are shared upon enquiry.', 4, true),
('How do I enrol or register for training?', 'You can complete our simple 3-step online admission form on the website or message us directly via WhatsApp at 99434 88114 to schedule an orientation visit.', 5, true),
('Where is TEAM J Silambam Academy located?', 'We train at RTO Beach, Water Land Drive Road, Valmiki Nagar, Kaveri Nagar, Lakshman Perumal Nagar, Chennai, Tamil Nadu 600041, providing an open, invigorating beachfront training environment.', 6, true);

-- 8. Seed Events
INSERT INTO events (slug, title, event_date, venue, category, cover_image, description, registration_url, is_upcoming, is_published) VALUES
('state-level-silambam-championship-2026', 'Tamil Nadu State Silambam Championship 2026', NOW() + INTERVAL '30 days', 'Jawaharlal Nehru Indoor Stadium, Chennai', 'Championship', '/events/championship-cover.webp', 'Academy students will participate in individual forms, synchronized Alangara Silambam, and weapon sparring across junior and senior divisions.', 'https://wa.me/919943488114?text=Championship+Registration', true, true),
('beachside-demonstration-camp', 'Beachside Sunrise Demonstration & Masterclass', NOW() + INTERVAL '14 days', 'RTO Beach, Valmiki Nagar, Chennai', 'Demonstration', '/events/beach-masterclass.webp', 'An open cultural demonstration led by Chief Coach Dr.G. Jagadeesh showcasing traditional staff routines, Maan Kombu, and Surul Pattai techniques.', 'https://wa.me/919943488114?text=Beach+Masterclass', true, true),
('youth-talent-identification-trials', 'Youth Talent Identification & Induction Trials', NOW() + INTERVAL '45 days', 'Valmiki Nagar Training Ground, Chennai', 'Trials', '/events/youth-trials.webp', 'Special admission and evaluation session for aspiring martial artists interested in joining the tournament training cohort.', '/admission', true, true),
('annual-cultural-heritage-showcase', 'Annual Tamil Martial Arts Heritage Showcase', NOW() - INTERVAL '60 days', 'Kalaivanar Arangam, Chennai', 'Performance', '/events/heritage-showcase.webp', 'A landmark demonstration featuring over 150 TEAM J practitioners performing multi-weapon choreography before international cultural delegates.', '', false, true);

-- 9. Seed Gallery Albums
INSERT INTO gallery_albums (slug, title, description, cover_image, sort_order, is_published) VALUES
('stage-performances', 'Stage Demonstrations', 'Highlights from over 5,000 public and cultural stage performances.', '/gallery/album-performances.webp', 1, true),
('beach-training', 'Beachfront Training at Valmiki Nagar', 'Daily morning discipline, footwork drills, and weapon conditioning at RTO Beach.', '/gallery/album-training.webp', 2, true),
('tournaments-championships', 'Tournaments & Medals', 'Student victories at district, state, and international competitions.', '/gallery/album-awards.webp', 3, true);

-- 10. Seed Admin Users (Sample)
INSERT INTO admin_users (id, email, full_name, role) VALUES
('00000000-0000-0000-0000-000000000001', 'admin@teamjsilambam.com', 'Admin Coordinator', 'superadmin')
ON CONFLICT (email) DO NOTHING;

