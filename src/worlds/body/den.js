// Where Jasmine hides in Head to Toe: in a very large ball of tummy button fluff, with two ears sticking out at the top. Only what is seen lives here: when he hides, when he jumps out and what he clears are the same in every world.
import * as THREE from 'three';
import { thing } from '../../props.js';
import { O, P, SIDES, few, orb, flesh, cord, LINT, ARTERY, BUTTER, MINT } from './kit.js';
const { sin, cos, abs, min, max, sqrt } = Math, WOOL = [LINT, 0x92a4c4, 0x6c80a8, 0x9c94b4];
/** Tufts all over a ball, from height a to height b (1 is the top, -1 the bottom). */
const tufts = (b, n, from, to) => { for (let i = 0; i < n; i++) { const y = from + (to - from) * (i + .5) / n, r = sqrt(1 - y * y), a = i * 2.4; b.sph(WOOL[i % 4], [cos(a) * r * .56, .72 + y * .62, sin(a) * r * .56], [.24 + (i % 3) * .03, .2, .24], [i, a, 0], { m: 'felt', jitter: .08 }); } };
/** dog: whose ears stick out. */
export function makeFluff(dog) {
  const root = new THREE.Group(), roll = new THREE.Group(), low = thing(61, b => { orb(b, LINT, [0, .7, 0], [.56, .6, .56], O, { m: 'felt' }); tufts(b, few(24, 44), -1, .42); for (let i = 0; i < 6; i++) { const y = -.6 + i * .19, r = sqrt(1 - y * y) * .76; cord(b, [ARTERY, BUTTER, MINT][i % 3], [0, 1, 2, 3].map(k => [cos(i * 1.7 + k * .35) * r, .72 + y * .66 + sin(k * 2.2) * .07, sin(i * 1.7 + k * .35) * r]), .022, { n: 7 }); } }, 0), cap = thing(62, b => tufts(b, few(9, 15), .5, 1), 0);
  const ears = thing(64, b => { for (const e of SIDES) { flesh(b, dog.ear ?? 0xc98a54, [[e * .14, 1.2, 0], [e * .27, 1.62, .01], [e * .33, 2.0, .06]], [.13, .125, .02], { n: 7, seg: 8, m: 'hair' }); flesh(b, 0xe8aaa0, [[e * .175, 1.42, .1], [e * .265, 1.64, .105], [e * .31, 1.85, .1]], [.045, .06, .012], { n: 5, seg: 6, m: 'hair' }); } }, 0);
  roll.add(low, cap, ears); root.add(roll); root.visible = false; let size = 0, tip = 0, px = 0, pop = 0;
  return { root, /** How large the bits are that stay behind on the road. */ spill: .55, /** What flies when he goes in, hops and jumps out. */ drops: [...WOOL, BUTTER],
    /** Every frame. x: where he is. y: how high he has jumped. in_: he is hiding, 0 to 1. on: his ability is running. Returns true while the fluff is all there is to see of him. */
    step({ x, y, in_, on, t, dt }) {
      const out = y > .1, want = on && (in_ > 0 || size > 0); size = min(1, max(0, size + (want ? dt * 6.5 : -dt * 7.5))); root.visible = size > .02; if (!root.visible) { pop = tip = 0; px = x; return false; }
      pop = THREE.MathUtils.damp(pop, +out, out ? 24 : 14, dt); tip = THREE.MathUtils.damp(tip, max(-1, min(1, (x - px) / max(dt, .001) * .055)), 10, dt); px = root.position.x = x;
      // fluff has no feet. It goes in soft bounces, and flat on the bottom of each
      const beat = t * 6.4, up = abs(sin(beat)), flat = (1 - up) ** 3 * .24, k = 1.02 * size * (1 + .18 * sin(size * P)); roll.position.y = up * .24 * (1 - pop); roll.rotation.set(.1 * sin(beat), .5 * sin(beat * .25), -tip * .45 + .08 * sin(beat * .5)); roll.scale.set(k * (1 + flat), k * (1 - flat), k * (1 + flat));
      cap.position.set(-.5 * pop, pop * 1.2, pop * .7); cap.rotation.set(pop * 1.4, 0, pop); cap.scale.setScalar(1 - .5 * pop); ears.visible = pop < .5; ears.position.y = -.05 + .1 * up; ears.rotation.z = .12 * sin(beat * .5 + .8); return size > .5 && y < .75;
    } };
}
