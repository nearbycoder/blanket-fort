import { sfx } from '/shared/sounds.js';
import { h, $, ready, save, stage, drag, keys, pad, button, modal, toast, sound, sayButton, rnd, clamp } from '/shared/fort.js';
import { SEA as FIRST, sketch } from './creatures.js';
import { MORE } from './more.js';
import { MORE2 } from './more2.js';
import { MORE3 } from './more3.js';
const SEA = [...FIRST, ...MORE, ...MORE2, ...MORE3].sort((a, b) => a.at - b.at);
await ready;
// Real depths are squeezed so the trip takes a few minutes: [metres, pixels]
const SCALE = [[0, 0], [200, 1500], [1000, 3400], [4000, 5600], [6000, 7000], [10935, 9200]];
const toY = (m) => { const i = SCALE.findIndex((s) => s[0] >= m) || 1, a = SCALE[i - 1], b = SCALE[i]; return a[1] + (m - a[0]) / (b[0] - a[0]) * (b[1] - a[1]); };
const toM = (y) => { const k = SCALE.findIndex((s) => s[1] >= y), i = k < 1 ? (k < 0 ? 5 : 1) : k, a = SCALE[i - 1], b = SCALE[i]; return Math.max(0, a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); };
const ZONES = [[200, 'Sunlight zone', 'Plants can grow here because sunlight reaches them.'], [1000, 'Twilight zone', 'A little blue light gets this far, but not enough for plants.'], [4000, 'Midnight zone', 'No sunlight at all. Many animals here make their own light.'], [6000, 'The abyss', 'It is nearly freezing, and the water presses down very hard.'], [99999, 'The trenches', 'The deepest cracks in the sea floor. Few people have been here.']];
const W = 3200, found = new Set(await save.get('album', [])), sub = { x: W / 2, y: 60, vx: 0, vy: 0, face: 1 }; let aim = null, flash = 0, zone = '', t = 0;
const life = SEA.map((c, i) => ({ ...c, x: 200 + (i * 977) % (W - 400), y: toY(c.at), dir: i % 2 ? 1 : -1, s: rnd(12, 34) * (c.slow ?? 1), p: rnd(0, 9) })); for (const a of life) if (a.rock) a.home = a.x = clamp(a.x, 420, W - 420);
const snow = Array.from({ length: 150 }, () => [Math.random(), Math.random(), rnd(.5, 2)]);
const view = h('div', { class: 'full' }), gauge = h('div', { class: 'gauge' }), count = h('span');
const label = () => { count.textContent = `Album ${found.size}/${SEA.length}`; }; label();
view.append(gauge, h('div', { class: 'tools row' }, button(count, album), button('Take a photo', snap)));
$('#main').append(view); pad(view, ['left', 'right'], ['up', 'down']);
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const water = (m) => { const s = [[0, [70, 190, 225]], [200, [8, 80, 130]], [1000, [3, 26, 56]], [3000, [2, 9, 20]], [11000, [1, 4, 9]]]; const i = Math.max(1, s.findIndex((x) => x[0] >= m)); const [a, A] = s[i - 1], [b, B] = s[i]; return `rgb(${mix(A, B, clamp((m - a) / (b - a), 0, 1))})`; };
const lit = document.createElement('canvas'), lx = lit.getContext('2d');
let cam = [0, 0];
const s = stage(view, (c, w, hh, dt) => {
  t += dt; const push = 420; let ax = (keys.has('right') - keys.has('left')) * push, ay = (keys.has('down') - keys.has('up')) * push;
  if (aim) { ax = clamp((aim[0] - (sub.x - cam[0])) * 3, -push, push); ay = clamp((aim[1] - (sub.y - cam[1])) * 3, -push, push); }
  sub.vx = (sub.vx + ax * dt) * .97; sub.vy = (sub.vy + ay * dt) * .97; sub.x = clamp(sub.x + sub.vx * dt, 60, W - 60); sub.y = clamp(sub.y + sub.vy * dt, 40, 9150); if (Math.abs(sub.vx) > 8) sub.face = Math.sign(sub.vx);
  cam = [clamp(sub.x - w / 2, 0, Math.max(0, W - w)), clamp(sub.y - hh / 2, -hh * .3, 9290 - hh)]; const m = toM(sub.y), top = toM(cam[1]), low = toM(cam[1] + hh);
  const g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, water(top)); g.addColorStop(1, water(low)); c.fillStyle = g; c.fillRect(0, 0, w, hh);
  if (cam[1] < 0) { c.fillStyle = '#bfe9f7'; c.fillRect(0, 0, w, -cam[1]); c.fillStyle = '#fff8'; for (let x = -(cam[0] + t * 14) % 60 - 60; x < w; x += 60) { c.beginPath(); c.ellipse(x + 30, -cam[1], 30, 5, 0, 0, 7); c.fill(); } }
  c.fillStyle = '#ffffff40'; for (const [a, b, r] of snow) { const y = ((b * hh * 1.2 + t * 9 * r - cam[1] * .9) % hh + hh) % hh; if (y + cam[1] > 0) { c.beginPath(); c.arc(((a * w * 1.3 - cam[0] * .9) % w + w) % w, y, r, 0, 7); c.fill(); } }
  // the sea floor
  c.fillStyle = '#2b2620'; c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w + 20; x += 20) { const X = x + cam[0]; c.lineTo(x, 9205 - cam[1] + Math.sin(X * .008) * 18 + Math.sin(X * .031) * 7); } c.lineTo(w, hh); c.fill();
  for (const a of life) if (a.rock) ledge(c, a, a.home - cam[0], a.y - cam[1], w, hh);
  for (const a of life) { a.x += a.dir * a.s * dt; if (a.rock) { if (a.x > a.home + 190) a.dir = -1; if (a.x < a.home - 190) a.dir = 1; } if (a.x < 120) a.dir = 1; if (a.x > W - 120) a.dir = -1; const x = a.x - cam[0], y = a.y - cam[1] + (a.floor || a.rock ? 0 : Math.sin(t * .7 + a.p) * 14); a.sx = x; a.sy = y; if (x < -300 || x > w + 300 || y < -200 || y > hh + 200) continue; c.save(); c.translate(x, y); c.scale(a.dir * a.size, a.size); a.draw(c, t + a.p); c.restore(); }
  const sx = sub.x - cam[0], sy = sub.y - cam[1], dark = clamp((m - 120) / 900, 0, .93);
  if (dark > 0) { // everything is dark except the headlight and animals that glow
    if (lit.width !== Math.round(w) || lit.height !== Math.round(hh)) { lit.width = w; lit.height = hh; } lx.globalCompositeOperation = 'copy'; lx.fillStyle = `rgba(0,3,9,${dark})`; lx.fillRect(0, 0, w, hh); lx.globalCompositeOperation = 'destination-out';
    const cone = lx.createRadialGradient(sx + sub.face * 40, sy, 10, sx + sub.face * 40, sy, 460); cone.addColorStop(0, '#000'); cone.addColorStop(.7, '#000b'); cone.addColorStop(1, '#0000'); lx.fillStyle = cone; lx.beginPath(); lx.moveTo(sx + sub.face * 30, sy); lx.lineTo(sx + sub.face * 520, sy - 220); lx.lineTo(sx + sub.face * 520, sy + 220); lx.fill();
    const halo = lx.createRadialGradient(sx, sy, 10, sx, sy, 110); halo.addColorStop(0, '#000'); halo.addColorStop(1, '#0000'); lx.fillStyle = halo; lx.fillRect(sx - 110, sy - 110, 220, 220);
    for (const a of life) if (a.glow && Math.abs(a.sx - w / 2) < w && Math.abs(a.sy - hh / 2) < hh) { const q = lx.createRadialGradient(a.sx, a.sy, 4, a.sx, a.sy, 46 * a.size); q.addColorStop(0, '#000c'); q.addColorStop(1, '#0000'); lx.fillStyle = q; lx.fillRect(a.sx - 99, a.sy - 99, 198, 198); }
    c.drawImage(lit, 0, 0, w, hh); const beam = c.createLinearGradient(sx + sub.face * 30, 0, sx + sub.face * 500, 0); beam.addColorStop(0, `rgba(190,235,255,${.2 * dark})`); beam.addColorStop(1, 'rgba(190,235,255,0)'); c.fillStyle = beam; c.beginPath(); c.moveTo(sx + sub.face * 30, sy); c.lineTo(sx + sub.face * 520, sy - 220); c.lineTo(sx + sub.face * 520, sy + 220); c.fill();
  }
  c.save(); c.translate(sx, sy); c.rotate(clamp(sub.vy * .0012, -.3, .3) * sub.face); c.scale(sub.face, 1); c.strokeStyle = '#8a4d00'; c.lineWidth = 4; c.fillStyle = '#d98a17'; c.fillRect(-8, -40, 22, 18); c.fillStyle = '#ffb63d'; c.beginPath(); c.ellipse(0, 0, 50, 27, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#dc3f38'; c.beginPath(); c.moveTo(-46, 0); c.lineTo(-66, -17); c.lineTo(-66, 17); c.fill(); c.fillStyle = '#c8f3ff'; for (const [x, r] of [[20, 13], [-10, 9]]) { c.beginPath(); c.arc(x, -2, r, 0, 7); c.fill(); c.stroke(); } c.restore();
  if (flash > 0) { c.fillStyle = `rgba(255,255,255,${flash})`; c.fillRect(0, 0, w, hh); flash -= dt * 3; }
  gauge.replaceChildren(`${Math.round(m).toLocaleString()} m`, h('small', ZONES.find((z) => m <= z[0])[1]));
  const z = ZONES.find((q) => m <= q[0]); if (z[1] !== zone) { if (zone) toast(`${z[1]}. ${z[2]}`, 5000); zone = z[1]; }
});
// A shelf of rock sticking out for the ones that walk, with sponges on it. Some have a hot spring.
function ledge(c, a, x, y, w, hh) {
  if (x < -420 || x > w + 420 || y < -260 || y > hh + 200) return; const top = y + (a.drop ?? 27) * a.size, shallow = a.at < 200; c.fillStyle = shallow ? '#b89a6a' : '#3a3f52'; c.beginPath(); c.moveTo(x - 330, top + 6); for (let i = -330; i <= 330; i += 30) c.lineTo(x + i, top + Math.sin(i * .05 + a.at) * 3 + (Math.abs(i) > 300 ? 8 : 0)); c.quadraticCurveTo(x + 200, top + 66, x + 60, top + 84); c.quadraticCurveTo(x - 60, top + 110, x - 150, top + 70); c.quadraticCurveTo(x - 280, top + 50, x - 330, top + 6); c.fill(); c.fillStyle = shallow ? '#e4cc96' : '#545b74'; c.beginPath(); c.moveTo(x - 330, top + 6); for (let i = -330; i <= 330; i += 30) c.lineTo(x + i, top + Math.sin(i * .05 + a.at) * 3 + (Math.abs(i) > 300 ? 8 : 0)); for (let i = 320; i >= -330; i -= 30) c.lineTo(x + i, top + 13 + Math.sin(i * .09) * 5); c.fill();
  c.lineCap = 'round'; [-270, -232, 236, 268].forEach((d, i) => { const k = ['#e8748a', '#f0a84a', '#9a7ad8', '#5fc0a8'][(i + a.at) % 4]; c.strokeStyle = k; c.lineWidth = 7; for (const q of [-1, 0, 1]) { c.beginPath(); c.moveTo(x + d, top + 4); c.quadraticCurveTo(x + d + q * 6, top - 14, x + d + q * 15 + Math.sin(t + i) * 2, top - 26 - (q ? 0 : 10)); c.stroke(); } });
  if (a.vent) { for (let i = 0; i < 7; i++) { const q = (t * .22 + i / 7) % 1; c.fillStyle = `rgba(150,160,180,${.5 * (1 - q)})`; c.beginPath(); c.arc(x + 160 + Math.sin(q * 7 + i) * 12 * q, top - 78 - q * 150, 9 + q * 26, 0, 7); c.fill(); } c.fillStyle = '#5a4a4a'; c.beginPath(); c.moveTo(x + 128, top + 6); c.lineTo(x + 146, top - 78); c.lineTo(x + 174, top - 82); c.lineTo(x + 196, top + 6); c.fill(); c.fillStyle = '#ff9a4a'; c.beginPath(); c.ellipse(x + 160, top - 79, 13, 4, 0, 0, 7); c.fill(); }
}
drag(s.canvas, { down(x, y) { aim = [x, y]; }, move(x, y) { aim = [x, y]; }, up() { aim = null; } });
addEventListener('press', (e) => { if (e.detail === 'jump' && !$('dialog')) snap(); });
function snap() {
  flash = 1; sfx('camera'); const sx = sub.x - cam[0], sy = sub.y - cam[1];
  const near = life.map((a) => [Math.hypot(a.sx - sx - sub.face * 130, a.sy - sy), a]).filter((q) => q[0] < 270 + q[1].size * 50).sort((a, b) => a[0] - b[0])[0]?.[1];
  if (!near) return toast('Just water. Get closer and point your light at something.');
  const first = !found.has(near.name); found.add(near.name); label(); save.set('album', [...found]); if (first) { sound.good(); show(near); if (found.size === SEA.length) setTimeout(() => { sound.win(); toast('Your album is full. You are a real deep sea explorer!', 6000); }, 500); } else toast(`Another photo of the ${near.name.toLowerCase()}.`);
}
const call = (a) => sfx(/tube|xeno|star|isopod/i.test(a.name) ? 'sonar' : /dolphin/i.test(a.name) ? 'dolphin' : /whale|narwhal/i.test(a.name) ? 'whale' : 'bubbles', { vol: .8 });
function show(a) { call(a); const c = sketch(a, 420, 240); modal(a.name, h('div', { style: 'background:#0b3346;border-radius:14px;overflow:hidden;margin-bottom:14px' }, c), h('p', a.fact), h('p', h('b', `Lives around ${a.at.toLocaleString()} metres down.`)), h('div', { class: 'row' }, sayButton(`${a.name}. ${a.fact}`), a.read && h('a', { class: 'btn', href: `/sites/rabbit-hole/#${a.read}` }, 'Read more'))); }
function album() { const d = modal('Photo album', ZONES.map(([low, name], i) => { const here = SEA.filter((a) => a.at <= low && a.at > (ZONES[i - 1]?.[0] ?? -1)); return [h('h3', { class: 'zone' }, name, h('small', ` ${here.filter((a) => found.has(a.name)).length} of ${here.length}`)), h('div', { class: 'album' }, here.map((a) => found.has(a.name) ? h('button', { type: 'button', onclick: () => { d.close(); show(a); } }, sketch(a, 160, 140), h('span', a.name)) : h('button', { type: 'button', class: 'q', disabled: true }, `Look near ${a.at.toLocaleString()} m`)))]; })); }
