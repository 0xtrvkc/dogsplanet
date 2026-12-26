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
const built = {};
function base(M) {
  if (built[M.id]) return built[M.id]; const mk = (draw, rx, ry, bed, wet, spark, glow) => { const map = canvasTex(512, 512, draw, rx, ry), m = roadMat({ map }); m.userData = { bed, wet, spark }; if (glow) { m.emissiveMap = map; m.emissive = new THREE.Color(...glow); } return m; };
  const road = mk(M.road, 1, 4, M.bed, M.wet, M.spark ?? .4, M.roadGlow), verge = mk(M.verge, .12, .12, M.vbed, M.vwet ?? 0, M.vspark ?? 1, M.vergeGlow); // the ground's own coordinates are metres
  return built[M.id] = { variants: [], road, verge };
}
/** The shapes of one stretch of road, as plain arrays. */
export function mapData(M, v) { const b = new Builder(M.id.length * 100 + v * 17 + 5), G = new Garden(b); thrift.on = PHONE; b.snow = M.snow ?? 1; M.build(b, G, v); thrift.on = false; return { b: b.data(), g: G.data() }; }
export function prepMap(M, v, d) { const p = base(M); if (p.variants[v]) return p; const { b, g } = d || mapData(M, v), mesh = raise(b); for (const m of planted(g)) mesh.add(m); p.variants[v] = mesh; return p; }
function flatUV(g) { if (!g.attributes.uv) { const p = g.attributes.position, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[i * 2] = p.getX(i); u[i * 2 + 1] = p.getZ(i); } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); } return g; }
export function makeChunk(M, v) {
  const p = prepMap(M, v), g = new THREE.Group(), r = new THREE.Mesh(RG, p.road), w = new THREE.Mesh(flatUV(groundGeo(M.hills ?? 1)), p.verge); r.receiveShadow = w.receiveShadow = true; g.add(r, w, p.variants[v].clone()); g.userData.key = M.id + v; return g;
}
