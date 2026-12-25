// The bridge sums, with no drawing in them. y goes up, one square is one long step, and the path is at y = 0.
// Every piece is a stiff spring between two joins, and every join is a hinge. That is what real engineers call a truss.
export const KIND = {
  p: { name: 'Plank', max: 2.3, pull: 34, push: 30, m: .35, walk: true },
  b: { name: 'Beam', max: 2.9, pull: 60, push: 75, m: .3 },
  r: { name: 'Rope', max: 5.1, pull: 60, push: 0, m: .05 },
};
export const BEAST = { // weight, distance between front and back feet, steps a second
  m: { name: 'Mouse', w: .5, len: .22, v: 1.5 }, d: { name: 'Duck', w: 1, len: .1, v: 1.2 }, f: { name: 'Skater frog', w: 1.4, len: .35, v: 1.8 }, n: { name: 'Penguin', w: 1.6, len: .1, v: 1.1 }, s: { name: 'Sheep', w: 3, len: .5, v: 1.2 },
  p: { name: 'Trike pig', w: 4.5, len: .62, v: 1.35 }, c: { name: 'Cow', w: 7, len: .8, v: 1.1 }, b: { name: 'Unicycle bear', w: 10, len: .45, v: 1.25 }, h: { name: 'Tractor hippo', w: 15, len: .95, v: 1.05 }, e: { name: 'Elephant', w: 20, len: 1, v: 1.7 },
};
export const SEA = -3.1, H = 1 / 480, STIFF = 6000, Y = 'abcdefgh';
const xy = (s) => [parseInt(s[0], 36), Y.indexOf(s[1]) - 3]; // '4d' is four along, on the path
export const spots = (s) => (s ? s.split(' ') : []).map(xy), code = (p) => p.k + p.a[0].toString(36) + Y[p.a[1] + 3] + p.b[0].toString(36) + Y[p.b[1] + 3], pieces = (s) => (s ? s.split(' ') : []).map((q) => ({ k: q[0], a: xy(q.slice(1)), b: xy(q.slice(3)) }));
export const long = (p) => Math.hypot(p.a[0] - p.b[0], p.a[1] - p.b[1]);

// land: { gap, up (height of the far side), hold: [[x, y]…], bob: [x, y] or null }
export function sim(land, list, parade) {
  const nodes = new Map(), at = ([x, y]) => { const k = `${x},${y}`; if (!nodes.has(k)) nodes.set(k, { x, y, x0: x, y0: y, vx: 0, vy: 0, m: .25, fx: 0, fy: 0, fix: false }); return nodes.get(k); };
  for (const h of [[0, 0], [land.gap, land.up], ...land.hold]) at(h).fix = true; const bob = land.bob && at(land.bob); if (bob) bob.fix = true;
  const bars = list.map((p) => { const a = at(p.a), b = at(p.b), L = long(p), K = KIND[p.k]; a.m += K.m * L / 2; b.m += K.m * L / 2; return { k: p.k, a, b, L, pull: K.pull, push: K.push / Math.max(1, L * .6), f: 0, bend: 0, u: 0, most: 0, dead: false }; }), all = [...nodes.values()];
  // the way across: the shortest walk along planks that always goes forwards, or as far as it gets
  const from = new Map([[at([0, 0]), null]]), queue = [at([0, 0])], goal = at([land.gap, land.up]); let far = queue[0]; while (queue.length) { const n = queue.shift(); if (n.x0 > far.x0) far = n; for (const b of bars) if (KIND[b.k].walk) for (const [p, q] of [[b.a, b.b], [b.b, b.a]]) if (p === n && q.x0 > n.x0 && !from.has(q)) { from.set(q, [n, b]); queue.push(q); } }
  const way = []; for (let n = from.has(goal) ? goal : far; from.get(n); n = from.get(n)[0]) way.unshift({ a: from.get(n)[0], b: n, bar: from.get(n)[1] }); let whole = 0; for (const w of way) { w.d = whole; whole += w.bar.L; } const joined = from.has(goal);
  let back = -.5; const beasts = parade.map((k) => { const B = BEAST[k[0]], b = { k, ...B, w: B.w * (+k.slice(1) || 1), d: back, x: back, y: 0, tilt: 0, state: 'walk', vx: 0, vy: 0 }; back -= B.len + .75; return b; });
  const S = { t: 0, nodes: all, bars, beasts, way, joined, events: [], done: null, snapped: [], broken: false };
  const foot = (d) => { if (d < 0) return { x: d, y: 0 }; if (d >= whole) return joined ? { x: land.gap + d - whole, y: land.up } : null; const w = way.find((q) => d < q.d + q.bar.L); if (w.bar.dead) return null; const u = (d - w.d) / w.bar.L; return { x: w.a.x + (w.b.x - w.a.x) * u, y: w.a.y + (w.b.y - w.a.y) * u, w, u }; };
  S.step = () => {
    S.t += H; const g = S.broken ? 10 : 3 * Math.min(1, S.t / .8), wind = land.wind ? land.wind * Math.min(1, S.t / .8) : 0; for (const n of all) { n.fx = wind ? wind * n.m * (1 + .35 * Math.sin(S.t * 2.7 + n.x * .8)) : 0; n.fy = -g * n.m; } if (bob) { bob.y = bob.y0 + Math.sin(S.t * 1.6) * .11 * Math.min(1, S.t); } for (const b of bars) b.bend = 0;
    if (S.t > 1.1) beasts.forEach((b, i) => {
      if (b.state === 'fall') { b.vy -= 10 * H; b.x += b.vx * H; b.y += b.vy * H; b.tilt += b.spin * H; if (b.y < SEA) { b.state = 'swim'; b.y = SEA; b.tilt = 0; S.events.push(['splash', b]); } return; } if (b.state === 'swim') { b.x += (Math.max(.75, Math.min(land.gap - .75, b.x)) - b.x) * 2 * H + Math.sin(S.t) * .1 * H; return; }
      const ahead = beasts[i - 1], next = b.d + b.v * H, stuck = (ahead && ahead.state === 'walk' && next > ahead.d - ahead.len - .5) || (S.broken && b.d < 0 && next > -.12); if (!stuck) b.d = next; b.still = stuck;
      const f = foot(b.d), r = foot(b.d - b.len); if (!f || !r) { b.state = 'fall'; b.vx = b.v * .4; b.vy = 1.4; b.spin = -2.5; S.events.push(['fall', b]); return; } b.x = (f.x + r.x) / 2; b.y = (f.y + r.y) / 2; b.tilt = Math.atan2(f.y - r.y, f.x - r.x);
      for (const q of [f, r]) if (q.w) { const w = b.w / 2; q.w.a.fy -= w * (1 - q.u); q.w.b.fy -= w * q.u; q.w.bar.bend += w * q.u * (1 - q.u) * q.w.bar.L; } if (b.d - b.len > whole + .3 && !b.over) { b.over = true; S.events.push(['over', b]); }
    });
    for (const b of bars) { if (b.dead) continue; const dx = b.b.x - b.a.x, dy = b.b.y - b.a.y, l = Math.hypot(dx, dy) || 1e-6, ux = dx / l, uy = dy / l; let F = STIFF / b.L * (l - b.L) + 14 * ((b.b.vx - b.a.vx) * ux + (b.b.vy - b.a.vy) * uy); if (b.k === 'r' && l < b.L) F = 0; b.a.fx += F * ux; b.a.fy += F * uy; b.b.fx -= F * ux; b.b.fy -= F * uy; b.f += (F - b.f) * .06; b.u = (b.f > 0 ? b.f / b.pull : b.push ? -b.f / b.push : 0) + b.bend / 5.5; b.most = Math.max(b.most, b.u); if (b.u > 1) { b.dead = true; b.why = b.bend / 5.5 > .5 ? 'bend' : b.f > 0 ? 'pull' : 'push'; S.snapped.push(b); S.events.push(['snap', b]); if (way.some((w) => w.bar === b)) S.broken = true; } }
    for (const n of all) { if (n.fix) continue; n.vx += n.fx / n.m * H; n.vy += n.fy / n.m * H; n.vx *= 1 - .8 * H; n.vy *= 1 - .8 * H; if (n.y < SEA) { n.vy += 26 * H * Math.min(1, (SEA - n.y) * 4); n.vx *= 1 - 3 * H; n.vy *= 1 - 5 * H; } n.x += n.vx * H; n.y += n.vy * H; }
    // a flat road that has dropped right into the river is not a bridge any more
    if (!S.broken && way.some((w) => w.b.y < SEA + .3)) S.broken = true; if (beasts.some((b) => b.state === 'walk' && b.y < SEA + .15)) for (const b of beasts) if (b.state === 'walk' && b.y < SEA + .15) { b.state = 'swim'; S.broken = true; S.events.push(['splash', b]); }
    if (!S.done) { if (beasts.length && beasts.every((b) => b.over)) S.done = 'win'; else if (beasts.some((b) => b.state === 'swim') || S.broken) { S.end ??= S.t + 3.2; if (S.t > S.end) S.done = 'wet'; } else if (S.t > 60) S.done = 'wet'; }
  };
  return S;
}
export const run = (land, list, parade) => { const s = sim(land, list, parade); while (!s.done) { s.step(); s.events.length = 0; } return s; };
