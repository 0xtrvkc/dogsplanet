// What happens when the last heart is gone: one of ten small endings, every one a happy one. A world can replace some of them (`endings` in its cast). They only use what is already loaded (Santa, the sleigh, the penguins, his house, the star) and three plain shapes, so none of them costs a run anything.
// Each is a function of the time since the bump, so a tap can jump to its end. An ending sets where he is (d.x, d.y, d.z), what he does (d.mode, d.yaw), and whether he is on the ground when the result shows (d.home). fly: he goes up; a dog that only goes for a ride comes down again.
import { Garden, planted } from './garden.js';
import * as THREE from 'three';
import { WORLD } from './worlds/index.js';
import { Builder, solidMat } from './builder.js';
import { cast } from './worlds/cast.js';
const posePenguin = cast.poseChaser, poseReindeer = cast.posePuller;
const { clamp, lerp } = THREE.MathUtils, P = Math.PI, sin = Math.sin, cos = Math.cos, hand = new THREE.Vector3();
export const ease = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const span = (t, a, b) => ease((t - a) / (b - a)), out = k => 1 - (1 - clamp(k, 0, 1)) ** 3, hop = (k, h) => k > 0 && k < 1 ? sin(k * P) * h : 0;
/** How far he turns round so that we see his face, whenever something carries him or he flies: nearly all the way, so that his body still shows. */
export const FACE = 2.55;
/** Shapes that only the endings need. */
export const endShapes = () => Object.fromEntries(['snowball', 'present', 'cloud'].map(id => { const b = new Builder(7), G = new Garden(b); WORLD.endShape(id, b, G); const m = b.mesh(solidMat); for (const g of planted(G.data())) m.add(g); m.visible = false; return [id, m]; }));
/** k: the game's own things: S, hero, home, santa, balloons, penguins, sleigh, deer, shapes, burst, shatter, tell, audio, time, colours. */
export function makeEndings(k) {
  const { santa, balloons, penguins, sleigh, deer, shapes, burst, shatter, audio, SNOWY, GOLDEN, CONFETTI } = k, all = [santa.root, balloons, sleigh, deer.root, ...penguins.map(p => p.root), ...Object.values(shapes)];
  /** Up into the sky from height y0, or for a ride and back. Sets d.y and d.home, and gives how far along he is. */
  const rise = (d, up, far, y0 = 0, high = 15) => { const ride = k.hero.dog.rides, r = up <= 0 ? 0 : ride ? sin(Math.min(1, up / far) * P) ** 1.3 : 1 - Math.exp(-((up / 3.6) ** 2)); d.home = ride && up > far - .25; d.y = y0 + (ride ? 5 : high) * r + (up > 0 && !d.home ? sin(up * 1.5) * .16 * Math.min(1, up, Math.max(0, far - .25 - up)) : 0); return r; };
  const puff = (x, y, z, n, c = SNOWY, sp = 4.5) => burst(x, y, z, n, c, sp, 1.7, 5), trail = (x, y, z, dt, n = 22) => { if (Math.random() < dt * n) burst(x + (Math.random() - .5) * .6, y, z, 1, GOLDEN, .8, 1.1, 1.6); };
  const E = {
    balloons: { end: 9.6, fly: true, step({ d, t, dt, s, X, once, time }) {
      const come = .7, land = 2.7, give = 3.3, tied = 4.1, lift = 4.6, q = clamp((t - come) / (land - come), 0, 1), e = out(q), r = santa.root;
      if (once(come)) audio.visitor(); if (once(land)) { audio.land(); if (t < lift) puff(X + s * 2, .1, .3, 40); } if (once(tied)) { audio.power(); if (t < 9.6) burst(X, 1, 0, 20, GOLDEN, 3, 1.2, 2); } if (once(lift)) audio.nap(); if (once(lift + .7) && t < 9.6) audio.bark(1.15);
      r.visible = q > 0; r.position.set(X + lerp(s * 7, s * 2, e), 8 * (1 - e) ** 1.1, lerp(17, -.35, e)); r.rotation.set(-.25 * (1 - e) * q, s * .35 * (1 - e), s * .2 * sin(q * P)); d.trot = (d.trot || 0) + dt * (q < 1 ? 1.1 - q * .7 : 0); santa.pose(d.trot); if (q > 0 && q < 1) burst(r.position.x + (Math.random() - .5), r.position.y + .3, r.position.z + 1, 1, GOLDEN, 1, 1.2, 1.5);
      const up = Math.max(0, t - lift), g = ease((t - land) / .7), wave = ease(up / .6), R = rise(d, up, 5); santa.man.rotation.y = s * 1.35 * g; santa.arm.rotation.set(lerp(lerp(.5, .1, g), 1.35, wave), lerp(.3, 0, g), sin(time * 7) * .38 * wave);
      d.z = (k.hero.dog.rides ? -2.5 : -7) * R; d.x = (sin(up * .9) * .7 - s * .9) * R; d.mode = up < .15 || d.home ? 'sit' : 'fly'; d.yaw = -s * lerp(ease(t) * 2, FACE, ease((up - .2) / 1.2)); d.look = up > 0 ? 0 : .25 * s; d.see = t > lift + .6;
      // the balloons: first in Santa's hand, then tied to the vest
      balloons.visible = q > 0; r.updateMatrixWorld(true); santa.hand.getWorldPosition(hand); const tie = span(t, give, tied); balloons.position.set(lerp(hand.x, X + d.x, tie), lerp(hand.y, d.y + .98, tie) + sin(tie * P) * .35, lerp(hand.z, d.z - .02, tie)); const fast = (1 - e) * q; balloons.rotation.set(fast * 1.1 + sin(time * 1.3) * .05, time * .25, sin(time * 1.7) * .06 - (d.x ? cos(up * .9) * .08 : 0));
      if (up > 0 && !d.home) trail(X + d.x, d.y + .4, d.z, dt);
    } },
    // An empty golden sleigh stops for him.
    sleigh: { end: 8.6, fly: true, step({ d, t, dt, s, X, once, time }) {
      const q = clamp((t - .6) / 1.8, 0, 1), e = out(q), jump = clamp((t - 3) / .55, 0, 1), up = Math.max(0, t - 4), R = rise(d, up, 4.6, .42 * ease(jump), 13), bx = s * 1.55, back = k.hero.dog.rides ? -4 : -9; if (once(.6)) audio.visitor(); if (once(2.4)) { audio.land(); if (t < 4) puff(X + bx, .1, .4, 34); } if (once(3)) audio.jump(); if (once(4)) audio.cheer();
      const x = X + lerp(s * 5, bx, e) + sin(up * .8) * .8 * R, y = 6 * (1 - e) + d.y - .42 * ease(jump), z = lerp(16, 0, e) + back * R, tilt = up > 0 && !d.home ? .16 * sin(Math.min(1, up / 4.6) * P) : 0; sleigh.visible = deer.root.visible = q > 0; sleigh.position.set(x, y, z); sleigh.rotation.set(tilt - .2 * (1 - e) * q, 0, 0); deer.root.position.set(x, y + tilt * 3, z - 3); deer.root.rotation.set(-tilt, P, 0); d.trot = (d.trot || 0) + dt * (q < 1 || up > 0 && !d.home ? 13 : 0); poseReindeer(deer, d.trot);
      d.x = bx * ease(jump) + (x - X - lerp(s * 5, bx, e)); d.y += hop(jump, .9); d.z = z * (jump > 0 ? 1 : 0); if (t < 3) d.y = d.z = d.x = 0; d.mode = jump > 0 && jump < 1 ? 'air' : jump >= 1 ? 'ride' : 'sit'; d.yaw = -s * lerp(ease(t) * 2, FACE, ease((t - 2.9) / .8)); d.see = t > 3.7; if (up > 0 && !d.home) trail(x, y + .2, z + 1, dt, 40);
    } },
    // The penguins catch up at last. They are not cross at all.
    penguins: { end: 7.6, step({ d, t, dt, s, X, once, time }) {
      const jump = clamp((t - 2.8) / .5, 0, 1), go = Math.max(0, t - 3.6), a = go * 1.5 * s, w = Math.min(1, go / .8), cx = s * .7 * w, x = cx - cos(a) * s * .7 * w, z = -sin(a) * s * .8 * w; if (once(.8)) audio.yip(); if (once(2.8)) audio.jump(); if (once(3.3)) { audio.land(); if (t < 7) puff(X, .5, 0, 16); } if (once(3.6)) audio.cheer();
      penguins.forEach((p, i) => { const e = out((t - .8 - i * .2) / 1.3), o = [[-.42, .15], [.42, .15], [0, -.5]][i], r = p.root; r.visible = e > 0; const f = -a, ox = o[0] * cos(f) + o[1] * sin(f), oz = o[1] * cos(f) - o[0] * sin(f), wait = 1 - ease((t - 2.4) / .4), near = [s * 1.5, -s * 1.3, s * .4][i], nz = [.5, -.6, -1.3][i]; r.position.set(X + lerp(near * (4 - 3 * e), x + ox, 1 - wait), Math.abs(sin(t * 9 + i * 2)) * .08 * (e < 1 || go > 0 ? 1 : .3), lerp(nz + 9 * (1 - e), z + oz, 1 - wait)); r.rotation.y = lerp(P, P - a, w) ; posePenguin(p, t * (go > 0 ? 13 : 7) + i * 2); if (go > 0 && Math.random() < dt * 9) burst(r.position.x, .1, r.position.z, 1, SNOWY, 1.8, 1.2, 5); });
      d.home = true; d.x = x * ease(jump); d.z = z; d.y = .86 * ease(jump) + hop(jump, .8) + (jump >= 1 ? Math.abs(sin(t * 9)) * .05 : 0); d.mode = jump > 0 && jump < 1 ? 'air' : 'sit'; d.yaw = -s * lerp(ease(t) * 2, FACE, w); d.see = t > 1 && t < 2.4 || t > 4.2;
    } },
    // His star shows him the sky from close by.
    star: { end: 8.2, fly: true, step({ d, t, dt, s, X, once, time }) {
      const near = span(t, .5, 1.7), up = Math.max(0, t - 3.3), R = rise(d, up, 4.8), a = Math.max(0, t - 1.6) * 3.4 * (up > 0 ? .55 : 1) + (up > 0 ? 2.6 : 0), rr = 1.15 + .25 * R; if (once(1.6)) audio.power(); if (once(3.3)) { audio.cheer(); if (t < 8) burst(X, .4, 0, 36, GOLDEN, 3.4, 1.4, 1.6); } if (once(4.2) && t < 8) audio.bark(1.1);
      d.x = -s * .7 * R + sin(up * 1.1) * .5 * R; d.z = (k.hero.dog.rides ? -2 : -6) * R; d.mode = up > .1 && !d.home ? 'fly' : 'sit'; d.yaw = -s * lerp(ease(t) * 2, FACE, ease(up / 1.2)); d.see = t > 3.9;
      d.star = [X + d.x + lerp(s * .4, cos(a) * rr * s, near), d.y + lerp(3, .9 + sin(a * .5) * .5, near), d.z + lerp(-2.4, sin(a) * rr, near), near]; if (t > 1.6 && t < 12) trail(d.star[0], d.star[1], d.star[2], dt, 60);
    } },
    // A reindeer lets him ride on its back.
    reindeer: { end: 8.6, fly: true, step({ d, t, dt, s, X, once, time }) {
      const q = clamp((t - .6) / 1.7, 0, 1), e = out(q), jump = clamp((t - 2.9) / .6, 0, 1), up = Math.max(0, t - 4.1), seat = .98, R = rise(d, up, 4.5, seat * ease(jump), 13), bx = s * 1.35, r = deer.root, back = k.hero.dog.rides ? -3 : -8; if (once(1)) audio.yip(); if (once(2.9)) audio.jump(); if (once(3.5)) audio.land(); if (once(4.1)) { audio.cheer(); if (t < 8) puff(X + bx, .1, 0, 26); }
      r.visible = q > 0; const x = X + bx + sin(up * .8) * .7 * R, y = d.y - seat * ease(jump), z = lerp(13, .1, e) + back * R, tilt = up > 0 && !d.home ? .22 * sin(Math.min(1, up / 4.5) * P) : 0; r.position.set(x, y, z); r.rotation.set(-tilt, P + s * .5 * (1 - span(t, 4, 4.8)) * e, 0); d.trot = (d.trot || 0) + dt * (q < 1 || up > 0 && !d.home ? 12 : 0); poseReindeer(deer, d.trot);
      if (t < 2.9) d.x = d.y = d.z = 0; else { d.x = (x - X) * ease(jump); d.z = z * ease(jump); d.y += hop(jump, .8) + deer.inner.position.y * jump; } d.mode = jump > 0 && jump < 1 ? 'air' : jump >= 1 ? 'ride' : 'sit'; d.yaw = -s * lerp(ease(t) * 2, FACE, ease((t - 2.8) / .8)); d.see = t > 3.6; if (up > 0 && !d.home) trail(x, y + .3, z + .6, dt, 40);
    } },
    // He keeps rolling, and picks up all the snow there is.
    snowball: { end: 7.4, step({ d, t, dt, s, X, once, time }) {
      const b = shapes.snowball, g = span(t, .35, 1.9), roll = clamp((t - .35) / 3.6, 0, 1), a = ease(roll) * P * 2, R = .35 + g * .8, pop = 4.9; d.home = true; d.x = s * (1 - cos(a)) * .75; d.z = -sin(a) * 1.5; b.visible = t > .35 && t < pop; const wob = t > 4 && t < pop ? sin(t * 38) * .1 * (t - 4) : 0; b.scale.setScalar(R); b.position.set(X + d.x + wob, R, d.z); b.rotation.set(-a * 2.4, 0, a * s * 1.2 + wob); d.hide = g > .35 && t < pop;
      if (t < 4 && t > .4 && Math.random() < dt * 40) burst(X + d.x, .15, d.z + .4, 2, SNOWY, 2.6, 1.5, 6); if (once(.4)) audio.slide(); if (once(4)) audio.yip(); if (once(pop)) { audio.crash('burst'); audio.cheer(); d.shake = true; if (t < pop + .5) { puff(X + d.x, 1, d.z, 60, SNOWY, 6); shatter(X + d.x, 1, d.z, SNOWY, 40, 5); } } if (once(6)) audio.bark();
      const j = clamp((t - pop) / .55, 0, 1); d.y = hop(j, 1); d.mode = t < 1.2 ? 'tumble' : j > 0 && j < 1 ? 'air' : 'sit'; d.yaw = t < pop ? 0 : s * 2.6; d.see = t > pop + 1;
    } },
    // Home is never far away.
    house: { end: 7.8, step({ d, t, dt, s, X, once, time }) {
      const h = k.home, fall = clamp((t - .7) / .8, 0, 1), y = 9 * (1 - fall * fall), hit = Math.max(0, t - 1.5), sq = hit < .5 && fall === 1 ? sin(hit * 22) * .09 * (1 - hit * 2) : 0, go = span(t, 2.4, 3.7), turn = span(t, 3.6, 4.4), hx = s * .7, hz = -3.4; h.visible = t > .7; h.position.set(X + hx, y, hz); h.rotation.set(0, P - s * .35, 0); h.scale.set(1 + sq, 1 - sq, 1 + sq); if (once(1.5)) { audio.land(); if (t < 3) { puff(X + hx, .2, hz + 1, 50, SNOWY, 5.5); } } if (once(2)) audio.bark(1.1); if (once(4.4)) { audio.power(); if (t < 7) burst(X + hx, 2.4, hz + 1.2, 30, CONFETTI, 3.6, 1.3, 4); } if (once(5.4)) audio.bark();
      d.home = true; d.x = hx * go; d.z = (hz + .45) * go; d.y = go > 0 && go < 1 ? 0 : 0; d.mode = go > 0 && turn < .5 ? 'run' : 'sit'; d.yaw = lerp(-s * ease(t) * 2 * (1 - span(t, 2.1, 2.5)), s * 2.85, turn); d.phase = t * 13; d.see = t > 4.4 || t > .9 && t < 1.6;
    } },
    // There is one biscuit and four friends, so there is a party.
    party: { end: 7.4, step({ d, t, dt, s, X, once, time }) {
      const w = ease((t - 2) / .8), a = Math.max(0, t - 2) * 1.35, beat = Math.max(0, t - 2.4), j = beat * 1.55 % 1; if (once(.9)) audio.yip(); if (once(2.2)) audio.cheer(); if (once(4)) audio.bark(1.1); if (once(5.6)) audio.cheer();
      penguins.forEach((p, i) => { const e = out((t - .7 - i * .22) / 1.3), b = a + i * P * 2 / 3, r = p.root; r.visible = e > 0; r.position.set(X + s * .5 + cos(b) * 1.75 + (1 - e) * s * 6, Math.abs(sin(t * 5 + i)) * .24 * w, sin(b) * 1.5 - .2 - (1 - e) * 5); r.rotation.y = lerp(P / 2 - b + P, -b, w); posePenguin(p, t * 9 + i * 2); });
      d.home = true; d.x = s * .5 * w; d.y = beat > 0 && j < .7 ? hop(j / .7, .55) : 0; d.z = -.2 * w; d.mode = beat > 0 && j < .7 ? 'air' : 'sit'; d.yaw = s * 2.5 * ease((t - .4) / .8) + (beat > 0 ? sin(beat * 1.2) * .7 : 0); d.biscuit = t > 1.6; d.see = t > 1.2 && t < 2.2 || t > 5; if (beat > 0 && t < 40 && Math.random() < dt * 16) burst(X + s * .5 + (Math.random() - .5) * 4, 3, -.2 + (Math.random() - .5) * 2, 2, CONFETTI, 1.5, 1.1, 3);
    } },
    // A present falls on him. He is what is inside.
    present: { end: 7.2, step({ d, t, dt, s, X, once, time }) {
      const b = shapes.present, q = clamp((t - .8) / .55, 0, 1), pop = 3.9, hit = t - 1.35, sq = hit > 0 && hit < .4 ? sin(hit * 24) * .14 * (1 - hit * 2.5) : 0, wob = t > 1.9 && t < pop ? sin(t * 30) * .11 * Math.max(0, sin((t - 1.9) * 4.7)) : 0; b.visible = q > 0 && t < pop; b.position.set(X, 7 * (1 - q * q) + Math.abs(wob) * 1.2, 0); b.rotation.set(0, .35 * s, wob); b.scale.set(1 + sq, 1 - sq, 1 + sq); d.hide = q > .96 && t < pop; d.home = true;
      if (once(1.35)) { audio.land(); if (t < 3) puff(X, .1, .4, 40); } if (once(2.1)) audio.yip(); if (once(3)) audio.bark(1.3); if (once(pop)) { audio.crash('burst'); audio.cheer(); if (t < pop + .5) { burst(X, 1.2, 0, 80, CONFETTI, 6, 1.6, 5); shatter(X, 1, 0, WORLD.air.wrap, 44, 6); } } if (once(5.6)) audio.bark();
      const j = clamp((t - pop) / .75, 0, 1); d.antlers = t >= pop; d.y = hop(j, 1.9); d.mode = j > 0 && j < 1 ? 'air' : 'sit'; d.yaw = t < pop ? -s * ease(t) * 2 : s * 2.6 + (1 - ease(j)) * P * 2; d.see = t > pop + .9 || t > .6 && t < 1.2;
    } },
    // The softest way to travel.
    cloud: { end: 8.8, fly: true, step({ d, t, dt, s, X, once, time }) {
      const c = shapes.cloud, q = span(t, .5, 2.2), jump = clamp((t - 2.5) / .55, 0, 1), up = Math.max(0, t - 3.6), top = .62, R = rise(d, up, 5, 0, 11), land = Math.max(0, t - 3.05), soft = land > 0 && land < 1 ? sin(land * 13) * .1 * (1 - land) : 0; if (once(.6)) audio.nap(); if (once(2.5)) audio.jump(); if (once(3.05)) { if (t < 6) puff(X + s * 1.2, .7, 0, 18); } if (once(4.6) && t < 8.8) audio.bark(1.05);
      c.visible = true; const x = X + lerp(s * 9, s * 1.2, q) + sin(up * .7) * .9 * R, y = d.y + .12 + sin(time * 1.6) * .05 + (1 - q) * 1.6, z = (k.hero.dog.rides ? -2 : -6) * R; c.position.set(x, y, z); c.scale.set(1 + soft, 1 - soft, 1 + soft); c.rotation.y = sin(time * .5) * .15;
      if (t < 2.5) d.x = d.y = d.z = 0; else { d.x = (x - X) * ease(jump); d.y = lerp(0, y + top - soft * .5, ease(jump)) + hop(jump, .7); d.z = z; } d.mode = jump > 0 && jump < 1 ? 'air' : 'sit'; d.yaw = -s * lerp(ease(t) * 2, FACE, ease((t - 2.5) / .8)); d.see = t > 1 && t < 2.2 || t > 3.4; if (up > 0 && !d.home) trail(x, y, z + .3, dt, 14);
    } },
  };
  // a world can bring endings of its own, with their own things, in place of some of these
  const own = cast.endings?.(k, { clamp, lerp, ease, span, out, hop, rise, puff, trail, FACE }, E); if (own) { for (const id of own.drop) delete E[id]; Object.assign(E, own.ways); all.push(...own.props); }
  return { ids: Object.keys(E), props: own?.props || [], end: id => E[id].end, fly: id => !!E[id].fly, clear() { for (const o of all) o.visible = false; },
    step(d, dt) {
      const t = d.t, was = d.was ?? -1, once = at => was < at && t >= at; d.hide = d.antlers = d.biscuit = d.shake = false; d.size = 1; d.star = null; d.look = 0; E[d.way].step({ d, t, dt, s: d.side, X: k.S.x, once, time: k.time });
      for (const [at, line] of k.lines(d.way)) if (once(at) && t < E[d.way].end) k.tell(line); if (t < .45) d.mode = 'tumble'; if (d.shake) k.hero.shake = 1; d.was = t;
    } };
}
