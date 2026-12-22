import { h, $, ready, stage, drag, button, toast, sayButton, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop } from '/shared/scenery.js';
import { RIGS } from './rigs.js';
await ready; backdrop({ from: '#17352f', to: '#2a7a68', shapes: ['ring', '+', 'square'], colours: ['#fff', '#ffd66b'], alpha: .12, n: 30 });
let stages = []; const main = $('#main'), stop = () => { for (const s of stages) s.running = false; stages = []; };
const fit = (c, w, hh, draw, pad = 0) => { const s = Math.min(w, hh) / (100 + pad); c.save(); c.translate((w - 100 * s) / 2, (hh - 100 * s) / 2); c.scale(s, s); draw(); c.restore(); return s; };
function menu() {
  stop(); document.title = 'How It Works'; const rows = Object.entries(RIGS).map(([id, r], i) => { const view = h('div'), s = r.start(); let t = i; const el = h('button', { class: 'peg', type: 'button', style: `--i:${i}`, onclick: () => { sfx('unlock'); location.hash = id; } }, view, r.name); // each machine shows off by itself
    requestAnimationFrame(() => stages.push(stage(view, (c, w, hh, dt) => { t += dt; if (!calm) { if (r.tap && Math.floor(t / 4) !== Math.floor((t - dt) / 4)) r.tap(s, 40, 50, () => {}); if (id === 'zip') r.move(s, 50, 50 + Math.sin(t) * 34, () => {}); if (id === 'lock' && !s.done) r.move(s, 12 + (t % 4) / 4 * 42, 60, () => {}); } c.fillStyle = r.col; c.fillRect(0, 0, w, hh); fit(c, w, hh, () => r.draw(c, s, calm ? 0 : dt), r.pad ?? 6); }))); return el; });
  main.replaceChildren(h('div', { class: 'bench' }, h('h1', 'How It Works'), h('p', { style: 'margin:0 auto' }, 'Pick something off the wall. We have already taken the lid off.'), h('div', { class: 'pegs' }, rows)));
}
function show(id) {
  const r = RIGS[id]; if (!r) return menu(); stop(); document.title = r.name; const s = r.start(), view = h('div', { class: 'view' }), items = r.steps.map((t) => h('li', t)), snd = (n, o) => sfx(n, o); let was = -1, moved = 0, at = [0, 0], from = null;
  const next = Object.keys(RIGS)[(Object.keys(RIGS).indexOf(id) + 1) % Object.keys(RIGS).length];
  main.replaceChildren(h('div', { class: 'rig' }, view, h('div', { class: 'side2' }, h('div', { class: 'row' }, h('h1', r.name), sayButton(() => r.steps.join(' '))), h('p', h('strong', r.tip)), h('ol', items), h('div', { class: 'row' }, button('Back to the wall', () => { location.hash = ''; }, { class: 'btn soft' }), button(RIGS[next].name, () => { sfx('whoosh'); location.hash = next; })))));
  const put = (x, y) => { const w = view.clientWidth, hh = view.clientHeight, k = Math.min(w, hh) / (100 + (r.pad ?? 6)); return [(x - (w - 100 * k) / 2) / k, (y - (hh - 100 * k) / 2) / k]; };
  stages.push(stage(view, (c, w, hh, dt) => { c.fillStyle = r.col; c.fillRect(0, 0, w, hh); c.strokeStyle = '#ffffff10'; c.lineWidth = 1; for (let x = 0; x < w; x += 34) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, hh); c.stroke(); } for (let y = 0; y < hh; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } fit(c, w, hh, () => r.draw(c, s, dt, snd), r.pad ?? 6); const n = r.step(s); if (n !== was) { was = n; items.forEach((e, i) => e.classList.toggle('on', i === n)); } }));
  drag(view, { down: (x, y) => { from = at = put(x, y); moved = 0; r.down?.(s, ...at); }, move: (x, y) => { at = put(x, y); moved = Math.max(moved, Math.hypot(at[0] - from[0], at[1] - from[1])); r.move?.(s, ...at, snd); }, up: () => { if (moved < 3) r.tap?.(s, ...at, snd); s.last = null; } });
}
const route = () => { const id = location.hash.slice(1); id ? show(id) : menu(); }; addEventListener('hashchange', route); route(); void toast;
