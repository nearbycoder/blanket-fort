// The jar: round buttons that fall, roll and settle, and join when two the same touch. No drawing in here.
export const SIZE = [0, 17, 23, 30, 38, 47, 57, 68, 80, 93, 107, 122], TOP = 11, STYLES = 4;
const G = 1900, SUB = 6, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let ids = 1;
export function make(goal = null, R = Math.random) {
  const J = { W: goal?.wide ?? 420, H: 540, balls: [], pegs: goal?.pegs ?? [], from: goal?.from ?? [1, 2, 3, 4], need: goal ? goal.need.map(([t, n]) => ({ t, n, got: 0 })) : null, pocket: [], joined: 0, dropped: 0, biggest: 1, events: [], full: 0, pull: 0, R, won: false };
  for (let i = 0; i < (goal?.fluff ?? 0); i++) J.balls.push(ball(J, 0, 40 + ((i * 137) % (J.W - 80)), 420 - (i % 3) * 60, 24)); for (const t of goal?.start ?? []) J.balls.push(ball(J, t, 40 + R() * (J.W - 80), 60 + R() * 300));
  J.next = deal(J); J.after = deal(J); return J;
}
function ball(J, t, x, y, r = SIZE[t] ?? 24, kind = '') { return { id: ids++, t, s: Math.floor(J.R() ** 1.7 * STYLES), x, y, vx: 0, vy: 0, r, a: (J.R() - .5) * 1.6, w: 0, age: 0, grow: 1, kind }; }
const deal = (J) => { const f = J.from, w = [4, 3, 2, 1].slice(0, f.length); let n = J.R() * w.reduce((a, b) => a + b, 0), i = 0; while (n > w[i]) n -= w[i++]; return { t: f[Math.min(i, f.length - 1)], s: Math.floor(J.R() ** 1.7 * STYLES), kind: '' }; };
export const radius = (n) => (n.kind ? 26 : SIZE[n.t]);
/** Let go of the button in your fingers at x. */
export function drop(J, x) { const n = J.next, r = radius(n), b = ball(J, n.kind ? -1 : n.t, clamp(x, r, J.W - r), -r - 8, r, n.kind); b.s = n.s; b.vy = 120; J.balls.push(b); J.next = J.after; J.after = deal(J); J.dropped++; return b; }
/** Take a special button out of the pocket and hold it next. */
export function reachFor(J, i) { const k = J.pocket[i]; if (!k || J.next.kind) return false; J.pocket.splice(i, 1); J.after = J.next; J.next = { t: 0, s: 0, kind: k }; return true; }
export const wants = (J, t) => !!J.need?.some((n) => n.t === t && n.got < n.n);
/** The mouse borrows every small button for its nest. */
export function mouse(J, upto = 3) { const gone = J.balls.filter((b) => b.t > 0 && b.t <= upto && b.y > -900); J.balls = J.balls.filter((b) => !gone.includes(b)); J.full = 0; for (const b of gone) J.events.push({ e: 'mouse', x: b.x, y: b.y, t: b.t, s: b.s }); return gone.length; }
function joined(J, t, x, y, r) {
  J.joined++; const n = ball(J, t, x, y); n.r = n.r0 = r; n.grow = 0; n.vy = -90; J.biggest = Math.max(J.biggest, t); if (t > 5 ? true : J.joined % 10 === 0) { if (J.pocket.length < 3 && (J.joined % 10 === 0 || t === 7)) { const k = ['rainbow', 'magnet', 'mouse'][Math.floor(J.R() * 3)]; J.pocket.push(k); J.events.push({ e: 'gift', k }); } }
  J.events.push({ e: 'join', t, s: n.s, x, y, id: n.id }); const w = J.need?.find((q) => q.t === t && q.got < q.n); if (w) { w.got++; J.events.push({ e: 'sew', t, s: n.s, x, y }); if (J.need.every((q) => q.got >= q.n)) { J.won = true; J.events.push({ e: 'won' }); } } else J.balls.push(n);
  for (const f of J.balls.slice()) if (f.t === 0 && Math.hypot(f.x - x, f.y - y) < SIZE[t] + f.r + 22) { J.balls.splice(J.balls.indexOf(f), 1); J.events.push({ e: 'fluff', x: f.x, y: f.y }); }
}
/** One sixtieth of a second. */
export function step(J, dt = 1 / 60) {
  const h = dt / SUB, B = J.balls, meet = new Set(); if (J.pull > 0) J.pull -= dt;
  for (const b of B) { b.age += dt; if (b.grow < 1) { b.grow = Math.min(1, b.grow + dt * 6); b.r = b.r0 + (SIZE[b.t] - b.r0) * b.grow; } }
  if (J.pull > 0) for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) if (B[i].t > 0 && B[i].t === B[j].t) { const dx = B[j].x - B[i].x, dy = B[j].y - B[i].y, d = Math.hypot(dx, dy) || 1, f = 2600 * dt / Math.max(1, d / 160); B[i].vx += dx / d * f; B[i].vy += dy / d * f; B[j].vx -= dx / d * f; B[j].vy -= dy / d * f; }
  for (let k = 0; k < SUB; k++) {
    const hits = []; for (const b of B) { b.vy += G * h; b.ox = b.x; b.oy = b.y; b.x += b.vx * h; b.y += b.vy * h; }
    for (let i = 0; i < B.length; i++) { const a = B[i]; for (let j = i + 1; j < B.length; j++) { const b = B[j], dx = b.x - a.x, m = a.r + b.r; if (dx > m || dx < -m) continue; const dy = b.y - a.y; if (dy > m || dy < -m) continue; const q = dx * dx + dy * dy; if (q >= m * m) continue; const d = Math.sqrt(q) || .01, nx = dx / d || 0, ny = dy / d || 1, ma = a.r * a.r, mb = b.r * b.r, o = (m - d) * .9, wa = mb / (ma + mb); a.x -= nx * o * wa; a.y -= ny * o * wa; b.x += nx * o * (1 - wa); b.y += ny * o * (1 - wa); hits.push([a, b, nx, ny, wa]); if ((a.t > 0 && a.t === b.t) || a.kind || b.kind) meet.add(a.id < b.id ? `${a.id},${b.id}` : `${b.id},${a.id}`); }
      for (const p of J.pegs) { const dx = a.x - p[0], dy = a.y - p[1], m = a.r + p[2], q = dx * dx + dy * dy; if (q < m * m) { const d = Math.sqrt(q) || .01, nx = dx / d, ny = dy / d; a.x += nx * (m - d); a.y += ny * (m - d); hits.push([a, null, -nx, -ny, 1]); if (Math.abs(nx) < .02) a.x += .05; } } }
    for (const b of B) { if (b.x < b.r) { b.x = b.r; hits.push([b, null, -1, 0, 1]); } if (b.x > J.W - b.r) { b.x = J.W - b.r; hits.push([b, null, 1, 0, 1]); } if (b.y > J.H - b.r) { b.y = J.H - b.r; hits.push([b, null, 0, 1, 1]); if (b.kind && b.age > .1) meet.add(`${b.id},0`); } }
    for (const b of B) { const was = b.vy; b.vx = clamp((b.x - b.ox) / h, -1500, 1500) * .9995; b.vy = clamp((b.y - b.oy) / h, -900, 1500) * .9995; if (was - b.vy > 260 && b.age > .1 && !b.told) { b.told = true; J.events.push({ e: 'land', t: b.t, x: b.x, y: b.y }); } }
    for (const [a, b, nx, ny, wa] of hits) { const tx = -ny, ty = nx, vb = b ? b.vx * tx + b.vy * ty - b.w * b.r : 0, va = a.vx * tx + a.vy * ty + a.w * a.r, d = clamp(vb - va, -900, 900) * .16; a.vx += tx * d * wa; a.vy += ty * d * wa; a.w = (a.w + d / a.r * .6) * .996; if (b) { b.vx -= tx * d * (1 - wa); b.vy -= ty * d * (1 - wa); b.w = (b.w + d / b.r * .6) * .996; } }
    for (const b of B) b.a += b.w * h;
  }
  const used = new Set(); for (const m of meet) {
    const [i, j] = m.split(',').map(Number), a = B.find((b) => b.id === i), b = B.find((q) => q.id === j); if (!a || used.has(i) || used.has(j)) continue; const sp = a.kind ? a : b?.kind ? b : null, o = sp === a ? b : a;
    if (sp) { if (sp.kind === 'rainbow') { if (!o || o.t < 1 || o.t >= TOP) continue; used.add(i).add(j); J.balls = J.balls.filter((q) => q !== a && q !== b); joined(J, o.t + 1, o.x, o.y, o.r); } else { used.add(sp.id); J.balls = J.balls.filter((q) => q !== sp); if (sp.kind === 'magnet') { J.pull = 2.6; J.events.push({ e: 'magnet', x: sp.x, y: sp.y }); } else { J.events.push({ e: 'squeak', x: sp.x, y: sp.y }); mouse(J, 2); } } continue; }
    if (!b || a.t !== b.t || a.t < 1 || a.grow < .6 || b.grow < .6) continue; used.add(i).add(j); J.balls = J.balls.filter((q) => q !== a && q !== b); const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
    if (a.t === TOP) { J.joined++; J.events.push({ e: 'blanket', x, y }); } else joined(J, a.t + 1, clamp(x, SIZE[a.t + 1] * .7, J.W - SIZE[a.t + 1] * .7), y, a.r);
  }
  const over = J.balls.some((b) => b.age > 1.4 && b.y - b.r < 0 && Math.abs(b.vy) < 60); J.full = over ? J.full + dt : Math.max(0, J.full - dt * 2); if (J.full > 2 && !J.said) { J.said = true; J.events.push({ e: 'full' }); } if (J.full === 0) J.said = false; return J;
}
/** A good place to let go: on top of one the same if nothing is in the way, or else tucked beside something close in size. */
export function wise(J) {
  const n = J.next, r = radius(n), t = n.t; let best = null; for (let x = r; x <= J.W - r + .1; x += 7) { let y = J.H - r, on = null; for (const b of J.balls) { const m = r + b.r, dx = Math.abs(b.x - x); if (dx >= m) continue; const q = b.y - Math.sqrt(m * m - dx * dx); if (q < y) { y = q; on = b; } } let v = y * .5; if (on) { if (n.kind === 'rainbow') v = on.t > 0 && on.t < TOP ? 1000 + on.t * 60 : 0; else if (on.t === t) v += 1000 - Math.abs(on.x - x) * .5; else if (on.t > 0) v -= Math.abs(on.t - t) * 26 + (on.t < t ? 40 : 0); for (const b of J.balls) if (b !== on && b.t === t && !n.kind && Math.hypot(b.x - x, b.y - y) < r + b.r + 14) v += 420; } if (!best || v > best.v) best = { v, x, on: on?.t === t ? on.id : 0 }; } return best;
}
export const pack = (J) => ({ balls: J.balls.filter((b) => !b.kind).map((b) => [b.t, b.s, Math.round(b.x), Math.round(b.y), +b.a.toFixed(2)]), next: J.next, after: J.after, pocket: J.pocket, joined: J.joined, dropped: J.dropped, biggest: J.biggest });
export function unpack(p) { const J = make(); Object.assign(J, { next: p.next, after: p.after, pocket: p.pocket ?? [], joined: p.joined, dropped: p.dropped, biggest: p.biggest }); J.balls = p.balls.map(([t, s, x, y, a]) => { const b = ball(J, t, x, y); b.s = s; b.a = a; b.age = 5; b.told = true; return b; }); return J; }
