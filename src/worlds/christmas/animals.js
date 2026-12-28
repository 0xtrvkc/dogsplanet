// The animals of this world. Only the page needs them, never the worker.
import * as THREE from 'three';
import { Builder, bodyMat, charMat } from '../../builder.js';
import { unpack, inflate } from '../../unpack.js';
import { skeleton, skinned } from '../../choky.js';
import reindeerBin from '../../pack/reindeer.bin';
import penguinBin from '../../pack/penguin.bin';
const [RE, PE] = await Promise.all([reindeerBin, penguinBin].map(async b => unpack(await inflate(b)))), P = Math.PI;
let furry; const plain = () => furry ||= bodyMat('crowd', { roughness: .8 }, { bump: 0, rim: .5 });
const max0 = v => Math.max(0, v), sin = Math.sin, cos = Math.cos;
for (const g of [RE.mesh.reindeer, PE.mesh.penguin]) if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count * 2), 2, true));
export function makeReindeer(harness = true) {
  const root = new THREE.Group(), inner = new THREE.Group(); root.add(inner); const { bone, at, sk } = skeleton(RE.sk.reindeer, inner); skinned(RE.mesh.reindeer, plain(), sk, inner);
  const b = new Builder(4); if (harness) { b.tor(0xc8151f, [0, 1.14, .46], .33, .035, [.3, 0, 0], { m: 'leather' }); for (let i = 0; i < 7; i++) { const a = P * (1.12 + i * .127); b.sph(0xffb81f, [Math.cos(a) * .35, 1.14 + Math.sin(a) * .35, .57], .045, [0, 0, 0], { lo: 1 }); } b.tor(0xc8151f, [0, 1.08, -.06], .3, .03, [0, 0, 0], { m: 'leather' }); inner.add(b.mesh(charMat)); }
  return { root, inner, bone, kind: 'reindeer' };
}
export function poseReindeer(a, t) { const B = a.bone; for (const [s, d] of [['L', 0], ['R', .5]]) { B['f' + s].rotation.x = -.7 * sin(t + d); B['g' + s].rotation.x = 1.1 * max0(cos(t + d)); B['h' + s].rotation.x = .75 * sin(t + d + .4); B['k' + s].rotation.x = .8 * max0(-cos(t + d + .4)) - .1; } a.inner.position.y = .14 * max0(cos(t + .5)); a.inner.rotation.x = .07 * cos(t); B.neck.rotation.x = .1 + .1 * sin(t); }
export function makePenguin() { const root = new THREE.Group(), inner = new THREE.Mesh(PE.mesh.penguin, plain()); inner.castShadow = inner.receiveShadow = true; inner.scale.setScalar(1.5); root.add(inner); const b = new Builder(4); for (const s of [-1, 1]) b.sph(0x0c0a10, [s * .085, .435, .695], [.03, .038, .024], [0, 0, 0], { lo: 1, m: 'glaze', snow: 0 }).sph(0xffffff, [s * .085 + .01, .45, .717], .01, [0, 0, 0], { lo: 1, glow: 1, snow: 0 }); inner.add(b.mesh(charMat)); return { root, inner, kind: 'penguin' }; }
export function posePenguin(a, t) { a.inner.rotation.set(.04 * sin(t * 1.3), .22 * sin(t * .6), .12 * sin(t * .9)); a.inner.position.y = .03 + .04 * Math.abs(sin(t)); }
