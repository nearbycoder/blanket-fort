// Room 8: The Toy Factory — six toy-chest arcade machines:
// Brick Drop, Marble Tilt, Wind-up Derby, Tile Match, Jack Pop, and Switch Track.
import { keys, rnd, pick, clamp, shuffle } from '/shared/fort.js';
import { sfx, sound, beep } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// ---------- 1. Brick Drop (blocks)
const TETRO = [
  { c: '#48c9ff', hi: '#a4e8ff', sh: '#1f86bf', s: [[0, 0], [1, 0], [2, 0], [3, 0]] }, // I
  { c: '#ffd43b', hi: '#fff0a0', sh: '#c99310', s: [[0, 0], [1, 0], [0, 1], [1, 1]] }, // O
  { c: '#b874ff', hi: '#e2c4ff', sh: '#7a3ec4', s: [[1, 0], [0, 1], [1, 1], [2, 1]] }, // T
  { c: '#57d678', hi: '#aef5be', sh: '#2d944a', s: [[1, 0], [2, 0], [0, 1], [1, 1]] }, // S
  { c: '#ff5d78', hi: '#ffabb8', sh: '#c02848', s: [[0, 0], [1, 0], [1, 1], [2, 1]] }, // Z
  { c: '#5b8cff', hi: '#b0c8ff', sh: '#2d56bd', s: [[0, 0], [0, 1], [1, 1], [2, 1]] }, // J
  { c: '#ff9442', hi: '#ffc898', sh: '#c75c14', s: [[2, 0], [0, 1], [1, 1], [2, 1]] }, // L
];
export const blocks = {
  id: 'blocks', look: .6, tip: 'Save a neat slot on the side for the long blue brick!',
  name: 'Brick Drop', colour: '#ff9442', back: '#241838', blurb: 'Stack shiny toy bricks',
  pad: [['left', 'right'], ['up', 'jump']],
  how: 'Slide, turn and drop colourful toy bricks to fill full rows. Drag to slide, tap to spin, flick down to drop — or use arrow keys and space.',
  art: svg('<rect x="10" y="50" width="20" height="20" rx="4" fill="#ff5d78"/><rect x="30" y="50" width="20" height="20" rx="4" fill="#ffd43b"/><rect x="50" y="50" width="20" height="20" rx="4" fill="#57d678"/><rect x="30" y="30" width="20" height="20" rx="4" fill="#b874ff"/><rect x="10" y="30" width="20" height="20" rx="4" fill="#b874ff"/><rect x="50" y="30" width="20" height="20" rx="4" fill="#b874ff"/><rect x="30" y="10" width="20" height="20" rx="4" fill="#48c9ff"/><circle cx="20" cy="60" r="4" fill="#ffabb8"/><circle cx="40" cy="60" r="4" fill="#fff0a0"/><circle cx="60" cy="60" r="4" fill="#aef5be"/><circle cx="40" cy="40" r="4" fill="#e2c4ff"/><circle cx="40" cy="20" r="4" fill="#a4e8ff"/>'),
  make({ W, H, fx, on, over }) {
    const X = 10, Y = 20, C = 28, OX = 24, OY = 54;
    let grid = Array.from({ length: X * Y }, () => null);
    let bag = [], cur = null, next = null, n = 0, lines = 0, level = 1, combo = 0;
    let acc = 0, rep = 0, soft = false, flash = [], flashT = 0, from = null, tNow = 0, plan = null, botWait = 0, thud = 0;
    const drawBag = () => { if (!bag.length) bag = shuffle([0, 1, 2, 3, 4, 5, 6]); return bag.pop(); };
    const norm = (s) => { const mx = Math.min(...s.map((q) => q[0])), my = Math.min(...s.map((q) => q[1])); return s.map(([a, b]) => [a - mx, b - my]); };
    const rot = (s) => { const h = Math.max(...s.map((q) => q[1])); return norm(s.map(([a, b]) => [h - b, a])); };
    const wide = (s) => Math.max(...s.map((q) => q[0])) + 1;
    const fits = (s, x, y, g = grid) => s.every(([a, b]) => { const px = x + a, py = y + b; return px >= 0 && px < X && py < Y && (py < 0 || !g[py * X + px]); });
    const spawn = () => {
      next ??= drawBag();
      const k = next; next = drawBag();
      const s = TETRO[k].s.map((q) => [...q]);
      cur = { k, s, x: Math.floor((X - wide(s)) / 2), y: -1, vx: 0, rest: 0 };
      cur.vx = cur.x; acc = 0; soft = false; plan = null;
      if (!fits(cur.s, cur.x, 0)) {
        for (const [a, b] of cur.s) if (b >= 0) grid[b * X + cur.x + a] = cur.k;
        cur = null;
        over(n, lines >= 20 ? `Master builder! ${lines} tidy rows cleared.` : lines ? `The toy crate is full after ${lines} rows.` : 'Oops! Bricks all over the workshop.');
      }
    };
    const shift = (d) => { if (cur && !flash.length && fits(cur.s, cur.x + d, cur.y)) { cur.x += d; cur.rest = 0; sfx('piece-slide', { vol: .35, rate: 1.15 }); return true; } return false; };
    const spin = () => {
      if (!cur || flash.length || cur.k === 1) return false;
      const s = rot(cur.s);
      for (const [dx, dy] of [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [0, -1]]) {
        if (fits(s, cur.x + dx, cur.y + dy)) { cur.s = s; cur.x += dx; cur.y += dy; cur.rest = 0; sfx('tap', { vol: .45, rate: 1.35 }); return true; }
      }
      return false;
    };
    const lock = () => {
      if (!cur) return;
      for (const [a, b] of cur.s) if (cur.y + b >= 0) grid[(cur.y + b) * X + cur.x + a] = cur.k;
      const col = TETRO[cur.k].c;
      for (const [a, b] of cur.s) if (cur.y + b >= 0) fx.burst(OX + (cur.x + a) * C + C / 2, OY + (cur.y + b) * C + C, { n: 2, colours: [col, '#fff'], shapes: ['dot'], speed: 80 });
      sfx('piece-place', { vol: .55 });
      cur = null;
      const full = [];
      for (let y = 0; y < Y; y++) if ([...Array(X)].every((_, x) => grid[y * X + x] !== null)) full.push(y);
      if (full.length) {
        flash = full; flashT = .28; combo++;
        const pts = [0, 100, 300, 500, 800][full.length] * level + (combo > 1 ? combo * 40 : 0);
        n += pts; lines += full.length; on.score(n, true);
        const lv = 1 + Math.floor(lines / 8);
        if (lv > level) { level = lv; sfx('level-up'); on.note(`Level ${level}`); } else sound.chime(full.length + combo - 1);
        const midY = OY + (full.reduce((a, b) => a + b, 0) / full.length) * C;
        const msg = full.length === 4 ? 'TOY TOWER!' : full.length === 3 ? 'Triple!' : full.length === 2 ? 'Double!' : combo > 1 ? `Combo ×${combo}!` : 'Snap!';
        shout(fx, W, OX + X * C / 2, midY, `${msg} +${pts}`, '#ffe27a', full.length >= 3 ? 18 : 14);
        for (const y of full) for (let x = 0; x < X; x += 2) fx.burst(OX + x * C + C, OY + y * C + C / 2, { n: 8, colours: ['#ffe27a', '#ff8fc4', '#7af0ff', '#fff'], shapes: ['star', 'square'], speed: 240 });
        if (full.length >= 3) { fx.shake(7); sfx('sparkle', { vol: .7 }); }
      } else { combo = 0; spawn(); }
    };
    const drop = () => {
      if (!cur || flash.length) return;
      let m = 0; while (fits(cur.s, cur.x, cur.y + 1)) { cur.y++; m++; }
      n += m * 2; on.score(n); thud = Math.min(7, 2 + m * .35); sfx('land', { vol: .45 }); lock();
    };
    function think() {
      if (!cur) return;
      let best = -1e9, out = null, s = cur.s;
      for (let r = 0; r < (cur.k === 1 ? 1 : 4); r++) {
        const w = wide(s);
        for (let x = 0; x <= X - w; x++) {
          let y = -1; if (!fits(s, x, y)) continue;
          while (fits(s, x, y + 1)) y++;
          if (y < 0) continue;
          const g = grid.slice(); for (const [a, b] of s) if (y + b >= 0) g[(y + b) * X + x + a] = cur.k;
          let clr = 0; for (let row = 0; row < Y; row++) if ([...Array(X)].every((_, c2) => g[row * X + c2] !== null)) clr++;
          const hs = Array(X).fill(0); let holes = 0, bump = 0;
          for (let c2 = 0; c2 < X; c2++) { let seen = false; for (let row = 0; row < Y; row++) { if (g[row * X + c2] !== null) { if (!seen) { hs[c2] = Y - row; seen = true; } } else if (seen) holes++; } }
          for (let c2 = 0; c2 < X - 1; c2++) bump += Math.abs(hs[c2] - hs[c2 + 1]);
          const agg = hs.reduce((a, b) => a + b, 0);
          const sc = clr * 8.5 - agg * .52 - holes * 6.8 - bump * .36;
          if (sc > best) { best = sc; out = { r, x }; }
        }
        s = rot(s);
      }
      plan = out;
    }
    const brick = (c, px, py, k, a = 1) => {
      const T = TETRO[k]; c.save(); c.globalAlpha = a;
      box(c, px + 1, py + 1, C - 2, C - 2, 5, T.sh);
      box(c, px + 1, py + 1, C - 2, C - 4, 5, T.c);
      box(c, px + 4, py + 3, C - 10, 4, 2, T.hi);
      dot(c, px + C / 2, py + C / 2 + 1, 5.2, T.sh);
      dot(c, px + C / 2, py + C / 2 - .5, 4.8, T.hi);
      dot(c, px + C / 2, py + C / 2, 3.6, T.c);
      c.restore();
    };
    on.note('Level 1'); spawn();
    return {
      get state() { return { n, lines, level }; },
      press(k) {
        if (k === 'left') { shift(-1); rep = .2; }
        else if (k === 'right') { shift(1); rep = .2; }
        else if (k === 'up') spin();
        else if (k === 'jump') drop();
      },
      down(x, y) { from = { x, y, at: cur?.x ?? 0, went: false, t: tNow, p: cur }; },
      move(x, y) {
        if (!from || !cur || from.p !== cur) return;
        const d = Math.round((x - from.x) / C);
        if (Math.abs(x - from.x) > 14 || Math.abs(y - from.y) > 14) from.went = true;
        while (cur.x < from.at + d && shift(1)) { /* slide */ }
        while (cur.x > from.at + d && shift(-1)) { /* slide */ }
        soft = y - from.y > 54;
      },
      up(x, y) {
        if (from && from.p === cur) {
          if (!from.went) spin();
          else if (y - from.y > 54 && tNow - from.t < .3 && Math.abs(x - from.x) < 85) drop();
        }
        from = null; soft = false;
      },
      auto(t) {
        if (!cur || flash.length || t < botWait) return;
        botWait = t + .09;
        if (!plan) think();
        if (!plan) return drop();
        if (plan.r > 0) { spin(); plan.r--; }
        else if (cur.x < plan.x) shift(1);
        else if (cur.x > plan.x) shift(-1);
        else drop();
      },
      draw(c, dt, t) {
        tNow = t; if (this.dead) dt = 0; thud *= .86;
        if (dt && flash.length) {
          flashT -= dt;
          if (flashT <= 0) {
            for (const row of flash) { grid.splice(row * X, X); grid.unshift(...Array(X).fill(null)); }
            flash = []; spawn();
          }
        } else if (dt && cur) {
          const d = keys.has('left') ? -1 : keys.has('right') ? 1 : 0;
          if (d && (rep -= dt) < 0) { shift(d); rep = .065; }
          const pace = keys.has('down') || soft ? .045 : Math.max(.12, .68 - (level - 1) * .06);
          acc += dt;
          if (acc >= pace) {
            acc = 0;
            if (fits(cur.s, cur.x, cur.y + 1)) { cur.y++; cur.rest = 0; if (keys.has('down') || soft) { n++; on.score(n); } }
            else { cur.rest += pace; if (cur.rest >= .35 || keys.has('down') || soft) lock(); }
          }
        }
        // Toy factory workshop backdrop
        sky(c, W, H, '#32204f', '#1c1230');
        for (let i = 0; i < 6; i++) {
          c.save(); c.translate(60 + i * 95, 24 + (i % 2) * 18); c.rotate(t * (i % 2 ? .4 : -.35) + i);
          dot(c, 0, 0, 18, '#ffffff0c');
          for (let j = 0; j < 6; j++) { c.rotate(1.047); box(c, -4, -23, 8, 9, 2, '#ffffff0c'); }
          dot(c, 0, 0, 7, '#281a42'); c.restore();
        }
        // Wooden toy crate frame
        c.save(); c.translate(0, thud * Math.sin(t * 50));
        box(c, OX - 10, OY - 10, X * C + 20, Y * C + 20, 14, '#c77d3e');
        box(c, OX - 5, OY - 5, X * C + 10, Y * C + 10, 10, '#17102c');
        for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) {
          c.fillStyle = (x + y) % 2 ? '#ffffff07' : '#ffffff0c';
          c.fillRect(OX + x * C + 1, OY + y * C + 1, C - 2, C - 2);
        }
        // Placed bricks
        for (let y = 0; y < Y; y++) {
          const lit = flash.includes(y);
          for (let x = 0; x < X; x++) {
            const k = grid[y * X + x]; if (k === null) continue;
            if (lit) box(c, OX + x * C + 1, OY + y * C + 1, C - 2, C - 2, 5, Math.sin(t * 45) > 0 ? '#fff' : '#ffe27a');
            else brick(c, OX + x * C, OY + y * C, k);
          }
        }
        // Ghost & active piece
        if (cur) {
          let gy = cur.y; while (fits(cur.s, cur.x, gy + 1)) gy++;
          if (gy !== cur.y) for (const [a, b] of cur.s) if (gy + b >= 0) {
            c.strokeStyle = TETRO[cur.k].c + '90'; c.lineWidth = 2.5;
            c.beginPath(); c.roundRect(OX + (cur.x + a) * C + 3, OY + (gy + b) * C + 3, C - 6, C - 6, 5); c.stroke();
          }
          cur.vx += (cur.x - cur.vx) * Math.min(1, dt * 24 || 1);
          for (const [a, b] of cur.s) if (cur.y + b >= 0) brick(c, OX + (cur.vx + a) * C, OY + (cur.y + b) * C, cur.k);
        }
        c.restore();
        // Right factory side panel
        const PX = 326, PW = 136;
        box(c, PX, OY, PW, 130, 18, '#ffffff14'); words(c, 'NEXT', PX + PW / 2, OY + 22, 16, '#ffd89a');
        if (next !== null) {
          const s = TETRO[next].s, w = wide(s), h = Math.max(...s.map((q) => q[1])) + 1;
          c.save(); c.translate(PX + PW / 2 - w * C * .42, OY + 82 - h * C * .42 + Math.sin(t * 3) * 3); c.scale(.84, .84);
          for (const [a, b] of s) brick(c, a * C, b * C, next);
          c.restore();
        }
        box(c, PX, OY + 148, PW, 86, 18, '#ffffff14'); words(c, 'ROWS', PX + PW / 2, OY + 170, 15, '#ffd89a'); words(c, String(lines), PX + PW / 2, OY + 206, 32, '#fff');
        box(c, PX, OY + 252, PW, 86, 18, '#ffffff14'); words(c, 'SPEED', PX + PW / 2, OY + 274, 15, '#ffd89a'); words(c, String(level), PX + PW / 2, OY + 310, 32, '#7af0ff');
        // Cheerful wooden toy robot watching from the shelf
        const rx = PX + PW / 2, ry = OY + 465 + Math.sin(t * 3) * 3;
        box(c, rx - 34, ry - 18, 68, 56, 14, '#ff9442'); box(c, rx - 24, ry - 48, 48, 36, 12, '#ffd43b');
        line(c, [[rx, ry - 48], [rx, ry - 64]], '#c9d2ea', 4); dot(c, rx, ry - 66, 6, '#ff5d78');
        eyes(c, rx, ry - 32, 10, 5.5, -0.7, cur ? clamp((cur.y - 10) / 10, -1, 1) : 0, t);
        smile(c, rx, ry - 20, 7, '#1d2350', 2.6);
        for (const [dx, col] of [[-14, '#48c9ff'], [0, '#57d678'], [14, '#ff5d78']]) dot(c, rx + dx, ry + 6, 5, col);
      },
    };
  },
};

// ---------- 2. Marble Tilt (marbles)
const BOARDS = [
  { start: [1, 12], cup: [8, 1], walls: [[0, 10, 6, 1], [3, 7, 7, 1], [0, 4, 6, 1], [4, 2, 1, 2]], holes: [[7, 10], [2, 8], [8, 5], [2, 2]], bumps: [[7, 12], [2, 5], [7, 3]], stars: [[8, 11], [1, 6], [8, 4]] },
  { start: [1, 12], cup: [8, 1], walls: [[2, 9, 1, 4], [2, 9, 5, 1], [6, 5, 1, 5], [1, 5, 3, 1], [4, 2, 5, 1]], holes: [[5, 11], [8, 8], [1, 7], [4, 4], [7, 3]], bumps: [[4, 10], [8, 6], [3, 3]], stars: [[1, 10], [8, 11], [2, 3], [5, 1]] },
  { start: [5, 12], cup: [5, 1], walls: [[1, 10, 3, 1], [6, 10, 3, 1], [3, 7, 4, 1], [1, 4, 2, 1], [7, 4, 2, 1], [4, 2, 2, 1]], holes: [[5, 9], [2, 7], [7, 7], [4, 5], [6, 5], [2, 2], [8, 2]], bumps: [[5, 11], [1, 6], [8, 6], [5, 3]], stars: [[1, 12], [8, 12], [5, 6], [1, 1], [8, 1]] },
  { start: [1, 12], cup: [1, 1], walls: [[0, 10, 7, 1], [7, 6, 1, 5], [2, 6, 5, 1], [2, 3, 1, 4], [2, 3, 6, 1]], holes: [[8, 11], [4, 8], [8, 4], [5, 4], [6, 1], [3, 1]], bumps: [[8, 9], [1, 8], [6, 5], [8, 2]], stars: [[8, 12], [3, 9], [1, 5], [8, 1]] },
  { start: [8, 12], cup: [1, 1], walls: [[2, 10, 6, 1], [2, 7, 1, 4], [4, 7, 6, 1], [6, 4, 1, 3], [0, 4, 4, 1], [4, 2, 4, 1]], holes: [[1, 11], [5, 9], [8, 8], [1, 6], [5, 5], [8, 3], [3, 2]], bumps: [[4, 12], [3, 8], [7, 6], [2, 3]], stars: [[1, 12], [7, 9], [1, 5], [8, 1]] },
];
export const marbles = {
  id: 'marbles', look: .55, tip: 'Gentle tilts beat full speed near the holes!',
  name: 'Marble Tilt', colour: '#5fd8ff', back: '#3a2212', blurb: 'Roll the glass marble home',
  pad: [['left', 'right'], ['up', 'down']],
  how: 'Tilt the wooden maze to guide your glass marble into the glowing star cup. Watch out for dark holes! Use arrow keys, or touch and drag where you want to roll.',
  art: svg('<rect x="6" y="6" width="68" height="68" rx="14" fill="#d49354" stroke="#8a4f22" stroke-width="6"/><rect x="18" y="34" width="34" height="10" rx="5" fill="#9c5a28"/><circle cx="60" cy="56" r="9" fill="#22120a"/><circle cx="58" cy="22" r="10" fill="#ffe27a"/><path d="M58 14l2.3 5 5.4.6-4 3.6 1 5.3-4.7-2.6-4.7 2.6 1-5.3-4-3.6 5.4-.6z" fill="#ff9442"/><circle cx="26" cy="56" r="11" fill="#48c9ff"/><path d="M19 52q7-6 14 2q-7 6-14-2z" fill="#fff" opacity=".75"/><circle cx="22" cy="51" r="3" fill="#fff"/>'),
  make({ W, H, fx, on, over }) {
    const X = 10, Y = 14, C = 42, OX = (W - X * C) / 2, OY = (H - Y * C) / 2 + 8, R = 13;
    let level = 0, n = 0, lives = 3, board, me, tiltX = 0, tiltY = 0, aim = null, sink = 0, win = 0, stars = [], bumps = [], holes = [], walls = [], path = [], pathT = 0, spin = 0;
    const cell = (x, y) => [OX + x * C + C / 2, OY + y * C + C / 2];
    function load() {
      level++;
      const B = BOARDS[(level - 1) % BOARDS.length];
      board = B;
      walls = B.walls.map(([x, y, w, h]) => ({ x: OX + x * C, y: OY + y * C, w: w * C, h: h * C }));
      holes = B.holes.map(([x, y]) => { const [px, py] = cell(x, y); return { x: px, y: py, gx: x, gy: y, r: 15 }; });
      bumps = B.bumps.map(([x, y]) => { const [px, py] = cell(x, y); return { x: px, y: py, r: 14, hit: 0 }; });
      stars = B.stars.map(([x, y]) => { const [px, py] = cell(x, y); return { x: px, y: py, got: false }; });
      resetMarble(); win = 0; path = [];
    }
    function resetMarble() {
      const [sx, sy] = cell(...board.start);
      me = { x: sx, y: sy, vx: 0, vy: 0, safe: .6 };
      sink = 0;
    }
    const cupAt = () => cell(...board.cup);
    function buildPath() {
      const blocked = new Uint8Array(X * Y);
      for (const [wx, wy, ww, wh] of board.walls) for (let y = wy; y < wy + wh; y++) for (let x = wx; x < wx + ww; x++) if (x >= 0 && x < X && y >= 0 && y < Y) blocked[y * X + x] = 1;
      for (const [hx, hy] of board.holes) blocked[hy * X + hx] = 1;
      const gx = clamp(Math.floor((me.x - OX) / C), 0, X - 1), gy = clamp(Math.floor((me.y - OY) / C), 0, Y - 1);
      const [tx, ty] = board.cup;
      const from = new Int16Array(X * Y).fill(-1), q = [gy * X + gx]; from[gy * X + gx] = -2;
      for (let i = 0; i < q.length; i++) {
        const cur = q[i], x = cur % X, y = Math.floor(cur / X);
        if (x === tx && y === ty) break;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const a = x + dx, b = y + dy, j = b * X + a;
          if (a >= 0 && b >= 0 && a < X && b < Y && !blocked[j] && from[j] === -1) { from[j] = cur; q.push(j); }
        }
      }
      const res = []; let cur = ty * X + tx;
      if (from[cur] !== -1) { while (cur !== -2 && cur >= 0) { res.push(cell(cur % X, Math.floor(cur / X))); cur = from[cur]; } res.reverse(); }
      path = res;
    }
    load(); on.note(hearts(lives));
    return {
      get state() { return { level, lives, n }; },
      down(x, y) { aim = [x, y]; }, move(x, y) { aim = [x, y]; }, up() { aim = null; },
      auto(t) {
        if (sink || win) return;
        if (!path.length || t > pathT) { buildPath(); pathT = t + .3; }
        const target = path.find((p) => Math.hypot(p[0] - me.x, p[1] - me.y) > 20) ?? cupAt();
        // Dampen velocity slightly toward next waypoint so marble hugs corners safely away from holes
        aim = [target[0] - me.vx * .22, target[1] - me.vy * .22];
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        let ix = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
        let iy = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
        if (ix || iy) aim = null;
        else if (aim) {
          const dx = aim[0] - me.x, dy = aim[1] - me.y, d = Math.hypot(dx, dy);
          if (d > 8) { ix = clamp(dx / 55, -1, 1); iy = clamp(dy / 55, -1, 1); }
        }
        tiltX += (ix - tiltX) * Math.min(1, dt * 10 || 1);
        tiltY += (iy - tiltY) * Math.min(1, dt * 10 || 1);
        if (dt && win) {
          win += dt;
          const [cx, cy] = cupAt();
          me.x += (cx - me.x) * Math.min(1, dt * 12); me.y += (cy - me.y) * Math.min(1, dt * 12);
          if (win > 1.1) { load(); fx.words(W / 2, H / 2, `Maze ${level}`, '#ffe27a', 24); }
        } else if (dt && sink) {
          sink += dt * 2.4;
          if (sink >= 1) {
            lives--; on.note(hearts(lives));
            if (lives < 1) over(n, level > 2 ? `You mastered ${level - 1} wooden mazes!` : 'Down the hatch! Try gentler tilts.');
            else { sound.bad(); resetMarble(); }
          }
        } else if (dt) {
          me.safe = Math.max(0, me.safe - dt);
          me.vx += tiltX * 640 * dt; me.vy += tiltY * 640 * dt;
          const drag = Math.pow(.22, dt); me.vx *= drag; me.vy *= drag;
          const spd = Math.hypot(me.vx, me.vy); if (spd > 300) { me.vx *= 300 / spd; me.vy *= 300 / spd; }
          spin += spd * dt * .06;
          // Gentle gravity pull near holes
          for (const h of holes) {
            const dx = h.x - me.x, dy = h.y - me.y, d = Math.hypot(dx, dy);
            if (d < h.r + 14 && d > 1) { me.vx += (dx / d) * 240 * dt; me.vy += (dy / d) * 240 * dt; }
          }
          const steps = 3;
          for (let s = 0; s < steps; s++) {
            me.x += me.vx * dt / steps; me.y += me.vy * dt / steps;
            if (me.x < OX + R) { me.x = OX + R; if (Math.abs(me.vx) > 65) sfx('marble', { vol: .25 }); me.vx = Math.abs(me.vx) * .55; }
            if (me.x > OX + X * C - R) { me.x = OX + X * C - R; if (Math.abs(me.vx) > 65) sfx('marble', { vol: .25 }); me.vx = -Math.abs(me.vx) * .55; }
            if (me.y < OY + R) { me.y = OY + R; if (Math.abs(me.vy) > 65) sfx('marble', { vol: .25 }); me.vy = Math.abs(me.vy) * .55; }
            if (me.y > OY + Y * C - R) { me.y = OY + Y * C - R; if (Math.abs(me.vy) > 65) sfx('marble', { vol: .25 }); me.vy = -Math.abs(me.vy) * .55; }
            for (const w of walls) {
              const nx = clamp(me.x, w.x, w.x + w.w), ny = clamp(me.y, w.y, w.y + w.h);
              const dx = me.x - nx, dy = me.y - ny, d = Math.hypot(dx, dy);
              if (d < R) {
                const ux = d ? dx / d : 0, uy = d ? dy / d : -1;
                me.x = nx + ux * R; me.y = ny + uy * R;
                const vn = me.vx * ux + me.vy * uy;
                if (vn < 0) { if (Math.abs(vn) > 70) sfx('marble', { vol: .3 }); me.vx -= 1.55 * vn * ux; me.vy -= 1.55 * vn * uy; }
              }
            }
            for (const b of bumps) {
              const dx = me.x - b.x, dy = me.y - b.y, d = Math.hypot(dx, dy);
              if (d < R + b.r && d > .01) {
                const ux = dx / d, uy = dy / d;
                me.x = b.x + ux * (R + b.r); me.y = b.y + uy * (R + b.r);
                me.vx = ux * Math.max(220, Math.hypot(me.vx, me.vy) * 1.15);
                me.vy = uy * Math.max(220, Math.hypot(me.vx, me.vy) * 1.15);
                b.hit = 1; n += 5; on.score(n); sfx('bumper', { vol: .55 }); fx.burst(b.x + ux * b.r, b.y + uy * b.r, { n: 8, colours: ['#ffe27a', '#fff'], speed: 150 });
              }
            }
          }
          for (const b of bumps) b.hit = Math.max(0, b.hit - dt * 5);
          for (const st of stars) if (!st.got && Math.hypot(me.x - st.x, me.y - st.y) < R + 13) {
            st.got = true; n += 30; on.score(n, true); sfx('star', { vol: .65 });
            fx.burst(st.x, st.y, { n: 16, colours: ['#ffe27a', '#fff'], shapes: ['star'] });
            shout(fx, W, st.x, st.y - 16, '+30', '#ffe27a', 13);
          }
          for (const h of holes) if (me.safe <= 0 && Math.hypot(me.x - h.x, me.y - h.y) < h.r - 2) {
            sink = .01; me.x = h.x; me.y = h.y; sfx('water-flush', { vol: .45, rate: 1.35 }); fx.shake(6);
            shout(fx, W, h.x, h.y - 22, 'Plop!', '#ffd0a0', 14); break;
          }
          const [cx, cy] = cupAt();
          if (!sink && Math.hypot(me.x - cx, me.y - cy) < 20) {
            win = .01; const bonus = 100 + level * 25; n += bonus; on.score(n, true);
            sfx('level-up'); sound.good(); fx.burst(cx, cy, { n: 45, colours: ['#ffe27a', '#5fd8ff', '#ff8fc4', '#fff'], speed: 300 });
            shout(fx, W, cx, cy - 26, `Goal! +${bonus}`, '#ffe27a', 17);
          }
        }
        // Wooden tabletop rendering
        sky(c, W, H, '#4a2b16', '#2a1609');
        box(c, OX - 14, OY - 14, X * C + 28, Y * C + 28, 20, '#6e3d1c');
        box(c, OX - 8, OY - 8, X * C + 16, Y * C + 16, 14, '#8c5128');
        box(c, OX, OY, X * C, Y * C, 8, '#dfa468');
        // Subtle woodgrain planks
        c.fillStyle = '#c98a4d44';
        for (let i = 0; i < Y; i += 2) c.fillRect(OX, OY + i * C, X * C, C);
        c.strokeStyle = '#9c5f2c26'; c.lineWidth = 1.5;
        for (let i = 1; i < X; i++) { c.beginPath(); c.moveTo(OX + i * C, OY); c.lineTo(OX + i * C, OY + Y * C); c.stroke(); }
        // Dark holes
        for (const h of holes) {
          dot(c, h.x, h.y, h.r + 3, '#7a451f');
          dot(c, h.x, h.y, h.r, '#1a0d07');
          dot(c, h.x - 2, h.y - 2, h.r - 4, '#0c0503');
        }
        // Glowing Star Cup
        const [cx, cy] = cupAt();
        dot(c, cx, cy, 22 + Math.sin(t * 5) * 2.5, '#ffe27a45');
        dot(c, cx, cy, 18, '#ff9442'); dot(c, cx, cy, 14, '#ffe27a');
        draw(c, 'star', cx, cy, 10, '#fff', t * 1.4);
        // Wooden walls with tilt-shifted drop shadows
        for (const w of walls) {
          box(c, w.x + 3 + tiltX * 4, w.y + 4 + tiltY * 4, w.w, w.h, 7, '#00000038');
          box(c, w.x, w.y, w.w, w.h, 7, '#874b21');
          box(c, w.x + 2, w.y + 2, w.w - 4, w.h - 6, 5, '#b86f38');
          box(c, w.x + 5, w.y + 4, w.w - 10, 4, 2, '#e2a66d66');
        }
        // Brass bumpers
        for (const b of bumps) {
          const r = b.r + b.hit * 4;
          dot(c, b.x + 2, b.y + 4, r, '#00000035');
          dot(c, b.x, b.y, r, b.hit > .2 ? '#fff' : '#e0a22e');
          dot(c, b.x, b.y, r - 4, b.hit > .2 ? '#ffe27a' : '#ff5d78');
          dot(c, b.x - 3, b.y - 3, 3.5, '#ffffff90');
        }
        // Collectible stars
        for (const st of stars) if (!st.got) draw(c, 'star', st.x, st.y + Math.sin(t * 4 + st.x) * 2, 11, '#ffe27a', t * 2);
        // Glass cat's-eye marble
        const sc = sink ? Math.max(0, 1 - sink) : win ? Math.max(.4, 1 - win * .4) : 1;
        if (sc > .05) {
          c.save(); c.translate(me.x, me.y); c.scale(sc, sc);
          if (!sink) oval(c, 3 + tiltX * 5, 5 + tiltY * 5, R, R * .85, '#00000040');
          dot(c, 0, 0, R, '#27a4e8');
          c.save(); c.rotate(spin);
          oval(c, 0, 0, R * .85, R * .35, '#8cf0ff', .4);
          oval(c, 0, 0, R * .65, R * .22, '#ff8fc4', -.6);
          c.restore();
          dot(c, -4, -4, 4.2, '#ffffffc8');
          dot(c, 4, 4, 2, '#ffffff60');
          c.restore();
        }
        // Subtle tilt spirit-bubble indicator at top
        box(c, W / 2 - 44, 8, 88, 20, 10, '#00000050');
        dot(c, W / 2 + tiltX * 26, 18 + tiltY * 4, 6, '#ffe27a');
        words(c, `Maze ${level}`, 62, 18, 15, '#ffe6be');
      },
    };
  },
};

// ---------- 3. Wind-up Derby (windup)
export const windup = {
  id: 'windup', look: .55, tip: 'Wind into the glowing gold zone — past red pops the spring!',
  name: 'Wind-up Derby', colour: '#ffd43b', back: '#243058', blurb: 'Wind the key and sprint!',
  pad: null,
  how: 'Tap rapidly (or press Space/Up) to wind your tin robot into the golden sweet spot without overwinding! When the bell rings, tap to hop over toy hazards and collect extra keys.',
  art: svg('<path d="M12 40h12v8H12z" fill="#ffd43b"/><circle cx="10" cy="36" r="6" fill="none" stroke="#ffd43b" stroke-width="4"/><circle cx="10" cy="52" r="6" fill="none" stroke="#ffd43b" stroke-width="4"/><rect x="24" y="26" width="38" height="34" rx="8" fill="#48c9ff"/><rect x="30" y="12" width="26" height="16" rx="6" fill="#ff5d78"/><circle cx="38" cy="20" r="3" fill="#fff"/><circle cx="50" cy="20" r="3" fill="#fff"/><rect x="31" y="34" width="24" height="16" rx="4" fill="#ffe27a"/><path d="M36 60v10M50 60v10" stroke="#1d2350" stroke-width="6" stroke-linecap="round"/><path d="M62 34l12-4M64 44l10 2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    const GROUND = 470, RX = 128;
    let heat = 0, n = 0, lives = 3, mode = 'wind', tension = 0, windTime = 3.2, overPop = 0;
    let dist = 0, goal = 1500, energy = 0, speed = 0, ry = 0, vy = 0, safe = 0, keySpin = 0;
    let obs = [], pickups = [], confetti = 0, winT = 0, botTap = 0;
    function setupHeat() {
      heat++; mode = 'wind'; tension = 0; windTime = 3.0; overPop = 0;
      dist = 0; goal = 1350 + heat * 360; ry = 0; vy = 0; safe = 0;
      obs = []; pickups = [];
      let x = 390;
      while (x < goal - 140) {
        const k = pick(['block', 'spool', 'duck']);
        obs.push({ x, k, w: k === 'block' ? 38 : 34, h: k === 'spool' ? 48 : 36, hit: false });
        if (Math.random() < .72) pickups.push({ x: x + rnd(-10, 10), y: 88, k: Math.random() < .42 ? 'key' : 'star', got: false });
        else if (Math.random() < .5) pickups.push({ x: x + rnd(95, 145), y: 24, k: 'star', got: false });
        x += rnd(210, 310) - Math.min(60, heat * 8);
      }
    }
    const launch = () => {
      if (mode !== 'wind') return;
      mode = 'run';
      const gold = tension >= 74 && tension <= 95;
      energy = clamp(32 + tension * .92 + (gold ? 22 : 0), 30, 140);
      speed = 195 + tension * 2.1 + (gold ? 55 : 0);
      sfx(gold ? 'power-up' : 'go');
      shout(fx, W, RX + 40, GROUND - 95, gold ? 'SUPER WIND-UP!' : tension < 35 ? 'Chug... chug...' : 'Off we go!', gold ? '#ffe27a' : '#fff', gold ? 18 : 15);
      if (gold) { n += 25; on.score(n, true); fx.burst(RX, GROUND - 40, { n: 24, colours: ['#ffe27a', '#ff8fc4', '#fff'] }); }
    };
    const tapAction = () => {
      if (mode === 'wind') {
        if (overPop > 0) return;
        tension += 14.5; keySpin += 1.4;
        sfx('clock-tick', { vol: .6, rate: .9 + tension * .007 });
        fx.burst(RX - 36, GROUND - 42, { n: 4, colours: ['#ffe27a', '#fff'], shapes: ['star'], speed: 100 });
        if (tension > 100) {
          tension = 28; overPop = .55; fx.shake(9); sfx('boing', { rate: 1.2 });
          fx.burst(RX - 34, GROUND - 46, { n: 18, colours: ['#ff5d78', '#ffe27a'], shapes: ['star'], speed: 220 });
          shout(fx, W, RX + 10, GROUND - 102, 'TWANG! Overwound!', '#ff8fa8', 15);
        }
      } else if (mode === 'run') {
        if (ry < 6) { vy = 560; sfx('jump', { vol: .5, rate: 1.25 }); fx.burst(RX, GROUND, { n: 6, colours: ['#ffe27a', '#fff'], shapes: ['dot'], speed: 110 }); }
      }
    };
    setupHeat(); on.note(hearts(lives));
    return {
      get state() { return { heat, mode, lives, n, dist: Math.round(dist) }; },
      down() { tapAction(); },
      press(k) {
        if (k === 'jump' || k === 'up' || k === 'go') tapAction();
        else if (k === 'right' && mode === 'wind' && tension >= 35) launch();
      },
      auto(t) {
        if (mode === 'wind') {
          if (overPop <= 0 && tension < 84 && t > botTap) { tapAction(); botTap = t + .18; }
          else if (tension >= 80 && windTime < 1.3) launch();
        } else if (mode === 'run' && ry < 6) {
          const near = obs.find((o) => !o.hit && o.x - dist > 18 && o.x - dist < 110);
          if (near) tapAction();
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt); overPop = Math.max(0, overPop - dt);
        if (dt && mode === 'wind') {
          tension = Math.max(0, tension - dt * 11);
          windTime -= dt;
          if (windTime <= 0) launch();
        } else if (dt && mode === 'run') {
          energy -= dt * (11.5 + heat * .6);
          const targetV = energy > 0 ? clamp(165 + energy * 2.1, 150, 395) : 0;
          speed += (targetV - speed) * Math.min(1, dt * 4);
          dist += speed * dt; keySpin += speed * dt * .05;
          if (ry > 0 || vy > 0) { vy -= 1580 * dt; ry += vy * dt; if (ry <= 0) { ry = 0; vy = 0; sfx('land', { vol: .25 }); } }
          for (const p of pickups) {
            if (p.got) continue;
            const px = RX + (p.x - dist), py = GROUND - 26 - p.y;
            if (Math.hypot(px - RX, py - (GROUND - 34 - ry)) < 36) {
              p.got = true;
              if (p.k === 'key') { energy = Math.min(140, energy + 26); n += 20; sfx('power-up', { vol: .6 }); shout(fx, W, RX, py - 24, 'Wind +20!', '#ffe27a', 13); }
              else { n += 10; sfx('coin', { vol: .5 }); }
              on.score(n, p.k === 'key'); fx.burst(px, py, { n: 10, colours: ['#ffe27a', '#fff'], shapes: ['star'] });
            }
          }
          for (const o of obs) {
            if (o.hit) continue;
            const ox = RX + (o.x - dist);
            if (Math.abs(ox - RX) < o.w / 2 + 14 && ry < o.h - 4) {
              o.hit = true;
              if (safe <= 0) {
                lives--; on.note(hearts(lives)); safe = 1.2; speed *= .45; energy = Math.max(12, energy - 16);
                fx.shake(8); sfx('bump'); fx.burst(RX + 14, GROUND - 26, { n: 18, colours: ['#ff5d78', '#ffe27a'] });
                shout(fx, W, RX + 10, GROUND - 84, pick(['Clonk!', 'Bzzrt!', 'Watch the toes!']), '#fff', 14);
                if (lives < 1) { over(n, `Your tin robot sprinted through ${heat - 1} heats!`); return; }
                sound.bad();
              }
            }
          }
          if (dist >= goal) {
            mode = 'win'; winT = 1.5;
            const bonus = 50 + Math.round(Math.max(0, energy)) + heat * 20;
            n += bonus; on.score(n, true); sfx('level-up'); sound.good();
            fx.burst(RX + 30, GROUND - 60, { n: 55, colours: ['#ffe27a', '#48c9ff', '#ff5d78', '#57d678'], speed: 340 });
            shout(fx, W, W / 2, 220, `Track ${heat} Clear! +${bonus}`, '#ffe27a', 20);
          } else if (energy <= 0 && speed < 15) {
            lives--; on.note(hearts(lives));
            if (lives < 1) over(n, 'Out of spring! Give the key a few more twists.');
            else { sound.bad(); sfx('lose-gently', { vol: .6 }); shout(fx, W, W / 2, 250, 'Unwound! Re-winding...', '#ffd89a', 16); mode = 'wind'; tension = 0; windTime = 2.8; }
          }
        } else if (dt && mode === 'win') {
          winT -= dt; dist += 90 * dt;
          if (winT <= 0) setupHeat();
        }
        // Workshop shelves background
        sky(c, W, H, '#2a3868', '#1b2244');
        for (let i = 0; i < 6; i++) {
          const sx = ((i * 120 - dist * .2) % (W + 120) + W + 120) % (W + 120) - 60;
          box(c, sx, 110 + (i % 2) * 110, 74, 10, 4, '#5a3d7a');
          box(c, sx + 12, 82 + (i % 2) * 110, 22, 28, 4, ['#ff5d78', '#ffd43b', '#57d678'][i % 3] + '88');
          dot(c, sx + 54, 96 + (i % 2) * 110, 14, '#48c9ff66');
        }
        // Wooden workbench track
        box(c, 0, GROUND, W, H - GROUND, 0, '#c9884a');
        box(c, 0, GROUND, W, 12, 0, '#e8b37a');
        for (let i = 0; i < 14; i++) {
          const gx = ((i * 44 - dist) % (W + 44) + W + 44) % (W + 44) - 22;
          box(c, gx, GROUND + 22, 20, 6, 3, '#a4642c');
        }
        // Progress ribbon at top
        box(c, 28, 22, W - 56, 18, 9, '#00000055');
        const prog = clamp(dist / goal, 0, 1);
        box(c, 31, 25, Math.max(12, (W - 62) * prog), 12, 6, '#57d678');
        words(c, `Track ${heat}`, W / 2, 56, 17, '#ffe27a');
        // Finish gate
        const fx0 = RX + (goal - dist);
        if (fx0 < W + 80) {
          box(c, fx0 - 4, GROUND - 140, 8, 140, 3, '#fff');
          for (let r = 0; r < 3; r++) for (let col2 = 0; col2 < 4; col2++) {
            c.fillStyle = (r + col2) % 2 ? '#1d2350' : '#fff';
            c.fillRect(fx0 + 4 + col2 * 10, GROUND - 138 + r * 10, 10, 10);
          }
        }
        // Pickups
        for (const p of pickups) {
          if (p.got) continue;
          const px = RX + (p.x - dist), py = GROUND - 26 - p.y + Math.sin(t * 5 + p.x) * 4;
          if (px < -30 || px > W + 30) continue;
          if (p.k === 'key') {
            c.save(); c.translate(px, py); c.rotate(Math.sin(t * 4) * .2);
            dot(c, 0, -6, 9, '#ffd43b'); dot(c, 0, -6, 4, '#243058'); box(c, -3, 2, 6, 14, 2, '#ffd43b'); box(c, 3, 9, 6, 4, 1, '#ffd43b');
            c.restore();
          } else draw(c, 'star', px, py, 12, '#ffe27a', t * 3);
        }
        // Obstacles
        for (const o of obs) {
          const ox = RX + (o.x - dist); if (ox < -50 || ox > W + 50) continue;
          c.save(); c.translate(ox, GROUND); if (o.hit) { c.globalAlpha = .4; c.rotate(.6); }
          if (o.k === 'block') { box(c, -18, -36, 36, 36, 6, '#ff5d78'); box(c, -12, -30, 24, 24, 4, '#ff8fa3'); words(c, 'A', 0, -17, 18, '#fff'); }
          else if (o.k === 'spool') { box(c, -15, -42, 30, 36, 4, '#b874ff'); box(c, -20, -48, 40, 8, 3, '#e0a050'); box(c, -20, -8, 40, 8, 3, '#e0a050'); }
          else { oval(c, 0, -14, 18, 13, '#ffd43b'); dot(c, -10, -25, 10, '#ffd43b'); dot(c, -14, -27, 2.5, '#1d2350'); c.fillStyle = '#ff7a3b'; c.beginPath(); c.moveTo(-20, -25); c.lineTo(-28, -22); c.lineTo(-20, -19); c.fill(); }
          c.restore();
        }
        // Tin Wind-Up Robot
        const bob = mode === 'run' && ry < 2 ? Math.abs(Math.sin(dist * .07)) * 5 : Math.sin(t * 6) * 1.5;
        if (safe <= 0 || Math.sin(t * 28) > -.2) {
          c.save(); c.translate(RX, GROUND - ry - bob);
          if (overPop > 0) c.rotate(Math.sin(t * 50) * .18);
          oval(c, 0, ry + bob + 2, 24 - ry * .08, 6, '#00000040');
          // Spinning brass key on back
          c.save(); c.translate(-26, -34);
          box(c, -6, -3, 14, 6, 2, '#ffd43b');
          const ks = Math.cos(keySpin * 2);
          c.strokeStyle = '#ffd43b'; c.lineWidth = 4;
          c.beginPath(); c.ellipse(-10, -8 * ks, 7, Math.max(2, Math.abs(7 * ks)), 0, 0, 7); c.stroke();
          c.beginPath(); c.ellipse(-10, 8 * ks, 7, Math.max(2, Math.abs(7 * ks)), 0, 0, 7); c.stroke();
          c.restore();
          // Legs
          const stride = mode === 'run' ? Math.sin(dist * .11) * 10 : 0;
          line(c, [[-8, -14], [-8 + stride, 0]], '#1d2350', 7); line(c, [[10, -14], [10 - stride, 0]], '#1d2350', 7);
          // Tin body & head
          box(c, -22, -52, 44, 40, 10, '#48c9ff'); box(c, -14, -44, 28, 22, 5, '#ffe27a');
          dot(c, 0, -33, 6, '#ff5d78');
          box(c, -17, -76, 34, 26, 9, '#ff5d78');
          line(c, [[0, -76], [0, -88]], '#ffd43b', 4); dot(c, 0, -90, 5, '#ffe27a');
          eyes(c, 6, -65, 6, 4.2, 1, ry > 10 ? -.5 : 0, t);
          smile(c, 6, -57, 5, '#1d2350', 2.2);
          c.restore();
        }
        // Wind-up gauge or Spring Energy bar
        if (mode === 'wind') {
          box(c, 44, 130, W - 88, 118, 24, '#141a3ce0');
          words(c, 'TAP TO WIND UP!', W / 2, 158, 24, '#ffe27a');
          const bx = 70, bw = W - 140;
          box(c, bx, 184, bw, 28, 14, '#2a3360');
          // Sweet-spot gold zone (74%..95%) & danger red zone (95%..100%)
          box(c, bx + bw * .74, 184, bw * .21, 28, 6, '#ffd43b66');
          box(c, bx + bw * .95, 184, bw * .05, 28, 6, '#ff5d7899');
          const col = tension > 95 ? '#ff5d78' : tension >= 74 ? '#ffd43b' : '#57d678';
          box(c, bx + 2, 186, Math.max(8, (bw - 4) * clamp(tension / 100, 0, 1)), 24, 12, col);
          words(c, `GO in ${Math.max(1, Math.ceil(windTime))}...`, W / 2, 232, 17, '#cfe6ff');
        } else if (mode === 'run') {
          box(c, 28, GROUND + 64, W - 56, 22, 11, '#00000050');
          const ek = clamp(energy / 120, 0, 1);
          box(c, 31, GROUND + 67, Math.max(10, (W - 62) * ek), 16, 8, ek < .25 ? '#ff5d78' : '#ffd43b');
          words(c, 'SPRING POWER', W / 2, GROUND + 106, 15, '#fff3d0');
        }
      },
    };
  },
};

// ---------- 4. Tile Match (domino)
const DCOL = ['#ff5d78', '#ffd43b', '#48c9ff'];
const DHI = ['#ffabb8', '#fff0a0', '#a4e8ff'];
export const domino = {
  id: 'domino', look: .6, tip: 'Line up 4 of the same colour across or down to pop dust specs!',
  name: 'Tile Match', colour: '#ff5d78', back: '#1a2048', blurb: 'Pop cheeky dust specs',
  pad: [['left', 'right'], ['up', 'jump']],
  how: 'Drop 2-colour dominoes into the toy jar. Match 4 in a row across or down to pop the cheeky dust specs! Drag to slide, tap to spin, flick down to drop — or use arrows and space.',
  art: svg('<rect x="16" y="14" width="48" height="24" rx="12" fill="#fff"/><rect x="18" y="16" width="22" height="20" rx="10" fill="#ff5d78"/><rect x="40" y="16" width="22" height="20" rx="10" fill="#48c9ff"/><circle cx="28" cy="58" r="14" fill="#ffd43b"/><circle cx="23" cy="56" r="2.8" fill="#1d2350"/><circle cx="33" cy="56" r="2.8" fill="#1d2350"/><path d="M24 63q4 4 8 0" stroke="#1d2350" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="56" cy="56" r="12" fill="#ff5d78"/><circle cx="52" cy="54" r="2.5" fill="#1d2350"/><circle cx="60" cy="54" r="2.5" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    const X = 8, Y = 14, C = 34, OX = 24, OY = 112;
    let grid = Array.from({ length: X * Y }, () => null); // null or { c, k: 'spec'|'tile', id }
    let cur = null, next = null, level = 0, n = 0, specs = 0, state = 'fall', timer = 0, chain = 0, popped = [];
    let acc = 0, rep = 0, soft = false, from = null, tNow = 0, pid = 1, plan = null, botWait = 0;
    const at = (x, y) => y * X + x;
    const inB = (x, y) => x >= 0 && x < X && y < Y;
    const free = (x, y, g = grid) => inB(x, y) && (y < 0 || !g[at(x, y)]);
    const cells = (p) => [[p.x, p.y, p.c1], [p.x + (p.o === 0 ? 1 : p.o === 2 ? -1 : 0), p.y + (p.o === 1 ? 1 : p.o === 3 ? -1 : 0), p.c2]];
    const pair = () => ({ c1: Math.floor(rnd(0, 3)), c2: Math.floor(rnd(0, 3)) });
    function build() {
      level++; grid.fill(null); specs = 0;
      const count = Math.min(28, 5 + level * 3), topRow = Math.max(5, 10 - Math.floor(level / 2));
      for (let i = 0; i < count * 5 && specs < count; i++) {
        const x = Math.floor(rnd(0, X)), y = Math.floor(rnd(topRow, Y));
        if (grid[at(x, y)]) continue;
        const c2 = Math.floor(rnd(0, 3));
        // Avoid pre-made 3-in-a-row specs
        if (x >= 2 && grid[at(x - 1, y)]?.c === c2 && grid[at(x - 2, y)]?.c === c2) continue;
        if (y >= 2 && grid[at(x, y - 1)]?.c === c2 && grid[at(x, y - 2)]?.c === c2) continue;
        grid[at(x, y)] = { c: c2, k: 'spec', id: 0, wob: rnd(0, 6) }; specs++;
      }
      on.note(`Jar ${level} · ${specs}`);
      spawn();
    }
    function spawn() {
      next ??= pair();
      cur = { ...next, x: 3, y: 0, o: 0, rest: 0 }; next = pair();
      acc = 0; soft = false; plan = null; state = 'fall';
      if (!cells(cur).every(([a, b]) => free(a, b))) {
        cur = null; state = 'done';
        over(n, level > 1 ? `Cleared ${level - 1} jars of cheeky dust specs!` : 'The jar filled right to the cork!');
      }
    }
    const shift = (d) => {
      if (!cur || state !== 'fall') return false;
      const test = { ...cur, x: cur.x + d };
      if (cells(test).every(([a, b]) => free(a, b))) { cur.x += d; sfx('tick', { vol: .4 }); return true; }
      return false;
    };
    const spin = () => {
      if (!cur || state !== 'fall') return false;
      const o = (cur.o + 1) % 4;
      for (const [dx, dy] of [[0, 0], [-1, 0], [1, 0], [0, -1]]) {
        const test = { ...cur, x: cur.x + dx, y: cur.y + dy, o };
        if (cells(test).every(([a, b]) => free(a, b))) { cur.x += dx; cur.y += dy; cur.o = o; sfx('tap', { vol: .45, rate: 1.3 }); return true; }
      }
      return false;
    };
    const land = () => {
      if (!cur) return;
      const id = pid++;
      for (const [a, b, col] of cells(cur)) if (b >= 0) grid[at(a, b)] = { c: col, k: 'tile', id };
      sfx('piece-place', { vol: .5 }); cur = null; chain = 0; checkMatches();
    };
    const drop = () => {
      if (!cur || state !== 'fall') return;
      while (cells({ ...cur, y: cur.y + 1 }).every(([a, b]) => free(a, b))) cur.y++;
      land();
    };
    function findRuns(g) {
      const hit = new Set();
      for (let y = 0; y < Y; y++) {
        let run = [at(0, y)];
        for (let x = 1; x <= X; x++) {
          const prev = g[run[0]], now = x < X ? g[at(x, y)] : null;
          if (prev && now && prev.c === now.c) run.push(at(x, y));
          else { if (prev && run.length >= 4) run.forEach((i) => hit.add(i)); run = x < X ? [at(x, y)] : []; }
        }
      }
      for (let x = 0; x < X; x++) {
        let run = [at(x, 0)];
        for (let y = 1; y <= Y; y++) {
          const prev = g[run[0]], now = y < Y ? g[at(x, y)] : null;
          if (prev && now && prev.c === now.c) run.push(at(x, y));
          else { if (prev && run.length >= 4) run.forEach((i) => hit.add(i)); run = y < Y ? [at(x, y)] : []; }
        }
      }
      return [...hit];
    }
    function checkMatches() {
      popped = findRuns(grid);
      if (popped.length) { state = 'pop'; timer = .26; chain++; sound.chime(chain - 1); }
      else {
        specs = grid.filter((q) => q?.k === 'spec').length;
        on.note(`Jar ${level} · ${specs}`);
        if (specs === 0) {
          const bonus = 150 + level * 50; n += bonus; on.score(n, true);
          sfx('level-up'); sound.good(); fx.burst(OX + X * C / 2, OY + Y * C / 2, { n: 60, colours: DCOL, speed: 340 });
          fx.words(W / 2, H / 2, `Jar ${level} Sparkling!`, '#ffe27a', 22);
          build();
        } else spawn();
      }
    }
    function applyGravity() {
      let moved = false;
      for (let y = Y - 2; y >= 0; y--) {
        for (let x = 0; x < X; x++) {
          const q = grid[at(x, y)];
          if (!q || q.k === 'spec') continue;
          // Check if linked horizontally to a partner with same id
          const right = x + 1 < X && grid[at(x + 1, y)]?.id === q.id && q.id > 0;
          const left = x > 0 && grid[at(x - 1, y)]?.id === q.id && q.id > 0;
          if (left) continue;
          if (right) {
            if (!grid[at(x, y + 1)] && !grid[at(x + 1, y + 1)]) {
              grid[at(x, y + 1)] = q; grid[at(x + 1, y + 1)] = grid[at(x + 1, y)];
              grid[at(x, y)] = null; grid[at(x + 1, y)] = null; moved = true;
            }
          } else if (!grid[at(x, y + 1)]) {
            grid[at(x, y + 1)] = q; grid[at(x, y)] = null; moved = true;
          }
        }
      }
      return moved;
    }
    function think() {
      if (!cur) return;
      let best = -1e9, out = null;
      for (let o = 0; o < 4; o++) {
        for (let x = 0; x < X; x++) {
          const p = { ...cur, x, y: 0, o };
          if (!cells(p).every(([a, b]) => free(a, b))) continue;
          while (cells({ ...p, y: p.y + 1 }).every(([a, b]) => free(a, b))) p.y++;
          const g = grid.slice();
          for (const [a, b, col] of cells(p)) if (b >= 0) g[at(a, b)] = { c: col, k: 'tile', id: 999 };
          const hits = findRuns(g);
          let sc = hits.length * 40 + hits.filter((i) => g[i]?.k === 'spec').length * 60 + p.y * 2;
          for (const [a, b, col] of cells(p)) {
            if (b + 1 < Y && g[at(a, b + 1)]?.c === col) sc += g[at(a, b + 1)].k === 'spec' ? 18 : 10;
            if (b + 1 < Y && g[at(a, b + 1)] && g[at(a, b + 1)].c !== col) sc -= 8;
            if (a > 0 && g[at(a - 1, b)]?.c === col) sc += 8;
            if (a + 1 < X && g[at(a + 1, b)]?.c === col) sc += 8;
          }
          if (sc > best) { best = sc; out = { o, x }; }
        }
      }
      plan = out;
    }
    const drawHalf = (c, px, py, col, join) => {
      const r = 12, rad = [join === 'L' || join === 'U' ? 3 : r, join === 'R' || join === 'U' ? 3 : r, join === 'R' || join === 'D' ? 3 : r, join === 'L' || join === 'D' ? 3 : r];
      c.fillStyle = DCOL[col]; c.beginPath(); c.roundRect(px + 2, py + 2, C - 4, C - 4, rad); c.fill();
      box(c, px + 6, py + 5, C - 14, 5, 2.5, DHI[col]);
      dot(c, px + C / 2, py + C / 2 + 1, 3.2, '#ffffff90');
    };
    build();
    return {
      get state() { return { level, specs, n }; },
      press(k) {
        if (k === 'left') { shift(-1); rep = .2; }
        else if (k === 'right') { shift(1); rep = .2; }
        else if (k === 'up') spin();
        else if (k === 'jump') drop();
      },
      down(x, y) { from = { x, y, at: cur?.x ?? 0, went: false, t: tNow, p: cur }; },
      move(x, y) {
        if (!from || !cur || from.p !== cur) return;
        const d = Math.round((x - from.x) / C);
        if (Math.abs(x - from.x) > 14 || Math.abs(y - from.y) > 14) from.went = true;
        while (cur.x < from.at + d && shift(1)) { /* slide */ }
        while (cur.x > from.at + d && shift(-1)) { /* slide */ }
        soft = y - from.y > 54;
      },
      up(x, y) {
        if (from && from.p === cur) {
          if (!from.went) spin();
          else if (y - from.y > 54 && tNow - from.t < .3 && Math.abs(x - from.x) < 85) drop();
        }
        from = null; soft = false;
      },
      auto(t) {
        if (!cur || state !== 'fall' || t < botWait) return;
        botWait = t + .1;
        if (!plan) think();
        if (!plan) return drop();
        if (cur.o !== plan.o) spin();
        else if (cur.x < plan.x) shift(1);
        else if (cur.x > plan.x) shift(-1);
        else drop();
      },
      draw(c, dt, t) {
        tNow = t; if (this.dead) dt = 0;
        if (dt && state === 'fall' && cur) {
          const d = keys.has('left') ? -1 : keys.has('right') ? 1 : 0;
          if (d && (rep -= dt) < 0) { shift(d); rep = .07; }
          const pace = keys.has('down') || soft ? .05 : Math.max(.18, .66 - (level - 1) * .05);
          acc += dt;
          if (acc >= pace) {
            acc = 0;
            if (cells({ ...cur, y: cur.y + 1 }).every(([a, b]) => free(a, b))) cur.y++;
            else land();
          }
        } else if (dt && state === 'pop') {
          timer -= dt;
          if (timer <= 0) {
            let sx = 0, sy = 0, specPop = 0;
            for (const i of popped) {
              const q = grid[i]; if (!q) continue;
              if (q.k === 'spec') specPop++;
              const px = OX + (i % X) * C + C / 2, py = OY + Math.floor(i / X) * C + C / 2;
              sx += px; sy += py;
              fx.burst(px, py, { n: 8, colours: [DCOL[q.c], '#fff'], shapes: ['star', 'dot'], speed: 180 });
              grid[i] = null;
            }
            const pts = (popped.length * 15 + specPop * 35) * chain;
            n += pts; on.score(n, true); sfx('pop', { rate: 1 + chain * .12 });
            if (popped.length) shout(fx, W, sx / popped.length, sy / popped.length, chain > 1 ? `Chain ×${chain}! +${pts}` : `Pop! +${pts}`, '#ffe27a', 14 + chain * 2);
            popped = []; state = 'sink'; timer = .1;
          }
        } else if (dt && state === 'sink') {
          timer -= dt;
          if (timer <= 0) {
            if (applyGravity()) timer = .09;
            else checkMatches();
          }
        }
        sky(c, W, H, '#242c60', '#121636');
        // Glass toy jar
        box(c, OX + X * C / 2 - 50, OY - 44, 100, 36, 12, '#e2b278'); // cork lid
        box(c, OX + X * C / 2 - 58, OY - 16, 116, 20, 8, '#bce8ff');
        box(c, OX - 10, OY - 6, X * C + 20, Y * C + 22, 24, '#9ad8ff55');
        box(c, OX - 4, OY, X * C + 8, Y * C + 12, 18, '#14193a');
        for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) {
          if ((x + y) % 2) { c.fillStyle = '#ffffff07'; c.fillRect(OX + x * C, OY + y * C, C, C); }
        }
        // Grid contents
        for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) {
          const i = at(x, y), q = grid[i]; if (!q) continue;
          const px = OX + x * C, py = OY + y * C;
          if (state === 'pop' && popped.includes(i)) {
            dot(c, px + C / 2, py + C / 2, 14 + Math.sin(t * 40) * 3, '#fff'); continue;
          }
          if (q.k === 'spec') {
            const w = Math.sin(t * 5 + q.wob) * 2;
            c.save(); c.translate(px + C / 2, py + C / 2 + w);
            for (let k = 0; k < 6; k++) dot(c, Math.cos(k * 1.047 + t * 2) * 11, Math.sin(k * 1.047 + t * 2) * 11, 5.5, DCOL[q.c]);
            dot(c, 0, 0, 12, DCOL[q.c]);
            eyes(c, 0, -2, 4.5, 3.3, Math.sin(t + q.wob), 0, t + i);
            smile(c, 0, 4, 3.8, '#1d2350', 2);
            c.restore();
          } else {
            let join = '';
            if (q.id && x + 1 < X && grid[at(x + 1, y)]?.id === q.id) join = 'R';
            else if (q.id && x > 0 && grid[at(x - 1, y)]?.id === q.id) join = 'L';
            else if (q.id && y + 1 < Y && grid[at(x, y + 1)]?.id === q.id) join = 'D';
            else if (q.id && y > 0 && grid[at(x, y - 1)]?.id === q.id) join = 'U';
            drawHalf(c, px, py, q.c, join);
          }
        }
        // Active domino + ghost
        if (cur && state === 'fall') {
          let gy = cur.y; while (cells({ ...cur, y: gy + 1 }).every(([a, b]) => free(a, b))) gy++;
          if (gy !== cur.y) for (const [a, b, col] of cells({ ...cur, y: gy })) if (b >= 0) {
            c.strokeStyle = DCOL[col] + '88'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(OX + a * C + 4, OY + b * C + 4, C - 8, C - 8, 9); c.stroke();
          }
          const cs = cells(cur), j1 = ['R', 'D', 'L', 'U'][cur.o], j2 = ['L', 'U', 'R', 'D'][cur.o];
          if (cs[0][1] >= 0) drawHalf(c, OX + cs[0][0] * C, OY + cs[0][1] * C, cs[0][2], j1);
          if (cs[1][1] >= 0) drawHalf(c, OX + cs[1][0] * C, OY + cs[1][1] * C, cs[1][2], j2);
        }
        // Side HUD
        const SX = 320, SW = 142;
        box(c, SX, OY, SW, 114, 18, '#ffffff14'); words(c, 'NEXT', SX + SW / 2, OY + 22, 16, '#bfe8ff');
        if (next) { drawHalf(c, SX + 36, OY + 50, next.c1, 'R'); drawHalf(c, SX + 36 + C, OY + 50, next.c2, 'L'); }
        box(c, SX, OY + 132, SW, 96, 18, '#ffffff14'); words(c, 'SPECS', SX + SW / 2, OY + 156, 15, '#ffabb8'); words(c, String(specs), SX + SW / 2, OY + 194, 34, '#fff');
        box(c, SX, OY + 246, SW, 96, 18, '#ffffff14'); words(c, 'JAR', SX + SW / 2, OY + 270, 15, '#ffe27a'); words(c, String(level), SX + SW / 2, OY + 308, 34, '#ffe27a');
        // Glass jar shine
        line(c, [[OX + 6, OY + 28], [OX + 6, OY + 260]], '#ffffff35', 5);
      },
    };
  },
};

// ---------- 5. Jack Pop (jackbox)
const JACKS = [
  { name: 'Jester', col: '#ff5d78', dark: '#c92e4c', note: 523.25, key: 'up', lbl: '▲', x: 240, y: 210 },
  { name: 'Robot', col: '#48c9ff', dark: '#1e86bf', note: 587.33, key: 'left', lbl: '◀', x: 118, y: 348 },
  { name: 'Duck', col: '#ffd43b', dark: '#c99410', note: 659.25, key: 'right', lbl: '▶', x: 362, y: 348 },
  { name: 'Frog', col: '#57d678', dark: '#279144', note: 783.99, key: 'down', lbl: '▼', x: 240, y: 486 },
];
export const jackbox = {
  id: 'jackbox', look: .55, tip: 'Watch and listen to the tune, then bop each box in the same order!',
  name: 'Jack Pop', colour: '#b874ff', back: '#241442', blurb: 'Musical spring-box bop!',
  pad: [['left', 'right'], ['up', 'down']],
  how: 'Toy boxes rattle and sing a musical pattern. When the jacks start springing up, bop them in the EXACT same order before they pop! Tap the boxes or use the arrow keys.',
  art: svg('<rect x="16" y="42" width="48" height="32" rx="6" fill="#ff5d78"/><path d="M16 54h48M40 42v32" stroke="#ffd43b" stroke-width="5"/><path d="M40 42q-10-8 0-14t0-14" stroke="#cfe6ff" stroke-width="4" fill="none"/><circle cx="40" cy="20" r="13" fill="#ffe27a"/><path d="M27 16l6-12 7 8 7-8 6 12z" fill="#b874ff"/><circle cx="35" cy="19" r="2.2" fill="#1d2350"/><circle cx="45" cy="19" r="2.2" fill="#1d2350"/><path d="M36 24q4 4 8 0" stroke="#1d2350" stroke-width="2.2" fill="none" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    let round = 0, n = 0, lives = 3, seq = [], phase = 'show', idx = 0, stepT = 0, fuse = 0, fuseMax = 5, streak = 0, botWait = 0, bonus = null;
    const boxes = JACKS.map((j) => ({ ...j, shake: 0, lid: 0, spring: 0, bop: 0, glow: 0 }));
    const playTone = (i) => { beep(JACKS[i].note, .22, { type: 'triangle', vol: .18 }); sfx('tap', { vol: .35, rate: .9 + i * .15 }); };
    function startRound(keep = false) {
      if (!keep) {
        round++;
        const len = Math.min(8, 2 + Math.floor((round + 1) / 2));
        seq = Array.from({ length: len }, () => Math.floor(rnd(0, 4)));
      }
      phase = 'show'; idx = 0; stepT = .75; bonus = null;
      for (const b of boxes) { b.spring = 0; b.lid = 0; b.glow = 0; }
      on.note(`${hearts(lives)} · R${round}`);
    }
    function bop(i) {
      if (i < 0 || i > 3 || this.dead) return;
      const b = boxes[i];
      if (phase === 'bonus' && bonus && bonus.i === i) {
        n += 35; on.score(n, true); b.bop = 1; b.spring = 0; bonus = null;
        sfx('star', { vol: .75 }); fx.burst(b.x, b.y - 36, { n: 22, colours: ['#ffe27a', '#fff'], shapes: ['star'] });
        shout(fx, W, b.x, b.y - 60, 'Golden Jack! +35', '#ffe27a', 15);
        startRound(false); return;
      }
      if (phase !== 'play') return;
      b.bop = 1;
      if (seq[idx] === i) {
        playTone(i); b.glow = 1; b.spring = 0; streak++; idx++;
        const pts = 15 + Math.min(35, streak * 3); n += pts; on.score(n, true);
        fx.burst(b.x, b.y - 24, { n: 14, colours: [b.col, '#fff', '#ffe27a'], shapes: ['note', 'star'], speed: 200 });
        if (idx >= seq.length) {
          const rPts = 30 + round * 15; n += rPts; on.score(n, true);
          sfx('level-up', { vol: .65 }); sound.good();
          shout(fx, W, W / 2, 118, `Round ${round} Perfect! +${rPts}`, '#ffe27a', 18);
          if (round % 2 === 0) {
            phase = 'bonus'; bonus = { i: Math.floor(rnd(0, 4)), t: 1.5 };
            boxes[bonus.i].spring = 1; sfx('twinkle', { vol: .6 });
          } else { phase = 'wait'; stepT = .85; }
        } else { fuse = Math.min(fuseMax, fuse + 1.1); }
      } else {
        fail(i, 'Wrong box! BOING!');
      }
    }
    function fail(i, msg) {
      streak = 0; lives--; on.note(`${hearts(lives)} · R${round}`);
      boxes[i].spring = 1.3; boxes[i].shake = 1;
      fx.shake(10); sfx('boing'); sfx('giggle', { vol: .5 });
      fx.burst(boxes[i].x, boxes[i].y - 50, { n: 22, colours: ['#ff8fc4', '#ffe27a', '#fff'], shapes: ['star'] });
      shout(fx, W, W / 2, 122, msg, '#ff9ab0', 17);
      if (lives < 1) over(n, round > 3 ? `Jack-bopping champion of ${round - 1} rounds!` : 'BOING! The jacks got the giggles.');
      else { sound.bad(); phase = 'oops'; stepT = 1.25; }
    }
    startRound(false);
    return {
      get state() { return { round, phase, lives, n, idx, len: seq.length }; },
      down(x, y) {
        const hit = boxes.map((b, i) => [Math.hypot(b.x - x, b.y - 10 - y), i]).filter((q) => q[0] < 72).sort((a, b) => a[0] - b[0])[0];
        if (hit) bop.call(this, hit[1]);
      },
      press(k) { const i = JACKS.findIndex((j) => j.key === k); if (i >= 0) bop.call(this, i); },
      auto(t) {
        if (phase === 'play' && t > botWait) { bop.call(this, seq[idx]); botWait = t + .36; }
        else if (phase === 'bonus' && bonus && t > botWait) { bop.call(this, bonus.i); botWait = t + .35; }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        for (const b of boxes) {
          b.shake = Math.max(0, b.shake - dt * 2.6);
          b.glow = Math.max(0, b.glow - dt * 2.5);
          b.bop = Math.max(0, b.bop - dt * 4);
        }
        if (dt && phase === 'show') {
          stepT -= dt;
          if (stepT <= 0) {
            if (idx < seq.length) {
              const who = seq[idx++];
              boxes[who].shake = 1; boxes[who].glow = 1; boxes[who].lid = 1;
              playTone(who);
              fx.burst(boxes[who].x, boxes[who].y - 36, { n: 6, colours: [boxes[who].col, '#ffe27a'], shapes: ['note'], speed: 120, gravity: -40 });
              stepT = Math.max(.34, .64 - round * .035);
            } else {
              phase = 'play'; idx = 0; fuseMax = Math.max(3.4, 5.8 - round * .22 + seq.length * .45); fuse = fuseMax;
              sfx('go', { vol: .45 });
            }
          }
        } else if (dt && phase === 'play') {
          fuse -= dt;
          const tension = 1 - clamp(fuse / fuseMax, 0, 1);
          for (let i = 0; i < 4; i++) {
            const want = i === seq[idx] ? .38 + tension * .62 : .18 + tension * .45;
            boxes[i].spring += (want - boxes[i].spring) * Math.min(1, dt * 6);
            boxes[i].lid = Math.min(1, boxes[i].spring * 1.4);
          }
          if (fuse <= 0) fail(seq[idx], 'Too slow! BOING!');
        } else if (dt && phase === 'bonus' && bonus) {
          bonus.t -= dt;
          if (bonus.t <= 0) startRound(false);
        } else if (dt && (phase === 'wait' || phase === 'oops')) {
          stepT -= dt;
          if (stepT <= 0) startRound(phase === 'oops');
        }
        // Toy shop purple velvet stage
        sky(c, W, H, '#321a5c', '#1a0c36');
        for (let i = 0; i < 16; i++) {
          c.fillStyle = '#ffffff0c'; c.beginPath(); c.arc(i * 34 + 14, 0, 18, 0, Math.PI); c.fill();
        }
        // Banner status
        const banner = phase === 'show' ? 'LISTEN & WATCH!' : phase === 'play' ? `BOP IN ORDER! (${idx}/${seq.length})` : phase === 'bonus' ? 'BOP THE GOLDEN JACK!' : phase === 'oops' ? 'Watch again!' : 'Lovely!';
        box(c, 58, 22, W - 116, 46, 23, '#ffffff18');
        words(c, banner, W / 2, 46, 20, phase === 'play' ? '#ffe27a' : '#fff');
        // Sequence progress dots
        for (let i = 0; i < seq.length; i++) {
          const dx = W / 2 + (i - (seq.length - 1) / 2) * 22;
          dot(c, dx, 84, 7, i < idx && phase === 'play' ? JACKS[seq[i]].col : '#ffffff30');
        }
        // Fuse meter during play
        if (phase === 'play') {
          const fk = clamp(fuse / fuseMax, 0, 1);
          box(c, 74, 102, W - 148, 12, 6, '#00000055');
          box(c, 76, 104, Math.max(8, (W - 152) * fk), 8, 4, fk < .3 ? '#ff5d78' : '#57d678');
        }
        // Draw 4 musical Jack-in-the-Boxes
        boxes.forEach((b, i) => {
          if (phase === 'show') b.lid = Math.max(0, b.lid - dt * 2.5);
          const sh = b.shake * Math.sin(t * 55) * 6;
          const isGold = phase === 'bonus' && bonus?.i === i;
          c.save(); c.translate(b.x + sh, b.y);
          if (b.glow > .05) { c.globalAlpha = b.glow * .45; dot(c, 0, 0, 74, isGold ? '#ffe27a' : b.col); c.globalAlpha = 1; }
          oval(c, 0, 48, 52, 12, '#00000045');
          // Spring & Jack popping out
          if (b.spring > .04 || b.lid > .2) {
            const h = Math.max(b.spring, b.lid * .28) * 58;
            c.strokeStyle = '#cfe6ff'; c.lineWidth = 4.5; c.beginPath();
            for (let k = 0; k <= 6; k++) c.lineTo((k % 2 ? 10 : -10) * Math.min(1, h / 25), -20 - (h * k) / 6);
            c.stroke();
            const hy = -26 - h, headCol = isGold ? '#ffd43b' : '#fff0c8';
            dot(c, 0, hy, 20, headCol);
            if (isGold) draw(c, 'star', 0, hy - 22, 10, '#ffe27a', t * 5);
            else {
              c.fillStyle = b.col; c.beginPath(); c.moveTo(-18, hy - 8); c.lineTo(-10, hy - 28); c.lineTo(0, hy - 14); c.lineTo(10, hy - 28); c.lineTo(18, hy - 8); c.closePath(); c.fill();
              dot(c, -10, hy - 29, 4, '#ffe27a'); dot(c, 10, hy - 29, 4, '#ffe27a');
            }
            eyes(c, 0, hy - 2, 6.5, 4, 0, 0, t + i);
            smile(c, 0, hy + 6, 5.5, '#1d2350', 2.4);
          }
          // Box body with squash on bop
          c.save(); c.scale(1 + b.bop * .16, 1 - b.bop * .14);
          box(c, -44, -22, 88, 66, 12, b.dark);
          box(c, -44, -26, 88, 62, 12, isGold ? '#ffd43b' : b.col);
          box(c, -8, -26, 16, 62, 2, '#ffffff45');
          box(c, -44, -2, 88, 14, 2, '#ffffff45');
          draw(c, 'star', 0, 5, 11, '#fff');
          // Hinged lid
          c.save(); c.translate(-44, -26); c.rotate(-b.lid * 1.15);
          box(c, -4, -10, 96, 14, 6, b.dark);
          box(c, -4, -12, 96, 11, 5, '#ffe27a');
          c.restore();
          words(c, b.lbl, 0, 28, 14, '#1d2350aa');
          c.restore(); c.restore();
        });
      },
    };
  },
};

// ---------- 6. Switch Track (train)
const TCOL = [
  { name: 'Red', col: '#ff5d78', roof: '#c92e4c' },
  { name: 'Blue', col: '#48c9ff', roof: '#1d82bf' },
  { name: 'Gold', col: '#ffd43b', roof: '#c48f10' },
  { name: 'Mint', col: '#57d678', roof: '#279144' },
];
export const train = {
  id: 'train', look: .55, tip: 'Tap any wooden switch junction — or press Up, Left, Right!',
  name: 'Switch Track', colour: '#57d678', back: '#245a3c', blurb: 'Steer toy trains to port',
  pad: [['left', 'right'], ['up', 'jump']],
  how: 'Flip the railway switches so every colourful toy train rolls into its matching station! Tap a switch directly, or use Up (top), Left, Right, or Space (nearest switch).',
  art: svg('<path d="M40 6v22M40 28L16 74M40 28L64 74" stroke="#8a5a30" stroke-width="10" stroke-linecap="round"/><path d="M40 6v22M40 28L16 74M40 28L64 74" stroke="#e2ecf8" stroke-width="4" stroke-dasharray="6 5"/><circle cx="40" cy="28" r="10" fill="#ffd43b" stroke="#8a5a30" stroke-width="3"/><rect x="26" y="42" width="28" height="22" rx="6" fill="#ff5d78"/><rect x="31" y="46" width="18" height="9" rx="3" fill="#cfefff"/><circle cx="32" cy="66" r="5" fill="#1d2350"/><circle cx="48" cy="66" r="5" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    // Clean binary railway tree: Entry -> S0 -> (Left: S1 -> Red/Blue, Right: S2 -> Gold/Mint)
    // Nodes with smooth polyline paths
    const N = {
      top: [240, 34], s0: [240, 194], s1: [128, 360], s2: [352, 360],
      st0: [68, 554], st1: [186, 554], st2: [294, 554], st3: [412, 554],
    };
    const SEGS = {
      entry: [N.top, [240, 114], N.s0],
      L: [N.s0, [186, 240], [148, 294], N.s1],
      R: [N.s0, [294, 240], [332, 294], N.s2],
      st0: [N.s1, [88, 430], [68, 488], N.st0],
      st1: [N.s1, [164, 430], [186, 488], N.st1],
      st2: [N.s2, [316, 430], [294, 488], N.st2],
      st3: [N.s2, [392, 430], [412, 488], N.st3],
    };
    const segLen = (pts) => { let l = 0; for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return l; };
    const sample = (pts, u) => {
      const tot = segLen(pts); let d = clamp(u, 0, 1) * tot;
      for (let i = 1; i < pts.length; i++) {
        const dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1], l = Math.hypot(dx, dy);
        if (d <= l || i === pts.length - 1) { const k = l ? d / l : 0; return [pts[i - 1][0] + dx * k, pts[i - 1][1] + dy * k, Math.atan2(dy, dx)]; }
        d -= l;
      }
      return [pts[0][0], pts[0][1], Math.PI / 2];
    };
    const SW_POS = [N.s0, N.s1, N.s2];
    const ST_POS = [N.st0, N.st1, N.st2, N.st3];
    let sw = [0, 0, 0]; // 0 = left branch, 1 = right branch
    let trains = [], n = 0, lives = 3, saved = 0, nextIn = .6, streak = 0, flash = [0, 0, 0, 0], swPop = [0, 0, 0], puffs = [];
    const flip = (i) => {
      sw[i] ^= 1; swPop[i] = 1;
      sfx('click-switch', { vol: .6, rate: .95 + i * .1 });
      fx.burst(SW_POS[i][0], SW_POS[i][1], { n: 6, colours: ['#ffe27a', '#fff'], shapes: ['dot'], speed: 100 });
    };
    const flipNearest = () => {
      const cand = trains.filter((tr) => tr.seg === 'entry' || tr.seg === 'L' || tr.seg === 'R').sort((a, b) => b.u - a.u)[0];
      if (!cand) return flip(0);
      flip(cand.seg === 'entry' ? 0 : cand.seg === 'L' ? 1 : 2);
    };
    const spawnTrain = () => {
      const c = Math.floor(rnd(0, 4)), fast = saved >= 5 && Math.random() < .28;
      trains.push({ c, seg: 'entry', u: 0, v: (fast ? 132 : 96) + Math.min(82, saved * 2.4), fast, puffT: 0 });
      sfx('train-toot', { vol: .22, rate: fast ? 1.3 : .95 + c * .08 });
      nextIn = Math.max(1.35, 3.05 - saved * .055) * rnd(.85, 1.15);
    };
    const drawTrack = (c, pts, active) => {
      c.lineCap = 'round'; c.lineJoin = 'round';
      // Wooden sleepers
      const tot = segLen(pts);
      for (let d = 10; d < tot - 8; d += 18) {
        const [x, y, a] = sample(pts, d / tot);
        c.save(); c.translate(x, y); c.rotate(a);
        box(c, -4, -14, 8, 28, 2, '#7d4d27');
        c.restore();
      }
      // Twin steel rails
      for (const off of [-8, 8]) {
        c.strokeStyle = active ? '#fff2b0' : '#aebad4'; c.lineWidth = active ? 3.8 : 2.8;
        c.beginPath();
        for (let k = 0; k <= 16; k++) {
          const [x, y, a] = sample(pts, k / 16);
          const px = x - Math.sin(a) * off, py = y + Math.cos(a) * off;
          if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.stroke();
      }
    };
    on.note(hearts(lives));
    return {
      get state() { return { saved, lives, n, trains: trains.length }; },
      down(x, y) {
        const hit = SW_POS.map((p, i) => [Math.hypot(p[0] - x, p[1] - y), i]).filter((q) => q[0] < 54).sort((a, b) => a[0] - b[0])[0];
        if (hit) flip(hit[1]);
        else {
          // Clicking near a branch also flips its parent switch
          if (y < 270) flip(0);
          else if (x < W / 2) flip(1);
          else flip(2);
        }
      },
      press(k) {
        if (k === 'up') flip(0);
        else if (k === 'left') flip(1);
        else if (k === 'right') flip(2);
        else if (k === 'jump' || k === 'down') flipNearest();
      },
      auto() {
        const approaching = (seg, idx) => {
          const tr = trains.filter((q) => q.seg === seg).sort((a, b) => b.u - a.u)[0];
          if (!tr) return;
          const want = idx === 0 ? (tr.c >= 2 ? 1 : 0) : idx === 1 ? (tr.c === 1 ? 1 : 0) : (tr.c === 3 ? 1 : 0);
          if (sw[idx] !== want) flip(idx);
        };
        approaching('entry', 0); approaching('L', 1); approaching('R', 2);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        for (let i = 0; i < 4; i++) flash[i] = Math.max(0, flash[i] - dt * 2.5);
        for (let i = 0; i < 3; i++) swPop[i] = Math.max(0, swPop[i] - dt * 4);
        if (dt) {
          nextIn -= dt; if (nextIn <= 0 && trains.length < 5) spawnTrain();
          for (const tr of [...trains]) {
            const pts = SEGS[tr.seg], len = segLen(pts);
            tr.u += (tr.v * dt) / len;
            tr.puffT -= dt;
            if (tr.puffT <= 0) {
              tr.puffT = tr.fast ? .08 : .14;
              const [px, py] = sample(pts, tr.u);
              puffs.push({ x: px, y: py - 10, r: 5, l: .7 });
            }
            if (tr.u >= 1) {
              if (tr.seg === 'entry') { tr.seg = sw[0] ? 'R' : 'L'; tr.u = 0; }
              else if (tr.seg === 'L') { tr.seg = sw[1] ? 'st1' : 'st0'; tr.u = 0; }
              else if (tr.seg === 'R') { tr.seg = sw[2] ? 'st3' : 'st2'; tr.u = 0; }
              else {
                const stIdx = Number(tr.seg[2]);
                trains.splice(trains.indexOf(tr), 1);
                const [sx, sy] = ST_POS[stIdx];
                if (stIdx === tr.c) {
                  saved++; streak++; flash[stIdx] = 1;
                  const pts2 = 20 + Math.min(30, streak * 4) + (tr.fast ? 15 : 0);
                  n += pts2; on.score(n, true);
                  sfx('bell-bike', { vol: .5, rate: 1 + Math.min(streak, 10) * .04 });
                  fx.burst(sx, sy - 16, { n: 20, colours: [TCOL[tr.c].col, '#ffe27a', '#fff'], shapes: ['star', 'dot'], speed: 210 });
                  shout(fx, W, sx, sy - 42, streak > 2 ? `Toot ×${streak}! +${pts2}` : `All aboard! +${pts2}`, '#ffe27a', 13);
                } else {
                  streak = 0; lives--; on.note(hearts(lives));
                  fx.shake(9); sfx('bump'); fx.burst(sx, sy - 16, { n: 22, colours: ['#ff5d78', '#fff'] });
                  shout(fx, W, sx, sy - 42, 'Wrong station!', '#ff9ab0', 14);
                  if (lives < 1) { over(n, saved ? `${saved} toy trains arrived right on time!` : 'All the trains went on a mystery tour!'); return; }
                  sound.bad();
                }
              }
            }
          }
          // Check train-to-train bumps on same segment
          for (let i = 0; i < trains.length; i++) for (let j = i + 1; j < trains.length; j++) {
            const a = trains[i], b = trains[j];
            if (a.seg !== b.seg) continue;
            const [ax, ay] = sample(SEGS[a.seg], a.u), [bx, by] = sample(SEGS[b.seg], b.u);
            if (Math.hypot(ax - bx, ay - by) < 34) {
              // Gentle bump bounce: push trailing train back a little
              const rear = a.u < b.u ? a : b; rear.u = Math.max(0, rear.u - .12);
            }
          }
          puffs = puffs.filter((p) => { p.y -= 26 * dt; p.r += 10 * dt; p.l -= dt; return p.l > 0; });
        }
        // Toy railway wooden playmat
        sky(c, W, H, '#4ea85f', '#368a4c');
        // Decorative painted pond & toy trees
        oval(c, 74, 154, 48, 30, '#48b8f0'); oval(c, 74, 154, 34, 18, '#7ad8ff66');
        oval(c, 412, 174, 42, 26, '#48b8f0');
        for (const [tx, ty] of [[44, 270], [438, 286], [240, 390], [240, 444], [38, 434], [444, 434], [156, 128], [326, 128]]) {
          oval(c, tx, ty + 14, 16, 6, '#00000028');
          box(c, tx - 4, ty - 2, 8, 16, 2, '#8a5a30');
          dot(c, tx, ty - 10, 15, '#2d7a42'); dot(c, tx - 4, ty - 14, 9, '#57bf6a');
        }
        // Tracks (highlight active route)
        drawTrack(c, SEGS.entry, true);
        drawTrack(c, SEGS.L, sw[0] === 0); drawTrack(c, SEGS.R, sw[0] === 1);
        drawTrack(c, SEGS.st0, sw[0] === 0 && sw[1] === 0);
        drawTrack(c, SEGS.st1, sw[0] === 0 && sw[1] === 1);
        drawTrack(c, SEGS.st2, sw[0] === 1 && sw[2] === 0);
        drawTrack(c, SEGS.st3, sw[0] === 1 && sw[2] === 1);
        // Top tunnel arch
        box(c, 198, 0, 84, 52, 16, '#8a5a30'); box(c, 212, 10, 56, 42, 12, '#1d1428');
        // 3 Switch levers
        const swLbl = ['▲', '◀', '▶'];
        SW_POS.forEach(([sx, sy], i) => {
          const r = 24 + swPop[i] * 5;
          dot(c, sx, sy + 4, r, '#00000038');
          dot(c, sx, sy, r, '#ffd43b'); dot(c, sx, sy, r - 5, '#8a5a30');
          // Arrow showing which way the switch points
          const dir = sw[i] ? 1 : -1;
          c.save(); c.translate(sx, sy); c.rotate(dir * .52);
          line(c, [[0, -10], [0, 11]], '#fff', 4.5);
          line(c, [[-6, 4], [0, 12], [6, 4]], '#fff', 4.5);
          c.restore();
          words(c, swLbl[i], sx, sy - 33, 13, '#ffffffcc');
        });
        // 4 Coloured toy stations
        ST_POS.forEach(([sx, sy], i) => {
          const T = TCOL[i], pop = flash[i] * 6;
          oval(c, sx, sy + 40, 44, 10, '#00000035');
          box(c, sx - 42, sy - 6 - pop, 84, 48 + pop, 10, T.col);
          c.fillStyle = T.roof; c.beginPath(); c.moveTo(sx - 48, sy - 4 - pop); c.lineTo(sx, sy - 32 - pop); c.lineTo(sx + 48, sy - 4 - pop); c.closePath(); c.fill();
          box(c, sx - 14, sy + 8, 28, 34, 8, '#1d2350');
          dot(c, sx, sy - 14 - pop, 6, '#ffe27a');
          words(c, T.name, sx, sy + 56, 14, '#fff');
        });
        // Steam puffs
        for (const p of puffs) { c.globalAlpha = p.l * .7; dot(c, p.x, p.y, p.r, '#fff'); }
        c.globalAlpha = 1;
        // Toy trains
        for (const tr of trains) {
          const [tx, ty, a] = sample(SEGS[tr.seg], tr.u), T = TCOL[tr.c];
          c.save(); c.translate(tx, ty); c.rotate(a - Math.PI / 2);
          oval(c, 0, 4, 18, 24, '#00000035');
          box(c, -15, -22, 30, 44, 9, T.col);
          box(c, -12, -16, 24, 14, 5, T.roof);
          dot(c, 0, 9, 8, '#1d2350'); dot(c, 0, 9, 4.5, '#ffe27a'); // smokestack
          // Friendly headlight eyes on front
          dot(c, -7, 19, 4, '#fff6b0'); dot(c, 7, 19, 4, '#fff6b0');
          if (tr.fast) draw(c, 'star', 0, -9, 7, '#ffe27a', t * 6);
          c.restore();
        }
      },
    };
  },
};

export const ROOM8 = [blocks, marbles, windup, domino, jackbox, train];
