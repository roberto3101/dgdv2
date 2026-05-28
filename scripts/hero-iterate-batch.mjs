// Renders multiple hero material variations and produces a side-by-side grid.
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';

const OUTDIR = 'C:/dgd-v2/scripts/character-candidates/hero-iter';
mkdirSync(OUTDIR, { recursive: true });

const BLENDER = 'C:/Program Files/Blender Foundation/Blender 5.1/blender.exe';
const SCRIPT  = 'C:/dgd-v2/scripts/hero-iterate.py';

// === Variants to test (modest, safe polish — NO bright emissive on mountain) ===
const VARIANTS = [
  {
    name: '0-baseline',
    note: 'Current production exactly (gray base, dark emissive)',
    hiker:    { color:'#fafafa', metalness:0,    roughness:1,    emissive:'#000000', emissiveIntensity:0   },
    mountain: { color:'#fafafa', metalness:0,    roughness:1,    emissive:'#030712', emissiveIntensity:1   },
  },
  {
    name: '1-metallic-hiker-only',
    note: 'Hiker more metallic — mountain untouched',
    hiker:    { color:'#fafafa', metalness:0.35, roughness:0.55, emissive:'#000000', emissiveIntensity:0   },
    mountain: { color:'#fafafa', metalness:0,    roughness:1,    emissive:'#030712', emissiveIntensity:1   },
  },
  {
    name: '2-metallic-hiker-warm',
    note: 'Hiker metallic + slightly warm base tone',
    hiker:    { color:'#f5e9d3', metalness:0.35, roughness:0.55, emissive:'#000000', emissiveIntensity:0   },
    mountain: { color:'#fafafa', metalness:0,    roughness:1,    emissive:'#030712', emissiveIntensity:1   },
  },
  {
    name: '3-hiker-faint-glow',
    note: 'Hiker metallic + very faint warm emissive (heroic lit)',
    hiker:    { color:'#fafafa', metalness:0.35, roughness:0.55, emissive:'#facc15', emissiveIntensity:0.05},
    mountain: { color:'#fafafa', metalness:0,    roughness:1,    emissive:'#030712', emissiveIntensity:1   },
  },
  {
    name: '4-mountain-deeper',
    note: 'Hiker metallic + mountain emissive a touch warmer (NOT brighter)',
    hiker:    { color:'#fafafa', metalness:0.35, roughness:0.55, emissive:'#000000', emissiveIntensity:0   },
    mountain: { color:'#fafafa', metalness:0.1,  roughness:0.85, emissive:'#1c1410', emissiveIntensity:1   },
  },
  {
    name: '5-combo',
    note: 'Combo: metallic hiker w/faint glow + slightly metallic mountain',
    hiker:    { color:'#f5e9d3', metalness:0.35, roughness:0.55, emissive:'#facc15', emissiveIntensity:0.05},
    mountain: { color:'#fafafa', metalness:0.1,  roughness:0.85, emissive:'#1c1410', emissiveIntensity:1   },
  },
];

// Render each variant
for (const v of VARIANTS) {
  const paramsPath = join(OUTDIR, `${v.name}.json`);
  const outPath    = join(OUTDIR, `${v.name}.png`);
  writeFileSync(paramsPath, JSON.stringify({ ...v, frame: 30 }, null, 2));

  console.log(`\n=== Rendering ${v.name}: ${v.note}`);
  const res = spawnSync(BLENDER, [
    '--background', '--python', SCRIPT, '--', paramsPath, outPath
  ], { stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });

  if (res.status !== 0) {
    console.error(`FAIL ${v.name}:`, res.stderr?.slice(-400) || res.stdout?.slice(-400));
  } else {
    const tail = (res.stdout || '').split('\n').filter(l => l.includes('DONE') || l.includes('center')).join(' | ');
    console.log(`OK ${v.name}  ${tail}`);
  }
}

console.log('\nAll variants saved to:', OUTDIR);
