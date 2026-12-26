// The presents he finds on the way.
import { P, SIDES, RED, GREEN, WHITE, GOLD, ICE, SNOW, COOKIE, FAIRY, star5, gift, sweet, bell } from './kit.js';
/** time: how long it lasts, in seconds; none means it works at once. */
export const POWERS = {
  scarf: { name: 'Cosy scarf', gloss: 'The next bump doesn’t count.', color: 0x4ad47a },
  dinner: { name: 'Christmas dinner', gloss: 'All hearts back.', color: 0xffa060 },
  flight: { name: 'Reindeer flight', gloss: 'Up, up, over everything!', color: 0x8ac8ff, time: 7 },
  sack: { name: 'Santa’s sack', gloss: 'Every treat counts double.', color: 0xff6a5a, time: 12 },
  sleigh: { name: 'Sleigh ride', gloss: 'Straight through everything!', color: 0xffcf5a, time: 6 },
  bell: { name: 'Jingle bell', gloss: 'Treats come when called.', color: 0xffe07a, time: 11 },
  globe: { name: 'Snow globe', gloss: 'The world slows down.', color: 0xb8a8ff, time: 7 },
};
export function powerShape(id, b) {
  const n = { snow: 0 };
  if (id === 'scarf') { for (let i = 0; i < 3; i++) b.tor(i % 2 ? WHITE : 0x2a8a4a, [0, -.12 + i * .13, 0], .3 - i * .02, .085, [P / 2, 0, 0], { m: 'knit', ...n }); for (let i = 0; i < 4; i++) b.box(i % 2 ? WHITE : 0x2a8a4a, [.24, -.22 - i * .09, .16], [.17, .09, .05], [0, .6, 0], { m: 'knit', ...n }); }
  else if (id === 'dinner') { b.cyl(0xf4ece0, [0, -.2, 0], .46, .34, .06, [0, 0, 0], { seg: 24, m: 'glaze', ...n }).sph(0xb8682a, [0, .02, 0], [.3, .23, .24], [0, 0, 0], { m: 'glaze', rough: .3, ...n }); for (const e of SIDES) b.limb(0xb8682a, [[e * .18, -.02, .12], [e * .3, .12, .16], [e * .33, .25, .18]], [.11, .08, .04], { m: 'glaze', rough: .3, n: 8, seg: 9, ...n }).sph(0xfff4e4, [e * .335, .28, .18], [.055, .045, .055], [0, 0, 0], { lo: 1, m: 'icing', ...n }); for (let i = 0; i < 9; i++) b.sph(i % 3 ? 0x4a9a3a : 0xf08a2a, [Math.cos(i * .7) * .36, -.13, Math.sin(i * .7) * .33], .05, [0, 0, 0], { lo: 1, m: 'leaf', ...n }); }
  else if (id === 'flight') { for (const x of SIDES) b.limb(0xb8824a, [[.05 * x, -.3, 0], [.12 * x, -.02, 0], [.3 * x, .14, 0], [.32 * x, .4, 0]], [.055, .05, .04, .018], { n: 14, seg: 8, m: 'wood', ...n }).limb(0xb8824a, [[.13 * x, 0, 0], [.09 * x, .24, 0]], [.04, .016], { n: 5, seg: 7, m: 'wood', ...n }).limb(0xb8824a, [[.28 * x, .12, 0], [.46 * x, .2, 0]], [.036, .016], { n: 5, seg: 7, m: 'wood', ...n }); b.sph(0xff2a1c, [0, -.3, .06], .12, [0, 0, 0], { glow: 1, boost: 1.8 }); }
  else if (id === 'sack') { b.lathe(RED, [[.001, -.34], [.26, -.33], [.36, -.12], [.3, .1], [.15, .24], [.2, .36], [.001, .3]], [0, 0, 0], [0, 0, 0], 1, { m: 'felt', seg: 18, ...n }).tor(GOLD, [0, .24, 0], .155, .035, [P / 2, 0, 0], n); star5(b, [0, -.06, .35], .14, .03, 0xffffff, [0, 0, 0], { m: 'icing', ...n }); }
  else if (id === 'sleigh') { b.limb(RED, [[-.36, .16, 0], [-.3, -.08, 0], [.12, -.12, 0], [.36, .06, 0]], [.12, .17, .17, .1], { n: 14, seg: 12, m: 'paint', ...n }); for (const e of SIDES) b.tube(0xffb81f, [[-.4, -.3, e * .15], [.2, -.3, e * .15], [.44, -.2, e * .15], [.42, 0, e * .15]], .026, { n: 14, seg: 6, m: 'gold', ...n }); gift(b, -.12, .02, 0, .22, .2, .22, 1, .3); }
  else if (id === 'bell') { bell(b, [0, -.32, 0], .62); for (const e of SIDES) b.sph(RED, [e * .14, .32, .1], [.16, .1, .06], [0, 0, e * .4], { m: 'felt', ...n }); }
  else { b.lathe(0x7a3a24, [[.001, -.36], [.32, -.36], [.34, -.28], [.24, -.18], [.001, -.18]], [0, 0, 0], [0, 0, 0], 1, { m: 'wood', seg: 20, ...n }).tor(GOLD, [0, -.2, 0], .25, .03, [P / 2, 0, 0], n).sph(SNOW, [0, -.1, 0], [.25, .1, .25], [0, 0, 0], { m: 'snow' }); for (let i = 0; i < 3; i++) b.cone(0x2c7a40, [0, .0 + i * .1, 0], .13 - i * .03, .15, [0, 0, 0], { m: 'leaf', seg: 9 }); b.tor(0xdff2ff, [0, .06, 0], .31, .014, [0, 0, 0], { m: 'ice', ...n }).tor(0xdff2ff, [0, .06, 0], .31, .014, [0, P / 2, 0], { m: 'ice', ...n }); for (let i = 0; i < 9; i++) b.sph(0xffffff, [Math.cos(i * 2.4) * .19, .06 + Math.sin(i * 1.7) * .19, Math.sin(i * 2.4) * .19], .018, [0, 0, 0], { glow: 1, lo: 1, boost: 1.4 }); }
}
/** A bone-shaped gingerbread treat with icing. far: the same with fewer corners. */
export function treatShape(b, far) {
  const c = 0xd98a3c, o = { m: 'cookie', snow: 0, jitter: 0, dirt: .3, lo: 1, ao: 0 }; b.cyl(c, [0, 0, 0], .075, .075, .34, [0, 0, P / 2], { ...o, seg: far ? 6 : 10 }); for (const x of SIDES) for (const y of SIDES) b.sph(c, [x * .19, y * .068, 0], [.092, .092, .08], [0, 0, 0], o);
  if (far) return; for (const s of SIDES) { const z = s * .078; b.tube(0xfffaf2, [[-.2, .1, z * .82], [-.13, .045, z], [0, .03, z], [.13, .045, z], [.2, .1, z * .82]], .012, { n: 10, seg: 4, m: 'icing', snow: 0 }).tube(0xfffaf2, [[-.2, -.1, z * .82], [-.13, -.045, z], [0, -.03, z], [.13, -.045, z], [.2, -.1, z * .82]], .012, { n: 10, seg: 4, m: 'icing', snow: 0 }); for (let i = -1; i < 2; i++) b.sph([RED, 0x2a9a4a, RED][i + 1], [i * .085, 0, z], [.02, .02, .012], [0, 0, 0], { lo: 1, m: 'candy', snow: 0 }); }
}
