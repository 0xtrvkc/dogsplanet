// Takes the pictures of the opening story, and of the world card, from the game itself. node tools/story.mjs      (build the game first)
// --cast leaves the places alone, and names of dogs after it take only those dogs: node tools/story.mjs --cast brown esper
// A world with a story of its own keeps its pictures in its folder: WORLD=smiles node tools/story.mjs
// --places takes only the places, --things only what isn't a dog.
// --card takes only the picture of a world for its card on the menu, from the place and the camera that `card` in its page.js names: WORLD=magic node tools/story.mjs --card
import { page as file, swap } from './worlds.mjs';
import { build } from 'esbuild'; import { bodies } from './dev/bodies.mjs'; import { gzipSync } from 'node:zlib'; import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { chromium } from './dev/chrome.mjs';
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }).catch(() => chromium.launch());
const enc = await b.newPage(); // turns pictures into webp, side by side if there are several
const save = async (file, shots, w, h, q = .82) => { const d = await enc.evaluate(async ([l, w, h, q]) => { const c = document.createElement('canvas'); c.width = w * l.length; c.height = h; const x = c.getContext('2d'); for (let i = 0; i < l.length; i++) { const im = new Image(); im.src = 'data:image/png;base64,' + l[i]; await im.decode(); x.drawImage(im, i * w, 0, w, h); } return c.toDataURL('image/webp', q).split(',')[1]; }, [shots.map(s => s.toString('base64')), w, h, q]); const buf = Buffer.from(d, 'base64'); writeFileSync(file, buf); console.log(file, w * shots.length + 'x' + h, (buf.length / 1024).toFixed(0) + ' KB'); };
const ID = process.env.WORLD || 'christmas', DIR = ID === 'christmas' ? 'src/story/' : `src/worlds/${ID}/story/`; mkdirSync(DIR, { recursive: true });
/** What each world's story shows besides the dogs: things on nothing (what the turntable shows, size), the planet (how far, how high, where it looks, angle) and places (number, camera x, y, z, where it looks, angle, how high it looks, quality). */
const STORY = {
  christmas: { planet: [29, 3.6, -7.7, 66], things: { penguin: ['what=chaser&a=.75&d=4.4&y=.45&e=.42', 560, 460], biscuit: ['what=biscuit&a=.25&d=1.15&y=0&e=.15', 500, 500] }, places: { village: [0, [0, 1.7, 4, 0, 50, 2.6], .8], forest: [1, [0, 1.6, 4, 0, 50, 4], .78], cosy: [3, [1.5, 1.6, 4, -4, 46, 1.9], .78], rainbow: [5, [0, 2.6, 5, 0, 56, 2.6], .8] } },
  smiles: { planet: [23, 3.6, -7.2, 66], things: { tuktuk: ['what=chaser&a=.6&d=3.9&y=.85&e=.16', 560, 460], auntie: ['what=krasue&a=.35&d=4.6&y=1.3&e=.05', 560, 460], mooping: ['what=biscuit&a=.25&d=1.5&y=0&e=.15', 500, 500] }, places: { yaowarat: [0, [0, 1.7, 4, 0, 50, 2.9], .8], banphi: [1, [0, 1.6, 4, 0, 50, 3], .78], zebra: [2, [1, 1.7, 4, -1, 50, 2.4], .78], bay: [12, [0, 2.8, 5, 0, 56, 2.8], .8] } },
  lullwood: { planet: [23, 3.6, -7.2, 66], things: { hedgehog: ['what=chaser&a=.75&d=3.6&y=.5&e=.3', 560, 460], heron: ['what=visitor&a=.6&d=7&y=1.6&e=.05', 560, 560], honeycomb: ['what=biscuit&a=.25&d=1.5&y=0&e=.15', 500, 500] }, places: { wisteria: [0, [0, 1.7, 4, 0, 50, 2.9], .8], foxfire: [11, [0, 1.6, 4, 0, 50, 3], .78], tall: [2, [1, 1.7, 4, -1, 50, 3.4], .78], hills: [15, [0, 2.6, 5, 0, 56, 2.8], .8] } },
  underfoot: { planet: [23, 3.6, -7.2, 66], things: { ant: ['what=chaser&a=.75&d=3.2&y=.5&e=.24', 560, 460], hand: ['what=visitor&a=.5&d=8.4&y=2.6&e=.05', 560, 560], popcorn: ['what=biscuit&a=.25&d=1.35&y=0&e=.15', 500, 500] }, places: { table: [0, [0, 1.7, 4, 0, 50, 2.9], .8], kitchen: [2, [0, 1.6, 4, 0, 50, 3], .78], picnic: [8, [1, 1.7, 4, -1, 50, 3.2], .78], street: [4, [0, 2.4, 5, 0, 56, 3.6], .8] } },
  time: { planet: [23, 3.6, -7.2, 66], things: { cuckoo: ['what=chaser&a=.7&d=3.5&y=.7&e=.12', 460, 560], tock: ['what=visitor&a=3.6&d=6.8&y=1.75&e=.05', 560, 560], cookie: ['what=biscuit&a=.25&d=1.35&y=0&e=.15', 500, 500] }, places: { clock: [15, [0, 1.9, 4, 0, 50, 4], .8], stones: [12, [0, 1.6, 4, 0, 50, 3.4], .78], neon: [1, [1, 1.7, 4, -1, 50, 3.4], .78], ferns: [0, [0, 2.4, 5, 0, 56, 3.6], .8] } },
  body: { planet: [23, 3.6, -7.2, 66], things: { cell: ['what=chaser&a=.6&d=3.3&y=.62&e=.14', 560, 560], floss: ['what=visitor&a=3.6&d=6&y=1.5&e=.05', 560, 560], giggle: ['what=biscuit&a=.25&d=1.35&y=0&e=.15', 500, 500] }, places: { tummy: [12, [0, 1.7, 4, 0, 50, 2.9], .8], moor: [3, [0, 1.6, 4, 0, 50, 4], .78], house: [1, [1, 1.7, 4, -1, 50, 3.2], .78], palm: [0, [0, 2.4, 5, 0, 56, 3.6], .8] } },
  salty: { planet: [23, 3.6, -7.2, 66], things: { crab: ['what=chaser&a=.6&d=3.7&y=.8&e=.14', 560, 460], plug: ['what=plug&a=3.3&d=7.2&y=1.15&e=.1', 420, 640] }, places: { shore: [4, [0, 1.7, 4, 0, 50, 3.4], .8], deep: [8, [0, 1.6, 4, 0, 50, 4], .78], guard: [5, [0, 1.7, 4, 0, 50, 3.4], .78], cliffs: [10, [0, 2.4, 5, 0, 56, 3.6], .8] } },
}[ID];
if (!STORY && !process.argv.includes('--card')) { console.error(`${ID} has no opening story in tools/story.mjs yet`); process.exit(2); }
const has = a => process.argv.includes(a), safe = s => s.replace(/<\/script/gi, '<\\/script');
// --- the dogs, a penguin and the biscuit, on nothing
async function cast() {
  const gz = { name: 'gz', setup(b) { b.onLoad({ filter: /\.bin$/ }, a => ({ contents: gzipSync(readFileSync(a.path)), loader: 'base64' })); } };
  const js = (await build({ entryPoints: ['tools/dev/view.js'], bundle: true, format: 'esm', write: false, target: 'es2022', plugins: [gz, swap(ID)], loader: { '.webp': 'dataurl' } })).outputFiles[0].text;
  const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: `<body style="background:none">${bodies}<script type="module">${safe(js)}</script>` }) : r.continue());
  const shot = async (q, w, h) => { await p.setViewportSize({ width: w, height: h }); await p.goto('http://x.test/?clear=1&' + q); await p.waitForFunction(() => document.title === 'done', null, { timeout: 60000 }); return p.screenshot({ omitBackground: true }); };
  const only = process.argv.slice(2).filter(a => !a.startsWith('--')), all = [['choky', 1], ['cony', -1], ['brown', 1], ['esper', -1, .1], ['tco', 1], ['jinny', -1, .05], ['jasmine', 1, .08], ['murphy', 1, .05], ['penny', -1], ['sunny', 1, .03]]; // name, which way he faces, how much further away and lower
  for (const [dog, side, low = 0] of all.filter(a => !has('--things') && (!only.length || only.includes(a[0])))) { // every dog: sitting, looking up from behind, and eight steps of running
    const d = 'what=' + dog; await save(`${DIR}sit-${dog}.webp`, [await shot(d + `&nohat=1&mode=sit&a=${side * .35}&d=${4.1 + low * 6}&y=${.72 - low}&e=.05`, 700, 760)], 700, 760, .86); await save(`${DIR}look-${dog}.webp`, [await shot(d + `&nohat=1&mode=sit&a=${side * 2.6}&d=${4.6 + low * 8}&y=${.75 - low}&e=.08`, 600, 700)], 600, 700, .86);
    const run = []; for (let i = 0; i < 8; i++) run.push(await shot(d + `&mode=run&a=${side * .28}&d=${5.2 + low * 8}&y=${.8 - low * 1.6}&e=.06&ph=${(i / 8 * Math.PI * 2).toFixed(3)}&t=${(.4 + i * .09).toFixed(2)}`, 420, 460)); await save(`${DIR}run-${dog}.webp`, run, 420, 460, .84);
  }
  // the dogs of Gluta Story aren't in the opening story, so they only need a small sitting picture for the picker
  const guests = [['gluta', 1], ['gollum', -1], ['jumbo', 1], ['nuan', -1], ['lukchin', 1], ['garden', 1], ['sanim', -1], ['merle', 1], ['beta', -1], ['nomklong', 1]];
  if (ID === 'christmas' && !has('--things')) for (const [dog, side] of guests.filter(a => !only.length || only.includes(a[0]))) await save(`src/gluta/sit-${dog}.webp`, [await shot(`what=${dog}&nohat=1&mode=sit&a=${side * .35}&d=4.1&y=.72&e=.05`, 700, 760)], 280, 304, .84);
  if (!only.length) for (const [name, [q, w, h]] of Object.entries(STORY.things)) await save(`${DIR}${name}.webp`, [await shot(q, w, h)], w, h, .86);
}
// --- places, seen in the game
async function places() {
  const p = await b.newPage({ viewport: { width: 1280, height: 960 } }); await p.route('**/*', r => r.request().url().startsWith('http://x.test') ? r.fulfill({ contentType: 'text/html', body: readFileSync(file(), 'utf8') + `<style>body>:not(canvas){display:none!important}</style><script>${readFileSync('test/bot.js', 'utf8')}</script>` }) : r.continue());
  await p.goto('http://x.test/?bot'); await p.waitForFunction(() => document.getElementById('run').textContent === 'Run!', null, { timeout: 60000 }); const wait = ms => p.waitForTimeout(ms), shot = () => p.screenshot();
  // the planet as the menu shows it, from further away
  const planet = async (r, y, ly, fov) => { await p.evaluate(([r, y, ly, fov]) => { const A = window.__choky, c = A.cam; window.__manual = true; const a = -2.3; c.fov = fov; c.position.set(Math.sin(a) * r, y, Math.cos(a) * r); c.lookAt(0, ly, 0); c.updateProjectionMatrix(); c.updateMatrixWorld(); A.star.root.position.set(-.9, 2.9, -2.4); A.render(); }, [r, y, ly, fov]); return shot(); };
  await wait(5000);
  const look = async (i, D, cam) => { await p.evaluate(([i, cam]) => { window.look(i, 2, { nextRow: 1e9, nextPower: 1e9 }); const A = window.__choky; for (const e of A.ents) (e.o.root || e.o).visible = false; A.scene.traverse(o => { if (o.isInstancedMesh && o.count && o !== A.sky) o.userData.keep = 1; }); A.hero.root.visible = A.star.root.visible = false; A.treats.length = 0; A.paws.length = 0; A.advance(1 / 600); A.hero.root.visible = A.star.root.visible = false; const c = A.cam; c.fov = cam[4] || 50; c.position.set(cam[0], cam[1], cam[2]); c.lookAt(cam[3], cam[5] ?? 1.6, -14); c.updateProjectionMatrix(); c.updateMatrixWorld(); A.render(); }, [i, cam]); return shot(); };
  const card = async () => { const [i, cam] = (await import(`../src/worlds/${ID}/page.js`)).page.card; await p.setViewportSize({ width: 960, height: 600 }); await wait(400); await save(`src/worlds/${ID}/card.webp`, [await look(i, 0, cam)], 480, 300, .8); };
  if (has('--card')) return card();
  const far = await planet(...STORY.planet); await save(DIR + 'planet.webp', [far], 1280, 960);
  for (const [name, [i, cam, q]] of Object.entries(STORY.places)) await save(`${DIR}${name}.webp`, [await look(i, 0, cam)], 1280, 960, q); await card();
}
await Promise.all([...(has('--card') || has('--places') ? [] : [cast()]), ...(has('--cast') || has('--things') ? [] : [places()])]); await b.close();
