// Stretches of road for any world: the ground, the road and whatever that world's place builds beside it.
import * as THREE from 'three';
import { Builder, raise, roadMat, canvasTex, thrift, PHONE } from './builder.js';
import { Garden, planted } from './garden.js';
import { WORLD } from './worlds/index.js';
import { land, CHUNK, ROAD } from './land.js';
export { CHUNK, ROAD };
export const PLACES = WORLD.places;
const P = Math.PI;
const RG = new THREE.PlaneGeometry(ROAD + .5, CHUNK, 4, 10).rotateX(-P / 2), grounds = {};
function groundGeo(k) { if (grounds[k]) return grounds[k]; const xs = [-130, -80, -52, -38, -29, -22, -17, -13.5, -10, -7.5, -5.6, -4.7, -3.8]; const all = [...xs, ...xs.map(v => -v).reverse()], nz = 10, pos = [], ix = []; for (let j = 0; j <= nz; j++) for (const x of all) { const z = (j / nz - .5) * CHUNK; pos.push(x, land(x, z, k), z); } const w = all.length; for (let j = 0; j < nz; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; ix.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return grounds[k] = g; }
const built = {}, grey = new THREE.Color();
/** The ground pictures of a place. The materials stay for good, which keeps their shaders; the pictures come and go with the place. */
export function paint(M, part) {
  const p = built[M.id] ||= { variants: [] }, isRoad = part === 'road'; if (p[part]?.map) return p[part];
  const map = isRoad ? canvasTex(512, 512, M.road, 1, 4) : canvasTex(512, 512, M.verge, .12, .12), glow = isRoad ? M.roadGlow : M.vergeGlow, m = p[part] ||= roadMat({ map }); // the ground's own coordinates are metres
  m.map = map; m.userData = isRoad ? { bed: M.bed, wet: M.wet, spark: M.spark ?? .4 } : { bed: M.vbed, wet: M.vwet ?? 0, spark: M.vspark ?? 1 }; if (glow) { m.emissiveMap = map; m.emissive = grey.clone().set(...glow); } return m;
}
/** Gives back everything a place holds on the graphics card and in memory. */
export function dropMap(M) {
  const p = built[M.id]; if (!p) return; for (const o of p.variants) o?.traverse(m => { m.geometry?.dispose(); if (m.isInstancedMesh) m.dispose(); }); p.variants = [];
  for (const m of [p.road, p.verge]) if (m?.map) { m.map.dispose(); m.map.image.width = m.map.image.height = 0; m.map = null; if (m.emissiveMap) m.emissiveMap = null; }
}
/** The shapes of one stretch of road, as plain arrays. */
export function mapData(M, v) { const b = new Builder(M.id.length * 100 + v * 17 + 5), G = new Garden(b); thrift.on = PHONE; b.snow = M.snow ?? 1; M.build(b, G, v); thrift.on = false; return { b: b.data(), g: G.data() }; }
export function prepMap(M, v, d) { const p = built[M.id] ||= { variants: [] }; if (p.variants[v]) return p; const { b, g } = d || mapData(M, v), mesh = raise(b); for (const m of planted(g)) mesh.add(m); p.variants[v] = mesh; return p; }
function flatUV(g) { if (!g.attributes.uv) { const p = g.attributes.position, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[i * 2] = p.getX(i); u[i * 2 + 1] = p.getZ(i); } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); } return g; }
export function makeChunk(M, v) {
  const p = prepMap(M, v), g = new THREE.Group(), r = new THREE.Mesh(RG, paint(M, 'road')), w = new THREE.Mesh(flatUV(groundGeo(M.hills ?? 1)), paint(M, 'verge')); r.receiveShadow = w.receiveShadow = true; g.add(r, w, p.variants[v].clone()); g.userData.key = M.id + v; return g;
}
