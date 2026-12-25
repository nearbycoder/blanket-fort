import { h, $, ready, stage, button, iconButton, modal, save, keep, api, sound, toast, sure, rnd, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { trace, COLS, ROWS, HUE, TURNS } from './light.js';
import { LEVELS, read } from './levels.js';
import { piece, flower, halo } from './draw.js';
await ready;
const TAU = Math.PI * 2, fx = sparks(), done = new Set(await save.get('done', []));
const GROUPS = [
  ['Mirrors', 0, '#8fb8ff'], ['Coloured glass', 6, '#ff8f8f'], ['Prisms', 10, '#c79aff'],
  ['Half mirrors', 14, '#ffa8d8'], ['Mixing light', 18, '#7fe0d0'], ['All together', 23, '#ffc46b'],
  ['Mirror maze', 30, '#66c2ff'], ['Stained glass', 40, '#ff7a90'], ['Prism garden', 50, '#b78aff'],
  ['Hall of splitters', 60, '#ff99cc'], ['Colour kitchen', 70, '#5ce0c8'], ['Grand greenhouse', 80, '#ffbb55'],
], NAMES = { lamp: 'Lamp', mirror: 'Mirror', split: 'Half', glass: 'Glass', prism: 'Prism', mix: 'Mixer', flower: 'Flower', pot: 'Pot' };
let S, W = 0, H = 0, C = 60, ox = 0, oy = 0, land = true, t = 0, level = 0, P = [], stock = [], T = trace([]), won = false, dawn = 0, carry = null, picked = null, armed = null, show = false, dance = false, beat = 0, bees = [], grown = new Map(), motes = [], made = { id: null, title: '', shared: false }, say = '';

// The bench is taller than it is wide. On a wide screen it lies down: across and down swap over.
const put = (x, y) => (land ? [ox + (y + .5) * C, oy + (x + .5) * C] : [ox + (x + .5) * C, oy + (y + .5) * C]), turnTo = (a) => (land ? Math.PI / 2 - a : a), dirA = (d) => turnTo(d * Math.PI / 4), leanA = (m) => turnTo(m * Math.PI / 8);
const cellAt = (X, Y) => { const a = Math.floor((X - ox) / C), b = Math.floor((Y - oy) / C), [x, y] = land ? [b, a] : [a, b]; return x >= 0 && y >= 0 && x < COLS && y < ROWS ? [x, y] : null; };
const angle = (p) => (p.k === 'lamp' || p.k === 'mix' ? dirA(p.a) : p.k === 'mirror' || p.k === 'split' ? leanA(p.a) : p.k === 'prism' ? (p.a ? Math.PI : 0) + (land ? Math.PI : 0) : 0);
const on = (x, y) => P.find((p) => p.x === x && p.y === y);

function relight(quiet) {
  const was = T, before = new Set(P.filter((p) => p.k === 'flower' && was?.got.get(p) === p.c)); T = trace(P); const next = new Map(); for (const b of T.beams) { const k = `${b.x0},${b.y0},${b.d},${b.c},${Math.round(b.x1 * 2)},${Math.round(b.y1 * 2)}`; b.key = k; next.set(k, grown.get(k) ?? 0); } grown = next;
  let n = 0; for (const p of P) if (p.k === 'flower') { const ok = T.got.get(p) === p.c; if (ok) n++; if (ok && !before.has(p) && !quiet) { sound.chime(n + 1); const [x, y] = put(p.x, p.y); fx.burst(x, y, { n: 22, colours: [HUE[p.c][1], '#fff'], speed: 170 }); if (bees.length < 14) bees.push({ x: x + rnd(-200, 200), y: -20, a: rnd(0, 6), f: p, s: rnd(.8, 1.2) }); } else if (!ok && T.got.get(p) && !quiet) p.sad = 1; }
  if (!show && T.won && !won && !quiet) win();
}
function win() {
  won = true; carry = null; done.add(level); save.set('done', [...done]); const i = level; setTimeout(() => { if (level !== i || show) return; sound.win(); say = LEVELS[level][1]; tray(); }, calm ? 200 : 700);
}
const fixed = () => read(LEVELS[level][2]).map((p) => ({ ...p, fix: 1 }));
function load(i) {
  level = i; show = dance = won = false; picked = armed = null; bees = []; grown.clear(); say = ''; save.set('at', i); const L = LEVELS[i], sol = read(L[3]); P = fixed(); stock = [];
  if (L[4]) P.push(...sol.map((p) => ({ ...p, a: (p.a + 3) % 8, stay: 1 }))); else stock = sol.map((p) => ({ ...p, a: 0 })).sort((a, b) => (a.k + a.c < b.k + b.c ? -1 : 1)); relight(true); top(); tray();
}
async function lights(data) { show = true; won = dance = false; picked = armed = null; bees = []; grown.clear(); say = ''; P = (data ?? await save.get('draft') ?? read(LEVELS[29][2] + ' ' + LEVELS[29][3])).map((p) => ({ ...p })); relight(true); top(); tray(); }
const draft = () => { if (show) save.set('draft', P.map(({ k, x, y, a, c }) => ({ k, x, y, a, c }))); };

// ---------- drawing
let back = null; const stars = Array.from({ length: 70 }, () => [Math.random(), Math.random() * .8, rnd(.6, 2), rnd(0, 6)]);
function house(c) { // a greenhouse at night, painted once for each size
  const key = W + 'x' + H; if (back?.key !== key) { const d = Math.min(2, devicePixelRatio || 1); back = { key, cv: h('canvas', { width: W * d, height: H * d }) }; const x = back.cv.getContext('2d'); x.scale(d, d);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#120c3c'); g.addColorStop(.6, '#2a2470'); g.addColorStop(1, '#3a3a86'); x.fillStyle = g; x.fillRect(0, 0, W, H); for (const [a, b, r] of stars) { x.fillStyle = '#ffffffb0'; x.beginPath(); x.arc(a * W, b * H, r * .7, 0, 7); x.fill(); }
    const mx = W * .86, my = H * .17; x.fillStyle = '#fff3c26e'; x.beginPath(); x.arc(mx, my, 62, 0, 7); x.fill(); x.fillStyle = '#fff3c2'; x.beginPath(); x.arc(mx, my, 40, 0, 7); x.fill(); x.fillStyle = '#eeda98'; for (const [a, b, r] of [[-12, -8, 8], [14, 10, 6], [8, -18, 4]]) { x.beginPath(); x.arc(mx + a, my + b, r, 0, 7); x.fill(); }
    x.fillStyle = '#1c1a52'; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W + 20; i += 20) x.lineTo(i, H * .74 + Math.sin(i * .008) * 30 + Math.sin(i * .021) * 12); x.lineTo(W, H); x.fill();
    x.strokeStyle = '#8fc9b84d'; x.lineWidth = 7; x.beginPath(); const n = Math.max(4, Math.round(W / 190)); for (let i = 0; i <= n; i++) { const q = i / n * W; x.moveTo(q, H); x.lineTo(q, H * .16); x.quadraticCurveTo(q, 0, W / 2 + (q - W / 2) * .5, -30); } x.moveTo(0, H * .36); x.lineTo(W, H * .36); x.moveTo(0, H * .16); x.lineTo(W, H * .16); x.stroke(); x.strokeStyle = '#ffffff18'; x.lineWidth = 2; x.stroke(); }
  c.drawImage(back.cv, 0, 0, W, H);
  if (dawn > .01) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(74,140,220,${dawn * .55})`); g.addColorStop(.6, `rgba(255,170,150,${dawn * .5})`); g.addColorStop(1, `rgba(255,220,130,${dawn * .6})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // plants hanging about at the edges
  for (let i = 0; i < 8; i++) { const left = i % 2, x = left ? 10 + (i >> 1) * 26 : W - 10 - (i >> 1) * 26, l = H * (.34 - (i >> 1) * .07), s = Math.sin(t * .7 + i) * 7; c.strokeStyle = ['#1f7a58', '#2f9e5a'][i & 1]; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, -5); c.quadraticCurveTo(x + s, l * .5, x + s * 1.6, l); c.stroke(); c.fillStyle = c.strokeStyle; for (let j = 1; j < 9; j++) { const k = j / 9, X = x + s * k * 1.6, Y = l * k; c.beginPath(); c.ellipse(X + (j % 2 ? 9 : -9), Y, 10, 5, j % 2 ? .5 : -.5, 0, 7); c.fill(); } }
}
function bench(c) {
  const w = (land ? ROWS : COLS) * C, hh = (land ? COLS : ROWS) * C; c.fillStyle = '#0a0828'; c.beginPath(); c.roundRect(ox - 10, oy - 4, w + 20, hh + 18, 26); c.fill(); c.fillStyle = '#6a4fc0'; c.beginPath(); c.roundRect(ox - 10, oy - 10, w + 20, hh + 20, 26); c.fill(); c.fillStyle = `rgb(${27 + dawn * 24},${24 + dawn * 24},${74 + dawn * 34})`; c.beginPath(); c.roundRect(ox - 3, oy - 3, w + 6, hh + 6, 20); c.fill();
  c.save(); c.clip(); c.fillStyle = '#ffffff09'; for (let i = 0; i < (land ? ROWS : COLS); i++) for (let j = i % 2; j < (land ? COLS : ROWS); j += 2) c.fillRect(ox + i * C, oy + j * C, C, C); c.restore();
  c.fillStyle = '#ffffff16'; for (let i = 0; i <= (land ? ROWS : COLS); i++) for (let j = 0; j <= (land ? COLS : ROWS); j++) { c.beginPath(); c.arc(ox + i * C, oy + j * C, 1.8, 0, 7); c.fill(); }
}
function beams(c, dt) {
  c.save(); c.beginPath(); c.roundRect(ox - 3, oy - 3, (land ? ROWS : COLS) * C + 6, (land ? COLS : ROWS) * C + 6, 20); c.clip(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; const wob = 1 + Math.sin(t * 7) * .06;
  for (const b of T.beams) {
    const g = grown.get(b.key) ?? 1; if (g < 1) grown.set(b.key, Math.min(1, g + dt * (calm ? 9 : 4))); const [x0, y0] = put(b.x0, b.y0), [xe, ye] = put(b.x1, b.y1), x1 = x0 + (xe - x0) * g, y1 = y0 + (ye - y0) * g, col = HUE[b.c][1], k = .35 + .65 * b.i;
    c.strokeStyle = col; c.globalAlpha = .12 * k; c.lineWidth = C * .42 * wob; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.globalAlpha = .3 * k; c.lineWidth = C * .19 * wob; c.stroke(); c.globalAlpha = .95 * k; c.lineWidth = C * .075; c.stroke(); c.strokeStyle = '#fff'; c.globalAlpha = .55 * k; c.lineWidth = C * .025; c.stroke(); c.globalAlpha = 1;
    if (b.end && g >= 1) halo(c, col, xe, ye, C * .4, .5 * k); if (!calm && motes.length < 90 && Math.random() < dt * 2.5) { const q = Math.random(); motes.push({ x: x0 + (xe - x0) * q + rnd(-6, 6), y: y0 + (ye - y0) * q + rnd(-6, 6), vx: rnd(-7, 7), vy: rnd(-12, 2), l: 1.6, c: col, r: rnd(.8, 2.2) }); }
  }
  for (const p of P) if (p.k === 'prism' && T.touched.has(p)) { // the colours in between, fanned out for a moment before they part
    const o = T.beams.filter((b) => b.x0 === p.x && b.y0 === p.y), r = o.find((b) => b.c === 1), v = o.find((b) => b.c === 4); if (!r || !v) continue; const [x, y] = put(p.x, p.y), a = dirA(r.d); let z = dirA(v.d) - a; z = Math.atan2(Math.sin(z), Math.cos(z)); for (let i = 0; i < 14; i++) { c.fillStyle = `hsla(${i * 19},100%,60%,.17)`; c.beginPath(); c.moveTo(x, y); c.arc(x, y, C * (.98 + Math.sin(t * 3 + i) * .03), a + z * i / 14 - .03, a + z * (i + 1) / 14 + .03, z < 0); c.fill(); } }
  for (const p of T.touched) { const [x, y] = put(p.x, p.y); if (p.k !== 'flower' && p.k !== 'pot') halo(c, '#ffffff', x, y, C * .34, .4 + Math.sin(t * 9 + p.x) * .1); }
  motes = motes.filter((m) => { m.l -= dt; m.x += m.vx * dt; m.y += m.vy * dt; c.globalAlpha = clamp(m.l, 0, .8); c.fillStyle = m.c; c.beginPath(); c.arc(m.x, m.y, m.r, 0, 7); c.fill(); return m.l > 0; }); c.globalAlpha = 1; c.restore();
}
function draw(c, w, hh, dt) {
  if (W !== w || H !== hh) { W = w; H = hh; } land = W > H; const foot = W < 600 ? 178 : 112, head = 66, cols = land ? ROWS : COLS, rows = land ? COLS : ROWS; C = Math.min((W - 28) / cols, (H - foot - head) / rows, 92); ox = (W - C * cols) / 2; oy = head + (H - foot - head - C * rows) / 2;
  t += dt; dawn += ((won ? 1 : 0) - dawn) * Math.min(1, dt * 1.2); if (dance) { beat -= dt; if (beat < 0) { beat = .55; const m = P.filter((p) => TURNS[p.k] && p.k !== 'lamp'); if (m.length) { for (const p of m) if (Math.random() < .6) p.a = (p.a + 1) % TURNS[p.k]; relight(true); sound.chime(Math.floor(rnd(0, 6))); } } }
  house(c); bench(c); fx.before(c); if (armed || carry) { const q = carry && cellAt(carry.X, carry.Y); if (q && (!on(...q))) { const [x, y] = put(...q); c.fillStyle = '#ffd23a40'; c.beginPath(); c.roundRect(x - C * .46, y - C * .46, C * .92, C * .92, C * .2); c.fill(); } }
  const stamp = (p, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(C * s, C * s); if (p.k === 'flower') flower(c, p, p.open ?? 0, t, p.sad ?? 0); else { const a = angle(p); p.show ??= a; let e = a - p.show; e = Math.atan2(Math.sin(e), Math.cos(e)); p.show += e * Math.min(1, dt * 16); piece(c, p, p.show, t, T.touched.has(p) ? 1 : 0); } c.restore(); };
  for (const p of P) if (p.k === 'pot' || p.k === 'flower') { const [x, y] = put(p.x, p.y); if (p.k === 'flower') { const ok = T.got.get(p) === p.c; p.open = clamp((p.open ?? 0) + (ok ? 2.4 : -2.4) * dt, 0, 1); p.sad = Math.max(0, (p.sad ?? 0) - dt); if (p.open > .05) { c.globalCompositeOperation = 'lighter'; halo(c, HUE[p.c][1], x, y, C * .95 * p.open, .55); c.globalCompositeOperation = 'source-over'; } } }
  beams(c, dt);
  for (const p of P) { if (p === carry?.p) continue; const [x, y] = put(p.x, p.y); if (p === picked) { c.strokeStyle = '#ffd23a'; c.lineWidth = 3; c.setLineDash([7, 6]); c.lineDashOffset = -t * 22; c.beginPath(); c.roundRect(x - C * .48, y - C * .48, C * .96, C * .96, C * .22); c.stroke(); c.setLineDash([]); } stamp(p, x + (p.no > 0 ? Math.sin(t * 50) * 4 : 0), y, 1); p.no = Math.max(0, (p.no ?? 0) - dt); if (p.stay && !won) { c.strokeStyle = `rgba(255,210,58,${.5 + Math.sin(t * 4) * .3})`; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, C * .47, t % TAU, t % TAU + 1.5); c.stroke(); c.beginPath(); c.arc(x, y, C * .47, t % TAU + 3.14, t % TAU + 4.64); c.stroke(); } }
  for (const b of bees) { const [fx0, fy0] = put(b.f.x, b.f.y), k = b.a += dt * b.s * 1.6, X = fx0 + Math.cos(k) * C * .75, Y = fy0 - C * .1 + Math.sin(k * 2) * C * .38, px = b.x; b.x += (X - b.x) * Math.min(1, dt * 2.4); b.y += (Y - b.y) * Math.min(1, dt * 2.4); const s = C / 78; c.save(); c.translate(b.x, b.y); c.scale(b.x < px ? -s : s, s); c.fillStyle = '#ffffffb0'; for (const q of [-1, 1]) { c.beginPath(); c.ellipse(q * 3 - 1, -9, 4, 8 * Math.abs(Math.sin(t * 40)) + 2, q * .4, 0, 7); c.fill(); } c.fillStyle = '#ffd23a'; c.beginPath(); c.ellipse(0, 0, 11, 8, 0, 0, 7); c.fill(); c.fillStyle = '#2a1c50'; c.fillRect(-4, -7.500, 3.500, 15); c.fillRect(2, -7, 3, 14); c.beginPath(); c.arc(8, -2, 1.7, 0, 7); c.fill(); c.restore(); }
  if (carry) { c.globalAlpha = .9; stamp(carry.p, carry.X, carry.Y - (carry.touch ? 34 : 0), 1.18); c.globalAlpha = 1; } fx.draw(c, dt); fx.after(c);
}

// ---------- hands
const main = $('#main'), view = h('div', { class: 'full' }), head = h('div', { class: 'top' }), foot = h('div', { class: 'tray', role: 'toolbar' }); main.append(view); S = stage(view, draw); view.append(head, foot);
const here = (e) => { const r = S.canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, free = (p) => !p.fix && !p.stay;
const turn = (p, n = 1) => { const m = TURNS[p.k]; if (!m) return; p.a = (p.a + n + m) % m; sfx('click-switch', { vol: .5, rate: 1 + p.a * .04 }); relight(); draft(); };
function start(e, p, from) { const [X, Y] = here(e); carry = { p, X, Y, sx: X, sy: Y, from, moved: false, touch: e.pointerType === 'touch', id: e.pointerId }; }
S.canvas.addEventListener('pointerdown', (e) => {
  if (carry || won) return; const q = cellAt(...here(e)); if (!q) { picked = armed = null; tray(); return; } const p = on(...q); e.preventDefault();
  if (armed && !p) { const n = armed; armed = null; drop(n.make ? { ...n.p } : n.p, q); if (!n.make) stock.splice(stock.indexOf(n.p), 1); tray(); return; }
  if (!p) { if (picked) { picked = null; tray(); } return; } armed = null; if (p.fix || (p.stay && !TURNS[p.k])) { p.no = .3; sfx('bump', { vol: .25 }); return; } start(e, p, 'board');
});
addEventListener('pointermove', (e) => { if (carry?.id !== e.pointerId) return; const [X, Y] = here(e); carry.X = X; carry.Y = Y; if (!carry.moved && Math.hypot(X - carry.sx, Y - carry.sy) > 9) { if (carry.p.stay) { carry = null; return; } carry.moved = true; if (carry.from === 'board') { P = P.filter((q) => q !== carry.p); relight(true); } sfx('piece-slide', { vol: .4 }); } });
function drop(p, q) { p.x = q[0]; p.y = q[1]; p.show = undefined; P.push(p); picked = p; sfx('piece-place', { vol: .7 }); relight(); draft(); }
const finish = (e) => {
  if (carry?.id !== e.pointerId) return; const c = carry; carry = null; if (!c.moved) { if (c.from === 'board') { picked = c.p; if (TURNS[c.p.k]) turn(c.p); else sfx('pop', { vol: .4 }); } else { armed = armed?.kind === c.kind ? null : { p: c.p, make: c.make, kind: c.kind }; picked = null; } tray(); return; }
  const q = cellAt(c.X, c.Y - (c.touch ? 34 : 0)), there = q && on(...q); if (q && !there) { if (c.from === 'tray' && !c.make) stock.splice(stock.indexOf(c.p), 1); drop(c.p, q); } else if (c.from === 'board') { if (there || (q && !show)) { P.push(c.p); sfx('bump', { vol: .3 }); } else { if (!show) stock.push(c.p); sfx('undo', { vol: .6 }); picked = null; } relight(); draft(); } else sfx('undo', { vol: .5 }); tray();
};
addEventListener('pointerup', finish); addEventListener('pointercancel', finish);
addEventListener('keydown', (e) => { if (!picked || won || e.target !== document.body) return; if (e.key === 'ArrowRight') turn(picked); if (e.key === 'ArrowLeft') turn(picked, -1); if (/^(Delete|Backspace)$/.test(e.key) && free(picked)) bin(); });
const bin = () => { P = P.filter((p) => p !== picked); if (!show) stock.push(picked); picked = null; sfx('undo'); relight(); draft(); tray(); };

// ---------- buttons
const small = (p) => { const cv = h('canvas', { width: 88, height: 88 }), c = cv.getContext('2d'); c.translate(44, 44); c.scale(84, 84); if (p.k === 'flower') flower(c, { ...p, x: 0, y: 0 }, 1, 0); else piece(c, { ...p, x: 0, y: 0, fix: 0 }, p.k === 'mirror' || p.k === 'split' ? -.78 : 0, 0, 1); return cv; };
function bit(p, n, make) {
  const kind = p.k + p.c, b = h('button', { class: 'bit', type: 'button', 'aria-pressed': String(armed?.kind === kind), 'aria-label': `${p.c && p.k !== 'mix' ? HUE[p.c][0] + ' ' : ''}${NAMES[p.k]}${n ? `, ${n} left` : ''}`, onpointerdown: (e) => { if (carry) return; e.preventDefault(); const q = make ? { ...p } : p; q.show = undefined; start(e, q, 'tray'); carry.make = make; carry.kind = kind; }, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); armed = { p: make ? { ...p } : p, make, kind }; tray(); } } }, small(p), NAMES[p.k], n > 1 && h('i', String(n))); return b;
}
let tint = 1;
function tray() {
  if (show) { const colour = picked && ['lamp', 'glass', 'flower'].includes(picked.k), kinds = [{ k: 'lamp', a: 0, c: 7 }, { k: 'mirror', a: 2, c: 0 }, { k: 'split', a: 2, c: 0 }, { k: 'glass', a: 0, c: tint }, { k: 'prism', a: 0, c: 0 }, { k: 'mix', a: 0, c: 0 }, { k: 'flower', a: 0, c: 3 }, { k: 'pot', a: 3, c: 0 }]; foot.replaceChildren(...(picked ? [TURNS[picked.k] && button('Turn', () => turn(picked)), colour && button('Colour', () => { picked.c = picked.c % 7 + 1; if (picked.k === 'glass') { if (picked.c === 7) picked.c = 1; tint = picked.c; } sfx('pop'); relight(); draft(); }), button('Take it off', bin, { class: 'btn soft' }), button('Done', () => { picked = null; tray(); }, { class: 'btn soft' })] : kinds.map((p) => bit(p, 0, true))).filter(Boolean)); return; }
  if (won) { const next = LEVELS.findIndex((_, i) => i > level && !done.has(i)), n = next < 0 ? level + 1 : next; foot.replaceChildren(h('p', say), ...(say ? [level < LEVELS.length - 1 || next >= 0 ? button('Next', () => load(clamp(n, 0, LEVELS.length - 1)), { class: 'btn' }) : button('Make a light show', () => lights())] : [])); return; }
  const seen = new Map(); for (const p of stock) { const k = p.k + p.c; seen.set(k, [...(seen.get(k) ?? []), p]); }
  foot.replaceChildren(...(LEVELS[level][4] ? [h('p', 'Tap the mirrors to turn them. Send the light to the sleepy flowers.')] : [...[...seen.values()].map((l) => bit(l[0], l.length)), ...(stock.length ? [] : [h('p', 'Tap to turn. Drag to move.')])])); if (level === 2 && stock.length) foot.append(h('p', 'Drag this onto the bench, then tap it to turn it.'));
}
function hint() { // puts one piece where it goes
  if (won) return; const sol = read(LEVELS[level][3]), miss = sol.find((s) => !P.some((p) => !p.fix && p.k === s.k && p.c === s.c && p.x === s.x && p.y === s.y && p.a === s.a)); if (!miss) return; const right = (p) => sol.some((s) => p.k === s.k && p.c === s.c && p.x === s.x && p.y === s.y && p.a === s.a);
  const there = on(miss.x, miss.y); if (there && !there.fix && !(there.k === miss.k && there.c === miss.c)) { P = P.filter((p) => p !== there); stock.push(there); } let p = there?.k === miss.k && there.c === miss.c ? there : null; if (!p) { const i = stock.findIndex((q) => q.k === miss.k && q.c === miss.c); if (i >= 0) [p] = stock.splice(i, 1); else p = P.find((q) => !q.fix && q.k === miss.k && q.c === miss.c && !right(q)); if (!P.includes(p)) P.push(p); } Object.assign(p, { x: miss.x, y: miss.y, a: miss.a, show: undefined }); const [x, y] = put(p.x, p.y); fx.burst(x, y, { n: 26 }); sfx('magic', { vol: .6 }); picked = armed = null; relight(); tray();
}
function menu() {
  const d = modal('Which flowers are sleepy?', ...GROUPS.flatMap(([n, a, col], g) => [h('h3', n), h('div', { class: 'levels', style: `--p:${col}` }, LEVELS.slice(a, GROUPS[g + 1]?.[1] ?? LEVELS.length).map((l, i) => h('button', { type: 'button', class: done.has(a + i) ? 'done' : '', title: l[0], 'aria-label': `Puzzle ${a + i + 1}, ${l[0]}`, onclick: () => { d.close(); load(a + i); } }, String(a + i + 1))))]), button('Make my own light show', () => { d.close(); lights(); }));
}
function top() {
  head.replaceChildren(h('button', { class: 'name', type: 'button', onclick: menu }, show ? 'Light show' : LEVELS[level][0], h('small', show ? 'Anything goes' : `Puzzle ${level + 1} of ${LEVELS.length}`)), h('div', { class: 'row' }, ...(show ? [button(dance ? 'Stop' : 'Dance', () => { dance = !dance; if (!dance) draft(); top(); }), button('Keep', async () => { picked = null; await new Promise((r) => setTimeout(r, 60)); const r = await keep('lightshow', { data: { P: P.map(({ k, x, y, a, c }) => ({ k, x, y, a, c })) }, thumb: thumb(), ...made }); if (r) made = r; }), iconButton('bin', 'Start again', async () => { if (!P.length || await sure('Clear the bench?', 'Everything goes back in the drawer.', 'Clear it')) { P = []; picked = null; made = { id: null, title: '', shared: false }; relight(true); draft(); tray(); } }, { class: 'btn round soft', style: 'width:44px;height:44px' })] : [button('Hint', hint, { class: 'btn soft' }), button('Light show', () => lights(), { class: 'btn soft' })])));
}
const thumb = () => { const q = h('canvas', { width: 240, height: 180 }), k = S.canvas.width / W, w = (land ? ROWS : COLS) * C, hh = (land ? COLS : ROWS) * C, z = Math.max(240 / w, 180 / hh); q.getContext('2d').drawImage(S.canvas, (ox + w / 2 - 120 / z) * k, (oy + hh / 2 - 90 / z) * k, 240 / z * k, 180 / z * k, 0, 0, 240, 180); return q.toDataURL('image/webp', .85); };
const link = /^#open\/(\d+)/.exec(location.hash), saved = link && await api(`made/${link[1]}`).catch(() => null);
if (saved) { made = { id: saved.mine === false ? null : saved.id, title: saved.title, shared: saved.shared }; lights(saved.data.P); } else load(clamp(await save.get('at', 0), 0, LEVELS.length - 1));
