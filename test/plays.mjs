// Does the game hold together? Opens the menu, plays without drawing (test/bot.js) and checks that there is always a way through, that he can turn left and right where the road splits, and that every obstacle's height says what to do.
// npm run build && node test/plays.mjs [world]     SEED=1 plays the same shuffle every time. Ends with an error if something is wrong
import { page } from '../tools/worlds.mjs'; import { chromium } from '../tools/dev/chrome.mjs'; import { seeded } from '../tools/dev/seed.mjs'; import { readFileSync } from 'node:fs';
const [id = 'christmas'] = process.argv.slice(2), errors = []; let bad = 0; const ok = (what, x, more = '') => { if (!x) bad++; console.log(x ? 'ok  ' : 'BAD ', what, more); };
const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true })).newPage(); p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && errors.push(m.text()));
try {
  await seeded(p); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: readFileSync(page(id), 'utf8') + `<script>${readFileSync('test/bot.js', 'utf8')}</script>` }) : r.abort());
  await p.goto('http://x.test/?bot'); await p.waitForFunction(() => document.getElementById('run').textContent === 'Run!' && window.__choky, null, { timeout: 90000 });
  await p.waitForTimeout(1500); ok('the menu draws', await p.evaluate(() => __choky.mode === 'menu') && !errors.length, errors.join(' | '));
  const run = JSON.parse(await p.evaluate(() => bot({ max: 200, god: true }))); ok('a run of 200 seconds', run.t >= 200 && run.mode === 'run', `${run.D} m, ${run.score} points`);
  const fair = JSON.parse(await p.evaluate(() => fairness(300))); ok('the star’s lane is always free', fair.rows > 50 && !fair.blockedSafeLanes && !fair.moverInSafeLane, JSON.stringify(fair));
  const turns = []; for (const [k, side] of [-1, 1, 0, -1, 1, 0].entries()) turns.push(JSON.parse(await p.evaluate(([i, s]) => corner(i, s, [70]), [k * 2, side]))); ok('where the road splits he goes the way that was chosen, or the star’s', turns.every(t => t.right && !t.hit), JSON.stringify(turns));
  const high = JSON.parse(await p.evaluate(() => heights())); ok('every height says what to do', !high.length, high.join(', '));
  ok('no errors', !errors.length, [...new Set(errors)].join(' | '));
} finally { await b.close(); }
console.log(bad ? `${id}: ${bad} BAD` : `${id}: all good`); process.exit(bad ? 1 : 0);
