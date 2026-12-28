// Takes the pictures of the opening story, and of the world card, from the game itself. PW=…/package.json node tools/story.mjs      (build the game first)
// --cast leaves the places alone, and names of dogs after it take only those dogs: node tools/story.mjs --cast brown esper
// --stare takes only Brown's face for his ability, eyes open and closed
import { build } from 'esbuild'; import { gzipSync } from 'node:zlib'; import { readFileSync, writeFileSync } from 'node:fs'; import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.PW)('playwright-core'), b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }).catch(() => chromium.launch());
const enc = await b.newPage(); // turns pictures into webp, side by side if there are several
const save = async (file, shots, w, h, q = .82) => { const d = await enc.evaluate(async ([l, w, h, q]) => { const c = document.createElement('canvas'); c.width = w * l.length; c.height = h; const x = c.getContext('2d'); for (let i = 0; i < l.length; i++) { const im = new Image(); im.src = 'data:image/png;base64,' + l[i]; await im.decode(); x.drawImage(im, i * w, 0, w, h); } return c.toDataURL('image/webp', q).split(',')[1]; }, [shots.map(s => s.toString('base64')), w, h, q]); const buf = Buffer.from(d, 'base64'); writeFileSync(file, buf); console.log(file, w * shots.length + 'x' + h, (buf.length / 1024).toFixed(0) + ' KB'); };
const safe = s => s.replace(/<\/script/gi, '<\\/script');
// --- the dogs, a penguin and the biscuit, on nothing
async function cast() {
  const gz = { name: 'gz', setup(b) { b.onLoad({ filter: /\.bin$/ }, a => ({ contents: gzipSync(readFileSync(a.path)), loader: 'binary' })); } };
  const js = (await build({ entryPoints: ['tools/dev/view.js'], bundle: true, format: 'esm', write: false, target: 'es2022', plugins: [gz], loader: { '.webp': 'dataurl' } })).outputFiles[0].text;
  const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: `<body style="background:none"><script type="module">${safe(js)}</script>` }) : r.continue());
  const shot = async (q, w, h) => { await p.setViewportSize({ width: w, height: h }); await p.goto('http://x.test/?clear=1&' + q); await p.waitForFunction(() => document.title === 'done', null, { timeout: 60000 }); return p.screenshot({ omitBackground: true }); };
  const only = process.argv.slice(2).filter(a => !a.startsWith('--')), all = [['choky', 1], ['cony', -1], ['brown', 1], ['esper', -1, .1], ['tco', 1]]; // name, which way he faces, how much further away and lower
  for (const [dog, side, low = 0] of all.filter(a => !only.length || only.includes(a[0]))) { // every dog: sitting, looking up from behind, and eight steps of running
    const d = 'what=' + dog; await save(`src/story/sit-${dog}.webp`, [await shot(d + `&nohat=1&mode=sit&a=${side * .35}&d=${4.1 + low * 6}&y=${.72 - low}&e=.05`, 700, 760)], 700, 760, .86); await save(`src/story/look-${dog}.webp`, [await shot(d + `&nohat=1&mode=sit&a=${side * 2.6}&d=${4.6 + low * 8}&y=${.75 - low}&e=.08`, 600, 700)], 600, 700, .86);
    const run = []; for (let i = 0; i < 8; i++) run.push(await shot(d + `&mode=run&a=${side * .28}&d=${5.2 + low * 8}&y=${.8 - low * 1.6}&e=.06&ph=${(i / 8 * Math.PI * 2).toFixed(3)}&t=${(.4 + i * .09).toFixed(2)}`, 420, 460)); await save(`src/story/run-${dog}.webp`, run, 420, 460, .84);
  }
  if (!only.length) await save('src/story/penguin.webp', [await shot('what=penguin&a=.75&d=4.4&y=.45&e=.42', 560, 460)], 560, 460, .86); if (!only.length) await save('src/story/biscuit.webp', [await shot('what=biscuit&a=.25&d=1.15&y=0&e=.15', 500, 500)], 500, 500, .86);
}
// --- places, seen in the game
async function places() {
  const p = await b.newPage({ viewport: { width: 1280, height: 960 } }); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: readFileSync('DogsPlanet.html', 'utf8') + `<style>body>:not(canvas){display:none!important}</style><script>${readFileSync('test/bot.js', 'utf8')}</script>` }) : r.continue());
  await p.goto('http://x.test/?bot'); await p.waitForFunction(() => document.getElementById('run').textContent === 'Run!', null, { timeout: 60000 }); const wait = ms => p.waitForTimeout(ms), shot = () => p.screenshot();
  // the planet as the menu shows it, from further away, and from close for the world card
  const planet = async (r, y, ly, fov) => { await p.evaluate(([r, y, ly, fov]) => { const A = window.__choky, c = A.cam; window.__manual = true; const a = -2.3; c.fov = fov; c.position.set(Math.sin(a) * r, y, Math.cos(a) * r); c.lookAt(0, ly, 0); c.updateProjectionMatrix(); c.updateMatrixWorld(); A.star.root.position.set(-.9, 2.9, -2.4); A.render(); }, [r, y, ly, fov]); return shot(); };
  await wait(1500); const far = await planet(29, 3.6, -7.7, 66); await save('src/story/planet.webp', [far], 1280, 960); await p.setViewportSize({ width: 700, height: 700 }); await wait(400); await save('src/logo/world-christmas.webp', [await planet(25, 3.6, -6.4, 60)], 420, 420, .86); await p.setViewportSize({ width: 1280, height: 960 }); await wait(400);
  const look = async (i, D, cam) => { await p.evaluate(([i, cam]) => { window.look(i, 2, { nextRow: 1e9, nextPower: 1e9 }); const A = window.__choky; for (const e of A.ents) (e.o.root || e.o).visible = false; A.scene.traverse(o => { if (o.isInstancedMesh && o.count && o !== A.sky) o.userData.keep = 1; }); A.hero.root.visible = A.star.root.visible = false; A.treats.length = 0; A.paws.length = 0; A.advance(1 / 600); A.hero.root.visible = A.star.root.visible = false; const c = A.cam; c.fov = cam[4] || 50; c.position.set(cam[0], cam[1], cam[2]); c.lookAt(cam[3], cam[5] ?? 1.6, -14); c.updateProjectionMatrix(); c.updateMatrixWorld(); A.render(); }, [i, cam]); return shot(); };
  await save('src/story/village.webp', [await look(0, 0, [0, 1.7, 4, 0, 50, 2.6])], 1280, 960, .8); await save('src/story/forest.webp', [await look(1, 0, [0, 1.6, 4, 0, 50, 4])], 1280, 960, .78); await save('src/story/cosy.webp', [await look(3, 0, [1.5, 1.6, 4, -4, 46, 1.9])], 1280, 960, .78); await save('src/story/rainbow.webp', [await look(5, 0, [0, 2.6, 5, 0, 56, 2.6])], 1280, 960, .8);
}
// --- Brown right in front of the camera, as he looks in the game. Drawn on black and on white: the difference says how see-through each dot is, which hair needs.
async function stare() {
  const p = await b.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 2 }); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: '<script>window.__manual = true</script>' + readFileSync('DogsPlanet.html', 'utf8') + `<script>${readFileSync('test/bot.js', 'utf8')}</script>` }) : r.continue());
  await p.goto('http://x.test/?bot'); await p.waitForFunction(() => document.getElementById('run').textContent === 'Run!', null, { timeout: 90000 });
  const shots = await p.evaluate(async () => {
    const A = window.__choky, c = A.cam, R = A.renderer, out = []; A.useDog('brown'); window.look(6, 7, { nextRow: 1e9, nextPower: 1e9, nextEvent: 1e9 }); A.setQuality(0); A.S.charge = 1; A.S.inv = 0; A.act('e'); for (let i = 0; i < 90; i++) A.advance(1 / 60);
    R.setPixelRatio(2); R.setSize(1000, 1000, false); R.setClearColor(0, 1); for (const o of A.scene.children) if (!o.isLight && o !== A.hero.root) o.visible = false; A.hero.root.visible = true; const e = A.hero.root.position.clone(); A.hero.bone.head.getWorldPosition(e);
    for (const shut of [0, 1]) { c.aspect = 1; c.fov = 66; c.updateProjectionMatrix(); for (let k = 0; k < 6; k++) { A.hero.bone.head.getWorldPosition(e); c.position.set(e.x, e.y + .13, e.z + .78); c.lookAt(e.x, e.y + .1, e.z); c.updateMatrixWorld(); A.poseDog(A.hero, { mode: 'blank', phase: 0, yaw: Math.PI, eye: 1, eyeAt: c.position }, 1e-5); } for (const g of A.hero.irises) g.material.userData.shut.value = shut;
      const px = [0, 0xffffff].map(bg => { R.setClearColor(bg, 1); A.render(); const x = Object.assign(document.createElement('canvas'), { width: 1000, height: 1000 }).getContext('2d'); x.drawImage(R.domElement, 0, 0, 1000, 1000); return x.getImageData(0, 0, 1000, 1000); }), [B, W] = px;
      for (let i = 0; i < B.data.length; i += 4) { const a = Math.max(0, 255 - (W.data[i] - B.data[i] + W.data[i + 1] - B.data[i + 1] + W.data[i + 2] - B.data[i + 2]) / 3); for (let k = 0; k < 3; k++) B.data[i + k] = a ? Math.min(255, B.data[i + k] * 255 / a) : 0; B.data[i + 3] = a; }
      const x = Object.assign(document.createElement('canvas'), { width: 1000, height: 1000 }).getContext('2d'); x.putImageData(B, 0, 0); out.push(x.canvas.toDataURL().split(',')[1]); }
    return out; });
  for (const [i, n] of ['stare-brown', 'stare-brown-shut'].entries()) await save(`src/story/${n}.webp`, [Buffer.from(shots[i], 'base64')], 1000, 1000, .84);
}
if (process.argv.includes('--stare')) await stare(); else await Promise.all([stare(), cast(), ...(process.argv.includes('--cast') ? [] : [places()])]); await b.close();
