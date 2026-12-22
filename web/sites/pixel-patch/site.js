import { h, $, ready, button, drag, keep, open, save, sure, toast, sound, api, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop } from '/shared/scenery.js';
import { PATTERNS } from './patterns.js';
await ready; backdrop({ from: '#2a1258', to: '#0e6f86', shapes: ['square', 'square', 'heart', 'star'], colours: ['#ff7ac2', '#7af0ff', '#ffd66b', '#9dff9a'], n: 44, size: [5, 16], alpha: .28 });
const INK = ['#1d2350', '#ffffff', '#9aa3b8', '#6b4a2e', '#c98a4b', '#ffd7b0', '#dc3f38', '#ff7f5c', '#f3ae22', '#ffe45c', '#8bd450', '#2f9e5a', '#3fd0c9', '#3f9fdc', '#2b4fc4', '#7a4ad0', '#c77dff', '#f28bb2', '#ff4f9a', '#5a1f3d'];
let n = 16, frames = [[]], f = 0, ink = INK[6], tool = 'pen', mirror = false, guide = null, made = { id: null, title: '', shared: false }, past = [], playing = 0;
const blank = () => Array(n * n).fill(''); frames = [blank()];
const board = h('canvas', { width: 640, height: 640, 'aria-label': 'Drawing grid' }), c = board.getContext('2d'), dancer = h('canvas', { width: 160, height: 160, class: 'dancer' }), dc = dancer.getContext('2d'), strip = h('div', { class: 'strip' }), tools = h('div', { class: 'row' }), wells = h('div', { class: 'wells' });
const paint = (ctx, px, size) => { const s = size / n; ctx.clearRect(0, 0, size, size); px.forEach((v, i) => { if (v) { ctx.fillStyle = v; ctx.fillRect(Math.floor(i % n * s), Math.floor(Math.floor(i / n) * s), Math.ceil(s), Math.ceil(s)); } }); };
let pops = [];
function draw() {
  const s = 640 / n; c.clearRect(0, 0, 640, 640); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = (x + y) % 2 ? '#f3f1ff' : '#e6e3f8'; c.fillRect(x * s, y * s, s, s); }
  if (guide) guide.forEach((v, i) => { if (v) { const x = i % n * s, y = Math.floor(i / n) * s; c.globalAlpha = .3; c.fillStyle = v; c.fillRect(x, y, s, s); c.globalAlpha = 1; c.fillStyle = v; c.beginPath(); c.arc(x + s / 2, y + s / 2, s * .16, 0, 7); c.fill(); } });
  else if (f > 0) { c.globalAlpha = .16; frames[f - 1].forEach((v, i) => { if (v) { c.fillStyle = v; c.fillRect(i % n * s, Math.floor(i / n) * s, s, s); } }); c.globalAlpha = 1; }
  frames[f].forEach((v, i) => { if (v) { c.fillStyle = v; c.fillRect(i % n * s, Math.floor(i / n) * s, s + .5, s + .5); } });
  const now = performance.now(); pops = pops.filter((p) => now - p.t < 260); for (const p of pops) { const k = 1 - (now - p.t) / 260, g = s * .35 * k; c.fillStyle = p.v || '#fff'; c.fillRect(p.x * s - g, p.y * s - g, s + g * 2, s + g * 2); c.fillStyle = '#ffffff' + Math.round(k * 160).toString(16).padStart(2, '0'); c.fillRect(p.x * s - g, p.y * s - g, s + g * 2, s + g * 2); }
  c.strokeStyle = '#1d235018'; c.lineWidth = 1; c.beginPath(); for (let i = 1; i < n; i++) { c.moveTo(i * s, 0); c.lineTo(i * s, 640); c.moveTo(0, i * s); c.lineTo(640, i * s); } c.stroke(); if (mirror) { c.strokeStyle = '#ff4f9a'; c.lineWidth = 3; c.setLineDash([12, 9]); c.beginPath(); c.moveTo(320, 0); c.lineTo(320, 640); c.stroke(); c.setLineDash([]); }
}
const remember = () => { past.push([f, [...frames[f]]]); if (past.length > 60) past.shift(); };
function set(x, y) {
  if (x < 0 || y < 0 || x >= n || y >= n) return; const v = tool === 'rub' ? '' : ink;
  for (const X of mirror ? [x, n - 1 - x] : [x]) { const i = y * n + X; if (frames[f][i] === v) continue; frames[f][i] = v; pops.push({ x: X, y, v, t: performance.now() }); sfx('tick', { vol: .35, rate: .8 + (n - y) / n * .9 }); }
}
function fill(x, y) { const from = frames[f][y * n + x]; if (from === ink) return; const q = [[x, y]]; while (q.length) { const [a, b] = q.pop(); if (a < 0 || b < 0 || a >= n || b >= n || frames[f][b * n + a] !== from) continue; frames[f][b * n + a] = ink; q.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]); } sfx('splash'); }
let last = null; const cell = (x, y) => { const r = board.getBoundingClientRect(); return [Math.floor(x / r.width * n), Math.floor(y / r.height * n)]; };
drag(board, {
  down(x, y) { const [a, b] = cell(x, y), v = frames[f][b * n + a]; if (tool === 'pick') { if (v) { ink = v; tool = 'pen'; kit(); sound.pop(); } return false; } remember(); if (tool === 'fill') { fill(a, b); after(); return false; } last = [a, b]; set(a, b); },
  move(x, y) { const [a, b] = cell(x, y), [p, q] = last, k = Math.max(Math.abs(a - p), Math.abs(b - q)); for (let i = 1; i <= k; i++) set(Math.round(p + (a - p) * i / k), Math.round(q + (b - q) * i / k)); last = [a, b]; },
  up() { after(); },
});
let praised = false;
function after() { shots(); save.set('draft', { n, frames }); if (guide && !praised && guide.every((v, i) => !v || frames[f][i] === v)) { praised = true; guide = null; sound.win(); toast('Perfect copy! Now change it and make it yours.', 5000); } }
function shots() { strip.replaceChildren(...[...frames.map((px, i) => { const t = h('canvas', { width: 64, height: 64 }); paint(t.getContext('2d'), px, 64); return h('button', { type: 'button', 'aria-label': `Picture ${i + 1}`, 'aria-pressed': String(i === f), onclick: () => { f = i; sound.tick(); shots(); } }, t); }), frames.length < 8 && h('button', { type: 'button', class: 'more', title: 'Another picture, to make it move', 'aria-label': 'Add a picture', onclick: () => { frames.splice(f + 1, 0, [...frames[f]]); f++; guide = null; sfx('snip'); after(); } }, '+'), frames.length > 1 && h('button', { type: 'button', class: 'more', 'aria-label': 'Take this picture out', onclick: () => { frames.splice(f, 1); f = Math.max(0, f - 1); past = []; after(); } }, '-')].filter(Boolean)); }
function kit() {
  tools.replaceChildren(...[['pen', 'Pen'], ['fill', 'Fill'], ['rub', 'Rubber'], ['pick', 'Pick up']].map(([k, t]) => h('button', { class: 'btn soft', type: 'button', 'aria-pressed': String(tool === k), onclick: () => { tool = k; kit(); sound.tick(); } }, t)), h('button', { class: 'btn soft', type: 'button', 'aria-pressed': String(mirror), onclick: () => { mirror = !mirror; kit(); sound.tick(); } }, 'Mirror'), button('Undo', () => { const p = past.pop(); if (!p) return; f = Math.min(p[0], frames.length - 1); frames[f] = p[1]; sfx('undo'); after(); }, { class: 'btn soft' }));
  wells.replaceChildren(...INK.map((v) => h('button', { type: 'button', class: 'well', style: `--c:${v}`, 'aria-label': `Colour ${v}`, 'aria-pressed': String(v === ink), onclick: () => { ink = v; if (tool === 'rub' || tool === 'pick') tool = 'pen'; kit(); sound.pop(); } })));
}
const thumb = () => { const t = h('canvas', { width: 192, height: 192 }), k = t.getContext('2d'); paint(k, frames[0], 192); k.globalCompositeOperation = 'destination-over'; k.fillStyle = '#e6e3f8'; k.fillRect(0, 0, 192, 192); return t.toDataURL('image/png'); };
function fresh(size, g = null) { n = size; frames = [blank()]; f = 0; past = []; guide = g; praised = false; made = { id: null, title: '', shared: false }; kit(); shots(); }
const used = () => frames.some((p) => p.some(Boolean));
async function start(size, g) { if (used() && !await sure('Start again?', 'This picture will go. Press Keep first if you want it later.', 'Start again')) return; fresh(size, g); sfx('page'); }
async function copyMe() {
  const { modal } = await import('/shared/fort.js'), d = modal('Copy one of these', h('p', 'Pick a pattern. Follow the coloured dots, one square at a time.'), h('div', { class: 'pats' }, PATTERNS.map((p) => { const t = h('canvas', { width: 96, height: 96 }), k = t.getContext('2d'), was = n; n = 16; paint(k, p.px, 96); n = was; return h('button', { type: 'button', onclick: async () => { d.close(); await start(16, p.px); } }, t, p.name); })));
}
async function load(id) { try { const m = id ? await api(`made/${id}`) : await open('pixel'); if (!m) return; n = m.data.n; frames = m.data.frames; f = 0; past = []; guide = null; made = { id: m.mine === false ? null : m.id, title: m.title, shared: m.shared }; shots(); kit(); } catch (e) { toast(e.message); } }
$('#main').append(h('div', { class: 'desk' }, h('div', { class: 'screen' }, board), h('div', { class: 'side' }, h('div', { class: 'show' }, dancer, h('div', { class: 'floor' })), h('div', { class: 'tray' }, wells, tools, strip), h('div', { class: 'row' }, button('Keep', async () => { const r = await keep('pixel', { data: { n, frames }, thumb: thumb(), ...made }); if (r) made = r; }), button('Open', () => load(), { class: 'btn soft' }), button('Copy a pattern', copyMe, { class: 'btn soft' }), button('New, chunky', () => start(12), { class: 'btn soft' }), button('New', () => start(16), { class: 'btn soft' }), button('New, tiny squares', () => start(24), { class: 'btn soft' })))));
// Your picture dances while you work. More than one frame, and it plays like a cartoon.
let clock = 0, lastT = performance.now(); (function loop(t) { const dt = Math.min(.1, (t - lastT) / 1000 || 0); lastT = t; if (!document.hidden) { clock += dt; playing = Math.floor(clock * 5) % frames.length; paint(dc, frames[playing], 160); if (!calm) { const b = Math.abs(Math.sin(clock * 5)); dancer.style.transform = `translateY(${-b * 26}px) scale(${1.06 - b * .08}, ${.94 + b * .08}) rotate(${Math.sin(clock * 2.5) * 6}deg)`; } draw(); } requestAnimationFrame(loop); })(lastT);
const link = /^#open\/(\d+)/.exec(location.hash), draft = await save.get('draft'); if (link) await load(link[1]); else if (draft?.frames) { n = draft.n; frames = draft.frames; } else { n = 16; frames = [[...PATTERNS[0].px]]; } kit(); shots();
