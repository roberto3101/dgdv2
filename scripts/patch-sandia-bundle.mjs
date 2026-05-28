// Patch JS chunks inside public/sandia/sandia-bundle/ so they request assets
// from /sandia/models/, /sandia/pictures/, /sandia/videos/ instead of /models/,
// /pictures/, /videos/ (which would 404 in DGD).
//
// Idempotent: re-running is safe; the regex won't match already-patched paths
// because "/sandia/models/" doesn't contain "\"/models/".

import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BUNDLE_DIR = 'C:/dgd-v2/public/sandia/sandia-bundle';

const REPLACEMENTS = [
  // Quoted absolute asset paths
  [/(["'`])\/models\//g, '$1/sandia/models/'],
  [/(["'`])\/pictures\//g, '$1/sandia/pictures/'],
  [/(["'`])\/videos\//g, '$1/sandia/videos/'],
  [/(["'`])\/_image\//g, '$1/sandia/_image/'],
  [/(["'`])\/_image\?/g, '$1/sandia/_image?'],
  // _astro chunks loaded dynamically (rare — usually already relative)
  [/(["'`])\/_astro\//g, '$1/sandia/sandia-bundle/'],
];

function patch(file) {
  const before = readFileSync(file, 'utf8');
  let after = before;
  for (const [re, to] of REPLACEMENTS) after = after.replace(re, to);
  if (before === after) return false;
  writeFileSync(file, after, 'utf8');
  return true;
}

let touched = 0;
for (const name of readdirSync(BUNDLE_DIR)) {
  const file = join(BUNDLE_DIR, name);
  if (!statSync(file).isFile()) continue;
  if (!/\.(js|css|mjs)$/i.test(name)) continue;
  if (patch(file)) {
    console.log(`patched: ${name}`);
    touched++;
  }
}
console.log(`\nDone. ${touched} files patched.`);
