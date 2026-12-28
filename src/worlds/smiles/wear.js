// What every dog wears in Land of Smiles. Built once for all of them, in the pose the dogs were sculpted in.
import { bangfai, yadom } from './powers.js';
const P = Math.PI;
export const wear = {
  /** A farmer's hat of palm leaves, small and a little crooked. */
  hat: b => { const X = .035, Y = 1.185, Z = .53, C = 0xe0bc6a, o = { m: 'thatch', jitter: 0 }; b.lathe(C, [[.2, -.012], [.208, 0], [.12, .06], [.1, .075], [.092, .135], [.07, .155], [.001, .16]], [X, Y, Z], [.04, 0, .05], 1, { ...o, seg: 24 }).lathe(0xc89a48, [[.001, .05], [.1, .045], [.2, -.012]], [X, Y - .002, Z], [.04, 0, .05], 1, { ...o, seg: 24 }).tor(0xd2352c, [X, Y + .078, Z], .1, .014, [P / 2 + .04, .05, 0], { seg: 22, m: 'cloth', jitter: 0 }).tor(0xb08038, [X, Y - .004, Z], .204, .008, [P / 2 + .04, .05, 0], { seg: 26, ...o }); for (const r of [.13, .165]) b.tor(0xc89a48, [X, Y + .058 - (r - .12) * .68, Z], r, .004, [P / 2 + .04, .05, 0], { seg: 24, ...o }); b.sph(0xffa01a, [X + .07, Y + .1, Z + .075], [.028, .026, .022], [0, 0, 0], { m: 'felt', lo: 1 }).sph(0x4a8a44, [X + .092, Y + .085, Z + .06], [.024, .008, .014], [0, .6, .4], { m: 'leaf', lo: 1 }); },
  /** Three little rockets while he flies. */
  flight: b => { bangfai(b, 0, 1.4, .46, .42, 0xd2352c); for (const e of [-1, 1]) bangfai(b, e * .1, 1.34, .46, .34, e > 0 ? 0xffb01a : 0x3a8ae0); b.lights.push([0, 1.22, .42, 0xffa040, .6, 0]); },
  /** Tco's bandana, 1024 dots wide: the checked cloth that is a belt, a towel, a hammock and a hat. */
  bandana(c) { const S = 1024; c.fillStyle = '#fbf3e2'; c.fillRect(0, 0, S, S); const n = 8, w = S / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = x % 2, d = y % 2; if (a) { c.fillStyle = 'rgba(200,36,48,.62)'; c.fillRect(x * w, y * w, w, w); } if (d) { c.fillStyle = 'rgba(200,36,48,.62)'; c.fillRect(x * w, y * w, w, w); } if (a && d) { c.fillStyle = 'rgba(30,50,130,.7)'; c.fillRect(x * w + w * .14, y * w + w * .14, w * .72, w * .72); } } c.strokeStyle = 'rgba(255,220,120,.85)'; c.lineWidth = 7; for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(i * w + w / 2, 0); c.lineTo(i * w + w / 2, S); c.moveTo(0, i * w + w / 2); c.lineTo(S, i * w + w / 2); c.stroke(); } },
  /** The two colours of the ribbon that takes the next bump, and the inhaler on it. */
  scarf: [0x2a9a6a, 0xf8ecd2],
  guard: (b, at) => yadom(b, [at.x, at.y - .09, at.z + .045], .17),
};
