// Every kind of sum, with no drawing in it, so a robot can check the answers.
export const KINDS = { count: 'Counting', dice: 'Spots', big: 'Biggest and smallest', legs: 'Sides and legs', add: 'Adding', take: 'Taking away', ten: 'Making ten', double: 'Doubles and halves', times: 'Times tables', share: 'Sharing', next: 'What comes next?', gap: 'The missing number', even: 'Odds and evens', coins: 'Counting coins', pie: 'Slices of pie', tens: 'Tens and ones', story: 'Frog stories', mix: 'A bit of everything' };
export const SHELVES = [['Looking and counting', ['count', 'dice', 'big', 'legs']], ['Adding and taking', ['add', 'take', 'ten', 'double']], ['Clever numbers', ['times', 'share', 'next', 'gap', 'even']], ['Real life', ['coins', 'pie', 'tens', 'story']]];
const rnd = (a, b) => Math.floor(a + Math.random() * (b - a + 1)), pick = (l) => l[rnd(0, l.length - 1)], gcd = (a, b) => (b ? gcd(b, a % b) : a), at = (l, L) => l[Math.min(l.length, L) - 1], many = (n, one, more = `${one}s`) => `${n} ${n === 1 ? one : more}`;
const SHAPES = { triangle: 3, square: 4, rectangle: 4, pentagon: 5, hexagon: 6, heptagon: 7, octagon: 8, nonagon: 9, decagon: 10 }, LEGS = [['hen', 'hens', 2], ['cat', 'cats', 4], ['frog', 'frogs', 4], ['ant', 'ants', 6], ['bee', 'bees', 6], ['spider', 'spiders', 8], ['crab', 'crabs', 10]];
const STORIES = [
  [1, () => { const a = rnd(2, 6), b = rnd(1, 4); return [`${a} frogs sit on a log. ${b} more ${b === 1 ? 'hops' : 'hop'} on. How many frogs now?`, a + b]; }],
  [1, () => { const a = rnd(4, 10), b = rnd(1, 3); return [`There are ${a} ducks. ${b} swim${b === 1 ? 's' : ''} away. How many are left?`, a - b]; }],
  [1, () => { const a = rnd(2, 7); return [`A snail has ${a} biscuits. A kind mouse brings 2 more. How many biscuits?`, a + 2]; }],
  [2, () => { const a = rnd(8, 15), b = rnd(3, 7); return [`Croaker caught ${a} flies and let ${b} of them go. How many are still in the jar?`, a - b]; }],
  [2, () => { const a = rnd(6, 12), b = rnd(5, 9); return [`${a} tadpoles in one puddle, ${b} in another. How many tadpoles?`, a + b]; }],
  [2, () => { const a = rnd(2, 5); return [`Every newt wears 2 hats. How many hats do ${a} newts wear?`, a * 2]; }],
  [3, () => { const a = rnd(3, 6), b = pick([5, 10]); return [`${a} lily pads, with ${b} beetles on each. How many beetles?`, a * b]; }],
  [3, () => { const a = rnd(12, 20), b = rnd(4, 9); return [`The pond party has ${a} chairs and ${b} are broken. How many can you sit on?`, a - b]; }],
  [3, () => { const a = rnd(2, 6); return [`${a * 2} buns are shared between 2 toads. How many buns each?`, a]; }],
  [4, () => { const a = rnd(3, 8), b = rnd(3, 4); return [`A heron stands on ${b} stones, for ${a} minutes on each. How many minutes is that?`, a * b]; }],
  [4, () => { const a = rnd(25, 45), b = rnd(11, 19); return [`A dragonfly flew ${a} metres, had a rest, then flew ${b} more. How far altogether?`, a + b]; }],
  [4, () => { const a = rnd(3, 7), b = rnd(3, 5); return [`${a * b} acorns go into ${b} bags, the same in each. How many in one bag?`, a]; }],
  [5, () => { const a = rnd(40, 80), b = rnd(12, 35); return [`The otter had ${a} pebbles and gave away ${b}. How many pebbles are left?`, a - b]; }],
  [5, () => { const a = rnd(6, 9), b = rnd(6, 8); return [`${a} rows of reeds with ${b} reeds in each. How many reeds?`, a * b]; }],
  [6, () => { const a = rnd(3, 8), b = rnd(4, 9), c = rnd(5, 15); return [`${a} nets hold ${b} fish each, and ${c} more fish are swimming about. How many fish?`, a * b + c]; }],
  [6, () => { const a = rnd(20, 60), b = rnd(3, 9); return [`A toad jumps ${a} cm. A frog jumps ${b} cm further. How far do they jump put together?`, a * 2 + b]; }],
];
// The question: `say` it, `a` is the answer, `pic` is a picture to go with it, `wrong` is given when only some wrong answers make sense, `end` goes on every lily pad.
export function make(k, L = 1) {
  L = Math.max(1, Math.min(7, L)); const top = at([5, 10, 20, 50, 100, 200], L);
  if (k === 'mix') return make(pick(['add', 'take', 'next', 'ten', 'double', 'even', 'story', 'big', 'dice', 'coins', 'legs', L > 2 ? 'times' : 'count', L > 2 ? 'gap' : 'count', L > 2 ? 'tens' : 'add', L > 3 ? 'share' : 'add', L > 3 ? 'pie' : 'take']), L);
  if (k === 'count') { const n = rnd(1, Math.min(20, 3 + L * 3)); return { say: 'How many flies?', pic: { flies: n }, a: n }; }
  if (k === 'dice') { const d = Array.from({ length: at([1, 2, 2, 3, 3, 4, 5], L) }, () => rnd(1, 6)); return { say: 'How many spots?', pic: { dice: d }, a: d.reduce((a, b) => a + b, 0) }; }
  if (k === 'big') { const small = L > 1 && Math.random() < .5, hi = at([10, 20, 60, 100, 500, 1000, 9999], L), s = new Set(); while (s.size < 4) s.add(L > 3 && s.size && Math.random() < .6 ? Math.max(1, [...s][0] + pick([1, -1, 9, -9, 10, -10])) : rnd(1, hi)); const l = [...s].sort((a, b) => (small ? a - b : b - a)); return { say: small ? 'Which is the smallest?' : 'Which is the biggest?', a: l[0], wrong: l.slice(1) }; }
  if (k === 'legs') { if (L < 3 || Math.random() < .35) { const n = pick(Object.keys(SHAPES).slice(0, 4 + L)), corners = L > 1 && Math.random() < .5; return { say: `How many ${corners ? 'corners' : 'sides'} has ${/^[aeiou]/.test(n) ? 'an' : 'a'} ${n}?`, pic: { shape: n, sides: SHAPES[n] }, a: SHAPES[n] }; } const [one, more, legs] = pick(LEGS.slice(0, 2 + L)), n = rnd(1, L); return { say: `How many legs on ${many(n, one, more)}?`, a: n * legs }; }
  if (k === 'add') { const a = rnd(1, top), b = rnd(1, top); return { say: `${a} + ${b}`, a: a + b }; }
  if (k === 'take') { const a = rnd(2, top * 2), b = rnd(1, a - 1); return { say: `${a} - ${b}`, a: a - b }; }
  if (k === 'ten') { const t = at([10, 10, 20, 20, 100, 100, 1000], L), s = at([1, 1, 1, 1, 10, 5, 50], L), a = rnd(1, t / s - 1) * s; return Math.random() < .5 ? { say: `${a} + ? = ${t}`, a: t - a } : { say: `${t} - ${a}`, a: t - a }; }
  if (k === 'double') { const a = rnd(1, at([5, 10, 15, 25, 50, 100, 250], L)); return Math.random() < .5 ? { say: `Double ${a}`, a: a * 2 } : { say: `Half of ${a * 2}`, a }; }
  if (k === 'times') { const b = pick(at([[1, 2, 10], [2, 5, 10], [2, 3, 4, 5], [3, 4, 6], [6, 7, 8, 9], [7, 8, 9, 11, 12]], L)), a = rnd(1, L > 4 ? 12 : 10); return { say: `${a} × ${b}`, a: a * b }; }
  if (k === 'share') { const b = rnd(2, Math.min(12, 2 + L)), a = rnd(1, 4 + L); return { say: `${a * b} ÷ ${b}`, a }; }
  if (k === 'gap') { const a = rnd(1, top), b = rnd(1, top), way = rnd(0, L > 3 ? 3 : 2); if (way === 3) { const x = rnd(2, 9), y = rnd(2, 10); return { say: `${x} × ? = ${x * y}`, a: y }; } return way === 0 ? { say: `${a} + ? = ${a + b}`, a: b } : way === 1 ? { say: `? + ${a} = ${a + b}`, a: b } : { say: `? - ${a} = ${b}`, a: a + b }; }
  if (k === 'even') { const odd = Math.random() < .5, hi = at([10, 20, 50, 100, 500, 1000, 5000], L), n = (o) => rnd(0, (hi >> 1) - 1) * 2 + (o ? 1 : 2), w = new Set(); while (w.size < 3) w.add(n(!odd)); return { say: `Find an ${odd ? 'odd' : 'even'} number`, a: n(odd), wrong: [...w] }; }
  if (k === 'coins') { const kinds = at([[1, 2], [1, 2, 5], [1, 2, 5, 10], [2, 5, 10, 20], [5, 10, 20, 50], [1, 2, 5, 10, 20, 50]], L), c = Array.from({ length: Math.min(6, 2 + Math.ceil(L / 2)) }, () => pick(kinds)).sort((a, b) => b - a); return { say: 'How much is here?', pic: { coins: c }, a: c.reduce((a, b) => a + b, 0), end: 'p' }; }
  if (k === 'pie') { const all = []; for (const b of at([[2, 4], [2, 3, 4], [3, 4, 5], [4, 5, 6], [5, 6, 8], [6, 8, 10], [8, 10, 12]], L)) for (let a = 1; a < b; a++) if (gcd(a, b) === 1) all.push([a, b]); const [a, b] = pick(all), w = new Set(), pool = [...all, [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]; while (w.size < 3) { const [c, d] = pick(pool); if (c * b !== a * d) w.add(`${c}/${d}`); } return { say: 'How much pie is left?', pic: { pie: [a, b] }, a: `${a}/${b}`, wrong: [...w] }; }
  if (k === 'tens') { const h = L > 4 ? rnd(1, L - 3) : 0, t = rnd(L > 1 ? 1 : 0, at([1, 3, 6, 9], L)) || (h ? 0 : 1), o = rnd(0, 9), a = h * 100 + t * 10 + o, w = new Set([h * 100 + o * 10 + t, a + 10, a - 10, a + 1, h * 10 + t + o, a + 100 * (h ? 1 : 0) || 0]); w.delete(a); return { say: 'What number is this?', pic: { tens: [h, t, o] }, a, wrong: [...w].filter((n) => n > 0).slice(0, 3) }; }
  if (k === 'story') { const [say, a] = pick(STORIES.filter(([l]) => l <= L && l > L - 3))[1](); return { say, a, long: true }; }
  const s = pick(at([[1, 2], [2, 5, 10], [3, 4, -1], [-2, 6, 7], [8, 9, -5], [11, 12, 25]], L)), a = s < 0 ? rnd(-s * 5, -s * 5 + 40) : rnd(0, L * 4); return { say: `${[0, 1, 2, 3].map((i) => a + s * i).join(', ')}, ...`, a: a + s * 4 };
}
// Three wrong answers that are nearly right.
export function wrongs(q) { const w = new Set(q.wrong ?? []); let guard = 0; while (w.size < 3 && guard++ < 400) { const d = pick([1, 2, 3, 10, -1, -2, -3, -10, 5, -5]), n = q.a + (Math.abs(d) > 3 && q.a < 12 ? Math.sign(d) * rnd(1, 4) : d); if (n >= 0 && n !== q.a) w.add(n); } return [...w].slice(0, 3); }
