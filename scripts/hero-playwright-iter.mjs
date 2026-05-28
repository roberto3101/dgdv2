// Iterates hero material variants by intercepting Canvas.BPYIbQDw.js requests
// and serving a modified version per variant. Disk untouched — pure in-memory.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTDIR = 'C:/dgd-v2/scripts/character-candidates/hero-iter-real';
mkdirSync(OUTDIR, { recursive: true });

const URL = 'http://localhost:4326/es/';
const BUNDLE_PATH = 'C:/dgd-v2/public/sandia/sandia-bundle/Canvas.BPYIbQDw.js';
const ORIGINAL = readFileSync(BUNDLE_PATH, 'utf8');

// Anchor strings from the bundle (verified earlier):
const HIKER_MAT_ANCHOR = 'i.jsx("meshStandardMaterial",{attach:"material",color:l,onBeforeCompile:F,customProgramCacheKey:()=>"hiker-scanner"})';
const MOUNT_MAT_ANCHOR = 'i.jsx("meshStandardMaterial",{attach:"material",emissive:v,emissiveIntensity:1,color:l})';
const COLOR_ANCHOR     = 'l=e.useMemo(()=>new ee(z.gray[50]),[]),v=e.useMemo(()=>new ee(z.gray[950]),[])';

function patchBundle(src, { hiker, mountain, colors }) {
  let out = src;
  if (colors) {
    const lExpr = colors.hiker || 'z.gray[50]';
    const vExpr = colors.mountainEm || 'z.gray[950]';
    out = out.replace(COLOR_ANCHOR, `l=e.useMemo(()=>new ee(${lExpr}),[]),v=e.useMemo(()=>new ee(${vExpr}),[])`);
  }
  if (hiker) {
    const extra = [];
    if (hiker.metalness !== undefined)         extra.push(`metalness:${hiker.metalness}`);
    if (hiker.roughness !== undefined)         extra.push(`roughness:${hiker.roughness}`);
    if (hiker.emissive)                        extra.push(`emissive:new ee('${hiker.emissive}')`);
    if (hiker.emissiveIntensity !== undefined) extra.push(`emissiveIntensity:${hiker.emissiveIntensity}`);
    if (extra.length) {
      const newProps = `i.jsx("meshStandardMaterial",{attach:"material",color:l,${extra.join(',')},onBeforeCompile:F,customProgramCacheKey:()=>"hiker-scanner"})`;
      out = out.replace(HIKER_MAT_ANCHOR, newProps);
    }
  }
  if (mountain) {
    const extra = [];
    if (mountain.metalness !== undefined)         extra.push(`metalness:${mountain.metalness}`);
    if (mountain.roughness !== undefined)         extra.push(`roughness:${mountain.roughness}`);
    if (mountain.emissive)                        extra.push(`emissive:new ee('${mountain.emissive}')`);
    if (mountain.emissiveIntensity !== undefined) extra.push(`emissiveIntensity:${mountain.emissiveIntensity}`);
    if (extra.length) {
      // Replace the whole material call — overrides default emissive/emissiveIntensity if specified
      const props = ['attach:"material"', 'color:l'];
      // Default emissive/intensity unless overridden
      props.push(mountain.emissive ? `emissive:new ee('${mountain.emissive}')` : 'emissive:v');
      props.push(mountain.emissiveIntensity !== undefined ? `emissiveIntensity:${mountain.emissiveIntensity}` : 'emissiveIntensity:1');
      if (mountain.metalness !== undefined) props.push(`metalness:${mountain.metalness}`);
      if (mountain.roughness !== undefined) props.push(`roughness:${mountain.roughness}`);
      const newCall = `i.jsx("meshStandardMaterial",{${props.join(',')}})`;
      out = out.replace(MOUNT_MAT_ANCHOR, newCall);
    }
  }
  return out;
}

const VARIANTS = [
  {
    name: '0-baseline',
    note: 'Original production exactly (no patches)',
    hiker: null, mountain: null,
  },
  {
    name: '1-hiker-metal-soft',
    note: 'Hiker subtle metal sheen — nada más',
    hiker: { metalness: 0.3, roughness: 0.55 }, mountain: null,
  },
  {
    name: '2-hiker-metal-strong',
    note: 'Hiker metal pronunciado',
    hiker: { metalness: 0.55, roughness: 0.35 }, mountain: null,
  },
  {
    name: '3-hiker-faint-glow',
    note: 'Hiker metal soft + emisivo muy sutil',
    hiker: { metalness: 0.3, roughness: 0.55, emissive: '#facc15', emissiveIntensity: 0.06 }, mountain: null,
  },
  {
    name: '4-mountain-warm-darks',
    note: 'Montaña: cambio emisivo a marrón oscuro (no más brillo, pero más cálido)',
    hiker: null, mountain: { emissive: '#1a0f06', emissiveIntensity: 1 },
  },
  {
    name: '5-mountain-metal-touch',
    note: 'Montaña ligeramente metálica (más reflejos del spotlight)',
    hiker: null, mountain: { metalness: 0.12, roughness: 0.85 },
  },
  {
    name: '6-combo-soft',
    note: 'Hiker metal soft + montaña metal touch',
    hiker: { metalness: 0.3, roughness: 0.55 }, mountain: { metalness: 0.12, roughness: 0.85 },
  },
  {
    name: '7-combo-glow',
    note: 'Combo + hiker glow sutil + emisivo cálido montaña',
    hiker: { metalness: 0.3, roughness: 0.55, emissive: '#facc15', emissiveIntensity: 0.06 },
    mountain: { metalness: 0.12, roughness: 0.85, emissive: '#1a0f06', emissiveIntensity: 1 },
  },
];

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });

let currentPatch = ORIGINAL;
// Route handler reads currentPatch at call time so we can swap per variant
await ctx.route('**/sandia-bundle/Canvas.BPYIbQDw.js', async (route) => {
  await route.fulfill({
    status: 200,
    contentType: 'application/javascript',
    body: currentPatch,
  });
});

const page = await ctx.newPage();
page.on('console', m => { if (m.type() === 'error') console.log('  [browser err]', m.text().slice(0, 200)); });
page.on('pageerror', e => console.log('  [browser pageerror]', e.message.slice(0, 200)));

for (const v of VARIANTS) {
  console.log(`\n${v.name}: ${v.note}`);
  currentPatch = patchBundle(ORIGINAL, v);
  // Save the patched JS for debugging
  writeFileSync(join(OUTDIR, `${v.name}.patched-snippet.js`),
    [HIKER_MAT_ANCHOR, MOUNT_MAT_ANCHOR, COLOR_ANCHOR]
      .map(a => `// Anchor: ${a.slice(0,60)}...\n`)
      .join('') +
    '\n// Diff vs original — check that anchors got replaced:\n' +
    (currentPatch === ORIGINAL ? '// NO CHANGES (baseline)\n' :
      currentPatch.length === ORIGINAL.length && currentPatch === ORIGINAL
        ? '// SAME LENGTH BUT NO ANCHOR HIT?\n'
        : `// Length: ${ORIGINAL.length} -> ${currentPatch.length}\n`)
  );

  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  // Scroll to hero region
  await page.evaluate(() => {
    const sec = document.querySelector('.section-2');
    if (sec) sec.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await page.waitForTimeout(2500);

  // Capture full viewport screenshot (the hero animation is in viewport after scroll)
  const out = join(OUTDIR, `${v.name}.png`);
  await page.screenshot({ path: out, fullPage: false });
  console.log(`  -> ${out}`);
}

await browser.close();
console.log('\nAll variants saved to:', OUTDIR);
console.log('Production bundle on disk: UNTOUCHED.');
