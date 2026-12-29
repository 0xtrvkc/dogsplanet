// Six more forests of Lullwood: pines that bow, a drowned wood under another one, trees that have grown umbrellas, birches with butterflies for leaves, an orchard where moons ripen, and gum trees that somebody painted.
import * as THREE from 'three';
import { both } from './ground.js';
import { bunch, glade, soft, soil, spray, strip, trail, trunk, under, wave, wood } from './lands.js';
import { MILK, N, P, PALE, SIDES, asleep, at, cloud, dew, dot, few, flutter, lamp, minnow, minnows, petal } from './kit.js';
const { sin, cos, abs, max } = Math;
/** A full moon that has ripened on a branch. */
const moon = (b, p, r, c = 0xfff4d0) => { b.sph(c, p, r, N, { glow: 1, boost: 1.25, lo: r < .6 }); for (let i = 0; i < 5; i++) { const a = i * 1.3 + .4, d = [cos(a) * .75, sin(a) * .6, .55]; dot(b, 0xe8d8a8, d.map((k, j) => p[j] + k * r * .93), [r * (.2 - i * .02), r * (.2 - i * .02), r * .1], [0, a > 1.6 && a < 4.7 ? -.9 : .9, 0], { glow: 1, boost: .8 }); } b.tube(PALE, [[p[0], p[1] + r * .95, p[2]], [p[0] + r * .06, p[1] + r * 1.3, p[2]], [p[0], p[1] + r * 1.7, p[2]]], r * .045, { n: 4, seg: 4, m: 'bark' }); b.add(petal(.3, .5, .9, .2), 0x9ac8a0, [p[0], p[1] + r * 1.12, p[2]], [0, p[0], 0], r * .75, { m: 'leaf' }); };
/** Bark that somebody painted from top to bottom: long strips of every colour. */
const stripes = (cols, x0, z0) => (x, y, z) => { const a = Math.atan2(z - z0, x - x0), k = Math.floor((a + P) * 1.6 + sin(y * .55 + x0) * 1.1 + sin(y * 1.7 + a * 3) * .5); return cols[(k % cols.length + cols.length) % cols.length]; };
const PAINT = [0x5ab88a, 0xf08a4a, 0x7a6ad0, 0xe85a7a, 0x4a9ad0, 0xb8d85a, 0xf4c84a, 0xc87ab8];
/** A paint brush as tall as a tree, standing on its handle with its head in the leaves. */
function brush(b, p, h, c, t = .1) { const g = (u, v) => [p[0] + u + t * v, p[1] + v, p[2]]; b.limb(0xe8b060, [g(0, -.2), g(0, h * .2), g(0, h * .5), g(0, h * .68)], [h * .012, h * .03, h * .026, h * .02], { n: 9, seg: few(7, 10), m: 'wood' }).limb(0xc8ccd4, [g(0, h * .67), g(0, h * .73), g(0, h * .8)], [h * .024, h * .03, h * .036], { n: 4, seg: few(8, 12), m: 'iron' }).limb(0x6a4a38, [g(0, h * .79), g(0, h * .86)], [h * .036, h * .048], { n: 3, seg: few(8, 12), m: 'hair' }).limb(c, [g(0, h * .85), g(0, h * .91), g(h * .006, h * .97), g(h * .02, h * 1.02)], [h * .05, h * .052, h * .03, h * .004], { n: 7, seg: few(8, 12), m: 'glaze' }); for (let i = 0; i < 3; i++) dot(b, c, g(h * (.03 - i * .03), h * (.8 - i * .05)), [h * .01, h * .024, h * .01], N, { m: 'glaze' }); }

const lane = glade(1.1, 5, 2.4), lake = glade(.5, 3), rain = glade(.45, 2.6), birches = glade(.25, 1.6), orchard = glade(.4, 2.6), gums = glade(.5, 3.6);
const T3 = { base: '#5a5450', spots: ['#645e58', '#4e4a46', '#5e5a4e'], worn: '#7e766c', ridge: ['#5e7a34', '#526c30', '#6c883c'], edge: ['#587a30', '#4c6c2c', '#688a38'], litter: ['needle', ['#8a7862', '#6c5f50', '#a0907a', '#544a42'], 700, 7], sun: '#d8dcd4', sunny: 6 };
const T4 = { base: '#4a6664', spots: ['#54726e', '#405a5a', '#5c7468'], worn: '#7a9a8e', ridge: ['#36584e', '#3e6452', '#30504c'], edge: ['#2e5650', '#386456', '#284a48'], litter: ['leaf', ['#8aa884', '#5e8a7a', '#a49a70', '#466e66'], 150, 10], sun: '#b8e8d8', sunny: 16 };
const T5 = { base: '#4c4e48', spots: ['#565a50', '#42453f', '#505a48'], worn: '#74786e', ridge: ['#48603e', '#526a44', '#3e523a'], edge: ['#3e5a38', '#48663e', '#364e34'], litter: ['leaf', ['#7c8a5c', '#96905c', '#5e7450', '#8a6e54'], 190, 10], sun: '#c8d4c4', sunny: 6 };
const T6 = { base: '#5e554c', spots: ['#6a6054', '#524a43', '#665a48'], worn: '#81766a', ridge: ['#8a6a3a', '#7a5a34', '#94743e'], edge: ['#8a6430', '#9a7236', '#74522a'], litter: ['leaf', ['#b8863c', '#9a6430', '#c89c50', '#84502a', '#a89058'], 620, 9], sun: '#ecd8a4', sunny: 10 };
const T7 = { base: '#3e4452', spots: ['#485060', '#363c48', '#404a50'], worn: '#646e82', ridge: ['#33483e', '#3c5246', '#2e3e3c'], edge: ['#2c4238', '#344c40', '#263832'], litter: ['leaf', ['#6a7a80', '#4e6260', '#8a94a4'], 170, 9], sun: '#b8c8ec', sunny: 11 };
const T8 = { base: '#544c40', spots: ['#605748', '#484036', '#5a5a42'], worn: '#7c705c', ridge: ['#4a6a38', '#587a40', '#6a5a48'], edge: ['#3e6432', '#4c743a', '#34562c'], litter: ['leaf', ['#b0705c', '#5e8a80', '#b89a54', '#80688e', '#8aa060'], 300, 12], sun: '#e4e0b8', sunny: 12 };

export const DREAMS = [
  // pines that all bend the same way near the ground, and bow
  { id: 'crooked', name: 'The Bowing Pines', sub: 'After you. No, after you.', tune: 'crooked', snow: 0,
    sky: [0x6a8c80, 0xb4c09c, 0xf0e4b8], disc: [0xfff8ec, [.3, .3, -.9], .04], stars: 0, night: 0, aurora: 0, clouds: .8, fog: 0xbcc094, near: 9, far: 66, sun: [0xffeec4, 3, [6, 12, 3]], hemi: [0xeef0d0, 0x5a6c34, 1.6], lamp: [0xffe0a0, .3], rim: [0xf4f4f0, 1.2], amb: [0xe8f0f4, 1], flakes: .15, ground: 0x587a30, bed: [16, .35], wet: 0, spark: 0, vbed: [16, .3], vwet: 0, vspark: 0, land: lane, road: trail(T3), verge: soil(T3, 300),
    build(b, G, v) {
      // each trunk leaves the ground sideways, and only then remembers where up is
      const bow = (s, i) => t => { const k = 2.6 + (i % 3) * .5; return [-s * (k * Math.min(1, t * 6) * (1 - .55 * soft(.12, .5, t)) - 1.4 + 3.2 * soft(.5, 1, t)), .4 * sin(i)]; };
      wood(b, G, { land: lane, c: [0x8a6248, 0x7a563e, 0x966c50], haze: [0x9a9470, 0xa8a47e], r: .34, from: 7, near: few(4, 6), mid: few(6, 11), far: few(11, 24), bend: bow, n: few(14, 26), arms: 0, roots: 2, leaf: [0x7ca050, 0x8cb058, 0x6c9048], pic: 'bough', size: 4.8 });
      under(b, G, { land: lane, fern: 0x94c050, grass: 0xaccc64, ferns: few(5, 10), stone: 0x84868a, moss: 0x82a83c, stones: few(9, 16), caps: v === 1 ? [0xa87a5a] : 0, logs: v === 2 ? 1 : 0 });
      if (v === 0) { lamp(b, -4.8, .3, 5, 3.4, { glow: 0xffd888 }); }
      else if (v === 1) { const g = at([-5.4, .5, 2], .9); b.limb(0x7a6252, [g(0, -.6), g(0, 1.8), g(.1, 3.4), g(-.5, 5), g(-1.6, 5.9), g(-2.9, 5.2)], [.85, .62, .56, .44, .34, .14], { n: few(16, 28), seg: few(8, 12), m: 'bark' }); asleep(b, (u, w, t = 0) => g(u, 2.2 + w, .62 + t), 1.1, 0x2a1a14); dot(b, 0x8a6e5a, g(0, 1.95, .66), [.16, .22, .2], N, { m: 'bark' }); spray(G, g(-2, 5.8), few(8, 16), 1.5, 1.7, [0x5c8a68, 0x6c9a70], 'bough'); }
      else flutter(b, [-5.6, 3.4, 4], .4, .6, 0xe8e0d0, 0xc8d4d8, .8);
    } },

  // a drowned forest: the trunks still stand, and another wood hangs down from the top of the water
  { id: 'drowned', name: 'The Lake Above', sub: 'Please don’t pull the plug', tune: 'drowned', snow: 0,
    sky: [0x0e4a54, 0x2c7c80, 0x4a9890], disc: [0xd8fff0, [.1, .4, -.91], .03], stars: 0, night: .1, aurora: 0, clouds: 0, fog: 0x3a8482, near: 7, far: 62, sun: [0xd8fff0, 2.7, [3, 13, 2]], hemi: [0xa4ece0, 0x3a6458, 1.6], lamp: [0xb0fff0, .6], rim: [0xc0fff0, 1.4], amb: [0xc8fff8, 1], flakes: .5, ground: 0x2e5650, bed: [16, .3], wet: 0, spark: 0, vbed: [16, .25], vwet: 0, vspark: 0, land: lake, road: trail(T4), verge: soil(T4, 60),
    build(b, G, v) {
      strip(b, 0x58b4a8, [[46, 15.4], [24, 15.2], [12, 15], [6, 14.8], [0, 14.7], [-6, 14.8], [-12, 15], [-24, 15.2], [-46, 15.4]], { m: 'glaze', glow: 1, boost: .5, n: few(14, 24), wob: (i, z) => [0, .35 * wave(z, 3, i * 2.2) + .2 * wave(z, 5, i)], paint: (x, y, z) => [0x4ca89e, 0x3a9690, 0x86d4c4, 0x4aa49c][Math.floor(abs(sin(x * .37 + z * .6) + cos(z * .42 - x * .8)) * 1.99)] });
      wood(b, G, { land: lake, c: [0x5a6a5c, 0x4e6058, 0x667464], haze: [0x5c9288, 0x68a094], h: 15.4, r: .36, near: few(3, 5), mid: few(5, 9), far: few(10, 22), moss: 0x5a9a74, arms: 0, k: 4 });
      // the wood upside down: crowns towards him, roots in the light
      both((s, k) => { for (let i = 0; i < few(5, 8); i++) { const z = -14 + i * 29 / few(5, 8) + k * 2, x = s * (1.6 + ((i * .618 + k * .3) % 1) * 8.5), y = 9.9 + (i % 3) * .5; b.limb(0x6a6e5c, [[x, 15.4, z], [x + .2, 13, z], [x - .1, y + .6, z]], [.42, .24, .12], { n: few(6, 10), seg: few(6, 8), m: 'bark' }); for (let j = 0; j < 4; j++) b.limb(0x6a6e5c, [[x, 14.6, z], [x + cos(j * 1.6) * .8, 15, z + sin(j * 1.6) * .8]], [.2, .06], { n: 2, seg: 5, m: 'bark' }); for (const [u, w, e, r] of [[0, 0, .1, 1.3], [1.5, .6, 1.1, 1], [-1.4, .9, .9, 1.05], [.3, -1.5, 1.3, .95]]) { b.limb(0x6a6e5c, [[x, y + 2.6, z], [x + u * .6, y + 1.5 + e * .3, z + w * .6], [x + u, y + e, z + w]], [.14, .1, .05], { n: 3, seg: 5, m: 'bark' }); bunch(b, G, [x + u, y + e, z + w], r, [0x7ac8a0, 0x94d4a8, 0x68b494][(i + (u > 0 ? 1 : 0)) % 3], few(7, 12)); } }
        for (let i = 0; i < few(16, 30); i++) { const x = s * (4.1 + (i * .618 % 1) ** 1.4 * 9), z = -15 + (i + b.r()) * 30 / few(16, 30), y = lake(x, z); for (let j = 0; j < 2; j++) G.frond('tip', [x, y, z], i * 2.4 + j * 2, 1.2 + (i % 4) * .8, .6, 1.5, .5, [0x5ab894, 0x7ac89c, 0xa88a90][i % 3], [.5, 1]); }
        minnows(b, [s * 5.6, 3.4 + k * 1.6, -6 + k * 9], s * .7, few(6, 12), [0xf0905a, 0xf0c860][k]); });
      under(b, G, { land: lake, fern: 0x6abc98, ferns: few(4, 8), stone: 0x5a7a76, moss: 0x4a9072, stones: few(5, 9), logs: v === 0 ? 1 : 0, log: 0x5a6a5c, fringe: few(7, 13) });
      if (v === 0) minnow(b, [4.8, 7, -5], .4, 2.6, 0xe87040, 0xf0c0a0);
      else if (v === 1) { minnow(b, [-5.4, 6.4, -4], -.5, 2.6, 0xf0b84a, MILK); minnow(b, [-7.4, 5.4, 0], -.3, 2, MILK, 0xf09a7a); }
      else { const g = at([6.6, 1.4, -2], -.6), q = []; for (let i = 0; i < 16; i++) { const a = i * .62, r = 1.5 * .87 ** i; q.push(g(cos(a) * r, 1 + sin(a) * r, i * .06)); } b.limb(0xc8a08c, q, q.map((_, i) => .75 * .87 ** i), { n: few(30, 50), seg: few(8, 12), m: 'glaze' }); }
    } },

  // a wood in the rain, where the trees have grown umbrellas instead of crowns
  { id: 'umbrella', name: 'Umbrella Grove', sub: 'Ninety-nine trees and one umbrella', tune: 'umbrella', snow: 0,
    sky: [0x5a6a70, 0x8c9c98, 0xccd4c4], disc: [0xf8fcf0, [-.2, .4, -.9], .03], stars: 0, night: 0, aurora: 0, clouds: 1, fog: 0x98a898, near: 9, far: 66, sun: [0xf4f4e4, 2.3, [4, 14, 3]], hemi: [0xdce8e0, 0x5a6a4c, 1.55], lamp: [0xffd8a0, .4], rim: [0xf0fff4, 1.2], amb: [0xe0f0ff, 1], flakes: .7, ground: 0x3e5a38, bed: [16, .35], wet: .35, spark: 0, vbed: [16, .3], vwet: .1, vspark: 0, land: rain, road: trail(T5), verge: soil(T5, 90),
    build(b, G, v) {
      const C = [0xc84a40, 0x2f7a84, 0xe0a83c, 0x7a5a94, 0xd87a94, 0x4a8a5c]; wood(b, G, { land: rain, c: [0x5a4c42, 0x665648], haze: [0x848c80, 0x909a8e], r: .26, h: 13, near: few(2, 3), mid: few(4, 7), far: few(9, 20), moss: 0x5a8048, arms: 0, leaf: [0x7aa466, 0x8ab070], roof: few(20, 44), low: 13.4, size: 3.2, gap: .5 });
      const grown = (x, z, h, r, c, lean) => { const y = rain(x, z); trunk(b, x, y, z, h, .24, { c: 0x5a4c42, moss: 0x5a8048, bend: t => [lean * t * t, 0] }); b.lathe(c, [[.001, r * .5], [r * .5, r * .4], [r * .86, r * .14], [r, -r * .1], [r * .94, -r * .1], [r * .5, r * .3], [.001, r * .4]], [x + lean, y + h, z], [.06, x, -lean * .05], 1, { seg: 8, m: 'cloth', jitter: .03 }); for (let i = 0; i < 8; i++) { const a = i * P / 4 + x; b.tube(0x5a4c42, [[x + lean, y + h - 1.2, z], [x + lean + cos(a) * r * .6, y + h + r * .16, z + sin(a) * r * .6]], .04, { n: 1, seg: 3, m: 'bark' }); } };
      both((s, k) => { for (let i = 0; i < few(4, 6); i++) { const z = -14 + i * 29 / few(4, 6) + k * 3, x = s * (5.6 + ((i * 2 + v) % 3) * 2.3); grown(x, z, 8.6 + ((i + k + v) % 3) * 1.5, 2.7 + (i % 3) * .5, C[(i * 2 + k * 3 + v) % 6], -s * (1.4 + (i % 2) * .8)); }
        // young ones
        for (let i = 0; i < few(3, 6); i++) { const x = s * (4.7 + (i * 1.7) % 4), z = -13 + i * 27 / few(3, 6) + k, c = C[(i + k + v) % 6], y = rain(x, z), h = .7 + (i % 3) * .5; b.cyl(0x6a5a4c, [x, y + h / 2, z], .035, .05, h, N, { seg: 5, m: 'bark' }).lathe(c, [[.001, h * .3], [h * .36, h * .2], [h * .56, -h * .06], [h * .5, -h * .06], [.001, h * .16]], [x, y + h, z], N, 1, { seg: 8, m: 'cloth' }); } });
      under(b, G, { land: rain, fern: 0x7cac64, grass: 0x8cb074, ferns: few(8, 16), flower: few(2, 5), moss: 0x5c8a48, logs: v === 1 ? 1 : 0, caps: v === 0 ? [0xc84a40, 0x2f7a84] : 0 });
      if (v === 2) { cloud(b, [5.4, 4.6, 4], .8, 0xd4dce0, few(4, 8)); for (let i = 0; i < few(6, 12); i++) dew(b, [5.4 + sin(i * 2.4) * .6, .9 + (i * .37) % 3, 4 + cos(i * 2.4) * .5], .04); }
    } },

  // birches in autumn, and every leaf is a butterfly
  { id: 'monarch', name: 'Butterfly Autumn', sub: 'The leaves fall up here', tune: 'monarch', snow: 0,
    sky: [0x6a94b0, 0xb4c4bc, 0xf0dca8], disc: [0xfffaf0, [.2, .3, -.93], .04], stars: 0, night: 0, aurora: 0, clouds: .3, fog: 0xd0b48a, near: 11, far: 74, sun: [0xffeccc, 3, [6, 12, 4]], hemi: [0xf8ead8, 0x8a643c, 1.4], lamp: [0xffd090, .4], rim: [0xffe0b0, 1.3], amb: [0xff8a2a, 1], flakes: .9, ground: 0x8a6430, bed: [16, .35], wet: .05, spark: 0, vbed: [16, .3], vwet: 0, vspark: 0, land: birches, road: trail(T6), verge: soil(T6, 420),
    build(b, G, v) {
      const T = [0xff9a3a, 0xffb84a, 0xf07828, 0xffd070], bark = (x, z) => (X, Y, Z) => sin(Y * 3.1 + x) + sin(Y * 7.7 + x * 2) + .7 * sin(Math.atan2(Z - z, X - x) * 2 + x) > 1.6 ? 0x3a3230 : Y < .7 ? 0x6a5a50 : null;
      wood(b, G, { land: birches, c: [0xdcd4c8, 0xd0c8bc], haze: [0xd8c8a8, 0xccb890], m: 'plaster', paint: bark, r: .2, near: few(5, 8), mid: few(8, 15), far: few(14, 34), n: few(18, 30), roots: 0, foot: 1.35, bend: (s, i) => t => [sin(i * 2.3) * t * .9, cos(i) * t * .6], arms: 0 });
      // a roof of wings, thick and restless
      for (let i = 0; i < few(44, 90); i++) { const e = i % 2 ? 1 : -1, u = (i * .618) % 1, x = e * (.5 + u * 10), a = abs(x), y = 10 + (a < 4 ? (4 - a) * .4 : 0) - (a > 6 ? (a - 6) * .4 : 0) + ((i * 7) % 11) * .45; spray(G, [x, y, -15 + (i + .5) * 30 / few(44, 90)], few(10, 14), 1.35, .74, T, 'fir', .55); }
      both(s => { for (let i = 0; i < few(12, 26); i++) { const x = s * (4 + (i * 1.9) % 7), low = i % 3; G.card('fir', [x, birches(x, 0) + (low ? .12 : .8 + (i * 1.37) % 6), -15 + (i * 4.7) % 30], .5 + (i % 3) * .12, low ? [-1.4, i, 0] : [-.5 + sin(i) * .6, i, cos(i) * .5], T[i % 4], 1.05); } });
      under(b, G, { land: birches, fern: 0xc8a054, grass: 0xd4b870, ferns: few(6, 12), stone: 0x8a8278, moss: 0x8a8444, caps: v === 1 ? [0xd0502c, 0xb8683c] : 0, logs: v === 0 ? 1 : 0, log: 0xcac2b6 });
      if (v === 0) flutter(b, [-5.4, 5, 1], .5, 2, 0xf47a22, 0xffb84a, .55); else if (v === 1) flutter(b, [5.2, 2.8, 6], -.5, 1.2, 0x5a9af0, 0xb8dcff, .9);
      else { const x = -4.7, z = -3; b.limb(0xb8a888, [[x, 3.6, z], [x, 2.8, z], [x + .05, 2, z], [x, 1.3, z]], [.05, .4, .46, .06], { n: 10, seg: few(8, 12), m: 'felt' }).limb(0xdcd4c8, [[x - 1.6, 0, z], [x - 1.5, 2.6, z], [x - .6, 3.9, z], [x + .6, 3.7, z]], [.2, .14, .1, .04], { n: 9, seg: 6, m: 'bark' }); asleep(b, (u, w, t = 0) => [x + .03 + u, 2.4 + w, z + .46 + t], .44); }
    } },

  // an old orchard at night. What hangs in it is not fruit
  { id: 'moths', name: 'Moth Moon', sub: 'Pick only the ripe ones', tune: 'moths', snow: 0,
    sky: [0x0c1434, 0x22305c, 0x6a7ca0], disc: [0xf4ecd0, [.12, .26, -.96], .05], stars: .9, night: .85, aurora: 0, clouds: .1, fog: 0x34446a, near: 9, far: 70, sun: [0xc4d4ff, 2, [-5, 13, 3]], hemi: [0x8a9ed4, 0x34483c, 2.7], lamp: [0xfff0c0, 1.5], rim: [0xc8d8ff, 1.6], amb: [0xf0f4ff, 1], flakes: .5, ground: 0x2c4238, bed: [16, .35], wet: .1, spark: .1, vbed: [16, .3], vwet: 0, vspark: 0, land: orchard, road: trail(T7), verge: soil(T7, 60),
    build(b, G, v) {
      const spots = wood(b, G, { land: orchard, c: [0x5a5a6a, 0x4e5060], haze: [0x465478, 0x506086], r: .46, near: 3, mid: few(4, 7), far: few(9, 20), moss: 0x44685a, h: 17, leaf: [0x5a8a80, 0x6a9a90, 0x4a7674], size: 2.8, roof: few(28, 64), gap: .4, bend: (s, i) => t => [-s * (1.5 * t * t + .5 * sin(t * 5 + i)), .5 * sin(t * 4 + i * 2)] });
      spots.forEach(([s, z], i) => { for (let j = 0; j < 2; j++) { const x = s * (3.5 + ((i * 2 + j * 3) % 4) * .9), y = 8.9 + ((i + j) % 3) * .8, r = [.62, .4, .8, .5][(i + j * 2 + v) % 4], Z = z + j * 2 - 1; b.tube(0x5a5a6a, [[x, y + r + 2.6, Z], [x, y + r * .9, Z]], .03, { n: 2, seg: 3, m: 'bark' }); moon(b, [x, y, Z], r, [0xf4e0a8, 0xf0d088, 0xe8e6f0][(i + j) % 3]); if (!j) b.lights.push([x, y - 1, Z, 0xffe8b0, 6, b.r()]); } });
      under(b, G, { land: orchard, fern: 0x5c9484, grass: 0x6c9c94, ferns: few(7, 13), stone: 0x5a6474, moss: 0x3e6452, flower: few(3, 6), tint: 0xc0d0ff });
      both((s, k) => { for (let i = 0; i < few(4, 8); i++) G.card('fir', [s * (3 + (i * 1.3) % 6), 3 + (i * 1.7) % 6, -13 + i * 26 / few(4, 8) + k], .55, [-.5, i, sin(i)], 0xe8ecff, 1.3); });
      if (v === 0) { flutter(b, [5.4, 4.4, 2], -.4, 1.9, 0xc8c0e8, 0xf0e0c0, .5); moon(b, [-5, .75, 5], .6, 0xf0d088); }
      else if (v === 1) { const x = -5, z = 3, y = .25, q = [x + .3, y, z + 1.4]; for (const e of SIDES) b.limb(PALE, [[x + e * .5, y - .1, z + .4], [x + e * .32, y + 4.4, z - .5]], [.06, .05], { n: 3, seg: 6, m: 'wood' }); for (let i = 1; i < 8; i++) b.cyl(PALE, [x, y + i * .55, z + .4 - i * .11], .035, .035, .98 - i * .05, [0, 0, P / 2], { seg: 6, m: 'wood' }); b.lathe(0xa87a5a, [[.001, 0], [.5, 0], [.68, .55], [.62, .55], [.46, .08], [.001, .06]], q, N, 1, { seg: 14, m: 'thatch' }); for (let i = 0; i < 5; i++) b.sph(0xf4dca0, [q[0] + cos(i * 1.4) * .3, q[1] + .52 + (i === 4 ? .22 : 0), q[2] + sin(i * 1.4) * .3], .26, N, { glow: 1, boost: .9, lo: 1 }); }
      else { moon(b, [6.6, 1.5, -2], 1.5); flutter(b, [-5.2, 3.6, -5], .6, 1.5, 0xd8e0c8, 0xb8c8e8, .8); }
    } },

  // tall gum trees that somebody has painted from top to bottom
  { id: 'painted', name: 'Painted Bark', sub: 'Still wet. Don’t lean on anything.', tune: 'painted', snow: 0,
    sky: [0x4a8a9c, 0x9cc0a8, 0xe8e4b8], disc: [0xfffae4, [-.2, .36, -.9], .04], stars: 0, night: 0, aurora: 0, clouds: .3, fog: 0xa4bc98, near: 11, far: 72, sun: [0xfff4d8, 3, [-5, 13, 4]], hemi: [0xe4f0dc, 0x4c6238, 1.45], lamp: [0xffe8d0, .3], rim: [0xffffff, 1.2], amb: [0xf0a0c0, 1], flakes: .2, ground: 0x3e6432, bed: [16, .35], wet: .1, spark: 0, vbed: [16, .3], vwet: 0, vspark: 0, land: gums, road: trail(T8), verge: soil(T8, 110),
    build(b, G, v) {
      wood(b, G, { land: gums, c: [0xd8d0b8, 0xc8d0b0], haze: [0xb8bc9c, 0xa8b498, 0xc0a89c], m: 'glaze', paint: (x, z) => stripes(PAINT.slice(Math.floor(abs(x * 3 + z)) % 4), x, z), r: .56, h: 24, near: few(3, 4), mid: few(4, 7), far: few(9, 18), n: few(26, 44), arms: 0, root: 0xb08a78, roots: few(3, 4), long: 1, leaf: [0x7ab85c, 0x90c468, 0x64a454], roof: few(32, 74), size: 3.2, low: 11.4, gap: .3, bend: (s, i) => t => [-s * t * (.5 + (i % 3) * .5), sin(i * 2) * t] });
      under(b, G, { land: gums, fern: 0x7cbc5c, grass: 0x94c46c, ferns: few(12, 24), bush: 0x3e6a34, leaf: 0x84c060, moss: 0x64984a, logs: v === 2 ? 1 : 0 });
      both((s, k) => { for (let i = 0; i < few(3, 5); i++) { const x = s * (4.5 + (i * 1.3) % 2.4), z = -12 + i * 25 / few(3, 5) + k * 3; dot(b, PAINT[(i * 3 + k + v) % 8], [x, gums(x, z) + .03, z], [.6 + (i % 2) * .3, .05, .45], [0, i, 0], { m: 'glaze' }); } });
      if (v === 0) { brush(b, [-5, 0, 5], 6.4, 0xd84a5a, -.1); } else if (v === 1) { const x = 5, z = 3; for (let i = 0; i < 3; i++) { const p = [x + (i % 2) * 1.2, .25, z + i * 1.1], c = PAINT[i * 2 + 1]; b.cyl(0xa8a8a4, [p[0], p[1] + .4, p[2]], .45, .42, .8, N, { seg: few(10, 16), m: 'iron' }).cyl(c, [p[0], p[1] + .8, p[2]], .41, .41, .04, N, { seg: few(10, 16), m: 'glaze' }); for (let j = 0; j < 3; j++) dot(b, c, [p[0] - .43 + j * .1, p[1] + .66 - j * .1, p[2] + .2 + j * .07], [.06, .2, .06], N, { m: 'glaze' }); } } else brush(b, [5.2, 0, -5], 5.6, 0x3a7ab0, .1);
    } },
];
