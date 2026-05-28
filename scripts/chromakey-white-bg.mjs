// Color-to-alpha: remove near-white background from the 2 icons that remove.bg botched.
// Sources are the original Gemini PNGs (libro + infinity) which have flat #fff bg.
import sharp from 'sharp';
import { existsSync, statSync } from 'node:fs';

const PAIRS = [
  ['C:/Users/user/Downloads/tengosueno/Gemini_Generated_Image_v4gl0nv4gl0nv4gl.png',
   'C:/dgd-v2/public/sandia/pictures/cambiaesteicono-libro.webp'],
  ['C:/Users/user/Downloads/tengosueno/Gemini_Generated_Image_s4uuu0s4uuu0s4uu.png',
   'C:/dgd-v2/public/sandia/pictures/cambiaesteicono-infinity.webp'],
];

// Threshold: any pixel whose RGB are all >= THRESH becomes fully transparent.
// Pixels above SOFT but below THRESH get proportional alpha (soft edge anti-alias).
const THRESH = 245;
const SOFT   = 215;

for (const [src, dst] of PAIRS) {
  if (!existsSync(src)) { console.warn(`MISSING SRC: ${src}`); continue; }

  // Read as raw RGBA at a downscaled size (keep aspect, max 512px).
  const img = sharp(src).resize({ width: 512, height: 512, fit: 'inside', withoutEnlargement: true }).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info; // channels === 4 thanks to ensureAlpha

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const m = Math.min(r, g, b);
    if (m >= THRESH) {
      data[i + 3] = 0;
    } else if (m >= SOFT) {
      // smooth ramp: alpha 255→0 as m goes SOFT→THRESH
      const t = (m - SOFT) / (THRESH - SOFT);
      data[i + 3] = Math.round(255 * (1 - t));
    }
  }

  const before = existsSync(dst) ? statSync(dst).size : 0;
  await sharp(data, { raw: { width, height, channels } })
    .webp({ quality: 90, alphaQuality: 95, effort: 6 })
    .toFile(dst);
  const after = statSync(dst).size;
  console.log(`OK ${dst.split('/').pop()}  ${before}B -> ${after}B`);
}
