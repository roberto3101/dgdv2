// Second pass: user re-uploaded libro + infinity with proper transparent bg.
import sharp from 'sharp';
import { statSync, existsSync } from 'node:fs';

const PAIRS = [
  ['C:/Users/user/Downloads/cambiaesteicono-libro-removebg-preview (1).png',
   'C:/dgd-v2/public/sandia/pictures/cambiaesteicono-libro.webp'],
  ['C:/Users/user/Downloads/cambiaesteicono-infinity-removebg-preview (1).png',
   'C:/dgd-v2/public/sandia/pictures/cambiaesteicono-infinity.webp'],
];

for (const [src, dst] of PAIRS) {
  if (!existsSync(src)) { console.warn(`MISSING SRC: ${src}`); continue; }
  const before = existsSync(dst) ? statSync(dst).size : 0;
  await sharp(src)
    .resize({ width: 512, height: 512, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 90, alphaQuality: 95, effort: 6 })
    .toFile(dst);
  const after = statSync(dst).size;
  console.log(`OK ${dst.split('/').pop()}  ${before}B -> ${after}B`);
}
