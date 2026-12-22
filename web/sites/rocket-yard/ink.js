// A small box of brushes. Everything is drawn from SVG path strings, so pictures stay sharp at any size.
export let c = null; export const use = (ctx) => { c = ctx; };
const made = new Map(); const path = (d) => { let p = made.get(d); if (!p) made.set(d, p = new Path2D(d)); return p; };
export const P = (d, fill, stroke, w = 3) => { const p = path(d); if (fill) { c.fillStyle = fill; c.fill(p); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(p); } };
export const O = (x, y, rx, ry, fill, a = 0) => { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, 7); c.fill(); };
export const B = (x, y, w, h, r, fill) => { c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
export const L = (x1, y1, x2, y2, col, w = 3) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
export const put = (x, y, fn, { r = 0, sx = 1, sy = sx } = {}) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (sx !== 1 || sy !== 1) c.scale(sx, sy); fn(); c.restore(); };
export const eye = (x, y, r = 3, blink = false) => { if (blink) { L(x - r, y, x + r, y, '#1d2350', r * .6); return; } O(x, y, r, r, '#1d2350'); O(x + r * .35, y - r * .4, r * .35, r * .35, '#fff'); };
export const smile = (x, y, w = 8, col = '#1d2350') => { c.strokeStyle = col; c.lineWidth = Math.max(1.6, w * .22); c.lineCap = 'round'; c.beginPath(); c.arc(x, y - w * .25, w * .5, .35, 2.8); c.stroke(); };
export const mix = (a, b, k) => { const n = (s, i) => parseInt(s.slice(i, i + 2), 16), f = (i) => Math.round(n(a, i) + (n(b, i) - n(a, i)) * k).toString(16).padStart(2, '0'); return '#' + f(1) + f(3) + f(5); };
