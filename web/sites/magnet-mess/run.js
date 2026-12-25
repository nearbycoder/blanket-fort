// The mouse run: rules only, no pictures, so a program can check that every run can be done.
// # block, M mouse, C cheese, . crumb, o a magnet in the floor that grabs, x a steel plate that your magnet cannot work through, ~ sticky honey
export const RUNS = [
  ['Follow my finger', 'steel', ['########', '#M     #', '#      #', '#  .   #', '#      #', '#   .  #', '#      #', '#     C#', '########']],
  ['Round the block', 'steel', ['########', '#M    .#', '#      #', '#####  #', '#      #', '#.     #', '#  #####', '#     C#', '########']],
  ['Pencil case', 'steel', ['########', '#M #  .#', '#  #   #', '#  # # #', '#    # #', '#    # #', '#.   #C#', '########']],
  ['Snail shell', 'steel', ['########', '#M     #', '###### #', '#.   # #', '# ##.# #', '# #C # #', '# #### #', '#      #', '########']],
  ['A grabby spot', 'steel', ['########', '#M     #', '#      #', '#  o   #', '#     .#', '#   o  #', '#.     #', '#     C#', '########']],
  ['Honey floor', 'steel', ['########', '#M   ~~#', '#    ~~#', '#~~~ ~.#', '#~~~   #', '#  ~~~~#', '#.  ~~~#', '#    C #', '########']],
  ['Two grabbers', 'steel', ['########', '#M  #  #', '#   # .#', '# o #  #', '#   #o #', '#   #  #', '#      #', '#.    C#', '########']],
  ['Mouse with a magnet nose', 'magnet', ['########', '#M     #', '#      #', '#    . #', '#      #', '# .    #', '#      #', '#     C#', '########']],
  ['The steel plate', 'magnet', ['########', '#M     #', '#  .   #', '#      #', '#xxxxxx#', '#xxxxxx#', '#   .  #', '#     C#', '########']],
  ['Shove through the gap', 'magnet', ['########', '#M     #', '#      #', '### ####', '#xx xxx#', '#xxxxxx#', '#   .  #', '#C     #', '########']],
  ['Plates and blocks', 'magnet', ['########', '#M  x  #', '#   x .#', '#   x  #', '### ## #', '#      #', '# xxxx #', '#.xxxxC#', '########']],
  ['Zigzag', 'steel', ['########', '#M     #', '#####  #', '#.     #', '#  #####', '#     .#', '#####  #', '#C     #', '########']],
  ['Honey and grabbers', 'steel', ['########', '#M ~~  #', '#  ~~ .#', '#  ##  #', '#o ##  #', '#. ## o#', '#  ~~  #', '#  ~~ C#', '########']],
  ['The mousetrap factory', 'magnet', ['########', '#M  #. #', '#   #  #', '# o #  #', '#   xx #', '##  xx #', '#.  #  #', '#   # C#', '########']],
  ['Cheese vault', 'steel', ['########', '#M   o #', '#      #', '#.#### #', '# #C #.#', '# #  # #', '# ## # #', '#      #', '########']],
  ['The grand tour', 'magnet', ['########', '#M  #. #', '#   #  #', '### #  #', '#. x   #', '#  x####', '#  #   #', '#    ~C#', '########']],
  ['Corner cupboard', 'steel', ['########', '#M  # C#', '#   #  #', '#  .#  #', '#   #  #', '#   # .#', '#      #', '#  ##  #', '########']],
  ['Twin hallways', 'steel', ['########', '#M #   #', '#  # . #', '#  # # #', '# .  # #', '#### # #', '#C   # #', '#      #', '########']],
  ['Sticky island', 'steel', ['########', '#M     #', '# ~~~~ #', '# ~..~ #', '# ~  ~ #', '# ~~~~ #', '#      #', '#     C#', '########']],
  ['Three little rooms', 'steel', ['########', '#M #  .#', '#  #   #', '# ## ###', '#    # #', '#.##   #', '#  ### #', '#    #C#', '########']],
  ['Magnet slalom', 'magnet', ['########', '#M     #', '#  ##  #', '#.    .#', '#  ##  #', '#      #', '#  ##  #', '#     C#', '########']],
  ['Steel bridge', 'magnet', ['########', '#M  #  #', '#   # .#', '#  xx  #', '#  xx  #', '#. #   #', '#  #  C#', '#      #', '########']],
  ['Grabber alley', 'steel', ['########', '#M     #', '# o  o #', '#  ..  #', '#      #', '# o  o #', '#      #', '#     C#', '########']],
  ['Honey comb', 'steel', ['########', '#M~  ~.#', '# ~  ~ #', '#  ~~  #', '#~    ~#', '#  ~~  #', '#.~  ~ #', '#     C#', '########']],
  ['The letter S', 'steel', ['########', '#     M#', '# ######', '# .    #', '###### #', '#    . #', '# ######', '#C     #', '########']],
  ['Push across', 'magnet', ['########', '#M  x .#', '#   x  #', '#   x  #', '#   x  #', '#.  x  #', '#   x  #', '#   x C#', '########']],
  ['Double moat', 'magnet', ['########', '#M     #', '#xxxxxx#', '#  .   #', '#      #', '#xxxxxx#', '#   .  #', '#     C#', '########']],
  ['Pantry shelf', 'steel', ['########', '#M  # .#', '# o #  #', '#   #  #', '#   ## #', '#.     #', '# #### #', '#    C #', '########']],
  ['Waffle iron', 'steel', ['########', '#M #  .#', '#  # # #', '#    # #', '# #    #', '# # .# #', '# #  # #', '#    #C#', '########']],
  ['Sticky moat', 'magnet', ['########', '#M     #', '#~~~~~~#', '#  .   #', '#xxxxxx#', '#   .  #', '#~~~~~~#', '#     C#', '########']],
  ['Box in a box', 'steel', ['########', '#M    .#', '# #### #', '# #C # #', '# #  # #', '# ## # #', '#.     #', '#      #', '########']],
  ['Grabby corners', 'steel', ['########', '#M    o#', '#  ##  #', '# .  . #', '#  ##  #', '#o    o#', '#      #', '#     C#', '########']],
  ['Slide and push', 'magnet', ['########', '#M #   #', '#  # . #', '#  x   #', '#  x ###', '#. x   #', '#  #   #', '#  #  C#', '########']],
  ['Cheese garden', 'steel', ['########', '#M ~  .#', '#  # ~ #', '# ~#   #', '#  # ~ #', '#. #   #', '# ~  ~ #', '#    C #', '########']],
  ['Magnet alley', 'magnet', ['########', '#M #  .#', '#  # o #', '#  x   #', '#  x   #', '#  # o #', '#. #  C#', '########']],
  ['The hairpin', 'steel', ['########', '#M #  C#', '#  #   #', '#  # # #', '#. # #.#', '#  # # #', '#    # #', '#      #', '########']],
  ['Four pillars', 'magnet', ['########', '#M     #', '# #  # #', '#  xx  #', '# .xx. #', '# #  # #', '#      #', '#     C#', '########']],
  ['Honey spiral', 'steel', ['########', '#M~~   #', '#####  #', '#.  # ~#', '# # # ~#', '# #C#  #', '# ###  #', '#   ~~.#', '########']],
  ['Twin plates', 'magnet', ['########', '#M  #  #', '#xx # .#', '#xx #  #', '#   #xx#', '#.  #xx#', '#   #  #', '#     C#', '########']],
  ['Grabber vault', 'steel', ['########', '#M     #', '# #### #', '# #C.# #', '# o  o #', '# #### #', '#  .   #', '#      #', '########']],
  ['Steel courtyard', 'magnet', ['########', '#M    .#', '# xxxx #', '# x  x #', '# x  x #', '# xxxx #', '#.    C#', '########']],
  ['Mouse hotel', 'steel', ['########', '#M #  .#', '#  # # #', '# ## # #', '#    # #', '# ## # #', '#.#  #C#', '#      #', '########']],
  ['Honey shove', 'magnet', ['########', '#M ~~  #', '#  ~~ .#', '#xxxxxx#', '#xxxxxx#', '#. ~~  #', '#  ~~ C#', '########']],
  ['Watch the walls', 'steel', ['########', '#M o  .#', '#  #   #', '#  # o #', '#  #   #', '# o#  .#', '#  #   #', '#    C #', '########']],
  ['Checkerboard', 'magnet', ['########', '#M #  .#', '#    # #', '# # x  #', '#  x # #', '# #    #', '#.  # C#', '########']],
  ['Sticky vault', 'steel', ['########', '#M~   .#', '#~#### #', '# #C #~#', '# #~ # #', '# ## # #', '#.   ~ #', '#      #', '########']],
  ['Steel labyrinth', 'magnet', ['########', '#M #  .#', '#  x   #', '## ### #', '#.   x #', '# #### #', '#  o  C#', '########']],
  ['The cheese palace', 'magnet', ['########', '#M  # .#', '# o #  #', '#  xx  #', '#~ xx ~#', '#  ##  #', '#. o  C#', '#      #', '########']],
].map(([name, kind, rows]) => ({ name, kind, rows, w: rows[0].length, h: rows.length }));
export const at = (L, x, y) => L.rows[Math.floor(y)]?.[Math.floor(x)] ?? '#';
export function begin(L) { const s = { x: 0, y: 0, vx: 0, vy: 0, crumbs: [], grabs: [], cheese: null, won: false, bump: 0, felt: 0 }; L.rows.forEach((r, y) => [...r].forEach((c, x) => { const p = [x + .5, y + .5]; if (c === 'M') [s.x, s.y] = p; if (c === 'C') s.cheese = p; if (c === '.') s.crumbs.push(p); if (c === 'o') s.grabs.push(p); })); return s; }
const R = .3;
// hand: { x, y, pole } or null. Steel is always pulled. A magnet nose is pulled by one end and pushed by the other.
export function step(L, s, hand, dt) {
  let ax = 0, ay = 0; const pull = (x, y, g) => { const dx = x - s.x, dy = y - s.y, q = (dx * dx + dy * dy + .12) ** 1.5; ax += g * dx / q; ay += g * dy / q; }; s.felt = 0;
  if (hand && at(L, hand.x, hand.y) !== 'x') { const g = L.kind === 'magnet' && hand.pole < 0 ? -7.5 : 7.5, was = ax; pull(hand.x, hand.y, g); s.felt = Math.hypot(ax - was, ay); } for (const [x, y] of s.grabs) if (Math.hypot(x - s.x, y - s.y) < 1.5) pull(x, y, 1.5);
  const honey = at(L, s.x, s.y) === '~', rub = honey ? 3.4 : 1.7, a = Math.hypot(ax, ay), v = Math.hypot(s.vx, s.vy); if (v < .05 && a < rub) { s.vx = s.vy = 0; } else { s.vx += ax * dt; s.vy += ay * dt; const n = Math.hypot(s.vx, s.vy), drop = Math.min(n, rub * dt) + n * (honey ? 6 : 2.6) * dt; if (n) { s.vx *= Math.max(0, 1 - drop / n); s.vy *= Math.max(0, 1 - drop / n); } }
  const m = Math.hypot(s.vx, s.vy), top = 7; if (m > top) { s.vx *= top / m; s.vy *= top / m; } s.x += s.vx * dt; s.y += s.vy * dt; s.bump = 0;
  for (let j = Math.floor(s.y - R); j <= Math.floor(s.y + R); j++) for (let i = Math.floor(s.x - R); i <= Math.floor(s.x + R); i++) { if (at(L, i, j) !== '#') continue; const cx = Math.max(i, Math.min(i + 1, s.x)), cy = Math.max(j, Math.min(j + 1, s.y)), dx = s.x - cx, dy = s.y - cy, d = Math.hypot(dx, dy); if (d >= R || !d) continue; const X = dx / d, Y = dy / d, k = s.vx * X + s.vy * Y; s.x = cx + X * R; s.y = cy + Y * R; if (k < 0) { s.bump = Math.max(s.bump, -k); s.vx -= 1.25 * k * X; s.vy -= 1.25 * k * Y; } }
  s.ate = null; s.crumbs = s.crumbs.filter((c) => { if (Math.hypot(c[0] - s.x, c[1] - s.y) > .5) return true; s.ate = c; return false; }); if (Math.hypot(s.cheese[0] - s.x, s.cheese[1] - s.y) < .5) s.won = true; return s;
}
