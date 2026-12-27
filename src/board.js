// The leaderboard: shared by everybody when the game runs on its website, otherwise the best runs on this device.
const API = window.BOARD || null, WAIT = 15000; // build.mjs --site sets it
const get = (k, d) => { try { return JSON.parse(localStorage.getItem('choky.' + k)) ?? d; } catch { return d; } }, set = (k, v) => { try { localStorage.setItem('choky.' + k, JSON.stringify(v)); } catch { /* private mode */ } };
let me = get('player'); const player = () => { if (!me) { me = Array.from(crypto.getRandomValues(new Uint8Array(18)), b => b.toString(16).padStart(2, '0')).join(''); set('player', me); } return me; };
async function call(path, body) {
  const r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: { 'x-player': player(), ...(body ? { 'content-type': 'application/json' } : {}) }, body: body && JSON.stringify(body), signal: AbortSignal.timeout?.(WAIT) }), d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || r.status); return d;
}
let ticket = null;
export const board = {
  shared: !!API,
  get name() { return get('name', ''); }, set name(n) { set('name', n); },
  /** A ranked run begins. */
  begin() { ticket = API ? call('', { start: true }).then(d => d.ticket, () => null) : null; },
  /** Keeps a run on this device. Returns its place there, from 1. */
  keep(world, run) { const all = get('runs', {}), l = all[world] ||= [], r = { ...run, at: Date.now() }; l.push(r); l.sort((a, b) => b.score - a.score); const at = l.indexOf(r) + 1; l.length = Math.min(l.length, 20); set('runs', all); return at; },
  /** Sends a run to the shared board. */
  async post(world, run) { const t = await ticket; if (!t) throw new Error('offline'); const d = await call('', { ...run, world, name: board.name, ticket: t }); ticket = null; return d; },
  async list(world, span) { return span === 'here' ? { top: get('runs', {})[world] || [] } : call(`?world=${world}&span=${span}`); },
};
