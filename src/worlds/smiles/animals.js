// The creatures of Land of Smiles. Only the page needs them, never the worker. Each is a few simple parts that swing; they look towards +z.
import * as THREE from 'three';
import { Builder, charMat } from '../../builder.js';
import { P, SIDES, few, N, RED, GOLD, JADE, MARIGOLD, PINK, CREAM, INK, STEEL, garland, zebra, star5 } from './kit.js';
import { krasue } from './ghosts.js';
const { sin, cos, abs } = Math, kept = {}, O = { m: 'paint', jitter: 0 }, G = { m: 'glaze', jitter: 0 };
/** One part, turning round `at`. The shape is made once and shared by all of its kind. */
function part(key, at, f, parent) { const g = kept[key] ||= (() => { const b = new Builder(key.length); f(b); return b.mesh(charMat); })(), o = g.clone(); o.position.set(...at); parent.add(o); return o; }
const rig = kind => { const root = new THREE.Group(), inner = new THREE.Group(); root.add(inner); return { root, inner, kind }; };

/** A very small, very cross tuk-tuk. Its roof is flat, so a dog can sit on it. */
const COATS = [[0x2a6ad8, 0xffc82a], [0xd83a8a, 0x5ae0d0], [0x2a9a5a, 0xffe04a]]; let turn = 0;
export function makeTuk() {
  const a = rig('tuk'), i = turn++ % COATS.length, [c, d] = COATS[i];
  a.body = part('tuk-' + i, [0, .12, 0], b => {
    b.box(c, [0, .19, -.16], [.62, .24, .72], N, O).box(d, [0, .2, -.16], [.635, .06, .735], N, O).box(c, [0, .34, -.5], [.6, .2, .07], N, O).box(0x8a2030, [0, .34, -.34], [.52, .1, .26], N, { m: 'leather' }).limb(c, [[0, .16, .2], [0, .2, .42], [0, .3, .5]], [.24, .2, .13], { n: 7, seg: 11, ...O });
    b.box(0xd0f4ff, [0, .48, .36], [.54, .26, .03], [-.18, 0, 0], G).box(c, [0, .345, .39], [.58, .05, .07], [-.18, 0, 0], O); for (const e of SIDES) { b.cyl(STEEL, [e * .27, .5, .34], .018, .018, .44, [-.18, 0, 0], { seg: 6, m: 'steel' }).cyl(STEEL, [e * .28, .52, -.48], .018, .018, .42, N, { seg: 6, m: 'steel' }).cyl(STEEL, [e * .29, .36, -.1], .014, .014, .4, [P / 2, 0, 0], { seg: 5, m: 'steel' }); // its eyes are the two halves of the window
      b.sph(0xffffff, [e * .125, .48, .385], [.095, .105, .03], [-.18, 0, 0], G).sph(INK, [e * .105, .47, .41], [.042, .055, .022], N, { ...G, lo: 1 }).sph(0xffffff, [e * .095, .495, .428], .013, N, { glow: 1, lo: 1 }).box(INK, [e * .13, .6, .37], [.19, .04, .04], [0, 0, e * .38], { m: 'felt' }); b.sph(0xfff0b0, [e * .18, .27, .45], [.06, .06, .04], N, { glow: 1, lo: 1, boost: 1.2 }).sph(0xff5a3a, [e * .24, .24, -.54], [.045, .045, .02], N, { glow: 1, lo: 1 }); }
    b.sph(0xfff0b0, [0, .28, .6], [.075, .075, .04], N, { glow: 1, boost: 1.25 }).tor(STEEL, [0, .28, .59], .08, .016, N, { seg: 14, m: 'steel' }).limb(INK, [[-.09, .13, .53], [0, .165, .56], [.09, .13, .53]], [.014, .02, .014], { n: 5, seg: 5, m: 'felt' });
    b.box(d, [0, .735, -.08], [.68, .05, .98], N, O).box(c, [0, .765, -.08], [.6, .03, .9], N, O); for (let k = 0; k < few(7, 11); k++) b.sph(k % 2 ? d : CREAM, [-.32 + k * .64 / few(6, 10), .7, .41], [.03, .035, .012], N, { m: 'cloth', lo: 1 }); garland(b, [[-.2, .62, .42], [0, .5, .44], [.2, .62, .42]], .025, 7); b.sph(MARIGOLD, [0, .79, .38], [.05, .035, .05], N, { m: 'felt', lo: 1 });
  }, a.inner);
  a.wheels = [[0, .5], [-.27, -.3], [.27, -.3]].map(([x, z], k) => part('tuk-w', [x, .12, z], b => { b.tor(INK, N, .09, .035, [0, P / 2, 0], { seg: 14, m: 'leather' }).cyl(STEEL, N, .06, .06, .05, [0, 0, P / 2], { seg: 8, m: 'steel' }).box(RED, N, [.054, .1, .02], N, O); }, a.inner)); return a;
}
export function poseTuk(a, t) { a.inner.rotation.set(.05 * sin(t * 1.7), .14 * sin(t * .6), .08 * sin(t * .9)); a.inner.position.y = .02 + .05 * abs(sin(t * 1.4)); for (const w of a.wheels) w.rotation.x = t * 1.6; a.body.position.y = .12 + .012 * sin(t * 5); }

/** A racing water buffalo. Players see it from behind while it pulls: broad quarters, a tail that never rests, and horns so wide that they show on both sides. */
const HIDE = 0x57505a, H = { m: 'skin', jitter: .04 };
export function makeBuffalo() {
  const a = rig('buffalo'), S = few(11, 16); a.body = part('bf-b', N, b => {
    b.limb(HIDE, [[0, .98, -.86], [0, 1.02, -.6], [0, .95, -.1], [0, 1.02, .4], [0, 1.08, .66]], [.2, .4, .43, .42, .27], { n: few(12, 20), seg: S, ...H }).sph(HIDE, [0, 1.3, .36], [.22, .16, .34], N, H); for (const e of SIDES) b.sph(HIDE, [e * .2, 1.0, -.62], [.26, .34, .32], N, H).sph(0x463f4a, [e * .22, 1.32, -.52], [.1, .06, .2], N, { ...H, lo: 1 });
    // race day: a red cloth with gold on it, and flowers
    b.limb(RED, [[0, 1.05, -.26], [0, 1.05, .12]], [.452, .448], { n: 3, seg: S + 4, m: 'cloth' }); for (const z of [-.26, .12]) b.tor(GOLD, [0, 1.05, z], .45, .025, N, { seg: 24, m: 'gold' }); star5(b, [0, 1.52, -.07], .13, .03, GOLD, [-P / 2, 0, 0]); garland(b, Array.from({ length: 9 }, (_, i) => [sin(i * .785) * .37, 1.06 + cos(i * .785) * .37, .6]), .06, few(13, 20));
  }, a.inner);
  a.head = part('bf-h', [0, 1.2, .76], b => {
    b.limb(HIDE, [[0, .02, -.1], [0, .08, .16], [0, -.08, .42], [0, -.22, .58]], [.24, .24, .19, .15], { n: 9, seg: S, ...H }).sph(0x3c3640, [0, -.24, .62], [.17, .12, .1], N, H).sph(0x2a242c, [0, .26, .06], [.14, .08, .16], N, { m: 'hair' }); for (const e of SIDES) {
      b.limb(0x8a7c74, [[e * .14, .2, .06], [e * .5, .26, -.02], [e * .84, .42, -.14], [e * .88, .72, -.22], [e * .7, .88, -.24]], [.1, .095, .08, .05, .012], { n: few(12, 18), seg: 8, m: 'clay' }).tor(GOLD, [e * .8, .4, -.12], .085, .02, [0, P / 2, .6], { seg: 10, m: 'gold' }).sph(HIDE, [e * .36, .06, -.02], [.19, .085, .05], [0, 0, e * -.35], { ...H, lo: 1 }).sph(0xe0a0a0, [e * .37, .055, .02], [.13, .05, .035], [0, 0, e * -.35], { ...H, lo: 1 });
      b.sph(0xffffff, [e * .17, .1, .3], [.05, .06, .035], [0, e * .5, 0], G).sph(INK, [e * .178, .1, .33], [.03, .042, .02], N, { ...G, lo: 1 }).sph(INK, [e * .06, -.2, .71], [.026, .03, .02], N, { ...G, lo: 1 }).limb(RED, [[e * .1, .26, .1], [e * .2, .1, .16], [e * .24, -.14, .2]], [.025, .035, .012], { n: 5, seg: 5, m: 'cloth' }); } b.sph(MARIGOLD, [0, .34, .12], [.11, .08, .1], N, { m: 'felt', lo: 1 }).tor(GOLD, [0, -.3, .68], .06, .014, N, { seg: 12, m: 'gold' });
  }, a.inner);
  a.tail = part('bf-t', [0, 1.14, -.98], b => b.limb(HIDE, [[0, 0, .06], [0, -.12, -.1], [0, -.5, -.14]], [.06, .045, .03], { n: 7, seg: 7, ...H }).sph(0x2a242c, [0, -.62, -.14], [.075, .17, .075], N, { m: 'hair' }).tor(PINK, [0, -.45, -.14], .045, .02, [P / 2, 0, 0], { seg: 9, m: 'cloth' }), a.inner);
  const leg = (key, l) => part(key, [0, .82, 0], b => { for (const [x, z] of l) b.limb(HIDE, [[x, .16, z], [x * 1.1, -.2, z + .04], [x, -.48, z - .03], [x, -.7, z]], [.18, .14, .08, .09], { n: 8, seg: S - 3, ...H }).cyl(0x2a242c, [x, -.75, z + .02], .1, .12, .14, N, { seg: 9, ...G }).tor(GOLD, [x, -.58, z], .09, .022, [P / 2, 0, 0], { seg: 10, m: 'gold' }); }, a.inner);
  a.A = leg('bf-1', [[.24, .42], [-.24, -.6]]); a.B = leg('bf-2', [[-.24, .42], [.24, -.6]]);
  a.reins = part('bf-r', N, b => { for (const e of SIDES) b.tube(0x7a4a2a, [[e * .44, 1.05, .12], [e * .56, .95, -.8], [e * .54, .74, -1.7], [e * .46, .5, -2.3]], .03, { n: 9, seg: 5, m: 'wood' }); }, a.inner); a.reins.visible = false; return a;
}
export function poseBuffalo(a, t, pulling = false) { const w = t * .75; a.A.rotation.x = sin(w) * .62; a.B.rotation.x = -sin(w) * .62; a.inner.position.y = .1 * abs(sin(w)); a.inner.rotation.x = .045 * cos(w * 2); a.head.rotation.set(.1 * sin(w * 2), .08 * sin(w * .5), .07 * sin(w)); a.tail.rotation.set(-.25 + .15 * sin(w), 0, .75 * sin(t * .55)); a.reins.visible = pulling; }

/** Auntie Krasue on her way home from the noodle stall. */
export function makeAuntie() { const a = rig('krasue'); a.body = part('krasue', N, b => krasue(b, [0, 1.95, 0], 0, .5, { glow: 0xff6a4a }), a.inner); return a; }
export function poseAuntie(a, t) { a.inner.position.set(.16 * sin(t * .28), .12 + .14 * sin(t * .45), 0); a.inner.rotation.set(.08 * sin(t * .33), .3 * sin(t * .21), .13 * sin(t * .28)); }

/** One of the statues got bored. The legs swing, so they are apart from the rest. */
export function makeZebra() {
  const a = rig('livezebra'); a.body = part('lz-b', N, b => zebra(b, 0, 0, 0, 2.05, { legs: 0 }), a.inner); [a.A, a.B] = [1, 2].map(l => part('lz-' + l, [0, 1, 0], b => zebra(b, 0, 0, 0, 2.05, { y: -1, body: 0, legs: l }), a.inner)); return a;
}
export function poseZebra(a, t) { const w = t * .8; a.A.rotation.x = .6 * sin(w); a.B.rotation.x = -.6 * sin(w); a.inner.position.y = .22 * abs(sin(w)); a.inner.rotation.set(.12 * sin(w * 2), .1 * sin(w * .5), .07 * sin(w)); }

/** The naga of the great river: a head with a crest of gold and a body in links that follows its own path. */
export function makeNaga() {
  const root = new THREE.Group(), C = 0x1f9a78, D = 0xf0c848, S = few(10, 15), head = part('ng-h', N, b => {
    b.limb(C, [[0, -.1, -.55], [0, .12, -.1], [0, .3, .3], [0, .26, .72], [0, .16, 1.06]], [.42, .46, .42, .3, .17], { n: 14, seg: S, ...G }).limb(D, [[0, -.34, -.4], [0, -.12, 0], [0, .02, .36], [0, .02, .8]], [.28, .3, .24, .14], { n: 8, seg: S - 2, ...G }).limb(0xd83a4a, [[0, .05, .98], [0, .0, 1.24], [0, .1, 1.4]], [.05, .04, .01], { n: 6, seg: 6, ...G });
    for (let i = 0; i < 5; i++) b.limb(GOLD, [[0, .62 - i * .06, .34 - i * .2], [0, 1.0 - i * .1, .2 - i * .22], [0, 1.32 - i * .16, .3 - i * .28], [0, 1.5 - i * .2, .2 - i * .3]], [.1, .12, .07, .01], { n: 9, seg: 6, m: 'gold' }); for (const e of SIDES) { b.sph(0xffffff, [e * .3, .46, .5], [.13, .15, .1], [0, e * .5, 0], G).sph(INK, [e * .32, .46, .58], [.07, .1, .05], [0, e * .5, 0], { ...G, lo: 1 }).sph(0xffffff, [e * .3, .52, .63], .025, N, { glow: 1, lo: 1 }).limb(GOLD, [[e * .34, .34, .1], [e * .66, .44, -.1], [e * .8, .72, -.3]], [.13, .11, .01], { n: 7, seg: 7, m: 'gold' }).limb(D, [[e * .12, .2, 1.08], [e * .4, .1, 1.2], [e * .56, .28, 1.1]], [.03, .025, .006], { n: 7, seg: 5, ...G }).sph(0x0c3a30, [e * .07, .28, 1.18], .03, N, { ...G, lo: 1 }); } garland(b, Array.from({ length: 9 }, (_, i) => [sin(i * .785) * .47, .02 + cos(i * .785) * .47, -.32]), .08, few(13, 20));
  }, root);
  const links = Array.from({ length: 13 }, (_, i) => { const g = part('ng-l' + (i < 11 ? 0 : i), N, b => { if (i < 11) { b.sph(C, N, [.46, .46, .52], N, G).sph(D, [0, -.18, 0], [.34, .32, .46], N, G); for (const z of [-.16, .16]) b.limb(GOLD, [[0, .4, z + .1], [0, .66, z - .06], [0, .72, z - .2]], [.09, .06, .01], { n: 4, seg: 5, m: 'gold' }); for (const e of SIDES) for (const z of [-.2, .1]) b.sph(0x5ad8a8, [e * .4, .1, z], [.06, .12, .12], N, { ...G, lo: 1 }); } else { b.sph(C, N, [.4, .4, .5], N, G); if (i === 12) for (const e of [-.5, 0, .5]) b.limb(GOLD, [[0, .1, -.3], [e * .5, .4, -.8], [e * .9, .8, -1.1]], [.14, .12, .01], { n: 7, seg: 6, m: 'gold' }); } }, root); g.scale.setScalar(1 - Math.max(0, i - 4) * .08); return g; });
  return { root, head, links };
}
