// Reads the packed animals.
import * as THREE from 'three';
/** b: packed bytes, or the same as base64 text, which is only turned into bytes here. */
export const inflate = async b => new Response(new Blob([typeof b === 'string' ? Uint8Array.from(atob(b.trim()), c => c.charCodeAt(0)) : b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
export function unpack(buf) {
  const dv = new DataView(buf), hl = dv.getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), base = 4 + hl, A = (T, [o, n]) => new T(buf, base + o, n);
  const mesh = {}; for (const [k, m] of Object.entries(head.mesh)) { const g = new THREE.BufferGeometry(), q = new THREE.InterleavedBuffer ? A(Uint16Array, m.P) : 0, p = new Float32Array(m.n * 3); for (let i = 0; i < m.n; i++) for (let j = 0; j < 3; j++) p[i * 3 + j] = m.lo[j] + q[i * 4 + j] / 65535 * m.sz; g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(A(Int8Array, m.N), 4, true)); if (m.U) g.setAttribute('uv', new THREE.BufferAttribute(A(Uint16Array, m.U), 2, true)); if (m.J) { g.setAttribute('skinIndex', new THREE.BufferAttribute(A(Uint8Array, m.J), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(A(Uint8Array, m.W), 4, true)); } g.setAttribute('color', new THREE.BufferAttribute(A(Uint8Array, m.C), 4, true)); if (m.F) g.setAttribute('comb', new THREE.BufferAttribute(A(Int8Array, m.F), 4, true)); g.setIndex(new THREE.BufferAttribute(A(m.wide ? Uint32Array : Uint16Array, m.I), 1)); mesh[k] = g; }
  return { mesh, sk: head.sk };
}
