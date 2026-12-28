// Where Jasmine hides in Land of Smiles: inside the costume of a Phi Ta Khon ghost from the mask parade of Dan Sai. A sticky-rice steamer for a hat, a painted face with a long nose, a coat of patches and bells. Everybody thinks it is a real ghost and gets out of the way. Only what is seen lives here: when he hides, when he jumps out and what he clears are the same in every world.
import * as THREE from 'three';
import { thing } from '../../props.js';
import { P, SIDES, N, few, RED, GOLD, JADE, MARIGOLD, PINK, CREAM, BAMBOO, INK } from './kit.js';
const { sin, cos } = Math, PATCH = [RED, 0xffc82a, 0x3a7ad8, JADE, PINK, 0xff7a2a, 0x8a4ac8, CREAM];
/** The painted face, on both sides, because we mostly run behind him. s: 1 in front, -1 behind. */
const mask = (b, s) => { const ry = s > 0 ? 0 : P, at = (u, v, e = 0) => [u * s, v, e * s], M = { m: 'paint', jitter: 0 };
  b.sph(0xfff0d0, at(0, 1.72, .16), [.5, .62, .34], N, M); for (const e of SIDES) { b.sph(RED, at(e * .2, 1.86, .43), [.17, .13, .08], [0, ry, 0], { ...M, lo: 1 }).sph(0xffffff, at(e * .2, 1.86, .48), [.12, .09, .06], [0, ry, 0], { ...M, lo: 1 }).sph(INK, at(e * .19, 1.86, .53), [.05, .07, .03], N, { ...M, lo: 1 }).limb(JADE, [at(e * .06, 2.02, .44), at(e * .22, 2.1, .4), at(e * .38, 2.0, .3)], [.03, .045, .015], { n: 6, seg: 6, ...M }); for (let i = 0; i < 3; i++) b.limb([RED, 0x3a7ad8, MARIGOLD][i], [at(e * .28, 1.62 - i * .1, .4), at(e * .38, 1.66 - i * .1, .33), at(e * .46, 1.6 - i * .1, .2)], [.018, .028, .01], { n: 5, seg: 5, ...M }); }
  b.limb(RED, [at(0, 1.8, .46), at(0, 1.72, .68), at(0, 1.78, .88), at(0, 1.98, .98)], [.075, .065, .05, .02], { n: 11, seg: 9, ...M }).limb(INK, [at(-.3, 1.5, .4), at(0, 1.38, .46), at(.3, 1.5, .4)], [.03, .1, .03], { n: 9, seg: 7, ...M }); for (let i = 0; i < 7; i++) b.box(0xffffff, at((i - 3) * .075, 1.43 + Math.abs(i - 3) * .018, .53 - Math.abs(i - 3) * .012), [.055, .085, .03], [0, ry, 0], M); };
/** dog: whose ears stick out of the hat. */
export function makeCostume(dog) {
  const root = new THREE.Group(), body = new THREE.Group(), M = { m: 'cloth', jitter: .05 };
  const top = thing(31, b => { // the steamer, with its rim turned up
    b.lathe(BAMBOO, [[.001, 2.36], [.2, 2.36], [.3, 2.2], [.42, 2.14], [.62, 2.42], [.66, 2.42], [.46, 2.06], [.4, 2.0], [.001, 2.0]], N, N, 1, { seg: few(16, 24), m: 'thatch' }).tor(RED, [0, 2.13, 0], .43, .045, [P / 2, 0, 0], { seg: 22, m: 'cloth' }).tor(GOLD, [0, 2.42, 0], .64, .03, [P / 2, 0, 0], { seg: 26, m: 'wood' }); mask(b, 1); mask(b, -1);
    for (const e of SIDES) { b.limb(dog.ear ?? 0xc98a54, [[e * .2, 2.3, 0], [e * .33, 2.62, 0], [e * .4, 2.9, .03]], [.13, .12, .015], { n: 8, seg: 8, m: 'hair' }).limb(0xe8a8a0, [[e * .22, 2.42, .08], [e * .33, 2.62, .075], [e * .38, 2.8, .06]], [.06, .06, .01], { n: 5, seg: 6, m: 'hair' }); }
  }, 0), coat = thing(32, b => {
    b.lathe(0x7a3a2a, [[.72, .1], [.6, .6], [.5, 1.1], [.34, 1.45], [.001, 1.5]], N, N, 1, { seg: 16, ...M }); const R = few(4, 5), n = few(9, 12); for (let r = 0; r < R; r++) for (let i = 0; i < n; i++) { const a = (i + r * .5) / n * 2 * P, y = 1.36 - r * 1.2 / R, q = .42 + r * .36 / R, c = PATCH[(i * 3 + r * 5) % 8]; b.limb(c, [[cos(a) * q * .9, y, sin(a) * q * .9], [cos(a) * (q + .07), y - .16, sin(a) * (q + .07)], [cos(a) * (q + .13), y - .4, sin(a) * (q + .13)]], [.09, .13, .05], { n: 4, seg: 5, m: 'cloth', jitter: .05 }); }
    for (let i = 0; i < 10; i++) { const a = i * .628; b.sph(GOLD, [cos(a) * .52, 1.02, sin(a) * .52], .06, N, { m: 'gold', lo: 1 }); } b.tor(BAMBOO, [0, 1.04, 0], .5, .03, [P / 2, 0, 0], { seg: 20, m: 'cloth' }); for (const e of SIDES) b.sph(GOLD, [e * .78, 1.0, 0], [.12, .14, .12], N, { m: 'gold' }).limb(PATCH[e + 1], [[e * .4, 1.36, 0], [e * .68, 1.26, .04], [e * .78, 1.08, 0]], [.15, .15, .1], { n: 5, seg: 8, ...M });
  }, 0);
  body.add(top, coat); root.add(body); root.visible = false; const { damp, clamp } = THREE.MathUtils; let k = 0, lean = 0, was = 0, open = 0;
  return { root, /** How large the rags are that stay behind on the road. */ spill: .55, /** What flies when he goes in, runs and jumps out. */ drops: [RED, 0xffc82a, 0x3a7ad8, JADE, PINK],
    /** Every frame. x: where he is. y: how high he has jumped. in_: he is hiding, 0 to 1. on: his ability is running. Returns true while the costume is all there is to see of him. */
    step({ x, y, in_, on, t, dt }) {
      const up = y > .1; k = clamp(k + (on && (in_ > 0 || k > 0) ? dt / .16 : -dt / .14), 0, 1); root.visible = k > .02; if (!root.visible) { open = lean = 0; was = x; return false; }
      open = damp(open, up ? 1 : 0, up ? 26 : 18, dt); lean = damp(lean, clamp((x - was) / Math.max(dt, .001) * .06, -1, 1), 12, dt); was = x; root.position.x = x;
      // the parade dance: hop, hop, shake the bells, and the hips go the other way. When he jumps out, the hat flies up and he comes out of the coat
      const s = .98 * k * (1 + .12 * sin(k * P)), hop = Math.abs(sin(t * 9)); body.position.y = hop * .16 * (1 - open); body.rotation.set(.06 * sin(t * 9), .5 * sin(t * 4.5), -lean * .32 + .1 * sin(t * 9) * (1 - open)); body.scale.set(s, s * (.97 + hop * .05), s); top.rotation.set(0, 0, .09 * sin(t * 9 + 1) * (1 - open)); top.position.set(0, open * (y * .9 + .9), -open * .5); coat.scale.set(1 + .06 * sin(t * 18), 1 - open * .5, 1 + .06 * sin(t * 18)); return k > .5 && y < .75;
    } };
}
