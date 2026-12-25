// Seven Numbers & Words puzzles: Jumbled Words (Anagram), Sum Cross (Kakuro), Weight Balance (Kakurasu), Stepping Stones (Numbrix), Word Hop (Word Ladder), Number Quilt (KenKen), Dandelion Words (Word Guess).
import { sfx } from '/shared/sounds.js';
import { h, sound, pick, shuffle } from '/shared/fort.js';
import {
  ANAGRAM_WORDS, scrambleWord,
  makeKakuro,
  makeKakurasu,
  makeNumPath,
  makeWordLadder, solveWordLadder, oneDiff,
  makeMathGrid, cageOk,
  BLOOM_WORDS,
} from './makers2.js';

const svg = (s) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;

// ============================================================================
// 22. JUMBLED WORDS (Anagram Scramble)
// ============================================================================
export const anagram = {
  id: 'anagram', cat: 'words', keeps: false,
  name: 'Jumbled Words', blurb: 'Unscramble the wooden letter tiles',
  levels: ['4 letters', '5 letters', '6 letters'],
  icon: svg('<rect x="6" y="18" width="24" height="28" rx="6" fill="#ffd66b" stroke="#8f4f22" stroke-width="2.5" transform="rotate(-8 18 32)"/><rect x="34" y="18" width="24" height="28" rx="6" fill="#7fd8f5" stroke="#2f7fc4" stroke-width="2.5" transform="rotate(8 46 32)"/><text x="18" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="#5a2a0e">A</text><text x="46" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="#1d2350">B</text>'),
  how: 'Tap the shuffled letter tiles in order to spell the mystery word! Solve 5 words to clear the drawer.',
  start(area, { level, win }) {
    const queue = shuffle(ANAGRAM_WORDS[level]).slice(0, 5);
    let idx = 0, word = '', clue = '', pool = [], chosen = [], done = false;
    const loadWord = () => {
      [word, clue] = queue[idx];
      pool = scrambleWord(word).map((ch, i) => ({ ch, id: i, used: false }));
      chosen = [];
    };
    loadWord();
    const box = h('div', { class: 'board word-b' });
    const render = () => {
      const prog = h('div', { class: 'w-meta' }, `Word ${idx + 1} of 5`);
      const clueEl = h('div', { class: 'w-clue' }, `Clue: ${clue}`);
      const slots = h('div', { class: 'w-slots' }, Array.from({ length: word.length }, (_, i) => {
        const tile = chosen[i];
        return h('button', {
          type: 'button', class: `w-slot ${tile ? 'filled' : ''}`,
          onclick: () => { if (!done && tile) { tile.used = false; chosen.splice(i, 1); sfx('undo', { vol: .45 }); render(); } },
        }, tile ? tile.ch : '');
      }));
      const tiles = h('div', { class: 'w-pool' }, pool.map((t) => h('button', {
        type: 'button', class: `w-tile ${t.used ? 'used' : ''}`, disabled: t.used,
        onclick: () => pickTile(t),
      }, t.ch)));
      box.replaceChildren(prog, clueEl, slots, tiles);
    };
    const pickTile = (t) => {
      if (done || t.used) return;
      t.used = true; chosen.push(t);
      sfx('type-key', { rate: .95 + chosen.length * .06, vol: .55 });
      render();
      if (chosen.length === word.length) {
        const guess = chosen.map((x) => x.ch).join('');
        if (guess === word) {
          sound.good();
          if (idx + 1 >= queue.length) {
            done = true; sfx('level-up');
            setTimeout(() => win('Brilliant spelling! You unscrambled all 5 jumbled words.'), 550);
          } else {
            idx++;
            setTimeout(() => { loadWord(); render(); }, 650);
          }
        } else {
          sound.bad();
          setTimeout(() => { pool.forEach((p) => { p.used = false; }); chosen = []; render(); }, 550);
        }
      }
    };
    const onKey = (e) => {
      if (done) return;
      const k = e.key.toUpperCase();
      if (k === 'BACKSPACE' && chosen.length) { chosen.pop().used = false; sfx('undo', { vol: .45 }); render(); return; }
      if (/^[A-Z]$/.test(k)) {
        const t = pool.find((p) => !p.used && p.ch === k);
        if (t) pickTile(t);
      }
    };
    addEventListener('keydown', onKey);
    const keys = h('div', { class: 'keys' },
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done) { pool = shuffle(pool); sfx('shuffle', { vol: .5 }); render(); } } }, 'Shuffle'),
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done) { pool.forEach((p) => { p.used = false; }); chosen = []; sfx('undo', { vol: .45 }); render(); } } }, 'Clear'),
    );
    area.append(box, keys); render();
    return {
      stop: () => removeEventListener('keydown', onKey),
      hint() {
        if (done) return;
        // Keep correct prefix, return wrong tail, then place next correct letter!
        while (chosen.length && chosen.at(-1).ch !== word[chosen.length - 1]) chosen.pop().used = false;
        const need = word[chosen.length];
        const t = pool.find((p) => !p.used && p.ch === need);
        if (t) pickTile(t);
      },
    };
  },
};

// ============================================================================
// 23. SUM CROSS (Kakuro / Mini Cross-Sums)
// ============================================================================
export const kakuro = {
  id: 'kakuro', cat: 'words', keeps: true,
  name: 'Sum Cross', blurb: 'Fill digits so each run adds to its clue',
  levels: ['Small (1–6)', 'Medium (1–9)', 'Big (1–9)'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#5a2a0e"/><path d="M6 6l26 26" stroke="#c9803f" stroke-width="2"/><rect x="32" y="8" width="24" height="24" rx="4" fill="#fff8ea"/><rect x="8" y="32" width="24" height="24" rx="4" fill="#fff8ea"/><rect x="32" y="32" width="24" height="24" rx="4" fill="#fff8ea"/><text x="24" y="18" font-size="10" font-weight="800" fill="#ffd66b">7</text><text x="11" y="29" font-size="10" font-weight="800" fill="#ffd66b">5</text><text x="44" y="26" text-anchor="middle" font-size="15" font-weight="800" fill="#3a2417">4</text><text x="44" y="50" text-anchor="middle" font-size="15" font-weight="800" fill="#3a2417">3</text>'),
  how: 'Put numbers 1 to N in white squares so each across and down run adds up to the triangle clue! No repeated number inside the same run.',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? makeKakuro(level), { w, h: hh, maxDigit } = s;
    let sel = s.white.find((c) => !s.givens[c]) ?? s.white[0], done = false;
    const el = h('div', { class: 'board kakuro-b', style: `grid-template-columns:repeat(${w},1fr)` });
    const note = h('p', { class: 'nudge', role: 'status' });
    const B = new Map();
    for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (s.mask[y][x] === '#') {
        const cl = s.clues[i];
        const cell = h('div', { class: `kblk ${cl ? 'has' : ''}` },
          cl?.across ? h('b', { class: 'ka' }, String(cl.across)) : null,
          cl?.down ? h('b', { class: 'kd' }, String(cl.down)) : null,
        );
        el.append(cell);
      } else {
        const b = h('button', {
          type: 'button', class: `kwht ${s.givens[i] ? 'fix' : ''}`,
          onclick: () => { if (!done && !s.givens[i]) { sel = i; sound.tick(); show(); } },
        });
        B.set(i, b); el.append(b);
      }
    }
    const runStatus = (r) => {
      const vals = r.cells.map((c) => s.g[c]);
      const nonZero = vals.filter(Boolean);
      const dup = new Set(nonZero).size !== nonZero.length;
      const sum = nonZero.reduce((a, b) => a + b, 0);
      const full = nonZero.length === r.cells.length;
      return { dup, sum, full, ok: !dup && full && sum === r.sum, bad: dup || sum > r.sum || (full && sum !== r.sum) };
    };
    const show = () => {
      const badCells = new Set();
      let allOk = true;
      for (const r of s.runs) {
        const st = runStatus(r);
        if (!st.ok) allOk = false;
        if (st.bad) r.cells.forEach((c) => badCells.add(c));
      }
      for (const c of s.white) {
        const b = B.get(c);
        b.textContent = s.g[c] || '';
        b.className = `kwht ${s.givens[c] ? 'fix' : ''} ${c === sel ? 'sel' : ''} ${badCells.has(c) ? 'bad' : ''}`;
      }
      note.textContent = badCells.size ? 'Check for duplicate numbers or a sum that does not match!' : '';
      if (!done && allOk) {
        done = true; sfx('level-up');
        setTimeout(() => win('Every across and down sum adds up cleanly!'), 450);
      }
    };
    const put = (v) => {
      if (done || sel < 0 || s.givens[sel]) return;
      s.g[sel] = v; sfx(v ? 'pop' : 'undo', { vol: .5 }); show(); hold(s);
    };
    const keys = h('div', { class: 'keys' },
      Array.from({ length: maxDigit }, (_, k) => h('button', { type: 'button', style: 'font:400 1.4rem var(--puffy);width:50px;height:50px', onclick: () => put(k + 1) }, String(k + 1))),
      h('button', { type: 'button', style: 'font:400 1.3rem var(--puffy);width:50px;height:50px', onclick: () => put(0), 'aria-label': 'Clear' }, '✕'),
    );
    const onKey = (e) => { if (done) return; const v = +e.key; if (v >= 1 && v <= maxDigit) put(v); else if (e.key === 'Backspace' || e.key === '0') put(0); };
    addEventListener('keydown', onKey);
    area.append(el, note, keys); show();
    return {
      stop: () => removeEventListener('keydown', onKey),
      hint() {
        if (done) return;
        const bad = s.white.filter((c) => s.g[c] !== s.sol[c]);
        if (!bad.length) return;
        sel = bad.find((c) => s.g[c]) ?? pick(bad);
        put(s.sol[sel]);
      },
    };
  },
};

// ============================================================================
// 24. WEIGHT BALANCE (Kakurasu)
// ============================================================================
export const kakurasu = {
  id: 'kakurasu', cat: 'words', keeps: true,
  name: 'Weight Balance', blurb: 'Place pebbles so weighted lines hit targets',
  levels: ['4×4', '5×5', '6×6'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#fff8ea" stroke="#8f4f22" stroke-width="3"/><circle cx="22" cy="22" r="7" fill="#5c74e0"/><circle cx="42" cy="42" r="7" fill="#5c74e0"/><text x="22" y="14" text-anchor="middle" font-size="9" font-weight="800" fill="#8f4f22">1</text><text x="42" y="14" text-anchor="middle" font-size="9" font-weight="800" fill="#8f4f22">2</text><text x="53" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#2fb98a">2</text>'),
  how: 'Top and left numbers are the weights (1, 2, 3…). Tap squares to place pebbles so every row and column adds up to the bold target on the right and bottom!',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? makeKakurasu([4, 5, 6][level]), n = s.n;
    let done = false;
    const el = h('div', { class: 'board kaku-b', style: `grid-template-columns:.6fr repeat(${n},1fr) .75fr` });
    const B = [], rEl = [], cEl = [];
    el.append(h('span'));
    for (let x = 0; x < n; x++) el.append(h('span', { class: 'kwgt' }, String(x + 1)));
    el.append(h('span'));
    for (let y = 0; y < n; y++) {
      el.append(h('span', { class: 'kwgt' }, String(y + 1)));
      for (let x = 0; x < n; x++) {
        const i = y * n + x;
        const b = h('button', {
          type: 'button', class: 'kpeb',
          onclick: () => { if (done) return; s.g[i] = (s.g[i] + 1) % 3; sfx(s.g[i] === 1 ? 'marble' : 'tick', { vol: .5 }); show(); hold(s); },
          oncontextmenu: (e) => { e.preventDefault(); if (done) return; s.g[i] = s.g[i] === 2 ? 0 : 2; sfx('tick', { vol: .4 }); show(); hold(s); },
        });
        B[i] = b; el.append(b);
      }
      const rt = h('span', { class: 'ktarg' }, String(s.rowTargets[y]));
      rEl.push(rt); el.append(rt);
    }
    el.append(h('span'));
    for (let x = 0; x < n; x++) { const ct = h('span', { class: 'ktarg' }, String(s.colTargets[x])); cEl.push(ct); el.append(ct); }
    el.append(h('span'));
    const show = () => {
      B.forEach((b, i) => {
        b.className = `kpeb ${s.g[i] === 1 ? 'on' : s.g[i] === 2 ? 'no' : ''}`;
        b.innerHTML = s.g[i] === 1 ? '<i class="pebble"></i>' : s.g[i] === 2 ? '<span class="dot-x">·</span>' : '';
      });
      let ok = true;
      for (let y = 0; y < n; y++) {
        let sum = 0; for (let x = 0; x < n; x++) if (s.g[y * n + x] === 1) sum += x + 1;
        rEl[y].className = `ktarg ${sum === s.rowTargets[y] ? 'ok' : sum > s.rowTargets[y] ? 'no' : ''}`;
        rEl[y].title = `Current: ${sum} / ${s.rowTargets[y]}`;
        if (sum !== s.rowTargets[y]) ok = false;
      }
      for (let x = 0; x < n; x++) {
        let sum = 0; for (let y = 0; y < n; y++) if (s.g[y * n + x] === 1) sum += y + 1;
        cEl[x].className = `ktarg ${sum === s.colTargets[x] ? 'ok' : sum > s.colTargets[x] ? 'no' : ''}`;
        cEl[x].title = `Current: ${sum} / ${s.colTargets[x]}`;
        if (sum !== s.colTargets[x]) ok = false;
      }
      if (!done && ok) {
        done = true; sfx('level-up');
        setTimeout(() => win('Perfectly balanced! Every single weight hits its mark.'), 450);
      }
    };
    area.append(el); show();
    return {
      hint() {
        if (done) return;
        const bad = s.g.map((_, i) => i).filter((i) => (s.g[i] === 1 ? 1 : 0) !== s.sol[i]);
        if (!bad.length) return;
        const i = bad.find((j) => s.g[j] === 1) ?? pick(bad);
        s.g[i] = s.sol[i] ? 1 : 2; sfx('sparkle', { vol: .5 }); show(); hold(s);
      },
    };
  },
};

// ============================================================================
// 25. STEPPING STONES (Numbrix / Hidato)
// ============================================================================
export const numpath = {
  id: 'numpath', cat: 'words', keeps: true,
  name: 'Stepping Stones', blurb: 'Link 1 to N×N in neighbouring steps',
  levels: ['4×4 (1–16)', '5×5 (1–25)', '6×6 (1–36)'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#74c763"/><circle cx="20" cy="20" r="10" fill="#fff8ea"/><circle cx="44" cy="20" r="10" fill="#ffd66b"/><circle cx="44" cy="44" r="10" fill="#fff8ea"/><text x="20" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#5a2a0e">1</text><text x="44" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#5a2a0e">2</text><text x="44" y="49" text-anchor="middle" font-size="13" font-weight="800" fill="#5a2a0e">3</text>'),
  how: 'Fill every stepping stone with numbers from 1 to N×N so each number sits next door (up, down, left or right) to the next! Tap a number in the tray, then tap a stone (or tap a stone next to your current number!).',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? makeNumPath([4, 5, 6][level]), n = s.n, max = n * n;
    let nextNum = 1, done = false;
    const findNextMissing = () => { for (let v = 1; v <= max; v++) if (!s.g.includes(v)) return v; return 0; };
    nextNum = findNextMissing();
    const info = h('p', { class: 'nudge', role: 'status' });
    const el = h('div', { class: 'board stones-b', style: `grid-template-columns:repeat(${n},1fr)` });
    const B = s.g.map((_, i) => h('button', {
      type: 'button', style: `--i:${i}`,
      onclick: () => tap(i),
    }));
    const orth = (a, b) => Math.abs(a % n - b % n) + Math.abs(Math.floor(a / n) - Math.floor(b / n)) === 1;
    const checkWin = () => {
      if (s.g.includes(0)) return false;
      const pos = Array(max + 1);
      s.g.forEach((v, i) => { pos[v] = i; });
      for (let v = 1; v < max; v++) if (!orth(pos[v], pos[v + 1])) return false;
      return true;
    };
    const show = () => {
      const prevCell = s.g.indexOf(nextNum - 1), afterCell = s.g.indexOf(nextNum + 1);
      B.forEach((b, i) => {
        const v = s.g[i];
        const nearPrev = prevCell >= 0 && orth(i, prevCell);
        const nearNext = afterCell >= 0 && orth(i, afterCell);
        const bad = v > 0 && ((s.g.includes(v - 1) && !orth(i, s.g.indexOf(v - 1))) || (s.g.includes(v + 1) && !orth(i, s.g.indexOf(v + 1))));
        b.className = `stone ${s.given[i] ? 'fix' : ''} ${v ? 'set' : ''} ${!v && (nearPrev || nearNext) ? 'near' : ''} ${bad ? 'bad' : ''}`;
        b.textContent = v || '';
      });
      info.textContent = nextNum ? `Placing: ${nextNum} (tap a stone, or tap a placed number to pick it up)` : 'Check your stepping stones!';
    };
    const tap = (i) => {
      if (done || s.given[i]) return;
      if (s.g[i]) {
        nextNum = s.g[i]; s.g[i] = 0; sfx('undo', { vol: .45 }); show(); hold(s); return;
      }
      if (!nextNum) return;
      s.g[i] = nextNum;
      sfx('piece-place', { rate: .9 + (nextNum % 8) * .04, vol: .55 });
      nextNum = findNextMissing();
      show(); hold(s);
      if (checkWin()) {
        done = true; sfx('level-up');
        setTimeout(() => win(`All ${max} stepping stones linked from 1 to ${max}!`), 500);
      }
    };
    const keys = h('div', { class: 'keys' },
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done) { const cur = nextNum || 1; for (let k = 1; k <= max; k++) { const v = ((cur - 1 + k) % max) + 1; if (!s.g.includes(v)) { nextNum = v; sound.tick(); show(); break; } } } } }, 'Next Missing #'),
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done) { s.g = [...s.given]; nextNum = findNextMissing(); sfx('undo', { vol: .5 }); show(); hold(s); } } }, 'Clear'),
    );
    el.append(...B); area.append(el, info, keys); show();
    return {
      hint() {
        if (done) return;
        const bad = s.g.map((_, i) => i).filter((i) => !s.given[i] && s.g[i] !== s.sol[i]);
        if (!bad.length) return;
        // Pick lowest missing/wrong number
        let bestI = bad[0];
        for (const i of bad) if (s.sol[i] < s.sol[bestI]) bestI = i;
        const want = s.sol[bestI];
        const prevAt = s.g.indexOf(want);
        if (prevAt >= 0 && !s.given[prevAt]) s.g[prevAt] = 0;
        s.g[bestI] = want; nextNum = findNextMissing();
        sfx('sparkle', { vol: .6 }); show(); hold(s);
        if (checkWin()) { done = true; sfx('level-up'); setTimeout(() => win(`All ${max} stepping stones linked from 1 to ${max}!`), 500); }
      },
    };
  },
};

// ============================================================================
// 26. WORD HOP (Word Ladder)
// ============================================================================
export const wordladder = {
  id: 'wordladder', cat: 'words', keeps: false,
  name: 'Word Hop', blurb: 'Change one letter at a time to reach the goal',
  levels: ['3 letters', '4 letters'],
  icon: svg('<rect x="10" y="6" width="44" height="14" rx="5" fill="#ffd66b"/><rect x="10" y="25" width="44" height="14" rx="5" fill="#7fd8f5"/><rect x="10" y="44" width="44" height="14" rx="5" fill="#5fd09a"/><text x="32" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="#5a2a0e">CAT</text><text x="32" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#1d2350">COT</text><text x="32" y="55" text-anchor="middle" font-size="11" font-weight="800" fill="#1d2350">DOG</text>'),
  how: 'Change ONE letter at a time to hop from the top word to the bottom word. Every step must be a real word! Tap a letter slot to pick which letter to swap, then pick a new letter.',
  start(area, { level, win }) {
    const s = makeWordLadder(level), dictSet = new Set(s.dict);
    let chain = [s.start], slot = 0, done = false;
    const box = h('div', { class: 'board ladder-b' });
    const note = h('p', { class: 'nudge', role: 'status' });
    const render = () => {
      const cur = chain.at(-1);
      const history = chain.slice(0, -1).map((w) => h('div', { class: 'lad-word past' }, [...w].map((ch) => h('span', ch))));
      const active = h('div', { class: 'lad-word now' }, [...cur].map((ch, i) => h('button', {
        type: 'button', class: `lad-ch ${i === slot ? 'sel' : ''}`,
        onclick: () => { if (!done) { slot = i; sound.tick(); render(); } },
      }, ch)));
      const goalEl = h('div', { class: 'lad-word goal' }, [...s.goal].map((ch) => h('span', ch)));
      // Offer valid next letters for the chosen slot (plus a few decoys or full alphabet? Showing valid-slot A-Z grid is super clean!)
      const alpha = h('div', { class: 'lad-keys' }, [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((ch) => h('button', {
        type: 'button', class: `lkey ${cur[slot] === ch ? 'same' : ''}`,
        onclick: () => tryLetter(ch),
      }, ch)));
      box.replaceChildren(
        h('div', { class: 'lad-info' }, `Hop from ${s.start} to ${s.goal} (best: ${s.sol.length - 1} hops)`),
        ...history, active,
        h('div', { class: 'lad-arrow' }, '▼'),
        goalEl, alpha,
      );
    };
    const tryLetter = (ch) => {
      if (done) return;
      const cur = chain.at(-1);
      if (ch === cur[slot]) return;
      const cand = cur.slice(0, slot) + ch + cur.slice(slot + 1);
      if (!dictSet.has(cand)) {
        sound.bad(); note.textContent = `${cand} is not in the fort word list — try another letter!`;
        return;
      }
      if (chain.includes(cand)) {
        sound.tick(); note.textContent = `You already visited ${cand}!`; return;
      }
      chain.push(cand); note.textContent = ''; sfx('jump', { rate: 1 + chain.length * .05, vol: .55 });
      render();
      if (cand === s.goal) {
        done = true; sfx('level-up');
        setTimeout(() => win(`Hop, skip, word! ${s.start} to ${s.goal} in ${chain.length - 1} hops.`), 500);
      }
    };
    const onKey = (e) => {
      if (done) return;
      const k = e.key.toUpperCase();
      if (/^[A-Z]$/.test(k)) tryLetter(k);
      else if (e.key === 'ArrowLeft') { slot = (slot + s.start.length - 1) % s.start.length; render(); }
      else if (e.key === 'ArrowRight') { slot = (slot + 1) % s.start.length; render(); }
      else if (e.key === 'Backspace' && chain.length > 1) { chain.pop(); sfx('undo', { vol: .45 }); render(); }
    };
    addEventListener('keydown', onKey);
    const keys = h('div', { class: 'keys' },
      h('button', { type: 'button', class: 'wide', onclick: () => { if (!done && chain.length > 1) { chain.pop(); note.textContent = ''; sfx('undo', { vol: .45 }); render(); } } }, 'Step back'),
    );
    area.append(box, note, keys); render();
    return {
      stop: () => removeEventListener('keydown', onKey),
      hint() {
        if (done) return;
        const cur = chain.at(-1);
        const pathNow = solveWordLadder(s.dict, cur, s.goal);
        if (pathNow && pathNow.length > 1) {
          const next = pathNow[1];
          chain.push(next); note.textContent = `Hint: hopped to ${next}!`; sfx('sparkle', { vol: .6 }); render();
          if (next === s.goal) { done = true; sfx('level-up'); setTimeout(() => win(`Hop, skip, word! ${s.start} to ${s.goal} in ${chain.length - 1} hops.`), 500); }
        } else if (chain.length > 1) {
          chain.pop(); render();
        }
      },
    };
  },
};

// ============================================================================
// 27. NUMBER QUILT (KenKen / Calcudoku)
// ============================================================================
const CAGE_BG = ['#ffe8e5', '#fff4cc', '#ddf7e6', '#dceeff', '#efe4ff', '#ffe9d6'];
export const mathgrid = {
  id: 'mathgrid', cat: 'words', keeps: true,
  name: 'Number Quilt', blurb: 'Hit every cage target using +, − and ×',
  levels: ['4×4 (+ / −)', '4×4 (+ / − / ×)', '5×5 (+ / − / ×)'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#fff4cc" stroke="#5a2a0e" stroke-width="3"/><path d="M6 32h52M32 6v52" stroke="#5a2a0e" stroke-width="3"/><text x="12" y="18" font-size="10" font-weight="800" fill="#dc3f38">5+</text><text x="38" y="18" font-size="10" font-weight="800" fill="#3f9fdc">2−</text><text x="20" y="50" text-anchor="middle" font-size="16" font-weight="800" fill="#5a2a0e">3</text><text x="45" y="50" text-anchor="middle" font-size="16" font-weight="800" fill="#5a2a0e">2</text>'),
  how: 'Put 1 to N once in every row and column. Inside each outlined box, combine the numbers with the corner sign (+, −, or ×) to make the target!',
  start(area, { level, kept, hold, win }) {
    const [n, mul] = [[4, false], [4, true], [5, true]][level];
    const s = kept ?? makeMathGrid(n, mul);
    const cellCage = Array(n * n).fill(-1);
    s.cages.forEach((c, ci) => c.cells.forEach((i) => { cellCage[i] = ci; }));
    let sel = 0, done = false;
    const el = h('div', { class: 'board quilt-b', style: `grid-template-columns:repeat(${n},1fr)` });
    const borderFor = (i) => {
      const x = i % n, y = Math.floor(i / n), ci = cellCage[i], st = [];
      if (y === 0 || cellCage[(y - 1) * n + x] !== ci) st.push('border-top:3px solid #5a2a0e');
      if (y === n - 1 || cellCage[(y + 1) * n + x] !== ci) st.push('border-bottom:3px solid #5a2a0e');
      if (x === 0 || cellCage[y * n + x - 1] !== ci) st.push('border-left:3px solid #5a2a0e');
      if (x === n - 1 || cellCage[y * n + x + 1] !== ci) st.push('border-right:3px solid #5a2a0e');
      return `background:${CAGE_BG[ci % 6]};${st.join(';')}`;
    };
    const B = s.g.map((_, i) => {
      const ci = cellCage[i], cage = s.cages[ci], isAnchor = cage.cells[0] === i;
      return h('button', {
        type: 'button', class: 'mgrid-c', style: `--i:${i};${borderFor(i)}`,
        onclick: () => { if (!done) { sel = i; sound.tick(); show(); } },
      }, isAnchor ? h('small', { class: 'cage-lbl' }, `${cage.target}${cage.op}`) : null, h('b', { class: 'cage-val' }));
    });
    const clash = (i) => {
      const v = s.g[i]; if (!v) return false;
      const x = i % n, y = Math.floor(i / n);
      for (let k = 0; k < n; k++) {
        if (k !== x && s.g[y * n + k] === v) return true;
        if (k !== y && s.g[k * n + x] === v) return true;
      }
      const c = s.cages[cellCage[i]], vals = c.cells.map((j) => s.g[j]);
      if (vals.every(Boolean) && !cageOk(c, vals, true)) return true;
      return false;
    };
    const show = () => {
      B.forEach((b, i) => {
        b.className = `mgrid-c ${i === sel ? 'sel' : ''} ${clash(i) ? 'bad' : ''}`;
        b.lastChild.textContent = s.g[i] || '';
      });
    };
    const put = (v) => {
      if (done || sel < 0) return;
      s.g[sel] = v; (v && clash(sel) ? sound.bad : sound.pop)();
      show(); hold(s);
      if (s.g.every((x, i) => x && !clash(i))) {
        done = true; sfx('level-up');
        setTimeout(() => win('Every cage adds, subtracts and multiplies just right!'), 450);
      }
    };
    const keys = h('div', { class: 'keys' },
      Array.from({ length: n }, (_, k) => h('button', { type: 'button', style: 'font:400 1.5rem var(--puffy)', onclick: () => put(k + 1) }, String(k + 1))),
      h('button', { type: 'button', style: 'font:400 1.3rem var(--puffy)', onclick: () => put(0), 'aria-label': 'Clear' }, '✕'),
    );
    const onKey = (e) => { if (done) return; const v = +e.key; if (v >= 1 && v <= n) put(v); else if (e.key === 'Backspace' || e.key === '0') put(0); };
    addEventListener('keydown', onKey);
    el.append(...B); area.append(el, keys); show();
    return {
      stop: () => removeEventListener('keydown', onKey),
      hint() {
        if (done) return;
        const bad = s.g.map((_, i) => i).filter((i) => s.g[i] !== s.sol[i]);
        if (!bad.length) return;
        sel = bad.find((j) => s.g[j]) ?? pick(bad);
        put(s.sol[sel]);
      },
    };
  },
};

// ============================================================================
// 28. DANDELION WORDS (Word Guess with Drifting Seeds)
// ============================================================================
const dandelionSvg = (left) => {
  const angles = [-135, -90, -45, 0, 45, 90, 135];
  const seeds = angles.map((deg, idx) => {
    const gone = idx >= left;
    const rad = (deg - 90) * Math.PI / 180;
    const x1 = 60 + Math.cos(rad) * 14, y1 = 44 + Math.sin(rad) * 14;
    const x2 = 60 + Math.cos(rad) * 32, y2 = 44 + Math.sin(rad) * 32;
    return `<g opacity="${gone ? 0.14 : 1}" transform="${gone ? `translate(${18 + idx * 4},${-10 - idx * 2})` : ''}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8a6c4e" stroke-width="2"/><circle cx="${x2}" cy="${y2}" r="6" fill="#fffdf6" stroke="#d4c4a8" stroke-width="1.5"/></g>`;
  }).join('');
  return `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg"><path d="M60 92Q56 68 60 46" fill="none" stroke="#46a852" stroke-width="5" stroke-linecap="round"/><path d="M60 76q-16-8-22-2q8 10 22 6zM60 76q16-8 22-2q-8 10-22 6z" fill="#5fd09a"/><circle cx="60" cy="44" r="11" fill="#ffd23a" stroke="#c9801c" stroke-width="2"/>${seeds}</svg>`;
};

export const wordbloom = {
  id: 'wordbloom', cat: 'words', keeps: false,
  name: 'Dandelion Words', blurb: 'Guess the word before the fluff drifts away',
  levels: ['Short words', 'Medium words', 'Long words'],
  icon: svg('<path d="M32 58V30" stroke="#46a852" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="26" r="16" fill="#fffdf6" stroke="#ffd23a" stroke-width="3"/><circle cx="32" cy="26" r="6" fill="#ffd23a"/>'),
  how: 'Pick letters to uncover the mystery word before all 7 dandelion puffs float away! Guess 3 words in a row to win.',
  start(area, { level, win, lose }) {
    const rounds = shuffle(BLOOM_WORDS[level]).slice(0, 3);
    let rIdx = 0, word = '', topic = '', guessed = new Set(), wrong = 0, done = false;
    const maxWrong = 7;
    const loadRound = () => { [word, topic] = rounds[rIdx]; guessed = new Set(); wrong = 0; };
    loadRound();
    const box = h('div', { class: 'board bloom-b' });
    const render = () => {
      const left = maxWrong - wrong;
      const letters = [...word].map((ch) => h('span', { class: `b-slot ${guessed.has(ch) ? 'open' : ''}` }, guessed.has(ch) ? ch : ''));
      const kb = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((ch) => {
        const used = guessed.has(ch), hit = used && word.includes(ch);
        return h('button', {
          type: 'button', class: `lkey ${hit ? 'hit' : used ? 'miss' : ''}`, disabled: used || done,
          onclick: () => guess(ch),
        }, ch);
      });
      box.replaceChildren(
        h('div', { class: 'w-meta' }, `Word ${rIdx + 1} of 3 · Topic: ${topic} · ${left} puffs left`),
        h('div', { class: 'dandelion', svg: dandelionSvg(left) }),
        h('div', { class: 'b-word' }, letters),
        h('div', { class: 'lad-keys' }, kb),
      );
    };
    const guess = (ch) => {
      if (done || guessed.has(ch)) return;
      guessed.add(ch);
      if (word.includes(ch)) {
        sfx('pop', { rate: 1.1, vol: .55 });
        render();
        if ([...word].every((c) => guessed.has(c))) {
          sound.good();
          if (rIdx + 1 >= rounds.length) {
            done = true; sfx('level-up');
            setTimeout(() => win('You saved the dandelion puffs and solved all 3 words!'), 550);
          } else {
            rIdx++;
            setTimeout(() => { loadRound(); render(); }, 750);
          }
        }
      } else {
        wrong++; sfx('whoosh', { rate: 1.3, vol: .4 }); render();
        if (wrong >= maxWrong) {
          done = true;
          setTimeout(() => lose(`All the dandelion puffs drifted away! The word was ${word}.`), 550);
        }
      }
    };
    const onKey = (e) => {
      if (done) return;
      const k = e.key.toUpperCase();
      if (/^[A-Z]$/.test(k)) guess(k);
    };
    addEventListener('keydown', onKey);
    area.append(box); render();
    return {
      stop: () => removeEventListener('keydown', onKey),
      hint() {
        if (done) return;
        const hidden = [...new Set([...word].filter((c) => !guessed.has(c)))];
        if (!hidden.length) return;
        sfx('sparkle', { vol: .55 });
        guess(pick(hidden));
      },
    };
  },
};
