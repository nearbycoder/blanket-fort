// The rules of Sock Jump, with no drawing in here, so a robot can test that every
// level can be finished (see test/levels.test.mjs). One tile is one unit.
export const H = 12, STEP = 1 / 60;
//  # quilt   = shelf you can jump up through   ^ pins   o button   S spring   m moth   F flag   P start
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
};
// A chunk line that starts with ! is the ground itself.
const build = (n) => { const c = CHUNKS[n], own = c.at(-1)[0] === '!', ground = own ? c.at(-1).replace('!', '#') : '############', air = own ? c.slice(0, -1) : c; return [...Array(H - 2 - air.length).fill('            '), ...air, ground, ground.replace(/[=^]/g, (x) => (x === '=' ? ' ' : '#'))]; };
export const join = (names) => { const all = ['begin', ...names, 'end'].map((n) => (n === 'begin' ? [...Array(H - 3).fill('      '), '  P   ', '######', '######'] : n === 'end' ? [...Array(H - 3).fill('        '), '    F   ', '########', '########'] : build(n))); return Array.from({ length: H }, (_, y) => all.map((c) => c[y]).join('')); };
export const LEVELS = [
  ['flat', 'hop', 'flat', 'gap'], ['hop', 'pins', 'gap', 'steps'], ['moth', 'gap', 'shelf', 'moth'], ['spring', 'pins', 'gap3', 'hop', 'moth'],
  ['bridge', 'isles', 'mothpit', 'steps', 'gap3'], ['wall', 'moth', 'tower', 'isles', 'pins'], ['bounce', 'gap3', 'mothpit', 'spring', 'isles'], ['tower', 'bounce', 'wall', 'gap3', 'isles', 'mothpit', 'spring'],
].map(join);
export const surprise = (rnd = Math.random) => { const k = Object.keys(CHUNKS), out = []; while (out.length < 7) { const n = k[Math.floor(rnd() * k.length)]; if (n !== out.at(-1)) out.push(n); } return join(out); };

export function start(rows) {
  const g = rows.map((r) => [...r]), W = Math.max(...rows.map((r) => r.length)), s = { g, W, x: 1, y: 1, vx: 0, vy: 0, ground: false, late: 0, early: 0, held: false, got: [], total: 0, moths: [], out: null, face: 1, events: [] };
  g.forEach((r, y) => r.forEach((c, x) => { if (c === 'P') { s.x = x + .5; s.y = y + 1; r[x] = ' '; } if (c === 'm') { s.moths.push({ x: x + .5, y: y + 1, d: -1 }); r[x] = ' '; } if (c === 'o') s.total++; })); return s;
}
const at = (s, x, y) => s.g[Math.floor(y)]?.[Math.floor(x)] ?? (y >= H || y < 0 ? ' ' : x < 0 || x >= s.W ? '#' : ' ');
const HALF = .34, TALL = .86;
/** Moves the world on by one tick. want = { left, right, jump }. x,y is the middle of the sock's sole. */
export function tick(s, want) {
  if (s.out) return; const dt = STEP, go = (want.right ? 1 : 0) - (want.left ? 1 : 0); s.events.length = 0;
  s.vx += (go * 7.4 - s.vx) * Math.min(1, dt * (s.ground ? 14 : 8)); if (go) s.face = go;
  s.late = s.ground ? .1 : s.late - dt; s.early = want.jump && !s.held ? .12 : s.early - dt; if (s.early > 0 && s.late > 0) { s.vy = -16.2; s.late = s.early = 0; s.ground = false; s.events.push('jump'); } if (!want.jump && s.vy < -7 && !s.sprung) s.vy += 60 * dt; s.held = want.jump;
  s.vy = Math.min(20, s.vy + 44 * dt); if (s.vy > 0) s.sprung = false;
  const nx = s.x + s.vx * dt, side = nx + Math.sign(s.vx) * HALF; if ([.05, .45, TALL].some((k) => at(s, side, s.y - k) === '#')) s.vx = 0; else s.x = nx;
  const ny = s.y + s.vy * dt; s.ground = false;
  if (s.vy >= 0) { const hit = [-HALF + .04, HALF - .04].some((k) => { const c = at(s, s.x + k, ny); return c === '#' || (c === '=' && Math.floor(ny) > Math.floor(s.y - .001)); }); if (hit) { if (s.vy > 6) s.events.push('land'); s.y = Math.floor(ny); s.vy = 0; s.ground = true; } else s.y = ny; }
  else if ([-HALF + .04, HALF - .04].some((k) => at(s, s.x + k, ny - TALL) === '#')) { s.vy = 0; s.events.push('bonk'); } else s.y = ny;
  for (const [kx, ky] of [[0, .1], [0, .7], [-HALF + .1, .3], [HALF - .1, .3]]) { const X = Math.floor(s.x + kx), Y = Math.floor(s.y - ky), c = s.g[Y]?.[X]; if (c === 'o') { s.g[Y][X] = ' '; s.got.push([X, Y]); s.events.push('button'); } else if (c === '^' && s.y - Y > .35) s.out = 'pins'; else if (c === 'S' && s.vy > 0 && s.y - Y > .3) { s.vy = -23; s.sprung = true; s.events.push('spring'); } else if (c === 'F') s.out = 'home'; }
  for (const m of s.moths) { if (m.gone) continue; const x = m.x + m.d * 2 * dt; if ('#^S'.includes(at(s, x + m.d * .4, m.y - .4)) || !'#='.includes(at(s, x + m.d * .4, m.y + .2))) m.d *= -1; else m.x = x; if (Math.abs(m.x - s.x) < .68 && s.y > m.y - .85 && s.y - TALL < m.y - .1) { if (s.vy > 1 && s.y < m.y - .25) { m.gone = true; s.vy = -12; s.events.push('squash'); } else s.out = 'moth'; } }
  if (s.y > H + 1.5) s.out = 'fell';
}
