// A box of brushes that any site can use.
//   const p = painter({ width: 900, height: 600 }); page.append(p.canvas); p.brush = 'crayon'; p.colour = '#f00';
import { h, rnd, pick, clamp } from './fort.js';
import { shape } from './scenery.js';
export const COLOURS = ['#e2332b', '#ff8a2a', '#ffc926', '#8fd14a', '#1f9e63', '#35c2c9', '#2f7fe0', '#3b3fa8', '#8a4fd0', '#f06ab4', '#ffb39a', '#8a5a34', '#20223a', '#8b93a8', '#ffffff'];
export const BRUSHES = { crayon: 'Crayon', pen: 'Felt tip', paint: 'Paint', chalk: 'Chalk spray', rainbow: 'Rainbow', glitter: 'Glitter', ribbon: 'Ribbon', stars: 'Star trail', fill: 'Fill it in', rub: 'Rubber' };
const hue = (n) => `hsl(${n % 360} 90% 58%)`;
export function painter({ width = 900, height = 620, paper = '#ffffff', brush = 'crayon', colour = COLOURS[0], size = 14 } = {}) {
  const canvas = h('canvas', { width, height, style: 'touch-action:none' }), c = canvas.getContext('2d', { willReadFrequently: true }), past = [], future = [];
  const p = { canvas, ctx: c, brush, colour, size, mirror: false, paper, onchange: null, onmove: null, stamp: null, walls: null }; // walls: 1 for every dot that Fill it in must not cross
  const wipe = () => { c.clearRect(0, 0, width, height); if (paper) { c.fillStyle = paper; c.fillRect(0, 0, width, height); } }; wipe();
  const keep = () => { past.push(c.getImageData(0, 0, width, height)); if (past.length > 24) past.shift(); future.length = 0; };
  const swap = (from, to) => { if (!from.length) return false; to.push(c.getImageData(0, 0, width, height)); c.putImageData(from.pop(), 0, 0); p.onchange?.(); return true; };
  p.undo = () => swap(past, future); p.redo = () => swap(future, past); p.clear = () => { keep(); wipe(); p.onchange?.(); }; p.forget = () => { past.length = future.length = 0; }; p.remember = keep;
  p.load = (src) => new Promise((ok) => { if (!src) { wipe(); return ok(); } const i = new Image(); i.onload = () => { wipe(); c.drawImage(i, 0, 0, width, height); ok(); }; i.onerror = () => ok(); i.src = src; });
  p.save = (type = 'image/png', q) => canvas.toDataURL(type, q);

  let last = null, trip = 0, h2 = rnd(0, 360), mid = null;
  function flood(x, y) {
    x = Math.floor(x); y = Math.floor(y); const im = c.getImageData(0, 0, width, height), d = im.data, i0 = (y * width + x) * 4, was = [d[i0], d[i0 + 1], d[i0 + 2], d[i0 + 3]], t = h('canvas', { width: 1, height: 1 }).getContext('2d'); t.fillStyle = p.colour; t.fillRect(0, 0, 1, 1); const now = t.getImageData(0, 0, 1, 1).data; if (was.every((v, k) => Math.abs(v - now[k]) < 3)) return;
    if (p.walls?.[i0 / 4]) return; const seen = new Uint8Array(width * height), like = (i) => !p.walls?.[i] && Math.abs(d[i * 4] - was[0]) + Math.abs(d[i * 4 + 1] - was[1]) + Math.abs(d[i * 4 + 2] - was[2]) + Math.abs(d[i * 4 + 3] - was[3]) < 110, todo = [y * width + x];
    while (todo.length) { let i = todo.pop(); if (seen[i] || !like(i)) continue; const row = Math.floor(i / width); while (i > row * width && like(i - 1) && !seen[i - 1]) i--; let up = false, dn = false; for (; Math.floor(i / width) === row && like(i) && !seen[i]; i++) { seen[i] = 1; d[i * 4] = now[0]; d[i * 4 + 1] = now[1]; d[i * 4 + 2] = now[2]; d[i * 4 + 3] = 255; if (row > 0) { const ok = like(i - width) && !seen[i - width]; if (ok && !up) todo.push(i - width); up = ok; } if (row < height - 1) { const ok = like(i + width) && !seen[i + width]; if (ok && !dn) todo.push(i + width); dn = ok; } } }
    for (let i = 0; i < seen.length; i++) if (!seen[i]) { const X = i % width; if ((X && seen[i - 1] === 1) || (X < width - 1 && seen[i + 1] === 1) || seen[i - width] === 1 || seen[i + width] === 1) { for (let k = 0; k < 3; k++) d[i * 4 + k] = (d[i * 4 + k] + now[k]) / 2; seen[i] = 2; } } // soft edge
    c.putImageData(im, 0, 0);
  }
  function mark(x, y, x0, y0, press) {
    const s = p.size * press, dx = x - x0, dy = y - y0, len = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = p.brush; c.save(); c.lineCap = c.lineJoin = 'round'; c.fillStyle = c.strokeStyle = p.colour;
    if (b === 'pen') { c.lineWidth = s; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.stroke(); }
    else if (b === 'rub') { if (!paper) c.globalCompositeOperation = 'destination-out'; else c.strokeStyle = paper; c.lineWidth = s * 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.stroke(); }
    else if (b === 'crayon') { for (let i = 0; i <= len; i += 1.5) { const X = x0 + dx * (len ? i / len : 0), Y = y0 + dy * (len ? i / len : 0); c.globalAlpha = .5; for (let k = 0; k < s * .55; k++) { const q = Math.random() * 6.283, r = Math.sqrt(Math.random()) * s * .55; c.fillRect(X + Math.cos(q) * r, Y + Math.sin(q) * r, rnd(.8, 2), rnd(.8, 2)); } } }
    else if (b === 'chalk') { c.globalAlpha = .3; for (let k = 0; k < s * 2.4; k++) { const q = Math.random() * 6.283, r = Math.random() * s * 1.7; c.fillRect(x + Math.cos(q) * r, y + Math.sin(q) * r, 1.6, 1.6); } }
    else if (b === 'paint') { c.globalAlpha = .14; const w = s * (1.7 - clamp(len / 60, 0, .8)); for (let k = 0; k < 6; k++) { c.lineWidth = w * rnd(.5, 1.2); c.beginPath(); c.moveTo(x0 + rnd(-2, 2), y0 + rnd(-2, 2)); c.lineTo(x + rnd(-2, 2), y + rnd(-2, 2)); c.stroke(); } if (Math.random() < .03) { c.globalAlpha = .5; c.beginPath(); c.arc(x + rnd(-s, s) * 2, y + rnd(-s, s) * 2, rnd(1, s * .3), 0, 7); c.fill(); } }
    else if (b === 'rainbow') { for (let i = 0; i < 6; i++) { const o = (i - 2.5) * s * .3, nx = -Math.sin(a) * o, ny = Math.cos(a) * o; c.strokeStyle = ['#ff4b4b', '#ff9d2e', '#ffe03a', '#4fce63', '#3f9dff', '#a35bff'][i]; c.lineWidth = s * .34; c.beginPath(); c.moveTo(x0 + nx, y0 + ny); c.lineTo(x + nx, y + ny); c.stroke(); } }
    else if (b === 'glitter') { for (let k = 0; k < 2 + len / 4; k++) { const q = Math.random(), X = x0 + dx * q + rnd(-s, s), Y = y0 + dy * q + rnd(-s, s); c.save(); c.translate(X, Y); c.rotate(rnd(0, 6)); c.fillStyle = Math.random() < .3 ? '#fff' : Math.random() < .5 ? p.colour : hue(h2 + rnd(-40, 40)); c.globalAlpha = rnd(.5, 1); shape(c, pick(['star', 'dot', 'square']), rnd(1, s * .24 + 1)); c.restore(); } }
    else if (b === 'ribbon') { h2 += len * .3; const w = s * (1 + .7 * Math.sin(trip * .05)); c.strokeStyle = p.colour; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.stroke(); c.globalAlpha = .5; c.strokeStyle = '#fff'; c.lineWidth = w * .2; c.beginPath(); c.moveTo(x0, y0 - w * .22); c.lineTo(x, y - w * .22); c.stroke(); }
    else if (b === 'stars') { trip += len; while (trip > s * 1.7) { trip -= s * 1.7; c.save(); c.translate(x, y); c.rotate(rnd(0, 6)); c.fillStyle = p.colour; shape(c, pick(['star', 'heart', 'star']), s * rnd(.4, .9)); c.restore(); } }
    if (b === 'ribbon') trip += len; c.restore();
  }
  const dab = (x, y, x0, y0, pr) => { mark(x, y, x0, y0, pr); if (p.mirror) { mark(width - x, y, width - x0, y0, pr); } };
  p.line = dab; p.fillAt = flood;
  const at = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * width, (e.clientY - r.top) / r.height * height, e.pointerType === 'pen' ? .4 + e.pressure * 1.2 : 1]; }; let id = null;
  canvas.addEventListener('pointerdown', (e) => { if (id !== null || e.button) return; e.preventDefault(); id = e.pointerId; canvas.setPointerCapture(id); keep(); const [x, y, pr] = at(e); trip = p.brush === 'stars' ? 1e3 : 0; if (trip > 900) trip = p.size * 2; if (p.stamp) { p.stamp(c, x, y, p.size); if (p.mirror) p.stamp(c, width - x, y, p.size); } else if (p.brush === 'fill') { flood(x, y); if (p.mirror) flood(width - 1 - x, y); } else { last = [x, y]; mid = last; dab(x, y + .01, x, y, pr); } p.onmove?.(e.clientX, e.clientY, true); });
  canvas.addEventListener('pointermove', (e) => { if (e.pointerId !== id || !last) return; for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const [x, y, pr] = at(q); if (Math.hypot(x - last[0], y - last[1]) < 1.5) continue; dab(x, y, last[0], last[1], pr); last = [x, y]; } p.onmove?.(e.clientX, e.clientY); void mid; });
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, (e) => { if (e.pointerId !== id) return; id = null; last = null; p.onchange?.(); });
  return p;
}
