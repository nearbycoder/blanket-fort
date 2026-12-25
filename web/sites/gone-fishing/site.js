import { h, $, ready, stage, button, iconButton, save, sound, toast, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { FISH, ODD, BAITS, PLACES, WISHES, BOATS, matchWish } from './fish.js';
import { start, tick, tap, back, likes } from './lake.js';
import { INK, LOOK, oval, box, poly, stroke, fish, odd, heron, rower } from './art.js';

const me = await ready, fluff = me?.bunny?.fluff ?? '#ffd6ea';
let met = await save.get('met', {}), set = { place: 'dawn', bait: 'worm', boat: 0, easy: true, wish: 0, wishes: 0, ...(await save.get('set', {})) }, S, g, t = 0, z = 1, wl = 300, bx = 150, joy = 0, sad = 0, cur = null, dip = 0, rings = [], pop = 0, say0 = 0, bub = [], hush = 0, glow = 0, sheetOn = false, bookTab = 'all';
const fx = sparks(), kinds = () => Object.keys(met).length, keepSet = () => save.set('set', set), open = (p) => p.need <= kinds(), wish = () => WISHES[set.wish % WISHES.length];
if (!open(PLACES.find((p) => p.id === set.place) ?? PLACES[0])) set.place = 'dawn';
while ((wish()[2] ?? 0) > kinds()) set.wish = (set.wish + 1) % WISHES.length;

// ---------- the water
function fit() {
  const w = S.w, hh = S.h; z = clamp(Math.min(w / 900, hh / 760), .7, 1.250); wl = Math.round(hh * (hh > w ? .36 : .41));
  const W = w / z, H = (hh - wl - 104) / z; bx = W < 700 ? 128 : W * .2;
  if (g) {
    const a = W / g.W, b = H / g.H;
    for (const q of g.fish) { q.x *= a; q.d *= b; q.fresh = true; }
    for (const o of g.odd) { o.x *= a; o.d = H - 16; }
    g.W = W; g.H = H;
    if (g.state !== 'caught' && g.hook) { g.hook = null; g.fan = null; g.state = 'idle'; }
  } else g = start(set.place, W, H, { easy: set.easy, met: Object.keys(met), bait: set.bait, wish: wish()[0] });
  g.rodX = bx + 108;
}
function row(id) {
  set.place = id; keepSet(); g = null; fit(); closeSheet(); joy = 0; tell(PLACES.find((p) => p.id === id).say); sfx('dive', { vol: .5 });
  if (id === 'river') sfx('rain', { vol: .4 }); else if (id === 'sea') sfx('waves', { vol: .5 }); else if (id === 'night') sfx('crickets', { vol: .4 }); else if (id === 'ice') sfx('wind', { vol: .3 });
  hush = 0; glow = 1; hint();
}
const tell = (s, n = 5) => { say.replaceChildren(s ? h('span', s) : ''); say0 = s ? t + n : 0; };
const hint = () => { if (kinds() < 2) setTimeout(() => { if (g.state === 'idle' && !sheetOn) tell('Tap the water where you want your hook to go.', 12); }, 3200); };
function hear() {
  for (const [k, a] of g.news) {
    const X = a?.x ?? 0, Y = a?.d ?? 0;
    if (k === 'cast') { sfx('whoosh', { vol: .5 }); sfx('zip', { vol: .3 }); tell(''); }
    else if (k === 'plop') { sfx('splash', { vol: .35, rate: 1.500 }); ring(a, 1); fx.burst(a, 0, { n: 9, shapes: ['dot'], colours: ['#fff', '#d8f4ff'], speed: 130 }); if (kinds() < 3) setTimeout(() => g.state === 'wait' && tell('Now wait. Somebody will come and look.'), 1500); }
    else if (k === 'look') sfx('bubble', { vol: .3 });
    else if (k === 'nibble') { sfx('tick', { vol: .8 }); dip = .5; ring(g.hook.x, .5); fx.words(X, Y - 30 - a.len * .2, pick(['nibble', 'nib', 'sniff']), '#fff', 16); if (kinds() < 3) tell('A nibble. Wait for the big tug.'); }
    else if (k === 'bite') { sfx('sonar'); sfx('splash', { vol: .4 }); dip = 3; ring(g.hook.x, 1.500); tell('Now! Tap!', 3); }
    else if (k === 'patience') tell('Not yet. Wait for the big tug.', 2);
    else if (k === 'early') { tell('A bit early. They will be back.', 3); sfx('bubble'); }
    else if (k === 'missed') { tell(pick(['It let go. It is still hungry, though.', 'Gone to have a think about it.']), 3); sfx('bubbles', { vol: .5 }); }
    else if (k === 'nope') { tell(`${a.f && met[a.f.id] ? a.f.name : 'That one'} does not fancy the ${BAITS[g.bait].toLowerCase()}. Try another.`, 4); fx.words(X, Y - 40, 'No, thank you', '#fff', 16); }
    else if (k === 'hooked') { sfx('boing', { vol: .5 }); sound.chime(3); tell(kinds() < 3 ? 'Got one. Hold the button to bring it up.' : '', 4); }
    else if (k === 'snag') { sfx('bump'); tell('That is not a fish. Hold the button.', 4); }
    else if (k === 'dart') { sfx('splash', { vol: .25, rate: .8 }); if (!g.easy) tell('It is pulling. Let go a moment.', 1.500); }
    else if (k === 'strain') { fx.words(g.rodX, -120, 'Steady', '#fff', 20); sfx('string-phone', { vol: .5 }); }
    else if (k === 'slip') { tell('It waved, and off it went. Another time.', 4); sfx('lose-gently'); sad = 2; fx.words(X, Y - 30, 'Bye', '#fff', 22); }
    else if (k === 'caught') { sfx('splash'); fx.burst(g.rodX, 0, { n: 30, shapes: ['dot'], colours: ['#fff', '#bfeaff'], speed: 320 }); pop = .001; joy = 3; }
  }
  g.news.length = 0;
}
const ring = (x, s) => rings.push({ x, s, t: 0 });
function draw(c, w, hh, dt) {
  t += dt; if (!g) return; g.reel = hold.size > 0;
  if (!sheetOn || g.state === 'caught') { if (g.news.length) hear(); let k = dt; while (k > 0) { tick(g, Math.min(k, 1 / 60)); k -= 1 / 60; if (g.news.length) hear(); } }
  if (g.reel && g.state === 'on') { hush -= dt; if (hush < 0) { sfx('stitch', { vol: .25, rate: .8 + g.tension }); hush = .13; } }
  joy = Math.max(0, joy - dt); sad = Math.max(0, sad - dt); dip = Math.max(0, dip - dt); glow = Math.max(0, glow - dt);
  if (say0 && t > say0) tell('');
  reel.hidden = g.state !== 'on'; tin.hidden = g.state === 'on';
  if (pop) { pop += dt; if (pop > .75) { pop = 0; caught(g.got); } }
  const L = LOOK[set.place], W = g.W, ice = set.place === 'ice', sea = set.place === 'sea', night = L.night;
  scene(c, w, hh, L, dt); c.save(); c.translate(0, wl); c.scale(z, z); under(c, L, W, dt);
  // the surface, the boat and the string
  const wave = (x) => ice ? 0 : (Math.sin(x * .014 + t * 1.300) * 4 + Math.sin(x * .031 - t * .9) * 2) * (sea ? 1.700 : 1);
  const by = ice ? -22 : wave(bx) + 4, tilt = ice ? 0 : Math.sin(t * 1.100) * .025 * (sea ? 1.800 : 1) + (g.state === 'on' ? .03 : 0);
  fx.before(c);
  if (ice) { c.fillStyle = '#f4fbff'; c.beginPath(); c.moveTo(-10, -24); c.lineTo(g.rodX - 34, -24); c.lineTo(g.rodX - 28, 18); c.lineTo(-10, 26); c.fill(); c.beginPath(); c.moveTo(W + 10, -24); c.lineTo(g.rodX + 34, -24); c.lineTo(g.rodX + 28, 18); c.lineTo(W + 10, 26); c.fill(); c.fillStyle = '#bfe2f4'; c.fillRect(-10, 6, g.rodX - 19, 14); c.fillRect(g.rodX + 29, 6, W, 14); for (let i = 0; i < W / 90; i++) { const x = i * 97 + 30; if (Math.abs(x - g.rodX) > 60) oval(c, x, -24, 40, 5, '#fff'); } }
  c.save(); c.translate(bx, by); c.rotate(tilt); if (!ice) oval(c, 0, 22, 96, 8, '#10304840');
  const tense = g.state === 'on' ? .4 + g.tension : 0;
  rower(c, fluff, t, { boat: BOATS[set.boat] ?? BOATS[0], ice, joy: joy > 0, sad: sad > 0, pull: tense });
  const rx = g.rodX - bx, hx = 17, hy = ice ? -51 : -39, tipY = ice ? -82 : -92 + tense * 26;
  stroke(c, '#7a4a2c', 5, () => { c.moveTo(hx, hy); c.quadraticCurveTo(hx + 44, hy - 40, rx, tipY); });
  stroke(c, '#c08a54', 2.500, () => { c.moveTo(hx + 30, hy - 24); c.quadraticCurveTo(hx + 60, hy - 46, rx, tipY); });
  c.restore();
  const tip = [g.rodX + (tipY * -tilt), by + tipY];
  if (g.hook) {
    let { x, d } = g.hook, fly = g.state === 'fly', fl = fly && g.fly < .62;
    if (ice && fly) { const k = clamp((g.fly - .3) * 1.400, 0, 1); x = g.rodX + (g.to.x - g.rodX) * k * k; d = fl ? -70 + g.fly * 113 : d; }
    const sx = ice ? g.rodX : x, sy = ice ? -6 : wave(x);
    if (fl) { stroke(c, '#ffffffd0', 1.800, () => { c.moveTo(...tip); c.quadraticCurveTo((tip[0] + x) / 2, Math.min(tip[1], d) + 30, x, d); }); floaty(c, x, d); lure(c, x, d + 22); }
    else {
      const sag = g.state === 'on' ? 0 : 34;
      stroke(c, night ? '#ffffffb0' : '#ffffffd8', 1.800, () => { c.moveTo(...tip); c.quadraticCurveTo((tip[0] + sx) / 2, Math.max(tip[1], sy) - 40 + sag, sx, sy - 8); });
      stroke(c, '#ffffff90', 1.600, () => { c.moveTo(sx, sy); c.quadraticCurveTo(sx + Math.sin(t) * 5, d * .6, x, d - 8); });
      const deep = g.state === 'bite' || g.state === 'on' ? 17 + Math.sin(t * 30) * 2 : dip > 0 ? 8 * Math.abs(Math.sin(t * 16)) : 0;
      floaty(c, sx, sy - 5 + deep);
      if (g.state !== 'on') lure(c, x, d);
      if (g.state === 'bite') { const s = 1 + Math.sin(t * 14) * .12; c.save(); c.translate(x + (d < 90 ? 44 : 0), d < 90 ? d + 42 : d - 52); c.scale(s, s); oval(c, 0, 0, 24, 24, '#ff5a4a'); c.fillStyle = '#fff'; c.font = '400 34px "Bagel Fat One"'; c.textAlign = 'center'; c.fillText('!', 0, 12); c.restore(); }
    }
  }
  if (!ice) { for (let i = 0; i < 2; i++) { c.fillStyle = i ? '#ffffff30' : '#ffffff55'; c.beginPath(); for (let x = -20; x <= W + 20; x += 16) c.lineTo(x, wave(x + i * 40) + i * 7); for (let x = W + 20; x >= -20; x -= 16) c.lineTo(x, wave(x + i * 40) + i * 7 + 3.500); c.fill(); } }
  for (const r of rings) { r.t += dt; stroke(c, `rgba(255,255,255,${clamp(.8 - r.t * .6, 0, 1)})`, 3, () => c.ellipse(ice ? g.rodX : r.x, ice ? -4 : wave(r.x), (10 + r.t * 46) * r.s, (3 + r.t * 9) * r.s, 0, 0, 7)); }
  rings = rings.filter((r) => r.t < 1.300);
  if (pop && g.got) { const k = pop / .75; c.save(); c.translate(g.rodX + 20 * k, -60 - Math.sin(k * 3) * 70); c.rotate(-1.200 + k * 1.400); g.got.f ? fish(c, g.got.f, g.got.len * 1.100, t, { happy: true }) : odd(c, g.got.o.id, t); c.restore(); }
  const hxr = W - (W < 700 ? 62 : 120);
  c.save(); c.translate(hxr, ice ? -24 : 10); if (!ice) { oval(c, 0, 4, 46, 15, '#6a7480'); oval(c, -6, 0, 34, 9, '#8c98a4'); } c.scale(-1, 1); heron(c, t, joy > 0); c.restore();
  if (cur) { stroke(c, '#fff', 3, () => { c.arc(cur.x, cur.d, 16 + Math.sin(t * 5) * 3, 0, 7); c.moveTo(cur.x - 6, cur.d); c.lineTo(cur.x + 6, cur.d); c.moveTo(cur.x, cur.d - 6); c.lineTo(cur.x, cur.d + 6); }); }
  fx.draw(c, dt); fx.after(c);
  if (g.state === 'on' && !g.easy) { box(c, g.rodX - 70, -150, 140, 16, 8, '#22304a60'); box(c, g.rodX - 67, -147, Math.max(10, 134 * g.tension), 10, 5, g.tension > .7 ? '#ff5a4a' : '#7ae08a'); }
  c.restore(); weather(c, w, hh, L);
  if (glow > 0) { c.fillStyle = `rgba(255,255,255,${glow})`; c.fillRect(0, 0, w, hh); }
}
const floaty = (c, x, y) => { oval(c, x, y, 7, 8, '#fff'); c.fillStyle = '#ff5a4a'; c.beginPath(); c.arc(x, y, 7.500, 3.140, 6.290); c.fill(); stroke(c, '#ff5a4a', 2.500, () => { c.moveTo(x, y - 8); c.lineTo(x, y - 15); }); };
function lure(c, x, y, b = set.bait, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); if (b === 'worm') stroke(c, '#ff8fa0', 5, () => { c.moveTo(0, -8); c.bezierCurveTo(10, -4, -9, 3, 1, 8); c.quadraticCurveTo(8, 11 + Math.sin(t * 5) * 2, 9, 4); }); else if (b === 'bread') { box(c, -10, -9, 20, 18, 6, '#c08a4a'); box(c, -7.500, -6.500, 15, 13, 4, '#fff0d0'); } else if (b === 'fly') { for (const q of [-1, 1]) { oval(c, q * 7, -4, 9, 4.600, '#5f9ac0', q * .5 + Math.sin(t * 9) * .1); oval(c, q * 7, -4, 7.800, 3.400, '#e4f6ff', q * .5 + Math.sin(t * 9) * .1); } oval(c, 0, 0, 4, 7, '#6a4ab0'); for (let i = -2; i < 3; i++) stroke(c, '#ff9a4a', 1.600, () => { c.moveTo(0, 5); c.lineTo(i * 3.500, 13); }); } else { c.rotate(Math.sin(t * 3) * .5); oval(c, 0, 0, 7.200, 12.200, '#5c7a98'); oval(c, 0, 0, 6, 11, '#b8d0e4'); oval(c, -1.500, -3, 2, 4.500, '#ffffff'); oval(c, 1, 5, 2, 2, '#ff5a7a'); } c.restore(); }
function scene(c, w, hh, L, dt) {
  const G = c.createLinearGradient(0, 0, 0, wl); G.addColorStop(0, L.sky[0]); G.addColorStop(.62, L.sky[1]); G.addColorStop(1, L.sky[2]); c.fillStyle = G; c.fillRect(0, 0, w, wl + 6); const p = set.place, base = wl + 2;
  if (L.night) { for (let i = 0; i < 80; i++) { c.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * .8 + i)); oval(c, (i * .61803 % 1) * w, (i * i * .3719 % 1) * wl * .75, .8 + i % 3 * .5, .8 + i % 3 * .5, '#fff'); } c.globalAlpha = 1; for (const [r, a] of [[70, '14'], [50, '20'], [34, '']]) oval(c, w * .62, wl * .34, r, r, '#ffeeb0' + a); oval(c, w * .62 - 9, wl * .34 - 7, 5, 5, '#ecd080'); oval(c, w * .62 + 10, wl * .34 + 9, 7, 7, '#ecd080'); }
  else if (L.sun) for (const [r, a] of [[84, '30'], [60, '48'], [40, '']]) oval(c, w * .6, wl * (p === 'dawn' ? .78 : .36), r, r, L.sun + a);
  for (let i = 0; i < 5; i++) { const x = ((i * 370 + t * (5 + i)) % (w + 300)) - 150, y = wl * (.3 + (i * .37) % .32), r = 24 + i * 7; c.globalAlpha = p === 'river' ? .85 : L.night ? .16 : .6; for (const [a, b, q] of [[-.9, .1, .5], [0, -.2, .7], [.9, .1, .5], [0, .2, .55]]) oval(c, x + a * r, y + b * r, q * r * 1.300, q * r * .8, p === 'river' ? '#c4d2dc' : '#fff'); }
  c.globalAlpha = 1;
  L.far.forEach((f, k) => { c.fillStyle = f; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, base - 20 - (p === 'sea' ? (k ? 0 : 8 + Math.sin(x * .02) * 5) : (k ? 24 : 58) + Math.sin(x * .008 + k * 2) * (k ? 14 : 30) + Math.sin(x * .021 + k) * 9)); c.lineTo(w, base); c.fill(); });
  if (p === 'sea') { const x = w * .82; c.fillStyle = '#7a8a94'; c.beginPath(); c.ellipse(x, base, 70, 24, 0, 3.140, 6.290); c.fill(); poly(c, '#fff', x - 15, base - 18, x + 15, base - 18, x + 10, base - 100, x - 10, base - 100); poly(c, '#e2503f', x - 13.500, base - 40, x + 13.500, base - 40, x + 12, base - 62, x - 12, base - 62); box(c, x - 11, base - 118, 22, 18, 4, '#ffe27a'); poly(c, '#e2503f', x - 15, base - 116, x + 15, base - 116, x, base - 132); }
  else if (p !== 'pond') for (let i = 0; i < w / 60; i++) { const x = i * 63 + (i * 29) % 30, s = 20 + (i * 17) % 22, y = base - 12; if (p === 'ice' || p === 'river' || L.night) { for (const k of [0, 1]) { poly(c, p === 'ice' ? (k ? '#fff' : '#6a9ab4') : L.night ? '#141a3c' : '#4f7468', x - s * (k ? .3 : .5), y - s * .5 - k * s * .5, x + s * (k ? .3 : .5), y - s * .5 - k * s * .5, x, y - s * 1.700); } c.fillStyle = L.night ? '#141a3c' : '#6a5a4c'; c.fillRect(x - 2, y - s * .5, 4, s * .5 + 4); } else { oval(c, x, y - s * .7, s * .55, s * .7, '#7a6cae'); c.fillStyle = '#6a5c98'; c.fillRect(x - 2, y - s * .4, 4, s * .5); } }
  else for (let i = 0; i < w / 22; i++) { const x = i * 23 + (i * 7) % 12, s = 44 + (i * 19) % 40, b = Math.sin(t * 1.200 + i) * 5; stroke(c, i % 2 ? '#5f9a48' : '#7ab458', 4, () => { c.moveTo(x, base + 4); c.quadraticCurveTo(x, base - s * .5, x + b, base - s); }); if (i % 3 === 0) box(c, x + b - 4, base - s - 14, 8, 22, 4, '#8a5a34'); }
  const U = c.createLinearGradient(0, wl, 0, hh); U.addColorStop(0, L.water[0]); U.addColorStop(.2, L.water[1]); U.addColorStop(1, L.water[2]); c.fillStyle = U; c.fillRect(0, wl, w, hh - wl);
  if (p === 'dawn' || L.night) { c.fillStyle = L.night ? '#ffeeb0' : '#ffe8c0'; for (let i = 0; i < 9; i++) { const y = wl + 6 + i * 7, W = 70 - i * 5 + Math.sin(t * 2 + i) * 12; c.globalAlpha = .4 - i * .036; c.fillRect(w * .61 - W / 2 + Math.sin(t + i * 2) * 8, y, W, 3); } c.globalAlpha = 1; }
}
function under(c, L, W, dt) {
  const H = g.H, B = (S.h - wl) / z;
  if (!L.night) for (let i = 0; i < 6; i++) { const x = W * (.1 + i * .17) + Math.sin(t * .3 + i) * 26; c.globalAlpha = .07 + .04 * Math.sin(t * .7 + i * 2); poly(c, '#fff', x, 10, x + 44, 10, x - 70, H, x - 170, H); }
  c.globalAlpha = 1; c.fillStyle = L.bed; c.beginPath(); c.moveTo(-10, B + 10); for (let x = -10; x <= W + 20; x += 24) c.lineTo(x, H - 4 + Math.sin(x * .013) * 9); c.lineTo(W + 20, B + 10); c.fill();
  c.fillStyle = '#ffffff14'; for (let i = 0; i < W / 40; i++) oval(c, i * 43 + (i * 17) % 20, H + 22 + (i * 31) % 60, 9 + i % 4 * 4, 5 + i % 3 * 2, '#ffffff1c');
  for (let i = 0; i < W / 105; i++) { const x = 30 + i * 112 + (i * 37) % 40, s = 70 + (i * 53) % 90; for (let k = 0; k < 3; k++) { const X = x + k * 11 - 11, l = s * (1 - k * .2), a = Math.sin(t * .9 + i + k) * 13; stroke(c, L.weed[k & 1], 7, () => { c.moveTo(X, H + 6); c.bezierCurveTo(X + 10, H - l * .35, X - 10 + a * .5, H - l * .7, X + a, H - l); }); } if (i % 3 === 1) { oval(c, x + 54, H + 2, 27, 15, '#00000026'); oval(c, x + 52, H - 3, 25, 14, L.night ? '#3a4468' : '#8a9098'); oval(c, x + 46, H - 8, 12, 5, '#ffffff30'); } }
  if (set.place === 'pond') for (let i = 0; i < 3; i++) { const x = W * (.52 + i * .17), y = 3 + Math.sin(t + i) * 2; oval(c, x, y, 34, 7, '#5fb04a'); if (i === 1) for (let k = -2; k < 3; k++) oval(c, x + k * 5, y - 11, 5, 10, k & 1 ? '#ffb8d8' : '#ff9ac6', k * .4); }
  for (const o of g.odd) { c.save(); c.translate(o.x, o.d); if (met[o.o.id]) { c.scale(.55, .55); c.globalAlpha = .75; odd(c, o.o.id, t); } else { oval(c, 0, 4, 24, 14, '#0f2c3c90'); c.fillStyle = '#ffe27a'; for (const [x, y, k] of [[-10, -9, 0], [9, -14, 1], [1, 0, 2]]) { const r = 6 * Math.abs(Math.sin(t * 2 + k * 2)); poly(c, '#ffe88a', x, y - r, x + r * .3, y - r * .3, x + r, y, x + r * .3, y + r * .3, x, y + r, x - r * .3, y + r * .3, x - r, y, x - r * .3, y - r * .3); } } c.restore(); }
  for (const q of g.fish) { if (q.s === 'held') continue; c.save(); c.translate(q.x, q.d + Math.sin(q.t * 1.300) * 2); q.turn = (q.turn ?? q.dir) + (q.dir - (q.turn ?? q.dir)) * Math.min(1, dt * 7); c.scale(q.turn || .01, 1); if (q.s === 'on') c.rotate(clamp(-.5, -1, 0)); if (q.f.id === 'bream' && q.s === 'roam') c.rotate(.18 + Math.sin(q.t) * .14); const known = met[q.f.id]; fish(c, q.f, q.len, q.t * (q.s === 'on' ? 3 : 1), { shade: !known }); c.restore(); if (known && q.s === 'come' && W > 700) { c.fillStyle = '#ffffffc0'; c.font = '700 16px Andika, sans-serif'; c.textAlign = 'center'; c.fillText(q.f.name, q.x, q.d - q.len * q.f.look.h * .5 - 14); } }
  if (g.fan?.o && g.state === 'on') { c.save(); c.translate(g.fan.x, g.fan.d); c.rotate(Math.sin(t * 3) * .2); if (met[g.fan.o.id]) { c.scale(.8, .8); odd(c, g.fan.o.id, t); } else oval(c, 0, 8, 26, 24, '#0f3a4cb0'); c.restore(); }
  if (!calm && Math.random() < dt * 1.200 && bub.length < 24) bub.push({ x: rnd(0, W), y: H, r: rnd(2, 6) });
  for (const b of bub) { b.y -= (26 + b.r * 5) * dt; b.x += Math.sin(t * 3 + b.r * 9) * .3; stroke(c, '#ffffff80', 1.500, () => c.arc(b.x, b.y, b.r, 0, 7)); }
  bub = bub.filter((b) => b.y > 8);
  if (L.night && !calm) for (let i = 0; i < 9; i++) { const x = (i * 131 + Math.sin(t * .5 + i) * 50) % W, y = -40 - (i * 37) % 120 + Math.sin(t + i * 2) * 14; c.globalAlpha = .5 + .5 * Math.sin(t * 2.500 + i * 2); oval(c, x, y, 7, 7, '#e8ff8a50'); oval(c, x, y, 2.600, 2.600, '#f0ffa0'); }
  c.globalAlpha = 1;
}
function weather(c, w, hh) {
  if (set.place === 'river') { c.strokeStyle = '#ffffff80'; c.lineWidth = 1.800; c.beginPath(); for (let i = 0; i < (calm ? 14 : 54); i++) { const x = (i * 97.300 + t * 24) % w, y = ((i * 61 + t * 470) % wl); c.moveTo(x, y); c.lineTo(x - 3, y + 15); } c.stroke(); for (let i = 0; i < 6; i++) { const k = (t * .9 + i * .37) % 1; stroke(c, `rgba(255,255,255,${.5 - k * .5})`, 2, () => c.ellipse((Math.floor(t * .9 + i * .37) * 211 + i * 173) % w, wl + 5, 4 + k * 20, 1.500 + k * 4, 0, 0, 7)); } }
  else if (set.place === 'ice') for (let i = 0; i < (calm ? 8 : 30); i++) oval(c, (i * 83 + Math.sin(t + i) * 22 + t * 8) % w, (i * 47 + t * 26) % (wl - 8), 2 + i % 3, 2 + i % 3, '#fff');
}

// ---------- somebody comes up
const about = (cm) => (cm <= 9 ? 'about as long as your finger' : cm <= 22 ? 'about as long as a pencil' : cm <= 38 ? 'about as long as a ruler' : cm <= 70 ? 'about as long as a grown-up\u2019s arm' : cm <= 115 ? 'about as long as a guitar' : 'longer than a guitar');
const fishScale = (q, w) => {
  const s = q.look.s;
  if (s === 'eel' || s === 'pipe') return w * .68;
  if (s === 'seahorse') return w * .44;
  if (s === 'puffer' || s === 'sun') return w * .44;
  if (s === 'sword' || s === 'paddle') return w * .54;
  if (s === 'angler') return w * .52;
  if (q.look.h > .6) return w * .4;
  if (q.look.h > .45) return w * .52;
  if ((q.look.snout ?? 0) > 1.8) return w * .52;
  return w * .62;
};
function portrait(it, w = 960, hh = 440) {
  const cv = h('canvas', { width: w, height: hh }), c = cv.getContext('2d');
  const L = LOOK[it.f ? (it.f.in.split(' ').includes(set.place) ? set.place : it.f.in.split(' ')[0]) : (it.o.in ? it.o.in.split(' ')[0] : set.place)];
  const G = c.createLinearGradient(0, 0, 0, hh); G.addColorStop(0, L.water[0]); G.addColorStop(1, L.water[1]);
  const paint = () => {
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = G; c.fillRect(0, 0, w, hh);
    for (let i = 0; i < 12; i++) { const y = hh - ((t * 40 + i * 57) % (hh + 40)); stroke(c, '#ffffff70', 3, () => c.arc((i * 137) % w + Math.sin(t + i) * 9, y, 6 + i % 4 * 5, 0, 7)); }
    c.translate(w / 2, hh / 2 + Math.sin(t * 2) * 8);
    if (it.f) fish(c, it.f, fishScale(it.f, w), t);
    else { c.scale(3.200, 3.200); odd(c, it.o.id, t); }
  };
  paint(); live = [paint]; return cv;
}
let live = []; setInterval(() => { if (sheetOn && !document.hidden) for (const p of live) p(); }, 40);
const ODD_SFX = { trumpet: 'bubbles', clock: 'clock', watch: 'clock', duck: 'duck', bell: 'bell-bike', musicbox: 'twinkle', kazoo: 'squeak', marbles: 'marble', starjar: 'sparkle', lantern: 'sparkle' };
function caught(q) {
  const it = q.f ?? q.o, was = kinds(), fresh = !met[it.id], old = met[it.id] ?? { n: 0, cm: 0 }, longest = q.f && !fresh && q.cm > old.cm;
  met[it.id] = { n: old.n + 1, cm: Math.max(old.cm, q.cm ?? 0) }; save.set('met', met); g.met.add(it.id);
  const w = wish(), granted = matchWish(w[0], it), now = kinds(), place = PLACES.find((p) => p.need > was && p.need <= now), boat = BOATS.find((b) => b[1] > was && b[1] <= now);
  if (granted) {
    set.wishes++;
    do set.wish = (set.wish + 1) % WISHES.length;
    while ((wish()[2] ?? 0) > now);
    g.wish = wish()[0]; keepSet();
  }
  if (fresh) sound.win(); else sound.good();
  if (granted) setTimeout(() => sfx('applause', { vol: .5 }), 500);
  if (ODD_SFX[it.id]) sfx(ODD_SFX[it.id]);
  const put = button(it.id === 'plug' ? 'Put it back quickly' : q.f ? 'Put it back' : 'Put that back too', () => {
    closeSheet(); back(g); sfx('splash'); ring(g.rodX + 40, 1.600);
    fx.burst(g.rodX + 40, 0, { n: 22, shapes: ['dot', 'heart'], colours: ['#fff', '#bfeaff', '#ff9ab8'], speed: 260 });
    joy = 1.500;
    tell(q.f ? pick(['Off it goes.', 'Bye for now.', 'It looks pleased.', `Goodbye, ${it.name}.`]) : pick(['Plop.', 'Back where it was.']), 3);
    wishes();
  }, { class: 'btn big' });
  sheetUp(h('div', { class: 'card' }, portrait(q), h('div', { style: 'min-height:1.6em;margin-top:10px' }, fresh ? h('span', { class: 'new' }, 'New in your book') : longest ? h('span', { class: 'new' }, 'Your longest yet') : `You have met ${met[it.id].n} times`), h('h1', it.name), h('p', q.f ? it.fact : it.say), q.f && h('p', { style: 'font-size:1rem;opacity:.8' }, `${q.cm} cm, ${about(q.cm)}.`), granted && h('p', { style: 'font-weight:700;color:#c04a2a' }, `The heron wanted to see ${w[1]}. The heron is delighted.`), place && h('p', { style: 'font-weight:700' }, `You can row to ${place.name} now.`), boat && h('p', { style: 'font-weight:700' }, `There is a new boat: ${boat[0]}.`), h('div', { class: 'row', style: 'justify-content:center;margin-top:12px' }, put)));
}
function sheetUp(el) { sheetOn = true; hold.clear(); sheet.hidden = false; sheet.replaceChildren(el); sheet.scrollTop = 0; setTimeout(() => sheet.querySelector('.btn.big')?.focus({ preventScroll: true }), 300); }
function closeSheet() { sheetOn = false; sheet.hidden = true; live = []; sheet.replaceChildren(); }
const wishes = () => { wishEl.textContent = `The heron would like to see ${wish()[1]}.`; };

// ---------- the book, and rowing
function little(q, dim) {
  const cv = h('canvas', { width: 200, height: 116 }), c = cv.getContext('2d');
  c.translate(100, 58);
  if (q.look) fish(c, q, fishScale(q, 236), 0, { shade: dim });
  else if (dim) { c.fillStyle = '#b8b0a0'; c.font = '400 72px "Bagel Fat One"'; c.textAlign = 'center'; c.fillText('?', 0, 26); }
  else { c.scale(.82, .82); odd(c, q.id, 0); }
  return cv;
}
const again = () => { const y = sheet.scrollTop; book(true); sheet.scrollTop = y; };
const SHORT = { dawn: 'Dawn', pond: 'Pond', river: 'River', sea: 'Sea', night: 'Night', ice: 'Ice' };
function book(quiet = false) {
  if (g.state === 'on' || g.state === 'caught') return;
  if (!quiet) sfx('page');
  const has = (q) => met[q.id];
  const show = (q) => {
    if (!has(q)) {
      sfx('bubble');
      if (q.look) return toast(`${q.in.split(' ').map((p) => PLACES.find((k) => k.id === p).name).join(' or ')}. ${q.deep < .3 ? 'Near the top.' : q.deep > .8 ? 'Down at the bottom.' : 'Somewhere in the middle.'}`);
      return toast(q.in ? `Something glints at the bottom in ${q.in.split(' ').map((p) => PLACES.find((k) => k.id === p).name).join(' or ')}. Try there.` : 'Something glints at the bottom. Try there.');
    }
    const backY = sheet.scrollTop;
    sfx('page');
    sheetUp(h('div', { class: 'card' }, portrait(q.look ? { f: q } : { o: q }), h('h1', q.name), h('p', q.fact ?? q.say), q.look && h('p', { style: 'font-size:1rem' }, `Likes: ${q.bait.split(' ').map((b) => BAITS[b].toLowerCase()).join(', ')}. Your longest: ${met[q.id].cm} cm.`), h('div', { class: 'row', style: 'justify-content:center' }, button('Back to the book', () => { book(); sheet.scrollTop = backY; }, { class: 'btn big' }))));
  };
  const page = (q, col) => h('button', { type: 'button', class: `pg ${has(q) ? '' : 'no'}`, style: has(q) ? `--c:${col}` : '', onclick: () => show(q) }, little(q, !has(q)), h('span', has(q) ? q.name : '?'));
  const CL = { dawn: '#ffdcd8', pond: '#d4f0d0', river: '#d4e4e8', sea: '#c8ecf8', night: '#dcd8f4', ice: '#dff0fa' };
  const total = FISH.length + ODD.length, oddMet = ODD.filter(has).length;
  const tabBtn = (id, label, count) => h('button', { type: 'button', class: 'tab', 'aria-pressed': String(bookTab === id), onclick: () => { if (bookTab === id) return; bookTab = id; sfx('tap'); book(true); } }, label, count ? h('span', { class: 'cnt' }, count) : '');
  const placeSection = (p) => {
    const list = FISH.filter((f) => f.in.split(' ')[0] === p.id), m = list.filter(has).length;
    return [h('h2', p.name, h('span', { class: 'cnt' }, `${m} / ${list.length}`)), h('div', { class: 'pages' }, list.map((f) => page(f, CL[p.id])))];
  };
  const oddSection = () => [h('h2', 'Not fish', h('span', { class: 'cnt' }, `${oddMet} / ${ODD.length}`)), h('div', { class: 'pages' }, ODD.map((o) => page(o, '#ffeec0')))];
  const boatsSection = () => [
    h('h2', 'My boat'),
    h('div', { class: 'boats' }, BOATS.map((b, i) => {
      const cv = h('canvas', { width: 220, height: 126 }), c = cv.getContext('2d');
      c.translate(116, 88); c.scale(.92, .92); rower(c, fluff, 0, { boat: b });
      const ok = kinds() >= b[1]; if (!ok) cv.style.filter = 'brightness(0) opacity(.25)';
      return h('button', { type: 'button', class: `pg ${ok ? '' : 'no'}`, 'aria-pressed': String(set.boat === i), onclick: () => { if (!ok) return toast(`Meet ${b[1] - kinds()} more and it is yours.`); set.boat = i; keepSet(); sfx('splash', { vol: .5 }); again(); } }, cv, h('span', ok ? b[0] : `${b[1]}`));
    })),
    h('h2', 'How they bite'),
    h('div', { class: 'row' }, [[true, 'Gentle'], [false, 'Lively']].map(([v, s]) => button(s, () => { set.easy = v; g.easy = v; keepSet(); again(); }, { class: 'btn', style: set.easy === v ? '' : 'background:#e4dfd0;color:#22304a', 'aria-pressed': String(set.easy === v) }))),
  ];
  const sections = [];
  if (bookTab === 'all') { for (const p of PLACES) sections.push(...placeSection(p)); sections.push(...oddSection(), ...boatsSection()); }
  else if (bookTab === 'odd') sections.push(...oddSection());
  else if (bookTab === 'boats') sections.push(...boatsSection());
  else { const p = PLACES.find((k) => k.id === bookTab); if (p) sections.push(...placeSection(p)); }

  live = [];
  sheetUp(h('div', { class: 'book' },
    h('header', h('h1', `Everybody I have met: ${kinds()} / ${total}`), iconButton('close', 'Close', closeSheet)),
    h('p', { style: 'margin:0' }, `${FISH.length} real fish and ${ODD.length} other things live here. The heron has been pleased ${set.wishes} ${set.wishes === 1 ? 'time' : 'times'}.`),
    h('div', { class: 'tabs', role: 'tablist' },
      tabBtn('all', 'All', `${kinds()}`),
      ...PLACES.map((p) => { const list = FISH.filter((f) => f.in.split(' ')[0] === p.id); return tabBtn(p.id, SHORT[p.id], `${list.filter(has).length}/${list.length}`); }),
      tabBtn('odd', 'Not fish', `${oddMet}/${ODD.length}`),
      tabBtn('boats', 'Boats'),
    ),
    ...sections,
  ));
}
function rowMap() {
  if (g.state === 'on' || g.state === 'caught') return;
  sfx('swoosh-in'); live = [];
  sheetUp(h('div', { class: 'wide' }, h('h1', 'Row where?'), h('div', { class: 'spots' }, PLACES.map((p) => {
    const cv = h('canvas', { width: 480, height: 250 }), c = cv.getContext('2d'), L = LOOK[p.id], G = c.createLinearGradient(0, 0, 0, 120);
    G.addColorStop(0, L.sky[0]); G.addColorStop(1, L.sky[2]); c.fillStyle = G; c.fillRect(0, 0, 480, 130);
    if (L.night || L.sun) oval(c, 330, p.id === 'dawn' ? 100 : 46, 26, 26, L.sun ?? '#ffeeb0');
    L.far.forEach((f, k) => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 130); for (let x = 0; x <= 480; x += 20) c.lineTo(x, 108 - (k ? 4 : 22) - Math.sin(x * .02 + k * 2) * 12); c.lineTo(480, 130); c.fill(); });
    const U = c.createLinearGradient(0, 124, 0, 250); U.addColorStop(0, L.water[0]); U.addColorStop(1, L.water[1]); c.fillStyle = U; c.fillRect(0, 124, 480, 130);
    c.save(); c.translate(140, 122); c.scale(.8, .8); if (p.id === 'ice') box(c, -190, 0, 620, 18, 6, '#fff'); rower(c, fluff, 1, { boat: BOATS[set.boat], ice: p.id === 'ice' }); c.restore();
    const F = FISH.filter((f) => f.in.split(' ').includes(p.id));
    [0, 1].forEach((i) => { const f = F[(i * 3 + 1) % F.length]; c.save(); c.translate(270 + i * 110, 178 + i * 34); fish(c, f, 92, i, { shade: !met[f.id] }); c.restore(); });
    if (p.id === 'river') { c.strokeStyle = '#ffffff90'; c.lineWidth = 2; for (let i = 0; i < 30; i++) { c.beginPath(); c.moveTo((i * 53) % 480, (i * 37) % 118); c.lineTo((i * 53) % 480 - 3, (i * 37) % 118 + 12); c.stroke(); } }
    const ok = open(p), M = F.filter((f) => met[f.id]).length;
    return h('button', { type: 'button', class: `spot ${ok ? '' : 'shut'}`, onclick: () => (ok ? row(p.id) : toast(`Meet ${p.need - kinds()} more and you can row there.`)) }, cv, h('b', p.name), h('span', ok ? `Met ${M} of ${F.length}` : `Opens when you have met ${p.need}`));
  })), h('div', { class: 'row', style: 'justify-content:center;margin-top:14px' }, button('Stay here', closeSheet, { class: 'btn', style: 'background:#fff;color:#22304a' }))));
}

// ---------- hands
const hold = new Set(), main = $('#main'), view = h('div', { class: 'full' }), wishEl = h('div', { class: 'wish' }), top = h('div', { class: 'top' }, wishEl, h('div', { class: 'row' }, button('Row', rowMap), button('Book', () => book()))), say = h('div', { class: 'say', role: 'status' }), tin = h('div', { class: 'tin' }), reel = h('button', { type: 'button', class: 'reel', hidden: true }, 'Hold to reel'), sheet = h('div', { class: 'sheet', hidden: true });
main.append(view); S = stage(view, draw, { resize: () => S && fit() }); view.append(top, say, tin, reel, sheet); if (!g) fit();
const baits = () => tin.replaceChildren(...Object.entries(BAITS).map(([k, n]) => { const cv = h('canvas', { width: 104, height: 84 }), c = cv.getContext('2d'); c.save(); lure(c, 52, 40, k, 2.300); c.restore(); return h('button', { type: 'button', class: 'bait', 'aria-label': n, 'aria-pressed': String(set.bait === k), onclick: () => { set.bait = k; g.bait = k; g.wait = 0; keepSet(); sfx('pop'); baits(); } }, cv, n.split(' ')[0]); }));
const spot = (e) => { const r = S.canvas.getBoundingClientRect(); return [(e.clientX - r.left) / z, (e.clientY - r.top - wl) / z]; };
S.canvas.addEventListener('pointerdown', (e) => { if (sheetOn) return; e.preventDefault(); const [x, d] = spot(e); cur = null; if (g.state === 'on') { hold.add(e.pointerId); S.canvas.setPointerCapture(e.pointerId); return; } if (g.state === 'bite' || g.state === 'nibble') return tap(g, x, d); if (d > 0) tap(g, x, d); else if (Math.abs(x - bx) < 90) { sfx('bunny'); joy = 1; } else { const W = g.W; if (x > W - 130) { sfx('bird'); joy = .8; } } });
reel.addEventListener('pointerdown', (e) => { e.preventDefault(); hold.add(e.pointerId); reel.setPointerCapture(e.pointerId); });
for (const el of [S.canvas, reel]) for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, (e) => hold.delete(e.pointerId));
addEventListener('keydown', (e) => { if (sheetOn) { if (e.key === 'Escape' && g.state !== 'caught') closeSheet(); return; } const A = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (A) { e.preventDefault(); cur ??= { x: g.W * .6, d: g.H * .5 }; cur.x = clamp(cur.x + A[0] * 26, 20, g.W - 20); cur.d = clamp(cur.d + A[1] * 26, 24, g.H - 14); } else if (e.key === ' ' && !(e.target.closest?.('button') && e.target !== reel)) { e.preventDefault(); if (g.state === 'on') hold.add('key'); else if (!e.repeat) { cur ??= { x: g.W * .6, d: g.H * .5 }; tap(g, cur.x, cur.d); } } });
addEventListener('keyup', (e) => { if (e.key === ' ') hold.delete('key'); });
addEventListener('blur', () => hold.clear());
baits(); wishes(); tell(PLACES.find((p) => p.id === set.place).say); hint();
