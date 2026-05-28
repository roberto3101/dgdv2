// Convert the 3 valid transparent-bg PNGs to WebP and replace cambiaesteicono-* files.
// libro + infinity are skipped because remove.bg returned blank alpha for them.
import sharp from 'sharp';
import { existsSync, statSync } from 'node:fs';

const SRC_DIR = 'C:/Users/user/Downloads';
const DST_DIR = 'C:/dgd-v2/public/sandia/pictures';

const MAP = [
  ['cambiaesteicono-calculadora-removebg-preview.png', 'cambiaesteicono-calculadora.webp'],
  ['cambiaesteicono-cubo-server-removebg-preview.png', 'cambiaesteicono-cubo-server.webp'],
  ['cambiaesteicono-cumbre-removebg-preview.png',      'cambiaesteicono-cumbre.webp'],
];

const SKIPPED = [
  ['cambiaesteicono-libro-removebg-preview.png',   'cambiaesteicono-libro.webp'],
  ['cambiaesteicono-infinity-removebg-preview.png','cambiaesteicono-infinity.webp'],
];

for (const [src, dst] of MAP) {
  const srcPath = `${SRC_DIR}/${src}`;
  const dstPath = `${DST_DIR}/${dst}`;
  if (!existsSync(srcPath)) { console.warn(`MISSING SRC: ${src}`); continue; }

  const before = existsSync(dstPath) ? statSync(dstPath).size : 0;

  await sharp(srcPath)
    .resize({ width: 512, height: 512, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 90, alphaQuality: 95, effort: 6 })
    .toFile(dstPath);

  const after = statSync(dstPath).size;
  console.log(`OK ${dst}  ${before}B -> ${after}B`);
}

console.log('\nSKIPPED (remove.bg returned blank alpha, source too light):');
for (const [src] of SKIPPED) {
  const srcPath = `${SRC_DIR}/${src}`;
  const size = existsSync(srcPath) ? statSync(srcPath).size : 0;
  console.log(`  - ${src} (${size}B)`);
}
