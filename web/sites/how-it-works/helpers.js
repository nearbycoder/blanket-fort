// Shared drawing utilities for the extra cutaway machines.
import { ink, T, line, ball } from './rigs.js';
export { ink, T, line, ball, box, label, gear } from './rigs.js';
export const hyp = Math.hypot, sin = Math.sin, cos = Math.cos, pi = Math.PI;
export const mixc = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join()})`;
export const arrow = (c, x0, y0, x1, y1, w, col) => {
  const a = Math.atan2(y1 - y0, x1 - x0), l = hyp(x1 - x0, y1 - y0);
  if (l < 1) return;
  const h = Math.min(w * 2.6, l);
  line(c, [[x0, y0], [x1 - cos(a) * h * .8, y1 - sin(a) * h * .8]], w, col);
  c.fillStyle = col;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x1 - cos(a - .5) * h * 1.3, y1 - sin(a - .5) * h * 1.3);
  c.lineTo(x1 - cos(a + .5) * h * 1.3, y1 - sin(a + .5) * h * 1.3);
  c.fill();
};
export const smooth = (c, pts, w, col) => {
  if (pts.length < 2) return;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round';
  c.beginPath(); c.moveTo(...pts[0]);
  for (let i = 1; i < pts.length - 1; i++) c.quadraticCurveTo(...pts[i], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
  c.lineTo(...pts.at(-1)); c.stroke();
};
export const along = (pts) => {
  const L = []; let tot = 0;
  for (let i = 1; i < pts.length; i++) { const l = hyp(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(l); tot += l; }
  return {
    tot,
    at(d) {
      d = ((d % tot) + tot) % tot; let j = 0;
      while (j < L.length - 1 && d > L[j]) d -= L[j++];
      const f = L[j] ? d / L[j] : 0;
      return [pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f, j];
    },
  };
};
export const fluff = (c, x, y, k, col, mood = 0) => {
  c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = col;
  for (const m of [-1, 1]) { c.beginPath(); c.ellipse(m * 3.4, -9.5, 2, 5.4, m * (.15 + mood * .5), 0, T); c.fill(); }
  for (let i = 0; i < 9; i++) ball(c, cos(i * T / 9) * 5.2, sin(i * T / 9) * 4.4, 2.6, col);
  ball(c, 0, 0, 6, col); ball(c, -2.3, -.6, .95, ink); ball(c, 2.3, -.6, .95, ink);
  c.strokeStyle = ink; c.lineWidth = .7; c.lineCap = 'round'; c.beginPath(); c.arc(0, 1.6, 1.5, .3, 2.84); c.stroke();
  c.restore();
};
export const spring = (c, x0, y0, x1, y1, coils, w, lw, col) => {
  const dx = x1 - x0, dy = y1 - y0, len = hyp(dx, dy) || 1, nx = -dy / len, ny = dx / len;
  const pts = [[x0, y0]];
  for (let i = 1; i < coils * 2; i++) {
    const f = i / (coils * 2), s = i % 2 ? w : -w;
    pts.push([x0 + dx * f + nx * s, y0 + dy * f + ny * s]);
  }
  pts.push([x1, y1]);
  line(c, pts, lw, col);
};
