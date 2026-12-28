// The presents he finds on the way in Magic World. None of them may look like anything that stands in the way. What each does is the same in every world.
import * as THREE from 'three';
import { P, SIDES, COPPER, TEAL, CREAM, NIGHT, GOLD, LILAC, SEEDS, star5 } from './kit.js';
const N = [0, 0, 0];
/** time: how long it lasts, in seconds; none means it works at once. */
export const POWERS = {
  scarf: { name: 'Guardian bell', gloss: 'The next bump doesn’t count.', saved: 'The bell took the bump.', color: 0x8ab4ff },
  dinner: { name: 'Everlasting pie', gloss: 'All hearts back.', color: 0xffa060 },
  flight: { name: 'Phoenix feather', gloss: 'Up, up, over everything!', color: 0xff9a5a, time: 7 },
  sack: { name: 'Bottomless satchel', gloss: 'Every bean counts double.', color: 0xc08aff, time: 12 },
  sleigh: { name: 'Griffin whistle', gloss: 'Straight through everything!', color: 0xffcf5a, time: 6 },
  magnet: { name: 'Calling charm', gloss: 'All the beans fly to you.', color: 0x7affd8, time: 11 },
  globe: { name: 'Sleepy snail shell', gloss: 'The world slows down.', color: 0xffb0d8, time: 7 },
};
export function powerShape(id, b) {
  if (id === 'scarf') { b.lathe(GOLD, [[.001, .12], [.55, .02], [.62, 0], [.46, .2], [.36, .5], [.3, .84], [.16, 1], [.001, 1.02]].map(([a, h]) => [a * .52, h * .52 - .3]), N, N, 1, { seg: 22, m: 'gold' }).sph(0xfff0b0, [0, -.31, 0], .075, N, { glow: 1, lo: 1, boost: 1.4 }).tor(GOLD, [0, .29, 0], .07, .022, N, { seg: 12, m: 'gold' }); for (const e of SIDES) b.sph(NIGHT, [e * .15, .33, 0], [.15, .08, .06], [0, 0, e * .4], { m: 'felt' }).box(NIGHT, [e * .13, .16, .1], [.09, .26, .03], [0, 0, e * .3], { m: 'felt' }); star5(b, [0, -.06, .2], .1, .03, NIGHT, N, { m: 'paint' }); }
  else if (id === 'dinner') { b.lathe(CREAM, [[.001, -.24], [.3, -.24], [.46, -.02], [.49, -.02], [.49, .02], [.001, .02]], N, N, 1, { seg: 24, m: 'glaze' }).sph(0xd8944a, [0, 0, 0], [.43, .22, .43], N, { m: 'cookie' }); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; b.sph(0xe8b060, [Math.cos(a) * .43, .02, Math.sin(a) * .43], .075, N, { lo: 1, m: 'cookie' }); } star5(b, [0, .23, .02], .16, .05, 0xf6d49a, [-P / 2, 0, 0], { m: 'cookie' }); for (let i = 0; i < 3; i++) b.limb(0xfff4ec, [[-.14 + i * .14, .28, 0], [-.1 + i * .14, .38, 0], [-.17 + i * .14, .48, 0]], [.012, .025, .008], { n: 6, seg: 6, glow: 1 }); }
  else if (id === 'flight') { b.limb(0xffe9b0, [[-.16, -.5, 0], [-.04, -.12, 0], [.04, .24, 0], [.2, .52, 0]], [.018, .022, .016, .006], { n: 12, seg: 7, glow: 1, boost: 1.4 }); for (let i = 0; i < 9; i++) { const t = i / 8; for (const e of SIDES) b.sph([0xff6a2a, 0xff9a3a, 0xffc84a][i % 3], [-.1 + t * .25 + e * (.12 - t * .045), -.18 + t * .6, 0], [.15 - t * .045, .065, .025], [0, 0, e * .85 + .2], { m: 'glaze', lo: 1 }); } b.sph(0xffc84a, [.03, .1, .02], [.05, .16, .02], [0, 0, -.25], { glow: 1, lo: 1, boost: 1.5 }); }
  else if (id === 'sack') { b.box(0x9a5a34, [0, -.08, 0], [.72, .5, .28], N, { m: 'leather' }).box(0x7a4228, [0, .1, .05], [.76, .24, .3], [.12, 0, 0], { m: 'leather' }); for (const e of SIDES) b.box(COPPER, [e * .2, -.06, .17], [.08, .13, .04], N, { m: 'brass' }).box(0x5a301c, [e * .2, .04, .19], [.07, .22, .03], N, { m: 'leather' }); b.tube(0x7a4228, [[-.35, .1, 0], [-.3, .42, 0], [0, .54, 0], [.3, .42, 0], [.35, .1, 0]], .028, { n: 16, seg: 6, m: 'leather' }); star5(b, [0, -.17, .16], .1, .03, 0xffe08a, N, { m: 'gold' }); for (let i = 0; i < 5; i++) star5(b, [-.24 + i * .12, .28 + (i % 2) * .11, 0], .075, .025, 0xffe9a0, [0, i, i], { glow: 1, boost: 1.3 }); }
  else if (id === 'sleigh') { b.cyl(GOLD, [.12, .02, 0], .08, .08, .56, [0, 0, P / 2], { seg: 14, m: 'gold' }).box(GOLD, [-.24, .02, 0], [.2, .12, .13], N, { m: 'gold' }).sph(GOLD, [.26, -.05, 0], [.19, .2, .16], N, { m: 'gold' }).cyl(0x2a1c10, [-.02, .1, 0], .045, .045, .02, N, { seg: 10, m: 'wood' }).tor(GOLD, [.47, .04, 0], .07, .02, N, { seg: 12, m: 'gold' }); for (const e of SIDES) for (let i = 0; i < 4; i++) b.sph(CREAM, [.1 + i * .08, .14 + i * .07, e * .16], [.15, .04, .022], [0, 0, .5 + i * .12], { m: 'hair', lo: 1 }); }
  else if (id === 'magnet') { b.tor(TEAL, [0, .04, 0], .33, .07, N, { seg: 26, m: 'glaze' }).tor(GOLD, [0, .04, 0], .24, .02, N, { seg: 24, m: 'gold' }); star5(b, [0, .04, 0], .19, .07, 0x9affe0, N, { glow: 1, boost: 1.2 }); b.tor(GOLD, [0, .47, 0], .06, .02, N, { seg: 12, m: 'gold' }); for (let i = 0; i < 6; i++) { const a = i * 1.047 + .3; b.sph(SEEDS[i % 3], [Math.cos(a) * .5, .04 + Math.sin(a) * .5, 0], .035, N, { glow: 1, lo: 1, boost: 1.6 }); } }
  else { const pts = []; for (let i = 0; i <= 26; i++) { const t = i / 26, a = t * P * 4.4, r = .36 * (1 - t * .86); pts.push([Math.cos(a) * r, Math.sin(a) * r + .06, t * .16]); } b.limb(0xe89ac8, pts, [.17, .15, .12, .085, .05, .03], { n: 60, seg: 10, m: 'glaze' }).limb(0xf6e2c8, [[.38, .0, 0], [.2, -.32, 0], [-.3, -.38, 0], [-.5, -.36, 0]], [.09, .11, .085, .02], { n: 12, seg: 9, m: 'skin' }); for (let i = 0; i < 3; i++) star5(b, [.36 + i * .1, .36 + i * .12, 0], .05 + i * .02, .02, 0xffe9a0, [0, 0, i], { glow: 1, boost: 1.4 }); }
}
/** A whizbean: a fat, glossy jelly bean with a bend in it. It is white here, and each one on the road is tinted with one of BEANS. far: the same with fewer corners. */
export function treatShape(b, far) {
  const g = new THREE.SphereGeometry(1, far ? 8 : 14, far ? 6 : 12).rotateZ(P / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), full = Math.max(.02, 1 - x * x) ** -.14, a = x * .95, r = .27 - p.getY(i) * full * .145; p.setXYZ(i, Math.sin(a) * r, .2 - Math.cos(a) * r, p.getZ(i) * full * .145); } // round ends, then bent round a point above it
  g.computeVertexNormals(); b.add(g, 0xffffff, N, N, 1, { m: 'glaze', rough: .16, jitter: 0, dirt: 0, ao: 0 });
}
/** Ten flavours, in an order that never puts two alike next to each other: cherry, lime, blueberry, orange, bubblegum, lemon, grape, mint, vanilla, sky. */
export const BEANS = [0xf0203a, 0x5cd01e, 0x2a55ff, 0xff7408, 0xff58b8, 0xffd412, 0x8a35f5, 0x14d49c, 0xfff0d0, 0x22b4ff];
/** The counter's picture. It takes the colour of the bean he caught last. */
export const BEAN_ICON = '<path d="M8.500 7C13 2 19 7.500 24 7.500S35 2 39.500 7C45 13.500 40 25.500 29 26.500Q24 27 19 26.500C8 25.500 3 13.500 8.500 7z"/><path d="M10.500 12.500Q11 9 14.500 9.500" style="fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round"/>';
