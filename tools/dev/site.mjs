// The website with its leaderboard on this computer, without Vercel: public/ plus api/scores.js, with a small stand-in for GitHub that forgets everything at the end. node build.mjs --site && node tools/dev/site.mjs   then open http://localhost:5188
import { createServer } from 'node:http'; import { existsSync, readFileSync } from 'node:fs';
if (process.env.STOP) setTimeout(() => process.exit(), process.env.STOP * 1000); // for tests
const body = q => new Promise(r => { let s = ''; q.on('data', d => { s += d; }); q.on('end', () => r(s)); }), PORT = +(process.env.PORT || 5188), TYPES = { html: 'text/html; charset=utf-8', png: 'image/png', webmanifest: 'application/manifest+json' };
// GitHub's part: one file that only takes a save made from its newest version. RIVAL=1: now and then another server is quicker, like in real life. GET /file shows the file.
let text = '{}', sha = 'sha0', n = 0, saves = 0, clashes = 0; const mark = () => { sha = 'sha' + ++n; };
const hub = createServer(async (q, r) => {
  const end = (s, o) => { r.writeHead(s, { 'content-type': 'application/json' }); r.end(JSON.stringify(o)); }; await new Promise(f => setTimeout(f, 15)); if (q.url === '/file') return end(200, { text, saves, clashes }); if (q.headers.authorization !== 'Bearer only-for-this-computer') return end(401, {});
  if (q.method === 'GET') return end(200, { content: Buffer.from(text).toString('base64').replace(/.{60}/g, '$&\n'), sha }); const b = JSON.parse(await body(q)); if (b.branch !== 'scores' || !b.committer || !b.author) return end(400, {});
  if (process.env.RIVAL && Math.random() < .4) { const o = JSON.parse(text), l = o['christmas/all'] ||= []; l.push({ id: 'rival' + n, name: 'Rival', dog: 'cony', score: 1, far: 1, run: 'rival' + n }); text = JSON.stringify(o); mark(); }
  if (b.sha !== sha) { clashes++; return end(409, {}); } text = Buffer.from(b.content, 'base64').toString(); JSON.parse(text); mark(); saves++; end(200, { content: { sha } });
}); await new Promise(r => hub.listen(+(process.env.HUB || 0), '127.0.0.1', r));
delete process.env.SCORES_TOKEN; process.env.SCORES_API = 'http://127.0.0.1:' + hub.address().port; if (!process.env.NODB) process.env.SCORES_TOKEN = 'only-for-this-computer'; const api = await import('../../api/scores.js');
createServer(async (q, r) => {
  const u = new URL(q.url, 'http://localhost'); if (u.pathname === '/api/scores') { const f = api[q.method]; if (!f) { r.writeHead(405); return r.end(); } const a = await f(new Request(u, { method: q.method, headers: q.headers, ...(q.method === 'POST' ? { body: await body(q) } : {}) })); r.writeHead(a.status, Object.fromEntries(a.headers)); return r.end(await a.text()); }
  const file = 'public' + (u.pathname === '/' ? '/index.html' : u.pathname); if (u.pathname.includes('..') || !existsSync(file)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[file.split('.').pop()] || 'text/plain' }); r.end(readFileSync(file));
}).listen(PORT, '127.0.0.1', () => console.log('http://localhost:' + PORT));
