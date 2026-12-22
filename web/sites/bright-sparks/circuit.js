// Real circuit sums, small enough for a toy. Pegs are places where things join. Every piece sits between two pegs that are next to each other.
export const N = 6, STEP = { r: [1, 0], l: [-1, 0], d: [0, 1], u: [0, -1] };
// How hard each thing is for electricity to get through, in ohms. b is a battery: 3 volts, with a little resistance of its own.
export const PARTS = { w: ['Wire', .01], b: ['Battery', .2], o: ['Bulb', 10], m: ['Fan', 14], z: ['Bell', 18], s: ['Switch', .01], p: ['Push button', .01], e: ['One way light', 10], S: ['Spoon', .02], K: ['Key', .02], P: ['Pencil', 10], W: ['Lolly stick', 1e8], D: ['Rubber duck', 1e8], F: ['Foil', .02] };
export const VOLTS = 3, ONE = VOLTS / 10.2; // the current through a single bulb on a single battery
export const FIND = ['S', 'K', 'P', 'W', 'D', 'F'];
// 'w21dd' is a wire from the peg at 2 across, 1 down, going down twice. Other pieces take one step. A battery's bump is at the far end.
export const read = (s) => (s ? s.split(' ').flatMap((q) => { let x = +q[1], y = +q[2]; return [...q.slice(3)].map((d) => { const [a, b] = STEP[d], p = { k: q[0], x, y, d, on: false }; x += a; y += b; return p; }); }) : []);
export const ends = (p) => [p.y * N + p.x, (p.y + STEP[p.d][1]) * N + p.x + STEP[p.d][0]];
export const edge = (p) => ends(p).sort((a, b) => a - b).join('-');
// Works out the current through every piece. Sets p.i (amps, plus means the way the piece points) and p.v.
export function solve(parts) {
  const live = parts.filter((p) => !((p.k === 's' || p.k === 'p') && !p.on) && !(p.k === 'b' && p.hot)), oneWay = new Map(live.filter((p) => p.k === 'e').map((p) => [p, true])); for (const p of parts) p.i = 0;
  for (let go = 0; go < 6; go++) {
    const n = N * N, A = Array.from({ length: n }, () => new Float64Array(n + 1)); for (let i = 0; i < n; i++) A[i][i] = 1e-9;
    for (const p of live) { const [a, b] = ends(p), g = 1 / (p.k === 'e' && !oneWay.get(p) ? 1e8 : PARTS[p.k][1]); A[a][a] += g; A[b][b] += g; A[a][b] -= g; A[b][a] -= g; if (p.k === 'b') { A[b][n] += VOLTS * g; A[a][n] -= VOLTS * g; } }
    for (let i = 0; i < n; i++) { let m = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[m][i])) m = j; [A[i], A[m]] = [A[m], A[i]]; for (let j = i + 1; j < n; j++) { const f = A[j][i] / A[i][i]; if (f) for (let k = i; k <= n; k++) A[j][k] -= f * A[i][k]; } }
    const V = new Float64Array(n); for (let i = n - 1; i >= 0; i--) { let s = A[i][n]; for (let j = i + 1; j < n; j++) s -= A[i][j] * V[j]; V[i] = s / A[i][i]; }
    let flip = false; for (const p of live) { const [a, b] = ends(p), r = p.k === 'e' && !oneWay.get(p) ? 1e8 : PARTS[p.k][1]; p.v = V[a] - V[b]; p.i = p.k === 'b' ? (p.v + VOLTS) / r : p.v / r; if (Math.abs(p.i) < 1e-5) p.i = 0; if (p.k === 'e') { const ok = p.v >= -1e-6; if (ok !== oneWay.get(p)) { oneWay.set(p, ok); flip = true; } } } if (!flip) break;
  }
  return { short: live.filter((p) => p.k === 'b' && Math.abs(p.i) > 4) };
}
// How bright, where 1 is one bulb on one battery. Twice the current is four times the light.
export const glow = (p) => (p.i / ONE) ** 2;
export const mood = (p) => { if (p.k === 'm' || p.k === 'z') return Math.abs(p.i) > .06 ? 'on' : 'off'; const g = glow(p); return g > .7 ? 'bright' : g > .04 ? 'dim' : 'off'; };
// Is the job done, whichever way the switches are? Tries every setting without touching the real ones.
export function works(parts, wants) {
  const sw = parts.filter((p) => (p.k === 's' || p.k === 'p') && !p.spare), was = sw.map((p) => p.on), things = parts.filter((p) => p.goal !== undefined).sort((a, b) => a.goal - b.goal); let ok = true;
  const states = Array.isArray(wants) ? wants : [wants]; for (const w of states) { const [bits, need] = w.includes(':') ? w.split(':') : ['', w]; if (bits && sw.length !== bits.length) { ok = false; break; } const order = [...sw].sort((a, b) => (a.k === b.k ? a.y - b.y || a.x - b.x : a.k === 's' ? -1 : 1)); order.forEach((p, i) => { p.on = bits ? bits[i] === '1' : p.on; }); const r = solve(parts); if (r.short.length || things.some((p, i) => { const m = mood(p); return { b: 'bright', d: 'dim', '-': 'off', o: 'on' }[need[i]] !== m; })) { ok = false; break; } }
  sw.forEach((p, i) => { p.on = was[i]; }); solve(parts); return ok;
}
