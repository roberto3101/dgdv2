// Inspect the new GLB
import { readFileSync } from 'node:fs';
const buf = readFileSync('C:/dgd-v2/public/sandia/models/sandia-title.glb');
const c0len = buf.readUInt32LE(12);
const jsonStr = buf.toString('utf-8', 20, 20 + c0len);
const g = JSON.parse(jsonStr);
console.log('Nodes:', g.nodes.map(n => n.name));
console.log('Meshes:', g.meshes.map(m => m.name));
console.log('Asset:', g.asset);
console.log('File size:', buf.length, 'bytes');
