// The rules of Sock Jump, with no drawing in here, so a robot can test that every
// level can be finished (see test/levels.test.mjs). One tile is one unit.
export const H = 12, STEP = 1 / 60;
//  # quilt   = shelf you can jump up through   ^ pins   o button   S spring   m moth   F flag   P start
//  ~ ice     > < moving belt   % biscuit that crumbles when you stand on it   u steam that floats you up
//  H hanger that slides   V hanger that goes up and down   h pin hedgehog (jump over it)   c sleeping cat (bounce on it)   L the lost sock
export const SOLID = '#~<>%';
export const CHUNKS = {
  flat: ['            ', '            ', '    ooo     '],
  hop: ['            ', '     o      ', '            ', '     ##     '],
  gap: ['     oo     ', '            ', '!####  #####'],
  gap3: ['     ooo    ', '            ', '            ', '!####   ####'],
  pins: ['     oo     ', '            ', '            ', '     ^^     '],
  steps: ['        o   ', '       ##   ', '     ####   ', '   ######   '],
  shelf: ['    oooo    ', '            ', '    =====   ', '   ^^^^^^   '],
  spring: ['       ooo  ', '       ###  ', '       ###  ', '       ###  ', '       ###  ', '   S   ###  '],
  moth: ['    o  o    ', '            ', '            ', '       m    '],
  mothpit: ['  o      o  ', '  ##    ##  ', '  ##  m ##  '],
  isles: ['   o  o  o  ', '            ', '   =  =  =  ', '            ', '!##       ##'],
  tower: ['     oo     ', '    ====    ', '            ', ' ===        ', '            ', '    ====    ', '     ^^     '],
  bridge: ['  oooooooo  ', '            ', '            ', '!#========##'],
  bounce: ['   o  o  o  ', '            ', '            ', '            ', ' S  S  S    ', '!##^#^##^###'],
  wall: ['     o      ', '     ##     ', '     ##     ', '  =  ##     ', '     ##     '],
  ice: ['     oo     ', '            ', '            ', '     ^^     ', '!~~~~~~~~~~~~'],
  floes: ['   o oo o   ', '            ', '            ', '!~~~  ~~  ~~~'],
  belt: ['   o    o   ', '            ', '            ', '   ^    ^   ', '!#>>>>>>>>>>#'],
  uphill: ['  o  o  o   ', '            ', '            ', '     ^      ', '!#<<<<<<<<<##'],
  biscuits: ['  oooooooo  ', '            ', '            ', '!##%%%%%%%%##'],
  crumbs: ['     oo     ', '     %%     ', '            ', '  %%    %%  ', '            ', '!##        ##'],
  steam: ['   o   ooo  ', '       ###  ', '   o   ###  ', '       ###  ', '   o   ###  ', '       ###  ', '   u   ###  '],
  kettle: ['    o  o    ', '            ', '   o ^^ o   ', '     ##     ', '     ##     ', '   u ##     '],
  hanger: ['   o oo o   ', '            ', '     H      ', '!##        ##'],
  lift: ['       ooo  ', '       ###  ', '       ###  ', '   V   ###  ', '       ###  ', '       ###  ', '       ###  '],
  hog: ['    oooo    ', '            ', '            ', '      h     '],
  hogs: ['     oo     ', '    ====    ', '            ', '   h    h   '],
  cat: ['    oooo    ', '            ', '            ', '            ', '     c      '],
  catwall: ['       oo   ', '       ##   ', '       ##   ', '       ##   ', '       ##   ', '   c   ##   '],
  tunnel: ['  ########  ', '  ########  ', '   o o  o   ', '     m      '],
  freezer: ['   o    o   ', '   ======   ', '            ', '     h      ', '!~~~~~~~~~~~~'],
  arch: ['   o oo o   ', '  ========  ', '            ', '    o  o    ', '     c      '],
  zigzag: ['       oo   ', '      ====  ', '  oo        ', ' ====       ', '    ^^^^    '],
  slides: ['    oooo    ', '            ', '     ^^     ', '!#>>>>~~~~~~#'],
  springpit: ['     oo     ', '     ##     ', '     ##     ', '     ##     ', '  S  ##  o  '],
  crumblegap: ['     oo     ', '            ', '  %%    %%  ', '!##  %%   ##'],
  steamhop: ['   o    o   ', '            ', '            ', '  u  ^^  u  '],
};
// A chunk line that starts with ! is the ground itself.
const build = (n) => { const c = CHUNKS[n], own = c.at(-1)[0] === '!', ground = own ? c.at(-1).replace('!', '#').slice(-12) : '############', air = own ? c.slice(0, -1) : c; return [...Array(H - 2 - air.length).fill('            '), ...air, ground, ground.replace(/[^ #]/g, (x) => ('=%'.includes(x) ? ' ' : '#'))]; };
export const join = (names) => { const all = ['begin', ...names, 'end'].map((n) => (n === 'begin' ? [...Array(H - 3).fill('      '), '  P   ', '######', '######'] : n === 'end' ? [...Array(H - 3).fill('        '), '    F   ', '########', '########'] : build(n))); return Array.from({ length: H }, (_, y) => all.map((c) => c[y]).join('')); };
// Each level hides one lost sock, at a spot in the air that takes a bit of finding.
const LOST = [
  [24, 5], [53, 3], [20, 6], [10, 3], [51, 3], [38, 4], [51, 1], [38, 2],
  [25, 4], [37, 3], [77, 3], [45, 3], [36, 3], [39, 1], [60, 3], [99, 1],
  [47, 5], [26, 2], [60, 4], [41, 5], [13, 3], [27, 2], [25, 3], [30, 5],
  [47, 5], [41, 6], [60, 4], [40, 4], [36, 6], [26, 3], [47, 3], [47, 4],
  [48, 4], [44, 3], [37, 4], [12, 6], [49, 5], [25, 3], [37, 3], [37, 4],
  [45, 3], [47, 5], [41, 1], [60, 2], [47, 4], [27, 2], [47, 3], [61, 2],
];
const hideSock = (rows, i) => { const [x, y] = LOST[i]; return rows.map((r, j) => (j === y ? r.slice(0, x) + 'L' + r.slice(x + 1) : r)); };
export const LEVELS = [
  ['flat', 'hop', 'flat', 'gap'], ['hop', 'pins', 'gap', 'steps'], ['moth', 'gap', 'shelf', 'moth'], ['spring', 'pins', 'gap3', 'hop', 'moth'],
  ['bridge', 'isles', 'mothpit', 'steps', 'gap3'], ['wall', 'moth', 'tower', 'isles', 'pins'], ['bounce', 'gap3', 'mothpit', 'spring', 'isles'], ['tower', 'bounce', 'wall', 'gap3', 'isles', 'mothpit', 'spring'],
  ['ice', 'cat', 'floes', 'flat', 'catwall'], ['biscuits', 'hop', 'crumbs', 'moth', 'biscuits'], ['belt', 'hog', 'uphill', 'gap', 'belt', 'steps'], ['flat', 'steam', 'pins', 'kettle', 'cat'],
  ['hanger', 'hogs', 'lift', 'gap3', 'hanger'], ['freezer', 'floes', 'catwall', 'crumbs', 'ice', 'steam'], ['tunnel', 'lift', 'uphill', 'hogs', 'kettle', 'biscuits'], ['hanger', 'freezer', 'steam', 'belt', 'crumbs', 'tunnel', 'lift', 'catwall'],
  ['biscuits', 'arch', 'hop', 'crumblegap'], ['zigzag', 'crumbs', 'springpit', 'flat'], ['arch', 'moth', 'biscuits', 'gap3', 'steps'], ['crumblegap', 'cat', 'zigzag', 'mothpit', 'biscuits'],
  ['springpit', 'crumbs', 'bridge', 'arch', 'pins'], ['biscuits', 'wall', 'crumblegap', 'tower', 'cat'], ['zigzag', 'bounce', 'crumbs', 'springpit', 'moth'], ['arch', 'crumblegap', 'spring', 'biscuits', 'isles', 'zigzag'],
  ['ice', 'slides', 'floes', 'hop'], ['slides', 'steamhop', 'ice', 'gap3', 'flat'], ['floes', 'belt', 'freezer', 'slides', 'steps'], ['steamhop', 'ice', 'catwall', 'floes', 'belt'],
  ['freezer', 'slides', 'uphill', 'steamhop', 'ice'], ['ice', 'springpit', 'floes', 'steam', 'slides'], ['slides', 'hogs', 'freezer', 'kettle', 'floes', 'belt'], ['freezer', 'steamhop', 'slides', 'catwall', 'ice', 'uphill'],
  ['cat', 'arch', 'tunnel', 'steps'], ['hog', 'zigzag', 'mothpit', 'springpit', 'cat'], ['tunnel', 'wall', 'arch', 'hogs', 'bridge'], ['catwall', 'moth', 'tower', 'zigzag', 'spring'],
  ['steamhop', 'tunnel', 'cat', 'isles', 'hogs'], ['arch', 'bounce', 'tunnel', 'wall', 'catwall'], ['hogs', 'springpit', 'kettle', 'arch', 'mothpit', 'tower'], ['tunnel', 'cat', 'zigzag', 'hogs', 'steamhop', 'arch'],
  ['belt', 'crumblegap', 'slides', 'springpit', 'cat'], ['steamhop', 'biscuits', 'hanger', 'zigzag', 'ice'], ['slides', 'arch', 'lift', 'mothpit', 'crumblegap'], ['freezer', 'springpit', 'kettle', 'belt', 'crumbs', 'arch'],
  ['uphill', 'crumblegap', 'steamhop', 'catwall', 'slides', 'hogs'], ['hanger', 'zigzag', 'biscuits', 'steam', 'slides', 'tunnel'], ['bounce', 'crumblegap', 'freezer', 'springpit', 'kettle', 'belt'], ['slides', 'arch', 'crumblegap', 'steamhop', 'catwall', 'tunnel', 'springpit'],
].map(join).map(hideSock);
export const surprise = (rnd = Math.random) => { const k = Object.keys(CHUNKS), out = []; while (out.length < 7) { const n = k[Math.floor(rnd() * k.length)]; if (n !== out.at(-1)) out.push(n); } return join(out); };

// Everything that moves lives in s.moths, whatever it is: k is moth, hog, cat, side, lift or crumb.
const LIVE = { m: 'moth', h: 'hog', c: 'cat', H: 'side', V: 'lift' };
export function start(rows) {
  const g = rows.map((r) => [...r]), W = Math.max(...rows.map((r) => r.length)), s = { g, W, x: 1, y: 1, vx: 0, vy: 0, ground: false, on: -1, under: ' ', late: 0, early: 0, held: false, got: [], total: 0, lost: false, moths: [], out: null, face: 1, events: [] };
  g.forEach((r, y) => r.forEach((c, x) => { if (c === 'P') { s.x = x + .5; s.y = y + 1; r[x] = ' '; } else if (LIVE[c]) { const plat = c === 'H' || c === 'V'; s.moths.push({ k: LIVE[c], x: x + (plat ? 1 : .5), y: y + 1, d: -1, x0: x + 1, y0: y + 1 }); r[x] = ' '; } if (c === 'o') s.total++; })); return s;
}
const at = (s, x, y) => s.g[Math.floor(y)]?.[Math.floor(x)] ?? (y >= H || y < 0 ? ' ' : x < 0 || x >= s.W ? '#' : ' ');
const HALF = .34, TALL = .86, WIDE = 1.3; const solid = (c) => SOLID.includes(c), wall = (s, x, y) => [.05, .45, TALL].some((k) => solid(at(s, x, y - k)));
/** Moves the world on by one tick. want = { left, right, jump }. x,y is the middle of the sock's sole. */
export function tick(s, want) {
  if (s.out) return; const dt = STEP, go = (want.right ? 1 : 0) - (want.left ? 1 : 0); s.events.length = 0;
  // hangers slide first, and carry the sock along
  s.moths.forEach((m, i) => {
    if (m.k === 'side') { const x = m.x + m.d * 2.2 * dt; if (Math.abs(x - m.x0) > 2.7 || solid(at(s, x + m.d * WIDE, m.y + .1))) m.d *= -1; else { if (s.on === i && !wall(s, s.x + x - m.x + m.d * HALF, s.y)) s.x += x - m.x; m.x = x; } }
    else if (m.k === 'lift') { const y = m.y + m.d * 2.2 * dt; if (y < m.y0 - 3 || y > m.y0 + 2.9) m.d *= -1; else { if (s.on === i) s.y += y - m.y; m.y = y; } }
    else if (m.k === 'crumb' && !m.gone) { m.t += dt; if (m.t > .55 && !m.fell) { m.fell = true; s.g[m.y][m.x] = ' '; s.events.push('crumble'); } if (m.t > 3 && !(Math.abs(s.x - m.x - .5) < 1 && s.y > m.y - .1 && s.y - TALL < m.y + 1.1)) { m.gone = true; s.g[m.y][m.x] = '%'; } }
  });
  const ice = s.ground && s.under === '~', belt = s.ground ? { '>': 3, '<': -3 }[s.under] ?? 0 : 0;
  s.vx += (go * 7.4 + belt - s.vx) * Math.min(1, dt * (ice ? (go ? 4 : .9) : s.ground ? 14 : 8)); if (go) s.face = go;
  s.late = s.ground ? .1 : s.late - dt; s.early = want.jump && !s.held ? .12 : s.early - dt; if (s.early > 0 && s.late > 0) { s.vy = -16.2; s.late = s.early = 0; s.ground = false; s.on = -1; s.events.push('jump'); } if (!want.jump && s.vy < -7 && !s.sprung) s.vy += 60 * dt; s.held = want.jump;
  let steam = false; for (let y = Math.floor(s.y - .05), n = 0; n < 7 && y < H; y++, n++) { const c = at(s, s.x, y); if (c === 'u') { steam = true; break; } if (solid(c)) break; }
  if (steam) { s.vy += (-8.5 - s.vy) * dt * 9; if (!s.puffed) s.events.push('steam'); } else s.vy = Math.min(20, s.vy + 44 * dt); s.puffed = steam; if (s.vy > 0) s.sprung = false;
  const nx = s.x + s.vx * dt; if (wall(s, nx + Math.sign(s.vx) * HALF, s.y)) s.vx = 0; else s.x = nx;
  const ny = s.y + s.vy * dt, fast = s.vy > 6; s.ground = false; s.on = -1;
  if (s.vy >= 0) {
    const feet = [0, -HALF + .04, HALF - .04].map((k) => at(s, s.x + k, ny)), hit = feet.find((c) => solid(c) || (c === '=' && Math.floor(ny) > Math.floor(s.y - .001))), ride = hit ? -1 : s.moths.findIndex((m) => (m.k === 'side' || m.k === 'lift') && Math.abs(m.x - s.x) < WIDE + .15 && s.y <= m.y + .06 && ny >= m.y);
    if (hit) { s.y = Math.floor(ny); s.under = hit; } else if (ride >= 0) { s.y = s.moths[ride].y; s.on = ride; s.under = 'H'; }
    if (hit || ride >= 0) { if (fast) s.events.push('land'); s.vy = 0; s.ground = true; if (hit === '%') for (const k of [-HALF + .04, HALF - .04]) { const X = Math.floor(s.x + k); if (at(s, X, s.y) === '%' && !s.moths.some((m) => m.k === 'crumb' && !m.gone && m.x === X && m.y === s.y)) { s.moths = s.moths.filter((m) => !(m.k === 'crumb' && m.gone)); s.moths.push({ k: 'crumb', x: X, y: s.y, t: 0 }); s.events.push('crack'); } } } else s.y = ny;
  } else if ([-HALF + .04, HALF - .04].some((k) => solid(at(s, s.x + k, ny - TALL)))) { s.vy = 0; s.events.push('bonk'); } else s.y = ny;
  for (const [kx, ky] of [[0, .1], [0, .7], [-HALF + .1, .3], [HALF - .1, .3]]) { const X = Math.floor(s.x + kx), Y = Math.floor(s.y - ky), c = s.g[Y]?.[X]; if (c === 'o') { s.g[Y][X] = ' '; s.got.push([X, Y]); s.events.push('button'); } else if (c === 'L') { s.g[Y][X] = ' '; s.lost = true; s.events.push('lost'); } else if (c === '^' && s.y - Y > .35) s.out = 'pins'; else if (c === 'S' && s.vy > 0 && s.y - Y > .3) { s.vy = -23; s.sprung = true; s.events.push('spring'); } else if (c === 'F') s.out = 'home'; }
  for (const m of s.moths) {
    if (m.gone || !'mothogcat'.includes(m.k)) continue;
    if (m.k === 'cat') { if (Math.abs(m.x - s.x) < 1.15 && s.vy > 1 && s.y > m.y - .75 && s.y < m.y + .05) { s.vy = -20.5; s.sprung = true; m.boing = 1; s.events.push('cat'); } continue; }
    const x = m.x + m.d * (m.k === 'hog' ? 1.3 : 2) * dt, wallish = at(s, x + m.d * .4, m.y - .4), floor = at(s, x + m.d * .4, m.y + .2); if (solid(wallish) || '^Su'.includes(wallish) || !(solid(floor) || floor === '=')) m.d *= -1; else m.x = x;
    if (Math.abs(m.x - s.x) < .68 && s.y > m.y - (m.k === 'hog' ? .7 : .85) && s.y - TALL < m.y - .1) { if (m.k === 'moth' && s.vy > 1 && s.y < m.y - .25) { m.gone = true; s.vy = -12; s.events.push('squash'); } else s.out = m.k; }
  }
  if (s.y > H + 1.5) s.out = 'fell';
}
