// What every dog wears in Underfoot. Built once for all of them, in the pose the dogs were sculpted in.
import { P, few } from './kit.js';
import { plane, plasters } from './powers.js';
const { sin, cos } = Math, X = .035, Y = 1.185, Z = .53;
export const wear = {
  /** A thimble. The best helmet there is at this size. */
  hat: b => { const t = [-.1, 0, .09], S = { m: 'gold', jitter: 0 }; b.lathe(0xe8b64a, [[.158, -.02], [.168, 0], [.155, .02], [.14, .12], [.12, .2], [.07, .238], [.001, .245]], [X, Y, Z - .01], t, 1, { seg: 24, ...S }).tor(0xf4d078, [X, Y - .004, Z - .01], .162, .012, [P / 2 - .1, .09, 0], { seg: 26, ...S }); for (let r = 0; r < 3; r++) for (let i = 0; i < few(9, 13); i++) { const a = (i + r * .5) / few(9, 13) * 2 * P, q = [.146, .137, .127][r], y = .07 + r * .048; b.sph(0x9a6a1c, [X + cos(a) * q - y * .09, Y + y, Z - .01 + sin(a) * q - y * .1], [.011, .011, .011], [0, 0, 0], { lo: 1, ...S }); } },
  /** A paper plane on his head, nose first. */
  flight: b => { plane(b, [X, Y + .1, Z - .02], .62, [-.12, 0, 0]); b.lights.push([X, Y + .14, Z, 0xbfe6ff, .5, 0]); },
  /** Tco's bandana, 1024 dots wide: a picnic cloth, and an ant parade that goes all the way round. */
  bandana(c) { const S = 1024, n = 16, k = S / n; c.fillStyle = '#f6ead2'; c.fillRect(0, 0, S, S); c.fillStyle = 'rgba(214,58,44,.62)'; for (let i = 0; i < n; i += 2) { c.fillRect(i * k, 0, k, S); c.fillRect(0, i * k, S, k); } const bug = (x, y, a, load) => { c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = c.fillStyle = '#33201c'; c.lineWidth = 6; for (const e of [-1, 1]) for (let i = -1; i < 2; i++) { c.beginPath(); c.moveTo(i * 9, 0); c.lineTo(i * 18, e * 26); c.stroke(); } for (const [u, r] of [[-26, 17], [0, 11], [22, 14]]) { c.beginPath(); c.arc(u, 0, r, 0, 7); c.fill(); } if (load) { c.fillStyle = load; c.beginPath(); c.arc(-4, -4, 19, 0, 7); c.fill(); } c.restore(); }; for (let i = 0; i < 9; i++) { const u = 90 + i * 105; bug(u, 60, 0, i % 3 ? 0 : '#ffd24a'); bug(S - u, S - 60, P, i % 3 === 1 ? '#7fc9ae' : 0); bug(S - 60, u, P / 2, i % 3 === 2 ? '#ffd24a' : 0); bug(60, S - u, -P / 2, i % 3 ? 0 : '#f09aa6'); } c.fillStyle = '#2f8f94'; for (let i = 0; i < 16; i++) { const x = 232 + (i % 4) * 186, y = 232 + (i >> 2) * 186; c.beginPath(); c.arc(x, y + 12, 25, 0, 7); c.fill(); for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(x - 33 + j * 22, y - 22 - (j % 3 ? 11 : 0), 11, 0, 7); c.fill(); } } },
  /** The two colours of the ribbon that takes the next bump, and the plasters on it. */
  scarf: [0xf2a27a, 0xfff0e0],
  guard: (b, at) => plasters(b, [at.x, at.y - .08, at.z + .045], .3),
};
