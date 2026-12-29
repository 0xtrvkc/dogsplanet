// What every place in Lullwood shares: how to fill a picture for the ground, and how to do a thing once for each side.
import { blot, fill, HANG } from '../../parts.js';
import { SIDES } from './kit.js';
export { blot, fill, HANG };
/** Once for each side: s is -1 or 1, k is 0 or 1. */
export const both = f => SIDES.forEach((s, k) => f(s, k));
/** Several pictures on top of each other. */
export const over = (...f) => c => f.forEach(g => g(c));
/** Petals, leaves or scales that lie about. They go on over the edge. */
export const strewn = (cols, n, s, k = .55) => c => { for (let i = 0; i < n; i++) { const x = Math.random() * 512, y = Math.random() * 512, a = Math.random() * 6.3, r = s * (.6 + Math.random() * .7); c.fillStyle = cols[i % cols.length]; for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { if (x + dx < -r || x + dx > 512 + r || y + dy < -r || y + dy > 512 + r) continue; c.beginPath(); c.ellipse(x + dx, y + dy, r, r * k, a, 0, 7); c.fill(); } } };
