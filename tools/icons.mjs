// Draws the home-screen icons: three dogs looking over their little planet, big enough that their faces show on a phone. node tools/icons.mjs
// The dogs are their pictures from the menu, src/story/sit-*.webp, so after a new sculpt run this again. src/logo/icon.svg is only the small picture on the browser tab of the single-file game.
import { chromium } from './dev/chrome.mjs'; import { readFileSync } from 'node:fs';
const CX = 256, CY = 508, R = 226; // the planet, on a picture of 512
// who is there: name, lean, height of the whole dog, middle and top of him. The planet hides the rest
const DOGS = [['cony', -8, 400, 142, 104], ['brown', 8, 390, 372, 112], ['choky', 0, 470, 256, 26]];
const pic = n => 'data:image/webp;base64,' + readFileSync(`src/story/sit-${n}.webp`).toString('base64');
const stars = [[40, 52, 5], [96, 24, 3], [150, 60, 3.5], [392, 34, 4], [470, 66, 5.500], [436, 118, 3], [30, 140, 3], [486, 168, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
const scene = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" style="display:block">
<defs><radialGradient id="sky" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#6f7ff0"/><stop offset=".55" stop-color="#3a3fa8"/><stop offset="1" stop-color="#161a56"/></radialGradient>
<radialGradient id="sea" cx=".4" cy=".2" r=".95"><stop offset="0" stop-color="#7fe3ff"/><stop offset=".5" stop-color="#2fa4ec"/><stop offset="1" stop-color="#1456b4"/></radialGradient>
<clipPath id="ball"><circle cx="${CX}" cy="${CY}" r="${R}"/></clipPath></defs>
<rect width="512" height="512" fill="url(#sky)"/><g fill="#fff">${stars}</g>
<g id="dogs"></g><circle cx="${CX}" cy="${CY}" r="${R + 12}" fill="#a9e6ff" opacity=".28"/><circle cx="${CX}" cy="${CY}" r="${R}" fill="url(#sea)"/>
<g clip-path="url(#ball)"><g transform="translate(0 40)"><path d="M0 220H512V330C470 300 440 322 400 300C350 276 330 292 256 286C190 292 160 276 112 304C70 326 40 300 0 330z" fill="#6fd35a"/><path d="M0 220H512V312C470 282 440 304 400 282C350 258 330 274 256 268C190 274 160 258 112 286C70 308 40 282 0 312z" fill="#93e86f"/>
<g fill="#93e86f" stroke="#6fd35a" stroke-width="5" transform="translate(46 44) scale(.82)"><ellipse cx="256" cy="446" rx="50" ry="40"/><ellipse cx="190" cy="402" rx="19" ry="26" transform="rotate(-28 190 402)"/><ellipse cx="232" cy="374" rx="19" ry="27" transform="rotate(-8 232 374)"/><ellipse cx="280" cy="374" rx="19" ry="27" transform="rotate(8 280 374)"/><ellipse cx="322" cy="402" rx="19" ry="26" transform="rotate(28 322 402)"/></g></g></g></svg>`;
const b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: 512, height: 512 } });
// the empty edge around every dog is measured, so that he stands in the same place whatever his picture looks like
const draw = async dogs => {
  const g = document.getElementById('dogs'), NS = 'http://www.w3.org/2000/svg';
  for (const [src, lean, tall, x, y] of dogs) {
    const i = new Image(); i.src = src; await i.decode(); const w = i.naturalWidth, h = i.naturalHeight, c = new OffscreenCanvas(w, h).getContext('2d'); c.drawImage(i, 0, 0);
    const d = c.getImageData(0, 0, w, h).data; let l = w, r = 0, t = h, u = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 60) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); u = Math.max(u, y); }
    const k = tall / (u - t), e = document.createElementNS(NS, 'g'); e.setAttribute('transform', `rotate(${lean} ${x} ${y + tall})`);
    e.innerHTML = `<image href="${src}" width="${w * k}" height="${h * k}" x="${x - (l + r) / 2 * k}" y="${y - t * k}"/>`; g.append(e);
  }
  await Promise.all([...g.querySelectorAll('image')].map(e => e.decode?.()));
};
for (const n of [180, 192, 512]) { await p.setViewportSize({ width: n, height: n }); await p.setContent(`<body style="margin:0;background:#161a56">${scene}`); await p.evaluate(draw, DOGS.map(([n, ...a]) => [pic(n), ...a])); await p.waitForTimeout(200); await p.screenshot({ path: `src/logo/icon-${n}.png` }); }
await b.close();
