// The four newer boards. Same shape as boards.js. show() may answer with how many milliseconds its little dance takes.
import { sfx } from '/shared/sounds.js';
import { h, calm } from '/shared/fort.js';
import { bunny } from '/shared/art.js';
import { MILLS } from '/shared/table-rules.js';
const svg = (s) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${s}</svg>`, at = (el, x, y) => { el.style.left = `${x}%`; el.style.top = `${y}%`; };
const milling = (s, i) => MILLS.filter((m) => m.includes(i) && m.every((q) => s.board[q] === s.board[i]));
const PLACE = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]], point = (i) => { const r = 3 - (i >> 3), [x, y] = PLACE[i % 8]; return [50 + x * r * 14.2, 50 + y * r * 14.2]; };
const SQUARE = (k) => (k <= 6 ? [0, 6 - k] : k <= 12 ? [k - 6, 0] : k <= 18 ? [6, k - 12] : [24 - k, 6]), mid = ([x, y]) => [(x + .5) / 7 * 100, (y + .5) / 7 * 100];
const PIPS = [[], [4], [2, 6], [2, 4, 6], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]], GLASS = ['#ff6f7d', '#ffc83a', '#5fd0ff', '#7bdc7a', '#c78bff', '#ff9d4a'];

export const MORE = {
  morris: {
    about: 'Get three in a row, and take one of theirs.', ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (s.take ? (mine ? 'A mill! Take one of theirs.' : 'A mill! One of yours is going.') : !mine ? null : s.hand[s.turn] ? `Put one down. ${s.hand[s.turn]} left to place.` : s.board.filter((v) => v === s.turn).length === 3 ? 'Only three left, so hop anywhere!' : 'Slide one along a line.'),
    icon: svg('<rect x="3" y="3" width="58" height="58" rx="9" fill="#e9c48c"/><g fill="none" stroke="#7a4522" stroke-width="2.4"><path d="M10 10h44v44H10zM18 18h28v28H18zM26 26h12v12H26zM32 10v16M32 38v16M10 32h16M38 32h16"/></g><circle cx="10" cy="10" r="6" fill="#dc3f38"/><circle cx="32" cy="10" r="6" fill="#dc3f38"/><circle cx="54" cy="10" r="6" fill="#dc3f38"/><circle cx="46" cy="32" r="6" fill="#3f9fdc"/><circle cx="18" cy="46" r="6" fill="#3f9fdc"/>'),
    make(table, { ink, play }) {
      let sel = null, may = [], st, men = [], took = [0, 0];
      const P = Array.from({ length: 24 }, (_, i) => { const b = h('button', { type: 'button', class: 'dot', 'aria-label': `Dot ${i + 1}`, onclick: () => tap(i) }); at(b, ...point(i)); return b; });
      const line = (r) => `M${50 - r} ${50 - r}h${r * 2}v${r * 2}h${-r * 2}z`, board = h('div', { class: 'morris' }, h('div', { class: 'lines', svg: `<svg viewBox="0 0 100 100"><path d="${line(42.6)}${line(28.4)}${line(14.2)}M50 7.4v28.4M50 64.2v28.4M7.4 50h28.4M64.2 50h28.4" fill="none" stroke="#5c3015" stroke-width="1.5" stroke-linejoin="round"/><path d="${line(42.6)}${line(28.4)}${line(14.2)}M50 7.4v28.4M50 64.2v28.4M7.4 50h28.4M64.2 50h28.4" fill="none" stroke="#fff5" stroke-width=".4" transform="translate(.6 .7)"/></svg>` }), P), trays = [1, 0].map((w) => h('div', { class: `pot t${w}` }));
      table.append(trays[0], board, trays[1]);
      const pairs = () => Array.isArray(may[0]), man = (w, i) => { const e = h('i', { class: 'man', style: `--d:${ink[w]}` }); at(e, ...point(i)); board.append(e); return (men[i] = Object.assign(e, { who: w })); };
      const tap = (i) => { if (!pairs()) return play(i); if (sel !== null && may.some((m) => m[0] === sel && m[1] === i)) { const m = [sel, i]; sel = null; play(m); } else { sel = may.some((m) => m[0] === i) ? i : null; sfx(sel === null ? 'tap' : 'pop', { vol: .5 }); mark(); } };
      const mark = () => { P.forEach((b, i) => { b.classList.toggle('full', st.board[i] !== null); b.classList.toggle('can', may.length > 0 && !st.take && (pairs() ? sel === null && may.some((m) => m[0] === i) : false)); b.classList.toggle('to', pairs() ? sel !== null && may.some((m) => m[0] === sel && m[1] === i) : may.length > 0 && !st.take && st.board[i] === null); }); men.forEach((e, i) => { e?.classList.toggle('sel', sel === i); e?.classList.toggle('snip', !!st.take && may.includes(i)); }); };
      return {
        at: (m) => P[Array.isArray(m) ? (sel === m[0] ? m[1] : m[0]) : m],
        show(s, moves, old) {
          may = moves; st = s; sel = null; const gone = [], come = []; for (let i = 0; i < 24; i++) { const e = men[i]; if (e && s.board[i] !== e.who) gone.push(i); if (s.board[i] !== null && (!e || e.who !== s.board[i])) come.push(i); }
          if (gone.length === 1 && come.length === 1 && men[gone[0]].who === s.board[come[0]]) { const e = men[gone[0]]; men[gone[0]] = null; men[come[0]] = e; at(e, ...point(come[0])); e.classList.remove('slid'); void e.offsetWidth; e.classList.add('slid'); }
          else { for (const i of gone) { const e = men[i]; men[i] = null; e.classList.add('off'); setTimeout(() => e.remove(), 600); if (old) sfx('puzzle', { rate: .8 }); } for (const i of come) man(s.board[i], i); }
          took = [0, 1].map((w) => 9 - s.hand[1 - w] - s.board.filter((v) => v === 1 - w).length); trays.forEach((t, k) => { const w = 1 - k; t.replaceChildren(h('span', Array.from({ length: s.hand[w] }, () => h('i', { style: `--d:${ink[w]}` }))), h('span', { class: 'took' }, Array.from({ length: Math.max(0, Math.min(9, took[w])) }, () => h('i', { style: `--d:${ink[1 - w]}` })))); });
          if (s.take && !old?.take && old) sfx('sparkle'); for (const b of P) b.classList.remove('mill'); if (s.take) for (const m of milling(s, s.last)) for (const i of m) P[i].classList.add('mill'); mark(); return 0;
        },
      };
    },
  },
  mancala: {
    about: 'Scoop, sow and save the most stones.', ink: ['#dc3f38', '#3f9fdc'], wide: true,
    hint: (s, mine) => (s.swept ? null : s.sown?.at(-1) === s.turn * 7 + 6 ? (mine ? 'Last one home. Go again!' : 'Last one home, so another go.') : mine ? 'Scoop up one of your cups.' : null),
    icon: svg('<rect x="2" y="14" width="60" height="36" rx="14" fill="#a8622e"/><g fill="#6b3816"><rect x="5" y="19" width="8" height="26" rx="4"/><rect x="51" y="19" width="8" height="26" rx="4"/><circle cx="20" cy="25" r="5"/><circle cx="32" cy="25" r="5"/><circle cx="44" cy="25" r="5"/><circle cx="20" cy="39" r="5"/><circle cx="32" cy="39" r="5"/><circle cx="44" cy="39" r="5"/></g><g><circle cx="19" cy="24" r="2" fill="#ff6f7d"/><circle cx="22" cy="27" r="2" fill="#5fd0ff"/><circle cx="33" cy="24" r="2" fill="#ffc83a"/><circle cx="44" cy="26" r="2" fill="#7bdc7a"/><circle cx="20" cy="39" r="2" fill="#c78bff"/><circle cx="31" cy="40" r="2" fill="#ff6f7d"/><circle cx="34" cy="37" r="2" fill="#7bdc7a"/><circle cx="45" cy="38" r="2" fill="#5fd0ff"/><circle cx="55" cy="38" r="2" fill="#ffc83a"/><circle cx="55" cy="33" r="2" fill="#ff6f7d"/><circle cx="9" cy="39" r="2" fill="#7bdc7a"/></g>'),
    make(table, { ink, play }) {
      const mids = Array.from({ length: 14 }, (_, i) => (i === 6 ? [93.75, 50] : i === 13 ? [6.25, 50] : i < 6 ? [18.75 + i * 12.5, 74] : [81.25 - (i - 7) * 12.5, 26])), cups = [], tags = []; let run = 0;
      const board = h('div', { class: 'mancala' }, mids.map((m, i) => { const store = i % 7 === 6, w = +(i > 6), e = store ? h('div', { class: 'cup store', style: `--c:${ink[w]}` }) : h('button', { type: 'button', class: 'cup', style: `--c:${ink[w]}`, onclick: () => play(i) }); at(e, ...m); cups.push(e); const t = h('b', { class: `tag ${store ? 'big' : ''}` }); at(t, m[0], store ? 88 : i < 6 ? 94 : 6); tags.push(t); return e; }), tags);
      const stones = Array.from({ length: 48 }, (_, k) => { const e = h('i', { class: 'stone', style: `--d:${GLASS[k * 7 % 6]}` }); e.pit = -1; board.append(e); return e; }); table.append(board);
      const lie = (e, p, n, wait = 0) => { e.pit = p; const store = p % 7 === 6, a = n * 2.4 + p, r = store ? 0 : 1.15 * Math.sqrt(n), x = store ? (n % 3 - 1) * 2.7 + (Math.floor(n / 3) % 2 ? .5 : -.5) : Math.cos(a) * r, y = store ? 11 - Math.floor(n / 3) * 1.65 : Math.sin(a) * r; e.style.transitionDelay = `${wait}ms`; e.style.left = `calc(${mids[p][0]}% + ${x.toFixed(2)}cqw)`; e.style.top = `calc(${mids[p][1]}% + ${y.toFixed(2)}cqw)`; };
      const tell = (b) => b.forEach((v, i) => { if (tags[i].textContent !== String(v)) { tags[i].textContent = v; tags[i].classList.remove('tick'); void tags[i].offsetWidth; tags[i].classList.add('tick'); } cups[i].setAttribute('aria-label', `${v} stones`); });
      return {
        at: (m) => cups[m],
        show(s, moves, old) {
          const my = ++run, gap = calm ? 60 : 170; let ms = 0; const glow = () => { if (my === run) cups.forEach((c, i) => c.classList.toggle('can', moves.includes(i))); };
          if (old && s.sown && old.board[s.last]) {
            const b = [...old.board], hand = stones.filter((e) => e.pit === s.last), later = (f, t) => setTimeout(() => { if (my === run) f(); }, t); b[s.last] = 0; tell(b); sfx('dig', { vol: .5 }); cups.forEach((c) => c.classList.remove('can'));
            hand.forEach((e, k) => { const p = s.sown[k], n = b[p]++, now = [...b]; lie(e, p, n, k * gap); later(() => { tell(now); sfx('marble', { vol: .5, rate: 1 + k * .06 }); }, k * gap + 260); }); ms = hand.length * gap + 320;
            if (s.caught) { const home = old.turn * 7 + 6; later(() => { for (const e of stones) if (s.caught.includes(e.pit)) lie(e, home, b[home]++); for (const i of s.caught) b[i] = 0; tell(b); sfx('coin'); }, ms); ms += 500; }
            if (s.swept) { later(() => { for (const e of stones) if (e.pit % 7 !== 6) { const p = e.pit > 6 ? 13 : 6; b[e.pit]--; lie(e, p, b[p]++, Math.random() * 300); } tell(b); sfx('shuffle'); }, ms + 200); ms += 900; }
            later(() => { tell(s.board); glow(); }, ms);
          } else { let k = 0; s.board.forEach((v, p) => { for (let n = 0; n < v && k < 48; n++) { stones[k].hidden = false; lie(stones[k++], p, n); } }); for (; k < 48; k++) { stones[k].hidden = true; stones[k].pit = -1; } tell(s.board); glow(); }
          return ms;
        },
      };
    },
  },
  flapjacks: {
    about: 'Trap a line of pancakes and flip them over.', ink: ['#f3ae22', '#7a64e0'], names: ['Butter', 'Blueberry'],
    hint: (s, mine) => (s.passed ? (mine ? 'They have nowhere to go. You go again!' : 'You have nowhere to go, so they go again.') : mine ? 'Trap some to flip them.' : null),
    icon: svg('<rect x="3" y="3" width="58" height="58" rx="10" fill="#2f8a72"/><g stroke="#1c5f4e" stroke-width="1.5"><path d="M22 4v56M42 4v56M4 22h56M4 42h56"/></g><g stroke="#a8661c" stroke-width="2"><circle cx="13" cy="13" r="8" fill="#ffc65a"/><circle cx="51" cy="51" r="8" fill="#ffc65a"/></g><g stroke="#3f2f9a" stroke-width="2"><circle cx="32" cy="32" r="8" fill="#8f7cf0"/><circle cx="51" cy="13" r="8" fill="#8f7cf0"/></g><rect x="10" y="10" width="6" height="6" rx="1.5" fill="#fff3b0"/><rect x="48" y="48" width="6" height="6" rx="1.5" fill="#fff3b0"/><g fill="#33257f"><circle cx="30" cy="30" r="2"/><circle cx="35" cy="32" r="2"/><circle cx="31" cy="35.5" r="2"/><circle cx="49" cy="11" r="2"/><circle cx="54" cy="13" r="2"/><circle cx="50" cy="16.5" r="2"/></g>'),
    make(table, { play }) {
      const B = Array.from({ length: 64 }, (_, i) => h('button', { type: 'button', 'aria-label': `Row ${(i >> 3) + 1}, square ${i % 8 + 1}`, onclick: () => play(i) })), count = [0, 1].map((w) => h('b', { class: `stack s${w}` })); table.append(h('div', { class: 'grid flap' }, B), h('div', { class: 'stacks' }, count));
      return {
        at: (m) => B[m],
        show(s, moves, old) {
          let far = 0; B.forEach((b, i) => {
            const v = s.board[i], c = b.firstChild; b.classList.toggle('to', moves.includes(i)); b.classList.toggle('last', !!old && s.last === i); if (v === null) return b.replaceChildren();
            if (!c) b.append(h('span', { class: `cake ${v ? 'berry' : ''} ${old ? 'new' : ''}` }, h('i', { class: 'butter' }), h('i', { class: 'blue' })));
            else if (c.classList.contains('berry') !== !!v) { const d = Math.max(Math.abs(i % 8 - s.last % 8), Math.abs((i >> 3) - (s.last >> 3))); far = Math.max(far, d); c.style.transitionDelay = `${d * 90}ms`; c.classList.remove('new'); c.classList.toggle('berry', !!v); c.animate?.([{ translate: '0 0' }, { translate: '0 -45%' }, { translate: '0 0' }], { duration: 420, delay: d * 90 }); setTimeout(() => sfx('flip-card', { vol: .35, rate: .9 + d * .08 }), d * 90 + 120); }
          });
          count.forEach((c, w) => { c.textContent = s.board.filter((v) => v === w).length; }); return far ? far * 90 + 420 : 0;
        },
      };
    },
  },
  hop: {
    about: 'Roll, hop round the garden and get home to bed.', ink: ['#dc3f38', '#3f9fdc'],
    hint: (s, mine) => (!mine ? null : s.die === null ? (s.again ? 'A six! Roll again.' : 'Tap the dice!') : `A ${['', 'one', 'two', 'three', 'four', 'five', 'six'][s.die]}! Which bunny?`),
    icon: svg('<rect x="3" y="3" width="58" height="58" rx="10" fill="#4fae5e"/><path d="M12 12h40v40H12z" fill="none" stroke="#fff3c4" stroke-width="9" stroke-dasharray="8 2" stroke-linejoin="round"/><g fill="#f28bb2" stroke="#fff" stroke-width="1.5"><circle cx="12" cy="12" r="5"/><circle cx="52" cy="52" r="5"/></g><rect x="23" y="23" width="18" height="18" rx="5" fill="#fff"/><g fill="#1d2350"><circle cx="28" cy="28" r="2"/><circle cx="32" cy="32" r="2"/><circle cx="36" cy="36" r="2"/></g><g fill="#dc3f38"><circle cx="12" cy="42" r="6"/><ellipse cx="9.5" cy="34" rx="2" ry="5"/><ellipse cx="14.5" cy="34" rx="2" ry="5"/></g><g fill="#3f9fdc"><circle cx="52" cy="26" r="6"/><ellipse cx="49.5" cy="18" rx="2" ry="5"/><ellipse cx="54.5" cy="18" rx="2" ry="5"/></g>'),
    make(table, { ink, play }) {
      const bed = (w, i) => (w ? [5.05 - i * .8, 1.12] : [.95 + i * .8, 4.88]), home = (w, i) => (w ? [5.05 - i * .8, 2.1] : [.95 + i * .8, 3.9]), where = (w, i, p) => mid(p < 0 ? bed(w, i) : p > 23 ? home(w, i) : SQUARE((p + w * 12) % 24));
      const cells = Array.from({ length: 24 }, (_, k) => { const e = h('i', { class: `slab ${k % 6 ? '' : 'pillow'} ${k % 12 ? '' : 'gate'}`, style: `--k:${k};${k % 12 ? '' : `--c:${ink[k / 12]}`}` }); at(e, ...mid(SQUARE(k))); return e; });
      const die = h('button', { class: 'die', type: 'button', 'aria-label': 'Roll the dice', onclick: () => play('roll') }, Array.from({ length: 9 }, () => h('i'))), rooms = [0, 1].flatMap((w) => [h('div', { class: `room bed b${w}`, style: `--c:${ink[w]}` }, 'bed'), h('div', { class: `room home b${w}`, style: `--c:${ink[w]}` }, 'home')]);
      const buns = [0, 1].map((w) => [0, 1, 2].map((i) => { const e = h('button', { class: 'bun', type: 'button', 'aria-label': `Bunny ${i + 1}`, style: `--c:${ink[w]}`, svg: bunny({ fluff: ink[w], ears: ['up', 'flop', 'one'][i], wears: ['', 'bow', 'scarf'][i] === 'scarf' && !w ? 'star' : ['', 'bow', 'scarf'][i] }), onclick: () => play(i) }); e.p = -1; return e; }));
      table.append(h('div', { class: 'hop' }, cells, rooms, die, buns)); const pips = (n) => [...die.children].forEach((e, i) => e.classList.toggle('on', PIPS[n].includes(i))); pips(6);
      // bunnies on the same square shuffle up
      const settle = (s) => [0, 1].forEach((w) => buns[w].forEach((e, i) => { const p = s.board[w][i]; e.p = p; let [x, y] = where(w, i, p); if (p >= 0 && p < 24) { const k = (p + w * 12) % 24, l = [0, 1].flatMap((v) => s.board[v].flatMap((q, j) => (q >= 0 && q < 24 && (q + v * 12) % 24 === k ? [`${v}${j}`] : []))), n = l.indexOf(`${w}${i}`); x += (n - (l.length - 1) / 2) * 5; y += (n % 2) * 3; e.style.zIndex = 3 + n; } else e.style.zIndex = 3; at(e, x, y); e.classList.toggle('snooze', p < 0); e.classList.toggle('safe', p > 23); }));
      return {
        at: (m) => (m === 'roll' ? die : buns[0][m]),
        show(s, moves, old) {
          let ms = 0; const glow = () => { die.classList.toggle('can', moves[0] === 'roll'); buns.forEach((l, w) => l.forEach((e, i) => e.classList.toggle('can', w === s.turn && moves.includes(i)))); };
          die.classList.remove('can'); for (const e of buns.flat()) e.classList.remove('can');
          if (old && s.die !== null && old.die === null) { sfx('dice'); ms = calm ? 200 : 620; die.animate?.([{ transform: 'none' }, { transform: 'translateY(-60%) rotate(200deg) scale(1.2)' }, { transform: 'translateY(8%) rotate(400deg) scale(.94)' }, { transform: 'rotate(360deg)' }], { duration: ms, easing: 'ease-in-out' }); for (let k = 0; k < 6; k++) setTimeout(() => pips(1 + (k * 5 + s.die) % 6), k * ms / 7); setTimeout(() => { pips(s.die); glow(); }, ms); return ms + 60; }
          if (s.die !== null) pips(s.die);
          if (old && old.die !== null && s.die === null) {
            const w = old.turn, i = s.last, e = buns[w][i], from = old.board[w][i], to = s.board[w][i], path = [where(w, i, from)]; for (let p = from + 1; p <= to; p++) path.push(where(w, i, p)); const each = calm ? 60 : 210; ms = (path.length - 1) * each; e.style.zIndex = 9; e.classList.remove('snooze');
            const F = path.flatMap(([x, y], k) => { const n = path[k + 1], o = k / (path.length - 1); return n ? [{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%,-62%) scale(1.12,.86)', offset: o }, { left: `${(x + n[0]) / 2}%`, top: `${(y + n[1]) / 2}%`, transform: 'translate(-50%,-105%) scale(.94,1.1)', offset: o + .5 / (path.length - 1) }] : [{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%,-62%)', offset: 1 }]; }); e.animate?.(F, { duration: ms }); for (let k = 0; k < path.length - 1; k++) setTimeout(() => sfx('jump', { vol: .3, rate: 1 + k * .07 }), k * each);
            setTimeout(() => { if (s.bumped?.length) sfx('boing'); else if (to === 24) sfx('level-up'); else if (((to + w * 12) % 24) % 6 === 0) sfx('squish', { vol: .5 }); settle(s); glow(); }, ms); return ms + (s.bumped?.length ? 520 : 80);
          }
          settle(s); glow(); return 0;
        },
      };
    },
  },
};
