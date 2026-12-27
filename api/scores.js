// The shared leaderboard, as one Vercel function. It keeps its scores in a Redis database from the Vercel Marketplace (Upstash), which fills in the two settings below by itself. docs/leaderboard.md says how to switch it on.
import { createHmac, createHash, randomBytes, timingSafeEqual } from 'node:crypto';

const WORLDS = ['christmas']; // a new world needs its id here to get a board of its own
const TOP = 50, HOUR = 3600, WEEK = 7 * 24 * HOUR;
const settings = () => ({ url: process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, key: process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN });
const say = (data, status = 200) => Response.json(data, { status, headers: { 'cache-control': 'no-store' } });
class Refused extends Error { constructor(why, status = 400) { super(why); this.status = status; } }

async function redis(...commands) {
  const { url, key } = settings(), r = await fetch(url.replace(/\/$/, '') + '/pipeline', { method: 'POST', headers: { authorization: 'Bearer ' + key }, body: JSON.stringify(commands) });
  if (!r.ok) throw new Error('database said ' + r.status); return (await r.json()).map(x => { if (x.error) throw new Error(x.error); return x.result; });
}

// ---------- a run gets a ticket when it starts, so a score needs a run that really took its time ----------
const sign = text => createHmac('sha256', 'dogs-planet:' + settings().key).update(text).digest('base64url');
const ticket = () => { const t = Date.now() + '.' + randomBytes(9).toString('base64url'); return t + '.' + sign(t); };
function readTicket(s) {
  const [at, id, mark] = String(s || '').split('.'), good = Buffer.from(sign(at + '.' + id)), is = Buffer.from(mark || ''); if (good.length !== is.length || !timingSafeEqual(good, is)) throw new Refused('ticket');
  const age = (Date.now() - at) / 1000; if (!(age >= 0 && age < 6 * HOUR)) throw new Refused('old ticket'); return { id, age };
}
/** Could a dog have done this? Generous, because it only has to stop made-up numbers. */
export function possible({ score, far, treats }, age) { return [score, far, treats].every(n => Number.isSafeInteger(n) && n >= 0) && far <= age * 45 + 150 && treats <= far * 1.5 + 200 && score <= far * 70 + 4000; }

const RUDE = /fuck|shit|cunt|nigg|fagg|bitch|whore|(?<!g)rape|nazi|hitler|penis|vagina|dick(?!e)|cock(?!er|ap)|asshole/;
/** Letters and digits of any language, a few signs, 14 at most. Empty if nothing is left or it is rude. */
export function cleanName(s) { const n = Array.from(String(s || '').normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} ._'’!-]/gu, '').replace(/\p{M}{4,}/gu, '').replace(/\s+/g, ' ').trim()).slice(0, 14).join('').trim(); const flat = n.toLowerCase().replace(/[013457]/g, c => 'oieast'['013457'.indexOf(c)]).replace(/[^\p{L}]/gu, ''); return !/[\p{L}\p{N}]/u.test(n) || RUDE.test(flat) ? '' : n; }

/** Weeks begin on Monday, 00:00 UTC. */
const week = () => Math.floor((Date.now() / 1000 - 4 * 24 * HOUR) / WEEK);
const keyOf = (world, span) => `dogs:${world}:` + (span === 'all' ? 'all' : 'w' + week());
/** A player is a long random word that only his own browser knows. The database gets its hash, and nobody else ever gets either. */
const playerOf = s => /^[\w-]{16,64}$/.test(s || '') ? createHash('sha256').update(s).digest('base64url').slice(0, 22) : null;

async function read(world, span, me) {
  const key = keyOf(world, span), [flat, count, rank, own] = await redis(['ZRANGE', key, 0, TOP - 1, 'REV', 'WITHSCORES'], ['ZCARD', key], ['ZREVRANK', key, me || '-'], ['ZSCORE', key, me || '-']);
  const ids = flat.filter((_, i) => i % 2 === 0), info = ids.length ? (await redis(['HMGET', key + ':who', ...ids]))[0] : [];
  const top = ids.map((id, i) => { const w = JSON.parse(info[i] || '{}'); return { name: w.name || 'Good dog', dog: w.dog, far: w.far, score: +flat[i * 2 + 1], ...(id === me ? { you: true } : {}) }; });
  return { top, count, you: rank === null ? null : { rank: rank + 1, score: +own } };
}
async function limit(request, what, most, secs) {
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown', key = `dogs:limit:${what}:` + createHmac('sha256', settings().key).update(ip).digest('base64url').slice(0, 16);
  const [, n] = await redis(['SET', key, 0, 'EX', secs, 'NX'], ['INCR', key]); if (n > most) throw new Refused('too many', 429);
}
const worldOf = w => { if (!WORLDS.includes(w)) throw new Refused('world'); return w; };

export async function GET(request) {
  return guard(async () => { const q = new URL(request.url).searchParams; return say(await read(worldOf(q.get('world')), q.get('span') === 'all' ? 'all' : 'week', playerOf(request.headers.get('x-player')))); });
}
export async function POST(request) {
  return guard(async () => {
    const text = await request.text(); if (text.length > 2000) throw new Refused('too long'); let b; try { b = JSON.parse(text); } catch { throw new Refused('not json'); } if (!b || typeof b !== 'object') throw new Refused('not json');
    if (b.start) { await limit(request, 'start', 120, 600); return say({ ticket: ticket() }); }
    const world = worldOf(b.world), me = playerOf(request.headers.get('x-player')); if (!me) throw new Refused('player'); const name = cleanName(b.name); if (!name) throw new Refused('name');
    const { id, age } = readTicket(b.ticket); if (!possible(b, age)) throw new Refused('impossible'); await limit(request, 'post', 40, 600);
    const [fresh] = await redis(['SET', 'dogs:used:' + id, 1, 'NX', 'EX', 6 * HOUR]); if (!fresh) throw new Refused('used ticket');
    const who = JSON.stringify({ name, dog: /^[a-z]{1,16}$/.test(b.dog) ? b.dog : 'choky', far: b.far }), out = {};
    for (const span of ['week', 'all']) {
      const key = keyOf(world, span), [better] = await redis(['ZADD', key, 'GT', 'CH', b.score, me]); // only his best score stays
      const jobs = []; if (better) jobs.push(['HSET', key + ':who', me, who]); else { const [old] = await redis(['HGET', key + ':who', me]); if (old) jobs.push(['HSET', key + ':who', me, JSON.stringify({ ...JSON.parse(old), name })]); } /* a new name shows at once */ if (span === 'week') jobs.push(['EXPIRE', key, 3 * WEEK], ['EXPIRE', key + ':who', 3 * WEEK]); if (jobs.length) await redis(...jobs);
      const [rank] = await redis(['ZREVRANK', key, me]); out[span] = { rank: rank + 1, best: !!better };
    }
    return say(out);
  });
}
async function guard(f) {
  if (!settings().url || !settings().key) return say({ error: 'no database' }, 503);
  try { return await f(); } catch (e) { if (e instanceof Refused) return say({ error: e.message }, e.status); console.error(e); return say({ error: 'database' }, 502); }
}
