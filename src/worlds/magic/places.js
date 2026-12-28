// The places of Magic World. He runs through them in shuffled order. Each builds three stretches of road (v = 0, 1, 2), z from -15 to 15.
import * as THREE from 'three';
import { PHONE } from '../../builder.js';
import { land } from '../../land.js';
import { blot, fill, HANG } from '../../parts.js';
import { P, SIDES, STONE, PALE, SLATE, COPPER, TEAL, LILAC, CREAM, ORANGE, NIGHT, ROSE, MINT, GOLD, MOSS, BARK, TIMBER, GLOW, SEEDS, WARMS, WILD, rnd, pick, star5, pane, hatRoof, tower, banner, lantern, rope, lamp, shroom, oldTree, pot, potHouse, book, runestone, bell, founder, wares } from './kit.js';
const few = (a, b) => PHONE ? a : b, each = f => SIDES.forEach((s, k) => f(s, k));

// ---------- ground pictures ----------
/** Worn stones, no two the same. */
const stones = (base, line, vary, w = 58, h = 40, round = 13) => c => { fill(c, 512, 512, line); const nx = Math.round(512 / w), ny = Math.round(512 / h); w = 512 / nx; h = 512 / ny; for (let y = 0; y < ny; y++) for (let x = -1; x <= nx; x++) { const R = Math.random; c.fillStyle = '#' + new THREE.Color(base).offsetHSL((R() - .5) * .04, 0, (R() - .5) * vary).getHexString(); c.beginPath(); c.roundRect(x * w + (y % 2) * w / 2 + 2.5, y * h + 2.5, w - 5, h - 5, round); c.fill(); } };
/** Moss creeping in from both edges. */
const creep = (cols, k = 1) => c => { for (let i = 0; i < 46; i++) { const s = i % 2, x = (s ? 512 : 0) + (s ? -1 : 1) * Math.random() ** 2 * 120, y = Math.random() * 512, r = 14 + Math.random() * 34; for (const dy of [-512, 0, 512]) { const g = c.createRadialGradient(x, y + dy, 0, x, y + dy, r); g.addColorStop(0, cols[i % cols.length]); g.addColorStop(1, cols[i % cols.length] + '00'); c.globalAlpha = .85 * k; c.fillStyle = g; c.fillRect(x - r, y + dy - r, r * 2, r * 2); } } c.globalAlpha = 1; };
const both = (...f) => c => f.forEach(g => g(c));
const meadow = (a, cols, n = 70) => c => { fill(c, 512, 512, a); blot(c, 512, 512, cols, n, 24, 110, .7); };
/** The shell of the great tortoise: six-sided plates with rings in them. */
const shell = (a, line, ring) => c => { fill(c, 512, 512, line); const W = 256, H = 256; for (let j = -1; j < 3; j++) for (let i = -1; i < 3; i++) { const x = i * W + (j & 1) * W / 2, y = j * H * 1 + 40; for (let k = 0; k < 5; k++) { const r = 142 - k * 27; c.fillStyle = k % 2 ? ring : a; c.beginPath(); for (let q = 0; q < 6; q++) { const t = q * P / 3 + P / 6; c.lineTo(x + Math.cos(t) * r * 1.02, y + Math.sin(t) * r * 1.18); } c.fill(); } } blot(c, 512, 512, ['#7f9a5c', '#5d7a48', '#a8a078'], 34, 20, 80, .6); };

// ---------- things that stand beside the road ----------
/** A low mossy edge all along both sides, so that the road has a clear end. */
function edge(b, c, m, k = 1) { const n = few(8, 14); each(s => { for (let i = 0; i < n; i++) b.sph(c, [s * (4.3 + b.r() * .25), -.06, -15 + (i + .5) * 30 / n], [.5 + b.r() * .2, (.24 + b.r() * .16) * k, 1.5 + b.r() * .6], [0, (b.r() - .5) * .3, 0], { m, jitter: .14, lo: PHONE }); }); }
/** Rounded green trees far away. */
function woods(b, x0, x1, n, c, h0, h1) { each(s => { for (let i = 0; i < n; i++) { const x = s * rnd(b, x0, x1), z = -15 + (i + b.r()) * 30 / n, h = rnd(b, h0, h1), y = land(x, z) - .3; b.sph(c[i % c.length], [x, y + h * .5, z], [h * .42, h * .58, h * .42], [0, i, 0], { m: 'leaf', lo: 1, jitter: .25 }); } }); }
/** The castle far away on the hill, all towers. */
function castle(b, x, z, k) { const y = land(x, z) - 1; for (const [u, w, r, h, t] of [[0, 0, 2.3, 15, 'hat'], [-4, 1.6, 1.7, 11, 'hat'], [4.2, -1, 1.8, 12.5, 'hat'], [-7.4, -.6, 1.4, 8, 'wall'], [7.6, 1.2, 1.4, 8.6, 'hat'], [1.8, 3, 1.2, 9.5, 'hat']].slice(0, few(5, 6))) tower(b, x + w * k, z + u * k, r * k, h * k, { y, top: t, win: few(2, 3), roof: [SLATE, TEAL, 0x5a4a80][Math.abs(Math.round(u)) % 3], s: Math.sign(x) }); b.box(STONE, [x, y + 3 * k, z], [2 * k, 6 * k, 14 * k], [0, 0, 0], { m: 'brick' }); for (let i = 0; i < 5; i++) pane(b, [x - Math.sign(x) * 1.03 * k, y + 3.6 * k, z + (i - 2) * 2.3 * k], .6 * k, 1.1 * k, -Math.sign(x) * P / 2); }

export const PLACES = [
  { id: 'gate', name: 'Tortoise Gate', sub: 'The castle is on the tortoise. Please do not run on the head', tune: 'gate', snow: 0, hills: 1.3,
    sky: [0x2c5a92, 0xc894a8, 0xffd29a], disc: [0xfff0c0, [-.36, .14, -.92], .07], stars: .8, night: .12, aurora: 0, fog: 0xdcab9c, near: 34, far: 180, sun: [0xffd49a, 3, [-7, 8, -6]], hemi: [0xc6c0ee, 0x7e8a6c, 1.15], lamp: [0xffc070, .7], rim: [0xffe0b8, 1.1], amb: [0xffe9a8, 1], flakes: .28, ground: 0x8a9468, bed: [18, .4], wet: .04, spark: 0, vbed: [14, .3], vspark: 0,
    road: both(stones('#b0a093', '#74685e', .1, 64, 43, 14), creep(['#7c9058', '#90a266'])), verge: shell('#8f8a62', '#5b5a40', '#9f9a70'),
    build(b, G, v) {
      edge(b, MOSS, 'leaf');
      // plates of the shell stand up like hills
      each((s, k) => { for (let i = 0; i < few(3, 4); i++) { const x = s * (13 + (i % 2) * 7 + b.r() * 2), z = -12 + i * few(12, 8), r = 4.4 + b.r() * 1.6; for (let q = 0; q < 3; q++) b.cyl([0x8d8558, 0x746f48, 0x9a9466][(q + i) % 3], [x, .3 + q * .75, z], r * (.8 - q * .23), r * (1 - q * .23), .8, [0, q * .1, s * .08], { seg: 6, m: 'rock', flat: 1 }); G.tuft('grass', x - s * r * .7, z + 1, 1, 1.2, 0xa8d070, .7); } });
      each((s, k) => {
        const o = (v + k) % 3; b.box(STONE, [s * 8.2, 1.7, 0], [1.1, 3.6, 30], [0, 0, 0], { m: 'brick' }); for (let i = 0; i < few(8, 14); i++) b.box(PALE, [s * 8.2, 3.75, -14 + i * 30 / few(8, 14)], [1.3, .7, 1.1], [0, 0, 0], { m: 'stone' });
        tower(b, s * 8.4, -8 + k * 3, 1.55, 6.6, { roof: [SLATE, TEAL, 0x6a4a78][o] }); if (o !== 1) tower(b, s * 9, 8 - k * 2, 1.2, 4.8, { roof: COPPER, top: o ? 'wall' : 'hat' });
        banner(b, [s * 7.58, 3.3, 1.5 + k], 1.15, 2.5, v + k * 2, -s * P / 2); banner(b, [s * 7.58, 3.3, 12 - k], 1.15, 2.5, v + k * 2 + 1, -s * P / 2);
        founder(b, s * 5.9, .9, -2.6 + k * 7.4, .92, (v * 2 + k) % 4, -s * 1.1); b.box(PALE, [s * 5.9, .45, -2.7 + k * 7.4], [1.3, .95, 1.5], [0, 0, 0], { m: 'stone' }); lamp(b, s * 5.3, 9 - k * 15, s); G.tuft('grass', s * 5.4, -11, .7, .9, 0xa8d070); G.tuft('grass', s * 5.2, 6 - k * 3, .6, .8, 0xc0dc80);
      });
      if (v === 0) { // the gate: two towers and an arch high over the road
        each(s => tower(b, s * 5.75, -12.4, 1.15, 9.2, { roof: TEAL, win: 3 })); b.tor(STONE, [0, HANG + .2, -12.4], 4.9, .62, [0, 0, 0], { seg: few(14, 22), arc: P, m: 'brick' }); bell(b, [0, HANG + 2.6, -12.4], 1.1); star5(b, [0, HANG + 5.8, -12.2], .7, .2, 0xffd860, [0, 0, 0], { glow: 1, boost: 1.3 }); castle(b, -46, 4, 1.5);
      } else if (v === 1) { // his head looks over the wall, very slowly
        const H = 0x7e8a5e, x = 17, z = -2; b.limb(H, [[x + 7, -1, z - 4], [x + 3.5, 5, z - 1.5], [x + .8, 7.8, z + .8], [x - 1.2, 8.3, z + 2.2]], [2.7, 2.2, 1.9, 1.7], { n: 12, seg: few(9, 14), m: 'rock' }).sph(H, [x - 2.4, 8.2, z + 3], [2.6, 1.95, 2.1], [0, .7, 0], { m: 'rock' }).sph(0x959f70, [x - 4, 7.7, z + 4.1], [1.5, 1.25, 1.35], [0, .7, 0], { m: 'rock' });
        for (const [u, w] of [[-3.8, 2.1], [-1.7, 4.75]]) b.sph(CREAM, [x + u, 8.95, z + w], .46, [0, 0, 0], { m: 'glaze' }).sph(0x2a2018, [x + u - .24, 8.95, z + w + .22], .27, [0, 0, 0], { m: 'glaze', lo: 1 }).sph(0x6e7a50, [x + u + .03, 9.22, z + w - .03], [.52, .3, .52], [0, 0, 0], { m: 'rock', lo: 1 }); b.limb(0x4f5538, [[x - 4.3, 7.2, z + 2.9], [x - 5.25, 7.05, z + 4.8], [x - 3.4, 7.2, z + 5.4]], [.06, .1, .06], { n: 8, seg: 6, m: 'wood' });
        b.sph(MOSS, [x - 1.8, 10, z + 2.6], [1.5, .4, 1.3], [0, 0, 0], { m: 'leaf' }); G.tuft('grass', x - 1.8, z + 2.6, 1.2, 1.6, 0xb0d878, 10.2); rope(b, [-5.4, HANG + .7, 6], [5.4, HANG + .7, 6], .5, 5, .2);
      } else { castle(b, 42, -4, 1.3); rope(b, [-7.8, HANG + .5, -5], [7.8, HANG + .5, -5], .4, 5, .2); }
      woods(b, 30, 64, few(3, 6), [0x6a8a4c, 0x7c9a54, 0x56784a], 4, 8);
    } },

  { id: 'kettlebury', name: 'Kettlebury', sub: 'A village of teapots. Knock, and somebody pours', tune: 'kettle', snow: 0,
    sky: [0x232452, 0x7a4a86, 0xf0966a], disc: [0xffe2a8, [.4, .2, -.89], .06], stars: .5, night: .55, aurora: 0, fog: 0x9a6684, near: 28, far: 150, sun: [0xffc48a, 2.5, [7, 8, -7]], hemi: [0xb0a4ec, 0x86607a, 1.35], lamp: [0xffb060, 1.5], rim: [0xffc89a, 1.1], amb: [0xffd58a, 1], flakes: .2, ground: 0x6a6a5a, bed: [18, .42], wet: .16, spark: 0, vbed: [17, .3], vspark: 0,
    road: both(stones('#94788a', '#5a4658', .11, 47, 34, 15), creep(['#7a8458', '#8c7a5c'], .7)), verge: meadow('#6f7a52', ['#7f8c58', '#5c6a4a', '#8c8458', '#a08a60']),
    build(b, G, v) {
      edge(b, 0x6c7c4a, 'leaf', .8); const C = [[0x3f8f96, 0xd8685a, 0xf0c060], [0xe8dcc8, 0x5a6ab4, 0xc8784a], [0x9a72b8, 0x78a868, 0xe08a9c]][v];
      each((s, k) => {
        potHouse(b, s * 9.6, -9.5 + k, s, 5.6, C[k], { dir: k ? -1 : 1, door: [COPPER, NIGHT, ORANGE][v] }); potHouse(b, s * 9.2, .4 + k * .5, s, 4.7, C[(k + 1) % 3], { dir: k ? 1 : -1, door: TEAL });
        if ((v + k) % 2) { // a stall under a big striped umbrella
          const x = s * 6.9, z = 9.2; b.cyl(TIMBER, [x, 1.4, z], .07, .09, 2.9, [0, 0, 0], { seg: 7, m: 'wood' }).box(0x9c6e44, [x - s * .3, .5, z], [.9, 1, 2.9], [0, 0, 0], { m: 'plank' }).box(0xb98a54, [x - s * .3, 1.03, z], [1.15, .08, 3.1], [0, 0, 0], { m: 'plank' }); for (let i = 0; i < 8; i++) { const g = new THREE.ConeGeometry(2, .95, few(2, 4), 1, true, i * P / 4, P / 4); b.add(g, i % 2 ? CREAM : C[k], [x, 3.1, z], [0, 0, 0], 1, { m: 'cloth', jitter: 0 }).add(g, i % 2 ? CREAM : C[k], [x, 3.08, z], [0, 0, 0], [.99, .97, .99], { m: 'cloth', jitter: 0 }); } b.sph(GOLD, [x, 3.62, z], .1, [0, 0, 0], { lo: 1 }); for (let i = 0; i < few(7, 11); i++) wares(b, x - s * (.05 + (i % 2) * .42), 1.07, z - 1.3 + i * 2.6 / few(7, 11), i + v); lantern(b, [x - s * .5, 2.62, z], .17);
        } else potHouse(b, s * 9.4, 10, s, 4.9, C[2], { dir: k ? -1 : 1, door: ROSE });
        lamp(b, s * 5.25, -5 + k * 9, s); b.cyl(0x9a6a3c, [s * 5.6, .42, 5.2 - k * 9.6], .4, .34, .84, [0, 0, 0], { seg: 11, m: 'plank' }).tor(COPPER, [s * 5.6, .6, 5.2 - k * 9.6], .4, .03, [P / 2, 0, 0], { seg: 12, m: 'brass' }); for (let i = 0; i < 3; i++) b.sph([0xe85a4a, 0xf0b040, 0x8ac060][i], [s * 5.6 + Math.cos(i * 2.1) * .17, .92, 5.2 - k * 9.6 + Math.sin(i * 2.1) * .17], .17, [0, 0, 0], { lo: 1, m: 'glaze' });
        // cups and saucers as flower pots
        const z = -13.4 + k * 26.4; b.cyl(CREAM, [s * 5.5, .07, z], .66, .5, .08, [0, 0, 0], { seg: 14, m: 'glaze' }).lathe(C[k], [[.001, .06], [.24, .06], [.42, .34], [.47, .62], [.43, .62], [.001, .5]], [s * 5.5, .05, z], [0, 0, 0], 1, { seg: 14, m: 'glaze' }).tor(C[k], [s * 5.5, .4, z + .5], .14, .035, [0, P / 2, 0], { seg: 10, m: 'glaze' }); for (let i = 0; i < 5; i++) G.card('flower', [s * 5.5 + Math.cos(i * 1.3) * .24, .82 + (i % 2) * .12, z + Math.sin(i * 1.3) * .24], .4, [-.5, -s * 1.1, i], [0xffe0a0, 0xffffff, 0xffb0d0][i % 3]);
        G.tuft('grass', s * 5.3, -7.6 + k * 4, .5, .8, 0xb0c878).tuft('grass', s * 6.2, 12.6 - k * 3, .6, .8, 0xc8c880);
      });
      if (v === 0) { each(s => b.limb(0x3a3450, [[s * 5.3, 0, -12], [s * 5.4, 5, -12], [s * 4.6, 8.5, -12], [s * 1.6, HANG + 2.1, -12], [0, HANG + 2.2, -12]], [.17, .13, .11, .09, .08], { n: few(12, 18), seg: 7, m: 'iron' })); pot(b, 0, HANG + .15, -12, 1.7, COPPER, { m: 'brass' }); b.lights.push([0, HANG + 1, -11.4, 0xffc060, 3.4, .3]); }
      rope(b, [-5.6, HANG + .7, 1], [5.6, HANG + .7, 1], .4, few(5, 7), .19); rope(b, [-5.6, HANG + .9, 11], [5.6, HANG + .9, 11], .4, few(5, 7), .19, [0xffc060, 0xff9a80, 0xffe0a0]); for (const s of SIDES) for (const z of [1, 11]) b.limb(TIMBER, [[s * 5.7, 0, z], [s * 5.9, 4.5, z], [s * 5.6, HANG + .9, z]], [.1, .08, .06], { n: 6, seg: 6, m: 'wood' });
      woods(b, 24, 58, few(4, 8), [0x4a5a48, 0x5c5a50, 0x6a5a68], 5, 10);
    } },

  { id: 'whisperwood', name: 'Whisperwood', sub: 'The trees are talking about you. Only nice things', tune: 'whisper', snow: 0,
    sky: [0x06122c, 0x14405a, 0x2f7a78], disc: [0xe6f4ff, [.34, .42, -.84], .05], stars: .15, night: 1, aurora: .15, clouds: .2, fog: 0x1f5058, near: 16, far: 100, sun: [0xb4dcff, 2.3, [6, 11, -5]], hemi: [0x86c8dc, 0x3a5058, 1.55], lamp: [0x7affd8, .75], rim: [0x9affe0, 1.7], amb: [0x9affdc, 1], flakes: .5, ground: 0x2c4a40, bed: [16, .32], wet: .22, spark: 0, vbed: [16, .3], vwet: .1, vspark: 0,
    road: both(meadow('#6d6a62', ['#7c7668', '#565a56', '#8a8270']), c => { for (let i = 0; i < 90; i++) { const x = Math.random() * 512, y = Math.random() * 512, r = 5 + Math.random() * 13; c.globalAlpha = .75; c.fillStyle = ['#8b8a86', '#777a7a', '#9a9688'][i % 3]; c.beginPath(); c.ellipse(x, y, r * 1.3, r, i, 0, 7); c.fill(); } c.globalAlpha = 1; for (let i = 0; i < 60; i++) { c.fillStyle = ['#b08a4a', '#5c8a6a', '#8a6a9a'][i % 3]; c.globalAlpha = .7; c.beginPath(); c.ellipse(Math.random() * 512, Math.random() * 512, 7, 3.4, i, 0, 7); c.fill(); } c.globalAlpha = 1; }, creep(['#3f6a4c', '#4a7a58'])), verge: meadow('#2f5244', ['#3c6a50', '#244238', '#456e48', '#2c5a58']),
    build(b, G, v) {
      edge(b, 0x35604a, 'leaf', 1.1);
      each((s, k) => {
        const e = (v + k) % 2; oldTree(b, s * (8.4 + e * .6), -10 + k * 2, 1.15 + e * .3, 9.4, { face: e ? 0xffe28a : 0 }); oldTree(b, s * (8 + b.r()), 3.6 - k * 2, 1 + (1 - e) * .4, 10.2, { face: e || k ? 0 : 0x9affdc, leaf: 0x255058 }); oldTree(b, s * 12.6, 11 - k * 3, 1.5, 10.5, { leaf: 0x2f5a48 });
        // rings of mushrooms that light the way
        const z = -3.4 + k * 11; shroom(b, s * 5.9, z, 2.3, 1.05, [0x4a6ac8, 0x8a5ac0, 0x2f9a96][(v + k) % 3], WILD[(v + k) % 3], 0, s * .15); shroom(b, s * 5.2, z + 1.2, .95, .5, 0x8a5ac0, WILD[(v + k + 1) % 3]); shroom(b, s * 6.7, z - 1.4, 1.3, .66, 0x2f9a96, WILD[(v + k + 1) % 3]); shroom(b, s * 5.1, 12.8 - k * 24, .7, .42, 0xc85a6a, 0xffd0a0); shroom(b, s * 5.6, 12.1 - k * 24, .42, .3, 0xc85a6a, 0xffd0a0);
        if (e) runestone(b, s * 5.7, -13 + k * 22, 1.8, s); for (let i = 0; i < few(4, 8); i++) G.tuft('grass', s * rnd(b, 4.9, 7.6), -14 + i * 28 / few(4, 8) + b.r() * 2, .8, .9, [0x5aa088, 0x4a9070, 0x70a898][i % 3]);
        for (let i = 0; i < few(3, 6); i++) { const x = s * rnd(b, 14, 24), h = rnd(b, 10, 16), q = -13 + i * 28 / few(3, 6) + b.r() * 3; b.limb(0x2c3a44, [[x, -.5, q], [x + b.r() - .5, h * .5, q], [x, h, q]], [.7, .5, .35], { n: 3, seg: 6, m: 'bark' }); b.sph(0x1f4648, [x, h, q], [3.6, 2.4, 3.6], [0, i, 0], { m: 'leaf', lo: 1, jitter: .3 }); }
      });
      // branches close high over the road, with seeds of light hanging down
      if (v !== 1) each(s => { b.limb(BARK, [[s * 8, 7.4, -1], [s * 5, HANG + 1.8, -1], [s * 1.5, HANG + 2.8, -1.4], [-s * 1.4, HANG + 2.6, -1.8]], [.44, .32, .2, .07], { n: few(8, 12), seg: 7, m: 'bark' }); for (let i = 0; i < few(4, 7); i++) { const x = s * (5 - i * 5 / few(4, 7)), y = HANG + 1.9 + b.r() * .4; b.tube(0x4a6a58, [[x, y, -1.2], [x, y - .7, -1.2], [x, y - 1.3, -1.2]], .015, { n: 3, seg: 3, m: 'leaf' }).bulb(SEEDS[i % 3], [x, y - 1.4, -1.2], .09, 1.3); } });
      for (let i = 0; i < few(12, 26); i++) b.bulb(SEEDS[i % 3], [(b.r() < .5 ? -1 : 1) * rnd(b, 4.6, 11), .7 + b.r() * 5, -15 + b.r() * 30], .035, .6);
      if (v === 1) { // the green hound of the old stories, far away and friendly: he only watches
        const x = -19, z = -4, c = 0x3f9a62, y = 1.6, L = (l, r) => b.limb(c, l.map(p => [x + p[0], y + p[1], z + p[2]]), r, { n: 8, seg: few(7, 10), m: 'hair' }); L([[-1.8, 1.9, -.5], [-.6, 2.1, -.2], [.8, 2.3, .2], [1.5, 3, .5]], [.75, .8, .85, .55]); for (const [u, w] of [[-1.7, -.8], [-1.6, 0], [.7, -.2], [.9, .6]]) L([[u, 1.7, w], [u + .1, .8, w], [u, -1.2, w]], [.42, .25, .22]); b.sph(c, [x + 1.9, y + 3.4, z + .7], [.72, .62, .6], [0, -.4, 0], { m: 'hair' }).sph(c, [x + 2.5, y + 3.2, z + 1], [.45, .3, .32], [0, -.4, 0], { m: 'hair' }); for (const e of SIDES) { L([[1.7, 3.8, .7 + e * .35], [1.6, 4.5, .8 + e * .5]], [.2, .04]); b.sph(0xfff0a0, [x + 2.34, y + 3.56, z + .92 + e * .27], .1, [0, 0, 0], { glow: 1, lo: 1, boost: 1.6 }); } L([[-2.2, 2.2, -.6], [-3.2, 2.9, -.8], [-3.4, 4, -.6], [-2.6, 4.4, -.5]], [.32, .38, .36, .1]); b.lights.push([x + 1, y + 2.6, z + .6, 0x7affb0, 5.5, .4]);
      }
    } },
];
