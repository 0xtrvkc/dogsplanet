// Starts the background worker. Where a page may not have one, the same work is done here in small turns.
import code from 'worker:./worker.js';
import { PHONE } from './builder.js';
import { PLACES, prepMap } from './place.js';
import { SHAPES, prepObstacle } from './thing.js';
import { WORLD } from './worlds/index.js';
/** first: the opening street can be drawn. all: everything is built. */
let first, all; export const opening = new Promise(r => first = r), built = new Promise(r => all = r);
const queue = []; let left = 3, idle = true; const pause = ms => new Promise(r => setTimeout(r, ms));
async function unload() { if (!idle) return; idle = false; while (queue.length) { const { kind, id, v, d } = queue.shift(); if (kind === 'map') { prepMap(PLACES[id], v, d); if (id === 0 && !--left) first(); } else if (kind === 'thing') prepObstacle(id, v, d); else if (kind === 'done') all(); if (left <= 0) await pause(12); } idle = true; }
async function here() { for (let v = 0; v < 3; v++) { prepMap(PLACES[0], v); if (!--left) first(); await pause(20); } for (const id in SHAPES) for (let v = 0; v < SHAPES[id]; v++) { prepObstacle(id, v); await pause(20); } for (const M of PLACES.slice(1)) for (let v = 0; v < 3; v++) { prepMap(M, v); await pause(40); } all(); }
let said = false; const plain = () => { if (said) return; said = true; left = 3; here(); };
try {
  const w = new Worker(URL.createObjectURL(new Blob([`self.PHONE=${PHONE};self.WORLD_ID=${JSON.stringify(WORLD.id)};`, code], { type: 'text/javascript' })), { type: 'module' });
  w.onmessage = e => { if (e.data.kind === 'hello') { said = true; return; } queue.push(e.data); unload(); if (e.data.kind === 'done') w.terminate(); };
  w.onerror = e => { e.preventDefault?.(); plain(); }; setTimeout(plain, 6000);
} catch { plain(); }
