// Where Jasmine hides in Salty Paws: in a sandcastle that walks, with two ears among the towers. Only what is seen lives here: when he hides, when he jumps out and what he clears are the same in every world.
import * as THREE from 'three';
import { thing } from '../../props.js';
import { O, P, SIDES, few, orb, limb, pole, sheet, SHELL, CORAL, TIDE } from './kit.js';
const { sin, cos, abs, min, max } = Math, SAND = 0xd8b47c, DARK = 0xb8925e, M = { m: 'stucco', jitter: .04 };
/** dog: whose ears stick out. */
export function makeCastle(dog) {
  const root = new THREE.Group(), walk = new THREE.Group();
  const low = thing(61, b => { b.cyl(SAND, [0, .34, 0], .74, .92, .68, O, { seg: few(12, 18), ...M }); for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * P; b.box(SAND, [cos(a) * .7, .76, sin(a) * .7], [.2, .2, .16], [0, -a, 0], M); } for (let i = 0; i < 4; i++) { const a = i * P / 2 + P / 4, x = cos(a) * .66, z = sin(a) * .66; b.cyl(SAND, [x, .52, z], .2, .25, 1.04, O, { seg: 9, ...M }); for (let k = 0; k < 4; k++) b.box(DARK, [x + cos(k * P / 2) * .16, 1.1, z + sin(k * P / 2) * .16], [.1, .12, .1], O, M); } b.box(DARK, [0, .26, .86], [.36, .5, .1], [-.2, 0, 0], M); for (const [a, y, c] of [[.6, .4, SHELL], [2.4, .3, CORAL], [3.7, .44, SHELL], [5.2, .34, CORAL]]) orb(b, c, [cos(a) * .86, y, sin(a) * .86], [.1, .1, .06], [0, P / 2 - a, 0], { m: 'clay' }); }, 0);
  const cap = thing(62, b => { b.cyl(SAND, [0, 1.0, 0], .4, .48, .56, O, { seg: few(10, 15), ...M }); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * P; b.box(DARK, [cos(a) * .36, 1.34, sin(a) * .36], [.15, .15, .13], [0, -a, 0], M); } pole(b, 0x8a6248, [0, 1.2, -.2], [0, 1.95, -.2], .025); sheet(b, TIDE, [[0, 1.93, -.2], [.42, 1.8, -.22], [0, 1.64, -.2]]); }, 0);
  const ears = thing(64, b => { for (const e of SIDES) { limb(b, dog.ear ?? 0xc98a54, [[e * .15, 1.2, .1], [e * .24, 1.6, .1], [e * .28, 1.94, .14]], [.13, .12, .02], { n: 7, seg: 8, m: 'hair' }); limb(b, 0xe8aaa0, [[e * .18, 1.4, .2], [e * .24, 1.6, .2], [e * .27, 1.8, .18]], [.04, .06, .012], { n: 5, seg: 6, m: 'hair' }); } }, 0);
  walk.add(low, cap, ears); root.add(walk); root.visible = false; let size = 0, tip = 0, px = 0, pop = 0;
  return { root, /** How large the bits are that stay behind on the road. */ spill: .5, /** What flies when he goes in, hops and jumps out. */ drops: [SAND, DARK, 0xe8cc98, SHELL],
    /** Every frame. x: where he is. y: how high he has jumped. in_: he is hiding, 0 to 1. on: his ability is running. Returns true while the castle is all there is to see of him. */
    step({ x, y, in_, on, t, dt }) {
      const out = y > .1, want = on && (in_ > 0 || size > 0); size = min(1, max(0, size + (want ? dt * 6.5 : -dt * 7.5))); root.visible = size > .02; if (!root.visible) { pop = tip = 0; px = x; return false; }
      pop = THREE.MathUtils.damp(pop, +out, out ? 24 : 14, dt); tip = THREE.MathUtils.damp(tip, max(-1, min(1, (x - px) / max(dt, .001) * .055)), 10, dt); px = root.position.x = x;
      // a castle has no feet, so it waddles from one corner to the other, and looks as if nothing had happened
      const w = t * 9, lift = abs(sin(w)); walk.position.set(.05 * sin(w), lift * .08 * (1 - pop), 0); walk.rotation.set(0, .16 * sin(w), .09 * sin(w) - tip * .3); walk.scale.set(size * 1.04, size * (1.04 + .04 * lift), size * 1.04);
      cap.position.set(.6 * pop, pop * 1.1, pop * .6); cap.rotation.set(pop, 0, -pop * 1.2); cap.scale.setScalar(1 - .5 * pop); ears.visible = pop < .5; ears.position.y = -.04 + .09 * lift; ears.rotation.z = .08 * sin(w * .5); return size > .5 && y < .75;
    } };
}
