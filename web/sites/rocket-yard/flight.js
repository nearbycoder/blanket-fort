// The sums. Weights are in tonnes, push is how many tonnes it can hold up, heights in kilometres, time in seconds.
// It is real rocket science on a slightly smaller planet, so a rocket this silly can still get somewhere.
export const PARTS = {
  // Noses (9: 3 original + 6 new)
  cone: { kind: 'nose', name: 'Pointy nose', w: .15, tall: 62 },
  bunnynose: { kind: 'nose', name: 'Bunny nose', w: .2, tall: 74 },
  brolly: { kind: 'nose', name: 'Umbrella', w: .1, tall: 56, blunt: 1.8 },
  dome: { kind: 'nose', name: 'Star dome', w: .18, tall: 58 },
  needle: { kind: 'nose', name: 'Needle tip', w: .12, tall: 74, blunt: .75 },
  crown: { kind: 'nose', name: 'Gold crown', w: .22, tall: 62, blunt: 1.3 },
  catnose: { kind: 'nose', name: 'Cat nose', w: .2, tall: 68 },
  dish: { kind: 'nose', name: 'Radar dish', w: .18, tall: 66, blunt: 1.4 },
  lighthouse: { kind: 'nose', name: 'Beacon nose', w: .2, tall: 70 },

  // Rooms (18: 6 original + 12 new)
  cabin: { kind: 'room', name: 'Cockpit', w: .5, tall: 58, seats: 1 },
  tea: { kind: 'room', name: 'Tea room', w: .6, tall: 64, seats: 2 },
  slide: { kind: 'room', name: 'Slide', w: .45, tall: 66, seats: 2, wide: 1.25 },
  disco: { kind: 'room', name: 'Disco', w: .5, tall: 60, seats: 3 },
  garden: { kind: 'room', name: 'Garden', w: .55, tall: 64, seats: 1 },
  bath: { kind: 'room', name: 'Bath', w: .7, tall: 58, seats: 1 },
  library: { kind: 'room', name: 'Book nook', w: .55, tall: 60, seats: 2 },
  kitchen: { kind: 'room', name: 'Pancake bar', w: .55, tall: 62, seats: 2 },
  bunk: { kind: 'room', name: 'Cosy bunks', w: .5, tall: 64, seats: 3 },
  lab: { kind: 'room', name: 'Science lab', w: .55, tall: 62, seats: 2 },
  music: { kind: 'room', name: 'Band room', w: .55, tall: 60, seats: 3 },
  aquarium: { kind: 'room', name: 'Fish tank', w: .65, tall: 62, seats: 1 },
  bakery: { kind: 'room', name: 'Cake shop', w: .55, tall: 60, seats: 2 },
  cinema: { kind: 'room', name: 'Star cinema', w: .55, tall: 60, seats: 3 },
  gym: { kind: 'room', name: 'Bounce gym', w: .5, tall: 60, seats: 2 },
  telescope: { kind: 'room', name: 'Star deck', w: .5, tall: 64, seats: 2 },
  greenhouse: { kind: 'room', name: 'Veggie pod', w: .55, tall: 62, seats: 1 },
  ballpit: { kind: 'room', name: 'Ball pit', w: .5, tall: 60, seats: 3 },

  // Tanks (6: 2 original + 4 new)
  small: { kind: 'tank', name: 'Small tank', w: .2, fuel: 1.6, tall: 54 },
  big: { kind: 'tank', name: 'Big tank', w: .4, fuel: 4, tall: 104 },
  mini: { kind: 'tank', name: 'Tiny tank', w: .1, fuel: .9, tall: 36 },
  jumbo: { kind: 'tank', name: 'Jumbo tank', w: .55, fuel: 6.2, tall: 124 },
  twin: { kind: 'tank', name: 'Twin pods', w: .32, fuel: 3.0, tall: 74 },
  cryo: { kind: 'tank', name: 'Frosty tank', w: .38, fuel: 4.6, tall: 96 },

  // Engines (9: 3 original + 6 new)
  pop: { kind: 'engine', name: 'Fizzy engine', w: .12, push: 2.6, tall: 40 },
  engine: { kind: 'engine', name: 'Engine', w: .35, push: 7, tall: 46 },
  mighty: { kind: 'engine', name: 'Mighty engine', w: 1, push: 18, tall: 58 },
  ion: { kind: 'engine', name: 'Blue ion', w: .15, push: 3.4, tall: 42 },
  twineng: { kind: 'engine', name: 'Twin bells', w: .55, push: 11, tall: 50 },
  quad: { kind: 'engine', name: 'Quad cluster', w: 1.2, push: 24, tall: 62 },
  titan: { kind: 'engine', name: 'Mega five', w: 1.5, push: 32, tall: 66 },
  bubble: { kind: 'engine', name: 'Bubble jet', w: .18, push: 4.2, tall: 44 },
  sparkler: { kind: 'engine', name: 'Star jet', w: .45, push: 9.2, tall: 48 },

  // Clever bits (6: 2 original + 4 new)
  ring: { kind: 'ring', name: 'Let-go ring', w: .08, tall: 16 },
  chute: { kind: 'chute', name: 'Parachute', w: .1, tall: 30 },
  goldring: { kind: 'ring', name: 'Snap ring', w: .06, tall: 14 },
  heavyring: { kind: 'ring', name: 'Heavy ring', w: .12, tall: 20 },
  bigchute: { kind: 'chute', name: 'Triple chute', w: .15, tall: 34 },
  balloon: { kind: 'chute', name: 'Float pack', w: .14, tall: 32 },
};

export const SIDES = {
  // 4 original + 8 new = 12
  fins: { name: 'Fins', w: .12, steady: 1 },
  wings: { name: 'Wings', w: .25, steady: .55 },
  boosters: { name: 'Boosters', w: .5, fuel: 2.6, push: 15 },
  lights: { name: 'Fairy lights', w: .02 },
  bigfins: { name: 'Swept fins', w: .18, steady: 1.45 },
  gridfins: { name: 'Grid fins', w: .1, steady: 1.2 },
  shuttle: { name: 'Delta wings', w: .32, steady: .85 },
  miniboost: { name: 'Mini boost', w: .28, fuel: 1.5, push: 9 },
  megaboost: { name: 'Giant boost', w: .8, fuel: 4.5, push: 24 },
  solar: { name: 'Solar wings', w: .08, steady: .2 },
  bunting: { name: 'Party flags', w: .02 },
  pods: { name: 'Star pods', w: .06, steady: .3 },
};

export const GO = 2.65, ISP = 215, SHOWN = 7.8 / GO; // GO is orbit speed here. SHOWN turns it into what a real rocket needs
const G = .0098;
export function ready(stack) { // a rocket about to fly, bottom bit first
  const parts = stack.map((p, i) => ({ ...p, i, d: PARTS[p.k], fuel: PARTS[p.k].fuel ?? 0, sideFuel: SIDES[p.side]?.fuel ?? 0, on: true }));
  return { parts, h: 0, x: 0, vx: 0, vy: 0, a: 0, spin: 0, t: 0, lift: false, best: 0, fast: 0, state: 'pad', dropped: 0, loops: 0, turn: 0 };
}
const bits = (r) => r.parts.filter((p) => p.on); // top to bottom
export const weight = (r) => bits(r).reduce((s, p) => s + p.d.w + p.fuel + (p.side ? SIDES[p.side].w : 0) + p.sideFuel, 0);
export const stage = (r) => { const b = bits(r); let i = b.length - 1; while (i >= 0 && b[i].d.kind !== 'ring') i--; return b.slice(i + 1); };
export const canDrop = (r) => bits(r).some((p) => p.d.kind === 'ring');
export const motor = (r) => { const s = stage(r), e = s.at(-1); return e?.d.kind === 'engine' ? e : null; };
export const fuelLeft = (r) => stage(r).reduce((s, p) => s + p.fuel, 0);
export function push(r) { const e = motor(r); return (e && fuelLeft(r) > 0 ? e.d.push : 0) + bits(r).reduce((s, p) => s + (p.sideFuel > 0 ? (SIDES[p.side]?.push ?? 0) : 0), 0); }
export function steady(r) { // is it steadier than an arrow, or wobblier than a jelly?
  const b = bits(r); if (!b.length) return 1; let y = 0, m = 0, my = 0, f = 0, fy = 0; for (const p of [...b].reverse()) { const mid = y + p.d.tall / 2, w = p.d.w + p.fuel + (p.side ? SIDES[p.side].w : 0) + p.sideFuel; m += w; my += w * mid; const s = SIDES[p.side]?.steady ?? 0; f += s; fy += s * mid; y += p.d.tall; } const c = my / m; return f ? .15 + Math.min(1.4, f * .8) * (c - fy / f) / y * 2.2 : -.16 - y / 2600; }
export function drop(r) { const s = stage(r), b = bits(r), ring = b[b.indexOf(s[0]) - 1]; const gone = [...(ring ? [ring] : []), ...s]; if (!ring) return []; gone.forEach((p) => { p.on = false; }); r.dropped++; return gone; }
export function step(r, dt, steer = 0) {
  if (r.state === 'done') return; const air = Math.exp(-r.h / 7.5), v = Math.hypot(r.vx, r.vy), m = weight(r), T = push(r), e = motor(r); r.t += dt; if (T > 0 && r.state === 'pad') r.state = 'up';
  const plan = r.h < 9 ? 0 : 1.42 * Math.min(1, ((r.h - 9) / 120)) ** .62, st = r.st ??= steady(r), wind = Math.sin(r.t * .9) * .014 + Math.sin(r.t * .37 + 2) * .012, thick = Math.min(1, air * v * v * 14); // fins only work in air
  if (r.lift) { const off = r.a - plan; r.spin += (-(Math.max(0, st) * thick * .7 + .06 * (1 - air) + .004) * off - r.spin * (.4 + thick * .3) + (st < 0 ? -st * thick * off * 1.5 + wind * thick * 1.3 : wind * thick * .25) + steer * .075) * dt; r.spin = Math.max(-.55, Math.min(.55, r.spin)); if (T <= 0 && r.h > 20) r.spin *= 1 - Math.min(1, dt * .2); r.a += r.spin * dt; r.turn += r.spin * dt; if (Math.abs(r.turn) > 6.28) { r.turn -= 6.28 * Math.sign(r.turn); r.loops++; } }
  if (e && T > 0 && fuelLeft(r) > 0) { let use = e.d.push / ISP * dt; for (const p of stage(r)) { const q = Math.min(p.fuel, use); p.fuel -= q; use -= q; } }
  for (const p of bits(r)) if (p.sideFuel > 0) p.sideFuel = Math.max(0, p.sideFuel - (SIDES[p.side]?.push ?? 15) / 200 * dt);
  const b = bits(r), blunt = (b[0]?.d.kind === 'nose' ? b[0].d.blunt ?? 1 : 2.4) + b.reduce((s, p) => s + (p.side && !['lights', 'bunting'].includes(p.side) ? .25 : 0) + (p.d.wide ? .2 : 0), 0), dragK = 5 * blunt * air * v / m * G, g = G * (1 - Math.min(1, (r.vx / GO) ** 2)) * (6371 / (6371 + r.h)) ** 2; let ax = Math.sin(r.a) * T / m * G - dragK * r.vx, ay = Math.cos(r.a) * T / m * G - dragK * r.vy - g;
  if (!r.lift) { if (ay <= 0) return; r.lift = true; } r.vx += ax * dt; r.vy += ay * dt; r.h += r.vy * dt; r.x += r.vx * dt; r.best = Math.max(r.best, r.h); r.fast = Math.max(r.fast, v); if (r.h > 100 && r.vy > -.02) { if (v >= GO * 1.33) r.state = 'moon'; else if (v >= GO * .97 && T <= 0 && !canDrop(r)) r.state = 'orbit'; } if (r.h <= 0 && r.vy < 0) { r.h = 0; r.state = 'done'; }
}
// Flies the whole thing with nobody steering. Used to try things out.
export function fly(stack, steer = (r) => -(r.a - 0) * 0) { const r = ready(stack); for (let i = 0; i < 40000 && !['done', 'moon', 'orbit'].includes(r.state); i++) { step(r, .05, steer(r)); if (push(r) <= 0 && r.lift && canDrop(r)) { drop(r); r.st = null; } if (!r.lift && r.t > 5) break; } return { state: r.state, km: r.best, fast: r.fast, loops: r.loops, lift: r.lift, t: r.t }; }
