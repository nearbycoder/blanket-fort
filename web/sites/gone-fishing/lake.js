// What goes on under the boat. Widths and depths are in the same units as the picture; d is how deep.
import { FISH, ODD, matchWish } from './fish.js';
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const size = (cm) => 22 + Math.sqrt(cm) * 11.500;
export function start(place, W, H, { easy = true, met = [], bait = 'worm', wish = '' } = {}) {
  const g = { place, W, H, easy, met: new Set(met), bait, wish, t: 0, fish: [], hook: null, state: 'idle', fan: null, news: [], odd: [], rodX: 0, tension: 0, reel: false, line: 0, wait: 0, got: null, calmT: 0, tries: 0 };
  for (let i = 0; i < 8; i++) g.fish.push(spawn(g, true));
  for (let i = 0; i < 2; i++) dropOdd(g, i);
  return g;
}
function dropOdd(g, i) {
  const L = ODD.filter((o) => (!o.in || o.in.split(' ').includes(g.place)) && !g.odd.some((q) => q.o === o));
  if (!L.length) return;
  const w = L.map((o) => (g.met.has(o.id) ? 1 : 3.2) * (matchWish(g.wish, o) ? 2.4 : 1));
  let r = Math.random() * w.reduce((a, b) => a + b, 0), k = 0;
  while ((r -= w[k]) > 0 && k < L.length - 1) k++;
  const o = L[k] ?? L[0], side = i ? .82 : .52;
  g.odd.push({ o, x: g.W * (side + rnd(-.09, .09)), d: g.H - 16 });
}
export function spawn(g, inside) {
  const L = FISH.filter((f) => f.in.split(' ').includes(g.place));
  const w = L.map((f) => [1, .45, .26][f.rare ?? 0] * (g.met.has(f.id) ? 1 : 2.200) * (matchWish(g.wish, f) ? 1.600 : 1) * (g.fish.some((q) => q.f === f) ? .3 : 1));
  let r = Math.random() * w.reduce((a, b) => a + b, 0), i = 0;
  while ((r -= w[i]) > 0 && i < L.length - 1) i++;
  const f = L[i], cm = Math.round(rnd(...f.cm)), dir = Math.random() < .5 ? 1 : -1, len = size(cm);
  return { f, cm, len, dir, x: inside ? rnd(.1, .95) * g.W : dir > 0 ? -len : g.W + len, d: 0, home: 0, v: rnd(16, 34) + (f.deep < .4 ? 14 : 0), s: 'roam', t: rnd(0, 9), shy: 0, a: 0, k: Math.random() * 9, fresh: true };
}
const band = (g, q) => clamp(q.f.deep * g.H + Math.sin(q.k) * g.H * .07, 34 + q.len * (q.f.look.s === 'seahorse' ? .35 : .2), g.H - 14 - q.len * (q.f.look.s === 'flat' || q.f.look.s === 'ray' ? .06 : q.f.look.s === 'seahorse' ? .42 : q.f.look.h * .5));
export const likes = (g, q) => q.f.bait.split(' ').includes(g.bait);
// Tap the water: cast there, or strike, or start again somewhere else.
export function tap(g, x, d) {
  if (g.state === 'bite') { g.state = 'on'; g.fan.s = 'on'; g.tension = 0; g.line = Math.hypot(g.fan.x - g.rodX, g.fan.d); g.full = g.line; g.dart = 1.400; g.burst = 0; g.news.push(['hooked', g.fan]); return; }
  if (g.state === 'on' || g.state === 'caught' || g.state === 'fly') return;
  if (g.state === 'nibble') { if (g.easy) { g.news.push(['patience']); return; } g.fan.s = 'roam'; g.fan.shy = 5; g.fan = null; g.state = 'wait'; g.news.push(['early']); return; }
  if (g.fan) { g.fan.s = 'roam'; g.fan = null; }
  g.from = g.hook ? { ...g.hook } : { x: g.rodX, d: -70 }; g.hook = { x: g.rodX, d: -70 }; g.to = { x: clamp(x, 20, g.W - 20), d: clamp(d, 24, g.H - 14) }; g.state = 'fly'; g.fly = 0; g.news.push(['cast']);
}
export function back(g) {
  const q = g.got; g.state = 'idle'; g.hook = null; g.got = null;
  if (q?.f) { q.s = 'away'; q.x = g.rodX + 40; q.d = 30; q.dir = 1; q.v = 120; q.shy = 99; }
  if (q?.o) dropOdd(g, Math.random() < .5 ? 0 : 1);
  g.fan = null;
}
export function tick(g, dt) {
  g.t += dt; g.news.length = 0; const h = g.hook;
  if (g.state === 'fly') {
    g.fly += dt; const k = Math.min(1, g.fly / .62), sink = Math.max(0, g.fly - .62) * 260; h.x = g.rodX + (g.to.x - g.rodX) * k;
    if (k < 1) h.d = -70 + 70 * k - Math.sin(k * Math.PI) * 130;
    else {
      if (!g.wet) { g.wet = true; g.news.push(['plop', h.x]); }
      h.d = Math.min(g.to.d, sink);
      if (h.d >= g.to.d) {
        g.wet = false; g.state = 'wait'; g.wait = 0;
        const o = g.odd.find((q) => Math.hypot(q.x - h.x, q.d - h.d) < 44);
        if (o) { g.fan = { o: o.o, x: o.x, d: o.d, len: 60, cm: 0 }; g.odd = g.odd.filter((q) => q !== o); g.state = 'on'; g.line = Math.hypot(o.x - g.rodX, o.d); g.full = g.line; g.dart = 99; g.burst = 0; g.tension = 0; g.news.push(['snag', o]); }
      }
    }
  }
  if (g.state === 'wait') {
    g.wait += dt;
    if (!g.fan) {
      let b = null, bd = 1e9;
      for (const q of g.fish) { if (q.s !== 'roam' || q.shy > 0) continue; const D = Math.hypot(q.x - h.x, (q.d - h.d) * 1.500), R = 90 + g.wait * (likes(g, q) ? 42 : g.easy ? 20 : 9); if (D < R && D < bd) { bd = D; b = q; } }
      if (b && g.wait > .8) { g.fan = b; b.s = 'come'; g.news.push(['look', b]); }
    }
  }
  for (let i = g.fish.length - 1; i >= 0; i--) {
    const q = g.fish[i]; q.t += dt; q.k += dt * .3; q.shy = Math.max(0, q.shy - dt);
    if (q.s === 'roam' || q.s === 'away') {
      q.x += q.dir * q.v * dt;
      if (q.s === 'away') q.v = Math.max(30, q.v - 30 * dt);
      q.d += ((q.s === 'away' && q.d < 40 ? 90 : band(g, q)) - q.d) * Math.min(1, dt * .8);
      if (q.fresh) { q.d = band(g, q); q.fresh = false; }
      if (q.x < q.len * .4 && q.dir < 0 && q.s === 'roam') q.dir = 1;
      else if (q.x > g.W - q.len * .4 && q.dir > 0 && q.s === 'roam') q.dir = -1;
      if (q.s === 'away' && (q.x > g.W + q.len || q.x < -q.len)) { g.fish.splice(i, 1); g.fish.push(spawn(g, false)); }
    }
  }
  const q = g.fan;
  if (q && q.f && (q.s === 'come' || q.s === 'sniff')) {
    const off = q.len * .5, side = q.x > h.x ? 1 : -1, tx = h.x + side * off, dx = tx - q.x, dy = h.d - q.d, D = Math.hypot(dx, dy); q.dir = -side;
    if (q.s === 'come') {
      const v = 62 + (likes(g, q) ? 26 : 0); q.x += dx / (D || 1) * Math.min(v * dt, D); q.d += dy / (D || 1) * Math.min(v * dt, D);
      if (D < 5) { q.s = 'sniff'; q.nib = 1 + Math.floor(Math.random() * 3); q.next = rnd(.6, 1.200); if (!likes(g, q) && !g.easy) q.no = true; }
    } else {
      q.x = tx + Math.sin(q.t * 3) * 2; q.next -= dt;
      if (g.state === 'bite') {
        g.win -= dt; q.x -= side * 2;
        if (g.win <= 0) { q.s = 'roam'; q.shy = 3; q.dir = side; g.fan = null; g.state = 'wait'; g.wait = 0; g.news.push(['missed', q]); }
      } else if (q.next <= 0) {
        if (q.no) { q.no = false; q.s = 'roam'; q.shy = 12; g.fan = null; g.state = 'wait'; g.news.push(['nope', q]); }
        else if (q.nib-- > 0) { g.state = 'nibble'; q.next = rnd(.65, 1.300); g.news.push(['nibble', q]); }
        else { g.state = 'bite'; g.win = g.easy ? 3 : 1.250; g.news.push(['bite', q]); }
      }
    }
  }
  if (g.state === 'on') {
    const m = q.f ? clamp(q.cm / 100, .1, 1.300) : .3; g.dart -= dt;
    if (g.dart <= 0 && q.f) { g.burst = rnd(.6, 1 + m * .6); g.dart = g.burst + rnd(1.300, 2.600) - m * .4; g.news.push(['dart', q]); }
    g.burst = Math.max(0, g.burst - dt); const pull = g.burst > 0;
    if (g.reel) { g.line -= (pull ? 26 : 150 - m * 46) * dt; g.tension += (pull ? (g.easy ? .35 : .95) : -.35) * dt; }
    else { g.line += (pull ? 46 : g.easy ? -14 : 5) * dt; g.tension -= .9 * dt; }
    g.line = Math.min(g.line, g.full * 1.150); g.tension = clamp(g.tension, 0, 1);
    const k = clamp(g.line / g.full, 0, 1.150), ax = g.to.x - g.rodX;
    q.x = clamp(g.rodX + ax * k + Math.sin(g.t * 3) * 16 * k * (pull ? 2 : 1), 10, g.W - 10);
    q.d = Math.max(6, Math.min(g.H - 10, g.to.d * k + Math.cos(g.t * 2.300) * 12 * k));
    h.x = q.x; h.d = q.d; q.dir = pull ? (ax > 0 ? 1 : -1) : ax > 0 ? -1 : 1;
    if (g.tension >= 1) {
      if (g.easy) { g.tension = .7; g.burst = 0; g.news.push(['strain']); }
      else { q.s = 'away'; q.shy = 20; q.dir = ax > 0 ? 1 : -1; q.v = 150; g.fan = null; g.hook = null; g.state = 'idle'; g.news.push(['slip', q]); return; }
    }
    if (g.line < 34) { g.state = 'caught'; g.got = q; g.fish = g.fish.filter((z) => z !== q); if (q.f) g.fish.push(q); g.news.push(['caught', q]); q.s = 'held'; }
  }
}
