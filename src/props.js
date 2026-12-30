// Bigger things that move and belong to every world: the star that guides him, and Tco’s jeep. What belongs to one world is in its cast.js.
import * as THREE from 'three';
import { Builder, solidMat, raise, canvasTex, PHONE } from './builder.js';
import { Garden, planted, star5 } from './garden.js';
const SIDES = [-1, 1], P = Math.PI;
/** A thing of its own, made at once: f(b, G) builds it. */
export const thing = (seed, f, snow = 1) => { const b = new Builder(seed), G = new Garden(b); b.snow = snow; f(b, G); const g = new THREE.Group(); g.add(...[raise(b.data()), ...planted(G.data())].filter(Boolean)); return g; };
/** The star, with a small happy face. */
export function makeStar() {
  const root = new THREE.Group(), star = thing(3, b => { star5(b, [0, 0, 0], .52, .17, 0xffd048, [0, 0, 0], { glow: 1, boost: 1.25 }); for (const x of SIDES) b.sph(0x3a1a08, [x * .13, .05, .165], [.035, .055, .025], [0, 0, 0], { lo: 1, m: 'glaze' }).sph(0xffffff, [x * .13 + .012, .072, .186], .012, [0, 0, 0], { lo: 1, glow: 1 }).sph(0xff8a70, [x * .21, -.04, .13], [.045, .03, .02], [0, 0, 0], { lo: 1, glow: 1, boost: .9 }); b.tube(0x3a1a08, [[-.075, -.045, .17], [0, -.085, .18], [.075, -.045, .17]], .014, { n: 8, seg: 5 }); }, 0);
  const t = canvasTex(128, 128, c => { c.clearRect(0, 0, 128, 128); const g = c.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.8)'); g.addColorStop(.25, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }), glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: 0xffc850, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); glow.position.z = -.25; root.add(star, glow); return { root, star, glow };
}
/** Tco's jeep: a big toy one. Square and turquoise, so nobody takes it for a sled, which is round, low and red. */
export function makeCar() {
  const root = new THREE.Group(), o = { m: 'paint', snow: 0 }, SEA = 0x1fd2de, DEEP = 0x0c8494, CREAM = 0xf6efe0, INK = 0x20242c, steel = { m: 'steel', snow: 0 }, tyre = { m: 'leather', snow: 0 }, at = [[-.86, -.98], [.86, -.98], [-.86, .92], [.86, .92]], body = thing(7, b => {
    b.box(INK, [0, .46, 0], [1.2, .16, 2.9], [0, 0, 0], { m: 'iron', snow: 0 }).box(SEA, [0, .86, -1.02], [1.12, .5, .92], [0, 0, 0], o).box(DEEP, [0, 1.12, -1.02], [.7, .05, .74], [0, 0, 0], o).box(INK, [0, .62, .4], [1.3, .12, 1.7], [0, 0, 0], tyre);
    b.box(SEA, [0, .84, 1.2], [1.44, .56, .12], [0, 0, 0], o); for (const e of SIDES) { b.box(SEA, [e * .68, .8, .98], [.12, .48, .5], [0, 0, 0], o).box(SEA, [e * .68, .68, .1], [.12, .26, 1.3], [0, 0, 0], o).box(SEA, [e * .68, .84, -.5], [.12, .5, .16], [0, 0, 0], o).box(CREAM, [e * .745, .7, .1], [.02, .1, 1.0], [0, 0, 0], o); }
    for (const [x, z] of at) b.box(SEA, [x, .98, z], [.42, .07, .98], [0, 0, 0], o).box(SEA, [x, .87, z - .5], [.42, .26, .07], [.5, 0, 0], o).box(SEA, [x, .87, z + .5], [.42, .26, .07], [-.5, 0, 0], o);
    for (let i = -3; i < 4; i++) b.box(INK, [i * .1, .84, -1.49], [.045, .32, .03], [0, 0, 0], tyre); for (const e of SIDES) b.sph(0xfff2c0, [e * .43, .92, -1.49], [.12, .12, .07], [0, 0, 0], { glow: 1, boost: 1.05, lo: 1 }).box(0xffa51f, [e * .6, .74, 1.27], [.13, .2, .04], [0, 0, 0], o).box(0xd8dce4, [e * .42, .5, 1.36], [.1, .12, .2], [0, 0, 0], steel);
    b.box(0xd8dce4, [0, .5, -1.6], [1.5, .15, .12], [0, 0, 0], steel).box(0xd8dce4, [0, .48, 1.46], [1.5, .15, .12], [0, 0, 0], steel);
    b.tube(INK, [[-.62, .95, .98], [-.62, 1.75, .94], [-.52, 2.02, .92], [0, 2.06, .92], [.52, 2.02, .92], [.62, 1.75, .94], [.62, .95, .98]], .05, { n: 26, seg: 8, m: 'iron', snow: 0 }).tube(INK, [[-.6, 1.08, -.56], [-.56, 1.62, -.44], [0, 1.68, -.42], [.56, 1.62, -.44], [.6, 1.08, -.56]], .04, { n: 20, seg: 7, m: 'iron', snow: 0 }); for (const e of SIDES) b.tube(INK, [[e * .57, 1.95, .92], [e * .57, 1.86, .2], [e * .56, 1.6, -.44]], .04, { n: 10, seg: 7, m: 'iron', snow: 0 });
    for (const x of [-.3, 0, .3]) b.cyl(INK, [x, 2.14, .92], .09, .09, .1, [P / 2, 0, 0], { ...tyre, seg: 10 }).sph(0xfff2c0, [x, 2.14, .86], [.075, .075, .03], [0, 0, 0], { glow: 1, boost: 1.05, lo: 1 });
    b.box(CREAM, [0, .74, .16], [.86, .14, .7], [0, 0, 0], tyre).tor(INK, [0, 1.16, -.36], .19, .035, [1.0, 0, 0], tyre);
    // the spare wheel on the back, with a bone on its cover
    b.tor(INK, [0, .92, 1.4], .27, .12, [0, 0, 0], { ...tyre, seg: 20 }).cyl(CREAM, [0, .92, 1.45], .24, .24, .1, [P / 2, 0, 0], { ...o, seg: 18 }).box(DEEP, [0, .92, 1.515], [.2, .06, .03], [0, 0, .5], o); for (const e of SIDES) for (const q of SIDES) b.sph(DEEP, [e * .095 - q * .02, .92 + e * .052 + q * .036, 1.515], [.046, .046, .02], [0, 0, 0], { lo: 1, ...o });
  }, 0), wheels = at.map(([x, z]) => { const w = thing(8, b => { const e = Math.sign(x); b.tor(0x17181c, [0, 0, 0], .29, .16, [0, P / 2, 0], { m: 'leather', seg: 20, snow: 0 }).cyl(CREAM, [e * .05, 0, 0], .2, .2, .2, [0, 0, P / 2], { m: 'paint', seg: 14, snow: 0 }); for (let i = 0; i < 12; i++) { const a = i * P / 6; b.box(0x17181c, [0, Math.cos(a) * .44, Math.sin(a) * .44], [.24, .06, .1], [a, 0, 0], tyre); } for (let i = 0; i < 5; i++) b.sph(INK, [e * .15, Math.cos(i * 1.257) * .12, Math.sin(i * 1.257) * .12], .032, [0, 0, 0], { lo: 1, snow: 0 }); }, 0); w.position.set(x * 1.02, .46, z); w.rotation.order = 'YXZ'; root.add(w); return w; }); // steer first, then roll about the wheel's own axle
  root.add(body); return { root, wheels };
}
/** The little planet: everything on it stands straight up from the ground, all the way round. */
export const PLANET = 2.3; // how much larger the planet is than it was made: there has to be room on it for all the dogs
/** ground and finish: what it is made of. draw: a picture of the road. set(put): puts things on it. */
export function globe(ground, finish, draw, set0) {
  const R = 3.4, g = new THREE.Group(), core = new Builder(2); g.scale.setScalar(PLANET); g.position.y = -R * PLANET; { const m = new THREE.IcosahedronGeometry(R, 24), p = m.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const off = Math.min(1, Math.max(0, (Math.abs(v.x) - .24) * 5)); v.multiplyScalar(R + off * (.09 * Math.sin(v.x * 9 + v.y * 4) + .08 * Math.sin(v.y * 8 + v.z * 6))); p.setXYZ(i, v.x, v.y, v.z); } core.add(m, ground, [0, 0, 0], [0, 0, 0], 1, { m: finish, snow: 0, jitter: 0, ao: 0 }); } g.add(core.mesh(solidMat));
  const road = new THREE.Mesh(new THREE.SphereGeometry(R + .025, 96, 8, 0, 2 * P, P / 2 - .2, .4).rotateZ(P / 2), new THREE.MeshStandardMaterial({ roughness: .8, map: canvasTex(256, 256, draw, 16, 1) })); road.receiveShadow = true; g.add(road);
  // what stands on it: angle round, how far to the side, size
  const set = [], put = (f, a, s, k = .5, spin = 0) => set.push([f, a, s, k, spin]); set0(put);
  const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3(), q2 = new THREE.Quaternion(); for (const [f, a, s, k, spin] of set) { const o = f.clone(); n.set(Math.sin(s), Math.cos(s) * Math.cos(a), Math.cos(s) * Math.sin(a)); q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), a).multiply(q2.setFromAxisAngle(new THREE.Vector3(0, 0, 1), -s)).multiply(q2.setFromAxisAngle(up, spin)); o.quaternion.copy(q); o.position.copy(n).multiplyScalar(R - .02); o.scale.setScalar(k * 1.75 / PLANET); g.add(o); }
  return g;
}
/** A flat arrow that points to one side (-1 left, 1 right), w metres long: for the sign where the road splits (wayShape in each world). */
export function arrow(b, c, p, w, side, o = { glow: 1, boost: 1.5 }) { const g = new THREE.ExtrudeGeometry(new THREE.Shape([[-.5, -.11], [.08, -.11], [.08, -.29], [.5, 0], [.08, .29], [.08, .11], [-.5, .11]].map(v => new THREE.Vector2(...v))), { depth: .06, bevelEnabled: false }); return b.add(g, c, p, [0, 0, side < 0 ? P : 0], w, { jitter: 0, snow: 0, ...o }); }
/** How wide a hole in the road is (one lane) and how deep. */
export const PIT = { wide: 2.3, deep: 4.2 };
/** The inside of a hole in the road that takes a lane away (gapShape in each world): four walls and a floor, from z = 0 to z = -long, open at the top. walls: colours from the top down. */
export function pit(b, long, walls, floor, o = {}) {
  const { wide: W, deep: H } = PIT, n = Math.ceil(long / 3), side = y => { const k = Math.min(.999, Math.max(0, -y / H)) * (walls.length - 1), i = Math.floor(k); return new THREE.Color(walls[i]).lerp(new THREE.Color(walls[i + 1] ?? walls[i]), k - i); };
  const paint = (x, y) => side(y), q = { m: 'rock', snow: 0, jitter: 0, dirt: 0, ...o, paint }; for (const e of [-1, 1]) b.add(new THREE.PlaneGeometry(long, H, n, 5), walls[0], [e * W / 2, -H / 2, -long / 2], [0, -e * P / 2, 0], 1, q);
  b.add(new THREE.PlaneGeometry(W, H, 1, 5), walls[0], [0, -H / 2, -long], [0, 0, 0], 1, q).add(new THREE.PlaneGeometry(W, H, 1, 5), walls[0], [0, -H / 2, 0], [0, P, 0], 1, q); if (floor != null) b.add(new THREE.PlaneGeometry(W, long, 1, n), floor, [0, -H + .02, -long / 2], [-P / 2, 0, 0], 1, { m: 'wet', snow: 0, jitter: 0, ...o.floor }); return b;
}
/** Calls f(x, z, i, side) all along both edges of a hole, every step metres. */
export function edge(b, long, step, f) { const n = Math.round(long / step); for (const e of SIDES) for (let i = 0; i <= n; i++) f(e * PIT.wide / 2, -long * i / n, i, e); }
