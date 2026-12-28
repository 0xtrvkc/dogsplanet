// Endings that only Land of Smiles has, in place of three of the shared ones in src/ends.js. None of them shows something that is also a present on the road.
import * as THREE from 'three';
import { thing } from '../../props.js';
import { makeNaga, makeAuntie, poseAuntie } from './animals.js';
import { tani } from './ghosts.js';
import { P, SIDES, N, few, RED, GOLD, JADE, CREAM, INK, STEEL, TIN, PINK, WARM, stool, bowl, word, board } from './kit.js';
const { sin, cos, max, min, abs } = Math, MIST = [0xe8fbff, 0xc8f0ff, 0xffffff], WATER = [0xc8fff0, 0x7ae0d0, 0xffffff];
/** The grill with a hill in the middle: pork on top, soup round the edge, friends all about. */
const makeGrill = () => thing(41, b => {
  b.cyl(0x9a5a34, [0, .24, 0], .62, .5, .48, N, { seg: 18, m: 'clay' }).cyl(0xff6a2a, [0, .5, 0], .56, .56, .05, N, { seg: 16, glow: 1, boost: 1.2 }).lathe(0xd8b060, [[1.12, .74], [1.06, .68], [.96, .56], [.72, .56], [.62, .7], [.34, .92], [.001, 1.0]], N, N, 1, { seg: few(22, 32), m: 'brass' }).lathe(0xd8b060, [[.6, .5], [.98, .54], [1.12, .74]], N, N, 1, { seg: few(18, 26), m: 'brass' }).add(new THREE.RingGeometry(.64, 1.04, few(22, 32)).rotateX(-P / 2), 0xf0c878, [0, .655, 0], N, 1, { m: 'wet' });
  for (let i = 0; i < 11; i++) { const a = i * 2.4, r = .16 + (i % 3) * .14; b.sph([0xe8785a, 0xd8603a, 0xf09a78][i % 3], [cos(a) * r, .985 - r * r * .85, sin(a) * r], [.13, .03, .085], [0, -a, 0], { m: 'glaze', lo: 1 }); } for (let i = 0; i < 12; i++) { const a = i * .524; b.sph([0x6ac84a, 0xfff0d8, 0xff9a4a, 0xf8f0d0][i % 4], [cos(a) * .84, .69, sin(a) * .84], [.1, .06, .1], [0, a, 0], { m: 'leaf', lo: 1 }); } b.lights.push([0, .9, 0, 0xff9a4a, 4, .4]); for (const [x, z, i] of [[1.35, .6, 0], [-1.3, .7, 1]]) bowl(b, x, 0, z, .26, i);
}, 0);
/** The front of a small shop that never closes. Its two glass doors are apart, so that they can slide. */
const makeShop = () => thing(42, b => {
  const W = 5.2, H = 3.3; b.box(0xf4f4f0, [0, H / 2, -1.7], [W, H, .16], N, { m: 'plaster' }).box(0xd8dce0, [0, .04, -.6], [W, .08, 2.3], N, { m: 'marble' }).box(0xfff8e8, [0, 1.35, -1.58], [W - .5, 2.4, .05], N, { glow: 1, boost: .72 }); for (const e of SIDES) { b.box(0xf4f4f0, [e * (W / 2 - .12), H / 2, -.6], [.24, H, 2.3], N, { m: 'plaster' }); for (let r = 0; r < 4; r++) { b.box(STEEL, [e * 1.75, .5 + r * .55, -1.42], [1.2, .05, .3], N, { m: 'steel' }); for (let i = 0; i < few(4, 6); i++) b.box([RED, 0xffc82a, 0x3a8ad8, JADE, PINK][(i + r * 2) % 5], [e * 1.75 - .5 + i * 1 / few(3, 5), .66 + r * .55, -1.42], [.15, .27, .15], N, { m: 'glaze' }); } b.box(0xcfeef4, [e * 1.95, 1.3, .5], [1.1, 2.4, .05], N, { m: 'ice' }); }
  b.box(0x3a4ab0, [0, H - .3, .56], [W + .1, .62, .16], N, { m: 'paint' }).box(0xff8ab8, [0, H - .3, .6], [W + .12, .16, .16], N, { m: 'paint' }).box(0xffffff, [0, H - .3, .62], [2.3, .54, .16], N, { m: 'paint' }); word(b, [0, H - .3, .71], 'เปิดดึก', 1.7, 0xe0304a, 0, { h: .46, boost: 1.1 }); b.box(0xe8f4f8, [0, 2.45, -1.3], [1.5, .34, .4], N, { m: 'plaster' }); for (let i = 0; i < 4; i++) b.box(0x8ab0c0, [0, 2.36 + i * .05, -1.09], [1.3, .018, .02], N, { m: 'steel' }); b.lights.push([0, 1.8, -.9, 0xe0f8ff, 5, .2]);
}, 0);
const makeDoor = () => thing(43, b => { b.box(0xcfeef4, [0, 1.25, 0], [1.28, 2.3, .04], N, { m: 'ice' }); for (const e of SIDES) b.box(STEEL, [e * .64, 1.25, 0], [.06, 2.4, .07], N, { m: 'steel' }); b.box(STEEL, [0, 2.44, 0], [1.34, .07, .07], N, { m: 'steel' }).box(STEEL, [0, .08, 0], [1.34, .1, .07], N, { m: 'steel' }); }, 0);

/** k: the game's own things, as in src/ends.js. h: its helpers. E: the shared endings. */
export function endings(k, h) {
  const naga = makeNaga(), grill = makeGrill(), aunties = [makeAuntie(), makeAuntie()], lady = thing(44, b => tani(b, 0, .1, 0, 0, 1.15), 0), seats = thing(45, b => { stool(b, 0, 0, RED); }, 0), shop = makeShop(), doors = [makeDoor(), makeDoor()], { audio, burst, GOLDEN, CONFETTI } = k, { clamp, lerp, ease, span, out, hop, rise, puff, trail, FACE } = h, v = new THREE.Vector3(), w = new THREE.Vector3();
  return { drop: ['sleigh', 'reindeer', 'present'], props: [naga.root, grill, ...aunties.map(a => a.root), lady, shop, ...doors], ways: {
    // The naga of the river comes up through the road, as if the road were water, and has room for one.
    naga: { end: 9.4, fly: true, step({ d, t, dt, s, X, once }) {
      const jump = clamp((t - 3.6) / .6, 0, 1), up = max(0, t - 4.7), rides = k.hero.dog.rides, R = rise(d, up, 4.5, 1.05 * ease(jump), 13), bx = s * 1.9, back = rides ? -3 : -8;
      if (once(.6)) audio.gust(); if (once(1.1)) { audio.land(); if (t < 4) burst(X + bx, .2, -2, 60, WATER, 5, 1.7, 5); } if (once(2.6)) audio.power(); if (once(3.6)) audio.jump(); if (once(4.2)) audio.land(); if (once(4.7)) { audio.cheer(); if (t < 8) burst(X + bx, .2, -.6, 50, WATER, 5, 1.6, 5); } if (once(6)) audio.bark(1.1);
      // where its head is at any moment; every link is where the head was a little earlier
      const way = (q, o) => { const e = ease((q - .8) / 1.9), u = max(0, q - 4.7), r = rides ? sin(min(1, u / 4.5) * P) ** 1.3 : 1 - Math.exp(-((u / 3.6) ** 2)), low = rides ? 5 : 13; return o.set(X + bx + s * sin((1 - e) * 2.6) * 2.4 + sin(u * 1.5) * .9 * r, lerp(-2.4, .52, e) + sin(e * P) * 2.6 + low * r + sin(u * 2.2) * .35 * min(1, u), -(1 - e) * 5 + back * r); };
      naga.root.visible = t > .5; way(t, v); const H = naga.head; H.position.copy(v); w.set(X + bx, v.y, v.z - 4); const calm = max(1 - span(t, 2.3, 2.9), up > 0 && !(rides && up > 4) ? .4 * min(1, up) : 0); H.rotation.set(.35 * sin(t * 1.4) * .3 - (up > 0 && up < 1.6 ? .3 * sin(up / 1.6 * P) : 0), P + s * .5 * (1 - span(t, 4.4, 5.2)) + sin(t * 1.8) * .12, s * calm * .2);
      let prev = v.clone(); naga.links.forEach((g, i) => { const lag = (i + 1) * .062, u = max(0, t - 4.7); way(t - lag * 2.2, w); // on the ground it lies in waves behind its head
        const z = v.z + .55 + (i + 1) * .44, x = v.x + sin(i * .85 - t * 3) * .4 * min(1, i / 3), rest = span(t, 2.0, 2.8), y = lerp(w.y, v.y - .08 + abs(sin(i * .7 - t * 2)) * .5 * min(1, i / 3), rest); g.position.set(lerp(w.x, x, rest), y - (u > 0 ? u < 1.4 ? sin(u / 1.4 * P) * i * .12 : 0 : 0), lerp(w.z + i * .1, z, rest)); g.lookAt(prev.x, prev.y, prev.z); prev = g.position.clone(); });
      if (t < 3.6) { d.x = d.z = 0; d.y = t > 1.1 && t < 1.6 ? hop((t - 1.1) / .5, .5) : 0; } else { d.x = (v.x - X) * ease(jump); d.z = (v.z + .35) * ease(jump); d.y = lerp(0, v.y + .5, ease(jump)) + hop(jump, .8); if (rides && up > 4.25) d.home = true; } d.mode = jump > 0 && jump < 1 ? 'air' : jump >= 1 ? 'ride' : 'sit'; d.yaw = -s * lerp(ease(t) * 1.2, FACE, ease((t - 3.6) / .8)); d.see = t > 2.7 && t < 3.5 || t > 4.6; if (up > 0 && !d.home) trail(v.x, v.y + .3, v.z + 1.6, dt, 40);
    } },
    // Grilled pork, soup, and everybody who is awake at this hour.
    mookata: { end: 8.6, step({ d, t, dt, s, X, once }) {
      const fall = clamp((t - .7) / .6, 0, 1), y = 7 * (1 - fall * fall), hit = t - 1.3, sq = hit > 0 && hit < .45 ? sin(hit * 24) * .1 * (1 - hit * 2.2) : 0, gx = s * 1.55, gz = -.75; grill.visible = t > .7; grill.position.set(X + gx, y, gz); grill.scale.set(1 + sq, 1 - sq, 1 + sq);
      if (once(1.3)) { audio.land(); if (t < 3) puff(X + gx, .1, gz + .4, 34); } if (once(1.9)) audio.visitor(); if (once(3.5)) audio.cheer(); if (once(4.4)) audio.treat(5); if (once(5.3)) audio.bark(1.1); if (t > 1.4 && Math.random() < dt * 14) burst(X + gx + (Math.random() - .5) * .8, 1.1, gz, 1, [0xffffff, 0xf4ece4], .5, 1.6, .5);
      aunties.forEach((a, i) => { const e = out((t - 1.8 - i * .35) / 1.5), side = i ? 1 : -1, r = a.root; r.visible = t > 1.8; r.position.set(X + gx + side * 1.45 * (i ? 1 : .55) + (1 - e) * side * 7, .05 + (1 - e) * 3 + (i ? .1 : .35), gz - (i ? .5 : 1.7)); r.rotation.y = lerp(side * -1.2, i ? -.75 : .1, e); r.scale.setScalar(.8); poseAuntie(a, t * 4 + i * 2); });
      const e = out((t - 2.5) / 1.6); lady.visible = t > 2.5; lady.position.set(X + gx + s * 2.0 + (1 - e) * s * 6, .1 + .06 * sin(t * 2), gz + .55); lady.rotation.y = -s * .75;
      const j = clamp((t - 3.4) / .5, 0, 1), eat = t > 4.2; d.home = true; d.x = -s * .1 * ease(j); d.y = hop(j, .7) + (eat ? abs(sin(t * 5)) * .06 : 0); d.z = .1; d.mode = j > 0 && j < 1 ? 'air' : 'sit'; d.yaw = lerp(-s * ease(t) * 1.6, s * 2.5, 0) * 1 + (t > 3.4 ? -s * .5 * ease((t - 3.4) / .6) : 0); d.biscuit = eat; d.see = t > 2.6 && t < 3.4 || t > 5; if (eat && t < 40 && Math.random() < dt * 5) burst(X + gx, 1.6, gz, 1, GOLDEN, 1.6, 1.3, 1.5);
    } },
    // Every street dog knows: the best air in the country comes out of this door.
    aircon: { end: 8.8, step({ d, t, dt, s, X, once }) {
      const fall = clamp((t - .7) / .8, 0, 1), y = 9 * (1 - fall * fall), hit = max(0, t - 1.5), sq = hit < .5 && fall === 1 ? sin(hit * 22) * .07 * (1 - hit * 2) : 0, sx = s * .35, sz = -2.9, slide = span(t, 2.3, 2.9), go = span(t, 2.9, 4.0), turn = span(t, 3.9, 4.6), nap = t > 5.1; shop.visible = t > .7; shop.position.set(X + sx, y, sz); shop.scale.set(1 + sq, 1 - sq, 1 + sq);
      doors.forEach((o, i) => { const e = i ? 1 : -1; o.visible = shop.visible; o.position.set(X + sx + e * (.65 + slide * 1.2), y, sz + .5 - .06 * slide); }); if (once(1.5)) { audio.land(); if (t < 3) puff(X + sx, .2, sz + 1.4, 50); } if (once(2.3)) audio.power(); if (once(3)) audio.gust(); if (once(5.2)) audio.nap();
      if (t > 2.6 && Math.random() < dt * 30) burst(X + sx + (Math.random() - .5) * 2, .4 + Math.random() * 1.6, sz + .3, 1, MIST, 1.4, 1.5, .4);
      d.home = true; d.x = sx * go; d.z = (sz + 1.25) * go; d.y = 0; d.mode = go > 0 && turn < .5 ? 'run' : nap ? 'nap' : 'sit'; d.yaw = lerp(-s * ease(t) * 2 * (1 - span(t, 2.5, 2.9)), s * (nap ? 2.2 : 2.85), turn); d.phase = t * 13; d.see = t > 4.4 && t < 5.1 || t > .9 && t < 1.6;
    } },
  } };
}
