// Parse GLB binary and decode accessor min/max to get bounding boxes.
import { readFileSync } from 'node:fs';
const buf = readFileSync('C:/dgd-v2/public/sandia/models/sandia-title.glb');
const c0len = buf.readUInt32LE(12);
const g = JSON.parse(buf.toString('utf-8', 20, 20 + c0len));

console.log('=== ACCESSORS (POSITION = min/max bounds) ===');
g.accessors.forEach((a, i) => {
  if (a.type === 'VEC3' && a.min) {
    console.log(`#${i}: count=${a.count}, min=[${a.min.map(x=>x.toFixed(3)).join(',')}], max=[${a.max.map(x=>x.toFixed(3)).join(',')}]`);
  }
});

// Show node + mesh + primitive mapping
console.log('\n=== NODE → MESH → primitive position attr ===');
g.nodes.forEach((n, ni) => {
  const m = g.meshes[n.mesh];
  console.log(`Node "${n.name}" → Mesh "${m.name}"`);
  m.primitives.forEach(p => {
    const posAcc = g.accessors[p.attributes.POSITION];
    if (posAcc.min) {
      const w = posAcc.max[0] - posAcc.min[0];
      const h = posAcc.max[1] - posAcc.min[1];
      const d = posAcc.max[2] - posAcc.min[2];
      console.log(`  POSITION: w=${w.toFixed(3)}, h=${h.toFixed(3)}, d=${d.toFixed(3)} (min=[${posAcc.min.map(x=>x.toFixed(2)).join(',')}], max=[${posAcc.max.map(x=>x.toFixed(2)).join(',')}])`);
    }
  });
});
