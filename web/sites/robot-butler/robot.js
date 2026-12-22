// Tinsworth does exactly what the cards say. This is the whole of his brain, with no drawing in it.
// Cards: U D L R step (or turn to face something in the way), H use a hand, {c:'rep',n,b} again, {c:'if',k,b} only if he can see one, * his trick.
export const STEP = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] }, FACE = { '^': 'U', v: 'D', '<': 'L', '>': 'R' };
// What is in a room. floor: he can stand on it. job: it needs doing.
export const THING = { d: { floor: 1, job: 1 }, p: { floor: 1, job: 1 }, '#': {}, c: { take: 'cup' }, y: { take: 'cake' }, k: { take: 'can' }, m: { take: 'letter' }, t: { take: 'toy', job: 1 }, g: { want: 'cup', job: 1 }, G: { want: 'cake', job: 1 }, s: {}, S: {}, B: {}, P: {}, l: { job: 1 }, L: {}, w: { job: 1 }, W: {}, D: { job: 1 }, T: {} };
const LEFT = { cup: 'table', cake: 'table' };
export function room(map) { const W = { w: map[0].length, h: map.length, at: map.map((r) => [...r].map((c) => (c === '.' || FACE[c] ? null : { k: c }))), x: 0, y: 0, d: 'R', hold: null, dog: null, walked: false, steps: 0, letters: 0 }; map.forEach((r, y) => [...r].forEach((c, x) => { if (FACE[c]) Object.assign(W, { x, y, d: FACE[c] }); if (c === 'm') W.letters++; })); return W; }
export const jobs = (W) => { let n = W.letters + (W.dog ? 1 : 0) + (W.hold === 'toy' ? 1 : 0); for (const r of W.at) for (const c of r) if (c && THING[c.k]?.job && !c.done) n++; return n; };
const spot = (W, x, y) => (x < 0 || y < 0 || x >= W.w || y >= W.h ? { k: 'wall' } : W.at[y][x]), front = (W) => { const [a, b] = STEP[W.d]; return [W.x + a, W.y + b]; };
export const solid = (o) => !!o && !THING[o.k]?.floor;
/** Can he see one of these, underfoot or just in front? */
export function sees(W, k) { const [x, y] = front(W), o = spot(W, x, y), u = W.at[W.y][W.x]; if (k === 'b') return solid(o); if (k === 'g') return !!o && !!THING[o.k]?.want && !o.done; return (!!u && u.k === k && !u.done) || (!!o && o.k === k && !o.done && !(k === 'd' || k === 'p')); }
function walk(W, d) { W.d = d; const [x, y] = front(W), o = spot(W, x, y); if (solid(o)) return { e: 'bump', on: o.k, x, y }; if (W.dog) W.dog = { x: W.x, y: W.y }; W.from = [W.x, W.y]; W.x = x; W.y = y; return { e: 'step' }; }
function hand(W) {
  const u = W.at[W.y][W.x]; if (u && (u.k === 'd' || u.k === 'p')) { W.at[W.y][W.x] = null; return { e: 'clean', k: u.k, x: W.x, y: W.y }; }
  const [x, y] = front(W), o = spot(W, x, y), q = o && THING[o.k], put = (v) => { W.at[y][x] = v; };
  if (o?.k === 'wall') return { e: 'pat', on: 'wall', x, y }; if (!o || q?.floor) { if (W.hold && !o) { const k = { cup: 'c', cake: 'y', can: 'k', letter: 'm', toy: 't' }[W.hold]; put({ k, low: true }); const was = W.hold; W.hold = null; return { e: 'put', k: was, x, y }; } return { e: 'nothing', stop: true, x, y }; }
  if (o.k === 's' || o.k === 'S') return { e: 'woke', stop: true, x, y }; if (o.k === 'W') return { e: 'soggy', stop: true, x, y }; if (o.k === 'l' || o.k === 'L') { o.k = o.k === 'l' ? 'L' : 'l'; return { e: o.k === 'L' ? 'light' : 'dark', x, y }; }
  if (q.take) { if (W.hold) return { e: 'full', x, y }; W.hold = q.take; put(LEFT[q.take] && !o.low ? { k: '#', table: true } : null); return { e: 'take', k: q.take, x, y }; }
  if (q.want) { if (o.done) return { e: 'thanks', x, y }; if (W.hold !== q.want) return { e: 'wave', want: q.want, hold: W.hold, x, y }; o.done = true; if (q.want === 'cup') W.hold = null; return { e: 'give', k: q.want, x, y }; }
  if (o.k === 'B') { if (W.hold !== 'toy') return { e: 'pat', on: 'B', x, y }; W.hold = null; o.n = (o.n ?? 0) + 1; return { e: 'tidy', x, y }; } if (o.k === 'P') { if (W.hold !== 'letter') return { e: 'pat', on: 'P', x, y }; W.hold = null; W.letters--; return { e: 'post', x, y }; }
  if (o.k === 'w') { if (W.hold !== 'can') return { e: 'dry', x, y }; o.k = 'W'; return { e: 'water', x, y }; } if (o.k === 'D') { put(null); W.dog = { x, y }; return { e: 'lead', x, y }; } if (o.k === 'T') { if (!W.dog) return { e: 'pat', on: 'T', x, y }; const at = W.dog; W.dog = null; W.walked = true; W.sat = at; return { e: 'walked', x, y }; } return { e: 'pat', on: o.k, x, y };
}
export const act = (W, c) => (W.steps++, c === 'H' ? hand(W) : walk(W, c));
/** Do the cards one at a time. Each turn gives the card being done and what happened. */
export function* run(W, prog, most = 500) {
  function* list(L, deep) { for (const n of L) { if (W.steps >= most) return yield { n, e: 'tired', stop: true }; if (n.c === 'rep') { for (let i = 0; i < n.n; i++) { W.steps++; yield { n, e: 'again', i }; if (yield* list(n.b, deep)) return true; } } else if (n.c === 'if') { const y = sees(W, n.k); W.steps++; yield { n, e: y ? 'yes' : 'no' }; if (y && (yield* list(n.b, deep))) return true; } else if (n.c === '*') { if (deep > 8) { yield { n, e: 'tired', stop: true }; return true; } W.steps++; yield { n, e: 'trick' }; if (yield* list(prog.trick, deep + 1)) return true; } else { const r = act(W, n.c); yield { n, ...r }; if (r.stop) return true; if (!jobs(W)) return true; } } }
  yield* list(prog.main, 0);
}
export const works = (map, prog) => { const W = room(map); let last = null; for (const r of run(W, prog)) last = r; return { ok: jobs(W) === 0, W, last }; };
export const size = (L) => L.reduce((n, c) => n + 1 + (c.b ? size(c.b) : 0), 0);
/** "3(R H) ?d(H) *|U H" as cards. */
export function read(s) { const [a, b = ''] = s.split('|'), T = [...`${a}`.matchAll(/\d+\(|\?.\(|\)|[UDLRH*]/g)].map((m) => m[0]), B = [...b.matchAll(/\d+\(|\?.\(|\)|[UDLRH]/g)].map((m) => m[0]); const list = (q) => { const o = []; while (q.length) { const t = q.shift(); if (t === ')') return o; if (/^\d/.test(t)) o.push({ c: 'rep', n: parseInt(t, 10), b: list(q) }); else if (t[0] === '?') o.push({ c: 'if', k: t[1], b: list(q) }); else o.push({ c: t }); } return o; }; return { main: list(T), trick: list(B) }; }
/** The shortest plain row of steps and hands that does every job, or null. */
export function plan(map, most = 60000) {
  const W0 = room(map), key = (W) => `${W.x},${W.y},${W.d},${W.hold},${W.dog ? 1 : 0},${W.letters}|${W.at.map((r) => r.map((c) => (c ? c.k + (c.done ? '!' : '') + (c.low ? '_' : '') : '.')).join('')).join('')}`, copy = (W) => ({ ...W, at: W.at.map((r) => r.map((c) => (c ? { ...c } : c))) }); let q = [[W0, '']]; const seen = new Set([key(W0)]);
  while (q.length) { const nq = []; for (const [W, p] of q) for (const c of 'RDLUH') { const V = copy(W), r = act(V, c); if (r.stop || r.e === 'put') continue; const k = key(V); if (seen.has(k)) continue; seen.add(k); if (!jobs(V)) return p + c; if (seen.size > most) return null; nq.push([V, p + c]); } q = nq; } return null;
}
/** A brand new errand, always possible. */
export function invent(R, hard = 0) {
  const pickOne = (a) => a[Math.floor(R() * a.length)]; for (let go = 0; go < 60; go++) { const w = 4 + Math.floor(R() * 2), h = 4, m = Array.from({ length: h }, () => Array(w).fill('.')), free = () => { for (let i = 0; i < 40; i++) { const x = Math.floor(R() * w), y = Math.floor(R() * h); if (m[y][x] === '.') return [x, y]; } return null; }, set = (k) => { const f = free(); if (f) m[f[1]][f[0]] = k; };
    set(pickOne(['>', 'v'])); const sets = [['c', 'g'], ['t', 'B'], ['m', 'P'], ['D', 'T'], ['d'], ['l'], ['p'], ['d', 'd']]; for (let i = 0; i < 2 + hard; i++) { const s = sets.splice(Math.floor(R() * sets.length), 1)[0]; s.forEach(set); } for (let i = 0; i < 2 + Math.floor(R() * 3); i++) set('#'); const map = m.map((r) => r.join('')), p = plan(map, 20000); if (p && p.length >= 7 + hard * 3 && p.length <= 16 + hard * 5) return { map, sol: p }; } return { map: ['c.g', '.>.'], sol: 'LUHRRUH' };
}
