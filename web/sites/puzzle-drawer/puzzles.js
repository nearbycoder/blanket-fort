// Each puzzle has start(area, { level, win, lose }) and gives back a function that tidies up. The newer ones are in more.js and jigsaw.js.
import { sfx } from '/shared/sounds.js';
import { h, sound, beep, shuffle, pick, rnd, drag, clamp } from '/shared/fort.js';
import { face, bunny } from '/shared/art.js';
import { PLACE } from '/shared/places.js';
import { asURL } from '/shared/scenery.js';
import { jigsaw } from './jigsaw.js';
import { hose, cats, oneline, numbers, towers, wool } from './more.js';
import { sunmoon, tents, futoshiki, mosaic, quilt, starbattle, bridges } from './more2.js';
import { pancakes, penguin, knights, pegs, frogleap, rushjam, maze } from './more3.js';
import { flood, mastermind, simon, trio, tangram, spinlock, mirror } from './more4.js';
import { anagram, kakuro, kakurasu, numpath, wordladder, mathgrid, wordbloom } from './more5.js';
const svg = (s) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const SHAPES = ['<circle cx="32" cy="32" r="24" fill="#dc3f38"/>', '<path d="M32 6l7 18 19 1-15 12 5 19-16-11-16 11 5-19L6 25l19-1z" fill="#f3ae22"/>', '<rect x="10" y="10" width="44" height="44" rx="8" fill="#3f9fdc"/>', '<path d="M32 56C-6 28 14 4 32 20 50 4 70 28 32 56z" fill="#f2689c"/>', '<path d="M32 8l26 46H6z" fill="#2fb98a" stroke="#2fb98a" stroke-width="5" stroke-linejoin="round"/>', '<path d="M42 6a27 27 0 1 0 14 42A23 23 0 0 1 42 6z" fill="#7a5bd6"/>'].map(svg);
const around = (i, w, hh = w) => { const x = i % w, y = Math.floor(i / w), out = []; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if ((a || b) && x + a >= 0 && x + a < w && y + b >= 0 && y + b < hh) out.push(i + a + b * w); return out; };

// ---- slide the tiles together, two the same become the next bunny up
const COL = ['#f28bb2', '#e9734f', '#f3ae22', '#7cbf4b', '#2fb98a', '#3f9fdc', '#5c74e0', '#7a5bd6', '#b04fc4', '#dc3f38', '#1d2350', '#000'];
const merge = {
  id: 'cuddle', name: 'Cuddle Up', blurb: 'Two the same become one bigger', icon: svg('<rect x="4" y="18" width="26" height="26" rx="8" fill="#f28bb2"/><rect x="34" y="18" width="26" height="26" rx="8" fill="#f28bb2"/><path d="M26 32h12M32 26v12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'),
  how: 'Swipe, or use the arrow keys. All the patches slide. Two the same cuddle up into one. Can you make 2048?',
  start(area, { lose, win }) {
    const b = h('div', { class: 'board tiles' }), n = h('h2', { style: 'margin:.5em 0 0;color:#fff' }, '0'); area.append(b, n); const at = (v) => `calc(${v * 24.2}% + 2.2%)`; for (let i = 0; i < 16; i++) b.append(h('div', { class: 'hole', style: `left:${at(i % 4)};top:${at(i >> 2)};width:22.6%;height:22.6%` }));
    let T = [], points = 0, busy = false, done = false;
    const add = () => { const free = Array.from({ length: 16 }, (_, i) => i).filter((i) => !T.some((t) => t.x + t.y * 4 === i)); if (!free.length) return; const i = pick(free), t = { x: i % 4, y: i >> 2, v: Math.random() < .9 ? 1 : 2, el: h('div', { class: 'tile new', style: 'width:22.6%;height:22.6%' }) }; T.push(t); b.append(t.el); put(t); };
    const put = (t) => { t.el.style.left = at(t.x); t.el.style.top = at(t.y); t.el.style.background = COL[(t.v - 1) % 12]; t.el.textContent = 2 ** t.v; }, cell = (x, y) => T.find((t) => t.x === x && t.y === y && !t.gone);
    const move = (dx, dy) => { if (busy || done) return; let any = false; const o = [...T].sort((p, q) => (q.x - p.x) * dx + (q.y - p.y) * dy), joined = new Set(); for (const t of o) { for (;;) { const X = t.x + dx, Y = t.y + dy; if (X < 0 || Y < 0 || X > 3 || Y > 3) break; const c = cell(X, Y); if (!c) { t.x = X; t.y = Y; any = true; continue; } if (c.v === t.v && !joined.has(c)) { t.x = X; t.y = Y; t.gone = true; t.into = c; joined.add(c); any = true; } break; } } if (!any) return; T.forEach(put); busy = true; sound.tick();
      setTimeout(() => { let big = 0; for (const c of joined) { c.v++; big = Math.max(big, c.v); points += 2 ** c.v; put(c); c.el.classList.remove('new', 'join'); void c.el.offsetWidth; c.el.classList.add('join'); } T.filter((t) => t.gone).forEach((t) => t.el.remove()); T = T.filter((t) => !t.gone); if (big) sfx('match', { rate: 2 ** (big / 14) }); add(); n.textContent = points; busy = false; if (big === 11) { done = true; win('You made 2048. That is a very big cuddle.', points); return; } if (T.length === 16 && !T.some((t) => T.some((u) => u.v === t.v && Math.abs(u.x - t.x) + Math.abs(u.y - t.y) === 1))) { done = true; lose(`Nobody can move. You scored ${points}.`, points); } }, 130); };
    const D = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }, press = (e) => D[e.detail] && move(...D[e.detail]); addEventListener('press', press); let s; drag(b, { down(x, y) { s = [x, y]; }, up(x, y) { const dx = x - s[0], dy = y - s[1]; if (Math.hypot(dx, dy) > 20) move(...(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)])); } }); add(); add(); return () => removeEventListener('press', press);
  },
};

const lamps = {
  id: 'lamps', name: 'Lights Out', blurb: 'Every lamp pokes its neighbours', levels: ['Easy', 'Medium', 'Hard'], icon: svg('<circle cx="32" cy="28" r="19" fill="#ffd24d"/><path d="M24 46h16v7H24zM27 55h10v5H27z" fill="#8a7bb0"/><path d="M26 30l6-8 6 8" stroke="#c9801c" stroke-width="3" fill="none"/>'),
  how: 'It is bedtime. Tap a lamp and it flips, and so do the ones beside it. Switch them all off.',
  start(area, { level, win }) {
    const N = [3, 4, 5][level], on = Array(N * N).fill(false); let taps = 0; const b = h('div', { class: 'board', style: `grid-template-columns:repeat(${N},1fr)` }); area.append(b);
    const flip = (i) => { for (let j = 0; j < N * N; j++) if (Math.abs(i % N - j % N) + Math.abs(Math.floor(i / N) - Math.floor(j / N)) < 2) on[j] = !on[j]; };
    while (!on.some(Boolean)) shuffle([...on.keys()]).slice(0, 3 + level * 3).forEach(flip);
    const B = on.map((_, i) => h('button', { type: 'button', style: `--i:${i}`, onclick: () => { flip(i); taps++; sfx('click-switch', { rate: on[i] ? 1.1 : .9 }); show(); if (!on.some(Boolean)) setTimeout(() => win(`All dark, in ${taps} taps. Night night.`), 400); } })); const show = () => B.forEach((x, i) => { x.className = `lamp ${on[i] ? 'on' : ''}`; x.setAttribute('aria-label', `Lamp ${i + 1}, ${on[i] ? 'on' : 'off'}`); }); b.append(...B); show();
  },
};

const pairs = {
  id: 'pairs', name: 'Odd Socks', blurb: 'Find the matching pairs', levels: ['12 cards', '20 cards', '30 cards'], icon: svg('<rect x="6" y="14" width="26" height="36" rx="6" fill="#dc3f38" transform="rotate(-10 19 32)"/><rect x="32" y="14" width="26" height="36" rx="6" fill="#fff" stroke="#f3ae22" stroke-width="4" transform="rotate(8 45 32)"/><circle cx="45" cy="32" r="7" fill="#f3ae22"/>'),
  how: 'Turn over two at a time. If they match, they stay. Try to remember where everyone is hiding.',
  start(area, { level, win }) {
    const n = [6, 10, 15][level], w = [4, 5, 6][level], who = shuffle([...['fox', 'owl', 'bear', 'frog', 'cat', 'bunny', 'panda', 'penguin', 'lion', 'pig', 'koala', 'tiger', 'robot', 'dragon', 'unicorn'].map((f) => face(f)).filter((s) => s && !s.includes('undefined')), ...[['#8fd0e8', 'flop', 'goggles'], ['#ffb3d6', 'up', 'bow'], ['#9df0d0', 'one', 'glasses'], ['#ffd98a', 'short', 'scarf'], ['#bfc4ff', 'up', 'crown'], ['#ff9d8a', 'flop', 'hat'], ['#c8f08a', 'short', 'star'], ['#e6e6f5', 'one', 'leaf'], ['#e0a8ff', 'up', '']].map(([fluff, ears, wears]) => bunny({ fluff, ears, wears }))]).slice(0, n);
    let up = [], turns = 0, got = 0, lock = false; const cards = shuffle([...who, ...who].map((s) => ({ s })));
    area.append(h('div', { class: 'board', style: `grid-template-columns:repeat(${w},1fr);perspective:900px` }, cards.map((c, i) => { c.el = h('button', { type: 'button', class: 'card', style: `--i:${i}`, 'aria-label': `Card ${i + 1}`, onclick: () => { if (lock || c.on) return; c.on = true; c.el.classList.add('up'); sfx('flip-card'); up.push(c); if (up.length < 2) return; turns++; const [a, b] = up; up = []; if (a.s === b.s) { got++; setTimeout(() => { sound.good(); a.el.classList.add('got'); b.el.classList.add('got'); if (got === n) win(`All paired up in ${turns} turns.`); }, 350); } else { lock = true; setTimeout(() => { for (const q of [a, b]) { q.on = false; q.el.classList.remove('up'); } lock = false; }, 950); } } }, h('i', { class: 'b' }), h('i', { class: 'f', svg: c.s })); return c.el; })));
  },
};

const slide = {
  id: 'slide', name: 'Slidey Picture', blurb: 'Push the pieces home', icon: svg('<rect x="6" y="6" width="24" height="24" rx="5" fill="#3f9fdc"/><rect x="34" y="6" width="24" height="24" rx="5" fill="#2fb98a"/><rect x="6" y="34" width="24" height="24" rx="5" fill="#f3ae22"/><path d="M52 46H38M44 39l-7 7 7 7" stroke="#dc3f38" stroke-width="5" fill="none" stroke-linecap="round"/>'),
  how: 'Tap a piece next to the gap to slide it. Put the picture back together.',
  start(area, { win }) {
    const bg = `url("${asURL(pick(Object.values(PLACE)), 600)}"),linear-gradient(#22308a,#8a4fb8)`, el = h('div', { class: 'board slide' }); let P = [0, 1, 2, 3, 4, 5, 6, 7, 8], moves = 0, done = false; area.append(el);
    const next = (a, b) => Math.abs(a % 3 - b % 3) + Math.abs(Math.floor(a / 3) - Math.floor(b / 3)) === 1; for (let i = 0, last = -1; i < 90; i++) { const g = P.indexOf(8), o = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((j) => next(g, j) && j !== last), j = pick(o); [P[g], P[j]] = [P[j], P[g]]; last = g; }
    const B = Array.from({ length: 8 }, (_, t) => h('button', { type: 'button', style: `width:31%;height:31%;background-image:${bg.replace(/"/g, "'")};background-size:300% 300%;background-position:${t % 3 * 50}% ${Math.floor(t / 3) * 50}%`, onclick: () => push(P.indexOf(t)) }, String(t + 1)));
    const put = () => B.forEach((b, t) => { const i = P.indexOf(t); b.style.left = `${i % 3 * 32.4 + 2.2}%`; b.style.top = `${Math.floor(i / 3) * 32.4 + 2.2}%`; }); el.append(...B); put();
    const push = (i) => { const g = P.indexOf(8); if (done || i < 0 || i > 8 || !next(i, g)) return; [P[g], P[i]] = [P[i], P[g]]; moves++; sound.tick(); put(); if (P.every((v, k) => v === k)) { done = true; setTimeout(() => win(`Good as new, in ${moves} slides.`), 300); } };
    const press = (e) => { const g = P.indexOf(8), d = { left: 1, right: -1, up: 3, down: -3 }[e.detail]; if (d) push(g + d); }; addEventListener('press', press); return () => removeEventListener('press', press);
  },
};

function fillGrid(N, bw, bh) { const base = Array.from({ length: N * N }, (_, i) => { const x = i % N, y = Math.floor(i / N); return (x + (y % bh) * bw + Math.floor(y / bh)) % N; }), rows = shuffle([...Array(N / bh).keys()]).flatMap((b) => shuffle([...Array(bh).keys()]).map((r) => b * bh + r)), cols = shuffle([...Array(N / bw).keys()]).flatMap((b) => shuffle([...Array(bw).keys()]).map((c) => b * bw + c)), sym = shuffle([...Array(N).keys()]); return base.map((_, i) => sym[base[rows[Math.floor(i / N)] * N + cols[i % N]]]); }
const clash = (g, i, v, N, bw, bh) => { const x = i % N, y = Math.floor(i / N); for (let j = 0; j < N * N; j++) if (j !== i && g[j] === v) { const a = j % N, b = Math.floor(j / N); if (a === x || b === y || (Math.floor(a / bw) === Math.floor(x / bw) && Math.floor(b / bh) === Math.floor(y / bh))) return true; } return false; };
const answers = (g, N, bw, bh, cap = 2) => { let best = -1, opts = null; for (let i = 0; i < N * N; i++) if (g[i] === null) { const o = []; for (let v = 0; v < N; v++) if (!clash(g, i, v, N, bw, bh)) o.push(v); if (!opts || o.length < opts.length) { best = i; opts = o; } } if (!opts) return 1; let n = 0; for (const v of opts) { g[best] = v; n += answers(g, N, bw, bh, cap - n); if (n >= cap) break; } g[best] = null; return n; };
const shapes = {
  id: 'shapes', name: 'Shape Squares', blurb: 'One of each in every row', levels: ['Small', 'Big', 'Tricky'], icon: svg('<rect x="4" y="4" width="56" height="56" rx="8" fill="#fff"/><path d="M32 4v56M4 32h56" stroke="#c9803f" stroke-width="4"/><circle cx="18" cy="18" r="8" fill="#dc3f38"/><rect x="38" y="38" width="16" height="16" rx="3" fill="#3f9fdc"/><path d="M46 9l9 16H37z" fill="#2fb98a"/>'),
  how: 'Every row, every column and every box needs one of each shape. Tap a gap, then tap a shape.',
  start(area, { level, win }) {
    const N = level ? 6 : 4, bw = level ? 3 : 2, bh = 2, full = fillGrid(N, bw, bh), g = [...full]; let left = level === 0 ? 8 : level === 1 ? 17 : 23; for (const i of shuffle([...g.keys()])) { if (!left) break; const v = g[i]; g[i] = null; if (answers([...g], N, bw, bh) > 1) g[i] = v; else left--; }
    const fix = g.map((v) => v !== null); let sel = g.indexOf(null); const B = g.map((_, i) => h('button', { type: 'button', style: `--i:${i};${(i % N) % bw === 0 && i % N ? 'margin-left:6px;' : ''}${Math.floor(i / N) % bh === 0 && i >= N ? 'margin-top:6px;' : ''}`, onclick: () => { if (!fix[i]) { sel = i; sound.tick(); show(); } } }));
    const show = () => B.forEach((b, i) => { b.className = `${fix[i] ? 'fix' : ''} ${i === sel ? 'sel' : ''} ${g[i] !== null && !fix[i] && clash(g, i, g[i], N, bw, bh) ? 'bad' : ''}`; if (b.dataset.v !== String(g[i])) { b.dataset.v = g[i]; b.innerHTML = g[i] === null ? '' : SHAPES[g[i]]; } b.setAttribute('aria-label', `Square ${i + 1}`); });
    const put = (v) => { if (sel < 0 || fix[sel]) return; g[sel] = v; if (v !== null) (clash(g, sel, v, N, bw, bh) ? sound.bad : sound.pop)(); show(); if (g.every((x, i) => x !== null && !clash(g, i, x, N, bw, bh))) setTimeout(() => win('Every shape is in its place.'), 300); };
    area.append(h('div', { class: 'board sud', style: `grid-template-columns:repeat(${N},1fr)` }, B), h('div', { class: 'keys' }, SHAPES.slice(0, N).map((s, v) => h('button', { type: 'button', svg: s, 'aria-label': `Shape ${v + 1}`, onclick: () => put(v) })), h('button', { type: 'button', 'aria-label': 'Rub out', onclick: () => put(null), style: 'font:400 1.4rem var(--puffy)' }, '✕'))); show();
  },
};

const naps = {
  id: 'naps', name: 'Napping Hedgehogs', blurb: 'Dig, but do not wake them', levels: ['Little lawn', 'Big lawn'], icon: svg('<path d="M6 46c0-22 14-32 28-32 16 0 24 14 24 24 0 8-8 10-14 10z" fill="#7a5236"/><path d="M12 28l-6-6M22 18l-3-8M34 14V6M46 18l4-7M54 26l7-4" stroke="#7a5236" stroke-width="5" stroke-linecap="round"/><path d="M40 48c0-10 8-16 18-10 4 4 2 10-6 10z" fill="#f0d0a0"/><path d="M46 40q3 3 6 0" stroke="#1d2350" stroke-width="2.500" fill="none"/>'),
  how: 'The numbers say how many hedgehogs are napping next door. Dig everywhere else. Hold down (or right click) to plant a flag.',
  start(area, { level, win, lose }) {
    const N = [7, 9][level], M = [6, 12][level]; let hogs = null, end = false; const dug = new Set(), flag = new Set(), hog = this.icon;
    const place = (safe) => { hogs = new Set(shuffle([...Array(N * N).keys()].filter((i) => i !== safe && !around(safe, N).includes(i))).slice(0, M)); };
    const dig = (i) => { if (end || flag.has(i) || dug.has(i)) return; if (!hogs) place(i); if (hogs.has(i)) { end = true; for (const j of hogs) { B[j].innerHTML = hog; B[j].style.background = '#ffd2a8'; } setTimeout(() => lose('Oops, somebody woke up. They are not cross, just sleepy.'), 900); return; } let wave = [i], d = 0; while (wave.length) { const more = []; for (const j of wave) { if (dug.has(j)) continue; dug.add(j); flag.delete(j); const n = around(j, N).filter((k) => hogs.has(k)).length; setTimeout(() => { B[j].className = 'dug'; B[j].textContent = n || ''; B[j].style.color = ['', '#2b6ad0', '#18735a', '#dc3f38', '#6a48b5', '#a8541f', '#a8541f', '#000', '#000'][n]; }, d * 35); if (!n) more.push(...around(j, N)); } wave = more; d++; } sound.pop(); if (dug.size === N * N - M) { end = true; setTimeout(() => win('The whole lawn is dug and everyone is still asleep.'), 600); } };
    const plant = (i) => { if (end || dug.has(i)) return; if (flag.has(i)) flag.delete(i); else flag.add(i); B[i].textContent = flag.has(i) ? '⚑' : ''; B[i].style.color = '#dc3f38'; sfx('stamp', { vol: .6 }); };
    const B = Array.from({ length: N * N }, (_, i) => { let t, held = false; return h('button', { type: 'button', style: `--i:${i}`, 'aria-label': `Grass ${i + 1}`, onpointerdown: (e) => { held = false; if (e.button === 0) t = setTimeout(() => { held = true; plant(i); }, 420); }, onpointerup: () => clearTimeout(t), onpointerleave: () => clearTimeout(t), oncontextmenu: (e) => { e.preventDefault(); if (!held && e.pointerType !== 'touch') plant(i); }, onclick: () => { if (!held) dig(i); } }); }); area.append(h('div', { class: 'board mine', style: `grid-template-columns:repeat(${N},1fr)` }, B));
  },
};

const LISTS = { 'Under the sea': ['WHALE', 'CRAB', 'SHARK', 'SQUID', 'CORAL', 'SEAL', 'SHELL', 'OTTER'], 'In the garden': ['WORM', 'SNAIL', 'DAISY', 'ROBIN', 'BEETLE', 'ACORN', 'POND', 'SPIDER'], 'Outer space': ['MOON', 'STAR', 'COMET', 'EARTH', 'ROCKET', 'SATURN', 'ORBIT', 'ALIEN'], 'In the kitchen': ['SPOON', 'BREAD', 'PASTA', 'APPLE', 'HONEY', 'CARROT', 'TOAST', 'LEMON'], 'Fort supplies': ['PILLOW', 'BLANKET', 'TORCH', 'SNACKS', 'TEDDY', 'COMIC', 'SOCKS', 'STORY'], 'Dinosaurs and bones': ['FOSSIL', 'CLAW', 'TAIL', 'ROAR', 'TEETH', 'SKULL', 'HORN', 'GIANT'], 'Weather': ['STORM', 'CLOUD', 'SUNNY', 'WINDY', 'FROST', 'RAIN', 'SNOW', 'BREEZE'] };
const words = {
  id: 'words', name: 'Word Hunt', blurb: 'Eight words are hiding', icon: svg('<circle cx="27" cy="27" r="19" fill="#fff" stroke="#3f9fdc" stroke-width="7"/><path d="M42 42l16 16" stroke="#8a5a3c" stroke-width="9" stroke-linecap="round"/><path d="M20 35l7-17 7 17M22.500 30h9" stroke="#dc3f38" stroke-width="4" fill="none" stroke-linecap="round"/>'),
  how: 'Drag along the letters to circle a word. Words go across, down and corner to corner.',
  start(area, { win }) {
    const N = 10, [theme, list] = pick(Object.entries(LISTS)), dirs = [[1, 0], [0, 1], [1, 1], [1, -1]]; let g; for (let ok = false; !ok;) { g = Array(N * N).fill(''); ok = [...list].sort((a, b) => b.length - a.length).every((w) => { for (let t = 0; t < 200; t++) { const [dx, dy] = pick(dirs), x = Math.floor(rnd(0, N)), y = Math.floor(rnd(0, N)), ex = x + dx * (w.length - 1), ey = y + dy * (w.length - 1); if (ex >= N || ey >= N || ey < 0) continue; const c = [...w].map((_, i) => x + dx * i + (y + dy * i) * N); if (c.every((j, i) => !g[j] || g[j] === w[i])) { c.forEach((j, i) => { g[j] = w[i]; }); return true; } } return false; }); }
    // The filler has no vowels, so no surprise words turn up.
    const S = g.map((l) => h('span', l || pick([...'BCDFGHJKLMNPRSTVWXYZ']))), el = h('div', { class: 'board ws', style: `grid-template-columns:repeat(${N},1fr)` }, S), tags = list.map((w) => h('span', w)), left = new Set(list); area.append(h('h3', { style: 'color:#fff' }, theme), el, h('div', { class: 'list' }, tags));
    const at = (x, y) => { const p = 12, w = (el.clientWidth - 24) / N; return [clamp(Math.floor((x - p) / w), 0, N - 1), clamp(Math.floor((y - p) / w), 0, N - 1)]; }; let a, line = [];
    const mark = (b) => { let dx = b[0] - a[0], dy = b[1] - a[1]; const n = Math.max(Math.abs(dx), Math.abs(dy)); if (Math.min(Math.abs(dx), Math.abs(dy)) * 2 < n) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0; } dx = Math.sign(dx); dy = Math.sign(dy); line = []; for (let i = 0; i <= n; i++) { const x = a[0] + dx * i, y = a[1] + dy * i; if (x < 0 || y < 0 || x >= N || y >= N) break; line.push(x + y * N); } S.forEach((s, i) => s.classList.toggle('hot', line.includes(i))); };
    drag(el, { down(x, y) { a = at(x, y); mark(a); }, move(x, y) { mark(at(x, y)); }, up() { const w = line.map((i) => S[i].textContent).join(''), r = [...w].reverse().join(''), hit = left.has(w) ? w : left.has(r) ? r : null; S.forEach((s) => s.classList.remove('hot')); if (!hit) return; left.delete(hit); const c = COL[left.size % 10]; line.forEach((i, k) => { S[i].style.setProperty('--c', c); S[i].style.setProperty('--i', k); S[i].classList.remove('got'); void S[i].offsetWidth; S[i].classList.add('got'); }); tags[list.indexOf(hit)].className = 'done'; sound.good(); if (!left.size) setTimeout(() => win('You found all eight words.'), 700); } });
  },
};
for (const p of [jigsaw, hose, cats, oneline, numbers, towers, wool]) p.keeps = true; // these remember a half-finished puzzle
for (const p of [shapes, numbers, towers, naps]) p.cat = 'logic';
for (const p of [hose, cats, oneline, slide, wool]) p.cat = 'paths';
for (const p of [jigsaw, pairs, lamps]) p.cat = 'patterns';
for (const p of [merge, words]) p.cat = 'words';

export const CATEGORIES = [
  { id: 'all', name: 'All Drawers' },
  { id: 'logic', name: 'Grid & Logic' },
  { id: 'paths', name: 'Sliding & Paths' },
  { id: 'patterns', name: 'Patterns & Memory' },
  { id: 'words', name: 'Numbers & Words' },
];

export const PUZZLES = [
  // Existing 14 classics
  jigsaw, hose, pairs, cats, lamps, oneline, merge, numbers, slide, wool, shapes, towers, naps, words,
  // 7 Grid & Logic
  sunmoon, tents, futoshiki, mosaic, quilt, starbattle, bridges,
  // 7 Sliding & Paths
  pancakes, penguin, knights, pegs, frogleap, rushjam, maze,
  // 7 Patterns & Memory
  flood, mastermind, simon, trio, tangram, spinlock, mirror,
  // 7 Numbers & Words
  anagram, kakuro, kakurasu, numpath, wordladder, mathgrid, wordbloom,
];
