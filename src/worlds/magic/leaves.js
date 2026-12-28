// The plants of Magic World, drawn in place of the Christmas ones. Each gets the canvas c, the size S of its square and a random R. They are pale, because every plant is tinted where it stands.
const P = Math.PI;
export const leaves = {
  /** A clump of round leaves, for tree crowns and bushes. */
  holly(c, S, R) {
    const n = 46; for (let i = 0; i < n; i++) { const q = 1 - i / n, a = i * 2.4 + R() * .4, d = S * .34 * Math.sqrt(q), l = S * (.12 + R() * .035), k = Math.round(150 + (1 - q) * 80 + R() * 25); c.save(); c.translate(S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d); c.rotate(a + (R() - .5) * .9); c.fillStyle = `rgb(${k - 12},${k},${k - 22})`; c.beginPath(); c.moveTo(-l * .5, 0); c.quadraticCurveTo(0, -l * .62, l * .85, 0); c.quadraticCurveTo(0, l * .62, -l * .5, 0); c.fill(); c.strokeStyle = 'rgba(40,70,40,.35)'; c.lineWidth = S * .005; c.beginPath(); c.moveTo(-l * .4, 0); c.lineTo(l * .7, 0); c.stroke(); c.restore(); }
  },
  /** A round flower with eight petals. */
  flower(c, S) {
    c.translate(S / 2, S / 2); for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) { c.save(); c.rotate((i + r * .5) * P / 4); const g = c.createLinearGradient(0, 0, S * .44, 0); g.addColorStop(0, '#d8c4c8'); g.addColorStop(1, r ? '#ffffff' : '#e6dce4'); c.fillStyle = g; c.beginPath(); c.ellipse(S * (.27 - r * .05), 0, S * (.19 - r * .04), S * .095, 0, 0, 7); c.fill(); c.restore(); }
    c.fillStyle = '#e8a030'; c.beginPath(); c.arc(0, 0, S * .1, 0, 7); c.fill(); c.fillStyle = '#ffd870'; for (let i = 0; i < 16; i++) { const d = S * .022 * Math.sqrt(i); c.beginPath(); c.arc(Math.cos(i * 2.4) * d, Math.sin(i * 2.4) * d, S * .013, 0, 7); c.fill(); }
  },
  /** Fresh grass without frost. */
  grass(c, S, R) { for (let i = 0; i < 90; i++) { const x = S * (.2 + R() * .6), l = S * (.35 + R() * .6), b = (R() - .5) * S * .5; c.strokeStyle = ['#b4c89a', '#dcecb8', '#98b088', '#eef4cc'][i % 4]; c.lineWidth = S * .008; c.beginPath(); c.moveTo(x, S); c.quadraticCurveTo(x + b * .2, S - l * .6, x + b, S - l); c.stroke(); } },
};
