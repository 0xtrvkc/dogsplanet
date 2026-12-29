// The places of Lullwood. He runs through them in shuffled order. Each builds three stretches of trail (v = 0, 1, 2), z from -15 to 15. Each is another kind of real forest with one thing in it that can't be (docs/worlds.md). lands.js has the trail, the trunks, the roof and what grows below.
import { both } from './ground.js';
import { glade, hang, soil, trail, under, wood } from './lands.js';
import { N, P, POPPY, bed, bell, brolly, daisy, dew, dot, few, flutter, ladybird, poppy, stalk, toadstool, tulip, whale } from './kit.js';
import { DREAMS } from './dreams.js';
import { DEPTHS } from './depths.js';
const { sin, cos } = Math;
const vineyard = glade(.5, 2.4), redwood = glade(.55, 5, 3.4), stems = glade(.35, 2);
const RAIN = [0xb498f0, 0xd0a4ec, 0x9c84e4, 0xe8b4e0, 0xa890f0];
const T0 = { base: '#55493f', spots: ['#5f5247', '#4a4038', '#665a4c'], worn: '#756858', ridge: ['#4a5a3a', '#56643f', '#4f4a44'], edge: ['#3f5434', '#4a6038', '#38492f'], litter: ['petal', ['#a48cc8', '#8d76b8', '#bda0cc', '#7a68a4'], 520, 7], sun: '#d8c8b0', sunny: 9 };
const T1 = { base: '#51423a', spots: ['#5c4b40', '#463a33', '#5a4a3a'], worn: '#76634f', ridge: ['#4a4a30', '#43402f', '#5a4636'], edge: ['#37482f', '#42522f', '#4a3a2e'], litter: ['needle', ['#8a6a4a', '#6e5238', '#9a7c58', '#5a4632'], 620, 8], sun: '#d0c4a0', sunny: 8 };
const T2 = { base: '#5c5038', spots: ['#685c40', '#50462f', '#5f6038'], worn: '#7e7152', ridge: ['#5a7034', '#4c6230', '#68803c'], edge: ['#4a6a2c', '#567a32', '#3f5c28'], litter: ['petal', ['#c8b890', '#b8707a', '#b89a50', '#8a80b8'], 120, 13], sun: '#e8e0a0', sunny: 14 };
export const PLACES = [
  // old wisteria that has climbed every tree of the wood: a violet roof over green ground
  { id: 'wisteria', name: 'Wisteria Rain', sub: 'The clouds here don’t drop water', tune: 'wisteria', snow: 0,
    sky: [0x4a3e78, 0x8a7cb0, 0xdcc8d8], disc: [0xffe8f0, [-.1, .16, -.98], .03], stars: 0, night: 0, aurora: 0, clouds: .2, fog: 0xa898bc, near: 10, far: 74, sun: [0xffecdc, 2.9, [-4, 14, 4]], hemi: [0xe0d4f8, 0x5a6a48, 2.1], lamp: [0xffd8b0, .6], rim: [0xf0dcff, 1.2], amb: [0xe0c0ff, 1], flakes: 1, ground: 0x4a5a3a, bed: [16, .35], wet: .1, spark: 0, vbed: [16, .3], vwet: 0, vspark: 0, land: vineyard, road: trail(T0), verge: soil(T0),
    build(b, G, v) {
      const o = { land: vineyard, c: [0x6a5a50, 0x5c4e48], haze: [0x7a6c80, 0x8a7c94], r: .42, moss: 0x5a7a44, leaf: [0x9ac870, 0xb498f0, 0x86b862], roof: few(26, 60), size: 2.8, bend: (s, i) => t => [-s * (1.1 * sin(t * 2.6 + i) + 1.4 * t), .8 * sin(t * 5 + i)] }; wood(b, G, o); under(b, G, { land: vineyard, fern: 0x86b868, grass: 0x9ac078, flower: few(5, 10), moss: 0x5a7a44 });
      // the blossoms, thickest at the sides
      hang(G, few(90, 210), RAIN, { pic: 'frost', l: 3.6, w: .42, wide: 12, y: 12.4 });
      both((s, k) => { for (let i = 0; i < 2; i++) { const z = -9 + i * 14 + k * 5, x = s * 6.2; for (let j = 0; j < 2; j++) b.limb(0x5a4c44, Array.from({ length: 9 }, (_, n) => { const a = n * 1.3 + j * P + i, y = n * 1.5; return [x + cos(a) * .62 - s * n * .22, y, z + sin(a) * .62]; }), [.2, .17, .15, .13, .1], { n: few(18, 34), seg: few(4, 6), m: 'bark' }); } });
      if (v === 0) { brolly(b, [-5.2, 1.9, 1], .2, 1.2, 0xf0c860, [.35, 0, -.4]); dot(b, 0x7a7a70, [-5.5, .4, 1], [.8, .5, .7], N, { m: 'rock' }); } else if (v === 1) bed(b, [6, .35, 4], -1.35, 1.1, 0xf0c0e0, 1);
    } },

  // redwoods in the morning mist, and what swims between them
  { id: 'whales', name: 'Whale Weather', sub: 'Mild, with whales from the west', tune: 'whales', snow: 0,
    sky: [0x587a90, 0x92aab4, 0xd8dcd0], disc: [0xfff6e0, [.16, .3, -.94], .05], stars: 0, night: 0, aurora: 0, clouds: .6, fog: 0x9cb0b4, near: 9, far: 78, sun: [0xfff0d4, 2.7, [6, 13, 2]], hemi: [0xd4e4ec, 0x5a5a44, 2.5], lamp: [0xffe0b0, .3], rim: [0xf0f4ff, 1.3], amb: [0xffffff, 1], flakes: .2, ground: 0x4a4a34, bed: [16, .35], wet: .1, spark: 0, vbed: [16, .3], vwet: 0, vspark: 0, land: redwood, road: trail(T1), verge: soil(T1),
    build(b, G, v) {
      wood(b, G, { land: redwood, c: [0x7a4c3a, 0x6c4434, 0x84543e], haze: [0x8a7a74, 0x94908c], h: 27, r: .95, from: 6.4, near: 2, mid: few(3, 5), far: few(8, 15), moss: 0x5a7448, arms: 0, long: .8, leaf: [0x5c8a5a, 0x6c9a60, 0x4c7a54], pic: 'bough', size: 6 }); under(b, G, { land: redwood, fern: 0x7aa860, grass: 0x86a464, ferns: few(12, 24), moss: 0x5a7a40, logs: v === 1 ? 1 : 0, log: 0x6c4434, caps: v === 2 ? [0xc8683c, 0xd89a5a] : 0 });
      if (v === 0) { whale(b, G, [1.5, 14.2, -5], .35, 12, { c: 0x5a7ea8, trees: 0, garden: 0 }); whale(b, G, [-7.4, 5, 8], .3, 7, { c: 0x4a7098, trees: 1 }); }
      else if (v === 1) { whale(b, G, [8, 5.4, 0], -.25, 9, { c: 0x4a7098, nap: 1, trees: 2 }); whale(b, G, [5, 8.6, 7], -.3, 3, { c: 0x7ca0c8, trees: 0, garden: 0 }); }
      else { whale(b, G, [-8.6, 7.4, -3], .3, 10, { c: 0x527aa4, trees: 2 }); whale(b, G, [4, 12.4, 8], -.4, 5, { c: 0x6c94c0, trees: 0, garden: 0 }); }
    } },

  // a flower wood: the stems are the trunks, the petals are the leaves
  { id: 'tall', name: 'Where the Flowers Are Tall', sub: 'You are exactly as big as a beetle', tune: 'tall', snow: 0,
    sky: [0x3a7a94, 0x8cb498, 0xe4e0a4], disc: [0xfffbe0, [-.2, .4, -.89], .04], stars: 0, night: 0, aurora: 0, clouds: .2, fog: 0xa4bc74, near: 11, far: 70, sun: [0xfff2cc, 3.1, [-6, 13, 3]], hemi: [0xe4f4c0, 0x4a5a30, 1.45], lamp: [0xffe0a0, .3], rim: [0xfff0c0, 1.2], amb: [0xffe88a, 1], flakes: .4, ground: 0x4a6a30, bed: [17, .35], wet: .1, spark: 0, vbed: [17, .3], vwet: 0, vspark: 0, land: stems, road: trail(T2), verge: soil(T2, 40),
    build(b, G, v) {
      wood(b, G, { land: stems, c: [0x5c9a40, 0x6ea84a, 0x4a8438], haze: [0x86ac58, 0x94b868], m: 'leaf', r: .24, near: few(4, 6), mid: few(7, 14), far: few(12, 28), arms: 0, roots: 0, foot: 1.2, h: 18, leaf: [0x86c05a, 0x9ccc64], roof: few(16, 34), size: 3.2, gap: .8, bend: (s, i) => t => [-s * t * t * (1 + (i % 3) * 1.1), sin(i) * t * 1.5] });
      const F = [(p, u) => poppy(b, p, u, 3.4, POPPY), (p, u) => daisy(b, p, u, 3.6), (p, u) => tulip(b, [p[0], p[1] + 1.2, p[2]], [0, -1, .3], 3.6, 0xf0a83a), (p, u) => daisy(b, p, u, 3.3, 0xf4b83a, 0x8a4a2a), p => { for (let j = 0; j < few(5, 7); j++) bell(b, [p[0] + (j % 2 ? .8 : -.8), p[1] + 1.4 - j * .95, p[2] + .4 * sin(j * 2)], 1.35, [0x9a8af0, 0xb890e8][j % 2], [.3, 0, (j % 2 ? .4 : -.4)]); }];
      both((s, k) => {
        for (let i = 0; i < few(3, 5); i++) { const q = (i * 2 + v * 2 + k * 3) % 5, z = -13 + i * 28 / few(3, 5) + k * 4, h = 10.6 + (i % 2) * 2.4, p = [s * (3.6 + (i % 3) * 2.4), h, z]; stalk(b, s * (6 + (i % 3) * 2), 0, z - 1, p, .3, { lean: s * 1.2, leaves: 2, len: 4.4 }); F[q](p, [-s * .3, -.3, .85]); }
        for (let i = 0; i < few(3, 6); i++) dew(b, [s * (4.3 + b.r() * .7), .3 + b.r() * .2, -12 + i * 25 / few(3, 6) + k * 2], .14 + (i % 3) * .09);
        for (let i = 0; i < few(9, 17); i++) G.tuft('grass', s * (4.6 + (i * .618 % 1) * 9), -15 + i * 30 / few(9, 17), 3.6 + (i % 3) * 1.4, 2.6, [0x9acc62, 0x86bc58][i % 2], 0, 2);
      });
      under(b, G, { land: stems, fern: 0x8ac05c, grass: 0xa4d06c, ferns: few(6, 12), moss: 0x6a9a40 });
      if (v === 0) ladybird(b, [-4.9, .25, 4], .5, 1.7); else if (v === 1) { ladybird(b, [5.2, .3, -1.3], -1, 1.3, 0xffb01e); flutter(b, [-3.4, 9.8, 5], .5, 2.2, 0x5aa8f0, 0xbfe4ff, .6); } else for (let i = 0; i < 3; i++) toadstool(b, 7 + i * 1.5, .2, 6 - i * 3, 5 - i * .8, [0xd8482c, 0xe89a4a, 0xc86a4a][i]);
    } },
  ...DREAMS, ...DEPTHS,
];
