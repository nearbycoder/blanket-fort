import { h, $, ready, stage, drag, button, toast, sound, score, sayButton, shuffle, clamp, calm, topList, modal, pick as pickOne } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { PLACES, WONDERS, WONDER_CATS } from './places.js';
await ready;
const world = await fetch('/data/world.json').then((r) => r.json()), R = Math.PI / 180, HUES = ['#e9b44c', '#e07a5f', '#81b29a', '#f2cc8f', '#c98bb9', '#9ac96b'];
let lon = -20, lat = 20, zoom = 1, spin = calm ? 0 : 5, pick = null, pickedWonder = null, pinAt = null, quiz = null, fly = null, layer = 'all';
for (const [i, c] of world.entries()) { c.tint = c.name === 'Antarctica' ? '#fff' : HUES[(i * 7 + c.name.length) % 6]; let n = 0, X = 0, Y = 0; const big = c.polys.reduce((a, b) => (b.length > a.length ? b : a)); for (let j = 0; j < big.length; j += 2) { X += big[j]; Y += big[j + 1]; n++; } c.mid = [X / n, Y / n]; }
const fmtCoord = (la, lo) => `${Math.abs(la).toFixed(1)}° ${la >= 0 ? 'N' : 'S'}, ${Math.abs(lo).toFixed(1)}° ${lo >= 0 ? 'E' : 'W'}`;
const shownWonders = () => (layer === 'off' || quiz ? [] : layer === 'all' ? WONDERS : WONDERS.filter((w) => w.cat === layer));
const view = h('div', { class: 'full' }), card = h('div', { class: 'card', hidden: true }), ask = h('div', { class: 'ask', hidden: true, role: 'status' });
const find = h('input', {
  list: 'names', placeholder: 'Find a country or wonder', 'aria-label': 'Find a country or wonder',
  onchange: () => {
    const q = find.value.trim().toLowerCase(); if (!q) return;
    const c = world.find((x) => PLACES[x.name].name.toLowerCase() === q) ?? world.find((x) => PLACES[x.name].name.toLowerCase().includes(q));
    const w = WONDERS.find((x) => x.name.toLowerCase() === q) ?? WONDERS.find((x) => x.name.toLowerCase().includes(q));
    if (w && (!c || w.name.toLowerCase() === q)) { if (layer === 'off' || (layer !== 'all' && layer !== w.cat)) { layer = 'all'; drawLayers(); } chooseWonder(w); fly = [w.lon, w.lat]; zoom = Math.max(zoom, 1.5); find.value = ''; }
    else if (c) { choose(c); fly = c.mid; find.value = ''; }
    else toast('That is not on this globe. Try another country, landmark or ocean!');
  },
});
const start = button('Find it! game', play);
const surprise = button('Surprise place!', () => {
  if (quiz) play();
  const pool = layer === 'off' || layer === 'all' ? WONDERS : WONDERS.filter((w) => w.cat === layer);
  if (layer === 'off') { layer = 'all'; drawLayers(); }
  const w = pickOne(pool.filter((x) => x !== pickedWonder));
  chooseWonder(w); fly = [w.lon, w.lat]; zoom = Math.max(zoom, 1.6); sfx('whoosh', { vol: .45 });
}, { class: 'btn soft' });
const layersBar = h('div', { class: 'layers', role: 'group', 'aria-label': 'Show pins on globe' });
const LAYER_OPT = [['all', 'All pins'], ['landmark', 'Landmarks'], ['nature', 'Nature'], ['culture', 'Culture'], ['ocean', 'Oceans'], ['off', 'Hide pins']];
function drawLayers() {
  layersBar.replaceChildren(...LAYER_OPT.map(([k, label]) => {
    const dot = WONDER_CATS[k] ? h('i', { class: 'dot', style: `background:${WONDER_CATS[k].col}` }) : null;
    return h('button', { type: 'button', class: 'pill', 'aria-pressed': String(layer === k), onclick: () => { layer = k; if (pickedWonder && layer !== 'all' && layer !== pickedWonder.cat) { pickedWonder = null; pinAt = null; card.hidden = true; } sound.tick(); drawLayers(); } }, dot, label);
  }));
}
drawLayers();
const datalist = h('datalist', { id: 'names' }, [...world.map((c) => h('option', { value: PLACES[c.name].name })), ...WONDERS.map((w) => h('option', { value: w.name }))]);
view.append(ask, card, h('div', { class: 'tools' }, h('div', { class: 'find' }, find, datalist), h('div', { class: 'btnrow' }, surprise, start), layersBar)); $('#main').append(view);
let S; const size = () => Math.min(S.w, S.h) * .44 * zoom;
const project = (a, b) => { const sl = Math.sin(lat * R), cl = Math.cos(lat * R), l = (a - lon) * R, p = b * R, cp = Math.cos(p); return [cp * Math.sin(l), cl * Math.sin(p) - sl * cp * Math.cos(l), sl * Math.sin(p) + cl * cp * Math.cos(l)]; };
S = stage(view, (c, w, hh, dt) => {
  if (fly) { let dx = ((fly[0] - lon + 540) % 360) - 180; const dy = fly[1] - lat; lon += dx * Math.min(1, dt * 5); lat += dy * Math.min(1, dt * 5); if (Math.abs(dx) + Math.abs(dy) < .5) fly = null; } else if (spin && !quiz) lon -= spin * dt;
  lat = clamp(lat, -88, 88); c.clearRect(0, 0, w, hh); const r = size(), cx = w / 2, cy = hh * .5, sl = Math.sin(lat * R), cl = Math.cos(lat * R);
  c.fillStyle = '#0003'; c.beginPath(); c.ellipse(cx, cy + r * 1.06, r * .7, r * .06, 0, 0, 7); c.fill();
  const g = c.createRadialGradient(cx - r * .35, cy - r * .4, r * .1, cx, cy, r); g.addColorStop(0, '#a9e4ee'); g.addColorStop(1, '#3d9fb8'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
  const at = (a, b) => { const l = (a - lon) * R, p = b * R, cp = Math.cos(p); return [cp * Math.sin(l), cl * Math.sin(p) - sl * cp * Math.cos(l), sl * Math.sin(p) + cl * cp * Math.cos(l)]; };
  c.strokeStyle = '#ffffff50'; c.lineWidth = 1; for (let b = -60; b <= 60; b += 30) { c.beginPath(); let on = false; for (let a = 0; a <= 360; a += 6) { const [x, y, z] = at(a, b); if (z > 0) { on ? c.lineTo(cx + x * r, cy - y * r) : c.moveTo(cx + x * r, cy - y * r); on = true; } else on = false; } c.stroke(); }
  c.lineJoin = 'round';
  for (const k of world) for (const p of k.polys) {
    let any = false; c.beginPath();
    for (let j = 0; j < p.length; j += 2) { let [x, y, z] = at(p[j], p[j + 1]); if (z > 0) any = true; else { const m = Math.hypot(x, y) || 1; x /= m; y /= m; } j ? c.lineTo(cx + x * r, cy - y * r) : c.moveTo(cx + x * r, cy - y * r); }
    if (!any) continue; c.closePath(); c.fillStyle = k === pick ? '#dc3f38' : k.tint; c.fill(); c.strokeStyle = '#14384a88'; c.lineWidth = k === pick ? 2 : .8; c.stroke();
  }
  const pins = shownWonders(), pr = zoom > 2 ? 4.4 : 3.2;
  for (const wn of pins) {
    if (wn === pickedWonder) continue;
    const [x, y, z] = at(wn.lon, wn.lat); if (z <= .08) continue;
    const X = cx + x * r, Y = cy - y * r;
    c.fillStyle = WONDER_CATS[wn.cat].col; c.strokeStyle = '#14384a'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(X, Y, pr, 0, 7); c.fill(); c.stroke();
  }
  if (pinAt) { const [x, y, z] = at(pinAt[1], pinAt[0]); if (z > 0) { const X = cx + x * r, Y = cy - y * r; c.fillStyle = '#dc3f38'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(X, Y - 24, 11, 2.6, .54); c.lineTo(X, Y); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(X, Y - 25, 4, 0, 7); c.fill(); } }
  c.strokeStyle = '#14384a'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
});
const under = (mx, my) => { const r = size(), x = (mx - S.w / 2) / r, y = -(my - S.h * .5) / r, q = x * x + y * y; if (q > 1) return null; const z = Math.sqrt(1 - q), sl = Math.sin(lat * R), cl = Math.cos(lat * R); return [((lon + Math.atan2(x, z * cl - y * sl) / R + 540) % 360) - 180, Math.asin(y * cl + z * sl) / R]; };
const holds = (p, x, y) => { let on = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if (p[i + 1] > y !== p[j + 1] > y && x < (p[j] - p[i]) * (y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) on = !on; return on; };
function hitWonder(mx, my) {
  const r = size(), cx = S.w / 2, cy = S.h * .5; let best = null, bestD = 15;
  for (const wn of shownWonders()) {
    const [x, y, z] = project(wn.lon, wn.lat); if (z <= .08) continue;
    const d = Math.hypot(cx + x * r - mx, cy - y * r - my);
    if (d < bestD) { bestD = d; best = wn; }
  }
  return best;
}
let from = null, moved = 0; const touches = new Map(); let pinch = 0;
drag(S.canvas, { down(x, y) { from = [x, y, lon, lat]; moved = 0; fly = null; spin = 0; }, move(x, y) { if (touches.size > 1) return; const k = 57 / size(); moved = Math.max(moved, Math.hypot(x - from[0], y - from[1])); lon = from[2] - (x - from[0]) * k; lat = from[3] + (y - from[1]) * k; }, up(x, y) {
  if (moved > 8) return;
  if (!quiz) { const w = hitWonder(x, y); if (w) { chooseWonder(w); return; } }
  const p = under(x, y); if (!p) return;
  const c = world.find((k) => k.polys.some((q) => holds(q, ...p)));
  if (quiz) guess(c); else choose(c);
} });
S.canvas.addEventListener('pointerdown', (e) => touches.set(e.pointerId, [e.clientX, e.clientY])); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => { touches.delete(e.pointerId); pinch = 0; if (from) from = [from[0], from[1], from[2], from[3]]; });
S.canvas.addEventListener('pointermove', (e) => { if (!touches.has(e.pointerId)) return; touches.set(e.pointerId, [e.clientX, e.clientY]); if (touches.size === 2) { moved = 99; const [a, b] = [...touches.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom = clamp(zoom * d / pinch, .8, 6); pinch = d; } });
S.canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom = clamp(zoom * (e.deltaY < 0 ? 1.12 : .9), .8, 6); }, { passive: false });
function choose(c) {
  pick = c ?? null; pickedWonder = null; card.hidden = !c; pinAt = null; if (!c) return; const p = PLACES[c.name]; sound.pop();
  card.replaceChildren(h('div', { style: 'position:absolute;right:12px;top:12px' }, sayButton(`${p.name}. The capital is ${p.capital}. ${p.fact}`)), h('h2', p.name), h('dl', h('dt', 'Capital'), h('dd', p.capital), h('dt', 'Hello'), h('dd', p.hello)), h('p', p.fact), h('a', { class: 'btn', href: `/sites/night-sky/#at/${c.mid[1].toFixed(1)},${c.mid[0].toFixed(1)}/${encodeURIComponent(p.name)}` }, 'See the sky from here'));
}
function chooseWonder(w) {
  pick = null; pickedWonder = w; pinAt = [w.lat, w.lon]; card.hidden = false; sfx('sparkle', { vol: .45 });
  const meta = WONDER_CATS[w.cat];
  const where = w.where === w.region ? w.where : `${w.where} · ${w.region}`;
  card.replaceChildren(
    h('div', { style: 'position:absolute;right:12px;top:12px' }, sayButton(`${w.name}, in ${w.where}. ${w.fact}`)),
    h('span', { class: 'badge', style: `--c:${meta.col}` }, meta.badge),
    h('h2', w.name),
    h('dl', h('dt', 'Where'), h('dd', where), h('dt', 'Globe'), h('dd', fmtCoord(w.lat, w.lon))),
    h('p', w.fact),
    h('a', { class: 'btn', href: `/sites/night-sky/#at/${w.lat.toFixed(2)},${w.lon.toFixed(2)}/${encodeURIComponent(w.name)}` }, 'See the sky from here'),
  );
}
function play() {
  if (quiz) { quiz = null; ask.hidden = true; start.textContent = 'Find it! game'; return; }
  choose(null); start.textContent = 'Stop'; const known = world.filter((c) => !/^(Fr\. S\.|N\. Cyprus|Somaliland|W\. Sahara|Falkland|New Caledonia|Puerto)/.test(c.name) && c.polys.reduce((n, p) => n + p.length, 0) > 24);
  quiz = { list: shuffle(known).slice(0, 10), n: 0, right: 0, tries: 0 }; next();
}
function next() { if (quiz.n >= quiz.list.length) { const r = quiz.right; quiz = null; ask.hidden = true; start.textContent = 'Find it! game'; sound.win(); return score('globe', r).then(({ top }) => modal(`You found ${r} out of 10`, h('p', 'Ten is very hard, even for grown-ups.'), topList(top, (s) => `${s} out of 10`), button('Play again', (e) => { e.target.closest('dialog').close(); play(); }))); } quiz.tries = 0; ask.hidden = false; ask.textContent = `${quiz.n + 1}. Find ${PLACES[quiz.list[quiz.n].name].name}`; }
function guess(c) {
  const want = quiz.list[quiz.n]; if (!c) return toast('That is the sea.');
  if (c === want) { if (!quiz.tries) quiz.right++; sound.good(); pick = c; toast(quiz.tries ? 'There it is!' : 'Yes! First try.'); } else if (++quiz.tries < 2) { sound.bad(); return toast(`That is ${PLACES[c.name].name}. One more try.`); } else { sound.bad(); toast(`It is over here.`); pick = want; fly = want.mid; }
  quiz.n++; const q = quiz; setTimeout(() => { if (quiz === q) { pick = null; next(); } }, 1800);
}
// Other sites can point here: #at/lat,lon/Label
function linked() { const m = /^#at\/(-?[\d.]+),(-?[\d.]+)\/(.*)$/.exec(location.hash); if (!m) return; spin = 0; pick = null; pickedWonder = null; pinAt = [+m[1], +m[2]]; fly = [+m[2], +m[1]]; zoom = 1.6; card.hidden = false; card.replaceChildren(h('h2', decodeURIComponent(m[3])), h('p', { style: 'margin:0' }, 'It happened where the red pin is. Spin the globe, or tap a country or wonder to learn about it.'), history.length > 1 && h('p', { style: 'margin:12px 0 0' }, button('Go back', () => history.back()))); } linked(); addEventListener('hashchange', linked);
