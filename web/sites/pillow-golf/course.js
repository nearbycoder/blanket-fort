// The holes and the rolling, with no drawing in here, so a robot can prove every hole can be done (see test/levels.test.mjs).
export const W = 1000, H = 600, R = 11, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// walls: [x1,y1,x2,y2]  rug: slow circle  slide: [x,y,w,h,pushX,pushY]  puddle: spilt tea  sock: [x, y, length, how fast]  cushion: bouncy circle  tunnel: [x1,y1,x2,y2]
// Bath things.  soap: [x,y,w,h] barely slows you  duck: [x1,y1,x2,y2,r,how fast] swims to and fro  bubble: [x,y,r] bounces you once, then pops
// drain: [x,y,r,outX,outY] pulls you in and drops you out of the tap  jet: [x,y,w,h,pushX,pushY,seconds] on, then off  gate: [x1,y1,x2,y2,seconds] shut, then open
export const COURSES = [
  { name: 'The Bed', best: 'best', about: 'Nine holes across the comfiest bed in the world.', done: 'Time for a nap', holes: [
    { name: 'Breakfast in Bed', par: 2, tee: [150, 300], cup: [850, 300], cushions: [[500, 90, 46], [500, 510, 46]] },
    { name: 'The Long Lump', par: 3, tee: [140, 470], cup: [860, 470], walls: [[500, 600, 500, 230]], rugs: [[500, 110, 80]] },
    { name: 'Three Naps', par: 3, tee: [120, 120], cup: [880, 490], cushions: [[360, 210, 54], [520, 350, 60], [690, 240, 54]] },
    { name: 'Slippery Sheet', par: 3, tee: [130, 480], cup: [870, 130], slides: [[330, 60, 340, 480, 0, 330]], walls: [[330, 0, 330, 60], [670, 540, 670, 600]] },
    { name: 'Sock Windmill', par: 3, tee: [130, 300], cup: [880, 300], walls: [[500, 0, 500, 200], [500, 400, 500, 600]], socks: [[500, 300, 92, 1.5]] },
    { name: 'Mind the Tea', par: 4, tee: [120, 510], cup: [880, 90], puddles: [[400, 400, 86], [640, 210, 92]], cushions: [[260, 180, 44], [800, 440, 50]] },
    { name: 'Under the Duvet', par: 3, tee: [120, 300], cup: [880, 300], walls: [[500, 0, 500, 600]], tunnels: [[330, 110, 720, 500], [330, 490, 720, 110]], rugs: [[720, 300, 66]] },
    { name: 'Snore Lane', par: 4, tee: [110, 90], cup: [110, 510], walls: [[0, 300, 760, 300]], slides: [[770, 160, 230, 280, -210, 0]], cushions: [[440, 150, 40], [440, 450, 40]] },
    { name: 'The Big Yawn', par: 5, tee: [110, 520], cup: [500, 300], walls: [[380, 180, 620, 180], [380, 180, 380, 420], [380, 420, 520, 420]], socks: [[620, 420, 92, 1.8], [240, 250, 80, -1.3]], puddles: [[830, 110, 74]], cushions: [[820, 480, 50]] },
  ] },
  { name: 'The Bath', best: 'best2', about: 'Nine wet ones. Ducks, bubbles, and do mind the plughole.', done: 'Nice and clean', wet: true, holes: [
    { name: 'One Duck', par: 2, tee: [150, 300], cup: [850, 300], ducks: [[500, 130, 500, 470, 44, .9]] },
    { name: 'Dropped the Soap', par: 3, tee: [130, 490], cup: [870, 110], soaps: [[290, 40, 420, 520]], walls: [[500, 600, 500, 330]], cushions: [[500, 90, 42]] },
    { name: 'Bubble Trouble', par: 3, tee: [120, 300], cup: [880, 300], walls: [[500, 0, 500, 170], [500, 430, 500, 600]], bubbles: [[500, 215, 32], [500, 300, 40], [500, 385, 32], [660, 230, 36], [660, 370, 36], [340, 140, 30], [340, 460, 30], [780, 300, 30]] },
    { name: 'Down the Plughole', par: 3, tee: [120, 110], cup: [880, 490], walls: [[640, 0, 640, 600]], drains: [[390, 340, 190, 820, 120]], rugs: [[760, 330, 60]] },
    { name: 'Hot Tap, Cold Tap', par: 3, tee: [110, 300], cup: [890, 300], jets: [[290, 0, 150, 600, 0, 560, 1.7], [560, 0, 150, 600, 0, -560, 2.3]], cushions: [[500, 60, 34], [500, 540, 34]] },
    { name: 'The Sponge Gates', par: 3, tee: [110, 470], cup: [890, 130], walls: [[370, 0, 370, 380], [650, 220, 650, 600], [370, 540, 370, 600], [650, 0, 650, 60]], gates: [[370, 380, 370, 540, 1.6], [650, 60, 650, 220, 2.1]] },
    { name: 'Duck Parade', par: 4, tee: [110, 520], cup: [880, 90], ducks: [[300, 110, 300, 490, 40, .8], [500, 490, 500, 110, 46, .6], [700, 110, 700, 490, 40, 1]], soaps: [[400, 0, 200, 600]], bubbles: [[800, 200, 34], [880, 210, 34]] },
    { name: 'Toothpaste Twist', par: 4, tee: [100, 90], cup: [500, 300], walls: [[200, 0, 200, 440], [200, 440, 780, 440], [780, 440, 780, 170], [780, 170, 370, 170], [370, 170, 370, 290]], soaps: [[210, 455, 680, 145]], jets: [[800, 180, 190, 260, 0, -300, 2.6]], bubbles: [[600, 85, 32]] },
    { name: 'The Whole Tub', par: 5, tee: [110, 300], cup: [900, 300], walls: [[330, 0, 330, 210], [330, 390, 330, 600], [780, 170, 780, 430]], gates: [[330, 210, 330, 390, 2]], ducks: [[620, 90, 620, 510, 44, .8]], drains: [[480, 300, 95, 900, 90]], puddles: [[900, 510, 62]], bubbles: [[690, 200, 34], [690, 400, 34]] },
  ] },
];
export const duckAt = ([x1, y1, x2, y2, , v], t) => { const q = .5 - Math.cos(t * v) / 2; return [x1 + (x2 - x1) * q, y1 + (y2 - y1) * q, (x2 - x1) * Math.sin(t * v) * v / 2, (y2 - y1) * Math.sin(t * v) * v / 2]; };
export const jetOn = (j, t) => Math.floor(t / j[6]) % 2 === 0, gateShut = (g, t) => Math.floor(t / g[4]) % 2 === 0;
export const tee = (hole, t = 0) => ({ l: hole, x: hole.tee[0], y: hole.tee[1], vx: 0, vy: 0, z: 1, t, back: [...hole.tee], sunk: 0, hop: 0, popped: [], events: [] });
export const rolling = (s) => Math.hypot(s.vx, s.vy) > 4 || s.sunk || s.z < 1;
/** Rolls the ball s on by dt seconds. What happened goes in s.events as [name, x, y, how hard]. */
export function roll(s, dt) {
  const l = s.l, say = (...e) => s.events.push(e); s.events.length = 0; s.t += dt; if (s.z < 1) s.z = Math.min(1, s.z + dt * 2.2); if (s.sunk) { s.sunk += dt; return; }
  const wall = (x1, y1, x2, y2, r = 10, b = .82, spin = 0, cx = 0, cy = 0) => { const dx = x2 - x1, dy = y2 - y1, u = clamp(((s.x - x1) * dx + (s.y - y1) * dy) / (dx * dx + dy * dy || 1), 0, 1), px = x1 + dx * u, py = y1 + dy * u, nx = s.x - px, ny = s.y - py, d = Math.hypot(nx, ny); if (d >= R + r || !d) return; const X = nx / d, Y = ny / d; s.x = px + X * (R + r); s.y = py + Y * (R + r); const wx = -spin * (py - cy), wy = spin * (px - cx), v = (s.vx - wx) * X + (s.vy - wy) * Y; if (v < 0) { s.vx -= (1 + b) * v * X; s.vy -= (1 + b) * v * Y; if (v < -60) say('wall', s.x, s.y, -v); } };
  const bounce = (x, y, r, kick, vx = 0, vy = 0) => { const dx = s.x - x, dy = s.y - y, d = Math.hypot(dx, dy) || 1; if (d >= r + R) return false; const X = dx / d, Y = dy / d; s.x = x + X * (r + R); s.y = y + Y * (r + R); const v = (s.vx - vx) * X + (s.vy - vy) * Y; if (v < 0) { s.vx -= 2.05 * v * X; s.vy -= 2.05 * v * Y; } s.vx += X * kick; s.vy += Y * kick; return true; };
  const m = 6, q = dt / m; for (let i = 0; i < m; i++) {
    s.x += s.vx * q; s.y += s.vy * q; let f = .62, push = false; const inside = ([x, y, w, hh]) => s.x > x && s.x < x + w && s.y > y && s.y < y + hh;
    for (const [x, y, r] of l.rugs ?? []) if (Math.hypot(s.x - x, s.y - y) < r) f = 3.4; for (const b of l.slides ?? []) if (inside(b)) { s.vx += b[4] * q; s.vy += b[5] * q; f = .3; push = true; }
    for (const b of l.soaps ?? []) if (inside(b)) f = .16; for (const b of l.jets ?? []) if (inside(b) && jetOn(b, s.t)) { s.vx += b[4] * q; s.vy += b[5] * q; push = true; }
    for (const [x, y, r, ox, oy] of l.drains ?? []) { const dx = x - s.x, dy = y - s.y, d = Math.hypot(dx, dy) || 1; if (d < r) { const g = 420 * (1 - d / r) + 90; s.vx += (dx / d * g - dy / d * g * .5) * q; s.vy += (dy / d * g + dx / d * g * .5) * q; push = true; f = 1.1; if (d < 26) { say('drain', x, y); s.x = ox; s.y = oy; s.vx = (Math.floor(s.t * 7) % 3 - 1) * 60; s.vy = 210; s.z = .3; return; } } }
    const sp = Math.hypot(s.vx, s.vy), ns = Math.max(0, sp - (sp * f + (push ? 0 : f === .16 ? 12 : 22)) * q); if (sp) { s.vx *= ns / sp; s.vy *= ns / sp; } wall(0, 0, W, 0); wall(0, H, W, H); wall(0, 0, 0, H); wall(W, 0, W, H); for (const w of l.walls ?? []) wall(...w, 13); for (const g of l.gates ?? []) if (gateShut(g, s.t)) wall(g[0], g[1], g[2], g[3], 11, .7);
    for (const [j, [x, y, r]] of (l.cushions ?? []).entries()) if (bounce(x, y, r, 130)) say('cushion', s.x, s.y, j);
    for (const [j, d] of (l.ducks ?? []).entries()) { const [x, y, vx, vy] = duckAt(d, s.t); if (bounce(x, y, d[4], 60, vx, vy)) say('duck', x, y, j); }
    for (const [j, [x, y, r]] of (l.bubbles ?? []).entries()) if (!s.popped.includes(j) && bounce(x, y, r, 20)) { s.popped = [...s.popped, j]; s.vx *= .7; s.vy *= .7; say('pop', x, y, r); }
    for (const [x, y, len, v] of l.socks ?? []) for (const o of [0, Math.PI / 2]) { const a = s.t * v + o; wall(x - Math.cos(a) * len, y - Math.sin(a) * len, x + Math.cos(a) * len, y + Math.sin(a) * len, 9, .7, v, x, y); }
    for (const [x, y, r] of l.puddles ?? []) if (Math.hypot(s.x - x, s.y - y) < r * .82) { say('splash', s.x, s.y); [s.x, s.y] = s.back; s.vx = s.vy = 0; s.z = .01; return; }
    if (!s.hop) for (const [a, b, c2, d] of l.tunnels ?? []) for (const [x, y, X, Y] of [[a, b, c2, d], [c2, d, a, b]]) if (Math.hypot(s.x - x, s.y - y) < 25) { say('tunnel', x, y); s.x = X; s.y = Y; s.hop = .7; break; }
    const dx = l.cup[0] - s.x, dy = l.cup[1] - s.y, d = Math.hypot(dx, dy), v = Math.hypot(s.vx, s.vy); if (d < 34 && v < 420) { s.vx += dx * 22 * q; s.vy += dy * 22 * q; } if (d < 15 && v < 520) { s.sunk = .01; [s.x, s.y] = l.cup; say('in', s.x, s.y); return; }
  }
  s.hop = Math.max(0, s.hop - dt); if (Math.hypot(s.vx, s.vy) < 9 && ![...(l.slides ?? []), ...(l.jets ?? []).filter((j) => jetOn(j, s.t))].some(([x, y, w, hh]) => s.x > x && s.x < x + w && s.y > y && s.y < y + hh) && !(l.drains ?? []).some(([x, y, r]) => Math.hypot(s.x - x, s.y - y) < r)) s.vx = s.vy = 0;
}
export const hit = (s, a, power) => { s.back = [s.x, s.y]; s.vx = Math.cos(a) * power; s.vy = Math.sin(a) * power; };
