import { h, $, ready, stage, drag, button, modal, sayButton, clamp } from '/shared/fort.js';
import * as P from '/shared/planets.js';
await ready;
// size is compared with Earth, year in Earth days, day in Earth hours
const INFO = {
  Mercury: { c: ['#b9aea4', '#7d736b'], size: .38, year: 88, day: '59 Earth days', moons: 0, note: 'The smallest planet and the fastest. It has hardly any air, so it is boiling by day and freezing by night.' },
  Venus: { c: ['#f6dc9b', '#c79a4b'], size: .95, year: 225, day: '243 Earth days', moons: 0, note: 'The hottest planet, hotter than an oven. It spins backwards, and its day is longer than its year.' },
  Earth: { c: ['#6cc2f0', '#2b6aa8'], size: 1, year: 365, day: '24 hours', moons: 1, note: 'The only place we know with oceans you can swim in, and with you.' },
  Mars: { c: ['#e8835a', '#a34a2c'], size: .53, year: 687, day: '24 hours and 37 minutes', moons: 2, note: 'Cold, dusty and rusty. It has the biggest volcano we know of, and robots are driving around on it.' },
  Jupiter: { c: ['#f1cfa3', '#b97f4e'], size: 11.2, year: 4333, day: '10 hours', moons: 97, note: 'The biggest planet. Its Great Red Spot is a storm wider than Earth that has lasted for well over a hundred years.' },
  Saturn: { c: ['#f3dc9d', '#bf9a58'], size: 9.4, year: 10759, day: '11 hours', moons: 274, note: 'Its rings are made of ice and rock, some as small as sand and some as big as a house. Saturn is so light for its size that it would float.' },
  Uranus: { c: ['#b5f0ee', '#6bb7be'], size: 4, year: 30687, day: '17 hours', moons: 28, note: 'It rolls around the Sun on its side. It smells of rotten eggs because of the gas in its clouds.' },
  Neptune: { c: ['#7fa4f7', '#3a57b4'], size: 3.9, year: 60190, day: '16 hours', moons: 16, note: 'The windiest planet. A year here is so long that it has only been once around the Sun since people found it.' },
};
let day = P.days(Date.now()), speed = 12, line = 0, want = 0, zoom = 1, spots = {}, t = 0;
const label = h('div', { class: 'day' }), view = h('div', { class: 'full' }, label), rate = h('input', { type: 'range', min: 0, max: 100, value: 40, 'aria-label': 'Speed of time', oninput: () => { speed = (rate.value / 100) ** 3 * 180; } });
const mode = button('Line them up', () => { want = 1 - want; mode.textContent = want ? 'Back to orbiting' : 'Line them up'; });
view.append(h('div', { class: 'bar' }, h('label', { class: 'row', style: 'font-weight:700' }, 'Slow', rate, 'Fast'), button('Today', () => { day = P.days(Date.now()); rate.value = 0; speed = 0; }), mode)); $('#main').append(view);
const stars = Array.from({ length: 170 }, () => [Math.random(), Math.random(), Math.random() * 1.4 + .3]);
function ball(c, x, y, r, n, light) {
  const { c: [a, b] } = INFO[n], g = c.createRadialGradient(x + light[0] * r * .5, y + light[1] * r * .5, r * .1, x, y, r * 1.1); g.addColorStop(0, a); g.addColorStop(1, b);
  if (n === 'Saturn') { c.strokeStyle = '#e6cf94'; c.lineWidth = r * .32; c.beginPath(); c.ellipse(x, y, r * 1.9, r * .5, -.3, Math.PI, 0); c.stroke(); }
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.save(); c.clip();
  if (n === 'Jupiter' && r > 6) { c.fillStyle = '#a7683d77'; for (const q of [-.55, -.15, .3, .62]) c.fillRect(x - r, y + q * r, r * 2, r * .14); c.fillStyle = '#c9553a'; c.beginPath(); c.ellipse(x + r * .35, y + r * .36, r * .22, r * .13, 0, 0, 7); c.fill(); }
  if (n === 'Earth' && r > 4) { c.fillStyle = '#5fb86b'; for (const [u, v, k] of [[-.3, -.3, .42], [.4, .1, .36], [-.1, .6, .3]]) { c.beginPath(); c.arc(x + u * r, y + v * r, k * r, 0, 7); c.fill(); } } if (n === 'Mars' && r > 5) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, y - r, r * .4, r * .2, 0, 0, 7); c.fill(); } c.restore();
  if (n === 'Saturn') { c.strokeStyle = '#e6cf94'; c.lineWidth = r * .32; c.beginPath(); c.ellipse(x, y, r * 1.9, r * .5, -.3, 0, Math.PI); c.stroke(); }
}
const S = stage(view, (c, w, hh, dt) => {
  t += dt; day += speed * dt; line += (want - line) * Math.min(1, dt * 3); c.fillStyle = '#120a26'; c.fillRect(0, 0, w, hh); c.fillStyle = '#fff'; for (const [x, y, r] of stars) { c.globalAlpha = .4 + .4 * Math.sin(t + x * 40); c.beginPath(); c.arc(x * w, y * hh, r, 0, 7); c.fill(); } c.globalAlpha = 1;
  const cx = w / 2, cy = (hh - 60) / 2, m = Math.min(w, hh - 60) / 2 * .95 * zoom, sunR = m * .06 * (1 - line) + line * .001, k = 1 - line;
  const total = P.NAMES.reduce((n, p) => n + INFO[p].size * (p === 'Saturn' ? 4 : 2) + 1.2, 0), u = (w - 40) / total; let lx = 20;
  if (k > .02) { c.globalAlpha = k; const g = c.createRadialGradient(cx, cy, 0, cx, cy, sunR * 2.6); g.addColorStop(0, '#fff6c9'); g.addColorStop(.35, '#ffd257'); g.addColorStop(1, '#ffd25700'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, sunR * 2.6, 0, 7); c.fill(); }
  P.NAMES.forEach((n, i) => {
    const [x, y] = P.place(n, day), a = Math.atan2(-y, x), r = m * (.14 + .86 * (i + .5) / 8), info = INFO[n], br = 5 + Math.cbrt(info.size) * m * .017;
    if (k > .02) { c.strokeStyle = '#ffffff2e'; c.lineWidth = 1.2; c.globalAlpha = k; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); c.globalAlpha = 1; }
    const R = info.size * u, wide = R * (n === 'Saturn' ? 2 : 1), X = lx + wide + u * .6; lx += wide * 2 + u * 1.2;
    const px = (cx + Math.cos(a) * r) * k + X * line, py = (cy + Math.sin(a) * r) * k + cy * line, pr = br * k + Math.max(2, R) * line; spots[n] = [px, py, pr];
    ball(c, px, py, pr, n, k > .5 ? [-Math.cos(a), -Math.sin(a)] : [-.5, -.5]); c.fillStyle = '#fff'; c.font = '700 14px Andika'; c.textAlign = 'center'; const drop = line > .5 && w < 900 ? (i % 2 ? 20 : 38) : 18; c.fillText(n, px, py + pr + drop);
  });
  const d = new Date(Date.UTC(2000, 0, 1, 12) + day * 864e5), s = line > .5 ? ['Real sizes', 'The Sun would not fit. It is about ten Jupiters wide.'] : [d.toLocaleDateString([], { month: 'long', year: 'numeric' }), 'Planets are in their real directions. The gaps between them are squeezed.']; if (label.dataset.s !== s[0]) { label.dataset.s = s[0]; label.replaceChildren(s[0], h('small', s[1])); }
});
S.canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom = clamp(zoom * (e.deltaY < 0 ? 1.1 : .9), .7, 4); }, { passive: false });
drag(S.canvas, { up(x, y) { const n = P.NAMES.map((q) => [Math.hypot(spots[q][0] - x, spots[q][1] - y) - spots[q][2], q]).sort((a, b) => a[0] - b[0])[0]; if (n[0] < 26) visit(n[1]); } });
function visit(n) { const i = INFO[n], c = h('canvas', { width: 420, height: 200, style: 'border-radius:14px;background:#120a26;margin-bottom:14px;width:100%' }); ball(c.getContext('2d'), 210, 100, n === 'Saturn' ? 52 : 76, n, [-.5, -.5]);
  const big = i.size > 1.05 ? `${i.size} Earths would fit side by side across it.` : i.size < .9 ? 'It is smaller than Earth.' : n === 'Earth' ? 'You are here.' : 'It is almost the same size as Earth.', yr = i.year < 700 ? `${i.year} Earth days` : `${Math.round(i.year / 365.25)} Earth years`;
  modal(n, c, h('p', i.note), h('p', big), h('ul', { style: 'padding-left:1.2em' }, h('li', `One year: ${yr}`), h('li', `One spin: ${i.day}`), h('li', i.moons ? `Known moons: ${i.moons}` : 'No moons')), h('div', { class: 'row' }, sayButton(`${n}. ${i.note} ${big}`), h('a', { class: 'btn', href: `/sites/rabbit-hole/#${n.toLowerCase()}` }, 'Read more'))); }
if (INFO[location.hash.slice(1)]) visit(location.hash.slice(1));
