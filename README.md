# TEAM J Silambam Academy — Production Website

Official production web application for **TEAM J Silambam Academy** (Chennai, Tamil Nadu), built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **GSAP ScrollTrigger**, **Lenis smooth scroll**, **Framer Motion**, **Supabase (PostgreSQL, RLS, Auth)**, and **Cloudflare R2** presigned uploads.

---

## 1. Quick Start

### Prerequisites
- Node.js 18+ (tested on Node.js v24)
- npm 9+

### Installation & Asset Setup
```bash
# Install dependencies
npm install

# Run automated asset setup (generates frames.json, WebP frame sets, and weapon placeholders)
npm run setup

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the live site.

---

## 2. Palette: Steel & Saffron

The site uses a disciplined, modern athletic aesthetic defined strictly via CSS variables:

| Token | CSS Variable | Hex | Usage |
|---|---|---|---|
| `navy` | `--color-navy` | `#14213D` | Primary: navbar, footer, dark hero elements, headings on light |
| `saffron` | `--color-saffron` | `#FF9F1C` | Accent: buttons, active strike underlines, badges (used sparingly) |
| `steel` | `--color-steel` | `#5C6770` | Neutral: secondary body copy, borders, footwork steps, icons |
| `sand` | `--color-sand` | `#F4EBDD` | Surface: alternate section backgrounds, weapon cards |
| `warm` | `--color-warm` | `#FFFDF8` | Canvas: main page background, text on navy |

All tokens are injected server-side to prevent color flashes and can be modified live via the Admin Panel at `/admin/theme`.

---

## 3. Silambam-Themed Motion

1. **Pinned Hero Scroll Sequence (GSAP ScrollTrigger):**
   - 238 sequential frames converted to high-performance WebP (`public/hero-sequence/`).
   - Scrubbed across scroll progress with `requestAnimationFrame` canvas rendering.
   - Separate portrait mobile set in `public/hero-sequence/mobile/` for rapid mobile loading.
   - Synchronized with `lenis` smooth scroll.
   - When scroll reaches 92–100%, the academy title, Tamil text (சிலம்பம்), and CTA button reveal seamlessly over a soft navy vignette.
2. **Staff-Sweep Reveal:**
   - Section titles and key photography feature diagonal `clip-path` wipe animations mimicking the sweep of a bamboo staff.
3. **Spinning Staff Loader:**
   - Loading sequence features a rotating saffron staff with weighted tips and percentage indicator.
4. **Strike Underline:**
   - Navigation links feature an elastic overshoot saffron underline that snaps in like a rapid staff strike.
5. **Footwork Divider:**
   - Subtle animated SVG dividers with alternating step markers echoing Silambam *Kaalvari* stances.
6. **Count-Up Facts:**
   - Key academy milestones count up smoothly when scrolling into view.
7. **Reduced Motion:**
   - All animations automatically revert to standard static fades when `prefers-reduced-motion` is enabled.

---

## 4. Weapon Image Mapping Table

The weapon matching script (`scripts/match-weapon-images.mjs`) scanned for local weapon assets:

| # | Weapon Name | Slug | Status | File Path | Notes |
|---|---|---|---|---|---|
| 1 | Silambam Staff | `silambam-staff` | SEEDED_PLACEHOLDER | `/weapons/silambam-staff.webp` | Clean vector silhouette; ready for R2 photo upload |
| 2 | Surul (Surul Pattai) | `surul-pattai` | SEEDED_PLACEHOLDER | `/weapons/surul-pattai.webp` | Clean vector silhouette; ready for R2 photo upload |
| 3 | Maan Kombu | `maan-kombu` | SEEDED_PLACEHOLDER | `/weapons/maan-kombu.webp` | Clean vector silhouette; ready for R2 photo upload |
| 4 | Sword (Vaal) | `sword-vaal` | SEEDED_PLACEHOLDER | `/weapons/sword-vaal.webp` | Clean vector silhouette; ready for R2 photo upload |
| 5 | Eetti (Spear) | `eetti-spear` | SEEDED_PLACEHOLDER | `/weapons/eetti-spear.webp` | Clean vector silhouette; ready for R2 photo upload |
| 6 | Valari | `valari` | SEEDED_PLACEHOLDER | `/weapons/valari.webp` | Clean vector silhouette; ready for R2 photo upload |
| 7 | Pichuva (Pichuva Knife) | `pichuva-knife` | SEEDED_PLACEHOLDER | `/weapons/pichuva-knife.webp` | Clean vector silhouette; ready for R2 photo upload |
| 8 | Alangara Silambam | `alangara-silambam` | SEEDED_PLACEHOLDER | `/weapons/alangara-silambam.webp` | Specialised demonstration discipline |
| 9 | Combat Fighting | `combat-fighting` | SEEDED_PLACEHOLDER | `/weapons/combat-fighting.webp` | Structured point-sparring & timing |
| 10 | Martial Arts Techniques | `martial-arts-techniques` | SEEDED_PLACEHOLDER | `/weapons/martial-arts-techniques.webp` | Kaalvari footwork & defensive counters |

> **Note on Weapon Images:** Custom weapon photography files were not present in the workspace root at initial build time. The build script automatically generated high-resolution, branded WebP placeholders matching each weapon's authentic silhouette and geometry. Coaches can replace any weapon photo at any time from `/admin/weapons` or via Cloudflare R2.

---

## 5. Supabase Database & Auth Setup

### Step 1: Run Migrations & Seed
In the Supabase SQL Editor, execute in order:
1. `supabase/migrations/0001_init.sql` (Creates all 15 tables, indexes, and Row Level Security policies)
2. `supabase/seed.sql` (Seeds verbatim copy, Chief Coach credentials, FAQs, and events)

### Step 2: Create Admin User
In your Supabase Auth dashboard:
1. Create a user with email `admin@teamjsilambam.com` (or your chosen admin email).
2. Insert a matching row into `admin_users`:
```sql
INSERT INTO admin_users (id, email, full_name, role)
VALUES ('<USER_AUTH_UID_FROM_SUPABASE>', 'admin@teamjsilambam.com', 'Admin Coordinator', 'superadmin');
```

---

## 6. Cloudflare R2 Setup with Browser Upload CORS

### Step 1: Create an R2 Bucket
1. In Cloudflare Dashboard &rarr; **R2 Object Storage** &rarr; **Create Bucket**.
2. Name the bucket `team-j-media`.
3. Enable a Public Development URL or connect a custom domain (e.g., `pub-media.teamjsilambam.com`).

### Step 2: Configure Bucket CORS
Under bucket settings &rarr; **CORS Policy**, paste this JSON configuration:
```json
[
  {
    "AllowedOrigins": [
      "http://localhost:3000",
      "https://*.vercel.app",
      "https://teamjsilambam.com"
    ],
    "AllowedMethods": [
      "GET",
      "PUT",
      "POST",
      "DELETE",
      "HEAD"
    ],
    "AllowedHeaders": [
      "*"
    ],
    "ExposeHeaders": [
      "ETag"
    ],
    "MaxAgeSeconds": 3600
  }
]
```

### Step 3: Generate R2 API Token
1. Go to R2 &rarr; **Manage R2 API Tokens** &rarr; **Create API Token**.
2. Permissions: **Object Read & Write**.
3. Copy `Access Key ID`, `Secret Access Key`, and your Cloudflare `Account ID`.

---

## 7. Environment Variables (`.env.local`)

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Fill in the credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
R2_ACCOUNT_ID=your_cloudflare_account_id
R2_ACCESS_KEY_ID=your_r2_access_key_id
R2_SECRET_ACCESS_KEY=your_r2_secret_access_key
R2_BUCKET_NAME=team-j-media
R2_PUBLIC_URL=https://pub-media.teamjsilambam.com
ADMIN_EMAIL=admin@teamjsilambam.com
```

> **Fallback Mode:** If keys are omitted during development, the application runs without errors using seeded local fallback data.

---

## 8. Admin Panel (`/admin`)

Access the admin dashboard at `/admin`.

Sections:
1. **Overview:** High-level metrics for admissions, events, and media assets.
2. **Site Settings:** Name, motto, tagline, contact phone, WhatsApp, training ground address, map embed URL, and SEO metadata.
3. **Theme & Colors:** Live interactive color pickers for the 5 tokens, font pair selection, and one-click reset to defaults.
4. **Hero Sequence:** Switch between scroll sequence, background video, and single photo, adjust mobile focal point (left/center/right), and edit reveal copy.
5. **Page Content:** Edit verbatim academy description, Chief Coach credentials, future goals, and FAQs.
6. **Weapons:** Add, edit, reorder, or delete weapon catalog cards.
7. **Media Library:** Direct browser uploads to Cloudflare R2 with progress bars, search, copy URL, and deletion.
8. **Gallery:** Manage albums and photo/video demonstration records.
9. **Events:** Create and publish upcoming championships, beach masterclasses, and past achievements.
10. **Admissions:** View 3-step admission applications, filter by status (New / Contacted / Enrolled / Rejected), record notes, and one-click Export to CSV.
11. **Integrations:** Test live connectivity to Supabase and Cloudflare R2.

---

## 9. Vercel Deployment

1. Push repository to GitHub or GitLab.
2. Import project into [Vercel](https://vercel.com).
3. Under **Project Settings &rarr; Environment Variables**, add the variables from `.env.local`.
4. Deploy. Build command `npm run build` will compile the Next.js App Router application with zero warnings.

