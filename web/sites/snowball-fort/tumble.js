// Blocks that fall over properly. Convex shapes and balls, solved with little pushes (sequential impulses).
// No drawing in here, so a robot can play the levels too.
const G = 900, SLOP = .4;
export const box = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
export function body({ x, y, a = 0, pts = null, r = 0, d = 1, fr = .6, e = .05, still = false, k = '', ch = '', who = 0, weak = 0, W = 0, H = 0, seed = 0, kind = '', flying = false, done = false, got = false, of = '' }) {
  let area = Math.PI * r * r, I = area * r * r / 2, R = r;
  if (pts) { area = I = 0; R = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], c = p[0] * q[1] - p[1] * q[0]; area += c / 2; I += c * (p[0] ** 2 + p[0] * q[0] + q[0] ** 2 + p[1] ** 2 + p[1] * q[1] + q[1] ** 2) / 12; R = Math.max(R, Math.hypot(...p)); }); }
  const m = area * d / 1000, b = { x, y, a, vx: 0, vy: 0, w: 0, pts, r, R, fr, e, m, im: still ? 0 : 1 / m, ii: still ? 0 : 1000 / (I * d), px: null, nx: null, hit: 0, id: 0, k, ch, who, weak, W, H, seed, kind, flying, done, got, of, age: 0, y0: 1e9, foot: 0, gone: false }; // every body has the same parts, which keeps the browser quick
  if (pts) { b.px = pts.map((p) => [...p]); b.nx = pts.map(() => [0, 0]); } place(b); return b;
}
function place(b) {
  if (!b.pts) return; const c = Math.cos(b.a), s = Math.sin(b.a), n = b.pts.length;
  for (let i = 0; i < n; i++) { const p = b.pts[i]; b.px[i][0] = b.x + p[0] * c - p[1] * s; b.px[i][1] = b.y + p[0] * s + p[1] * c; }
  for (let i = 0; i < n; i++) { const p = b.px[i], q = b.px[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); b.nx[i][0] = dy / l; b.nx[i][1] = -dx / l; }
}
// The edge of a that b is least far inside. [how far apart, which edge]
function gap(a, b) { let best = -1e9, at = 0; for (let i = 0; i < a.nx.length; i++) { const n = a.nx[i], p = a.px[i]; let lo = 1e9; for (const q of b.px) { const d = (q[0] - p[0]) * n[0] + (q[1] - p[1]) * n[1]; if (d < lo) lo = d; } if (lo > best) { best = lo; at = i; } if (best > 0) break; } return [best, at]; }
function touch(a, b) { // -> [{ x, y, nx, ny, d, id }], normal points from a to b
  if (!a.pts && !b.pts) { const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, d = l - a.r - b.r; return d > 0 ? null : [{ x: a.x + dx / l * a.r, y: a.y + dy / l * a.r, nx: dx / l, ny: dy / l, d, id: 0 }]; }
  if (!a.pts || !b.pts) {
    const p = a.pts ? a : b, c = a.pts ? b : a, f = a.pts ? 1 : -1; let best = -1e9, at = 0; for (let i = 0; i < p.nx.length; i++) { const d = (c.x - p.px[i][0]) * p.nx[i][0] + (c.y - p.px[i][1]) * p.nx[i][1]; if (d > best) { best = d; at = i; } } if (best > c.r) return null;
    let [nx, ny] = p.nx[at]; const A = p.px[at], B = p.px[(at + 1) % p.px.length], ex = B[0] - A[0], ey = B[1] - A[1], u = ((c.x - A[0]) * ex + (c.y - A[1]) * ey) / (ex * ex + ey * ey);
    if (best > 0 && (u < 0 || u > 1)) { const q = u < 0 ? A : B; nx = c.x - q[0]; ny = c.y - q[1]; const l = Math.hypot(nx, ny); if (l > c.r || !l) return null; nx /= l; ny /= l; best = l; }
    return [{ x: c.x - nx * best, y: c.y - ny * best, nx: nx * f, ny: ny * f, d: best - c.r, id: 0 }];
  }
  const [d1, i1] = gap(a, b); if (d1 > 0) return null; const [d2, i2] = gap(b, a); if (d2 > 0) return null;
  const flip = d2 > d1 + .1, p = flip ? b : a, q = flip ? a : b, i = flip ? i2 : i1, n = p.nx[i], A = p.px[i], B = p.px[(i + 1) % p.px.length];
  let k = 0, lo = 1e9; q.nx.forEach((m, j) => { const v = m[0] * n[0] + m[1] * n[1]; if (v < lo) { lo = v; k = j; } });
  let s = [[...q.px[k]], [...q.px[(k + 1) % q.px.length]]]; const tx = -n[1], ty = n[0];
  for (const [f, o] of [[-1, A], [1, B]]) { const c = f * (o[0] * tx + o[1] * ty), g = s.map((v) => f * (v[0] * tx + v[1] * ty) - c); if (g[0] > 0 && g[1] > 0) return null; if (g[0] * g[1] < 0) { const u = g[0] / (g[0] - g[1]), m = [s[0][0] + (s[1][0] - s[0][0]) * u, s[0][1] + (s[1][1] - s[0][1]) * u]; s[g[0] > 0 ? 0 : 1] = m; } }
  const out = []; s.forEach((v, j) => { const d = (v[0] - A[0]) * n[0] + (v[1] - A[1]) * n[1]; if (d <= 0) out.push({ x: v[0], y: v[1], nx: flip ? -n[0] : n[0], ny: flip ? -n[1] : n[1], d, id: (flip ? 64 : 0) + i * 8 + k * 2 + j }); });
  return out.length ? out : null;
}
export function tumble() {
  const W = { bodies: [], old: new Map(), t: 0, quiet: 0, asleep: true, n: 0,
    add(o) { const b = body(o); b.id = ++W.n; W.bodies.push(b); return b; },
    wake() { W.asleep = false; W.quiet = 0; },
    // knock(a, b, how hard) is called for bumps worth hearing about
    step(dt, knock) {
      W.t += dt; const B = W.bodies, C = [];
      if (W.asleep) { for (const b of B) if (b.flying) for (const o of B) if (!o.flying && o.im && Math.hypot(b.x - o.x, b.y - o.y) < b.R + o.R + 14) { W.wake(); break; } }
      for (const b of B) if (b.im && (!W.asleep || b.flying)) { b.vy += G * dt; b.w *= .9995; }
      const now = new Map();
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
        const a = B[i], b = B[j]; if (!(a.im || b.im) || W.asleep && !(a.flying || b.flying)) continue; const rr = a.R + b.R; if (Math.abs(a.y - b.y) > rr || Math.abs(a.x - b.x) > rr) continue;
        const m = touch(a, b); if (!m) continue; const e = Math.max(a.e, b.e), fr = Math.sqrt(a.fr * b.fr);
        for (const c of m) {
          c.a = a; c.b = b; c.fr = fr; c.ax = c.x - a.x; c.ay = c.y - a.y; c.bx = c.x - b.x; c.by = c.y - b.y; const rn = c.ax * c.ny - c.ay * c.nx, sn = c.bx * c.ny - c.by * c.nx, rt = c.ax * c.nx + c.ay * c.ny, st = c.bx * c.nx + c.by * c.ny;
          c.mn = 1 / (a.im + b.im + rn * rn * a.ii + sn * sn * b.ii); c.mt = 1 / (a.im + b.im + rt * rt * a.ii + st * st * b.ii); const v = (b.vx - b.w * c.by - a.vx + a.w * c.ay) * c.nx + (b.vy + b.w * c.bx - a.vy - a.w * c.ax) * c.ny; c.v = v;
          c.bias = Math.min(260, .16 / dt * Math.max(0, -c.d - SLOP)) + (v < -70 ? -e * v : 0); c.key = a.id * 4e6 + b.id * 1000 + c.id; const o = W.old.get(c.key); c.pn = o?.pn ?? 0; c.pt = o?.pt ?? 0; now.set(c.key, c); C.push(c);
        }
      }
      W.old = now; for (const c of C) push(c, c.nx * c.pn - c.ny * c.pt, c.ny * c.pn + c.nx * c.pt); // start from last time's answer
      for (let k = 0; k < 9; k++) for (const c of C) {
        const { a, b, nx, ny } = c; let v = (b.vx - b.w * c.by - a.vx + a.w * c.ay) * -ny + (b.vy + b.w * c.bx - a.vy - a.w * c.ax) * nx, p = Math.max(-c.fr * c.pn, Math.min(c.fr * c.pn, c.pt - v * c.mt)), d = p - c.pt; c.pt = p; push(c, -ny * d, nx * d);
        v = (b.vx - b.w * c.by - a.vx + a.w * c.ay) * nx + (b.vy + b.w * c.bx - a.vy - a.w * c.ax) * ny; p = Math.max(0, c.pn + (c.bias - v) * c.mn); d = p - c.pn; c.pn = p; push(c, nx * d, ny * d);
      }
      let fast = 0;
      for (const b of B) { if (!b.im || W.asleep && !b.flying) continue; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt; if (b.r) b.w *= 1 - 1.4 * dt; place(b); if (Math.hypot(b.vx, b.vy) + Math.abs(b.w) * 14 > 9) fast++; }
      if (knock) for (const c of C) if (c.v < -60) knock(c.a, c.b, -c.v * Math.min(c.a.im ? c.a.m : 9, c.b.im ? c.b.m : 9), c.x, c.y, -c.v);
      W.quiet = fast ? 0 : W.quiet + dt; if (W.quiet > .6) W.asleep = true; W.bodies = B.filter((b) => !b.gone); return fast;
    } };
  return W;
}
function push(c, x, y) { const { a, b } = c; a.vx -= x * a.im; a.vy -= y * a.im; a.w -= (c.ax * y - c.ay * x) * a.ii; b.vx += x * b.im; b.vy += y * b.im; b.w += (c.bx * y - c.by * x) * b.ii; }
