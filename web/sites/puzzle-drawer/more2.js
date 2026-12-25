// Seven Grid & Logic puzzles: Sun & Moon, Tents & Trees, Bigger & Smaller, Mosaic Fill, Latin Quilt, Starry Meadow, Island Bridges.
import { sfx } from '/shared/sounds.js';
import { h, sound, pick, clamp } from '/shared/fort.js';
import { sparks } from '/shared/scenery.js';
import { pane, blob, path } from './pane.js';
import {
  makeSunMoon, checkSunMoon,
  makeTents, matchTentsTrees,
  makeFutoshiki,
  makeMosaic, mosaicCount,
  makeQuilt,
  makeStarBattle,
  makeBridges, bridgesCross,
} from './makers2.js';

const svg = (s) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const SUN_SVG = svg('<circle cx="32" cy="32" r="15" fill="#ffd23a" stroke="#e08b18" stroke-width="3"/><g stroke="#f3ae22" stroke-width="4" stroke-linecap="round"><path d="M32 6v7M32 51v7M6 32h7M51 32h7M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5"/></g><circle cx="27" cy="30" r="2.2" fill="#5a2a0e"/><circle cx="37" cy="30" r="2.2" fill="#5a2a0e"/><path d="M28 36q4 4 8 0" fill="none" stroke="#5a2a0e" stroke-width="2.2" stroke-linecap="round"/>');
const MOON_SVG = svg('<path d="M40 10a22 22 0 1 0 14 36A18 18 0 0 1 40 10z" fill="#7aa6ff" stroke="#3c5ab8" stroke-width="3" stroke-linejoin="round"/><circle cx="28" cy="30" r="2.2" fill="#1d2350"/><path d="M26 37q5 3 9 0" fill="none" stroke="#1d2350" stroke-width="2.2" stroke-linecap="round"/><circle cx="48" cy="18" r="3" fill="#ffd66b"/>');
const TREE_SVG = svg('<path d="M32 6l18 24H14z" fill="#46a852"/><path d="M32 18l21 26H11z" fill="#2f8f5a"/><rect x="27" y="44" width="10" height="14" rx="2" fill="#8a5a34"/>');
const TENT_SVG = svg('<path d="M8 52L32 14l24 38z" fill="#ff8f4a" stroke="#a8441c" stroke-width="3" stroke-linejoin="round"/><path d="M32 14l-9 38h18z" fill="#ffd23a"/><path d="M27 52l5-16 5 16z" fill="#5a2a0e"/>');
const STAR_SVG = svg('<path d="M32 6l7.5 17.5 18.5 1.8-14 12.2 4.2 18.5L32 46l-16.2 10 4.2-18.5-14-12.2 18.5-1.8z" fill="#ffd23a" stroke="#c9801c" stroke-width="3" stroke-linejoin="round"/>');

// ============================================================================
// 1. SUN & MOON (Binary Grid / Takuzu)
// ============================================================================
export const sunmoon = {
  id: 'sunmoon', cat: 'logic', keeps: true,
  name: 'Sun & Moon', blurb: 'Balance the sky, no three alike',
  levels: ['4×4', '6×6', '8×8'],
  icon: svg('<circle cx="21" cy="22" r="12" fill="#ffd23a"/><g stroke="#f3ae22" stroke-width="3" stroke-linecap="round"><path d="M21 5v4M21 35v4M4 22h4M34 22h4"/></g><path d="M47 22a16 16 0 1 0 10 27A13 13 0 0 1 47 22z" fill="#6d92f5"/>'),
  how: 'Tap a square to place a Sun or a Moon. Every row and column needs the same number of each, never three in a row, and no two rows or columns the same.',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? makeSunMoon([4, 6, 8][level]), n = s.n;
    let done = false;
    const note = h('p', { class: 'nudge', role: 'status' });
    const el = h('div', { class: 'board pgrid', style: `grid-template-columns:repeat(${n},1fr)` });
    const B = s.g.map((_, i) => h('button', {
      type: 'button', style: `--i:${i}`, 'aria-label': `Square ${i + 1}`,
      onclick: () => {
        if (done || s.given[i] !== null) return;
        s.g[i] = s.g[i] === null ? 1 : s.g[i] === 1 ? 0 : null;
        sfx(s.g[i] === null ? 'undo' : 'pop', { rate: s.g[i] === 1 ? 1.15 : .9, vol: .6 });
        show(); hold(s);
        if (!s.g.includes(null) && checkSunMoon(s.g, n)) {
          done = true; sfx('magic');
          setTimeout(() => win('Day and night are perfectly balanced.'), 550);
        }
      },
    }));
    const hasTriple = (i) => {
      const v = s.g[i]; if (v === null) return false;
      const x = i % n, y = Math.floor(i / n);
      for (let dx = -2; dx <= 0; dx++) if (x + dx >= 0 && x + dx + 2 < n && s.g[y * n + x + dx] === v && s.g[y * n + x + dx + 1] === v && s.g[y * n + x + dx + 2] === v) return true;
      for (let dy = -2; dy <= 0; dy++) if (y + dy >= 0 && y + dy + 2 < n && s.g[(y + dy) * n + x] === v && s.g[(y + dy + 1) * n + x] === v && s.g[(y + dy + 2) * n + x] === v) return true;
      return false;
    };
    const show = () => {
      let triples = false, over = false, dup = false;
      const half = n / 2, rKeys = new Map(), cKeys = new Map();
      for (let y = 0; y < n; y++) {
        let a = 0, b = 0, k = '';
        for (let x = 0; x < n; x++) { const v = s.g[y * n + x]; if (v === 1) a++; else if (v === 0) b++; k += v ?? '.'; }
        if (a > half || b > half) over = true;
        if (!k.includes('.')) { if (rKeys.has(k)) dup = true; rKeys.set(k, y); }
      }
      for (let x = 0; x < n; x++) {
        let a = 0, b = 0, k = '';
        for (let y = 0; y < n; y++) { const v = s.g[y * n + x]; if (v === 1) a++; else if (v === 0) b++; k += v ?? '.'; }
        if (a > half || b > half) over = true;
        if (!k.includes('.')) { if (cKeys.has(k)) dup = true; cKeys.set(k, x); }
      }
      B.forEach((b, i) => {
        const v = s.g[i], bad = hasTriple(i);
        if (bad) triples = true;
        b.className = `${s.given[i] !== null ? 'fix' : ''} ${bad ? 'bad' : ''} ${v === 1 ? 'sun' : v === 0 ? 'moon' : ''}`;
        if (b.dataset.v !== String(v)) { b.dataset.v = String(v); b.innerHTML = v === 1 ? SUN_SVG : v === 0 ? MOON_SVG : ''; }
        b.setAttribute('aria-label', `Row ${Math.floor(i / n) + 1}, column ${i % n + 1}: ${v === 1 ? 'sun' : v === 0 ? 'moon' : 'empty'}`);
      });
      note.textContent = triples ? 'Three the same in a row!' : over ? `Only ${half} suns and ${half} moons per line.` : dup ? 'Two lines are identical!' : '';
    };
    el.append(...B); area.append(el, note); show();
    return {
      hint() {
        if (done) return;
        const bad = s.g.map((_, i) => i).filter((i) => s.g[i] !== s.sol[i]);
        if (!bad.length) return;
        const i = bad.find((j) => s.g[j] !== null) ?? pick(bad);
        s.g[i] = s.sol[i]; sfx('sparkle', { vol: .6 }); show(); hold(s);
        if (!s.g.includes(null) && checkSunMoon(s.g, n)) { done = true; sfx('magic'); setTimeout(() => win('Day and night are perfectly balanced.'), 550); }
      },
    };
  },
};

// ============================================================================
// 2. TENTS & TREES
// ============================================================================
export const tents = {
  id: 'tents', cat: 'logic', keeps: true,
  name: 'Tents & Trees', blurb: 'Pitch one tent beside each tree',
  levels: ['5×5', '6×6', '7×7'],
  icon: svg('<path d="M18 10l12 18H6z" fill="#46a852"/><path d="M18 19l14 20H4z" fill="#2f8f5a"/><rect x="15" y="39" width="6" height="11" fill="#8a5a34"/><path d="M28 52l16-28 16 28z" fill="#ff8f4a" stroke="#a8441c" stroke-width="2.5"/><path d="M44 24l-6 28h12z" fill="#ffd23a"/>'),
  how: 'Pitch a cosy tent next to every tree (up, down, left or right). No two tents may touch, not even at a corner. Edge numbers count tents in that line.',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? makeTents([5, 6, 7][level]), n = s.n, treeSet = new Set(s.trees);
    let done = false;
    const note = h('p', { class: 'nudge', role: 'status' });
    const el = h('div', { class: 'board tents-b', style: `grid-template-columns:repeat(${n},1fr) .65fr` });
    const cell = [], rTag = [], cTag = [];
    const check = () => {
      const placed = [];
      s.g.forEach((v, i) => { if (v === 1) placed.push(i); });
      let touchBad = false;
      const pSet = new Set(placed);
      const isBad = (i) => {
        if (s.g[i] !== 1) return false;
        const x = i % n, y = Math.floor(i / n);
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < n && ny < n && pSet.has(ny * n + nx)) return true;
        }
        return false;
      };
      cell.forEach((b, i) => {
        if (treeSet.has(i)) return;
        const v = s.g[i], bad = isBad(i);
        if (bad) touchBad = true;
        b.className = `meadow ${v === 1 ? 'tent' : v === 2 ? 'grass' : ''} ${bad ? 'bad' : ''}`;
        if (b.dataset.v !== String(v)) { b.dataset.v = String(v); b.innerHTML = v === 1 ? TENT_SVG : v === 2 ? '<span class="dot-x">·</span>' : ''; }
      });
      let countsOk = true;
      for (let y = 0; y < n; y++) {
        let cnt = 0; for (let x = 0; x < n; x++) if (s.g[y * n + x] === 1) cnt++;
        rTag[y].className = `edge-n ${cnt === s.rowClues[y] ? 'ok' : cnt > s.rowClues[y] ? 'no' : ''}`;
        if (cnt !== s.rowClues[y]) countsOk = false;
      }
      for (let x = 0; x < n; x++) {
        let cnt = 0; for (let y = 0; y < n; y++) if (s.g[y * n + x] === 1) cnt++;
        cTag[x].className = `edge-n ${cnt === s.colClues[x] ? 'ok' : cnt > s.colClues[x] ? 'no' : ''}`;
        if (cnt !== s.colClues[x]) countsOk = false;
      }
      note.textContent = touchBad ? 'Oops, two tents are touching!' : countsOk && placed.length === s.trees.length && !matchTentsTrees(n, placed, s.trees) ? 'Every tree needs its own tent next door.' : '';
      hold(s);
      if (!done && !touchBad && countsOk && matchTentsTrees(n, placed, s.trees)) {
        done = true; sfx('level-up');
        setTimeout(() => win(`All ${s.trees.length} tents are pitched and cosy.`), 550);
      }
    };
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const i = y * n + x;
        const b = treeSet.has(i)
          ? h('button', { type: 'button', class: 'meadow fix', disabled: true, svg: TREE_SVG, 'aria-label': 'Tree' })
          : h('button', {
              type: 'button', class: 'meadow', style: `--i:${i}`,
              onclick: () => { if (done) return; s.g[i] = (s.g[i] + 1) % 3; sfx(s.g[i] === 1 ? 'piece-place' : 'tick', { vol: .6 }); check(); },
              oncontextmenu: (e) => { e.preventDefault(); if (done) return; s.g[i] = s.g[i] === 2 ? 0 : 2; sfx('tick', { vol: .5 }); check(); },
            });
        cell[i] = b; el.append(b);
      }
      const rt = h('span', { class: 'edge-n' }, String(s.rowClues[y]));
      rTag.push(rt); el.append(rt);
    }
    for (let x = 0; x < n; x++) { const ct = h('span', { class: 'edge-n' }, String(s.colClues[x])); cTag.push(ct); el.append(ct); }
    el.append(h('span'));
    area.append(el, note); check();
    return {
      hint() {
        if (done) return;
        const want = new Set(s.tents);
        const wrong = s.g.findIndex((v, i) => !treeSet.has(i) && v === 1 && !want.has(i));
        if (wrong >= 0) { s.g[wrong] = 2; sfx('undo', { vol: .5 }); check(); return; }
        const miss = s.tents.find((i) => s.g[i] !== 1);
        if (miss !== undefined) { s.g[miss] = 1; sfx('sparkle', { vol: .6 }); check(); }
      },
    };
  },
};

// ============================================================================
// 3. BIGGER & SMALLER (Futoshiki)
// ============================================================================
export const futoshiki = {
  id: 'futoshiki', cat: 'logic', keeps: true,
  name: 'Bigger & Smaller', blurb: 'Follow every hungry alligator sign',
  levels: ['4×4', '5×5', '6×6'],
  icon: svg('<rect x="5" y="14" width="22" height="36" rx="7" fill="#ffd66b"/><rect x="37" y="14" width="22" height="36" rx="7" fill="#7fd8f5"/><path d="M29 24l6 8-6 8" fill="none" stroke="#dc3f38" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text x="16" y="38" text-anchor="middle" font-size="18" font-family="sans-serif" font-weight="800" fill="#5a2a0e">3</text><text x="48" y="38" text-anchor="middle" font-size="18" font-family="sans-serif" font-weight="800" fill="#1d2350">1</text>'),
  how: 'Put 1 to N once in each row and column. Obey every < and > sign between neighbours! Tap a square, then tap a number.',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? makeFutoshiki([4, 5, 6][level]), n = s.n;
    let sel = s.g.findIndex((_, i) => !s.given[i]), done = false;
    const signMap = new Map();
    for (const [a, b] of s.signs) {
      const lo = Math.min(a, b), hi = Math.max(a, b);
      const horiz = hi - lo === 1;
      signMap.set(`${lo}-${hi}`, horiz ? (a < b ? '<' : '>') : (a < b ? '∧' : '∨'));
    }
    const cols = Array.from({ length: 2 * n - 1 }, (_, k) => (k % 2 ? '18px' : '1fr')).join(' ');
    const el = h('div', { class: 'board futo', style: `grid-template-columns:${cols}` });
    const B = Array(n * n), signEls = [];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const i = y * n + x;
        const b = h('button', {
          type: 'button', style: `--i:${i}`,
          onclick: () => { if (!s.given[i] && !done) { sel = i; sound.tick(); show(); } },
        });
        B[i] = b; el.append(b);
        if (x + 1 < n) {
          const k = `${i}-${i + 1}`, sym = signMap.get(k) ?? '';
          const sp = h('span', { class: 'fsign' }, sym);
          if (sym) signEls.push([sp, i, i + 1, sym]);
          el.append(sp);
        }
      }
      if (y + 1 < n) {
        for (let x = 0; x < n; x++) {
          const i = y * n + x, k = `${i}-${i + n}`, sym = signMap.get(k) ?? '';
          const sp = h('span', { class: 'fsign v' }, sym);
          if (sym) signEls.push([sp, i, i + n, sym]);
          el.append(sp);
          if (x + 1 < n) el.append(h('span'));
        }
      }
    }
    const badCell = (i) => {
      const v = s.g[i]; if (!v) return false;
      const x = i % n, y = Math.floor(i / n);
      for (let k = 0; k < n; k++) {
        if (k !== x && s.g[y * n + k] === v) return true;
        if (k !== y && s.g[k * n + x] === v) return true;
      }
      return s.signs.some(([a, b]) => (a === i || b === i) && s.g[a] && s.g[b] && !(s.g[a] < s.g[b]));
    };
    const show = () => {
      B.forEach((b, i) => {
        b.textContent = s.g[i] || '';
        b.className = `${s.given[i] ? 'fix' : ''} ${i === sel ? 'sel' : ''} ${badCell(i) ? 'bad' : ''}`;
      });
      signEls.forEach(([sp, a, b, sym]) => {
        const va = s.g[a], vb = s.g[b];
        const ok = va && vb && ((sym === '<' || sym === '∧') ? va < vb : va > vb);
        const no = va && vb && !ok;
        sp.className = `fsign ${sym === '∧' || sym === '∨' ? 'v' : ''} ${ok ? 'ok' : no ? 'no' : ''}`;
      });
    };
    const put = (v) => {
      if (done || sel < 0 || s.given[sel]) return;
      s.g[sel] = v;
      (v && badCell(sel) ? sound.bad : sound.pop)();
      show(); hold(s);
      if (s.g.every((x, i) => x && !badCell(i))) {
        done = true; sfx('level-up');
        setTimeout(() => win('Every number is in order and every sign is happy.'), 450);
      }
    };
    const keys = h('div', { class: 'keys' },
      Array.from({ length: n }, (_, k) => h('button', { type: 'button', onclick: () => put(k + 1), style: 'font:400 1.6rem var(--puffy)' }, String(k + 1))),
      h('button', { type: 'button', onclick: () => put(0), 'aria-label': 'Clear', style: 'font:400 1.4rem var(--puffy)' }, '✕'),
    );
    const onKey = (e) => {
      if (done) return;
      const v = +e.key;
      if (v >= 1 && v <= n) put(v);
      else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') put(0);
    };
    addEventListener('keydown', onKey);
    area.append(el, keys); show();
    return {
      stop: () => removeEventListener('keydown', onKey),
      hint() {
        if (done) return;
        const bad = s.g.map((_, i) => i).filter((i) => s.g[i] !== s.sol[i]);
        if (!bad.length) return;
        const i = bad.find((j) => s.g[j]) ?? pick(bad);
        sel = i; put(s.sol[i]);
      },
    };
  },
};

// ============================================================================
// 4. MOSAIC FILL (Fill-a-Pix)
// ============================================================================
export const mosaic = {
  id: 'mosaic', cat: 'logic', keeps: true,
  name: 'Mosaic Fill', blurb: 'Numbers count their painted neighbours',
  levels: ['5×5', '6×6', '7×7'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#fff8ea" stroke="#8f4f22" stroke-width="3"/><g fill="#3f9fdc"><rect x="10" y="10" width="14" height="14" rx="3"/><rect x="25" y="10" width="14" height="14" rx="3"/><rect x="25" y="25" width="14" height="14" rx="3"/><rect x="40" y="25" width="14" height="14" rx="3"/><rect x="25" y="40" width="14" height="14" rx="3"/></g><text x="32" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">5</text>'),
  how: 'Each number tells how many squares in its 3×3 neighbourhood (including itself!) should be painted. Tap to paint or mark blank.',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? makeMosaic([5, 6, 7][level]), n = s.n;
    let done = false;
    const el = h('div', { class: 'board mosaic', style: `grid-template-columns:repeat(${n},1fr)` });
    const B = s.g.map((_, i) => h('button', {
      type: 'button', style: `--i:${i}`,
      onclick: () => { if (done) return; s.g[i] = (s.g[i] + 1) % 3; sfx(s.g[i] === 1 ? 'stamp' : 'tick', { vol: .45 }); show(); check(); },
      oncontextmenu: (e) => { e.preventDefault(); if (done) return; s.g[i] = s.g[i] === 2 ? 0 : 2; sfx('tick', { vol: .45 }); show(); check(); },
    }));
    const show = () => {
      B.forEach((b, i) => {
        const clue = s.clues[i], cnt = clue !== null ? mosaicCount(s.g, n, i) : -1;
        const ok = clue !== null && cnt === clue, over = clue !== null && cnt > clue;
        b.className = `mcell ${s.g[i] === 1 ? 'on' : s.g[i] === 2 ? 'no' : ''} ${ok ? 'ok' : over ? 'over' : ''}`;
        b.textContent = clue !== null ? String(clue) : s.g[i] === 2 ? '·' : '';
      });
    };
    const check = () => {
      hold(s);
      if (done) return;
      const won = s.clues.every((c, i) => c === null || mosaicCount(s.g, n, i) === c);
      if (won) { done = true; sfx('magic'); setTimeout(() => win('A sparkling tiled mosaic, every clue satisfied.'), 500); }
    };
    el.append(...B); area.append(el); show();
    return {
      hint() {
        if (done) return;
        const bad = s.g.map((_, i) => i).filter((i) => (s.g[i] === 1 ? 1 : 0) !== s.sol[i]);
        if (!bad.length) return;
        const i = bad.find((j) => s.g[j] === 1) ?? pick(bad);
        s.g[i] = s.sol[i] ? 1 : 2;
        sfx('sparkle', { vol: .5 }); show(); check();
      },
    };
  },
};

// ============================================================================
// 5. LATIN QUILT (Irregular Jigsaw Sudoku)
// ============================================================================
const PATCH_BG = ['#ffe2e2', '#fff1c9', '#d8f5e5', '#d9eeff', '#ece2ff', '#ffe4d0'];
const PATCH_DOT = ['#dc3f38', '#f3ae22', '#2fb98a', '#3f9fdc', '#7a5bd6', '#ff8a3a'];
export const quilt = {
  id: 'quilt', cat: 'logic', keeps: true,
  name: 'Latin Quilt', blurb: 'One of each button per row, column & patch',
  levels: ['4×4', '5×5', '6×6'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#fff8ea" stroke="#5a2a0e" stroke-width="3"/><path d="M6 32h26V6M32 32h26M32 32v26" fill="none" stroke="#5a2a0e" stroke-width="3"/><circle cx="19" cy="19" r="7" fill="#dc3f38"/><circle cx="45" cy="19" r="7" fill="#3f9fdc"/><circle cx="19" cy="45" r="7" fill="#2fb98a"/><circle cx="45" cy="45" r="7" fill="#f3ae22"/>'),
  how: 'Every row, every column, and every stitched coloured quilt patch needs one of each numbered button. Tap a square, then pick a button.',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? makeQuilt([4, 5, 6][level]), n = s.n;
    let sel = s.g.findIndex((_, i) => !s.given[i]), done = false;
    const el = h('div', { class: 'board quilt-b', style: `grid-template-columns:repeat(${n},1fr)` });
    const borderFor = (i) => {
      const x = i % n, y = Math.floor(i / n), r = s.reg[i], st = [];
      if (y === 0 || s.reg[(y - 1) * n + x] !== r) st.push('border-top:3px solid #5a2a0e');
      if (y === n - 1 || s.reg[(y + 1) * n + x] !== r) st.push('border-bottom:3px solid #5a2a0e');
      if (x === 0 || s.reg[y * n + x - 1] !== r) st.push('border-left:3px solid #5a2a0e');
      if (x === n - 1 || s.reg[y * n + x + 1] !== r) st.push('border-right:3px solid #5a2a0e');
      return `background:${PATCH_BG[r % 6]};${st.join(';')}`;
    };
    const B = s.g.map((_, i) => h('button', {
      type: 'button', style: `--i:${i};${borderFor(i)}`,
      onclick: () => { if (!s.given[i] && !done) { sel = i; sound.tick(); show(); } },
    }));
    const clash = (i) => {
      const v = s.g[i]; if (!v) return false;
      const x = i % n, y = Math.floor(i / n), r = s.reg[i];
      return s.g.some((u, j) => j !== i && u === v && (j % n === x || Math.floor(j / n) === y || s.reg[j] === r));
    };
    const show = () => {
      B.forEach((b, i) => {
        const v = s.g[i];
        b.className = `qcell ${s.given[i] ? 'fix' : ''} ${i === sel ? 'sel' : ''} ${clash(i) ? 'bad' : ''}`;
        b.innerHTML = v ? `<span class="qbtn" style="background:${PATCH_DOT[(v - 1) % 6]}">${v}</span>` : '';
      });
    };
    const put = (v) => {
      if (done || sel < 0 || s.given[sel]) return;
      s.g[sel] = v; (v && clash(sel) ? sound.bad : sound.pop)();
      show(); hold(s);
      if (s.g.every((x, i) => x && !clash(i))) {
        done = true; sfx('level-up');
        setTimeout(() => win('Every patch of the quilt is stitched to perfection.'), 450);
      }
    };
    const keys = h('div', { class: 'keys' },
      Array.from({ length: n }, (_, k) => h('button', { type: 'button', onclick: () => put(k + 1) }, h('span', { class: 'qbtn', style: `background:${PATCH_DOT[k % 6]};width:38px;height:38px` }, String(k + 1)))),
      h('button', { type: 'button', onclick: () => put(0), 'aria-label': 'Clear', style: 'font:400 1.4rem var(--puffy)' }, '✕'),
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
// 6. STARRY MEADOW (1-Star Battle)
// ============================================================================
const MEADOW_BG = ['#ffd8d8', '#fff0b8', '#cff5d8', '#cbe8ff', '#e4d8ff', '#ffe0c2', '#f7d6ef'];
export const starbattle = {
  id: 'starbattle', cat: 'logic', keeps: true,
  name: 'Starry Meadow', blurb: 'One star per row, column & patch',
  levels: ['5×5', '6×6', '7×7'],
  icon: svg('<rect x="6" y="6" width="52" height="52" rx="10" fill="#cff5d8" stroke="#2f8f5a" stroke-width="3"/><path d="M6 34h28V6" fill="#fff0b8" stroke="#5a2a0e" stroke-width="2.5"/><path d="M32 16l4 10 11 1-8 7 2.5 11L32 39l-9.5 6L25 34l-8-7 11-1z" fill="#ffd23a" stroke="#c9801c" stroke-width="2.5" stroke-linejoin="round"/>'),
  how: 'Place 1 golden star in every row, every column, and every coloured patch. No two stars may touch, even diagonally! Tap twice to mark empty.',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? makeStarBattle([5, 6, 7][level]), n = s.n;
    let done = false;
    const note = h('p', { class: 'nudge', role: 'status' });
    const el = h('div', { class: 'board quilt-b', style: `grid-template-columns:repeat(${n},1fr)` });
    const borderFor = (i) => {
      const x = i % n, y = Math.floor(i / n), r = s.reg[i], st = [];
      if (y === 0 || s.reg[(y - 1) * n + x] !== r) st.push('border-top:3px solid #5a2a0e');
      if (y === n - 1 || s.reg[(y + 1) * n + x] !== r) st.push('border-bottom:3px solid #5a2a0e');
      if (x === 0 || s.reg[y * n + x - 1] !== r) st.push('border-left:3px solid #5a2a0e');
      if (x === n - 1 || s.reg[y * n + x + 1] !== r) st.push('border-right:3px solid #5a2a0e');
      return `background:${MEADOW_BG[r % 7]};${st.join(';')}`;
    };
    const B = s.g.map((_, i) => h('button', {
      type: 'button', style: `--i:${i};${borderFor(i)}`,
      onclick: () => { if (done) return; s.g[i] = (s.g[i] + 1) % 3; sfx(s.g[i] === 1 ? 'star' : 'tick', { vol: .5 }); check(); },
      oncontextmenu: (e) => { e.preventDefault(); if (done) return; s.g[i] = s.g[i] === 2 ? 0 : 2; sfx('tick', { vol: .4 }); check(); },
    }));
    const clash = (i) => {
      if (s.g[i] !== 1) return false;
      const x = i % n, y = Math.floor(i / n), r = s.reg[i];
      return s.g.some((v, j) => {
        if (j === i || v !== 1) return false;
        const jx = j % n, jy = Math.floor(j / n);
        return jx === x || jy === y || s.reg[j] === r || (Math.abs(jx - x) <= 1 && Math.abs(jy - y) <= 1);
      });
    };
    const check = () => {
      let stars = 0, anyBad = false;
      B.forEach((b, i) => {
        const v = s.g[i], bad = clash(i);
        if (v === 1) stars++;
        if (bad) anyBad = true;
        b.className = `qcell ${bad ? 'bad' : ''}`;
        if (b.dataset.v !== String(v)) { b.dataset.v = String(v); b.innerHTML = v === 1 ? STAR_SVG : v === 2 ? '<span class="dot-x">✕</span>' : ''; }
      });
      note.textContent = anyBad ? 'Two stars clash or touch!' : `${stars} of ${n} stars placed`;
      hold(s);
      if (!done && !anyBad && stars === n) {
        done = true; sfx('magic');
        setTimeout(() => win('Every meadow patch has its very own lucky star.'), 550);
      }
    };
    el.append(...B); area.append(el, note); check();
    return {
      hint() {
        if (done) return;
        const want = new Set(s.stars);
        const wrong = s.g.findIndex((v, i) => v === 1 && !want.has(i));
        if (wrong >= 0) { s.g[wrong] = 2; sfx('undo', { vol: .5 }); check(); return; }
        const miss = s.stars.find((i) => s.g[i] !== 1);
        if (miss !== undefined) { s.g[miss] = 1; sfx('sparkle', { vol: .6 }); check(); }
      },
    };
  },
};

// ============================================================================
// 7. ISLAND BRIDGES (Hashi / Hashiwokakero)
// ============================================================================
export const bridges = {
  id: 'bridges', cat: 'logic', keeps: true,
  name: 'Island Bridges', blurb: 'Link every island with wooden bridges',
  levels: ['Little', 'Medium', 'Big'],
  icon: svg('<rect x="4" y="4" width="56" height="56" rx="12" fill="#4fa8e8"/><path d="M18 18h28M18 24h28M46 20v26" stroke="#c9803f" stroke-width="5"/><circle cx="18" cy="21" r="11" fill="#ffd98a" stroke="#8a5a34" stroke-width="3"/><circle cx="46" cy="21" r="11" fill="#ffd98a" stroke="#8a5a34" stroke-width="3"/><circle cx="46" cy="46" r="11" fill="#ffd98a" stroke="#8a5a34" stroke-width="3"/><text x="18" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#5a2a0e">2</text><text x="46" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="#5a2a0e">3</text><text x="46" y="51" text-anchor="middle" font-size="13" font-weight="800" fill="#5a2a0e">1</text>'),
  how: 'Tap between two islands (or tap one island then another) to build 1 or 2 bridges. Match every island’s number, never cross bridges, and link them all together!',
  start(area, { level, kept, hold, win }) {
    const s = kept ?? makeBridges([5, 6, 7][level]), n = s.n;
    let sel = -1, done = false, t = 0;
    const fx = sparks(), note = h('p', { class: 'nudge', role: 'status' });
    const countOf = (idx) => s.pairs.reduce((sum, p) => sum + (p.a === idx || p.b === idx ? p.w : 0), 0);
    const connected = () => {
      const seen = new Set([0]), q = [0];
      while (q.length) {
        const u = q.pop();
        for (const p of s.pairs) {
          if (!p.w) continue;
          const v = p.a === u ? p.b : p.b === u ? p.a : -1;
          if (v >= 0 && !seen.has(v)) { seen.add(v); q.push(v); }
        }
      }
      return seen.size === s.islands.length;
    };
    const togglePair = (pi) => {
      if (done) return;
      const p = s.pairs[pi];
      if (p.w === 0 && s.pairs.some((q, qi) => qi !== pi && q.w > 0 && bridgesCross(s.islands, p, q))) {
        sound.bad(); note.textContent = 'Bridges cannot cross each other!'; return;
      }
      p.w = (p.w + 1) % 3;
      sfx(p.w ? 'piece-place' : 'undo', { rate: p.w === 2 ? 1.15 : 1, vol: .6 });
      check();
    };
    const check = () => {
      hold(s);
      const countsOk = s.islands.every((isl, i) => countOf(i) === isl.need);
      const over = s.islands.some((isl, i) => countOf(i) > isl.need);
      if (over) note.textContent = 'An island has too many bridges!';
      else if (countsOk && !connected()) note.textContent = 'Every number matches, but all islands must connect together!';
      else note.textContent = '';
      if (!done && countsOk && connected()) {
        done = true; sfx('level-up');
        for (const isl of s.islands) fx.burst(...xy(isl), { n: 8, speed: 120 });
        setTimeout(() => win('All the islands are linked together with sturdy bridges.'), 900);
      }
    };
    const xy = (isl) => { const pad = P.w * .1, span = (P.w - pad * 2) / (n - 1); return [pad + isl.x * span, pad + isl.y * span]; };
    const P = pane(area, 1, (c, w, hh, dt) => {
      t += dt;
      c.fillStyle = '#48a4e3'; c.fillRect(0, 0, w, hh);
      // Gentle water ripples
      c.strokeStyle = '#ffffff24'; c.lineWidth = 2;
      for (let i = 0; i < 12; i++) {
        const rx = ((i * 89 + t * 12) % (w + 40)) - 20, ry = (i * 53 + 24) % hh;
        c.beginPath(); c.arc(rx, ry, 10, .2, 1.3); c.stroke();
      }
      const r = clamp(w / (n * 2.55), 15, 28);
      // Draw faint dotted guides for legal bridges when an island is selected
      s.pairs.forEach((p) => {
        const A = xy(s.islands[p.a]), B = xy(s.islands[p.b]);
        if (sel === p.a || sel === p.b) {
          c.save(); c.setLineDash([4, 6]); path(c, [A, B], 3, '#fff6'); c.restore();
        }
        if (!p.w) return;
        const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1;
        const nx = -dy / l * 5, ny = dx / l * 5;
        if (p.w === 1) {
          path(c, [A, B], 9, '#6e3c18');
          path(c, [A, B], 6, '#d9954e');
        } else {
          for (const m of [-1, 1]) {
            const p1 = [A[0] + nx * m, A[1] + ny * m], p2 = [B[0] + nx * m, B[1] + ny * m];
            path(c, [p1, p2], 7, '#6e3c18');
            path(c, [p1, p2], 4.5, '#e6a55c');
          }
        }
      });
      // Draw islands
      s.islands.forEach((isl, i) => {
        const [x, y] = xy(isl), cur = countOf(i), ok = cur === isl.need, over = cur > isl.need;
        blob(c, x, y + 3, r + 4, '#2472ad55');
        blob(c, x, y, r + (sel === i ? 4 : 0), sel === i ? '#ffd66b' : '#fff8ea');
        blob(c, x, y, r - 2, ok ? '#3fc68f' : over ? '#ef6a5a' : '#f2cf88');
        c.strokeStyle = ok ? '#1f7a55' : over ? '#9c261c' : '#8a5a34';
        c.lineWidth = 3; c.beginPath(); c.arc(x, y, r - 2, 0, Math.PI * 2); c.stroke();
        c.fillStyle = ok || over ? '#fff' : '#3a2417';
        c.font = `400 ${Math.round(r * 1.1)}px "Bagel Fat One", sans-serif`;
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(String(isl.need), x, y + 1);
      });
      fx.draw(c, dt);
    }, {
      down(x, y) {
        if (done) return false;
        const r = clamp(P.w / (n * 2.55), 15, 28);
        // 1) Check island tap
        const hitIsl = s.islands.findIndex((isl) => { const [ix, iy] = xy(isl); return Math.hypot(ix - x, iy - y) < r * 1.25; });
        if (hitIsl >= 0) {
          if (sel < 0) { sel = hitIsl; sound.tick(); return; }
          if (sel === hitIsl) { sel = -1; sound.tick(); return; }
          const pi = s.pairs.findIndex((p) => (p.a === sel && p.b === hitIsl) || (p.b === sel && p.a === hitIsl));
          if (pi >= 0) { togglePair(pi); sel = -1; }
          else { sel = hitIsl; sound.tick(); }
          return;
        }
        // 2) Check segment tap directly between two visible islands
        sel = -1;
        let best = -1, bestD = 22;
        s.pairs.forEach((p, pi) => {
          const [ax, ay] = xy(s.islands[p.a]), [bx, by] = xy(s.islands[p.b]);
          const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
          const u = clamp(((x - ax) * dx + (y - ay) * dy) / l2, .12, .88);
          const d = Math.hypot(ax + dx * u - x, ay + dy * u - y);
          if (d < bestD) { bestD = d; best = pi; }
        });
        if (best >= 0) togglePair(best);
      },
    });
    area.append(note);
    return {
      stop: P.stop,
      hint() {
        if (done) return;
        const wrong = s.pairs.find((p) => p.w > p.sol);
        if (wrong) { wrong.w = wrong.sol; sfx('undo', { vol: .5 }); check(); return; }
        const miss = s.pairs.find((p) => p.w < p.sol);
        if (miss) {
          s.pairs.forEach((q) => { if (q !== miss && q.w > 0 && bridgesCross(s.islands, miss, q)) q.w = 0; });
          miss.w = miss.sol; sfx('sparkle', { vol: .6 }); check();
        }
      },
    };
  },
};
