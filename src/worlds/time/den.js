// Where Jasmine hides in Time Travel: in a very large egg that hops, with two ears sticking out of a crack at the top. Only what is seen lives here: when he hides, when he jumps out and what he clears are the same in every world.
import * as THREE from 'three';
import { thing } from '../../props.js';
import { O, P, SIDES, few, orb, flesh } from './kit.js';
const { sin, cos, abs, min, max } = Math, SHELL = 0xe4d8b0, SPOT = [0x5a9a78, 0x7fb08a];
/** A band of the egg from height a to height b, with a jagged edge. top: the edge is at the bottom. */
function band(b, from, to, zig) {
  const n = few(18, 28), m = few(6, 10), at = [], ix = [], w = t => .62 * Math.sqrt(max(0, 1 - ((t - .42) / (t < .42 ? .47 : .6)) ** 2)); for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const e = zig === 1 && j === m || zig === -1 && j === 0 ? (i % 2 ? .055 : -.055) : 0, t = from + (to - from) * j / m + e, r = w(t), a = i / n * 2 * P; at.push(cos(a) * r, t * 1.45, sin(a) * r); }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const q = j * (n + 1) + i; ix.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2); } for (const [line, c] of [[ix, SHELL], [ix.map((_, i) => ix[i - i % 3 + [0, 2, 1][i % 3]]), 0xb8a878]]) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at.slice(), 3)); g.setIndex(line); g.computeVertexNormals(); b.add(g, c, O, O, c === SHELL ? 1 : [.98, .998, .98], { m: 'cookie', jitter: 0 }); }
  for (let i = 0; i < 16; i++) { const t = from + .05 + (i * .37 % 1) * (to - from - .1), a = i * 2.4, r = w(t); orb(b, SPOT[i % 2], [cos(a) * r * .985, t * 1.45, sin(a) * r * .985], [.09 + (i % 3) * .03, .1, .02], [0, P / 2 - a, 0], { m: 'glaze', jitter: 0 }); }
}
/** dog: whose ears stick out. */
export function makeEgg(dog) {
  const root = new THREE.Group(), egg = new THREE.Group(), low = thing(61, b => band(b, -.045, .56, 1), 0), halves = SIDES.map((e, i) => { const h = new THREE.Group(), o = thing(62 + i, b => band(b, .56, .985, -1), 0); h.add(o); return h; });
  const ears = thing(64, b => { for (const e of SIDES) { flesh(b, dog.ear ?? 0xc98a54, [[e * .13, 1.2, 0], [e * .25, 1.66, 0], [e * .3, 1.98, .05]], [.12, .12, .02], { n: 7, seg: 8, m: 'hair' }); flesh(b, 0xeab0a4, [[e * .16, 1.44, .09], [e * .245, 1.66, .095], [e * .28, 1.84, .09]], [.045, .055, .012], { n: 5, seg: 6, m: 'hair' }); } }, 0), cap = halves[0]; halves[1].visible = false;
  egg.add(low, cap, ears); root.add(egg); root.visible = false; let size = 0, tip = 0, px = 0, flap = 0;
  return { root, /** How large the bits are that stay behind on the road. */ spill: .5, /** What flies when he goes in, hops and jumps out. */ drops: [SHELL, 0x5a9a78, 0xf4ecd0, 0x7fb08a, 0xffc14a],
    /** Every frame. x: where he is. y: how high he has jumped. in_: he is hiding, 0 to 1. on: his ability is running. Returns true while the egg is all there is to see of him. */
    step({ x, y, in_, on, t, dt }) {
      const out = y > .1, want = on && (in_ > 0 || size > 0); size = min(1, max(0, size + (want ? dt * 6.5 : -dt * 7.5))); root.visible = size > .02; if (!root.visible) { flap = tip = 0; px = x; return false; }
      flap = THREE.MathUtils.damp(flap, +out, out ? 26 : 15, dt); tip = THREE.MathUtils.damp(tip, max(-1, min(1, (x - px) / max(dt, .001) * .055)), 11, dt); px = root.position.x = x;
      // it wobbles on its round end, and hops when it forgets that eggs can't
      const beat = t * 7.2, up = abs(sin(beat)), k = 1.04 * size * (1 + .16 * sin(size * P)); egg.position.y = up * .2 * (1 - flap); egg.rotation.set(.16 * sin(beat * 2), .3 * sin(beat * .5), -tip * .4 + .16 * sin(beat) * (1 - flap)); egg.scale.set(k * (1.04 - up * .05), k * (.95 + up * .07), k * (1.04 - up * .05));
      cap.position.set(0, flap * 1.35, flap * .9); cap.rotation.set(flap * 1.9, 0, .06 * sin(beat * 1.5) * (1 - flap)); ears.visible = flap < .5; ears.position.y = .08 * up; ears.rotation.z = .1 * sin(beat + .8); return size > .5 && y < .75;
    } };
}
