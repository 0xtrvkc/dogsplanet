// Packs meshes into one small binary file.
import fs from 'node:fs'; import { sub, add, mul, dot, cross, norm, len } from './solid.mjs';
export class Pack {
  constructor() { this.head = { mesh: {}, sk: {} }; this.parts = []; this.at = 0; }
  put(a) { const pad = (4 - this.at % 4) % 4; if (pad) { this.parts.push(Buffer.alloc(pad)); this.at += pad; } const o = this.at; this.parts.push(Buffer.from(a.buffer, a.byteOffset, a.byteLength)); this.at += a.byteLength; return [o, a.length]; }
  mesh(name, m, skinned = true) {
    const n = m.P.length, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const p of m.P) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p[k]); hi[k] = Math.max(hi[k], p[k]); } const sz = Math.max(...sub(hi, lo)) || 1;
    const P = new Uint16Array(n * 4), N = new Int8Array(n * 4), U = new Uint16Array(n * 2), J = new Uint8Array(n * 4), W = new Uint8Array(n * 4), C = new Uint8Array(n * 4).fill(255);
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { P[i * 4 + k] = Math.round((m.P[i][k] - lo[k]) / sz * 65535); N[i * 4 + k] = Math.round(m.N[i][k] * 127); } if (m.U) { U[i * 2] = Math.round(Math.max(0, Math.min(1, m.U[i][0])) * 65535); U[i * 2 + 1] = Math.round(Math.max(0, Math.min(1, m.U[i][1])) * 65535); } if (m.C) for (let k = 0; k < m.C[i].length; k++) C[i * 4 + k] = Math.round(Math.max(0, Math.min(1, m.C[i][k])) * 255);
      if (skinned) { const l = [...m.W[i]].map((w, b) => [w, b]).sort((a, b) => b[0] - a[0]).slice(0, 4), t = l.reduce((a, b) => a + b[0], 0) || 1; let left = 255; l.forEach(([w, b], k) => { const q = k ? Math.round(w / t * 255) : 0; J[i * 4 + k] = b; W[i * 4 + k] = q; if (k) left -= q; }); W[i * 4] = left; } }
    const I = n < 65536 ? Uint16Array.from(m.I) : Uint32Array.from(m.I); this.head.mesh[name] = { n, lo, sz, P: this.put(P), N: this.put(N), ...(m.U ? { U: this.put(U) } : {}), ...(skinned ? { J: this.put(J), W: this.put(W) } : {}), C: this.put(C), ...(m.F ? { F: this.put(Int8Array.from(m.F.flatMap(f => [...f.map(v => Math.round(v * 127)), 0]))) } : {}), I: this.put(I), wide: n >= 65536 }; return this;
  }
  save(file) { const h = Buffer.from(JSON.stringify(this.head)), pad = Buffer.alloc((4 - (h.length + 4) % 4) % 4, 32), l = Buffer.alloc(4); l.writeUInt32LE(h.length + pad.length); const b = Buffer.concat([l, h, pad, ...this.parts]); fs.writeFileSync(file, b); return b.length; }
}
/** How much open sky each point sees. This is what makes folds look deep. */
export function shade(meshes, targets = meshes, rays = 40, reach = .35) {
  const T = []; for (const m of meshes) for (let i = 0; i < m.I.length; i += 3) T.push([m.P[m.I[i]], m.P[m.I[i + 1]], m.P[m.I[i + 2]]]); const c = .05, g = new Map(), key = (x, y, z) => x + y * 4096 + z * 16777216 + 1e9; const off = 1000;
  T.forEach((t, i) => { const L = [0, 1, 2].map(k => Math.floor(Math.min(t[0][k], t[1][k], t[2][k]) / c) + off), H = [0, 1, 2].map(k => Math.floor(Math.max(t[0][k], t[1][k], t[2][k]) / c) + off); for (let x = L[0]; x <= H[0]; x++) for (let y = L[1]; y <= H[1]; y++) for (let z = L[2]; z <= H[2]; z++) { const k = key(x, y, z); if (!g.has(k)) g.set(k, []); g.get(k).push(i); } });
  const D = Array.from({ length: rays }, (_, i) => { const y = 1 - 2 * (i + .5) / rays, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r]; });
  const hit = (o, d) => { let last = ''; const seen = new Set(); for (let s = 0; s < reach; s += c * .5) { const x = Math.floor((o[0] + d[0] * s) / c) + off, y = Math.floor((o[1] + d[1] * s) / c) + off, z = Math.floor((o[2] + d[2] * s) / c) + off, k = key(x, y, z); if (k === last) continue; last = k; for (const i of g.get(k) || []) { if (seen.has(i)) continue; seen.add(i); const [a, b, e] = T[i], e1 = sub(b, a), e2 = sub(e, a), p = cross(d, e2), det = dot(e1, p); if (Math.abs(det) < 1e-12) continue; const t = sub(o, a), u = dot(t, p) / det; if (u < 0 || u > 1) continue; const q = cross(t, e1), v = dot(d, q) / det; if (v < 0 || u + v > 1) continue; const w = dot(e2, q) / det; if (w > .002 && w < reach) return w / reach; } } return 1; };
  for (const m of targets) { m.A = m.P.map((p, i) => { const n = m.N[i], o = add(p, mul(n, .006)); let a = 0, t = 0; for (const d of D) { const f = dot(d, n); if (f < .08) continue; const w = f * (d[1] < 0 ? .6 : 1); t += w; a += w * hit(o, d); } return t ? .22 + .78 * a / t : 1; }); } 
}
