import { h, $, $$, ready, stage, button, iconButton, keep, open, save, api, sound, toast, modal, oops, rnd, pick, clamp, calm, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks, picture, stamp } from '/shared/scenery.js';
import { bunny } from '/shared/art.js';
import { SONGS, CHORDS, CATEGORIES, read } from './songs.js';
import { TOYS, VOICE_INFO, HELD, play } from './band.js';
import { room, extras, cat, frog, bird, ICON, LOOK } from './hall.js';

const me = await ready, main = $('#main'), fx = sparks();
const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const HUE = ['#ff5f7a', '#ff7a5f', '#ff9d3a', '#ffb83a', '#ffd83a', '#8fdc5a', '#5fd08a', '#45d0c8', '#4ab4ff', '#6f8bff', '#9a78ff', '#e072e6'];
const black = (m) => [1, 3, 6, 8, 10].includes(m % 12);
const wi = (m) => Math.floor(m / 12) * 7 + [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][m % 12];
const mid = (w) => Math.floor(w / 7) * 12 + [0, 2, 4, 5, 7, 9, 11][w % 7];
const LOW = 28, HIGH = 49;
const CHOIR = { cats: cat, frogs: frog, birds: bird };
const CHORD_FALLBACK = new Set(['xylo', 'box', 'bubbles', 'birds', 'frogs', 'chimes']);
const KEY_STYLE = {
  piano: ['#ffffff', '#b9c6de', '#1b2748', '#0a1224'],
  marimba: ['#ffe8cc', '#c78c5a', '#6b2c1a', '#38130a'],
  celesta: ['#f2fbff', '#9fcce8', '#20497a', '#102642'],
  box: ['#fff0e0', '#e8a86a', '#c9488a', '#8a2458'],
  harp: ['#fff8eb', '#d8b68c', '#4f3a84', '#2a1d4f'],
  kalimba: ['#ffefd4', '#c9965c', '#5e2f1e', '#32160c'],
  flute: ['#effcf2', '#95cca6', '#1f5e42', '#0f3323'],
  organ: ['#fff2d2', '#c9a878', '#5a2f1a', '#2a1208'],
  accordion: ['#fff6e6', '#d8a69a', '#8c2638', '#4d121d'],
  brass: ['#fff7dc', '#d4b362', '#26346e', '#131b3d'],
  banjo: ['#fff5dc', '#cfa26a', '#6b3b1e', '#3b1e0c'],
  steel: ['#e8fcff', '#7ecad8', '#155e78', '#0a3345'],
  chimes: ['#f5f4ff', '#b2b2dc', '#333b75', '#1a1f45'],
  bubbles: ['#d6fbff', '#5fc4d6', '#0e6f96', '#063e5a'],
  cats: ['#f3f0ff', '#a9a4d8', '#2b2f6e', '#14173e'],
  frogs: ['#edffe8', '#8fd18a', '#1e5c34', '#0e331b'],
  birds: ['#fffaf0', '#b8d6e8', '#2c648c', '#163852'],
};

const kept = await save.get('hall', {}), stars = kept.stars ?? {};
let toy = TOYS[kept.toy] ? kept.toy : 'piano', tape = kept.tape ?? [], made = kept.made ?? { id: null, title: '', shared: false }, chordsOn = !!kept.chords;
const put = () => { clearTimeout(put.t); put.t = setTimeout(now_, 700); }, now_ = () => save.set('hall', { toy, tape, made, stars, chords: chordsOn });
beforeSleep(now_);

const fine = matchMedia('(pointer:fine)').matches, WK = [..."asdfghjkl;'"]; // white keys on a computer keyboard, from the left
// ---------- where everything is
let free = null, song = null, W = 0, H = 0, lo = 35, n = 15, wid = 60, yB = 0, yT = 0, yH = 0, back = null, t = 0, loud = 0;
const hall = h('div', { class: 'hall' }), top = h('div', { class: 'top' }), pads = h('div', { class: 'chords' });
const left = iconButton('back', 'Lower notes', () => shift(-1), { style: 'position:absolute;left:8px' });
const right = iconButton('next', 'Higher notes', () => shift(1), { style: 'position:absolute;right:8px' });
main.append(hall); hall.append(top, pads, left, right);
const z = (y) => (y > yT ? .93 + .07 * (y - yT) / (yB - yT) : .46 + .47 * Math.max(0, y - yH) / (yT - yH));
const X = (k, y) => W / 2 + (k - lo - n / 2) * wid * z(y);
function fit() {
  yB = H - (chordsOn ? 74 : 14); const kh = clamp(H * .36, 170, 290); yT = yB - kh; yH = Math.max(W < 760 ? 132 : 84, yT - H * .55);
  let a = 35, b = W < 560 ? 42 : W < 900 ? 45 : 49;
  if (song) {
    a = Math.min(...song.d.notes.map((q) => wi(q.n)));
    b = Math.min(HIGH, Math.max(...song.d.notes.map((q) => wi(q.n) + (black(q.n) ? 1 : 0))));
    const want = W < 560 ? 8 : 11;
    while (b - a + 1 < want) { if (b < HIGH) b++; if (b - a + 1 < want && a > LOW) a--; }
  } else if (free !== null) {
    b = clamp(free + b - a, free, HIGH); a = b - (W < 560 ? 7 : W < 900 ? 10 : 14);
  }
  lo = a; n = b - a + 1; wid = Math.min(W * .985 / n, 118); pads.style.top = `${yB + 12}px`;
  for (const [q, on] of [[left, lo > LOW], [right, lo + n - 1 < HIGH]]) { q.hidden = !!song || !on; q.style.top = `${yT - 62}px`; }
}
const shift = (d) => { free = clamp(lo + d * (n > 10 ? 7 : 4), LOW, HIGH - n + 1); sfx('whoosh', { vol: .4 }); fit(); };
const at = (x, y) => { if (y < yT - 8 || y > yB + 8) return null; const k = (x - W / 2) / (wid * z(clamp(y, yT, yB))) + lo + n / 2, w = Math.floor(k); if (y < yT + (yB - yT) * .57) { const u = k - w; for (const [b, near] of [[mid(w) + 1, u > .69], [mid(w) - 1, u < .31]]) if (near && black(b) && wi(b) >= lo - 1 && wi(b) < lo + n) return b; } return w >= lo && w < lo + n ? mid(w) : null; };
const keyX = (m, y) => X(wi(m) + (black(m) ? 1 : .5), y);

// ---------- pressing and hopping
const held = new Map(), lit = new Map();
const hop3 = [[me?.bunny ?? { fluff: '#ffd0e4', ears: 'up' }, true], [{ fluff: '#bfe6ff', ears: 'flop' }], [{ fluff: '#ffe08a', ears: 'short' }], [{ fluff: '#c9f2b0', ears: 'one', wears: 'bow' }]].map(([b, lead]) => ({ img: picture(bunny(b)), lead: !!lead, m: 60, x: null, y: 0, fx: 0, fy: 0, u: 1, at: -99, spin: 0 }));
let turn = 0;
const crowd = [['#ffc9a8', 'flop', 'scarf'], ['#fff3b8', 'up', 'glasses'], ['#d8c8ff', 'short', 'bow'], ['#a8ecd8', 'one', 'hat'], ['#ffc4dc', 'up', 'star']].map(([fluff, ears, wears]) => picture(bunny({ fluff, ears, wears })));
function hop(m) { const on = hop3.find((q) => q.m === m && q.x !== null && t - q.at < 5) ?? (held.size > 1 ? hop3[1 + turn++ % 3] : hop3[0]); on.fx = on.x ?? keyX(m, yT); on.fy = on.x === null ? yT - 60 : on.y; on.m = m; on.u = 0; on.at = t; on.spin = Math.random() < .12 ? Math.sign(rnd(-1, 1)) : 0; }
const show = (m, soft) => { lit.set(m, { a: 1, held: !soft }); loud = Math.min(1, loud + .35); hop(m); const x = keyX(m, yT + 40); const shapes = toy === 'cats' || toy === 'birds' ? ['heart', 'note'] : toy === 'bubbles' || toy === 'frogs' ? ['ring', 'dot'] : ['note', 'star']; fx.burst(x, yT + (yB - yT) * .3, { n: 5, shapes, colours: [HUE[m % 12], '#fff'], speed: 170, gravity: -60, life: 1, size: 8 }); };
function press(src, m) { release(src); if (m === null) return; const stop = play(toy, m), e = { m, stop, t0: t }; held.set(src, e); show(m); if (rec) { e.rec = [+(t - rec.t0).toFixed(3), m, .1, toy]; rec.ev.push(e.rec); } if (song) judge(m); }
function release(src) { const e = held.get(src); if (!e) return; held.delete(src); e.stop(); if (e.rec) e.rec[2] = +(t - e.t0).toFixed(3); if (![...held.values()].some((q) => q.m === e.m)) { const l = lit.get(e.m); if (l) l.held = false; } }
const strum = (name) => { const voice = CHORD_FALLBACK.has(toy) ? 'piano' : toy; CHORDS[name].forEach((s, i) => { const m = 48 + s; play(voice, m, { at: i * .018, vol: .55, len: 1.2 }); if (rec) rec.ev.push([+(t - rec.t0 + i * .018).toFixed(3), m, 1.2, voice]); lit.set(m, { a: 1, held: false }); }); loud = Math.min(1, loud + .5); const b = $(`[data-c="${name}"]`, pads); if (b) { b.classList.remove('down'); void b.offsetWidth; b.classList.add('down'); setTimeout(() => b.classList.remove('down'), 160); const r = b.getBoundingClientRect(), q = hall.getBoundingClientRect(); fx.burst(r.left - q.left + r.width / 2, r.top - q.top, { n: 9, shapes: ['note'], colours: ['#fff', HUE[CHORDS[name][0] % 12]], gravity: -80, speed: 190, size: 9 }); } };

// ---------- tunes with lights
const SPEEDS = [['Slow', .65], ['Steady', 1], ['Quick', 1.3]]; let speed = 1;
const LEVELS = ['', 'Easy as toast', 'A bit of hopping', 'Quick feet', 'For grown fingers'];
const LEVEL_SHORT = ['Any level', 'Easy', 'Hopping', 'Quick', 'Grown'];
const LEVEL_COL = ['', '#d8f5c8', '#cdeaff', '#ffe2c0', '#ecd8ff'];
let bookCat = 'all', bookDiff = 0;

function begin(def, way = 'learn') { stopTape(); rec = null; song = { def, d: read(def), way, pos: way === 'learn' ? -2.5 : -def.bar, i: 0, hit: new Set(), oops: 0, over: false, told: null }; hall.classList.add('sing'); fit(); ui(); if (way === 'learn') toast('Hop on the key that is glowing. The light waits for you.', 3600); }
const end = () => { song = null; fit(); ui(); };
function judge(m) {
  const s = song; if (s.over || s.way === 'watch') return; const N = s.d.notes;
  if (s.way === 'learn') { const q = N[s.i]; if (q?.n === m && q.t - s.pos < 2.6) { s.hit.add(s.i); s.i++; good(m); } else if (q) s.oops++; }
  else { let best = -1; N.forEach((q, i) => { if (q.n === m && !s.hit.has(i) && Math.abs(q.t - s.pos) < .5 * Math.max(1, s.def.bpm / 120) && (best < 0 || Math.abs(q.t - s.pos) < Math.abs(N[best].t - s.pos))) best = i; }); if (best >= 0) { s.hit.add(best); good(m, Math.abs(N[best].t - s.pos) < .16); } }
}
const good = (m, spot) => { fx.burst(keyX(m, yT), yT, { n: 14, colours: [HUE[m % 12], '#fff', '#ffe98a'], speed: 260, size: 6 }); if (spot) fx.words(keyX(m, yT), yT - 40, pick(['Lovely', 'Yes', 'Spot on', 'Smashing']), '#fff', 13); };
function sing(dt) {
  const s = song, N = s.d.notes, bps = s.def.bpm / 60 * speed, before = s.pos;
  if (s.way === 'learn') { const lastHit = s.i ? N[s.i - 1].t : -9, next = N[s.i]; const cap = next ? next.t : s.d.beats + 1; s.pos = Math.min(cap, s.pos + dt * bps * (s.pos < lastHit ? 7 : 1.15)); }
  else s.pos += dt * bps;
  if (s.way !== 'learn' && s.pos < 0 && Math.floor(s.pos) !== Math.floor(before)) sfx('clock-tick', { vol: .8 });
  if (s.way === 'watch') while (N[s.i] && N[s.i].t <= s.pos) { const q = N[s.i++]; play(toy, q.n, { len: q.d / bps * .9 }); show(q.n, true); s.hit.add(s.i - 1); }
  const bar = Math.floor((s.pos - s.d.up) / s.def.bar + .001), name = s.pos >= s.d.up ? s.d.chords[bar] : null; if (name && bar !== s.told) { s.told = bar; if (chordsOn) { if (s.way === 'watch') strum(name); $$('button', pads).forEach((b) => b.classList.toggle('glow', b.dataset.c === name)); } }
  if (!s.over && s.pos >= s.d.beats + .4 && (s.way !== 'learn' || s.i >= N.length)) { s.over = true; finish(); }
}
function finish() {
  const s = song, all = s.d.notes.length, got = s.hit.size, was = stars[s.def.id] ?? 0; if (s.way === 'watch') { setTimeout(() => { if (song === s) begin(s.def, 'learn'); }, 900); return; }
  const k = s.way === 'learn' ? 1 : got >= all * .9 ? 3 : got >= all * .6 ? 2 : 1; stars[s.def.id] = Math.max(was, k); put(); sound.win();
  hop3.forEach((q) => { q.x ??= keyX(60 + 4 * hop3.indexOf(q), yT); q.at = t; q.spin = 1; q.u = 0; q.fx = q.x; q.fy = q.y || yT + 60; });
  setTimeout(() => { if (song !== s) return; const d = modal(s.way === 'learn' ? 'You played it' : got === all ? 'Every single light' : `${got} of ${all} lights`, h('p', { style: 'font:400 2.6rem/1 var(--plain);color:#f3ae22;letter-spacing:6px;margin-bottom:.3em', 'aria-label': `${k} of 3 stars` }, '\u2605'.repeat(k), h('span', { style: 'opacity:.22' }, '\u2605'.repeat(3 - k))), h('p', s.way === 'learn' ? 'Now try it with the beat, and see how many lights you can catch.' : s.def.about), h('div', { class: 'row' }, button(s.way === 'learn' ? 'With the beat' : 'Again', () => { d.close(); begin(s.def, 'beat'); }), button('Another tune', () => { d.close(); songbook(); }, { class: 'btn soft' }), button('Just play', () => { d.close(); end(); }, { class: 'btn soft' }))); }, 1100);
}

function songbook() {
  const totalStars = SONGS.reduce((sum, s) => sum + (stars[s.id] ?? 0), 0);
  const catTabs = h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Tune categories' });
  const diffTabs = h('div', { class: 'tabs sub', role: 'tablist', 'aria-label': 'Difficulty' });
  const list = h('div', { class: 'songs' });
  const d = modal(
    'Tunes',
    h('p', totalStars ? `${SONGS.length} tunes to play. ${totalStars} of ${SONGS.length * 3} \u2605 collected.` : `${SONGS.length} tunes that belong to everybody. One star for playing it, more for playing it in time.`),
    catTabs,
    diffTabs,
    list,
  );
  const render = () => {
    catTabs.replaceChildren(...CATEGORIES.map(([id, label]) => {
      const count = id === 'all' ? SONGS.length : SONGS.filter((s) => s.cat === id).length;
      return h('button', { type: 'button', role: 'tab', 'aria-selected': String(bookCat === id), onclick: () => { bookCat = id; sfx('page', { vol: .5 }); render(); } }, label, h('span', { class: 'cnt' }, count));
    }));
    diffTabs.replaceChildren(...[0, 1, 2, 3, 4].map((lv) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(bookDiff === lv), onclick: () => { bookDiff = lv; sfx('page', { vol: .5 }); render(); } }, LEVEL_SHORT[lv])));
    const filtered = SONGS.filter((s) => (bookCat === 'all' || s.cat === bookCat) && (!bookDiff || s.hard === bookDiff));
    const levels = bookDiff ? [bookDiff] : [1, 2, 3, 4];
    const items = levels.flatMap((lv) => {
      const group = filtered.filter((s) => s.hard === lv);
      if (!group.length) return [];
      return [
        h('h3', LEVELS[lv]),
        ...group.map((s) => h('button', { type: 'button', style: `--c:${LEVEL_COL[lv]}`, onclick: () => { d.close(); begin(s); } }, s.name, h('small', s.about), stars[s.id] && h('i', '\u2605'.repeat(stars[s.id])))),
      ];
    });
    list.replaceChildren(...(items.length ? items : [h('p', { style: 'grid-column:1/-1;opacity:.7' }, 'No tunes in this shelf yet — try another filter.')]));
  };
  render();
}

function pickToy(k) {
  toy = k; paper(); put(); ui();
  const active = top.querySelector('.toys button[aria-pressed=true]');
  active?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  [60, 64, 67, 72].forEach((m, i) => setTimeout(() => { if (toy === k) { play(k, m, { len: .22, vol: .8 }); show(m, true); } }, i * 110));
}

function voicebook() {
  const grid = h('div', { class: 'voices' });
  const d = modal(
    'Voices',
    h('p', `${Object.keys(TOYS).length} instruments and choirs. Each one brings its own room to play in.`),
    grid,
  );
  grid.append(...Object.entries(TOYS).map(([k, l]) => h('button', {
    type: 'button',
    'aria-pressed': String(k === toy),
    style: `--c:${LOOK[k][1]}`,
    onclick: () => { d.close(); pickToy(k); },
  }, h('span', { class: 'ico', svg: ICON[k] }), h('span', { class: 'meta' }, h('b', l), h('small', VOICE_INFO[k])))));
}

// ---------- the tape: play over the top of yourself as many times as you like
let rec = null, playing = null; const length = () => Math.max(0, ...tape.flat().map((e) => e[0] + e[2]));
function record() { if (rec) { if (rec.ev.length) { const off = tape.length ? 0 : rec.ev[0][0] - .05; for (const e of rec.ev) e[0] = +(Math.max(0, e[0] - off)).toFixed(3); tape.push(rec.ev.slice(0, 900)); sound.good(); toast(tape.length > 1 ? 'Added on top.' : 'Got it. Press play to hear it, or record again to add to it.'); } rec = null; stopTape(); put(); return ui(); } song = null; fit(); if (tape.length >= 6) return toast('Six layers is a whole orchestra. Undo one first.'); rec = { t0: t, ev: [] }; if (tape.length) playing = { t0: t, i: 0, list: tape.flat().sort((a, b) => a[0] - b[0]) }; sfx('tick'); ui(); }
function playTape() { if (playing) { stopTape(); return ui(); } if (!tape.length) return toast('Press Record first, then play something.'); song = null; fit(); playing = { t0: t + .2, i: 0, list: tape.flat().sort((a, b) => a[0] - b[0]) }; ui(); }
const stopTape = () => { playing = null; };
function roll() { const p = playing; while (p.list[p.i] && p.list[p.i][0] <= t - p.t0 + .04) { const e = p.list[p.i++]; play(e[3], e[1], { at: Math.max(0, e[0] - t + p.t0), len: Math.max(.12, e[2]) }); show(e[1], true); } if (!rec && t - p.t0 > length() + .8) { playing = null; ui(); } }
function undo() { if (rec) { rec = null; stopTape(); toast('Never mind that one.'); return ui(); } if (!tape.length) return toast('Nothing on the tape yet.'); tape.pop(); sfx('undo'); put(); ui(); }
function surprise() {
  stopTape(); rec = null; const beat = 60 / pick([96, 108, 120, 132]), way = pick([['C', 'G', 'Am', 'F'], ['C', 'Am', 'F', 'G'], ['Am', 'F', 'C', 'G'], ['F', 'G', 'C', 'Am']]), P = [60, 62, 64, 67, 69, 72, 74, 76], a = [], b = []; let r = 3; const shape = pick([[0, 1, 1.5, 2, 3], [0, .5, 1, 2, 2.5, 3], [0, 1.5, 2, 3, 3.5], [0, 1, 2, 2.5, 3, 3.5]]), hook = shape.map(() => pick([-1, 1, 1, -2, 2, 0]));
  const bassToy = HELD.has(toy) || toy === 'birds' || toy === 'frogs' ? 'piano' : toy;
  way.concat(way).forEach((c, bar) => { shape.forEach((s, i) => { r += hook[i]; if (r < 0) r = 1; if (r > 7) r = 5; const last = bar === 7 && i === shape.length - 1; if (bar === 7 && i > 1 && !last) return; a.push([+((bar * 4 + s) * beat).toFixed(3), last ? 72 : P[r], beat * .8, toy]); }); [0, 1, 2, 1].forEach((k, i) => b.push([+((bar * 4 + i) * beat).toFixed(3), 48 + CHORDS[c][k], beat * .9, bassToy])); });
  tape = [a, b]; made = { id: null, title: '', shared: false }; song = null; free = null; fit(); put(); playTape();
}
function thumb() { const cv = h('canvas', { width: 280, height: 190 }), c = cv.getContext('2d'), L = length() || 1; c.drawImage(room(toy, 280, 210), 0, 0); c.fillStyle = '#0a1f3a99'; c.fillRect(0, 0, 280, 190); for (const e of tape.flat()) { c.fillStyle = HUE[e[1] % 12]; c.beginPath(); c.roundRect(10 + e[0] / L * 246, 142 - (e[1] - 46) * 3.2, Math.max(6, e[2] / L * 250), 7, 3.5); c.fill(); } for (let i = 0; i < 14; i++) { c.fillStyle = '#fff'; c.fillRect(i * 20 + 1, 150, 18, 40); } c.fillStyle = '#12264a'; for (let i = 0; i < 14; i++) if (![2, 6].includes(i % 7)) c.fillRect(i * 20 + 14, 150, 12, 22); stamp(c, hop3[0].img, 140, 138, 58); return cv.toDataURL('image/webp', .87); }
async function keepIt() { if (!tape.length) return toast('Record something first, then it can go in your backpack.'); const r = await keep('floortune', { data: { toy, tape }, thumb: thumb(), ...made }); if (r) { made = r; put(); } }
function load(r) { ({ toy, tape } = structuredClone(r.data)); if (!TOYS[toy]) toy = 'piano'; made = { id: r.mine === false ? null : r.id, title: r.title, shared: !!r.shared }; paper(); song = null; free = null; fit(); put(); playTape(); }

// ---------- buttons
const paper = () => { if (W) back = room(toy, W, H); };
function ui() {
  if (song) {
    top.replaceChildren(
      h('div', { class: 'title' }, song.def.name, h('small', song.def.about)),
      h('div', { class: 'ways' }, [['learn', 'Learn it'], ['beat', 'With the beat'], ['watch', 'Show me']].map(([k, l]) => h('button', { type: 'button', 'aria-pressed': String(song.way === k), onclick: () => begin(song.def, k) }, l))),
      h('div', { class: 'acts' },
        button(SPEEDS.find((s) => s[1] === speed)[0], () => { speed = SPEEDS[(SPEEDS.findIndex((s) => s[1] === speed) + 1) % 3][1]; sfx('clock-tick'); ui(); }, { class: 'btn dim' }),
        button(chordsOn ? 'Hide chords' : 'Chords', chords, { class: 'btn dim' }),
        button('Voices', voicebook, { class: 'btn dim' }),
        button('Tunes', songbook),
        button('Just play', end, { class: 'btn dim' }),
      ),
    );
  } else {
    top.replaceChildren(
      h('div', { class: 'toys', role: 'toolbar', 'aria-label': 'Instruments' }, Object.entries(TOYS).map(([k, l]) => h('button', { type: 'button', title: l, 'aria-label': l, 'aria-pressed': String(k === toy), svg: ICON[k], onclick: () => pickToy(k) }))),
      h('div', { class: 'acts' },
        button('Tunes', songbook),
        button(TOYS[toy], voicebook, { class: 'btn dim', title: 'Browse all 18 voices' }),
        button('Surprise me', surprise, { class: 'btn dim' }),
        button(chordsOn ? 'Hide chords' : 'Chords', chords, { class: 'btn dim' }),
        button(rec ? 'Stop' : tape.length ? 'Record more' : 'Record', record, { class: 'btn rec' }),
        (tape.length > 0 && !rec) && button(playing ? 'Stop' : 'Play it', playTape),
        (tape.length > 0 || rec) && button('Undo', undo, { class: 'btn dim' }),
        tape.length > 0 && !rec && button('Keep', keepIt),
        !tape.length && !rec && button('Open', async () => { const r = await open('floortune'); if (r) load(r); }, { class: 'btn dim' }),
      ),
    );
  }
  pads.hidden = !chordsOn;
  if (chordsOn && !pads.children.length) pads.append(...Object.keys(CHORDS).map((c, i) => h('button', { type: 'button', 'data-c': c, style: `--c:${HUE[CHORDS[c][0] % 12]}`, onpointerdown: (e) => { e.preventDefault(); strum(c); }, onkeydown: (e) => { if (e.key === 'Enter') strum(c); } }, c, h('small', `press ${i + 1}`))));
}
const chords = () => { chordsOn = !chordsOn; sfx('open'); fit(); put(); ui(); };

// ---------- drawing it
const S = stage(hall, (c, w, hh, dt) => {
  t += dt; loud *= .96 ** (dt * 60); if (song) sing(dt); if (playing) roll(); c.drawImage(back, 0, 0, w, hh); extras(c, toy, w, hh, t, loud);
  const [dark] = LOOK[toy] ?? LOOK.piano, a = lo, b = lo + n;
  const quad = (k0, k1, y0, y1) => { c.beginPath(); c.moveTo(X(k0, y0), y0); c.lineTo(X(k1, y0), y0); c.lineTo(X(k1, y1), y1); c.lineTo(X(k0, y1), y1); c.closePath(); };
  if (song) { const g = c.createLinearGradient(0, yH, 0, yT); g.addColorStop(0, dark + '00'); g.addColorStop(.3, dark + 'b0'); g.addColorStop(1, dark + 'e6'); c.fillStyle = g; quad(a, b, yH, yT); c.fill(); c.strokeStyle = '#ffffff20'; c.lineWidth = 1.5; for (let k = a; k <= b; k++) { c.beginPath(); c.moveTo(X(k, yH), yH); c.lineTo(X(k, yT), yT); c.stroke(); } }
  if (!song && !CHOIR[toy]) crowd.forEach((im, i) => { const s = clamp(w / 13, 46, 84), up = Math.abs(Math.sin(t * 5 + i * 1.3)) * loud * 34 * (calm ? .3 : 1); stamp(c, im, w * (.17 + i * .165), yT - s * .3 - up, s, { rot: Math.sin(t * 2.5 + i) * (.04 + loud * .12), sx: i % 2 ? -1 : 1 }); });
  c.fillStyle = dark; c.fillRect(0, yB, w, hh - yB); c.beginPath(); c.moveTo(X(a, yT) - 12, yT - 9); c.lineTo(X(b, yT) + 12, yT - 9); c.lineTo(X(b, yB) + 16, yB + 12); c.lineTo(X(a, yB) - 16, yB + 12); c.fill();
  for (const [m, l] of lit) { if (!l.held) l.a *= .87 ** (dt * 60); if (l.a < .02) lit.delete(m); }
  const next = song && song.way === 'learn' && song.d.notes[song.i], Hk = yB - yT;
  for (let k = a; k < b; k++) drawKey(c, mid(k), k, k + 1, next, Hk, quad);
  for (let k = a - 1; k < b; k++) { const m = mid(k) + 1; if (black(m) && k >= a && k + 1 < b) drawKey(c, m, k + .69, k + 1.31, next, Hk, quad); }
  const singer = CHOIR[toy];
  if (singer) for (let k = a; k < b; k++) { const m = mid(k), s = Math.min(58, wid * .8); singer(c, X(k + .5, yT), yT - s * .2, s, k, lit.get(m)?.a ?? 0, t); }
  if (song) lights(c, next); fx.draw(c, dt); bunnies(c, dt);
  if (rec) { c.fillStyle = '#ff5f5f'; c.globalAlpha = .6 + .4 * Math.sin(t * 5); c.beginPath(); c.arc(w / 2, yT - 36, 11, 0, 7); c.fill(); c.globalAlpha = 1; }
}, { resize: (w, hh) => { W = w; H = hh; fit(); paper(); } });

function drawKey(c, m, k0, k1, next, Hk, quad) {
  const bl = black(m), p = lit.get(m)?.a ?? 0, dip = p * 7, col = HUE[m % 12], y0 = yT, y1 = bl ? yT + Hk * .57 : yB, want = next && next.n === m, pulse = want ? .5 + .5 * Math.sin(t * 6) : 0;
  if (toy === 'xylo') {
    const u = (m - mid(lo)) / 40, in0 = bl ? 0 : Hk * (.02 + u * .22), g = c.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, '#fff'); g.addColorStop(.16, col); g.addColorStop(1, col);
    const a0 = k0 + .05, a1 = k1 - .05, ya = y0 + in0 + dip, yb = y1 - in0 * (bl ? 0 : 1) - 6 + dip;
    c.fillStyle = '#0004'; quad(a0, a1, ya + 7, yb + 8); c.fill();
    c.fillStyle = g; quad(a0, a1, ya, yb); c.fill(); c.strokeStyle = '#ffffffaa'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#5a3a1a'; for (const y of [ya + (yb - ya) * .13, ya + (yb - ya) * .87]) { c.beginPath(); c.arc(X((k0 + k1) / 2, y), y, bl ? 3 : 4.5, 0, 7); c.fill(); }
    if (p || pulse) { c.globalAlpha = Math.max(p * .7, pulse * .6); c.fillStyle = '#fff'; quad(a0, a1, ya, yb); c.fill(); c.globalAlpha = 1; }
  } else {
    const pal = KEY_STYLE[toy] ?? KEY_STYLE.piano;
    const face = bl ? pal[2] : pal[0], side = bl ? pal[3] : pal[1], lip = bl ? 11 : 13;
    c.fillStyle = side; quad(k0 + .02, k1 - .02, y0, y1); c.fill();
    const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, bl ? face : '#dfe6f2'); g.addColorStop(.18, face); g.addColorStop(1, face);
    c.fillStyle = g; quad(k0 + (bl ? .06 : .02), k1 - (bl ? .06 : .02), y0, y1 - lip + dip); c.fill();
    if (p || pulse) { c.globalAlpha = Math.max(p * .85, pulse * .75); c.fillStyle = col; c.fill(); c.globalAlpha = 1; }
    if (bl) { c.fillStyle = '#ffffff30'; quad(k0 + .13, k0 + .2, y0 + 4, y1 - lip - 12 + dip); c.fill(); }
  }
  if (!bl) { const y = yB - 30 + dip - (toy === 'xylo' ? Hk * (m - mid(lo)) / 40 * .22 + 22 : 0), x = X((k0 + k1) / 2, y); c.textAlign = 'center'; c.font = `400 ${clamp(wid * .34, 15, 26)}px "Bagel Fat One"`; c.fillStyle = toy === 'xylo' ? '#fff' : p > .3 ? '#fff' : '#12264a'; c.fillText(NAMES[m % 12], x, y); if (fine && wid > 38) { c.font = '700 12px Andika'; c.globalAlpha = .55; c.fillText(WK[wi(m) - lo]?.toUpperCase() ?? '', x, y + 15); c.globalAlpha = 1; } }
}

function lights(c, next) {
  const s = song, bb = 5.5 * (s.def.bar === 6 ? 1.7 : 1), yOf = (q) => yT - (q - s.pos) / bb * (yT - yH);
  s.d.notes.forEach((q, i) => {
    const gone = s.hit.has(i), y1 = yOf(q.t), y0 = yOf(q.t + q.d * .86);
    if (y1 < yH || y0 > yT + 30 || (gone && s.way !== 'watch')) return;
    const miss = !gone && q.t < s.pos - .5; if (gone && y0 > yT) return;
    const bl = black(q.n), k = wi(q.n) + (bl ? .72 : .1), k1 = wi(q.n) + (bl ? 1.28 : .9), ya = Math.max(yH, y0), yb = Math.min(yT - 2, y1), col = HUE[q.n % 12];
    if (yb <= ya) return;
    c.globalAlpha = miss ? .25 : clamp((yb - yH) / 60, .1, 1);
    const x0 = X(k, yb), x1 = X(k1, yb), xa = X(k, ya), xb = X(k1, ya), r = Math.min(13, (x1 - x0) / 3);
    c.fillStyle = col; c.beginPath(); c.moveTo(xa + r * .6, ya); c.lineTo(xb - r * .6, ya); c.quadraticCurveTo(xb, ya, xb, ya + 6); c.lineTo(x1, yb - r); c.quadraticCurveTo(x1, yb, x1 - r, yb); c.lineTo(x0 + r, yb); c.quadraticCurveTo(x0, yb, x0, yb - r); c.lineTo(xa, ya + 6); c.quadraticCurveTo(xa, ya, xa + r * .6, ya); c.fill();
    c.fillStyle = '#ffffff66'; c.beginPath(); c.roundRect(xa + (xb - xa) * .16, ya + 4, (xb - xa) * .14, Math.max(4, yb - ya - 14), 4); c.fill();
    if (yb - ya > 15) { c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `400 ${clamp((x1 - x0) * .42, 12, 22)}px "Bagel Fat One"`; c.fillText(NAMES[q.n % 12], (x0 + x1) / 2, yb - 7); }
    if (q === next) { c.strokeStyle = '#fff'; c.lineWidth = 3 + 2 * Math.sin(t * 6); c.stroke(); }
  });
  c.globalAlpha = 1;
  if (next) { const x = keyX(next.n, yT), y = yT + (yB - yT) * (black(next.n) ? .3 : .68) - 40 + Math.sin(t * 6) * 8; c.fillStyle = '#ffd23a'; c.strokeStyle = '#12264a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + 24); c.lineTo(x - 17, y); c.lineTo(x - 7, y); c.lineTo(x - 7, y - 20); c.lineTo(x + 7, y - 20); c.lineTo(x + 7, y); c.lineTo(x + 17, y); c.closePath(); c.stroke(); c.fill(); }
  const u = clamp(s.pos / s.d.beats, 0, 1); c.fillStyle = '#ffffff33'; c.beginPath(); c.roundRect(X(lo, yT), yT - 8, X(lo + n, yT) - X(lo, yT), 6, 3); c.fill(); c.fillStyle = '#ffd23a'; c.beginPath(); c.roundRect(X(lo, yT), yT - 8, (X(lo + n, yT) - X(lo, yT)) * u, 6, 3); c.fill();
}

function bunnies(c, dt) {
  for (const q of hop3) {
    const bl = black(q.m), ty = yT + (yB - yT) * (bl ? .28 : toy === 'xylo' ? .44 : .5), tx = keyX(q.m, ty), away = !q.lead && t - q.at > 5;
    if (q.x === null) { if (!q.lead) continue; q.x = tx; q.y = ty; }
    if (away) { q.x = null; continue; }
    q.u = Math.min(1, q.u + dt * 5);
    const e = q.u * q.u * (3 - 2 * q.u), up = Math.sin(q.u * Math.PI) * clamp(Math.hypot(tx - q.fx, 60) * .5, 34, 120);
    q.x = q.u < 1 ? q.fx + (tx - q.fx) * e : tx; q.y = q.u < 1 ? q.fy + (ty - q.fy) * e : ty;
    const land = q.u >= 1 ? Math.max(0, 1 - (t - q.at - .2) * 5) : 0, s = clamp(wid * 1.05, 46, 92) * (q.lead ? 1 : .8), idle = Math.sin(t * 2.4 + q.m) * .02;
    c.fillStyle = '#0003'; c.beginPath(); c.ellipse(q.x, q.y + s * .1, s * .32 * (1 - up / 300), s * .08, 0, 0, 7); c.fill();
    stamp(c, q.img, q.x, q.y - s * .34 - up, s, { rot: q.spin && q.u < 1 && !calm ? q.spin * e * 6.283 : 0, sx: 1 + land * .2 + idle, sy: 1 - land * .22 - idle + Math.min(.16, up / 500) });
  }
}

// ---------- fingers, mice and keyboards
const cv = S.canvas, spot = (e) => { const r = cv.getBoundingClientRect(); return at(e.clientX - r.left, e.clientY - r.top); }, on = new Map();
cv.addEventListener('pointerdown', (e) => { e.preventDefault(); const m = spot(e); if (m === null) { const r = cv.getBoundingClientRect(); fx.burst(e.clientX - r.left, e.clientY - r.top, { n: 8, shapes: ['note', 'star'], gravity: -30 }); return; } cv.setPointerCapture(e.pointerId); on.set(e.pointerId, m); press(e.pointerId, m); });
cv.addEventListener('pointermove', (e) => { if (!on.has(e.pointerId)) return; const m = spot(e); if (m !== on.get(e.pointerId)) { on.set(e.pointerId, m); press(e.pointerId, m); } });
for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, (e) => { if (on.delete(e.pointerId)) release(e.pointerId); });
cv.addEventListener('contextmenu', (e) => e.preventDefault());

const BK = { w: 0, e: 1, r: 2, t: 3, y: 4, u: 5, i: 6, o: 7, p: 8, '[': 9 };
addEventListener('keydown', (e) => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || $('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.repeat) return;
  const k = e.key.toLowerCase(), i = WK.indexOf(k);
  if (i >= 0 && i < n) press('k' + k, mid(lo + i));
  else if (k in BK && black(mid(lo + BK[k]) + 1) && BK[k] < n) press('k' + k, mid(lo + BK[k]) + 1);
  else if (+k >= 1 && +k <= 8) strum(Object.keys(CHORDS)[k - 1]);
  else if (k === 'z' && !left.hidden) shift(-1);
  else if (k === 'x' && !right.hidden) shift(1);
  else if (k === 'arrowleft' || k === 'arrowright') { e.preventDefault(); const w = clamp(wi(hop3[0].m) + (k === 'arrowleft' ? (black(hop3[0].m) ? 0 : -1) : 1), lo, lo + n - 1); press('hop', mid(w)); }
  else if (k === 'arrowup' && black(hop3[0].m + 1)) { e.preventDefault(); press('hop', hop3[0].m + 1); }
});
addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); release('k' + k); if (k.startsWith('arrow')) release('hop'); });
addEventListener('blur', () => { for (const s of [...held.keys()]) release(s); });

const fromHash = async () => { const id = /^#open\/(\d+)/.exec(location.hash)?.[1]; if (id) try { load(await api(`made/${id}`)); } catch (e) { oops(e); } };
addEventListener('hashchange', fromHash);
ui(); fit(); fromHash();
