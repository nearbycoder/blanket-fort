import { h, $, ready, button, save, sound, toast, rnd, pick, shuffle, calm, modal } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop, picture, stamp, sparks } from '/shared/scenery.js';
import { ITEMS, SCENES, COLOURS } from './scenes.js';
await ready; backdrop({ from: '#3a1a4e', to: '#c03a78', shapes: ['ring', '?', 'star', 'button'], colours: ['#fff', '#ffd66b', '#ff9ec4'], n: 30, size: [8, 26], alpha: .2 });
const W = 800, H = 600, cache = new Map(), art = (k, col) => { const id = k + col; if (!cache.has(id)) cache.set(id, picture(`<svg viewBox="-2 -6 68 72">${ITEMS[k][0](col)}</svg>`, 220)); return cache.get(id); };
let scene, left = [], right = [], diffs = [], found = 0, clicks = 0, solved = await save.get('solved', 0), album = await save.get('album', {}), mice = await save.get('mice', 0), mouse = null, bag = [], t = 0, nudge = 0, done = false, wrong = []; const fx = [sparks(), sparks()];
const far = (a, list) => list.every((b) => Math.hypot(a.x - b.x, (a.y - b.y) * 1.1) > (a.s + b.s) * .54);
function make(want = null) { // every picture gets a turn before any comes round again
  if (!bag.length) bag = shuffle(SCENES.filter((s) => s !== scene)); scene = want ?? bag.pop(); if (want) bag = bag.filter((s) => s !== want); const N = solved < 3 ? 5 : solved < 9 ? 6 : 7; left = []; const per = [4, 4 + (solved > 4 ? 1 : 0), 5 + Math.min(2, Math.floor(solved / 4))];
  scene.bands.forEach((b, i) => {
    let g = 0, n = 0; const pad = Math.max(76, b.b * .62);
    while (n < per[i] && g++ < 220) {
      const q = { k: pick(b.kinds), c: pick(COLOURS), s: rnd(b.a, b.b), f: Math.random() < .5 ? -1 : 1, x: rnd(pad, W - pad), y: rnd(b.y1, b.y2) };
      if (q.k === 'cloud') q.c = '#ffffff';
      if (q.k === 'tree' || q.k === 'pine') q.c = pick(['#4fb85a', '#2f9a62', '#8fc84a', '#ff9a4a']);
      if (left.filter((z) => z.k === q.k).length < 3 && far(q, left)) { left.push(q); n++; }
    }
  });
  left.sort((a, b) => a.y - b.y);
  right = left.map((q) => ({ ...q })); diffs = [];
  const order = shuffle([...left.keys()]), kinds = shuffle(['colour', 'gone', 'flip', 'size', 'swap', 'colour', 'gone', 'size', 'colour', 'swap', 'gone', 'size', 'colour', 'gone', 'swap']);
  if (solved > 1) kinds.splice(1, 0, 'tilt', 'move');
  const fitsDiff = (dx, dy, dr) => dx - dr >= 4 && dx + dr <= W - 4 && dy - dr >= 4 && dy + dr <= H - 4 && diffs.every((od) => Math.hypot(dx - od.x, dy - od.y) > dr + od.r + 2);
  for (const kind of kinds) {
    if (diffs.length === N) break;
    const i = order.find((j) => {
      if (diffs.some((d) => d.i === j)) return false;
      if (kind === 'flip' && !ITEMS[left[j].k][1]) return false;
      if (kind === 'colour' && ['cloud', 'penguin', 'spaceman'].includes(left[j].k)) return false;
      const l = left[j], baseR = l.s * .5 + 12;
      return fitsDiff(l.x, l.y, baseR);
    });
    if (i === undefined) continue;
    const q = right[i], l = left[i];
    if (kind === 'colour') { const at = COLOURS.indexOf(l.c); q.c = at < 0 ? pick(['#ff8fc4', '#a86ae8']) : COLOURS[(at + 3 + Math.floor(rnd(0, 3))) % 8]; }
    if (kind === 'gone') (Math.random() < .5 ? q : l).off = true;
    if (kind === 'flip') q.f *= -1;
    if (kind === 'size') {
      const ns = l.s > 92 ? l.s * .64 : l.s * 1.38, ny = l.y + (l.s - ns) * .32, nr = Math.max(l.s, ns) * .5 + 12;
      if (fitsDiff(l.x, l.y, nr)) { q.s = ns; q.y = ny; } else { const at = COLOURS.indexOf(l.c); q.c = at < 0 ? '#ff8fc4' : COLOURS[(at + 3) % 8]; }
    }
    if (kind === 'tilt') q.rot = l.f * .55;
    if (kind === 'move') {
      const step = [1, -1].map((v) => v * l.s * .55).filter((v) => {
        const dx = l.x + v / 2, dr = l.s * .5 + 12 + Math.abs(v) * .4;
        return l.x + v > 64 && l.x + v < W - 64 && far({ ...l, x: l.x + v }, left.filter((z) => z !== l)) && fitsDiff(dx, l.y, dr);
      });
      if (!step.length) continue;
      q.x += pick(step);
    }
    if (kind === 'swap') {
      const all = scene.bands.find((b) => b.kinds.includes(l.k)).kinds.filter((k) => k !== l.k);
      if (!all.length) continue;
      q.k = pick(all); if (q.k === 'cloud') q.c = '#fff';
    }
    diffs.push({ i, x: (l.x + q.x) / 2, y: l.y, r: Math.max(l.s, q.s) * .5 + 12 + Math.abs(l.x - q.x) * .4, on: 0 });
  }
  const spots = left.filter((q, i) => !diffs.some((d) => d.i === i) && q.y > 200); mouse = spots.length ? { q: pick(spots), side: pick([-1, 1]), on: 0 } : null;
  found = 0; clicks = 0; done = false; nudge = 0; wrong = []; tell();
}
const cvs = [0, 1].map((i) => { const c = h('canvas', { width: W, height: H, 'aria-label': i ? 'Second picture' : 'First picture' }); c.addEventListener('pointerdown', (e) => { const b = c.getBoundingClientRect(); look((e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H, i); }); return c; });
function paint(c, list, side, dt) { scene.bg(c); for (const q of list) { if (mouse && mouse.q.x === q.x && mouse.q.y === q.y) squeak(c, side); if (q.off) continue; const y = q.y + (calm ? 0 : Math.sin(t * 1.6 + q.x) * 1.5); if (q.y > 400) { c.fillStyle = '#0a083022'; c.beginPath(); c.ellipse(q.x, q.y + q.s * .46, q.s * .4, q.s * .09, 0, 0, 7); c.fill(); } stamp(c, art(q.k, q.c), q.x, y, q.s, { sx: q.f, rot: q.rot ?? 0 }); } for (const d of diffs) { if (d.on) { d.on = Math.min(1, d.on + dt * 1.6); c.strokeStyle = '#fff'; c.lineWidth = 11; c.lineCap = 'round'; for (const col of ['#fff', '#e0304a']) { c.strokeStyle = col; c.beginPath(); c.arc(d.x, d.y, d.r, -1.6, -1.6 + 6.283 * d.on); c.stroke(); c.lineWidth = 6; } } else if (nudge > 0 && d.hint) { c.strokeStyle = `rgba(255,226,122,${Math.min(1, nudge)})`; c.lineWidth = 8; c.setLineDash([16, 14]); c.lineDashOffset = -t * 60; c.beginPath(); c.arc(d.x + d.r * .5 * Math.sin(d.i), d.y + d.r * .4 * Math.cos(d.i), d.r * 2.1, 0, 7); c.stroke(); c.setLineDash([]); } } for (const w of wrong) { c.strokeStyle = `rgba(29,35,80,${w[2]})`; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(w[0] - 13, w[1] - 13); c.lineTo(w[0] + 13, w[1] + 13); c.moveTo(w[0] + 13, w[1] - 13); c.lineTo(w[0] - 13, w[1] + 13); c.stroke(); } fx[side].draw(c, dt); }
// A mouse peeps out from behind something in both pictures. It is not a difference. It just likes to be found.
const mouseAt = () => [mouse.q.x + mouse.side * mouse.q.s * .44, mouse.q.y + mouse.q.s * .14 - mouse.on * 30 * Math.abs(Math.sin(mouse.on * 9))];
function squeak(c) { const [x, y] = mouseAt(); c.save(); c.translate(x, y + (calm || mouse.on ? 0 : Math.max(0, Math.sin(t * .9)) * 9)); c.rotate(mouse.side * .3); c.scale(1.05, 1.05); for (const s of [-1, 1]) { c.fillStyle = '#b9b3cc'; c.beginPath(); c.arc(s * 11, -12, 9, 0, 7); c.fill(); c.fillStyle = '#ffc2d8'; c.beginPath(); c.arc(s * 11, -12, 5, 0, 7); c.fill(); } c.fillStyle = '#cfc9e0'; c.beginPath(); c.ellipse(0, 2, 15, 14, 0, 0, 7); c.fill(); c.fillStyle = '#1d2350'; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 5, -1, 2.4, 0, 7); c.fill(); } c.fillStyle = '#ff7a9e'; c.beginPath(); c.arc(0, 5, 2.6, 0, 7); c.fill(); c.restore(); }
function look(x, y) {
  if (mouse && !mouse.on) { const [a, b] = mouseAt(); if (Math.hypot(a - x, b - y) < 24) { mouse.on = .01; mice++; save.set('mice', mice); sfx('squeak'); sfx('giggle', { at: .15 }); fx.forEach((f) => { f.burst(a, b, { n: 14, shapes: ['heart'], colours: ['#ff8fc4', '#fff'], speed: 160 }); f.words(a, b - 30, 'Eek!', '#fff', 22); }); toast(mice === 1 ? 'You found the mouse! One hides in every picture.' : `Mouse number ${mice}. It says well spotted.`); return; } }
  if (done) return; const d = diffs.filter((q) => !q.on).map((q) => [Math.hypot(q.x - x, q.y - y), q]).sort((a, b) => a[0] - b[0])[0]; if (d && d[0] < d[1].r + 10) { d[1].on = .01; found++; sfx('sparkle'); sound.chime(found); fx.forEach((f) => f.burst(d[1].x, d[1].y, { n: 18, speed: 240 })); tell(); if (found === diffs.length) { done = true; solved++; save.set('solved', solved); const k = SCENES.indexOf(scene); album[k] = (album[k] ?? 0) + 1; save.set('album', album); setTimeout(() => { sound.win(); tell(); }, 700); } } else if (!diffs.some((q) => q.on && Math.hypot(q.x - x, q.y - y) < q.r)) { clicks++; wrong.push([x, y, 1]); sfx('tap', { vol: .5 }); if (clicks % 7 === 0) toast('Pick one thing on the left, then find the same thing on the right.'); }
}
const dots = h('div', { class: 'found', role: 'img' }), title = h('div'), under = h('div', { class: 'under' });
function choose() {
  const d = modal('Pick a picture', h('p', `${Object.keys(album).length} of ${SCENES.length} finished${mice ? `, and ${mice} ${mice === 1 ? 'mouse' : 'mice'} found` : ''}.`), h('div', { class: 'album' }, SCENES.map((s, i) => { const c = h('canvas', { width: 240, height: 180 }), x = c.getContext('2d'); x.scale(.3, .3); s.bg(x); s.bands.forEach((b, j) => b.kinds.slice(0, 3).forEach((k, n) => { const im = art(k, COLOURS[(n * 3 + j * 2 + i) % 8]), at = [170 + n * 230, (b.y1 + b.y2) / 2], go = () => { x.save(); stamp(x, im, ...at, 150); x.restore(); }; if (im.complete && im.naturalWidth) go(); else im.addEventListener('load', go); }));
    return h('button', { type: 'button', onclick: () => { d.close(); make(s); sfx('page'); } }, c, h('b', s.name), album[i] && h('i', { svg: `<svg viewBox="0 0 64 64">${ITEMS.star[0]('#ffd23a')}</svg>`, 'aria-label': 'Finished' })); })));
}
const tell = () => { title.textContent = done ? pick(['All of them! Eyes like a hawk.', 'Every single one!', 'Nothing gets past you.']) : `${scene.name}. Find ${diffs.length - found} ${diffs.length - found === 1 ? 'difference' : 'differences'}`; dots.replaceChildren(...diffs.map((_, i) => h('i', { class: i < found ? 'on' : '' }))); dots.setAttribute('aria-label', `${found} found`); under.replaceChildren(...[button(done ? 'Next picture' : 'Skip', () => { make(); sfx('page'); }, { class: done ? 'btn big' : 'btn soft' }), button('Pick a picture', choose, { class: 'btn soft' }), !done && button('Clue', () => { const d = diffs.find((q) => !q.on); if (d) { diffs.forEach((q) => { q.hint = q === d; }); nudge = 3; sfx('twinkle', { vol: .5 }); } }, { class: 'btn soft' })].filter(Boolean)); };
$('#main').append(h('div', { class: 'game' }, h('div', { class: 'top' }, title, dots), h('div', { class: 'pair' }, cvs), under)); make(); let was = performance.now();
const loop = (now) => { const dt = Math.min(.05, (now - was) / 1000); was = now; t += dt; nudge -= dt; if (mouse?.on) mouse.on = Math.min(1, mouse.on + dt); wrong = wrong.filter((w) => (w[2] -= dt * 1.4) > 0); if (!document.hidden) { paint(cvs[0].getContext('2d'), left, 0, dt); paint(cvs[1].getContext('2d'), right, 1, dt); } requestAnimationFrame(loop); }; requestAnimationFrame(loop);
