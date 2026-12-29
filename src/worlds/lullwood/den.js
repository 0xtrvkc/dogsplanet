// Where Jasmine hides in Lullwood: inside a tulip that hops. The petals are closed, two ears stick out at the top, and everybody gets out of the way of a flower in a hurry. Only what is seen lives here: when he hides, when he jumps out and what he clears are the same in every world.
import * as THREE from 'three';
import { thing } from '../../props.js';
import { P, SIDES, N, few, petal, ring, dot, asleep, STEM, ROSE, BUTTER, MILK } from './kit.js';
const { sin, abs } = Math, C = [0xff7a9c, 0xff9ab4];
/** dog: whose ears stick out. */
export function makeTulip(dog) {
  const root = new THREE.Group(), body = new THREE.Group(), leaves = thing(31, b => { ring(b, petal(.36, .5, 1.0, .3, .7), [STEM, 0x7cb868], [0, .1, 0], [0, 1, 0], few(6, 8), 1.05, { m: 'leaf' }); b.lathe(0x8ac070, [[.001, .02], [.3, .04], [.42, .22], [.36, .36], [.001, .3]], N, N, 1, { seg: 14, m: 'leaf' }); }, 0);
  const ears = thing(32, b => { for (const e of SIDES) b.limb(dog.ear ?? 0xc98a54, [[e * .14, 1.3, 0], [e * .23, 1.72, 0], [e * .32, 2.08, .02]], [.12, .13, .015], { n: 8, seg: 8, m: 'hair' }).limb(0xe8a8a0, [[e * .15, 1.5, .08], [e * .23, 1.72, .085], [e * .29, 1.94, .05]], [.05, .065, .01], { n: 5, seg: 6, m: 'hair' }); }, 0);
  // six petals that swing open on their own; the one that looks at us, in front and behind, has a sleeping face
  const petals = Array.from({ length: 6 }, (_, i) => { const hinge = new THREE.Group(), turn = new THREE.Group(), m = thing(40 + i % 2, b => { b.add(petal(.42, 1.62, .55, .5, .6), C[i % 2], [.24, .08, 0], N, 1.75, { m: 'felt', jitter: .02 }); b.limb(0xffc4d0, [[.3, .5, 0], [.46, 1.0, 0], [.42, 1.6, 0]], [.02, .035, .01], { n: 5, seg: 5, m: 'felt' }); }, 0); turn.rotation.y = i * P / 3 + P / 6; hinge.position.y = .18; hinge.add(m); turn.add(hinge); return { hinge, turn }; }), faces = thing(44, b => { for (const s of SIDES) asleep(b, (u, v, w = 0) => [u * s, .98 + v, s * (.83 - abs(u) * .3 + w)], .44, 0x7a2a4a); }, 0);
  body.add(leaves, ears, faces, ...petals.map(p => p.turn)); root.add(body); root.visible = false; const { damp, clamp } = THREE.MathUtils; let k = 0, lean = 0, was = 0, open = 0;
  return { root, /** How large the petals are that stay behind on the path. */ spill: .55, /** What flies when he goes in, hops and jumps out. */ drops: [ROSE, C[1], MILK, BUTTER, STEM],
    /** Every frame. x: where he is. y: how high he has jumped. in_: he is hiding, 0 to 1. on: his ability is running. Returns true while the tulip is all there is to see of him. */
    step({ x, y, in_, on, t, dt }) {
      const up = y > .1; k = clamp(k + (on && (in_ > 0 || k > 0) ? dt / .16 : -dt / .14), 0, 1); root.visible = k > .02; if (!root.visible) { open = lean = 0; was = x; return false; }
      open = damp(open, up ? 1 : 0, up ? 24 : 16, dt); lean = damp(lean, clamp((x - was) / Math.max(dt, .001) * .06, -1, 1), 12, dt); was = x; root.position.x = x;
      // it hops like something that has roots and only just found out that they come off
      const s = .96 * k * (1 + .14 * sin(k * P)), hop = abs(sin(t * 8)); body.position.y = hop * .2 * (1 - open); body.rotation.set(.07 * sin(t * 8), .3 * sin(t * 4), -lean * .34 + .08 * sin(t * 4) * (1 - open)); body.scale.set(s * (1.05 - hop * .06), s * (.95 + hop * .09), s * (1.05 - hop * .06));
      petals.forEach((p, i) => { p.hinge.rotation.z = -open * 1.15 - .05 * sin(t * 8 + i) * (1 - open); }); ears.visible = open < .5; ears.position.y = .08 * hop; ears.rotation.z = .08 * sin(t * 8 + 1); faces.visible = open < .15; return k > .5 && y < .75;
    } };
}
