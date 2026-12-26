// Takes the pictures of the opening story, and of the world card, from the game itself. PW=…/package.json node tools/story.mjs      (build the game first)
import { build } from 'esbuild'; import { gzipSync } from 'node:zlib'; import { readFileSync, writeFileSync } from 'node:fs'; import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.PW)('playwright-core'), b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const enc = await b.newPage(); // turns pictures into webp, side by side if there are several
const save = async (file, shots, w, h, q = .82) => { const d = await enc.evaluate(async ([l, w, h, q]) => { const c = document.createElement('canvas'); c.width = w * l.length; c.height = h; const x = c.getContext('2d'); for (let i = 0; i < l.length; i++) { const im = new Image(); im.src = 'data:image/png;base64,' + l[i]; await im.decode(); x.drawImage(im, i * w, 0, w, h); } return c.toDataURL('image/webp', q).split(',')[1]; }, [shots.map(s => s.toString('base64')), w, h, q]); const buf = Buffer.from(d, 'base64'); writeFileSync(file, buf); console.log(file, w * shots.length + 'x' + h, (buf.length / 1024).toFixed(0) + ' KB'); };
const safe = s => s.replace(/<\/script/gi, '<\\/script');
// --- Choky alone, on nothing
async function choky() {
  const gz = { name: 'gz', setup(b) { b.onLoad({ filter: /\.bin$/ }, a => ({ contents: gzipSync(readFileSync(a.path)), loader: 'binary' })); } };
  const js = (await build({ entryPoints: ['tools/dev/view.js'], bundle: true, format: 'esm', write: false, target: 'es2022', plugins: [gz], loader: { '.webp': 'dataurl' } })).outputFiles[0].text;
  const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: `<body style="background:none"><script type="module">${safe(js)}</script>` }) : r.continue());
  const shot = async (q, w, h) => { await p.setViewportSize({ width: w, height: h }); await p.goto('http://x.test/?clear=1&' + q); await p.waitForFunction(() => document.title === 'done', null, { timeout: 60000 }); return p.screenshot({ omitBackground: true }); };
  await save('src/story/smile.webp', [await shot('nohat=1&mode=sit&a=.35&d=4.1&y=.72&e=.05', 700, 760)], 700, 760, .86);
  await save('src/story/belly.webp', [await shot('nohat=1&mode=nap&a=.9&d=4.4&y=.42&e=.28', 860, 600)], 860, 600, .86);
  await save('src/story/looking.webp', [await shot('nohat=1&mode=sit&a=2.5&d=4.6&y=.75&e=.08', 600, 700)], 600, 700, .86);
  const run = []; for (let i = 0; i < 8; i++) run.push(await shot(`mode=run&a=.28&d=5.2&y=.8&e=.06&ph=${(i / 8 * Math.PI * 2).toFixed(3)}&t=${(.4 + i * .09).toFixed(2)}`, 420, 460)); await save('src/story/run.webp', run, 420, 460, .84);
}
// --- places, seen in the game
async function places() {
  const p = await b.newPage({ viewport: { width: 1280, height: 960 } }); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: readFileSync('DogsPlanet.html', 'utf8') + `<style>body>:not(canvas){display:none!important}</style><script>${readFileSync('test/bot.js', 'utf8')}</script>` }) : r.continue());
  await p.goto('http://x.test/?bot'); await p.waitForFunction(() => document.getElementById('run').textContent === 'Run!', null, { timeout: 60000 }); const wait = ms => p.waitForTimeout(ms), shot = () => p.screenshot();
  // the planet as the menu shows it, from further away, and from close for the world card
  const planet = async (r, y, ly, fov) => { await p.evaluate(([r, y, ly, fov]) => { const A = window.__choky, c = A.cam; window.__manual = true; const a = -2.3; c.fov = fov; c.position.set(Math.sin(a) * r, y, Math.cos(a) * r); c.lookAt(0, ly, 0); c.updateProjectionMatrix(); c.updateMatrixWorld(); A.star.root.position.set(-.9, 2.3, -2.2); A.render(); }, [r, y, ly, fov]); return shot(); };
  await wait(1500); const far = await planet(24, 3, -4.2, 42); await save('src/story/planet.webp', [far], 1280, 960); await p.setViewportSize({ width: 700, height: 700 }); await wait(400); await save('src/logo/world-christmas.webp', [await planet(19, 3, -3.3, 38)], 420, 420, .86); await p.setViewportSize({ width: 1280, height: 960 }); await wait(400);
  const look = async (i, D, cam) => { await p.evaluate(([i, cam]) => { window.look(i, 2, { nextRow: 1e9, nextPower: 1e9 }); const A = window.__choky; for (const e of A.ents) (e.o.root || e.o).visible = false; A.scene.traverse(o => { if (o.isInstancedMesh && o.count && o !== A.sky) o.userData.keep = 1; }); A.hero.root.visible = A.star.root.visible = false; A.treats.length = 0; A.paws.length = 0; A.advance(1 / 600); A.hero.root.visible = A.star.root.visible = false; const c = A.cam; c.fov = cam[4] || 50; c.position.set(cam[0], cam[1], cam[2]); c.lookAt(cam[3], cam[5] ?? 1.6, -14); c.updateProjectionMatrix(); c.updateMatrixWorld(); A.render(); }, [i, cam]); return shot(); };
  await save('src/story/village.webp', [await look(0, 0, [0, 1.7, 4, 0, 50, 2.6])], 1280, 960, .8); await save('src/story/forest.webp', [await look(1, 0, [0, 1.6, 4, 0, 50, 4])], 1280, 960, .78); await save('src/story/cosy.webp', [await look(3, 0, [1.5, 1.6, 4, -4, 46, 1.9])], 1280, 960, .78); await save('src/story/rainbow.webp', [await look(5, 0, [0, 2.6, 5, 0, 56, 2.6])], 1280, 960, .8);
}
await Promise.all([choky(), places()]); await b.close();
