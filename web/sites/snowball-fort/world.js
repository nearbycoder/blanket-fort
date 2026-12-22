// One fort, one catapult, and everything that happens in between.
import { tumble, box } from './tumble.js';
export const S = 44, HOME = [118, -74], WIDE = 900, PULL = 130, KICK = 7.4;
const wedge = (top, bot, hh) => { const c = hh * (bot + 2 * top) / 3 / (bot + top) ; return [[-top / 2, -(hh - c)], [top / 2, -(hh - c)], [bot / 2, c], [-bot / 2, c]]; };
export const KINDS = {
  '#': { k: 'snow', w: S, h: S, d: 1.3, fr: .8 }, I: { k: 'ice', w: S, h: S, d: .8, fr: .25, weak: 130 }, J: { k: 'jelly', w: S, h: S, d: 1.2, fr: .8, e: .7 }, '|': { k: 'pillar', w: 20, h: S, d: 1.4, fr: .7 }, '[': { k: 'long', w: S * 2, h: S, d: 1, fr: .8 }, '=': { k: 'plank', w: S, h: 14, d: 1.2, fr: .6 }, o: { k: 'boulder', r: 21, d: 1.4, fr: .8 },
  t: { k: 'tin', w: 26, h: 34, d: .7, fr: .5, who: 1 }, s: { k: 'snowman', pts: wedge(26, 44, 80), h: 80, d: .7, fr: .6, who: 1 }, c: { k: 'scarecrow', pts: wedge(24, 26, 88), h: 88, d: .45, fr: .6, who: 1 }, k: { k: 'kid', pts: wedge(20, 34, 42), h: 42, d: .7, fr: .6, who: 1 } };
export const BALLS = { n: { r: 15, d: 2.4 }, b: { r: 26, d: 2.7 }, t: { r: 14, d: 2.4 } };
// Where a tall wedge's middle sits above its feet
const feet = (K) => K.pts ? K.pts[2][1] : K.r ?? K.h / 2;
export function put(W, ch, x, foot, n = 1) { const K = KINDS[ch], w = ch === '=' ? S * n : K.w; const b = W.add({ x, y: foot - feet(K), pts: K.r ? null : K.pts ?? box(w - .6, K.h), r: K.r ?? 0, d: K.d, fr: K.fr, e: K.e ?? .04, k: K.k, ch, who: K.who ?? 0, weak: K.weak ?? 0, W: w, H: K.h ?? K.r * 2, seed: W.n * 7 % 13 }); b.y0 = b.y; b.foot = feet(K); return b; }
export function fort(level) {
  const W = tumble(); W.add({ x: 500, y: 200, pts: box(3400, 400), still: true, fr: .9, k: 'ground', H: 400 }); const m = level.map, wide = Math.max(...m.map((r) => r.length)), left = level.left ?? Math.min(500, 880 - wide * S); let foot = 0;
  for (let y = m.length - 1; y >= 0; y--) { const r = m[y]; for (let x = 0; x < r.length; x++) { const ch = r[x]; if (!KINDS[ch]) continue; if (ch === '=') { let n = 1; while (r[x + n] === '=') n++; put(W, ch, left + (x + n / 2) * S, foot, n); x += n - 1; } else if (ch === '[') { put(W, ch, left + (x + 1) * S, foot); x++; } else put(W, ch, left + (x + .5) * S, foot); } foot -= r.includes('=') ? 14 : S; }
  return setUp(W);
}
export function setUp(W) { W.all = W.bodies.filter((b) => b.who).length; W.got = 0; W.news = []; return W; }
export function fling(W, kind, dx, dy, scale = 1) { // dx, dy: how far back the scarf was pulled
  const B = BALLS[kind], l = Math.hypot(dx, dy), q = l > PULL ? PULL / l : 1; const b = W.add({ x: HOME[0] - dx * q * .4, y: HOME[1] - dy * q * .4, r: B.r * scale, d: B.d, fr: .7, e: .12, k: 'ball', kind, flying: true }); b.vx = -dx * q * KICK; b.vy = -dy * q * KICK; b.w = b.vx / 60; W.ball = b; W.quiet = 0; return b;
}
export function split(W) { const b = W.ball; if (!b || b.kind !== 't' || b.done || b.hit) return false; b.done = true; for (const s of [-1, 1]) { const n = W.add({ x: b.x, y: b.y + s * b.r * 2.1, r: b.r, d: 2.4, fr: .7, e: .12, k: 'ball', kind: 't', flying: true, done: true }); n.vx = b.vx; n.vy = b.vy + s * 105; n.w = b.w; } return true; }
export function gotcha(W, b) {
  if (b.got || W.building) return; b.got = true; W.got++; W.news.push(['got', b]); if (b.k !== 'snowman' && b.k !== 'kid') return; b.gone = true; const q = b.k === 'kid' ? .56 : 1, c = Math.cos(b.a), s = Math.sin(b.a);
  for (const [r, up, head] of [[20, 4, 0], [14, -28, 1]]) { const n = W.add({ x: b.x - s * -up * q * -1, y: b.y + c * up * q, a: b.a, r: r * q, d: .5, fr: .8, e: .3, k: head ? 'head' : 'bum', seed: b.seed, of: b.k, got: true }); n.vx = b.vx + (head ? 30 : 0); n.vy = b.vy - (head ? 170 : 40); n.w = b.w + 2; }
}
export function tick(W, dt) {
  W.news.length = 0; const moved = W.step(dt, (a, b, f, x, y, v) => {
    if (a.k === 'ball') a.hit++; if (b.k === 'ball') b.hit++;
    for (const [p, o] of [[a, b], [b, a]]) { if (p.weak && !W.building && f > p.weak * (o.k === 'ball' ? .7 : 2.2)) { p.weak = 0; p.gone = true; W.news.push(['smash', p]); } if (p.who && !p.got && f > 190 && (o.k === 'ball' || f > 700)) gotcha(W, p); }
    W.news.push(['knock', a, b, f, x, y, v]);
  });
  for (const b of W.bodies) {
    if (b.who && !b.got && (Math.abs(b.a) > .95 || b.y > b.y0 + 34)) gotcha(W, b);
    if (b.k === 'ball') { b.age += dt; if (b.x > 1500 || b.x < -300 || b.age > 7) b.gone = true; if (b.hit && b.flying && b.age > .1 && !W.asleep) b.flying = false; } else if (b.x > 1600 || b.x < -500) { if (b.who) gotcha(W, b); b.gone = true; }
  }
  return moved;
}
export const DT = 1 / 120;
