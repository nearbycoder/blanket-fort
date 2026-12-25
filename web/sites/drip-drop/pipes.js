// Pipes: how water runs, and how a level is grown. No drawing in here.
// Sides are bits: 1 up, 2 right, 4 down, 8 left. A piece is { b: its shape, r: quarter turns, lock, valve, open, x }.
// x is a crossing (two pipes that do not mix). Taps sit above the top row, thirsty friends below the bottom row.
// Colours are bits as well, so mixing is just adding: 1 blue, 2 pink, 4 yellow, 3 purple, 5 green, 6 orange.
export const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
export const turn = (b, r) => ((b << r) | (b >> (4 - r))) & 15;
export function dice(seed) { let a = seed >>> 0; const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.n = (n) => Math.floor(f() * n); f.mix = (l) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = f.n(i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; }; return f; }
// The openings of a piece, as separate pipes inside one square.
export const holes = (p) => (!p ? [] : p.x ? [5, 10] : p.valve && !p.open ? [] : [turn(p.b, p.r)]);

// Follow the water. Every wet pipe gets { from: the side it came in, up: the pipe before it, col }, and leaks are listed.
export function flow(L) {
  const { w, h, cells } = L, wet = new Map(), leaks = [], fed = L.goals.map(() => ({ col: 0, dry: true, leak: false })), pool = [];
  for (const s of L.taps) {
    const mine = { col: 0, leak: false, keys: [], goals: [] }, q = []; const visit = (i, side, up) => { const a = holes(cells[i]), g = a.findIndex((m) => m & (1 << side)); if (g < 0) return false; const k = i * 2 + g; if (!wet.has(k)) { wet.set(k, { from: side, up, pool: null, col: 0, i, m: a[g] }); mine.keys.push(k); q.push(k); } return true; };
    const old = (() => { const g = holes(cells[s.x]).findIndex((m) => m & 1); return g < 0 ? null : wet.get(s.x * 2 + g)?.pool; })();
    if (old) { old.col |= s.col; s.pool = old; continue; }
    mine.col = s.col; s.pool = mine; pool.push(mine); if (!visit(s.x, 0, -1)) { s.shut = true; mine.shut = true; continue; } s.shut = false;
    while (q.length) { const k = q.shift(), n = wet.get(k), x = n.i % w, y = Math.floor(n.i / w); n.pool = mine; for (let d = 0; d < 4; d++) { if (!(n.m & (1 << d)) || (d === n.from && n.up >= 0)) continue; const X = x + DX[d], Y = y + DY[d]; if (Y < 0) { const t = L.taps.find((t2) => t2.x === X); if (!t) { mine.leak = true; leaks.push([n.i, d, k]); } continue; } if (Y >= h) { const g = L.goals.findIndex((z) => z.x === X); if (g < 0) { mine.leak = true; leaks.push([n.i, d, k]); } else { mine.goals.push(g); fed[g] = { pool: mine, key: k, dry: false }; } continue; } const c = X < 0 || X >= w ? null : cells[Y * w + X]; if (c?.valve && !c.open && c.b & (1 << ((d + 2) % 4))) continue; if (!c || !visit(Y * w + X, (d + 2) % 4, k)) { mine.leak = true; leaks.push([n.i, d, k]); } } }
  }
  for (const n of wet.values()) n.col = n.pool.col; for (const f of fed) if (f.pool) { f.col = f.pool.col; f.leak = f.pool.leak; }
  return { wet, leaks, fed, won: L.goals.every((g, i) => !fed[i].dry && !fed[i].leak && fed[i].col === g.col) };
}

// Grow a level: first the answer (branching pipes from each tap to its friends), then the spare bits, then a good shake.
export function grow(seed, o) {
  for (let go = 0; go < 400; go++) {
    const R = dice(seed + go * 7919), { w, h } = o, use = Array(w * h).fill(0), owner = Array(w * h).fill(-1), cross = new Set(), taps = [], goals = [], nets = o.nets, tx = R.mix([...Array(w).keys()]), gx = R.mix([...Array(w).keys()]); let bad = false;
    const spread = (list, n) => { const c = list.slice(0, n); return c.every((a, i) => c.every((b, j) => i === j || Math.abs(a - b) > (w > 4 ? 1 : 0))) ? c : null; };
    const nT = nets.reduce((a, n) => a + n.from.length, 0), nG = nets.reduce((a, n) => a + n.to, 0), T = spread(tx, nT), G = spread(gx, nG); if (!T || !G) continue;
    // a colour to itself keeps to its own side more often, so sort them now and then
    if (nets.length > 1 && R() < .7) { T.sort((a, b) => a - b); G.sort((a, b) => a - b); } let ti = 0, gi = 0;
    for (let n = 0; n < nets.length && !bad; n++) {
      const N = nets[n], ends = [...N.from.map((col) => { const x = T[ti++]; taps.push({ x, col }); return [x, 1]; }), ...Array.from({ length: N.to }, () => { const x = G[gi++]; goals.push({ x, col: N.from.reduce((a, b) => a | b, 0) }); return [(h - 1) * w + x, 4]; })], later = new Set([...T.slice(ti), ...G.slice(gi).map((x) => (h - 1) * w + x)]);
      const root = ends[0][0]; if (owner[root] >= 0) { bad = true; break; } const up = new Map([[root, null]]), st = [root];
      while (st.length) { const i = R() < o.twist ? st.at(-1) : st[R.n(st.length)], x = i % w, y = Math.floor(i / w), opts = []; for (let d = 0; d < 4; d++) { let X = x + DX[d], Y = y + DY[d], over = null; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; let j = Y * w + X; if (owner[j] >= 0) { if (!o.cross || cross.has(j) || use[j] !== (d % 2 ? 5 : 10) || Y === 0 || Y === h - 1) continue; over = j; X += DX[d]; Y += DY[d]; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; j = Y * w + X; if (owner[j] >= 0) continue; } if (later.has(j) || up.has(j)) continue; opts.push([j, d, over]); } if (!opts.length) { st.splice(st.lastIndexOf(i), 1); continue; } const [j, d, over] = opts[R.n(opts.length)]; up.set(j, [i, d, over]); st.push(j); }
      for (const [e, side] of ends) { if (!up.has(e) || owner[e] >= 0 && owner[e] !== n) { bad = true; break; } use[e] |= side; owner[e] = n; let i = e; while (up.get(i)) { const [p, d, over] = up.get(i); use[i] |= 1 << ((d + 2) % 4); use[p] |= 1 << d; owner[i] = n; owner[p] = n; if (over !== null) cross.add(over); i = p; } }
    }
    if (bad || (o.cross && cross.size < o.cross)) continue; const len = owner.filter((x) => x >= 0).length; if (len < o.min * w * h || len > (o.max ?? 1) * w * h) continue;
    if (use.includes(15) && !o.four) continue;
    // valves: shut ones hold two colours apart, open ones are on the way
    const cells = Array(w * h).fill(null), shut = []; let v = o.valves ?? 0;
    if (v) for (const i of R.mix([...Array(w * h).keys()])) { if (owner[i] >= 0 || shut.length >= Math.ceil(v / 2)) continue; for (const d of R.mix([0, 1])) { const a = i + DX[d] + DY[d] * w, b = i - DX[d] - DY[d] * w, x = i % w, y = Math.floor(i / w); if (x + DX[d] >= w || x - DX[d] < 0 || y + DY[d] < 0 || y - DY[d] >= h) continue; if (owner[a] < 0 || owner[b] < 0 || owner[a] === owner[b] || cross.has(a) || cross.has(b)) continue; const A = use[a] | (1 << ((d + 2) % 4)), B = use[b] | (1 << d); if (A === 15 || B === 15) continue; use[a] = A; use[b] = B; shut.push(i); cells[i] = { b: d ? 10 : 5, r: 0, valve: true, open: false }; break; } }
    if (v && nets.length > 1 && !shut.length) continue; v -= shut.length;
    for (let i = 0; i < w * h; i++) if (owner[i] >= 0) cells[i] = cross.has(i) ? { b: 15, r: 0, x: true } : { b: use[i], r: 0 };
    for (const i of R.mix([...Array(w * h).keys()])) if (v > 0 && cells[i] && !cells[i].valve && !cells[i].x && (use[i] === 5 || use[i] === 10)) { cells[i].valve = true; cells[i].open = true; v--; }
    for (const i of R.mix([...Array(w * h).keys()]).slice(0, o.lock ?? 0)) if (cells[i] && !cells[i].valve && !cells[i].x) cells[i].lock = true;
    const L = { w, h, cells, taps, goals, seed }; if (!flow(L).won) continue; // the answer has to work
    for (let i = 0; i < w * h; i++) if (!cells[i] && R() < o.spare) cells[i] = { b: [3, 3, 5, 7][R.n(o.tees === false ? 3 : 4)], r: 0, extra: true };
    if (!flow(L).won) continue; const answer = cells.map((p) => (p ? (p.valve ? +p.open : 0) : null));
    for (const p of cells) if (p && !p.x && !p.lock) { if (p.valve) p.open = R() < .5; else p.r = p.b === 15 ? 0 : 1 + R.n(p.b === 5 || p.b === 10 ? 1 : 3); }
    if (flow(L).won) continue; L.answer = answer; return L;
  }
  return null;
}
const B = 1, P = 2, Y = 4, one = (to, from = [B]) => [{ from, to }];
export const PER = 36, TOTAL = 180;
// Five places, thirty-six levels each (three sets of twelve). After that, surprises.
export function plan(n) {
  const c = Math.min(4, Math.floor(n / PER)), j = n % PER, p = Math.floor(j / 12), k = j % 12, e = k / 11;
  if (p === 0) {
    if (c === 0 && k === 0) return { w: 3, h: 2, nets: one(1), min: .3, max: .55, twist: .8, spare: 0 };
    if (c === 0) return { w: 3 + (k > 2) + (k > 7), h: 2 + (k > 0) + (k > 4) + (k > 8), nets: one(k < 6 ? 1 : 2), min: k < 2 ? .3 : .4, twist: .8, spare: k < 2 ? 0 : .5, tees: k > 6 };
    if (c === 1) return { w: 5, h: 5 + (k > 5), nets: one(k < 4 ? 2 : 3), min: .42 + e * .12, twist: .75, spare: .7, lock: k > 7 ? 4 : 0 };
    if (c === 2) return { w: 5 + (k > 3), h: 5 + (k > 7), nets: k % 3 === 2 && k > 4 ? [{ from: [B], to: 1 }, { from: [Y], to: 1 }, { from: [P], to: 1 }] : [{ from: [B], to: k > 5 ? 2 : 1 }, { from: [k % 2 ? Y : P], to: 1 }], min: .4 + e * .1, twist: .75, spare: .7, lock: 3 };
    if (c === 3) return { w: 6, h: 5 + (k > 2) + (k > 8), nets: k < 4 ? one(2, [[B, P], [B, Y], [P, Y], [P, B]][k]) : [{ from: [[B, P], [B, Y], [P, Y]][k % 3], to: 1 + (k > 8) }, { from: [[Y], [P], [B]][k % 3], to: 1 }], min: .42 + e * .1, twist: .75, spare: .7, lock: 4 };
    return { w: 6, h: 6 + (k > 3) + (k > 9), nets: k % 2 ? [{ from: [B, k % 4 === 1 ? P : Y], to: 1 }, { from: [k % 4 === 1 ? Y : P], to: 1 + (k > 6) }] : [{ from: [B], to: 1 + (k > 5) }, { from: [P], to: 1 }], min: .45 + e * .08, twist: .75, spare: .75, valves: 2 + (k > 4) + (k > 8), cross: k > 2 && k % 2 === 0 ? 1 : 0, lock: 5 };
  }
  if (p === 1) {
    if (c === 0) return { w: 5, h: 5 + (k > 5), nets: one(k < 5 ? 2 : 3), min: .42 + e * .12, twist: .8, spare: .65, tees: true, lock: k > 8 ? 2 : 0 };
    if (c === 1) return { w: 5 + (k > 4) + (k > 8), h: 6 + (k > 7), nets: one(k < 9 ? 3 : 4), min: .44 + e * .1, twist: .78, spare: .75, lock: 3 + (k > 5 ? 2 : 0), four: k > 6 };
    if (c === 2) return { w: 6, h: 6 + (k > 6), nets: k % 3 === 2 ? [{ from: [B], to: 1 }, { from: [Y], to: 1 }, { from: [P], to: 1 }] : [{ from: [B], to: 2 }, { from: [k % 2 ? Y : P], to: 1 }], min: .42 + e * .1, twist: .75, spare: .72, lock: 3, cross: k > 5 && k % 2 ? 1 : 0 };
    if (c === 3) return { w: 6 + (k > 6), h: 6 + (k > 4), nets: k < 3 ? one(3, [[B, P], [B, Y], [P, Y]][k]) : [{ from: [[B, P], [B, Y], [P, Y]][k % 3], to: 2 }, { from: [[Y], [P], [B]][k % 3], to: 1 }], min: .42 + e * .1, twist: .75, spare: .72, lock: 4, cross: k > 6 && k % 2 === 0 ? 1 : 0 };
    return { w: 6 + (k > 6), h: 7 + (k > 8), nets: k % 2 ? [{ from: [B, k % 4 === 1 ? P : Y], to: 1 + (k > 6) }, { from: [k % 4 === 1 ? Y : P], to: 1 + (k <= 6) }] : [{ from: [B], to: 2 }, { from: [P], to: 1 }], min: .44 + e * .08, twist: .75, spare: .78, valves: 2 + (k > 3) + (k > 8), cross: k % 2 === 0 || k > 6 ? 1 : 0, lock: 5 };
  }
  if (c === 0) return { w: 6 + (k > 5), h: 6 + (k > 8), nets: one(k < 6 ? 3 : 4), min: .46 + e * .1, twist: .82, spare: .72, tees: true, lock: 2 + (k > 6 ? 2 : 0), four: k > 5 };
  if (c === 1) return { w: 6 + (k > 6), h: 6 + (k > 5), nets: one(3 + (k > 6)), min: .46 + e * .09, twist: .8, spare: .78, lock: 4 + (k > 5 ? 2 : 0), valves: k > 5 ? 1 + (k > 9) : 0, four: true };
  if (c === 2) return { w: 7, h: 6 + (k > 4) + (k > 9), nets: k % 2 === 0 ? [{ from: [B], to: 1 }, { from: [Y], to: 1 }, { from: [P], to: 1 }] : [{ from: [B], to: 2 }, { from: [k % 4 === 1 ? Y : P], to: 1 + (k > 6 && k < 9) }], min: .42 + e * .08, twist: .75, spare: .75, lock: 4, cross: 1 };
  if (c === 3) return { w: 7, h: 6 + (k > 3) + (k > 9), nets: k % 3 === 0 ? [{ from: [B, P], to: 2 }, { from: [Y], to: 1 }] : k % 3 === 1 ? [{ from: [B, Y], to: 2 }, { from: [P], to: 1 }] : [{ from: [P, Y], to: 2 }, { from: [B], to: 1 }], min: .42 + e * .08, twist: .75, spare: .76, lock: 5, cross: k > 2 ? 1 : 0, valves: k > 6 ? 2 : 0 };
  return { w: 7, h: 7 + (k > 5), nets: k % 3 === 0 ? [{ from: [B, P], to: 2 }, { from: [Y], to: 1 }] : k % 3 === 1 ? [{ from: [B, Y], to: 1 }, { from: [P], to: 2 }] : [{ from: [B], to: 1 }, { from: [P], to: 1 }, { from: [Y], to: 1 }], min: .42 + e * .07, twist: .75, spare: .8, valves: 2 + (k > 4) + (k > 9), cross: 1, lock: 6 };
}
export const level = (n) => {
  const c = Math.min(4, Math.floor(n / PER)), j = n % PER;
  const seed = j < 12 ? 1000 + (c * 12 + j) * 131 : 50000 + n * 257;
  return grow(seed, plan(n));
};
export function surprise(seed) { const R = dice(seed), L = grow(seed, plan(36 + R.n(144))); return L ?? grow(seed + 1, plan(48)); }
