// The shared leaderboard, as one Vercel function. The scores are a file in this game's own GitHub repository: scores.json on the branch "scores". The function changes it with the token in SCORES_TOKEN, which never leaves the server. docs/leaderboard.md says how to switch it on.
import { createHmac, createHash, randomBytes, timingSafeEqual } from 'node:crypto';

const WORLDS = ['christmas', 'magic', 'smiles', 'lullwood', 'underfoot', 'time', 'body', 'salty']; // a new world needs its id here to get a board of its own
const TOP = 50, KEEP = 200, WEEKS = 3, FRESH = 10_000, HOUR = 3600, WEEK = 7 * 24 * HOUR; // KEEP: places on each board. FRESH: how long a copy of the file is good enough to show, in ms
const token = () => process.env.SCORES_TOKEN, REPO = process.env.SCORES_REPO || '0xtrvkc/dogsplanet', BRANCH = 'scores', FILE = `${process.env.SCORES_API || 'https://api.github.com'}/repos/${REPO}/contents/scores.json`;
const BY = { name: 'Dog\'s Planet', email: 'leaderboard@dogsplanet.invalid' }; // without this GitHub would write the token owner's name and address on every save
const say = (data, status = 200) => Response.json(data, { status, headers: { 'cache-control': 'no-store' } }), sleep = ms => new Promise(r => setTimeout(r, ms));
class Refused extends Error { constructor(why, status = 400) { super(why); this.status = status; } }

// ---------- the file ----------
let copy = null; // { doc, sha, at }: the file as this server last saw it
const github = (more = {}, q = '') => fetch(FILE + q, { ...more, cache: 'no-store', signal: AbortSignal.timeout(5000), headers: { authorization: 'Bearer ' + token(), accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28', 'user-agent': 'dogs-planet-leaderboard' } });
async function load(age = 0) {
  if (copy && Date.now() - copy.at < age) return copy; const r = await github({}, '?ref=' + BRANCH); if (r.status === 404) return copy = { doc: {}, sha: undefined, at: Date.now() }; if (!r.ok) throw new Error('GitHub said ' + r.status + ' to reading');
  const d = await r.json(); return copy = { doc: JSON.parse(Buffer.from(d.content, 'base64').toString() || '{}'), sha: d.sha, at: Date.now() };
}
/** One player to a line, so the file is easy to read and to mend by hand. */
const write = doc => '{\n' + Object.entries(doc).map(([k, rows]) => JSON.stringify(k) + ': [\n' + rows.map(r => JSON.stringify(r)).join(',\n') + '\n]').join(',\n') + '\n}\n';
/**
 * Scores that arrive together go into the file together. GitHub only takes a save that is made from the newest file, so when another server was quicker the newest one is read and the scores are put into that: nobody's score gets lost.
 * change(doc) returns [did it change anything, the answer].
 */
let queue = [], busy = false;
const save = change => new Promise((yes, no) => { queue.push({ change, yes, no }); if (!busy) work(); });
async function work() {
  busy = true; while (queue.length) { const jobs = queue; queue = []; try { await put(jobs); } catch (e) { copy = null; for (const j of jobs) j.no(e); } } busy = false;
}
async function put(jobs) {
  for (let go = 0; go < 7; go++) {
    if (go) await sleep(100 * 1.6 ** go * (.5 + Math.random())); const { doc: old, sha } = await load(go ? 0 : FRESH), doc = structuredClone(old); let changed = false;
    const out = jobs.map(j => { try { const [did, answer] = j.change(doc); changed ||= did; return () => j.yes(answer); } catch (e) { return () => j.no(e); } }); if (!changed) return out.forEach(f => f());
    for (const k in doc) { const w = +k.split('/w')[1]; if (w && w <= week() - WEEKS) delete doc[k]; }
    const r = await github({ method: 'PUT', body: JSON.stringify({ message: 'Save a score', branch: BRANCH, sha, content: Buffer.from(write(doc)).toString('base64'), committer: BY, author: BY }) });
    if (r.ok) { copy = { doc, sha: (await r.json()).content.sha, at: Date.now() }; return out.forEach(f => f()); } if (r.status !== 409 && r.status !== 422) throw new Error('GitHub said ' + r.status + ' to saving'); copy = null;
  }
  throw new Error('the file kept changing');
}

// ---------- a run gets a ticket when it starts, so a score needs a run that really took its time ----------
const sign = text => createHmac('sha256', 'dogs-planet:' + token()).update(text).digest('base64url'), hash = (s, n) => createHash('sha256').update(s).digest('base64url').slice(0, n);
const ticket = () => { const t = Date.now() + '.' + randomBytes(9).toString('base64url'); return t + '.' + sign(t); };
function readTicket(s) {
  const [at, id, mark] = String(s || '').split('.'), good = Buffer.from(sign(at + '.' + id)), is = Buffer.from(mark || ''); if (good.length !== is.length || !timingSafeEqual(good, is)) throw new Refused('ticket');
  const age = (Date.now() - at) / 1000; if (!(age >= 0 && age < 6 * HOUR)) throw new Refused('old ticket'); return { id: hash(id, 10), age };
}
/** Could a dog have done this? Generous, because it only has to stop made-up numbers. */
export function possible({ score, far, treats }, age) { return [score, far, treats].every(n => Number.isSafeInteger(n) && n >= 0) && far <= age * 45 + 150 && treats <= far * 1.5 + 200 && score <= far * 70 + 4000; }


const RUDE = /fuck|shit|cunt|nigg|fagg|bitch|whore|(?<!g)rape|nazi|hitler|penis|vagina|dick(?!e)|cock(?!er|ap)|asshole/;
/** Letters and digits of any language, a few signs, 14 at most. Empty if nothing is left or it is rude. */
export function cleanName(s) { const n = Array.from(String(s || '').normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} ._'’!-]/gu, '').replace(/\p{M}{4,}/gu, '').replace(/\s+/g, ' ').trim()).slice(0, 14).join('').trim(); const flat = n.toLowerCase().replace(/[013457]/g, c => 'oieast'['013457'.indexOf(c)]).replace(/[^\p{L}]/gu, ''); return !/[\p{L}\p{N}]/u.test(n) || RUDE.test(flat) ? '' : n; }

/** Weeks begin on Monday, 00:00 UTC. */
const week = () => Math.floor((Date.now() / 1000 - 4 * 24 * HOUR) / WEEK);
const keyOf = (world, span) => world + '/' + (span === 'all' ? 'all' : 'w' + week());
/** A player is a long random word that only his own browser knows. The file gets its hash, which can't be turned back, so nobody can play as somebody else. */
const playerOf = s => /^[\w-]{16,64}$/.test(s || '') ? hash(s, 22) : null;

// Floods are stopped by each server for itself: addresses are never written down anywhere.
const seen = new Map();
function once(key, secs, most = 1) { const now = Date.now(); if (seen.size > 5000) for (const [k, v] of seen) if (v.until < now) seen.delete(k); let s = seen.get(key); if (!s || s.until < now) seen.set(key, s = { n: 0, until: now + secs * 1000 }); return ++s.n <= most; }
function limit(request, what, most, secs) { const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'; if (!once(what + ' ' + ip, secs, most)) throw new Refused('too many', 429); }
const worldOf = w => { if (!WORLDS.includes(w)) throw new Refused('world'); return w; };

export async function GET(request) {
  return guard(async () => {
    const q = new URL(request.url).searchParams, key = keyOf(worldOf(q.get('world')), q.get('span')), me = playerOf(request.headers.get('x-player')), rows = (await load(FRESH)).doc[key] || [], i = rows.findIndex(r => r.id === me);
    return say({ top: rows.slice(0, TOP).map(r => ({ name: r.name, dog: r.dog, far: r.far, score: r.score, ...(r.id === me ? { you: true } : {}) })), count: rows.length, you: i < 0 ? null : { rank: i + 1, score: rows[i].score } });
  });
}
export async function POST(request) {
  return guard(async () => {
    const text = await request.text(); if (text.length > 2000) throw new Refused('too long'); let b; try { b = JSON.parse(text); } catch { throw new Refused('not json'); } if (!b || typeof b !== 'object') throw new Refused('not json');
    if (b.start) { limit(request, 'start', 120, 600); return say({ ticket: ticket() }); }
    const world = worldOf(b.world), id = playerOf(request.headers.get('x-player')); if (!id) throw new Refused('player'); const name = cleanName(b.name); if (!name) throw new Refused('name');
    const t = readTicket(b.ticket); if (!possible(b, t.age)) throw new Refused('impossible'); limit(request, 'post', 40, 600); if (!once('ticket ' + t.id, 6 * HOUR)) throw new Refused('used ticket');
    const row = { id, name, dog: /^[a-z]{1,16}$/.test(b.dog) ? b.dog : 'choky', score: b.score, far: b.far, run: t.id };
    return say(await save(doc => {
      const out = {}; let did = false; if (Object.values(doc).some(l => l.some(r => r.run === t.id))) throw new Refused('used ticket');
      for (const span of ['week', 'all']) {
        const l = doc[keyOf(world, span)] ||= [], old = l.find(r => r.id === id); let best = false; if (!old || b.score > old.score) { if (old) l.splice(l.indexOf(old), 1); const at = l.findIndex(r => r.score < b.score); l.splice(at < 0 ? l.length : at, 0, row); best = l.indexOf(row) < KEEP; l.length = Math.min(l.length, KEEP); did ||= best; } else if (old.name !== name) { old.name = name; did = true; } // only his best run stays, but a new name shows at once
        out[span] = { rank: l.findIndex(r => r.id === id) + 1 || null, best };
      }
      return [did, out];
    }));
  });
}
async function guard(f) {
  if (!token()) return say({ error: 'no database' }, 503);
  try { return await f(); } catch (e) { if (e instanceof Refused) return say({ error: e.message }, e.status); console.error(e); return say({ error: 'database' }, 502); }
}
