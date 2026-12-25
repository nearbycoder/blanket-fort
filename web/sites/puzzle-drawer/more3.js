// Seven Sliding & Paths puzzles: Tower of Pancakes, Slippery Penguin, Pony Hop, Jump the Buttons, Leapfrog Log, Toy Box Slide, Hedge Maze.
import { sfx } from '/shared/sounds.js';
import { h, sound, pick, clamp } from '/shared/fort.js';
import { sparks } from '/shared/scenery.js';
import { pane, blob, path } from './pane.js';
import {
  makePenguin, slideIce, solvePenguin,
  makeKnightsTour, knightMoves,
  PEG_BOARDS, pegJumps, solvePegs,
  RUSH_LEVELS, solveRush,
  makeMaze, solveMaze,
} from './makers2.js';

const svg = (s) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const D4 = [[0, -1], [1, 0], [0, 1], [-1, 0]];

// ============================================================================
// 8. TOWER OF PANCAKES (Tower of Hanoi)
// ============================================================================
const CAKE_COL = ['#f5b84c', '#e89c3a', '#dc7e34', '#cc6732', '#b8542e', '#9e4429'];
export const pancakes = {
  id: 'pancakes', cat: 'paths', keeps: true,
  name: 'Tower of Pancakes', blurb: 'Move the whole stack one by one',
  levels: ['3 cakes', '4 cakes', '5 cakes', '6 cakes'],
  icon: svg('<ellipse cx="32" cy="52" rx="26" ry="7" fill="#fff" stroke="#d9c4a0" stroke-width="2"/><rect x="10" y="40" width="44" height="10" rx="5" fill="#cc6732"/><rect x="15" y="30" width="34" height="10" rx="5" fill="#e89c3a"/><rect x="20" y="20" width="24" height="10" rx="5" fill="#f5b84c"/><rect x="27" y="14" width="10" height="7" rx="2" fill="#ffe878"/>'),
  how: 'Move the entire stack of fluffy pancakes onto the right-hand plate! Move one pancake at a time, and never put a big pancake on top of a smaller one.',
  start(area, { level, kept, hold, win }) {
    const n = [3, 4, 5, 6][level], best = (1 << n) - 1;
    const s = kept ?? { n, pegs: [Array.from({ length: n }, (_, i) => n - i), [], []], moves: 0, hist: [] };
    let pickPeg = -1, done = false;
    const info = h('p', { class: 'nudge', role: 'status' });
    const stage = h('div', { class: 'board pancakes-b' });
    const plates = [0, 1, 2].map((p) => h('button', {
      type: 'button', class: 'plate', 'aria-label': `Plate ${p + 1}`,
      onclick: () => tap(p),
    }));
    const show = () => {
      plates.forEach((el, p) => {
        el.className = `plate ${pickPeg === p ? 'sel' : ''} ${p === 2 ? 'goal' : ''}`;
        const stack = s.pegs[p];
        el.replaceChildren(
          h('div', { class: 'cakes' }, stack.map((sz, idx) => {
            const top = idx === stack.length - 1 && pickPeg === p;
            const pct = 36 + (sz / n) * 58;
            return h('span', { class: `cake ${top ? 'lift' : ''}`, style: `width:${pct}%;background:${CAKE_COL[(sz - 1) % 6]}` }, sz === 1 ? h('i', { class: 'butter' }) : null);
          })),
          h('div', { class: 'dish' }, p === 2 ? '★' : ''),
        );
      });
      info.textContent = `Moves: ${s.moves} (best possible: ${best})`;
    };
    const tap = (p) => {
      if (done) return;
      if (pickPeg < 0) {
        if (!s.pegs[p].length) { sound.tick(); return; }
        pickPeg = p; sfx('squish', { rate: 1.15, vol: .5 }); show(); return;
      }
      if (pickPeg === p) { pickPeg = -1; sound.tick(); show(); return; }
      const from = s.pegs[pickPeg], to = s.pegs[p], disk = from.at(-1);
      if (to.length && to.at(-1) < disk) {
        sound.bad(); pickPeg = -1; show(); return;
      }
      from.pop(); to.push(disk); s.hist.push([pickPeg, p]); s.moves++; pickPeg = -1;
      sfx('land', { rate: .95 + (n - disk) * .06, vol: .6 }); show(); hold(s);
      if (s.pegs[2].length === n) {
        done = true; sfx('level-up');
        setTimeout(() => win(`Breakfast is served! All ${n} pancakes moved in ${s.moves} moves.`), 450);
      }
    };
    const undo = () => {
      if (done || !s.hist.length) return;
      const [a, b] = s.hist.pop();
      s.pegs[a].push(s.pegs[b].pop()); s.moves = Math.max(0, s.moves - 1); pickPeg = -1;
      sfx('undo', { vol: .5 }); show(); hold(s);
    };
    const onKey = (e) => { if (e.key === '1' || e.key === '2' || e.key === '3') tap(+e.key - 1); };
    addEventListener('keydown', onKey);
    stage.append(...plates);
    area.append(stage, info, h('div', { class: 'keys' }, h('button', { type: 'button', class: 'wide', onclick: undo }, 'Undo')));
    show();
    return {
      stop: () => removeEventListener('keydown', onKey),
      hint() {
        if (done) return;
        // Compute exact optimal next move from current valid Tower of Hanoi state!
        const pegOf = (d) => s.pegs.findIndex((st) => st.includes(d));
        const nextMove = (disk, target) => {
          const cur = pegOf(disk);
          if (cur === target) return disk > 1 ? nextMove(disk - 1, target) : null;
          const aux = 3 - cur - target;
          const sub = disk > 1 ? nextMove(disk - 1, aux) : null;
          return sub ?? [cur, target];
        };
        const mv = nextMove(n, 2);
        if (!mv) return;
        pickPeg = mv[0]; tap(mv[1]);
      },
    };
  },
};

// ============================================================================
// 9. SLIPPERY PENGUIN (Ice Slider)
// ============================================================================
const PENGUIN_SVG = svg('<ellipse cx="32" cy="36" rx="18" ry="22" fill="#222a4a"/><ellipse cx="32" cy="40" rx="12" ry="15" fill="#fff"/><circle cx="26" cy="24" r="3" fill="#fff"/><circle cx="38" cy="24" r="3" fill="#fff"/><circle cx="26.5" cy="24" r="1.6" fill="#1d2350"/><circle cx="38.5" cy="24" r="1.6" fill="#1d2350"/><path d="M27 29h10l-5 6z" fill="#ff9a3a"/><ellipse cx="24" cy="56" rx="6" ry="3" fill="#ff9a3a"/><ellipse cx="40" cy="56" rx="6" ry="3" fill="#ff9a3a"/>');
const FLAG_SVG = svg('<path d="M22 10v44" stroke="#5a2a0e" stroke-width="5" stroke-linecap="round"/><path d="M24 12l28 11-28 11z" fill="#ffd23a" stroke="#c9801c" stroke-width="2.5" stroke-linejoin="round"/><circle cx="34" cy="23" r="4" fill="#dc3f38"/>');
export const penguin = {
  id: 'penguin', cat: 'paths', keeps: false,
  name: 'Slippery Penguin', blurb: 'Slide across the ice to the flag',
  levels: ['Little pond', 'Big pond', 'Frosty'],
  icon: PENGUIN_SVG,
  how: 'Swipe, tap an arrow, or use arrow keys to slide the penguin. It glides until it bumps a rock or snowbank! Reach the golden flag.',
  start(area, { level, win }) {
    const s = makePenguin(level), n = s.n, rockSet = new Set(s.rocks);
    let pos = s.start, hist = [], moves = 0, done = false;
    const info = h('p', { class: 'nudge', role: 'status' });
    const el = h('div', { class: 'board ice-b', style: `grid-template-columns:repeat(${n},1fr)` });
    const cells = Array.from({ length: n * n }, (_, i) => h('div', { class: `ice-c ${rockSet.has(i) ? 'rock' : i === s.goal ? 'flag' : ''}` }, i === s.goal ? h('span', { svg: FLAG_SVG }) : null));
    const guy = h('div', { class: 'penguin-guy', svg: PENGUIN_SVG });
    el.append(...cells, guy);
    const place = () => {
      const x = pos % n, y = Math.floor(pos / n);
      guy.style.width = `${100 / n}%`; guy.style.height = `${100 / n}%`;
      guy.style.left = `${(x * 100) / n}%`; guy.style.top = `${(y * 100) / n}%`;
      info.textContent = `Slides: ${moves} (best: ${s.best})`;
    };
    const go = (dir) => {
      if (done) return;
      const [dx, dy] = D4[dir], next = slideIce(n, rockSet, pos, dx, dy);
      if (next === pos) { sfx('bump', { vol: .4 }); return; }
      hist.push(pos); pos = next; moves++;
      sfx('piece-slide', { rate: 1.15, vol: .6 });
      setTimeout(() => sfx('bump', { vol: .35 }), 120);
      place();
      if (pos === s.goal) {
        done = true; sfx('level-up');
        setTimeout(() => win(`Waddle-slide! You reached the flag in ${moves} slides.`), 420);
      }
    };
    const D = { up: 0, right: 1, down: 2, left: 3 };
    const press = (e) => { if (D[e.detail] !== undefined) go(D[e.detail]); };
    addEventListener('press', press);
    let st = null;
    el.addEventListener('pointerdown', (e) => { st = [e.clientX, e.clientY]; });
    el.addEventListener('pointerup', (e) => {
      if (!st) return;
      const dx = e.clientX - st[0], dy = e.clientY - st[1]; st = null;
      if (Math.hypot(dx, dy) > 22) go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0));
    });
    const keys = h('div', { class: 'keys' },
      h('button', { type: 'button', 'aria-label': 'Slide left', onclick: () => go(3) }, '◀'),
      h('button', { type: 'button', 'aria-label': 'Slide up', onclick: () => go(0) }, '▲'),
      h('button', { type: 'button', 'aria-label': 'Slide down', onclick: () => go(2) }, '▼'),
      h('button', { type: 'button', 'aria-label': 'Slide right', onclick: () => go(1) }, '▶'),
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done && hist.length) { pos = hist.pop(); moves = Math.max(0, moves - 1); sfx('undo', { vol: .5 }); place(); } } }, 'Undo'),
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done) { pos = s.start; hist = []; moves = 0; sfx('undo', { vol: .5 }); place(); } } }, 'Restart'),
    );
    area.append(el, info, keys); place();
    return {
      stop: () => removeEventListener('press', press),
      hint() {
        if (done) return;
        const pathNow = solvePenguin(n, rockSet, pos, s.goal);
        if (pathNow?.length) go(pathNow[0]);
        else { pos = s.start; hist = []; moves = 0; place(); go(s.sol[0]); }
      },
    };
  },
};

// ============================================================================
// 10. PONY HOP (Knight's Tour)
// ============================================================================
const PONY_SVG = svg('<path d="M18 52c2-12 6-18 6-26 0-8 6-16 14-16 6 0 11 4 12 10l4 6-6 3-5-2c-2 5 0 10 3 16v9z" fill="#c97b42" stroke="#6e3c18" stroke-width="2.8" stroke-linejoin="round"/><path d="M26 11l3-6 5 4" fill="#6e3c18"/><circle cx="38" cy="20" r="2.5" fill="#1d2350"/><path d="M18 28c-6 4-7 11-5 17" fill="none" stroke="#6e3c18" stroke-width="4" stroke-linecap="round"/>');
export const knights = {
  id: 'knights', cat: 'paths', keeps: true,
  name: 'Pony Hop', blurb: 'Visit every square in L-shaped hops',
  levels: ['5×5 meadow', '6×6 meadow'],
  icon: PONY_SVG,
  how: 'Hop the pony in an L-shape (2 squares one way, 1 square across) onto every single clover square once! Highlighted squares show where the pony can hop next.',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? (() => { const t = makeKnightsTour([5, 6][level]); return { ...t, trail: [t.start] }; })();
    const n = s.n; let done = false;
    const info = h('p', { class: 'nudge', role: 'status' });
    const el = h('div', { class: 'board knight-b', style: `grid-template-columns:repeat(${n},1fr)` });
    const B = Array.from({ length: n * n }, (_, i) => h('button', {
      type: 'button', style: `--i:${i}`,
      onclick: () => tap(i),
    }));
    const show = () => {
      const cur = s.trail.at(-1), seen = new Set(s.trail);
      const nexts = new Set(knightMoves(n, cur).filter((j) => !seen.has(j)));
      B.forEach((b, i) => {
        const idx = s.trail.indexOf(i), isCur = i === cur, can = !done && nexts.has(i);
        const dark = ((i % n) + Math.floor(i / n)) % 2;
        b.className = `kcell ${dark ? 'd' : 'l'} ${idx >= 0 ? 'seen' : ''} ${isCur ? 'now' : ''} ${can ? 'can' : ''}`;
        b.innerHTML = isCur ? PONY_SVG : idx >= 0 ? `<span>${idx + 1}</span>` : can ? '<i class="hop-dot"></i>' : '';
      });
      info.textContent = `${s.trail.length} of ${n * n} squares visited${!done && s.trail.length < n * n && !nexts.size ? ' — stuck! Step back to try another way.' : ''}`;
    };
    const tap = (i) => {
      if (done) return;
      const cur = s.trail.at(-1);
      if (i === s.trail.at(-2)) { s.trail.pop(); sfx('undo', { vol: .5 }); show(); hold(s); return; }
      if (s.trail.includes(i) || !knightMoves(n, cur).includes(i)) return;
      s.trail.push(i); sfx('jump', { rate: .95 + (s.trail.length % 8) * .04, vol: .55 });
      show(); hold(s);
      if (s.trail.length === n * n) {
        done = true; sfx('horse');
        setTimeout(() => win(`Clip-clop! Your pony visited all ${n * n} meadow squares.`), 550);
      }
    };
    const keys = h('div', { class: 'keys' },
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done && s.trail.length > 1) { s.trail.pop(); sfx('undo', { vol: .5 }); show(); hold(s); } } }, 'Back one'),
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done) { s.trail = [s.start]; sfx('undo', { vol: .5 }); show(); hold(s); } } }, 'Restart'),
    );
    el.append(...B); area.append(el, info, keys); show();
    return {
      hint() {
        if (done) return;
        // Align trail to known solution prefix if diverged, then advance 1 step!
        let k = 0;
        while (k < s.trail.length && s.trail[k] === s.sol[k]) k++;
        if (k < s.trail.length) s.trail.length = k;
        if (s.trail.length < s.sol.length) {
          s.trail.push(s.sol[s.trail.length]);
          sfx('sparkle', { vol: .6 }); show(); hold(s);
          if (s.trail.length === n * n) { done = true; sfx('horse'); setTimeout(() => win(`Clip-clop! Your pony visited all ${n * n} meadow squares.`), 550); }
        }
      },
    };
  },
};

// ============================================================================
// 11. JUMP THE BUTTONS (Peg Solitaire)
// ============================================================================
const BTN_COLS = ['#dc3f38', '#f3ae22', '#2fb98a', '#3f9fdc', '#9a6cf0', '#f2689c'];
export const pegs = {
  id: 'pegs', cat: 'paths', keeps: true,
  name: 'Jump the Buttons', blurb: 'Leap over neighbours until one is left',
  levels: ['Mini Cross', 'Triangle', 'Big Cross'],
  icon: svg('<circle cx="20" cy="34" r="13" fill="#dc3f38"/><circle cx="20" cy="34" r="9" fill="none" stroke="#fff6" stroke-width="2"/><circle cx="17" cy="31" r="2" fill="#fff"/><circle cx="23" cy="37" r="2" fill="#fff"/><circle cx="46" cy="34" r="13" fill="#3f9fdc"/><circle cx="46" cy="34" r="9" fill="none" stroke="#fff6" stroke-width="2"/><path d="M22 18q11-12 22 0" fill="none" stroke="#ffd23a" stroke-width="4" stroke-linecap="round"/>'),
  how: 'Tap a button, then tap an empty hole two spaces away to leap over the button in between. Leave just 1 button standing!',
  start(area, { level, kept, hold, win }) {
    const board = PEG_BOARDS[level], jumps = pegJumps(board);
    const s = kept ?? { level, pegs: board.cells.map((_, i) => (i === board.empty ? 0 : 1)), hist: [] };
    let sel = -1, done = false;
    const fx = sparks(), note = h('p', { class: 'nudge', role: 'status' });
    const posOf = (idx) => {
      const [x, y] = board.cells[idx], m = P.w * .14;
      if (board.kind === 'tri') {
        const rows = board.size, dy = (P.h - m * 2) / (rows - 1), dx = dy * .92;
        return [P.w / 2 + (x - y / 2) * dx, m + y * dy];
      }
      const sp = (P.w - m * 2) / (Math.max(board.w, board.h) - 1);
      return [m + x * sp, m + y * sp];
    };
    const targetsFor = (a) => jumps.filter(([u, m, b]) => u === a && s.pegs[u] && s.pegs[m] && !s.pegs[b]);
    const anyMove = () => jumps.some(([u, m, b]) => s.pegs[u] && s.pegs[m] && !s.pegs[b]);
    const updateNote = () => {
      const left = s.pegs.reduce((a, b) => a + b, 0);
      note.textContent = left === 1 ? 'Just one button left!' : !anyMove() ? `${left} buttons left and no jumps — try Undo or Restart!` : `${left} buttons left`;
    };
    const doJump = (u, m, b) => {
      s.pegs[u] = 0; s.pegs[m] = 0; s.pegs[b] = 1; s.hist.push([u, m, b]); sel = -1;
      sfx('jump', { vol: .6 }); fx.burst(...posOf(m), { n: 8, speed: 100 });
      updateNote(); hold(s);
      if (s.pegs.reduce((a, c) => a + c, 0) === 1 && !done) {
        done = true; sfx('level-up');
        setTimeout(() => win(`Only one champion button left on the ${board.name}!`), 650);
      }
    };
    const P = pane(area, 1, (c, w, hh, dt) => {
      c.fillStyle = '#c98a4b'; c.fillRect(0, 0, w, hh);
      c.fillStyle = '#b47439'; c.beginPath(); c.roundRect(14, 14, w - 28, hh - 28, 24); c.fill();
      const r = clamp(w / (board.kind === 'tri' ? 14 : board.w * 2.7), 13, 26);
      const targs = sel >= 0 ? new Set(targetsFor(sel).map(([, , b]) => b)) : new Set();
      board.cells.forEach((_, i) => {
        const [x, y] = posOf(i);
        blob(c, x, y, r * .65, targs.has(i) ? '#ffe27a' : '#6e3c1888');
        if (targs.has(i)) {
          c.strokeStyle = '#ffd23a'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r * .92, 0, Math.PI * 2); c.stroke();
        }
        if (s.pegs[i]) {
          const col = BTN_COLS[i % 6];
          blob(c, x, y + 3, r, '#0004');
          blob(c, x, y, r * (i === sel ? 1.15 : 1), col);
          c.strokeStyle = i === sel ? '#fff' : '#ffffff66'; c.lineWidth = i === sel ? 4 : 2;
          c.beginPath(); c.arc(x, y, r * .72, 0, Math.PI * 2); c.stroke();
          for (const [dx, dy] of [[-.22, -.22], [.22, -.22], [-.22, .22], [.22, .22]]) blob(c, x + dx * r, y + dy * r, r * .13, '#3a241788');
        }
      });
      fx.draw(c, dt);
    }, {
      down(x, y) {
        if (done) return false;
        const r = clamp(P.w / (board.kind === 'tri' ? 14 : board.w * 2.7), 13, 26);
        const hit = board.cells.findIndex((_, i) => { const [px, py] = posOf(i); return Math.hypot(px - x, py - y) < r * 1.4; });
        if (hit < 0) { sel = -1; return; }
        if (sel >= 0) {
          const j = targetsFor(sel).find(([, , b]) => b === hit);
          if (j) { doJump(...j); return; }
        }
        if (s.pegs[hit]) {
          const targs = targetsFor(hit);
          if (targs.length === 1 && sel === hit) { doJump(...targs[0]); return; }
          sel = sel === hit ? -1 : hit; sound.tick();
        } else sel = -1;
      },
    });
    const keys = h('div', { class: 'keys' },
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done && s.hist.length) { const [u, m, b] = s.hist.pop(); s.pegs[u] = 1; s.pegs[m] = 1; s.pegs[b] = 0; sel = -1; sfx('undo', { vol: .5 }); updateNote(); hold(s); } } }, 'Undo'),
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done) { s.pegs = board.cells.map((_, i) => (i === board.empty ? 0 : 1)); s.hist = []; sel = -1; sfx('undo', { vol: .5 }); updateNote(); hold(s); } } }, 'Restart'),
    );
    area.append(note, keys); updateNote();
    return {
      stop: P.stop,
      hint() {
        if (done) return;
        const sol = solvePegs(board, s.pegs, level === 2 ? 120000 : 30000);
        if (sol?.length) { doJump(...sol[0]); return; }
        note.textContent = 'No way to 1 button from here — tap Undo or Restart!';
        sound.bad();
      },
    };
  },
};

// ============================================================================
// 12. LEAPFROG LOG (Classic Frog Swap)
// ============================================================================
const FROG_L = svg('<circle cx="20" cy="20" r="9" fill="#4fb857"/><circle cx="44" cy="20" r="9" fill="#4fb857"/><ellipse cx="32" cy="38" rx="23" ry="18" fill="#4fb857"/><circle cx="21" cy="19" r="5" fill="#fff"/><circle cx="45" cy="19" r="5" fill="#fff"/><circle cx="22.5" cy="19" r="2.6" fill="#1d2350"/><circle cx="46.5" cy="19" r="2.6" fill="#1d2350"/><path d="M22 40q10 8 20 0" fill="none" stroke="#1d2350" stroke-width="3" stroke-linecap="round"/><path d="M46 46l8-4-8-4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>');
const FROG_R = svg('<circle cx="20" cy="20" r="9" fill="#f06a5a"/><circle cx="44" cy="20" r="9" fill="#f06a5a"/><ellipse cx="32" cy="38" rx="23" ry="18" fill="#f06a5a"/><circle cx="19" cy="19" r="5" fill="#fff"/><circle cx="43" cy="19" r="5" fill="#fff"/><circle cx="17.5" cy="19" r="2.6" fill="#1d2350"/><circle cx="41.5" cy="19" r="2.6" fill="#1d2350"/><path d="M22 40q10 8 20 0" fill="none" stroke="#1d2350" stroke-width="3" stroke-linecap="round"/><path d="M18 46l-8-4 8-4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>');
export const frogleap = {
  id: 'frogleap', cat: 'paths', keeps: true,
  name: 'Leapfrog Log', blurb: 'Swap the two frog teams across the pond',
  levels: ['3 vs 3', '4 vs 4', '5 vs 5'],
  icon: FROG_L,
  how: 'Green frogs hop right, coral frogs hop left! Tap a frog to step onto an empty lilypad ahead, or leap over 1 opposite frog. Swap both teams completely!',
  start(area, { level, kept, hold, win }) {
    const n = [3, 4, 5][level], best = n * (n + 2);
    const init = () => [...Array(n).fill(1), 0, ...Array(n).fill(-1)];
    const s = kept ?? { n, pads: init(), moves: 0, hist: [] };
    let done = false;
    const note = h('p', { class: 'nudge', role: 'status' });
    const el = h('div', { class: 'board pond-b', style: `grid-template-columns:repeat(${2 * n + 1},1fr)` });
    const targetFor = (i) => {
      const f = s.pads[i]; if (!f) return -1;
      const a = i + f, b = i + 2 * f;
      if (a >= 0 && a < s.pads.length && s.pads[a] === 0) return a;
      if (b >= 0 && b < s.pads.length && s.pads[b] === 0 && s.pads[a] === -f) return b;
      return -1;
    };
    const B = s.pads.map((_, i) => h('button', { type: 'button', class: 'lily', onclick: () => hop(i) }));
    const show = () => {
      let any = false;
      B.forEach((b, i) => {
        const f = s.pads[i], can = !done && targetFor(i) >= 0;
        if (can) any = true;
        b.className = `lily ${can ? 'can' : ''}`;
        b.innerHTML = f === 1 ? FROG_L : f === -1 ? FROG_R : '<span class="pad-gap"></span>';
      });
      const won = s.pads.slice(0, n).every((v) => v === -1) && s.pads.slice(n + 1).every((v) => v === 1);
      note.textContent = won ? 'Ribbit! Everyone swapped sides!' : !any ? 'Frogs are stuck! Tap Undo or Restart.' : `Hops: ${s.moves} (best: ${best})`;
    };
    const hop = (i) => {
      if (done) return;
      const to = targetFor(i);
      if (to < 0) { sound.tick(); return; }
      s.hist.push([i, to]);
      [s.pads[i], s.pads[to]] = [s.pads[to], s.pads[i]];
      s.moves++; sfx(Math.abs(to - i) === 2 ? 'frog' : 'jump', { vol: .55 });
      show(); hold(s);
      if (s.pads.slice(0, n).every((v) => v === -1) && s.pads.slice(n + 1).every((v) => v === 1)) {
        done = true; sfx('level-up');
        setTimeout(() => win(`Ribbit-hooray! All frogs swapped places in ${s.moves} hops.`), 500);
      }
    };
    const keys = h('div', { class: 'keys' },
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done && s.hist.length) { const [a, b] = s.hist.pop(); [s.pads[a], s.pads[b]] = [s.pads[b], s.pads[a]]; s.moves = Math.max(0, s.moves - 1); sfx('undo', { vol: .5 }); show(); hold(s); } } }, 'Undo'),
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done) { s.pads = init(); s.hist = []; s.moves = 0; sfx('undo', { vol: .5 }); show(); hold(s); } } }, 'Restart'),
    );
    el.append(...B); area.append(el, note, keys); show();
    return {
      hint() {
        if (done) return;
        // BFS from current frog state to solved goal!
        const goal = [...Array(n).fill(-1), 0, ...Array(n).fill(1)].join(',');
        const startK = s.pads.join(',');
        const prev = new Map([[startK, null]]), q = [[...s.pads]];
        while (q.length) {
          const u = q.shift(), uk = u.join(',');
          if (uk === goal) {
            let cur = uk, firstMv = null;
            while (prev.get(cur)) { const [pk, mv] = prev.get(cur); firstMv = mv; cur = pk; }
            if (firstMv !== null) hop(firstMv);
            return;
          }
          for (let i = 0; i < u.length; i++) {
            const f = u[i]; if (!f) continue;
            for (const step of [1, 2]) {
              const to = i + f * step;
              if (to < 0 || to >= u.length || u[to] !== 0) continue;
              if (step === 2 && u[i + f] !== -f) continue;
              const nu = [...u]; [nu[i], nu[to]] = [nu[to], nu[i]];
              const nk = nu.join(',');
              if (!prev.has(nk)) { prev.set(nk, [uk, i]); q.push(nu); }
            }
          }
        }
        note.textContent = 'Stuck from here — tap Undo or Restart!';
        sound.bad();
      },
    };
  },
};

// ============================================================================
// 13. TOY BOX SLIDE (Rush Hour)
// ============================================================================
const BLOCK_COLS = ['#dc3f38', '#3f9fdc', '#2fb98a', '#f3ae22', '#9a6cf0', '#ff8a3a', '#f2689c', '#5bc4d8', '#7cbf4b', '#b86be0', '#e86a4a', '#5c74e0'];
export const rushjam = {
  id: 'rushjam', cat: 'paths', keeps: false,
  name: 'Toy Box Slide', blurb: 'Slide blocks so the red truck escapes',
  levels: ['Easy', 'Medium', 'Tricky'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#f0dcb8" stroke="#8f4f22" stroke-width="3"/><rect x="12" y="25" width="28" height="14" rx="5" fill="#dc3f38"/><rect x="42" y="12" width="12" height="32" rx="5" fill="#3f9fdc"/><rect x="12" y="42" width="32" height="11" rx="5" fill="#2fb98a"/><path d="M54 32h7" stroke="#ffd23a" stroke-width="5" stroke-linecap="round"/>'),
  how: 'Drag any wooden toy block along its track to clear a path so the red fire-engine can roll right out the golden exit!',
  start(area, { level, win }) {
    const raw = pick(RUSH_LEVELS[level]);
    const blocks = raw.map((b) => [...b]);
    const bestSol = solveRush(blocks);
    let moves = 0, done = false, on = -1, startCoord = 0, startPos = 0, minP = 0, maxP = 0;
    const fx = sparks(), info = h('p', { class: 'nudge', role: 'status' });
    const say = () => { info.textContent = `Moves: ${moves}${bestSol ? ` (best: ${bestSol.length})` : ''}`; };
    const occ = (skip = -1) => {
      const g = Array(36).fill(-1);
      blocks.forEach((b, i) => {
        if (i === skip) return;
        for (let k = 0; k < b[2]; k++) g[(b[1] + (b[3] === 'v' ? k : 0)) * 6 + (b[0] + (b[3] === 'h' ? k : 0))] = i;
      });
      return g;
    };
    const boundsFor = (i) => {
      const b = blocks[i], g = occ(i), horiz = b[3] === 'h', p0 = horiz ? b[0] : b[1];
      let lo = p0, hi = p0;
      while (lo > 0 && g[horiz ? b[1] * 6 + (lo - 1) : (lo - 1) * 6 + b[0]] === -1) lo--;
      while (hi + b[2] < 6 && g[horiz ? b[1] * 6 + (hi + b[2]) : (hi + b[2]) * 6 + b[0]] === -1) hi++;
      return [lo, hi];
    };
    const P = pane(area, 1, (c, w, hh, dt) => {
      const pad = w * .06, u = (w - pad * 2) / 6;
      c.fillStyle = '#c9803f'; c.fillRect(0, 0, w, hh);
      c.fillStyle = '#fff3dc'; c.beginPath(); c.roundRect(pad, pad, u * 6, u * 6, 12); c.fill();
      // Exit doorway on row 2 right edge!
      c.fillStyle = '#ffd23a'; c.fillRect(pad + u * 6 - 3, pad + u * 2 + 4, pad + 3, u - 8);
      c.fillStyle = '#5a2a0e'; c.font = `700 ${Math.round(u * .32)}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('▶', pad + u * 6 + pad * .5, pad + u * 2.5);
      // Grid lines
      c.strokeStyle = '#e2c48f'; c.lineWidth = 1.5;
      for (let i = 1; i < 6; i++) {
        c.beginPath(); c.moveTo(pad + i * u, pad); c.lineTo(pad + i * u, pad + u * 6);
        c.moveTo(pad, pad + i * u); c.lineTo(pad + u * 6, pad + i * u); c.stroke();
      }
      // Draw blocks
      blocks.forEach((b, i) => {
        const horiz = b[3] === 'h';
        const x = pad + b[0] * u + 3, y = pad + b[1] * u + 3;
        const bw = (horiz ? b[2] : 1) * u - 6, bh = (horiz ? 1 : b[2]) * u - 6;
        c.fillStyle = '#0003'; c.beginPath(); c.roundRect(x + 2, y + 4, bw, bh, 11); c.fill();
        c.fillStyle = BLOCK_COLS[i % BLOCK_COLS.length];
        c.beginPath(); c.roundRect(x, y, bw, bh, 11); c.fill();
        c.strokeStyle = i === on ? '#fff' : '#ffffff55'; c.lineWidth = i === on ? 3.5 : 2;
        c.beginPath(); c.roundRect(x + 3, y + 3, bw - 6, bh - 6, 8); c.stroke();
        if (i === 0) {
          // Cute fire-engine cab & siren!
          c.fillStyle = '#ffe878'; c.beginPath(); c.roundRect(x + bw * .62, y + bh * .2, bw * .24, bh * .6, 5); c.fill();
          blob(c, x + bw * .35, y + bh * .5, bh * .16, '#fff');
        }
      });
      fx.draw(c, dt);
    }, {
      down(x, y) {
        if (done) return false;
        const pad = P.w * .06, u = (P.w - pad * 2) / 6;
        const gx = Math.floor((x - pad) / u), gy = Math.floor((y - pad) / u);
        if (gx < 0 || gy < 0 || gx >= 6 || gy >= 6) return false;
        const i = occ()[gy * 6 + gx];
        if (i < 0) return false;
        on = i;
        const horiz = blocks[i][3] === 'h';
        startCoord = horiz ? x : y;
        startPos = horiz ? blocks[i][0] : blocks[i][1];
        [minP, maxP] = boundsFor(i);
        sfx('tick', { vol: .4 });
      },
      move(x, y) {
        if (on < 0) return;
        const pad = P.w * .06, u = (P.w - pad * 2) / 6;
        const horiz = blocks[on][3] === 'h';
        const delta = ((horiz ? x : y) - startCoord) / u;
        const np = clamp(startPos + delta, minP, maxP);
        if (horiz) blocks[on][0] = np; else blocks[on][1] = np;
      },
      up() {
        if (on < 0) return;
        const i = on; on = -1;
        const horiz = blocks[i][3] === 'h';
        const snapped = Math.round(horiz ? blocks[i][0] : blocks[i][1]);
        if (horiz) blocks[i][0] = snapped; else blocks[i][1] = snapped;
        if (snapped !== startPos) { moves++; sfx('piece-slide', { vol: .55 }); say(); }
        if (blocks[0][0] === 4 && !done) {
          done = true; sfx('bell-bike');
          fx.burst(P.w * .9, P.h * .42, { n: 18, speed: 150 });
          setTimeout(() => win(`Wee-ooo! The fire-engine rolled free in ${moves} moves.`), 650);
        }
      },
    });
    const keys = h('div', { class: 'keys' }, h('button', { type: 'button', class: 'wide', onclick: () => { if (!done) { raw.forEach((b, i) => { blocks[i][0] = b[0]; blocks[i][1] = b[1]; }); moves = 0; sfx('undo', { vol: .5 }); say(); } } }, 'Restart'));
    area.append(info, keys); say();
    return {
      stop: P.stop,
      hint() {
        if (done) return;
        const sol = solveRush(blocks, 15000);
        if (!sol?.length) return;
        const [i, np] = sol[0];
        if (blocks[i][3] === 'h') blocks[i][0] = np; else blocks[i][1] = np;
        moves++; sfx('sparkle', { vol: .6 }); say();
        if (blocks[0][0] === 4) { done = true; sfx('bell-bike'); setTimeout(() => win(`Wee-ooo! The fire-engine rolled free in ${moves} moves.`), 650); }
      },
    };
  },
};

// ============================================================================
// 14. HEDGE MAZE
// ============================================================================
export const maze = {
  id: 'maze', cat: 'paths', keeps: false,
  name: 'Hedge Maze', blurb: 'Lead the bunny to the carrot picnic',
  levels: ['Little', 'Middling', 'Twisty'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#74c763"/><path d="M14 14h24v12H26v12h24v12H14V26" fill="none" stroke="#fff3dc" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="14" r="5" fill="#fff"/><circle cx="50" cy="50" r="5" fill="#ff8a3a"/>'),
  how: 'Guide the bunny through the garden hedges to reach the crunchy carrot! Swipe, tap/drag along the paths, or use arrow keys.',
  start(area, { level, win }) {
    const s = makeMaze([7, 10, 13][level]), n = s.n;
    let at = s.start, trail = [s.start], hintPath = [], done = false;
    const fx = sparks();
    const bits = [[0, -1, 1], [1, 0, 2], [0, 1, 4], [-1, 0, 8]];
    const step = (dx, dy) => {
      if (done) return false;
      const b = bits.find(([a, c]) => a === dx && c === dy);
      if (!b || !(s.m[at] & b[2])) return false;
      const next = (Math.floor(at / n) + dy) * n + (at % n + dx);
      if (trail.at(-2) === next) trail.pop(); else trail.push(next);
      at = next; hintPath = [];
      sfx('felt-step', { rate: 1 + (trail.length % 5) * .04, vol: .45 });
      if (at === s.goal) {
        done = true; sfx('eat');
        const u = P.w / n;
        fx.burst((n - .5) * u, (n - .5) * u, { n: 18, speed: 140 });
        setTimeout(() => win('Crunch-crunch! The bunny found the carrot picnic.'), 650);
      }
      return true;
    };
    const P = pane(area, 1, (c, w, hh, dt) => {
      const pad = 10, u = (w - pad * 2) / n;
      c.fillStyle = '#4c9944'; c.fillRect(0, 0, w, hh);
      c.fillStyle = '#fff3dc'; c.fillRect(pad, pad, u * n, u * n);
      // Breadcrumb trail
      if (trail.length > 1) {
        const pts = trail.map((i) => [pad + (i % n + .5) * u, pad + (Math.floor(i / n) + .5) * u]);
        path(c, pts, u * .28, '#ffd66b88');
      }
      // Hint glow
      if (hintPath.length > 1) {
        const pts = hintPath.map((i) => [pad + (i % n + .5) * u, pad + (Math.floor(i / n) + .5) * u]);
        path(c, pts, u * .24, '#3f9fdc99');
      }
      // Hedge walls
      c.strokeStyle = '#2d6e36'; c.lineWidth = Math.max(3, u * .16); c.lineCap = 'round';
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const m = s.m[y * n + x], px = pad + x * u, py = pad + y * u;
        if (!(m & 1)) { c.beginPath(); c.moveTo(px, py); c.lineTo(px + u, py); c.stroke(); }
        if (!(m & 2)) { c.beginPath(); c.moveTo(px + u, py); c.lineTo(px + u, py + u); c.stroke(); }
        if (!(m & 4)) { c.beginPath(); c.moveTo(px, py + u); c.lineTo(px + u, py + u); c.stroke(); }
        if (!(m & 8)) { c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + u); c.stroke(); }
      }
      // Carrot goal
      const gx = pad + (n - .5) * u, gy = pad + (n - .5) * u;
      c.fillStyle = '#ff8a3a'; c.beginPath(); c.moveTo(gx - u * .22, gy - u * .14); c.lineTo(gx + u * .22, gy - u * .14); c.lineTo(gx, gy + u * .3); c.fill();
      c.fillStyle = '#2fb98a'; c.beginPath(); c.arc(gx, gy - u * .22, u * .13, 0, Math.PI * 2); c.fill();
      // Bunny player
      const bx = pad + (at % n + .5) * u, by = pad + (Math.floor(at / n) + .5) * u;
      blob(c, bx - u * .12, by - u * .26, u * .11, '#fff');
      blob(c, bx + u * .12, by - u * .26, u * .11, '#fff');
      blob(c, bx, by, u * .28, '#fff');
      c.strokeStyle = '#5a2a0e'; c.lineWidth = 2; c.beginPath(); c.arc(bx, by, u * .28, 0, Math.PI * 2); c.stroke();
      blob(c, bx - u * .09, by - u * .03, u * .05, '#1d2350');
      blob(c, bx + u * .09, by - u * .03, u * .05, '#1d2350');
      fx.draw(c, dt);
    }, {
      down(x, y) { moveTo(x, y); },
      move(x, y) { moveTo(x, y); },
    });
    const moveTo = (x, y) => {
      if (done) return;
      const pad = 10, u = (P.w - pad * 2) / n;
      const tx = clamp(Math.floor((x - pad) / u), 0, n - 1), ty = clamp(Math.floor((y - pad) / u), 0, n - 1);
      const cx = at % n, cy = Math.floor(at / n), dx = tx - cx, dy = ty - cy;
      if (Math.abs(dx) + Math.abs(dy) === 1) step(dx, dy);
      else if (Math.abs(dx) + Math.abs(dy) > 1) {
        if (Math.abs(dx) >= Math.abs(dy)) { if (!step(Math.sign(dx), 0) && dy) step(0, Math.sign(dy)); }
        else { if (!step(0, Math.sign(dy)) && dx) step(Math.sign(dx), 0); }
      }
    };
    const D = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };
    const press = (e) => { if (D[e.detail]) step(...D[e.detail]); };
    addEventListener('press', press);
    const keys = h('div', { class: 'keys' },
      h('button', { type: 'button', 'aria-label': 'Left', onclick: () => step(-1, 0) }, '◀'),
      h('button', { type: 'button', 'aria-label': 'Up', onclick: () => step(0, -1) }, '▲'),
      h('button', { type: 'button', 'aria-label': 'Down', onclick: () => step(0, 1) }, '▼'),
      h('button', { type: 'button', 'aria-label': 'Right', onclick: () => step(1, 0) }, '▶'),
    );
    area.append(keys);
    return {
      stop() { P.stop(); removeEventListener('press', press); },
      hint() {
        if (done) return;
        const p = solveMaze(n, s.m, at, s.goal);
        if (p) { hintPath = p.slice(0, 5); sfx('sparkle', { vol: .5 }); }
      },
    };
  },
};
