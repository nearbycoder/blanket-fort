// The sled: three springy dots, pulled down and pushed out of lines. No drawing in here, so a robot can ride every hill.
export const START = [80, -60], N = 6, DT = 1 / 60, clamp = (v, a, b) => Math.min(b, Math.max(a, v)); const DIST = [[0, 1, 32], [0, 2, Math.hypot(16, 24)], [1, 2, Math.hypot(16, 24)]];
export const begin = ([x, y] = START) => ({ p: [[x - 16, y], [x + 16, y], [x, y - 24]].map(([a, b]) => ({ x: a, y: b, ox: a - 1.2, oy: b })), out: false, still: 0, air: 0, lift: 0, got: new Set(), round: -1, rail: null, v: 0, time: 0 });
// Lines are [x1, y1, x2, y2, kind]: line, fast, slow, boing or art. Things are [kind, x, y]: star, flag, balloon, or a loop, with its lowest point at x, y and how big it is after that.
// A loop holds on to the sled all the way round, whichever way it came in, so nobody ever drops off the top.
function around(r, dt) {
  const q = r.rail; q.a += q.v * dt / q.r; const a = q.way * Math.min(q.a, Math.PI * 2), C = Math.cos(a), Z = Math.sin(a), put = (x, y) => [q.x + x * C + (q.r - 5 + y) * Z, q.y - q.r - x * Z + (q.r - 5 + y) * C], v = q.v * dt / N * q.way;
  [[-16, 0], [16, 0], [0, -24]].forEach(([x, y], i) => { const [X, Y] = put(x, y); Object.assign(r.p[i], { x: X, y: Y, ox: X - C * v, oy: Y + Z * v }); }); r.air = 0; if (q.a >= Math.PI * 2) r.rail = null;
}
export function step(r, lines, things = [], tell = {}, dt = DT) {
  r.time += dt; r.lift = Math.max(0, r.lift - dt); if (r.rail) around(r, dt); else for (let k = 0; k < N; k++) {
    const h2 = dt / N, pull = r.lift > 0 ? -190 : 620; let touch = false; for (const p of r.p) { let vx = p.x - p.ox, vy = p.y - p.oy; const v = Math.hypot(vx, vy), top = r.lift > 0 ? 1.5 : 3.6; if (v > top) { const q = r.lift > 0 ? 1 - (1 - top / v) * .02 : top / v; vx *= q; vy *= q; } p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + pull * h2 * h2; }
    for (let i = 0; i < 3; i++) { for (const [a, b, d] of DIST) { const A = r.p[a], B = r.p[b], dx = B.x - A.x, dy = B.y - A.y, q = Math.hypot(dx, dy) || 1, f = (q - d) / q / 2; A.x += dx * f; A.y += dy * f; B.x -= dx * f; B.y -= dy * f; }
      for (let j = 0; j < 3; j++) { const p = r.p[j]; for (const l of lines) { const kind = l[4]; if (kind === 'art') continue; const [x1, y1, x2, y2] = l; if (p.x < Math.min(x1, x2) - 6 || p.x > Math.max(x1, x2) + 6 || p.y < Math.min(y1, y2) - 6 || p.y > Math.max(y1, y2) + 6) continue; const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || 1, U = ((p.x - x1) * dx + (p.y - y1) * dy) / L; let end = false, u = clamp(U, 0, 1), nx = p.x - x1 - dx * u, ny = p.y - y1 - dy * u; if (u !== U && Math.abs(dy) < Math.abs(dx) && (p.x - p.ox) * nx < 0) { const a = p.x - x1 - dx * U, b = p.y - y1 - dy * U; if (b < -.5) { nx = a; ny = b; end = true; } } const d = Math.hypot(nx, ny); // the end of a line is a step up, not a bump
        if (d >= 5 || !d) continue; p.x += nx / d * (5 - d); p.y += ny / d * (5 - d); touch = true; if (end) { p.ox += nx / d * (5 - d); p.oy += ny / d * (5 - d); const vn = Math.min(0, ((p.x - p.ox) * nx + (p.y - p.oy) * ny) / d); p.ox += nx / d * vn; p.oy += ny / d * vn; }
        if (kind === 'fast' && i === 0) { const s = Math.sqrt(L), w = Math.sign((p.x - p.ox) * dx + (p.y - p.oy) * dy) || 1; p.ox -= dx / s * w * .012; p.oy -= dy / s * w * .012; }
        if (kind === 'slow' && i === 0) { p.ox += (p.x - p.ox) * .012; p.oy += (p.y - p.oy) * .012; }
        if (kind === 'boing') { const vn = ((p.x - p.ox) * nx + (p.y - p.oy) * ny) / d; if (vn < -.12) { for (const q of r.p) { const v = ((q.x - q.ox) * nx + (q.y - q.oy) * ny) / d, to = Math.min(2, Math.max(1.35, -vn * .85)); q.ox -= nx / d * (to - v); q.oy -= ny / d * (to - v); } if (!r.sprung) tell.boing?.(p.x, p.y); r.sprung = .2; } continue; }
        if (j === 2 && i === 0) { const v = Math.hypot(p.x - p.ox, p.y - p.oy) / h2; if (v > 130) r.out = true; } } } }
    r.air = touch ? 0 : r.air + h2; if (r.out) break;
  }
  if (r.won) for (const p of r.p) p.ox += (p.x - p.ox) * .14; // past the flag the sled coasts to a stop
  if (r.air > .05 && !r.out && !r.rail) { // the bunny leans in the air, to land on the runners
    const [a, b] = r.p, vx = a.x - a.ox + b.x - b.ox, vy = a.y - a.oy + b.y - b.oy, want = clamp(Math.atan(vy / (Math.abs(vx) + .3)) * (vx < 0 ? -1 : 1), -.7, .7); let turn = want - Math.atan2(b.y - a.y, b.x - a.x); turn = Math.atan2(Math.sin(turn), Math.cos(turn)) * .11; const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2, C = Math.cos(turn), Z = Math.sin(turn), mx = vx / 2, my = vy / 2;
    for (const p of r.p) { const x = p.x - cx, y = p.y - cy, u = (p.x - p.ox - mx) * .93, v = (p.y - p.oy - my) * .93; p.x = cx + x * C - y * Z; p.y = cy + x * Z + y * C; p.ox = p.x - mx - u; p.oy = p.y - my - v; }
  }
  r.sprung = Math.max(0, (r.sprung ?? 0) - dt) || 0; const [a, b, top] = r.p; r.v = r.v * .9 + Math.hypot(a.x - a.ox, a.y - a.oy) * N / dt * .1; r.still = r.v < 6 ? r.still + dt : 0;
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, vx = (a.x - a.ox) * N / dt; if (!r.rail && !r.out) { const at = things[r.round]; if (at && Math.hypot(mx - at[1], my - at[2]) > 60) r.round = -1; things.forEach((q, i) => { if (q[0] !== 'loop' || i === r.round || Math.abs(vx) < 40 || Math.abs(mx - q[1]) > Math.max(9, Math.abs(vx) * dt * .6) || my > q[2] + 12 || my < q[2] - 26) return; r.round = i; r.rail = { x: q[1], y: q[2], r: q[3], a: 0, way: Math.sign(vx), v: clamp(Math.abs(vx), 300, 720) }; tell.loop?.(q[1], q[2]); }); }
  things.forEach(([kind, x, y], i) => { if (r.got.has(i) || !r.p.some((p) => Math.hypot(p.x - x, p.y - y) < (kind === 'flag' ? 40 : 34)) || r.out || kind === 'loop') return; r.got.add(i); if (kind === 'balloon') r.lift = 2; if (kind === 'flag') r.won = true; tell[kind]?.(x, y); }); void b; void top; return r;
}
