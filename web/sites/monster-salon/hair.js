// Hair you can cut. Every strand is a bendy chain of six bits, with a springy sway, that remembers its own length, colour and curl.
import { DYES } from './monsters.js';
export const N = 6; const T = 6.2832, H = Math.PI / 2;
const MULTI = {
  rainbow: ['red', 'orange', 'yellow', 'green', 'sea', 'blue', 'purple'],
  pastel: ['peach', 'yellow', 'mint', 'sky', 'lavender', 'pink'],
  sunset: ['crimson', 'red', 'orange', 'gold', 'pink', 'purple'],
  ocean: ['indigo', 'blue', 'sky', 'turquoise', 'sea', 'mint'],
  galaxy: ['black', 'indigo', 'purple', 'magenta', 'sky', 'lavender'],
  candy: ['pink', 'neon_pink', 'white', 'sky', 'yellow', 'mint'],
};
const wrap = (a) => { a %= T; return a > Math.PI ? a - T : a < -Math.PI ? a + T : a; }, hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), shadeOf = new Map();
function shades(h) { if (!shadeOf.has(h)) { const q = hex(h); shadeOf.set(h, [-.28, -.15, 0, .13, .27].map((k) => `rgb(${q.map((v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)).join()})`)); } return shadeOf.get(h); }
const muddy = (h) => { const k = h + 'm'; if (!shadeOf.has(k)) { const q = hex(h); shadeOf.set(k, [.5, .58, .64, .7, .78].map((v) => `rgb(${q.map((x, i) => Math.round(x * (v + .12) * .78 + [120, 92, 70][i] * .22)).join()})`)); } return shadeOf.get(k); };
export function growHair(m) {
  let seed = 7; for (const ch of m.id) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0; const R = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const [a0, a1, few, len, col] = m.hair, n = few * 1.3, S = []; const add = (a, r, L, front) => { const x = Math.cos(a * T) * m.w * r, y = Math.sin(a * T) * m.h * r, nr = Math.atan2(y / m.h * 1.1, x / m.w); S.push({ x, y, n: nr, dir: nr + (R() - .5) * 1.7, base: L, len: L, curl: .12 + R() * .3, stiff: 0, clump: 0, cols: ['', '', ''], wet: 0, dirt: .75 + R() * .25, foam: 0, gl: 0, ph: R() * 6, sh: Math.floor(R() * 5), sway: 0, sv: 0, front, pts: new Float32Array(N * 2 + 2), w: 5.4 + R() * 3.2, cl: Math.round(a * 26) }); };
  for (let i = 0; i < n * .5; i++) add(a0 + (a1 - a0) * (i + R()) / (n * .5), .93 + R() * .06, len * (.8 + R() * .4), false);
  const mid = (a0 + a1) / 2, sp = (a1 - a0) / 2; for (let i = 0; i < n * .5; i++) { const u = (R() + R() - 1), r = .66 + R() * .3; add(mid + u * sp * .82, r, len * (.7 + R() * .35), true); }
  if (m.beard) for (let i = 0; i < 90; i++) add(.09 + R() * .32, .84 + R() * .14, len * (.5 + R() * .3), true);
  S.sort((a, b) => a.front - b.front || a.y - b.y); return { S, col, m, t: 0 };
}
// The strands always grow in the same places and order, so a hairdo can be put back.
export const pack = (o) => o.S.map((s) => [Math.round(s.len), Math.round(s.dir * 100), Math.round(s.curl * 10), Math.round(s.stiff * 10), Math.round(s.clump * 10), [...s.cols, s.gl].join('.')]);
export function restore(m, was) { const o = growHair(m); was.forEach((q, i) => { const s = o.S[i]; if (!s) return; [s.len, s.dir, s.curl, s.stiff, s.clump] = [q[0], q[1] / 100, q[2] / 10, q[3] / 10, q[4] / 10]; const k = q[5].split('.'); s.cols = k.slice(0, 3); s.gl = +k[3] || 0; s.dirt = 0; }); return o; }

export function moveHair(o, dt, shake = 0) {
  o.t += dt; const { m } = o, fx = m.w * .8, fy = m.h * .86;
  for (const s of o.S) {
    s.sv += (-s.sway * (46 + s.stiff * 120) - s.sv * 5 + shake * Math.cos(s.ph) * 20) * dt; s.sway += s.sv * dt; if (s.sway > 1.6) s.sway = 1.6; if (s.sway < -1.6) s.sway = -1.6;
    const L = s.len * (1 - s.wet * .1), limp = Math.min(1.1, L / 120) * (1 - s.stiff * .97) * (.62 + s.wet * .5); let g = wrap(H - s.dir); if (Math.abs(g) > 2.2) g = Math.abs(g) * (s.x < 0 ? -1 : 1); g *= limp;
    const p = s.pts, st = L / N * (1 - s.curl * .22), idle = Math.sin(o.t * 1.7 + s.ph) * .035; let x = s.x, y = s.y; p[0] = x; p[1] = y; const cx = Math.cos(s.cl / 26 * T), cy = Math.sin(s.cl / 26 * T);
    for (let i = 1; i <= N; i++) { const u = i / N, a = s.dir + g * u ** 1.2 + (s.sway + idle) * u + s.curl * Math.sin(u * 10 + s.ph) * 1.7; x += Math.cos(a) * st; y += Math.sin(a) * st; let X = x, Y = y; if (s.clump) { const k = s.clump * u; X += (cx * (m.w * .95 + u * L) - X) * k; Y += (cy * (m.h * .95 + u * L) - Y) * k; } if (Y > -10 && !m.beard) { const q = (X / fx) ** 2 + ((Y - 6) / fy) ** 2; if (q < 1) { const z = 1 / Math.sqrt(q + .02); X *= z; x = X; } } p[i * 2] = X; p[i * 2 + 1] = Y; }
  }
}
const colour = (o, s, z) => { const k = s.cols[z], h = !k || !DYES[k]?.[0] ? o.col : DYES[k][0]; return (s.dirt > .4 ? muddy(h) : shades(h))[Math.max(0, s.sh - (s.wet > .5 ? 1 : 0))]; };
export function drawHair(c, o, front) {
  c.lineCap = c.lineJoin = 'round';
  for (const s of o.S) { if (s.front !== front) continue; const p = s.pts, one = s.cols[0] === s.cols[1] && s.cols[1] === s.cols[2]; if (s.len < 9) { c.fillStyle = colour(o, s, 0); c.beginPath(); c.arc(p[0], p[1], s.w * .6, 0, 7); c.fill(); continue; }
    for (let z = 0; z < (one ? 1 : 3); z++) { c.strokeStyle = colour(o, s, z); c.lineWidth = s.w * (one ? 1 : [1.05, 1, .9][z]); c.beginPath(); const a = one ? 0 : z * 2, b = one ? N : z * 2 + 2; c.moveTo(p[a * 2], p[a * 2 + 1]); for (let i = a + 1; i <= b; i++) c.lineTo(p[i * 2], p[i * 2 + 1]); c.stroke(); }
    if (s.gl && Math.sin(o.t * 3 + s.ph * 7) > .3) { const i = 1 + Math.floor(s.ph) % N, q = 2.4 + Math.sin(o.t * 5 + s.ph * 3); c.fillStyle = s.gl === 2 ? '#ffe27a' : '#fff'; c.fillRect(p[i * 2] - q / 2, p[i * 2 + 1] - q * 1.6, q, q * 3.2); c.fillRect(p[i * 2] - q * 1.6, p[i * 2 + 1] - q / 2, q * 3.2, q); } }
}
const near = (s, x, y, r) => { const p = s.pts; for (let i = 0; i <= N; i += 1) if ((p[i * 2] - x) ** 2 + (p[i * 2 + 1] - y) ** 2 < r * r) return i || .5; return 0; };
// Each of these does its job on the strands by x,y and says how many it touched.
export const WORK = {
  snip(o, x, y, X, Y, bits) { let n = 0; for (const s of o.S) { const p = s.pts; if (s.len < 7) continue; for (let i = 0; i < N; i++) { const ax = p[i * 2], ay = p[i * 2 + 1], bx = p[i * 2 + 2], by = p[i * 2 + 3], d = (bx - ax) * (Y - y) - (by - ay) * (X - x); if (!d) continue; const u = ((x - ax) * (Y - y) - (y - ay) * (X - x)) / d, v = ((x - ax) * (by - ay) - (y - ay) * (bx - ax)) / d; if (u < 0 || u > 1 || v < 0 || v > 1) continue; const at = (i + u) / N, cut = Math.max(at, 5 / s.len), gone = s.len * (1 - cut); if (bits.length < 260 && gone > 5) bits.push({ x: ax + (bx - ax) * u, y: ay + (by - ay) * u, a: Math.atan2(p[N * 2 + 1] - ay, p[N * 2] - ax), l: Math.min(gone, 70), w: s.w, c: colour(o, s, 2), b: (Math.random() - .5) * 1.2, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 40, s: (Math.random() - .5) * 5, down: 0 }); s.len *= cut; s.sv += (Math.random() - .5) * 5; n++; break; } } return n; },
  comb(o, x, y, dx, dy) { let n = 0; const a = Math.atan2(dy, dx), k = Math.min(.3, Math.hypot(dx, dy) * .02); for (const s of o.S) if (near(s, x, y, 34)) { s.dir += wrap(a - s.dir) * k; s.curl *= .96; s.stiff *= .94; s.clump *= .9; s.sv += wrap(a - s.dir) * .5; n++; } return n; },
  soap(o, x, y) { let n = 0; for (const s of o.S) if (near(s, x, y, 40)) { s.foam = 1; s.sv += (Math.random() - .5) * 1.5; n++; } return n; },
  rinse(o, x, y) { let n = 0; for (const s of o.S) if (near(s, x, y, 48)) { s.wet = Math.min(1, s.wet + .12); s.dirt *= s.foam ? .7 : .9; if (s.dirt < .4) s.foam = 0; s.stiff *= .93; s.clump *= .9; n++; } return n; },
  dry(o, x, y, dt) { let n = 0; for (const s of o.S) { const q = near(s, x, y, 90); if (!q) continue; const i = N * 2, wx = s.pts[i] - x, wy = s.pts[i + 1] - y, L = Math.hypot(wx, wy) || 1; s.sv += (Math.cos(s.dir) * wy - Math.sin(s.dir) * wx) / L * 24 * dt * (1 - s.stiff) + (Math.random() - .5) * 1.4; s.wet = Math.max(0, s.wet - dt * 1.3); s.dir += wrap(s.n - s.dir) * dt * .7; n++; } return n; },
  curl(o, x, y, dt) { let n = 0; for (const s of o.S) if (near(s, x, y, 36)) { s.curl = Math.min(1, s.curl + dt * 2.6); s.stiff = Math.max(s.stiff * .97, .25 * s.curl); s.clump *= .9; n++; } return n; },
  gel(o, x, y, dt) { let n = 0; for (const s of o.S) if (near(s, x, y, 42)) { const k = Math.min(1, dt * 6); s.stiff += (1 - s.stiff) * k; s.clump += (1 - s.clump) * k; s.curl *= 1 - k; s.dir += wrap(s.n - s.dir) * k; n++; } return n; },
  grow(o, x, y, dt) { let n = 0; for (const s of o.S) if (near(s, x, y, 40) && s.len < s.base * 1.75 + 24) { s.len += dt * (70 + s.base * .6); s.sv += (Math.random() - .5) * .8; n++; } return n; },
  dye(o, x, y, k) { let n = 0; for (const s of o.S) { const p = s.pts; for (let i = 0; i <= N; i++) if ((p[i * 2] - x) ** 2 + (p[i * 2 + 1] - y) ** 2 < 26 * 26) { if (k === 'glitter' || k === 'gold_glitter') s.gl = k === 'gold_glitter' ? 2 : 1; else { const pal = MULTI[k], col = pal ? pal[Math.min(pal.length - 1, Math.max(0, Math.floor((s.x / o.m.w + 1) * (pal.length / 2))))] : k, z = Math.min(2, Math.floor(i / 2)); s.cols[z] = col; if (s.len < 34) s.cols.fill(col); s.dirt = 0; } n++; } } return n; },
};
const BUCKET = { pink: 'pink', neon_pink: 'pink', magenta: 'pink', coral: 'red', red: 'red', crimson: 'red', orange: 'orange', peach: 'orange', caramel: 'orange', yellow: 'yellow', gold: 'yellow', green: 'green', lime: 'green', neon_green: 'green', mint: 'green', sea: 'sea', turquoise: 'sea', blue: 'blue', sky: 'blue', indigo: 'blue', purple: 'purple', lavender: 'purple', plum: 'purple', berry: 'purple', white: 'white', silver: 'white', black: 'black', chocolate: 'black' };
const HUE = (h) => { const [r, g, b] = hex(h); return g > r * 1.1 && g > b * 1.05 ? 'green' : r > 200 && b > 120 && g < 180 ? 'pink' : b > r * 1.1 && b > g * 1.05 ? 'blue' : r > 200 && g > 170 && b < 110 ? 'yellow' : r > 200 && g < 110 && b < 110 ? 'red' : 'other'; };
export function stats(o) { const n = o.S.length, q = { len: 0, curl: 0, spike: 0, wet: 0, glitter: 0 }, hues = {}; for (const s of o.S) { q.len += s.len / s.base / n; q.curl += (s.len > 20 ? s.curl : 0) / n; q.spike += s.clump * s.stiff / n; q.wet += s.wet / n; q.glitter += (s.gl ? 1 : 0) / n; for (const k of s.cols) hues[k] = (hues[k] ?? 0) + 1 / n / 3; } const top = Object.entries(hues).sort((a, b) => b[1] - a[1])[0][0]; q.hues = Object.values(hues).filter((v) => v > .05).length; q.top = BUCKET[top] || top || HUE(o.col); return q; }
