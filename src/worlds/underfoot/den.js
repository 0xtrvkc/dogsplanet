// Where Jasmine hides in Underfoot: in a brown paper bag that hops. Somebody drew a face on it, and two ears stick out at the top. Only what is seen lives here: when he hides, when he jumps out and what he clears are the same in every world.
import * as THREE from 'three';
import { thing } from '../../props.js';
import { P, SIDES, N, few, cut, wire, lump, TOMATO, MUSTARD, TEAL, CREAM } from './kit.js';
const { sin, abs, min, max } = Math, KRAFT = 0xc4925c, ZIGZAG = [[-.52, 0], [.52, 0], [.5, 1.44], ...Array.from({ length: 9 }, (_, i) => [.5 - (i + .5) / 9, i % 2 ? 1.44 : 1.56]), [-.5, 1.44]];
/** dog: whose ears stick out. */
export function makeBag(dog) {
  const root = new THREE.Group(), bag = new THREE.Group(), floor = thing(61, b => { b.box(0xa87848, [0, .04, 0], [1.06, .06, 1.06], N, { m: 'paint' }); }, 0), sides = [];
  const ears = thing(62, b => { for (const e of SIDES) { b.limb(dog.ear ?? 0xc98a54, [[e * .16, 1.2, .02], [e * .27, 1.66, .02], [e * .3, 2.02, .06]], [.13, .125, .02], { n: 7, seg: 8, m: 'hair' }); b.limb(0xeab0a4, [[e * .18, 1.42, .11], [e * .265, 1.66, .115], [e * .285, 1.86, .1]], [.05, .06, .012], { n: 5, seg: 6, m: 'hair' }); } }, 0);
  // four sides that fold down on their own: with the creases of a bag that has been used, and wax crayon on the two that we see
  for (let i = 0; i < 4; i++) { const turn = new THREE.Group(), fold = new THREE.Group(); fold.add(thing(63 + i % 2, b => { cut(b, [KRAFT, 0xb4844f][i % 2], 'bagside', ZIGZAG, .04, N, N, 1, { sharp: 1, m: 'paint', jitter: .04 }); for (let k = 0; k < few(3, 5); k++) wire(b, 0x9a6c3c, [[-.46 + k * .16, .2 + k * .27, .025], [-.1 + k * .1, .3 + k * .2, .03], [.4 - k * .05, .12 + k * .3, .025]], .009, { n: 4, seg: 3 }); if (i % 2 === 0) { for (const e of SIDES) { b.cyl(CREAM, [e * .2, .95, .03], .13, .13, .02, [P / 2, 0, 0], { seg: 14, m: 'paint' }); lump(b, 0x2a2430, [e * .17, .95, .045], [.065, .075, .02]); lump(b, TOMATO, [e * .33, .7, .03], [.085, .06, .015], N, { m: 'paint' }); } wire(b, TOMATO, [[-.22, .66, .035], [-.08, .56, .035], [.08, .56, .035], [.22, .66, .035]], .024, { n: 9 }); lump(b, 0x2a2430, [0, .78, .035], [.06, .045, .02]); for (let k = 0; k < 3; k++) wire(b, [TEAL, MUSTARD, TEAL][k], [[-.42, .2 + k * .09, .03], [-.14, .26 + k * .09, .03], [.14, .19 + k * .09, .03], [.42, .26 + k * .09, .03]], .016, { n: 9, seg: 3 }); } }, 0)); turn.rotation.y = i * P / 2; fold.position.set(0, .06, .5); turn.add(fold); bag.add(turn); sides.push(fold); }
  bag.add(floor, ears); root.add(bag); root.visible = false; let size = 0, tip = 0, px = 0, flap = 0;
  return { root, /** How large the scraps are that stay behind on the road. */ spill: .5, /** What flies when he goes in, hops and jumps out. */ drops: [KRAFT, 0xb4844f, 0xdcb07c, CREAM, TOMATO],
    /** Every frame. x: where he is. y: how high he has jumped. in_: he is hiding, 0 to 1. on: his ability is running. Returns true while the bag is all there is to see of him. */
    step({ x, y, in_, on, t, dt }) {
      const out = y > .1, want = on && (in_ > 0 || size > 0); size = min(1, max(0, size + (want ? dt * 6.5 : -dt * 7.5))); root.visible = size > .02; if (!root.visible) { flap = tip = 0; px = x; return false; }
      flap = THREE.MathUtils.damp(flap, +out, out ? 26 : 15, dt); tip = THREE.MathUtils.damp(tip, max(-1, min(1, (x - px) / max(dt, .001) * .055)), 11, dt); px = root.position.x = x;
      // it shuffles, and with every second step it hops higher than a bag should
      const beat = t * 7.5, up = max(abs(sin(beat)), abs(sin(beat * .5)) * 1.2), k = 1.02 * size * (1 + .16 * sin(size * P)); bag.position.y = up * .19 * (1 - flap); bag.rotation.set(.09 * sin(beat), .2 * sin(beat * .5), -tip * .36 + .1 * sin(beat * .5) * (1 - flap)); bag.scale.set(k * (1.06 - up * .07), k * (.92 + up * .1), k * (1.06 - up * .07));
      sides.forEach((s, i) => { s.rotation.x = flap * 1.5 + .05 * sin(beat + i * 2) * (1 - flap); }); ears.visible = flap < .5; ears.position.y = .1 * up; ears.rotation.z = .1 * sin(beat + .8); return size > .5 && y < .75;
    } };
}
