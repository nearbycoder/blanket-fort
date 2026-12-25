// Seven Patterns & Memory puzzles: Paint Quilt (Flood Fill), Secret Colours (Mastermind), Glow Bells (Simon), Odd Trio (Set), Shape Shadows (Tangram), Clockwork Rings, Quilt Mirror.
import { sfx } from '/shared/sounds.js';
import { h, sound, beep, pick, shuffle, clamp } from '/shared/fort.js';
import { sparks } from '/shared/scenery.js';
import { pane, TAU, blob } from './pane.js';
import {
  makeFlood, floodRegion, applyFlood, bestFloodColor,
  isTrio, findTrio, makeTrioDeck,
  TANGRAM_SHAPES, TANGRAM_LEVELS,
  makeSpinLock, solveSpinLockStep,
  makeMirror,
} from './makers2.js';

const svg = (s) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const SWATCH = ['#dc3f38', '#f3ae22', '#2fb98a', '#3f9fdc', '#9a6cf0', '#f2689c'];

// ============================================================================
// 15. PAINT QUILT (Flood Fill)
// ============================================================================
export const flood = {
  id: 'flood', cat: 'patterns', keeps: false,
  name: 'Paint Quilt', blurb: 'Pour paint until the whole quilt matches',
  levels: ['8×8', '10×10', '12×12'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#3f9fdc"/><path d="M6 26h28V6H16a10 10 0 0 0-10 10z" fill="#dc3f38"/><path d="M34 6h14a10 10 0 0 1 10 10v18H34z" fill="#f3ae22"/><path d="M22 34h36v14a10 10 0 0 1-10 10H22z" fill="#2fb98a"/>'),
  how: 'Tap a colour pot to pour paint into the top-left corner. It spreads into matching neighbours! Turn the whole quilt one colour before you run out of pours.',
  start(area, { level, win, lose }) {
    const s = makeFlood([8, 10, 12][level], 6), n = s.n;
    let g = [...s.g], moves = 0, done = false;
    const info = h('p', { class: 'nudge', role: 'status' });
    const el = h('div', { class: 'board flood-b', style: `grid-template-columns:repeat(${n},1fr)` });
    const cells = g.map(() => h('span', { class: 'fcell' }));
    const show = () => {
      const reg = floodRegion(g, n);
      cells.forEach((c, i) => {
        c.style.background = SWATCH[g[i]];
        c.classList.toggle('in', reg.has(i));
      });
      info.textContent = `Pours left: ${s.limit - moves} · ${Math.round((reg.size / (n * n)) * 100)}% painted`;
    };
    const pour = (col) => {
      if (done || col === g[0]) return;
      g = applyFlood(g, n, col); moves++;
      sfx('fill', { rate: .95 + col * .06, vol: .5 }); show();
      if (floodRegion(g, n).size === n * n) {
        done = true; sfx('magic');
        setTimeout(() => win(`One gorgeous quilt in ${moves} pours!`), 450);
      } else if (moves >= s.limit) {
        done = true;
        setTimeout(() => lose('Out of paint pours! Try pouring into the biggest neighbouring patch.'), 450);
      }
    };
    const keys = h('div', { class: 'keys' }, SWATCH.map((col, idx) => h('button', {
      type: 'button', 'aria-label': `Paint colour ${idx + 1}`,
      style: `background:${col};box-shadow:0 5px 0 #5a2a0e88,inset 0 4px 0 #fff5`,
      onclick: () => pour(idx),
    })));
    el.append(...cells); area.append(el, info, keys); show();
    return {
      hint() { if (!done) pour(bestFloodColor(g, n, 6)); },
    };
  },
};

// ============================================================================
// 16. SECRET COLOURS (Mastermind)
// ============================================================================
export const mastermind = {
  id: 'mastermind', cat: 'patterns', keeps: false,
  name: 'Secret Colours', blurb: 'Crack the hidden code with peg clues',
  levels: ['3 pins', '4 pins', '5 pins'],
  icon: svg('<rect x="8" y="8" width="48" height="48" rx="12" fill="#8f4f22"/><circle cx="22" cy="22" r="8" fill="#dc3f38"/><circle cx="42" cy="22" r="8" fill="#ffd23a"/><circle cx="22" cy="42" r="8" fill="#3f9fdc"/><circle cx="42" cy="42" r="8" fill="#2fb98a"/>'),
  how: 'Guess the hidden colour code! Dark pins mean right colour in the right spot. White pins mean right colour in a different spot.',
  start(area, { level, win, lose }) {
    const slots = [3, 4, 5][level], numColors = [5, 6, 6][level], maxRows = [8, 9, 10][level];
    const secret = Array.from({ length: slots }, () => Math.floor(Math.random() * numColors));
    const guesses = []; // { row: [...], exact, near }
    let cur = [], done = false, revealed = new Set();
    const scoreGuess = (g) => {
      let exact = 0, near = 0;
      const sLeft = [], gLeft = [];
      for (let i = 0; i < slots; i++) {
        if (g[i] === secret[i]) exact++;
        else { sLeft.push(secret[i]); gLeft.push(g[i]); }
      }
      for (const c of gLeft) {
        const idx = sLeft.indexOf(c);
        if (idx >= 0) { near++; sLeft.splice(idx, 1); }
      }
      return { exact, near };
    };
    const board = h('div', { class: 'board mm-b' });
    const note = h('p', { class: 'nudge', role: 'status' });
    const render = () => {
      const secretBar = h('div', { class: 'mm-secret' },
        secret.map((c, i) => h('span', {
          class: `mm-pin ${done || revealed.has(i) ? 'open' : ''}`,
          style: done || revealed.has(i) ? `background:${SWATCH[c]}` : '',
        }, done || revealed.has(i) ? '' : '?')),
      );
      const rows = [];
      for (let r = 0; r < maxRows; r++) {
        const past = guesses[r], active = !done && r === guesses.length;
        const vals = past ? past.row : active ? cur : [];
        const pins = Array.from({ length: slots }, (_, i) => h('span', {
          class: `mm-pin ${vals[i] !== undefined ? 'set' : ''}`,
          style: vals[i] !== undefined ? `background:${SWATCH[vals[i]]}` : '',
        }));
        const clues = [];
        if (past) {
          for (let k = 0; k < past.exact; k++) clues.push(h('i', { class: 'peg exact', title: 'Right spot' }));
          for (let k = 0; k < past.near; k++) clues.push(h('i', { class: 'peg near', title: 'Wrong spot' }));
          while (clues.length < slots) clues.push(h('i', { class: 'peg' }));
        } else {
          for (let k = 0; k < slots; k++) clues.push(h('i', { class: 'peg' }));
        }
        rows.push(h('div', { class: `mm-row ${active ? 'now' : ''}` }, h('div', { class: 'mm-pins' }, pins), h('div', { class: 'mm-clues' }, clues)));
      }
      board.replaceChildren(secretBar, ...rows);
      note.textContent = done ? '' : `Guess ${guesses.length + 1} of ${maxRows}`;
    };
    const addPin = (c) => {
      if (done || cur.length >= slots) return;
      cur.push(c); sfx('piece-place', { rate: .9 + c * .07, vol: .55 }); render();
    };
    const submit = () => {
      if (done || cur.length < slots) { sound.tick(); return; }
      const res = scoreGuess(cur);
      guesses.push({ row: [...cur], ...res });
      cur = [];
      if (res.exact === slots) {
        done = true; sfx('unlock'); render();
        setTimeout(() => win(`Code cracked in ${guesses.length} ${guesses.length === 1 ? 'guess' : 'guesses'}!`), 500);
      } else if (guesses.length >= maxRows) {
        done = true; render();
        setTimeout(() => lose('So close! The secret colours are shown at the top.'), 600);
      } else {
        sfx(res.exact ? 'match' : 'tick', { vol: .6 }); render();
      }
    };
    const keys = h('div', { class: 'keys' },
      SWATCH.slice(0, numColors).map((col, idx) => h('button', {
        type: 'button', 'aria-label': `Colour ${idx + 1}`,
        style: `background:${col};box-shadow:0 5px 0 #5a2a0e88,inset 0 4px 0 #fff5`,
        onclick: () => addPin(idx),
      })),
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done && cur.length) { cur.pop(); sfx('undo', { vol: .5 }); render(); } } }, 'Back'),
      h('button', { type: 'button', class: 'wide', style: 'background:#2fb98a;color:#fff', onclick: submit }, 'Check!'),
    );
    area.append(board, note, keys); render();
    return {
      hint() {
        if (done) return;
        const hidden = secret.map((_, i) => i).filter((i) => !revealed.has(i));
        if (!hidden.length) return;
        revealed.add(pick(hidden));
        sfx('sparkle', { vol: .6 }); render();
      },
    };
  },
};

// ============================================================================
// 17. GLOW BELLS (Simon Sequence)
// ============================================================================
const BELL_FREQS = [329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
const BELL_COLS = ['#dc3f38', '#f3ae22', '#2fb98a', '#3f9fdc', '#9a6cf0', '#f2689c'];
export const simon = {
  id: 'simon', cat: 'patterns', keeps: false,
  name: 'Glow Bells', blurb: 'Watch the glowing song, then play it back',
  levels: ['5 notes', '8 notes', '12 notes'],
  icon: svg('<path d="M32 10c-12 0-18 10-18 22v8l-5 6h46l-5-6v-8c0-12-6-22-18-22z" fill="#ffd23a" stroke="#c9801c" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="52" r="6" fill="#e08b18"/><path d="M12 16l-5-4M52 16l5-4" stroke="#fff3dc" stroke-width="4" stroke-linecap="round"/>'),
  how: 'Watch and listen as the colourful bells light up, then tap them back in the exact same order! Each round adds one more note.',
  start(area, { level, win }) {
    const goalLen = [5, 8, 12][level], numBells = level === 2 ? 6 : 4;
    const seq = Array.from({ length: goalLen }, () => Math.floor(Math.random() * numBells));
    let round = 1, step = 0, playing = false, done = false, dead = false, timers = [];
    const note = h('p', { class: 'nudge', role: 'status' });
    const el = h('div', { class: 'board simon-b', style: `grid-template-columns:repeat(${numBells === 6 ? 3 : 2},1fr)` });
    const bells = Array.from({ length: numBells }, (_, i) => h('button', {
      type: 'button', class: 'sbell', 'aria-label': `Bell ${i + 1}`,
      style: `--c:${BELL_COLS[i]}`,
      onclick: () => tap(i),
    }, svg('<path d="M32 12c-10 0-16 8-16 19v7l-4 5h40l-4-5v-7c0-11-6-19-16-19z" fill="currentColor"/><circle cx="32" cy="49" r="5" fill="#fff9"/>')));
    const later = (fn, ms) => { const id = setTimeout(() => { if (!dead) fn(); }, ms); timers.push(id); };
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
    const flash = (i, ms = 360) => {
      bells[i].classList.add('lit');
      beep(BELL_FREQS[i], .24, { type: 'sine', vol: .16 });
      sound.chime(i);
      later(() => bells[i].classList.remove('lit'), ms);
    };
    const playSeq = () => {
      if (dead || done) return;
      clearTimers(); playing = true; step = 0;
      note.textContent = `Watch closely… (${round} of ${goalLen})`;
      for (let k = 0; k < round; k++) {
        later(() => flash(seq[k], 340), 420 + k * 520);
      }
      later(() => { playing = false; note.textContent = `Your turn! Repeat ${round} ${round === 1 ? 'note' : 'notes'}.`; }, 420 + round * 520 + 120);
    };
    const tap = (i) => {
      if (done || playing) return;
      flash(i, 240);
      if (i !== seq[step]) {
        sound.bad(); playing = true;
        note.textContent = 'Oops, different bell! Let’s listen to that tune again.';
        later(playSeq, 900);
        return;
      }
      step++;
      if (step === round) {
        if (round === goalLen) {
          done = true; sfx('level-up'); note.textContent = 'Encore!!';
          later(() => win(`What a musical memory! You played all ${goalLen} notes cleanly.`), 600);
        } else {
          round++; playing = true; note.textContent = 'Lovely! Adding one more bell…';
          later(playSeq, 850);
        }
      }
    };
    el.append(...bells);
    const keys = h('div', { class: 'keys' }, h('button', { type: 'button', class: 'wide', onclick: () => { if (!done && !playing) playSeq(); } }, 'Replay tune'));
    area.append(el, note, keys);
    later(playSeq, 450);
    return {
      stop() { dead = true; clearTimers(); },
      hint() { if (!done && !playing) flash(seq[step], 500); },
    };
  },
};

// ============================================================================
// 18. ODD TRIO (Set Card Game)
// ============================================================================
const TRIO_COLS = ['#dc3f38', '#2fb98a', '#7a5bd6'];
const trioCardSvg = (card) => {
  const [colI, shpI, cntI, fillI = 0] = card;
  const col = TRIO_COLS[colI], n = cntI + 1;
  const fill = fillI === 0 ? col : fillI === 1 ? `url(#st-${colI})` : 'none';
  const shapeAt = (cx) => {
    if (shpI === 0) return `<circle cx="${cx}" cy="32" r="10" fill="${fill}" stroke="${col}" stroke-width="3.5"/>`;
    if (shpI === 1) return `<rect x="${cx - 9}" y="23" width="18" height="18" rx="4" fill="${fill}" stroke="${col}" stroke-width="3.5"/>`;
    return `<polygon points="${cx},20 ${cx + 10},32 ${cx},44 ${cx - 10},32" fill="${fill}" stroke="${col}" stroke-width="3.5" stroke-linejoin="round"/>`;
  };
  const xs = n === 1 ? [45] : n === 2 ? [31, 59] : [19, 45, 71];
  const defs = `<defs><pattern id="st-${colI}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="${col}" stroke-width="2.5"/></pattern></defs>`;
  return `<svg viewBox="0 0 90 64" xmlns="http://www.w3.org/2000/svg">${defs}${xs.map(shapeAt).join('')}</svg>`;
};

export const trio = {
  id: 'trio', cat: 'patterns', keeps: false,
  name: 'Odd Trio', blurb: 'Spot 3 cards all-same or all-different',
  levels: ['Quick (3 trios)', 'Full (6 trios)', 'Tricky (9 trios)'],
  icon: svg('<rect x="4" y="14" width="24" height="36" rx="6" fill="#fff" stroke="#dc3f38" stroke-width="3"/><circle cx="16" cy="32" r="6" fill="#dc3f38"/><rect x="20" y="10" width="24" height="36" rx="6" fill="#fff" stroke="#2fb98a" stroke-width="3"/><rect x="26" y="22" width="12" height="12" rx="2" fill="#2fb98a"/><rect x="36" y="14" width="24" height="36" rx="6" fill="#fff" stroke="#7a5bd6" stroke-width="3"/><polygon points="48,24 55,32 48,40 41,32" fill="#7a5bd6"/>'),
  how: 'Pick 3 cards where EACH feature (colour, shape, count, and fill) is either ALL THE SAME or ALL DIFFERENT across the 3 cards!',
  start(area, { level, win }) {
    const goal = [3, 6, 9][level], dims = level === 0 ? 3 : 4, tableSize = level === 0 ? 9 : 12;
    let deck = makeTrioDeck(dims), table = [], sel = [], found = 0, done = false, hinted = -1;
    const ensurePlayable = () => {
      while (table.length < tableSize && deck.length) table.push(deck.pop());
      let guard = 0;
      while (!findTrio(table) && guard++ < 40) {
        deck = shuffle([...deck, ...table]);
        table = deck.splice(0, tableSize);
      }
    };
    ensurePlayable();
    const note = h('p', { class: 'nudge', role: 'status' });
    const el = h('div', { class: 'board trio-b', style: `grid-template-columns:repeat(3,1fr)` });
    const render = () => {
      el.replaceChildren(...table.map((card, i) => h('button', {
        type: 'button', class: `tcard ${sel.includes(i) ? 'sel' : ''} ${hinted === i ? 'glow' : ''}`,
        svg: trioCardSvg(card),
        onclick: () => tap(i),
      })));
      note.textContent = `Trios found: ${found} of ${goal}`;
    };
    const tap = (i) => {
      if (done) return;
      hinted = -1;
      if (sel.includes(i)) { sel = sel.filter((k) => k !== i); sound.tick(); render(); return; }
      sel.push(i); sfx('flip-card', { vol: .5 });
      if (sel.length < 3) { render(); return; }
      const [a, b, c] = sel;
      if (isTrio(table[a], table[b], table[c])) {
        found++; sfx('match'); sel = [];
        if (found >= goal) {
          done = true; render();
          setTimeout(() => win(`Eagle eyes! You spotted all ${goal} magic trios.`), 500);
          return;
        }
        // Replace matched 3 cards with fresh ones
        const drop = new Set([a, b, c]);
        table = table.filter((_, idx) => !drop.has(idx));
        if (deck.length < 3) deck = makeTrioDeck(dims);
        ensurePlayable();
        render();
      } else {
        sound.bad();
        note.textContent = 'Not quite a trio — check colour, shape, count and fill!';
        render();
        setTimeout(() => { sel = []; render(); }, 550);
      }
    };
    area.append(el, note); render();
    return {
      hint() {
        if (done) return;
        const tri = findTrio(table);
        if (!tri) return;
        hinted = tri.find((idx) => !sel.includes(idx)) ?? tri[0];
        sfx('sparkle', { vol: .5 }); render();
      },
    };
  },
};

// ============================================================================
// 19. SHAPE SHADOWS (Tangram Silhouettes)
// ============================================================================
export const tangram = {
  id: 'tangram', cat: 'patterns', keeps: false,
  name: 'Shape Shadows', blurb: 'Fit colourful tiles into the shadow',
  levels: ['House & Boat', 'Classic 7', 'Animals & Castles'],
  icon: svg('<polygon points="32,8 56,32 8,32" fill="#dc3f38"/><polygon points="12,34 32,34 12,54" fill="#f3ae22"/><polygon points="32,34 32,54 12,54" fill="#3f9fdc"/><polygon points="34,34 54,34 54,54" fill="#2fb98a"/><polygon points="34,34 54,54 34,54" fill="#9a6cf0"/>'),
  how: 'Drag each colourful shape into the shadow picture! Tap Rotate (or double-tap a shape) to turn it 45°. It clicks into place when close.',
  start(area, { level, win }) {
    const puz = pick(TANGRAM_LEVELS[level]);
    const targets = puz.pieces.map(([type, cx, cy, rot, color]) => ({ type, cx, cy, rot, color }));
    const pieces = targets.map((t, i) => ({
      id: i, type: t.type, color: t.color,
      x: 1.2 + (i % 4) * 1.9, y: 8.8 + Math.floor(i / 4) * 1.6,
      rot: ((t.rot + 90 + (i % 3) * 45) % 360),
      home: -1, // index into targets if snapped
    }));
    let order = pieces.map((_, i) => i), sel = 0, dragOn = -1, off = [0, 0], lastTap = 0, done = false;
    const fx = sparks(), title = h('p', { class: 'nudge', role: 'status' }, `Make: ${puz.name}`);
    const rotPt = ([x, y], deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; };
    const worldPts = (type, cx, cy, rot, u, ox, oy) => TANGRAM_SHAPES[type].pts.map((pt) => { const [rx, ry] = rotPt(pt, rot); return [ox + (cx + rx) * u, oy + (cy + ry) * u]; });
    const inPoly = (x, y, pts) => {
      let inside = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [xi, yi] = pts[i], [xj, yj] = pts[j];
        if (((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)) inside = !inside;
      }
      return inside;
    };
    const angleMatch = (a, b, sym) => {
      const d = Math.abs(((a - b) % sym + sym) % sym);
      return d < 12 || Math.abs(d - sym) < 12;
    };
    const trySnap = (p) => {
      const taken = new Set(pieces.filter((q) => q !== p && q.home >= 0).map((q) => q.home));
      for (let ti = 0; ti < targets.length; ti++) {
        if (taken.has(ti)) continue;
        const t = targets[ti];
        if (t.type !== p.type) continue;
        if (Math.hypot(p.x - t.cx, p.y - t.cy) < 0.65 && angleMatch(p.rot, t.rot, TANGRAM_SHAPES[p.type].sym)) {
          p.x = t.cx; p.y = t.cy; p.rot = t.rot; p.home = ti;
          sfx('piece-place', { rate: 1.15 });
          const u = P.w / 8.5, ox = P.w * .03, oy = P.w * .02;
          fx.burst(ox + t.cx * u, oy + t.cy * u, { n: 10, speed: 110 });
          if (pieces.every((q) => q.home >= 0) && !done) {
            done = true; sfx('level-up');
            setTimeout(() => win(`Spot on! You built the ${puz.name}.`), 650);
          }
          return true;
        }
      }
      return false;
    };
    const P = pane(area, '85/116', (c, w, hh, dt) => {
      const u = w / 8.5, ox = w * .03, oy = w * .02;
      c.fillStyle = '#fff8ea'; c.fillRect(0, 0, w, hh);
      // Tray divider
      c.fillStyle = '#f0dcb8'; c.fillRect(0, oy + 7.6 * u, w, hh - (oy + 7.6 * u));
      c.strokeStyle = '#d4b37f'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, oy + 7.6 * u); c.lineTo(w, oy + 7.6 * u); c.stroke();
      // Draw silhouette shadow
      for (const t of targets) {
        const pts = worldPts(t.type, t.cx, t.cy, t.rot, u, ox, oy);
        c.fillStyle = '#5a2a0e38'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
        c.strokeStyle = '#5a2a0e22'; c.lineWidth = 1.5; c.stroke();
      }
      // Draw pieces
      for (const id of order) {
        const p = pieces[id], pts = worldPts(p.type, p.x, p.y, p.rot, u, ox, oy);
        c.save();
        if (p.home < 0) {
          c.fillStyle = '#0002'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x + 3, y + 4) : c.moveTo(x + 3, y + 4))); c.closePath(); c.fill();
        }
        c.fillStyle = p.color; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
        c.strokeStyle = id === sel && !done ? '#fff' : '#3a241766'; c.lineWidth = id === sel && !done ? 4 : 2; c.stroke();
        c.restore();
      }
      fx.draw(c, dt);
    }, {
      down(x, y) {
        if (done) return false;
        const u = P.w / 8.5, ox = P.w * .03, oy = P.w * .02;
        const hit = [...order].reverse().find((id) => {
          const p = pieces[id];
          return p.home < 0 && inPoly(x, y, worldPts(p.type, p.x, p.y, p.rot, u, ox, oy));
        });
        if (hit === undefined) return false;
        const now = performance.now();
        if (hit === sel && now - lastTap < 320) {
          pieces[hit].rot = (pieces[hit].rot + 45) % 360; sfx('tick', { vol: .5 }); trySnap(pieces[hit]); lastTap = 0; return false;
        }
        lastTap = now;
        sel = hit; dragOn = hit;
        order = [...order.filter((k) => k !== hit), hit];
        off = [pieces[hit].x - (x - ox) / u, pieces[hit].y - (y - oy) / u];
        sfx('pop', { vol: .4 });
      },
      move(x, y) {
        if (dragOn < 0) return;
        const u = P.w / 8.5, ox = P.w * .03, oy = P.w * .02;
        pieces[dragOn].x = clamp((x - ox) / u + off[0], .6, 7.9);
        pieces[dragOn].y = clamp((y - oy) / u + off[1], .6, 10.9);
      },
      up() {
        if (dragOn < 0) return;
        const p = pieces[dragOn]; dragOn = -1;
        if (!trySnap(p)) sound.tick();
      },
    });
    const rotate = (d) => {
      if (done || sel < 0 || pieces[sel].home >= 0) return;
      pieces[sel].rot = (pieces[sel].rot + d + 360) % 360;
      sfx('clock-tick', { vol: .55 }); trySnap(pieces[sel]);
    };
    const keys = h('div', { class: 'keys' },
      h('button', { type: 'button', class: 'wide', onclick: () => rotate(-45) }, '↺ Turn Left'),
      h('button', { type: 'button', class: 'wide', onclick: () => rotate(45) }, '↻ Turn Right'),
    );
    area.append(title, keys);
    return {
      stop: P.stop,
      hint() {
        if (done) return;
        const p = pieces.find((q) => q.home < 0);
        if (!p) return;
        const taken = new Set(pieces.filter((q) => q.home >= 0).map((q) => q.home));
        const ti = targets.findIndex((t, idx) => !taken.has(idx) && t.type === p.type);
        if (ti < 0) return;
        p.x = targets[ti].cx; p.y = targets[ti].cy; p.rot = targets[ti].rot;
        trySnap(p);
      },
    };
  },
};

// ============================================================================
// 20. CLOCKWORK RINGS (Concentric Ring Alignment)
// ============================================================================
const RING_COLS = ['#dc3f38', '#f3ae22', '#2fb98a', '#3f9fdc', '#9a6cf0', '#f2689c', '#ff8a3a', '#5bc4d8'];
export const spinlock = {
  id: 'spinlock', cat: 'patterns', keeps: true,
  name: 'Clockwork Rings', blurb: 'Spin the rings so every spoke matches',
  levels: ['3 rings', '4 rings', '5 coupled rings'],
  icon: svg('<circle cx="32" cy="32" r="26" fill="none" stroke="#3f9fdc" stroke-width="8"/><circle cx="32" cy="32" r="16" fill="none" stroke="#f3ae22" stroke-width="8"/><circle cx="32" cy="32" r="6" fill="#dc3f38"/><path d="M32 6v52M6 32h52" stroke="#fff8" stroke-width="2"/>'),
  how: 'Tap left or right on any wooden ring to spin it until every coloured stripe lines up straight from the middle to the edge! On Hard, turning a ring nudges the next inner ring too.',
  start(area, { level, kept, hold, win }) {
    const [rings, spokes, coupled] = [[3, 6, false], [4, 8, false], [5, 8, true]][level];
    const s = kept ?? makeSpinLock(rings, spokes, coupled);
    let moves = 0, done = false, vis = [...s.cur];
    const fx = sparks(), note = h('p', { class: 'nudge', role: 'status' }, coupled ? 'Coupled gears: turning a ring also turns the one inside it!' : 'Line up all the coloured spokes.');
    const turn = (r, d) => {
      if (done) return;
      s.cur[r] = (s.cur[r] + d + spokes) % spokes;
      if (coupled && r + 1 < rings) s.cur[r + 1] = (s.cur[r + 1] + d + spokes) % spokes;
      moves++; sfx('clock-tick', { rate: .9 + r * .07, vol: .6 }); hold(s);
      if (s.cur.every((v) => v === s.cur[0])) {
        done = true; sfx('unlock');
        fx.burst(P.w / 2, P.h / 2, { n: 22, speed: 160 });
        setTimeout(() => win(`Click-clack! Every clockwork spoke aligned in ${moves} turns.`), 650);
      }
    };
    const P = pane(area, 1, (c, w, hh, dt) => {
      c.fillStyle = '#4e342e'; c.fillRect(0, 0, w, hh);
      const cx = w / 2, cy = hh / 2, maxR = w * .45, innerR = w * .11, step = (maxR - innerR) / rings;
      for (let r = 0; r < rings; r++) {
        // Smooth shortest-angle interpolation
        let diff = s.cur[r] - vis[r];
        if (diff > spokes / 2) diff -= spokes;
        if (diff < -spokes / 2) diff += spokes;
        vis[r] = (vis[r] + diff * Math.min(1, dt * 14) + spokes) % spokes;
        const rOut = maxR - r * step, rIn = rOut - step + 2;
        const seg = TAU / spokes, rot = (vis[r] / spokes) * TAU - Math.PI / 2;
        for (let k = 0; k < spokes; k++) {
          c.fillStyle = RING_COLS[k % RING_COLS.length];
          c.beginPath();
          c.arc(cx, cy, rOut, rot + k * seg, rot + (k + 1) * seg);
          c.arc(cx, cy, rIn, rot + (k + 1) * seg, rot + k * seg, true);
          c.closePath(); c.fill();
          c.strokeStyle = '#3a2417aa'; c.lineWidth = 2; c.stroke();
        }
      }
      blob(c, cx, cy, innerR - 2, '#ffd23a');
      c.strokeStyle = '#8f4f22'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, innerR - 2, 0, TAU); c.stroke();
      fx.draw(c, dt);
    }, {
      down(x, y) {
        if (done) return false;
        const cx = P.w / 2, cy = P.h / 2, d = Math.hypot(x - cx, y - cy);
        const maxR = P.w * .45, innerR = P.w * .11, step = (maxR - innerR) / rings;
        if (d < innerR || d > maxR) return false;
        const r = clamp(Math.floor((maxR - d) / step), 0, rings - 1);
        turn(r, x >= cx ? 1 : -1);
      },
    });
    const keys = h('div', { class: 'keys' },
      Array.from({ length: rings }, (_, r) => h('button', { type: 'button', class: 'wide', onclick: () => turn(r, 1) }, `Ring ${r + 1} ↻`)),
    );
    area.append(note, keys);
    return {
      stop: P.stop,
      hint() {
        if (done) return;
        const mv = solveSpinLockStep(rings, spokes, coupled, s.cur);
        if (mv) turn(mv[0], mv[1]);
      },
    };
  },
};

// ============================================================================
// 21. QUILT MIRROR (Symmetry Painting)
// ============================================================================
const MIRROR_COLS = ['#fffdf6', '#dc3f38', '#f3ae22', '#2fb98a', '#3f9fdc'];
export const mirror = {
  id: 'mirror', cat: 'patterns', keeps: true,
  name: 'Quilt Mirror', blurb: 'Reflect the quilt pattern across the mirror',
  levels: ['Left & Right', 'Four-Way (6×6)', 'Big Four-Way (8×8)'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#fff8ea" stroke="#8f4f22" stroke-width="3"/><rect x="11" y="12" width="16" height="16" rx="4" fill="#dc3f38"/><rect x="37" y="12" width="16" height="16" rx="4" fill="#dc3f38"/><rect x="11" y="36" width="16" height="16" rx="4" fill="#3f9fdc"/><rect x="37" y="36" width="16" height="16" rx="4" fill="#3f9fdc"/><path d="M32 6v52" stroke="#f3ae22" stroke-width="4" stroke-dasharray="5 5"/>'),
  how: 'Pick a paint colour and tap squares on the empty side(s) to mirror the locked quilt pattern across the golden dashed line(s)!',
  start(area, { level, kept, hold, win }) {
    const [n, fourWay] = [[6, false], [6, true], [8, true]][level];
    const s = kept ?? makeMirror(n, fourWay);
    let brush = 1, done = false;
    const el = h('div', { class: `board mirror-b ${fourWay ? 'four' : 'two'}`, style: `grid-template-columns:repeat(${n},1fr)` });
    const B = s.g.map((_, i) => h('button', {
      type: 'button', style: `--i:${i}`,
      onclick: () => paint(i),
    }));
    const show = () => {
      B.forEach((b, i) => {
        const x = i % n, y = Math.floor(i / n);
        b.style.background = MIRROR_COLS[s.g[i]];
        b.className = `mircell ${s.fixed[i] ? 'fix' : ''} ${x === n / 2 ? 'ml' : ''} ${fourWay && y === n / 2 ? 'mt' : ''}`;
      });
    };
    const paint = (i) => {
      if (done || s.fixed[i]) return;
      s.g[i] = s.g[i] === brush ? 0 : brush;
      sfx(s.g[i] ? 'stamp' : 'tick', { rate: .95 + brush * .06, vol: .45 });
      show(); hold(s);
      if (s.g.every((v, k) => v === s.sol[k])) {
        done = true; sfx('magic');
        setTimeout(() => win('Mirror, mirror on the quilt — every single stitch matches!'), 450);
      }
    };
    const K = [1, 2, 3, 4, 0].map((c) => h('button', {
      type: 'button', 'aria-pressed': String(c === brush), 'aria-label': c ? `Colour ${c}` : 'Eraser',
      style: `background:${MIRROR_COLS[c]};color:#5a2a0e;font:400 1.2rem var(--puffy)`,
      onclick: () => { brush = c; sound.tick(); K.forEach((k, idx) => k.setAttribute('aria-pressed', String([1, 2, 3, 4, 0][idx] === c))); },
    }, c === 0 ? '✕' : ''));
    el.append(...B); area.append(el, h('div', { class: 'keys' }, K)); show();
    return {
      hint() {
        if (done) return;
        const bad = s.g.map((_, i) => i).filter((i) => !s.fixed[i] && s.g[i] !== s.sol[i]);
        if (!bad.length) return;
        const i = pick(bad);
        s.g[i] = s.sol[i]; sfx('sparkle', { vol: .5 }); show(); hold(s);
        if (s.g.every((v, k) => v === s.sol[k])) { done = true; sfx('magic'); setTimeout(() => win('Mirror, mirror on the quilt — every single stitch matches!'), 450); }
      },
    };
  },
};
