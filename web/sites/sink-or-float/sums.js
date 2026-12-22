// The foil boat and the submarine, with no drawing in them.
// Boat: a tray w wide with sides h high, folded from a strip of foil FOIL long. y goes up and the water is at 0.
export const FOIL = 10, high = (w) => (FOIL - w) / 2, LOAD = { d: .5, t: 3 }, G = 9;
export const boat = (w = 5) => ({ w, x: 0, y: -.2, a: 0, vy: 0, va: 0, load: [], water: 0, sunk: false });
export function floats(b, wave, dt) { // wave(x) is how high the water is there
  const h = high(b.w), n = 24, dx = b.w / n, s = Math.sin(b.a), k = Math.max(.2, Math.cos(b.a)); let F = 0, T = 0, M = .5; for (let i = 0; i < n; i++) { const x = (i + .5) * dx - b.w / 2, d = Math.max(0, Math.min(h, (wave(b.x + x * k) - b.y - x * s) / k)); F += d * dx; T += d * dx * (x * k - d / 2 * s); }
  T -= .5 * -(h / 3) * s; for (const q of b.load) { const m = LOAD[q.k]; M += m; T -= m * (q.x * k - q.y * s); } const low = b.a > 0 ? -1 : 1; if (b.water) { M += b.water; T -= b.water * low * b.w * .22 * Math.min(1, Math.abs(b.a) * 8); }
  const I = M * (b.w * b.w / 12 + h * h / 6) + .8; b.vy += G * (F - M) / (M + F * .5) * dt; b.va += G * T / I * dt; b.vy *= Math.exp(-3 * dt); b.va *= Math.exp(-3.5 * dt); b.y += b.vy * dt; b.a += b.va * dt;
  let over = 0; for (const e of [-1, 1]) { const top = b.y + e * b.w / 2 * s + h * k; over = Math.max(over, wave(b.x + e * b.w / 2 * k) - top); } if (over > 0) b.water += Math.min(over, .5) * 9 * dt; b.over = over; if (b.water > b.w * h * .7 || Math.abs(b.a) > 1.1 || (over > .5)) b.sunk = true; return b;
}
// name, what to carry, widest, highest, waves, what to say
export const JOBS = [
  ['Five ducks', 'ddddd', 0, 0, 0, 'Five ducks would like a lift. They could swim, but they have just had their feathers done.'], ['One big teapot', 't', 0, 0, 0, 'A teapot is heavy. Where will you put it?'], ['Ten ducks', 'dddddddddd', 0, 0, 0, 'Spread them out, or it will tip.'], ['The low bridge', 'dddddd', 0, 1.6, 0, 'The sides have to be low enough to go under.'],
  ['The little lock', 'dddddddddd', 3.4, 0, 0, 'Fold it in until it fits between the lock gates.'], ['Choppy', 'dddddddddddd', 0, 0, .3, 'There are waves today. Leave plenty of side above the water.'], ['Tea for ten', 'ttdddddddddd', 0, 0, .1, 'Two teapots. Mind the balance.'], ['Rush hour', 'dddddddddddddddddddddd', 0, 0, 0, 'Twenty-two ducks. You will need the roomiest boat you can fold.'],
];
export const wave = (amp, t) => (x) => (amp + .03) * (Math.sin(x * .9 - t * 2.1) * .7 + Math.sin(x * 1.7 + t * 1.3) * .3);
// where the next thing sits: in the lowest gap near x
export function seat(b, k, x) { const r = k === 'd' ? .27 : .62, lim = Math.max(0, b.w / 2 - r - .05); x = Math.max(-lim, Math.min(lim, x)); let y = r; for (let n = 0; n < 30; n++) { const hit = b.load.filter((q) => Math.hypot(q.x - x, q.y - y) < q.r + r - .02); if (!hit.length) break; y = Math.max(...hit.map((q) => q.y + Math.sqrt(Math.max(0, (q.r + r) ** 2 - (q.x - x) ** 2)))); } return { k, x, y, r }; }

// Submarine. # rock, o pearl, S start, : river water, which is lighter than sea water, > and < are currents
export const SEAS = [
  ['Down and up', ['..............', '..S...........', '.........o....', '..............', '.....o........', '............o.', '##....##......', '####.####..###', '##############']],
  ['The arch', ['..................', '..S...............', '.......####.......', '......######......', '.....##....##.....', '..o..##.o..##..o..', '.....#......#.....', '.................#', '####..........####', '##################']],
  ['Two caves', ['....................', '..S.................', '#######......#######', '#.....#......#.....#', '#..o..........#.o..#', '#.....#......#.....#', '#######..o...#.....#', '######..............', '#####......#########', '####################']],
  ['Zigzag', ['....................', '.S..................', '.........###########', '...................o', '###########.........', 'o...................', '.........###########', '...................o', '###########.........', '####################']],
  ['River mouth', ['.......:::::........', '..S....:::::........', '.......:::::......o.', '...o...:::::........', '.......::o::...##...', '..##...:::::..####..', '.####..:::::..####.o', '######.:::::.#######', '######.......######.', '####################']],
  ['Strong current', ['....................', '..S.................', '....................', '####>>>>>>>>####....', '..o.>>>>>>>>...o....', '####>>>>>>>>####....', '....................', '..o......o.......o..', '......<<<<<<<.......', '####################']],
  ['The keyhole', ['....................', '..S.................', '.........##.........', '.......######.......', '......###..###......', '..o...##.o..##...o..', '......###..###......', '.......##..##.......', '......###..###......', '..o..............o..', '####################']],
  ['Old shipwreck', ['....................', 'S...................', '......#.............', '......#......#......', '......#......#.....o', '..#############.....', '..#.o......o..#.....', '..#....#......#..o..', '...o...#..o.........', '#####..####..#######', '....................', '.o................o.', '####################']],
];
export const solid = (m, x, y) => y < 0 ? false : (m[Math.floor(y)]?.[Math.floor(x)] ?? '#') === '#';
export function subStep(s, m, push, tank, dt) { // push -1..1 across, tank -1 blows air in, 1 lets water in
  s.b = Math.max(0, Math.min(1, s.b + tank * .55 * dt)); const here = m[Math.floor(s.y)]?.[Math.floor(s.x)], sea = here === ':' ? .97 : 1; s.vy += ((.88 + s.b * .24) - (s.y < .45 ? sea * Math.max(.2, .55 + s.y) : sea)) * 26 * dt; s.vx += push * 7 * dt + (here === '>' ? 4.5 : here === '<' ? -4.5 : 0) * dt; s.vx *= Math.exp(-1.7 * dt); s.vy *= Math.exp(-1.5 * dt); let hit = 0;
  for (const ax of ['x', 'y']) { const v = ax === 'x' ? 'vx' : 'vy', was = s[ax]; s[ax] += s[v] * dt; let bad = false; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; if (solid(m, s.x + Math.cos(a) * .48, s.y + Math.sin(a) * .36)) { bad = true; break; } } if (bad || (ax === 'y' && s.y < .1)) { s[ax] = was; hit = Math.max(hit, Math.abs(s[v])); s[v] *= -.35; } } s.hit = hit; return s;
}
