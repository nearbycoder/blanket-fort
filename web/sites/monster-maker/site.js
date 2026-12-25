import { h, $, ready, stage, drag, button, keep, open, save, api, sound, toast, modal, oops, rnd, pick, clamp, calm, beforeSleep } from '/shared/fort.js';
import { sfx, music } from '/shared/sounds.js';
import { bunny } from '/shared/art.js';
import { sparks, picture, stamp } from '/shared/scenery.js';
import { N, TAU, COLOURS, SHAPES, SHAPE_NAMES, SKINS, FURS, LEGS, PARTS, DANCES, kindOf, newPart, seat, spots, tall, high, gait, draw, pose, surprise, nameOne, icon } from './monster.js';
import { speak, jaw, band } from './voice.js';
await ready;
const HOUSES = ['#ff9d7a', '#ffd66b', '#8fd6ff', '#c79aff', '#9be8a8', '#ff9ec4'];
const main = $('#main'), den = h('div', { class: 'den' }), shelf = h('div', { class: 'shelf' }), lab = h('div', { class: 'lab' }, den, shelf), fx = sparks(), drums = band(), plate = h('button', { class: 'name', type: 'button', onclick: card }), acts = h('div', { class: 'acts' }), fix = h('div', { class: 'fix', hidden: true }); main.append(lab);
const kept = await save.get('draft'); let m = kept?.m ?? surprise(rnd, pick), made = kept?.made ?? { id: null, title: '', shared: false }, tab = 'body', chosen = null, past = [], t = 0, mode = 'make', dancing = 0, danceIdx = 0;
let jr = [...m.r], jv = Array(N).fill(0), shown = tall(m), sq = 0, sqv = 0, talk = null, look = [0, 0], ptr = [0, 0], grab = null, drop = [], hello = 1, cx = 0, fy = 0, k = 1;
den.append(plate, acts, fix);
const copy = (v) => structuredClone(v), putDraft = () => save.set('draft', { m, made }), draft = () => { clearTimeout(draft.t); draft.t = setTimeout(putDraft, 900); }; beforeSleep(putDraft);
const remember = () => { past.push(JSON.stringify(m)); if (past.length > 80) past.shift(); };
function undo() { if (!past.length) return toast('Nothing to undo yet.'); m = JSON.parse(past.pop()); chosen = null; sfx('undo'); refresh(); }
function refresh() { plate.textContent = m.name; tray(); tools(); draft(); }
const say = (who = m) => { talk = { ...speak(who), at: t }; return talk; };
const curDance = () => DANCES[danceIdx % DANCES.length];

// ---------- the workshop: a snug cave with things watching from the dark
let back = null; const eyes = Array.from({ length: 9 }, (_, i) => [.05 + i * .115 + rnd(-.02, .02), rnd(.12, .5), rnd(5, 9), rnd(0, 6)]);
function cave(w, hh) {
  const cv = h('canvas', { width: Math.max(1, w | 0), height: Math.max(1, hh | 0) }), c = cv.getContext('2d'), g = c.createRadialGradient(w / 2, hh * .5, 30, w / 2, hh * .55, Math.max(w, hh) * .75); g.addColorStop(0, '#8a5fd6'); g.addColorStop(.45, '#5533a0'); g.addColorStop(1, '#221250'); c.fillStyle = g; c.fillRect(0, 0, w, hh);
  c.fillStyle = '#ffffff0b'; for (let i = 0; i < 26; i++) { c.beginPath(); c.ellipse((i * 173) % w, (i * 97) % (hh * .75), 34 + i % 5 * 14, 22 + i % 4 * 9, i, 0, 7); c.fill(); }
  for (let i = 0; i < w / 60 + 1; i++) { const x = i * 60 + (i * 31 % 25), L = 34 + (i * 53 % 70); c.fillStyle = i % 2 ? '#2c1866' : '#371f7c'; c.beginPath(); c.moveTo(x - 40, 0); c.quadraticCurveTo(x - 6, 12, x, L); c.quadraticCurveTo(x + 6, 12, x + 40, 0); c.fill(); }
  const f = hh * .8; c.fillStyle = '#3d2380'; c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, f - 14 - Math.sin(x * .013) * 9); c.lineTo(w + 20, hh); c.fill(); c.fillStyle = '#2e1966'; c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, hh * .9 - Math.sin(x * .01 + 2) * 12); c.lineTo(w + 20, hh); c.fill();
  const shroom = (x, y, s, col) => { const l = c.createRadialGradient(x, y - s, 2, x, y - s, s * 2.6); l.addColorStop(0, col + '88'); l.addColorStop(1, col + '00'); c.fillStyle = l; c.fillRect(x - s * 3, y - s * 4, s * 6, s * 6); c.fillStyle = '#ffeedd'; c.beginPath(); c.roundRect(x - s * .22, y - s, s * .44, s, s * .2); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, y - s * .85, s * .8, Math.PI, 0); c.quadraticCurveTo(x, y - s * .55, x - s * .8, y - s * .85); c.fill(); c.fillStyle = '#fff'; for (const [a, b, r] of [[-.4, -1.1, .12], [.1, -1.4, .15], [.45, -1.05, .1]]) { c.beginPath(); c.arc(x + a * s, y + b * s, r * s, 0, 7); c.fill(); } };
  shroom(w * .1, f + 8, 40, '#ff6fae'); shroom(w * .16, f + 22, 24, '#5fe0ff'); shroom(w * .9, f + 12, 46, '#5fe0ff'); shroom(w * .83, f + 26, 26, '#ffd23a'); shroom(w * .04, f + 30, 22, '#ffd23a'); return cv;
}
const place = (w, hh) => { cx = w / 2; fy = hh - (w < 500 ? 142 : 112); k = clamp(Math.min((fy - 70) / 345, w / 370), .5, 2.1); };
let skyline = null, gang = [], wave = 0, partying = false, confetti = Array.from({ length: 46 }, (_, i) => ({ x: Math.random(), y: Math.random(), c: ['#ff6fae', '#ffe25f', '#5fe0ff', '#8be07a', '#c79aff'][i % 5], a: rnd(0, 6) }));
const crowd = [['#ffb3d6', 'flop'], ['#bfe6ff', 'up'], ['#ffd98a', 'short'], ['#c9f2b0', 'one'], ['#d9b3ff', 'up']].map(([fluff, ears]) => picture(bunny({ fluff, ears })));
const S = stage(den, (c, w, hh, dt) => { t += dt; mode === 'make' ? workshop(c, w, hh, dt) : parade(c, w, hh, dt); fx.draw(c, dt); }, { resize: (w, hh) => { back = cave(w, hh); skyline = town(w, hh); place(w, hh); } });
function workshop(c, w, hh, dt) {
  place(w, hh); c.drawImage(back, 0, 0, w, hh); const want = [clamp((ptr[0] - cx) / 160, -1, 1), clamp((ptr[1] - fy + 170 * k) / 160, -1, 1)]; look[0] += (want[0] - look[0]) * dt * 7; look[1] += (want[1] - look[1]) * dt * 7;
  for (const [x, y, r, a] of eyes) { const b = (t * .5 + a) % 4 < .14 ? .1 : 1; for (const d of [-1, 1]) { c.fillStyle = '#ffe98a'; c.beginPath(); c.ellipse(x * w + d * r * 1.3, y * hh, r, r * b, 0, 0, 7); c.fill(); c.fillStyle = '#22163f'; c.beginPath(); c.ellipse(x * w + d * r * 1.3 + clamp((ptr[0] - x * w) / 200, -1, 1) * r * .4, y * hh + clamp((ptr[1] - y * hh) / 200, -1, 1) * r * .4, r * .45, r * .5 * b, 0, 0, 7); c.fill(); } }
  c.fillStyle = '#1d0f4a88'; c.beginPath(); c.ellipse(cx, fy + 26, 178 * k, 34 * k, 0, 0, 7); c.fill(); c.fillStyle = '#c08a4a'; c.beginPath(); c.ellipse(cx, fy + 14, 160 * k, 29 * k, 0, 0, 7); c.fill(); c.fillStyle = '#e8b878'; c.beginPath(); c.ellipse(cx, fy + 3, 160 * k, 28 * k, 0, 0, 7); c.fill(); c.strokeStyle = '#c08a4a'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(cx, fy + 3, (135 - i * 34) * k, (23 - i * 6) * k, 0, 0, 7); c.stroke(); }
  for (let i = 0; i < N; i++) { const f = (m.r[i] - jr[i]) * 190 - jv[i] * 11; jv[i] += f * dt; jr[i] += jv[i] * dt; } if (!grab) shown += (tall(m) - shown) * Math.min(1, dt * 9); sqv += (-sq * 230 - sqv * 9) * dt; sq += sqv * dt;
  const wasDancing = dancing > 0; dancing = Math.max(0, dancing - dt); if (wasDancing && dancing === 0) tools();
  hello = Math.min(1, hello + dt * 1.6);
  const now = { ...m, r: jr }, { p } = pose(m, t, dancing && !calm ? 'dance' : 'stand', { look: [...look], mouth: talk ? jaw(talk, t - talk.at) : grab?.part || grab?.pull !== undefined ? .7 : 0, move: curDance().id }); p.sx *= 1 + sq; p.sy *= 1 - sq; if (hello < 1) { const e = 1 - Math.cos(hello * 9) * (1 - hello); p.sx *= 2 - e; p.sy *= e; }
  c.save(); c.translate(cx, fy); c.scale(k, k); c.translate(0, tall(now) - shown); draw(c, now, p, { glow: grab?.pull !== undefined ? '#ffffffcc' : null }); c.restore();
  if (chosen && m.parts.includes(chosen)) { c.strokeStyle = '#ffe25f'; c.lineWidth = 4; c.setLineDash([9, 7]); c.lineDashOffset = -t * 22; for (const s of spots(m, chosen)) { const [x, y] = toScreen(s.x, s.y), r = (kindOf[chosen.k] === 'arms' || kindOf[chosen.k] === 'tails' ? 26 : 32) * chosen.s * k; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); } c.setLineDash([]); }
  for (const d of drop) { d.v += 1400 * dt; d.y += d.v * dt; d.x += d.vx * dt; d.q.t += dt * 7; if (d.y > hh + 90) d.dead = true; c.save(); c.translate(d.x, d.y); c.scale(k, k); const im = d.im; c.rotate(d.q.t); c.drawImage(im, -40, -40, 80, 80); c.restore(); } drop = drop.filter((d) => !d.dead);
  bubble(c, talk, cx + 60 * k, fy - (tall(m) - high(m.r) + 36) * k, w); if (talk && t - talk.at > talk.len + 1) talk = null;
}
function bubble(c, s, x, y, w) { if (!s) return; const u = Math.min(1, (t - s.at) * 7), tx = s.text; c.font = '400 24px "Bagel Fat One"'; const bw = c.measureText(tx).width + 34; x = clamp(x, bw / 2 + 8, w - bw / 2 - 8); y = Math.max(92, y); c.save(); c.translate(x, y); c.scale(u, u); c.rotate(Math.sin(t * 6) * .03); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-bw / 2, -24, bw, 44, 20); c.moveTo(-22, 16); c.lineTo(-30, 40); c.lineTo(0, 17); c.fill(); c.fillStyle = '#2b1a5e'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tx, 0, -1); c.restore(); c.textBaseline = 'alphabetic'; }
const toBody = (x, y) => [(x - cx) / k, (y - fy) / k + shown], toScreen = (x, y) => [cx + x * k, fy + (y - shown) * k];

// ---------- hands on
const hit = (x, y) => { for (const q of [...m.parts].reverse()) { const g = kindOf[q.k], big = (g === 'mouths' ? 34 : g === 'arms' || g === 'tails' ? 34 : 27) * q.s; for (const s of spots(m, q)) { const out = g === 'eyes' ? (q.k === 'stalk' || q.k === 'tristalk' ? -40 : 0) : 0, far = g === 'arms' || g === 'tails' || g === 'tops' ? 22 * q.s : 0; if (Math.hypot(x - s.x - Math.cos(s.a) * far, y - s.y - Math.sin(s.a) * far - out * .5) < big + (out ? 14 : 0)) return { q, i: s.i }; } } return null; };
den.addEventListener('pointermove', (e) => { const r = den.getBoundingClientRect(); ptr = [e.clientX - r.left, e.clientY - r.top]; });
drag(S.canvas, {
  down(x, y) {
    if (mode !== 'make') { tapParade(x, y); return false; } ptr = [x, y]; const [u, v] = toBody(x, y), p = hit(u, v), d = Math.hypot(u, v), a = Math.atan2(v, u), R = seat(m.r, a);
    if (p) { remember(); grab = { part: p.q, i: p.i, moved: 0, x, y }; if (chosen !== p.q) { chosen = p.q; tools(); } sfx('squish', { vol: .6 }); return; }
    if (d > R * .55 && d < R + 46) { remember(); grab = { pull: a, r0: d, was: [...m.r], moved: 0, x, y }; sfx('squish'); return; }
    if (chosen) { chosen = null; tools(); } if (d <= R) { sqv = 3; sfx('giggle'); say(); talk.text = pick(['Hee hee', 'That tickles', 'Oof', talk.text]); fx.burst(x, y, { n: 8, shapes: ['heart', 'dot'], colours: COLOURS[m.c % COLOURS.length], speed: 160 }); } else fx.burst(x, y, { n: 6 }); return false;
  },
  move(x, y) {
    if (!grab) return; grab.moved = Math.max(grab.moved, Math.hypot(x - grab.x, y - grab.y)); const [u, v] = toBody(x, y);
    if (grab.part) { if (grab.moved < 6) return; const q = grab.part, g = kindOf[q.k]; let a = Math.atan2(v, u); if (grab.i) a = Math.PI - a; const d = Math.hypot(u, v), R = seat(m.r, a); q.a = a; q.f = g === 'eyes' || g === 'mouths' ? Math.min(1.25, d / R) : clamp(d / R, .55, 1.02); grab.off = d > R + 95; }
    else { const d = clamp(Math.hypot(u, v) / .97, 46, 185), diff = d - Math.max(46, seat(grab.was, grab.pull) / .97), by = grab.r0 - seat(grab.was, grab.pull), a = Math.atan2(v, u); if (grab.moved < 5) return; for (let i = 0; i < N; i++) { let q = Math.abs(i * TAU / N - ((a + TAU) % TAU)); if (q > Math.PI) q = TAU - q; m.r[i] = Math.round(clamp(grab.was[i] + (diff - by) * Math.exp(-q * q / .22), 46, 185)); } if (Math.random() < .08) sfx('squish', { vol: .4, rate: rnd(.8, 1.4) }); }
  },
  up(x, y) {
    if (!grab) return; const g = grab; grab = null; if (g.moved < 6) { past.pop(); if (g.pull !== undefined) { sqv = 2; say(); } return; }
    if (g.off) { m.parts.splice(m.parts.indexOf(g.part), 1); chosen = null; fall(g.part, x, y); tools(); } else { sfx(g.part ? 'pop' : 'boing'); sqv = 1.5; } draft();
  },
});
const fall = (q, x, y) => { const im = h('canvas', { width: 80, height: 80 }); icon(im.getContext('2d'), m, 'part', q.k, 80); drop.push({ q: { t: 0 }, im, x, y, v: -350, vx: rnd(-120, 120) }); sfx('zip'); };
function stick(kd) { remember(); const q = newPart(kd), g = kindOf[kd], same = m.parts.filter((p) => kindOf[p.k] === g).length; if (g === 'eyes' && same) { q.f = [.38, .66, .15, .5, .75][same % 5]; q.a = [-1.05, -.7, -.2, -1.3, -1][same % 5]; q.s = [1, .8, .7][same % 3]; } if (g === 'tops' && same) q.a += same * .3 * (q.two ? 1 : 0); if (g === 'arms' && same) q.a += .3 * same; if (g === 'mouths' && same) q.f = Math.min(.8, .3 + same * .26); m.parts.push(q); chosen = q; sqv = 2.5; sfx('pop'); sound.chime(m.parts.length); const [x, y] = toScreen(spots(m, q)[0].x, spots(m, q)[0].y); fx.burst(x, y, { n: 12, colours: COLOURS[m.c % COLOURS.length], speed: 180 }); if (g === 'mouths') say(); tools(); draft(); }

// ---------- the shelves
const TABS = { body: 'Body', eyes: 'Eyes', mouths: 'Mouths', tops: 'Heads', arms: 'Arms', legs: 'Legs', tails: 'Tails', skin: 'Skin', colour: 'Colour' };
const pic = (what, kd) => { const cv = h('canvas', { width: 156, height: 156 }); icon(cv.getContext('2d'), m, what, kd, 156); return cv; };
const thing = (what, kd, name, fn, on = false) => h('button', { type: 'button', 'aria-pressed': String(on), onclick: fn }, pic(what, kd), name);
const change = (fn, s = 'squish') => () => { remember(); fn(); sfx(s); sqv = 3; tray(); draft(); };
function tray() {
  let kids;
  if (tab === 'body') kids = [h('p', { class: 'tip' }, 'Grab the edge of your monster and pull. It is only dough.'), ...Object.keys(SHAPES).map((s) => thing('shape', s, SHAPE_NAMES[s] ?? s, change(() => { m.r = [...SHAPES[s]]; })))];
  else if (tab === 'colour') kids = COLOURS.map(([a, b], i) => h('button', { type: 'button', class: 'dab', style: `--a:${a};--b:${b}`, 'aria-label': `Colour ${i + 1}`, 'aria-pressed': String(i === m.c), onclick: change(() => { m.c = i; }, 'splash') }));
  else if (tab === 'skin') kids = [...Object.entries(SKINS).map(([s, n]) => thing('skin', s, n, change(() => { m.skin = s; }, 'brush'), m.skin === s)), h('h3', 'Fluff'), ...Object.entries(FURS).map(([s, n]) => thing('fur', s, n, change(() => { m.fur = s; }, 'brush'), m.fur === s))];
  else if (tab === 'legs') kids = [h('div', { class: 'count' }, h('button', { type: 'button', 'aria-label': 'Fewer legs', onclick: change(() => { m.legs.n = Math.max(1, m.legs.n - 1); }, 'pop') }, '-'), m.legs.k === 'none' ? 'no legs at all' : `${m.legs.n} ${m.legs.n === 1 ? 'leg' : 'legs'}`, h('button', { type: 'button', 'aria-label': 'More legs', onclick: change(() => { m.legs.n = Math.min(8, m.legs.n + 1); }, 'pop') }, '+')), ...Object.entries(LEGS).map(([s, n]) => thing('legs', s, n, change(() => { m.legs.k = s; }, s === 'spring' || s === 'frog' ? 'boing' : 'pop'), m.legs.k === s))];
  else kids = Object.entries(PARTS[tab]).map(([s, n]) => thing('part', s, n, () => stick(s)));
  const was = $('.tabs', shelf)?.scrollLeft ?? 0;
  shelf.replaceChildren(h('div', { class: 'tabs' }, Object.entries(TABS).map(([id, n]) => h('button', { type: 'button', 'aria-pressed': String(id === tab), onclick: () => { tab = id; sfx('click-switch'); tray(); } }, n))), h('div', { class: 'things' }, kids));
  $('.tabs', shelf).scrollLeft = was;
}
const G = (d) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
function startDance(cycle = false) {
  chosen = null;
  if (cycle) danceIdx = (danceIdx + 1) % DANCES.length;
  dancing = 9;
  const mv = curDance();
  music(null); drums.play(mv.tune);
  toast(`${mv.n}!`);
  clearTimeout(tools.d);
  tools.d = setTimeout(() => { if (mode === 'make') { drums.stop(); music('play'); dancing = 0; tools(); } }, 9000);
  tools();
}
function stopDance() {
  dancing = 0; clearTimeout(tools.d); drums.stop(); music('play'); tools();
}
function tools() {
  fix.hidden = !chosen || mode !== 'make';
  if (chosen) {
    const f = (label, d, fn) => h('button', { type: 'button', 'aria-label': label, title: label, svg: G(d), onclick: () => { remember(); fn(); sfx('pop'); draft(); } });
    fix.replaceChildren(f('Smaller', '<path d="M8 16h16"/>', () => { chosen.s = Math.max(.45, chosen.s * .85); }), f('Bigger', '<path d="M8 16h16M16 8v16"/>', () => { chosen.s = Math.min(2.4, chosen.s * 1.17); }), f('Turn', '<path d="M25 16a9 9 0 1 1-3-7M23 4v6h-6"/>', () => { chosen.t += .26; }), f('One or two', chosen.two ? '<circle cx="16" cy="16" r="6"/>' : '<circle cx="9" cy="16" r="5"/><circle cx="23" cy="16" r="5"/>', () => { chosen.two = !chosen.two; tools(); }), f('Take it off', '<path d="M6 9h20M12 9V5h8v4M9 9l1 18h12l1-18"/>', () => { const [s] = spots(m, chosen), [x, y] = toScreen(s.x, s.y); m.parts.splice(m.parts.indexOf(chosen), 1); fall(chosen, x, y); chosen = null; tools(); }));
  }
  plate.hidden = mode !== 'make';
  const mv = curDance();
  acts.replaceChildren(...(mode === 'make' ? [
    button('Undo', undo, { class: 'btn dim' }),
    button('Surprise me', () => { remember(); m = surprise(rnd, pick); made = { id: null, title: '', shared: false }; chosen = null; hello = 0; sfx('magic'); fx.burst(cx, fy - 150 * k, { n: 40, colours: COLOURS[m.c % COLOURS.length], speed: 400 }); refresh(); setTimeout(() => say(), 500); }, { class: 'btn dim' }),
    button(dancing ? 'Stop' : 'Dance', () => { if (dancing) stopDance(); else startDance(false); }),
    ...(dancing ? [button(`${mv.n} ↻`, () => { sfx('click-switch'); startDance(true); }, { class: 'btn dim' })] : []),
    button('Keep', keepIt),
    button('Parade', goOut, { class: 'btn go' }),
  ] : [
    button('Back to the workshop', goIn),
    button(partying ? 'March along' : 'Everybody dance', () => { partying = !partying; drums.play(partying ? curDance().tune : 'walk'); sound.good(); tools(); }, { class: 'btn go' }),
    ...(partying ? [button(`${mv.n} ↻`, () => { danceIdx = (danceIdx + 1) % DANCES.length; drums.play(curDance().tune); toast(`${curDance().n}!`); sfx('click-switch'); tools(); }, { class: 'btn dim' })] : []),
  ]));
}

export const LIKES = [
  // Original 11
  'warm custard', 'the smell of socks', 'being read to', 'collecting lids', 'puddles', 'the letter Q', 'toast, but only the corners', 'jazz', 'hiding behind lamps', 'very small spoons', 'counting to four',
  // 22 new
  'soggy biscuits', 'shiny pebbles', 'whispering to pot plants', 'wearing two hats at once', 'listening to kettles boil', 'jam sandwiches without crusts', 'poking jelly gently', 'alphabet soup', 'brass bands', 'sorting buttons by bigness', 'bouncy castles',
  'finding lost marbles', 'tickling clouds', 'squeaky shoes', 'reading bus timetables', 'polka-dot umbrellas', 'warm socks fresh from the radiator', 'blowing giant bubbles', 'stacking teacups', 'singing to caterpillars', 'crisp autumn leaves', 'extra-wobbly blancmange',
];
export const SHY = [
  // Original 7
  'of hoovers', 'of balloons', 'of Tuesdays', 'when people sing to it', 'of its own shadow', 'of ducks', 'of the word moist',
  // 14 new
  'of whistling kettles', 'of shiny mirrors', 'when its tummy rumbles', 'of very loud sneezes', 'of sparkly confetti', 'of seagulls', 'of tidy shelves',
  'of sliding doors', 'when someone says cheese', 'of ticking clocks', 'of crunchy toast', 'of pigeons with opinions', 'of unexpected puddles', 'of stripey wallpaper',
];
export const JOB = [
  // Original 7
  'wants to be a dentist', 'is learning the trombone', 'once won a race against a chair', 'knows one magic trick', 'has a pen pal in the airing cupboard', 'can hold its breath for nearly nine seconds', 'knits',
  // 14 new
  'runs a very small bakery for beetles', 'is training to be a lighthouse keeper', 'collects interesting twigs', 'can balance three biscuits on its nose', 'writes poetry about cheese', 'gives excellent directions to nowhere', 'plays the triangle professionally',
  'is inventing a square wheel', 'teaches frogs how to hum', 'judges local puddle-jumping contests', 'keeps a scrapbook of funny clouds', 'can whistle two tunes at once', 'guards the biscuit tin with its life', 'is Chief Inspector of Cushions',
];

function card() {
  let n = 0; for (const ch of m.name) n = n * 31 + ch.charCodeAt(0) >>> 0;
  const input = h('input', { value: m.name, maxlength: 40, 'aria-label': 'Name', autocomplete: 'off' }), im = h('img', { src: thumb(), alt: '', style: 'width:150px;border-radius:22px;margin:0 auto 14px' });
  const d = modal('All about', im, h('label', { class: 'field' }, 'Name', input), h('p', { style: 'margin-top:14px' }, `It ${gait(m)}. It likes ${LIKES[n % LIKES.length]}. It is a bit shy ${SHY[(n >> 4) % SHY.length]}. It ${JOB[(n >> 7) % JOB.length]}.`), h('div', { class: 'row' }, button('Another name', () => { input.value = nameOne(pick); sfx('dice'); }, { class: 'btn soft' }), button('That is the one', () => d.close()), button('Open one of mine', async () => { d.close(); const r = await open('monster'); if (r) load(r); }, { class: 'btn soft' })));
  d.addEventListener('close', () => { const v = input.value.trim(); if (v && v !== m.name) { remember(); m.name = v; refresh(); } });
}
function thumb() { const cv = h('canvas', { width: 240, height: 240 }), c = cv.getContext('2d'), g = c.createRadialGradient(120, 110, 10, 120, 120, 170); g.addColorStop(0, '#a47cf0'); g.addColorStop(1, '#3d2380'); c.fillStyle = g; c.fillRect(0, 0, 240, 240); c.fillStyle = '#2e1966'; c.beginPath(); c.ellipse(120, 236, 170, 34, 0, 0, 7); c.fill(); const H = tall(m) - high(m.r) + 62, wide = Math.max(...m.r) * 2 + 90, q = Math.min(206 / H, 226 / wide); c.translate(120, 220); c.scale(q, q); draw(c, m); return cv.toDataURL('image/webp', .88); }
async function keepIt() { const r = await keep('monster', { data: m, thumb: thumb(), id: made.id, title: made.title || m.name, shared: made.shared }); if (r) { made = r; if (r.title !== 'Untitled') m.name = r.title.slice(0, 40); say(); dancing = 3; refresh(); } }
function load(r) { m = copy(r.data); made = { id: r.mine === false ? null : r.id, title: r.title, shared: !!r.shared }; past = []; chosen = null; hello = 0; if (mode !== 'make') goIn(); refresh(); setTimeout(() => say(), 500); }

// ---------- the parade
function town(w, hh) {
  const cv = h('canvas', { width: Math.max(1, w | 0), height: Math.max(1, hh | 0) }), c = cv.getContext('2d'), g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, '#2a2f86'); g.addColorStop(.45, '#b0509a'); g.addColorStop(.72, '#ffb07a'); c.fillStyle = g; c.fillRect(0, 0, w, hh); c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect(i * 89 % w, i * 47 % (hh * .36), 2, 2); c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(w * .82, hh * .17, 38, 0, 7); c.fill(); c.fillStyle = '#efd99a'; for (const [x, y, r] of [[-12, -8, 8], [12, 10, 6], [8, -16, 4]]) { c.beginPath(); c.arc(w * .82 + x, hh * .17 + y, r, 0, 7); c.fill(); }
  c.fillStyle = '#8a4a9a'; c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, hh * .5 - Math.sin(x * .006 + 1) * 34); c.lineTo(w, hh); c.fill(); const f = hh * .66;
  for (let i = 0, x = -30; x < w; i++) { const bw = 88 + i * 37 % 40, bh = 105 + i * 53 % 70; c.fillStyle = HOUSES[i % 6]; c.fillRect(x, f - bh, bw, bh); c.fillStyle = ['#6a3a8a', '#a03a5a', '#3a5a9a'][i % 3]; c.beginPath(); c.moveTo(x - 9, f - bh + 2); c.lineTo(x + bw / 2, f - bh - 44); c.lineTo(x + bw + 9, f - bh + 2); c.fill(); c.fillStyle = '#fff2a8'; for (let r = 0; r < 2; r++) for (const q of [.2, .62]) { c.beginPath(); c.roundRect(x + bw * q, f - bh + 18 + r * 42, 19, 25, 4); c.fill(); } c.fillStyle = '#5a3324'; c.beginPath(); c.roundRect(x + bw * .4, f - 36, 21, 36, [10, 10, 0, 0]); c.fill(); x += bw + 8; }
  const r = c.createLinearGradient(0, f, 0, hh); r.addColorStop(0, '#6a5a9a'); r.addColorStop(1, '#453a78'); c.fillStyle = r; c.fillRect(0, f, w, hh - f); c.fillStyle = '#ffffff24'; c.strokeStyle = '#ffffff1c'; c.lineWidth = 2; for (let y = f + 12, j = 0; y < hh; y += 22, j++) for (let x = -(j % 2) * 26; x < w; x += 52) { c.beginPath(); c.roundRect(x + 3, y, 46, 17, 8); c.stroke(); c.globalAlpha = .4; c.fill(); c.globalAlpha = 1; } return cv;
}

export const RESIDENTS = [
  // Original 3
  { name: 'Old Norman', r: SHAPES.pear, c: 9, skin: 'tummy', fur: 'shag', legs: { k: 'feet', n: 2 }, parts: [{ ...newPart('furry') }, { ...newPart('sleepy'), f: .5, a: -1.1 }, { ...newPart('whisk'), f: .12 }, { ...newPart('hat') }] },
  { name: 'Pim', r: SHAPES.blob.map((v) => v * .72), c: 1, skin: 'spots', fur: 'none', legs: { k: 'spring', n: 1 }, parts: [{ ...newPart('feel') }, { ...newPart('round'), two: false, a: -1.57, f: .15, s: 1.7 }, { ...newPart('oh'), f: .62, s: .8 }] },
  { name: 'The Wibbles', r: SHAPES.wide, c: 6, skin: 'stripes', fur: 'none', legs: { k: 'tent', n: 6 }, parts: [{ ...newPart('stalk'), f: .7, a: -.5 }, { ...newPart('stalk'), f: .75, a: -1.2 }, { ...newPart('grin'), f: .2, s: 1.3 }] },
  // 6 new colourful residents
  { name: 'Madam Crumpet', r: SHAPES.cloud, c: 12, skin: 'polka', fur: 'frills', legs: { k: 'ballet', n: 2 }, parts: [{ ...newPart('fairy') }, { ...newPart('lash'), f: .42, a: -1.05 }, { ...newPart('kissy'), f: .28 }, { ...newPart('flowercrown') }, { ...newPart('peacock') }] },
  { name: 'Captain Clank', r: SHAPES.block, c: 23, skin: 'checker', fur: 'lightning', legs: { k: 'rockets', n: 2 }, parts: [{ ...newPart('clamps') }, { ...newPart('visor'), f: .3 }, { ...newPart('ziggrin'), f: .36 }, { ...newPart('dish') }, { ...newPart('lightningtail') }] },
  { name: 'Barnaby Sprout', r: SHAPES.mushroom, c: 13, skin: 'freckles', fur: 'moss', legs: { k: 'wellies', n: 2 }, parts: [{ ...newPart('leafarms') }, { ...newPart('glasses'), f: .4, a: -1.05 }, { ...newPart('bucktooth'), f: .32 }, { ...newPart('shroomcap') }, { ...newPart('foxtail') }] },
  { name: 'Professor Noodle', r: SHAPES.tall, c: 25, skin: 'stars', fur: 'curls', legs: { k: 'stilts', n: 2 }, parts: [{ ...newPart('wands') }, { ...newPart('monocle'), f: .34 }, { ...newPart('beard'), f: .25 }, { ...newPart('wizard') }, { ...newPart('startail') }] },
  { name: 'Soggy Biscuit', r: SHAPES.ghost, c: 17, skin: 'waves', fur: 'bubbles', legs: { k: 'flippers', n: 2 }, parts: [{ ...newPart('mittens') }, { ...newPart('spiral'), f: .4, a: -1.0 }, { ...newPart('bubblegum'), f: .32 }, { ...newPart('propeller') }, { ...newPart('mermaid') }] },
  { name: 'Lady Bramble', r: SHAPES.bear, c: 30, skin: 'rainbow', fur: 'pompoms', legs: { k: 'skates', n: 2 }, parts: [{ ...newPart('butterflyw') }, { ...newPart('hearteye'), f: .4, a: -1.0 }, { ...newPart('catsmile'), f: .3 }, { ...newPart('unicorn') }, { ...newPart('pomtail') }] },
];

async function goOut() {
  chosen = null; mode = 'out'; dancing = 0; clearTimeout(tools.d); lab.classList.add('out'); talk = null; partying = false; music(null); drums.play('walk'); sfx('whoosh'); tools(); const list = [{ m: copy(m), by: '' }];
  gang = lineUp([...list, ...RESIDENTS.map((x) => ({ m: x, by: '' }))]);
  try { const [mine, all] = await Promise.all([api('made?kind=monster'), api('made?kind=monster&from=everyone')]), seen = new Set([made.id]), want = [...mine.made, ...all.made].filter((x) => !seen.has(x.id) && seen.add(x.id)).slice(0, 14); const full = await Promise.all(want.map((x) => api(`made/${x.id}`).then((r) => ({ m: { ...r.data, name: r.data.name ?? r.title }, by: r.mine === false ? r.name ?? '' : '' }), () => null))); if (mode === 'out') gang = lineUp([...list, ...full.filter((x) => x?.m?.r?.length === N), ...RESIDENTS.map((x) => ({ m: x, by: '' }))].slice(0, 16)); } catch (e) { oops(e); }
}
const lineUp = (l) => { let x = 0; return l.map((g, i) => { const wide = Math.max(...g.m.r) + 95; x -= i ? wide * .62 + (l[i - 1].wide ?? 150) * .62 : 0; g.wide = wide; return { ...g, x, row: i % 2, seed: i * 1.37, hop: 0, talk: null }; }); };
function goIn() { mode = 'make'; lab.classList.remove('out'); drums.stop(); music('play'); sfx('whoosh'); talk = null; tools(); }
const GK = () => clamp(S.h / 760, .42, .8) * (S.w < 600 ? .74 : 1), at = (g, w, hh) => { const span = Math.max(w + 300, (-gang.at(-1).x + 220) * GK()), z = GK(); let x = ((g.x * z + wave + w * .62) % span + span) % span - 150; return [x, hh * (S.w < 500 ? .7 : .745) + g.row * hh * .075, z * (1 + g.row * .12)]; };
function parade(c, w, hh, dt) {
  c.drawImage(skyline, 0, 0, w, hh); if (!partying) wave += dt * 46 * GK() / .7; for (let r = 0; r < 2; r++) { const y0 = 58 + r * 46; c.strokeStyle = '#ffffff99'; c.lineWidth = 2; c.beginPath(); for (let x = -20; x <= w + 20; x += 20) c.lineTo(x, y0 + Math.sin(x / w * Math.PI * 3 + r) * 18 + Math.sin(t + x * .01) * 3); c.stroke(); for (let i = 0; i < w / 44; i++) { const x = i * 44 + r * 20, y = y0 + Math.sin(x / w * Math.PI * 3 + r) * 18 + Math.sin(t + x * .01) * 3; c.fillStyle = HOUSES[(i + r) % 6]; c.beginPath(); c.moveTo(x - 13, y); c.lineTo(x + 13, y); c.lineTo(x + Math.sin(t * 3 + i) * 4, y + 26); c.fill(); } }
  if (partying) { c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const x = w * (i + .5) / 5, a = Math.sin(t * 1.7 + i * 2) * .5, g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, HOUSES[i] + '77'); g.addColorStop(1, HOUSES[i] + '00'); c.fillStyle = g; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + a * hh - 90, hh); c.lineTo(x + a * hh + 90, hh); c.fill(); } c.globalCompositeOperation = 'source-over'; }
  for (const row of [0, 1]) for (const g of gang) { if (g.row !== row) continue; const [x, y, z] = at(g, w, hh); if (x < -220 || x > w + 220) continue; const { p } = pose(g.m, t, partying ? 'dance' : 'walk', { seed: g.seed, look: [.5, 0], mouth: g.talk ? jaw(g.talk, t - g.talk.at) : .15, move: curDance().id }); g.hop = Math.max(0, g.hop - dt * 1.6); p.air += Math.sin(g.hop * Math.PI) * 90; c.save(); c.translate(x, y); c.scale(z, z); draw(c, g.m, p); c.restore(); c.font = '700 14px Andika'; const n = g.by ? `${g.m.name}, by ${g.by}` : g.m.name, tw = c.measureText(n).width; c.fillStyle = '#1d0f4aaa'; c.beginPath(); c.roundRect(x - tw / 2 - 8, y + 9, tw + 16, 21, 10); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(n, x, y + 24.5); if (g.talk) { if (t - g.talk.at > g.talk.len + 1) g.talk = null; else bubble(c, g.talk, x + 30, y - (tall(g.m) - high(g.m.r) + 60) * z, w); } }
  for (let i = 0; i < w / 74; i++) stamp(c, crowd[i % 5], i * 74 + 30, hh - 8 - Math.abs(Math.sin(t * 4 + i * 1.3)) * (partying ? 22 : 9), 74, { rot: Math.sin(t * 3 + i) * .08 });
  for (const q of confetti) { q.y += dt * .07; q.x += Math.sin(t + q.a) * .0006; if (q.y > 1) { q.y = -.02; q.x = Math.random(); } c.save(); c.translate(q.x * w, q.y * hh); c.rotate(q.a + t * 2); c.scale(1, Math.cos(t * 4 + q.a)); c.fillStyle = q.c; c.fillRect(-5, -4, 10, 8); c.restore(); }
}
function tapParade(x, y) { let hitOne = null; for (const g of gang) { const [gx, gy, z] = at(g, S.w, S.h); if (Math.abs(x - gx) < Math.max(...g.m.r) * z + 16 && y < gy + 26 && y > gy - (tall(g.m) - high(g.m.r) + 50) * z) hitOne = g; } if (!hitOne) return fx.burst(x, y, { n: 14, shapes: ['star', 'heart', 'dot'] }); hitOne.hop = 1; hitOne.talk = { ...speak(hitOne.m), at: t }; sfx('boing', { vol: .5 }); }

const fromHash = async () => { const id = /^#open\/(\d+)/.exec(location.hash)?.[1]; if (id) try { load(await api(`made/${id}`)); } catch (e) { oops(e); } }; addEventListener('hashchange', fromHash);
addEventListener('keydown', (e) => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); } if (!chosen) return; if (e.key === 'Delete' || e.key === 'Backspace') { $('.fix button:last-child')?.click(); } const step = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key]; if (step) { e.preventDefault(); const s = spots(m, chosen)[0], x = s.x + step[0], y = s.y + step[1]; chosen.a = Math.atan2(y, x); chosen.f = Math.min(1.2, Math.hypot(x, y) / seat(m.r, chosen.a)); draft(); } });
hello = 0; refresh(); fromHash();
