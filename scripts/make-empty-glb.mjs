// Write a minimal valid GLB (glTF 2.0 binary) with no visible geometry —
// just an empty scene. three.js loads it without errors and useGLTF returns
// nodes={} so nothing renders.
import { writeFileSync } from 'node:fs';

const json = JSON.stringify({
  asset: { version: '2.0', generator: 'dgd-empty' },
  scenes: [{ nodes: [] }],
  scene: 0,
  nodes: [],
  meshes: [],
});

// pad JSON to 4-byte boundary
let jsonBytes = Buffer.from(json, 'utf-8');
while (jsonBytes.length % 4 !== 0) {
  jsonBytes = Buffer.concat([jsonBytes, Buffer.from(' ')]);
}

const totalLength = 12 + 8 + jsonBytes.length;

const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546C67, 0); // magic 'glTF'
header.writeUInt32LE(2, 4);           // version
header.writeUInt32LE(totalLength, 8); // total length

const jsonChunkHeader = Buffer.alloc(8);
jsonChunkHeader.writeUInt32LE(jsonBytes.length, 0); // chunk length
jsonChunkHeader.writeUInt32LE(0x4E4F534A, 4);       // chunk type 'JSON'

const glb = Buffer.concat([header, jsonChunkHeader, jsonBytes]);

const target = 'C:/dgd-v2/public/sandia/models/sandia-title.glb';
writeFileSync(target, glb);
console.log(`Wrote ${glb.length}-byte empty GLB to ${target}`);
