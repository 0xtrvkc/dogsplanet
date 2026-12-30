// Does every dog's ability really do its job? Chooses each dog, puts walls right across the road and lets the ability run into them, in every lane.
// npm run build && node test/abilities.mjs [world] [dog ...]     SEED=1 plays the same shuffle every time. Ends with an error if something is wrong
// While an ability runs, bumps cost nothing (hurt in src/main.js), so a broken one doesn't show in the hearts. This looks at what touches him instead.
import { page } from '../tools/worlds.mjs'; import { chromium } from '../tools/dev/chrome.mjs'; import { seeded } from '../tools/dev/seed.mjs'; import { readFileSync } from 'node:fs';
const [id = 'christmas', ...only] = process.argv.slice(2), errors = []; let bad = 0;
/** What each ability promises, apart from what is true for all of them. road: this share of what stands in the lanes beside him is cleared too. treats: they come to him from the other lanes. steers: he finds the free lane himself. A new dog works without a line here, but then only the rules for everybody are checked. */
const PROMISE = {
  choky: { road: .9 }, cony: { road: .4, treats: 1 }, brown: { road: .4 }, esper: {}, tco: { road: .3 }, jinny: { treats: 1, steers: 1 }, jasmine: { road: .5 },
  murphy: { road: .9 }, penny: { road: .45, treats: 1 }, sunny: { road: .9 },
  gluta: { road: .9 }, gollum: { road: .9, treats: 1 }, jumbo: { road: .9 }, nuan: {}, lukchin: { road: .9 }, garden: { road: .9, treats: 1 }, sanim: { road: .8, treats: 1 }, merle: { road: .9 }, beta: { road: .9 }, nomklong: { road: .9, treats: 1 },
};
/** Runs in the page. An empty road, then either walls of tall things in all three lanes every 22 metres, or treats in the lanes beside him. use: with the ability. save: the ring is full, but nobody presses. gap: every wall leaves one lane free, each time another. */
function trial({ lane = 0, walls, use, save, gap }) {
  look(0, .2, { nextRow: 1e9, nextPower: 1e9 }); window.__manual = true; const A = __choky, S = A.S, step = () => A.advance(1 / 60), clean = () => { for (const e of A.ents) e.gone = true; A.treats.length = 0; S.rows.length = 0; };
  clean(); S.nextEvent = 1e9; S.lane = lane; for (let i = 0; i < 40; i++) step();
  const tall = window.__tall ||= Object.keys(A.SHAPES).find(k => { const e = A.spawn(k, 0, S.D + 60, 0); return e.kind === 'tall' && !e.mover && !e.animal; }); clean(); step(); S.inv = S.treats = S.score = S.chain = 0; S.hearts = 3;
  const all = [], fate = new Map(), touched = new Set(), from = S.D; for (let n = 0; n < 12; n++) for (const l of [-1, 0, 1]) if (gap && l === n * 2 % 3 - 1) continue; else if (walls) all.push(A.spawn(tall, l, S.D + 34 + n * 22, 0)); else if (l !== lane) for (let k = 0; k < 4; k++) A.treats.push({ x: l * A.LANE, y: .75, d: S.D + 20 + n * 22 + k * 2, w: 0 }); step();
  if (use) { S.charge = .5; A.act('e'); if (S.zoom) return { early: true }; S.charge = 1; A.act('e'); } if (save) S.charge = 1;
  const began = S.zoom; let t = 0, ran = 0, lost = 0, after = null;
  while (t < 6.5 && !(use && after !== null)) {
    const was = S.zoom; step(); t += 1 / 60; if (was > 0) ran += 1 / 60; if (was > 0 && !S.zoom) after = S.inv; lost += 3 - S.hearts; S.hearts = 3; if (!use && !save && t > 6) break;
    for (const e of all) { if (e.hit) touched.add(e); if (!fate.has(e)) { if (e.toss || e.off || e.gone && !(e.z > 1.5)) fate.set(e, 1); else if (e.z > 1.5) fate.set(e, 0); } }
  }
  const beside = all.filter(e => e.lane !== lane && fate.has(e)); return { began, ran, after, lost, touched: touched.size, met: fate.size, knocked: all.filter(e => e.toss).length, beside: beside.length, cleared: beside.filter(e => fate.get(e)).length, points: S.score - (S.D - from), treats: S.treats };
}
const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: true })).newPage(); p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && errors.push(m.text()));
try {
  await seeded(p); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: readFileSync(page(id), 'utf8') + `<script>${readFileSync('test/bot.js', 'utf8')}</script>` }) : r.abort());
  await p.goto('http://x.test/?bot'); await p.waitForFunction(() => document.getElementById('run').textContent === 'Run!' && window.__choky, null, { timeout: 90000 });
  const { dogs, able, points } = await p.evaluate(() => ({ dogs: __choky.order, able: __choky.ABLE, points: Object.fromEntries(Object.entries(__choky.ABILITY).map(([k, a]) => [k, a.points])) })), go = o => p.evaluate(trial, o);
  for (const dog of dogs.filter(d => !only.length || only.includes(d))) {
    const wrong = [], must = (x, what) => { if (!x) wrong.push(what); }, n0 = errors.length, { road = 0, treats, steers } = PROMISE[dog] || {};
    try {
      await p.evaluate(async d => { __choky.toMenu(); window.__manual = true; await __choky.useDog(d); }, dog);
      const runs = []; for (const lane of [0, -1, 1]) runs.push(await go({ lane, walls: true, use: true })); const sum = k => runs.reduce((a, r) => a + r[k], 0), share = sum('beside') ? sum('cleared') / sum('beside') : 0;
      must(!runs.some(r => r.early), 'starts before the ring is full'); must(runs.every(r => r.began === able), 'doesn’t start with a full ring'); must(runs.every(r => Math.abs(r.ran - able) < .1), `lasts ${runs.map(r => r.ran?.toFixed(1))} s and not ${able}`);
      must(!sum('touched'), `${sum('touched')} things ran into him`); must(share >= road, `clears ${Math.round(share * 100)}% of the lanes beside him, at least ${road * 100}% is right`); must(sum('points') >= points[dog] * 6, `only ${Math.round(sum('points'))} points for what he does`); must(runs.every(r => r.after >= .5), 'can be hit the moment it ends');
      const plain = await go({ walls: true }); must(plain.touched && plain.lost, 'the walls don’t hurt without the ability, so this test proves nothing');
      const saved = await go({ walls: true, save: true }); must(saved.ran > 0 && !saved.lost, 'a full ring doesn’t save him from a bump');
      if (steers) { const g = await go({ walls: true, use: true, gap: true }); must(g.met >= 6 && g.knocked <= 1, `runs into ${g.knocked} of ${g.met} things although there is a free lane`); }
      let got = ''; if (treats) { const w = await go({ use: true }), o = await go({}); got = `, ${w.treats} treats from other lanes`; must(w.treats >= 10 && w.treats > o.treats * 2, `only ${w.treats} treats come to him, ${o.treats} without`); }
      must(errors.length === n0, [...new Set(errors.slice(n0))].join(' | ')); if (wrong.length) bad++;
      console.log(wrong.length ? 'BAD ' : 'ok  ', dog.padEnd(9), wrong.length ? wrong.join('; ') : `${runs[0].ran.toFixed(1)} s, ${sum('met')} things met, none ran into him, ${Math.round(share * 100)}% cleared beside him${got}`);
    } catch (e) { bad++; console.log('BAD ', dog.padEnd(9), e.message.split('\n')[0]); }
  }
  if (!dogs.length || only.some(d => !dogs.includes(d))) { bad++; console.log('BAD ', 'no such dog'); }
} finally { await b.close(); }
console.log(bad ? `${id}: ${bad} BAD` : `${id}: every ability works`); process.exit(bad ? 1 : 0);
