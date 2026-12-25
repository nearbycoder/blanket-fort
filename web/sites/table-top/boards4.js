// Interactive boards for 8 more new games: alquerque, halma, snakes, chomp, nim, oware, kayles, isola.
import { sfx } from '/shared/sounds.js';
import { h, calm } from '/shared/fort.js';
import { bunny } from '/shared/art.js';
import { ALQ_NEAR, HALMA_GOALS, LADDERS, SLIDES } from '/shared/table-rules.js';

const NS = 'http://www.w3.org/2000/svg';
const svg = (s) => `<svg viewBox="0 0 64 64" xmlns="${NS}">${s}</svg>`;
const el = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
const at = (e, x, y) => { e.style.left = `${x}%`; e.style.top = `${y}%`; };
const disc = (c) => h('i', { class: 'piece disc', style: `--d:${c}` });

const PIPS = [[], [4], [2, 6], [2, 4, 6], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
const PEPPER = svg('<path d="M36 14c2-5 6-7 10-6" fill="none" stroke="#3c9e49" stroke-width="4" stroke-linecap="round"/><path d="M35 16c-12 2-21 15-20 29 0 7 6 10 12 8 11-3 21-15 19-28-1-6-5-10-11-9z" fill="#e53935" stroke="#8e1818" stroke-width="3"/><path d="M24 31c1-5 5-9 9-10" fill="none" stroke="#ff9a8b" stroke-width="3" stroke-linecap="round"/>');
const PENGUIN = (c) => svg(`<ellipse cx="32" cy="36" rx="18" ry="21" fill="#1d2350"/><ellipse cx="32" cy="40" rx="11" ry="14" fill="#fff"/><circle cx="26" cy="24" r="3" fill="#fff"/><circle cx="38" cy="24" r="3" fill="#fff"/><circle cx="26.5" cy="24" r="1.5" fill="#1d2350"/><circle cx="38.5" cy="24" r="1.5" fill="#1d2350"/><polygon points="28,29 36,29 32,34" fill="#ff9f2e"/><rect x="17" y="33" width="30" height="7" rx="3.5" fill="${c}"/><path d="M40 38l5 9" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`);
const PIN = svg('<path d="M26 12c0-5 12-5 12 0 0 4-3 6-3 10 0 4 7 9 7 20 0 9-3 16-5 17H27c-2-1-5-8-5-17 0-11 7-16 7-20 0-4-3-6-3-10z" fill="#fffaf0" stroke="#1d2350" stroke-width="2.5"/><path d="M25 25h14M24 30h16" stroke="#dc3f38" stroke-width="3.2"/>');

// Serpentine 6x6 cell coordinates (index 0 = square 1 bottom-left, index 35 = square 36 top-left)
function snakeXY(sq) {
  const rowFromBottom = Math.floor(sq / 6);
  const colInRow = sq % 6;
  const col = rowFromBottom % 2 === 0 ? colInRow : 5 - colInRow;
  const row = 5 - rowFromBottom;
  return [col, row];
}
const snakePct = (sq) => {
  const [c, r] = snakeXY(sq);
  return [(c + 0.5) / 6 * 100, (r + 0.5) / 6 * 100];
};

export const BOARDS4 = {
  alquerque: {
    about: 'Slide along the star lines, or hop over rival stones to capture them.',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (!mine ? null : s.chain !== null ? 'Keep hopping!' : 'Tap a glowing stone to hop or slide along a line.'),
    icon: svg('<rect x="3" y="3" width="58" height="58" rx="9" fill="#f1d39d"/><g stroke="#7a4522" stroke-width="2.2"><path d="M12 12h40v40H12zM32 12v40M12 32h40M12 12l40 40M52 12L12 52M32 12l20 20-20 20-20-20z"/></g><circle cx="12" cy="12" r="5" fill="#3f9fdc"/><circle cx="32" cy="12" r="5" fill="#3f9fdc"/><circle cx="52" cy="12" r="5" fill="#3f9fdc"/><circle cx="12" cy="52" r="5" fill="#dc3f38"/><circle cx="32" cy="52" r="5" fill="#dc3f38"/><circle cx="52" cy="52" r="5" fill="#dc3f38"/>'),
    make(table, { ink, play }) {
      let sel = null, may = [];
      const pt = (i) => [10 + (i % 5) * 20, 10 + Math.floor(i / 5) * 20];
      const segs = [];
      for (let i = 0; i < 25; i++) for (const q of ALQ_NEAR[i]) if (q > i) {
        const [x1, y1] = pt(i), [x2, y2] = pt(q);
        segs.push(`M${x1} ${y1}L${x2} ${y2}`);
      }
      const P = Array.from({ length: 25 }, (_, i) => {
        const b = h('button', {
          type: 'button',
          class: 'adot',
          'aria-label': `Point ${i + 1}`,
          onclick: () => {
            if (sel !== null && may.some((m) => m[0] === sel && m[1] === i)) {
              const m = [sel, i]; sel = null; play(m);
            } else {
              sel = may.some((m) => m[0] === i) ? i : null;
              sfx(sel === null ? 'tap' : 'pop', { vol: .4 });
              mark();
            }
          },
        });
        at(b, ...pt(i));
        return b;
      });
      const board = h('div', { class: 'alquerque' }, h('div', { class: 'lines', svg: `<svg viewBox="0 0 100 100"><path d="${segs.join('')}" stroke="#6c3b1c" stroke-width="1.6" stroke-linecap="round"/></svg>` }), P);
      table.append(board);
      const mark = () => P.forEach((b, i) => {
        b.classList.toggle('can', sel === null && may.some((m) => m[0] === i));
        b.classList.toggle('sel', sel === i);
        b.classList.toggle('to', sel !== null && may.some((m) => m[0] === sel && m[1] === i));
      });
      return {
        at: (m) => P[sel === m[0] ? m[1] : m[0]],
        show(s, moves, old) {
          may = moves;
          sel = s.chain !== null && moves.length ? s.chain : null;
          if (old && s.jumped !== null && s.jumped !== undefined) sfx('jump', { vol: .45 });
          P.forEach((b, i) => {
            const v = s.board[i];
            b.classList.toggle('busy', v !== null);
            b.classList.toggle('last', !!old && Array.isArray(s.last) && s.last[1] === i);
            b.replaceChildren();
            if (v !== null) b.append(disc(ink[v]));
          });
          mark();
        },
      };
    },
  },

  halma: {
    about: 'Step or chain-hop over any bunny to move all six of yours into the opposite corner!',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (mine ? 'Tap one of your bunnies, then step or hop across the meadow.' : null),
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="10" fill="#77c66e"/><path d="M4 34h10v10h10v10h10v6H12q-8 0-8-8z" fill="#f7b3ad"/><path d="M30 4h22q8 0 8 8v22H50V24H40V14H30z" fill="#a8d8f7"/><circle cx="15" cy="49" r="5" fill="#dc3f38"/><circle cx="27" cy="37" r="5" fill="#dc3f38"/><circle cx="49" cy="15" r="5" fill="#3f9fdc"/><path d="M18 45q10-16 20-8" fill="none" stroke="#ffe27a" stroke-width="3" stroke-dasharray="4 3"/>'),
    make(table, { ink, play }) {
      let sel = null, may = [];
      const B = Array.from({ length: 36 }, (_, i) => {
        const c0 = HALMA_GOALS[1].includes(i), c1 = HALMA_GOALS[0].includes(i);
        return h('button', {
          type: 'button',
          class: `${(i % 6 + Math.floor(i / 6)) % 2 ? 'dark' : ''} ${c0 ? 'camp0' : c1 ? 'camp1' : ''}`,
          'aria-label': `Row ${Math.floor(i / 6) + 1}, column ${i % 6 + 1}`,
          onclick: () => {
            if (sel !== null && may.some((m) => m[0] === sel && m[1] === i)) {
              const m = [sel, i]; sel = null; play(m);
            } else {
              sel = may.some((m) => m[0] === i) ? i : null;
              sfx(sel === null ? 'tap' : 'pop', { vol: .4 });
              mark();
            }
          },
        });
      });
      const mark = () => B.forEach((b, i) => {
        b.classList.toggle('can', sel === null && may.some((m) => m[0] === i));
        b.classList.toggle('sel', sel === i);
        b.classList.toggle('to', sel !== null && may.some((m) => m[0] === sel && m[1] === i));
      });
      table.append(h('div', { class: 'grid halma' }, B));
      return {
        at: (m) => B[sel === m[0] ? m[1] : m[0]],
        show(s, moves, old, line) {
          may = moves; sel = null;
          if (old && Array.isArray(s.last)) {
            const [a, b] = s.last;
            const dist = Math.max(Math.abs(a % 6 - b % 6), Math.abs(Math.floor(a / 6) - Math.floor(b / 6)));
            if (dist > 1) sfx('boing', { vol: .45 });
          }
          B.forEach((b, i) => {
            const v = s.board[i];
            b.classList.toggle('hit', !!line?.includes(i));
            b.classList.toggle('last', !!old && Array.isArray(s.last) && s.last[1] === i);
            b.replaceChildren();
            if (v !== null) b.append(h('span', { class: 'piece hbun', svg: bunny({ fluff: ink[v], ears: v ? 'flop' : 'up' }) }));
          });
          mark();
        },
      };
    },
  },

  snakes: {
    about: 'Roll the dice, climb sunny ladders, dodge silly banana slides, and get both bunnies to 36!',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => {
      if (!mine) return null;
      if (s.die === null) {
        if (s.event?.[0] === 'ladder') return 'Up the sunny ladder! Tap the dice.';
        if (s.event?.[0] === 'slide') return 'Whoops, banana slide! Tap the dice.';
        return s.again ? 'A six! Roll again!' : 'Tap the dice to roll!';
      }
      return `You rolled a ${s.die}! Tap a glowing bunny to move.`;
    },
    icon: svg('<rect x="3" y="3" width="58" height="58" rx="10" fill="#fff3c4"/><path d="M16 52L28 14M24 54L36 16" stroke="#b96d27" stroke-width="3.5" stroke-linecap="round"/><path d="M18 46l8 2M20 38l8 2M23 30l8 2M26 22l8 2" stroke="#b96d27" stroke-width="2.5"/><path d="M44 16c10 10-8 22 4 36" fill="none" stroke="#ffd13b" stroke-width="7" stroke-linecap="round"/><path d="M44 16c10 10-8 22 4 36" fill="none" stroke="#53a642" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/><circle cx="14" cy="14" r="5" fill="#dc3f38"/><circle cx="50" cy="48" r="5" fill="#3f9fdc"/>'),
    make(table, { ink, play }) {
      const cells = Array.from({ length: 36 }, (_, k) => {
        const row = Math.floor(k / 6), col = k % 6;
        const rowFromBottom = 5 - row;
        const num = rowFromBottom * 6 + (rowFromBottom % 2 === 0 ? col : 5 - col) + 1;
        return h('div', { class: `scell ${(row + col) % 2 ? 'alt' : ''} ${num === 36 ? 'top' : ''}` }, h('span', String(num)));
      });
      // SVG overlay for ladders and banana slides
      const ov = el('svg', { viewBox: '0 0 600 600', class: 'sover' });
      for (const [a, b] of Object.entries(LADDERS)) {
        const [x1, y1] = snakePct(+a).map((v) => v * 6), [x2, y2] = snakePct(b).map((v) => v * 6);
        const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
        const nx = (-dy / len) * 10, ny = (dx / len) * 10;
        ov.append(
          el('line', { x1: x1 + nx, y1: y1 + ny, x2: x2 + nx, y2: y2 + ny, stroke: '#9e571e', 'stroke-width': 6, 'stroke-linecap': 'round' }),
          el('line', { x1: x1 - nx, y1: y1 - ny, x2: x2 - nx, y2: y2 - ny, stroke: '#9e571e', 'stroke-width': 6, 'stroke-linecap': 'round' }),
        );
        const rungs = Math.max(3, Math.floor(len / 34));
        for (let r = 1; r < rungs; r++) {
          const t = r / rungs, rx = x1 + dx * t, ry = y1 + dy * t;
          ov.append(el('line', { x1: rx + nx, y1: ry + ny, x2: rx - nx, y2: ry - ny, stroke: '#e8a848', 'stroke-width': 4.5, 'stroke-linecap': 'round' }));
        }
      }
      for (const [a, b] of Object.entries(SLIDES)) {
        const [x1, y1] = snakePct(+a).map((v) => v * 6), [x2, y2] = snakePct(b).map((v) => v * 6);
        const mx = (x1 + x2) / 2 + (y2 > y1 ? 36 : -36), my = (y1 + y2) / 2;
        const d = `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
        ov.append(
          el('path', { d, fill: 'none', stroke: '#8c6200', 'stroke-width': 13, 'stroke-linecap': 'round' }),
          el('path', { d, fill: 'none', stroke: '#ffe14d', 'stroke-width': 9, 'stroke-linecap': 'round' }),
          el('path', { d, fill: 'none', stroke: '#7ec850', 'stroke-width': 2.5, 'stroke-dasharray': '7 7', 'stroke-linecap': 'round' }),
        );
      }
      const pawns = [0, 1].map((w) => [0, 1].map((i) => h('button', {
        type: 'button',
        class: 'sbun',
        'aria-label': `${w ? 'Blue' : 'Red'} explorer ${i + 1}`,
        style: `--c:${ink[w]}`,
        svg: bunny({ fluff: ink[w], ears: i ? 'flop' : 'up', wears: i ? 'star' : '' }),
        onclick: () => play(i),
      })));
      const die = h('button', { class: 'sdie', type: 'button', 'aria-label': 'Roll the dice', onclick: () => play('roll') }, Array.from({ length: 9 }, () => h('i')));
      const pips = (n) => [...die.children].forEach((e, i) => e.classList.toggle('on', PIPS[n].includes(i)));
      pips(6);
      const startTray = h('div', { class: 'sbar sfoot' }, h('div', { class: 'startpad' }), die);
      const pad = startTray.firstChild;
      const board = h('div', { class: 'snakes' }, h('div', { class: 'sgrid' }, cells), ov, pawns);
      table.append(board, startTray);
      const placeAll = (s) => {
        [0, 1].forEach((w) => [0, 1].forEach((i) => {
          const p = s.board[w][i], e = pawns[w][i];
          if (p < 0) {
            at(e, 14 + w * 24 + i * 11, 108);
            e.classList.add('waiting');
          } else {
            e.classList.remove('waiting');
            let [x, y] = snakePct(p);
            const same = [];
            for (let ww = 0; ww < 2; ww++) for (let ii = 0; ii < 2; ii++) if (s.board[ww][ii] === p) same.push(`${ww}${ii}`);
            const idx = same.indexOf(`${w}${i}`);
            x += (idx - (same.length - 1) / 2) * 4.5;
            y += (idx % 2) * 2.5;
            at(e, x, y);
          }
          e.classList.toggle('safe', p === 35);
        }));
      };
      return {
        at: (m) => (m === 'roll' ? die : pawns[0][m]),
        show(s, moves, old) {
          let ms = 0;
          const glow = () => {
            die.classList.toggle('can', moves[0] === 'roll');
            pawns.forEach((l, w) => l.forEach((e, i) => e.classList.toggle('can', w === s.turn && moves.includes(i))));
          };
          die.classList.remove('can');
          for (const e of pawns.flat()) e.classList.remove('can');
          if (old && s.die !== null && old.die === null) {
            sfx('dice');
            ms = calm ? 180 : 520;
            die.animate?.([{ transform: 'none' }, { transform: 'translateY(-40%) rotate(180deg) scale(1.15)' }, { transform: 'rotate(360deg)' }], { duration: ms });
            for (let k = 0; k < 5; k++) setTimeout(() => pips(1 + (k * 5 + s.die) % 6), k * ms / 6);
            setTimeout(() => { pips(s.die); glow(); }, ms);
            return ms + 50;
          }
          if (s.die !== null) pips(s.die);
          if (old && old.die !== null && s.die === null) {
            sfx('jump', { vol: .4 });
            if (s.event?.[0] === 'ladder') setTimeout(() => sfx('power-up', { vol: .5 }), calm ? 80 : 240);
            else if (s.event?.[0] === 'slide') setTimeout(() => sfx('whoosh', { vol: .5 }), calm ? 80 : 240);
            else if (s.board[old.turn][s.last] === 35) setTimeout(() => sfx('level-up', { vol: .5 }), calm ? 80 : 240);
            placeAll(s);
            ms = calm ? 180 : 460;
            setTimeout(glow, ms);
            return ms;
          }
          placeAll(s);
          pad.textContent = 'Start';
          glow();
          return 0;
        },
      };
    },
  },

  chomp: {
    about: 'Bite any chocolate square and everything below-right of it. Do not eat the spicy pepper!',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (mine ? 'Bite a chocolate square — leave the spicy pepper for your rival!' : null),
    icon: svg('<rect x="4" y="10" width="56" height="44" rx="7" fill="#5c3015"/><g fill="#7c4420" stroke="#42200c" stroke-width="1.5"><rect x="8" y="14" width="14" height="14" rx="2"/><rect x="25" y="14" width="14" height="14" rx="2"/><rect x="42" y="14" width="14" height="14" rx="2"/><rect x="8" y="32" width="14" height="14" rx="2"/><rect x="25" y="32" width="14" height="14" rx="2"/></g><circle cx="15" cy="21" r="4.5" fill="#e53935"/><path d="M16 16l3-2" stroke="#4caf50" stroke-width="2" stroke-linecap="round"/><circle cx="49" cy="40" r="8" fill="#12332f"/>'),
    make(table, { play }) {
      const hover = (idx) => {
        const cx = idx < 0 ? 99 : idx % 5, cy = idx < 0 ? 99 : Math.floor(idx / 5);
        B.forEach((b, i) => b.classList.toggle('bite', i % 5 >= cx && Math.floor(i / 5) >= cy && !b.classList.contains('gone')));
      };
      const B = Array.from({ length: 20 }, (_, i) => {
        const b = h('button', {
          type: 'button',
          class: i === 0 ? 'pepper' : '',
          'aria-label': i === 0 ? 'Spicy pepper square' : `Chocolate row ${Math.floor(i / 5) + 1}, column ${i % 5 + 1}`,
          onclick: () => { hover(-1); play(i); },
        }, i === 0 ? h('span', { class: 'chili', svg: PEPPER }) : h('i', { class: 'bevel' }));
        b.addEventListener('pointerenter', () => hover(i));
        b.addEventListener('pointerleave', () => hover(-1));
        return b;
      });
      table.append(h('div', { class: 'grid chomp' }, B));
      return {
        at: (m) => B[m],
        show(s, moves, old) {
          if (old && s.bit?.length) sfx('eat', { vol: .65 });
          B.forEach((b, i) => {
            const on = !!s.board[i];
            b.classList.toggle('gone', !on);
            b.classList.toggle('can', on && moves.includes(i));
            b.disabled = !on;
          });
        },
      };
    },
  },

  nim: {
    about: 'Take one or more pebbles from any single row. Take the very last pebble to win!',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (mine ? 'Tap a pebble to take it and every pebble to its right in that row.' : null),
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="10" fill="#2c6e58"/><g fill="#ffd66b" stroke="#8a5a2b" stroke-width="2"><circle cx="32" cy="14" r="5"/><circle cx="20" cy="27" r="5"/><circle cx="32" cy="27" r="5"/><circle cx="44" cy="27" r="5"/><circle cx="14" cy="40" r="5"/><circle cx="26" cy="40" r="5"/><circle cx="38" cy="40" r="5"/><circle cx="50" cy="40" r="5"/><circle cx="20" cy="52" r="5"/><circle cx="32" cy="52" r="5"/><circle cx="44" cy="52" r="5"/></g>'),
    make(table, { play }) {
      const MAX = [1, 3, 5, 7];
      const COLORS = ['#ff9d8a', '#ffd66b', '#8fe8ff', '#a7f09a'];
      let counts = [...MAX];
      const rows = MAX.map((cap, r) => Array.from({ length: cap }, (_, k) => {
        const b = h('button', {
          type: 'button',
          class: 'peb',
          style: `--d:${COLORS[r]}`,
          'aria-label': `Row ${r + 1}, take from pebble ${k + 1}`,
          onclick: () => {
            const take = counts[r] - k;
            if (take >= 1) play([r, take]);
          },
        });
        b.addEventListener('pointerenter', () => {
          rows[r].forEach((p, idx) => p.classList.toggle('will', idx >= k && idx < counts[r]));
        });
        b.addEventListener('pointerleave', () => {
          rows[r].forEach((p) => p.classList.remove('will'));
        });
        return b;
      }));
      table.append(h('div', { class: 'nim' }, rows.map((list, r) => h('div', { class: 'nrow' }, h('b', `${r + 1}`), h('div', { class: 'npile' }, list)))));
      return {
        at: ([r, take]) => rows[r][Math.max(0, counts[r] - take)],
        show(s, moves, old) {
          counts = [...s.board];
          if (old && s.last) sfx('marble', { vol: .6 });
          rows.forEach((list, r) => list.forEach((p, k) => {
            const on = k < s.board[r];
            p.classList.toggle('gone', !on);
            p.classList.remove('will');
            p.classList.toggle('can', on && moves.length > 0);
            p.disabled = !on;
          }));
        },
      };
    },
  },

  oware: {
    about: 'Sow seeds round the pits. Land on 2 or 3 in their row to harvest! First to 25 wins.',
    ink: ['#dc3f38', '#3f9fdc'],
    wide: true,
    hint: (s, mine) => (mine ? 'Scoop a glowing pit. Land on 2 or 3 on their side to harvest!' : null),
    icon: svg('<rect x="2" y="14" width="60" height="36" rx="14" fill="#8b4d23"/><g fill="#532a10"><circle cx="14" cy="25" r="5"/><circle cx="26" cy="25" r="5"/><circle cx="38" cy="25" r="5"/><circle cx="50" cy="25" r="5"/><circle cx="14" cy="39" r="5"/><circle cx="26" cy="39" r="5"/><circle cx="38" cy="39" r="5"/><circle cx="50" cy="39" r="5"/></g><g fill="#a7f09a"><circle cx="13" cy="24" r="2"/><circle cx="16" cy="26" r="2"/><circle cx="25" cy="38" r="2"/><circle cx="28" cy="40" r="2"/><circle cx="37" cy="24" r="2"/><circle cx="50" cy="39" r="2"/></g>'),
    make(table, { ink, play }) {
      const pits = [];
      const topRow = [11, 10, 9, 8, 7, 6];
      const botRow = [0, 1, 2, 3, 4, 5];
      const mkPit = (i) => {
        const w = i >= 6 ? 1 : 0;
        const b = h('button', {
          type: 'button',
          class: 'opit',
          style: `--c:${ink[w]}`,
          'aria-label': `Pit ${i + 1}`,
          onclick: () => play(i),
        }, h('span', { class: 'oseeds' }), h('b', '4'));
        pits[i] = b;
        return b;
      };
      const stores = [0, 1].map((w) => h('div', { class: `ostore o${w}`, style: `--c:${ink[w]}` }, h('small', w ? 'Blue' : 'Red'), h('b', '0')));
      const board = h('div', { class: 'oware' },
        stores[1],
        h('div', { class: 'orows' }, h('div', { class: 'orow' }, topRow.map(mkPit)), h('div', { class: 'orow' }, botRow.map(mkPit))),
        stores[0],
      );
      table.append(board);
      return {
        at: (m) => pits[m],
        show(s, moves, old) {
          if (old && s.sown?.length) {
            sfx('marble', { vol: .55 });
            if (s.caught?.length) setTimeout(() => sfx('coin', { vol: .6 }), 200);
          }
          stores.forEach((st, w) => { st.lastChild.textContent = String(s.store[w]); });
          pits.forEach((p, i) => {
            const v = s.board[i];
            p.classList.toggle('can', moves.includes(i));
            p.classList.toggle('last', !!old && s.last === i);
            p.classList.toggle('caught', !!old && s.caught?.includes(i));
            p.setAttribute('aria-label', `Pit ${i + 1}, ${v} seeds`);
            p.lastChild.textContent = String(v);
            p.firstChild.replaceChildren(...Array.from({ length: Math.min(12, v) }, () => h('i')));
          });
        },
      };
    },
  },

  kayles: {
    about: 'Knock down one pin, or two touching pins. Knock down the very last pin to win!',
    ink: ['#dc3f38', '#3f9fdc'],
    wide: true,
    hint: (s, mine) => (mine ? 'Tap a pin to knock 1 down, or tap a yellow ×2 button between two pins to knock both!' : null),
    icon: svg('<rect x="4" y="8" width="56" height="48" rx="10" fill="#c9894b"/><path d="M4 42h56" stroke="#8a4b20" stroke-width="3"/><g fill="#fffaf0" stroke="#1d2350" stroke-width="2"><ellipse cx="16" cy="36" rx="5" ry="12"/><ellipse cx="32" cy="36" rx="5" ry="12"/><ellipse cx="48" cy="36" rx="5" ry="12"/></g><path d="M12 31h8M28 31h8M44 31h8" stroke="#dc3f38" stroke-width="2.5"/>'),
    make(table, { play }) {
      const P = [], G = [];
      const lane = h('div', { class: 'kayles' });
      for (let i = 0; i < 11; i++) {
        const pin = h('button', {
          type: 'button',
          class: 'kpin',
          'aria-label': `Knock pin ${i + 1}`,
          svg: PIN,
          onclick: () => play([i]),
        });
        P.push(pin);
        lane.append(pin);
        if (i < 10) {
          const pair = h('button', {
            type: 'button',
            class: 'kpair',
            'aria-label': `Knock pins ${i + 1} and ${i + 2}`,
            onclick: () => play([i, i + 1]),
          }, '×2');
          pair.addEventListener('pointerenter', () => { P[i].classList.add('aim'); P[i + 1].classList.add('aim'); });
          pair.addEventListener('pointerleave', () => { P[i].classList.remove('aim'); P[i + 1].classList.remove('aim'); });
          G.push(pair);
          lane.append(pair);
        }
      }
      table.append(lane);
      return {
        at: (m) => (m.length === 2 ? G[m[0]] : P[m[0]]),
        show(s, moves, old) {
          if (old && s.last) sfx('knock', { vol: .65 });
          P.forEach((p, i) => {
            const up = !!s.board[i];
            p.classList.remove('aim');
            p.classList.toggle('down', !up);
            p.classList.toggle('can', up && moves.length > 0);
            p.disabled = !up;
          });
          G.forEach((g, i) => {
            const both = !!s.board[i] && !!s.board[i + 1];
            g.classList.toggle('can', both && moves.length > 0);
            g.classList.toggle('off', !both);
            g.disabled = !both;
          });
        },
      };
    },
  },

  isola: {
    about: 'Step your penguin one square, then melt any empty ice tile. Trap their penguin to win!',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (!mine ? null : s.step === 'move' ? 'Step your penguin to a glowing ice tile!' : 'Now tap any empty ice tile to melt it into the sea!'),
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="10" fill="#1b5c8c"/><g fill="#b8ecff" stroke="#7cc6e8" stroke-width="2"><rect x="10" y="10" width="12" height="12" rx="3"/><rect x="26" y="10" width="12" height="12" rx="3"/><rect x="42" y="10" width="12" height="12" rx="3"/><rect x="10" y="26" width="12" height="12" rx="3"/><rect x="42" y="26" width="12" height="12" rx="3"/><rect x="10" y="42" width="12" height="12" rx="3"/><rect x="26" y="42" width="12" height="12" rx="3"/></g><circle cx="32" cy="16" r="5" fill="#1d2350"/><circle cx="32" cy="48" r="5" fill="#1d2350"/><path d="M27 18h10" stroke="#3f9fdc" stroke-width="2.5"/><path d="M27 50h10" stroke="#dc3f38" stroke-width="2.5"/>'),
    make(table, { ink, play }) {
      const B = Array.from({ length: 25 }, (_, i) => h('button', {
        type: 'button',
        'aria-label': `Ice row ${Math.floor(i / 5) + 1}, column ${i % 5 + 1}`,
        onclick: () => play(i),
      }));
      table.append(h('div', { class: 'grid isola' }, B));
      return {
        at: (m) => B[m],
        show(s, moves, old) {
          if (old) {
            if (old.step === 'move' && s.step === 'melt') sfx('jump', { vol: .45 });
            else if (old.step === 'melt' && s.step === 'move') sfx('splash', { vol: .55 });
          }
          B.forEach((b, i) => {
            const ice = s.board[i] === 1;
            b.classList.toggle('melted', !ice);
            b.classList.toggle('can', moves.includes(i) && s.step === 'move');
            b.classList.toggle('melt', moves.includes(i) && s.step === 'melt');
            b.classList.toggle('last', !!old && s.last === i);
            b.replaceChildren();
            if (s.pos[0] === i) b.append(h('span', { class: 'piece peng', svg: PENGUIN(ink[0]) }));
            else if (s.pos[1] === i) b.append(h('span', { class: 'piece peng', svg: PENGUIN(ink[1]) }));
          });
        },
      };
    },
  },
};
