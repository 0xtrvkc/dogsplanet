// The places of Lullwood. He runs through them in shuffled order. Each builds three stretches of path (v = 0, 1, 2), z from -15 to 15. Each has a road, a land and a sky of its own (lands.js), and no two may share one.
import { both } from './ground.js';
import { strip, mirror, soft, wave, petals, hide, leaf, drift, over } from './lands.js';
import { P, N, few, dot, petal, poppy, daisy, tulip, bell, stalk, toadstool, meadow, whale, lamp, flutter, cloud, bed, brolly, ladybird, dew, POPPY } from './kit.js';
import { DREAMS } from './dreams.js';
import { DEPTHS } from './depths.js';
const { sin, cos, abs, max, min, sqrt } = Math;
/** One long bunch of flowers that hangs down from p. */
const raceme = (G, p, l, tint, w = l * .34) => { const a = p[0] * 3 + p[2]; for (let i = 0; i < few(1, 2); i++) G.frond('frost', p, a + i * P / 2, l, w, -1.45, .16, tint, [.75, 1]); };
const RAIN = [0xb498f0, 0xd8a8f0, 0x9880e4, 0xf0b8e4, 0xa890f4];
const flat = () => -.06;
/** The whale he runs on falls away on both sides, and then there is only cloud. */
const back = (x, z) => { const a = abs(x); return a < 4 ? -.06 : -.06 - 12 * soft(4, 6.4, a) + soft(16, 60, a) * (1.6 * wave(z, 1, x * .1) + 1.4 * sin(x * .3)); };
/** The ground far below the leaf. */
const under = (x, z) => { const a = abs(x); return a < 4 ? -.08 : -.08 - 3.4 * soft(4, 5.6, a) + soft(12, 40, a) * (4 + 1.5 * wave(z, 1, x * .2)); };
export const PLACES = [
  // a tunnel of blossoms: walls, roof and floor
  { id: 'wisteria', name: 'Wisteria Rain', sub: 'The clouds here don’t drop water', tune: 'wisteria', snow: 0,
    sky: [0x2a2060, 0x6a58a8, 0xd8b8dc], disc: [0xffe8f4, [-.1, .2, -.97], .03], stars: 0, night: .1, aurora: 0, clouds: .3, fog: 0x8a74b8, near: 14, far: 80, sun: [0xffe8f0, 2.4, [-3, 14, 5]], hemi: [0xd0bcff, 0x5a4a78, 1.7], lamp: [0xffd0f0, 1.1], rim: [0xf0d0ff, 1.3], amb: [0xf0c0ff, 1], flakes: 1, ground: 0x5a4a78, bed: [17, .35], wet: .1, spark: 0, vbed: [17, .3], vwet: .1, vspark: 0, land: flat,
    road: petals('#4c4563', ['#8c7eb0', '#9f88b9', '#7c6fa4', '#b799c0', '#6c6190'], '#eaddf4'), verge: petals('#352e4e', ['#6a5a98', '#7c66a0', '#584c84', '#94709c'], '#6a5a98'),
    build(b, G, v) {
      const W = 0x6a5a80; for (let i = 0; i < 5; i++) { // the beams that carry it all
        const z = -12 + i * 6; both(s => { b.limb(W, [[s * 5.4, -.3, z], [s * 5.5, 4, z + .15], [s * 5.2, 8, z], [s * 3.4, 11.6, z - .1], [0, 13, z]], [.3, .24, .22, .2, .17], { n: few(12, 20), seg: few(6, 9), m: 'bark' }); b.limb(W, [[s * 5.75, -.2, z + .2], [s * 5.2, 2.5, z - .3], [s * 5.8, 5, z + .3], [s * 5, 8.6, z - .25], [s * 2.6, 12.3, z + .2]], [.16, .12, .11, .09, .05], { n: few(12, 20), seg: few(4, 6), m: 'bark' }); });
      }
      both((s, k) => {
        for (const [x, y] of [[5.3, 7.6], [3, 11.8]]) b.tube(W, [-15, -7.5, 0, 7.5, 15].map((z, i) => [s * x, y, z]), .11, { n: few(10, 16), seg: 5, m: 'bark' });
        const n = few(36, 70); for (let i = 0; i < n; i++) { const z = -15 + i * 30 / n, q = (i * .618) % 1; raceme(G, [s * (5.7 + q * 1.5), 8.6 - q, z], 5 + ((i * 7) % 5) * .75, RAIN[(i + k) % 5], 2.3); if (i % 2) raceme(G, [s * (7.6 + q), 7.4, z], 7, RAIN[(i + 2) % 5], 2.6); }
        for (let i = 0; i < few(9, 18); i++) { const z = -14 + i * 28 / few(9, 18), x = s * (5 + b.r() * .7); dot(b, [0x7a5ab0, 0x9a78c8, 0xc090d0][i % 3], [x, .02, z], [.5 + b.r() * .4, .2 + b.r() * .16, .6], [0, i, 0], { m: 'felt' }); }
      });
      for (let i = 0; i < few(34, 70); i++) { const x = -4.9 + ((i * 3.7) % 9.8), z = -15 + i * 30 / few(34, 70); raceme(G, [x, 13 - x * x * .06, z], 3 + (i % 4) * .4, RAIN[i % 5], 1.9); }
      // who was here to listen to the rain
      if (v === 0) { brolly(b, [-5.4, 2.3, 1], .2, 1.25, 0xf0c860, [.35, 0, -.5]); brolly(b, [5.6, 5.6, -7], .2, 1.1, 0xf07a98, [-.2, 0, .3]); }
      else if (v === 1) bed(b, [5.9, 0, 4], -1.35, 1.15, 0xf0c0e0, 1);
      else both((s, k) => { const z = -6 + k * 9; b.tube(W, [[s * 4.6, 11, z], [s * 4.6, 7.4, z]], .02, { n: 2, seg: 3, m: 'iron' }).sph(0xffe0a8, [s * 4.6, 7.1, z], [.24, .32, .24], N, { glow: 1, boost: 1.2, lo: 1 }); b.lights.push([s * 4.6, 7.1, z, 0xffd8a0, 4, b.r()]); });
    } },

  // the road is the back of a whale, high over the clouds
  { id: 'whales', name: 'Whale Weather', sub: 'Mild, with whales from the west', tune: 'whales', snow: 0,
    sky: [0x0a3a86, 0x3f86c8, 0xf0c8a8], disc: [0xfff2d0, [.4, .16, -.9], .07], stars: 0, night: 0, aurora: 0, clouds: .55, fog: 0xb0a8bc, near: 40, far: 165, sun: [0xffe6c0, 2.9, [7, 9, -3]], hemi: [0xb8d8ff, 0x8a88a0, 1.45], lamp: [0xffe0b0, .4], rim: [0xffe0b8, 1.3], amb: [0xffffff, 1], flakes: .15, ground: 0x9aa8c0, bed: [14, .35], wet: .2, spark: 0, vbed: [19, .1], vwet: 0, vspark: 0, land: back,
    road: hide('#4e637d', '#3a4c62', '#afc4d1'), verge: drift('#8794ae', ['#b8b6c4', '#a2a8bc', '#c8b8b8', '#75849f']),
    build(b, G, v) {
      const C = 0x4a6480, B = 0xb4bcc4, tone = (x, y) => y < -2.6 ? B : y < -1.7 ? 0x7c8ea0 : null, F = [[3.75, .03], [4.5, -.12], [5.3, -.62], [6, -1.6], [6.45, -3], [6.6, -4.8], [6.3, -7], [5.4, -9]]; strip(b, C, F, { m: 'skin', paint: tone }); strip(b, C, mirror(F), { m: 'skin', paint: tone });
      both((s, k) => {
        for (let i = 0; i < few(5, 9); i++) { const z = -13 + i * 26 / few(5, 9) + b.r(), x = s * (4.2 + b.r() * .4); for (let j = 0; j < 3; j++) b.cone(0xc8c4b8, [x + s * j * .17, -.02 - j * .07, z + (j % 2) * .22], .13 + j * .015, .17, [0, 0, -s * .25], { seg: 6, m: 'rock' }); }
        // its fins, slow and wide
        if (v === k) for (const [d, l] of [[.12, 9.5], [-.1, 9.1]]) b.add(petal(.2, .1, .45, .12, .6, 1), C, [s * 5.4, -1.4 + d, 2], [0, s > 0 ? -.35 : P + .35, s * -.05], l, { m: 'skin' });
        // clouds that nearly touch
        for (let i = 0; i < few(3, 6); i++) cloud(b, [s * (11 + (i * 6.3) % 20), -5.6 + (i * 2.3) % 4, -13 + i * 26 / few(3, 6) + k * 3], 2.4 + (i % 3) * 1.3, [0xe8dcdc, 0xd4d8e8, 0xf0d8c8][i % 3], few(5, 9));
      });
      // somebody planted something behind its ears
      const y = -.1; for (let i = 0; i < few(3, 6); i++) { const s = i % 2 ? 1 : -1, x = s * 4.45, z = -12 + i * 25 / few(3, 6); meadow(b, G, x, z, y, 2, .3, 0xa8d090); }
      if (v === 0) { whale(b, G, [-14, 3.4, -5], .25, 15, { trees: few(4, 6) }); whale(b, G, [24, 9, 6], -.35, 11, { c: 0x7a8cb8, trees: 2 }); }
      else if (v === 1) { whale(b, G, [13.5, 1.2, 1], -.12, 14, { c: 0x5a7a9c, nap: 1 }); whale(b, G, [9.4, 4.4, 9], -.2, 4.4, { c: 0x86a0c4, trees: 1 }); whale(b, G, [-27, 11, -8], .5, 13, { c: 0x6a80ac, trees: 2 }); }
      else { for (const [i, h] of [[0, 1], [1, .8], [2, .9]]) for (let j = 0; j < 5; j++) { const a = j * 1.26; b.limb(0xc4d8e4, [[sin(i) * .3 - 4.4, 0, -4 + i * .3], [-4.4 + cos(a) * .3, 3 * h, -4 + sin(a) * .3], [-4.4 + cos(a) * 1.1, 4.4 * h, -4 + sin(a) * 1.1], [-4.4 + cos(a) * 1.8, 3.7 * h, -4 + sin(a) * 1.8]], [.1, .09, .12, .03], { n: 7, seg: 5, m: 'cloud' }); } whale(b, G, [16, 6.6, -3], -.5, 12.5, { c: 0x6a86b4, arch: .1 }); lamp(b, 4.35, -.05, 6, 3.4, { glow: 0xffd890 }); }
    } },

  // the road is a leaf, and he is as big as a beetle
  { id: 'tall', name: 'Where the Flowers Are Tall', sub: 'You are exactly as big as a beetle', tune: 'tall', snow: 0,
    sky: [0x1c6a9c, 0x6aa8a0, 0xd8d890], disc: [0xfffbe0, [-.3, .5, -.81], .05], stars: 0, night: 0, aurora: 0, clouds: .2, fog: 0x8aa860, near: 16, far: 80, sun: [0xfff2cc, 3.1, [-6, 13, 3]], hemi: [0xd8f0b0, 0x3a5a30, 1.4], lamp: [0xffe0a0, .3], rim: [0xfff0c0, 1.2], amb: [0xffe88a, 1], flakes: .3, ground: 0x4a6a38, bed: [17, .3], wet: .25, spark: 0, vbed: [17, .3], vwet: 0, vspark: 0, land: under,
    road: leaf('#3d6a2e', '#274a22', '#a8c078'), verge: over(drift('#3e3a26', ['#54492c', '#2f3320', '#4c5a2c'], 1.2)),
    build(b, G, v) {
      const E = [[3.7, .02], [4.15, .16], [4.5, .5], [4.62, .56], [4.7, .42], [4.4, -.1], [3.9, -.5]], L = 0x6a9a48, w = (i, z) => i > 1 && i < 5 ? [.22 * wave(z, 3, 1), .16 * wave(z, 4)] : [0, 0]; strip(b, L, E, { m: 'leaf', wob: w, n: few(16, 30) }); strip(b, L, mirror(E), { m: 'leaf', wob: (i, z) => { const [x, y] = w(6 - i, z + 7.5); return [-x, y]; }, n: few(16, 30) });
      both((s, k) => {
        // grass as thick as trees, close together: a wall
        const n = few(26, 48); for (let i = 0; i < n; i++) { const x = s * (5.4 + (i * .618 % 1) * 8), z = -15 + (i + b.r()) * 30 / n, h = 13 + b.r() * 9, d = -s * b.r() * 4.4, r = .34 + b.r() * .26; b.limb([0x5a9a3a, 0x427c30, 0x78ac48, 0x35682c][i % 4], [[x, -4, z], [x + d * .1, h * .3, z], [x + d * .45, h * .68, z], [x + d, h * .92, z + d * .3]], [r, r * .9, r * .6, .02], { n: few(6, 9), seg: 4, m: 'leaf' }); }
        // the flowers are a roof
        for (let i = 0; i < few(2, 3); i++) { const q = (i + v * 2 + k * 3) % 5, z = -11 + i * 28 / few(2, 3) + k * 6, h = 11.4 + (i % 2) * 2, p = [s * (3.7 + (i % 2) * 1.6), h, z], up = [-s * .35, -.35, .85]; stalk(b, s * 6.4, -4, z - 1, p, .3, { lean: s * 1.4, leaves: 0 }); if (q === 0) poppy(b, p, up, 4, POPPY); else if (q === 1) daisy(b, p, up, 4.2); else if (q === 2) tulip(b, [p[0], p[1] + 1.4, z], [0, -1, .3], 4.2, 0xf0a83a); else if (q === 3) daisy(b, p, up, 3.8, 0xf4b83a, 0x8a4a2a); else for (let j = 0; j < few(5, 8); j++) bell(b, [p[0] + (j % 2 ? .9 : -.9) + s, h + 1.4 - j * 1.0, z + .4 * sin(j * 2)], 1.45, [0xc87ae0, 0xe89ad8][k], [.3, 0, (j % 2 ? .4 : -.4)]); }
        for (let i = 0; i < few(3, 6); i++) { const z = -12 + i * 25 / few(3, 6) + k * 2; dew(b, [s * (4.2 + b.r() * .2), .5, z], .26 + (i % 3) * .13); }
      });
      if (v === 0) { ladybird(b, [-5.1, 1.9, 4], .7, 1.7); b.limb(0x427c30, [[-6.6, -4, 4.6], [-5.6, .4, 4.2], [-4.9, 1.9, 4.2], [-4.4, 2.1, 6]], [.4, .3, .3, .1], { n: 9, seg: 6, m: 'leaf' }); }
      else if (v === 1) { ladybird(b, [5.2, 3.1, -1.3], -1, 1.3, 0xffb01e); flutter(b, [-3.4, 9.6, 5], .5, 2.6, 0x5aa8f0, 0xbfe4ff, .6); }
      else for (let i = 0; i < 3; i++) toadstool(b, 6.6 + i * 1.7, -2.8, 6 - i * 3.4, 5.4 - i * .6, [0xd8482c, 0xe89a4a, 0xc86a4a][i]);
    } },
  ...DREAMS, ...DEPTHS,
];
