// The sums. Weights are in tonnes, push is how many tonnes it can hold up, heights in kilometres, time in seconds.
// It is real rocket science on a slightly smaller planet, so a rocket this silly can still get somewhere.
export const PARTS = {
  cone: { kind: 'nose', name: 'Pointy nose', w: .15, tall: 62 }, bunnynose: { kind: 'nose', name: 'Bunny nose', w: .2, tall: 74 }, brolly: { kind: 'nose', name: 'Umbrella', w: .1, tall: 56, blunt: 1.8 },
  cabin: { kind: 'room', name: 'Cockpit', w: .5, tall: 58, seats: 1 }, tea: { kind: 'room', name: 'Tea room', w: .6, tall: 64, seats: 2 }, slide: { kind: 'room', name: 'Slide', w: .45, tall: 66, seats: 2, wide: 1.25 }, disco: { kind: 'room', name: 'Disco', w: .5, tall: 60, seats: 3 }, garden: { kind: 'room', name: 'Garden', w: .55, tall: 64, seats: 1 }, bath: { kind: 'room', name: 'Bath', w: .7, tall: 58, seats: 1 },
  small: { kind: 'tank', name: 'Small tank', w: .2, fuel: 1.6, tall: 54 }, big: { kind: 'tank', name: 'Big tank', w: .4, fuel: 4, tall: 104 },
  pop: { kind: 'engine', name: 'Fizzy engine', w: .12, push: 2.6, tall: 40 }, engine: { kind: 'engine', name: 'Engine', w: .35, push: 7, tall: 46 }, mighty: { kind: 'engine', name: 'Mighty engine', w: 1, push: 18, tall: 58 },
  ring: { kind: 'ring', name: 'Let-go ring', w: .08, tall: 16 }, chute: { kind: 'chute', name: 'Parachute', w: .1, tall: 30 } };
export const SIDES = { fins: { name: 'Fins', w: .12, steady: 1 }, wings: { name: 'Wings', w: .25, steady: .55 }, boosters: { name: 'Boosters', w: .5, fuel: 2.6, push: 15 }, lights: { name: 'Fairy lights', w: .02 } };
export const GO = 2.65, ISP = 215, SHOWN = 7.8 / GO; // GO is orbit speed here. SHOWN turns it into what a real rocket needs
const G = .0098;
export function ready(stack) { // a rocket about to fly, bottom bit first
  const parts = stack.map((p, i) => ({ ...p, i, d: PARTS[p.k], fuel: PARTS[p.k].fuel ?? 0, sideFuel: p.side === 'boosters' ? SIDES.boosters.fuel : 0, on: true }));
  return { parts, h: 0, x: 0, vx: 0, vy: 0, a: 0, spin: 0, t: 0, lift: false, best: 0, fast: 0, state: 'pad', dropped: 0, loops: 0, turn: 0 };
}
const bits = (r) => r.parts.filter((p) => p.on); // top to bottom
export const weight = (r) => bits(r).reduce((s, p) => s + p.d.w + p.fuel + (p.side ? SIDES[p.side].w : 0) + p.sideFuel, 0);
export const stage = (r) => { const b = bits(r); let i = b.length - 1; while (i >= 0 && b[i].k !== 'ring') i--; return b.slice(i + 1); };
export const canDrop = (r) => bits(r).some((p) => p.k === 'ring');
export const motor = (r) => { const s = stage(r), e = s.at(-1); return e?.d.kind === 'engine' ? e : null; };
export const fuelLeft = (r) => stage(r).reduce((s, p) => s + p.fuel, 0);
export function push(r) { const e = motor(r); return (e && fuelLeft(r) > 0 ? e.d.push : 0) + bits(r).reduce((s, p) => s + (p.sideFuel > 0 ? SIDES.boosters.push : 0), 0); }
export function steady(r) { // is it steadier than an arrow, or wobblier than a jelly?
  const b = bits(r); if (!b.length) return 1; let y = 0, m = 0, my = 0, f = 0, fy = 0; for (const p of [...b].reverse()) { const mid = y + p.d.tall / 2, w = p.d.w + p.fuel + (p.side ? SIDES[p.side].w : 0) + p.sideFuel; m += w; my += w * mid; const s = SIDES[p.side]?.steady ?? 0; f += s; fy += s * mid; y += p.d.tall; } const c = my / m; return f ? .15 + Math.min(1.4, f * .8) * (c - fy / f) / y * 2.2 : -.16 - y / 2600; }
export function drop(r) { const s = stage(r), b = bits(r), ring = b[b.indexOf(s[0]) - 1]; const gone = [...(ring ? [ring] : []), ...s]; if (!ring && s.length !== b.length) return []; if (!ring) return []; gone.forEach((p) => { p.on = false; }); r.dropped++; return gone; }
export function step(r, dt, steer = 0) {
  if (r.state === 'done') return; const air = Math.exp(-r.h / 7.5), v = Math.hypot(r.vx, r.vy), m = weight(r), T = push(r), e = motor(r); r.t += dt; if (T > 0 && r.state === 'pad') r.state = 'up';
  const plan = r.h < 9 ? 0 : 1.42 * Math.min(1, ((r.h - 9) / 120)) ** .62, st = r.st ??= steady(r), wind = Math.sin(r.t * .9) * .014 + Math.sin(r.t * .37 + 2) * .012, thick = Math.min(1, air * v * v * 14); // fins only work in air
  if (r.lift) { const off = r.a - plan; r.spin += (-(Math.max(0, st) * thick * .7 + .06 * (1 - air) + .004) * off - r.spin * (.4 + thick * .3) + (st < 0 ? -st * thick * off * 1.5 + wind * thick * 1.3 : wind * thick * .25) + steer * .075) * dt; r.spin = Math.max(-.55, Math.min(.55, r.spin)); if (T <= 0 && r.h > 20) r.spin *= 1 - Math.min(1, dt * .2); r.a += r.spin * dt; r.turn += r.spin * dt; if (Math.abs(r.turn) > 6.28) { r.turn -= 6.28 * Math.sign(r.turn); r.loops++; } }
  if (e && T > 0 && fuelLeft(r) > 0) { let use = e.d.push / ISP * dt; for (const p of stage(r)) { const q = Math.min(p.fuel, use); p.fuel -= q; use -= q; } } for (const p of bits(r)) if (p.sideFuel > 0) p.sideFuel = Math.max(0, p.sideFuel - SIDES.boosters.push / 200 * dt);
  const b = bits(r), blunt = (b[0]?.d.kind === 'nose' ? b[0].d.blunt ?? 1 : 2.4) + b.reduce((s, p) => s + (p.side && p.side !== 'lights' ? .25 : 0) + (p.d.wide ? .2 : 0), 0), dragK = 5 * blunt * air * v / m * G, g = G * (1 - Math.min(1, (r.vx / GO) ** 2)) * (6371 / (6371 + r.h)) ** 2; let ax = Math.sin(r.a) * T / m * G - dragK * r.vx, ay = Math.cos(r.a) * T / m * G - dragK * r.vy - g;
  if (!r.lift) { if (ay <= 0) return; r.lift = true; } r.vx += ax * dt; r.vy += ay * dt; r.h += r.vy * dt; r.x += r.vx * dt; r.best = Math.max(r.best, r.h); r.fast = Math.max(r.fast, v); if (r.h > 100 && r.vy > -.02) { if (v >= GO * 1.33) r.state = 'moon'; else if (v >= GO * .97 && T <= 0 && !canDrop(r)) r.state = 'orbit'; } if (r.h <= 0 && r.vy < 0) { r.h = 0; r.state = 'done'; }
}
// Flies the whole thing with nobody steering. Used to try things out.
export function fly(stack, steer = (r) => -(r.a - 0) * 0) { const r = ready(stack); for (let i = 0; i < 40000 && !['done', 'moon', 'orbit'].includes(r.state); i++) { step(r, .05, steer(r)); if (push(r) <= 0 && r.lift && canDrop(r)) { drop(r); r.st = null; } if (!r.lift && r.t > 5) break; } return { state: r.state, km: r.best, fast: r.fast, loops: r.loops, lift: r.lift, t: r.t }; }
