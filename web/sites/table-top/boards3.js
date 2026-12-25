// Interactive boards for 8 new games: gomoku, hex, order, tama, sim, breakthrough, konane, seega.
import { sfx } from '/shared/sounds.js';
import { h } from '/shared/fort.js';
import { SIM_EDGES } from '/shared/table-rules.js';

const NS = 'http://www.w3.org/2000/svg';
const svg = (s) => `<svg viewBox="0 0 64 64" xmlns="${NS}">${s}</svg>`;
const el = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
const disc = (c) => h('i', { class: 'piece disc', style: `--d:${c}` });

// Mini SVG for Quarto Mini piece 0..15: bit0=blue, bit1=tall, bit2=square, bit3=star
function quartoSvg(p) {
  const blue = !!(p & 1), tall = !!(p & 2), sq = !!(p & 4), star = !!(p & 8);
  const fill = blue ? '#3f9fdc' : '#dc3f38', edge = blue ? '#1f5e8c' : '#8c1f1a';
  const y = tall ? 8 : 22, hh = tall ? 48 : 34;
  const body = sq
    ? `<rect x="13" y="${y}" width="38" height="${hh}" rx="8" fill="${fill}" stroke="${edge}" stroke-width="4"/>`
    : `<rect x="14" y="${y}" width="36" height="${hh}" rx="18" fill="${fill}" stroke="${edge}" stroke-width="4"/>`;
  const shine = `<path d="M22 ${y + 7}v${Math.max(6, hh - 16)}" stroke="#fff6" stroke-width="4" stroke-linecap="round"/>`;
  const cy = y + hh / 2;
  const mark = star
    ? `<polygon points="32,${cy - 9} 34.7,${cy - 2.8} 41.5,${cy - 2.2} 36.2,${cy + 2.2} 37.9,${cy + 8.8} 32,${cy + 5.2} 26.1,${cy + 8.8} 27.8,${cy + 2.2} 22.5,${cy - 2.2} 29.3,${cy - 2.8}" fill="#ffe27a" stroke="#7a4500" stroke-width="1.5"/>`
    : '';
  return svg(body + shine + mark);
}

export const BOARDS3 = {
  gomoku: {
    about: 'Place pebbles on the grid. First to five in a row wins.',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (mine ? 'Place a pebble. Aim for five in a row!' : null),
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="9" fill="#e9c48c"/><g stroke="#8a5a2b" stroke-width="1.8"><path d="M14 10v44M26 10v44M38 10v44M50 10v44M10 14h44M10 26h44M10 38h44M10 50h44"/></g><circle cx="14" cy="50" r="5" fill="#dc3f38"/><circle cx="26" cy="38" r="5" fill="#dc3f38"/><circle cx="38" cy="26" r="5" fill="#dc3f38"/><circle cx="50" cy="14" r="5" fill="#dc3f38"/><circle cx="26" cy="26" r="5" fill="#3f9fdc"/><circle cx="38" cy="38" r="5" fill="#3f9fdc"/>'),
    make(table, { ink, play }) {
      const B = Array.from({ length: 81 }, (_, i) => h('button', {
        type: 'button',
        'aria-label': `Row ${Math.floor(i / 9) + 1}, column ${i % 9 + 1}`,
        onclick: () => play(i),
      }));
      table.append(h('div', { class: 'grid gomoku' }, B));
      return {
        at: (m) => B[m],
        show(s, moves, old, line) {
          B.forEach((b, i) => {
            const v = s.board[i];
            b.classList.toggle('taken', v !== null);
            b.classList.toggle('last', !!old && s.last === i);
            b.classList.toggle('hit', !!line?.includes(i));
            b.classList.toggle('can', moves.includes(i));
            if (v === null) b.replaceChildren();
            else if (!b.firstChild) b.append(disc(ink[v]));
          });
        },
      };
    },
  },

  hex: {
    about: 'Red joins top to bottom. Blue joins left to right.',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (mine ? (s.turn === 0 ? 'Connect top to bottom with red hexes.' : 'Connect left to right with blue hexes.') : null),
    icon: svg('<rect x="3" y="3" width="58" height="58" rx="10" fill="#fff3dc"/><path d="M10 10h44" stroke="#dc3f38" stroke-width="5" stroke-linecap="round"/><path d="M10 54h44" stroke="#dc3f38" stroke-width="5" stroke-linecap="round"/><path d="M10 14v36" stroke="#3f9fdc" stroke-width="5" stroke-linecap="round"/><path d="M54 14v36" stroke="#3f9fdc" stroke-width="5" stroke-linecap="round"/><g stroke="#8a5a2b" stroke-width="2"><polygon points="32,16 39,20 39,28 32,32 25,28 25,20" fill="#dc3f38"/><polygon points="25,28 32,32 32,40 25,44 18,40 18,32" fill="#dc3f38"/><polygon points="39,28 46,32 46,40 39,44 32,40 32,32" fill="#3f9fdc"/></g>'),
    make(table, { ink, play }) {
      const R = 25, W = Math.sqrt(3) * R, H = 1.5 * R;
      const cx = (x, y) => 46 + x * W + y * (W / 2);
      const cy = (y) => 42 + y * H;
      const S = el('svg', { viewBox: '0 0 520 356', class: 'hexsvg' });
      // Coloured edge rails showing Red (top/bottom) and Blue (left/right)
      const rail = (pts, c) => el('polyline', { points: pts.map((p) => p.join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      S.append(
        rail([[cx(0, 0) - 18, cy(0) - 24], [cx(6, 0) + 14, cy(0) - 24]], ink[0]),
        rail([[cx(0, 6) - 14, cy(6) + 24], [cx(6, 6) + 18, cy(6) + 24]], ink[0]),
        rail([[cx(0, 0) - 26, cy(0) - 8], [cx(0, 6) - 26, cy(6) + 12]], ink[1]),
        rail([[cx(6, 0) + 26, cy(0) - 12], [cx(6, 6) + 26, cy(6) + 8]], ink[1]),
      );
      const B = [];
      for (let i = 0; i < 49; i++) {
        const x = i % 7, y = Math.floor(i / 7), px = cx(x, y), py = cy(y);
        const pts = Array.from({ length: 6 }, (_, k) => {
          const a = (Math.PI / 180) * (60 * k - 30);
          return `${(px + (R - 1.5) * Math.cos(a)).toFixed(1)},${(py + (R - 1.5) * Math.sin(a)).toFixed(1)}`;
        }).join(' ');
        const poly = el('polygon', {
          points: pts,
          class: 'hexcell',
          tabindex: 0,
          role: 'button',
          'aria-label': `Hex row ${y + 1}, column ${x + 1}`,
        });
        poly.addEventListener('click', () => play(i));
        poly.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(i); } });
        B.push(poly);
        S.append(poly);
      }
      table.append(h('div', { class: 'hexwrap' }, S));
      return {
        at: (m) => B[m],
        show(s, moves, old, line) {
          B.forEach((p, i) => {
            const v = s.board[i];
            p.style.fill = v === null ? '' : ink[v];
            p.classList.toggle('taken', v !== null);
            p.classList.toggle('last', !!old && s.last === i);
            p.classList.toggle('hit', !!line?.includes(i));
            p.classList.toggle('can', moves.includes(i));
          });
        },
      };
    },
  },

  order: {
    about: 'Order wants four of either colour. Chaos wants to stop them.',
    ink: ['#dc3f38', '#3f9fdc'],
    names: ['Order', 'Chaos'],
    hint: (s, mine) => (mine ? (s.turn === 0 ? 'Order: pick red or blue and make four in a row!' : 'Chaos: pick red or blue to block every line of four!') : null),
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="10" fill="#2d345c"/><g fill="#455086"><rect x="10" y="10" width="12" height="12" rx="3"/><rect x="26" y="10" width="12" height="12" rx="3"/><rect x="42" y="10" width="12" height="12" rx="3"/><rect x="10" y="26" width="12" height="12" rx="3"/><rect x="26" y="26" width="12" height="12" rx="3"/><rect x="42" y="26" width="12" height="12" rx="3"/><rect x="10" y="42" width="12" height="12" rx="3"/><rect x="26" y="42" width="12" height="12" rx="3"/><rect x="42" y="42" width="12" height="12" rx="3"/></g><circle cx="16" cy="16" r="5" fill="#dc3f38"/><circle cx="32" cy="16" r="5" fill="#dc3f38"/><circle cx="48" cy="16" r="5" fill="#dc3f38"/><circle cx="16" cy="32" r="5" fill="#3f9fdc"/><circle cx="32" cy="48" r="5" fill="#3f9fdc"/><circle cx="48" cy="32" r="5" fill="#dc3f38"/>'),
    make(table, { ink, play }) {
      let chosen = 0;
      const pick = [0, 1].map((c) => h('button', {
        type: 'button',
        class: `swatch ${c === 0 ? 'on' : ''}`,
        style: `--d:${ink[c]}`,
        'aria-label': c === 0 ? 'Place Red' : 'Place Blue',
        onclick: () => { chosen = c; syncPick(); sfx('pop', { vol: .4 }); },
      }, c === 0 ? 'Place Red' : 'Place Blue'));
      const syncPick = () => pick.forEach((b, c) => b.classList.toggle('on', chosen === c));
      const B = Array.from({ length: 25 }, (_, i) => h('button', {
        type: 'button',
        'aria-label': `Row ${Math.floor(i / 5) + 1}, column ${i % 5 + 1}`,
        onclick: () => play([i, chosen]),
      }));
      table.append(h('div', { class: 'swatches' }, pick), h('div', { class: 'grid order' }, B));
      return {
        at: (m) => (chosen === m[1] ? B[m[0]] : pick[m[1]]),
        show(s, moves, old, line) {
          B.forEach((b, i) => {
            const v = s.board[i];
            b.classList.toggle('taken', v !== null);
            b.classList.toggle('last', !!old && s.last === i);
            b.classList.toggle('hit', !!line?.includes(i));
            b.classList.toggle('can', v === null && moves.length > 0);
            if (v === null) b.replaceChildren();
            else if (!b.firstChild) b.append(disc(ink[v]));
          });
        },
      };
    },
  },

  tama: {
    about: 'Place the piece they gave you, then pick one for them. Four sharing any trait wins!',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (!mine ? null : s.hand === null ? 'Pick a piece from the tray for your rival to place!' : 'Put this piece onto an empty square.'),
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="10" fill="#e9c48c"/><rect x="10" y="10" width="18" height="36" rx="5" fill="#dc3f38" stroke="#8c1f1a" stroke-width="2.5"/><circle cx="19" cy="28" r="4" fill="#ffe27a"/><rect x="35" y="20" width="18" height="26" rx="9" fill="#3f9fdc" stroke="#1f5e8c" stroke-width="2.5"/><circle cx="44" cy="33" r="4" fill="#ffe27a"/>'),
    make(table, { play }) {
      const holdBox = h('div', { class: 'qhold' }, h('span', 'Holding:'), h('div', { class: 'qheld' }));
      const heldEl = holdBox.lastChild;
      const B = Array.from({ length: 16 }, (_, i) => h('button', {
        type: 'button',
        'aria-label': `Board square ${i + 1}`,
        onclick: () => play(i),
      }));
      const P = Array.from({ length: 16 }, (_, p) => h('button', {
        type: 'button',
        class: 'qpiece',
        'aria-label': `Piece ${p + 1}`,
        svg: quartoSvg(p),
        onclick: () => play(p),
      }));
      table.append(holdBox, h('div', { class: 'grid quarto' }, B), h('div', { class: 'qtray' }, P));
      return {
        at: (m) => (heldEl.dataset.hand !== '' ? B[m] : P[m]),
        show(s, moves, old, line) {
          const placing = s.hand !== null;
          heldEl.dataset.hand = placing ? String(s.hand) : '';
          heldEl.innerHTML = placing ? quartoSvg(s.hand) : '<small>Pick one below</small>';
          const used = new Set(s.board.filter((v) => v !== null));
          if (placing) used.add(s.hand);
          B.forEach((b, i) => {
            const v = s.board[i];
            b.classList.toggle('can', placing && moves.includes(i));
            b.classList.toggle('hit', !!line?.includes(i));
            b.classList.toggle('last', !!old && s.last === i && old.hand !== null);
            b.innerHTML = v === null ? '' : quartoSvg(v);
          });
          P.forEach((b, p) => {
            const avail = !used.has(p);
            b.classList.toggle('used', !avail);
            b.classList.toggle('can', !placing && moves.includes(p));
            b.disabled = !avail;
          });
        },
      };
    },
  },

  sim: {
    about: 'Colour one line each. First to complete a triangle of their own colour loses!',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (mine ? 'Colour a line — do not make a triangle of your colour!' : null),
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="10" fill="#1b3a57"/><g stroke-width="3.5" stroke-linecap="round"><line x1="32" y1="10" x2="52" y2="22" stroke="#dc3f38"/><line x1="52" y1="22" x2="52" y2="42" stroke="#3f9fdc"/><line x1="52" y1="42" x2="32" y2="54" stroke="#dc3f38"/><line x1="32" y1="54" x2="12" y2="42" stroke="#3f9fdc"/><line x1="12" y1="42" x2="12" y2="22" stroke="#dc3f38"/><line x1="12" y1="22" x2="32" y2="10" stroke="#3f9fdc"/><line x1="32" y1="10" x2="32" y2="54" stroke="#ffffff44"/></g><g fill="#ffe27a" stroke="#1d2350" stroke-width="2"><circle cx="32" cy="10" r="4"/><circle cx="52" cy="22" r="4"/><circle cx="52" cy="42" r="4"/><circle cx="32" cy="54" r="4"/><circle cx="12" cy="42" r="4"/><circle cx="12" cy="22" r="4"/></g>'),
    make(table, { ink, play }) {
      const pts = Array.from({ length: 6 }, (_, k) => {
        const a = (Math.PI / 3) * k - Math.PI / 2;
        return [200 + 150 * Math.cos(a), 200 + 150 * Math.sin(a)];
      });
      const S = el('svg', { viewBox: '0 0 400 400', class: 'simsvg' });
      const E = [];
      let curTurn = 0;
      SIM_EDGES.forEach(([a, b], i) => {
        const attrs = { x1: pts[a][0].toFixed(1), y1: pts[a][1].toFixed(1), x2: pts[b][0].toFixed(1), y2: pts[b][1].toFixed(1) };
        const e = el('line', { ...attrs, class: 'sedge', tabindex: 0, role: 'button', 'aria-label': `Line ${a + 1} to ${b + 1}` });
        const fat = el('line', { ...attrs, stroke: 'transparent', 'stroke-width': 32, style: 'cursor:pointer' });
        for (const q of [e, fat]) q.addEventListener('click', () => play(i));
        e.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); play(i); } });
        fat.addEventListener('pointerenter', () => { if (!e.classList.contains('done')) e.style.stroke = ink[curTurn]; });
        fat.addEventListener('pointerleave', () => { if (!e.classList.contains('done')) e.style.stroke = ''; });
        E.push(e);
        S.append(e, fat);
      });
      pts.forEach(([x, y]) => S.append(el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 14, fill: '#ffe27a', stroke: '#5c3015', 'stroke-width': 4 })));
      table.append(h('div', { class: 'simwrap' }, S));
      return {
        at: (m) => E[m],
        show(s, moves, old, line) {
          curTurn = s.turn;
          if (old && s.last !== undefined && old.board[s.last] === null) sfx('pencil', { vol: .45 });
          E.forEach((e, i) => {
            const v = s.board[i];
            e.classList.toggle('done', v !== null);
            e.classList.toggle('hit', !!line?.includes(i));
            e.classList.toggle('last', !!old && s.last === i);
            e.style.stroke = v === null ? '' : ink[v];
          });
        },
      };
    },
  },

  breakthrough: {
    about: 'March your pawns forward or capture diagonally. First to reach the far edge wins!',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (mine ? 'Tap a pawn, then step straight or diagonally forward.' : null),
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="9" fill="#a8df8e"/><path d="M4 18h56M4 32h56M4 46h56M18 4v56M32 4v56M46 4v56" stroke="#4d8f47" stroke-width="2"/><circle cx="25" cy="12" r="5" fill="#3f9fdc"/><circle cx="39" cy="12" r="5" fill="#3f9fdc"/><circle cx="39" cy="39" r="5" fill="#dc3f38"/><circle cx="25" cy="52" r="5" fill="#dc3f38"/><path d="M39 32l-9-11" stroke="#ffe27a" stroke-width="3" stroke-linecap="round"/>'),
    make(table, { ink, play }) {
      let sel = null, may = [];
      const B = Array.from({ length: 36 }, (_, i) => {
        const y = Math.floor(i / 6), x = i % 6;
        return h('button', {
          type: 'button',
          class: `${(x + y) % 2 ? 'dark' : ''} ${y === 0 ? 'goal0' : y === 5 ? 'goal1' : ''}`,
          'aria-label': `Row ${y + 1}, column ${x + 1}`,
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
      table.append(h('div', { class: 'grid garden' }, B));
      return {
        at: (m) => B[sel === m[0] ? m[1] : m[0]],
        show(s, moves, old, line) {
          may = moves; sel = null;
          if (old && s.took) sfx('snip', { vol: .5 });
          B.forEach((b, i) => {
            const v = s.board[i];
            b.classList.toggle('hit', !!line?.includes(i));
            b.classList.toggle('last', !!old && Array.isArray(s.last) && s.last[1] === i);
            b.replaceChildren();
            if (v !== null) b.append(disc(ink[v]));
          });
          mark();
        },
      };
    },
  },

  konane: {
    about: 'Take two stones off to open space, then hop over rival stones in straight lines.',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => {
      if (!mine) return null;
      const empty = s.board.filter((v) => v === null).length;
      if (empty === 0) return 'Pick one of your glowing stones to lift off the board.';
      if (empty === 1) return 'Lift a stone next to the empty space.';
      return 'Hop over rival stones in a straight line!';
    },
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="9" fill="#5e3a24"/><g fill="#7d4f32"><rect x="10" y="10" width="12" height="12" rx="3"/><rect x="26" y="10" width="12" height="12" rx="3"/><rect x="42" y="10" width="12" height="12" rx="3"/><rect x="10" y="26" width="12" height="12" rx="3"/><rect x="26" y="26" width="12" height="12" rx="3"/><rect x="42" y="26" width="12" height="12" rx="3"/><rect x="10" y="42" width="12" height="12" rx="3"/><rect x="26" y="42" width="12" height="12" rx="3"/><rect x="42" y="42" width="12" height="12" rx="3"/></g><circle cx="16" cy="16" r="5" fill="#dc3f38"/><circle cx="32" cy="16" r="5" fill="#3f9fdc"/><circle cx="48" cy="16" r="5" fill="#dc3f38"/><circle cx="16" cy="32" r="5" fill="#3f9fdc"/><circle cx="48" cy="32" r="5" fill="#3f9fdc"/><circle cx="16" cy="48" r="5" fill="#dc3f38"/><circle cx="32" cy="48" r="5" fill="#3f9fdc"/>'),
    make(table, { ink, play }) {
      let sel = null, may = [];
      const pairs = () => Array.isArray(may[0]);
      const B = Array.from({ length: 36 }, (_, i) => h('button', {
        type: 'button',
        'aria-label': `Row ${Math.floor(i / 6) + 1}, column ${i % 6 + 1}`,
        onclick: () => {
          if (!pairs()) { play(i); return; }
          if (sel !== null && may.some((m) => m[0] === sel && m[1] === i)) {
            const m = [sel, i]; sel = null; play(m);
          } else {
            sel = may.some((m) => m[0] === i) ? i : null;
            sfx(sel === null ? 'tap' : 'pop', { vol: .4 });
            mark();
          }
        },
      }));
      const mark = () => B.forEach((b, i) => {
        b.classList.toggle('can', pairs() ? sel === null && may.some((m) => m[0] === i) : may.includes(i));
        b.classList.toggle('sel', pairs() && sel === i);
        b.classList.toggle('to', pairs() && sel !== null && may.some((m) => m[0] === sel && m[1] === i));
      });
      table.append(h('div', { class: 'grid konane' }, B));
      return {
        at: (m) => B[Array.isArray(m) ? (sel === m[0] ? m[1] : m[0]) : m],
        show(s, moves, old) {
          may = moves; sel = null;
          if (old && s.jumped?.length) sfx('jump', { vol: .45 });
          B.forEach((b, i) => {
            const v = s.board[i];
            b.classList.toggle('last', !!old && (Array.isArray(s.last) ? s.last[1] === i : s.last === i));
            b.replaceChildren();
            if (v !== null) b.append(disc(ink[v]));
          });
          mark();
        },
      };
    },
  },

  seega: {
    about: 'Place two stones a turn, then slide to sandwich rival stones between two of yours.',
    ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => {
      if (!mine) return null;
      if (s.hand[0] + s.hand[1] > 0) return `Place a stone (${s.sub ? '2nd of 2' : '1st of 2'} this turn; keep the centre sun open).`;
      if (s.passed) return 'They are blocked! You go again.';
      return 'Slide a stone next door to sandwich theirs!';
    },
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="9" fill="#e8c384"/><path d="M4 22h56M4 42h56M22 4v56M42 4v56" stroke="#9e6d34" stroke-width="2"/><circle cx="32" cy="32" r="5" fill="#ffd66b"/><circle cx="13" cy="32" r="6" fill="#dc3f38"/><circle cx="32" cy="13" r="6" fill="#3f9fdc"/><circle cx="51" cy="32" r="6" fill="#dc3f38"/><circle cx="32" cy="51" r="6" fill="#3f9fdc"/>'),
    make(table, { ink, play }) {
      let sel = null, may = [];
      const pairs = () => Array.isArray(may[0]);
      const info = h('div', { class: 'sbar' });
      const B = Array.from({ length: 25 }, (_, i) => h('button', {
        type: 'button',
        class: i === 12 ? 'sun' : '',
        'aria-label': `Row ${Math.floor(i / 5) + 1}, column ${i % 5 + 1}`,
        onclick: () => {
          if (!pairs()) { play(i); return; }
          if (sel !== null && may.some((m) => m[0] === sel && m[1] === i)) {
            const m = [sel, i]; sel = null; play(m);
          } else {
            sel = may.some((m) => m[0] === i) ? i : null;
            sfx(sel === null ? 'tap' : 'pop', { vol: .4 });
            mark();
          }
        },
      }));
      const mark = () => B.forEach((b, i) => {
        b.classList.toggle('can', pairs() ? sel === null && may.some((m) => m[0] === i) : may.includes(i));
        b.classList.toggle('sel', pairs() && sel === i);
        b.classList.toggle('to', pairs() && sel !== null && may.some((m) => m[0] === sel && m[1] === i));
      });
      table.append(info, h('div', { class: 'grid seega' }, B));
      return {
        at: (m) => B[Array.isArray(m) ? (sel === m[0] ? m[1] : m[0]) : m],
        show(s, moves, old) {
          may = moves; sel = null;
          if (old && s.caught?.length) sfx('snip', { vol: .6 });
          const c0 = s.board.filter((v) => v === 0).length, c1 = s.board.filter((v) => v === 1).length;
          info.textContent = s.hand[0] + s.hand[1] > 0
            ? `In hand — Red: ${s.hand[0]} · Blue: ${s.hand[1]}`
            : `On board — Red: ${c0} · Blue: ${c1}`;
          B.forEach((b, i) => {
            const v = s.board[i];
            b.classList.toggle('last', !!old && (Array.isArray(s.last) ? s.last[1] === i : s.last === i));
            b.replaceChildren();
            if (v !== null) b.append(disc(ink[v]));
          });
          mark();
        },
      };
    },
  },
};
