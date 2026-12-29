// Bundles everything into one file for each world, such as DogsPlanet.html, that opens with a double-click. A page holds only its own world, so a new one makes no other page larger or slower.
import { build } from 'esbuild';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';

import { WORLDS, swap } from './tools/worlds.mjs';
// the sculpted animals travel gzipped inside the page, as text that is only unpacked when it is needed
const gz = { name: 'gz', setup(b) { b.onLoad({ filter: /\.bin$/ }, a => ({ contents: gzipSync(readFileSync(a.path), { level: 9 }), loader: 'base64' })); } };
// The dogs of the Gluta Story section. On the website each body and picture is a file that is only fetched when somebody opens that section, so they cost nothing at the start. The single page has no other files, so there they stand at its end.
const GLUTA = (existsSync('src/gluta') ? readdirSync('src/gluta') : []).sort().map(f => ({ f, id: f.split('.')[0], body: f.endsWith('.bin'), data: () => { const d = readFileSync('src/gluta/' + f); return f.endsWith('.bin') ? gzipSync(d, { level: 9 }) : d; } }));
const picStyle = (id, url) => `.p-${id}{background-image:url(${url})}`;
const inside = () => GLUTA.map(({ id, body, data }) => { const d = data().toString('base64'); return body ? `<script type="text/plain" id="body-${id}">${d}</script>` : `<style>${picStyle(id, 'data:image/webp;base64,' + d)}</style>`; }).join('\n');
function outside() {
  mkdirSync('public/dogs', { recursive: true }); const at = {}, css = []; for (const { f, id, body, data } of GLUTA) { const d = data(), url = `/dogs/${id}-${createHash('sha256').update(d).digest('hex').slice(0, 8)}${f.slice(f.lastIndexOf('.'))}`; writeFileSync('public' + url, d); body ? at[id] = url : css.push(picStyle(id, url)); }
  return `<style>${css.join('')}</style>\n<script>window.DOGS_AT = ${JSON.stringify(at)}</script>`;
}
// The picture of every world for its card on the menu: src/worlds/<id>/card.webp, taken by tools/story.mjs --card. On the website it is a file of its own, so a page doesn't grow with every new world.
const cards = site => `<style>${WORLDS.map(({ id }) => {
  const f = `src/worlds/${id}/card.webp`; if (!existsSync(f)) { console.warn(`${id} has no picture for its card yet: WORLD=${id} node tools/story.mjs --card`); return ''; }
  const d = readFileSync(f); let url = 'data:image/webp;base64,' + d.toString('base64'); if (site) { url = `/cards/${id}-${createHash('sha256').update(d).digest('hex').slice(0, 8)}.webp`; mkdirSync('public/cards', { recursive: true }); writeFileSync('public' + url, d); }
  return `.w-${id}{background-image:url(${url})}`;
}).join('')}</style>`;
// the background worker is bundled on its own, without animals or pictures, and travels as text
const stub = { name: 'stub', setup(b) { b.onLoad({ filter: /\.(bin|webp)$/ }, () => ({ contents: 'export default ""', loader: 'js' })); } };
const worker = id => ({ name: 'worker', setup(b) {
  b.onResolve({ filter: /^worker:/ }, a => ({ path: a.path.slice(7), namespace: 'worker' }));
  b.onLoad({ filter: /.*/, namespace: 'worker' }, async a => { const r = await build({ entryPoints: ['src/' + a.path.replace('./', '')], bundle: true, minify: true, format: 'iife', write: false, target: 'es2022', plugins: [stub, swap(id)] }); return { contents: r.outputFiles[0].text, loader: 'text' }; });
} });
async function bundle(world, site) {
  const { id } = world, { page } = await import(`./src/worlds/${id}/page.js`);
  const js = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', write: false, target: 'es2022', plugins: [gz, worker(id), swap(id)], loader: { '.webp': 'dataurl' } });
  const css = await build({ entryPoints: ['src/style.css'], bundle: true, minify: true, write: false, loader: { '.svg': 'dataurl', '.webp': 'dataurl', '.woff2': 'dataurl', '.woff': 'empty' } });
  const code = js.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
  // the opening story comes first and complete in words; its pictures follow one by one, then the game
  // a world with a story folder of its own shows its own pictures; what isn't in there comes from the shared ones, which are also the dogs in the picker
  const own = `src/worlds/${id}/story/`, webps = d => existsSync(d) ? readdirSync(d).filter(f => f.endsWith('.webp')) : [], mine = webps(own), shared = webps('src/story/').filter(f => !mine.includes(f) && (page.tale && !mine.length || f.startsWith('sit-')));
  const pics = [...shared.map(f => ['src/story/', f]), ...mine.map(f => [own, f])].sort((a, b) => a[1] < b[1] ? -1 : 1).map(([d, f]) => `<style>.p-${f.slice(0, -5)}{background-image:url(data:image/webp;base64,${readFileSync(d + f).toString('base64')})}</style>`).join('\n');
  const tale = page.tale ? readFileSync(page.tale, 'utf8') + `<script>\n${readFileSync('src/tale.js', 'utf8').replace('TALE_KEY', page.taleKey)}</script>\n` : '';
  const html = readFileSync('src/index.html', 'utf8')
    .replace('<!--TALE-->', () => tale + pics)
    .replace(/<!--PAGE:(\w+)-->/g, (_, k) => page[k])
    .replace('<!--ICONS-->', () => `<link rel="icon" href="data:image/svg+xml;base64,${readFileSync('src/logo/icon.svg').toString('base64')}">`)
    .replace('<!--CSS-->', () => `<style>${css.outputFiles[0].text}${page.style || ''}</style>`)
    .replace('<!--JS-->', () => cards(site) + '\n' + (site ? outside() : inside()) + `\n<script type="module">${code}</script>`);
  if (!site) { writeFileSync(world.file, html); console.log(`${world.file}: ${(html.length / 1024).toFixed(0)} KB`); }
  return html;
}
const serve = process.argv.includes('--serve');
if (!serve) await Promise.all(WORLDS.map(w => bundle(w)));
// for web hosts: a page for each world. The first world is the front page, and it sends a player on to the world chosen last time before anything else is loaded.
if (process.argv.includes('--site')) {
  mkdirSync('public', { recursive: true });
  // What a phone shows on its home screen. Only PNG here: with an SVG among the icons an iPhone may show a plain letter instead (bugs.webkit.org/show_bug.cgi?id=256429). The name changes with the picture, because phones keep an old icon for a long time.
  const icon = Object.fromEntries([180, 192, 512].map(n => { const d = readFileSync(`src/logo/icon-${n}.png`), url = `/icon-${n}-${createHash('sha256').update(d).digest('hex').slice(0, 8)}.png`; writeFileSync('public' + url, d); return [n, url]; }));
  for (const f of ['apple-touch-icon', 'apple-touch-icon-precomposed']) copyFileSync('src/logo/icon-180.png', `public/${f}.png`); // where a phone looks when it doesn't use the links
  const links = `<link rel="apple-touch-icon" sizes="180x180" href="${icon[180]}">\n<link rel="icon" type="image/png" sizes="192x192" href="${icon[192]}">\n<link rel="manifest" href="/manifest.webmanifest">`;
  const paths = Object.fromEntries(WORLDS.map(w => [w.id, w.path]));
  for (const w of WORLDS) {
    const on = w === WORLDS[0] ? `<script>try { const p = ${JSON.stringify(paths)}[JSON.parse(localStorage.getItem('choky.world'))]; if (p && p !== '/') location.replace(p + location.search); } catch { /* private mode */ }</script>\n` : ''; mkdirSync('public' + w.path, { recursive: true });
    writeFileSync('public' + w.path + 'index.html', (await bundle(w, true)).replace('<meta charset="utf-8">', m => m + '\n' + on + '<script>window.SITE = true; window.BOARD = "/api/scores"</script>').replace(/<link rel="icon"[^>]*>/, () => links));
  }
  writeFileSync('public/manifest.webmanifest', JSON.stringify({ name: 'Dog’s Planet', short_name: 'Dog’s Planet', id: '/', start_url: '/', scope: '/', display: 'fullscreen', orientation: 'any', background_color: '#0f1c4c', theme_color: '#0f1c4c', icons: [192, 512].map(n => ({ src: icon[n], sizes: `${n}x${n}`, type: 'image/png', purpose: 'any' })) }, null, 1));
}
if (process.argv.includes('--serve')) {
  createServer(async (q, r) => {
    try { const w = WORLDS.find(w => q.url.includes(w.file) || w.path !== '/' && q.url.includes(w.path)) || WORLDS[0], h = (await bundle(w)) + (q.url.includes('bot') ? `<script>${readFileSync('test/bot.js', 'utf8')}</script>` : ''); r.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); r.end(h); }
    catch (e) { r.writeHead(500); r.end(String(e)); }
  }).listen(5187, '127.0.0.1', () => console.log('http://localhost:5187'));
}
