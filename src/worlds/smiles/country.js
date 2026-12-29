// Out in the country: the great river with its naga, the fields where rockets ask for rain, the parade of masks, and the hill above the clouds.
import { LIBRARY } from './temple.js';
import { land, HANG, each, both, earth, meadow, paving, verge, tar } from './ground.js';
import { P, SIDES, few, N, TEAK, DARKWOOD, RED, JADE, MARIGOLD, PINK, CREAM, BAMBOO, INK, WARM, board, string, flags, stiltHouse, spiritHouse, table, banana, bushTree, napper, slab, bead } from './kit.js';
import { pret, krasue } from './ghosts.js';
import { stall, boat, hill, khon, nagaHead, nagaBody, gate, hat } from './stands.js';
import { scraps } from './town.js';
const { sin, cos } = Math, CLOTH = [RED, 0xffc82a, 0x3a7ad8, JADE, PINK, 0xff7a2a, 0x8a4ac8];
/** A dog-sized ghost of the mask parade, dancing beside the road in a coat of patches. */
function dancer(b, x, y, z, ry, k, i) { b.lathe(CLOTH[i % 7], [[.55, 0], [.42, .6], [.3, 1.1], [.001, 1.2]].map(p => p.map(v => v * k)), [x, y + .1 * k, z], N, 1, { seg: few(8, 12), m: 'cloth' }); for (let r = 0; r < 3; r++) for (let j = 0; j < few(5, 8); j++) { const a = (j + r * .5) / few(5, 8) * 6.283, q = (.36 + r * .09) * k; slab(b, CLOTH[(i + j + r * 2) % 7], [x + cos(a) * q, y + (.98 - r * .32) * k, z + sin(a) * q], [.2 * k, .3 * k, .04], [0, P / 2 - a, 0], { m: 'cloth' }); } khon(b, [x, y + 1.52 * k, z], ry, .32 * k, i); for (const e of SIDES) b.limb(CLOTH[(i + 3) % 7], [[x, y + 1.05 * k, z], [x + e * .5 * k * cos(ry), y + (1.1 + (i % 2 ? e : -e) * .1) * k, z - e * .5 * k * sin(ry)], [x + e * .7 * k * cos(ry), y + (1.1 + (i % 2 ? e : -e) * .5) * k, z - e * .7 * k * sin(ry)]], [.12 * k, .11 * k, .07 * k], { n: 5, seg: 6, m: 'cloth' }); }

export const COUNTRY = [
  { id: 'naga', name: 'Naga River', sub: 'Full moon. Somebody down there is blowing fire bubbles', tune: 'naga', snow: 0, hills: .02,
    sky: [0x04102e, 0x0f3a6a, 0x3a9aa8], disc: [0xfffbe0, [.26, .26, -.93], .07], stars: 1, night: .95, aurora: 0, fog: 0x1a4a6a, near: 26, far: 140, sun: [0xa8d8ff, 2.2, [6, 9, -8]], hemi: [0x7ab0e0, 0x3a5a5a, 1.35], lamp: [0xffb870, 1.5], rim: [0x9ae8ff, 1.5], amb: [0xff8a9a, 1], flakes: .3, ground: 0x1a3a4a, bed: [4, .4], wet: .3, spark: 0, vbed: [19, .3], vwet: 1, vspark: .25,
    road: both(paving('#6a7a88', '#3a4654', .06, 6), c => { c.strokeStyle = '#3aa890'; c.lineWidth = 7; c.globalAlpha = .55; for (const x of [36, 476]) { c.beginPath(); for (let y = -4; y <= 516; y += 8) c.lineTo(x + sin(y / 512 * 8 * P) * 11, y); c.stroke(); } c.globalAlpha = 1; }), verge: meadow('#123a52', ['#16485e', '#0e2e46', '#1e5668', '#0f3a58']),
    build(b, G, v) {
      each((s, k) => {
        // two nagas guard the walk along the water, from one end of the world to the other
        const X = s * 4.35, y = i => .5 + .22 * sin(i * P / 2); nagaBody(b, Array.from({ length: 13 }, (_, i) => [X + s * .1 * sin(i * P / 1.5), y(i), -15 + i * 2.5]), .24, k ? 0x2a9a7a : 0x2a7a9a, few(24, 40)); for (let i = 0; i < few(4, 6); i++) { const z = -12.5 + i * 25 / few(3, 5); b.box(0xc8c0b0, [X, .2, z], [.7, .5, .7], N, { m: 'stone' }).bulb(0xffc070, [X, 1.25, z], .09, 1); }
        // boats of light: whole pictures made of little flames
        const Z = -3 + k * 7 - v * 2, B = s * 12; boat(b, [B, -.1, Z], 0, 9, 1.6, DARKWOOD); const shape = [i => { const a = i / 26 * 6.283; return [cos(a) * 3.4, 3.2 + sin(a) * 1.5]; }, i => { const t = i / 26; return [(t - .5) * 8, 2 + 2.6 * Math.abs(sin(t * 3 * P))]; }, i => { const t = i / 26 * 6.283; return [2.2 * sin(t) ** 3 * 1.3, 3.4 + .16 * (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t))]; }][(v + k) % 3]; for (let i = 0; i < 27; i++) { const [q, h] = shape(i); b.bulb([0xffc060, 0xff9a5a, 0xffe09a][(v + k) % 3], [B, h, Z + q], .09, .9); } for (const e of SIDES) b.cyl(BAMBOO, [B, 2.2, Z + e * 3], .04, .05, 4.4, N, { seg: 4, m: 'wood' });
        // the fire bubbles, on their way up
        for (let i = 0; i < few(4, 7); i++) { const x = s * (7.5 + (i * 3.7) % 9), z = -13 + i * 27 / few(4, 7) + k * 2, h = .6 + (i * 2.9 + v * 1.7) % 9; b.sph(0xff5a6a, [x, h, z], .26 + (i % 2) * .08, N, { glow: 1, lo: 1, boost: 1.5 }).lights.push([x, h, z, 0xff6a7a, 2.4, i / 7]); b.lights.push([x, .06, z, 0xff4a6a, 1.2, i / 7]); }
        // floating baskets with a candle, folded from banana leaves
        for (let i = 0; i < few(4, 8); i++) { const x = s * (5.1 + (i * 1.3) % 3), z = -14 + i * 28 / few(4, 8); b.cyl(0x4a9a4a, [x, .06, z], .26, .2, .12, N, { seg: 8, m: 'leaf' }); for (let j = 0; j < 4; j++) bead(b, [PINK, MARIGOLD][j % 2], [x + cos(j * 1.57) * .14, .16, z + sin(j * 1.57) * .14], [.08, .06, .08], N, { m: 'felt' }); b.bulb(0xffd080, [x, .3, z], .04, .8); }
        for (let i = 0; i < few(3, 5); i++) hill(b, s * (62 + i * 6), -12 + i * 7, 15, 9 + (i % 2) * 5, 0x163a4e, -2);
      });
      if (v === 0) { gate(b, -13, 'พญานาค', 0x0f5a5a, 0xffe07a, { post: 0x2a8a7a, m: 'glaze', dull: 0 }); each(s => nagaHead(b, [s * 4.95, 10.7, -13], s * .5, 1.05)); }
      else if (v === 1) { // the big one came up to see the moon
        nagaHead(b, [-10.5, 4.6, -7], .75, 2.6, 0x1f9a78); b.limb(0x1f9a78, [[-13.5, -.8, -11], [-12, 1.6, -9.6], [-10.4, 3.2, -8], [-10.5, 4.9, -7]], [1.2, 1.25, 1.2, 1.05], { n: 10, seg: few(9, 13), m: 'glaze' }); for (let i = 0; i < 3; i++) b.tor(0x1f9a78, [-13.5 - i * 1.2, 0, -14 - i * 3.4 + 4], 1.8 - i * .3, .62 - i * .12, [0, .9, 0], { seg: few(12, 18), m: 'glaze' }); stall(b, 6, 8, 1, { c: 0x2a7ab8, goods: [0x5a9a4a, PINK, MARIGOLD] }); }
      else { string(b, [-6, HANG + 1.2, 3], [6, HANG + 1.2, 3], .5, few(5, 7), .32, [0xffb060, 0xff7a8a]); each(s => b.cyl(0x2a8a7a, [s * 6, 4.8, 3], .12, .15, 10, N, { seg: 6, m: 'glaze' })); spiritHouse(b, 6.2, -8, 1, 1.15); krasue(b, [-6.4, 2.6, -4], .6, .3, { bun: 0x8ad0ff }); napper(b, 5.0, -4.6, 1, 0xd8c0a0, 1, .1); }
    } },

  LIBRARY,

  { id: 'mask', name: 'Ghost Mask Parade', sub: 'Phi Ta Khon. The only ghosts with a dress rehearsal', tune: 'mask', snow: 0, hills: 1.5,
    sky: [0x2a7ae0, 0x7ac8f0, 0xf8f0d0], disc: [0xfffbe8, [.4, .4, -.82], .05], stars: 0, night: 0, aurora: 0, clouds: .9, fog: 0xc8e4e0, near: 46, far: 200, sun: [0xfff0c8, 3.1, [6, 9, -4]], hemi: [0xc0e4ff, 0x7a9a5a, 1.15], lamp: [0xffd890, .2], rim: [0xfff4d0, 1], amb: [0xffb0e0, 1], flakes: .4, ground: 0x5a9a4a, bed: [5, .4], wet: .04, spark: 0, vbed: [17, .3], vspark: 0,
    road: both(tar('#8a7c7a', ['#968886', '#7c6e6c', '#a09290'], '#74686a'), scraps(['#e83a4a', '#ffc82a', '#3a7ad8', '#4ab87a', '#ff6ab0', '#ffffff'], 120, 6)), verge: meadow('#5a9a48', ['#68aa50', '#4c883e', '#7ab458']),
    build(b, G, v) {
      verge(b, G, [0xc0b0a0, 0xa89888], [0xa8e070, 0x90d060], .8); for (const s of SIDES) for (let i = 0; i < 3; i++) hill(b, s * (48 + i * 9), -11 + i * 10, 17, 12 + (i % 2) * 7 + (s > 0) * 3, [0x5a9a68, 0x4a8a6a, 0x6aa870][i], -3);
      each((s, k) => {
        // everybody came. Most of them are pretending to be somebody else
        const m = few(4, 6); for (let i = 0; i < m; i++) { const q = i + v * 2 + k * 3, z = -13 + (i + .4) * 27 / m, x = s * (5.4 + (i % 3) * .8); dancer(b, x, land(x, z), z, -s * (.5 + (i % 3) * .3), 1.15 + (q % 3) * .22, q); }
        stiltHouse(b, G, s * 12.6, -8 + k * 3, s, .95, { c: [TEAK, 0xa87848][k], lit: 0xffe8b0 }); const Z = 7 - k * 2; stiltHouse(b, G, s * 13.2, Z, s, .85, { c: 0x9a6a4a, roof: [0x5a8a6a, 0xb0482c][k], lit: 0xffe8b0 }); bushTree(b, G, s * 17.5, 0, 9); banana(b, G, s * 9.4, 13 - k * 2, 4.6);
        for (const z of [-7.5, 7.5]) { b.limb(BAMBOO, [[s * 4.7, 0, z], [s * 4.8, 6, z], [s * 4.2, 9.4, z], [s * 2.6, 10.4, z]], [.09, .08, .05, .025], { n: 9, seg: 5, m: 'wood' }); for (let i = 0; i < 5; i++) slab(b, CLOTH[(i + v + k) % 7], [s * 5.05, 5.6 - i * .75, z], [.7, .7, .03], [0, 0, .1 * (i % 2 ? 1 : -1)], { m: 'cloth' }); }
      });
      for (const z of [0, 11]) flags(b, [-7, HANG + .9, z], [7, HANG + .9, z], .5, few(11, 19), CLOTH);
      if (v === 0) { gate(b, -13, 'ผีตาโขน', 0xf0b82a, 0xb8203a, { post: RED, m: 'paint', edge: 0x2a6ad0 }); each(s => khon(b, [s * 4.95, 11.2, -12.8], 0, .72, s > 0 ? 0 : 2)); }
      else if (v === 1) { // two giants, four men inside each, and one of them needs a break
        for (const e of SIDES) { const x = e * 8.6, z = -4 - e * 2; dancer(b, x, land(x, z), z, -e * .7, 3.9, e > 0 ? 1 : 2); } for (let i = 0; i < 3; i++) b.lathe(0xb8803a, [[.001, .55], [.2, .55], [.32, .1], [.36, 0], [.001, 0]].map(p => p.map(w => w * 1.2)), [5 + i * .5, land(5, 3), 3 + i * .8], N, 1, { seg: 9, m: 'gold' }); }
      else { stall(b, 6.2, 9, 1, { c: 0x8a4ac8, d: 0xffe07a, goods: [0xf0dca0, RED, 0x3a7ad8], lamp: 0 }); table(b, -6, -8, 1, PINK); for (let i = 0; i < 4; i++) khon(b, [-5 - (i % 2) * .9, .75 + land(5, 0), 1 + i * 1.1], .7, .36, i); b.cyl(0x9a5a2a, [6.3, .7, -5], .5, .5, 1.5, [0, .5, P / 2], { seg: 14, m: 'wood' }); each(e => b.cyl(CREAM, [6.3 + e * .67, .7, -5 - e * .36], .48, .48, .06, [0, .5, P / 2], { seg: 14, m: 'leather' })); napper(b, 5, 1, .8, 0xe8c890); }
    } },

  { id: 'mist', name: 'Sea of Mist', sub: 'Get up at four, they said. It was worth it', tune: 'mist', snow: 0, hills: -1.6,
    sky: [0x3a5ab8, 0xe07a9c, 0xffc890], disc: [0xfffbe0, [-.2, .1, -.97], .055], stars: .15, night: .1, aurora: 0, clouds: .3, fog: 0xd88aa8, near: 40, far: 210, sun: [0xffd0a0, 2.9, [-5, 6, -8]], hemi: [0xffe0f0, 0x8a9a8a, 1.25], lamp: [0xffb870, .9], rim: [0xffd8c0, 1.5], amb: [0xffc8a0, 1], flakes: .3, ground: 0xe8d0d8, bed: [12, .4], wet: .1, spark: 0, vbed: [17, .3], vspark: 0,
    road: earth('#a87a5c', ['#b48a68', '#986c50', '#bc9474'], '#6a9a50'), verge: meadow('#6a9e58', ['#7ab062', '#5a8c4c', '#88b86a']),
    build(b, G, v) {
      verge(b, G, [0xb8a898, 0x9a8c80], [0xa8e080, 0x88cc68], 1);
      each((s, k) => {
        // the sea is made of cloud, and the hills are islands
        for (let i = 0; i < few(9, 16); i++) { const n = few(9, 16), x = s * (19 + (i * 7.3) % 46), z = -15 + (i + .5) * 30 / n; b.sph([0xfff4f0, 0xffe4e4, 0xf4e4f4][i % 3], [x, -3.4 - (i % 3) * .3, z], [8 + (i % 4), 2.2 + (i % 3) * .5, 5.4], N, { m: 'cloud', lo: 1, jitter: 0 }); } if (!k) for (let i = 0; i < few(7, 11); i++) { const n = few(7, 11), z = -15 + (i + .5) * 30 / n; b.sph([0xfff6f2, 0xffe8e6][i % 2], [-10.6 - (i % 3) * 3.4, -1.3 - (i % 2) * .3, z], [4 + (i % 3), 1.7 + (i % 3) * .35, 3.6], N, { m: 'cloud', lo: 1, jitter: 0 }); } slab(b, 0xffe8e6, [s * 76, -3.6, 0], [110, .3, 30.02], N, { m: 'cloud', jitter: 0 }); for (let i = 0; i < 3; i++) hill(b, s * (34 + i * 13), -10 + i * 9 + k * 4, 7 + i * 3, 7 + i * 4 - k * 2, [0x5a8a78, 0x6a8aa0, 0x8a94b8][i], -4);
        // cabbages, in rows like a choir
        for (let r = 0; r < few(1 + k, 2 + k); r++) for (let i = 0; i < few(6, 9); i++) { const x = s * (5.5 + r * .95), z = -14 + (i + (r % 2) * .5) * 14 / few(6, 9) + (k ? 14 : 0), y = land(x, z, -1.6); bead(b, 0x9ad07a, [x, y + .16, z], [.34, .26, .34], N, { m: 'leaf' }); for (let j = 0; j < few(3, 5); j++) bead(b, [0x6ab068, 0x84c070][j % 2], [x + cos(j * 1.6) * .26, y + .1, z + sin(j * 1.6) * .26], [.22, .06, .2], [sin(j * 1.6) * -.5, 0, cos(j * 1.6) * .5], { m: 'leaf' }); }
        // sunflowers of the hills
        const F = k ? -14 : 1; for (let i = 0; i < few(9, 18); i++) { const x = s * (5.2 + (i * .73) % 2.6), z = F + i * 13 / few(9, 18), h = 1 + (i % 4) * .22, y = land(x, z, -1.6); b.cyl(0x5a9a4a, [x, y + h / 2, z], .025, .03, h, N, { seg: 4, m: 'leaf' }).cyl(0xffc82a, [x, y + h, z + .03], .24, .24, .04, [P / 2 - .3, 0, 0], { seg: 9, m: 'felt' }).sph(0x9a5a20, [x, y + h, z + .07], [.1, .1, .05], N, { m: 'felt', lo: 1 }); }
        const X = s * 10.4, Z = k ? 5 : -8; if (k) tent(b, X, land(X, Z, -1.6), Z, -s * .9, [0xff7a3a, 0x3aa8c8, 0xffc83a, 0x8a5ad0][(v + k * 2) % 4], 1.5); if (k) bushTree(b, G, s * 13.5, -6, 8, { y: -1.6, tint: 0xffb0d0, leaf: 0xb86a8a }); if (k) bushTree(b, G, s * 12.8, 13, 6.5, { y: -1.4 });
      });
      if (v === 0) { gate(b, -13, 'ทะเลหมอก', 0x5a7ab0, 0xffffff, { post: BAMBOO, edge: 0xffd0d8 }); }
      else if (v === 1) { // coffee with a view
        const x = 8.4, z = -3; b.box(TEAK, [x, .3, z], [4.6, .3, 6], N, { m: 'plank' }); for (const u of SIDES) for (const e of SIDES) b.cyl(DARKWOOD, [x + u * 2, 1.6, z + e * 2.7], .09, .1, 4.4, N, { seg: 6, m: 'wood' }); for (const e of SIDES) b.box(0xd8b060, [x + e * 1.35, 3.95, z], [3.1, .16, 6.8], [0, 0, -e * .42], { m: 'thatch' }); board(b, [x - 2.5, 2.7, z + 1.6], 2, .85, 'กาแฟ', 0x5a3420, 0xffe0a0, -P / 2); table(b, x, z, .9, 0xffc83a); b.bulb(WARM, [x, 2.9, z], .1, 2); napper(b, x - 1.8, z + 2, -1, 0xe8c890, 1, .45); fire(b, -7, 3, land(-7, 3, -1.6)); for (const [q, w] of [[-8.2, 4], [-5.9, 4.4], [-7.2, 1.6]]) b.cyl(0x9a6a48, [q, land(q, w, -1.6) + .2, w], .26, .28, .5, N, { seg: 8, m: 'bark' }); }
      else { flags(b, [-6.5, HANG + 1, 2], [6.5, HANG + 1, 2], .5, few(9, 17), [0xffffff, PINK, 0x6ac8e8, 0xffd23a]); for (const s of SIDES) b.cyl(BAMBOO, [s * 6.5, 4.4, 2], .08, .11, 10.6, N, { seg: 6, m: 'wood' }); for (let i = 0; i < 3; i++) { const x = -5.6 - i * .8, y = land(x, -6, -1.6); b.lathe([RED, 0x3a6ab8, 0x3a3a48][i], [[.001, 0], [.24, 0], [.28, .16], [.2, .42], [.08, .5], [.001, .5]], [x, y + .42, -6 + i], N, 1, { seg: 9, m: 'glaze' }).cyl(0x8a8078, [x, y + .2, -6 + i], .3, .34, .44, N, { seg: 8, m: 'stone' }); b.sph(0xffffff, [x, y + 1.2, -6 + i], [.12, .22, .12], N, { m: 'cloud', lo: 1, jitter: 0 }); } board(b, [5.2, 1.9, -9], 1.7, .8, 'สบาย', 0xffffff, 0x5a7ab0, -.35); b.cyl(DARKWOOD, [5.2, .8, -9.05], .05, .06, 1.8, N, { seg: 6, m: 'wood' }); pret(b, G, -14, -3, 7, 14, -1); }
    } },
];
/** A tent with its door open towards ry. */
export function tent(b, x, y, z, ry, c, k = 1) { const at = (u, v, e) => [x + (u * cos(ry) + e * sin(ry)) * k, y + v * k, z + (-u * sin(ry) + e * cos(ry)) * k]; b.sph(c, at(0, 0, 0), [1.15 * k, 1.15 * k, 1.1 * k], [0, ry, 0], { m: 'cloth', jitter: 0 }).sph(0xffe0a0, at(0, .2, .72), [.5 * k, .62 * k, .42 * k], [0, ry, 0], { glow: 1, boost: .7 }); for (const e of SIDES) b.limb(CREAM, [at(e * .85, .05, .85), at(e * .3, 1.0, .5), at(0, 1.18, 0)], [.03 * k, .035 * k, .03 * k], { n: 6, seg: 5, m: 'cloth' }); b.lights.push([...at(0, .5, 1.1), 0xffc070, 2.4 * k, .3]); }
/** Three logs and a small fire. */
export function fire(b, x, z, y = 0) { for (let i = 0; i < 4; i++) b.limb(DARKWOOD, [[x + cos(i * 1.57) * .5, y + .06, z + sin(i * 1.57) * .5], [x, y + .3, z]], [.08, .06], { n: 2, seg: 6, m: 'bark' }); b.flame([x, y + .25, z], .8, 1); b.lights.push([x, y + .5, z, 0xff9a4a, 3, .6]); }
/** A round stack of straw on a pole. */
/** He guards the rice and is afraid of birds. */
export function scarecrow(b, x, z, ry, k = 1, y = 0) { const at = (u, v, e = 0) => [x + (u * cos(ry) + e * sin(ry)) * k, y + v * k, z + (-u * sin(ry) + e * cos(ry)) * k], R = [0, ry, 0]; b.cyl(BAMBOO, at(0, .9), .05 * k, .06 * k, 1.8 * k, N, { seg: 6, m: 'wood' }).limb(BAMBOO, [at(-1, 1.5), at(1, 1.5)], [.045 * k, .045 * k], { n: 2, seg: 6, m: 'wood' }).limb(0x3a6ad0, [at(0, .7), at(0, 1.1), at(0, 1.55)], [.34 * k, .3 * k, .2 * k], { n: 5, seg: 9, m: 'cloth' }).sph(0xe8c880, at(0, 1.95), [.27 * k, .3 * k, .26 * k], N, { m: 'cloth' }); for (const e of SIDES) { b.limb(0x3a6ad0, [at(e * .15, 1.48), at(e * .5, 1.5), at(e * .85, 1.46)], [.14 * k, .15 * k, .17 * k], { n: 4, seg: 7, m: 'cloth' }); for (let i = 0; i < 4; i++) b.limb(0xe4bc5c, [at(e * .85, 1.46), at(e * (1.0 + (i % 2) * .06), 1.3 + i * .1, (i - 1.5) * .08)], [.03 * k, .012 * k], { n: 2, seg: 4, m: 'thatch' }); b.sph(INK, at(e * .1, 2.0, .24), [.035 * k, .05 * k, .02 * k], R, { m: 'glaze', lo: 1 }); } b.limb(RED, [at(-.1, 1.86, .23), at(0, 1.81, .25), at(.1, 1.86, .23)], [.012 * k, .018 * k, .012 * k], { n: 4, seg: 4, m: 'felt' }); hat(b, at(0, 2.12), .5 * k); b.limb(RED, [at(-.2, 1.66, .1), at(0, 1.6, .2), at(.2, 1.66, .1)], [.06 * k, .07 * k, .06 * k], { n: 4, seg: 5, m: 'cloth' }); }
