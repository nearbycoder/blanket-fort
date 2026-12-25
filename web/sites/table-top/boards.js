// How each game looks. make(table, { ink, marks, play }) returns { show(state, moves, before, line), at(move) }: at() says what to tap next to make that move.
import { h } from '/shared/fort.js';
import { MORE } from './more-boards.js';
import { BOARDS3 } from './boards3.js';
import { BOARDS4 } from './boards4.js';
const svg = (s) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${s}</svg>`, disc = (c) => h('i', { class: 'piece disc', style: `--d:${c}` });
const X = (c) => `<path d="M14 14l36 36M50 14L14 50" stroke="${c}" stroke-width="13" stroke-linecap="round"/><path d="M14 14l36 36M50 14L14 50" stroke="#fff9" stroke-width="2.500" stroke-dasharray="4 4" stroke-linecap="round"/>`, O = (c) => `<circle cx="32" cy="32" r="20" fill="none" stroke="${c}" stroke-width="13"/><circle cx="32" cy="32" r="20" fill="none" stroke="#fff9" stroke-width="2.500" stroke-dasharray="4 4"/>`;
export const BOARDS = {
  noughts: {
    about: 'Three in a row. The quick one.',
    icon: svg('<path d="M23 6v52M42 6v52M6 23h52M6 42h52" stroke="#1d2350" stroke-width="4" stroke-linecap="round"/><path d="M9 9l9 9M18 9l-9 9M46 46l9 9M55 46l-9 9M28 28l9 9M37 28l-9 9" stroke="#dc3f38" stroke-width="4.500" stroke-linecap="round"/><circle cx="51" cy="13" r="5.500" fill="none" stroke="#3f9fdc" stroke-width="4.500"/><circle cx="13" cy="51" r="5.500" fill="none" stroke="#3f9fdc" stroke-width="4.500"/>'),
    make(table, { ink, play }) { const B = Array.from({ length: 9 }, (_, i) => h('button', { type: 'button', 'aria-label': `Square ${i + 1}`, onclick: () => play(i) })); table.append(h('div', { class: 'grid noughts' }, B)); return { at: (m) => B[m], show(s, _, __, line) { B.forEach((b, i) => { const v = s.board[i]; b.classList.toggle('taken', v !== null); b.classList.toggle('hit', !!line?.includes(i)); if (v === null) b.replaceChildren(); else if (!b.firstChild) b.append(h('span', { class: 'piece', svg: svg((v ? O : X)(ink[v])) })); }); } }; },
  },
  four: {
    about: 'Drop counters. Line up four.', ink: ['#dc3f38', '#f3ae22'], names: ['Red', 'Yellow'],
    icon: svg('<rect x="4" y="8" width="56" height="48" rx="8" fill="#2a5bd0"/><g fill="#0c2140"><circle cx="16" cy="20" r="6"/><circle cx="32" cy="20" r="6"/><circle cx="48" cy="20" r="6"/></g><circle cx="16" cy="36" r="6" fill="#dc3f38"/><circle cx="32" cy="36" r="6" fill="#ffd66b"/><circle cx="48" cy="36" r="6" fill="#0c2140"/><circle cx="16" cy="49" r="5" fill="#ffd66b"/><circle cx="32" cy="49" r="5" fill="#dc3f38"/><circle cx="48" cy="49" r="5" fill="#dc3f38"/>'),
    make(table, { play }) { const C = ['#dc3f38', '#ffd66b'], B = Array.from({ length: 42 }, (_, i) => h('button', { type: 'button', 'aria-label': `Column ${i % 7 + 1}`, tabindex: i < 7 ? 0 : -1, style: `--y:${Math.floor(i / 7)}`, onclick: () => play(i % 7) })); table.append(h('div', { class: 'grid four' }, B)); return { at: (m) => B[m], show(s, _, __, line) { B.forEach((b, i) => { const v = s.board[i]; b.classList.toggle('hit', !!line?.includes(i)); if (v === null) b.replaceChildren(); else if (!b.firstChild) b.append(disc(C[v])); }); } }; },
  },
  boxes: {
    about: 'Draw lines and close the most boxes.',
    icon: svg('<path d="M12 12h20M32 12v20M12 12v20M12 32h20M32 32h20M52 32v20" stroke="#1d2350" stroke-width="4"/><rect x="16" y="16" width="12" height="12" rx="3" fill="#f28bb2"/><g fill="#2fb98a"><circle cx="12" cy="12" r="5"/><circle cx="32" cy="12" r="5"/><circle cx="52" cy="12" r="5"/><circle cx="12" cy="32" r="5"/><circle cx="32" cy="32" r="5"/><circle cx="52" cy="32" r="5"/><circle cx="12" cy="52" r="5"/><circle cx="32" cy="52" r="5"/><circle cx="52" cy="52" r="5"/></g>'),
    make(table, { ink, marks, play }) {
      const NS = 'http://www.w3.org/2000/svg', el = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; }, S = el('svg', { viewBox: '-12 -12 424 424' }), under = el('g', {}), E = [];
      for (let i = 0; i < 40; i++) { const hz = i < 20, k = hz ? i : i - 20, x = hz ? k % 4 : k % 5, y = hz ? k >> 2 : Math.floor(k / 5), a = { x1: x * 100 + (hz ? 14 : 0), y1: y * 100 + (hz ? 0 : 14), x2: x * 100 + (hz ? 86 : 0), y2: y * 100 + (hz ? 0 : 86) }, e = el('line', { ...a, class: 'edge', tabindex: 0, role: 'button', 'aria-label': `Line ${i + 1}`, pathLength: 100 }), fat = el('line', { ...a, stroke: 'transparent', 'stroke-width': 40, style: 'cursor:pointer' }); for (const q of [e, fat]) q.addEventListener('click', () => play(i)); e.addEventListener('keydown', (v) => { if (v.key === 'Enter' || v.key === ' ') play(i); }); fat.addEventListener('pointerenter', () => { if (!e.classList.contains('done')) e.style.stroke = '#ffe27a'; }); fat.addEventListener('pointerleave', () => { e.style.stroke = ''; }); E.push(e); S.append(e, fat); }
      S.prepend(under); for (let i = 0; i < 25; i++) S.append(el('circle', { cx: i % 5 * 100, cy: Math.floor(i / 5) * 100, r: 10, fill: '#ffe27a', stroke: '#8a4b20', 'stroke-width': 3 })); table.append(h('div', { class: 'boxes' }, S));
      return { at: (m) => E[m], show(s) { E.forEach((e, i) => { e.classList.toggle('done', !!s.edges[i]); if (s.edges[i]) e.style.stroke = ''; }); if (s.board.every((v) => v === null)) under.replaceChildren(); s.board.forEach((v, i) => { if (v === null || under.querySelector(`[data-b="${i}"]`)) return; const g = el('g', { class: 'fillbox', 'data-b': i }), x = i % 4 * 100, y = (i >> 2) * 100; g.append(el('rect', { x: x + 8, y: y + 8, width: 84, height: 84, rx: 18, fill: ink[v] })); const m = el('g', { transform: `translate(${x + 24} ${y + 22}) scale(.82)` }); m.innerHTML = marks[v]; m.firstChild.setAttribute('width', 64); m.firstChild.setAttribute('height', 64); g.append(m); under.append(g); }); } };
    },
  },
  draughts: {
    about: 'Hop over their pieces and crown a king.', ink: ['#dc3f38', '#5468c4'],
    icon: svg('<rect x="4" y="4" width="56" height="56" rx="8" fill="#f6e3bd"/><path d="M18 4h14v14H18zM46 4h8q6 0 6 6v8H46zM4 18h14v14H4zM32 18h14v14H32zM18 32h14v14H18zM46 32h14v14H46zM4 46h14v14H10q-6 0-6-6zM32 46h14v14H32z" fill="#8f5a32"/><circle cx="25" cy="39" r="6" fill="#dc3f38" stroke="#fff" stroke-width="1.500"/><circle cx="39" cy="25" r="6" fill="#1d2350" stroke="#fff" stroke-width="1.500"/>'),
    make(table, { play }) {
      const C = ['#dc3f38', '#33407f']; let sel = null, may = [], st; const B = Array.from({ length: 64 }, (_, i) => h('button', { type: 'button', class: (i % 8 + (i >> 3)) % 2 ? 'dark' : '', 'aria-label': `Row ${(i >> 3) + 1}, square ${i % 8 + 1}`, tabindex: (i % 8 + (i >> 3)) % 2 ? 0 : -1, onclick: () => { if (sel !== null && may.some((m) => m[0] === sel && m[1] === i)) { const m = [sel, i]; sel = null; play(m); } else { sel = may.some((m) => m[0] === i) ? i : null; mark(); } } })); table.append(h('div', { class: 'grid draughts' }, B));
      const mark = () => B.forEach((b, i) => { b.classList.toggle('can', sel === null && may.some((m) => m[0] === i)); b.classList.toggle('sel', sel === i); b.classList.toggle('to', sel !== null && may.some((m) => m[0] === sel && m[1] === i)); });
      return { at: (m) => B[sel === m[0] ? m[1] : m[0]], show(s, moves, old) { may = moves; st = s; sel = s.chain ?? null; if (!moves.length) sel = null; const from = old && old.board.findIndex((v, i) => v !== null && s.board[i] === null && v % 2 === old.turn); B.forEach((b, i) => { const v = s.board[i]; b.classList.remove('fresh'); b.replaceChildren(); if (v !== null) { const d = disc(C[v % 2]); if (v > 1) d.classList.add('king'); b.append(d); if (old && i === s.last && old.board[i] === null && from >= 0) { b.style.setProperty('--fx', `${(from % 8 - i % 8) * 125}%`); b.style.setProperty('--fy', `${((from >> 3) - (i >> 3)) * 125}%`); void b.offsetWidth; b.classList.add('fresh'); } } }); mark(); void st; } };
    },
  },
  ...MORE,
  ...BOARDS3,
  ...BOARDS4,
};
