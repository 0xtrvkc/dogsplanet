// Draws the home-screen icons with three.js. node tools/icons.mjs            the icon in use: a planet that is a dog, his collar is its ring, and his friend is the moon
// node tools/icons.mjs "look=hero&d=2.95&ly=.86&cy=1.25&cx=-.03&gy=-.86"     Choky running on a planet      "look=trio"   three dogs behind their planet
// With a name after it, only one large picture is made, to look at: node tools/icons.mjs "look=trio" /tmp/trio.png
// The scenes are in tools/icon-scene.js. Why it looks like this: docs/decisions.md. src/logo/icon.svg is only the small picture on the browser tab of the single-file game.
import { build } from 'esbuild'; import { gzipSync } from 'node:zlib'; import { readFileSync, writeFileSync } from 'node:fs'; import { swap } from './worlds.mjs'; import { chromium } from './dev/chrome.mjs';
const [look = 'look=planet&moon=1', only] = process.argv.slice(2), BIG = 1024;
const gz = { name: 'gz', setup(b) { b.onLoad({ filter: /\.bin$/ }, a => ({ contents: gzipSync(readFileSync(a.path)), loader: 'base64' })); } };
const js = (await build({ entryPoints: ['tools/icon-scene.js'], bundle: true, format: 'esm', write: false, target: 'es2022', plugins: [gz, swap('christmas')], loader: { '.webp': 'dataurl' } })).outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: BIG, height: BIG } }); p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
await p.route('**/*', r => r.fulfill({ contentType: 'text/html', body: `<body><script type="module">${js}</script>` })); await p.goto('http://x.test/?' + look); await p.waitForFunction(() => document.title === 'done', null, { timeout: 90000 });
const big = await p.screenshot({ path: only });
// made large and then shrunk by halves, which keeps the edges smooth
if (!only) for (const n of [180, 192, 512]) { await p.setViewportSize({ width: n, height: n }); await p.setContent(`<body style="margin:0"><canvas id="k" width="${n}" height="${n}" style="display:block">`); await p.evaluate(async ([src, n]) => { const i = new Image(); i.src = src; await i.decode(); let c = i, w = i.naturalWidth; const to = (d, z) => { const x = d.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, z, z); c = d; w = z; }; while (w / 2 >= n) { const d = document.createElement('canvas'); d.width = d.height = w / 2; to(d, w / 2); } to(document.getElementById('k'), n); }, ['data:image/png;base64,' + big.toString('base64'), n]); writeFileSync(`src/logo/icon-${n}.png`, await p.screenshot()); }
await b.close();
