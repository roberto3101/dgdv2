// Inspect a candidate character GLB: list meshes, materials, bones, animations.
// Used to validate Mixamo-compat before integration.
import { readFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) { console.error('Usage: node inspect-character.mjs <path.glb>'); process.exit(1); }

const buf = readFileSync(file);
// glTF binary: 12-byte header, then JSON chunk
const magic = buf.toString('utf8', 0, 4);
if (magic !== 'glTF') { console.error('Not a GLB'); process.exit(1); }
const jsonLen = buf.readUInt32LE(12);
const json = JSON.parse(buf.toString('utf8', 20, 20 + jsonLen));

console.log('=== ' + file + ' ===');
console.log('Generator:', json.asset?.generator);
console.log('Version:  ', json.asset?.version);
console.log('Meshes:   ', json.meshes?.length ?? 0);
(json.meshes ?? []).forEach((m, i) => console.log('  [' + i + ']', m.name, '— primitives:', m.primitives.length));
console.log('Materials:', json.materials?.length ?? 0);
(json.materials ?? []).forEach((m, i) => console.log('  [' + i + ']', m.name));
console.log('Skins:    ', json.skins?.length ?? 0);
(json.skins ?? []).forEach((s, i) => console.log('  [' + i + ']', s.name, '— joints:', s.joints.length));
console.log('Animations:', json.animations?.length ?? 0);
(json.animations ?? []).forEach((a, i) => console.log('  [' + i + ']', a.name, '— channels:', a.channels.length));
console.log('Nodes:    ', json.nodes?.length ?? 0);
const boneNames = (json.nodes ?? []).map(n => n.name).filter(Boolean);
const mixamoBones = boneNames.filter(n => n.startsWith('mixamorig'));
console.log('Mixamo bones found:', mixamoBones.length);
if (mixamoBones.length) console.log('  Sample:', mixamoBones.slice(0, 5).join(', '));
const hipsCandidate = boneNames.find(n => /hip|root|pelvis|spine|armature/i.test(n));
console.log('Hip-like bone candidates:', boneNames.filter(n => /hip|root|pelvis|spine|armature/i.test(n)).slice(0, 8).join(', '));

// Bounding box (from accessor min/max of first mesh position attribute)
const accessor = json.accessors?.find(a => a.type === 'VEC3' && a.min && a.max);
if (accessor) {
  console.log('Sample bbox  min:', accessor.min.map(n => n.toFixed(2)).join(', '));
  console.log('             max:', accessor.max.map(n => n.toFixed(2)).join(', '));
}
