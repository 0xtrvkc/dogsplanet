// What every dog wears in Lullwood. Built once for all of them, in the pose the dogs were sculpted in.
import { P, ring, petal, dot, MILK, ROSE, BUTTER, HONEY, STEM, LILAC } from './kit.js';
import { samara, clover } from './powers.js';
const X = .035, Y = 1.185, Z = .53;
export const wear = {
  /** A wreath of wild flowers. */
  hat: b => { b.tor(0x6a9a4a, [X, Y + .012, Z], .155, .024, [P / 2 + .06, .05, 0], { seg: 26, m: 'leaf', jitter: 0 }); for (let i = 0; i < 10; i++) { const a = i * .628, p = [X + Math.cos(a) * .16, Y + .024 - Math.sin(a) * .008, Z + Math.sin(a) * .16], d = [Math.cos(a) * .8, 1, Math.sin(a) * .8], big = i % 2 === 0; if (big) { ring(b, petal(.42, .35, .4, .2), [MILK, ROSE, BUTTER, LILAC, 0xff8a5a][i / 2], p, d, 6, .066, { jitter: 0 }); dot(b, HONEY, p.map((v, k) => v + d[k] * .012), .014, [0, 0, 0], { m: 'felt' }); } else ring(b, petal(.36, .3, .6, .2, .75), STEM, p, d, 3, .06, { m: 'leaf', jitter: 0 }, a); } },
  /** Two maple seeds on the head, like a propeller. */
  flight: b => { b.limb(0x8a5a2a, [[X, Y + .02, Z - .04], [X, Y + .1, Z - .04], [X, Y + .17, Z - .04]], [.02, .016, .02], { n: 4, seg: 6, m: 'wood' }); for (const e of [0, 1]) samara(b, [X, Y + .18, Z - .04], .46, [-P / 2 + .15, 0, e * P + .4], e ? 0xff9a3a : 0xffb83a); b.lights.push([X, Y + .18, Z - .04, 0xffd070, .6, 0]); },
  /** Tco's bandana, 1024 dots wide: a night garden with a moon in every corner. */
  bandana(c) { const S = 1024, R = Math.random; c.fillStyle = '#2f5a58'; c.fillRect(0, 0, S, S); for (let i = 0; i < 90; i++) { const x = R() * S, y = R() * S, l = 40 + R() * 60, a = R() * 6.3; c.strokeStyle = i % 2 ? '#4a8a6a' : '#3f7462'; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + .7) * l * 1.5, y + Math.sin(a + .7) * l * 1.5); c.stroke(); } for (let i = 0; i < 70; i++) { const x = (i * 377) % S, y = (i * 611) % S, r = 17 + (i % 4) * 6, n = 5 + i % 3; c.fillStyle = ['#ffd27a', '#f8a4bc', '#fff4e0', '#c8b0f8'][i % 4]; for (let k = 0; k < n; k++) { const a = k / n * 6.283 + i; c.beginPath(); c.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .85, r * .5, a, 0, 7); c.fill(); } c.fillStyle = '#ff8a4a'; c.beginPath(); c.arc(x, y, r * .45, 0, 7); c.fill(); } c.strokeStyle = '#fff0c8'; c.lineWidth = 14; c.strokeRect(26, 26, S - 52, S - 52); for (const x of [90, S - 90]) for (const y of [90, S - 90]) { c.fillStyle = '#fff0c8'; c.beginPath(); c.arc(x, y, 44, 0, 7); c.fill(); c.fillStyle = '#2f5a58'; c.beginPath(); c.arc(x + 18, y - 10, 38, 0, 7); c.fill(); } },
  /** The two colours of the ribbon that takes the next bump, and the clover on it. */
  scarf: [0x54b84a, 0xf4fbe0],
  guard: (b, at) => clover(b, [at.x, at.y - .08, at.z + .045], .15),
};
