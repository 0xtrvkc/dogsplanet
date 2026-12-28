// The places of Land of Smiles. He runs through them in shuffled order. Each builds three stretches of road (v = 0, 1, 2), z from -15 to 15.
import { land, HANG, each, both, tar, lines, earth, meadow, paving, kerb, verge, grove } from './ground.js';
import { P, SIDES, few, N, rnd, TEAK, DARKWOOD, RED, GOLD, JADE, MARIGOLD, PINK, AQUA, CREAM, TIN, CLAY, LEAF, INK, STEEL, SODA, NEON, WARM, frame, word, neon, board, paper, string, flags, garland, sash, stiltHouse, shopHouse, spiritHouse, soda, stool, table, jar, ghostPot, cart, umbrella, pole, cables, banana, palm, bodhiLike, bushTree, bloom, napper, zebra, rooster, star5, slab, bead } from './kit.js';
import { krasue, tani, pret, longArm } from './ghosts.js';
import { TOWN } from './town.js';
import { COUNTRY } from './country.js';
import { FAR } from './far.js';
const SIGNS = ['อร่อย', 'ทอง', 'ติ่มซำ', 'หมูปิ้ง', 'เปิดดึก', 'ข้าวต้ม', 'เกาลัด', 'ก๋วยเตี๋ยว', 'ซาลาเปา'], TOWER = [['金', '行'], ['大', '吉'], ['海', '鮮'], ['茶'], ['麵'], ['福']];
export const PLACES = [
  { id: 'yaowarat', name: 'Yaowarat Nights', sub: 'Every sign shouts, every wok answers', tune: 'yaowarat', snow: 0,
    sky: [0x120a2c, 0x4a1a5a, 0xd8507a], disc: [0xffe8c0, [.3, .36, -.88], .045], stars: .25, night: .85, aurora: 0, fog: 0x5a2a5a, near: 26, far: 140, sun: [0xffb0c0, 1.5, [6, 9, -6]], hemi: [0xc088d8, 0x7a4a5a, 1.35], lamp: [0xffa060, 1.9], rim: [0xff7ac0, 1.3], amb: [0xffa050, 1], flakes: .12, ground: 0x4a4048, bed: [5, .45], wet: .75, spark: 0, vbed: [18, .4], vwet: .4, vspark: 0,
    road: both(tar('#4a4450', ['#5a5260', '#3e3a48', '#56505a'], '#36323e'), lines('#e8c24a')), verge: paving('#a08a86', '#5a4a50', .1),
    build(b, G, v) {
      kerb(b); const n = few(4, 6), w = 30 / n;
      each((s, k) => {
        for (let i = 0; i < n; i++) { const q = i + v * 2 + k * 3; shopHouse(b, s * (9.8 + (q % 3) * .25), -15 + (i + .5) * w, s, 2 + (q * 5 + k) % 3, [0xc87a6a, 0xd8b078, 0x7aa8a0, 0xc89aa8, 0x9a8ab8][q % 5], q, { w: w - .06, glow: [0xffd89a, 0xffb8a0, 0xfff0c8][q % 3] }); }
        // signs over the pavement, one behind the other as far as you can see
        for (let i = 0, m = few(4, 6); i < m; i++) { const z = -13 + (i + .3 + k * .4) * 30 / m, q = i + v * 3 + k * 2, x = s * (5.75 + (i % 2) * .35); if (i % 3 === 1) neon(b, [x, 6.4, z], 1.5, 4.2, TOWER[q % 3], q, 0, { ink: 0xffe88a }); else { neon(b, [x + s * .2, 4.5, z], 2.5, 1.15, SIGNS[q % 9], q); if (i % 3 === 2 || !few(0, 1)) neon(b, [x + s * .35, 5.8 + (i % 2) * .15, z], 2.1, 1, SIGNS[(q + 4) % 9], q + 2); if (i % 3 === 0) neon(b, [x + s * .3, 7.25, z], 1.5, 1.5, TOWER[3 + q % 3], q + 1, 0, { ink: 0xffd23a }); } }
        // dinner
        cart(b, s * 5.6, -9.5 + k * 8, -s * P / 2, [RED, 0x2a7ad0, JADE][(v + k) % 3], v + k); table(b, s * 5.75, 4.6 - k * 3, .9, [0x4aa8d8, 0xe85a6a, 0x5ac07a][(v + k * 2) % 3]); wokStand(b, s * 5.7, -3.4 + k * 14, s, (v + k) % 2); if (k === v % 2) napper(b, s * 5.2, 12.4, s * 1.2, 0xc8945a);
        paper(b, [s * 6.6, 3.1, 1.6 - k * 5], .26); paper(b, [s * 6.6, 3.1, 7.5 - k * 9], .26); if (k) { pole(b, 5.2, 9.6, 8); cables(b, 5.2, 7.9); }
        for (let i = 0; i < few(2, 4); i++) { const z = -12 + i * few(14, 8), H = 15 + b.r() * 13, X = s * (24 + b.r() * 10); slab(b, [0x3a2a4a, 0x2e2a50][i % 2], [X, H / 2, z], [8, H, 7], N, { m: 'stucco' }); for (let q = 0; q < few(8, 18); q++) b.box([0xffd890, 0xffb0a0, 0xa0d8ff][q % 3], [X - s * 4.03, 4 + (q * 2.7) % (H - 5), z - 2.6 + (q * 1.7) % 5.4], [.06, .8, .7], N, { glow: 1, boost: .7 }); }
      });
      if (v === 0) { // the arch at the beginning of the street
        each(s => b.cyl(RED, [s * 5.15, 5, -11], .3, .36, 10, N, { seg: 14, m: 'glaze' }).tor(GOLD, [s * 5.15, 1, -11], .4, .1, [P / 2, 0, 0], { seg: 14, m: 'gold' }).tor(GOLD, [s * 5.15, 8, -11], .38, .1, [P / 2, 0, 0], { seg: 14, m: 'gold' })); neon(b, [0, HANG + 1.35, -11], 8.6, 2.3, 'เยาวราช', 0, 0, { ink: 0xffe07a }); b.box(JADE, [0, HANG + 2.75, -11], [11.6, .24, 1.9], N, { m: 'pavers' }).box(GOLD, [0, HANG + 2.55, -11], [10.9, .18, 1.4], N, { m: 'gold' }).box(JADE, [0, HANG + 3.3, -11], [8, .22, 1.4], N, { m: 'pavers' }).box(RED, [0, HANG + 3.05, -11], [7, .4, .9], N, { m: 'paint' }); each(s => { b.limb(JADE, [[s * 5.4, HANG + 2.8, -11], [s * 6.1, HANG + 2.95, -11], [s * 6.6, HANG + 3.6, -11]], [.2, .16, .03], { n: 6, seg: 7, m: 'glaze' }).limb(JADE, [[s * 3.8, HANG + 3.35, -11], [s * 4.4, HANG + 3.5, -11], [s * 4.8, HANG + 4.05, -11]], [.16, .13, .03], { n: 6, seg: 7, m: 'glaze' }); }); b.sph(0xffc83a, [0, HANG + 3.9, -11], .42, N, { glow: 1, boost: 1.3 }); string(b, [-7, HANG + 1.8, 5], [7, HANG + 1.8, 5], .5, few(5, 7));
      } else for (const z of v === 1 ? [-9, 0, 9] : [-5, 8]) string(b, [-7, HANG + 1.9, z], [7, HANG + 1.9, z], .55, few(5, 7), .3, v === 1 ? undefined : [0xff3a2a, 0xffb03a]);
      if (v === 2) { neon(b, [0, HANG + 2, -12], 4.2, 1.7, 'อร่อย', 2, 0, { ink: 0xff6a9a }); each(s => b.tube(INK, [[s * 2.1, HANG + 2.4, -12], [s * 7.4, HANG + 3.2, -12]], .03, { n: 3, seg: 4, m: 'iron' })); }
    } },

  { id: 'banphi', name: 'Ban Phi', sub: 'Ghost village. Everybody floats, everybody waves', tune: 'banphi', snow: 0, hills: 1,
    sky: [0x08182c, 0x17505c, 0x7ac0a4], disc: [0xf4ffe0, [-.3, .3, -.9], .13], stars: .9, night: .9, aurora: 0, fog: 0x3a7a78, near: 20, far: 120, sun: [0xb8f0e0, 2.1, [-6, 9, -7]], hemi: [0x8ac8d0, 0x4a6a50, 1.3], lamp: [0x9affd0, .9], rim: [0xa0ffe0, 1.4], amb: [0xc8ff7a, 1], flakes: .3, ground: 0x4a6a48, bed: [12, .4], wet: .2, spark: 0, vbed: [17, .3], vspark: 0,
    road: earth('#8a7a62', ['#9a8a70', '#76684f', '#a09070', '#6a604a'], '#5a7048'), verge: meadow('#4f6e48', ['#5c7c50', '#40603e', '#6a8454']),
    build(b, G, v) {
      verge(b, G, [0x8a8a7a, 0x74786a], [0x8ad0a0, 0x70b890]); grove(b, G, 19, 40, few(3, 6), { tint: 0x6ab090, leaf: 0x2f6a58, palm: 0x7ac0a0 }); const T = [0x7ac890, 0x68b880, 0x8ad8a0];
      each((s, k) => {
        const o = (v + k) % 3; if (o !== 2 || (v === 2 && k === 0)) stiltHouse(b, G, s * 11, -7 + k * 3, s, .95, { c: [TEAK, 0x6e4a3a][k], lit: [0xffc070, 0x9affc8][o] ?? 0xffa0c0, roof: [0x7a4a40, 0x5a5a4a][o] ?? 0x6a3a3a, trim: [JADE, 0x8a5a9a][o] ?? 0x3a6a9a }); else bodhiLike(b, G, s * 10.5, -7, .95, 5, { leaf: 0x2a5a48, tint: 0x70b890 });
        banana(b, G, s * 7.3, 5.5 - k * 3, 4.4, { tint: T[(v + k) % 3] }); banana(b, G, s * 9.6, 11 - k * 2, 5.2, { tint: T[(v + k + 1) % 3], fruit: 0 }); banana(b, G, s * 8.2, -14 + k * 2, 4.8, { tint: T[2], fruit: 0 }); if (few(0, 1)) banana(b, G, s * 14.5, 4, 5.4, { tint: T[k], fruit: 0 });
        for (let i = 0; i < few(3, 5); i++) ghostPot(b, s * (5.3 + (i % 2) * .55), land(5.4, 0), -3.5 + k * 11 + i * .75, .62 + (i % 3) * .16, [CLAY, 0x9a5038, 0xc87848][i % 3], i % 2 === 0); jar(b, s * 7.6, -2.6 + k * 4, 1.25, 0x5a3a30); jar(b, s * 7.9, -1.3 + k * 4, 1.05, 0x6a4030);
        for (const z of [-10 + k * 3, 1.5 + k * 9]) { b.cyl(0xc8a85a, [s * 5, 1.2, z], .04, .05, 2.5, [0, 0, s * .06], { seg: 6, m: 'wood' }); paper(b, [s * 5.05, 2.9, z], .2, 0x8affc8); }
      });
      if (v === 0) { // the aunties have dinner together. Nobody asks where it goes
        table(b, 7.2, -1.6, 1.15, 0x8a5ac0); krasue(b, [6.35, 2.15, -1.9], 1.1, .3, { bun: PINK }); krasue(b, [8.0, 2.35, -2.3], -.4, .3, { bun: 0xffd23a, glow: 0xff7a3a }); krasue(b, [7.4, 2.7, -.6], .3, .27, { bun: 0x8ad0ff, glow: 0xff5a8a }); each(s => b.cyl(DARKWOOD, [s * 4.9, 4.9, -12.5], .17, .2, 10.4, N, { seg: 8, m: 'wood' })); board(b, [0, HANG + 1.2, -12.4], 5.6, 1.7, 'บ้านผี', 0x4a3428, 0xc8ffd8, 0, 'plank'); b.box(DARKWOOD, [0, HANG + 2.25, -12.5], [10.8, .2, .3], N, { m: 'wood' }); each(s => ghostPot(b, s * 4.9, 10.1, -12.5, .7)); garland(b, [[-2.8, HANG + .3, -12.25], [0, HANG - .0, -12.2], [2.8, HANG + .3, -12.25]], .1, few(12, 20));
      } else if (v === 1) { pret(b, G, 15.5, land(15.5, -4) - .1, -4, 15, 1); tani(b, -6.1, .35, 1.2, .75, 1.35); sash(b, -6.4, 1.7, 2.5, .24); string(b, [-7, HANG + .9, -8], [7, HANG + .9, -8], .5, few(5, 7), .2, [0x8affc8, 0xffd890]);
      } else { // she dropped a lime, and downstairs is so far away
        longArm(b, [[-9, 3.3, -5.5], [-7.4, 3.9, -5.3], [-5.9, 2.5, -4.6], [-5.4, .75, -3.9]], .15); for (let i = 0; i < 4; i++) b.sph(0x9ad83a, [-5.2 - i * .24, land(5.2, 0) + .08, -3.4 + (i % 2) * .4], .1, N, { m: 'glaze', lo: 1 }); krasue(b, [6.3, 3.3, -4], .4, .34, { bun: 0xffa0d0 }); spiritHouse(b, 6, 9.6, 1, 1.1); string(b, [-7, HANG + .9, 4], [7, HANG + .9, 4], .5, few(5, 7), .2, [0xffd890, 0x8affc8]); board(b, [-5.4, 1.9, 9], 1.7, .8, 'ระวังผี', 0xffd23a, INK, .35); b.cyl(DARKWOOD, [-5.4, .8, 8.95], .05, .06, 1.7, N, { seg: 6, m: 'wood' }); }
    } },

  { id: 'zebra', name: 'Zebra Bend', sub: 'The luckiest corner in the country', tune: 'zebra', snow: 0, hills: 1.2,
    sky: [0x1f7fd0, 0x6ac4e0, 0xffe0a0], disc: [0xfffbe0, [.38, .3, -.87], .06], stars: 0, night: 0, aurora: 0, clouds: .7, fog: 0xd8dcb0, near: 55, far: 230, sun: [0xffe4a0, 3.1, [6, 9, -5]], hemi: [0xa8d4ff, 0x8a8a50, 1.05], lamp: [0xffd080, .2], rim: [0xfff0c0, 1], amb: [0xffd03a, 1], rainbow: .55, flakes: .3, ground: 0x5f8f3c, bed: [5, .4], wet: .02, spark: 0, vbed: [17, .3], vspark: 0,
    road: both(tar('#66626a', ['#716d76', '#5c5862', '#78747a'], '#524e58'), lines('#f4f0e4')), verge: meadow('#6a9242', ['#78a24a', '#5c843a', '#8a9c50', '#928a4c']),
    build(b, G, v) {
      verge(b, G, [0xc8b8a0, 0xb0a090], [0xb8e070, 0xa0d060], .8); grove(b, G, 20, 46, few(3, 6), {}); const WISH = [undefined, [0xff6a9a, 0xffa0c0], [0xffffff, 0xffe08a]];
      each((s, k) => {
        // the rail that has saved a thousand bumpers
        b.box(STEEL, [s * 4.35, .62, k ? 6 : -6], [.07, .3, few(17, 17)], N, { m: 'steel' }); for (let i = 0; i < few(5, 8); i++) slab(b, 0x9a9aa0, [s * 4.45, .35, (k ? 6 : -6) - 8 + i * 16 / few(4, 7)], [.12, .75, .12], N, { m: 'steel' });
        for (let i = 0; i < 2; i++) { const z = -9 + k * 5 + i * 13; board(b, [s * 4.95, 2, z], 1.05, 1.05, s < 0 ? '!' : '!', 0xffc82a, INK, 0); b.cyl(0x8a8a90, [s * 4.95, .8, z - .06], .05, .05, 1.7, N, { seg: 6, m: 'steel' }); }
        // the herd. Every one of them is a thank you
        const m = few(5, 7); for (let i = 0; i < m; i++) { const r = i % 3, z = -13.4 + k * 2 + (i + .5) * 26 / m, h = [1.5, 2.3, 1.15][(i + v) % 3], x = s * (6.1 + r * 1.35 + b.r() * .4); zebra(b, x, z, -s * (1.1 + b.r() * .7), h, { y: land(x, z) - .04, c: i === v + 2 ? 0xffb0c8 : undefined, d: i === v + 2 ? 0xc8386a : undefined, w2: WISH[i % 3], wreath: few(i % 2, 1) }); }
        bloom(b, s * 5.3, 11.5 - k * 21, few(7, 14), 1.3); bushTree(b, G, s * (14 + k), 9 - k * 6, 6.5); bushTree(b, G, s * 15.5, -9 + k * 4, 7.2, { tint: 0xff9ad0, leaf: 0x8a3a5c, n: few(14, 34) }); palm(b, G, s * 12.4, 1 + k * 3, 7.6);
      });
      if (v === 0) { // two of them grew, because the wishes were big
        zebra(b, -8.8, -9.6, .55, 6.6, {}); zebra(b, 8.8, -9.6, -.55, 6.6, { w2: [0xff6a9a, 0xffe08a] }); each(s => { b.cyl(0x9a9aa0, [s * 4.75, 5, -13], .12, .15, 10.2, N, { seg: 8, m: 'steel' }); }); b.box(0x1a7a4a, [0, HANG + 1.1, -13], [8, 1.7, .14], N, { m: 'paint' }).box(0xf4f4f0, [0, HANG + 1.1, -12.95], [7.8, 1.5, .1], N, { m: 'paint' }).box(0x1a7a4a, [0, HANG + 1.1, -12.92], [7.66, 1.36, .1], N, { m: 'paint' }); word(b, [0, HANG + 1.1, -12.85], 'โค้งม้าลาย', 6.4, 0xffffff, 0, { h: 1.25, boost: .95 }); b.box(0x9a9aa0, [0, HANG + 2.05, -13.1], [9.6, .16, .16], N, { m: 'steel' });
      } else if (v === 1) { // the tree that hears everything
        bodhiLike(b, G, -10.6, -3.5, 1.35, 6.2, { tint: 0x9ad868 }); for (let i = 0; i < 3; i++) spiritHouse(b, 6.1 + (i % 2) * 1.5, -6 + i * 3.3, 1, 1.05 + (i === 1) * .4, [CREAM, 0xf0b0c0, 0xb0d8d0][i]); for (let r = 0; r < few(2, 3); r++) for (let i = 0; i < few(5, 9); i++) soda(b, 5.1 + r * .24, land(5.3, 0), -7.6 + i * .3, .42); for (let i = 0; i < few(4, 7); i++) rooster(b, -5.4 - (i % 2) * .8, land(5.6, 0), 3.6 + i * .8, 1.3, 1 + (i % 3) * .2, [0xc8481c, 0xe8a02a, 0x7a3a2a][i % 3]); flags(b, [-8, HANG + 1, 5], [8, HANG + 1, 5], .6, few(11, 19));
      } else { // lucky numbers, and a queue at the crossing
        each((s, k) => lottery(b, s * 6, 7.6 - k * 13, s)); for (let i = 0; i < 6; i++) b.box(0xf4f0e8, [-3.1 + i * 1.24, .012, -9], [.62, .012, 2.6], N, { m: 'paint' }); for (const [x, h] of [[-4.95, 1.9], [-6.3, 1.7], [-7.5, 1.5]]) zebra(b, x, -9, P / 2, h, { y: land(x, -9) - .03 }); napper(b, 5, -9.6, .5, 0xe0c090); flags(b, [-8, HANG + 1, -3], [8, HANG + 1, -3], .6, few(11, 19)); board(b, [5.7, 3.3, -13], 2.8, 1.3, 'โชคดี', PINK, 0xffffff, -.25); b.cyl(STEEL, [5.7, 1.6, -13.05], .07, .07, 3.4, N, { seg: 6, m: 'steel' }); }
    } },
  ...TOWN, ...COUNTRY, ...FAR,
];
/** A wok on a roaring fire, and everything that goes into it. */
export function wokStand(b, x, z, s, i = 0) { b.box(STEEL, [x, .45, z], [1, .9, 1.7], N, { m: 'steel' }); for (const e of SIDES) b.lathe(0x3a3a42, [[.001, 0], [.2, .03], [.38, .2], [.42, .28], [.38, .27], [.001, .1]], [x, 1.02, z + e * .45], N, 1, { seg: 12, m: 'iron' }).limb(DARKWOOD, [[x - s * .36, 1.26, z + e * .45], [x - s * .78, 1.42, z + e * .5]], [.03, .035], { n: 2, seg: 6, m: 'wood' }); b.flame([x, 1.1, z + (i ? .45 : -.45)], .85, .95); for (let k = 0; k < 7; k++) b.sph([0xff8a5a, 0x8ac84a, 0xfff0d0][k % 3], [x + Math.cos(k * 2.4) * .2, 1.24, z + (i ? -.45 : .45) + Math.sin(k * 2.4) * .2], .07, N, { m: 'glaze', lo: 1 }); b.box(RED, [x + s * .3, 2.6, z], [1.5, .06, 2.1], [0, 0, s * .12], { m: 'cloth' }); for (const e of SIDES) b.cyl(STEEL, [x + s * .5, 1.7, z + e * .9], .03, .03, 1.9, N, { seg: 5, m: 'steel' }); b.lights.push([x, 1.5, z, 0xff9a4a, 3.4, .5]); }
/** A folding tray of lottery tickets under an umbrella. Everybody knows somebody who knows the number. */
export function lottery(b, x, z, s) { const f = -s; b.box(TEAK, [x, .4, z], [.9, .8, 2.2], N, { m: 'plank' }); for (const t of [0, 1]) for (let i = 0; i < few(4, 6); i++) for (let r = 0; r < few(2, 3); r++) b.box([0xffd0dc, 0xc8e8ff, 0xfff0b0][(i + r) % 3], [x + f * (.1 + r * .22), .86 + r * -.0 + (2 - r) * .12, z - .9 + (i + .5) * 1.8 / few(4, 6)], [.2, .02, .26], [0, 0, f * -.5], { m: 'paint' }); umbrella(b, x + s * .2, z, 1.7, 3, [PINK, 0x3a8ad8][s > 0 ? 1 : 0]); board(b, [x + f * .5, 1.75, z - 1.25], 1.5, .6, 'เลขเด็ด', 0xffe03a, RED, f * .5); word(b, [x + f * .47, .45, z], '555', 1, 0xffffff, f * P / 2, { h: .5 }); }
