// The whole picnic as sums, with no drawing, so a robot can have a go first.
import { endless } from './picnics.js';
export const W = 1000, H = 640;
// need: how much fun it takes before they are full, tickled or distracted. eats: slices they carry off if they get to the cake.
export const WHO = {
  a: { name: 'Ant', need: 4, v: 58, pay: 4, r: 11, gap: .75 },
  r: { name: 'Running ant', need: 3, v: 112, pay: 4, r: 10, gap: .5 },
  b: { name: 'Ladybird', need: 15, v: 44, pay: 9, r: 16, gap: 1.3 },
  w: { name: 'Wasp', need: 8, v: 66, pay: 7, r: 14, gap: 1.05, flies: true },
  m: { name: 'Mouse', need: 20, v: 86, pay: 12, r: 18, gap: 1.5 },
  s: { name: 'Snail', need: 46, v: 25, pay: 17, r: 19, gap: 2.2 },
  h: { name: 'Hedgehog', need: 190, v: 28, pay: 60, r: 30, gap: 5, eats: 3, heavy: true },
  f: { name: 'Frog', need: 26, v: 62, pay: 13, r: 17, gap: 1.5, hops: true },
  g: { name: 'Bumblebee', need: 24, v: 48, pay: 13, r: 17, gap: 1.45, flies: true },
  q: { name: 'Squirrel', need: 42, v: 92, pay: 18, r: 19, gap: 1.85, eats: 2 },
  d: { name: 'Duckling', need: 32, v: 54, pay: 14, r: 17, gap: 1.35 },
  t: { name: 'Tortoise', need: 120, v: 23, pay: 34, r: 24, gap: 3, eats: 2, heavy: true },
  p: { name: 'Pigeon', need: 56, v: 52, pay: 22, r: 21, gap: 2.25, flies: true, eats: 2 },
  c: { name: 'Badger', need: 300, v: 31, pay: 85, r: 32, gap: 5.5, eats: 4, heavy: true },
};
export const TOOLS = {
  duster: { name: 'Feather duster', cost: 30, range: 84, say: 'Tickles whoever is closest. Hedgehogs and shells hardly notice.' },
  bubbles: { name: 'Bubble blower', cost: 50, range: 148, say: 'Reaches a long way and slows them down. Wasps cannot resist.' },
  jam: { name: 'Jam decoy', cost: 40, range: 74, say: 'Put it by the path. Several at a time stop for a sticky snack.' },
  sprinkler: { name: 'Sprinkler', cost: 65, range: 112, say: 'Slows everyone it reaches. Snails and ducklings think it is a party.' },
  dog: { name: 'Biscuit the dog', cost: 95, range: 200, say: 'Runs about licking people. Very good with hedgehogs and squirrels.' },
  pinwheel: { name: 'Pinwheel', cost: 55, range: 132, say: 'Spins up a gentle breeze that nudges flyers and crowds backwards.' },
  musicbox: { name: 'Music box', cost: 75, range: 138, say: 'Charms everyone nearby and cheers up helpers in its tune.' },
  teacup: { name: 'Warm teacup', cost: 85, range: 118, say: 'Wafts cosy tea steam onto the path. Tortoises and badgers adore it.' },
};
const LIKES = {
  duster: { h: .45, s: .7, t: .5, c: .45, d: .8 },
  bubbles: { w: 1.6, g: 1.4, p: 1.45, f: 1.35, d: 1.3 },
  jam: { h: 1.4, w: 1.3, g: 1.5, q: 1.35, t: 1.5, c: 1.4 },
  sprinkler: { s: 3, d: 2.2, f: .65, w: .5, g: .6, c: .7 },
  dog: { h: 1.7, m: 1.3, q: 1.5, c: 1.6 },
  pinwheel: { w: 1.7, g: 1.75, p: 1.8, f: 1.4, r: 1.3 },
  musicbox: { t: 1.8, c: 1.55, q: 1.5, p: 1.4, h: 1.35, s: 1.3 },
  teacup: { t: 1.75, c: 1.65, h: 1.55, b: 1.4, s: 1.35 },
};
export const LEVELS = { gentle: { need: .5, crumbs: 1.5, slices: 12 }, middling: { need: 1, crumbs: 1, slices: 10 }, tricky: { need: 1.28, crumbs: 1, slices: 8 } };
export const price = (t) => Math.round(TOOLS[t.kind].cost * [0, .8, 1.3][t.lv] / 5) * 5;
function smooth(p) { const o = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < 14; k++) { const t = k / 14, f = (q) => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t); o.push([f(0), f(1)]); } } o.push(p.at(-1)); let s = 0; return o.map((q, i) => { if (i) s += Math.hypot(q[0] - o[i - 1][0], q[1] - o[i - 1][1]); return [...q, s]; }); }
export function along(p, d) { let lo = 1, i = p.length - 1; while (lo < i) { const m = (lo + i) >> 1; if (p[m][2] < d) lo = m + 1; else i = m; } const a = p[i - 1], b = p[i], u = Math.max(0, Math.min(1, (d - a[2]) / (b[2] - a[2] || 1))); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]; }
export function start(picnic, level = 'middling') {
  const L = LEVELS[level], roads = picnic.paths.map(smooth), cake = picnic.cake ?? picnic.paths[0].at(-1); roads.forEach((r) => { const e = r.at(-1); r.push([...cake, e[2] + Math.hypot(cake[0] - e[0], cake[1] - e[1])]); });
  return { picnic, L, roads, cake, air: roads.map((r) => { const a = r[0], l = Math.hypot(cake[0] - a[0], cake[1] - a[1]); return [[a[0], a[1], 0], [...cake, l]]; }), crumbs: Math.round(picnic.crumbs * L.crumbs), slices: L.slices, all: L.slices, wave: 0, queue: [], guests: [], tools: [], shots: [], gusts: [], clouds: [], t: 0, busy: false, over: null, happy: 0, news: [], n: 0 };
}
export const coming = (g, i = g.wave) => { const s = g.picnic.endless ? endless(i) : g.picnic.waves[i]; return s ? s.split(' ').map((q) => [q[0], +q.slice(1)]) : []; };
export function call(g) { if (g.busy || g.over) return false; let at = 0; const more = g.picnic.endless ? 1 + Math.max(0, g.wave - 6) * .07 : 1 + g.wave * .05; for (const [k, n] of coming(g)) { for (let i = 0; i < n; i++) { g.queue.push({ k, at, road: (i + g.wave) % g.roads.length, more }); at += WHO[k].gap; } at += 1.6; } g.wt = 0; g.busy = true; for (const t of g.tools) t.jam = 1; g.wave++; return true; }
const near = (road, x, y) => { let d = 1e9; for (let i = 1; i < road.length; i++) { const [a, b] = road[i - 1], [c, e] = road[i], dx = c - a, dy = e - b, u = Math.max(0, Math.min(1, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy || 1))); d = Math.min(d, Math.hypot(x - a - dx * u, y - b - dy * u)); } return d; };
export function free(g, x, y, not = null) {
  if (x < 30 || y < 34 || x > W - 30 || y > H - 26 || Math.hypot(x - g.cake[0], y - g.cake[1]) < 74) return false;
  for (const t of g.tools) if (t !== not && Math.hypot(t.x - x, t.y - y) < 50) return false;
  for (const [k, a, b, r = 34] of g.picnic.bits) if (Math.hypot(a - x, (b - y) * (k === 'pond' ? 1.3 : 1)) < r + 20) return false;
  for (const r of g.roads) if (near(r, x, y) < 43) return false;
  return true;
}
export function snap(g, x, y) { if (free(g, x, y)) return [x, y]; for (let r = 8; r < 150; r += 8) for (let a = 0; a < 16; a++) { const X = x + Math.cos(a * Math.PI / 8) * r, Y = y + Math.sin(a * Math.PI / 8) * r; if (free(g, X, Y)) return [X, Y]; } return null; }
export function buy(g, kind, x, y) { const c = TOOLS[kind].cost; if (g.crumbs < c || !free(g, x, y)) return null; g.crumbs -= c; const t = { kind, x, y, lv: 1, cool: 0, spent: c, jam: 1, aim: 0, busy: 0, boost: 1, born: g.t, dx: x, dy: y, id: ++g.n }; g.tools.push(t); return t; }
export function better(g, t) { const c = price(t); if (t.lv > 2 || g.crumbs < c) return false; g.crumbs -= c; t.spent += c; t.lv++; return true; }
export function pack(g, t) { g.crumbs += t.spent; g.tools = g.tools.filter((q) => q !== t); }
export function please(g, v, n, by) { if (v.gone) return; v.fun += n * (LIKES[by]?.[v.k] ?? 1); v.by = by; v.wob = 1; if (v.fun >= v.need) { v.gone = .01; g.happy++; g.crumbs += WHO[v.k].pay; g.news.push(['happy', v]); } }
export function tick(g, dt) {
  g.t += dt; g.news.length = 0;
  if (g.busy) { g.wt += dt; while (g.queue.length && g.queue[0].at <= g.wt) { const q = g.queue.shift(), K = WHO[q.k]; g.guests.push({ k: q.k, d: 0, p: K.flies ? g.air[q.road] : g.roads[q.road], need: K.need * g.L.need * q.more, fun: 0, slow: 0, wet: 0, warm: 0, charm: 0, gust: 0, side: ((g.n * 37) % 17 - 8) * .9, id: ++g.n, x: 0, y: 0, a: 0, gone: 0, eat: 0, been: [], wob: 0, r: K.r }); g.news.push(['here', g.guests.at(-1)]); } }
  for (const v of g.guests) {
    if (v.gone) { v.gone += dt; continue; }
    const K = WHO[v.k]; v.wob = Math.max(0, v.wob - dt * 4); v.gust = Math.max(0, v.gust - dt * 3);
    let sp = K.v;
    if (K.hops) sp *= .55 + .9 * Math.abs(Math.sin(g.t * 5.2 + v.id));
    if (v.slow > 0) { v.slow -= dt; sp *= K.heavy ? .75 : v.k === 'q' ? .7 : .55; }
    if (v.wet > 0) { v.wet -= dt; sp *= v.k === 's' || v.k === 'd' ? .8 : v.k === 'f' ? .9 : .62; }
    if (v.warm > 0) { v.warm -= dt; sp *= .78; }
    if (v.charm > 0) { v.charm -= dt; sp *= .74; }
    if (v.eat > 0) { v.eat -= dt; sp = 0; }
    v.d += sp * dt;
    const [x, y, a] = along(v.p, v.d), s = K.flies ? Math.sin(g.t * 3 + v.id) * 16 : v.side;
    v.x = x - Math.sin(a) * s; v.y = y + Math.cos(a) * s; v.a = a;
    if (v.d >= v.p.at(-1)[2] - 26) { v.gone = .01; v.fed = true; g.slices = Math.max(0, g.slices - (K.eats ?? 1)); g.news.push(['cake', v]); if (!g.slices) { g.over = 'eaten'; return; } }
  }
  const live = g.guests.filter((v) => !v.gone && v.d > 24);
  for (const t of g.tools) t.boost = 1;
  for (const m of g.tools) if (m.kind === 'musicbox') { const R = TOOLS.musicbox.range * (1 + (m.lv - 1) * .12), b = [1, 1.22, 1.34, 1.48][m.lv]; for (const o of g.tools) if (o !== m && Math.hypot(o.x - m.x, o.y - m.y) <= R) o.boost = Math.max(o.boost, b); }
  for (const t of g.tools) {
    const T = TOOLS[t.kind], R = T.range * (1 + (t.lv - 1) * .12), inside = (v) => Math.hypot(v.x - t.x, v.y - t.y) < R + v.r * .5, B = t.boost ?? 1;
    t.busy = Math.max(0, t.busy - dt * 2);
    if (t.kind === 'duster') {
      let b = null; for (const v of live) if (inside(v) && !v.gone && (!b || Math.hypot(v.x - t.x, v.y - t.y) < Math.hypot(b.x - t.x, b.y - t.y))) b = v;
      if (b) { t.busy = 1; t.aim = Math.atan2(b.y - t.y, b.x - t.x); please(g, b, [0, 3.4, 6, 10.5][t.lv] * B * dt, 'duster'); }
    } else if (t.kind === 'bubbles') {
      t.cool -= dt * B;
      if (t.cool <= 0) { let b = null; for (const v of live) if (inside(v) && (!b || v.d / v.p.at(-1)[2] - (v.slow > 0 ? .2 : 0) > b.d / b.p.at(-1)[2] - (b.slow > 0 ? .2 : 0))) b = v; if (b) { t.cool = [0, .95, .8, .62][t.lv]; t.busy = 1; t.aim = Math.atan2(b.y - t.y, b.x - t.x); g.shots.push({ x: t.x, y: t.y - 14, to: b, n: [0, 2.3, 4, 6][t.lv], wide: t.lv > 2 ? 44 : 0 }); g.news.push(['blow', t]); } }
    } else if (t.kind === 'sprinkler') {
      let any = 0; for (const v of live) if (inside(v)) { any = 1; v.wet = .3; please(g, v, [0, 1.1, 2.1, 3.5][t.lv] * B * dt, 'sprinkler'); }
      if (any) t.busy = 1;
    } else if (t.kind === 'jam') {
      const slots = [0, 3, 4, 6][t.lv]; let n = 0;
      for (const v of live) if (v.eat > 0 && v.jar === t) { n++; t.busy = 1; please(g, v, [0, 2, 3.2, 5][t.lv] * B * dt, 'jam'); }
      if (t.jam > 0) for (const v of live) if (n < slots && !v.gone && !(v.eat > 0) && !v.been.includes(t.id) && inside(v)) { v.been.push(t.id); v.jar = t; v.eat = [0, 2.4, 2.8, 3.2][t.lv] * (WHO[v.k].heavy ? 1.3 : 1); n++; t.jam -= [0, .045, .032, .022][t.lv]; g.news.push(['lick', v]); }
    } else if (t.kind === 'pinwheel') {
      t.cool -= dt * B;
      if (t.cool <= 0) {
        let b = null; for (const v of live) if (inside(v) && (!b || (WHO[v.k].flies ? .25 : 0) + v.d / v.p.at(-1)[2] > (WHO[b.k].flies ? .25 : 0) + b.d / b.p.at(-1)[2])) b = v;
        if (b) {
          t.cool = [0, 1.65, 1.35, 1.05][t.lv]; t.busy = 1; t.aim = Math.atan2(b.y - t.y, b.x - t.x);
          const gr = [0, 58, 70, 84][t.lv], basePush = [0, 26, 36, 48][t.lv], dmg = [0, 3.4, 5.6, 8.8][t.lv];
          for (const o of live) if (!o.gone && Math.hypot(o.x - b.x, o.y - b.y) <= gr + o.r * .4) {
            const K = WHO[o.k], push = basePush * (K.flies ? 1.5 : K.heavy ? .35 : 1);
            o.d = Math.max(24, o.d - push); o.gust = 1; please(g, o, dmg, 'pinwheel');
          }
          g.gusts.push({ x: t.x, y: t.y, tx: b.x, ty: b.y, a: t.aim, r: gr, age: 0, life: .45 });
          g.news.push(['gust', t]);
        }
      }
    } else if (t.kind === 'musicbox') {
      t.cool -= dt;
      if (t.cool <= 0) {
        const hit = live.filter((v) => !v.gone && inside(v));
        if (hit.length) {
          t.cool = [0, 1.3, 1.05, .82][t.lv]; t.busy = 1;
          const dmg = [0, 2.2, 3.8, 6][t.lv];
          for (const v of hit) { v.charm = .55; please(g, v, dmg, 'musicbox'); }
          g.news.push(['chime', t]);
        }
      }
    } else if (t.kind === 'teacup') {
      t.cool -= dt * B;
      if (t.cool <= 0) {
        let b = null; for (const v of live) if (inside(v) && (!b || v.need - v.fun > b.need - b.fun)) b = v;
        if (b) {
          t.cool = [0, 2.3, 1.95, 1.6][t.lv]; t.busy = 1; t.aim = Math.atan2(b.y - t.y, b.x - t.x);
          g.clouds.push({ x: b.x, y: b.y, r: [0, 50, 60, 72][t.lv], dps: [0, 4.4, 7.6, 12.2][t.lv] * B, age: 0, life: [0, 2.5, 2.9, 3.3][t.lv] });
          g.news.push(['steam', t]);
        }
      }
    } else {
      const v0 = (190 + t.lv * 25) * Math.min(1.25, B);
      let b = live.includes(t.pal) && inside(t.pal) ? t.pal : null;
      if (!b) for (const v of live) if (inside(v) && (!b || v.need - v.fun > b.need - b.fun)) b = v;
      t.pal = b;
      const [x, y] = b ? [b.x - 24, b.y + 4] : [t.x, t.y + 6], dx = x - t.dx, dy = y - t.dy, d = Math.hypot(dx, dy);
      if (d > 3) { const q = Math.min(1, v0 * dt / d); t.dx += dx * q; t.dy += dy * q; t.run = 1; t.face = dx < 0 ? -1 : 1; } else t.run = 0;
      if (b && d < 26) { t.busy = 1; b.slow = Math.max(b.slow, .3); please(g, b, [0, 9, 16, 26][t.lv] * B * dt, 'dog'); }
    }
  }
  for (const cl of g.clouds) { cl.age += dt; for (const v of live) if (!v.gone && Math.hypot(v.x - cl.x, v.y - cl.y) <= cl.r + v.r * .4) { v.warm = .25; please(g, v, cl.dps * dt, 'teacup'); } }
  for (const gu of g.gusts) gu.age += dt;
  for (const s of g.shots) { const v = s.to, dx = v.x - s.x, dy = v.y - s.y, d = Math.hypot(dx, dy), q = 330 * dt; if (d < q + v.r * .6 || v.gone) { s.gone = true; if (!v.gone) { for (const o of s.wide ? live.filter((o) => Math.hypot(o.x - v.x, o.y - v.y) < s.wide) : [v]) { o.slow = 1.5; please(g, o, o === v ? s.n : s.n * .5, 'bubbles'); } } g.news.push(['pop', s]); } else { s.x += dx / d * q; s.y += dy / d * q; } }
  g.clouds = g.clouds.filter((cl) => cl.age < cl.life);
  g.gusts = g.gusts.filter((gu) => gu.age < gu.life);
  g.shots = g.shots.filter((s) => !s.gone); g.guests = g.guests.filter((v) => v.gone < 1.6);
  if (g.busy && !g.queue.length && !g.guests.some((v) => !v.gone)) { g.busy = false; g.crumbs += 14 + g.wave * 4; g.news.push(['rest']); if (!g.picnic.endless && g.wave >= g.picnic.waves.length) g.over = 'saved'; }
}
