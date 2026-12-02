import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PROJECT_ROOT = process.cwd();
const RAW_HERO_DIR = path.join(PROJECT_ROOT, 'hero-section-images');
const RAW_MOBILE_HERO_DIR = path.join(PROJECT_ROOT, 'public', 'hero-mob-sequence');
const PUBLIC_HERO_DIR = path.join(PROJECT_ROOT, 'public', 'hero-sequence');
const MOBILE_HERO_DIR = path.join(PUBLIC_HERO_DIR, 'mobile');

// Natural sorting helper
function naturalCompare(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

async function main() {
  console.log('🔄 Checking hero frame sequence...');

  fs.mkdirSync(PUBLIC_HERO_DIR, { recursive: true });
  fs.mkdirSync(MOBILE_HERO_DIR, { recursive: true });

  // 1. Desktop frames
  let existingWebp = fs.readdirSync(PUBLIC_HERO_DIR)
    .filter(file => file.endsWith('.webp') && !file.startsWith('.'))
    .sort(naturalCompare);

  if (existingWebp.length === 0 && fs.existsSync(RAW_HERO_DIR)) {
    const rawFiles = fs.readdirSync(RAW_HERO_DIR)
      .filter(file => /\.(jpe?g|png|webp)$/i.test(file))
      .sort(naturalCompare);

    console.log(`Found ${rawFiles.length} raw desktop frame files in ${RAW_HERO_DIR}`);
    console.log('Converting desktop frames to WebP...');

    let idx = 1;
    for (const file of rawFiles) {
      const srcPath = path.join(RAW_HERO_DIR, file);
      const frameNum = String(idx).padStart(4, '0');
      const destDesktop = path.join(PUBLIC_HERO_DIR, `frame_${frameNum}.webp`);

      await sharp(srcPath)
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 80, effort: 4 })
        .toFile(destDesktop);

      if (idx % 40 === 0 || idx === rawFiles.length) {
        console.log(`  Desktop frame ${idx}/${rawFiles.length}`);
      }
      idx++;
    }

    existingWebp = fs.readdirSync(PUBLIC_HERO_DIR)
      .filter(file => file.endsWith('.webp') && !file.startsWith('.'))
      .sort(naturalCompare);
  }

  // 2. Portrait Mobile frames from public/hero-mob-sequence
  if (fs.existsSync(RAW_MOBILE_HERO_DIR)) {
    const rawMobileFiles = fs.readdirSync(RAW_MOBILE_HERO_DIR)
      .filter(file => /\.(jpe?g|png|webp)$/i.test(file))
      .sort(naturalCompare);

    if (rawMobileFiles.length > 0) {
      console.log(`Found ${rawMobileFiles.length} portrait mobile frames in ${RAW_MOBILE_HERO_DIR}`);
      console.log('Converting portrait mobile frames to WebP (720px width)...');

      let idx = 1;
      for (const file of rawMobileFiles) {
        const srcPath = path.join(RAW_MOBILE_HERO_DIR, file);
        const frameNum = String(idx).padStart(4, '0');
        const destMobile = path.join(MOBILE_HERO_DIR, `frame_${frameNum}.webp`);

        await sharp(srcPath)
          .resize({ width: 720, withoutEnlargement: true })
          .webp({ quality: 78, effort: 4 })
          .toFile(destMobile);

        if (idx % 40 === 0 || idx === rawMobileFiles.length) {
          console.log(`  Mobile portrait frame ${idx}/${rawMobileFiles.length}`);
        }
        idx++;
      }
    }
  }

  const existingMobileWebp = fs.readdirSync(MOBILE_HERO_DIR)
    .filter(file => file.endsWith('.webp') && !file.startsWith('.'))
    .sort(naturalCompare);

  const frames = existingWebp.map(f => `/hero-sequence/${f}`);
  const mobileFrames = existingMobileWebp.map(f => `/hero-sequence/mobile/${f}`);

  const framesData = {
    count: frames.length,
    mobileCount: mobileFrames.length,
    firstBatch: Math.min(20, frames.length),
    frames,
    mobileFrames,
    totalScrollHeightsDesktop: 4.5,
    totalScrollHeightsMobile: 3.0,
    generatedAt: new Date().toISOString(),
  };

  const framesJsonPath = path.join(PUBLIC_HERO_DIR, 'frames.json');
  fs.writeFileSync(framesJsonPath, JSON.stringify(framesData, null, 2));

  console.log(`✅ Generated ${framesJsonPath} with ${frames.length} desktop frames & ${mobileFrames.length} portrait mobile frames.`);
}

main().catch(err => {
  console.error('Error generating frames:', err);
  process.exit(1);
});
