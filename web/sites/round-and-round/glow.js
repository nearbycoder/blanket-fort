// The glowing brushes. A picture is a list of strokes: { b: brush, c: colours, w: width, n: copies, m: mirrored?, p: [x, y, x, y...] }
// Everything is measured from the middle, from -1000 to 1000, and drawn the same way every time, so it opens again exactly.
export const PALETTES = [
  ['Fireflies', ['#ffe25f', '#ff9d3a', '#ff5f7a', '#c65bff', '#5fb0ff', '#8dffb0']], ['Coral reef', ['#ff6f91', '#ffb36b', '#ffe98a', '#4ff0d0', '#3aa8ff', '#a77bff']], ['Northern lights', ['#7dffb2', '#3df0c8', '#38c6ff', '#6f8bff', '#b06bff', '#ff7ad9']],
  ['Berry jam', ['#ff4f8b', '#ff86b8', '#ffc2dc', '#c04bff', '#7d5bff', '#ffd36b']], ['Peacock', ['#19e0c0', '#1fa2ff', '#3557ff', '#a5ff5f', '#ffd23a', '#c77bff']], ['Bonfire', ['#fff1a8', '#ffc83a', '#ff8a2a', '#ff4a3a', '#d42a7a', '#7a4bff']],
];
export const BRUSHES = { glow: 'Glow', petals: 'Petals', beads: 'Beads', ribbon: 'Ribbon', stars: 'Stars', lace: 'Lace', rainbow: 'Rainbow', rub: 'Rubber' };
const TAU = Math.PI * 2;
export const copies = (n, m) => { const out = [], k = m ? n / 2 : n; for (let i = 0; i < k; i++) { out.push(new DOMMatrix().rotate(i * 360 / k)); if (m) out.push(new DOMMatrix().rotate(i * 360 / k).scale(1, -1)); } return out; };
const all = (path, ms) => { const p = new Path2D(); for (const m of ms) p.addPath(path, m); return p; };
const line = (p, from = 0, to = p.length) => { const q = new Path2D(); q.moveTo(p[from], p[from + 1]); if (to - from <= 2) { q.lineTo(p[from] + .1, p[from + 1]); return q; } for (let i = from + 2; i < to - 2; i += 2) q.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2); q.lineTo(p[to - 2], p[to - 1]); return q; };
// Walks along a line in even steps, calling fn(x, y, angle, count)
function walk(p, gap, fn) { let left = 0, n = 0, a = 0; if (p.length < 4) return fn(p[0], p[1], Math.atan2(p[1], p[0]), 0); for (let i = 2; i < p.length; i += 2) { const dx = p[i] - p[i - 2], dy = p[i + 1] - p[i - 1], d = Math.hypot(dx, dy); if (!d) continue; a = Math.atan2(dy, dx); while (left <= d) { fn(p[i - 2] + dx * left / d, p[i - 1] + dy * left / d, a, n++); left += gap; } left -= d; } }
const blend = (c, a, b) => { const g = c.createRadialGradient(0, 0, 40, 0, 0, 1000); g.addColorStop(0, b); g.addColorStop(.42, a); g.addColorStop(.75, b); g.addColorStop(1, a); return g; };
const petal = (w) => { const p = new Path2D(); p.moveTo(-w * 1.5, 0); p.bezierCurveTo(-w * .6, -w * 1.05, w * .9, -w * .9, w * 1.7, 0); p.bezierCurveTo(w * .9, w * .9, -w * .6, w * 1.05, -w * 1.5, 0); return p; };
const star = (r) => { const p = new Path2D(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10, q = i % 2 ? r * .45 : r; p.lineTo(Math.sin(a) * q, -Math.cos(a) * q); } p.closePath(); return p; };

export function paint(c, s) {
  const ms = copies(s.n, s.m), { p, w } = s, [a, b] = s.c, col = blend(c, a, b); c.save(); c.lineCap = c.lineJoin = 'round'; c.globalCompositeOperation = 'lighter';
  const pass = (path, list) => { for (const [k, al, st] of list) { c.lineWidth = w * k; c.globalAlpha = al; c.strokeStyle = st ?? col; c.stroke(path); } };
  if (s.b === 'rub') { c.globalCompositeOperation = 'destination-out'; c.lineWidth = w * 2.2; c.stroke(all(line(p), ms)); }
  else if (s.b === 'glow') pass(all(line(p), ms), [[4.2, .07], [2.5, .13], [1.4, .35], [.75, .9], [.26, .85, '#fff']]);
  else if (s.b === 'rainbow') { const n = Math.max(1, Math.ceil(p.length / 12)); for (let i = 0; i < n; i++) { const from = i * 12, q = all(line(p, from, Math.min(p.length, from + 16)), ms), h = `hsl(${(i * 17 + 330) % 360} 100% 62%)`; pass(q, [[2.6, .1, h], [1, .85, h], [.22, .6, '#fff']]); } }
  else if (s.b === 'ribbon') { const v = w * 1.15, q = new Path2D(), P = [...p]; if (P.length < 4) P.push(P[0] + 20, P[1] + 1); q.moveTo(P[0] + v, P[1] - v); for (let i = 2; i < P.length; i += 2) q.lineTo(P[i] + v, P[i + 1] - v); for (let i = P.length - 2; i >= 0; i -= 2) q.lineTo(P[i] - v, P[i + 1] + v); q.closePath(); const A = all(q, ms); c.fillStyle = col; c.globalAlpha = .4; c.fill(A); c.lineWidth = 5; c.globalAlpha = .9; c.strokeStyle = col; c.stroke(A); c.globalAlpha = .55; c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(all(line(P), ms)); }
  else if (s.b === 'lace') { const q = new Path2D(), d = 9; let far = []; walk(p, 13, (x, y) => far.push([x, y])); far.forEach(([x, y], i) => { for (const k of [d, d * 2, d * 3 + 1]) if (far[i - k]) { q.moveTo(x, y); q.lineTo(...far[i - k]); } }); const A = all(q, ms); c.lineWidth = 2.6; c.globalAlpha = .55; c.strokeStyle = col; c.stroke(A); pass(all(line(p), ms), [[.9, .25], [.22, .95, '#fff']]); }
  else {
    const one = new Path2D(), two = new Path2D(), lite = new Path2D(), size = s.b === 'stars' ? w * 1.7 : w * 1.15, shp = s.b === 'petals' ? petal(w) : s.b === 'stars' ? star(size) : null;
    walk(p, s.b === 'petals' ? w * 2.5 : s.b === 'stars' ? w * 3.4 : w * 2.5, (x, y, an, i) => { const k = s.b === 'stars' ? [1, .5, .75][i % 3] : s.b === 'beads' ? [1, .62][i % 2] : 1, to = i % 2 ? two : one; if (shp) to.addPath(shp, new DOMMatrix().translate(x, y).rotate(an * 57.3 + (s.b === 'petals' ? [38, -38][i % 2] : i * 25)).scale(k)); else { to.moveTo(x + size * k, y); to.arc(x, y, size * k, 0, TAU); } const g = size * k * .28; lite.moveTo(x - g + g, y - g); lite.arc(x - g, y - g, g, 0, TAU); });
    [[one, a], [two, b]].forEach(([q, cc]) => { const A = all(q, ms); c.strokeStyle = c.fillStyle = cc; c.globalAlpha = .1; c.lineWidth = w * 1.6; c.stroke(A); c.globalAlpha = .8; c.fill(A); }); c.fillStyle = '#fff'; c.globalAlpha = .75; if (s.b !== 'petals') c.fill(all(lite, ms)); else { c.globalAlpha = .35; c.lineWidth = 2.500; c.strokeStyle = '#fff'; c.stroke(all(one, ms)); c.stroke(all(two, ms)); }
  }
  c.restore();
}
export const sheet = (size) => { const cv = document.createElement('canvas'); cv.width = cv.height = size; const c = cv.getContext('2d'); c.setTransform(size / 2100, 0, 0, size / 2100, size / 2, size / 2); return { cv, c, size, wipe() { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, size, size); c.restore(); } }; };

// ---------- surprise me: a handful of strokes that always look good together
export function surprise(rnd, pick) {
  const n = pick([8, 10, 12, 12, 16, 16, 20, 24]), pal = Math.floor(rnd(0, PALETTES.length)), C = PALETTES[pal][1], out = [], wedge = TAU / n, col = () => { const i = Math.floor(rnd(0, 6)); return [C[i], C[(i + 1 + Math.floor(rnd(0, 3))) % 6]]; };
  const add = (b, w, f, k = 40) => { const p = []; for (let i = 0; i <= k; i++) { const [r, a] = f(i / k); p.push(Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r)); } out.push({ b, c: col(), w: Math.round(w), n, m: true, p }); };
  const leaf = (b, w, r0, r1, wide) => add(b, w, (u) => [r0 + (r1 - r0) * u, Math.sin(u * Math.PI) * wedge * wide]), ring = (b, w, r, wob = 0) => add(b, w, (u) => [r + Math.cos(u * Math.PI) * wob, u * wedge], 14);
  const r = [rnd(90, 150), rnd(300, 380), rnd(520, 600), rnd(720, 800), rnd(900, 950)];
  leaf('glow', rnd(16, 26), 20, r[1], rnd(.5, .95)); ring(pick(['beads', 'stars']), rnd(13, 20), r[1] + 30, 0); leaf(pick(['lace', 'ribbon', 'glow']), rnd(14, 22), r[1], r[3], rnd(.6, 1.2)); ring(pick(['glow', 'petals', 'lace']), rnd(16, 24), r[2], rnd(-90, 90));
  leaf(pick(['petals', 'glow', 'lace']), rnd(15, 22), r[2] - 60, r[4], rnd(-.9, -.4)); if (n < 20) add('glow', 10, (u) => { const a = u * TAU * 1.6; return [r[3] - 20 + Math.sin(a) * 70 * (1 - u), wedge * .5 + Math.cos(a) * .1 * (1 - u)]; }, 60); ring(pick(['beads', 'stars', 'petals']), rnd(14, 22), r[4], rnd(-40, 40)); add('stars', 26, () => [r[0] * .4, wedge * .5], 1);
  return { strokes: out, n, pal };
}

// ---------- the picture as a music box: sixteen steps across one slice, how far out decides how high
export function tune(strokes) {
  const s = strokes.filter((x) => x.b !== 'rub'); if (!s.length) return null; const n = s.at(-1).n, wedge = TAU / n, grid = Array.from({ length: 16 }, () => Array(10).fill(0));
  for (const q of s) walk(q.p, 24, (x, y) => { const r = Math.hypot(x, y); if (r < 40 || r > 1050) return; let a = ((Math.atan2(y, x) % (wedge * 2)) + wedge * 2) % (wedge * 2); if (a > wedge) a = 2 * wedge - a; const st = Math.min(15, Math.floor(a / wedge * 16)), h = Math.min(9, Math.floor(r / 105)); grid[st][h] += q.b === 'beads' || q.b === 'stars' ? 2 : 1; });
  return { n, mirrored: s.at(-1).m, steps: grid.map((g) => g.map((v, i) => [v, i]).filter(([v]) => v > 0).sort((a, b) => b[0] - a[0]).slice(0, 2).map(([, i]) => i)), brush: s.map((q) => q.b).sort((a, b) => s.filter((q) => q.b === b).length - s.filter((q) => q.b === a).length)[0] };
}
