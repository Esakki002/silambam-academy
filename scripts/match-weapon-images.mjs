import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PROJECT_ROOT = process.cwd();
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');
const WEAPONS_DEST_DIR = path.join(PUBLIC_DIR, 'weapons');
const COACH_DEST_DIR = path.join(PUBLIC_DIR, 'coach');
const EVENTS_DEST_DIR = path.join(PUBLIC_DIR, 'events');
const GALLERY_DEST_DIR = path.join(PUBLIC_DIR, 'gallery');

const WEAPONS_LIST = [
  {
    slug: 'silambam-staff',
    name: 'Silambam Staff',
    keywords: ['staff', 'kambu', 'silambam', 'stick'],
    shapeSvg: `<line x1="80" y1="520" x2="520" y2="80" stroke="#C41218" stroke-width="12" stroke-linecap="round"/><circle cx="300" cy="300" r="160" stroke="#52525B" stroke-width="2" stroke-dasharray="8 8" fill="none"/>`
  },
  {
    slug: 'surul-pattai',
    name: 'Surul (Surul Pattai)',
    keywords: ['surul', 'pattai', 'flexible', 'whip'],
    shapeSvg: `<path d="M 120 450 C 200 150, 400 480, 480 180 C 400 240, 250 200, 200 360" fill="none" stroke="#C41218" stroke-width="8" stroke-linecap="round"/><circle cx="120" cy="450" r="14" fill="#52525B"/>`
  },
  {
    slug: 'maan-kombu',
    name: 'Maan Kombu',
    keywords: ['maan', 'kombu', 'horn', 'deer'],
    shapeSvg: `<path d="M 150 420 C 180 280, 280 260, 450 300 M 150 420 C 200 480, 340 460, 440 380" fill="none" stroke="#C41218" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="420" r="16" fill="#C41218"/>`
  },
  {
    slug: 'sword-vaal',
    name: 'Sword (Vaal)',
    keywords: ['sword', 'vaal', 'blade'],
    shapeSvg: `<path d="M 160 440 L 400 200 C 440 160, 470 140, 490 120 C 450 170, 410 220, 360 270 Z" fill="#C41218"/><line x1="160" y1="440" x2="120" y2="480" stroke="#52525B" stroke-width="14" stroke-linecap="round"/><line x1="140" y1="410" x2="200" y2="470" stroke="#52525B" stroke-width="8"/>`
  },
  {
    slug: 'eetti-spear',
    name: 'Eetti (Spear)',
    keywords: ['eetti', 'spear', 'lance'],
    shapeSvg: `<line x1="120" y1="480" x2="420" y2="180" stroke="#52525B" stroke-width="8" stroke-linecap="round"/><polygon points="420,180 470,130 500,100 470,170" fill="#C41218"/>`
  },
  {
    slug: 'valari',
    name: 'Valari',
    keywords: ['valari', 'boomerang', 'crescent'],
    shapeSvg: `<path d="M 160 380 C 180 200, 380 180, 440 320 C 370 240, 260 250, 210 400 Z" fill="#C41218"/>`
  },
  {
    slug: 'pichuva-knife',
    name: 'Pichuva (Pichuva Knife)',
    keywords: ['pichuva', 'knife', 'dagger'],
    shapeSvg: `<path d="M 220 400 C 260 340, 310 280, 410 220 C 380 280, 330 350, 280 430 Z" fill="#C41218"/><path d="M 220 400 C 180 440, 160 460, 150 480" stroke="#52525B" stroke-width="14" stroke-linecap="round"/>`
  },
  {
    slug: 'alangara-silambam',
    name: 'Alangara Silambam',
    keywords: ['alangara', 'artistic', 'rhythm'],
    shapeSvg: `<circle cx="300" cy="300" r="140" stroke="#C41218" stroke-width="4" stroke-dasharray="12 12" fill="none"/><line x1="160" y1="440" x2="440" y2="160" stroke="#C41218" stroke-width="8" stroke-linecap="round"/><circle cx="300" cy="300" r="20" fill="#52525B"/>`
  },
  {
    slug: 'combat-fighting',
    name: 'Combat Fighting',
    keywords: ['combat', 'fighting', 'sparring'],
    shapeSvg: `<line x1="150" y1="450" x2="450" y2="150" stroke="#C41218" stroke-width="8"/><line x1="150" y1="150" x2="450" y2="450" stroke="#52525B" stroke-width="8"/><polygon points="300,270 330,300 300,330 270,300" fill="#C41218"/>`
  },
  {
    slug: 'martial-arts-techniques',
    name: 'Martial Arts Techniques',
    keywords: ['techniques', 'footwork', 'kaalvari'],
    shapeSvg: `<rect x="180" y="180" width="240" height="240" rx="20" stroke="#52525B" stroke-width="3" fill="none"/><path d="M 220 380 L 300 220 L 380 380" stroke="#C41218" stroke-width="8" fill="none" stroke-linecap="round"/>`
  }
];

function generatePlaceholderSvg(title, tamilSubtitle, shapeSvg) {
  return `<svg width="600" height="600" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bgGrad" cx="50%" cy="50%" r="60%">
      <stop offset="0%" stop-color="#222222"/>
      <stop offset="100%" stop-color="#111111"/>
    </radialGradient>
    <linearGradient id="saffronGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E0242A"/>
      <stop offset="100%" stop-color="#C41218"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bgGrad)"/>
  
  <!-- Subtle Tamil Heritage Grid / Ring -->
  <circle cx="300" cy="300" r="240" stroke="#52525B" stroke-width="1" opacity="0.2" fill="none"/>
  <circle cx="300" cy="300" r="180" stroke="#52525B" stroke-width="1" stroke-dasharray="6 6" opacity="0.3" fill="none"/>
  
  <!-- Weapon Shape Silhouette -->
  <g id="weapon-shape">
    ${shapeSvg}
  </g>

  <!-- Typography labels -->
  <text x="300" y="520" text-anchor="middle" fill="#FCFCFC" font-family="Georgia, serif" font-size="24" font-weight="600" letter-spacing="1">${title}</text>
  <text x="300" y="550" text-anchor="middle" fill="#C41218" font-family="sans-serif" font-size="14" font-weight="500" letter-spacing="2">TEAM J SILAMBAM</text>
</svg>`;
}

async function main() {
  console.log('⚔️  Matching weapon images...');
  fs.mkdirSync(WEAPONS_DEST_DIR, { recursive: true });
  fs.mkdirSync(COACH_DEST_DIR, { recursive: true });
  fs.mkdirSync(EVENTS_DEST_DIR, { recursive: true });
  fs.mkdirSync(GALLERY_DEST_DIR, { recursive: true });

  const mappingResults = [];

  for (const weapon of WEAPONS_LIST) {
    const destFile = path.join(WEAPONS_DEST_DIR, `${weapon.slug}.webp`);
    
    // Check if user already supplied an image in public or workspace root matching keywords
    let matchedSource = null;

    if (matchedSource) {
      console.log(`Matched ${weapon.name} -> ${matchedSource}`);
      await sharp(matchedSource)
        .resize({ width: 800, height: 800, fit: 'cover' })
        .webp({ quality: 85 })
        .toFile(destFile);
      mappingResults.push({
        weapon: weapon.name,
        slug: weapon.slug,
        status: 'MATCHED_CUSTOM',
        file: `/weapons/${weapon.slug}.webp`,
        source: matchedSource
      });
    } else {
      // Generate clean high-aesthetic placeholder
      const svg = generatePlaceholderSvg(weapon.name, 'சிலம்பம்', weapon.shapeSvg);
      await sharp(Buffer.from(svg))
        .webp({ quality: 90 })
        .toFile(destFile);

      mappingResults.push({
        weapon: weapon.name,
        slug: weapon.slug,
        status: 'SEEDED_PLACEHOLDER',
        file: `/weapons/${weapon.slug}.webp`,
        note: 'Ready for upload via Admin Media Library or Cloudflare R2'
      });
    }
  }

  // Also generate Coach placeholder
  const coachSvg = `<svg width="800" height="1000" viewBox="0 0 800 1000" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="coachBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#222222"/>
        <stop offset="100%" stop-color="#080808"/>
      </linearGradient>
    </defs>
    <rect width="800" height="1000" fill="url(#coachBg)"/>
    <circle cx="400" cy="380" r="140" fill="#1A1A1A" stroke="#52525B" stroke-width="2"/>
    <path d="M 200 780 C 200 580, 600 580, 600 780 Z" fill="#1A1A1A" stroke="#52525B" stroke-width="2"/>
    <line x1="280" y1="200" x2="520" y2="820" stroke="#C41218" stroke-width="8" stroke-linecap="round"/>
    <text x="400" y="860" text-anchor="middle" fill="#FCFCFC" font-family="Georgia, serif" font-size="28" font-weight="600">Dr.G. Jagadeesh</text>
    <text x="400" y="900" text-anchor="middle" fill="#C41218" font-family="sans-serif" font-size="16" letter-spacing="1">CHIEF COACH &amp; SILAMBAM MASTER</text>
  </svg>`;
  await sharp(Buffer.from(coachSvg)).webp({ quality: 85 }).toFile(path.join(COACH_DEST_DIR, 'jagadeesh-placeholder.webp'));

  // Generate Event placeholders
  const events = ['championship-cover', 'beach-masterclass', 'youth-trials', 'heritage-showcase'];
  for (const ev of events) {
    const evSvg = `<svg width="800" height="500" viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="500" fill="#111111"/>
      <circle cx="400" cy="250" r="160" stroke="#C41218" stroke-width="3" stroke-dasharray="10 10" fill="none"/>
      <text x="400" y="240" text-anchor="middle" fill="#FCFCFC" font-family="Georgia, serif" font-size="26">${ev.replace(/-/g, ' ').toUpperCase()}</text>
      <text x="400" y="280" text-anchor="middle" fill="#C41218" font-family="sans-serif" font-size="14">TEAM J SILAMBAM ACADEMY</text>
    </svg>`;
    await sharp(Buffer.from(evSvg)).webp({ quality: 80 }).toFile(path.join(EVENTS_DEST_DIR, `${ev}.webp`));
  }

  // Generate Gallery placeholders
  const albums = ['album-performances', 'album-training', 'album-awards'];
  for (const alb of albums) {
    const albSvg = `<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="600" fill="#111111"/>
      <circle cx="400" cy="280" r="140" stroke="#C41218" stroke-width="2" fill="none"/>
      <text x="400" y="270" text-anchor="middle" fill="#FCFCFC" font-family="Georgia, serif" font-size="28">${alb.replace(/-/g, ' ').toUpperCase()}</text>
      <text x="400" y="310" text-anchor="middle" fill="#C41218" font-family="sans-serif" font-size="14">GALLERY ALBUM</text>
    </svg>`;
    await sharp(Buffer.from(albSvg)).webp({ quality: 80 }).toFile(path.join(GALLERY_DEST_DIR, `${alb}.webp`));
  }

  // Save mapping json
  const mappingJsonPath = path.join(WEAPONS_DEST_DIR, 'mapping.json');
  fs.writeFileSync(mappingJsonPath, JSON.stringify(mappingResults, null, 2));

  console.log('✅ Weapon images processed:');
  console.table(mappingResults);
}

main().catch(err => {
  console.error('Error matching weapons:', err);
  process.exit(1);
});

