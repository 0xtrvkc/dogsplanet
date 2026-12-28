// The opening story of every world: src/tale.html, or the tale.html in the folder of a world. Runs before the game has arrived. The pictures move by themselves, so they never wait for the loading.
window.tale = (() => {
  const KEY = 'TALE_KEY'; // the build writes the name here under which this world's story is remembered as seen
  const box = document.getElementById('tale'), go = document.getElementById('taleGo'); let ready = false, over = false, seen = false; try { seen = !!localStorage.getItem(KEY); } catch { /* private mode */ }
  const t = { on: true, end() { if (!t.on) return; t.on = false; try { localStorage.setItem(KEY, '1'); } catch { /* private mode */ } removeEventListener('keydown', key, true); box.classList.add('out'); setTimeout(() => box.remove(), 700); }, ready() { ready = true; if (seen || over) return t.end(); go.disabled = false; go.textContent = 'Skip'; } };
  const key = e => { if (e.key === 'Tab') return; e.stopImmediatePropagation(); if (ready && ['Enter', ' ', 'Escape'].includes(e.key)) { e.preventDefault(); t.tap?.(); t.end(); } };
  addEventListener('keydown', key, true); box.onclick = () => { if (ready) t.end(); }; addEventListener('error', () => t.end()); addEventListener('unhandledrejection', () => t.end());
  setTimeout(() => { over = true; if (ready) t.end(); }, 25500); return t;
})();
