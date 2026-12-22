// The board: how marbles fall, roll, bounce, blow about and pop through tunnels. No drawing and no noise in here, so a robot can play every puzzle.
export const W = 720, H = 760, R = 10, NEED = 5, DT = 1 / 60, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// Parts that are round, so there is nothing to turn.
export const ROUND = { bell: 24, bouncer: 27, tunnel: 24, copier: 26 };
const CURVE = Array.from({ length: 8 }, (_, i) => { const a = Math.PI - i * Math.PI / 14; return [40 + Math.cos(a) * 92, -40 + Math.sin(a) * 92]; });
const turned = (p, x, y) => { const c = Math.cos(p.a), s = Math.sin(p.a); return [p.x + x * c - y * s, p.y + x * s + y * c]; }, bar = (p, a, n) => { const c = Math.cos(a) * n, s = Math.sin(a) * n; return [p.x - c, p.y - s, p.x + c, p.y + s]; };
export const segs = (p) => ({ plank: () => [bar(p, p.a, 75)], belt: () => [bar(p, p.a, 75)], tramp: () => [bar(p, p.a, 52)], flap: () => [bar(p, (p.s ?? 1) * .5, 46)], spinner: () => [bar(p, p.a, 52), bar(p, p.a + Math.PI / 2, 52)], funnel: () => [[-70, -40, -17, 22], [70, -40, 17, 22]].map(([a, b, d, e]) => [...turned(p, a, b), ...turned(p, d, e)]), curve: () => CURVE.slice(1).map((q, i) => [...turned(p, ...CURVE[i]), ...turned(p, ...q)]), fan: () => [[...turned(p, -30, 12), ...turned(p, 30, 12)]] })[p.t]?.() ?? [];
// level: { in, outs: [[x, y]], walls: [[x1, y1, x2, y2]], set: fixed parts }. `parts` are the child's.
export const board = (level, parts = [], rnd = Math.random) => ({ level, parts, balls: [], pour: false, wait: 0, home: level.outs.map(() => 0), rung: new Set(), rnd, poured: 0, fell: 0, stuck: 0, used: new Set() });
export const everything = (s) => (s.level.set ? [...s.level.set, ...s.parts] : s.parts);
const SPIN = 1.7;
function hit(s, b, [x1, y1, x2, y2], bounce, tell, p) {
  const dx = x2 - x1, dy = y2 - y1, u = clamp(((b.x - x1) * dx + (b.y - y1) * dy) / (dx * dx + dy * dy), 0, 1), nx = b.x - x1 - dx * u, ny = b.y - y1 - dy * u, d = Math.hypot(nx, ny), r = R + 5; if (d >= r || !d) return false;
  const X = nx / d, Y = ny / d, spin = p?.t === 'spinner' ? SPIN : 0; b.x += X * (r - d); b.y += Y * (r - d); const wx = -spin * (y1 + dy * u - p?.y || 0), wy = spin * (x1 + dx * u - p?.x || 0), v = (b.vx - wx) * X + (b.vy - wy) * Y;
  if (p?.t === 'tramp' && v < -30) { const to = clamp(-v * .97, 470, 900); b.vx += (to - v) * X; b.vy += (to - v) * Y; p.glow = 1; tell.boing?.(b, p); return true; }
  if (v < 0) { b.vx -= (1 + bounce) * v * X; b.vy -= (1 + bounce) * v * Y; if (v < -170) tell.knock?.(b, -v); } if (p?.t === 'belt') { const n = Math.hypot(dx, dy), tx = dx / n, ty = dy / n, along = b.vx * tx + b.vy * ty, k = Math.min(1, .05) * (230 - along); b.vx += tx * k; b.vy += ty * k; } return true;
}
export function step(s, tell = {}, dt = DT) {
  const all = everything(s), { walls = [], outs } = s.level; for (const p of all) { p.glow = Math.max(0, (p.glow ?? 0) - dt * 3); if (p.t === 'spinner') p.a += dt * SPIN; }
  if (s.pour) { s.wait -= dt; if (s.wait <= 0 && s.balls.length < 70) { s.wait = .55; s.poured++; s.balls.push({ x: s.level.in + (s.rnd() - .5) * 6, y: 34, vx: (s.rnd() - .5) * 16, vy: 30, hue: Math.floor(s.rnd() * 6), a: 0, still: 0, age: 0 }); tell.pop?.(); } }
  const n = 5, q = dt / n, fans = all.filter((p) => p.t === 'fan');
  for (let i = 0; i < n; i++) for (const b of s.balls) {
    if (b.gone) continue; b.age += q; b.vy += 980 * q; for (const p of fans) { const dx = b.x - p.x, dy = b.y - p.y, c = Math.cos(p.a), z = Math.sin(p.a), side = dx * c + dy * z, far = dx * z - dy * c; if (far > 0 && far < 400 && Math.abs(side) < 46) { const f = 5200 * (1 - far / 400) * q; b.vx += z * f; b.vy -= c * f; b.vx *= 1 - .9 * q; b.vy *= 1 - .9 * q; s.used.add(p); } }
    b.x += b.vx * q; b.y += b.vy * q; b.a += b.vx * q / R; if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx) * .5; } if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx) * .5; }
    for (const w of walls) hit(s, b, w, .25, tell);
    for (const p of all) { const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy) || 1; if (d > 130) { if (b.flap === p) b.flap = null; continue; }
      if (p.t === 'bell') { if (d < 34 && b.rang !== p) { b.rang = p; p.glow = 1; s.used.add(p); s.rung.add(p); tell.bell?.(p); } else if (d > 44 && b.rang === p) b.rang = null; continue; }
      if (p.t === 'bouncer') { if (d < 27 + R) { b.x = p.x + dx / d * (27 + R); b.y = p.y + dy / d * (27 + R); const v = (b.vx * dx + b.vy * dy) / d; if (v < 0) { b.vx -= 2 * v * dx / d; b.vy -= 2 * v * dy / d; } b.vx += dx / d * 210; b.vy += dy / d * 210; s.used.add(p); tell.boing?.(b, p); p.glow = 1; } continue; }
      if (p.t === 'tunnel') { if (d < 24 && b.hole !== p) { const o = all.find((o) => o !== p && o.t === 'tunnel' && o.n === p.n); if (o) { b.x = o.x; b.y = o.y; b.hole = o; p.glow = o.glow = 1; s.used.add(p); s.used.add(o); const v = Math.hypot(b.vx, b.vy); if (v > 620) { b.vx *= 620 / v; b.vy *= 620 / v; } tell.whoosh?.(o, p); break; } } else if (d > 40 && b.hole === p) b.hole = null; continue; }
      if (p.t === 'copier') { if (d < 26 && !b.twin?.includes(p)) { p.glow = 1; s.used.add(p); (b.twin ??= []).push(p); if (s.balls.length < 90) { s.balls.push({ ...b, twin: [...b.twin], x: b.x + 8, vx: Math.abs(b.vy) * .28 + 60, hue: (b.hue + 3) % 6 }); b.x -= 8; b.vx = -Math.abs(b.vy) * .28 - 60; tell.copy?.(p); } } continue; }
      let on = false; for (const q of segs(p)) on = hit(s, b, q, p.t === 'curve' || p.t === 'belt' ? .05 : .22, tell, p) || on; if (on) s.used.add(p); if (p.t === 'flap') { if (on) b.flap = p; else if (b.flap === p && d > 40) { b.flap = null; p.s = -(p.s ?? 1); tell.flip?.(p); } }
    }
    outs.forEach(([X, Y], j) => { hit(s, b, [X - 58, Y - 34, X - 42, Y + 44], .1, tell); hit(s, b, [X + 58, Y - 34, X + 42, Y + 44], .1, tell); if (Math.abs(b.x - X) < 44 && b.y > Y + 14 && b.y < Y + 60) { b.gone = true; s.home[j]++; tell.home?.(b, j); } });
    if (b.y > H + 40) { b.gone = true; s.fell++; } b.still = Math.hypot(b.vx, b.vy) < 9 ? b.still + q : 0; if (b.still > 3) { b.gone = true; s.stuck++; tell.gone?.(b); }
  }
  for (let i = 0; i < s.balls.length; i++) for (let j = i + 1; j < s.balls.length; j++) { const a = s.balls[i], b = s.balls[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d < R * 2 && d) { const m = (R * 2 - d) / 2, X = dx / d, Y = dy / d; a.x -= X * m; a.y -= Y * m; b.x += X * m; b.y += Y * m; const v = (b.vx - a.vx) * X + (b.vy - a.vy) * Y; if (v < 0) { a.vx += v * X * .9; a.vy += v * Y * .9; b.vx -= v * X * .9; b.vy -= v * Y * .9; } } }
  s.balls = s.balls.filter((b) => !b.gone); return s;
}
// How many each bucket wants, and whether everything asked for has happened.
export const want = (l) => (l.outs.length > 1 ? 3 : NEED), solved = (s) => s.home.every((n) => n >= want(s.level)) && (s.level.set ?? []).every((p) => p.t !== 'bell' || s.rung.has(p));
