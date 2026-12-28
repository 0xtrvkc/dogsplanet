// The creatures of Magic World. Only the page needs them, never the worker. Each is a few simple parts that swing; they look towards +z.
import * as THREE from 'three';
import { Builder, charMat, PHONE } from '../../builder.js';
import { P, SIDES, COPPER, GOLD, CREAM, BARK, MOSS, star5, pot, shroom } from './kit.js';
const { sin, cos } = Math, few = (a, b) => PHONE ? a : b, N = [0, 0, 0];
const kept = {};
/** One part, turning round `at`. The shape is made once and shared by all of its kind. */
function part(key, at, f, parent) { const g = kept[key] ||= (() => { const b = new Builder(key.length); f(b); return b.mesh(charMat); })(), o = g.clone(); o.position.set(...at); parent.add(o); return o; }
const rig = kind => { const root = new THREE.Group(), inner = new THREE.Group(); root.add(inner); return { root, inner, kind }; };

/** A griffin: an eagle in front, a lion behind, and very proud of both. */
export function makeGriffin() {
  const a = rig('griffin'), F = 0xd8a45a, E = 0xf4e6cc, B = 0xe8a030, D = 0x8a5a34, H = { m: 'hair', jitter: .05 }, S = few(9, 13);
  a.body = part('g-body', N, b => {
    b.limb(F, [[0, .98, -.62], [0, 1.02, -.2], [0, 1.02, .2], [0, 1.14, .5]], [.27, .26, .29, .24], { n: 10, seg: S, ...H }).limb(E, [[0, 1.08, .34], [0, 1.34, .6], [0, 1.56, .72]], [.3, .21, .17], { n: 7, seg: S, ...H }).sph(E, [0, 1.62, .8], [.19, .19, .23], N, H);
    for (let i = 0; i < few(10, 18); i++) { const t = i * 2.4; b.sph(i % 3 ? E : 0xd8bc90, [Math.cos(t) * .24, 1.16 + (i % 5) * .085, .52 + Math.sin(t) * .17], [.07, .13, .05], [.3, t, 0], { ...H, lo: 1 }); }
    b.limb(B, [[0, 1.63, .98], [0, 1.62, 1.12], [0, 1.52, 1.17]], [.085, .06, .012], { n: 6, seg: 8, m: 'glaze' }); for (const e of SIDES) { b.sph(0xffc83a, [e * .13, 1.67, .92], .042, N, { m: 'glaze', lo: 1 }).sph(0x1a1008, [e * .15, 1.67, .945], .024, N, { m: 'glaze', lo: 1 }).sph(D, [e * .13, 1.735, .92], [.06, .016, .06], [0, 0, e * -.35], { ...H, lo: 1 }).limb(E, [[e * .1, 1.76, .72], [e * .16, 1.96, .6]], [.055, .012], { n: 3, seg: 6, ...H }); b.sph(F, [e * .2, .86, -.58], [.14, .24, .22], N, H); }
    b.limb(F, [[0, 1.02, -.84], [0, .96, -1.2], [0, 1.24, -1.5], [0, 1.46, -1.42]], [.06, .045, .045, .04], { n: 8, seg: 6, ...H }).sph(D, [0, 1.5, -1.42], [.1, .14, .1], N, { ...H, lo: 1 }); b.tor(0x2a6a8a, [0, 1.16, .42], .29, .035, [P / 2 - .7, 0, 0], { seg: 16, m: 'leather' }); star5(b, [0, 1.02, .72], .1, .03, GOLD, N, { m: 'gold' });
  }, a.inner);
  const leg = (key, l) => part(key, [0, .85, 0], b => { for (const [x, z, front] of l) { b.limb(front ? E : F, [[x, .06, z], [x, -.32, z + (front ? .05 : -.07)], [x, -.68, z]], [.12, .075, .055], { n: 5, seg: 7, ...H }); if (front) for (const e of [-.05, 0, .05]) b.limb(B, [[x + e * .5, -.72, z], [x + e, -.8, z + .1], [x + e, -.84, z + .15]], [.03, .025, .01], { n: 3, seg: 5, m: 'glaze' }); else b.sph(F, [x, -.77, z + .04], [.08, .06, .12], N, { ...H, lo: 1 }); } }, a.inner);
  a.A = leg('g-a', [[.17, .42, 1], [-.17, -.6, 0]]); a.B = leg('g-b', [[-.17, .42, 1], [.17, -.6, 0]]);
  a.wings = SIDES.map(e => part('g-w' + e, [e * .2, 1.2, .2], b => { b.limb(D, [[0, 0, 0], [e * .5, .12, .06], [e * 1.05, .02, -.05]], [.08, .06, .03], { n: 6, seg: 6, ...H }); for (let i = 0; i < few(7, 10); i++) { const t = i / (few(7, 10) - 1); b.sph([E, 0xe0bc84, F][i % 3], [e * (.12 + t * .95), .06 - t * .03, -.24 - Math.sin(t * 2.4) * .2], [.1, .022, .34 + Math.sin(t * 2.6) * .16], [0, e * -t * .75, 0], { ...H, lo: 1 }); } }, a.inner)); return a;
}
export function poseGriffin(a, t) { a.A.rotation.x = sin(t) * .62; a.B.rotation.x = -sin(t) * .62; a.inner.position.y = .1 * Math.max(0, cos(t * 2)); a.inner.rotation.x = .05 * cos(t); a.wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (.35 + .5 * sin(t * .7)); }); }

/** A cross little teapot on two feet. It wants its star bun back. */
const COATS = [0x3f8f96, 0xd8685a, 0xe8b04a, 0x9a72b8]; let turn = 0;
export function makeTeapot() {
  const a = rig('teapot'), i = turn++ % COATS.length, c = COATS[i];
  a.body = part('t-body' + i, [0, .2, 0], b => { pot(b, 0, 0, 0, .76, c, { dir: 1 }); for (const e of SIDES) b.sph(0xffffff, [e * .13, .42, .345], [.085, .1, .05], [0, e * .3, 0], { m: 'glaze', lo: 1 }).sph(0x1a1218, [e * .115, .415, .39], [.036, .05, .025], N, { m: 'glaze', lo: 1 }).box(0x3a2030, [e * .13, .545, .36], [.17, .035, .05], [0, e * .3, e * .42], { m: 'felt' }); b.limb(0x3a2030, [[-.07, .235, .365], [0, .265, .38], [.07, .235, .365]], [.014, .018, .014], { n: 5, seg: 5, m: 'felt' }); }, a.inner);
  a.feet = SIDES.map(e => part('t-foot', [e * .17, .24, 0], b => b.cyl(COPPER, [0, -.1, 0], .035, .035, .2, N, { seg: 6, m: 'brass' }).sph(COPPER, [0, -.2, .05], [.085, .05, .13], N, { m: 'brass', lo: 1 }), a.inner)); return a;
}
export function poseTeapot(a, t) { a.inner.rotation.set(.05 * sin(t * 1.3), .2 * sin(t * .6), .15 * sin(t * .9)); a.inner.position.y = .03 + .07 * Math.abs(sin(t)); a.feet.forEach((f, i) => { f.rotation.x = sin(t + i * P) * .8; }); }

/** An old stump out for a walk. */
export function makeStump() {
  const a = rig('stump');
  a.body = part('s-body', [0, .3, 0], b => {
    b.limb(BARK, [[0, 0, 0], [.04, .7, 0], [-.04, 1.4, .02], [0, 2.02, 0]], [.72, .6, .56, .62], { n: 9, seg: few(10, 14), m: 'bark' }).cyl(0xc8a070, [0, 2.0, 0], .57, .57, .08, N, { seg: few(10, 14), m: 'wood' }); for (const r of [.2, .4]) b.tor(0x9a744c, [0, 2.045, 0], r, .014, [P / 2, 0, 0], { seg: 12, m: 'wood' }); b.sph(MOSS, [.3, 2.05, -.1], [.36, .1, .3], N, { m: 'leaf', lo: 1 }); shroom(b, -.34, .1, .16, .17, 0xc85a6a, 0, 2.03);
    for (const e of SIDES) { b.sph(0x1a1420, [e * .22, 1.42, .48], [.13, .15, .1], N, { m: 'wood', lo: 1 }).sph(0xffe28a, [e * .21, 1.41, .56], .065, N, { glow: 1, lo: 1, boost: 1.5 }).limb(BARK, [[e * .5, 1.1, 0], [e * .85, 1.35, .15], [e * .95, 1.78, .1]], [.13, .09, .03], { n: 6, seg: 7, m: 'bark' }).limb(BARK, [[e * .86, 1.4, .14], [e * 1.03, 1.52, .26]], [.05, .015], { n: 3, seg: 5, m: 'bark' }); } b.limb(0x1a1420, [[-.24, .98, .53], [0, .86, .6], [.24, .98, .53]], [.03, .07, .03], { n: 7, seg: 6, m: 'wood' }).limb(BARK, [[0, 1.22, .5], [.02, 1.14, .74]], [.09, .05], { n: 3, seg: 7, m: 'bark' });
  }, a.inner);
  a.feet = SIDES.map(e => part('s-foot' + e, [e * .34, .42, 0], b => { for (let i = -1; i < 2; i++) b.limb(BARK, [[0, .05, 0], [e * .05 + i * .1, -.24, .12], [e * .1 + i * .2, -.4, .3]], [.2, .15, .05], { n: 5, seg: 7, m: 'bark' }); }, a.inner)); return a;
}
export function poseStump(a, t) { a.inner.rotation.set(0, .16 * sin(t * .5), .1 * sin(t * .5)); a.inner.position.y = .1 * Math.abs(sin(t * .5)); a.feet.forEach((f, i) => { f.rotation.x = sin(t * .5 + i * P) * .6; f.position.y = .42 + .14 * Math.max(0, cos(t * .5 + i * P)); }); }
