// Compress all PNGs to WebP with size-appropriate dimensions and quality.
// Targets:
//   * Gallery backgrounds (1920×1080):  → WebP q=82, max 1920w
//   * Hero objects (helmet/rope/etc):  → WebP q=85, max 800w
//   * Project tiles (1920×1080):       → WebP q=82, max 1600w
//   * Icons (UI):                       → WebP q=88, max 256w
//
// PNGs are kept as fallback (for browsers that don't support WebP — but
// modern Safari/Chrome/Firefox all do). The HTML transform will update
// references from .png → .webp.
import sharp from 'sharp';
import { readdirSync, statSync, mkdirSync, existsSync } from 'node:fs';
import { join, basename, extname } from 'node:path';

const TARGETS = [
  // [src dir, name pattern, max width, quality]
  { dir: 'C:/dgd-v2/public/sandia/pictures',          pattern: /^dgd-gallery-\d+\.png$/, w: 1920, q: 82 },
  { dir: 'C:/dgd-v2/public/sandia/pictures',          pattern: /^dgd-(helmet|iceaxe|rope|rock-1|rock-2)\.png$/, w: 800, q: 85 },
  { dir: 'C:/dgd-v2/public/sandia/pictures/projects', pattern: /^dgd-tile-[a-z-]+\.png$/, w: 1600, q: 82 },
  { dir: 'C:/dgd-v2/public/imagenes/iconos',          pattern: /^dgd-icon-[a-z-]+\.png$/, w: 256, q: 88 },
];

async function processOne(srcPath, maxW, quality) {
  const webpPath = srcPath.replace(/\.png$/, '.webp');
  const beforeBytes = statSync(srcPath).size;
  await sharp(srcPath)
    .resize({ width: maxW, withoutEnlargement: true })
    .webp({ quality, effort: 6, smartSubsample: true })
    .toFile(webpPath);
  const afterBytes = statSync(webpPath).size;
  const reductionPct = ((1 - afterBytes / beforeBytes) * 100).toFixed(1);
  console.log(`  ${basename(srcPath)} ${(beforeBytes/1024).toFixed(0)}KB → ${basename(webpPath)} ${(afterBytes/1024).toFixed(0)}KB  (-${reductionPct}%)`);
  return { before: beforeBytes, after: afterBytes };
}

let totalBefore = 0, totalAfter = 0, fileCount = 0;
for (const t of TARGETS) {
  if (!existsSync(t.dir)) continue;
  console.log(`\n=== ${t.dir.split('/').slice(-2).join('/')}  →  max ${t.w}w q${t.q} ===`);
  const files = readdirSync(t.dir).filter(f => t.pattern.test(f));
  for (const f of files) {
    const r = await processOne(join(t.dir, f), t.w, t.q);
    totalBefore += r.before;
    totalAfter += r.after;
    fileCount++;
  }
}
console.log(`\n>>> ${fileCount} files compressed.`);
console.log(`>>> Total: ${(totalBefore/1024/1024).toFixed(1)}MB → ${(totalAfter/1024/1024).toFixed(1)}MB`);
console.log(`>>> Saved: ${((1 - totalAfter/totalBefore) * 100).toFixed(1)}% (${((totalBefore - totalAfter)/1024/1024).toFixed(1)}MB)`);
