// Opens HEADED Chromium with a chosen hero material variant injected via route.
// Lets you scroll, move mouse, see animation. Disk untouched.
//
// Usage:
//   node scripts/hero-live-preview.mjs           → opens menu, hot-swap variants
//   node scripts/hero-live-preview.mjs 1         → opens directly with variant 1
//
// Variants (same as iteration batch):
//   0 = baseline       (current bundle, no changes)
//   1 = hiker metal soft   ← RECOMMENDED
//   2 = hiker metal strong
//   3 = hiker faint glow
//   4 = mountain warm darks
//   5 = mountain metal touch
//   6 = combo soft
//   7 = combo glow

import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';

const URL = 'http://localhost:4326/es/';
const BUNDLE_PATH = 'C:/dgd-v2/public/sandia/sandia-bundle/Canvas.BPYIbQDw.js';
const ORIGINAL = readFileSync(BUNDLE_PATH, 'utf8');

// On-disk bundle currently has the variant-1 anchor (with metalness:0.3,roughness:0.55)
const HIKER_MAT_ANCHOR = 'i.jsx("meshStandardMaterial",{attach:"material",color:l,metalness:0.3,roughness:0.55,onBeforeCompile:F,customProgramCacheKey:()=>"hiker-scanner"})';
const MOUNT_MAT_ANCHOR = 'i.jsx("meshStandardMaterial",{attach:"material",emissive:v,emissiveIntensity:1,color:l})';
const COLOR_ANCHOR     = 'l=e.useMemo(()=>new ee(z.gray[50]),[]),v=e.useMemo(()=>new ee(z.gray[950]),[])';
const SPOT_ANCHOR      = 'r=e.useMemo(()=>new ee(z.gold[400]),[])';

const VARIANTS = {
  0: { name: 'baseline (sin cambio sobre disk)',          palette: null, hiker: null },
  1: { name: 'hiker-metal-soft (lo de hoy)',  palette: null, hiker: { metalness: 0.3, roughness: 0.55 } },
  // Blue variants (each one re-tints both hiker+mountain to the chosen palette)
  b1: { name: 'B1 azul + luz oro (cambio mínimo)',  palette: { base: '#1e3a8a', emissive: '#000000', spotlight: null }, hiker: { metalness: 0, roughness: 0.6 } },
  b2: { name: 'B2 azul + luz fría blanca',          palette: { base: '#1e3a8a', emissive: '#000000', spotlight: '#e0e7ff' }, hiker: { metalness: 0.1, roughness: 0.55 } },
  b3: { name: 'B3 NAVY profundo (mi rec)',          palette: { base: '#0c1322', emissive: '#1e40af', spotlight: '#dbeafe' }, hiker: { metalness: 0.2, roughness: 0.5 } },
  b4: { name: 'B4 azul saturado + luz cielo',       palette: { base: '#2563eb', emissive: '#000000', spotlight: '#7dd3fc' }, hiker: { metalness: 0, roughness: 0.7 } },
  b5: { name: 'B5 azul eléctrico sci-fi',           palette: { base: '#1d4ed8', emissive: '#020617', spotlight: '#67e8f9' }, hiker: { metalness: 0.1, roughness: 0.55, emissive: '#60a5fa', emissiveIntensity: 0.15 } },
  // Emissive override variants — keep gold spotlight, force blue via strong self-emission
  b6: { name: 'B6 azul emissive medio (oro intacto)',  palette: { base: '#1e3a8a', emissive: '#1e40af', spotlight: null, mountainEmissiveIntensity: 1.5 }, hiker: { metalness: 0, roughness: 0.6, emissive: '#3b82f6', emissiveIntensity: 0.5 } },
  b7: { name: 'B7 azul emissive FUERTE (max)',         palette: { base: '#1e3a8a', emissive: '#3b82f6', spotlight: null, mountainEmissiveIntensity: 3 }, hiker: { metalness: 0, roughness: 0.6, emissive: '#60a5fa', emissiveIntensity: 1.2 } },
  b8: { name: 'B8 azul saturado + emissive',           palette: { base: '#2563eb', emissive: '#3b82f6', spotlight: null, mountainEmissiveIntensity: 2 }, hiker: { metalness: 0, roughness: 0.6, emissive: '#60a5fa', emissiveIntensity: 0.8 } },
};

const MOUNT_MAT_ANCHOR_ORIG = 'i.jsx("meshStandardMaterial",{attach:"material",emissive:v,emissiveIntensity:1,color:l})';

function patchBundle(src, v) {
  let out = src;
  // Palette = re-tint l, v, and optionally spotlight
  if (v.palette) {
    out = out.replace(COLOR_ANCHOR,
      `l=e.useMemo(()=>new ee('${v.palette.base}'),[]),v=e.useMemo(()=>new ee('${v.palette.emissive}'),[])`);
    if (v.palette.spotlight) {
      out = out.replace(SPOT_ANCHOR, `r=e.useMemo(()=>new ee('${v.palette.spotlight}'),[])`);
    }
    if (v.palette.mountainEmissiveIntensity !== undefined) {
      out = out.replace(MOUNT_MAT_ANCHOR_ORIG,
        `i.jsx("meshStandardMaterial",{attach:"material",emissive:v,emissiveIntensity:${v.palette.mountainEmissiveIntensity},color:l})`);
    }
  }
  // Hiker material overrides — replace whole material call (works for any preceding state)
  if (v.hiker) {
    const props = ['attach:"material"', 'color:l'];
    if (v.hiker.metalness !== undefined)         props.push(`metalness:${v.hiker.metalness}`);
    if (v.hiker.roughness !== undefined)         props.push(`roughness:${v.hiker.roughness}`);
    if (v.hiker.emissive)                        props.push(`emissive:new ee('${v.hiker.emissive}')`);
    if (v.hiker.emissiveIntensity !== undefined) props.push(`emissiveIntensity:${v.hiker.emissiveIntensity}`);
    props.push('onBeforeCompile:F', 'customProgramCacheKey:()=>"hiker-scanner"');
    out = out.replace(HIKER_MAT_ANCHOR,
      `i.jsx("meshStandardMaterial",{${props.join(',')}})`);
  }
  return out;
}

const startVariantArg = (process.argv[2] || 'b4').toLowerCase();
let currentVariantId = VARIANTS[startVariantArg] ? startVariantArg : 'b4';
let currentPatch = patchBundle(ORIGINAL, VARIANTS[currentVariantId]);

const browser = await chromium.launch({
  headless: false,
  args: ['--window-size=1500,950'],
});
const ctx = await browser.newContext({ viewport: { width: 1500, height: 900 } });
await ctx.route('**/sandia-bundle/Canvas.BPYIbQDw.js', async (route) => {
  await route.fulfill({
    status: 200,
    contentType: 'application/javascript',
    body: currentPatch,
  });
});

const page = await ctx.newPage();
console.log(`\nAbriendo variante ${currentVariantId} (${VARIANTS[currentVariantId].name})…`);
await page.goto(URL);

// Console menu
console.log('\n==================================================');
console.log('  CONTROL EN VIVO — escribí un código y Enter:');
console.log('  0  = baseline (sin cambios, pero disk tiene variant 1)');
console.log('  1  = hiker-metal-soft (lo aplicado al disco)');
console.log('  b1 = B1 azul + luz oro');
console.log('  b2 = B2 azul + luz fría');
console.log('  b3 = B3 NAVY profundo');
console.log('  b4 = B4 azul saturado + cielo');
console.log('  b5 = B5 azul eléctrico');
console.log('  b6 = B6 azul emissive medio (oro intacto)');
console.log('  b7 = B7 azul emissive FUERTE');
console.log('  b8 = B8 azul saturado + emissive');
console.log('  q  = cerrar Chrome y terminar');
console.log('==================================================');
console.log(`Ahora viendo: VARIANTE ${currentVariantId} (${VARIANTS[currentVariantId].name})\n`);

const rl = createInterface({ input: process.stdin, output: process.stdout });
rl.on('line', async (line) => {
  const k = line.trim().toLowerCase();
  if (k === 'q' || k === 'quit' || k === 'exit') {
    console.log('Cerrando…');
    await browser.close();
    process.exit(0);
  }
  if (VARIANTS[k]) {
    currentVariantId = k;
    currentPatch = patchBundle(ORIGINAL, VARIANTS[k]);
    console.log(`→ Cambiando a VARIANTE ${k} (${VARIANTS[k].name}). Recargando…`);
    try {
      await page.reload();
    } catch (e) {
      console.log('(no se pudo recargar, el browser quizá se cerró)');
    }
  } else {
    console.log('No entiendo. Usá 0, 1, b1, b2, b3, b4, b5, o q.');
  }
});

// Detect manual browser close (only exit when the whole BROWSER closes, not just the page)
browser.on('disconnected', () => {
  console.log('Browser cerrado. Bye.');
  process.exit(0);
});

// Keep the process alive on its own
setInterval(() => {}, 60000);
