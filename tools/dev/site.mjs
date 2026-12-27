// The website with its leaderboard on this computer, without Vercel: public/ plus api/scores.js, with a small stand-in for the Redis database that forgets everything at the end. node build.mjs --site && node tools/dev/site.mjs   then open http://localhost:5188
import { createServer } from 'node:http'; import { existsSync, readFileSync } from 'node:fs';
if (process.env.STOP) setTimeout(() => process.exit(), process.env.STOP * 1000); // for tests
const sets = new Map(), hashes = new Map(), words = new Map(), of = (m, k, make) => { if (!m.has(k)) m.set(k, make()); return m.get(k); }, order = k => [...of(sets, k, () => new Map())].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? 1 : -1));
const DB = {
  ZADD(k, gt, ch, n, id) { const z = of(sets, k, () => new Map()), old = z.get(id); if (old !== undefined && old >= +n) return 0; z.set(id, +n); return 1; },
  ZRANGE: (k, a, b) => order(k).slice(+a, +b + 1).flatMap(([id, n]) => [id, String(n)]), ZCARD: k => order(k).length, ZREVRANK: (k, id) => { const i = order(k).findIndex(x => x[0] === id); return i < 0 ? null : i; }, ZSCORE: (k, id) => { const n = of(sets, k, () => new Map()).get(id); return n === undefined ? null : String(n); },
  HSET(k, f, v) { of(hashes, k, () => new Map()).set(f, v); return 1; }, HGET: (k, f) => of(hashes, k, () => new Map()).get(f) ?? null, HMGET: (k, ...f) => f.map(x => of(hashes, k, () => new Map()).get(x) ?? null),
  SET(k, v, ...o) { if (o.includes('NX') && words.has(k)) return null; words.set(k, v); return 'OK'; }, INCR(k) { const n = +(words.get(k) || 0) + 1; words.set(k, n); return n; }, EXPIRE: () => 1,
};
const body = q => new Promise(r => { let s = ''; q.on('data', d => { s += d; }); q.on('end', () => r(s)); }), PORT = +(process.env.PORT || 5188), TYPES = { html: 'text/html; charset=utf-8', png: 'image/png', webmanifest: 'application/manifest+json' };
const db = createServer(async (q, r) => { const l = JSON.parse(await body(q)); r.end(JSON.stringify(l.map(([c, ...a]) => DB[c] ? { result: DB[c](...a.map(String)) } : { error: 'ERR unknown command ' + c }))); }); await new Promise(r => db.listen(0, '127.0.0.1', r));
if (!process.env.NODB) { process.env.KV_REST_API_URL = 'http://127.0.0.1:' + db.address().port; process.env.KV_REST_API_TOKEN = 'only-for-this-computer'; } const api = await import('../../api/scores.js');
createServer(async (q, r) => {
  const u = new URL(q.url, 'http://localhost'); if (u.pathname === '/api/scores') { const f = api[q.method]; if (!f) { r.writeHead(405); return r.end(); } const a = await f(new Request(u, { method: q.method, headers: q.headers, ...(q.method === 'POST' ? { body: await body(q) } : {}) })); r.writeHead(a.status, Object.fromEntries(a.headers)); return r.end(await a.text()); }
  const file = 'public' + (u.pathname === '/' ? '/index.html' : u.pathname); if (u.pathname.includes('..') || !existsSync(file)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[file.split('.').pop()] || 'text/plain' }); r.end(readFileSync(file));
}).listen(PORT, '127.0.0.1', () => console.log('http://localhost:' + PORT));
