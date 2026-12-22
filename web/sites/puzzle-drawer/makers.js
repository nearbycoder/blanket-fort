// Makes the puzzles. No drawing in here, so they can be checked by a robot. Each one keeps its own answer, for the Help button.
export const rand = (a, b) => a + Math.random() * (b - a), int = (n) => Math.floor(Math.random() * n), pickOne = (a) => a[int(a.length)];
export const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const range = (n) => Array.from({ length: n }, (_, i) => i);

// ---- Garden Hose. Every square has a bit of pipe: up 1, right 2, down 4, left 8. It starts as one joined-up tree, then every piece is given a spin.
export const DIRS = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];
export const spin = (m, k = 1) => { for (let i = 0; i < k; i++) m = ((m << 1) & 15) | (m >> 3); return m; };
export function flow(n, m, src) { // which squares the water reaches
  const wet = new Map([[src, 0]]), q = [src]; while (q.length) { const i = q.shift(), x = i % n, y = Math.floor(i / n); for (const [dx, dy, a, b] of DIRS) { const X = x + dx, Y = y + dy, j = X + Y * n; if (X >= 0 && Y >= 0 && X < n && Y < n && (m[i] & a) && (m[j] & b) && !wet.has(j)) { wet.set(j, wet.get(i) + 1); q.push(j); } } } return wet;
}
export function makeHose(n) {
  const src = Math.floor(n / 2) * n + Math.floor(n / 2), sol = Array(n * n).fill(0), seen = new Set([src]), open = [src];
  while (open.length) { const at = Math.random() < .72 ? open.length - 1 : int(open.length), i = open[at], x = i % n, y = Math.floor(i / n), o = DIRS.filter(([dx, dy]) => x + dx >= 0 && y + dy >= 0 && x + dx < n && y + dy < n && !seen.has(i + dx + dy * n)); let bits = 0; for (let b = 1; b < 9; b *= 2) if (sol[i] & b) bits++; if (!o.length || bits > 2) { open.splice(at, 1); continue; } const [dx, dy, a, b] = pickOne(o), j = i + dx + dy * n; sol[i] |= a; sol[j] |= b; seen.add(j); open.push(j); }
  if (seen.size < n * n) return makeHose(n); let m; do m = sol.map((v) => spin(v, int(4))); while (flow(n, m, src).size > n * n * .6); return { n, src, sol, m, taps: 0 };
}

// ---- Join the Socks. One long path visits every square, and is then cut into pieces. The ends are what you see.
export function makeThreads(n, k) {
  let best = null, low = 1e9; const stop = Date.now() + 120, near = (a, b) => Math.abs(a % n - b % n) + Math.abs(Math.floor(a / n) - Math.floor(b / n)) === 1;
  for (let t = 0; t < 60; t++) {
    let p = range(n * n).map((i) => { const y = Math.floor(i / n), x = i % n; return y * n + (y % 2 ? n - 1 - x : x); });
    for (let i = 0; i < n * n * 14; i++) { if (Math.random() < .5) p.reverse(); const e = p[0], o = DIRS.map(([dx, dy]) => { const x = e % n + dx, y = Math.floor(e / n) + dy; return x < 0 || y < 0 || x >= n || y >= n ? -1 : y * n + x; }).filter((j) => j >= 0 && j !== p[1]), j = p.indexOf(pickOne(o)); p = [...p.slice(0, j).reverse(), ...p.slice(j)]; }
    const len = Array(k).fill(3); for (let left = n * n - 3 * k; left > 0; left--) { const s = int(k); len[Math.random() < .5 ? s : len.indexOf(Math.min(...len))]++; } let at = 0; const sol = mix(len).map((l) => p.slice(at, at += l)); // a good piece does not curl up next to itself
    let bad = 0; for (const s of sol) { if (near(s[0], s.at(-1))) bad += 6; for (let a = 0; a < s.length; a++) for (let b = a + 3; b < s.length; b++) if (near(s[a], s[b])) bad++; } if (bad < low) { low = bad; best = sol; } if (!bad || Date.now() > stop) break;
  }
  return { n, sol: best, ends: best.map((s) => [s[0], s.at(-1)]), paths: best.map(() => []) };
}

// ---- One Line. A walk down one side and its mirror image make a closed loop, so a pen can always go round it in one go.
export function makeLine(steps, extra) {
  for (;;) {
    const W = 5, H = 5, key = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`), used = new Set(), E = []; let x = 2, y = int(3), at = [x, y], n = 0; const add = (p, q) => { const a = p[1] * W + p[0], b = q[1] * W + q[0], k = key(a, b); if (used.has(k)) return false; used.add(k); E.push([a, b]); return true; }, flip = ([a, b]) => [4 - a, b]; let stuck = 0;
    while (stuck < 60) { const q = [at[0] + int(3) - 1, at[1] + int(3) - 1]; stuck++; if (q[0] < 0 || q[0] > 2 || q[1] < 0 || q[1] >= H || (q[0] === at[0] && q[1] === at[1]) || (q[0] === 2 && at[0] === 2) || used.has(key(at[1] * W + at[0], q[1] * W + q[0]))) continue; add(at, q); add(flip(at), flip(q)); at = q; n++; stuck = 0; if (n >= steps && at[0] === 2 && !(at[1] === y && n < 3)) break; if (n > steps + 2) break; }
    if (at[0] !== 2 || n < steps) continue; if (extra) { const col = range(H).filter((r) => E.some((e) => e.includes(r * W + 2))); let run = []; for (const r of col) { if (run.length && r !== run.at(-1) + 1) { if (run.length > 1) break; run = []; } run.push(r); } if (run.length < 2) continue; for (let i = 1; i < run.length; i++) add([2, run[i - 1]], [2, run[i]]); }
    const s = { W, H, E: E.map((e) => (Math.random() < .5 ? e : [e[1], e[0]])), trail: [] }; if (canStart(s).length) return s;
  }
}
// Can the rest still be drawn from here? It can if what is left is all in one piece and at most two corners are odd.
export function canFinish(s, used, at) {
  const left = s.E.filter((_, i) => !used.has(i)); if (!left.length) return true; const deg = new Map(), next = new Map(); for (const [a, b] of left) for (const [p, q] of [[a, b], [b, a]]) { deg.set(p, (deg.get(p) ?? 0) + 1); next.set(p, [...(next.get(p) ?? []), q]); }
  if (!next.has(at)) return false; const seen = new Set([at]), q = [at]; while (q.length) for (const j of next.get(q.pop())) if (!seen.has(j)) { seen.add(j); q.push(j); } if (seen.size < deg.size) return false; const odd = [...deg].filter(([, d]) => d % 2).map(([p]) => p); return !odd.length || (odd.length === 2 && odd.includes(at));
}
export const canStart = (s) => [...new Set(s.E.flat())].filter((p) => canFinish(s, new Set(), p));
export const usedBy = (s) => { const u = new Set(); for (let i = 1; i < s.trail.length; i++) { const a = s.trail[i - 1], b = s.trail[i]; u.add(s.E.findIndex((e, k) => !u.has(k) && ((e[0] === a && e[1] === b) || (e[0] === b && e[1] === a)))); } return u; };

// ---- Pillow Towers. A tall tower hides the short ones behind it. The numbers say how many you can see from there.
const seen = (l) => { let top = 0, n = 0; for (const v of l) if (v > top) { top = v; n++; } return n; }, perms = (n) => { if (n === 1) return [[1]]; const out = []; for (const p of perms(n - 1)) for (let i = 0; i <= p.length; i++) out.push([...p.slice(0, i), n, ...p.slice(i)]); return out; }, PERMS = {};
export const lineOf = (n, side, k) => range(n).map((i) => (side === 0 ? i * n + k : side === 1 ? k * n + n - 1 - i : side === 2 ? (n - 1 - i) * n + k : k * n + i)); // the squares you look along, nearest first
export const looks = (g, n, side, k) => seen(lineOf(n, side, k).map((i) => g[i]));
export function countTowers(n, clue, given, cap = 2) {
  const all = PERMS[n] ??= perms(n), rows = range(n).map((y) => all.filter((p) => p.every((v, x) => !given[y * n + x] || given[y * n + x] === v) && (!clue[3][y] || seen(p) === clue[3][y]) && (!clue[1][y] || seen([...p].reverse()) === clue[1][y]))), g = []; let found = 0;
  const go = (y) => { if (found >= cap) return; if (y === n) { for (let x = 0; x < n; x++) { const col = g.map((r) => r[x]); if ((clue[0][x] && seen(col) !== clue[0][x]) || (clue[2][x] && seen(col.reverse()) !== clue[2][x])) return; } found++; return; } for (const p of rows[y]) { if (g.some((r) => r.some((v, x) => v === p[x]))) continue; g.push(p); go(y + 1); g.pop(); } }; go(0); return found;
}
export function makeTowers(n, keep, gifts = 0) { // takes things away for as long as there is still only one answer, but leaves a few towers standing as a gift
  const a = mix(range(n)), b = mix(range(n)), c = mix(range(n)), sol = range(n * n).map((i) => c[(a[i % n] + b[Math.floor(i / n)]) % n] + 1), clue = range(4).map((s) => range(n).map((k) => looks(sol, n, s, k))), given = [...sol]; let left = n * n + 4 * n;
  for (const [l, i] of [...mix(range(n * n)).slice(gifts).map((i) => [given, i]), ...mix(range(4 * n)).map((i) => [clue[i % 4], i >> 2])]) { if (left <= keep) break; const v = l[i]; l[i] = 0; if (countTowers(n, clue, given) !== 1) l[i] = v; else left--; } return { n, sol, clue, given, g: [...given] };
}

// ---- Tangled Wool. Draw a net with no crossings, forget where everybody stood, and stand them in a ring.
export const cross = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a, b, c) * o(a, b, d) < -1e-9 && o(c, d, a) * o(c, d, b) < -1e-9; };
export const knots = (pts, E) => { const bad = new Set(); for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) { const [a, b] = E[i], [c, d] = E[j]; if (a !== c && a !== d && b !== c && b !== d && cross(pts[a], pts[b], pts[c], pts[d])) { bad.add(i); bad.add(j); } } return bad; };
export function makeWool(n) {
  for (;;) {
    const w = Math.ceil(Math.sqrt(n)), sol = range(n).map((i) => { const y = Math.floor(i / w), m = y === Math.floor((n - 1) / w) ? n - y * w : w; return [(i % w + .5 + (w - m) / 2) / w + rand(-.1, .1) / w * 2, (y + .5) / Math.ceil(n / w) + rand(-.1, .1) / w * 2]; }), pairs = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([i, j, Math.hypot(sol[i][0] - sol[j][0], sol[i][1] - sol[j][1])]); pairs.sort((a, b) => a[2] + rand(0, .12) - b[2]);
    const E = [], deg = Array(n).fill(0), close = (i, j) => sol.some((p, k) => { if (k === i || k === j) return false; const [ax, ay] = sol[i], [bx, by] = sol[j], l = (bx - ax) ** 2 + (by - ay) ** 2, t = Math.max(0, Math.min(1, ((p[0] - ax) * (bx - ax) + (p[1] - ay) * (by - ay)) / l)); return Math.hypot(ax + (bx - ax) * t - p[0], ay + (by - ay) * t - p[1]) < .2 / w; });
    for (const [i, j, d] of pairs) { if (E.length >= n * 1.62 || d > 1.7 / w) break; if (deg[i] > 3 || deg[j] > 3 || close(i, j) || E.some(([a, b]) => a !== i && a !== j && b !== i && b !== j && cross(sol[a], sol[b], sol[i], sol[j]))) continue; E.push([i, j]); deg[i]++; deg[j]++; }
    const s = new Set([0]), q = [0]; while (q.length) { const k = q.pop(); for (const [a, b] of E) for (const [p, r] of [[a, b], [b, a]]) if (p === k && !s.has(r)) { s.add(r); q.push(r); } } if (s.size < n || deg.some((d) => d < 2)) continue;
    for (let t = 0; t < 40; t++) { const o = mix(range(n)), pts = []; o.forEach((k, i) => { const a = i / n * Math.PI * 2 - 1.57; pts[k] = [.5 + Math.cos(a) * .4, .5 + Math.sin(a) * .4]; }); if (knots(pts, E).size > E.length * .55) return { n, E, sol, pts, moves: 0 }; }
  }
}

// ---- Picture Numbers.
export const cluesOf = (cells, w) => { const h = cells.length / w, run = (l) => { const o = []; let n = 0; for (const v of [...l, 0]) if (v) n++; else if (n) { o.push(n); n = 0; } return o.length ? o : [0]; }; return { rows: range(h).map((y) => run(range(w).map((x) => cells[y * w + x]))), cols: range(w).map((x) => run(range(h).map((y) => cells[y * w + x]))) }; };
const LINES = new Map(), ways = (n, c) => { const k = n + ':' + c; if (LINES.has(k)) return LINES.get(k); const out = [], go = (i, at, l) => { if (i === c.length || !c[0]) { out.push([...l, ...Array(n - l.length).fill(0)]); return; } const rest = c.slice(i + 1).reduce((a, b) => a + b + 1, 0); for (let s = at; s + c[i] + rest <= n; s++) go(i + 1, s + c[i] + 1, [...l, ...Array(s - l.length).fill(0), ...Array(c[i]).fill(1), ...(i + 1 < c.length ? [0] : [])]); }; go(0, 0, []); LINES.set(k, out); return out; };
// True when there is only one picture, and you can get there one row or column at a time without guessing.
export function fair(cells, w) {
  const h = cells.length / w, { rows, cols } = cluesOf(cells, w), g = Array(w * h).fill(null); for (let again = true; again;) { again = false; const line = (n, c, at) => { const ok = ways(n, c).filter((l) => l.every((v, i) => g[at(i)] === null || g[at(i)] === v)); for (let i = 0; i < n; i++) if (g[at(i)] === null && ok.every((l) => l[i] === ok[0][i])) { g[at(i)] = ok[0][i]; again = true; } }; rows.forEach((c, y) => line(w, c, (x) => y * w + x)); cols.forEach((c, x) => line(h, c, (y) => y * w + x)); } return !g.includes(null);
}
export function makeMonster(n = 9) { // a new monster every time
  for (;;) {
    const half = Math.ceil(n / 2), g = Array(n * n).fill('.'), put = (x, y, v) => { g[y * n + x] = g[y * n + n - 1 - x] = v; }, body = pickOne(['g', 'p', 'm', 'c', 'o', 'b']), spot = pickOne(['y', 'w', 'r', 'k'].filter((v) => v !== body)), top = 1 + int(2), wide = Array(n).fill(0); for (let y = top; y < n - 1; y++) wide[y] = Math.max(2, Math.min(half, (wide[y - 1] || 2 + int(2)) + int(3) - (y < n / 2 ? 0 : 1))); for (let y = top; y < n - 1; y++) for (let k = 0; k < wide[y]; k++) put(half - 1 - k, y, Math.random() < .14 ? spot : body);
    const ear = 1 + int(half - 2); for (let y = 0; y < top; y++) put(ear, y, body); const eye = top + 1 + int(2), ex = half - 2 - int(Math.max(1, wide[eye] - 2)); put(ex, eye, 'k'); if (Math.random() < .6) put(ex, eye - 1, 'w'); const mouth = eye + 2; if (mouth < n - 1) for (let k = 0; k < 1 + int(2); k++) put(half - 1 - k, mouth, Math.random() < .5 ? '.' : 'r'); for (let k = 0; k < half; k += 2) if (g[(n - 2) * n + k] !== '.') put(k, n - 1, body); const cells = g.map((v) => +(v !== '.')), fill = cells.reduce((a, b) => a + b); if (fill > n * n * .42 && fill < n * n * .8 && fair(cells, n)) return g.join('');
  }
}
