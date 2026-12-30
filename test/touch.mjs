// Plays with real fingers: taps and swipes on the glass of a pretend phone (or a computer with a touch screen), and not by calling the game as test/bot.js does. Also takes the graphics card away in the middle of a run, as a phone short of memory does.
// npm run build && node test/touch.mjs [world] [phone|desk] [picture.png]     ends with an error if something doesn't answer
import { page } from '../tools/worlds.mjs'; import { chromium } from '../tools/dev/chrome.mjs'; import { seeded } from '../tools/dev/seed.mjs'; import { readFileSync } from 'node:fs';
const [id = 'christmas', kind = 'phone', out] = process.argv.slice(2), errors = []; let bad = 0; const ok = (what, x, more = '') => { if (!x) bad++; console.log(x ? 'ok  ' : 'BAD ', what, x ? '' : more); };
const b = await chromium.launch(), p = await (await b.newContext(kind === 'phone' ? { viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 720 }, hasTouch: true })).newPage(); p.on('pageerror', e => errors.push(e.message));
try {
  await seeded(p); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: readFileSync(page(id), 'utf8') + `<script>${readFileSync('test/bot.js', 'utf8')}</script>` }) : r.abort());
  await p.goto('http://x.test/?bot'); await p.waitForFunction(() => document.getElementById('run').textContent === 'Run!' && window.__choky, null, { timeout: 90000 });
  const hand = await p.context().newCDPSession(p), touch = (type, x, y) => hand.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  /** One finger goes down in the middle of the road, moves by dx, dy and lets go. */
  const swipe = async (dx, dy) => { await touch('touchStart', 196, 420); for (const k of [.3, .6, 1]) await touch('touchMove', 196 + dx * k, 420 + dy * k); await touch('touchEnd'); };
  const now = () => p.evaluate(() => { const A = __choky, S = A.S; return { mode: A.mode, lane: S.lane, up: S.jumpBuf > 0, down: S.slideBuf > 0, woof: S.woof, D: S.D, sit: document.getElementById('sit').textContent, stuck: document.getElementById('resume').disabled }; });
  /** Time stands still between the swipes, so a slow computer changes nothing. */
  const calmly = () => p.evaluate(() => { const S = __choky.S; Object.assign(S, { jumpBuf: 0, slideBuf: 0, woof: 0, woofCd: 0, open: 0 }); });
  await p.evaluate(() => { window.__manual = true; }); await p.tap('#run'); let s = await now(); ok('a tap on Run! starts a run', s.mode === 'run', s.mode);
  await calmly(); await swipe(-90, 8); s = await now(); ok('a swipe to the left changes the lane once', s.lane === -1, s.lane); await swipe(90, -8); await swipe(90, 8); s = await now(); ok('two swipes to the right change it twice', s.lane === 1, s.lane);
  await swipe(90, 0); s = await now(); ok('he stays on the road', s.lane === 1, s.lane); await swipe(-90, 0); await calmly();
  await swipe(6, -90); s = await now(); ok('a swipe up jumps, and only jumps', s.up && !s.down && !s.woof && s.lane === 0, JSON.stringify(s)); await calmly();
  await swipe(6, 90); s = await now(); ok('a swipe down slides, and only slides', s.down && !s.up && !s.woof && s.lane === 0, JSON.stringify(s)); await calmly();
  await swipe(4, 3); s = await now(); ok('a tap barks, and only barks', s.woof && !s.up && !s.down && s.lane === 0, JSON.stringify(s));
  // where the road splits, a swipe chooses the side and isn't a change of lane
  await p.evaluate(() => corner(1, 0, [-75])); await p.evaluate(() => { const A = __choky; for (let i = 0; i < 600 && !A.way.f?.ask; i++) { A.S.hearts = 3; A.S.inv = 1; A.advance(1 / 60); } }); const chosen = () => p.evaluate(() => __choky.way.f?.pick);
  await swipe(-90, 6); ok('where the road splits, a swipe to the left chooses the left', await chosen() === -1, await chosen()); await swipe(90, 6); ok('and he can still change his mind', await chosen() === 1, await chosen());
  const took = await p.evaluate(() => { const A = __choky, f = A.way.f; for (let i = 0; i < 900 && A.way.f; i++) { A.S.hearts = 3; A.S.inv = 1; A.advance(1 / 60); } return A.S.legs.at(-1).M.id === f.M[1].id; }); ok('and that is where he turns', took); await p.evaluate(() => { __choky.S.lane = 0; }); await calmly(); await p.waitForTimeout(3000); // the last flick has to run out, see below
  const becomes = m => p.waitForFunction(m => __choky.mode === m, m, { timeout: 4000 }).then(() => true, () => false); // a busy computer hands a tap on a little later
  await p.tap('#stop'); ok('a tap on the pause button waits', await becomes('pause')); await swipe(-90, 0); s = await now(); ok('swipes do nothing while he waits', s.lane === 0, s.lane); await p.waitForTimeout(3000); /* a page that can scroll swallows a tap while the last flick is still running out */ await p.tap('#resume'); ok('a tap on Keep running goes on', await becomes('run'));

  // ---------- the picture goes away ----------
  /** How bright each part of the 3D picture is. */
  const seen = () => p.evaluate(() => { const A = __choky, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 24; c.height = 48; A.render(); x.drawImage(A.renderer.domElement, 0, 0, 24, 48); return [...x.getImageData(0, 0, 24, 48).data]; });
  const apart = (a, b) => a.reduce((n, v, i) => n + Math.abs(v - b[i]), 0) / a.length;
  await p.evaluate(() => { for (let i = 0; i < 150; i++) { Object.assign(__choky.S, { hearts: 3, inv: 0 }); __choky.advance(1 / 60); } }); await p.waitForFunction(() => { while (__choky.chores.length) __choky.chores.shift()(); return !__choky.chores.length; }, null, { polling: 300, timeout: 30000 }); // what is still being prepared may change the picture by itself
  let before = await seen(); for (let i = 0, still = 0; i < 20 && still < 3; i++) { await p.waitForTimeout(250); const next = await seen(); still = apart(before, next) ? 0 : still + 1; before = next; } // until everything he is running towards has been built
  const lose = async () => { await p.evaluate(() => card.loseContext()); await p.waitForFunction(() => document.getElementById('resume').disabled, null, { timeout: 5000 }).catch(() => 0); return now(); };
  const back = async () => { await p.evaluate(() => card.restoreContext()); await p.waitForFunction(() => !document.getElementById('resume').disabled, null, { timeout: 9000 }).catch(() => 0); return now(); };
  await p.evaluate(() => { window.card = __choky.renderer.getContext().getExtension('WEBGL_lose_context'); }); s = await lose(); const gone = s.sit; ok('without a picture the run waits', s.mode === 'pause' && s.stuck, JSON.stringify(s)); if (out) await p.screenshot({ path: out });
  s = await back(); ok('the picture is back, and he still waits', s.mode === 'pause' && !s.stuck && s.sit !== gone, JSON.stringify(s)); const d = apart(before, await seen()); ok('it looks the same as before', d < 1, `${d.toFixed(2)} of 255 apart`); if (out) await p.screenshot({ path: out.replace('.png', '-back.png') });
  // once more, with the clock running and somebody at the keys
  s = await lose(); await p.keyboard.press('KeyP'); await p.evaluate(() => { window.__manual = false; }); await p.waitForTimeout(700); await p.evaluate(() => { window.__manual = true; }); const t = await now(); ok('nobody can go on without a picture, also not with a key', t.mode === 'pause' && t.D === s.D, JSON.stringify(t));
  await back(); await p.tap('#resume'); ok('and then the run goes on', await becomes('run')); ok('no errors', !errors.length, [...new Set(errors)].join('\n'));
} finally { await b.close(); }
console.log(bad ? `${bad} BAD` : `${id}, ${kind}: all good`); process.exit(bad ? 1 : 0);
