import { h, $, ready, stage, drag, button, modal, save, keep, api, sound, toast, rnd, pick, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { FILM, THICK, film, STUFF, mixIs, MIXES, EX, HINT, TRY } from './lab.js';
await ready;
const TAU = Math.PI * 2, fx = sparks(), done = new Set(await save.get('done', [])), book = new Set(await save.get('book', []));
let mix = await save.get('mix', { soap: 2 }), M = mixIs(mix), tool = 'round', all = [], wand = null, wind = 0, winter = 0, skyMode = 0, cold = 0, t = 0, W = 0, H = 0, u = 1, S, wire = null, swoop = 0, made = { id: null, title: '', shared: false }, tick = 0, bounced = 0, gust = 0;
const dog = { rest: 5, x: .2, vx: 0, y: 0, vy: 0, mood: 'sit', k: 0, face: 1, soap: 0 }, ground = () => H - (W < 600 ? 128 : 114);
const WIRE_TOOLS = new Set(['cube', 'tetra', 'prism']);

// ---------- goals
function did(id) {
  if (done.has(id)) return; done.add(id); save.set('done', [...done]);
  const c = TRY.find((x) => x[0] === id); if (!c) return;
  if (done.size === TRY.length) sound.win(); else { sfx('star'); sound.chime(done.size); }
  fx.burst(W * .3, 60, { n: 26, colours: ['#ffcf4a', '#fff', '#7af0ff'] }); toast(c[2], 6500); showGoal();
}
const star = (on) => `<svg viewBox="0 0 64 64"><path d="M32 5l8 18 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z" fill="${on ? '#ffcf4a' : '#ffffff40'}" stroke="${on ? '#b97a05' : '#8fb8d8'}" stroke-width="3" stroke-linejoin="round"/></svg>`;
const goal = h('button', { class: 'goal', type: 'button', onclick: () => modal('Things to try', h('ul', { class: 'list' }, TRY.map(([id, n, why]) => h('li', { class: done.has(id) ? 'yes' : '', svg: star(done.has(id)) }, n, h('small', why)))), h('p', { style: 'margin-top:14px' }, 'To make giant mix at home, ask a grown-up for 6 cups of water, 1 cup of washing-up liquid, 1 spoon of cornflour and a pinch of baking powder. Stir gently!')) });
function showGoal() { const n = TRY.find((x) => !done.has(x[0])); goal.innerHTML = star(done.size > 0); goal.append(h('span', n ? n[1] : 'You did every single one!', h('small', `${done.size} of ${TRY.length} done`))); }

// ---------- bubbles
let ids = 0;
const speedOf = (k, r) => Math.min(22, 60 * Math.sqrt((k - 1) * k * (k + 1) * (k + 2) / (r * r * r)) * 1.7 + k);
const born = (x, y, r, o = {}) => {
  const b = { id: ++ids, x, y, r, vx: 0, vy: 0, nm: 980, age: 0, frost: 0, still: 0, seed: rnd(0, 50), wob: [0, 0, 0, 0, 0, 0], ph: rnd(0, 6), at: 0, links: new Set(), up: null, down: null, tex: null, bn: 0, no: new Map(), spin: rnd(-.3, .3), fizz: M.fizz, tint: M.tint, ...o };
  all.push(b); return b;
};
const depth = (b) => (b.down ? 1 + depth(b.down) : 1), kids = (b, f) => { for (let q = b.down; q; q = q.down) f(q); };
const clump = (b, seen = new Set()) => { if (seen.has(b)) return seen; seen.add(b); for (const q of b.links) clump(q, seen); return seen; };
const gapOf = (a, b) => Math.sqrt(a.r * a.r + b.r * b.r - a.r * b.r);
function link(a, b) {
  a.links.add(b); b.links.add(a); a.wob[2] += .05; b.wob[2] += .05; sfx('squish', { vol: .25, rate: 1.6 });
  const n = clump(a).size; did('two'); if (n >= 6) did('many'); if (n >= 10) did('clump10');
  if (Math.max(a.r, b.r) > Math.min(a.r, b.r) * 1.9) did('unequal');
}
function pop(b, quiet) {
  if (b.dead) return; b.dead = true;
  for (const q of b.links) { q.links.delete(b); q.wob[2] += .16; q.wob[3] += .1; }
  if (b.up) b.up.down = b.down; if (b.down) { b.down.up = b.up; b.down.wob[2] += .1; } if (wand?.b === b) wand.b = null;
  if (b.frost > .7) { sfx('twinkle', { vol: .6, rate: rnd(1, 1.5) }); fx.burst(b.x, b.y, { n: 22, colours: ['#fff', '#cdf3ff', '#8fd8ff'], shapes: ['square', 'star'], size: 5, speed: 170, gravity: 420 }); return; }
  if (!quiet) sfx('bubble', { vol: clamp(b.r / 70, .25, .8), rate: clamp(46 / b.r, .55, 2.2) * rnd(.95, 1.08) });
  const c = film(b.nm * .7), n = calm ? 4 : Math.round(clamp(b.r / 4, 6, 22));
  for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(-.1, .1); drops.push({ x: b.x + Math.cos(a) * b.r, y: b.y + Math.sin(a) * b.r, vx: Math.cos(a) * rnd(30, 110) + b.vx, vy: Math.sin(a) * rnd(30, 110) - 20, r: rnd(1, 2.6) * u, l: rnd(.4, .9), c: b.tint || `rgb(${c.map((v) => 150 + v * .4)})` }); }
  pops.push({ x: b.x, y: b.y, r: b.r, k: 0 });
}
let drops = [], pops = [];
const MODES = {
  round: [0, 0, .1, .04, 0, 0], star: [0, 0, .05, 0, 0, .3], heart: [0, 0, .16, .2, 0, 0], loop: [0, 0, .17, .07, .03, 0],
  straw: [0, 0, .06, 0, 0, 0], three: [0, 0, .1, 0, 0, 0], triangle: [0, 0, .06, .28, 0, 0], square: [0, 0, .04, 0, .26, 0],
  diamond: [0, 0, .24, 0, .1, 0], hex: [0, 0, .08, 0, 0, .14], daisy: [0, 0, .08, 0, .1, 0], twin: [0, 0, .12, 0, 0, 0],
  caterpillar: [0, 0, .14, .05, 0, 0], trumpet: [0, 0, .1, 0, 0, 0], micro: [0, 0, .08, 0, 0, 0], mega: [0, 0, .15, .05, 0, 0],
  spiral: [0, 0, .12, .12, .08, 0], crown: [0, 0, .05, 0, .16, .22],
};
const WAND_DID = new Set(['star', 'triangle', 'square', 'diamond', 'heart', 'three', 'hex', 'daisy', 'twin', 'caterpillar', 'trumpet', 'micro', 'mega', 'spiral', 'crown']);
function letGo(b) {
  b.wob = [...(MODES[tool] ?? MODES.round)]; while (b.wob.length < 6) b.wob.push(0);
  b.at = b.age; b.vy = b.fizz ? 18 : -14; b.vx = clamp(wand?.vx ?? 0, -200, 200) * .3; b.free = true; const R = b.r / u;
  did('one'); if (WAND_DID.has(tool)) did(tool); if (R > 135) did('big');
  if (R > 40 && !calm) fx.words(b.x, b.y - b.r - 8, R > 150 ? 'Whopper!' : R > 105 ? 'Enormous' : R > 75 ? 'Beach ball' : R > 55 ? 'Melon' : 'Orange', '#fff', 12);
  sfx('boing', { vol: .25, rate: clamp(60 / b.r, .6, 1.8) });
}
const top = () => (tool === 'loop' ? 122 : tool === 'micro' ? 22 : tool === 'three' || tool === 'twin' ? 48 : tool === 'hex' || tool === 'daisy' || tool === 'caterpillar' ? 34 : 82) * u * M.big * (W < 600 && M.big > 1.5 ? .85 : 1);
const tip = () => (tool === 'loop' ? 44 : tool === 'micro' ? 9 : tool === 'mega' ? 38 : tool === 'three' || tool === 'hex' || tool === 'daisy' ? 15 : 20) * u;

function spawnCluster(w) {
  const r0 = 18 * u * Math.min(1.3, M.big);
  if (tool === 'twin') {
    const a = born(w.x - r0 * .75, w.y - tip(), r0), b = born(w.x + r0 * .75, w.y - tip(), r0, { grow: a });
    a.links.add(b); b.links.add(a); return a;
  }
  if (tool === 'three') {
    const a = born(w.x, w.y - tip(), r0), b = born(w.x - 19 * u, w.y - tip() * 2, r0, { grow: a }), c2 = born(w.x + 19 * u, w.y - tip() * 2, r0, { grow: a });
    for (const [p, q] of [[a, b], [a, c2], [b, c2]]) { p.links.add(q); q.links.add(p); }
    return a;
  }
  if (tool === 'hex' || tool === 'daisy') {
    const count = tool === 'hex' ? 6 : 5, c0 = born(w.x, w.y - tip() * 1.4, r0), ring = [];
    for (let i = 0; i < count; i++) {
      const a = i / count * TAU, q = born(c0.x + Math.cos(a) * r0 * 1.5, c0.y + Math.sin(a) * r0 * 1.5, r0 * .92, { grow: c0 });
      c0.links.add(q); q.links.add(c0); ring.push(q);
    }
    for (let i = 0; i < count; i++) { const p = ring[i], q = ring[(i + 1) % count]; p.links.add(q); q.links.add(p); }
    did('many'); return c0;
  }
  if (tool === 'caterpillar') {
    const head = born(w.x, w.y - tip(), r0); let prev = head;
    for (let i = 1; i < 5; i++) {
      const q = born(w.x - i * r0 * 1.45, w.y - tip() + Math.sin(i) * 8, r0 * (.95 - i * .06), { grow: head });
      prev.links.add(q); q.links.add(prev); prev = q;
    }
    return head;
  }
  return born(w.x, w.y - tip(), tip() * .7);
}

function puff(dt) {
  const w = wand; if (!w) return;
  const sp = Math.hypot(w.vx, w.vy); w.vx *= Math.exp(-dt * 8); w.vy *= Math.exp(-dt * 8);
  if (tool === 'finger' || tool === 'glove' || tool === 'fan' || tool === 'frost' || tool === 'prismbeam' || tool === 'comb') {
    if (tool === 'fan') {
      did('fan');
      for (const b of all) if (!b.up) { const dx = b.x - w.x, dy = b.y - w.y, d = Math.hypot(dx, dy) || 1; if (d < 220 * u) { const f = (1 - d / (220 * u)) * 520 * dt; b.vx += dx / d * f; b.vy += dy / d * f; b.wob[2] = Math.min(.22, b.wob[2] + dt * .4); } }
      if (Math.random() < dt * 8) sfx('whoosh', { vol: .12, rate: 1.5 });
    } else if (tool === 'comb') {
      did('comb');
      for (const b of all) if (!b.up && b.frost < .5) { const dx = w.x - b.x, dy = w.y - b.y, d = Math.hypot(dx, dy) || 1; if (d > b.r + 12 && d < 240 * u) { const f = (1 - d / (240 * u)) * 280 * dt; b.vx += dx / d * f; b.vy += dy / d * f; b.wob[2] = Math.min(.18, b.wob[2] + dt * .25); } }
    } else if (tool === 'frost') {
      const b = under(w.x, w.y);
      if (b && b.frost < 1) { b.frost = Math.min(1, b.frost + dt * 2.4); if (b.frost >= 1) { did('ice'); did('frost'); sfx('twinkle', { vol: .5 }); } }
    } else if (tool === 'prismbeam') {
      const b = under(w.x, w.y);
      if (b && (!w.readAt || t - w.readAt > .7)) { w.readAt = t; did('prismbeam'); sfx('chime', { vol: .25, rate: clamp(1200 / Math.max(120, b.nm), .7, 2) }); fx.words(b.x, b.y - b.r - 10, `${Math.round(b.nm)} nm`, '#fff8a8', 15); }
    }
    return;
  }
  if (WIRE_TOOLS.has(tool)) {
    if (!wire || wire.kind !== tool) wire = { kind: tool, x: w.x, y: w.y, s: 0, nm: 900, a: .5 };
    wire.x += (w.x - wire.x) * Math.min(1, dt * 14); wire.y += (w.y - wire.y) * Math.min(1, dt * 14);
    if (M.big < .3) return;
    const o = wire.s; wire.s = Math.min(.62, wire.s + dt * .3); wire.nm = Math.max(wire.nm, 700);
    if (o < .34 && wire.s >= .34) { sfx('magic', { vol: .5 }); did(tool); }
    if (wire.s < .62 && Math.random() < dt * 9) sfx('bubble', { vol: .16, rate: 1 + wire.s });
    return;
  }
  if (M.big < .3) { if (Math.random() < dt * (M.fizz ? 18 : 6)) { drops.push({ x: w.x + rnd(-12, 12), y: w.y + tip(), vx: rnd(-35, 35), vy: M.fizz ? rnd(-60, -10) : 20, r: M.fizz ? 4 : 3, l: .9, c: M.tint || '#cdeefb' }); } return; }
  if (tool === 'straw') {
    if (w.into && !w.into.dead) { const p = w.into; if (!w.b) { w.b = born(w.x, w.y, 5, { up: p }); p.down = w.b; } const lim = p.r * .74; w.b.r = Math.min(lim, w.b.r + dt * 34 * u); if (w.b.r > lim * .55) { did('in'); let q = p; while (q.up) q = q.up; if (depth(q) > 2) did('inin'); } }
    else { w.wait = (w.wait ?? 0) - dt; if (w.wait < 0 && all.length < 75) { w.wait = .09; const b = born(w.x + rnd(-4, 4), w.y - 14 * u, rnd(6, 15) * u); b.vx = rnd(-60, 60) + w.vx * .3; b.vy = b.fizz ? rnd(10, 40) : -rnd(30, 90); b.free = true; b.wob = [0, 0, .08, 0, 0, 0]; sfx('bubble', { vol: .2, rate: rnd(1.4, 2) }); did('one'); } }
    return;
  }
  if (tool === 'trumpet' || tool === 'mega' || tool === 'spiral') {
    w.wait = (w.wait ?? 0) - dt;
    const rate = tool === 'mega' ? (sp > 200 ? .045 : .14) : tool === 'trumpet' ? .065 : .09;
    if (w.wait < 0 && all.length < 85) {
      w.wait = rate;
      const r = (tool === 'mega' ? rnd(10, 26) : tool === 'trumpet' ? rnd(9, 24) : rnd(12, 22)) * u * Math.min(1.25, M.big);
      const ang = tool === 'spiral' ? t * 7 : rnd(-1, 1);
      const b = born(w.x + (tool === 'mega' ? rnd(-32, 32) * u : Math.cos(ang) * 14 * u), w.y - 14 * u + (tool === 'spiral' ? Math.sin(ang) * 14 * u : 0), r);
      b.vx = (tool === 'spiral' ? Math.cos(ang) * 90 : rnd(-70, 70)) + w.vx * .3;
      b.vy = (tool === 'spiral' ? Math.sin(ang) * 70 - 30 : b.fizz ? rnd(10, 50) : -rnd(30, 95)) + w.vy * .2;
      b.free = true; b.wob = [...MODES[tool]];
      sfx('bubble', { vol: .18, rate: rnd(1.2, 2.1) }); did('one'); did(tool);
    }
    return;
  }
  if (sp > 620 && tool !== 'loop') {
    w.run = (w.run ?? 0) + sp * dt;
    if (w.run > 62 * u && all.length < 80) { w.run = 0; const b = born(w.x, w.y, rnd(12, 30) * u * Math.min(1.2, M.big)); b.vx = w.vx * .25 + rnd(-30, 30); b.vy = w.vy * .2 + rnd(-30, 20); b.free = true; b.wob = [0, 0, .2, .08, 0, 0]; sfx('bubble', { vol: .22, rate: rnd(1.2, 1.8) }); did('one'); if (w.b) { letGo(w.b); w.b = null; } }
    return;
  }
  if (all.length > 82) return;
  if (!w.b) w.b = spawnCluster(w);
  const b = w.b, lim = top(), full = b.r / lim;
  b.r += dt * u * (tool === 'loop' ? 26 + sp * .22 : tool === 'micro' ? 22 : 44) * (1.15 - full);
  b.wob[2] = .02 + full * .05; b.wob[3] = .015; b.nm = Math.max(380, 980 - full * 330);
  if (Math.random() < dt * 5) sfx('bubble', { vol: .1, rate: 1.6 - full });
  b.x += (w.x - b.x) * Math.min(1, dt * 12); b.y += (w.y - tip() * .6 - b.r - b.y) * Math.min(1, dt * 12); b.vx = b.vy = 0;
  if (full > .985) { w.over = (w.over ?? 0) + dt; if (w.over > 1.5) { pop(b); fx.words(b.x, b.y, 'Splat', '#fff', 15); sfx('giggle', { vol: .4 }); w.over = 0; w.b = null; w.wait = .4; } } else w.over = 0;
}

function step(dt) {
  t += dt; cold += ((winter ? (winter === 2 ? 1.4 : 1) : 0) - cold) * Math.min(1, dt * .9); gust = Math.sin(t * .7) * .5 + Math.sin(t * 1.9) * .3; puff(dt); const G = ground();
  let frozenCount = 0;
  for (const b of all) {
    if (b.dead) continue; b.age += dt; const blown = wand?.b === b, helper = b.grow && wand?.b === b.grow;
    if (helper) { b.r = b.grow.r * .94; b.nm = b.grow.nm; } else if (b.grow) { b.grow = null; b.free = true; }
    for (let k = 2; k < b.wob.length; k++) if (!blown) b.wob[k] *= Math.exp(-dt * (.55 + k * k * .1) * (b.r > 60 * u ? .8 : 1.3));
    if (blown || (b.up && wand?.b === b)) continue;
    if (b.frost > .05) b.frost = (cold > .4 || tool === 'frost') ? Math.min(1, b.frost + dt * (winter === 2 ? .55 : .22)) : b.frost - dt * .22;
    else if (cold > .72 && b.age > (winter === 2 ? .4 : 1.2) && !b.up) b.frost = .06;
    if (b.frost >= 1) { did('ice'); frozenCount++; }
    if (b.frost < .1) {
      b.nm = Math.min(980, b.nm) * Math.exp(-dt / (9.5 * M.life) * (b.up ? .5 : 1));
      if (b.nm < 250 && b.r > 12 * u) did('black');
      if (b.age > 25 && b.r > 12 * u) did('long');
      if (b.age > 45 && b.r > 12 * u) did('long60');
      if (b.nm < 105 + b.seed) { pop(b); continue; }
    }
    if (b.up) { const p = b.up; b.vx += (p.vx - b.vx) * dt * 4; b.vy += (p.vy - b.vy) * dt * 4 - 3 * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.r > p.r * .78) b.r = p.r * .78; const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy), m = p.r - b.r - 2; if (d > m && d) { b.x = p.x + dx / d * m; b.y = p.y + dy / d * m; b.vx *= .6; b.vy *= .6; } continue; }
    const ice = b.frost > .6, horizWind = wind === 3 ? 0 : wind;
    const air = horizWind * (62 + gust * 46);
    const updraft = wind === 3 ? -78 : 0;
    const co2sink = b.fizz ? 44 : 0;
    const lift = ice ? 26 : (tool === 'glove' && b.bn ? 62 : Math.min(15, b.age * 2.4 - 15) + updraft + co2sink) - 8 * Math.sin(t * .5 + b.seed);
    b.vx += (air * (.7 + (1 - b.y / G) * .6) + Math.sin(t * .8 + b.seed) * 7 - b.vx) * dt * .9;
    b.vy += (lift - b.vy) * dt * (ice ? 2 : 1.1);
    b.x += b.vx * dt; b.y += b.vy * dt;
    if (wind !== 3 && b.y < b.r + 74) b.vy += (b.r + 74 - b.y) * dt * 6;
    if (wind === 3 && b.y < -b.r - 10) { b.dead = true; for (const q of b.links) q.links.delete(b); kids(b, (q) => { q.dead = true; }); did('updraft'); did('away'); continue; }
    if (!horizWind) { if (b.x < b.r) b.vx += (b.r - b.x) * dt * 6; if (b.x > W - b.r) b.vx -= (b.x - W + b.r) * dt * 6; }
    else if (b.x > W + b.r + 10) { b.dead = true; for (const q of b.links) q.links.delete(b); kids(b, (q) => { q.dead = true; }); did('away'); continue; }
    if (b.y + b.r > G + 18) { if (b.frost > .5) { b.y = G + 18 - b.r; b.vy = 0; b.vx *= .94; } else if (b.age > .5) { b.y + b.r > G + 34 && pop(b); } }
    if (tool === 'glove' && wand) {
      const dx = b.x - wand.x, dy = b.y - wand.y, d = Math.hypot(dx, dy) || 1, m = b.r + 34 * u;
      if (d < m) { b.x = wand.x + dx / d * m; b.y = wand.y + dy / d * m; if (b.vx * dx + b.vy * dy < 30 * d || b.vy > -20) { b.bn++; if (b.bn > M.bounce * 3 + 2) { pop(b); continue; } b.vx = dx / d * 150 + wand.vx * .15; b.vy = dy / d * 120 - 30; b.wob[2] += .14; sfx('boing', { vol: .4, rate: clamp(50 / b.r, .7, 1.8) }); bounced = Math.max(bounced, b.bn); fx.words(b.x, b.y - b.r - 6, String(b.bn), '#ffe27a', 15); if (b.bn === 5) did('bounce'); if (b.bn === 10) did('bounce10'); } }
    }
  }
  if (frozenCount >= 3) did('frozen3');
  const L = all.filter((b) => !b.dead && !b.up);
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const a = L[i], b = L[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, sum = a.r + b.r; if (d > sum) continue;
    const X = dx / d, Y = dy / d, ha = wand?.b === a, hb = wand?.b === b, wa = ha ? 0 : hb ? 1 : b.r / sum, wb = 1 - wa;
    if (a.links.has(b)) { const e = (d - gapOf(a, b)) * Math.min(1, dt * 9); a.x += X * e * wa; a.y += Y * e * wa; b.x -= X * e * wb; b.y -= Y * e * wb; const f = Math.min(1, dt * 6), mx = (a.vx + b.vx) / 2, my = (a.vy + b.vy) / 2; a.vx += (mx - a.vx) * f; a.vy += (my - a.vy) * f; b.vx += (mx - b.vx) * f; b.vy += (my - b.vy) * f; }
    else if (d < sum - 1.5) { const icy = a.frost > .3 || b.frost > .3, near = [...a.links].some((q) => b.links.has(q)); if (!icy && (ha || hb || near || ((a.no.get(b.id) ?? 0) < t && Math.random() < .5))) link(a, b); else { a.no.set(b.id, t + 1.6); const e = (sum - d) / 2; a.x -= X * e; a.y -= Y * e; b.x += X * e; b.y += Y * e; const v = (b.vx - a.vx) * X + (b.vy - a.vy) * Y; if (v < 14) { const q = (14 - v) / 2 + 8; a.vx -= X * q; a.vy -= Y * q; b.vx += X * q; b.vy += Y * q; } } }
  }
  for (const b of L) for (const q of b.links) if (Math.hypot(q.x - b.x, q.y - b.y) > b.r + q.r + 6) { b.links.delete(q); q.links.delete(b); }
  all = all.filter((b) => !b.dead); if (all.length >= 25) did('twenty'); if (all.length >= 45) did('fifty');
  if (wire) { wire.a += dt * .35; wire.nm = wire.s ? wire.nm * Math.exp(-dt / (12 * M.life)) : 900; if (wire.nm < 150 && wire.s) { fx.burst(wire.x, wire.y, { n: 14, colours: ['#fff', '#bfe6ff'], shapes: ['dot'], size: 3 }); sfx('bubble', { rate: .8 }); wire.s = 0; wire.nm = 900; } }
  puppy(dt, L, G);
}

// ---------- Biscuit
function puppy(dt, L, G) {
  const d = dog, s = (W < 600 ? .75 : 1.05), px = d.x * W; d.k += dt; d.soap = Math.max(0, d.soap - dt); d.rest -= dt;
  const low = L.filter((b) => b.free && b.frost < .2 && b.y > H * .3 && b.x > 20 && b.x < W - 20).sort((a, b) => b.y - a.y)[0];
  if (d.y < 0 || d.vy < 0) { d.vy += 1500 * dt; d.y += d.vy * dt; if (d.y >= 0) { d.y = 0; d.vy = 0; d.mood = 'run'; } }
  else if (low && d.rest <= 0) { const go = low.x - px; d.mood = Math.abs(go) > 12 ? 'run' : 'look'; if (Math.abs(go) > 8) d.face = Math.sign(go); d.vx += (clamp(go * 2.4, -260, 260) - d.vx) * dt * 5; const reach = G - low.y - low.r; if (Math.abs(go) < 50 && reach < 160 * s && reach > 0) { d.vy = -Math.sqrt(2 * 1500 * Math.max(20, reach - 40 * s)); d.mood = 'jump'; sfx('jump', { vol: .3 }); } }
  else { d.mood = 'sit'; d.vx *= Math.exp(-dt * 6); }
  d.x = clamp(d.x + d.vx * dt / W, .06, .94); const mx = d.x * W + 26 * s * d.face, my = G + 6 + d.y - 52 * s;
  for (const b of L) if (b.free && b.frost < .3 && d.y < 0 && Math.hypot(b.x - mx, b.y - my) < b.r + 14 * s) { pop(b); d.soap = 2.4; d.rest = 8; sfx('dog', { vol: .35 }); did('dog'); fx.words(mx, my - 30, pick(['Yip', 'Snap', 'Pfft']), '#fff', 14); break; }
}
function drawDog(c, G) {
  const s = (W < 600 ? .75 : 1.05), d = dog, run = d.mood === 'run' ? Math.sin(d.k * 18) : 0, sit = d.mood === 'sit', up = d.y < 0;
  c.fillStyle = '#0a204055'; c.beginPath(); c.ellipse(d.x * W, G + 8, 34 * s, 7 * s, 0, 0, 7); c.fill();
  c.save(); c.translate(d.x * W, G + 6 + d.y - Math.abs(run) * 5); c.scale(d.face * s, s); c.rotate(up ? -.45 : sit ? 0 : run * .04); c.lineCap = 'round';
  c.strokeStyle = '#c98a4b'; c.lineWidth = 8; const wag = Math.sin(d.k * (sit ? 9 : 20)) * .5; c.beginPath(); c.moveTo(-26, sit ? -14 : -26); c.quadraticCurveTo(-40, -30, -42 + wag * 8, -46 + Math.abs(wag) * 6); c.stroke();
  c.lineWidth = 9; for (const [x, q] of sit ? [[-14, 0], [14, 0]] : [[-18, 1], [-8, -1], [12, -1], [20, 1]]) { c.beginPath(); c.moveTo(x, -16); c.lineTo(x + run * q * 9 + (up ? -8 : 0), 0); c.stroke(); }
  c.fillStyle = '#e0a563'; c.beginPath(); if (sit) c.ellipse(-4, -20, 22, 21, -.5, 0, 7); else c.ellipse(0, -24, 29, 16, 0, 0, 7); c.fill(); c.fillStyle = '#fff3dc'; c.beginPath(); c.ellipse(sit ? 8 : 16, -18, 9, 12, .2, 0, 7); c.fill();
  c.translate(22, sit ? -46 : -42); c.rotate(d.mood === 'look' || sit && all.length ? -.3 : up ? .1 : 0); c.fillStyle = '#e0a563'; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.fill(); c.fillStyle = '#fff3dc'; c.beginPath(); c.ellipse(11, 5, 12, 9, 0, 0, 7); c.fill(); c.fillStyle = '#1d2350'; c.beginPath(); c.ellipse(21, 1, 5, 4, 0, 0, 7); c.fill();
  const wink = d.soap > 1.6 || d.k % 4 < .13; c.lineWidth = 2.5; c.strokeStyle = '#1d2350';
  if (wink) { c.beginPath(); c.moveTo(0, -5); c.lineTo(8, -5); c.stroke(); } else { c.beginPath(); c.arc(4, -5, 3.4, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(5.2, -6.2, 1.2, 0, 7); c.fill(); }
  c.beginPath(); c.arc(13, 6, 6, .3, 1.9); c.stroke(); if (!d.soap && sit) { c.fillStyle = '#ff8fa8'; c.beginPath(); c.ellipse(12, 15, 4, 6 + Math.sin(d.k * 9), 0, 0, 7); c.fill(); }
  c.fillStyle = '#a5672c'; c.save(); c.translate(-8, -10); c.rotate(.5 + run * .3 + (up ? .8 : 0)); c.beginPath(); c.ellipse(0, 11, 7, 14, 0, 0, 7); c.fill(); c.restore();
  if (d.soap > 0) { c.fillStyle = `rgba(255,255,255,${Math.min(.95, d.soap)})`; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(17 + Math.cos(i * 1.3) * 8, 2 + Math.sin(i * 1.9) * 7, 4 + i % 3, 0, 7); c.fill(); } }
  c.restore();
}

// ---------- thin-film interference rendering
const SIN = Float32Array.from({ length: 1024 }, (_, i) => Math.sin(i / 1024 * TAU)), sn = (a) => SIN[(a * 162.97) & 1023], grids = {};
const grid = (n) => grids[n] ??= (() => { const g = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + .5) / n * 2 - 1, y = (j + .5) / n * 2 - 1, q = x * x + y * y; if (q > 1.04) continue; const z = Math.sqrt(Math.max(0, 1 - q)), rim = (1 - z); g.push({ o: (j * n + i) * 4, x, y, cos: Math.sqrt(1 - Math.min(1, q) / 1.77), a: 105 + 150 * rim ** 1.3, bx: x * (1 - z * .35), by: y * (1 - z * .35) }); } return g; })();
const spare = {};
function skin(b) {
  const n = b.r < 26 ? 24 : b.r < 70 ? 44 : 68;
  if (b.tex?.width !== n) { if (b.tex) (spare[b.tex.width] ??= []).push(b.tex); b.tex = spare[n]?.pop() ?? h('canvas', { width: n, height: n }); b.img = b.tex.getContext('2d').createImageData(n, n); b.fresh = true; }
  if (!b.fresh && (b.id + tick) % (all.length > 24 ? 5 : 3)) return b.tex; b.fresh = false;
  const D = b.img.data, T = t * (b.frost > .3 ? .15 : 1) + b.seed, nm = b.nm, thin = clamp((760 - nm) / 600, 0, 1);
  for (const p of grid(n)) {
    const { bx, by } = p, s1 = sn(bx * 2.6 + T * .55 + 2.1 * sn(by * 2.2 - T * .4) + 40), s2 = sn(by * 5.1 + bx * 1.7 - T * .9 + 1.4 * s1 + 60), s3 = sn(bx * 7.3 - by * 3.1 + T * .8 + s2 * 1.6 + 80), y = by * .5 + .5 + s1 * .13 + s2 * .07 + s3 * .035;
    let d = nm * (.22 + .95 * (y < 0 ? 0 : y) ** (1 + thin * .9)) * p.cos; const i = (d > THICK ? 520 : d < 0 ? 0 : (d / THICK * 520) | 0) * 3, k = i < 24 ? .35 : 1;
    D[p.o] = FILM[i]; D[p.o + 1] = FILM[i + 1]; D[p.o + 2] = FILM[i + 2]; D[p.o + 3] = p.a * k;
  }
  b.tex.getContext('2d').putImageData(b.img, 0, 0); return b.tex;
}
const flake = (() => { const c = h('canvas', { width: 160, height: 160 }), x = c.getContext('2d'); x.translate(80, 80); x.strokeStyle = '#fff'; x.lineCap = 'round'; const arm = (l, d) => { x.lineWidth = d ? 1.6 : 2.6; x.beginPath(); x.moveTo(0, 0); x.lineTo(l, 0); x.stroke(); if (d > 0) return; for (let i = 1; i < 7; i++) for (const s of [-1, 1]) { x.save(); x.translate(l * i / 7, 0); x.rotate(s * 1.047); arm(l * (1 - i / 7.5) * .5, d + 1); x.restore(); } }; for (let i = 0; i < 6; i++) { arm(78, 0); x.rotate(1.047); } return c; })();
function outline(c, b, grow = 0) { c.beginPath(); const T = b.age - b.at; for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU; let q = 1; for (let k = 2; k < b.wob.length; k++) if (b.wob[k] > .002) q += b.wob[k] * (b.links.size ? .3 : 1) * Math.cos(k * a + (k === 5 ? -Math.PI / 2 : b.ph)) * Math.cos(speedOf(k, b.r) * T); c.lineTo(b.x + Math.cos(a) * (b.r * q + grow), b.y + Math.sin(a) * (b.r * q + grow)); } c.closePath(); }
const wallOf = (a, b) => { const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, m = (d * d + a.r * a.r - b.r * b.r) / (2 * d), q = a.r * a.r - m * m; if (q <= 0) return null; const l = Math.sqrt(q), X = dx / d, Y = dy / d; return { x: a.x + X * m, y: a.y + Y * m, X, Y, l }; };
function keepSide(c, b, w) { const far = b.r * 3, x = -w.Y, y = w.X; c.beginPath(); c.moveTo(w.x + x * w.l, w.y + y * w.l); c.quadraticCurveTo(w.x - w.X * w.bow * 2, w.y - w.Y * w.bow * 2, w.x - x * w.l, w.y - y * w.l); c.lineTo(w.x - x * far, w.y - y * far); c.lineTo(w.x - (x + w.X) * far, w.y - (y + w.Y) * far); c.lineTo(w.x + (x - w.X) * far, w.y + (y - w.Y) * far); c.lineTo(w.x + x * far, w.y + y * far); c.closePath(); c.clip(); }
function drawBubble(c, b) {
  c.save(); const cut = [];
  for (const q of b.links) { const w = wallOf(b, q); if (!w) continue; const small = Math.min(b.r, q.r), big = Math.max(b.r, q.r); w.bow = Math.min(w.l * .55, w.l * w.l * (big - small) / (2 * big * small)) * (q.r < b.r ? 1 : -1); cut.push([w, q]); }
  for (const [w] of cut) keepSide(c, b, w);
  outline(c, b); c.save(); c.clip(); const e = b.r * (1.02 + b.wob.reduce((q, v) => q + v, 0));
  c.fillStyle = b.tint ? b.tint + '18' : '#ffffff12'; c.fill();
  c.globalCompositeOperation = 'screen'; c.drawImage(skin(b), b.x - e, b.y - e, e * 2, e * 2); c.globalCompositeOperation = 'source-over';
  if (b.frost > .05) { const f = b.frost; c.fillStyle = `rgba(225,246,255,${f * .22})`; c.fillRect(b.x - e, b.y - e, e * 2, e * 2); c.globalAlpha = .28 + f * .3; for (let i = 0; i < 6; i++) { const a = b.seed + i * 2.4, q = b.r * (i ? .72 : .1), z = b.r * clamp(f * 1.9 - i * .13, 0, 1.15); if (z <= 0) continue; c.save(); c.translate(b.x + Math.cos(a) * q, b.y + Math.sin(a) * q); c.rotate(a); c.drawImage(flake, -z, -z, z * 2, z * 2); c.restore(); } c.globalAlpha = 1; }
  c.restore(); outline(c, b); c.strokeStyle = b.frost > .3 ? '#f2fcffdd' : '#ffffff8c'; c.lineWidth = Math.max(1, b.r * .018); c.stroke();
  c.lineCap = 'round'; c.strokeStyle = '#ffffffd9'; c.lineWidth = Math.max(1.5, b.r * .07); c.beginPath(); c.arc(b.x, b.y, b.r * .78, 3.6, 4.35); c.stroke(); c.beginPath(); c.arc(b.x, b.y, b.r * .78, 4.52, 4.62); c.stroke(); c.strokeStyle = '#ffffff70'; c.lineWidth = Math.max(1, b.r * .045); c.beginPath(); c.arc(b.x, b.y, b.r * .8, .5, 1.1); c.stroke(); c.restore();
  for (const [w, q] of cut) if (b.id < q.id) { c.save(); for (const [o] of cut) if (o !== w) keepSide(c, b, o); const col = film((b.nm + q.nm) * .5); c.strokeStyle = `rgba(${col.map((v) => 120 + v * .5)},.75)`; c.lineWidth = Math.max(1.4, b.r * .03); c.beginPath(); c.moveTo(w.x - w.Y * w.l, w.y + w.X * w.l); c.quadraticCurveTo(w.x - w.X * w.bow * 2, w.y - w.Y * w.bow * 2, w.x + w.Y * w.l, w.y - w.X * w.l); c.stroke(); c.restore(); }
  if (b.down) drawBubble(c, b.down);
}

// 3D Wire geometry: Cube, Tetrahedron Pyramid, Triangular Prism!
const POLY = {
  cube: {
    V: Array.from({ length: 8 }, (_, i) => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]),
    E: [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],
    F: [[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]],
  },
  tetra: {
    V: [[0,-1.25,0],[1.1,.85,.85],[-1.1,.85,.85],[0,.85,-1.15]],
    E: [[0,1],[0,2],[0,3],[1,2],[2,3],[3,1]],
    F: [[0,1,2],[0,2,3],[0,3,1],[1,3,2]],
  },
  prism: {
    V: [[0,-1,-1],[1,1,-1],[-1,1,-1],[0,-1,1],[1,1,1],[-1,1,1]],
    E: [[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]],
    F: [[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]],
  },
};
function drawWire(c) {
  const q = wire, spec = POLY[q.kind] ?? POLY.cube, R = 92 * u, ca = Math.cos(q.a), sa = Math.sin(q.a), ct = Math.cos(.48), st = Math.sin(.48);
  const P = (x, y, z) => { const X = x * ca + z * sa, Z = -x * sa + z * ca, Y = y * ct - Z * st, D = y * st + Z * ct, k = 3.6 / (3.6 + D); return [q.x + X * R * k, q.y + Y * R * k, D]; };
  const big = spec.V.map((v) => P(...v)), s = Math.max(.1, q.s), small = spec.V.map((v) => P(...v.map((n) => n * s))), E = spec.E;
  c.strokeStyle = '#ffd66b80'; c.lineWidth = 2; c.beginPath(); c.moveTo(q.x, 0); c.lineTo(q.x, q.y - R * .9); c.stroke();
  const bar = (a, b) => { c.strokeStyle = '#a8620a'; c.lineWidth = 9 * u; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.strokeStyle = '#ffc94a'; c.lineWidth = 5.5 * u; c.stroke(); };
  c.lineCap = 'round'; const back = (e) => big[e[0]][2] + big[e[1]][2] > 0;
  E.filter(back).forEach(([a, b]) => bar(big[a], big[b]));
  if (M.big > .3) for (const [a, b] of [...E].sort((m, n) => big[n[0]][2] + big[n[1]][2] - big[m[0]][2] - big[m[1]][2])) { const A = big[a], B = big[b], C = small[b], D = small[a], g = c.createLinearGradient(A[0], A[1], (C[0] + D[0]) / 2, (C[1] + D[1]) / 2); for (let i = 0; i < 4; i++) { const col = film(q.nm * (.35 + i * .2 + .1 * Math.sin(t + a + i))); g.addColorStop(i / 3, `rgba(${col},.3)`); } c.fillStyle = g; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.lineTo(C[0], C[1]); c.lineTo(D[0], D[1]); c.fill(); c.strokeStyle = '#ffffff66'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(D[0], D[1]); c.stroke(); }
  if (q.s > .06) { const puffed = .17 * q.s * R; [...spec.F].sort((m, n) => n.reduce((z, i) => z + small[i][2], 0) - m.reduce((z, i) => z + small[i][2], 0)).forEach((f, k) => { c.beginPath(); f.forEach((i, j) => { const A = small[i], B = small[f[(j + 1) % f.length]], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = mx - q.x, dy = my - q.y, d = Math.hypot(dx, dy) || 1; if (!j) c.moveTo(A[0], A[1]); c.quadraticCurveTo(mx + dx / d * puffed, my + dy / d * puffed, B[0], B[1]); }); const xs = f.map((i) => small[i]), g = c.createLinearGradient(xs[0][0], xs[0][1], xs[Math.min(2, xs.length - 1)][0], xs[Math.min(2, xs.length - 1)][1]); for (let i = 0; i < 6; i++) { const col = film(q.nm * (.3 + i * .15 + .09 * Math.sin(t * .9 + i + k * 2))); g.addColorStop(i / 5, `rgba(${col},${k > 2 ? .42 : .25})`); } c.fillStyle = g; c.fill(); c.strokeStyle = '#ffffffb0'; c.lineWidth = 1.6; c.stroke(); }); }
  E.filter((e) => !back(e)).forEach(([a, b]) => bar(big[a], big[b]));
  for (const v of big) { c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(v[0], v[1], 5 * u, 0, 7); c.fill(); }
}

function drawWand(c) {
  if (!wand) return; const { x, y } = wand; c.save(); c.translate(x, y); c.lineCap = 'round'; c.lineJoin = 'round'; const r = tip();
  const rod = (len, a, col, dark) => { c.save(); c.rotate(a); c.strokeStyle = dark; c.lineWidth = 11 * u; c.beginPath(); c.moveTo(0, r); c.lineTo(0, r + len); c.stroke(); c.strokeStyle = col; c.lineWidth = 7 * u; c.stroke(); c.restore(); };
  const ring = (p, col, dark) => { c.strokeStyle = dark; c.lineWidth = 11 * u; c.stroke(p); c.strokeStyle = col; c.lineWidth = 7 * u; c.stroke(p); };
  if (tool === 'finger') { c.strokeStyle = '#ffffff80'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 20 + Math.sin(t * 9) * 3, 0, 7); c.stroke(); }
  else if (tool === 'glove') { const q = u * 1.05; c.scale(q, q); c.fillStyle = '#b62a4c'; c.beginPath(); c.roundRect(-20, 18, 40, 34, 9); c.fill(); c.fillStyle = '#ff5f82'; c.beginPath(); c.roundRect(-30, -30, 56, 58, 26); c.fill(); c.beginPath(); c.ellipse(32, 2, 11, 20, .5, 0, 7); c.fill(); c.strokeStyle = '#ffffff70'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); for (let j = 0; j < 7; j++) c.lineTo(-22 + j * 7, -12 + i * 12 + (j % 2) * 5); c.stroke(); } }
  else if (tool === 'fan') { c.fillStyle = '#2f9fc4'; c.beginPath(); c.arc(0, 0, 28 * u, 0, 7); c.fill(); c.save(); c.rotate(t * 16); c.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { c.rotate(1.57); c.beginPath(); c.ellipse(12 * u, 0, 12 * u, 5 * u, .3, 0, 7); c.fill(); } c.restore(); c.strokeStyle = '#ffffff66'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 42 * u + Math.sin(t * 12) * 5, 0, 7); c.stroke(); }
  else if (tool === 'frost') { c.strokeStyle = '#aef0ff'; c.lineWidth = 5 * u; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 90 * u); c.stroke(); c.save(); c.rotate(t * 2); for (let i = 0; i < 6; i++) { c.rotate(1.047); c.strokeStyle = '#fff'; c.lineWidth = 3 * u; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -24 * u); c.stroke(); } c.restore(); }
  else if (tool === 'prismbeam') { const gr = c.createRadialGradient(0, 0, 4, 0, 0, 54 * u); gr.addColorStop(0, '#fff8a8bb'); gr.addColorStop(.5, '#80f0ff55'); gr.addColorStop(1, '#ffffff00'); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, 54 * u, 0, 7); c.fill(); c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(0, -18 * u); c.lineTo(16 * u, 14 * u); c.lineTo(-16 * u, 14 * u); c.closePath(); c.fill(); }
  else if (tool === 'comb') { c.fillStyle = '#c86aff'; c.beginPath(); c.roundRect(-34 * u, -10 * u, 68 * u, 12 * u, 5); c.fill(); for (let i = -28; i <= 28; i += 8) { c.fillRect(i * u - 1.5, 2 * u, 3, 18 * u); } c.strokeStyle = '#ffef7a99'; c.lineWidth = 2; c.beginPath(); c.arc(0, 4 * u, 38 * u + Math.sin(t * 14) * 4, 0, 7); c.stroke(); }
  else if (tool === 'straw') { c.rotate(.12); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#fff' : '#ff5f82'; c.fillRect(-5 * u, i * 17 * u - 10 * u, 10 * u, 17 * u); } }
  else if (tool === 'trumpet') { c.fillStyle = '#ffb02e'; c.beginPath(); c.moveTo(-26 * u, -16 * u); c.lineTo(26 * u, -16 * u); c.lineTo(8 * u, 30 * u); c.lineTo(-8 * u, 30 * u); c.closePath(); c.fill(); c.fillStyle = '#d47412'; c.fillRect(-6 * u, 30 * u, 12 * u, 50 * u); }
  else if (tool === 'loop') { for (const s of [-1, 1]) { c.strokeStyle = '#8a4a1a'; c.lineWidth = 10 * u; c.beginPath(); c.moveTo(s * r, 0); c.lineTo(s * r * 1.35, 150 * u); c.stroke(); c.strokeStyle = '#d98a3c'; c.lineWidth = 6 * u; c.stroke(); } c.strokeStyle = '#fff'; c.lineWidth = 3.5 * u; const p = new Path2D(); p.moveTo(-r, 0); p.quadraticCurveTo(0, 14 * u, r, 0); p.quadraticCurveTo(0, 90 * u + Math.sin(t * 3) * 6, -r, 0); c.fillStyle = '#ffffff20'; c.fill(p); c.stroke(p); }
  else if (!WIRE_TOOLS.has(tool)) {
    rod(120 * u, .28, '#ff8fc4', '#a83a78'); const p = new Path2D();
    if (tool === 'star') for (let i = 0; i < 11; i++) { const a = i * .6283, q = i % 2 ? r * .62 : r * 1.3; p.lineTo(Math.sin(a) * q, -Math.cos(a) * q); }
    else if (tool === 'triangle') for (let i = 0; i < 4; i++) { const a = i * 2.0944; p.lineTo(Math.sin(a) * r * 1.25, -Math.cos(a) * r * 1.25); }
    else if (tool === 'square') p.rect(-r, -r, r * 2, r * 2);
    else if (tool === 'diamond') { p.moveTo(0, -r * 1.4); p.lineTo(r, 0); p.lineTo(0, r * 1.4); p.lineTo(-r, 0); p.closePath(); }
    else if (tool === 'crown') { p.moveTo(-r * 1.2, r * .7); p.lineTo(-r * 1.2, -r * .6); p.lineTo(-r * .5, 0); p.lineTo(0, -r * .9); p.lineTo(r * .5, 0); p.lineTo(r * 1.2, -r * .6); p.lineTo(r * 1.2, r * .7); p.closePath(); }
    else if (tool === 'heart') { const q = r * 1.1; p.moveTo(0, q); p.bezierCurveTo(-q * 1.9, -q * .3, -q * .8, -q * 1.3, 0, -q * .45); p.bezierCurveTo(q * .8, -q * 1.3, q * 1.9, -q * .3, 0, q); }
    else if (tool === 'twin') for (const a of [-.9, .9]) { p.moveTo(a * r + r, 0); p.arc(a * r, 0, r * .85, 0, 7); }
    else if (tool === 'three') for (const [a, b] of [[0, -.4], [-1.1, .9], [1.1, .9]]) { p.moveTo(a * r + r, b * r); p.arc(a * r, b * r, r, 0, 7); }
    else if (tool === 'hex' || tool === 'daisy') { p.arc(0, 0, r * .7, 0, 7); const n = tool === 'hex' ? 6 : 5; for (let i = 0; i < n; i++) { const a = i / n * TAU; p.moveTo(Math.cos(a) * r * 1.3 + r * .6, Math.sin(a) * r * 1.3); p.arc(Math.cos(a) * r * 1.3, Math.sin(a) * r * 1.3, r * .6, 0, 7); } }
    else if (tool === 'caterpillar') for (let i = -2; i <= 2; i++) { p.moveTo(i * r * .9 + r * .55, 0); p.arc(i * r * .9, 0, r * .55, 0, 7); }
    else if (tool === 'mega') { p.arc(0, 0, r, 0, 7); for (let i = -1; i <= 1; i++) { p.moveTo(-r * .8, i * r * .45); p.lineTo(r * .8, i * r * .45); p.moveTo(i * r * .45, -r * .8); p.lineTo(i * r * .45, r * .8); } }
    else if (tool === 'spiral') for (let i = 0; i < 28; i++) { const a = i * .45, q = i / 28 * r * 1.3; i ? p.lineTo(Math.cos(a) * q, Math.sin(a) * q) : p.moveTo(0, 0); }
    else p.arc(0, 0, r, 0, 7);
    c.fillStyle = `rgba(${film(520 + Math.sin(t * 2) * 260)},.4)`; if (M.big > .3) c.fill(p); ring(p, '#ff8fc4', '#a83a78');
  }
  c.restore();
}

// ---------- the garden (3 sky lighting modes + winter/deep freeze!)
const stars = Array.from({ length: 70 }, () => [Math.random(), Math.random() * .65, rnd(.6, 1.9), rnd(0, 6)]), flowers = Array.from({ length: 26 }, (_, i) => [(i + Math.random() * .7) / 26, rnd(4, 34), pick(['#ff8fc4', '#ffd66b', '#fff', '#c79aff', '#ff9d6a']), rnd(.7, 1.2)]), snow = Array.from({ length: calm ? 0 : 75 }, () => [Math.random(), Math.random(), rnd(1, 3.4), rnd(0, 6)]);
let back = null;
const mixc = (a, b, k) => `rgb(${[1, 3, 5].map((i) => { const p = parseInt(a.slice(i, i + 2), 16), q = parseInt(b.slice(i, i + 2), 16); return Math.round(p + (q - p) * k); })})`;
const PAL = [
  ['#1b2f7a', '#5a4aa8', '#f08a8f', '#ffd08a'], // Sunset
  ['#070c26', '#101c4c', '#1e306e', '#2d4588'], // Night (bright interference!)
  ['#1e88e5', '#4fc3f7', '#a6e4ff', '#dff7ff'], // Sunny meadow
];
function garden(c, G) {
  const k = Math.min(1, cold), key = `${W}x${H}x${Math.round(k * 20)}x${skyMode}`;
  if (back?.key !== key) {
    back ??= { cv: h('canvas') }; const d = Math.min(2, devicePixelRatio || 1); back.key = key; back.cv.width = W * d; back.cv.height = H * d; const x = back.cv.getContext('2d'); x.scale(d, d);
    const P = PAL[skyMode], g = x.createLinearGradient(0, 0, 0, G);
    g.addColorStop(0, mixc(P[0], '#0c1c46', k)); g.addColorStop(.5, mixc(P[1], '#234a86', k)); g.addColorStop(.82, mixc(P[2], '#6f9fc8', k)); g.addColorStop(1, mixc(P[3], '#c3e2f0', k));
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const sx = W * .78, sy = skyMode === 2 ? H * .2 : G - 60, s = x.createRadialGradient(sx, sy, 10, sx, sy, 260); s.addColorStop(0, k > .5 || skyMode === 1 ? '#ffffff60' : '#fff2b8d0'); s.addColorStop(1, '#fff2b800'); x.fillStyle = s; x.fillRect(0, 0, W, H);
    x.fillStyle = skyMode === 1 ? '#fff6d8' : mixc('#fff0b0', '#eef8ff', k); x.beginPath(); x.arc(sx, sy, skyMode === 1 ? 30 : 40, 0, 7); x.fill();
    const hill = (y, a, f, p, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W + 12; i += 12) x.lineTo(i, y + Math.sin(i * f + p) * a + Math.sin(i * f * 2.3 + p) * a * .3); x.lineTo(W, H); x.fill(); };
    hill(G - 74, 26, .006, 1, mixc(skyMode === 1 ? '#263062' : '#6a5fa8', '#8fb4d6', k)); hill(G - 40, 18, .009, 3, mixc(skyMode === 1 ? '#1a4254' : '#3f7f8a', '#b8d6ea', k));
    const tree = (tx, ty, z) => { x.fillStyle = mixc('#4a3a5a', '#5a6a8a', k); x.fillRect(tx - 4 * z, ty - 24 * z, 8 * z, 30 * z); x.fillStyle = mixc(skyMode === 1 ? '#1b4a58' : '#2f6f7a', '#dff1fb', k); for (const [a, b, r] of [[0, -58, 26], [-20, -38, 21], [20, -38, 21]]) { x.beginPath(); x.arc(tx + a * z, ty + b * z, r * z, 0, 7); x.fill(); } };
    tree(W * .1, G - 22, 1.2); tree(W * .19, G - 14, .8); tree(W * .94, G - 14, 1.35);
    const fw = 26; for (let i = 0; i < W; i += fw) { x.fillStyle = mixc(skyMode === 1 ? '#9eb2cc' : '#fff3dc', '#dcecf8', k); x.beginPath(); x.moveTo(i + 3, G + 2); x.lineTo(i + 3, G - 28); x.lineTo(i + fw / 2, G - 38); x.lineTo(i + fw - 3, G - 28); x.lineTo(i + fw - 3, G + 2); x.fill(); if (k > .4) { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(i + fw / 2, G - 34, 9, 5, 0, 0, 7); x.fill(); } }
    x.fillStyle = mixc('#e8d0ac', '#b8cfe2', k); x.fillRect(0, G - 20, W, 6);
    const L = x.createLinearGradient(0, G, 0, H); L.addColorStop(0, mixc(skyMode === 1 ? '#2c7252' : '#5cc26a', '#f4fbff', k)); L.addColorStop(1, mixc('#1f6f5a', '#9cc6e2', k)); x.fillStyle = L; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W + 12; i += 12) x.lineTo(i, G + Math.sin(i * .012) * 5); x.lineTo(W, H); x.fill();
  }
  c.drawImage(back.cv, 0, 0, W, H);
  if (skyMode !== 2) for (const [x, y, r, p] of stars) { const Y = y * G, a = (.35 + .45 * Math.sin(t * 1.6 + p)) * (skyMode === 1 ? 1 : (1 - Y / G * 1.3)); if (a > 0) { c.fillStyle = `rgba(255,255,255,${a})`; c.beginPath(); c.arc(x * W, Y, r, 0, 7); c.fill(); } }
  if (cold < .5) for (const [x, y, col, s] of flowers) { const X = x * W, Y = G + y + 8, b = Math.sin(t * 1.4 + x * 20) * 3 + (wind === 3 ? 0 : wind) * (6 + gust * 6); c.strokeStyle = '#2f8a4a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo(X, Y - 10 * s, X + b, Y - 17 * s); c.stroke(); c.fillStyle = col; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(X + b + Math.cos(i * 1.257) * 4.4 * s, Y - 19 * s + Math.sin(i * 1.257) * 4.4 * s, 3.4 * s, 0, 7); c.fill(); } c.fillStyle = '#ffb02e'; c.beginPath(); c.arc(X + b, Y - 19 * s, 2.6 * s, 0, 7); c.fill(); }
}

function draw(c, w, hh, dt) {
  W = w; H = hh; u = clamp(Math.min(w, hh * .85) / 620, .62, 1.15); tick++; step(dt); const G = ground(); garden(c, G);
  if (wind && !calm) {
    c.strokeStyle = '#ffffff38'; c.lineWidth = 3; c.lineCap = 'round';
    if (wind === 3) for (let i = 0; i < 6; i++) { const x = W * (.12 + i * .15) + Math.sin(t * 2 + i) * 14, y = G - ((t * 180 + i * 110) % (G - 40)); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 35, x, y - 70); c.stroke(); }
    else for (let i = 0; i < 5; i++) { const x = ((t * 260 * (1 + i * .13) + i * 390) % (W + 300)) - 200, y = 110 + i * (G - 200) / 5 + Math.sin(t + i) * 14; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 60, y - 14, x + 90, y + 12, x + 140, y); c.arc(x + 140, y - 11, 11, 1.57, -2.2, true); c.stroke(); }
  }
  drawDog(c, G); if (wire) drawWire(c); if (wand && !['finger', 'glove', 'fan', 'frost', 'prismbeam', 'comb'].includes(tool)) drawWand(c);
  for (const b of all) if (!b.up && b.frost > .5 && b.y + b.r > G) { c.fillStyle = '#4a7aa84d'; c.beginPath(); c.ellipse(b.x, G + 19, b.r * .7, 5, 0, 0, 7); c.fill(); }
  for (const b of all) if (!b.up) drawBubble(c, b);
  if (wand && ['finger', 'glove', 'fan', 'frost', 'prismbeam', 'comb'].includes(tool)) drawWand(c);
  for (const p of pops) { p.k += dt * 5; c.strokeStyle = `rgba(255,255,255,${Math.max(0, .7 - p.k * .7)})`; c.lineWidth = 2; c.setLineDash([5, 9]); c.beginPath(); c.arc(p.x, p.y, p.r * (1 + p.k * .16), 0, 7); c.stroke(); c.setLineDash([]); } pops = pops.filter((p) => p.k < 1);
  for (const d of drops) { d.l -= dt; d.vy += 420 * dt; d.x += d.vx * dt; d.y += d.vy * dt; c.globalAlpha = clamp(d.l * 2, 0, 1); c.fillStyle = d.c; c.beginPath(); c.arc(d.x, d.y, d.r, 0, 7); c.fill(); } c.globalAlpha = 1; drops = drops.filter((d) => d.l > 0).slice(-240);
  if (cold > .1) { c.fillStyle = `rgba(255,255,255,${Math.min(1, cold) * .85})`; for (const s of snow) { s[1] += dt * (.03 + s[2] * .018) * (winter === 2 ? 1.8 : 1); s[0] += dt * ((wind === 3 ? 0 : wind) * .16 + Math.sin(t + s[3]) * .01); if (s[1] > 1) s[1] = -.02; if (s[0] > 1.02) s[0] = -.02; c.beginPath(); c.arc(s[0] * W, s[1] * H, s[2], 0, 7); c.fill(); } }
  fx.draw(c, dt);
  if (!all.length && !wand && !wire && tool !== 'finger') { const x = W / 2, y = H * .45 + Math.sin(t * 2.4) * 8; c.fillStyle = '#ffffffe0'; c.font = '400 24px "Bagel Fat One"'; c.textAlign = 'center'; c.fillText(M.big < .3 ? 'This mix has no soap in it' : 'Press and hold to blow', x, y); }
}

// ---------- hands
const main = $('#main'), view = h('div', { class: 'full' }), kit = h('div', { class: 'kit' }); main.append(view); S = stage(view, draw);
const under = (x, y, f = () => true) => { let best = null; for (const b of all) if (f(b) && Math.hypot(b.x - x, b.y - y) < b.r + (b.r < 22 ? 12 : 2) && (!best || b.r < best.r)) best = b; return best; };
const poke = (x, y) => { const b = under(x, y, (q) => q !== wand?.b); if (b) { if (b.frost > .7) did('tinkle'); pop(b); if (++swoop >= 8) did('swoop'); } else if (wire?.s && Math.hypot(x - wire.x, y - wire.y) < wire.s * 92 * u) { wire.s = 0; sfx('bubble', { rate: .7 }); fx.burst(wire.x, wire.y, { n: 16, shapes: ['dot'], colours: ['#fff', '#bfe6ff'], size: 3 }); } };
drag(S.canvas, {
  down(x, y) { swoop = 0; wand = { x, y, vx: 0, vy: 0, b: null, at: performance.now() }; if (tool === 'finger') poke(x, y); else if (tool === 'straw') { wand.into = under(x, y, (b) => b.frost < .1 && b.r > 16 && !b.down); if (wand.into) { wand.into.wob[2] += .05; sfx('squish', { vol: .4 }); } } else if (!['fan', 'frost', 'prismbeam', 'comb', 'glove'].includes(tool)) { const ice = under(x, y, (b) => b.frost > .7); if (ice) { pop(ice); did('tinkle'); } } if (M.big < .3 && !['finger', 'glove', 'fan', 'frost', 'prismbeam', 'comb'].includes(tool)) toast(M.fizz ? 'Fizz! Add soap to trap that carbon dioxide!' : 'It just drips. This mix needs soap.'); },
  move(x, y) { if (!wand) return; const now = performance.now(), dt = Math.max(4, now - wand.at) / 1000; wand.vx += ((x - wand.x) / dt - wand.vx) * .5; wand.vy += ((y - wand.y) / dt - wand.vy) * .5; const n = Math.ceil(Math.hypot(x - wand.x, y - wand.y) / 14); if (tool === 'finger') for (let i = 1; i <= n; i++) poke(wand.x + (x - wand.x) * i / n, wand.y + (y - wand.y) * i / n); wand.x = x; wand.y = y; wand.at = now; },
  up() { const w = wand; if (w?.b) { if (tool === 'straw') { w.b.wob[2] = .06; sfx('pop', { vol: .4 }); } else { for (const q of w.b.links) if (q.grow) { q.free = true; q.grow = null; } letGo(w.b); } } wand = null; },
});

const wandIcon = (d) => `<svg viewBox="0 0 48 48"><path d="M27 27l13 16" stroke="#ffb02e" stroke-width="5" stroke-linecap="round"/><g fill="#bfeaff80" stroke="#ff8fc4" stroke-width="4" stroke-linejoin="round">${d}</g></svg>`;
// 27 tools (21 wands + 6 gadgets — exact 3x of 9!)
export const TOOLS = {
  round: ['Round', wandIcon('<circle cx="19" cy="18" r="12"/>')],
  star: ['Star', wandIcon('<path d="M19 3l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z"/>')],
  heart: ['Heart', wandIcon('<path d="M20 33C-4 18 8 2 20 12 32 2 44 18 20 33z"/>')],
  triangle: ['Triangle', wandIcon('<path d="M19 4l13 24H6z"/>')],
  square: ['Square', wandIcon('<rect x="7" y="6" width="24" height="24" rx="2"/>')],
  diamond: ['Diamond', wandIcon('<path d="M19 2l11 16-11 16L8 18z"/>')],
  crown: ['Crown', wandIcon('<path d="M6 27V11l7 7 6-11 6 11 7-7v16z"/>')],
  twin: ['Twin', wandIcon('<circle cx="12" cy="18" r="8"/><circle cx="26" cy="18" r="8"/>')],
  three: ['Three', wandIcon('<circle cx="19" cy="11" r="7.5"/><circle cx="11" cy="25" r="7.5"/><circle cx="27" cy="25" r="7.5"/>')],
  hex: ['Hive', wandIcon('<circle cx="19" cy="18" r="5"/><circle cx="19" cy="8" r="4.5"/><circle cx="28" cy="13" r="4.5"/><circle cx="28" cy="23" r="4.5"/><circle cx="19" cy="28" r="4.5"/><circle cx="10" cy="23" r="4.5"/><circle cx="10" cy="13" r="4.5"/>')],
  daisy: ['Flower', wandIcon('<circle cx="19" cy="18" r="5.5"/><circle cx="19" cy="8" r="5"/><circle cx="29" cy="15" r="5"/><circle cx="25" cy="27" r="5"/><circle cx="13" cy="27" r="5"/><circle cx="9" cy="15" r="5"/>')],
  caterpillar: ['Chain', wandIcon('<circle cx="7" cy="18" r="4.5"/><circle cx="15" cy="18" r="4.5"/><circle cx="23" cy="18" r="4.5"/><circle cx="31" cy="18" r="4.5"/>')],
  loop: ['Big loop', '<svg viewBox="0 0 48 48"><path d="M8 6l-3 38M40 6l3 38" stroke="#d98a3c" stroke-width="5" stroke-linecap="round"/><path d="M8 7q16 8 32 0-4 28-16 28T8 7z" fill="#bfeaff80" stroke="#fff" stroke-width="3"/></svg>'],
  mega: ['Mega net', wandIcon('<circle cx="19" cy="18" r="13"/><path d="M8 18h22M19 7v22" stroke-width="2"/>')],
  trumpet: ['Trumpet', '<svg viewBox="0 0 48 48"><path d="M6 10h24l-8 20H14z" fill="#ffb02e" stroke="#b5640a" stroke-width="3"/><rect x="15" y="30" width="6" height="14" rx="2" fill="#d98a3c"/><circle cx="36" cy="14" r="6" fill="#bfeaff90" stroke="#fff" stroke-width="2"/><circle cx="42" cy="24" r="4" fill="#bfeaff90" stroke="#fff" stroke-width="2"/></svg>'],
  spiral: ['Spiral', wandIcon('<path d="M19 18a3 3 0 1 1 3-3 7 7 0 1 1-7-7 11 11 0 1 1 11 11" fill="none"/>')],
  micro: ['Micro', wandIcon('<circle cx="19" cy="18" r="6"/>')],
  straw: ['Straw', '<svg viewBox="0 0 48 48"><path d="M34 44L22 6" stroke="#ff5f82" stroke-width="8"/><path d="M34 44L22 6" stroke="#fff" stroke-width="8" stroke-dasharray="6 7"/><circle cx="12" cy="13" r="8" fill="#bfeaff90" stroke="#fff" stroke-width="2"/></svg>'],
  cube: ['Cube', '<svg viewBox="0 0 48 48"><g fill="none" stroke="#ffb02e" stroke-width="3.5" stroke-linejoin="round"><path d="M6 15h26v27H6zM16 6h26v27H16zM6 15L16 6M32 15l10-9M32 42l10-9M6 42l10-9"/></g><rect x="17" y="17" width="14" height="14" rx="4" fill="#ff9ee0" stroke="#fff" stroke-width="2"/></svg>'],
  tetra: ['Pyramid', '<svg viewBox="0 0 48 48"><g fill="none" stroke="#ffb02e" stroke-width="3.5" stroke-linejoin="round"><path d="M24 5L6 39h36zM24 5l4 24L6 39M28 29l14 10"/></g><path d="M24 16l-8 16h16z" fill="#8ff0ff90" stroke="#fff" stroke-width="2"/></svg>'],
  prism: ['Prism', '<svg viewBox="0 0 48 48"><g fill="none" stroke="#ffb02e" stroke-width="3.5" stroke-linejoin="round"><path d="M12 10l12 28H4zM28 6l12 28H20zM12 10l16-4M24 38l16-4M4 38l16-4"/></g><path d="M20 17l7 15H13z" fill="#ffcf7890" stroke="#fff" stroke-width="2"/></svg>'],
  glove: ['Glove', '<svg viewBox="0 0 48 48"><path d="M10 34V18a11 11 0 0 1 22 0l3-3q6-3 7 3-1 8-9 15v2z" fill="#ff5f82"/><rect x="10" y="34" width="23" height="10" rx="4" fill="#b62a4c"/><path d="M14 20l4 4 4-4 4 4 4-4" stroke="#fff9" stroke-width="2.5" fill="none"/></svg>'],
  finger: ['Pop', '<svg viewBox="0 0 48 48"><path d="M18 44q-8-10-10-15 3-4 8 1V9q0-5 4-5t4 5v14q12 0 14 6 1 8-4 15z" fill="#ffd8b8" stroke="#b3714a" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 6l4-4M36 13h6M30 3V0" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>'],
  fan: ['Fan', '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="#2f9fc4" stroke="#fff" stroke-width="3"/><path d="M24 24l-4-12 8 0zM24 24l12-4 0 8zM24 24l4 12-8 0zM24 24l-12 4 0-8z" fill="#fff"/></svg>'],
  frost: ['Frost', '<svg viewBox="0 0 48 48"><path d="M24 24v20" stroke="#aef0ff" stroke-width="5" stroke-linecap="round"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M24 6v26M12 12l24 14M36 12L12 26"/></g></svg>'],
  prismbeam: ['Measure', '<svg viewBox="0 0 48 48"><path d="M24 7L8 39h32z" fill="#ffd23a" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M28 22l16-6M30 26l16 0M28 30l16 6" stroke="#ff8ad0" stroke-width="3" stroke-linecap="round"/></svg>'],
  comb: ['Static', '<svg viewBox="0 0 48 48"><rect x="6" y="12" width="36" height="9" rx="4" fill="#c86aff"/><path d="M10 21v14M16 21v14M22 21v14M28 21v14M34 21v14M38 21v14" stroke="#c86aff" stroke-width="3" stroke-linecap="round"/><path d="M24 4l-3 6h6l-3 6" stroke="#ffd23a" stroke-width="2.5" fill="none"/></svg>'],
};

const set = (id) => { tool = id; if (!WIRE_TOOLS.has(id)) wire = null; else wire = { kind: id, x: W / 2, y: H * .4, s: 0, nm: 900, a: .5 }; sfx('pop', { vol: .5 }); [...kit.children].forEach((b) => b.dataset.t && b.setAttribute('aria-pressed', String(b.dataset.t === id))); };
const windy = h('button', { class: 'tool wx', type: 'button', onclick: () => { wind = (wind + 1) % 4; windy.dataset.on = wind; $('b', windy).textContent = ['Wind', 'Breezy', 'Blowy', 'Updraft'][wind]; if (wind) sfx('whoosh', { vol: .6 }); }, svg: '<svg viewBox="0 0 48 48"><path d="M4 18h24q8 0 8-6t-6-6-6 5M4 28h34q7 0 7 6t-6 6-6-5M4 38h16" fill="none" stroke="#2f7fc4" stroke-width="4.5" stroke-linecap="round"/></svg>' }, h('b', 'Wind'));
const wintry = h('button', { class: 'tool wx', type: 'button', onclick: () => { winter = (winter + 1) % 3; wintry.dataset.on = winter; $('b', wintry).textContent = ['Winter', 'Frosty', 'Deep Ice'][winter]; if (winter === 2) did('deepfreeze'); sfx(winter ? 'twinkle' : 'bird'); }, svg: '<svg viewBox="0 0 48 48"><g stroke="#2f9fd8" stroke-width="4" stroke-linecap="round"><path d="M24 5v38M7.5 14.5l33 19M40.5 14.5l-33 19M18 8l6 6 6-6M18 40l6-6 6 6"/></g></svg>' }, h('b', 'Winter'));
const skyBtn = h('button', { class: 'tool wx', type: 'button', onclick: () => { skyMode = (skyMode + 1) % 3; skyBtn.dataset.on = skyMode; $('b', skyBtn).textContent = ['Sunset', 'Night', 'Sunny'][skyMode]; if (skyMode === 1) did('nightsky'); if (skyMode === 2) did('sunnyday'); sfx('chime', { vol: .4 }); }, svg: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="11" fill="#ffb02e"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4" stroke="#ffb02e" stroke-width="3.5" stroke-linecap="round"/></svg>' }, h('b', 'Sunset'));
const mixer = h('button', { class: 'tool wx', type: 'button', onclick: stir, svg: '<svg viewBox="0 0 48 48"><path d="M5 22h38q0 20-19 20T5 22z" fill="#ff5f82"/><ellipse cx="24" cy="22" rx="19" ry="6" fill="#bfeaff"/><path d="M26 24L36 4" stroke="#c98a4b" stroke-width="5" stroke-linecap="round"/><circle cx="15" cy="18" r="5" fill="#fff"/><circle cx="22" cy="14" r="4" fill="#fff"/></svg>' }, h('b', 'Mix'));
kit.append(mixer, windy, wintry, skyBtn, ...Object.entries(TOOLS).map(([id, [n, s]]) => h('button', { class: 'tool', type: 'button', 'data-t': id, 'aria-pressed': String(id === tool), onclick: () => set(id), svg: s }, n)));

// ---------- mixing (10 ingredients, 33 recipes!)
function stir() {
  let m = { ...mix }; const bowl = h('div', { class: 'bowl' }), row = h('div', { class: 'stuff' }), v = h('div', { class: 'verdict', role: 'status' });
  const show = () => {
    const r = mixIs(m), n = Object.values(m).reduce((a, b) => a + b, 0); let blobs = ''; const seen = Object.entries(m).flatMap(([k, q]) => Array(q).fill(STUFF[k][1]));
    seen.forEach((c, i) => { const x = 105 + (i * 47 % 150), y = 84 + (i * 23 % 24); blobs += `<ellipse cx="${x}" cy="${y}" rx="26" ry="8" fill="${c}" opacity=".7"/>`; });
    const froth = Array.from({ length: r.big < .3 && !r.fizz ? 0 : 7 + n * 2 }, (_, i) => `<circle cx="${78 + i * 197 / (6 + n * 2)}" cy="${68 - (i * 7 % 13)}" r="${6 + (i * 5 % 9)}" fill="#ffffffd0" stroke="#bfeaff" stroke-width="1.5"/>`).join('');
    bowl.innerHTML = `<svg viewBox="0 0 360 150"><ellipse cx="180" cy="142" rx="110" ry="8" fill="#12305a30"/><path d="M58 70h244q-4 72-122 72T58 70z" fill="#ff5f82"/><path d="M76 90q12 34 60 42" stroke="#fff8" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="180" cy="72" rx="122" ry="22" fill="#e0406a"/><ellipse cx="180" cy="74" rx="112" ry="17" fill="${r.tint || '#a8e4fa'}"/><clipPath id="in"><ellipse cx="180" cy="74" rx="112" ry="17"/></clipPath><g clip-path="url(#in)" transform="translate(0 -18)">${blobs}</g>${froth}<path d="M220 84L282 8" stroke="#a5713e" stroke-width="12" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="-6 220 84;7 220 84;-6 220 84" dur="1.6s" repeatCount="${calm ? 0 : 'indefinite'}"/></path></svg>`;
    v.replaceChildren(h('b', book.has(r.id) ? r.name : 'A mystery mix'), book.has(r.id) ? r.about : 'Nobody has tried this one yet. Use it and see.');
    row.replaceChildren(...Object.entries(STUFF).map(([k, [name, c]]) => h('button', { type: 'button', onclick: () => { m[k] = ((m[k] ?? 0) + 1) % 4; sfx(m[k] ? 'squish' : 'undo', { vol: .6 }); show(); }, 'aria-label': `${name}, ${m[k] ?? 0} of 3`, svg: ['sugar', 'salt', 'gum', 'starch', 'soda'].includes(k) ? `<svg viewBox="0 0 40 44"><path d="M8 14h24l4 28H4z" fill="${c}" stroke="#12305a" stroke-width="2.5"/><path d="M8 14q12-14 24 0" fill="none" stroke="#12305a" stroke-width="2.5"/><rect x="10" y="22" width="20" height="11" rx="3" fill="#ff5f82"/></svg>` : `<svg viewBox="0 0 40 44"><path d="M10 18q0-6 5-7V6h10v5q5 1 5 7v24H10z" fill="${c}" stroke="#12305a" stroke-width="2.5"/><rect x="14" y="2" width="12" height="6" rx="2" fill="#ff5f82"/><rect x="13" y="24" width="14" height="10" rx="3" fill="#fff"/></svg>` }, name, h('i', [1, 2, 3].map((q) => h('b', { class: q <= (m[k] ?? 0) ? 'on' : '' }))))));
  }; show();
  const d = modal('Mix it up (10 ingredients, 33 recipes)', bowl, row, v, h('div', { class: 'row' }, button('Use this mix', () => {
    const was = JSON.stringify(mix) !== JSON.stringify(m); mix = m; M = mixIs(m); save.set('mix', mix);
    if (!book.has(M.id)) { book.add(M.id); save.set('book', [...book]); toast(`${M.name}! ${M.about} That is ${book.size} of ${MIXES.length} mixes.`, 7000); sfx('unlock'); }
    if (was) did('mix');
    if (M.id === 'supergiant') did('supergiant_m');
    if (['co2', 'fizzcandy', 'fizzgiant'].includes(M.id)) did('co2_m');
    if (['rainbowdye', 'prismgold', 'dyegloop'].includes(M.id)) did('dye_m');
    if (['honeybee', 'goldbouncer', 'toffee', 'honeycomb', 'saltyhoney', 'grandlab'].includes(M.id)) did('honey_m');
    if (M.id === 'volcano') did('volcano_m');
    if (M.id === 'grandlab') did('alchemist_m');
    if (book.size >= 11) did('book');
    if (book.size >= 20) did('mix20');
    if (book.size >= MIXES.length) did('allmixes');
    d.close();
  }), button('My mixes', () => modal(`Mixes found: ${book.size} of ${MIXES.length}`, h('ul', { class: 'list' }, MIXES.map((id) => { const got = known(id); return h('li', { class: got ? 'yes' : '', svg: star(!!got) }, got ? got.name : '???', h('small', got ? got.about : HINT[id])); }))), { class: 'btn soft' })), h('p', { style: 'margin:12px 0 0' }, 'Bubble mix is for blowing, not for drinking.'));
}
const known = (id) => book.has(id) && mixIs(EX[id]);

// ---------- photos
const shot = h('button', { class: 'btn round shot', type: 'button', 'aria-label': 'Take a photo and keep it', title: 'Take a photo and keep it', svg: '<svg viewBox="0 0 64 64"><path d="M6 20h12l5-9h18l5 9h12v34H6z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><circle cx="32" cy="36" r="10" fill="none" stroke="currentColor" stroke-width="5"/></svg>', onclick: async () => {
  sfx('camera'); const q = h('canvas', { width: 240, height: 180 }), x = q.getContext('2d'), k = S.canvas.width / W, hh = Math.min(H, W * .75), ww = hh / .75; x.drawImage(S.canvas, (W - ww) / 2 * k, Math.max(0, ground() - hh + 40) * k, ww * k, hh * k, 0, 0, 240, 180); const list = [...all], at = new Map(list.map((b, i) => [b, i])), data = { mix, winter, u, w: W, h: H, bubbles: list.map((b) => [b.x / W, b.y / H, b.r / u, b.nm, b.frost, b.up ? at.get(b.up) : -1, [...b.links].map((l) => at.get(l)).filter((i) => i >= 0)].map((v) => (typeof v === 'number' ? Math.round(v * 1000) / 1000 : v))) };
  const thumb = q.toDataURL('image/webp', .85), r = await keep('bubblephoto', { data, thumb, ...made }); if (r) made = r; } });
function restore(m) { const d = m.data; mix = d.mix; M = mixIs(mix); winter = d.winter; cold = winter; wintry.dataset.on = winter; $('b', wintry).textContent = ['Winter', 'Frosty', 'Deep Ice'][winter] ?? 'Winter'; all = []; const list = d.bubbles.map(([x, y, r, nm, frost]) => born(x * W, y * H, r * u, { nm: Math.max(nm, 500), frost, free: true })); d.bubbles.forEach((b, i) => { if (b[5] >= 0 && list[b[5]]) { list[i].up = list[b[5]]; list[b[5]].down = list[i]; } for (const j of b[6]) if (list[j]) list[i].links.add(list[j]); }); made = { id: m.mine === false ? null : m.id, title: m.title, shared: m.shared }; }
view.append(goal, shot, kit); showGoal(); if (!book.size) book.add('sink');
const saved = /^#open\/(\d+)/.exec(location.hash); if (saved) await api(`made/${saved[1]}`).then(restore, () => {});
if (!saved) for (const [x, y, r] of [[.3, .4, 46], [.66, .3, 64], [.52, .5, 26]]) { const b = born(x * innerWidth, y * innerHeight, r * (innerWidth < 600 ? .66 : 1), { free: true, nm: rnd(700, 950) }); b.wob = [0, 0, .1, .04, 0, 0]; }
