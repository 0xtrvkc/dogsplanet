// The background worker: shapes the places and obstacles, so the page itself never stalls. A place the page asks for goes before everything else.
import { PLACES, mapData } from './place.js';
import { SHAPES, obstacleData } from './thing.js';
const bufs = (o, s = new Set()) => { if (ArrayBuffer.isView(o)) s.add(o.buffer); else if (o && typeof o === 'object') for (const v of Object.values(o)) bufs(v, s); return s; };
const send = (kind, id, v, d) => postMessage({ kind, id, v, d }, [...bufs(d)]);
const wanted = [], things = []; let busy = false; for (let v = 0; v < 6; v++) for (const id in SHAPES) if (v < SHAPES[id]) things.push([id, v]);
function work() { const m = wanted.shift(), t = !m && things.shift(); if (m) send('map', m[0], m[1], mapData(PLACES[m[0]], m[1])); else if (t) { send('thing', t[0], t[1], obstacleData(...t)); if (!things.length) postMessage({ kind: 'done' }); } else { busy = false; return; } setTimeout(work); }
onmessage = e => { for (let v = 0; v < 3; v++) wanted.push([e.data, v]); if (!busy) { busy = true; work(); } };
postMessage({ kind: 'hello' });
