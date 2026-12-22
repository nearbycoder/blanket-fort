// How dominoes stand and fall. No drawing in here, so every layout can be knocked down by a robot.
export const TALL = .7, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), area = (w, hh) => { const ww = w - 40, h2 = (hh - 190) / TALL, r = Math.min(ww / h2, 1.9), W = Math.min(ww, h2 * r); return { x: (w - W) / 2, y: 95, w: W, h: Math.min(h2, W * (w < 600 ? 1.9 : 1)) }; }, size = (w) => clamp(w / 1100, .56, 1);
// `tidy` keeps a clear space round every bell and rocket, so a line can be drawn right up to it.
// `flip` lays a wide puzzle out tall on a phone. `box` is how many dominoes there are for the strokes after `fixed`.
export function lay(design, w, hh, { flip = false, fixed = 99, box = 1e9 } = {}) {
  const A = area(w, hh), k = size(w), gap = 19 * k, toG = ([x, y]) => (flip ? [A.x + y * A.w, x * A.h] : [A.x + x * A.w, y * A.h]), doms = [], bits = design.extras.map(([kind, x, y]) => [kind, ...toG([x, y])]), ponds = (design.ponds ?? []).map(([x, y, r]) => { const [px, py] = toG([x, y]); return { x: px, y: py, r: r * Math.max(A.w, A.h) }; }); let n = 0, used = 0;
  design.strokes.forEach((st, si) => {
    const p = st.map(toG); let left = 0, prev = null; for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i], d = Math.hypot(bx - ax, by - ay); if (!d) continue; const ux = (bx - ax) / d, uy = (by - ay) / d; let s = left; while (s <= d) { const x = ax + ux * s, y = ay + uy * s; if (!doms.some((q) => q !== prev && Math.hypot(q.x - x, q.y - y) < gap * .62) && !ponds.some((o) => Math.hypot(o.x - x, o.y - y) < o.r + 4 * k) && !(design.tidy && bits.some(([, a, b]) => Math.hypot(a - x, b - y) < 21 * k)) && (si < fixed || used < box)) { if (si >= fixed) used++; prev = { x, y, ux, uy, a: 0, v: 0, dir: 1, n: n++, st: si, k }; doms.push(prev); s += gap; } else s += design.tidy ? gap * .15 : gap; } left = s - d; }
  });
  const things = design.extras.map(([kind, x, y], i) => { const [gx, gy] = toG([x, y]); return { kind, i, x: gx, y: gy, on: 0 }; }), holes = things.filter((g) => g.kind === 'tunnel'); holes.forEach((g, i) => { g.pair = holes[i ^ 1] ?? null; }); return { doms, things, ponds, used, k, A };
}
export const reset = (T) => { for (const d of T.doms) { d.a = d.v = d.stop = 0; d.go = false; d.rest = undefined; d.dir = 1; } for (const g of T.things) { g.on = 0; g.roll = null; g.wait = 0; } };
export function push(T, d, dir, tell) { if (d.go) return; d.go = true; d.dir = dir; d.v = 3.2; d.stop = 0; tell?.push?.(d); }
export function fire(T, g, tell, fx = 1, fy = 0) {
  if (g.on) return; g.on = .001; tell?.fire?.(g); if (g.kind === 'ball') g.roll = { vx: fx * 430 * T.k, vy: fy * 430 * T.k, x: g.x, y: g.y }; if (g.kind === 'tunnel' && g.pair && !g.pair.on) g.pair.wait = .55;
}
// Out of a tunnel comes a push for the nearest domino.
const popOut = (T, g, tell) => { fire(T, g, tell); const near = T.doms.filter((d) => !d.go).map((d) => [Math.hypot(d.x - g.x, d.y - g.y), d]).sort((a, b) => a[0] - b[0])[0]; if (near && near[0] < 62 * T.k) { const d = near[1]; push(T, d, (d.x - g.x) * d.ux + (d.y - g.y) * d.uy >= 0 ? 1 : -1, tell); } };
// Which way a domino goes over. Hit square on, it goes the way it was hit. Clipped from the side, it goes where the next one in its line is waiting.
function turn(T, d, o, dx, dy, dot) { if (Math.abs(dot) < .75) { const stands = (q) => q && q.st === o.st && !q.go && Math.hypot(q.x - o.x, q.y - o.y) < 36 * o.k, next = stands(T.doms[o.n + 1]), last = stands(T.doms[o.n - 1]); if (next !== last) return next ? 1 : -1; } const away = dx * o.ux + dy * o.uy; return (Math.abs(away) > 5 * T.k ? away : dot + .05) >= 0 ? 1 : -1; }
export function step(T, dt, tell) {
  const k = T.k, H = 36 * k; let moving = false; for (const d of T.doms) {
    if (!d.go || d.stop) continue; moving = true; d.v += (8 + 60 * Math.sin(d.a)) * dt; d.a += d.v * dt; const lim = d.rest ?? 1.5, reach = H * Math.sin(d.a), fx2 = d.ux * d.dir, fy = d.uy * d.dir;
    if (d.a > .25) { for (const o of T.doms) { if (o === d) continue; const dx = o.x - d.x, dy = o.y - d.y; if (Math.abs(dx) > H || Math.abs(dy) > H) continue; const f = dx * fx2 + dy * fy, s = Math.abs(dx * -fy + dy * fx2); if ((f > 0 && f <= reach + 2 && s < 24 * k && f < H) || (d.a > .7 && s > 7 * k && f > -13 * k && Math.hypot(dx, dy) < 22.5 * k)) { // the second half is a wide domino clipping its neighbour on a tight bend
        if (!o.go) push(T, o, turn(T, d, o, dx, dy, o.ux * fx2 + o.uy * fy), tell); if (f > 5 * k) d.rest = Math.min(d.rest ?? 9, Math.PI / 2 - Math.asin(clamp(9 * k / f, .1, .75)) + .06); } } for (const g of T.things) { if (g.on) continue; const dx = g.x - d.x, dy = g.y - d.y, f = dx * fx2 + dy * fy; if (Math.hypot(dx, dy) < H + 20 * k && f > -4) fire(T, g, tell, fx2, fy); } }
    if (d.a >= lim) { d.a = lim; d.stop = 1; }
  }
  for (const g of T.things) {
    if (g.wait > 0) { moving = true; if ((g.wait -= dt) <= 0) popOut(T, g, tell); }
    if (g.roll) { const b = g.roll, v = Math.hypot(b.vx, b.vy), slow = Math.max(0, 1 - dt * .55); if (v < 26 * k || b.x < T.A.x - 30 || b.x > T.A.x + T.A.w + 30 || b.y < -30 || b.y > T.A.h + 30) { g.rest = b; g.roll = null; continue; } moving = true; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= slow; b.vy *= slow; for (const d of T.doms) if (!d.go && Math.hypot(d.x - b.x, d.y - b.y) < 17 * k) { push(T, d, d.ux * b.vx + d.uy * b.vy >= 0 ? 1 : -1, tell); b.vx *= .5; b.vy *= .5; } for (const o of T.things) if (!o.on && o !== g && Math.hypot(o.x - b.x, o.y - b.y) < 26 * k) fire(T, o, tell, b.vx / v, b.vy / v); }
  }
  return moving;
}
