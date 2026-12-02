import { execSync } from 'node:child_process';

console.log('=== Running TEAM J Silambam Academy Asset Setup ===');
try {
  execSync('node scripts/generate-frames-json.mjs', { stdio: 'inherit' });
  execSync('node scripts/match-weapon-images.mjs', { stdio: 'inherit' });
  console.log('=== All assets processed successfully! ===');
} catch (err) {
  console.error('Asset setup failed:', err);
  process.exit(1);
}

