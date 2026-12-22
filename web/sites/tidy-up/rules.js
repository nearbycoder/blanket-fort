// The rules of tidying, with no drawing in them, so the hints (and any test) can play too.
// Map letters:  # wall   . floor   ~ wet floor   P you   o toy   x box   * toy already in a box
//               a b toys that only fit in   A B their own boxes   m the cat on a cushion   u an empty cushion
export const DIR = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] }, NAMES = ['up', 'right', 'down', 'left'];
export function read(rows) {
  const w = Math.max(...rows.map((r) => r.length)), h = rows.length, L = { w, h, wall: [], wet: [], box: [], naps: [], step: [-w, 1, w, -1] }, toys = []; let you = -1, cat = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const k = rows[y][x] ?? '#', i = y * w + x; L.wall[i] = k === '#' || k === ' '; L.wet[i] = k === '~'; L.box[i] = 'xAB'.includes(k) ? k : k === '*' ? 'x' : '';
    if (k === 'P') you = i; if (k === 'o' || k === '*') toys.push([i, 'x']); if (k === 'a') toys.push([i, 'A']); if (k === 'b') toys.push([i, 'B']); if (k === 'm' || k === 'u') L.naps.push(i); if (k === 'm') cat = i;
  }
  L.kinds = toys.map((t) => t[1]); return { L, s: { you, cat, toys: toys.map((t) => t[0]) } };
}
export const tidy = (L, s) => s.toys.every((i, n) => L.box[i] === L.kinds[n]);
// One step. Gives back the new state and what happened, or null if nothing can.
export function step(L, s, d) {
  const v = L.step[d], to = s.you + v; if (L.wall[to]) return null;
  if (to === s.cat) { const n = L.naps.length, at = L.naps.indexOf(s.cat); for (let j = 1; j < n; j++) { const q = L.naps[(at + j) % n]; if (q !== s.you && !s.toys.includes(q)) return { you: s.you, cat: q, toys: s.toys, cats: true }; } return null; }
  const t = s.toys.indexOf(to); if (t < 0) return { you: to, cat: s.cat, toys: s.toys };
  const free = (i) => !L.wall[i] && i !== s.cat && !s.toys.includes(i); let on = to + v; if (!free(on)) return null;
  while (L.wet[on] && free(on + v)) on += v; const toys = [...s.toys]; toys[t] = on; return { you: to, cat: s.cat, toys, push: t };
}
// Squares a toy can never leave and be put away again (only worked out where the floor is dry).
function lost(L, kind) {
  const ok = new Set(), q = []; L.box.forEach((b, i) => { if (b === kind) { ok.add(i); q.push(i); } });
  while (q.length) { const i = q.pop(); for (const v of L.step) { const from = i - v, me = from - v; if (!L.wall[from] && !L.wall[me] && me >= 0 && me < L.wall.length && !ok.has(from)) { ok.add(from); q.push(from); } } }
  return ok;
}
// Shortest answer in pushes. { steps: [directions], pushes, seen } or { steps: null, seen, tired }
export function solve(L, s, most = 60000) {
  const dry = !L.wet.includes(true), good = dry && { x: lost(L, 'x'), A: lost(L, 'A'), B: lost(L, 'B') }, n = L.wall.length;
  const reach = (st) => { const from = new Int16Array(n).fill(-1), q = [st.you]; let low = st.you; from[st.you] = 9; for (let a = 0; a < q.length; a++) { const i = q[a]; if (i < low) low = i; for (let d = 0; d < 4; d++) { const j = i + L.step[d]; if (from[j] < 0 && !L.wall[j] && j !== st.cat && !st.toys.includes(j)) { from[j] = d; q.push(j); } } } return { from, low, q }; };
  const key = (st, low) => { const a = st.toys.map((i, k) => L.kinds[k] + String.fromCharCode(48 + i)).sort(); return String.fromCharCode(48 + low, 50 + st.cat) + a.join(''); };
  const path = (node, r, at) => { const p = []; for (let i = at; r.from[i] !== 9; i -= L.step[r.from[i]]) p.unshift(r.from[i]); return p; };
  const r0 = reach(s), seen = new Set([key(s, r0.low)]); let line = [{ s, r: r0, up: null, steps: [], pushes: 0 }], count = 1;
  if (tidy(L, s)) return { steps: [], pushes: 0, seen: 1 };
  while (line.length) {
    const next = [];
    for (const e of line) for (const i of e.r.q) for (let d = 0; d < 4; d++) {
      const j = i + L.step[d]; if (j !== e.s.cat && !e.s.toys.includes(j)) continue; const g = step(L, { ...e.s, you: i }, d); if (!g) continue;
      if (good && g.push !== undefined && !good[L.kinds[g.push]].has(g.toys[g.push])) continue;
      const r = reach(g), k = key(g, r.low); if (seen.has(k)) continue; seen.add(k); const me = { s: g, r, up: e, steps: [...path(e, e.r, i), d], pushes: e.pushes + (g.push === undefined ? 0 : 1) };
      if (tidy(L, g)) { const all = []; for (let q = me; q; q = q.up) all.unshift(...q.steps); return { steps: all, pushes: me.pushes, seen: count }; }
      if (++count > most) return { steps: null, seen: count, tired: true }; next.push(me);
    }
    line = next;
  }
  return { steps: null, seen: count };
}
