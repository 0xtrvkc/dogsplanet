// The places of Lullwood. He runs through them in shuffled order. Each builds three stretches of path (v = 0, 1, 2), z from -15 to 15. Each has one thing in it that can't be, and everything else is an ordinary forest.
import { land, HANG, both, over, floor, path, strewn, steps, edge, woods, boulder } from './ground.js';
import { P, SIDES, N, few, rnd, at, dot, petal, ring, poppy, daisy, tulip, lily, bell, clock, stalk, tree, crown, fern, crozier, toadstool, meadow, whale, lamp, flutter, asleep, cloud, bed, brolly, ladybird, dew, minnows, aim, MOSS, BARK, PALE, STEM, LILAC, PLUM, ROSE, POPPY, BUTTER, MILK, SKYBLUE, PEACH, HONEY, INK } from './kit.js';
import { DREAMS } from './dreams.js';
import { DEPTHS } from './depths.js';
const { sin, cos } = Math;
/** One long bunch of flowers that hangs down from p. */
const raceme = (G, p, l, tint, w = l * .34) => { const a = p[0] * 3 + p[2]; for (let i = 0; i < few(1, 2); i++) G.frond('frost', p, a + i * P / 2, l, w, -1.45, .16, tint, [.8, 1]); };
const RAIN = [0xc4a8ff, 0xe0b8f8, 0xa890f0, 0xf4c8ee, 0xb8a0ff];
export const PLACES = [
  { id: 'wisteria', name: 'Wisteria Rain', sub: 'The clouds here don’t drop water', tune: 'wisteria', snow: 0,
    sky: [0x3b088c, 0x674a9f, 0xffffff], disc: [0xfff4e8, [-.34, .3, -.89], .06], stars: .1, night: .12, aurora: 0, clouds: .7, fog: 0xb5a1cc, near: 22, far: 125, sun: [0xfff0e4, 2.33, [-7, 11, 4]], hemi: [0xd8c8ff, 0x9a8aa0, 1.54], lamp: [0xffd8f0, .8], rim: [0xf0d0ff, 1.3], amb: [0xf0c8ff, 1], flakes: .55, ground: 0xa89ab8, bed: [18, .35], wet: .35, spark: 0, vbed: [16, .3], vwet: .1, vspark: 0,
    road: over(path('#7a7482', ['#86808c', '#6e6777', '#8e8891'], '#5c654a'), steps('#908b94', '#5d5769'), strewn(['#81729c', '#99859f', '#6e5e90'], 90, 7)), verge: over(floor('#5e7344', ['#6e8350', '#506740', '#837494']), strewn(['#9b7ccc', '#af89c4'], 60, 6)),
    build(b, G, v) {
      edge(b, G, { fern: 0xa0cc98, grass: 0xb8d0a0, moss: 0x84966a }); woods(b, G, 24, 48, few(3, 7), 11, [0x8a78c0, 0xa890d0], [0xd4c0ff, 0xf0ccf4], {});
      both((s, k) => {
        // one old tree on each side, holding up a cloud
        const z = -8 + k * 11 + v * 3, X = s * 8.4, top = tree(b, G, X, z, 12, { r: .62, bend: [-s * 2.2, 1], twist: .8, arms: 4, reach: 4.2, c: 0x7c6a74, crowns: false })[0];
        cloud(b, [X - s * 1.5, 13.6, z], few(3.4, 3.6), 0xe4d4fa, few(5, 9)); for (let i = 0; i < few(11, 30); i++) { const a = i * 2.4, r = .8 + Math.sqrt(i / few(11, 30)) * 4.6, x = X - s * 1.5 + cos(a) * r, Z = z + sin(a) * r * 1.1, over = Math.abs(x) < 4.6; raceme(G, [x, 12.6 + sin(i) * .5, Z], over ? 3.2 : 4.5 + (i * 1.7) % 4.6, RAIN[i % 5], over ? 1.2 : 1.9); }
        // smaller clouds with their own small rain, down to the ferns
        for (let i = 0; i < few(2, 3); i++) { const x = s * (13 + i * 4.6), Z = -11 + i * 10 + k * 5 - v * 3, y = 6 + (i + k) % 3 * 1.6; cloud(b, [x, y, Z], 1.7, [0xf4e0f8, 0xd8ccfa][i % 2], few(4, 6)); for (let j = 0; j < few(5, 9); j++) raceme(G, [x + cos(j * 2.4) * (.3 + j * .15), y - .4, Z + sin(j * 2.4) * (.3 + j * .15)], 2.4 + (j * 1.3) % 2.2, RAIN[(i + j) % 5]); }
        for (let i = 0; i < few(3, 6); i++) { const x = s * rnd(b, 6, 10), Z = rnd(b, -14, 14); dot(b, [0xc4a8f4, 0xe4c0f4][i % 2], [x, land(x, Z) + .03, Z], [.9, .09, .7], [0, i, 0], { m: 'felt' }); }
      });
      // a boat, an umbrella or a bed: somebody was here to listen to the rain
      if (v === 0) { brolly(b, [-6.3, 3.4, 1], .2, 1.35, 0x7a5ac0, [.25, 0, .2]); brolly(b, [7.2, 5.2, -9], .2, 1.2, 0xf48aa8, [-.2, 0, -.3]); }
      else if (v === 1) bed(b, [6.6, land(6.6, 7), 7], -1.15, 1.25, 0xb79cf0, 1);
      else { lamp(b, -5.4, 0, -6, 4.6, { glow: 0xfff0d0 }); brolly(b, [6.8, 2.3, 9], 0, 1.4, 0xffdc7a, [.5, 0, -.9]); }
      for (let i = 0; i < few(2, 3); i++) { const x = (i - 1) * 3.6 + v, z = -12 + i * 11; cloud(b, [x, HANG + 4.6, z], 1.9, 0xecdcfa, few(3, 6)); for (let j = 0; j < few(5, 10); j++) raceme(G, [x + cos(j * 2.4) * (.4 + j * .2), HANG + 4.2, z + sin(j * 2.4) * (.4 + j * .16)], 2 + (j % 4) * .55, RAIN[j % 5], 1); }
    } },

  { id: 'whales', name: 'Whale Weather', sub: 'Mild, with whales from the west', tune: 'whales', snow: 0,
    sky: [0x065d70, 0x259289, 0xeebb7f], disc: [0xfff2d0, [.4, .16, -.9], .07], stars: 0, night: .08, aurora: 0, clouds: .8, fog: 0x5aac9c, near: 26, far: 140, sun: [0xffe6c0, 2.6, [7, 9, -3]], hemi: [0xb4f0ea, 0x8a9a7a, 1.5], lamp: [0xffe0b0, .7], rim: [0xffe0b8, 1.3], amb: [0xb8f4e8, 1], flakes: .3, ground: 0x7fa88a, bed: [20, .3], wet: .3, spark: 0, vbed: [16, .3], vwet: .15, vspark: 0,
    road: over(path('#908c75', ['#9b9781', '#828069', '#9e9c89'], '#517262'), steps('#aaa695', '#6c6c5a')), verge: floor('#2b6f5b', ['#3d7e63', '#1d6355', '#4f8466', '#276a66']),
    build(b, G, v) {
      edge(b, G, { fern: 0x90d8b0, grass: 0x9cd8b8, moss: 0x64a088, stone: 0xb4b4a0 });
      both((s, k) => {
        // trees that stand like weed on the sea bed: thin, tall, and all of them lean with the same current
        for (let i = 0; i < few(4, 8); i++) { const x = s * (6.6 + (i % 3) * 3.4 + b.r()), z = -14 + i * 28 / few(4, 8) + b.r() * 2, h = 6 + (i * 2.3) % 4.5, y = land(x, z); b.limb(0x5a7a62, [[x, y - .3, z], [x + .3, y + h * .35, z], [x - .1, y + h * .7, z + .3], [x + .9, y + h, z + .5]], [.2, .15, .11, .04], { n: few(6, 10), seg: few(5, 7), m: 'bark' }); for (let j = 0; j < few(5, 10); j++) { const t = .3 + j / few(5, 10) * .7; G.frond('tip', [x + .3 * sin(t * 5) + t * t * .6, y + h * t, z + t * .4], j * 2.4, 1.5 + (1 - t) * 1.5, 1, .9, -.55, [0x7cd8a8, 0x9ae8b8, 0x60c0a0][j % 3], [.6, 1]); } }
        for (let i = 0; i < few(1, 2); i++) minnows(b, [s * (8 + i * 5), 3 + i * 2.6 + k, -8 + i * 13 + k * 3], s * .6, few(6, 13), [0xffb894, 0xffdc7a][(i + k) % 2]);
        for (let i = 0; i < few(3, 7); i++) { const x = s * rnd(b, 5.5, 13), y = 1 + (i * 2.7) % 8; dew(b, [x, y, rnd(b, -14, 14)], .14 + (i % 3) * .1); }
      });
      woods(b, G, 26, 50, few(3, 6), 12, [0x4f9a88, 0x6aae90], [0xa8ecc8, 0xc4f0c0], {});
      const tied = (p, x, z) => { b.tube(0x5a8a5a, [p, [(p[0] + x) / 2 + .8, p[1] * .45, (p[2] + z) / 2], [x, land(x, z), z]], .06, { n: 10, seg: 4, m: 'leaf' }); for (let i = 1; i < 6; i++) dot(b, [ROSE, MILK, BUTTER][i % 3], [p[0] + (x - p[0]) * i / 6 + .4, p[1] * (1 - i / 6) * .94, p[2] + (z - p[2]) * i / 6], .17, N, { m: 'felt' }); };
      if (v === 0) { whale(b, G, [-7, 11.4, -4], .75, 15, { trees: few(4, 6) }); tied([-9, 9, -7], -8.4, -9); whale(b, G, [15, 9.5, 9], .5, 7, { c: 0x7a9cc0, trees: 2 }); }
      else if (v === 1) { whale(b, G, [-11.5, 7.6, -2], .35, 13, { c: 0x4f7a98, arch: .5 }); tied([-11, 5.4, 2], -8.4, 3); whale(b, G, [-8.6, 6.4, 9.5], .4, 5, { c: 0x86a8c8, trees: 1 }); whale(b, G, [20, 17, -8], -.7, 11, { trees: 2 }); }
      else { whale(b, G, [12.4, 7.2, 0], -.4, 12.5, { c: 0x6a86b4, nap: 1, arch: .1 }); tied([11, 5.2, -3], 7.8, -5); cloud(b, [12, 4.2, 1], 2.6, 0xfff0dc, few(5, 9)); whale(b, G, [-17, 15, 6], .8, 10, { trees: 2 }); }
    } },

  { id: 'tall', name: 'Where the Flowers Are Tall', sub: 'You are exactly as big as a beetle', tune: 'tall', snow: 0,
    sky: [0x055a9e, 0x3c8bc0, 0xd5d5b7], disc: [0xfffbe0, [-.3, .5, -.81], .05], stars: 0, night: 0, aurora: 0, clouds: .45, fog: 0x8db5b0, near: 28, far: 140, sun: [0xfff2cc, 3.26, [-6, 13, 3]], hemi: [0xc8e8ff, 0x8aa860, 1.41], lamp: [0xffe0a0, .5], rim: [0xfff0c0, 1.2], amb: [0xffb0a0, 1], flakes: .2, ground: 0x8a9a58, bed: [17, .35], wet: 0, spark: 0, vbed: [17, .3], vwet: 0, vspark: 0,
    road: over(path('#745b47', ['#7d6652', '#69503c', '#806b57'], '#485931'), steps('#887763', '#5b4632')), verge: floor('#385e05', ['#436b00', '#2d5303', '#517403', '#3f6207']),
    build(b, G, v) {
      edge(b, G, { fern: 0, grass: 0xc0e080, moss: 0x86aa4a, stone: 0xc8ac90 });
      both((s, k) => {
        // grass as high as houses
        for (let i = 0; i < few(12, 30); i++) { const x = s * rnd(b, 6.2, 17), z = -15 + (i + b.r()) * 30 / few(12, 30), h = 5 + b.r() * 7, d = rnd(b, -2.2, 2.2), y = land(x, z) - .3; b.limb([0x7ab84e, 0x5e9e44, 0x94c85c][i % 3], [[x, y, z], [x + d * .15, y + h * .55, z], [x + d, y + h, z + d * .4]], [.24, .17, .012], { n: few(4, 7), seg: 3, m: 'leaf' }); }
        // and the flowers, higher still
        const m = few(3, 5); for (let i = 0; i < m; i++) {
          const q = (i + v * 2 + k * 3) % 5, z = -13 + (i + .4 * k) * 29 / m, x = s * (6.9 + (i % 3) * 2.7), h = 6.6 + ((i * 3 + v + k) % 4) * 1.7, y = land(x, z), p = [x - s * 1.3, y + h, z + .5], up = [-s * .5, .75, .45];
          stalk(b, x, y, z, p, .2, { lean: s * .5, leaves: 3, len: 2.7 }); if (q === 0) poppy(b, p, up, 2.3, [POPPY, 0xff7a5a][i % 2]); else if (q === 1) daisy(b, p, [-s * .5, .45, .85], 2.3); else if (q === 2) tulip(b, p, [-s * .15, 1, .1], 2.4, [ROSE, 0xffc04a, 0xc87af0][(i + v) % 3]); else if (q === 3) for (let j = 0; j < few(7, 11); j++) bell(b, [p[0] + (j % 2 ? .5 : -.5), p[1] + 1 - j * .52, p[2] + .35 * sin(j * 2)], .75 + j * .06, [0xd87ae0, 0xf09ad8][k], [.3, 0, (j % 2 ? .5 : -.5)]); else daisy(b, p, [-s * .4, .7, .6], 2, 0xffd23a, 0x8a4a2a);
        }
        for (let i = 0; i < few(2, 4); i++) { const x = s * (5.6 + i % 2 * .9), z = -10 + i * 7 + k * 3; dew(b, [x, land(x, z) + .3, z], .3 + (i % 3) * .12); }
      });
      woods(b, G, 24, 46, few(3, 6), 12, [0x7ab04e, 0xf08a9a, 0xffd06a], [0xc8f080, 0xffc0d0, 0xfff0a0], { c: 0x6aa04a });
      if (v === 0) { ladybird(b, [-6.3, land(-6.3, 4), 4], .7, 1.5); flutter(b, [5.8, 4.6, -4], .5, 1.7, 0x5aa8f0, 0xbfe4ff, .6); }
      else if (v === 1) { b.add(petal(.34, .7, .9, .2), 0x6ab04e, [7.4, 2.2, -3], [0, 2.6, 0], 4.6, { m: 'leaf' }); ladybird(b, [5.7, 4.3, -1.3], -1, .8, 0xffb01e); clock(b, [-9.5, 9.6, 2], 2.2); stalk(b, -10, 0, 1.6, [-9.5, 9.6, 2], .16, { leaves: 1, len: 2 }); }
      else { flutter(b, [-6.6, 5.8, 3], -.6, 2.1, 0xffa83a, 0xffe08a, .8); for (let i = 0; i < 3; i++) toadstool(b, 6.4 + i * 1.3, land(7, 8), 8 - i * 1.4, 2.6 - i * .6, [POPPY, 0xffb04a, 0xd87a5a][i]); }
    } },
  ...DREAMS, ...DEPTHS,
];
