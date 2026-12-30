// Stretches of road for any world: the ground, the road and whatever that world's place builds beside it.
import * as THREE from 'three';
import { Builder, raise, opened, slices, roadMat, thrift, PHONE } from './builder.js';
import { Garden, planted } from './garden.js';
import { WORLD } from './worlds/index.js';
import { land as hills, CHUNK, ROAD } from './land.js';
export { CHUNK, ROAD };
export const PLACES = WORLD.places;
const P = Math.PI;
const RG = new THREE.PlaneGeometry(ROAD + .5, CHUNK, 4, 10).rotateX(-P / 2), grounds = {};
/** The ground beside the road. A place may bring its own shape as `land(x, z)`: a cliff, a valley, a drop. It has to be the same at z = -15 and 15, and just under 0 where the road lies. */
function groundGeo(M) { const k = M.hills ?? 1, key = M.land ? M.id : k, land = M.land || ((x, z) => hills(x, z, k)); if (grounds[key]) return grounds[key]; const xs = [-130, -80, -52, -38, -29, -22, -17, -13.5, -10, -7.5, -5.6, -4.7, -3.8]; const all = [...xs, ...xs.map(v => -v).reverse()], nz = 10, pos = [], ix = []; for (let j = 0; j <= nz; j++) for (const x of all) { const z = (j / nz - .5) * CHUNK; pos.push(x, land(x, z), z); } const w = all.length; for (let j = 0; j < nz; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; ix.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return grounds[key] = g; }
const built = {}, grey = new THREE.Color(), PIC = 512;
/** Paints a ground picture and gives back its plain dots. Painted by the processor, not the graphics card: there it held up everything else for up to three frames each time a new place came. The worker does it, so the page only hands the dots on. */
function dots(draw) {
  const c = typeof document === 'undefined' ? new OffscreenCanvas(PIC, PIC) : Object.assign(document.createElement('canvas'), { width: PIC, height: PIC }), x = c.getContext('2d', { willReadFrequently: true });
  draw(x, PIC, PIC); return new Uint8Array(x.getImageData(0, 0, PIC, PIC).data.buffer);
}
function groundPic(data, times, tall) { const t = new THREE.DataTexture(data, PIC, PIC); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(times, tall); t.anisotropy = 8; t.flipY = t.generateMipmaps = true; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; return t; }
/** The ground pictures of a place. The materials stay for good, which keeps their shaders; the pictures come and go with the place. */
export function paint(M, part) {
  const p = built[M.id] ||= { variants: [] }, isRoad = part === 'road'; if (p[part]?.map) return p[part];
  const map = groundPic(p.dots?.[part] || dots(M[part]), isRoad ? 1 : M.weave ?? .12, isRoad ? 4 : M.weave ?? .12), glow = isRoad ? M.roadGlow : M.vergeGlow, m = p[part] ||= roadMat({ map }); // the ground's own coordinates are metres
  if (p.dots) delete p.dots[part]; m.map = map; m.userData = isRoad ? { bed: M.bed, wet: M.wet, spark: M.spark ?? .4 } : { bed: M.vbed, wet: M.vwet ?? 0, spark: M.vspark ?? 1 }; if (glow) { m.emissiveMap = map; m.emissive = grey.clone().set(...glow); } return m;
}
/** Gives back everything a place holds on the graphics card and in memory. */
export function dropMap(M) {
  const p = built[M.id]; if (!p) return; for (const o of [...p.variants, ...Object.values(p.half || {})]) o?.traverse(m => { m.geometry?.dispose(); if (m.isInstancedMesh) m.dispose(); }); p.giant?.dispose(); p.variants = []; p.half = p.dots = p.giant = null;
  for (const m of [p.road, p.verge]) if (m?.map) { m.map.dispose(); m.map = null; if (m.emissiveMap) m.emissiveMap = null; }
}
/** The shapes of one stretch of road, as plain arrays. The first stretch brings the ground pictures along, if they can be painted where it is made. */
export function mapData(M, v) { const b = new Builder(M.id.length * 100 + v * 17 + 5), G = new Garden(b); thrift.on = PHONE; b.snow = M.snow ?? 1; M.build(b, G, v); thrift.on = false; const d = { b: b.data(true), g: G.data() }; if (!v) d.giant = giantData(M); if (!v) try { d.dots = { road: dots(M.road), verge: dots(M.verge) }; } catch { /* no canvas in this worker: the page paints them */ } return d; }
/** Something enormous on the horizon of this place (src/giant.js): the first stretch brings it along. It may give back [how much higher, how much larger, how many metres away]. */
export function giantData(M) { const f = WORLD.giants?.[M.id]; if (!f) return null; const b = new Builder(M.id.length * 7 + 3); const [lift, size, near] = f(b) || [], d = b.giant(lift, size); d.near = near; return d; }
export const giantOf = M => built[M.id]?.giant;
export function prepMap(M, v, d) { const p = built[M.id] ||= { variants: [] }; if (p.variants[v]) return p; const { b, g, dots: pics, giant } = d || mapData(M, v), mesh = raise(b); for (const m of planted(g)) mesh.add(m); p.variants[v] = mesh; if (pics) p.dots = pics; if (giant) { p.giant = opened(giant); p.giant.userData.near = giant.near; } return p; }
function flatUV(g) { if (!g.attributes.uv) { const p = g.attributes.position, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[i * 2] = p.getX(i); u[i * 2 + 1] = p.getZ(i); } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); } return g; }
export function makeChunk(M, v) {
  const p = prepMap(M, v), g = new THREE.Group(), r = new THREE.Mesh(RG, paint(M, 'road')), w = new THREE.Mesh(flatUV(groundGeo(M)), paint(M, 'verge')); r.receiveShadow = w.receiveShadow = true; const side = p.variants[v].clone(); slices(side); g.add(r, w, side); g.userData.key = M.id + v; return g;
}
/** The stretch right at a corner: only the side of it that lies across the road he comes from, because on the other one is that road. arm: -1 goes left, 1 goes right. It shares its corners with the whole stretch and only has a shorter list of triangles. */
export function makeHalf(M, arm) {
  const side = -arm, p = prepMap(M, 0), g = new THREE.Group(), r = new THREE.Mesh(RG, paint(M, 'road')), cut = (m, from) => {
    const G = m.geometry, P = G.attributes.position, I = G.index, k = []; for (let i = 0; i < I.count; i += 3) { const a = I.getX(i), b = I.getX(i + 1), c = I.getX(i + 2); if (Math.min(P.getX(a) * side, P.getX(b) * side, P.getX(c) * side) > from) k.push(a, b, c); }
    const n = new THREE.BufferGeometry(); for (const q in G.attributes) n.setAttribute(q, G.attributes[q]); n.setIndex(k); n.boundingSphere = G.boundingSphere; const o = new THREE.Mesh(n, m.material); o.castShadow = m.castShadow; o.receiveShadow = m.receiveShadow; return o; };
  const half = (p.half ||= {})[arm] ||= (() => { const h = new THREE.Group(), w = new THREE.Mesh(flatUV(groundGeo(M)), paint(M, 'verge')); w.receiveShadow = true; h.add(cut(w, -3.9)); p.variants[0].traverse(m => { if (m.isMesh && !m.isInstancedMesh && m.geometry.index) h.add(cut(m, 3.6)); }); return h; })();
  r.receiveShadow = true; g.add(r, half); g.userData.key = M.id + 'half' + arm; return g;
}
/** Where the land of the old road ends at a corner one could look under it: this wall of earth closes the gap, from the height of the new road up or down to the land. One for all places; set gives it the shape of place M. */
export function makeBank() {
  const n = 26, g = new THREE.BufferGeometry(), at = s => new THREE.BufferAttribute(new Float32Array(n * 2 * s), s), ix = []; for (const [k, s] of [['position', 3], ['normal', 3], ['uv', 2]]) g.setAttribute(k, at(s)); for (let i = 0; i < n * 2; i++) g.attributes.normal.setXYZ(i, 0, .3, -.95);
  for (let i = 0; i < n - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3, a, a + 2, a + 1, a + 2, a + 3, a + 1); } g.setIndex(ix); const m = new THREE.Mesh(g, roadMat({})); m.frustumCulled = false;
  return { mesh: m, set(M) { const P = groundGeo(M).attributes.position; for (let i = 0; i < n; i++) { const x = P.getX(i), y = P.getY(i); g.attributes.position.setXYZ(i * 2, x, y, 0); g.attributes.position.setXYZ(i * 2 + 1, x, -.07, 0); g.attributes.uv.setXY(i * 2, x, y); g.attributes.uv.setXY(i * 2 + 1, x, 0); } g.attributes.position.needsUpdate = g.attributes.uv.needsUpdate = true; m.material = paint(M, 'verge'); } };
}
