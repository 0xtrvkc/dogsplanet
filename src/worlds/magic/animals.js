// The creatures of Magic World. Only the page needs them, never the worker. Each is a few simple parts that swing; they look towards +z.
import * as THREE from 'three';
import { joined, hung } from '../../fuse.js';
import { Builder, charMat, PHONE } from '../../builder.js';
import { P, SIDES, COPPER, GOLD, CREAM, BARK, MOSS, star5, pot, shroom } from './kit.js';
const { sin, cos } = Math, few = (a, b) => PHONE ? a : b, N = [0, 0, 0];
const kept = {};
/** One part, turning round `at`. The shape is made once and shared by all of its kind. */
function part(key, at, f, parent) { const g = kept[key] ||= (() => { const b = new Builder(key.length); f(b); return b.mesh(charMat); })(), o = g.clone(); o.position.set(...at); parent.add(o); return o; }
const rig = kind => { const root = new THREE.Group(), inner = new THREE.Group(); root.add(inner); return { root, inner, kind }; };

/** Draws all parts of a creature in one go instead of one after the other, twice each with the shadow. Every part stays where it is and still swings by itself, as a bone without a shape, so it looks exactly the same. Always the last thing in make...(). key: one name for each kind and colour, because the shape is shared. */
function fuse(a, key) {
  const parts = [], all = []; a.inner.traverse(o => { if (!o.isMesh) return; all.push(o); if (o.material === charMat) parts.push(o); });
  const bones = new Map(parts.map(o => { const e = new THREE.Bone(); e.position.copy(o.position); return [o, e]; })), list = [...bones.values()], swap = v => Array.isArray(v) ? v.map(swap) : bones.get(v) || v;
  // what glows has a material of its own and hangs on the part it belongs to
  for (const mat of new Set(all.map(o => o.material))) {
    a.root.add(hung(kept[key + mat.type] ||= joined(all.filter(o => o.material === mat).map(o => [o.geometry, parts.indexOf(bones.has(o) ? o : o.parent)])), mat, list, mat === charMat));
  }
  for (const [o, e] of bones) (bones.get(o.parent) || o.parent).add(e); for (const [o, e] of bones) { if (o.hand) e.hand = swap(o.hand); o.removeFromParent(); } for (const k in a) a[k] = swap(a[k]); return a;
}

/** A griffin: an eagle in front, a lion behind, and very proud of both. Players see it from behind and a little above while it pulls the chariot, so that side has the most to look at: one broad back that runs into the thighs, a cape of feathers on the shoulders, wings with three rows of feathers and an elbow, a fan like an eagle's where the lion's tail begins. */
const FUR = 0xc98a3c, DARK = 0x6e3f22, PLUME = 0xf6e6c8, MID = 0xb8743a;
const feather = (b, c, p, l, w, r) => b.sph(c, [p[0] + Math.sin(r[1]) * -l * .5 * cos(r[0]), p[1] + Math.sin(r[0]) * l * .5, p[2] - Math.cos(r[1]) * l * .5 * cos(r[0])], [w, .018, l * .56], r, { m: 'hair', jitter: .07, lo: 1 });
export function makeGriffin() {
  const a = rig('griffin'), H = { m: 'hair', jitter: .04 }, S = few(10, 16), beak = 0xe8a030;
  a.body = part('g-body', N, b => {
    b.limb(FUR, [[0, .99, -.86], [0, 1.0, -.62], [0, .97, -.25], [0, .99, .1], [0, 1.08, .42]], [.17, .33, .27, .31, .3], { n: few(12, 20), seg: S, ...H }).limb(PLUME, [[0, 1.02, .3], [0, 1.3, .56], [0, 1.54, .72]], [.31, .23, .18], { n: 8, seg: S, ...H }).sph(PLUME, [0, 1.62, .8], [.2, .2, .24], N, H);
    // the cape: rows of feathers from the neck down over the shoulders, each row longer and darker
    for (let r = 0; r < 4; r++) for (let i = 0, n = few(5, 7) + r; i < n; i++) { const u = (i / (n - 1) - .5) * 2, q = u * 1.35; feather(b, [PLUME, 0xead0a0, MID, DARK][r], [Math.sin(q) * (.2 + r * .045), 1.5 - r * .115 - (1 - Math.cos(q)) * .3, .62 - r * .17], .3 + r * .05, .085, [-.5 + r * .1, u * -.25, q * -.8]); }
    // the fan at the root of the tail
    for (let i = 0; i < 7; i++) { const u = i / 3 - 1; feather(b, i % 2 ? MID : DARK, [u * .1, 1.1 - Math.abs(u) * .05, -.82], .74 - Math.abs(u) * .12, .1, [.06, u * -.62, u * -.2]); feather(b, PLUME, [u * .12, 1.13 - Math.abs(u) * .05, -.76], .3, .075, [.02, u * -.55, u * -.2]); }
    b.limb(beak, [[0, 1.63, .98], [0, 1.62, 1.12], [0, 1.52, 1.17]], [.085, .06, .012], { n: 6, seg: 8, m: 'glaze' }); for (const e of SIDES) { b.sph(0xffc83a, [e * .13, 1.67, .92], .042, N, { m: 'glaze', lo: 1 }).sph(0x1a1008, [e * .15, 1.67, .945], .024, N, { m: 'glaze', lo: 1 }).sph(DARK, [e * .13, 1.735, .92], [.06, .016, .06], [0, 0, e * -.35], { ...H, lo: 1 }).limb(PLUME, [[e * .1, 1.72, .74], [e * .17, 1.9, .66], [e * .19, 2.04, .54]], [.065, .05, .01], { n: 5, seg: 6, ...H }); }
    b.tor(0x2a4a9a, [0, 1.12, .4], .32, .04, [P / 2 - .7, 0, 0], { seg: 20, m: 'leather' }).tor(0x2a4a9a, [0, .98, .06], .325, .035, N, { seg: 20, m: 'leather' }).box(0x2a4a9a, [0, 1.31, .08], [.34, .05, .3], N, { m: 'felt' }); for (const e of SIDES) b.sph(GOLD, [e * .325, 1, .06], .05, N, { m: 'gold', lo: 1 }); star5(b, [0, .98, .7], .1, .03, GOLD, N, { m: 'gold' });
  }, a.inner);
  a.tail = part('g-tail', [0, .98, -.88], b => { b.limb(FUR, [[0, .02, .1], [.02, -.1, -.22], [.12, -.18, -.52], [.3, -.06, -.74], [.4, .12, -.76]], [.075, .055, .045, .04, .035], { n: few(9, 14), seg: 7, ...H }); for (const [x, y, z, r] of [[.42, .2, -.75, .1], [.46, .3, -.72, .08], [.38, .28, -.78, .075], [.44, .4, -.7, .045]]) b.sph(DARK, [x, y, z], [r, r * 1.35, r], [0, 0, -.3], { ...H, lo: 1 }); }, a.inner);
  // the thigh belongs to the leg, so nothing comes apart when it swings
  const leg = (key, l) => part(key, [0, .92, 0], b => { for (const [x, z, front] of l) if (front) { b.limb(PLUME, [[x, .1, z], [x * 1.1, -.2, z + .06], [x * 1.05, -.42, z]], [.15, .1, .06], { n: 6, seg: 8, ...H }).limb(beak, [[x * 1.05, -.4, z], [x, -.76, z + .02]], [.045, .04], { n: 3, seg: 6, m: 'glaze' }); for (const e of [-.06, 0, .06]) b.limb(beak, [[x + e * .5, -.78, z + .02], [x + e, -.84, z + .13], [x + e, -.89, z + .18]], [.032, .026, .01], { n: 3, seg: 5, m: 'glaze' }); } else b.limb(FUR, [[x * .8, .12, z + .04], [x * 1.12, -.12, z + .1], [x * 1.1, -.4, z - .04], [x, -.56, z - .16], [x, -.8, z - .04]], [.2, .19, .1, .06, .06], { n: few(9, 13), seg: S - 2, ...H }).sph(FUR, [x, -.85, z + .02], [.085, .06, .13], N, { ...H, lo: 1 }); }, a.inner);
  a.A = leg('g-a', [[.19, .36, 1], [-.19, -.6, 0]]); a.B = leg('g-b', [[-.19, .36, 1], [.19, -.6, 0]]);
  // each wing: an arm with the short feathers, and a hand with the long ones that bends by itself
  a.wings = SIDES.map(e => {
    const w = part('g-w' + e, [e * .2, 1.2, .24], b => { b.limb(MID, [[0, 0, 0], [e * .36, .05, .1], [e * .8, .03, .02]], [.095, .075, .06], { n: 7, seg: 7, ...H }); for (let i = 0; i < 6; i++) { const x = e * (.06 + i * .145); feather(b, i % 2 ? DARK : 0x855030, [x, -.02, .02], .68 + i * .035, .1, [0, e * -.06 * i, 0]); feather(b, FUR, [x, .02, .05], .44, .09, [.02, e * -.05 * i, 0]); feather(b, PLUME, [x, .05, .08], .24, .08, [.02, e * -.05 * i, 0]); } }, a.inner);
    w.hand = part('g-h' + e, [e * .8, .03, .02], b => { b.limb(MID, [[0, 0, 0], [e * .26, 0, .03], [e * .46, 0, -.04]], [.06, .045, .02], { n: 5, seg: 6, ...H }); for (let i = 0; i < 7; i++) { const t = i / 6; feather(b, i % 2 ? DARK : 0x855030, [e * (.02 + t * .42), -.02, .01 - t * .03], .86 - t * .16, .085 - t * .02, [0, e * (-.3 - t * 1.0), 0]); if (i < 5) { feather(b, FUR, [e * (.03 + t * .4), .015, .03], .42, .08, [.02, e * (-.3 - t * .9), 0]); feather(b, PLUME, [e * (.03 + t * .38), .04, .05], .22, .07, [.02, e * (-.3 - t * .9), 0]); } } }, w); return w;
  });
  a.reins = part('g-r', N, b => { for (const e of SIDES) b.tube(0x2a4a9a, [[e * .32, 1, .06], [e * .5, .7, -.7], [e * .5, .1, -1.5], [e * .4, -.72, -2.15]], .022, { n: 10, seg: 5, m: 'leather' }); }, a.inner); return fuse(a, 'griffin');
}
/** pulling: it has the chariot behind it, so it flies: long slow wing beats, and the legs only paddle. */
export function poseGriffin(a, t, pulling = false) {
  const k = pulling ? .5 : 1, f = pulling ? t * .42 : t * .7, beat = sin(f); a.A.rotation.x = sin(t * k) * .5 * k - (pulling ? .12 : 0); a.B.rotation.x = -sin(t * k) * .5 * k - (pulling ? .12 : 0); a.inner.position.y = pulling ? -.09 * beat : .08 * Math.max(0, cos(t * 2)); a.inner.rotation.x = .04 * cos(pulling ? f : t);
  a.tail.rotation.set(.12 * sin(t * .3), .35 * sin(t * .21), 0); a.reins.scale.setScalar(pulling ? 1 : 1e-4); a.wings.forEach((w, i) => { const e = i ? 1 : -1; w.rotation.z = e * (.24 + .42 * beat); w.hand.rotation.z = e * (.1 + .42 * sin(f - .9)); });
}

/** A round young dragon that would rather be a dog. c: back, d: belly and wing skin. key: one name for each colour, because shapes are shared. */
const skinWing = e => { const h = new THREE.Shape(); h.moveTo(0, .1); h.quadraticCurveTo(.4, .34, .72, .42); h.quadraticCurveTo(1.05, .2, 1.32, -.3); h.quadraticCurveTo(1.0, -.2, .92, -.52); h.quadraticCurveTo(.66, -.3, .5, -.62); h.quadraticCurveTo(.32, -.36, 0, -.42); return new THREE.ExtrudeGeometry(h, { depth: .02, bevelEnabled: false, curveSegments: few(4, 7) }).rotateX(P / 2).scale(e, 1, 1); };
export function makeDragon(key = 'red', c = 0xd2503a, d = 0xf4c878) {
  const a = rig('dragon'), G = { m: 'leather', jitter: .05 }, S = few(10, 16), k = 'd-' + key;
  a.body = part(k + 'b', N, b => {
    b.limb(c, [[0, .62, -.7], [0, .66, -.3], [0, .68, .1], [0, .82, .44], [0, 1.12, .6]], [.22, .37, .38, .3, .2], { n: few(12, 20), seg: S, ...G }); for (let i = 0; i < 6; i++) b.sph(d, [0, .4 + Math.max(0, i - 3) * .17, -.42 + i * .19], [.25 - Math.abs(i - 2) * .025, .1, .13], [-i * .16, 0, 0], { m: 'leather', lo: 1 });
    for (let i = 0; i < 7; i++) b.cone(d, [0, [.86, 1, 1.05, 1.06, 1.1, 1.24, 1.4][i], [-.74, -.52, -.28, -.04, .18, .32, .42][i]], .07, .17, [[-.5, -.25, 0, 0, -.2, -.7, -.8][i], 0, 0], { seg: 5, m: 'glaze' });
  }, a.inner);
  a.head = part(k + 'h', [0, 1.2, .62], b => {
    b.sph(c, [0, .14, .06], [.29, .26, .29], N, G).sph(c, [0, .06, .32], [.2, .14, .22], N, G).sph(d, [0, -.02, .3], [.17, .09, .2], N, { ...G, lo: 1 }); for (const e of SIDES) { b.sph(0xfff6e0, [e * .16, .2, .26], [.085, .105, .06], [0, e * .5, 0], { m: 'glaze' }).sph(0x20140c, [e * .165, .2, .312], [.042, .062, .025], [0, e * .5, 0], { m: 'glaze', lo: 1 }).sph(0xffffff, [e * .15, .235, .335], .016, N, { glow: 1, lo: 1 }).sph(0x7a2a20, [e * .07, .12, .5], .024, N, { m: 'glaze', lo: 1 }); b.limb(d, [[e * .13, .32, -.02], [e * .2, .5, -.12], [e * .17, .64, -.26]], [.06, .042, .01], { n: 6, seg: 6, m: 'glaze' }); b.limb(c, [[e * .25, .16, -.02], [e * .42, .24, -.1], [e * .5, .2, -.2]], [.075, .07, .01], { n: 5, seg: 6, ...G }).sph(0xe88a70, [e * .2, .07, .27], [.05, .035, .03], N, { ...G, lo: 1 }); } b.limb(0x7a2a20, [[-.13, 0, .45], [0, -.03, .52], [.13, 0, .45]], [.01, .014, .01], { n: 6, seg: 5, m: 'glaze' });
  }, a.inner);
  a.tail = part(k + 't', [0, .62, -.72], b => { b.limb(c, [[0, 0, .12], [.04, -.16, -.3], [.18, -.22, -.7], [.36, 0, -1.0], [.4, .2, -1.08]], [.21, .16, .1, .06, .035], { n: few(10, 16), seg: 8, ...G }).cone(d, [.42, .36, -1.1], .13, .28, N, { seg: 4, m: 'glaze' }); for (let i = 0; i < 3; i++) b.cone(d, [.05 + i * .07, .06 - i * .06, -.24 - i * .24], .055 - i * .008, .14, [-.4, 0, 0], { seg: 5, m: 'glaze' }); }, a.inner);
  const leg = (n, l) => part(k + n, [0, .6, 0], b => { for (const [x, z] of l) { b.limb(c, [[x * .8, .06, z], [x * 1.25, -.2, z + .04], [x * 1.15, -.5, z]], [.17, .14, .1], { n: 6, seg: 8, ...G }).sph(c, [x * 1.15, -.53, z + .06], [.12, .07, .15], N, { ...G, lo: 1 }); for (const e of [-.06, 0, .06]) b.cone(d, [x * 1.15 + e, -.55, z + .21], .026, .07, [P / 2, 0, 0], { seg: 4, m: 'glaze' }); } }, a.inner);
  a.A = leg('1', [[.24, .28], [-.24, -.5]]); a.B = leg('2', [[-.24, .28], [.24, -.5]]);
  a.wings = SIDES.map(e => part(k + 'w' + e, [e * .22, .98, .16], b => { b.add(skinWing(e), d, N, N, 1, { m: 'skin', jitter: 0 }); b.limb(c, [[0, 0, .1], [e * .4, .02, .3], [e * .72, 0, .42]], [.07, .05, .04], { n: 6, seg: 6, ...G }); for (const q of [[1.32, -.3], [.92, -.52], [.5, -.62]]) b.limb(c, [[e * .72, 0, .42], [e * (q[0] * .55 + .32), .015, q[1] * .4 + .22], [e * q[0], 0, q[1]]], [.035, .025, .01], { n: 5, seg: 5, ...G }); b.cone(d, [e * .74, .02, .5], .035, .12, [P / 2, 0, 0], { seg: 4, m: 'glaze' }); }, a.inner)); return fuse(a, k);
}
/** fly: 1 in the air, 0 on its feet with the wings half open. */
export function poseDragon(a, t, fly = 0) {
  const walk = 1 - fly, beat = sin(t * .9); a.A.rotation.x = sin(t) * .55 * walk + .5 * fly; a.B.rotation.x = -sin(t) * .55 * walk + .5 * fly; a.inner.position.y = Math.abs(sin(t)) * .07 * walk - .12 * beat * fly; a.inner.rotation.z = sin(t) * .06 * walk; a.head.rotation.set(sin(t * 2) * .05, 0, sin(t) * .08); a.tail.rotation.set(.1 * sin(t * .8), .3 * sin(t * .5), 0);
  a.wings.forEach((w, i) => { const e = i ? 1 : -1; w.rotation.set(0, 0, e * (fly ? .15 + .7 * beat : .75 + .12 * sin(t * 1.3))); w.scale.setScalar(.62 + .38 * fly); });
}

/** A cross little teapot on two feet. It wants its star bun back. */
const COATS = [0x3f8f96, 0xd8685a, 0xe8b04a, 0x9a72b8]; let turn = 0;
export function makeTeapot() {
  const a = rig('teapot'), i = turn++ % COATS.length, c = COATS[i];
  a.body = part('t-body' + i, [0, .2, 0], b => { pot(b, 0, 0, 0, .76, c, { dir: 1 }); for (const e of SIDES) b.sph(0xffffff, [e * .13, .42, .345], [.085, .1, .05], [0, e * .3, 0], { m: 'glaze', lo: 1 }).sph(0x1a1218, [e * .115, .415, .39], [.036, .05, .025], N, { m: 'glaze', lo: 1 }).box(0x3a2030, [e * .13, .545, .36], [.17, .035, .05], [0, e * .3, e * .42], { m: 'felt' }); b.limb(0x3a2030, [[-.07, .235, .365], [0, .265, .38], [.07, .235, .365]], [.014, .018, .014], { n: 5, seg: 5, m: 'felt' }); }, a.inner);
  a.feet = SIDES.map(e => part('t-foot', [e * .17, .24, 0], b => b.cyl(COPPER, [0, -.1, 0], .035, .035, .2, N, { seg: 6, m: 'brass' }).sph(COPPER, [0, -.2, .05], [.085, .05, .13], N, { m: 'brass', lo: 1 }), a.inner)); return fuse(a, 'teapot' + i);
}
export function poseTeapot(a, t) { a.inner.rotation.set(.05 * sin(t * 1.3), .2 * sin(t * .6), .15 * sin(t * .9)); a.inner.position.y = .03 + .07 * Math.abs(sin(t)); a.feet.forEach((f, i) => { f.rotation.x = sin(t + i * P) * .8; }); }

/** An old stump out for a walk. */
export function makeStump() {
  const a = rig('stump');
  a.body = part('s-body', [0, .3, 0], b => {
    b.limb(BARK, [[0, 0, 0], [.04, .7, 0], [-.04, 1.4, .02], [0, 2.02, 0]], [.72, .6, .56, .62], { n: 9, seg: few(10, 14), m: 'bark' }).cyl(0xc8a070, [0, 2.0, 0], .57, .57, .08, N, { seg: few(10, 14), m: 'wood' }); for (const r of [.2, .4]) b.tor(0x9a744c, [0, 2.045, 0], r, .014, [P / 2, 0, 0], { seg: 12, m: 'wood' }); b.sph(MOSS, [.3, 2.05, -.1], [.36, .1, .3], N, { m: 'leaf', lo: 1 }); shroom(b, -.34, .1, .16, .17, 0xc85a6a, 0, 2.03);
    for (const e of SIDES) { b.sph(0x1a1420, [e * .22, 1.42, .48], [.13, .15, .1], N, { m: 'wood', lo: 1 }).sph(0xffe28a, [e * .21, 1.41, .56], .065, N, { glow: 1, lo: 1, boost: 1.5 }).limb(BARK, [[e * .5, 1.1, 0], [e * .85, 1.35, .15], [e * .95, 1.78, .1]], [.13, .09, .03], { n: 6, seg: 7, m: 'bark' }).limb(BARK, [[e * .86, 1.4, .14], [e * 1.03, 1.52, .26]], [.05, .015], { n: 3, seg: 5, m: 'bark' }); } b.limb(0x1a1420, [[-.24, .98, .53], [0, .86, .6], [.24, .98, .53]], [.03, .07, .03], { n: 7, seg: 6, m: 'wood' }).limb(BARK, [[0, 1.22, .5], [.02, 1.14, .74]], [.09, .05], { n: 3, seg: 7, m: 'bark' });
  }, a.inner);
  a.feet = SIDES.map(e => part('s-foot' + e, [e * .34, .42, 0], b => { for (let i = -1; i < 2; i++) b.limb(BARK, [[0, .05, 0], [e * .05 + i * .1, -.24, .12], [e * .1 + i * .2, -.4, .3]], [.2, .15, .05], { n: 5, seg: 7, m: 'bark' }); }, a.inner)); return fuse(a, 'stump');
}
export function poseStump(a, t) { a.inner.rotation.set(0, .16 * sin(t * .5), .1 * sin(t * .5)); a.inner.position.y = .1 * Math.abs(sin(t * .5)); a.feet.forEach((f, i) => { f.rotation.x = sin(t * .5 + i * P) * .6; f.position.y = .42 + .14 * Math.max(0, cos(t * .5 + i * P)); }); }

/** A very big frog with a crown of moonlight. She only wants to get to the other pond. */
export function makeFrog() {
  const a = rig('frog'), c = 0x7ac8a8, d = 0xe8fff0, M = { m: 'glaze', jitter: .04 };
  a.body = part('fr-b', [0, .62, 0], b => {
    b.sph(c, [0, .25, -.12], [.82, .72, .88], N, M).sph(c, [0, .72, .38], [.76, .52, .62], N, M).sph(d, [0, .1, .28], [.66, .56, .62], N, M); b.limb(0x2a6a58, [[-.62, .72, .74], [-.3, .56, .98], [0, .52, 1.04], [.3, .56, .98], [.62, .72, .74]], [.02, .04, .045, .04, .02], { n: 9, seg: 6, m: 'glaze' });
    for (const e of SIDES) b.sph(c, [e * .42, 1.2, .42], [.27, .28, .27], N, M).sph(0xfff4c8, [e * .45, 1.24, .56], [.2, .21, .17], N, { m: 'glaze' }).sph(0x20202c, [e * .46, 1.24, .71], [.12, .075, .05], N, { m: 'glaze', lo: 1 }).sph(0x2a6a58, [e * .1, .86, .98], .03, N, { lo: 1, m: 'glaze' }).sph(0xffa8b8, [e * .56, .68, .76], [.11, .07, .06], N, { lo: 1, m: 'glaze' }); for (let i = 0; i < 9; i++) b.sph(0x4aa088, [Math.cos(i * 2.4) * .5, .8 - (i % 3) * .16, -.42 - (i % 2) * .3], [.13, .1, .13], N, { m: 'glaze', lo: 1 });
    b.tor(0xf0f4ff, [0, 1.3, .2], .3, .05, [P / 2 - .1, 0, 0], { seg: 14, m: 'steel' }); for (let i = 0; i < 5; i++) { const q = i * 1.257; b.cone(0xf0f4ff, [Math.cos(q) * .3, 1.46, .2 + Math.sin(q) * .3], .09, .28, N, { seg: 5, m: 'steel' }).sph(0xe0f0ff, [Math.cos(q) * .3, 1.62, .2 + Math.sin(q) * .3], .05, N, { glow: 1, lo: 1, boost: 1.3 }); }
  }, a.inner);
  a.legs = SIDES.map(e => part('fr-l' + e, [e * .62, .6, -.35], b => { b.limb(c, [[0, .1, 0], [e * .34, .16, .3], [e * .4, -.3, .1], [e * .32, -.48, .34]], [.3, .27, .15, .12], { n: 8, seg: 8, ...M }); for (const k of [-1, 0, 1]) b.limb(c, [[e * .32, -.5, .34], [e * .32 + k * .14, -.53, .66]], [.08, .06], { n: 3, seg: 6, ...M }).sph(c, [e * .32 + k * .15, -.53, .7], [.085, .05, .085], N, { ...M, lo: 1 }); }, a.inner));
  a.arms = SIDES.map(e => part('fr-a' + e, [e * .5, .5, .5], b => { b.limb(c, [[0, .1, 0], [e * .16, -.16, .16], [e * .1, -.4, .24]], [.17, .12, .1], { n: 5, seg: 7, ...M }); for (const k of [-1, 0, 1]) b.sph(c, [e * .1 + k * .11, -.43, .36], [.07, .045, .1], N, { ...M, lo: 1 }); }, a.inner)); return fuse(a, 'frog');
}
export function poseFrog(a, t) { const u = (t * .16) % 1, h = u < .55 ? sin(u / .55 * P) : 0, q = u < .55 ? 0 : sin((u - .55) / .45 * P); a.inner.position.y = h * .62; a.inner.rotation.x = -.22 * h + .06 * q; a.body.scale.set(1 + q * .07, 1 - q * .1, 1 + q * .05); a.legs.forEach(l => { l.rotation.x = h * 1.1; }); a.arms.forEach(l => { l.rotation.x = -h * .9; }); }

/** A little elephant with a golden blanket, from the forest of Himmapan. Polite: it steps aside for a good bark. */
export function makeCalf() {
  const a = rig('calf'), c = 0xb8b0bc, G = { m: 'leather', jitter: .03 }, R = 0xb8303c, S = few(9, 14);
  a.body = part('ca-b', N, b => {
    b.limb(c, [[0, 1.05, -.85], [0, 1.15, -.45], [0, 1.15, .1], [0, 1.2, .5]], [.42, .62, .64, .5], { n: few(9, 14), seg: S, ...G }); b.add(new THREE.CylinderGeometry(.67, .69, .78, few(12, 18), 1, true, -1.9, 3.8).rotateX(P / 2), R, [0, 1.13, -.18], [0, 0, P], 1, { m: 'felt', jitter: 0 }); for (const z of [-.56, .2]) b.tor(GOLD, [0, 1.13, z], .68, .035, [0, 0, -.35], { seg: few(14, 22), arc: 3.84, m: 'gold' });
    for (const e of SIDES) { star5(b, [e * .69, 1.15, -.18], .17, .04, GOLD, [0, e * P / 2, 0], { m: 'gold' }); for (let i = 0; i < 4; i++) b.sph(GOLD, [e * .66, .84, -.5 + i * .21], [.05, .08, .05], N, { m: 'gold', lo: 1 }); } b.box(GOLD, [0, 1.84, -.18], [.5, .08, .5], N, { m: 'gold' }).cone(0xf0c050, [0, 2.02, -.18], .24, .3, N, { seg: 8, m: 'gold' }).cone(GOLD, [0, 2.26, -.18], .1, .34, N, { seg: 7, m: 'gold' }); b.limb(c, [[0, 1.2, -1.2], [.05, .9, -1.4], [0, .62, -1.38]], [.07, .05, .03], { n: 5, seg: 6, ...G }).sph(0x5a4a58, [0, .56, -1.38], [.06, .1, .06], N, { lo: 1, m: 'hair' });
  }, a.inner);
  a.head = part('ca-h', [0, 1.45, .62], b => {
    b.sph(c, [0, .14, .18], [.5, .52, .48], N, G).sph(c, [0, .5, .1], [.33, .24, .3], N, G); for (const e of SIDES) { b.sph(0xffffff, [e * .27, .22, .56], [.1, .12, .07], N, { m: 'glaze' }).sph(0x2a1a20, [e * .27, .21, .62], [.055, .075, .03], N, { m: 'glaze', lo: 1 }).sph(0xffffff, [e * .25, .25, .645], .02, N, { glow: 1, lo: 1 }).limb(0xfff4e0, [[e * .2, -.16, .5], [e * .26, -.28, .66], [e * .25, -.24, .8]], [.055, .045, .015], { n: 5, seg: 6, m: 'glaze' }).sph(0xe8a0b0, [e * .36, .04, .5], [.08, .06, .04], N, { ...G, lo: 1 }); }
    b.add(new THREE.SphereGeometry(.56, few(9, 14), 4, 0, 6.3, 0, .62).scale(.9, .9, .95), R, [0, .22, .16], [.12, 0, 0], 1, { m: 'felt', jitter: 0 }).sph(GOLD, [0, .52, .52], [.12, .12, .05], N, { m: 'gold', lo: 1 }); for (let i = 0; i < 5; i++) b.sph(GOLD, [(i - 2) * .14, .47 - Math.abs(i - 2) * .05, .55 - Math.abs(i - 2) * .05], .035, N, { lo: 1, m: 'gold' }); for (let i = 0; i < 3; i++) b.sph([0xfff8f0, 0xffb030, 0xfff8f0][i], [(i - 1) * .2, -.42, .3], .075, N, { lo: 1, m: 'felt' });
  }, a.inner);
  a.trunk = part('ca-t', [0, 1.45, 1.2], b => { b.limb(c, [[0, 0, -.12], [0, -.3, .12], [0, -.66, .16], [.04, -.86, .32], [.06, -.8, .5]], [.18, .15, .11, .09, .08], { n: few(9, 14), seg: 8, ...G }).sph(0xe8a0b0, [.06, -.79, .55], [.055, .055, .03], N, { ...G, lo: 1 }); }, a.inner);
  a.ears = SIDES.map(e => part('ca-e' + e, [e * .42, 1.68, .66], b => { b.sph(c, [e * .3, -.08, 0], [.4, .44, .07], [0, 0, e * .15], G).sph(0xe8b0bc, [e * .3, -.1, .05], [.3, .34, .05], [0, 0, e * .15], G); }, a.inner));
  const leg = (n, l) => part('ca-' + n, [0, .85, 0], b => { for (const [x, z] of l) { b.limb(c, [[x, .1, z], [x, -.4, z], [x, -.72, z]], [.24, .19, .2], { n: 5, seg: S, ...G }).tor(GOLD, [x, -.55, z], .2, .035, [P / 2, 0, 0], { seg: 12, m: 'gold' }); for (const q of [-.09, 0, .09]) b.sph(0xf8eee0, [x + q, -.76, z + .18], [.04, .05, .03], N, { lo: 1, m: 'glaze' }); } }, a.inner);
  a.A = leg('1', [[.34, .34], [-.34, -.6]]); a.B = leg('2', [[-.34, .34], [.34, -.6]]); return fuse(a, 'calf');
}
export function poseCalf(a, t) { const w = t * .6; a.A.rotation.x = sin(w) * .42; a.B.rotation.x = -sin(w) * .42; a.inner.position.y = Math.abs(sin(w)) * .06; a.inner.rotation.z = sin(w) * .04; a.head.rotation.set(sin(w * 2) * .05, 0, sin(w) * .05); a.trunk.rotation.set(.12 + .22 * sin(w * .9), 0, .25 * sin(w * .7)); a.ears.forEach((e, i) => { e.rotation.y = (i ? 1 : -1) * (.35 + .32 * sin(w * 1.6)); }); }
