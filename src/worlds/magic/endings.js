// Endings that only Magic World has, in place of three of the shared ones in src/ends.js. None of them shows something that is also a present on the road.
import { thing } from '../../props.js';
import { makeDragon, poseDragon } from './animals.js';
import { P, SIDES, GOLD, COPPER, SEEDS, star5 } from './kit.js';
const N = [0, 0, 0], { sin, cos, abs, max, min } = Math, POTION = [0x8affc0, 0xff8ad8, 0xffe08a];
/** A round bottle, taller than a dog, with something pink and restless in it. */
const makeFlask = () => thing(41, b => {
  b.lathe(0xe85aa8, [[.001, .06], [.5, .1], [.86, .42], [.94, .8], [.8, 1.14], [.001, 1.16]], N, N, 1, { seg: 26, glow: 1, boost: .55 }).lathe(0xd8f0f4, [[.8, 1.12], [.5, 1.46], [.3, 1.62], [.27, 1.98], [.36, 2.04], [.36, 2.12], [.24, 2.12]], N, N, 1, { seg: 26, m: 'glaze' }); b.tor(GOLD, [0, 1.68, 0], .32, .06, [P / 2, 0, 0], { seg: 20, m: 'gold' }).tor(COPPER, [0, .06, 0], .56, .08, [P / 2, 0, 0], { seg: 22, m: 'brass' });
  for (const s of SIDES) { b.box(0xfff2d4, [0, .74, s * .93], [.72, .5, .04], N, { m: 'cloth' }); star5(b, [0, .74, s * .96], .17, .03, 0x6a4ac0, N, { m: 'felt' }); } for (let i = 0; i < 12; i++) b.sph(0xffc0e8, [cos(i * 2.4) * .7, .35 + (i % 5) * .16, sin(i * 2.4) * .7], .05 + (i % 3) * .025, N, { glow: 1, lo: 1, boost: 1.1 }); b.lights.push([0, .8, 0, 0xff7ac8, 4, .4]);
}, 0);
const makeCork = () => thing(42, b => b.cyl(0xb88a58, [0, .12, 0], .25, .21, .36, N, { seg: 14, m: 'wood' }), 0);

/** k: the game's own things, as in src/ends.js. h: its helpers. E: the shared endings. */
export function endings(k, h, E) {
  const dragon = makeDragon(), flask = makeFlask(), cork = makeCork(), { audio, burst, GOLDEN, CONFETTI } = k, { clamp, lerp, ease, span, out, hop, rise, puff, trail, FACE } = h, trick = E.present;
  return { drop: ['sleigh', 'reindeer', 'present'], props: [dragon.root, flask, cork], ways: {
    // A young dragon drops in, sneezes, and is so sorry that he may ride on its back.
    dragon: { end: 9.2, fly: true, step({ d, t, dt, s, X, once }) {
      const r = dragon.root, q = clamp((t - .5) / 1.8, 0, 1), e = ease(q), jump = clamp((t - 3.7) / .6, 0, 1), up = max(0, t - 4.9), R = rise(d, up, 4.3, .92 * ease(jump), 13), bx = s * 1.65, back = k.hero.dog.rides ? -3 : -8, a = (1 - e) * 2.4;
      if (once(.6)) audio.gust(); if (once(2.3)) { audio.land(); if (t < 4) puff(X + bx, .1, .2, 40); } if (once(3)) { audio.yip(); if (t < 4) burst(X + bx - s * .8, 1.2, .35, 34, GOLDEN, 3.2, 1.2, 2); } if (once(3.7)) audio.jump(); if (once(4.3)) audio.land(); if (once(4.9)) { audio.cheer(); if (t < 8) puff(X + bx, .1, 0, 30); } if (once(6)) audio.bark(1.1);
      // it comes down in half a circle and lands next to him
      const x = X + bx + s * sin(a) * 5 + sin(up * .8) * .8 * R, y = 7.5 * (1 - e) ** 1.4 + (jump > 0 ? d.y - .92 * ease(jump) : 0), z = -sin(a * .5) * 9 * (1 - e) + back * R, turn = 1 - span(t, 4.4, 5.3), nod = t > 2.6 && t < 3.3 ? sin((t - 2.6) / .7 * P) : 0, air = max(1 - span(t, 2, 2.5), min(1, up * 3) * (d.home ? 0 : 1)), tilt = up > 0 && !d.home ? .2 * sin(min(1, up / 4.3) * P) : 0;
      r.visible = q > 0; r.position.set(x, y, z); r.rotation.set(-tilt, P + s * 1.15 * turn + s * a * .5, s * .35 * sin(q * P)); d.trot = (d.trot || 0) + dt * (air > .3 ? 11 : 2.4); poseDragon(dragon, d.trot, air); dragon.head.rotation.x = nod * (t < 2.95 ? -.5 : .55);
      if (t < 3.7) { d.x = d.z = 0; d.y = t > 3 && t < 3.4 ? hop((t - 3) / .4, .35) : 0; } else { d.x = (x - X) * ease(jump); d.z = z * ease(jump); d.y += hop(jump, .8) + dragon.inner.position.y * jump; } d.mode = jump > 0 && jump < 1 ? 'air' : jump >= 1 ? 'ride' : 'sit'; d.yaw = -s * lerp(ease(t) * 1.2, FACE, ease((t - 3.7) / .8)); d.see = t > 3.1 && t < 3.6 || t > 4.6; if (up > 0 && !d.home) trail(x, y + .3, z + .6, dt, 40);
    } },
    // He should not have licked that. First he is as small as a mouse, then as big as a house.
    potion: { end: 8, step({ d, t, dt, s, X, once }) {
      const fall = clamp((t - .6) / .6, 0, 1), y = 8 * (1 - fall * fall), hit = t - 1.2, sq = hit > 0 && hit < .45 ? sin(hit * 24) * .1 * (1 - hit * 2.2) : 0, pop = 2.3, boil = t > 1.6 && t < pop ? sin(t * 42) * .05 : 0, fx = s * 1.7, gone = span(t, 5.1, 5.7);
      flask.visible = t > .6 && gone < 1; flask.position.set(X + fx + boil, y, -.5); flask.rotation.set(0, 0, boil * .8); flask.scale.set(1 + sq, 1 - sq, 1 + sq).multiplyScalar(1 - gone); const c = t - pop; cork.visible = t > .6 && c < 1.6; cork.position.set(X + fx - (c > 0 ? s * c * 2.4 : 0) + boil, y + 1.96 + (c > 0 ? c * 6.5 - c * c * 5.4 : 0), -.5 + (c > 0 ? c * .8 : 0)); cork.rotation.set(max(0, c) * 9, 0, max(0, c) * 7);
      if (once(1.2)) { audio.land(); if (t < 3) puff(X + fx, .1, 0, 40); } if (once(pop)) { audio.crash('burst'); if (t < 3) burst(X + fx, 2.1, -.4, 60, POTION, 5, 1.5, 5); } if (once(2.9)) audio.yip(); if (once(4.6)) audio.power(); if (once(5.2)) { audio.land(); d.shake = true; if (t < 6) { puff(X, .1, .2, 70, undefined, 7); burst(X, 2, 0, 50, POTION, 6, 1.4, 5); } } if (once(6.1)) audio.bark(.55);
      if (t > pop && t < 5 && Math.random() < dt * 26) burst(X + fx + (Math.random() - .5) * .5, 2.1, -.5, 1, POTION, 1.6, 1.6, 4);
      const small = span(t, 2.7, 3.2), big = span(t, 4.5, 5.2), wob = t > 5.2 && t < 6.2 ? sin((t - 5.2) * 19) * .09 * (6.2 - t) : 0; d.size = lerp(lerp(1, .3, small), 2.1, big) + wob; d.home = true; d.x = -s * .35 * big; d.z = -1.1 * big; const j = small === 1 && big === 0 ? (t * 2.6) % 1 : 0; d.y = j ? hop(j, .3) : hop(clamp((t - 4.5) / .7, 0, 1), .9); d.mode = j || big > 0 && big < 1 ? 'air' : 'sit'; d.yaw = lerp(-s * ease(t) * 2 * (1 - small), s * 2.7, small); d.see = t > 2.9;
    } },
    // The trunk trick, but he comes out as himself, with a cloud of butterflies of light.
    trick: { end: trick.end, step(o) { trick.step(o); const { d, t, dt, X } = o; d.antlers = false; if (t > 3.9 && t < 9 && Math.random() < dt * 34) { const a = t * 2.4 + Math.random() * 1.5; burst(X + d.x + cos(a) * 1.5, .7 + abs(sin(t)) + Math.random(), sin(a) * 1.2, 1, Math.random() < .5 ? SEEDS : CONFETTI, 1.1, 1.8, 3); } } },
  } };
}
