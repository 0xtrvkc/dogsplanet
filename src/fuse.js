// Many small parts in one drawing. Every part costs a drawing, and a second one for its shadow, so a creature of nine parts costs eighteen. Joined it costs two, and every part still moves by itself.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
/** One shape out of many. list: [geometry, number of the part that carries it]. */
export function joined(list) {
  const extra = {}; for (const [g] of list) for (const [name, t] of Object.entries(g.attributes)) extra[name] = t; // what only some have, the others get too, all 0
  return mergeGeometries(list.map(([g, part]) => {
    const c = g.clone(), n = c.attributes.position.count, at = new Uint8Array(n * 4), w = new Uint8Array(n * 4), f = c.attributes.color, col = new Float32Array(n * 4).fill(1); // some keep their colours in fewer numbers, and what is missing counts as 1
    for (let k = 0; k < n; k++) { at[k * 4] = part; w[k * 4] = 255; for (let q = 0; q < f.itemSize; q++) col[k * 4 + q] = f.getComponent(k, q); }
    for (const name in extra) if (!c.attributes[name]) { const t = extra[name]; c.setAttribute(name, new THREE.BufferAttribute(new t.array.constructor(n * t.itemSize), t.itemSize, t.normalized)); }
    return c.setAttribute('color', new THREE.BufferAttribute(col, 4)).setAttribute('skinIndex', new THREE.BufferAttribute(at, 4)).setAttribute('skinWeight', new THREE.BufferAttribute(w, 4, true));
  }));
}
/** Draws such a shape, hung on its parts: things without a shape that are moved about as before. */
export function hung(shape, mat, parts, shadow = true) { const m = new THREE.SkinnedMesh(shape, mat); m.castShadow = m.receiveShadow = shadow; m.frustumCulled = false; m.bind(new THREE.Skeleton(parts, parts.map(() => new THREE.Matrix4())), new THREE.Matrix4()); return m; }
