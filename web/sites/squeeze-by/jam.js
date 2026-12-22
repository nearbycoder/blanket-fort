// A jam is 36 letters, six rows of six. A is whoever has to get out to the right. Everybody only goes forwards and backwards.
export const N = 6;
export function read(map) {
  const cars = []; for (const k of [...new Set(map.replace(/\./g, ''))].sort()) { const at = [...map].flatMap((q, i) => (q === k ? [i] : [])), across = at[1] - at[0] === 1; cars.push({ k, across, len: at.length, line: across ? Math.floor(at[0] / N) : at[0] % N, at: across ? at[0] % N : Math.floor(at[0] / N) }); }
  return cars;
}
export const start = (cars) => cars.map((c) => c.at);
export function filled(cars, s) { const g = new Int8Array(N * N).fill(-1); cars.forEach((c, i) => { for (let k = 0; k < c.len; k++) g[c.across ? c.line * N + s[i] + k : (s[i] + k) * N + c.line] = i; }); return g; }
// How far a car can go: [backwards, forwards] in squares.
export function room(cars, s, i, g = filled(cars, s)) { const c = cars[i], at = (p) => g[c.across ? c.line * N + p : p * N + c.line]; let a = 0, b = 0; while (s[i] - a - 1 >= 0 && at(s[i] - a - 1) < 0) a++; while (s[i] + c.len + b < N && at(s[i] + c.len + b) < 0) b++; return [a, b]; }
export const free = (cars, s) => s[0] === N - cars[0].len;
const key = (s) => { let n = 0; for (const v of s) n = n * 5 + v; return n; };
// The fewest slides to get out. Gives [[car, where to]...], or null.
export function solve(cars, s0, most = 150000) {
  if (free(cars, s0)) return []; const seen = new Map([[key(s0), null]]); let line = [s0];
  while (line.length) { const next = []; for (const s of line) { const g = filled(cars, s); for (let i = 0; i < cars.length; i++) { const [a, b] = room(cars, s, i, g); for (let d = -a; d <= b; d++) { if (!d) continue; const q = [...s]; q[i] += d; const k = key(q); if (seen.has(k)) continue; seen.set(k, [s, i, q[i]]); if (i === 0 && free(cars, q)) { const out = []; let at = q; for (let e = seen.get(k); e; e = seen.get(key(at))) { out.unshift([e[1], e[2]]); at = e[0]; } return out; } next.push(q); } } if (seen.size > most) return null; } line = next; }
  return null;
}
// The same jam upside down is a different-looking jam, and just as hard.
export const flip = (map) => map.match(/.{6}/g).reverse().join('');
