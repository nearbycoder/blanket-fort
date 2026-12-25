// Every kind of sum, with no drawing in it, so a robot can check the answers.
export const KINDS = {
  count: 'Counting', dice: 'Spots', big: 'Biggest and smallest', legs: 'Sides and legs', tally: 'Tally marks', pairs: 'Counting in pairs', diff: 'How many more?',
  add: 'Adding', take: 'Taking away', ten: 'Making ten', double: 'Doubles and halves', add3: 'Three numbers', near: 'Near doubles', plus10: 'Ten more, ten less',
  times: 'Times tables', share: 'Sharing', twos: '2s, 5s and 10s', threes: '3s, 4s and 6s', sevens: '7s, 8s and 9s', elevens: '11s and 12s', remain: 'Leftovers',
  next: 'What comes next?', gap: 'The missing number', even: 'Odds and evens', square: 'Square numbers', round: 'Rounding', prime: 'Prime numbers', roman: 'Roman numerals',
  pie: 'Slices of pie', fracof: 'Fraction of a number', equiv: 'Same slice', dec: 'Tenths and decimals', pct: 'Percentages', fracadd: 'Adding slices',
  tens: 'Tens and ones', place: 'Digit value', neg: 'Below zero', mid: 'Halfway between', mult: 'Multiples', factor: 'Factors',
  coins: 'Counting coins', change: 'Giving change', clock: 'Minutes and hours', days: 'Days and weeks', length: 'Metres and cm', weight: 'Grams and kilos',
  story: 'Frog stories', step2: 'Two-step sums', perim: 'Around the shape', area: 'Garden tiles', balance: 'Balance the log',
  mix: 'A bit of everything',
};
export const SHELVES = [
  ['Looking and counting', ['count', 'dice', 'big', 'legs', 'tally', 'pairs', 'diff']],
  ['Adding and taking', ['add', 'take', 'ten', 'double', 'add3', 'near', 'plus10']],
  ['Times and sharing', ['times', 'share', 'twos', 'threes', 'sevens', 'elevens', 'remain']],
  ['Clever numbers', ['next', 'gap', 'even', 'square', 'round', 'prime', 'roman']],
  ['Fractions and bits', ['pie', 'fracof', 'equiv', 'dec', 'pct', 'fracadd']],
  ['Place and value', ['tens', 'place', 'neg', 'mid', 'mult', 'factor']],
  ['Money and time', ['coins', 'change', 'clock', 'days', 'length', 'weight']],
  ['Pond puzzles', ['story', 'step2', 'perim', 'area', 'balance']],
];
const rnd = (a, b) => Math.floor(a + Math.random() * (b - a + 1)), pick = (l) => l[rnd(0, l.length - 1)], gcd = (a, b) => (b ? gcd(b, a % b) : a), at = (l, L) => l[Math.min(l.length, L) - 1], many = (n, one, more = `${one}s`) => `${n} ${n === 1 ? one : more}`;
const SHAPES = { triangle: 3, square: 4, rectangle: 4, pentagon: 5, hexagon: 6, heptagon: 7, octagon: 8, nonagon: 9, decagon: 10 };
const LEGS = [['hen', 'hens', 2], ['cat', 'cats', 4], ['frog', 'frogs', 4], ['ant', 'ants', 6], ['bee', 'bees', 6], ['spider', 'spiders', 8], ['crab', 'crabs', 10]];
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const NONPRIMES = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49, 50, 51, 52, 54, 55, 56, 57, 58, 60, 62, 63, 64, 65, 66, 68, 69, 70, 72, 74, 75, 76, 77, 78, 80, 81, 82, 84, 85, 86, 87, 88, 90, 91, 92, 93, 94, 95, 96, 98, 99];
const toRoman = (n) => { let s = ''; for (const [v, r] of [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; } return s; };
const STORIES = [
  // Level 1 (8 stories)
  [1, () => { const a = rnd(2, 6), b = rnd(1, 4); return [`${a} frogs sit on a log. ${b} more ${b === 1 ? 'hops' : 'hop'} on. How many frogs now?`, a + b]; }],
  [1, () => { const a = rnd(4, 10), b = rnd(1, 3); return [`There are ${a} ducks. ${b} swim${b === 1 ? 's' : ''} away. How many are left?`, a - b]; }],
  [1, () => { const a = rnd(2, 7); return [`A snail has ${a} biscuits. A kind mouse brings 2 more. How many biscuits?`, a + 2]; }],
  [1, () => { const a = rnd(3, 8), b = rnd(1, 3); return [`${a} ladybirds rest on a leaf. ${b} fly away. How many stay?`, a - b]; }],
  [1, () => { const a = rnd(2, 6), b = rnd(2, 5); return [`Pippin finds ${a} pebbles and ${b} shells. How many treasures altogether?`, a + b]; }],
  [1, () => { const a = rnd(5, 10), b = rnd(1, 4); return [`There are ${a} cupcakes at the pond picnic. Frogs eat ${b}. How many left?`, a - b]; }],
  [1, () => { const a = rnd(1, 5), b = rnd(1, 5); return [`${a} green frogs and ${b} yellow frogs are singing. How many frogs in the choir?`, a + b]; }],
  [1, () => { const a = rnd(4, 9); return [`A duckling has ${a} berries and eats 3. How many berries are left?`, a - 3]; }],
  // Level 2 (8 stories)
  [2, () => { const a = rnd(8, 15), b = rnd(3, 7); return [`Croaker caught ${a} flies and let ${b} of them go. How many are still in the jar?`, a - b]; }],
  [2, () => { const a = rnd(6, 12), b = rnd(5, 9); return [`${a} tadpoles in one puddle, ${b} in another. How many tadpoles?`, a + b]; }],
  [2, () => { const a = rnd(2, 5); return [`Every newt wears 2 hats. How many hats do ${a} newts wear?`, a * 2]; }],
  [2, () => { const a = rnd(3, 8); return [`${a} hedgehogs each carry 2 apples. How many apples altogether?`, a * 2]; }],
  [2, () => { const a = rnd(10, 18), b = rnd(4, 8); return [`Granny Croak knitted ${a} socks and lost ${b}. How many socks left?`, a - b]; }],
  [2, () => { const a = rnd(7, 14), b = rnd(6, 11); return [`${a} water lilies opened yesterday and ${b} opened today. How many flowers?`, a + b]; }],
  [2, () => { const a = rnd(4, 9); return [`Sir Hopsalot has ${a} crowns. His twin brother has the exact same number. How many crowns in total?`, a * 2]; }],
  [2, () => { const a = rnd(12, 20), b = rnd(5, 9); return [`There were ${a} bubbles on the pond. ${b} popped! How many bubbles remain?`, a - b]; }],
  // Level 3 (8 stories)
  [3, () => { const a = rnd(3, 6), b = pick([5, 10]); return [`${a} lily pads, with ${b} beetles on each. How many beetles?`, a * b]; }],
  [3, () => { const a = rnd(12, 20), b = rnd(4, 9); return [`The pond party has ${a} chairs and ${b} are broken. How many can you sit on?`, a - b]; }],
  [3, () => { const a = rnd(2, 6); return [`${a * 2} buns are shared between 2 toads. How many buns each?`, a]; }],
  [3, () => { const a = rnd(3, 7); return [`${a} turtles each bring 3 sandwiches to the bank. How many sandwiches?`, a * 3]; }],
  [3, () => { const a = rnd(3, 8); return [`${a * 5} daisies are tied into bunches of 5. How many bunches?`, a]; }],
  [3, () => { const a = rnd(14, 25), b = rnd(7, 13); return [`Marmalade baked ${a} scones and ${b} muffins. How many treats altogether?`, a + b]; }],
  [3, () => { const a = rnd(4, 8); return [`A spider knits 4 socks for each of ${a} frogs. How many socks?`, a * 4]; }],
  [3, () => { const a = rnd(20, 35), b = rnd(8, 16); return [`Captain Splosh counted ${a} stars before ${b} hid behind a cloud. How many can he see?`, a - b]; }],
  // Level 4 (8 stories)
  [4, () => { const a = rnd(3, 8), b = rnd(3, 4); return [`A heron stands on ${b} stones, for ${a} minutes on each. How many minutes is that?`, a * b]; }],
  [4, () => { const a = rnd(25, 45), b = rnd(11, 19); return [`A dragonfly flew ${a} metres, had a rest, then flew ${b} more. How far altogether?`, a + b]; }],
  [4, () => { const a = rnd(3, 7), b = rnd(3, 5); return [`${a * b} acorns go into ${b} bags, the same in each. How many in one bag?`, a]; }],
  [4, () => { const a = rnd(4, 9), b = rnd(4, 6); return [`There are ${a} rowing boats with ${b} frogs in each boat. How many frogs?`, a * b]; }],
  [4, () => { const a = rnd(30, 60), b = rnd(12, 24); return [`Professor Plop wrote ${a} pages and smudged ${b} of them. How many clean pages?`, a - b]; }],
  [4, () => { const a = rnd(4, 9); return [`${a * 4} pebbles are shared equally among 4 otters. How many pebbles each?`, a]; }],
  [4, () => { const a = rnd(15, 30), b = rnd(10, 20), c = rnd(5, 12); return [`A swan swam ${a} m, then ${b} m, then ${c} m. How many metres in total?`, a + b + c]; }],
  [4, () => { const a = rnd(3, 8); return [`Each jar holds 6 fireflies. How many fireflies in ${a} full jars?`, a * 6]; }],
  // Level 5 (8 stories)
  [5, () => { const a = rnd(40, 80), b = rnd(12, 35); return [`The otter had ${a} pebbles and gave away ${b}. How many pebbles are left?`, a - b]; }],
  [5, () => { const a = rnd(6, 9), b = rnd(6, 8); return [`${a} rows of reeds with ${b} reeds in each. How many reeds?`, a * b]; }],
  [5, () => { const a = rnd(5, 12), b = rnd(6, 9); return [`${a * b} tadpoles line up in ${b} equal rows. How many in each row?`, a]; }],
  [5, () => { const a = rnd(45, 95), b = rnd(25, 65); return [`Two frogs jumped ${a} cm and ${b} cm. How far did they jump altogether?`, a + b]; }],
  [5, () => { const a = rnd(4, 9), b = rnd(3, 7), c = rnd(4, 12); return [`${a} baskets hold ${b} apples each, plus ${c} spare apples. How many apples?`, a * b + c]; }],
  [5, () => { const a = rnd(8, 12), b = rnd(5, 9), c = rnd(6, 15); return [`There were ${a * b} biscuits. ${c} were eaten at tea. How many left?`, a * b - c]; }],
  [5, () => { const a = rnd(6, 12); return [`A frog hops 8 cm every second. How many centimetres in ${a} seconds?`, a * 8]; }],
  [5, () => { const a = rnd(12, 30); return [`A pond concert ticket costs 5p. How much for ${a} frogs?`, a * 5]; }],
  // Level 6 (8 stories)
  [6, () => { const a = rnd(3, 8), b = rnd(4, 9), c = rnd(5, 15); return [`${a} nets hold ${b} fish each, and ${c} more fish are swimming about. How many fish?`, a * b + c]; }],
  [6, () => { const a = rnd(20, 60), b = rnd(3, 9); return [`A toad jumps ${a} cm. A frog jumps ${b} cm further. How far do they jump put together?`, a * 2 + b]; }],
  [6, () => { const a = rnd(4, 9), b = rnd(5, 9), c = rnd(2, 4); return [`${a} ducks lay ${b} eggs each, and ${c} eggs roll into the reeds. How many eggs are left?`, a * b - c]; }],
  [6, () => { const a = rnd(3, 7), b = rnd(4, 8), c = rnd(2, 5); return [`${a} frogs find ${b} coins each and ${c} toads find 10 coins each. How many coins altogether?`, a * b + c * 10]; }],
  [6, () => { const a = rnd(6, 12), b = rnd(3, 6); return [`A pond is ${a} m long and ${b} m wide. How far to walk all the way round it?`, (a + b) * 2]; }],
  [6, () => { const a = rnd(5, 11), b = rnd(4, 9); return [`A patch of lily pads is ${a} pads wide and ${b} pads long. How many pads?`, a * b]; }],
  [6, () => { const a = rnd(12, 24); return [`Half of ${a * 4} tadpoles grew legs on Monday, and 5 more on Tuesday. How many have legs?`, a * 2 + 5]; }],
  [6, () => { const a = rnd(8, 16), b = rnd(4, 9); return [`${a * b} berries are shared equally between ${b} bears. Each bear eats 3. How many has each bear left?`, a - 3]; }],
];
const ALL_KINDS = Object.keys(KINDS).filter((k) => k !== 'mix');
const EASY_KINDS = ['count', 'dice', 'big', 'legs', 'tally', 'pairs', 'diff', 'add', 'take', 'ten', 'double', 'add3', 'near', 'plus10', 'even', 'coins', 'story', 'next'];
const MID_KINDS = [...EASY_KINDS, 'times', 'share', 'twos', 'threes', 'gap', 'tens', 'place', 'mid', 'pie', 'change', 'clock', 'days', 'perim', 'balance'];
// The question: `say` it, `a` is the answer, `pic` is a picture to go with it, `wrong` is given when only some wrong answers make sense, `end` goes on every lily pad.
export function make(k, L = 1) {
  L = Math.max(1, Math.min(7, L)); const top = at([5, 10, 20, 50, 100, 200, 300], L);
  if (k === 'mix') return make(pick(L <= 2 ? EASY_KINDS : L <= 4 ? MID_KINDS : ALL_KINDS), L);

  // 1. Looking and counting
  if (k === 'count') { const n = rnd(1, Math.min(20, 3 + L * 3)); return { say: 'How many flies?', pic: { flies: n }, a: n }; }
  if (k === 'dice') { const d = Array.from({ length: at([1, 2, 2, 3, 3, 4, 5], L) }, () => rnd(1, 6)); return { say: 'How many spots?', pic: { dice: d }, a: d.reduce((a, b) => a + b, 0) }; }
  if (k === 'big') { const small = L > 1 && Math.random() < .5, hi = at([10, 20, 60, 100, 500, 1000, 9999], L), s = new Set(); while (s.size < 4) s.add(L > 3 && s.size && Math.random() < .6 ? Math.max(1, [...s][0] + pick([1, -1, 9, -9, 10, -10])) : rnd(1, hi)); const l = [...s].sort((a, b) => (small ? a - b : b - a)); return { say: small ? 'Which is the smallest?' : 'Which is the biggest?', a: l[0], wrong: l.slice(1) }; }
  if (k === 'legs') { if (L < 3 || Math.random() < .35) { const n = pick(Object.keys(SHAPES).slice(0, 4 + L)), corners = L > 1 && Math.random() < .5; return { say: `How many ${corners ? 'corners' : 'sides'} has ${/^[aeiou]/.test(n) ? 'an' : 'a'} ${n}?`, pic: { shape: n, sides: SHAPES[n] }, a: SHAPES[n] }; } const [one, more, legs] = pick(LEGS.slice(0, 2 + L)), n = rnd(1, L); return { say: `How many legs on ${many(n, one, more)}?`, a: n * legs }; }
  if (k === 'tally') { const n = rnd(at([3, 6, 10, 15, 20, 25, 30], L), at([10, 15, 22, 30, 40, 45, 50], L)); return { say: 'How many tallies?', pic: { tally: n }, a: n }; }
  if (k === 'pairs') { const n = rnd(2, at([5, 8, 12, 16, 20, 30, 50], L)), item = pick(['socks', 'boots', 'mittens', 'wings', 'ears', 'shoes']); return Math.random() < .65 ? { say: `How many ${item} in ${n} pairs?`, a: n * 2 } : { say: `${n * 2} ${item} make how many pairs?`, a: n }; }
  if (k === 'diff') { const b = rnd(1, top), d = rnd(1, at([5, 9, 15, 25, 45, 80, 120], L)), a = b + d; return Math.random() < .5 ? { say: `How many more is ${a} than ${b}?`, a: d } : { say: `Difference between ${a} and ${b}?`, a: d }; }

  // 2. Adding and taking
  if (k === 'add') { const a = rnd(1, top), b = rnd(1, top); return { say: `${a} + ${b}`, a: a + b }; }
  if (k === 'take') { const a = rnd(2, top * 2), b = rnd(1, a - 1); return { say: `${a} - ${b}`, a: a - b }; }
  if (k === 'ten') { const t = at([10, 10, 20, 20, 100, 100, 1000], L), s = at([1, 1, 1, 1, 10, 5, 50], L), a = rnd(1, t / s - 1) * s; return Math.random() < .5 ? { say: `${a} + ? = ${t}`, a: t - a } : { say: `${t} - ${a}`, a: t - a }; }
  if (k === 'double') { const a = rnd(1, at([5, 10, 15, 25, 50, 100, 250], L)); return Math.random() < .5 ? { say: `Double ${a}`, a: a * 2 } : { say: `Half of ${a * 2}`, a }; }
  if (k === 'add3') { const hi = at([4, 7, 12, 20, 35, 50, 80], L), a = rnd(1, hi), b = rnd(1, hi), c = rnd(1, hi); return { say: `${a} + ${b} + ${c}`, a: a + b + c }; }
  if (k === 'near') { const a = rnd(2, at([6, 10, 16, 25, 45, 75, 120], L)), b = a + pick([-1, 1]); return { say: `${a} + ${b}`, a: a + b }; }
  if (k === 'plus10') { const step = at([10, 10, 10, 10, 100, 100, 100], L), n = rnd(step + 1, step * at([3, 6, 9, 15, 6, 8, 9], L)), up = Math.random() < .5; return { say: `${step} ${up ? 'more' : 'less'} than ${n}`, a: up ? n + step : n - step }; }

  // 3. Times and sharing
  if (k === 'times') { const b = pick(at([[1, 2, 10], [2, 5, 10], [2, 3, 4, 5], [3, 4, 6], [6, 7, 8, 9], [7, 8, 9, 11, 12], [6, 7, 8, 9, 11, 12]], L)), a = rnd(1, L > 4 ? 12 : 10); return { say: `${a} × ${b}`, a: a * b }; }
  if (k === 'share') { const b = rnd(2, Math.min(12, 2 + L)), a = rnd(1, 4 + L); return { say: `${a * b} ÷ ${b}`, a }; }
  if (k === 'twos') { const b = pick([2, 5, 10]), a = rnd(1, at([5, 8, 10, 12, 12, 15, 20], L)); return L > 3 && Math.random() < .4 ? { say: `${a * b} ÷ ${b}`, a } : { say: `${a} × ${b}`, a: a * b }; }
  if (k === 'threes') { const b = pick([3, 4, 6]), a = rnd(1, at([5, 8, 10, 12, 12, 12, 15], L)); return L > 3 && Math.random() < .4 ? { say: `${a * b} ÷ ${b}`, a } : { say: `${a} × ${b}`, a: a * b }; }
  if (k === 'sevens') { const b = pick([7, 8, 9]), a = rnd(1, at([5, 7, 9, 10, 12, 12, 12], L)); return L > 3 && Math.random() < .4 ? { say: `${a * b} ÷ ${b}`, a } : { say: `${a} × ${b}`, a: a * b }; }
  if (k === 'elevens') { const b = pick([11, 12]), a = rnd(1, at([5, 7, 9, 10, 12, 12, 12], L)); return L > 3 && Math.random() < .4 ? { say: `${a * b} ÷ ${b}`, a } : { say: `${a} × ${b}`, a: a * b }; }
  if (k === 'remain') { const d = pick(at([[2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]], L)), q = rnd(1, at([4, 5, 6, 7, 8, 9, 10], L)), r = rnd(1, d - 1), n = d * q + r; const w = new Set(); while (w.size < 3) { const c = rnd(0, Math.max(d, 4)); if (c !== r) w.add(c); } return { say: `${n} shared by ${d}: how many left over?`, a: r, wrong: [...w], long: true }; }

  // 4. Clever numbers
  if (k === 'next') { const s = pick(at([[1, 2], [2, 5, 10], [3, 4, -1], [-2, 6, 7], [8, 9, -5], [11, 12, 25], [15, -7, 25]], L)), a = s < 0 ? rnd(-s * 5, -s * 5 + 40) : rnd(0, L * 4); return { say: `${[0, 1, 2, 3].map((i) => a + s * i).join(', ')}, ...`, a: a + s * 4 }; }
  if (k === 'gap') { const a = rnd(1, top), b = rnd(1, top), way = rnd(0, L > 3 ? 3 : 2); if (way === 3) { const x = rnd(2, 9), y = rnd(2, 10); return { say: `${x} × ? = ${x * y}`, a: y }; } return way === 0 ? { say: `${a} + ? = ${a + b}`, a: b } : way === 1 ? { say: `? + ${a} = ${a + b}`, a: b } : { say: `? - ${a} = ${b}`, a: a + b }; }
  if (k === 'even') { const odd = Math.random() < .5, hi = at([10, 20, 50, 100, 500, 1000, 5000], L), n = (o) => rnd(0, (hi >> 1) - 1) * 2 + (o ? 1 : 2), w = new Set(); while (w.size < 3) w.add(n(!odd)); return { say: `Find an ${odd ? 'odd' : 'even'} number`, a: n(odd), wrong: [...w] }; }
  if (k === 'square') { const n = rnd(1, at([5, 7, 9, 10, 12, 15, 20], L)); return L > 4 && Math.random() < .4 ? { say: `? × ? = ${n * n}`, a: n } : { say: `${n} × ${n} (${n} squared)`, a: n * n }; }
  if (k === 'round') { const to = L < 5 ? 10 : pick([10, 100]), hi = to === 10 ? at([50, 99, 199, 499, 999, 999, 999], L) : 950; let n; do n = rnd(to === 10 ? 11 : 105, hi); while (n % to === 0); const a = Math.round(n / to) * to, w = new Set([a + to, a - to, a + to * 2, a - to * 2].filter((x) => x >= 0 && x !== a)); return { say: `Round ${n} to the nearest ${to}`, a, wrong: [...w].slice(0, 3) }; }
  if (k === 'prime') { const cap = at([15, 25, 40, 55, 75, 90, 99], L), ps = PRIMES.filter((p) => p <= cap), nps = NONPRIMES.filter((x) => x <= cap), a = pick(ps), w = new Set(); while (w.size < 3) w.add(pick(nps)); return { say: 'Which is a prime number?', a, wrong: [...w] }; }
  if (k === 'roman') { const hi = at([10, 15, 20, 30, 50, 80, 100], L), n = rnd(1, hi); if (Math.random() < .5) return { say: `What number is ${toRoman(n)}?`, a: n }; const a = toRoman(n), w = new Set(); while (w.size < 3) { const m = rnd(1, hi); if (m !== n) w.add(toRoman(m)); } return { say: `Write ${n} in Roman numerals`, a, wrong: [...w] }; }

  // 5. Fractions and bits
  if (k === 'pie') { const all = []; for (const b of at([[2, 4], [2, 3, 4], [3, 4, 5], [4, 5, 6], [5, 6, 8], [6, 8, 10], [8, 10, 12]], L)) for (let a = 1; a < b; a++) if (gcd(a, b) === 1) all.push([a, b]); const [a, b] = pick(all), w = new Set(), pool = [...all, [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]; while (w.size < 3) { const [c, d] = pick(pool); if (c * b !== a * d) w.add(`${c}/${d}`); } return { say: 'How much pie is left?', pic: { pie: [a, b] }, a: `${a}/${b}`, wrong: [...w] }; }
  if (k === 'fracof') { const d = pick(at([[2], [2, 4], [2, 3, 4], [3, 4, 5], [4, 5, 6], [5, 6, 8], [6, 8, 10]], L)), num = L < 4 ? 1 : rnd(1, d - 1), g = gcd(num, d), n1 = num / g, d1 = d / g, mult = rnd(2, at([5, 6, 8, 9, 10, 12, 12], L)), tot = d1 * mult; return { say: `${n1}/${d1} of ${tot}`, a: n1 * mult }; }
  if (k === 'equiv') { const base = pick([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [2, 5], [3, 5]].slice(0, Math.min(7, 2 + L))), m = rnd(2, Math.min(6, 2 + L)), a = `${base[0] * m}/${base[1] * m}`, w = new Set(); while (w.size < 3) { const d = pick([4, 6, 8, 9, 10, 12, 15, 16, 20]), n = rnd(1, d - 1); if (n * base[1] !== base[0] * d) w.add(`${n}/${d}`); } return { say: `Which is the same as ${base[0]}/${base[1]}?`, a, wrong: [...w] }; }
  if (k === 'dec') { const a = rnd(1, at([5, 8, 15, 25, 45, 75, 95], L)), b = rnd(1, at([4, 8, 15, 25, 45, 75, 95], L)), sub = L > 2 && Math.random() < .45; const [x, y] = sub ? [Math.max(a, b) + 1, Math.min(a, b)] : [a, b], ans = sub ? x - y : x + y, fmt = (v) => (v / 10).toFixed(1); const w = new Set(); while (w.size < 3) { const d = pick([1, -1, 2, -2, 5, -5, 10, -10]); if (ans + d > 0 && ans + d !== ans) w.add(fmt(ans + d)); } return { say: `${fmt(x)} ${sub ? '-' : '+'} ${fmt(y)}`, a: fmt(ans), wrong: [...w] }; }
  if (k === 'pct') { const [p, div] = pick(at([[[50, 2]], [[50, 2], [10, 10]], [[50, 2], [25, 4], [10, 10]], [[50, 2], [25, 4], [10, 10], [20, 5]], [[50, 2], [25, 4], [75, 4], [10, 10], [20, 5]], [[10, 10], [20, 5], [25, 4], [30, 10], [75, 4]], [[10, 10], [25, 4], [40, 5], [75, 4], [80, 5]]], L)), base = rnd(1, at([6, 8, 10, 12, 15, 20, 25], L)) * div; return { say: `${p}% of ${base}`, a: Math.round(base * p / 100) }; }
  if (k === 'fracadd') { const d = pick(at([[4], [4, 5], [4, 5, 6], [5, 6, 8], [6, 8, 10], [8, 10, 12], [10, 12]], L)), sub = L > 2 && Math.random() < .45; let x, y, ans; if (sub) { x = rnd(2, d - 1); y = rnd(1, x - 1); ans = x - y; } else { x = rnd(1, d - 2); y = rnd(1, d - x); ans = x + y; } const a = ans === d ? '1' : `${ans}/${d}`, w = new Set(); while (w.size < 3) { const n = rnd(1, d); const s = n === d ? '1' : `${n}/${d}`; if (s !== a) w.add(s); } return { say: `${x}/${d} ${sub ? '-' : '+'} ${y}/${d}`, a, wrong: [...w] }; }

  // 6. Place and value
  if (k === 'tens') { const h = L > 4 ? rnd(1, L - 3) : 0, t = rnd(L > 1 ? 1 : 0, at([1, 3, 6, 9], L)) || (h ? 0 : 1), o = rnd(0, 9), a = h * 100 + t * 10 + o, w = new Set([h * 100 + o * 10 + t, a + 10, a - 10, a + 1, h * 10 + t + o, a + 100 * (h ? 1 : 0) || 0]); w.delete(a); return { say: 'What number is this?', pic: { tens: [h, t, o] }, a, wrong: [...w].filter((n) => n > 0).slice(0, 3) }; }
  if (k === 'place') { const digits = L < 3 ? 2 : L < 5 ? 3 : 4; let ds = []; while (ds.length < digits) { const d = rnd(ds.length === 0 ? 1 : 0, 9); if (!ds.includes(d)) ds.push(d); } const idx = rnd(0, digits - 1), num = ds.join(''), val = ds[idx] * 10 ** (digits - 1 - idx), w = new Set([ds[idx], ds[idx] * 10, ds[idx] * 100, ds[idx] * 1000, val + 10].filter((x) => x !== val)); return { say: `In ${num}, what is the ${ds[idx]} worth?`, a: val, wrong: [...w].slice(0, 3) }; }
  if (k === 'neg') { const hi = at([5, 8, 12, 18, 25, 40, 60], L), a = rnd(1, hi), b = a + rnd(1, hi), up = L > 2 && Math.random() < .45; const ans = up ? -a + b : a - b, say = up ? `${-a} + ${b}` : `${a} - ${b}`, w = new Set(); while (w.size < 3) { const d = pick([1, -1, 2, -2, 3, -3, 5, -5]); if (ans + d !== ans) w.add(ans + d); } return { say, a: ans, wrong: [...w] }; }
  if (k === 'mid') { const step = pick(at([[1, 2], [2, 3], [2, 4, 5], [3, 5, 6], [5, 10, 15], [10, 15, 25], [12, 25, 50]], L)), lo = rnd(1, at([6, 12, 20, 40, 60, 100, 200], L)), hi = lo + step * 2; return { say: `Halfway between ${lo} and ${hi}?`, a: lo + step }; }
  if (k === 'mult') { const t = pick(at([[2, 5, 10], [2, 3, 5, 10], [3, 4, 5], [4, 6, 7], [6, 7, 8], [7, 8, 9], [8, 9, 12]], L)), a = t * rnd(2, 12), w = new Set(); while (w.size < 3) { const n = rnd(t + 1, t * 12 + 3); if (n % t !== 0) w.add(n); } return { say: `Which is a multiple of ${t}?`, a, wrong: [...w] }; }
  if (k === 'factor') { const n = pick(at([[8, 10, 12, 14], [12, 14, 15, 16, 18], [18, 20, 24, 28], [24, 27, 30, 32, 36], [36, 40, 42, 45, 48], [48, 54, 56, 60, 64], [60, 72, 84, 96]], L)), fs = []; for (let i = 2; i < n && i <= 12; i++) if (n % i === 0) fs.push(i); const a = pick(fs), w = new Set(); while (w.size < 3) { const c = rnd(2, Math.min(15, n - 1)); if (n % c !== 0) w.add(c); } return { say: `Which is a factor of ${n}?`, a, wrong: [...w] }; }

  // 7. Money and time
  if (k === 'coins') { const kinds = at([[1, 2], [1, 2, 5], [1, 2, 5, 10], [2, 5, 10, 20], [5, 10, 20, 50], [1, 2, 5, 10, 20, 50], [2, 5, 10, 20, 50]], L), c = Array.from({ length: Math.min(6, 2 + Math.ceil(L / 2)) }, () => pick(kinds)).sort((a, b) => b - a); return { say: 'How much is here?', pic: { coins: c }, a: c.reduce((a, b) => a + b, 0), end: 'p' }; }
  if (k === 'change') { const pay = pick(at([[10], [10, 20], [20, 50], [50], [50, 100], [100], [100, 200]], L)), step = pay <= 20 ? 1 : pay <= 50 ? 2 : 5, cost = rnd(1, Math.floor(pay / step) - 1) * step; return { say: `Costs ${cost}p. Pay ${pay}p. Change?`, a: pay - cost, end: 'p' }; }
  if (k === 'clock') { if (L < 3 || Math.random() < .45) { const h = rnd(1, at([2, 3, 4, 5, 6, 8, 10], L)); return { say: `Minutes in ${many(h, 'hour')}?`, a: h * 60 }; } const m = pick([10, 15, 20, 25, 30, 35, 40, 45, 50]), left = 60 - m; return { say: `${m} minutes past the hour. How many minutes to the next hour?`, a: left, long: true }; }
  if (k === 'days') { const mode = rnd(0, 2); if (mode === 0) { const w = rnd(1, at([2, 3, 4, 6, 8, 10, 12], L)); return { say: `How many days in ${many(w, 'week')}?`, a: w * 7 }; } if (mode === 1) { const y = rnd(1, at([2, 3, 4, 5, 6, 8, 10], L)); return { say: `How many months in ${many(y, 'year')}?`, a: y * 12 }; } const d = rnd(1, 6), s = rnd(1, 6); return { say: `${d} weeks and ${s} days = how many days?`, a: d * 7 + s }; }
  if (k === 'length') { if (Math.random() < .5) { const m = rnd(1, at([3, 5, 8, 10, 12, 15, 20], L)), extra = L > 2 ? pick([0, 25, 50, 75]) : 0; return { say: extra ? `${m} m and ${extra} cm = ? cm` : `${m} metres = ? cm`, a: m * 100 + extra }; } const a = rnd(1, at([4, 8, 12, 20, 35, 50, 80], L)) * 5, b = rnd(1, at([4, 8, 12, 20, 35, 50, 80], L)) * 5; return { say: `${a} cm + ${b} cm`, a: a + b, end: 'cm' }; }
  if (k === 'weight') { if (Math.random() < .5) { const [txt, a] = pick([['Half a kilo', 500], ['Quarter of a kilo', 250], ['1 kilo', 1000], ['2 kilos', 2000], ['3 kilos', 3000], ['1 and a half kilos', 1500]].slice(0, Math.min(6, 2 + L))); return { say: `${txt} = how many grams?`, a, end: 'g' }; } const a = rnd(1, at([4, 6, 9, 12, 16, 20, 25], L)) * 50, b = rnd(1, at([4, 6, 9, 12, 16, 20, 25], L)) * 50; return { say: `${a}g + ${b}g`, a: a + b, end: 'g' }; }

  // 8. Pond puzzles
  if (k === 'story') { const pool = STORIES.filter(([l]) => l <= L && l > L - 3); const [say, a] = pick(pool.length ? pool : STORIES)[1](); return { say, a, long: true }; }
  if (k === 'step2') { if (L < 3) { const a = rnd(2, 8), b = rnd(2, 8), c = rnd(1, a + b - 1); return { say: `${a} + ${b} - ${c}`, a: a + b - c }; } const a = rnd(2, at([4, 5, 6, 8, 9, 10, 12], L)), b = rnd(2, at([4, 5, 6, 7, 8, 9, 10], L)), c = rnd(2, at([5, 8, 12, 15, 20, 25, 30], L)); return Math.random() < .5 ? { say: `(${a} × ${b}) + ${c}`, a: a * b + c } : { say: `(${a} × ${b}) - ${Math.min(c, a * b - 1)}`, a: a * b - Math.min(c, a * b - 1) }; }
  if (k === 'perim') { if (Math.random() < .5) { const s = rnd(2, at([6, 10, 15, 20, 25, 35, 50], L)), sides = pick([3, 4, 5, 6].slice(0, Math.min(4, 1 + L))), name = { 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon' }[sides]; return { say: `All sides of a ${name} are ${s} cm. Distance all round?`, a: s * sides, end: 'cm', long: true }; } const w = rnd(2, at([6, 9, 12, 16, 20, 25, 30], L)), h = rnd(2, at([5, 8, 10, 14, 18, 22, 28], L)); return { say: `A rectangle is ${w} cm by ${h} cm. Perimeter?`, a: (w + h) * 2, end: 'cm', long: true }; }
  if (k === 'area') { const w = rnd(2, at([4, 6, 8, 10, 12, 14, 15], L)), h = rnd(2, at([4, 5, 7, 9, 10, 12, 12], L)); return { say: `A pond rug is ${w} tiles wide and ${h} tiles long. How many tiles?`, a: w * h, long: true }; }
  // balance
  const a = rnd(2, at([6, 10, 15, 25, 40, 60, 80], L)), b = rnd(2, at([6, 10, 15, 25, 40, 60, 80], L)), c = rnd(1, a + b - 1);
  return { say: `${a} + ${b} = ${c} + ?`, a: a + b - c };
}
// Three wrong answers that are nearly right.
export function wrongs(q) {
  const w = new Set(q.wrong ?? []); w.delete(q.a); let guard = 0;
  while (w.size < 3 && guard++ < 400) {
    const d = pick([1, 2, 3, 10, -1, -2, -3, -10, 5, -5]);
    const n = q.a + (Math.abs(d) > 3 && Math.abs(q.a) < 12 ? Math.sign(d) * rnd(1, 4) : d);
    if ((q.a < 0 || n >= 0) && n !== q.a) w.add(n);
  }
  return [...w].slice(0, 3);
}
