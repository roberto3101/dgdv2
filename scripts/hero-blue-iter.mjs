// Render blue/black palette variants for the hero scene via Playwright route interception.
// Disk untouched.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTDIR = 'C:/dgd-v2/scripts/character-candidates/hero-blue';
mkdirSync(OUTDIR, { recursive: true });

const URL = 'http://localhost:4326/es/';
const BUNDLE_PATH = 'C:/dgd-v2/public/sandia/sandia-bundle/Canvas.BPYIbQDw.js';
const ORIGINAL = readFileSync(BUNDLE_PATH, 'utf8');

// Anchors confirmed via grep
const COLOR_ANCHOR     = 'l=e.useMemo(()=>new ee(z.gray[50]),[]),v=e.useMemo(()=>new ee(z.gray[950]),[])';
const SPOT_ANCHOR      = 'r=e.useMemo(()=>new ee(z.gold[400]),[])';   // ut function (Canvas) — fog + spotlight color
const HIKER_MAT_ANCHOR_v1 = 'i.jsx("meshStandardMaterial",{attach:"material",color:l,metalness:0.3,roughness:0.55,onBeforeCompile:F,customProgramCacheKey:()=>"hiker-scanner"})';
const MOUNT_MAT_ANCHOR    = 'i.jsx("meshStandardMaterial",{attach:"material",emissive:v,emissiveIntensity:1,color:l})';

function patch(src, { baseColor, mountainEmissive, spotlightColor, hikerMetal, hikerRough, hikerEmissive, hikerEmIntensity }) {
  let out = src;

  // Base color (used by both hiker AND mountain)
  out = out.replace(COLOR_ANCHOR,
    `l=e.useMemo(()=>new ee('${baseColor}'),[]),v=e.useMemo(()=>new ee('${mountainEmissive}'),[])`);

  // Spotlight + fog color
  if (spotlightColor) {
    // SPOT_ANCHOR may appear multiple times — pick the one in the ut/Canvas wrapper
    const allMatches = [...out.matchAll(new RegExp(SPOT_ANCHOR.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'))];
    if (allMatches.length) {
      out = out.replace(SPOT_ANCHOR, `r=e.useMemo(()=>new ee('${spotlightColor}'),[])`);
    }
  }

  // Hiker material
  const hikerProps = ['attach:"material"', 'color:l'];
  if (hikerMetal !== undefined)     hikerProps.push(`metalness:${hikerMetal}`);
  if (hikerRough !== undefined)     hikerProps.push(`roughness:${hikerRough}`);
  if (hikerEmissive)                hikerProps.push(`emissive:new ee('${hikerEmissive}')`);
  if (hikerEmIntensity !== undefined) hikerProps.push(`emissiveIntensity:${hikerEmIntensity}`);
  hikerProps.push('onBeforeCompile:F', 'customProgramCacheKey:()=>"hiker-scanner"');
  out = out.replace(HIKER_MAT_ANCHOR_v1,
    `i.jsx("meshStandardMaterial",{${hikerProps.join(',')}})`);

  return out;
}

const VARIANTS = [
  {
    name: 'B1-blue-keep-gold-light',
    note: 'Base azul corporativo, spotlight oro IGUAL (azul + luz dorada → tono mezclado)',
    baseColor: '#1e3a8a',       // Tailwind blue-800
    mountainEmissive: '#000000',
    spotlightColor: null,        // keep current gold
    hikerMetal: 0, hikerRough: 0.6,
  },
  {
    name: 'B2-blue-cool-light',
    note: 'Base azul + spotlight blanco frío (cinematic moonlit)',
    baseColor: '#1e3a8a',
    mountainEmissive: '#000000',
    spotlightColor: '#e0e7ff',   // cool icy white
    hikerMetal: 0.1, hikerRough: 0.55,
  },
  {
    name: 'B3-navy-deep',
    note: 'Navy profundo + emissive azul medio (montaña glow desde dentro)',
    baseColor: '#0c1322',
    mountainEmissive: '#1e40af',
    spotlightColor: '#dbeafe',
    hikerMetal: 0.2, hikerRough: 0.5,
  },
  {
    name: 'B4-blue-black-stark',
    note: 'Azul saturado + negro puro + spotlight azul cielo',
    baseColor: '#2563eb',
    mountainEmissive: '#000000',
    spotlightColor: '#7dd3fc',   // sky-300
    hikerMetal: 0, hikerRough: 0.7,
  },
  {
    name: 'B5-electric',
    note: 'Azul eléctrico + spotlight cyan + hiker glow azul (sci-fi corporativo)',
    baseColor: '#1d4ed8',
    mountainEmissive: '#020617', // slate-950
    spotlightColor: '#67e8f9',   // cyan-300
    hikerMetal: 0.1, hikerRough: 0.55,
    hikerEmissive: '#60a5fa', hikerEmIntensity: 0.15,
  },
];

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });

let currentPatch = ORIGINAL;
await ctx.route('**/sandia-bundle/Canvas.BPYIbQDw.js', async (route) => {
  await route.fulfill({ status: 200, contentType: 'application/javascript', body: currentPatch });
});

const page = await ctx.newPage();
page.on('pageerror', e => console.log('  [pageerror]', e.message.slice(0, 200)));

for (const v of VARIANTS) {
  console.log(`\n${v.name}: ${v.note}`);
  currentPatch = patch(ORIGINAL, v);
  // Sanity: changed?
  if (currentPatch === ORIGINAL) console.log('  WARN: patch produced no changes (anchor miss)');

  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.evaluate(() => {
    const s = document.querySelector('.section-2');
    if (s) s.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await page.waitForTimeout(2500);
  const out = join(OUTDIR, `${v.name}.png`);
  await page.screenshot({ path: out, fullPage: false });
  console.log(`  -> ${out}`);
}

await browser.close();
console.log('\nDONE. Disk: untouched.');
