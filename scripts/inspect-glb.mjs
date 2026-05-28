// Parse a GLB binary file and extract its JSON metadata + structure.
// GLB format: 12-byte header + chunks (JSON, then optional BIN).
import { readFileSync } from 'node:fs';

const path = 'C:/dgd-v2/public/sandia/models/sandia-title.backup.glb';
const buf = readFileSync(path);

console.log('=== HEADER ===');
console.log('Magic:', buf.toString('utf-8', 0, 4));      // should be 'glTF'
console.log('Version:', buf.readUInt32LE(4));            // should be 2
console.log('Total length:', buf.readUInt32LE(8), 'bytes');
console.log('File size on disk:', buf.length, 'bytes');

// Read first chunk (JSON)
const c0len = buf.readUInt32LE(12);
const c0type = buf.toString('utf-8', 16, 20);
console.log('\n=== CHUNK 0 (JSON) ===');
console.log('Length:', c0len);
console.log('Type:', c0type);

const jsonStr = buf.toString('utf-8', 20, 20 + c0len);
const gltf = JSON.parse(jsonStr);

console.log('\n=== ASSET ===');
console.log(JSON.stringify(gltf.asset, null, 2));

console.log('\n=== SCENES ===');
console.log(JSON.stringify(gltf.scenes, null, 2));

console.log('\n=== NODES (' + (gltf.nodes?.length || 0) + ') ===');
(gltf.nodes || []).forEach((n, i) => {
  console.log(`#${i}:`, JSON.stringify(n));
});

console.log('\n=== MESHES (' + (gltf.meshes?.length || 0) + ') ===');
(gltf.meshes || []).forEach((m, i) => {
  console.log(`#${i}: name="${m.name}", primitives=${m.primitives.length}`);
  m.primitives.forEach((p, j) => {
    console.log(`  prim${j}: attrs=${Object.keys(p.attributes).join(',')}, indices=${p.indices}, material=${p.material}`);
  });
});

console.log('\n=== MATERIALS (' + (gltf.materials?.length || 0) + ') ===');
(gltf.materials || []).forEach((m, i) => {
  console.log(`#${i}:`, JSON.stringify(m, null, 2));
});

console.log('\n=== ACCESSORS (' + (gltf.accessors?.length || 0) + ') ===');
(gltf.accessors || []).slice(0, 6).forEach((a, i) => {
  console.log(`#${i}: type=${a.type}, count=${a.count}, componentType=${a.componentType}, min/max=${a.min},${a.max}`);
});

if (gltf.bufferViews) console.log('\n=== BUFFER VIEWS count:', gltf.bufferViews.length);
if (gltf.buffers) console.log('=== BUFFERS:', JSON.stringify(gltf.buffers));
