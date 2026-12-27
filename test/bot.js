// Loaded at /?bot. Plays the real game code with no rendering, as fast as it can, and helps look at things.
if (!/tale/.test(location.search)) { window.tale?.end(); document.getElementById('tale')?.remove(); }
window.bot = function (opts = {}) {
  const A = window.__choky, skill = opts.skill ?? 1, max = opts.max ?? 400, log = { hits: [], places: new Set(), events: new Set(), pw: {} }; window.__manual = true; A.start(); let t = 0, hearts = 3, wait = 0; const dt = 1 / 60;
  while (t < max && A.mode === 'run') {
    const S = A.S; t += dt; wait -= dt; if (opts.god) S.hearts = 3; const horizon = S.v * .95 + 4, near = A.ents.filter(e => !e.gone && !e.off && e.d > S.D - 1 && e.d - S.D < horizon);
    if (wait <= 0 && !S.dead) {
      const row = S.rows.find(r => r.d > S.D + .8), f = A.treats.filter(f => f.d > S.D + 2 && f.d - S.D < horizon && f.y < 4), blocked = l => near.some(e => e.lane === l && e.kind === 'tall'); let want = row && row.d - S.D < horizon ? row.safe : S.lane; if (f.length && Math.random() < skill) { const l = Math.round(f[0].x / A.LANE); if (!blocked(l)) want = l; }
      if (S.power.flight > 1) { const g = A.treats.find(f => f.d > S.D + 1 && f.y > 4); if (g) want = Math.round(g.x / A.LANE); }
      if (want !== S.lane) { const n = S.lane + Math.sign(want - S.lane); if (!near.some(e => e.lane === n && Math.abs(e.d - S.D) < 2.2)) { A.act(want < S.lane ? 'l' : 'r'); wait = .1; } }
      const e = near.filter(e => e.lane === S.lane).sort((a, b) => a.d - b.d)[0]; if (e) { const tt = (e.d - S.D) / S.v; if (opts.woof !== false && e.woof && e.d - S.D < 8) A.act('s'); else if (e.kind === 'low' && tt < .36 && tt > .1) A.act('u'); else if (e.kind === 'high' && tt < .3) A.act('d'); } if (S.charge >= 1 && opts.zoom !== false) A.act('e');
    }
    A.advance(dt); if (S.hearts < hearts) log.hits.push([Math.round(S.D), S.dead?.id || A.ents.find(e => e.hit)?.id]); hearts = S.hearts; if (S.event) log.events.add(S.event); for (const k in S.power) if (S.power[k] > 0) log.pw[k] = 1;
  }
  const S = A.S; window.__manual = !!opts.hold; return JSON.stringify({ t: Math.round(t), mode: A.mode, D: Math.round(S.D), v: +S.v.toFixed(1), treats: S.treats, score: Math.round(S.score), streak: S.best, dead: S.dead?.id, hits: log.hits, events: [...log.events], pw: Object.keys(log.pw) });
};
// Is there always a way through? Checks that the star's lane is never blocked.
window.fairness = function (seconds = 400) {
  const A = window.__choky; window.__manual = true; A.start(); let bad = 0, rows = new Set(), late = 0; for (let i = 0; i < seconds * 60; i++) { const S = A.S; S.hearts = 3; S.inv = 1; A.advance(1 / 60); if (A.mode !== 'run') break;
    for (const r of S.rows) if (!rows.has(r)) { rows.add(r); const inRow = A.ents.filter(e => Math.abs(e.d - r.d) < 2 && !e.mover); if (!r.full && inRow.some(e => e.lane === r.safe)) bad++; if (inRow.length === 3 && !inRow.some(e => e.kind !== 'tall')) bad++; }
    const n = S.rows.find(r => r.d > S.D); if (n && !n.seen && n.d - S.D < 1) { n.seen = 1; if (!n.full && A.ents.some(e => !e.off && e.lane === n.safe && Math.abs(e.d - S.D) < 1.5 && e.kind === 'tall')) late++; } }
  window.__manual = false; return JSON.stringify({ rows: rows.size, blockedSafeLanes: bad, moverInSafeLane: late, D: Math.round(A.S.D) });
};
// Jump to a place and hold still there, to look at it. i: its number in PLACES, 0 to 15.
window.look = function (i, secs = 4, more = {}) { const A = window.__choky; window.__manual = true; A.start(); const S = A.S; A.goTo(i, i * 420); S.D = i * 420 + 40; S.nextChunk = Math.floor(S.D / 30) * 30 - 30; S.nextRow = S.D + 30; S.pawD = S.D + 8; S.row = 20; S.nextEvent = 1e9; S.nextPower = 22; S.v = 18; Object.assign(S, more); for (let t = 0; t < secs * 60; t++) { S.hearts = 3; S.inv = 1; A.advance(1 / 60); } S.inv = 0; A.hero.root.visible = true; A.advance(1 / 600); A.render(); return A.renderer.info.render.calls + ' calls, ' + A.renderer.info.render.triangles + ' tris'; };
// Milliseconds a frame really takes, waiting for the graphics card each time.
window.cost = function (n = 40) { const A = window.__choky, gl = A.renderer.getContext(), px = new Uint8Array(4), one = () => { A.render(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }; one(); const t = performance.now(); for (let i = 0; i < n; i++) one(); return +((performance.now() - t) / n).toFixed(1); };
// Lines up obstacles side by side in one place. zoo(3, ['tree:1', 'penguin']), where :1 picks a shape
window.zoo = function (i, ids, dist = 7, y = 1.9) { look(i, .2, { nextRow: 1e9, nextPower: 1e9 }); const A = window.__choky, S = A.S; for (const e of A.ents) (e.o.root || e.o).visible = false; A.treats.length = 0; const made = ids.map(id => { const [n, s] = id.split(':'); return A.spawn(n, 0, S.D + 9, s && +s); }); A.advance(1 / 600); made.forEach((e, k) => { const r = e.o.root || e.o; r.visible = true; r.position.x = (k - (ids.length - 1) / 2) * 2.7; r.position.z = -9; r.rotation.y = e.animal ? .5 : .15; e.patch.visible = false; }); A.hero.root.visible = false; A.star.root.visible = false; A.scene.traverse(o => { if (o.isSprite) o.visible = false; }); A.cam.position.set(0, y, -9 + dist); A.cam.lookAt(0, 1.25, -9); A.cam.updateMatrixWorld(); A.render(); };
// Choky from any side in one pose. pose(0, 'u', .25) is a jump a quarter second in; angle 0 is behind him.
window.pose = function (i, act, after = .25, angle = 0, dist = 3.4, more = {}) { look(i, .6, { nextRow: 1e9, nextPower: 1e9, ...more }); const A = window.__choky; for (const e of A.ents) e.gone = true; A.S.inv = 0; if (typeof act === 'function') act(A); else if (act) A.act(act); for (let t = 0; t < after * 60; t++) A.advance(1 / 60); const p = A.hero.root.position; A.hero.root.visible = true; A.cam.position.set(p.x + Math.sin(angle) * dist, p.y + 1.35, p.z + Math.cos(angle) * dist); A.cam.lookAt(p.x, p.y + .8, p.z); A.cam.updateMatrixWorld(); A.render(); };

// photo(dog, angle, camera height, distance, look-at height, look-at z, pose): a portrait. angle 0 = from the front
window.photo=function(id,ang=0,h=1.3,dist=3,ty=1,tz=0,mode='none',o={}){const A=__choky;if(!window.__st){look(o.place??0,.2,{nextRow:1e9,nextPower:1e9});window.__st=1;const c=document.querySelector('canvas');const s=document.createElement('style');s.textContent='body *{visibility:hidden!important}canvas{visibility:visible!important}';document.head.append(s);for(const e of A.ents)(e.o.root||e.o).position.y=-90;}
const d=A.pack.find(p=>p.dog.id===id);for(const q of A.pack)q.root.visible=q===d;d.root.position.set(0,0,0);d.root.rotation.set(0,0,0);d.hat.visible=!!o.hat;d.vest.visible=!o.bare;d.blink=2;
A.poseDog(d,{mode,phase:o.phase??.6,pace:.8,vy:0,lean:0,snap:true},.0001);d.turn.rotation.y=0;const s=d.dog.size;
A.cam.fov=o.fov||28;A.cam.updateProjectionMatrix();A.cam.position.set(Math.sin(ang)*dist,h*s,Math.cos(ang)*dist+tz*s);A.cam.lookAt(0,ty*s,tz*s);A.cam.updateMatrixWorld();A.render();};
