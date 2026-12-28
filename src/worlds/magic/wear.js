// What every dog wears in Magic World. Built once for all of them, in the pose the dogs were sculpted in.
import { star5 } from '../../garden.js';
const P = Math.PI;
export const wear = {
  /** A small crooked night cap with stars on it. */
  hat: b => { const X = .035, Y = 1.185, Z = .53, C = 0x343f86, o = { m: 'felt', jitter: 0 }; b.limb(C, [[X, Y, Z], [X + .004, Y + .1, Z - .006], [X + .03, Y + .2, Z - .026], [X + .085, Y + .27, Z - .05], [X + .14, Y + .285, Z - .055]], [.098, .078, .05, .03, .012], { ...o, n: 20, seg: 16 }).tor(0xffc84a, [X, Y + .012, Z], .098, .015, [P / 2, 0, 0], { seg: 22, m: 'felt', jitter: 0 }).cyl(C, [X, Y - .004, Z], .158, .172, .012, [.04, 0, .03], { ...o, seg: 22 }); for (const [a, y, r, s] of [[1.5, .062, .09, .03], [2.9, .1, .078, .024], [4.5, .062, .09, .03], [.1, .085, .083, .024], [5.6, .15, .066, .02], [3.8, .16, .064, .02]]) star5(b, [X + Math.cos(a) * r, Y + y, Z + Math.sin(a) * r], s, .01, 0xffe08a, [0, P / 2 - a, 0], { m: 'gold' }); star5(b, [X + .15, Y + .27, Z - .055], .034, .014, 0xffe9a0, [0, .3, 0], { glow: 1, boost: 1.4 }); },
  /** Three glowing phoenix feathers while he flies. */
  flight: b => { for (const [x, l, c] of [[-.075, .3, 0xff9a3a], [0, .38, 0xffc84a], [.075, .3, 0xff7a4a]]) b.limb(c, [[x * .4, 1.18, .5], [x, 1.18 + l * .5, .46], [x * 2, 1.18 + l, .36]], [.012, .036, .004], { n: 9, seg: 7, glow: 1, boost: 1.25 }).sph(0xfff0b0, [x * 1.7, 1.18 + l * .84, .395], [.016, .026, .012], [0, 0, 0], { glow: 1, lo: 1, boost: 1.7 }); b.lights.push([0, 1.42, .42, 0xffa040, .6, 0]); },
  /** Tco's bandana, 1024 dots wide on a white ground: moons, stars, mushrooms and keys. */
  bandana(c) {
    const S = 1024; c.fillStyle = '#f3ecfa'; c.fillRect(0, 0, S, S); const star = (x, y, r, f) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .6283 - 1.57, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill(); };
    for (let r = 0; r < 5; r++) for (let i = 0; i < 5; i++) { const x = 60 + i * 215 + (r % 2) * 105, y = 100 + r * 205, k = (i + r * 2) % 3; if (k === 0) { c.fillStyle = '#4a4ab0'; c.beginPath(); c.arc(x, y, 58, 0, 7); c.fill(); c.fillStyle = '#f3ecfa'; c.beginPath(); c.arc(x + 26, y - 14, 50, 0, 7); c.fill(); } else if (k === 1) star(x, y, 56, '#e0a020'); else { c.fillStyle = '#e8dcc8'; c.fillRect(x - 13, y, 26, 48); c.fillStyle = '#a05ac0'; c.beginPath(); c.ellipse(x, y + 6, 54, 48, 0, Math.PI, 0); c.fill(); c.fillStyle = '#fff'; for (const [a, b] of [[-26, -8], [4, -24], [28, -6]]) { c.beginPath(); c.arc(x + a, y + b, 8, 0, 7); c.fill(); } } star(x + 104, y - 44, 16, '#4a4ab0'); star(x + 98, y + 70, 11, '#a05ac0'); }
  },
  /** The two colours of the ribbon that takes the next bump, and the bell on it. */
  scarf: [0x2f3a80, 0xffc84a],
  guard: (b, at) => { const s = .075, p = [at.x, at.y - .13, at.z + .035]; b.lathe(0xffd25a, [[.001, .12], [.55, .02], [.62, 0], [.46, .2], [.36, .5], [.3, .84], [.16, 1], [.001, 1.02]].map(([a, h]) => [a * s, h * s]), p, [0, 0, 0], 1.5, { seg: 14, m: 'gold' }).sph(0xfff0b0, [p[0], p[1] - .004, p[2]], .018, [0, 0, 0], { glow: 1, lo: 1, boost: 1.6 }); },
};
