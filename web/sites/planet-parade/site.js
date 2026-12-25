import { h, $, ready, stage, drag, button, modal, sayButton, clamp, sound, save, toast } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { bunny } from '/shared/art.js';
import { asURL } from '/shared/scenery.js';
import { LITTLE, JUMPS, GROUPS, globe } from './worlds.js';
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
  Uranus: { c: ['#b5f0ee', '#6bb7be'], size: 4, year: 30687, day: '17 hours', moons: 29, note: 'It rolls around the Sun on its side. It smells of rotten eggs because of the gas in its clouds.' },
  Neptune: { c: ['#7fa4f7', '#3a57b4'], size: 3.9, year: 60190, day: '16 hours', moons: 16, note: 'The windiest planet. A year here is so long that it has only been once around the Sun since people found it.' },
};
const lum = (hex) => { const n = parseInt(hex.slice(1), 16), f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(n >> 16 & 255) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); };
const chipFg = (hex) => (lum(hex) > .34 ? '#1a0e2e' : '#ffffff');
let day = P.days(Date.now()), speed = 12, line = 0, want = 0, zoom = 1, spots = {}, t = 0, mode = 'orbit', jumpGroup = 'Planets';
const label = h('div', { class: 'day' }), view = h('div', { class: 'full' }, label), rate = h('input', { type: 'range', min: 0, max: 100, value: 40, 'aria-label': 'Speed of time', oninput: () => { speed = (rate.value / 100) ** 3 * 180; } }), tools = h('div', { class: 'tools' }), tabs = h('div', { class: 'tabs', role: 'group', 'aria-label': 'What to look at' });
const MODES = { orbit: 'Going round', size: 'Side by side', little: 'Little worlds', jump: 'Jump!' }, bar = h('div', { class: 'bar' }, tools, tabs); view.append(bar); $('#main').append(view); let foot = 120;
function go(m) {
  mode = m; want = +(m === 'size'); tabs.replaceChildren(...Object.entries(MODES).map(([k, n]) => h('button', { type: 'button', class: 'btn soft', 'aria-pressed': String(k === m), onclick: () => { if (k !== mode) { sfx('whoosh', { vol: .4 }); go(k); } } }, n)));
  if (m === 'jump') {
    const shown = JUMPS.filter((j) => j.group === jumpGroup);
    const groups = h('div', { class: 'groups', role: 'group', 'aria-label': 'World type' },
      GROUPS.map((g) => {
        const list = JUMPS.filter((j) => j.group === g), done = list.filter((j) => been.has(j.n)).length;
        return h('button', { type: 'button', class: 'grp', 'aria-pressed': String(g === jumpGroup), onclick: () => { jumpGroup = g; sound.tick(); go('jump'); } }, `${g} `, h('span', `${done}/${list.length}`));
      }),
      h('span', { class: 'done' }, `${been.size}/${JUMPS.length}`),
    );
    const lands = h('div', { class: 'lands' }, shown.map((j) => {
      const fg = chipFg(j.sky[0]);
      return h('button', { type: 'button', class: 'land' + (fg !== '#ffffff' ? ' light' : ''), 'aria-pressed': String(j === at), style: `--a:${j.land};--b:${j.sky[0]};--fg:${fg}`, onclick: () => { at = j; air = null; told = ''; cam = 0; sound.pop(); go('jump'); $('[aria-pressed=true]', lands)?.focus(); } }, j.n, been.has(j.n) && h('i', { 'aria-hidden': 'true' }));
    }));
    tools.replaceChildren(h('div', { class: 'jumpbar' }, groups, h('div', { class: 'jumprow' }, lands, button('Jump', leap, { class: 'btn big' }))));
  } else {
    tools.replaceChildren(...(m === 'orbit' ? [h('label', { class: 'row', style: 'font-weight:700' }, 'Slow', rate, 'Fast'), button('Today', () => { day = P.days(Date.now()); rate.value = 0; speed = 0; sound.tick(); }, { class: 'btn soft' })] : []));
  }
  tools.hidden = !tools.children.length; label.classList.toggle('low', m === 'jump'); foot = bar.offsetHeight; plan = null; label.dataset.s = '';
}
const stars = Array.from({ length: 170 }, () => [Math.random(), Math.random(), Math.random() * 1.4 + .3]);
function ball(c, x, y, r, n, light) {
  const { c: [a, b] } = INFO[n], g = c.createRadialGradient(x + light[0] * r * .5, y + light[1] * r * .5, r * .1, x, y, r * 1.1); g.addColorStop(0, a); g.addColorStop(1, b);
  if (n === 'Saturn') { c.strokeStyle = '#e6cf94'; c.lineWidth = r * .32; c.beginPath(); c.ellipse(x, y, r * 1.9, r * .5, -.3, Math.PI, 0); c.stroke(); }
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.save(); c.clip();
  if (n === 'Jupiter' && r > 6) { c.fillStyle = '#a7683d77'; for (const q of [-.55, -.15, .3, .62]) c.fillRect(x - r, y + q * r, r * 2, r * .14); c.fillStyle = '#c9553a'; c.beginPath(); c.ellipse(x + r * .35, y + r * .36, r * .22, r * .13, 0, 0, 7); c.fill(); }
  if (n === 'Earth' && r > 4) { c.fillStyle = '#5fb86b'; for (const [u, v, k] of [[-.3, -.3, .42], [.4, .1, .36], [-.1, .6, .3]]) { c.beginPath(); c.arc(x + u * r, y + v * r, k * r, 0, 7); c.fill(); } } if (n === 'Mars' && r > 5) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, y - r, r * .4, r * .2, 0, 0, 7); c.fill(); } c.restore();
  if (n === 'Saturn') { c.strokeStyle = '#e6cf94'; c.lineWidth = r * .32; c.beginPath(); c.ellipse(x, y, r * 1.9, r * .5, -.3, 0, Math.PI); c.stroke(); }
}
const say = (a, b) => { if (label.dataset.s !== a + b) { label.dataset.s = a + b; label.replaceChildren(a, h('small', b)); } if (mode !== 'jump') label.style.color = ''; };
let comet = null; const rocks = Array.from({ length: 150 }, () => [Math.random() * 6.283, Math.random() - .5, Math.random() * 1.1 + .5]);
const S = stage(view, (c, w, hh, dt) => {
  if (mode === 'jump') return jumping(c, w, hh, dt); if (mode === 'little') return littles(c, w, hh, dt);
  t += dt; day += speed * dt; line += (want - line) * Math.min(1, dt * 3); c.fillStyle = '#120a26'; c.fillRect(0, 0, w, hh); c.fillStyle = '#fff'; for (const [x, y, r] of stars) { c.globalAlpha = .4 + .4 * Math.sin(t + x * 40); c.beginPath(); c.arc(x * w, y * hh, r, 0, 7); c.fill(); } c.globalAlpha = 1;
  const cx = w / 2, cy = (hh - foot) / 2 + (want ? 0 : 10), m = Math.min(w, hh - foot + 14) / 2 * .95 * zoom, sunR = m * .06 * (1 - line) + line * .001, k = 1 - line;
  const total = P.NAMES.reduce((n, p) => n + INFO[p].size * (p === 'Saturn' ? 4 : 2) + 1.2, 0), u = (w - 40) / total; let lx = 20;
  if (k > .02) { c.globalAlpha = k; const g = c.createRadialGradient(cx, cy, 0, cx, cy, sunR * 2.6); g.addColorStop(0, '#fff6c9'); g.addColorStop(.35, '#ffd257'); g.addColorStop(1, '#ffd25700'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, sunR * 2.6, 0, 7); c.fill(); spots.Sun = [cx, cy, sunR];
    c.fillStyle = '#d8c0a0'; const R = m * .59; for (const [a, d, q] of rocks) { const A = -day * .0037 + a; c.globalAlpha = k * .55; c.fillRect(cx + Math.cos(A) * (R + d * m * .05), cy + Math.sin(A) * (R + d * m * .05), q * 1.6, q * 1.6); } c.globalAlpha = 1;
    if (!comet && Math.random() < dt * .06) comet = { p: -1.3, a: Math.random() * 6.28 }; if (comet) { comet.p += dt * .16; const q = comet.p, X = q * m * 1.2, Y = (q * q * .9 - .32) * m, C = Math.cos(comet.a), N = Math.sin(comet.a), x = cx + X * C - Y * N, y = cy + X * N + Y * C, u = Math.atan2(y - cy, x - cx), L = m * .3 / (.5 + Math.hypot(X, Y) / m), tail = c.createLinearGradient(x, y, x + Math.cos(u) * L, y + Math.sin(u) * L); tail.addColorStop(0, '#c8f4ffcc'); tail.addColorStop(1, '#c8f4ff00'); c.fillStyle = tail; c.globalAlpha = k; c.beginPath(); c.moveTo(x + Math.cos(u + 1.57) * 4, y + Math.sin(u + 1.57) * 4); c.lineTo(x + Math.cos(u + .12) * L, y + Math.sin(u + .12) * L); c.lineTo(x + Math.cos(u - .12) * L, y + Math.sin(u - .12) * L); c.lineTo(x - Math.cos(u + 1.57) * 4, y - Math.sin(u + 1.57) * 4); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 4.5, 0, 7); c.fill(); c.globalAlpha = 1; spots.comet = [x, y, 8]; if (q > 1.3) { comet = null; delete spots.comet; } } }
  P.NAMES.forEach((n, i) => {
    const [x, y] = P.place(n, day), a = Math.atan2(-y, x), r = m * (.14 + .86 * (i + .5) / 8), info = INFO[n], br = 5 + Math.cbrt(info.size) * m * .017;
    if (k > .02) { c.strokeStyle = '#ffffff2e'; c.lineWidth = 1.2; c.globalAlpha = k; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); c.globalAlpha = 1; }
    const R = info.size * u, wide = R * (n === 'Saturn' ? 2 : 1), X = lx + wide + u * .6; lx += wide * 2 + u * 1.2;
    const px = (cx + Math.cos(a) * r) * k + X * line, py = (cy + Math.sin(a) * r) * k + cy * line, pr = br * k + Math.max(2, R) * line; spots[n] = [px, py, pr];
    ball(c, px, py, pr, n, k > .5 ? [-Math.cos(a), -Math.sin(a)] : [-.5, -.5]); c.fillStyle = '#fff'; c.font = '700 14px Andika'; c.textAlign = 'center'; const drop = line > .5 && (w < 900 || i < 4) ? (i % 2 ? 20 : 38) : 18; c.fillText(n, clamp(px, 34, w - 34), py + pr + drop);
  });
  const d = new Date(Date.UTC(2000, 0, 1, 12) + day * 864e5), s = line > .5 ? ['Real sizes', 'The Sun would not fit. It is about ten Jupiters wide.'] : [d.toLocaleDateString([], { month: 'long', year: 'numeric' }), 'Tap a planet, or the Sun. They are in their real directions. The gaps between them are squeezed.']; say(...s);
});
S.canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom = clamp(zoom * (e.deltaY < 0 ? 1.1 : .9), .7, 4); }, { passive: false });
drag(S.canvas, { up(x, y) {
  if (mode === 'jump') return leap(); const near = (o) => Object.entries(o).map(([q, [a, b, r]]) => [Math.hypot(a - x, b - y) - r, q]).sort((a, b) => a[0] - b[0])[0];
  if (mode === 'little') { const n = near(plan?.at ?? {}); if (n?.[0] < 24) meet(n[1]); return; } const n = near(want ? Object.fromEntries(P.NAMES.map((q) => [q, spots[q]])) : spots); if (n[0] > 26) return;
  if (n[1] === 'comet') { sfx('twinkle'); return toast('A comet! A dirty snowball. Its tail always points away from the Sun.', 5000); } n[1] === 'Sun' ? sunny() : visit(n[1]);
} });
function sunny() { sfx('sparkle'); const say = 'The Sun is a star. It only looks bigger than the others because we live right next to it. More than a million Earths would fit inside. Its light takes about eight minutes to get here, so you always see it as it was eight minutes ago.'; modal('The Sun', h('p', say), h('p', 'Never look straight at the real one, please. It is much too bright for eyes.'), h('div', { class: 'row' }, sayButton(say), h('a', { class: 'btn', href: '/sites/rabbit-hole/#sun' }, 'Read more'))); }
// Little worlds: moons, dwarf planets and big asteroids, all to the same scale
let plan = null;
function pack(c, w, hh) {
  c.font = '700 15px Andika'; const names = Object.keys(LITTLE), wide = names.map((n) => c.measureText(n).width), top = w < 700 ? 104 : 84, room = hh - foot - top; let k = .06, rows;
  for (; k > .004; k *= .97) { rows = []; let row = [], x = 0, y = 0; const end = () => { const R = Math.max(...row.map((q) => q.r)); y += R * 2 + 32; rows.push({ row, w: x, R }); row = []; x = 0; }; names.forEach((n, i) => { const r = Math.max(3.5, LITTLE[n].km * k / 2), W = Math.max(r * (n === 'Haumea' ? 3.8 : 2), wide[i], 44) + 18; if (x + W > w - 20) end(); row.push({ n, r, x: x + W / 2 }); x += W; }); end(); if (y < room) { rows.gap = (room - y) / rows.length; break; } }
  const at = {}; let y = top; for (const { row, w: W, R } of rows) { y += rows.gap / 2; for (const q of row) at[q.n] = [q.x + (w - W) / 2, y + R, q.r]; y += R * 2 + 32 + rows.gap / 2; } return { at, w, hh };
}
function sky(c, w, hh) { c.fillStyle = '#120a26'; c.fillRect(0, 0, w, hh); c.fillStyle = '#fff'; for (const [x, y, r] of stars) { c.globalAlpha = .4 + .4 * Math.sin(t + x * 40); c.beginPath(); c.arc(x * w, y * hh, r, 0, 7); c.fill(); } c.globalAlpha = 1; }
function littles(c, w, hh, dt) { t += dt; sky(c, w, hh); if (plan?.w !== w || plan.hh !== hh) plan = pack(c, w, hh); c.textAlign = 'center'; c.font = '700 15px Andika'; Object.entries(plan.at).forEach(([n, [x, y, r]], i) => { const Y = y + Math.sin(t * 1.1 + i * 1.7) * 3; globe(c, n, x, Y, r, t); c.fillStyle = LITTLE[n].home ? '#fff' : LITTLE[n].asteroid ? '#b5e8ff' : '#ffd98a'; c.fillText(n, x, y + r + 20); }); say('Moons, dwarf planets & asteroids', 'All to the same scale. White names are moons, gold are dwarf planets, blue are big asteroids. Tap one.'); }
function meet(n) {
  const i = LITTLE[n], c = h('canvas', { width: 420, height: 220, style: 'border-radius:14px;background:#120a26;margin-bottom:14px;width:100%' }), x = c.getContext('2d'); globe(x, n, 210, n === 'Enceladus' ? 92 : 110, n === 'Haumea' ? 70 : n === 'Enceladus' ? 72 : 92, 1); sfx('twinkle', { vol: .6 });
  const kind = i.home ? `A moon of ${i.home}` : i.asteroid ? 'A giant asteroid' : 'A dwarf planet', wide = `About ${i.km.toLocaleString('en-GB')} kilometres wide`, moon = LITTLE['The Moon'].km, ratio = Math.round(moon / i.km), how = n === 'The Moon' ? '' : i.km > moon * 1.08 ? 'Bigger than our Moon.' : i.km > moon * .8 ? 'Nearly as big as our Moon.' : i.km > 100 ? `About ${ratio < 2 ? 'two thirds as wide as our Moon' : `${['two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen'][ratio - 2] ?? ratio} of them would fit across our Moon`}.` : 'As wide as a big city.', j = JUMPS.find((q) => q.n === n);
  modal(n, c, h('p', i.note), h('ul', { style: 'padding-left:1.2em' }, h('li', kind), h('li', `${wide}. ${how}`)), h('div', { class: 'row' }, sayButton(`${n}. ${i.note}`), j && h('a', { class: 'btn', href: '#jump', onclick: () => { at = j; jumpGroup = j.group; air = null; told = ''; cam = 0; } }, 'Jump on it'), i.home && INFO[i.home] && h('a', { class: 'btn soft', href: `#${i.home}` }, `See ${i.home}`)));
}
// Jumping: the same push off the ground everywhere, 30 cm high on Earth. Very long low-g jumps fast-forward smoothly while showing exact physics!
const been = new Set(await save.get('jumps', [])), hop = new Image(); hop.src = asURL(bunny({ fluff: '#ffd3e6' }), 220); let at = JUMPS[1], air = null, told = '';
jumpGroup = at.group;
const tall = (j) => .3 / j.g, long = (j) => 2 * Math.sqrt(2 * tall(j) / (9.81 * j.g)), words = (m) => (m < 1 ? `${Math.round(m * 100)} centimetres` : m < 10 ? `${m.toFixed(1)} metres` : `${Math.round(m).toLocaleString('en-GB')} metres`);
function leap() { if (air) return; air = { t: 0, j: at }; told = ''; sfx('jump', { rate: clamp(.6 + at.g * .4, .6, 1.5) }); }
function land() { const { j } = air; air = null; told = j.say; sfx('land'); puff = 1; if (!been.has(j.n)) { been.add(j.n); save.set('jumps', [...been]); go('jump'); if (been.size === JUMPS.length) { sound.win(); toast(`You have jumped on all ${JUMPS.length} worlds! Champion space hopper.`, 6000); } else sound.good(); } }
let puff = 0, cam = 0;
function jumping(c, w, hh, dt) {
  t += dt; const j = at, dur = j.tether ? 6 : long(j), warp = j.tether ? 1 : dur > 10 ? dur / 10 : 1;
  if (air) { air.t += dt * warp; if (air.t >= dur) land(); }
  puff *= .94;
  const T = air ? air.t : 0;
  let up = 0, vy = 0;
  if (air) {
    if (j.tether) {
      const u = T / dur;
      up = Math.sin(u * Math.PI) * 18;
      vy = Math.cos(u * Math.PI) * 9;
    } else {
      const v = Math.sqrt(2 * 9.81 * j.g * tall(j));
      up = Math.max(0, v * T - 9.81 * j.g * T * T / 2);
      vy = v - 9.81 * j.g * T;
    }
  }
  const M = hh / 5.2, ground = hh - foot - 26, see = (ground - 170) / M; cam += (Math.max(0, up + 1 - see) - cam) * Math.min(1, dt * 5); const Y = (m) => ground - (m - cam) * M, g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, j.sky[0]); g.addColorStop(1, j.sky[1]); c.fillStyle = g; c.fillRect(0, 0, w, hh);
  const dark = lum(j.sky[0]) < .28, space = j.sky[0] === '#05060f';
  if (space || j.exo) { c.fillStyle = '#fff'; for (const [x, y, r] of stars) { c.globalAlpha = (space ? .5 : .25) + .35 * Math.sin(t + x * 40); c.fillRect(x * w, (y * hh + cam * 9) % hh, r * 1.5, r * 1.5); } c.globalAlpha = 1; }
  if (j.host && INFO[j.host]) ball(c, w * .82, 175 + cam * 5, j.host === 'Jupiter' ? 76 : j.host === 'Saturn' ? 56 : j.host === 'Mars' ? 88 : 42, j.host, [-.5, -.5]);
  else if (j.host && LITTLE[j.host]) globe(c, j.host, w * .82, 160 + cam * 5, j.host === 'Pluto' ? 46 : 26, t);
  if (j.exo === 'red') { const rg = c.createRadialGradient(w * .8, 155, 8, w * .8, 155, 86); rg.addColorStop(0, '#ffd0a8'); rg.addColorStop(.45, '#e85a3a'); rg.addColorStop(1, '#e85a3a00'); c.fillStyle = rg; c.beginPath(); c.arc(w * .8, 155, 86, 0, 7); c.fill(); for (const [dx, dy, r] of [[-90, 26, 7], [-54, -20, 5], [-130, -8, 4]]) { c.fillStyle = '#ffe4d0aa'; c.beginPath(); c.arc(w * .8 + dx, 155 + dy, r, 0, 7); c.fill(); } }
  if (j.exo === 'lava') { const lg = c.createRadialGradient(w * .8, 145, 10, w * .8, 145, 100); lg.addColorStop(0, '#fff4c8'); lg.addColorStop(.45, '#ff9a3a'); lg.addColorStop(1, '#ff5a1a00'); c.fillStyle = lg; c.beginPath(); c.arc(w * .8, 145, 100, 0, 7); c.fill(); }
  const mid = w / 2, rx = mid - Math.min(190, w * .36), step = up > 100 ? 25 : up > 30 ? 5 : 1;
  c.strokeStyle = c.fillStyle = dark ? '#ffffffc0' : '#1a1030b0'; c.lineWidth = 2; c.font = '700 14px Andika'; c.textAlign = 'right';
  const startM = Math.max(0, Math.floor(cam / step) * step);
  for (let m = startM; Y(m) > 90; m += step) { c.beginPath(); c.moveTo(rx, Y(m)); c.lineTo(rx + 20, Y(m)); if (step === 1 && Y(m + .5) > 90) { c.moveTo(rx, Y(m + .5)); c.lineTo(rx + 10, Y(m + .5)); } c.stroke(); c.fillText(m ? `${m} m` : '0', rx - 8, Y(m) + 5); }
  c.fillStyle = j.land; c.beginPath(); c.moveTo(0, hh); c.lineTo(0, Y(0) + 4); for (let x = 0; x <= w + 40; x += 40) c.lineTo(x, Y(0) + 8 + Math.sin(x * .013 + j.g * 9) * 7); c.lineTo(w, hh); c.fill(); c.fillStyle = '#0002'; if (!j.cloud) for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse((i * 173 + 60) % w, Y(0) + 34 + (i * 37) % 90, 26 + i * 3, 7, 0, 0, 7); c.fill(); }
  if (j.tether && air) { c.strokeStyle = '#ffd257'; c.lineWidth = 3; c.setLineDash([7, 6]); c.beginPath(); c.moveTo(mid, Y(0) + 6); c.lineTo(mid, Y(up) - 18); c.stroke(); c.setLineDash([]); }
  const near = clamp(1 - up / 3, .25, 1); c.fillStyle = '#0004'; c.beginPath(); c.ellipse(mid, Y(0) + 8, 50 * near, 9 * near, 0, 0, 7); c.fill(); if (puff > .05) { c.fillStyle = `rgba(255,255,255,${puff * .6})`; for (let i = -3; i < 4; i++) { c.beginPath(); c.arc(mid + i * 20 * (2 - puff), Y(0) - (1 - puff) * 14, 11 * puff, 0, 7); c.fill(); } }
  const size = M * 1.05, squash = air ? 1 + clamp(vy * .05, -.06, .1) : 1 + Math.sin(t * 3) * .015 - puff * .16; if (hop.complete && hop.naturalWidth) { const ih = size * hop.naturalHeight / hop.naturalWidth; c.save(); c.translate(mid, Y(up) + 8); c.rotate(air && j.g < .2 ? Math.sin(T * 1.4) * .16 : 0); c.scale(2 - squash, squash); c.drawImage(hop, -size / 2, -ih, size, ih); if (j.n !== 'Earth') { c.fillStyle = '#d8f4ff30'; c.strokeStyle = '#ffffffc0'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, -ih * .54, size * .56, ih * .57, 0, 0, 7); c.fill(); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(0, -ih * .54, size * .44, 3.6, 4.3); c.stroke(); } c.restore(); }
  label.style.color = dark ? '#fff' : '#1a0e2e';
  const wt = 25 * j.g < .5 ? 'less than half a kilo' : 25 * j.g < 1 ? 'less than a kilo' : `${Math.round(25 * j.g)} kilo${Math.round(25 * j.g) === 1 ? '' : 's'}`;
  const headline = air ? (j.tether ? 'Safety tether holding!' : `${air.t.toFixed(1)} seconds in the air`) : told ? (j.tether ? `Escape speed on ${j.n}!` : `${words(tall(j))} on ${j.n.replace('The', 'the')}`) : `${j.n} (${j.g < .01 ? j.g : Number(j.g.toFixed(2))}g)`;
  const sub = air ? `${up.toFixed(1)} metres up${warp > 1.2 ? ` · ${Math.round(warp)}× speed` : ''}` : told || `If you weigh 25 kilos at home, the scales here would say ${wt}. Jump and see.`;
  say(headline, sub);
}
function visit(n) { sfx('whoosh', { vol: .3 }); const i = INFO[n], c = h('canvas', { width: 420, height: 200, style: 'border-radius:14px;background:#120a26;margin-bottom:14px;width:100%' }); ball(c.getContext('2d'), 210, 100, n === 'Saturn' ? 52 : 76, n, [-.5, -.5]);
  const big = i.size > 1.05 ? `${i.size} Earths would fit side by side across it.` : i.size < .9 ? 'It is smaller than Earth.' : n === 'Earth' ? 'You are here.' : 'It is almost the same size as Earth.', yr = i.year < 700 ? `${i.year} Earth days` : `${Math.round(i.year / 365.25)} Earth years`, j = JUMPS.find((q) => q.n === n);
  modal(n, c, h('p', i.note), h('p', big), h('ul', { style: 'padding-left:1.2em' }, h('li', `One year: ${yr}`), h('li', `One spin: ${i.day}`), h('li', i.moons ? `Known moons: ${i.moons}${i.moons > 9 ? ', and people keep finding more' : ''}` : 'No moons')), h('div', { class: 'row' }, sayButton(`${n}. ${i.note} ${big}`), j && h('a', { class: 'btn', href: '#jump', onclick: () => { at = j; jumpGroup = j.group; air = null; told = ''; cam = 0; } }, 'Jump on it'), h('a', { class: 'btn soft', href: `/sites/rabbit-hole/#${n.toLowerCase()}` }, 'Read more')), h('div', { class: 'row', style: 'margin-top:12px' }, Object.keys(LITTLE).filter((m) => LITTLE[m].home === n).map((m) => h('a', { class: 'btn soft', href: `#${encodeURIComponent(m)}` }, m)))); }
function route() { const n = decodeURIComponent(location.hash.slice(1)); if (!n) return; $('dialog[open]')?.close(); if (MODES[n]) go(n); else if (INFO[n]) visit(n); else if (LITTLE[n]) { go('little'); meet(n); } history.replaceState(null, '', location.pathname); }
go('orbit'); route(); addEventListener('hashchange', route); addEventListener('resize', () => { foot = bar.offsetHeight; });
addEventListener('keydown', (e) => { if (mode === 'jump' && e.code === 'Space' && !$('dialog[open]') && !e.target.closest('button')) { e.preventDefault(); leap(); } });
