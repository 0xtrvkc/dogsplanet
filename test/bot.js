// Loaded at /?bot. Plays the real game code with no rendering, as fast as it can, and helps look at things.
if (!/tale/.test(location.search)) { window.tale?.end(); document.getElementById('tale')?.remove(); }
window.bot = function (opts = {}) {
  const A = window.__choky, skill = opts.skill ?? 1, max = opts.max ?? 400, log = { hits: [], places: new Set(), events: new Set(), pw: {} }; window.__manual = true; A.start(); let t = 0, hearts = 3, wait = 0; const dt = 1 / 60;
  while (t < max && A.mode === 'run') {
    const S = A.S; t += dt; wait -= dt; if (opts.god) S.hearts = 3; const horizon = S.v * .95 + 4, near = A.ents.filter(e => !e.gone && !e.off && e.d > S.D - 1 && e.d - S.D < horizon);
    if (A.way.f?.ask && !A.way.f.pick) A.act(Math.random() < .5 ? 'l' : 'r');
    if (wait <= 0 && !S.dead) {
      const row = S.rows.find(r => r.d > S.D + .8), f = A.treats.filter(f => f.d > S.D + 2 && f.d - S.D < horizon && f.y < 4), blocked = l => near.some(e => e.lane === l && e.kind === 'tall') || [0, .3, .6, .9].some(t => A.holeAt(l, S.D + S.v * t)); let want = row && row.d - S.D < horizon ? row.safe : S.lane; if (f.length && Math.random() < skill) { const l = Math.round(f[0].x / A.LANE); if (!blocked(l)) want = l; }
      if (S.power.flight > 1) { const g = A.treats.find(f => f.d > S.D + 1 && f.y > 4); if (g) want = Math.round(g.x / A.LANE); }
      if (want !== S.lane) { const n = S.lane + Math.sign(want - S.lane); if (!near.some(e => e.lane === n && Math.abs(e.d - S.D) < 2.2) && ![0, .15, .3].some(t => A.holeAt(n, S.D + S.v * t))) { A.act(want < S.lane ? 'l' : 'r'); wait = .1; } }
      const e = near.filter(e => e.lane === S.lane).sort((a, b) => a.d - b.d)[0]; if (e) { const tt = (e.d - S.D) / S.v; if (opts.woof !== false && e.woof && e.d - S.D < 8) A.act('s'); else if (e.kind === 'low' && tt < .36 && tt > .1) A.act('u'); else if (e.kind === 'high' && tt < .3) A.act('d'); } if (S.charge >= 1 && opts.zoom !== false) A.act('e');
    }
    A.advance(dt); if (S.hearts < hearts) log.hits.push([Math.round(S.D), S.dead?.id || A.ents.find(e => e.hit)?.id]); hearts = S.hearts; if (S.event) log.events.add(S.event); for (const k in S.power) if (S.power[k] > 0) log.pw[k] = 1;
  }
  const S = A.S; window.__manual = !!opts.hold; return JSON.stringify({ t: Math.round(t), mode: A.mode, D: Math.round(S.D), v: +S.v.toFixed(1), treats: S.treats, score: Math.round(S.score), streak: S.best, dead: S.dead?.id, hits: log.hits, events: [...log.events], pw: Object.keys(log.pw) });
};
// Is there always a way through? Checks that the star's lane is never blocked.
window.fairness = function (seconds = 400) {
  const A = window.__choky; window.__manual = true; A.start(); let bad = 0, rows = new Set(), late = 0, holes = new Set(), fell = 0, two = 0, mid = 0; for (let i = 0; i < seconds * 60; i++) { const S = A.S; S.hearts = 3; S.inv = 1; S.tum = 0; const to = S.rows.find(r => r.d > S.D); if (to) S.lane = to.safe; A.advance(1 / 60); if (S.sunk || S.dead || A.mode !== 'run') { fell++; break; }
    for (const g of S.gaps) if (!holes.has(g)) { const before = S.rows.filter(r => r.d < g.a - 1.5).at(-1); holes.add(g); two += g.miss.length === 2; mid += g.miss.length === 1 && !g.miss[0]; if (g.miss.includes(g.safe) || g.miss.length > 2 || !before || Math.abs(before.safe - g.safe) > 1) fell++; // one lane at most from the row before it. Not from the last hole: between two broken stretches there are rows that lead him elsewhere
      if (A.ents.some(e => !e.off && g.miss.includes(e.lane) && e.d > g.a && e.d < g.b)) fell++; }
    for (const r of S.rows) if (!rows.has(r)) { rows.add(r); const inRow = A.ents.filter(e => Math.abs(e.d - r.d) < 2 && !e.mover); if (!r.full && inRow.some(e => e.lane === r.safe)) bad++; if (inRow.length === 3 && !inRow.some(e => e.kind !== 'tall')) bad++; if (r.full && inRow.some(e => e.lane === r.safe && e.kind === 'tall')) bad++; }
    const n = S.rows.find(r => r.d > S.D); if (n && !n.seen && n.d - S.D < 1) { n.seen = 1; if (!n.full && A.ents.some(e => !e.off && e.lane === n.safe && Math.abs(e.d - S.D) < 1.5 && e.kind === 'tall')) late++; } }
  window.__manual = false; return JSON.stringify({ rows: rows.size, blockedSafeLanes: bad, moverInSafeLane: late, holes: holes.size, twoLanesGone: two, middleGone: mid, badHoles: fell, D: Math.round(A.S.D) });
};
// Jump to a place and hold still there, to look at it. i: its number in PLACES, 0 to 15.
window.look = function (i, secs = 4, more = {}) { const A = window.__choky; window.__manual = true; A.start(); const S = A.S; A.goTo(i, i * 420); S.D = i * 420 + 40; S.nextChunk = Math.floor(S.D / 30) * 30 - 30; S.nextRow = S.D + 30; S.pawD = S.D + 8; S.row = 20; S.nextEvent = S.nextGap = 1e9; S.nextPower = 22; S.v = 18; Object.assign(S, more); for (let t = 0; t < secs * 60; t++) { S.hearts = 3; S.inv = 1; A.advance(1 / 60); } S.inv = 0; A.hero.root.visible = true; A.advance(1 / 600); A.render(); return A.renderer.info.render.calls + ' calls, ' + A.renderer.info.render.triangles + ' tris'; };
// Holes in the road, to look at them: hole(3, [-1], 44, 12) stands 12 metres in front of one in the left lane of place 3 that is 44 metres long.
window.hole = function (i, miss, long = 26, before = 12) { look(i, .3, { nextRow: 1e9, nextPower: 1e9 }); const A = window.__choky, S = A.S; S.warned = true; S.lane = [0, -1, 1].find(l => !miss.includes(l)); A.dig(S.D + 40, long, miss, S.lane); const at = S.D + 40 - before; while (S.D < at) { S.hearts = 3; S.inv = 1; A.advance(1 / 60); } A.hero.root.visible = true; A.render(); const r = A.renderer.info.render; return r.calls + ' calls, ' + r.triangles + ' tris'; };
// What happens in a hole: runs into one with this much changed, such as { charge: 1 } for a full ring, or { lane: -1 } to run beside it.
window.fall = function (more = {}) { look(1, .3, { nextRow: 1e9, nextPower: 1e9 }); const A = window.__choky, S = A.S; S.v = 20; A.dig(S.D + 25, 26, [0], 1); Object.assign(S, { lane: 0, inv: 0, charge: 0, hearts: 3, scarf: false }, more); for (let i = 0; i < 240 && !(S.dead?.t > .5); i++) A.advance(1 / 60); return JSON.stringify({ dead: S.dead?.id, zooms: S.zooms, hearts: S.hearts, far: Math.round(S.D) }); };
// Milliseconds a frame really takes, waiting for the graphics card each time.
window.cost = function (n = 40) { const A = window.__choky, gl = A.renderer.getContext(), px = new Uint8Array(4), one = () => { A.render(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }; one(); const t = performance.now(); for (let i = 0; i < n; i++) one(); return +((performance.now() - t) / n).toFixed(1); };
// Lines up obstacles side by side in one place. zoo(3, ['tree:1', 'penguin']), where :1 picks a shape
window.zoo = function (i, ids, dist = 7, y = 1.9) { look(i, .2, { nextRow: 1e9, nextPower: 1e9 }); const A = window.__choky, S = A.S; for (const e of A.ents) (e.o.root || e.o).visible = false; A.treats.length = 0; const made = ids.map(id => { const [n, s] = id.split(':'); return A.spawn(n, 0, S.D + 9, s && +s); }); A.advance(1 / 600); made.forEach((e, k) => { const r = e.o.root || e.o; r.visible = true; r.position.x = (k - (ids.length - 1) / 2) * 2.7; r.position.z = -9; r.rotation.y = e.animal ? .5 : .15; e.patch.visible = false; }); A.hero.root.visible = false; A.star.root.visible = false; A.scene.traverse(o => { if (o.isSprite) o.visible = false; }); A.cam.position.set(0, y, -9 + dist); A.cam.lookAt(0, 1.25, -9); A.cam.updateMatrixWorld(); A.render(); };
// Choky from any side in one pose. pose(0, 'u', .25) is a jump a quarter second in; angle 0 is behind him.
window.pose = function (i, act, after = .25, angle = 0, dist = 3.4, more = {}) { look(i, .6, { nextRow: 1e9, nextPower: 1e9, ...more }); const A = window.__choky; for (const e of A.ents) e.gone = true; A.S.inv = 0; if (typeof act === 'function') act(A); else if (act) A.act(act); for (let t = 0; t < after * 60; t++) A.advance(1 / 60); const p = A.hero.root.position; A.hero.root.visible = true; A.cam.position.set(p.x + Math.sin(angle) * dist, p.y + 1.35, p.z + Math.cos(angle) * dist); A.cam.lookAt(p.x, p.y + .8, p.z); A.cam.updateMatrixWorld(); A.render(); };

// photo(dog, angle, camera height, distance, look-at height, look-at z, pose): a portrait. angle 0 = from the front
window.photo=async function(id,ang=0,h=1.3,dist=3,ty=1,tz=0,mode='none',o={}){const A=__choky;await A.useDog(id);if(!window.__st){look(o.place??0,.2,{nextRow:1e9,nextPower:1e9});window.__st=1;const c=document.querySelector('canvas');const s=document.createElement('style');s.textContent='body *{visibility:hidden!important}canvas{visibility:visible!important}';document.head.append(s);for(const e of A.ents)(e.o.root||e.o).position.y=-90;}
const d=A.pack.find(p=>p.dog.id===id);for(const q of A.pack)q.root.visible=q===d;d.root.position.set(0,0,0);d.root.rotation.set(0,0,0);d.hat.visible=!!o.hat;d.vest.visible=!o.bare;d.blink=2;
A.poseDog(d,{mode,phase:o.phase??.6,pace:.8,vy:0,lean:0,snap:true},.0001);d.turn.rotation.y=0;const s=d.dog.size;
A.cam.fov=o.fov||28;A.cam.updateProjectionMatrix();A.cam.position.set(Math.sin(ang)*dist,h*s,Math.cos(ang)*dist+tz*s);A.cam.lookAt(0,ty*s,tz*s);A.cam.updateMatrixWorld();A.render();};

// A player who makes mistakes, to see how long runs last. slip: 0.17 is a beginner, .13 somebody who plays now and then, .1 a good player. The less time between two rows, the likelier a mistake. Only a model: use it to compare one tuning with another.
window.player = async function ({ slip = .13, max = 1500, takes = .6, tap = .5, dog } = {}) {
  const A = window.__choky; window.__manual = true; if (dog) await A.useDog(dog); A.start(); let ready = 0; let t = 0, last = 0, row = null, plan = null, hits = 0, was = 3; const dt = 1 / 60, miss = new Set(), hitAt = [];
  while (t < max && A.mode === 'run') {
    // half of the time he uses a full ring within a few seconds, the other half he keeps it for the next bump
    if (A.S.charge >= 1) { if (!ready) ready = Math.random() < tap ? t + Math.random() * 3 : 1e9; else if (t > ready) A.act('e'); } else ready = 0;
    const S = A.S; t += dt; if (S.dead) { t -= dt; A.advance(dt); if (S.dead.t > 1) break; continue; } const r = S.rows.find(r => r.d > S.D + .8);
    if (r && !r.hold && r !== row && r.d - S.D < S.v * 1.1 + 4) { const time = t - last; last = t; row = r; const slow = S.power.globe > 0 ? 1.6 : 1; const p = .5 * Math.exp(-(Math.min(time * slow, 1.6) - .3) / slip) * (S.storm > .5 ? 1.3 : 1); plan = { miss: Math.random() < p, lane: r.safe }; if (plan.miss) plan.lane = Math.random() < .5 ? S.lane : Math.floor(Math.random() * 3) - 1; }
    if (A.way.f?.ask && !A.way.f.pick) A.act(Math.random() < .5 ? 'l' : 'r'); // there is time enough to choose
    if (row && plan) {
      const near = A.ents.filter(e => !e.gone && !e.off && e.d > S.D - 1 && e.d - S.D < S.v + 4); if (plan.lane !== S.lane) { const n = S.lane + Math.sign(plan.lane - S.lane); if (plan.miss || !near.some(e => e.lane === n && Math.abs(e.d - S.D) < 2.2)) if (!plan.w || (plan.w -= dt) <= 0) { A.act(plan.lane < S.lane ? 'l' : 'r'); plan.w = .1; } }
      const e = near.filter(e => e.lane === S.lane).sort((a, b) => a.d - b.d)[0]; if (e && !plan.miss) { const tt = (e.d - S.D) / S.v; if (e.woof && e.d - S.D < 8) A.act('s'); else if (e.kind === 'low' && tt < .36 && tt > .1) A.act('u'); else if (e.kind === 'high' && tt < .3) A.act('d'); }
      if (A.treats.length && window.__takes !== takes) window.__takes = takes; }
    // people miss some of the treats
    for (const f of A.treats) if (f.w !== undefined && !f.seen && f.d - S.D < 20) { f.seen = 1; if (Math.random() > takes) f.y += 60; }
    A.advance(dt); if (S.hearts < was) { hits++; hitAt.push(Math.round(S.D)); } was = S.hearts;
  } window.__manual = false; return { t: Math.round(t), D: Math.round(A.S.D), score: Math.round(A.S.score), treats: A.S.treats, hits, uses: A.S.zooms };
};
/** How long runs last: the middle one of n, and the shortest and longest fifth. */
window.lasts = async (n, o) => { const l = []; for (let i = 0; i < n; i++) l.push(await window.player(o)); const q = k => { const s = l.map(x => x.t).sort((a, b) => a - b); return s[Math.min(n - 1, Math.floor(n * k))]; }, m = k => l.map(x => x[k]).sort((a, b) => a - b)[n >> 1]; return JSON.stringify({ slip: o.slip, seconds: [q(.2), q(.5), q(.8)], metres: m('D'), score: m('score'), treats: m('treats') }); };

// Does every obstacle's height say what to do? Low ones must stay under 1.15 m, the others must reach 2.5 m in the middle of the lane. Lists the ones that don't, so [] is good.
window.heights = function () {
  look(0, .2, { nextRow: 1e9, nextPower: 1e9 }); const A = window.__choky, bad = [], q = A.cam.position.clone();
  for (const id in A.SHAPES) for (let v = 0; v < (A.SHAPES[id] || 1); v++) {
    const e = A.spawn(id, 0, A.S.D + 20, A.SHAPES[id] ? v : undefined), r = e.o.root || e.o; A.advance(1 / 600); r.rotation.set(0, 0, 0); r.updateMatrixWorld(true); let top = 0;
    r.traverse(o => { const p = o.isMesh && o.geometry.attributes.position; if (p) for (let i = 0; i < p.count; i++) { q.set(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(o.matrixWorld); if (Math.abs(q.x) < 1) top = Math.max(top, q.y); } });
    if (e.kind === 'low' ? top > 1.15 : top < 2.5) bad.push(`${id}:${v} ${top.toFixed(2)}`); e.gone = true; A.advance(1 / 600);
  } window.__manual = false; return JSON.stringify(bad);
};

// The place where the road splits. corner(3, -1, [-40, 0, 20], show): a run in place 3 comes to it at metre 420 and turns left (1: right, 0: nobody chooses, so he runs into the end of the road). more: what to change in the run, such as { charge: 1 }, or { hearts: 1 } to see how it ends. show(metre) is called at each of the metres before and behind it.
window.corner = async function (i, side, stops, show = () => 0, more = {}) {
  const A = window.__choky; window.__manual = true; A.start(); A.goTo(i, 0); const S = A.S; S.nextFork = 400; S.nextEvent = S.nextPower = S.nextGap = 1e9; S.D = 200; S.nextChunk = 180; S.nextRow = 240; S.row = 20; S.pawD = 210; S.v = 20; Object.assign(S, more); let hit = 0, n = 0, f; const log = [];
  for (const m of stops) { while (S.D < 420 + m && n++ < 4000 && !(S.dead?.t > 1)) { S.hearts = more.hearts || 3; S.inv = 0; const r = S.rows.find(r => r.d > S.D); f = A.way.f || f; if (A.way.f?.ask && S.D < 450) { if (side && !A.way.f.side) A.act(side < 0 ? 'l' : 'r'); } else { S.inv = 1; if (r) S.lane = r.safe; } A.advance(1 / 60); if (S.hearts < (more.hearts || 3)) hit++; } A.render(); const i = A.renderer.info.render; log.push({ m, calls: i.calls, tris: i.triangles }); await show(m); }
  const went = S.legs.at(-1).M.id; return JSON.stringify({ hit, zooms: S.zooms, scarf: S.scarf, dead: !!S.dead, went, right: !!f && went === f.M[side || f.pick || f.star].id, log });
};
