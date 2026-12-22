import { sfx } from '/shared/sounds.js';
import { h, $, ready, save, drag, button, modal, sound, sayButton, pick, rnd, beep } from '/shared/fort.js';
import { DINOS, skeleton } from './bones.js';
await ready;
const found = await save.get('found', []); let now, soil, sx, box, done = false, bits = [];
const top = h('canvas'), meter = h('i'), hall = h('div', { class: 'hall' }), tell = h('b', { style: 'flex:1 1 100%' });
const pit = h('div', { class: 'dig' }, top);
$('#main').append(h('div', { class: 'wrap' }, h('h1', 'Dino Dig'), h('div', { class: 'row', style: 'margin-bottom:12px' }, tell, h('div', { class: 'meter' }, meter), button('Dig somewhere else', dig)), pit, h('h2', { style: 'margin-top:1.4em' }, 'My museum'), hall));
const c = top.getContext('2d');
function dig() {
  const left = DINOS.filter((d) => !found.includes(d.name) && d !== now); now = pick(left.length ? left : DINOS.filter((d) => d !== now)); done = false; tell.textContent = 'Something is buried here. Rub the dirt to brush it away.'; meter.style.width = 0;
  box = pit.getBoundingClientRect(); const w = top.width = Math.round(pit.clientWidth), hh = top.height = Math.round(pit.clientHeight); soil = h('canvas', { width: w, height: hh }); sx = soil.getContext('2d');
  sx.fillStyle = '#9a6a3c'; sx.fillRect(0, 0, w, hh); for (let i = 0; i < 2600; i++) { sx.fillStyle = pick(['#8a5c32', '#a97a48', '#7a4e29', '#b58a58', '#6e4524']); sx.globalAlpha = .6; sx.beginPath(); sx.ellipse(rnd(0, w), rnd(0, hh), rnd(1, 7), rnd(1, 5), rnd(0, 3), 0, 7); sx.fill(); } sx.globalAlpha = 1; for (let i = 0; i < 16; i++) { const x = rnd(0, w), y = rnd(0, hh), r = rnd(9, 26); sx.fillStyle = '#6d6259'; sx.beginPath(); for (let a = 0; a < 7; a++) sx.lineTo(x + Math.cos(a) * r * rnd(.7, 1), y + Math.sin(a) * r * rnd(.6, .9)); sx.fill(); }
  paint();
}
function paint() {
  const w = top.width, hh = top.height; c.fillStyle = '#d3ab74'; c.fillRect(0, 0, w, hh); c.strokeStyle = '#c0945a'; c.lineWidth = 5; for (let y = 30; y < hh; y += 46) { c.beginPath(); for (let x = 0; x <= w; x += 20) c.lineTo(x, y + Math.sin(x * .013 + y) * 9); c.stroke(); } skeleton(c, now, w, hh); c.drawImage(soil, 0, 0);
  for (const b of bits) { c.fillStyle = b.c; c.fillRect(b.x, b.y, b.s, b.s); }
}
let last = null, n = 0;
drag(top, { down(x, y) { last = [x, y]; }, move(x, y) {
  if (done) return; const r = Math.max(24, top.width * .034); sx.globalCompositeOperation = 'destination-out'; sx.lineWidth = r * 1.3; sx.lineCap = 'round'; sx.globalAlpha = .5; sx.beginPath(); sx.moveTo(...last); sx.lineTo(x, y); sx.stroke(); for (let i = 0; i < 5; i++) { sx.beginPath(); sx.arc(x + rnd(-r, r), y + rnd(-r, r), rnd(3, r * .4), 0, 7); sx.fill(); } sx.globalAlpha = 1; sx.globalCompositeOperation = 'source-over'; last = [x, y];
  for (let i = 0; i < 2; i++) bits.push({ x, y, vx: rnd(-90, 90), vy: rnd(-160, -20), s: rnd(2, 6), c: pick(['#8a5c32', '#a97a48', '#6e4524']) }); if (++n % 7 === 0) sfx('brush-dust', { vol: .5 }); if (n % 14 === 0) check(); } });
function check() { const w = 48, hh = 30, s = h('canvas', { width: w, height: hh }), x = s.getContext('2d'); x.drawImage(soil, 0, 0, w, hh); const d = x.getImageData(0, 0, w, hh).data; let clear = 0; for (let i = 3; i < d.length; i += 4) if (d[i] < 110) clear++; const q = clear / (w * hh); meter.style.width = `${Math.min(100, q / .72 * 100)}%`; if (q > .72) finish(); }
let t0 = performance.now(); (function loop(t) { const dt = Math.min(.05, (t - t0) / 1000) || 0; t0 = t; if (now && (bits.length || n)) { for (const b of bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 600 * dt; } bits = bits.filter((b) => b.y < top.height); if (done && soil.fade > 0) { soil.fade -= dt; sx.globalCompositeOperation = 'destination-out'; sx.globalAlpha = .12; sx.fillRect(0, 0, soil.width, soil.height); sx.globalAlpha = 1; } paint(); } requestAnimationFrame(loop); })(t0);
function finish() { done = true; soil.fade = 1.5; sound.win(); tell.textContent = `It's a ${now.name}!`; if (!found.includes(now.name)) { found.push(now.name); save.set('found', found); } museum(); setTimeout(() => card(now), 1400); }
function card(d) {
  const a = h('canvas', { width: 860, height: 440, style: 'width:100%;background:#f0dcb6;border-radius:14px;margin-bottom:14px' }); skeleton(a.getContext('2d'), d, 860, 440);
  const size = d.long < 3 ? `${d.long} metre${d.long === 1 ? '' : 's'} long. You could pick one up, if it let you.` : `${d.long} metres long. That is about ${Math.round(d.long / 1.3)} children lying head to toe.`;
  modal(d.name, a, h('p', h('b', `Say it: ${d.say}`)), h('p', d.fact), h('p', `${size} It lived ${d.when} and ate ${d.ate}.`), h('div', { class: 'row' }, sayButton(`${d.name}. ${d.fact} It was ${size} It ate ${d.ate}.`), button('Dig again', (e) => { e.target.closest('dialog').close(); dig(); scrollTo({ top: 0, behavior: 'smooth' }); }), h('a', { class: 'btn soft', href: '/sites/rabbit-hole/#dinosaur' }, 'About dinosaurs')));
}
function museum() { hall.replaceChildren(...DINOS.map((d) => { const got = found.includes(d.name), a = h('canvas', { width: 420, height: 230 }); skeleton(a.getContext('2d'), d, 420, 230, got ? '#fffaf0' : '#dbc59c', got ? '#6b4a2c' : '#dbc59c'); return h('button', { type: 'button', class: got ? '' : 'un', disabled: !got, onclick: () => card(d) }, a, h('b', got ? d.name : 'Not found yet')); })); }
museum(); dig(); let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (Math.abs(pit.clientWidth - top.width) > 30) dig(); }, 400); });
