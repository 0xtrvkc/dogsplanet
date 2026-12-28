// Endings that only Lullwood has, in place of three of the shared ones in src/ends.js. None of them shows something that is also a present on the path.
import * as THREE from 'three';
import { thing } from '../../props.js';
import { P, SIDES, N, few, petal, ring, dot, whale, door, cloud, MOSS, STEM, HONEY, MILK, BUTTER, ROSE } from './kit.js';
const { sin, cos, max, min, abs } = Math, MIST = [0xffffff, 0xd8f0f4, 0xffe8d8], PETALS = [0xffb0c4, 0xffd8e0, 0xfff0b0];
/** A young whale, with room for one between its trees. */
const makeCalf = () => thing(51, (b, G) => whale(b, G, [0, .9, 0], P, 4.6, { trees: 0, c: 0x6a94be, arch: .4 }), 0);
const makeGate = () => { const o = new THREE.Group(), front = thing(52, b => door(b, N, 0, 2.7, 0xd8604a, 0, 2.0), 0), behind = thing(53, b => { b.box(0xffe8b0, [0, 1.33, -.09], [1.16, 2.62, .02], N, { glow: 1, boost: .95 }); b.lights.push([0, 1.5, .2, 0xffe0a0, 5, .3]); }, 0); o.add(front, behind); return o; };
/** A flower as large as a bed. Its petals hang on their own, so that it can open and close. */
const makeBloom = () => {
  const o = new THREE.Group(), base = thing(54, b => { ring(b, petal(.34, .3, .7, .3, .7), STEM, [0, .06, 0], [0, 1, 0], 7, 1.5, { m: 'leaf' }); b.limb(STEM, [[0, -1.4, 0], [.05, -.6, 0], [0, .2, 0]], [.2, .17, .26], { n: 5, seg: 9, m: 'leaf' }); dot(b, HONEY, [0, .3, 0], [.62, .2, .62], N, { m: 'felt' }); for (let i = 0; i < 24; i++) { const a = i * 2.4, r = .1 + (i % 5) * .11; dot(b, BUTTER, [cos(a) * r, .47 - r * .12, sin(a) * r], .06, N, { m: 'felt' }); } }, 0); o.add(base);
  const hinges = Array.from({ length: 9 }, (_, i) => { const t = new THREE.Group(), h = new THREE.Group(); h.add(thing(56 + i % 3, b => b.add(petal(.4, 1.15, .75, .42, .55), PETALS[i % 2], N, N, 1.85, { m: 'felt', jitter: .02 }), 0)); t.rotation.y = i * 2 * P / 9; h.position.set(.42, .22, 0); t.add(h); o.add(t); return h; }); return { root: o, open: k => hinges.forEach((h, i) => h.rotation.z = .5 - k * (1.05 + (i % 2) * .1)) };
};
/** k: the game's own things, as in src/ends.js. h: its helpers. */
export function endings(k, h) {
  const calf = makeCalf(), gate = makeGate(), far = makeGate(), bloom = makeBloom(), { audio, burst, GOLDEN, CONFETTI } = k, { clamp, lerp, ease, span, out, hop, rise, puff, trail, FACE } = h;
  return { drop: ['sleigh', 'reindeer', 'present'], props: [calf, gate, far, bloom.root], ways: {
    // A small whale comes down between the trees, and it has just the right back.
    whale: { end: 9.2, fly: true, step({ d, t, dt, s, X, once, time }) {
      const q = clamp((t - .7) / 2.2, 0, 1), e = out(q), jump = clamp((t - 3.3) / .6, 0, 1), up = max(0, t - 4.5), rides = k.hero.dog.rides, seat = 1.62, R = rise(d, up, 4.7, seat * ease(jump), 13), bx = s * 1.75, back = rides ? -3 : -8;
      if (once(.8)) audio.gust(); if (once(2.6)) audio.nap(); if (once(3.3)) audio.jump(); if (once(3.9)) audio.land(); if (once(4.5)) { audio.cheer(); if (t < 8) puff(X + bx, .5, .4, 34, MIST); } if (once(6)) audio.bark(1.1);
      const x = X + bx + (1 - e) * s * 7 + sin(up * .9) * .9 * R, y = (1 - e) ** 1.4 * 6 + (d.y - seat * ease(jump)) + .1 * sin(time * 1.5), z = lerp(-13, .1, e) + back * R, tilt = up > 0 && !d.home ? .24 * sin(min(1, up / 4.7) * P) : 0; calf.visible = q > 0; calf.position.set(x, y, z); calf.rotation.set(tilt + .05 * sin(time * 1.5), s * (1 - e) * 1.2 + sin(time * .8) * .06, s * .14 * (1 - e));
      if (t > 2.2 && t < 40 && Math.random() < dt * 5) burst(x, y + 1.9, z - 1.5, 1, MIST, .8, 1.3, .6); // it breathes out, and it smells of rain
      if (t < 3.3) d.x = d.y = d.z = 0; else { d.x = (x - X) * ease(jump); d.z = z * ease(jump); d.y += hop(jump, .8) + .1 * sin(time * 1.5) * jump; } d.mode = jump > 0 && jump < 1 ? 'air' : jump >= 1 ? 'ride' : 'sit'; d.yaw = -s * lerp(ease(t) * 1.7, FACE, ease((t - 3.2) / .8)); d.see = t > 2.4 && t < 3.2 || t > 4.6; if (up > 0 && !d.home) trail(x, y + .4, z + 2, dt, 34);
    } },
    // A flower comes up under him, lifts him a little, and closes for the night.
    bloom: { end: 8.8, step({ d, t, dt, s, X, once, time }) {
      const g = ease((t - .7) / 1.6), wob = t > .7 && t < 2.6 ? sin(t * 19) * .05 * (1 - g) : 0, open = g * (1 - span(t, 4.9, 6.6) * .92), top = 1.15 * g; bloom.root.visible = t > .7; bloom.root.position.set(X, top - .05, -.05); bloom.root.scale.setScalar(.15 + .85 * g); bloom.root.rotation.set(wob, .15 * s, wob + .025 * sin(time * 1.2) * g); bloom.open(open + .04 * sin(time * 2) * g);
      if (once(.7)) audio.slide(); if (once(1.6)) audio.power(); if (once(2.6)) audio.bark(1.1); if (once(4.9)) audio.nap(); if (t > .7 && t < 2.2) burst(X + (Math.random() - .5) * 2.4, .2, .3, 1, PETALS, 2, 1.4, 3); if (t > 5.4 && t < 40 && Math.random() < dt * 4) burst(X + (Math.random() - .5), top + 1.8, 0, 1, GOLDEN, .5, 1.6, .3);
      d.home = true; d.y = top + .4 * g; d.z = 0; d.mode = t > 4.5 ? 'nap' : 'sit'; d.yaw = s * 2.5 * ease((t - .5) / 1.2); d.see = t > 2 && t < 4.3;
    } },
    // One door on the path, another one a little further on. In at the first, out at the second, and nobody walked in between.
    doors: { end: 8.4, step({ d, t, dt, s, X, once, time }) {
      const land = (a) => clamp((t - a) / .7, 0, 1), pose = (o, a, x, z, ry) => { const f = land(a), hit = max(0, t - a - .7), sq = hit < .45 && f === 1 ? sin(hit * 24) * .08 * (1 - hit * 2.2) : 0; o.visible = t > a; o.position.set(x, 8 * (1 - f * f), z); o.rotation.y = ry; o.scale.set(1 + sq, 1 - sq, 1 + sq); }, ax = X + s * 1.15, az = -2.1, bx = X - s * 1.75, bz = -3.2; pose(gate, .6, ax, az, -s * .3); pose(far, 1.0, bx, bz, s * .35);
      if (once(1.3)) { audio.land(); if (t < 3) puff(ax, .1, az + .5, 34); } if (once(1.7)) { audio.land(); if (t < 3) puff(bx, .1, bz + .5, 34); } const go = span(t, 2.4, 3.5), gone = t > 3.45 && t < 4.6, back = span(t, 4.6, 5.7); if (once(3.5)) { audio.power(); if (t < 5) burst(ax, 1.2, az, 34, GOLDEN, 3, 1.3, 1.5); } if (once(4.55)) { audio.power(); if (t < 7) burst(bx, 1.2, bz, 40, CONFETTI, 3.4, 1.4, 2); } if (once(5.8)) audio.bark(1.1); if (once(6.6)) audio.cheer();
      d.home = true; d.hide = gone; if (t < 4) { d.x = (ax - X) * go; d.z = (az - .1) * go; d.mode = go > 0 && go < 1 ? 'run' : 'sit'; d.yaw = lerp(-s * ease(t) * 1.7, -s * .3, span(t, 2, 2.5)); } else { d.x = lerp(bx - X, (bx - X) * .45, back); d.z = lerp(bz + .1, -.7, back); d.mode = back > 0 && back < 1 ? 'run' : 'sit'; d.yaw = P + s * lerp(.35, -.45, span(t, 5.5, 6)); } d.y = 0; d.phase = t * 13; d.see = t > .9 && t < 2 || t > 5.9;
    } },
  } };
}
