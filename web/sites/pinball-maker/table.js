// The pinball table as pure sums: no drawing, no sound, so it can be tested on its own. Distances are in table units (600 wide, 1000 tall).
export const W = 600, H = 1000, R = 13, LANE = 548, TOP = 200, STEP = 1 / 600, FASTEST = 1900;
export const FLIP = { len: 90, r: 10, y: 905, xs: [166, 390], rest: .5, up: -.5 }; // the two flippers point at each other
export const AREA = [36, 60, 520, 800]; // where parts may stand
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), hyp = Math.hypot;
export const PARTS = { // d: two ends, turn: can be turned, flip: has a left and a right
  bumper: { n: 'Bumper', pts: 100, r: 29 }, post: { n: 'Peg', pts: 5, r: 9 }, plank: { n: 'Rail', turn: 1, r: 60 }, boing: { n: 'Bouncy rail', turn: 1, pts: 30, r: 50 }, sling: { n: 'Slingshot', turn: 1, flip: 1, pts: 50, r: 48 },
  targets: { n: 'Targets', turn: 1, pts: 150, r: 52 }, spin: { n: 'Spinner', turn: 1, pts: 10, r: 32 }, star: { n: 'Star', pts: 50, r: 20 }, boost: { n: 'Whoosh', turn: 1, pts: 40, r: 26 }, nest: { n: 'Egg nest', pts: 200, r: 27 },
  duck: { n: 'Duck', d: 1, pts: 500, r: 25 }, tunnel: { n: 'Tunnel', d: 1, pts: 250, r: 22 }, ramp: { n: 'Ramp', d: 1, pts: 300, r: 24 },
};
const shell = () => { // the walls every table has
  const s = [], add = (x1, y1, x2, y2, r = 5, e = .4, more) => s.push({ x1, y1, x2, y2, r, e, ...more }), arc = (cx, cy, a, b) => { for (let i = 0; i < 12; i++) { const p = a + (b - a) * i / 12, q = a + (b - a) * (i + 1) / 12; add(cx + Math.cos(p) * TOP, cy + Math.sin(p) * TOP, cx + Math.cos(q) * TOP, cy + Math.sin(q) * TOP); } };
  add(6, H + 40, 6, 206); arc(206, 206, Math.PI, Math.PI * 1.5); add(206, 6, 394, 6); arc(394, 206, Math.PI * 1.5, Math.PI * 2); add(594, 206, 594, H + 40);
  add(LANE, 238, LANE, H + 40, 5); add(LANE, 238, 594, 196, 4, .3, { gate: true }); // out of the lane and never back in
  add(6, 290, 46, 350); add(46, 350, 6, 410); add(LANE, 420, 510, 476); add(510, 476, LANE, 532); // a shoulder on each side, so nothing slides straight down to the outer lanes
  const [a, b] = FLIP.xs; add(56, 690, 56, 836); add(56, 836, a - 8, FLIP.y - 4); add(LANE - 48, 690, LANE - 48, 836); add(LANE - 48, 836, b + 8, FLIP.y - 4); return s;
};
export const SHELL = shell();
const turn = (p, x, y) => { const c = Math.cos(p.a ?? 0), s = Math.sin(p.a ?? 0), X = x * (p.f ?? 1); return [p.x + X * c - y * s, p.y + X * s + y * c]; };
const boxed = (s) => { const m = R + s.r + 2; if (s.duck) return Object.assign(s, { l: -99, t: -99, q: 999, b: 1999 }); return s.c ? Object.assign(s, { l: s.x - m, q: s.x + m, t: s.y - m, b: s.y + m }) : Object.assign(s, { l: Math.min(s.x1, s.x2) - m, q: Math.max(s.x1, s.x2) + m, t: Math.min(s.y1, s.y2) - m, b: Math.max(s.y1, s.y2) + m }); }; // a quick look before the careful one
export function solids(p) { // what a ball can bang into: lines and circles
  const L = (x1, y1, x2, y2, more) => { const [a, b] = turn(p, x1, y1), [c, d] = turn(p, x2, y2); return { x1: a, y1: b, x2: c, y2: d, r: 5, e: .4, p, ...more }; }, C = (r, more) => ({ x: p.x, y: p.y, c: true, r, e: .5, p, ...more });
  switch (p.k) {
    case 'bumper': return [C(29, { kick: 620 })]; case 'post': return [C(9, { e: .75 })]; case 'plank': return [L(-58, 0, 58, 0)]; case 'boing': return [L(-46, 0, 46, 0, { r: 7, kick: 520 })];
    case 'sling': return [L(-22, -52, 32, 52, { kick: 560, r: 6 }), L(-22, -52, -22, 24), L(-22, 24, 32, 52)]; case 'targets': return [-1, 0, 1].map((i) => L(i * 33 - 12, 0, i * 33 + 12, 0, { r: 6, e: .5, i })); case 'nest': return [C(25, { e: .55, nest: true })]; case 'duck': return [C(23, { e: .8, duck: true })]; default: return [];
  }
}
export const rampAt = (p, u) => { const dx = p.x2 - p.x, dy = p.y2 - p.y, d = hyp(dx, dy) || 1, b = Math.min(130, d * .45) * (dx >= 0 ? 1 : -1), cx = (p.x + p.x2) / 2 + dy / d * b, cy = (p.y + p.y2) / 2 - Math.abs(dx) / d * Math.abs(b) - 30, v = 1 - u; return [v * v * p.x + 2 * v * u * cx + u * u * p.x2, v * v * p.y + 2 * v * u * cy + u * u * p.y2]; };

const SPEED = { gentle: 560, normal: 820, speedy: 1120 };
export function start(table, how = 'normal') {
  const parts = table.parts.map((p) => ({ a: 0, f: 1, ...p, glow: 0, hits: 0, wait: 0, down: [0, 0, 0], v: 0, spin: 0, lit: false, u: 0, dir: 1, px: p.x, py: p.y, vx: 0, vy: 0 })), g = { parts, how, solid: [...SHELL, ...parts.flatMap(solids)].map(boxed), stars: parts.filter((p) => p.k === 'star'), balls: [], flip: [{ a: FLIP.rest, w: 0 }, { a: FLIP.rest, w: 0 }], score: 0, left: how === 'gentle' ? 5 : 3, t: 0, pull: 0, double: 0, save: 0, kick: [true, true], events: [], over: false, g: SPEED[how] ?? 820, lost: 0, fresh: true };
  if (how === 'gentle') g.solid.push({ x: 278, y: 952, c: true, r: 11, e: .7, mid: true, l: 240, q: 320, t: 915, b: 990 }); return serve(g);
}
export function serve(g) { g.balls.push(newBall(571, 950, true)); g.kick = [true, true]; g.fresh = true; g.events.push(['serve']); return g; }
const newBall = (x, y, lane = false, vx = 0, vy = 0) => ({ x, y, vx, vy, lane, gx: x, gy: y, sx: x, sy: y, hx: x, hy: y, pocket: 0, still: 0, long: 0, stuck: 0, ride: null, held: null, cool: new Map(), a: 0, trail: [] });
const points = (g, n, x, y) => { const v = n * (g.double > 0 ? 2 : 1); g.score += v; g.events.push(['points', x, y, v]); };

function touch(g, b, s, dt) {
  if (b.x < s.l || b.x > s.q || b.y < s.t || b.y > s.b) return false; let X, Y, wx = 0, wy = 0; if (s.gate && b.lane) return false; if (s.i !== undefined && s.p.down[s.i + 1]) return false;
  if (s.c) { X = s.duck ? s.p.px : s.x; Y = s.duck ? s.p.py : s.y; if (s.duck) { if (s.p.wait > 0) return false; wx = s.p.vx; wy = s.p.vy; } } else { const dx = s.x2 - s.x1, dy = s.y2 - s.y1, u = clamp(((b.x - s.x1) * dx + (b.y - s.y1) * dy) / (dx * dx + dy * dy), 0, 1); X = s.x1 + dx * u; Y = s.y1 + dy * u; }
  let nx = b.x - X, ny = b.y - Y, d = hyp(nx, ny); const m = R + s.r; if (d >= m) return false; if (d < .001) { nx = 0; ny = -1; d = 1; } nx /= d; ny /= d; b.x += nx * (m - d); b.y += ny * (m - d);
  const v = (b.vx - wx) * nx + (b.vy - wy) * ny; if (v >= 0) return true; const hard = -v; b.vx -= (1 + s.e) * v * nx; b.vy -= (1 + s.e) * v * ny;
  if (s.kick && hard > 25) { const out = b.vx * nx + b.vy * ny, need = Math.max(0, s.kick - out), j = (Math.random() - .5) * .16; b.vx += (nx - ny * j) * need; b.vy += (ny + nx * j) * need; }
  if (s.p && (hard > 25 || s.kick)) strike(g, b, s, X, Y, hard); else if (hard > 240) g.events.push(['tap', b.x, b.y, hard]); void dt; return true;
}
function strike(g, b, s, X, Y, hard) {
  const p = s.p, now = g.t; if (now - (p.last ?? -1) < .06) return; p.last = now; p.glow = 1; const P = PARTS[p.k];
  if (p.k === 'targets') { p.down[s.i + 1] = 1; points(g, P.pts, X, Y); g.events.push(['target', X, Y]); if (p.down.every(Boolean)) { p.wait = 2.5; points(g, 1000, p.x, p.y); g.events.push(['bank', p.x, p.y]); } return; }
  if (p.k === 'duck') { p.hits++; p.spin = 1; points(g, P.pts, X, Y); g.events.push(['duck', X, Y, p.hits]); return; }
  if (p.k === 'nest') { if (p.wait > 0) return; p.hits++; points(g, P.pts, X, Y); g.events.push(['nest', X, Y, p.hits]); if (p.hits >= 3) { p.hits = 0; p.wait = 12; if (g.balls.length < 4) g.born = [p.x, p.y]; } return; }
  if (P.pts) points(g, P.pts, X, Y); g.events.push([p.k, X, Y, hard]);
}
function sensors(g, b, dt) {
  for (const p of g.parts) {
    const near = (x, y, r) => (b.x - x) ** 2 + (b.y - y) ** 2 < r * r, cool = b.cool.get(p) ?? 0;
    if (p.k === 'star') { if (near(p.x, p.y, 30)) { if (!cool) { b.cool.set(p, 1); if (!p.lit) { p.lit = true; p.glow = 1; points(g, 50, p.x, p.y); g.events.push(['star', p.x, p.y, g.stars.filter((q) => q.lit).length]); if (g.stars.length > 2 && g.stars.every((q) => q.lit)) { g.double = 15; g.stars.forEach((q) => { q.lit = false; }); g.events.push(['shower', p.x, p.y]); } } } } else if (cool) b.cool.delete(p); }
    else if (p.k === 'boost') { if (near(p.x, p.y, 30)) { if (!cool) { b.cool.set(p, 1); const v = Math.max(880, hyp(b.vx, b.vy)); const q = p.a + (Math.random() - .5) * .36; b.vx = Math.sin(q) * v; b.vy = -Math.cos(q) * v; p.glow = 1; points(g, 40, p.x, p.y); g.events.push(['boost', p.x, p.y]); } } else if (cool && !near(p.x, p.y, 44)) b.cool.delete(p); }
    else if (p.k === 'spin') { const c = Math.cos(p.a), s = Math.sin(p.a), dx = b.x - p.x, dy = b.y - p.y, u = dx * c + dy * s, v = -dx * s + dy * c; if (Math.abs(u) < 32 && Math.abs(v) < 12) { if (!cool) { b.cool.set(p, 1); p.v = clamp(hyp(b.vx, b.vy) / 28, 6, 46); g.events.push(['spin', p.x, p.y]); } } else if (cool) b.cool.delete(p); }
    else if (p.k === 'tunnel') { const e = near(p.x, p.y, 17) ? 0 : near(p.x2, p.y2, 17) ? 1 : -1; if (e >= 0) { if (!cool) { b.held = { p, to: 1 - e, t: .55 }; b.cool.set(p, 1); points(g, 250, b.x, b.y); g.events.push(['hole', b.x, b.y]); return; } } else if (cool && !near(p.x, p.y, 44) && !near(p.x2, p.y2, 44)) b.cool.delete(p); }
    else if (p.k === 'ramp') { if (near(p.x, p.y, 24)) { const [x, y] = rampAt(p, .06), dx = x - p.x, dy = y - p.y, d = hyp(dx, dy) || 1; if (!cool && (b.vx * dx + b.vy * dy) / d > 150) { b.ride = { p, u: 0, v: clamp(hyp(b.vx, b.vy), 420, 900) }; b.cool.set(p, 1); points(g, 300, p.x, p.y); g.events.push(['ramp', p.x, p.y]); return; } } else if (cool && !near(p.x2, p.y2, 50)) b.cool.delete(p); }
  } void dt;
}
function flippers(g, dt, input) {
  g.flip.forEach((f, i) => { const goal = input[i] ? FLIP.up : FLIP.rest, was = f.a, v = input[i] ? 17 : 11; f.a = goal < f.a ? Math.max(goal, f.a - v * dt) : Math.min(goal, f.a + v * dt); f.w = (f.a - was) / dt; });
}
export const flipEnds = (i, a) => { const s = i ? -1 : 1; return [FLIP.xs[i], FLIP.y, FLIP.xs[i] + s * Math.cos(a) * FLIP.len, FLIP.y + Math.sin(a) * FLIP.len]; };
function hitFlipper(g, b, i) {
  const f = g.flip[i], [x1, y1, x2, y2] = flipEnds(i, f.a), dx = x2 - x1, dy = y2 - y1, u = clamp(((b.x - x1) * dx + (b.y - y1) * dy) / (dx * dx + dy * dy), 0, 1), X = x1 + dx * u, Y = y1 + dy * u; let nx = b.x - X, ny = b.y - Y; const d = hyp(nx, ny) || 1, m = R + FLIP.r; if (d >= m) return false; nx /= d; ny /= d; b.x += nx * (m - d); b.y += ny * (m - d); b.long = 0;
  const w = i ? -f.w : f.w, wx = -w * (Y - y1), wy = w * (X - x1), v = (b.vx - wx) * nx + (b.vy - wy) * ny; if (v < 0) { b.vx -= 1.3 * v * nx; b.vy -= 1.3 * v * ny; if (v < -300) g.events.push(['tap', X, Y, -v]); } return true;
}
function lift(g, b) { g.events.push(['lift', b.x, b.y]); Object.assign(b, newBall(571, 940, true, 0, -1250 - Math.random() * 250)); }

// One small tick. input = [left, right, pulling the plunger]
export function tick(g, dt, input) {
  g.t += dt; g.double = Math.max(0, g.double - dt); g.save = Math.max(0, g.save - dt); flippers(g, dt, input);
  for (const p of g.parts) {
    p.glow = Math.max(0, p.glow - dt * 3); if (p.wait > 0) { p.wait -= dt; if (p.wait <= 0 && p.k === 'targets') { if (g.balls.some((b) => hyp(b.x - p.x, b.y - p.y) < 80)) p.wait = .3; else { p.down = [0, 0, 0]; g.events.push(['reset', p.x, p.y]); } } }
    if (p.k === 'duck') { const len = Math.max(1, hyp(p.x2 - p.x, p.y2 - p.y)); p.u += p.dir * 75 * dt / len; if (p.u > 1) { p.u = 1; p.dir = -1; } if (p.u < 0) { p.u = 0; p.dir = 1; } const X = p.x + (p.x2 - p.x) * p.u, Y = p.y + (p.y2 - p.y) * p.u; p.vx = (X - p.px) / dt; p.vy = (Y - p.py) / dt; p.px = X; p.py = Y; p.spin = Math.max(0, p.spin - dt * 1.3); }
    if (p.k === 'spin' && p.v > .2) { const was = p.spin; p.spin += p.v * dt; p.v *= 1 - dt * 1.5; if (Math.floor(was / Math.PI) !== Math.floor(p.spin / Math.PI)) { g.score += 10 * (g.double > 0 ? 2 : 1); g.events.push(['tick', p.x, p.y]); } }
  }
  if (g.born) { const [x, y] = g.born; g.born = null; g.balls.push(newBall(x, y - 42, false, (Math.random() - .5) * 200, -420)); g.events.push(['hatch', x, y]); }
  for (const b of g.balls) {
    if (b.held) { const q = b.held; q.t -= dt; const [x, y] = q.to ? [q.p.x2, q.p.y2] : [q.p.x, q.p.y]; if (q.t < .28) { b.x = x; b.y = y; } if (q.t <= 0) { b.held = null; b.vx = (Math.random() - .5) * 260; b.vy = (Math.random() < .5 ? -1 : 1) * 300; b.gx = x; b.gy = y; g.events.push(['popout', x, y]); } continue; }
    if (b.ride) { const q = b.ride, len = hyp(q.p.x2 - q.p.x, q.p.y2 - q.p.y) * 1.25 + 40; q.u += q.v * dt / len; const u = Math.min(1, q.u), [x, y] = rampAt(q.p, u); b.vx = (x - b.x) / dt; b.vy = (y - b.y) / dt; b.x = x; b.y = y; if (u >= 1) { const v = hyp(b.vx, b.vy) || 1; b.vx = b.vx / v * 260; b.vy = Math.abs(b.vy / v) * 200 + 60; b.ride = null; b.gx = x; b.gy = y; g.events.push(['off', x, y]); } continue; }
    if (b.lane && b.vy > -40 && b.y > 930) { // sitting on the plunger
      b.x = 571; if (input[2]) { g.pull = Math.min(1, g.pull + dt * .9); b.y = 950 + g.pull * 26; b.vx = b.vy = 0; continue; } if (g.pull > 0) { b.vy = -(900 + g.pull * 900); b.y = 929; g.events.push(['launch', b.x, b.y, g.pull]); g.pull = 0; if (g.fresh) { g.save = g.how === 'gentle' ? 22 : 12; g.fresh = false; } } else { b.y += (950 - b.y) * Math.min(1, dt * 20); b.vy = b.vx = 0; continue; }
    }
    b.vy += g.g * dt; const drag = 1 - dt * .09; b.vx *= drag; b.vy *= drag; const v = hyp(b.vx, b.vy); if (v > FASTEST) { b.vx *= FASTEST / v; b.vy *= FASTEST / v; } b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.vx * dt / R;
    if (b.lane && b.y < 240 && (b.x < LANE - 8 || (b.x - LANE) * -42 / 46 + 238 - b.y > R + 6)) b.lane = false;
    let busy = 0; for (let n = 0; n < 3; n++) { let any = false; for (const s of g.solid) if (touch(g, b, s, dt)) any = true; for (let i = 0; i < 2; i++) if (hitFlipper(g, b, i)) any = true; if (!any) break; busy = n + 1; }
    // squeezed between two things: go back to where there was room, and let a duck swim over it
    if (busy === 3 && deep(g, b) > 2.5) { b.x = b.gx; b.y = b.gy; b.vx *= -.4; b.vy = -b.vy * .4 - 60; for (const p of g.parts) if (p.k === 'duck' && hyp(p.px - b.x, p.py - b.y) < 60) p.wait = .6; } else { b.gx = b.x; b.gy = b.y; }
    b.x = clamp(b.x, 6 + R, 594 - R); b.y = Math.max(6 + R, b.y); sensors(g, b, dt);
    // outer lanes: a bunny kicks the ball back up, once for each ball
    const side = b.x < 50 ? 0 : b.x > LANE - 42 && b.x < LANE ? 1 : -1; if (side >= 0 && b.y > 900 && b.vy > 0 && g.kick[side]) { g.kick[side] = false; b.vy = -1050; b.vx = 0; b.y = 899; g.events.push(['kickback', b.x, b.y, side]); }
    // never, ever stuck
    b.long += dt; b.still += dt; if (hyp(b.x - b.sx, b.y - b.sy) > 16) { b.sx = b.x; b.sy = b.y; b.still = 0; if (b.stuck && b.long > 1) b.stuck = Math.max(0, b.stuck - dt * .4); } const cradled = b.y > 820 && (input[0] || input[1]) && b.x > 90 && b.x < 466;
    if (b.still > .9 && !cradled) { b.still = 0; b.stuck++; if (b.stuck > 3) lift(g, b); else { b.vx += (Math.random() - .5) * 700; b.vy -= 300 + Math.random() * 300; g.events.push(['nudge', b.x, b.y]); } } if (hyp(b.x - b.hx, b.y - b.hy) > 70 || cradled) { b.hx = b.x; b.hy = b.y; b.pocket = 0; } else if ((b.pocket += dt) > 3.6) { lift(g, b); continue; } // rattling about in one small corner
    if (b.long > 32) lift(g, b);
  }
  for (let i = 0; i < g.balls.length; i++) for (let j = i + 1; j < g.balls.length; j++) { const a = g.balls[i], b = g.balls[j]; if (a.ride || b.ride || a.held || b.held || a.lane !== b.lane) continue; const dx = b.x - a.x, dy = b.y - a.y, d = hyp(dx, dy); if (d > 0 && d < R * 2) { const nx = dx / d, ny = dy / d, m = (R * 2 - d) / 2; a.x -= nx * m; a.y -= ny * m; b.x += nx * m; b.y += ny * m; const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v < 0) { a.vx += v * nx * .95; a.vy += v * ny * .95; b.vx -= v * nx * .95; b.vy -= v * ny * .95; } } }
  const gone = g.balls.filter((b) => b.y > H + 14); if (gone.length) { g.balls = g.balls.filter((b) => b.y <= H + 14); for (const b of gone) { if (g.save > 0) { g.events.push(['saved', b.x, 970]); g.balls.push(newBall(571, 940, true, 0, -1300 - Math.random() * 300)); g.save = Math.min(g.save, 6); } else if (g.balls.length) g.events.push(['bye', b.x, 970]); else { g.left--; g.lost++; g.events.push(['drain', b.x, 970]); if (g.left > 0) serve(g); else { g.over = true; g.events.push(['over']); } } } }
}
function deep(g, b) { let m = 0; for (const s of g.solid) { if ((s.gate && b.lane) || (s.i !== undefined && s.p.down[s.i + 1]) || (s.duck && s.p.wait > 0)) continue; let X, Y; if (s.c) { X = s.duck ? s.p.px : s.x; Y = s.duck ? s.p.py : s.y; } else { const dx = s.x2 - s.x1, dy = s.y2 - s.y1, u = clamp(((b.x - s.x1) * dx + (b.y - s.y1) * dy) / (dx * dx + dy * dy), 0, 1); X = s.x1 + dx * u; Y = s.y1 + dy * u; } m = Math.max(m, R + s.r - hyp(b.x - X, b.y - Y)); } return m; }
// A bunny that plays by itself, for the menu (and for the tests)
export function robot(g, skill = .8) { const hit = [false, false]; for (const b of g.balls) if (!b.lane && b.vy > -40 && b.y > 838 && b.y < 925) for (const i of [0, 1]) { const u = (b.x - FLIP.xs[i]) * (i ? -1 : 1); if (u > 26 && u < 98 && Math.sin(g.t * 3.7 + i) < skill) hit[i] = true; } const b = g.balls.find((q) => q.lane && q.y > 925); return [hit[0], hit[1], !!b && g.pull < .55 + .4 * Math.abs(Math.sin(g.t))]; }
