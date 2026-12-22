// The ice, the slider and the ones standing at the far end. Sums only.
export const HALF = 52, PINS = 720, R = 11, r = 7.5, GAP = 29;
export const RACK = [0, 1, 2, 3].flatMap((row) => Array.from({ length: row + 1 }, (_, i) => [(i - row / 2) * GAP, PINS + row * GAP * .866]));
// Who slides. heavy pushes harder, curl leans further, pace is how quick off the mark.
export const SLIDERS = {
  pudding: { name: 'Pudding', say: 'Round, cheerful and good at everything.', need: 0, heavy: 1, curl: 1, pace: 1 },
  dumpling: { name: 'Dumpling', say: 'Very round. Slow to start and hard to stop.', need: 6, heavy: 1.700, curl: .7, pace: .88 },
  twizzle: { name: 'Twizzle', say: 'Leans round corners like a leaf in the wind.', need: 14, heavy: .9, curl: 1.900, pace: .95 },
  zip: { name: 'Zip', say: 'Has gone. Oh, there. No, gone again.', need: 23, heavy: .85, curl: 1, pace: 1.250 },
  queen: { name: 'Queen Waddle', say: 'Heavy, quick and bendy. She practises at night.', need: 33, heavy: 1.500, curl: 1.500, pace: 1.120 },
};
// Trick lanes. post [x, z, r]  drift [x, z, wide, long]  zip [x, z, wide, long, sideways push]  hole [x, z, wide, long]  ramp [x, z, wide, long, high]  walrus [z, how far, how fast]  fish [x, z]
export const TRICKS = [
  { name: 'Hello, Penguins', say: 'Just slide. They have been waiting.', at: [[-12, 420], [12, 420], [0, 445]], sides: true, goes: 2, fish: [[0, 250]] },
  { name: 'The Conga Line', say: 'One behind the other. How many can you get?', at: [0, 1, 2, 3, 4, 5].map((i) => [0, 480 + i * 34]), sides: true, goes: 2, fish: [[-20, 280], [20, 340]] },
  { name: 'Off the Side', say: 'Something is in the way. The walls are bouncy.', at: [[0, 640], [-14, 665], [14, 665]], sides: true, goes: 3, post: [[0, 470, 17]], fish: [[-34, 330], [34, 330]] },
  { name: 'Upsy-daisy', say: 'A ramp. Go fast enough to clear the water.', at: [[0, 700], [-15, 726], [15, 726], [0, 752]], sides: true, goes: 3, ramp: [[0, 380, 70, 70, 17]], hole: [[0, 460, 104, 60]], fish: [[0, 500]] },
  { name: 'Snowdrift', say: 'Deep snow in the middle. Go round it, or go fast.', at: [[0, 690], [-15, 716], [15, 716], [-30, 742], [30, 742]], sides: true, goes: 3, drift: [[0, 380, 56, 150]], fish: [[-38, 420], [38, 420]] },
  { name: 'Two Best Friends', say: 'They wanted to stand apart, to see what would happen.', at: [[-32, 700], [32, 700]], sides: true, goes: 3, fish: [[0, 300], [-32, 520], [32, 520]] },
  { name: 'Mr Tusk Is Crossing', say: 'He is on holiday. Walruses live at the other end of the world.', at: [[0, 690], [-15, 716], [15, 716], [0, 742]], sides: true, goes: 3, walrus: [[460, 34, 1.100]], fish: [[-30, 460], [30, 460]] },
  { name: 'The Bend', say: 'Give it a twist, and lean while it slides.', at: [[36, 690], [36, 718], [22, 704]], sides: true, goes: 3, post: [[26, 400, 15], [40, 430, 13], [15, 530, 11]], fish: [[-30, 480]] },
  { name: 'Slippy Strip', say: 'The shiny bit pushes you sideways. Aim for where you will end up.', at: [[-28, 690], [-14, 714], [-34, 720]], sides: true, goes: 3, zip: [[0, 330, 104, 150, -150]], post: [[-26, 560, 13]], fish: [[34, 360]] },
  { name: 'Hopscotch', say: 'Ramp, water, ramp, water. Do not slow down.', at: [[0, 730], [-15, 756], [15, 756]], sides: true, goes: 3, ramp: [[0, 250, 66, 60, 15], [0, 470, 66, 60, 16]], hole: [[0, 316, 104, 44], [0, 536, 104, 56]], fish: [[0, 340], [0, 562]] },
  { name: 'Pinball Penguins', say: 'Bounce off everything. It is encouraged.', at: [[-34, 640], [0, 690], [34, 640], [-18, 740], [18, 740]], sides: true, goes: 3, post: [[-24, 420, 12], [24, 420, 12], [0, 520, 11]], fish: [[0, 420], [-36, 500], [36, 500]] },
  { name: 'Two Mr Tusks', say: 'His brother has come to help. He is not helping.', at: RACK.slice(0, 6), sides: true, goes: 3, walrus: [[380, 32, 1.300], [560, -32, .9]], fish: [[0, 470]] },
  { name: 'The Needle', say: 'Between the ice towers. Breathe in.', at: [[0, 680], [0, 712], [0, 744], [-18, 728], [18, 728]], sides: false, goes: 3, post: [[-38, 440, 15], [38, 440, 15], [-35, 560, 13], [35, 560, 13]], fish: [[0, 440], [0, 560]] },
  { name: 'Over and Round', say: 'Everything at once. You can do it.', at: RACK, sides: true, goes: 4, ramp: [[0, 260, 60, 66, 17]], hole: [[0, 332, 104, 60]], walrus: [[560, 30, 1]], drift: [[-36, 470, 26, 90], [36, 470, 26, 90]], fish: [[0, 360], [-30, 560], [30, 560]] },
];
export const RACKED = { at: RACK, goes: 2 };
const stand = ([x, z], i, a) => ({ x: x + (a.length > 9 ? Math.random() * 3 - 1.500 : 0), z, vx: 0, vz: 0, y: 0, vy: 0, down: 0, away: false, turn: 0, vt: 0, i, x0: x, z0: z, hop: 0 });
export function set(lane, sides = lane.sides) { return { lane, sides, pins: lane.at.map(stand), me: null, t: 0, news: [], fish: (lane.fish ?? []).map(([x, z]) => ({ x, z, got: false })), slid: false }; }
export function slide(g, { x = 0, aim = 0, power = .7, twist = 0, who = SLIDERS.pudding }) { const v = (330 + power * 400) * who.pace; g.me = { x, z: 0, y: 0, vx: Math.sin(aim) * v, vz: Math.cos(aim) * v, vy: 0, twist, who, lean: 0, spin: 0, turn: 0, done: false, wet: false, ditch: false, t: 0, still: 0 }; g.slid = true; }
export const walrus = (g, w) => Math.sin(g.t * w[2]) * w[1];
const over = (q, x, z) => Math.abs(x - q[0]) < q[2] / 2 && z > q[1] && z < q[1] + q[3];
export function tick(g, dt) {
  g.t += dt; g.news.length = 0; const m = g.me, L = g.lane, bump = (o, X, Z, Rr, e, kind) => { const dx = o.x - X, dz = o.z - Z, d = Math.hypot(dx, dz); if (d >= Rr || !d) return; const nx = dx / d, nz = dz / d, v = o.vx * nx + o.vz * nz; o.x = X + nx * Rr; o.z = Z + nz * Rr; if (v < 0) { o.vx -= (1 + e) * v * nx; o.vz -= (1 + e) * v * nz; if (v < -40) g.news.push([kind, o, -v]); } };
  if (m && !m.done) {
    m.t += dt; let v = Math.hypot(m.vx, m.vz), f = 26, floor = 0; const air = () => m.y > floor + .5;
    for (const q of L.ramp ?? []) if (over(q, m.x, m.z)) floor = Math.max(floor, (m.z - q[1]) / q[3] * q[4]);
    if (m.y <= floor + .01) { const rise = floor - m.y; m.y = floor; m.vy = floor > 0 ? Math.max(m.vy, rise / dt) : 0; } else { m.vy -= 1000 * dt; m.y = Math.max(floor, m.y + m.vy * dt); if (m.y === floor && m.vy < -60) { g.news.push(['thump', m, -m.vy]); m.vy = 0; } }
    if (floor > 0) m.vy = (() => { const q = L.ramp.find((k) => over(k, m.x, m.z)); return q[4] / q[3] * m.vz; })();
    if (!air() && !m.ditch) { for (const q of L.drift ?? []) if (over(q, m.x, m.z)) { f = 420; if (Math.random() < .3) g.news.push(['snow', m]); } for (const q of L.zip ?? []) if (over(q, m.x, m.z)) { m.vx += q[4] * dt; f = 0; } for (const q of L.hole ?? []) if (over(q, m.x, m.z)) { m.wet = m.done = true; g.news.push(['splash', m]); return; } }
    if (!m.ditch && !air()) m.vx += (m.twist * 34 + m.lean * 62) * m.who.curl * dt * (1 + m.z / 700); m.spin += (m.twist * 5 + m.lean * 4 - m.spin) * dt * 3; m.turn += m.spin * dt; v = Math.hypot(m.vx, m.vz); const n = Math.max(0, v - f * dt); if (v) { m.vx *= n / v; m.vz *= n / v; } m.x += m.vx * dt; m.z += m.vz * dt;
    if (!m.ditch) { const s = Math.sign(m.x); if (g.sides) { if (Math.abs(m.x) > HALF - R) { m.x = s * (HALF - R); if (m.vx * s > 0) { if (m.vx * s > 24) g.news.push(['side', m, m.vx * s]); m.vx *= -.72; } } } else if (Math.abs(m.x) > HALF + 2) { m.ditch = true; m.x = s * (HALF + 11); m.vx = 0; m.vz *= .8; g.news.push(['ditch', m]); } }
    if (!air() && !m.ditch) { for (const q of L.post ?? []) bump(m, q[0], q[1], q[2] + R, .8, 'post'); for (const w of L.walrus ?? []) bump(m, walrus(g, w), w[0], 17 + R, .7, 'walrus'); } for (const q of g.fish) if (!q.got && Math.hypot(q.x - m.x, q.z - m.z) < 20) { q.got = true; g.news.push(['fish', q]); }
    m.still = v < 12 ? m.still + dt : 0; if (m.still > .4 || m.z > PINS + 230 || m.z < -60 || m.t > 9) m.done = true;
    if (!m.ditch && m.y < 26) for (const p of g.pins) if (!p.away) hit(g, m, p, R, p.down ? 8 : r, m.who.heavy, .3, .45);
  }
  const P = g.pins; for (let i = 0; i < P.length; i++) { const p = P[i]; if (p.away) continue; for (let j = i + 1; j < P.length; j++) if (!P[j].away && (p.down || P[j].down)) hit(g, p, P[j], p.down ? 8 : r, P[j].down ? 8 : r, .3, .3, .5);
    if (p.down) { p.down += dt; const v = Math.hypot(p.vx, p.vz), n = Math.max(0, v - 200 * dt); if (v) { p.vx *= n / v; p.vz *= n / v; } p.x += p.vx * dt; p.z += p.vz * dt; p.turn += p.vt * dt; p.vt *= 1 - 1.300 * dt; for (const q of L.post ?? []) bump(p, q[0], q[1], q[2] + 9, .6, 'tap'); if (Math.abs(p.x) > 60) { p.x = Math.sign(p.x) * 60; p.vx *= -.6; } if (p.z > PINS + 170) { p.z = PINS + 170; p.vz *= -.45; } } }
}
function hit(g, a, b, ra, rb, ma, mb, e) { const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), rr = ra + rb; if (d >= rr || !d) return; const nx = dx / d, nz = dz / d, o = rr - d, k = mb / (ma + mb); if (a !== g.me || true) { a.x -= nx * o * k * (a.down === 0 ? 0 : 1); a.z -= nz * o * k * (a.down === 0 ? 0 : 1); } b.x += nx * o * (1 - k); b.z += nz * o * (1 - k); const v = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz; if (v >= 0) return; const j = -(1 + e) * v / (1 / ma + 1 / mb); a.vx -= j / ma * nx; a.vz -= j / ma * nz; b.vx += j / mb * nx; b.vz += j / mb * nz; for (const p of [a, b]) if (p !== g.me && !p.down && -v > 14) { p.down = .001; p.vt = (Math.sin(p.i * 7 + v) * 8) + (p.vx > 0 ? 3 : -3); g.news.push(['bump', p, -v]); } }
export const quiet = (g) => (!g.me || g.me.done) && g.pins.every((p) => p.away || !p.down || Math.hypot(p.vx, p.vz) < 14);
export const downNow = (g) => g.pins.filter((p) => p.down && !p.away).length;

// ---------- ten-pin scores. rolls is a list of numbers; frames is how many turns there are (10 in a proper game).
export function sheet(rolls, frames = 10) {
  const out = []; let i = 0, sum = 0; for (let f = 0; f < frames; f++) { const a = rolls[i], b = rolls[i + 1], c = rolls[i + 2], last = f === frames - 1; if (a === undefined) { out.push({ balls: [], total: null }); continue; }
    if (last) { const balls = rolls.slice(i), need = a === 10 || a + b === 10 ? 3 : 2, full = balls.length >= need; if (full) sum += balls.reduce((p, q) => p + q, 0); out.push({ balls, total: full ? sum : null, full, last }); continue; }
    if (a === 10) { const ok = c !== undefined; if (ok) sum += 10 + b + c; out.push({ balls: [10], total: ok && out.every((q) => q.total !== null) ? sum : null, full: true, strike: true }); i += 1; } else if (b === undefined) { out.push({ balls: [a], total: null }); i += 1; } else { const sp = a + b === 10, ok = !sp || c !== undefined; if (ok) sum += a + b + (sp ? c : 0); out.push({ balls: [a, b], total: ok && out.every((q) => q.total !== null) ? sum : null, full: true, spare: sp }); i += 2; } }
  return out;
}
export const marks = (f) => { const o = []; let left = 10; f.balls.forEach((b, i) => { if (b === 10 && left === 10) { o.push('X'); left = 10; } else if (i && b === left && left < 10) { o.push('/'); left = 10; } else { o.push(b ? String(b) : '-'); left -= b; if (left <= 0) left = 10; } }); return o; };
