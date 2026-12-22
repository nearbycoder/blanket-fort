import { h, $, ready, stage, drag, button, keep, open, save, sound, toast, api, clamp, rnd, sure } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
await ready;
const W = 720, H = 760, R = 10, HUE = ['#ff5f7a', '#ffd23a', '#5fd0ff', '#8be07a', '#c79aff', '#ff9d4a'], NOTES = [0, 2, 4, 7, 9, 12, 14, 16];
// Puzzles: where marbles come in, where the bucket is, and what is in the way: [x1, y1, x2, y2]
const LEVELS = [
  { name: 'Say hello to a plank', in: 160, out: [540, 690], walls: [] }, { name: 'Over the wall', in: 120, out: [600, 690], walls: [[370, 420, 370, 740]] }, { name: 'Zig, then zag', in: 360, out: [360, 690], walls: [[250, 330, 470, 330]] },
  { name: 'Through the gap', in: 100, out: [620, 690], walls: [[300, 60, 300, 330], [300, 450, 300, 740]] }, { name: 'The long way down', in: 620, out: [620, 690], walls: [[440, 250, 720, 250], [0, 440, 250, 440], [540, 560, 720, 560]] }, { name: 'Up on a shelf', in: 110, out: [610, 430], walls: [[540, 480, 690, 480]] },
  { name: 'Three chimneys', in: 360, out: [90, 690], walls: [[180, 380, 180, 740], [320, 520, 320, 740], [250, 220, 460, 260]] }, { name: 'Pinball weather', in: 360, out: [640, 690], walls: [[220, 240, 280, 240], [420, 240, 480, 240], [320, 380, 400, 380], [540, 420, 540, 620]] }, { name: 'The tiny doorway', in: 80, out: [640, 690], walls: [[0, 360, 430, 360], [500, 360, 720, 360]] }, { name: 'Nobody knows how', in: 640, out: [80, 690], walls: [[560, 180, 560, 420], [380, 60, 380, 280], [380, 420, 380, 740], [180, 280, 180, 520]] },
];
let level = null, parts = [], balls = [], pour = false, wait = 0, picked = null, grab = null, home = 0, won = false, t = 0, S, k = 1, ox = 0, oy = 0, made = { id: null, title: '', shared: false };
const fx = sparks(), doneSet = new Set(await save.get('done', []));
const world = () => level ?? { in: 360, out: null, walls: [] };
const segs = (p) => { const c = Math.cos(p.a), s = Math.sin(p.a); if (p.t === 'plank') return [[p.x - c * 75, p.y - s * 75, p.x + c * 75, p.y + s * 75]]; if (p.t === 'spinner') return [0, 1].map((i) => { const a = p.a + i * Math.PI / 2; return [p.x - Math.cos(a) * 52, p.y - Math.sin(a) * 52, p.x + Math.cos(a) * 52, p.y + Math.sin(a) * 52]; }); if (p.t === 'funnel') return [[-70, -40, -17, 22], [70, -40, 17, 22]].map(([a, b, d, e]) => [p.x + a * c - b * s, p.y + a * s + b * c, p.x + d * c - e * s, p.y + d * s + e * c]); return []; };
const round = { bell: 24, bouncer: 27 };
function hit(b, x1, y1, x2, y2, bounce, spin = 0, px = 0, py = 0) {
  const dx = x2 - x1, dy = y2 - y1, u = clamp(((b.x - x1) * dx + (b.y - y1) * dy) / (dx * dx + dy * dy), 0, 1), nx = b.x - x1 - dx * u, ny = b.y - y1 - dy * u, d = Math.hypot(nx, ny), r = R + 5; if (d >= r || !d) return;
  const X = nx / d, Y = ny / d; b.x += X * (r - d); b.y += Y * (r - d); const cx = x1 + dx * u - px, cy = y1 + dy * u - py, wx = -spin * cy, wy = spin * cx, v = (b.vx - wx) * X + (b.vy - wy) * Y; if (v < 0) { b.vx -= (1 + bounce) * v * X; b.vy -= (1 + bounce) * v * Y; if (v < -170) sfx('knock', { vol: Math.min(.5, -v / 1600), rate: 1.5 + Math.random() * .3, pan: b.x / W - .5 }); }
}
function step(dt) {
  for (const p of parts) { p.glow = Math.max(0, (p.glow ?? 0) - dt * 3); if (p.t === 'spinner') p.a += dt * 1.7; }
  if (pour) { wait -= dt; if (wait <= 0 && balls.length < 70) { wait = .55; balls.push({ x: world().in + rnd(-3, 3), y: 34, vx: rnd(-8, 8), vy: 30, c: HUE[Math.floor(Math.random() * 6)], a: 0, rang: null, still: 0 }); sfx('pop', { vol: .3, rate: 1.4 }); } }
  const n = 5, q = dt / n, out = world().out;
  for (let i = 0; i < n; i++) for (const b of balls) {
    b.vy += 980 * q; b.x += b.vx * q; b.y += b.vy * q; b.a += b.vx * q / R;
    if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx) * .5; } if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx) * .5; }
    for (const w of world().walls) hit(b, ...w, .25);
    for (const p of parts) { if (Math.abs(p.x - b.x) > 110 || Math.abs(p.y - b.y) > 110) continue; for (const s of segs(p)) hit(b, ...s, .22, p.t === 'spinner' ? 1.7 : 0, p.x, p.y);
      if (round[p.t]) { const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy) || 1; if (p.t === 'bell') { if (d < 34 && b.rang !== p) { b.rang = p; p.glow = 1; sfx('chime', { rate: 2 ** (NOTES[clamp(Math.floor((H - p.y) / H * 8), 0, 7)] / 12), pan: p.x / W - .5 }); fx.burst(p.x, p.y, { n: 7, shapes: ['note', 'star'], speed: 150 }); } else if (d > 44 && b.rang === p) b.rang = null; } else if (d < 27 + R) { b.x = p.x + dx / d * (27 + R); b.y = p.y + dy / d * (27 + R); const v = (b.vx * dx + b.vy * dy) / d; if (v < 0) { b.vx -= 2 * v * dx / d; b.vy -= 2 * v * dy / d; } b.vx += dx / d * 210; b.vy += dy / d * 210; if (p.glow < .6) sfx('boing', { vol: .5, rate: rnd(.95, 1.25) }); p.glow = 1; } } }
    if (out) { const [X, Y] = out; hit(b, X - 58, Y - 34, X - 42, Y + 44, .1); hit(b, X + 58, Y - 34, X + 42, Y + 44, .1); if (Math.abs(b.x - X) < 44 && b.y > Y + 14 && b.y < Y + 60) { b.gone = true; home++; fx.burst(b.x, b.y, { n: 12, colours: [b.c, '#fff'] }); sfx('coin', { rate: .9 + Math.min(home, 10) * .05 }); sfx('marble', { vol: .35 }); if (home === 5 && !won) win(); } }
    if (b.y > H + 40) b.gone = true; b.still = Math.hypot(b.vx, b.vy) < 9 ? b.still + q : 0; if (b.still > 3) b.gone = true;
  }
  for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) { const a = balls[i], b = balls[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d < R * 2 && d) { const m = (R * 2 - d) / 2, X = dx / d, Y = dy / d; a.x -= X * m; a.y -= Y * m; b.x += X * m; b.y += Y * m; const v = (b.vx - a.vx) * X + (b.vy - a.vy) * Y; if (v < 0) { a.vx += v * X * .9; a.vy += v * Y * .9; b.vx -= v * X * .9; b.vy -= v * Y * .9; } } }
  balls = balls.filter((b) => !b.gone);
}
function win() { won = true; doneSet.add(LEVELS.indexOf(level)); save.set('done', [...doneSet]); sound.win(); setTimeout(() => { bar(); toast('Five marbles home! On to the next one?', 5000); }, 500); }
const wood = (c, x1, y1, x2, y2, col, dark, w = 13) => { c.lineCap = 'round'; c.strokeStyle = dark; c.lineWidth = w + 5; c.beginPath(); c.moveTo(x1, y1 + 3); c.lineTo(x2, y2 + 3); c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.strokeStyle = '#ffffff55'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x1, y1 - 3); c.lineTo(x2, y2 - 3); c.stroke(); };
function draw(c, w, hh, dt) {
  t += dt; step(dt); k = Math.min(w / W, hh / H); ox = (w - W * k) / 2; oy = (hh - H * k) / 2; c.clearRect(0, 0, w, hh); c.save(); c.translate(ox, oy); c.scale(k, k);
  c.fillStyle = '#f6e2bd'; c.beginPath(); c.roundRect(0, 0, W, H, 26); c.fill(); c.save(); c.clip(); c.fillStyle = '#d9b98066'; for (let y = 30; y < H; y += 40) for (let x = 30; x < W; x += 40) { c.beginPath(); c.arc(x, y, 3.2, 0, 7); c.fill(); }
  for (const [a, b, d, e] of world().walls) wood(c, a, b, d, e, '#8d97b8', '#4d5675', 15);
  const out = world().out; if (out) { const [X, Y] = out; c.fillStyle = '#b93a48'; c.beginPath(); c.moveTo(X - 58, Y - 34); c.lineTo(X + 58, Y - 34); c.lineTo(X + 42, Y + 48); c.lineTo(X - 42, Y + 48); c.fill(); c.fillStyle = '#e4566a'; c.fillRect(X - 62, Y - 40, 124, 14); c.fillStyle = '#fff'; c.font = '400 32px "Bagel Fat One"'; c.textAlign = 'center'; c.fillText(won ? 'Yay!' : `${Math.min(home, 5)}/5`, X, Y + 22); }
  for (const p of parts) {
    if (p === picked) { c.strokeStyle = '#3f6fd8'; c.lineWidth = 4; c.setLineDash([9, 8]); c.lineDashOffset = -t * 30; c.beginPath(); c.arc(p.x, p.y, round[p.t] ? 42 : 88, 0, 7); c.stroke(); c.setLineDash([]); }
    if (p.t === 'plank') wood(c, ...segs(p)[0], '#e08a3c', '#9c5518'); else if (p.t === 'funnel') segs(p).forEach((s) => wood(c, ...s, '#4bb39a', '#216b5a')); else if (p.t === 'spinner') { segs(p).forEach((s) => wood(c, ...s, '#a877e8', '#5f35a0', 11)); c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(p.x, p.y, 11, 0, 7); c.fill(); }
    else if (p.t === 'bouncer') { const g = 27 + p.glow * 9; c.fillStyle = '#b32b6d'; c.beginPath(); c.arc(p.x, p.y + 3, g, 0, 7); c.fill(); c.fillStyle = '#ff5fa8'; c.beginPath(); c.arc(p.x, p.y, g, 0, 7); c.fill(); c.fillStyle = '#ffd0e6'; c.beginPath(); c.arc(p.x, p.y, g * .55, 0, 7); c.fill(); c.fillStyle = '#1d2350'; for (const s of [-1, 1]) { c.beginPath(); c.arc(p.x + s * 6, p.y - 2, 2.6, 0, 7); c.fill(); } }
    else { c.save(); c.translate(p.x, p.y - 22); c.rotate(Math.sin(t * 22) * p.glow * .4); c.fillStyle = p.glow > .1 ? '#fff0a0' : '#ffc93a'; c.strokeStyle = '#a86c08'; c.lineWidth = 3; c.beginPath(); c.moveTo(-24, 38); c.quadraticCurveTo(-18, 26, -17, 14); c.quadraticCurveTo(-15, -4, 0, -4); c.quadraticCurveTo(15, -4, 17, 14); c.quadraticCurveTo(18, 26, 24, 38); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#a86c08'; c.beginPath(); c.arc(0, 43, 6, 0, 7); c.fill(); c.restore(); }
  }
  const X = world().in; c.fillStyle = '#3b4a86'; c.beginPath(); c.roundRect(X - 26, -10, 52, 34, 8); c.fill(); c.fillStyle = '#5d6fb8'; c.beginPath(); c.roundRect(X - 32, 14, 64, 14, 6); c.fill();
  for (const b of balls) { c.fillStyle = b.c; c.beginPath(); c.arc(b.x, b.y, R, 0, 7); c.fill(); c.save(); c.translate(b.x, b.y); c.rotate(b.a); c.strokeStyle = '#ffffff90'; c.lineWidth = 3; c.beginPath(); c.arc(-2, 0, R * .6, -1, 1.4); c.stroke(); c.restore(); c.fillStyle = '#ffffffd0'; c.beginPath(); c.arc(b.x - 3, b.y - 4, 2.4, 0, 7); c.fill(); }
  fx.draw(c, dt); c.restore(); c.strokeStyle = '#8a5a30'; c.lineWidth = 12; c.beginPath(); c.roundRect(0, 0, W, H, 26); c.stroke(); c.restore();
}
const view = h('div', { class: 'peg' }), kit = h('div', { class: 'kit' }), head = h('div', { class: 'top' }); $('#main').append(h('div', { class: 'room' }, head, view, kit)); S = stage(view, draw);
const at = (x, y) => [(x - ox) / k, (y - oy) / k];
drag(S.canvas, {
  down(x, y) { const [a, b] = at(x, y), p = [...parts].reverse().find((q) => Math.hypot(q.x - a, q.y - b) < (round[q.t] ? 42 : 60) || segs(q).some(([x1, y1, x2, y2]) => { const dx = x2 - x1, dy = y2 - y1, u = clamp(((a - x1) * dx + (b - y1) * dy) / (dx * dx + dy * dy), 0, 1); return Math.hypot(a - x1 - dx * u, b - y1 - dy * u) < 24; })); picked = p ?? null; grab = p ? [p.x - a, p.y - b, false, x, y] : null; tools(); },
  move(x, y) { if (!grab) return; const [a, b] = at(x, y); if (Math.hypot(x - grab[3], y - grab[4]) > 5) grab[2] = true; if (grab[2]) { picked.x = clamp(a + grab[0], 20, W - 20); picked.y = clamp(b + grab[1], 60, H - 20); } },
  up() { if (grab) { if (!grab[2]) turn(1); else sfx('piece-place', { vol: .6 }); keepDraft(); } grab = null; },
});
const turn = (d) => { if (!picked || round[picked.t]) return; picked.a += d * Math.PI / 12; sfx('click-switch', { vol: .5 }); keepDraft(); }, keepDraft = () => { if (!level) save.set('draft', parts.map(({ t: T, x, y, a }) => ({ t: T, x: Math.round(x), y: Math.round(y), a }))); };
addEventListener('press', (e) => { if (e.detail === 'left') turn(-1); if (e.detail === 'right') turn(1); });
addEventListener('keydown', (e) => { if (/^(Delete|Backspace)$/.test(e.key) && picked && e.target === document.body) bin(); });
const bin = () => { parts = parts.filter((p) => p !== picked); picked = null; sfx('undo'); tools(); keepDraft(); };
const I = { plank: ['Plank', '<path d="M6 32L42 16" stroke="#e08a3c" stroke-width="8" stroke-linecap="round"/>'], funnel: ['Funnel', '<path d="M6 10l14 24M42 10L28 34" stroke="#4bb39a" stroke-width="7" stroke-linecap="round"/>'], bouncer: ['Bouncer', '<circle cx="24" cy="24" r="15" fill="#ff5fa8"/><circle cx="24" cy="24" r="8" fill="#ffd0e6"/>'], spinner: ['Spinner', '<path d="M8 24h32M24 8v32" stroke="#a877e8" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="24" r="5" fill="#ffd23a"/>'], bell: ['Bell', '<path d="M8 36q6-6 6-16a10 10 0 0 1 20 0q0 10 6 16z" fill="#ffc93a"/><circle cx="24" cy="40" r="4" fill="#a86c08"/>'] };
function tools() {
  kit.replaceChildren(...Object.entries(I).map(([id, [n, s]]) => h('button', { type: 'button', class: 'bit', onclick: () => { if (parts.length > 40) return toast('That is a lot of bits! Bin one first.'); const p = { t: id, x: rnd(280, 440), y: rnd(260, 420), a: id === 'plank' ? .32 : 0, glow: 0 }; parts.push(p); picked = p; sfx('piece-slide'); tools(); keepDraft(); } }, h('span', { svg: `<svg viewBox="0 0 48 48" fill="none">${s}</svg>` }), n)),
    h('div', { class: 'row' }, button('↺', () => turn(-1), { class: 'btn soft round', 'aria-label': 'Turn left', disabled: !picked || !!round[picked.t] }), button('↻', () => turn(1), { class: 'btn soft round', 'aria-label': 'Turn right', disabled: !picked || !!round[picked.t] }), button('Bin', bin, { class: 'btn soft', disabled: !picked })),
    button(pour ? 'Stop' : 'Pour!', () => { pour = !pour; wait = 0; if (pour) { home = 0; if (won) won = false; } sound.pop(); tools(); }, { class: 'btn pour' }));
}
function bar() {
  const i = LEVELS.indexOf(level); head.replaceChildren(h('h1', level ? level.name : 'Marble Run'), h('div', { class: 'row' }, button(level ? `Puzzle ${i + 1}` : 'Puzzles', menu, { class: 'btn soft' }), level && doneSet.has(i) && LEVELS[i + 1] && button('Next puzzle', () => go(i + 1)), level ? button('Build my own', () => go(null), { class: 'btn soft' }) : [button('Keep', async () => { const r = await keep('marbles', { data: { parts }, thumb: thumb(), ...made }); if (r) made = r; }), button('Open', async () => { const m = await open('marbles'); if (m) use(m); }, { class: 'btn soft' }), button('Clear', async () => { if (!parts.length || await sure('Clear the board?', 'All the bits go back in the box.', 'Clear it')) { parts = []; picked = null; tools(); keepDraft(); } }, { class: 'btn soft' })]));
}
const thumb = () => { const q = h('canvas', { width: 220, height: 232 }), x = q.getContext('2d'), d = S.canvas.width / S.w; x.drawImage(S.canvas, ox * d, oy * d, W * k * d, H * k * d, 0, 0, 220, 232); return q.toDataURL('image/jpeg', .8); };
const use = (m) => { level = null; parts = m.data.parts.map((p) => ({ ...p, glow: 0 })); made = { id: m.mine === false ? null : m.id, title: m.title, shared: m.shared }; balls = []; bar(); tools(); };
async function menu() { const { modal } = await import('/shared/fort.js'); const d = modal('Get five marbles in the bucket', h('div', { class: 'levels' }, LEVELS.map((l, i) => h('button', { type: 'button', class: doneSet.has(i) ? 'done' : '', onclick: () => { d.close(); go(i); } }, h('b', String(i + 1)), l.name)))); }
async function go(i) { level = i === null ? null : LEVELS[i]; balls = []; pour = false; home = 0; won = false; picked = null; parts = i === null ? ((await save.get('draft')) ?? first.map(([T, x, y, a]) => ({ t: T, x, y, a }))).map((p) => ({ ...p, glow: 0 })) : []; bar(); tools(); }
const link = /^#open\/(\d+)/.exec(location.hash), first = [['plank', 330, 190, .3], ['plank', 500, 330, -.32], ['bell', 390, 420, 0], ['plank', 300, 520, .28], ['bouncer', 470, 640, 0], ['spinner', 170, 380, 0]];
await go(null); pour = !link; tools(); if (link) { const m = await api(`made/${link[1]}`).catch(() => null); if (m) { use(m); pour = true; tools(); } }
