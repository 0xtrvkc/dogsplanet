// Two islands by day that nobody would believe: an island that is one great instrument, and the place where the sea stands up on both sides. Each builds three stretches of road (v = 0, 1, 2), z from -15 to 15.
import { facets, ripples, plain } from './ground.js';
import { DAY } from './ships.js';
import { glide } from './isles.js';
import { O, P, SIDES, few, twice, spot, orb, ball, half, pole, cord, thrown, limb, along, sheet, chain, word, bottle, crab, TIDE, DEEP, TEAK, SAIL, ROPE, CORAL, BRINE, SHELL, BRASS, INK, PLUM, AMBER, KELP, FOAM } from './kit.js';
const { sin, cos, abs } = Math;
const TONE = [0x6ab0b0, 0x88a0c8, 0xb898c0, 0x7ac0a8, 0xd0a8b0];
/** A row of crystal pipes that the wind plays. Each is cut at the top, and has a mouth. */
function organ(b, x, z, n, h, i, a = 0) { const g = spot([x, 0, z], a); for (let j = 0; j < n; j++) { const t = abs(j - (n - 1) / 2), H = h - t * h * .13 - (j % 2) * .4, u = (j - (n - 1) / 2) * .98, c = TONE[(i + j) % 5]; b.cyl(c, g(u, H / 2 - .2), .43, .52, H, [0, a, 0], { seg: 6, m: 'ice' }); b.cone(c, g(u, H + .1), .43, .62, [0, a, 0], { seg: 6, m: 'ice' }); orb(b, 0x34586c, g(u, 1.5 + j % 2 * .3, .44), [.17, .28, .1], [0, a, 0], { m: 'glaze' }); } }
/** A note that hangs in the air: a ring, and a smaller one behind it. */
const ringing = (b, p, r, c, a) => { b.tor(c, p, r, .06, [0, a, 0], { seg: few(18, 28), m: 'candy' }); b.tor(c, [p[0] + sin(a) * .7, p[1], p[2] + cos(a) * .7], r * .7, .05, [0, a, 0], { seg: few(14, 22), m: 'candy' }); };

/** A fish that has put its head out of the wall to see what is going on. */
function nosy(b, s, y, z, k, c, i) { const x = s * 8.7, M = { m: 'candy', jitter: .02 }; limb(b, c, [[x + s * 1.2 * k, y, z], [x, y, z], [x - s * .62 * k, y - .05 * k, z]], [.84 * k, .8 * k, .42 * k], { n: 7, seg: few(9, 13), ...M }); for (const e of SIDES) { ball(b, 0xfff6e0, [x - s * .28 * k, y + .22 * k, z + e * .6 * k], .22 * k, O, { m: 'glaze' }); orb(b, INK, [x - s * .36 * k, y + .23 * k, z + e * .76 * k], .11 * k, O, { m: 'glaze' }); } b.tor([CORAL, 0xe0a880][i % 2], [x - s * .98 * k, y - .1 * k, z], .2 * k, .09 * k, [0, P / 2, 0], { seg: 10, m: 'candy' }); b.tor(FOAM, [s * 9.1, y, z], .82 * k, .1 * k, [0, P / 2, 0], { seg: few(12, 18), m: 'candy' }); }
/** Weed that has not noticed that the water is gone, and still stands. */
const weed = (b, x, z, h, i) => { for (let j = 0; j < 3; j++) { const a = i + j * 2, u = x + cos(a) * .4, w = z + sin(a) * .4; limb(b, [KELP, 0x748848, 0x4f7a68][(i + j) % 3], [[u, -.2, w], [u + .3 * sin(a), h * .35, w], [u - .3 * sin(a), h * .7, w + .1], [u + .2, h * (1 - j * .14), w]], [.12, .2, .18, .04], { n: few(6, 9), seg: 5, m: 'leaf' }); } };

export const WONDERS = {
  flute: { ...DAY, id: 'flute', name: 'The Island That Plays', sub: 'It knows one song. It’s never played it the same way twice', tune: 'flute',
    sky: [0x587098, 0xb898b8, 0xf0c0a8], disc: [0xffecd0, [.4, .18, -.9], .08], clouds: .3, fog: 0xc8b0c0, near: 28, far: 112, sun: [0xffe8d8, 2.7, [6, 11, 6]], hemi: [0xe4dcf8, 0x6a7888, 1.6], lamp: [0xffffff, 0], rim: [0xffe0f0, 1.2], amb: [0xf4f0fc, 1], ground: 0x7a98a0, bed: [0, .2], vbed: [14, .2], vwet: .5, weave: .06,
    land: x => { const a = abs(x); return -.05 + 1.1 * glide(6, 8, a) + 1.6 * glide(10, 13.5, a) + 3 * glide(17, 24, a); }, road: facets(['#56727a', '#607e86', '#506a76', '#667a8a', '#567a7e'], '#a4c8cc', '#e4d8e4'), verge: facets(['#6f8a94', '#7a8ea4', '#66848c', '#8088a0', '#6e9290'], '#a8c4d0', '#7a8ea4'),
    build(b, G, v) {
      twice((s, k) => { const q = v * 3 + k * 2; organ(b, s * 7.3, -9.6, 5, 6 + q % 3, q, -s * 1.2); organ(b, s * 8.2, .2, 6, 8.6 - q % 3, q + 1, -s * 1.35); organ(b, s * 7.4, 10, 5, 5.6 + q % 2 * 1.6, q + 3, -s * 1.1); organ(b, s * 13, -4 + q % 3 * 3, 7, 12, q + 2, -s * 1.3); });
      // an arch of pipes over the road: long in the middle, short at the ends
      const z = [-4, 5, 0][v]; twice(s => { limb(b, 0x7a90b0, [[s * 6, -.3, z], [s * 6.2, 6, z], [s * 4.4, 11.2, z], [0, 13, z]], [.5, .4, .34, .32], { n: few(9, 15), seg: 6, m: 'ice' }); }); for (let i = -4; i < 5; i++) { const y = 12.8 - i * i * .1, l = 3.4 - abs(i) * .34; b.cyl(TONE[(i + 5) % 5], [i * .96, y - l / 2, z], .2, .2, l, O, { seg: 6, m: 'ice' }); }
      ringing(b, [-3, 11.4, z + 7], 1.3, 0xf0d8a0, .3); ringing(b, [4, 13.4, z - 6], 1.7, 0xe8b8c8, -.4); chain(b, 4.7, .02, .5);
      if (v === 0) { word(b, -5.8, 0, 5, 'flute'); crab(b, [5.7, 0, 5.4], -.8, 1, { job: 'flag', cap: PLUM }); }
      else if (v === 1) { const g = spot([-5.9, 0, 4.6], .8); crab(b, [-5.9, 0, 4.6], .8, 1.15, { cap: AMBER }); limb(b, 0xe8d8a8, [g(-.5, .7, .55), g(.6, .74, .7), g(1.4, .78, .8)], [.07, .08, .08], { n: 4, seg: 6, m: 'wood' }); bottle(b, [5.9, 0, 5], 1.1, -.4); }
      else { thrown(b, SHELL, [5.9, .2, 5], 1.1, [[.1, 0], [.5, .4], [.8, 1.1], [.66, 1.7], [.3, 2.1], [0, 2.5]], { m: 'clay', seg: 14, r: [0, 0, .5] }); crab(b, [-5.8, 0, -4.6], .8, 1, { job: 'book' }); }
    } },
  plug: { ...DAY, id: 'plug', name: 'The Bottom of Everything', sub: 'It went that way. Sorry', tune: 'plughole',
    sky: [0x2c6c84, 0x5aa0a0, 0xb8d8b8], disc: [0xf4ffe4, [0, .62, -.78], .06], clouds: .2, fog: 0x7cb0a8, near: 24, far: 104, sun: [0xf0ffe8, 2.7, [2, 14, 3]], hemi: [0xc4f0ec, 0x7a7454, 1.6], lamp: [0xffffff, 0], rim: [0xd8fff0, 1.2], amb: [0xe4faf4, 1], ground: 0x9c9470, bed: [12, .25], vbed: [12, .2], vwet: .6, wet: .35, weave: .06,
    land: x => -.05 + .3 * glide(5, 8, abs(x)), road: ripples('#7a725a', ['#6c654e', '#847c64', '#726e58'], '#988f72', '#e0d4a8'), verge: ripples('#948a68', ['#84795a', '#a09670', '#8a8464'], '#b4a880', '#948a68'),
    build(b, G, v) {
      twice((s, k) => { // the sea stands up and waits, like a curtain
        const wob = (i, z) => [s * (.28 * sin(z / 15 * P + i * 1.1 + k) + .16 * sin(z / 15 * P * 3 + i)), 0]; const L = [[9.3, -.4], [9.1, 2.6], [9.5, 5.8], [9.2, 9], [9.6, 12], [9, 14.2]].map(([x, y]) => [s * x, y]); along(b, 0x2f7f8c, s > 0 ? L : [...L].reverse(), { m: 'ice', wave: s > 0 ? wob : (i, z) => wob(5 - i, z), n: few(10, 18) }); const T = few(9, 14); for (let i = 0; i < T; i++) { const z = -15 + (i + .5) * 30 / T; orb(b, FOAM, [s * (8.7 + .3 * sin(i * 2)), 14.2 + .3 * sin(i * 1.7), z], [.95, .5, 1.5], O, { m: 'cloud' }); }
        for (let i = 0; i < 4; i++) { const q = v * 5 + i + k * 2; if (v === 2 && s < 0 && (i === 1 || i === 2)) continue; nosy(b, s, 1.5 + (q * 2.3 + k * 3) % 7.4, -11.4 + i * 7.4 + k * 2, .9 + q % 3 * .4, [0xe0a050, 0x9ac0a0, 0xd88878, 0xb8a0c8, 0xe0d080][q % 5], q); } for (let i = 0; i < 3; i++) weed(b, s * (6.4 + i % 2), -10 + i * 9 + k * 3, 2.4 + (i + v) % 3 * .8, i + v); });
      chain(b, -4.6, .03, .7);
      if (v === 0) { word(b, 6.2, 0, 8.6, 'plug'); crab(b, [-6, .1, 5.6], .8, 1.05, { job: 'mop' }); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) limb(b, [CORAL, AMBER, 0xc890b0][i], [[5.8 + i * .7, .15, -4 + i * 2.6], [5.8 + i * .7 + cos(j * 1.257) * .7, .1, -4 + i * 2.6 + sin(j * 1.257) * .7]], [.22, .06], { n: 3, seg: 6, m: 'clay' }); }
      else if (v === 1) { // here it is: the plug, as large as a cart, exactly where he dropped it
        thrown(b, 0x5a5450, [6.7, 1.2, -1], 1.5, [[0, 0], [.7, 0], [.86, .2], [1.06, .8], [1.12, .84], [1.1, 1.0], [.4, 1.04], [.3, 1.2], [0, 1.24]], { m: 'leather', seg: few(16, 26), r: [0, 0, 1.15] }); b.tor(BRASS, [4.9, 2.2, -1], .5, .12, [0, 0, 0], { seg: 18, m: 'brass' }); crab(b, [6, .1, 3.4], -.9, 1.1, { job: 'book' }); crab(b, [-6, .1, -4], .8, .95, { job: 'flag', cap: CORAL }); }
      else { // a whale that has stopped at the edge and doesn't quite trust it
        limb(b, 0x4a6a80, [[-12, 6, 0], [-9.6, 5.6, .4], [-7.6, 5.1, .7]], [2.9, 2.5, 1.1], { n: 8, seg: few(14, 20), m: 'leather' }); limb(b, 0xc8d4c8, [[-10.4, 4, .5], [-8.6, 3.9, .7], [-7.2, 4.5, .8]], [1.4, 1.2, .4], { n: 6, seg: 12, m: 'leather' }); for (const e of SIDES) { ball(b, 0xfff6e0, [-8.5, 6.1, .55 + e * 2.0], .32, O, { m: 'glaze' }); orb(b, INK, [-8.3, 6.1, .55 + e * 2.18], .17, O, { m: 'glaze' }); } b.tor(FOAM, [-9.2, 5.4, .4], 2.6, .22, [0, P / 2, 0], { seg: few(18, 28), m: 'candy' }); crab(b, [5.9, .1, 1], -.8, 1.05, { job: 'lamp' }); bottle(b, [6.2, .1, -5.4], 1.15, -.4); }
    } },
};
