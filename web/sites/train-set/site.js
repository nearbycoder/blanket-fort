import { h, $, ready, stage, drag, button, modal, save, keep, open, api, sound, toast, sure, rnd, pick, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { TRAIN_THEMES, PRESET_LAYOUTS } from './layouts.js';
await ready;

// The carpet is 15 by 9 squares. Each square of track is a set of sides it joins: top 1, right 2, bottom 4, left 8.
const COLS = 15, ROWS = 9, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], opp = (d) => (d + 2) % 4;
const TOOLS = {
  track: 'Track', rub: 'Rubber',
  station: 'Station', tunnel: 'Tunnel', bridge: 'Bridge',
  tree: 'Tree', house: 'House', barn: 'Barn', windmill: 'Windmill',
  signal: 'Signal', lighthouse: 'Lighthouse', cow: 'Cow', sheep: 'Sheep', pond: 'Pond',
};
const QUICK_TOOLS = ['track', 'rub', 'station', 'tunnel', 'bridge'];
const SCENERY_TOOLS = ['tree', 'house', 'barn', 'windmill', 'signal', 'lighthouse', 'cow', 'sheep', 'pond'];
const ON = ['station', 'tunnel', 'bridge'];

let track = new Map(), things = new Map(), trains = [], tool = 'track', theme = 'steam';
let T = 60, ox = 0, oy = 0, tall = false, S, t = 0, last = null, past = [], quick = 1;
let rides = await save.get('rides', 0), made = { id: null, title: '', shared: false };
let waiting = new Map(), pops = new Map();
const fx = sparks();

const key = (x, y) => y * 100 + x, X = (k) => k % 100, Y = (k) => Math.floor(k / 100), inside = (x, y) => x >= 0 && y >= 0 && x < COLS && y < ROWS;
const join = (a, d) => {
  const nx = X(a) + DX[d], ny = Y(a) + DY[d];
  if (!inside(X(a), Y(a)) || !inside(nx, ny)) return;
  const b = key(nx, ny);
  for (const [k, s] of [[a, d], [b, opp(d)]]) {
    const q = track.get(k) ?? { m: 0, sw: 0 };
    if (!(q.m & 1 << s)) pops.set(k, 1);
    q.m |= 1 << s;
    track.set(k, q);
    if (things.has(k) && !ON.includes(things.get(k))) things.delete(k);
  }
};
const lay = (s) => {
  let [x, y] = s[0];
  for (const [d, n] of s.slice(1)) {
    for (let i = 0; i < n; i++) {
      join(key(x, y), d);
      x += DX[d];
      y += DY[d];
    }
  }
};

function applyPreset(p) {
  track = new Map();
  things = new Map();
  waiting = new Map();
  trains = [];
  for (const path of p.tracks) lay(path);
  for (const [x, y, k] of p.things) if (inside(x, y)) things.set(key(x, y), k);
  theme = TRAIN_THEMES[p.theme] ? p.theme : 'steam';
  for (let i = 0; i < Math.max(1, p.trains ?? 1); i++) addTrain();
}

const pack = () => ({ track: [...track].map(([k, q]) => [k, q.m, q.sw]), things: [...things], trains: trains.length, theme });
const unpack = (d) => {
  track = new Map(d.track.map(([k, m, sw]) => [k, { m, sw }]));
  things = new Map(d.things);
  theme = TRAIN_THEMES[d.theme] ? d.theme : 'steam';
  trains = [];
  for (let i = 0; i < Math.max(1, d.trains ?? 1); i++) addTrain();
};
const keepIt = () => save.set('layout', pack());
const remember = () => { past.push(JSON.stringify(pack())); if (past.length > 30) past.shift(); };
const sides = (m) => [0, 1, 2, 3].filter((d) => m & 1 << d);

function way(k, from) {
  const q = track.get(k);
  if (!q) return null;
  const all = sides(q.m), o = all.filter((d) => d !== from);
  if (!o.length) return from;
  if (o.length === 1) return o[0];
  if (all.length === 4) return opp(from);
  const branch = all.find((d) => !all.includes(opp(d))), st = all.filter((d) => d !== branch);
  return from === branch ? st[q.sw % 2] : q.sw % 2 ? branch : st.find((d) => d !== from);
}

function addTrain() {
  const free = [...track.keys()].filter((k) => sides(track.get(k).m).length === 2);
  if (!free.length) return false;
  const k = trains.length ? pick(free) : (track.has(key(6, 1)) ? key(5, 1) : pick(free));
  const from = sides(track.get(k).m).sort((a, b) => b - a)[0], n = trains.length;
  trains.push({ k, from, to: way(k, from), p: .1, trail: [], idx: n, wagons: 3, go: true, wait: 0, hop: 0, on: 0, puff: 0, done: null, v: 0 });
  return true;
}

const mid = (d) => [.5 + DX[d] * .5, .5 + DY[d] * .5];
function spot(k, a, b, p) {
  let x, y, r;
  if (a === b) {
    const [u, v] = mid(a), q = p < .5 ? p * 2 : (1 - p) * 2, e = .8;
    x = u + (.5 - u) * q * e;
    y = v + (.5 - v) * q * e;
    r = Math.atan2(-DY[a], -DX[a]) + (p < .42 ? 0 : p > .58 ? Math.PI : (p - .42) / .16 * Math.PI);
  } else if (b === opp(a)) {
    const [u, v] = mid(a), [U, V] = mid(b);
    x = u + (U - u) * p;
    y = v + (V - v) * p;
    r = Math.atan2(V - v, U - u);
  } else {
    const cx = .5 + (DX[a] + DX[b]) * .5, cy = .5 + (DY[a] + DY[b]) * .5, [u, v] = mid(a), [U, V] = mid(b);
    let s = Math.atan2(v - cy, u - cx), e = Math.atan2(V - cy, U - cx), d = e - s;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    const q = s + d * p;
    x = cx + Math.cos(q) * .5;
    y = cy + Math.sin(q) * .5;
    r = q + Math.sign(d) * Math.PI / 2;
  }
  return [X(k) + x, Y(k) + y, r];
}

function run(q, dt) {
  q.hop = Math.max(0, q.hop - dt * 1.8);
  if (!track.has(q.k)) {
    const i = trains.indexOf(q);
    trains.splice(i, 1);
    if (!addTrain()) toast('No track left! Draw some more.');
    return;
  }
  if (q.wait > 0) {
    q.wait -= dt;
    q.v = 0;
    if (q.wait <= 0) {
      sfx('train-toot', { vol: .35 });
      q.on = Math.min(6, q.on + (waiting.get(q.k) ?? 0));
      waiting.set(q.k, 0);
    }
    return;
  }
  q.v += ((q.go ? 1 : 0) - q.v) * dt * 2.5;
  const len = q.from !== q.to && q.to !== opp(q.from) ? .785 : 1;
  const speedBoost = theme === 'bullet' ? 1.25 : 1;
  q.p += dt * 1.7 * quick * speedBoost * q.v / len;
  if (things.get(q.k) === 'station' && q.p > .5 && q.done !== q.k && q.go) {
    q.done = q.k;
    q.wait = 1.9;
    const off = q.on;
    if (off) {
      rides += off;
      save.set('rides', rides);
      tell();
      const [x, y] = at(X(q.k) + .5, Y(q.k) + .2);
      fx.burst(x, y, { shapes: ['heart', 'star'], n: 14, speed: 160 });
      sound.chime(off);
    }
    q.on = 0;
    sfx('bell-bike', { vol: .3 });
    return;
  }
  while (q.p >= 1) {
    const n = key(X(q.k) + DX[q.to], Y(q.k) + DY[q.to]), from = opp(q.to), ok = track.has(n) && track.get(n).m & 1 << from;
    q.p -= 1;
    if (q.done !== null && q.done !== n) q.done = null;
    if (!ok) { q.from = q.to; q.to = way(q.k, q.from); continue; }
    q.k = n;
    q.from = from;
    q.to = way(n, from);
  }
  const now = spot(q.k, q.from, q.to, q.p), l = q.trail[0];
  if (!l || Math.hypot(l[0] - now[0], l[1] - now[1]) > .04) {
    q.trail.unshift([...now, things.get(q.k) === 'tunnel']);
    if (q.trail.length > 130) q.trail.pop();
  }
  q.puff -= dt * q.v;
  if (q.puff <= 0 && !calm && theme !== 'bullet') {
    q.puff = .28;
    if (things.get(q.k) !== 'tunnel') {
      const [x, y] = at(now[0], now[1]);
      const col = theme === 'candy' ? 'rgba(255,210,235,' : theme === 'polar' ? 'rgba(220,245,255,' : 'rgba(255,255,255,';
      smoke.push({ x, y: y - T * .5, r: T * .1, l: 1, col });
    }
  }
}

let smoke = [];
const at = (x, y) => tall ? [ox + (ROWS - y) * T, oy + x * T] : [ox + x * T, oy + y * T];
const turn = (r) => tall ? r + Math.PI / 2 : r;
const cellAt = (x, y) => {
  const a = tall ? Math.floor((y - oy) / T) : Math.floor((x - ox) / T);
  const b = tall ? ROWS - 1 - Math.floor((x - ox) / T) : Math.floor((y - oy) / T);
  return inside(a, b) ? key(a, b) : null;
};
const back = (dist, q) => {
  let d = 0;
  for (let i = 1; i < q.trail.length; i++) {
    const a = q.trail[i - 1], b = q.trail[i];
    d += Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (d >= dist) return b;
  }
  return null;
};

function car(c, q, p, i) {
  const th = TRAIN_THEMES[theme] ?? TRAIN_THEMES.steam;
  const engCol = th.engines[(q.idx ?? 0) % th.engines.length];
  const wagCol = th.wagons[(q.idx ?? 0) % th.wagons.length];
  const [x, y] = at(p[0], p[1]), u = T / 60, hop = Math.sin(Math.min(1, q.hop) * Math.PI) * 26 * u;
  c.save(); c.translate(x, y); c.rotate(turn(p[2]));
  c.fillStyle = '#0003'; c.beginPath(); c.roundRect(-19 * u, -10 * u + 4 * u + hop * .3, 38 * u, 24 * u, 6 * u); c.fill();
  c.restore();

  c.save(); c.translate(x, y - 5 * u - hop); c.rotate(turn(p[2])); c.scale(u, u);
  const b = calm ? 0 : Math.sin(t * 14 + i) * .5 * q.v;
  c.translate(0, b);
  c.fillStyle = theme === 'candy' ? '#ff5a7a' : '#26223a';
  for (const s of [-1, 1]) for (const v of [-11, 9]) c.fillRect(v, s * 12 - 2.5, 9, 5);

  if (!i) {
    if (theme === 'bullet') {
      c.fillStyle = engCol; c.beginPath(); c.moveTo(-20, -12); c.lineTo(14, -12); c.quadraticCurveTo(32, -8, 32, 0); c.quadraticCurveTo(32, 8, 14, 12); c.lineTo(-20, 12); c.closePath(); c.fill();
      c.fillStyle = wagCol; c.fillRect(-20, -4, 42, 8);
      c.fillStyle = '#1d2350'; c.beginPath(); c.roundRect(8, -8, 13, 16, 6); c.fill();
      c.fillStyle = '#7ae8ff'; c.beginPath(); c.roundRect(10, -6, 9, 12, 4); c.fill();
    } else {
      if (theme === 'night') {
        const beam = c.createLinearGradient(22, 0, 74, 0);
        beam.addColorStop(0, '#ffe89a88'); beam.addColorStop(1, '#ffe89a00');
        c.fillStyle = beam; c.beginPath(); c.moveTo(22, -6); c.lineTo(74, -22); c.lineTo(74, 22); c.lineTo(22, 6); c.fill();
      }
      c.fillStyle = engCol; c.beginPath(); c.roundRect(-20, -12, 42, 24, 7); c.fill();
      if (theme === 'candy' || theme === 'circus') {
        c.fillStyle = '#ffffff66';
        for (let sx = -10; sx <= 14; sx += 8) c.fillRect(sx, -12, 4, 24);
      } else {
        c.fillStyle = '#ffffff40'; c.beginPath(); c.roundRect(-4, -9, 24, 7, 4); c.fill();
      }
      c.fillStyle = theme === 'polar' ? '#d9a020' : '#1d2350'; c.beginPath(); c.roundRect(-20, -13, 17, 26, 5); c.fill();
      c.fillStyle = th.accent; c.beginPath(); c.roundRect(-17, -9, 11, 18, 3); c.fill();
      c.fillStyle = theme === 'polar' ? '#ffffff' : '#ffc83a'; c.beginPath(); c.arc(12, 0, 6, 0, 7); c.fill();
      c.fillStyle = '#26223a'; c.beginPath(); c.arc(12, 0, 3.6, 0, 7); c.fill();
      c.fillStyle = theme === 'polar' ? '#dceeff' : th.accent;
      c.beginPath(); c.moveTo(22, -10); c.lineTo(30, 0); c.lineTo(22, 10); c.fill();
    }
  } else {
    c.fillStyle = wagCol; c.beginPath(); c.roundRect(-18, -12, 36, 24, 6); c.fill();
    if (theme === 'circus') {
      c.fillStyle = '#fff8'; for (let sx = -12; sx <= 12; sx += 8) c.fillRect(sx, -12, 4, 24);
    } else if (theme === 'night') {
      c.fillStyle = '#ffe07a'; c.fillRect(-13, -7, 10, 14); c.fillRect(3, -7, 10, 14);
    } else {
      c.fillStyle = '#0000002e'; c.beginPath(); c.roundRect(-14, -8, 28, 16, 4); c.fill();
    }
    for (let j = 0; j < 2; j++) {
      const n = (i - 1) * 2 + j;
      if (n >= q.on) break;
      c.save(); c.translate(j ? 7 : -7, 0); c.rotate(-turn(p[2]));
      c.fillStyle = ['#ffd6ea', '#d0e8ff', '#fff2c0'][n % 3];
      for (const f of [-1, 1]) { c.beginPath(); c.ellipse(f * 2.6, -9, 1.9, 5.5, f * .15, 0, 7); c.fill(); }
      c.beginPath(); c.arc(0, -1, 6, 0, 7); c.fill();
      c.fillStyle = '#1d2350';
      for (const f of [-1, 1]) { c.beginPath(); c.arc(f * 2.2, -1.5, 1, 0, 7); c.fill(); }
      c.restore();
    }
  }
  c.restore();
}

function rails(c, k, q, pass) {
  const s = sides(q.m), [x, y] = at(X(k) + .5, Y(k) + .5), z = pops.get(k) ?? 0;
  c.save(); c.translate(x, y); if (tall) c.rotate(Math.PI / 2); c.scale(T / 60 * (1 + z * .3), T / 60 * (1 + z * .3));
  const pairs = [];
  if (s.length === 1) pairs.push([s[0], null]);
  else for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) if (s.length < 4 || s[j] === opp(s[i])) pairs.push([s[i], s[j]]);
  const branch = s.length === 3 ? s.find((d) => !s.includes(opp(d))) : null;
  const live = ([a, b]) => {
    if (branch === null) return true;
    const st = s.filter((d) => d !== branch), into = st[q.sw % 2];
    return q.sw % 2 ? (a === branch || b === branch) : !(a === branch || b === branch) || (a === into || b === into) && (a === branch || b === branch);
  };
  const path = ([a, b], off) => {
    c.beginPath();
    if (b === null) { const L = 30, px = -DY[a] * off, py = DX[a] * off; c.moveTo(DX[a] * L + px, DY[a] * L + py); c.lineTo(-DX[a] * 4 + px, -DY[a] * 4 + py); }
    else if (b === opp(a)) { const px = -DY[a] * off, py = DX[a] * off; c.moveTo(DX[a] * 30 + px, DY[a] * 30 + py); c.lineTo(DX[b] * 30 + px, DY[b] * 30 + py); }
    else { const cx = (DX[a] + DX[b]) * 30, cy = (DY[a] + DY[b]) * 30, m = Math.atan2(-cy, -cx); c.arc(cx, cy, 30 + off, m - Math.PI / 4, m + Math.PI / 4); }
  };
  if (pass === 0) {
    c.strokeStyle = '#cbb894'; c.lineWidth = 33; for (const p of pairs) { path(p, 0); c.stroke(); }
    c.strokeStyle = '#7a5232'; c.lineWidth = 29; c.setLineDash([5, 6.8]); for (const p of pairs) { path(p, 0); c.stroke(); } c.setLineDash([]);
  } else {
    for (const dim of [true, false]) for (const p of pairs) {
      if (live(p) === dim) continue;
      for (const o of [-9, 9]) {
        path(p, o); c.strokeStyle = '#4a4f66'; c.lineWidth = 5; c.stroke();
        path(p, o); c.strokeStyle = dim ? '#9aa0b4' : '#eef2ff'; c.lineWidth = 2.6; c.stroke();
      }
    }
    if (s.length === 1) {
      c.save(); c.rotate(Math.atan2(DY[s[0]], DX[s[0]]));
      c.fillStyle = '#dc3f38'; c.beginPath(); c.roundRect(-13, -15, 8, 30, 3); c.fill();
      c.fillStyle = '#fff'; c.fillRect(-13, -5, 8, 10);
      c.restore();
    }
    if (branch !== null) {
      const a = Math.atan2(DY[branch], DX[branch]);
      c.save(); c.rotate(a + Math.PI); c.translate(23, 0);
      c.fillStyle = '#1d2350'; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill();
      c.rotate(q.sw % 2 ? Math.PI : Math.PI / 2);
      c.fillStyle = q.sw % 2 ? '#7dff9a' : '#ffd66b';
      c.beginPath(); c.moveTo(7, 0); c.lineTo(-4, -5); c.lineTo(-4, 5); c.fill();
      c.restore();
    }
  }
  c.restore();
}

function prop(c, k, kind) {
  const [x, y] = at(X(k) + .5, Y(k) + .5), z = pops.get(k) ?? 0, u = T / 60 * (1 + z * .4), n = X(k) * 7 + Y(k) * 13;
  c.save(); c.translate(x, y); c.scale(u, u);
  const el = (a, b, r, s, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(a, b, r, s, 0, 0, 7); c.fill(); };

  if (kind === 'tree') {
    el(4, 20, 20, 7, '#0003'); c.fillStyle = '#7a4a28'; c.fillRect(-4, 2, 8, 18);
    const w = calm ? 0 : Math.sin(t * 1.4 + n) * 1.5;
    const g = [['#2f9a52', '#4fc46a'], ['#3a8a3a', '#7ad05a'], ['#e08a3c', '#ffb85a'], ['#ff8fb8', '#ffc4dc']][n % 4];
    el(w * .5, -6, 20, 17, g[0]); el(-6 + w, -13, 13, 11, g[1]); el(8 + w, -16, 10, 9, g[1]);
  }
  if (kind === 'house') {
    el(4, 20, 27, 8, '#0003');
    c.fillStyle = ['#ffe9b8', '#ffd0d8', '#d0ecff'][n % 3]; c.fillRect(-21, -8, 42, 28);
    c.fillStyle = ['#dc5a48', '#5a78d8', '#3aa07a'][n % 3]; c.beginPath(); c.moveTo(-27, -6); c.lineTo(0, -30); c.lineTo(27, -6); c.fill();
    c.fillStyle = '#7a4a28'; c.fillRect(-5, 4, 11, 16);
    c.fillStyle = '#9fe4ff'; c.fillRect(-17, -2, 9, 9); c.fillRect(9, -2, 9, 9);
  }
  if (kind === 'barn') {
    el(4, 21, 29, 8, '#0003');
    c.fillStyle = '#d43c34'; c.fillRect(-24, -10, 48, 30);
    c.fillStyle = '#8a221c'; c.beginPath(); c.moveTo(-28, -8); c.lineTo(-16, -26); c.lineTo(0, -32); c.lineTo(16, -26); c.lineTo(28, -8); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-11, 0, 22, 20);
    c.strokeStyle = '#d43c34'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-11, 0); c.lineTo(11, 20); c.moveTo(11, 0); c.lineTo(-11, 20); c.stroke();
  }
  if (kind === 'windmill') {
    el(3, 21, 22, 7, '#0003');
    c.fillStyle = '#fff4e0'; c.beginPath(); c.moveTo(-15, 20); c.lineTo(-10, -16); c.lineTo(10, -16); c.lineTo(15, 20); c.closePath(); c.fill();
    c.fillStyle = '#dc3f38'; c.beginPath(); c.arc(0, -16, 12, Math.PI, 0); c.fill();
    c.fillStyle = '#7a4a28'; c.fillRect(-4, 6, 8, 14);
    c.save(); c.translate(0, -14); c.rotate(calm ? .4 : t * 1.6 + n);
    c.strokeStyle = '#8a5a34'; c.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      c.rotate(Math.PI / 2);
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -24); c.stroke();
      c.fillStyle = '#ffd66b'; c.fillRect(2, -23, 7, 15);
    }
    c.fillStyle = '#26223a'; c.beginPath(); c.arc(0, 0, 3.5, 0, 7); c.fill();
    c.restore();
  }
  if (kind === 'signal') {
    el(2, 20, 14, 5, '#0003');
    c.fillStyle = '#fff4e0'; c.fillRect(-13, 2, 26, 18);
    c.fillStyle = '#2f7fe0'; c.fillRect(-15, -4, 30, 8);
    c.fillStyle = '#4a4f66'; c.fillRect(7, -28, 4, 30);
    c.fillStyle = '#1d2350'; c.beginPath(); c.roundRect(3, -32, 12, 20, 4); c.fill();
    const goLight = Math.floor(t * 1.4 + n) % 2 === 0;
    el(9, -26, 3.5, 3.5, goLight ? '#442020' : '#ff5050');
    el(9, -17, 3.5, 3.5, goLight ? '#66ff88' : '#20442a');
  }
  if (kind === 'lighthouse') {
    el(2, 21, 18, 6, '#0003');
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-12, 20); c.lineTo(-7, -22); c.lineTo(7, -22); c.lineTo(12, 20); c.closePath(); c.fill();
    c.fillStyle = '#dc3f38'; c.fillRect(-10, 4, 20, 7); c.fillRect(-8, -12, 16, 7);
    c.fillStyle = '#ffe88a'; c.fillRect(-7, -30, 14, 9);
    c.fillStyle = '#dc3f38'; c.beginPath(); c.moveTo(-10, -30); c.lineTo(0, -40); c.lineTo(10, -30); c.fill();
    if (!calm) {
      c.save(); c.translate(0, -26); c.rotate(Math.sin(t * 1.5 + n) * .7);
      c.fillStyle = '#fff4b044'; c.beginPath(); c.moveTo(0, 0); c.lineTo(44, -14); c.lineTo(44, 14); c.closePath(); c.fill();
      c.restore();
    }
  }
  if (kind === 'cow') {
    const b = calm ? 0 : Math.sin(t * 2 + n) * 1.5;
    el(0, 15, 19, 5, '#0003'); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-16, -8 + b * .4, 28, 17, 8); c.fill();
    for (const v of [-12, -5, 3, 8]) c.fillRect(v, 6, 4, 9);
    el(-7, -2, 6, 4.5, '#2b2440'); el(5, 3, 4, 3.5, '#2b2440');
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(8, -15 + b, 13, 14, 5); c.fill();
    el(15, -4 + b, 6, 3.6, '#ffb0c4'); el(12, -10 + b, 1.4, 1.8, '#1d2350'); el(18, -10 + b, 1.4, 1.8, '#1d2350');
  }
  if (kind === 'sheep') {
    const b = calm ? 0 : Math.sin(t * 2.6 + n) * 1.4;
    el(0, 15, 16, 5, '#0003');
    c.fillStyle = '#2b2440'; for (const v of [-9, -3, 4, 9]) c.fillRect(v, 6, 3.5, 9);
    for (const [cx, cy, r] of [[-10, 0, 8], [0, -5, 9], [9, 0, 8], [-4, 5, 8], [5, 5, 8]]) el(cx, cy + b * .4, r, r, '#fffdf6');
    el(14, -4 + b, 7, 6, '#2b2440'); el(16, -6 + b, 1.4, 1.4, '#fff');
  }
  if (kind === 'pond') {
    el(0, 2, 28, 21, '#e8d49a'); el(0, 1, 25, 18, '#4fb8e8'); el(-6, -4, 10, 4, '#a8e8ff');
    const a = (calm ? 0 : t * .5) + n;
    c.translate(Math.cos(a) * 10, Math.sin(a) * 6); c.scale(Math.sin(a) > 0 ? -1 : 1, 1);
    el(0, 0, 7, 4.5, '#ffd23a'); el(5, -5, 3.6, 3.6, '#ffd23a'); c.fillStyle = '#ff8a2a'; c.fillRect(8, -5, 4, 2);
  }
  if (kind === 'bridge') {
    const across = tall ? !(track.get(k)?.m & 5) : !!(track.get(k)?.m & 5);
    if (across) c.rotate(Math.PI / 2);
    c.fillStyle = '#4fb8e8'; c.fillRect(-16, -30, 32, 60);
    c.fillStyle = '#a8e8ff88'; c.fillRect(-6, -24, 5, 48);
    c.fillStyle = '#b8743c'; c.fillRect(-30, -18, 60, 5); c.fillRect(-30, 13, 60, 5);
    c.fillStyle = '#8a5228'; for (let px = -24; px <= 24; px += 12) { c.fillRect(px - 2, -21, 4, 9); c.fillRect(px - 2, 12, 4, 9); }
  }
  if (kind === 'station') {
    const across = tall ? !(track.get(k)?.m & 5) : !!(track.get(k)?.m & 5), w = waiting.get(k) ?? 0;
    if (across) c.translate(-26, 0); else c.translate(0, -27);
    c.fillStyle = '#8f98b8'; c.beginPath(); across ? c.roundRect(-9, -27, 16, 54, 4) : c.roundRect(-28, -8, 56, 15, 4); c.fill();
    c.fillStyle = '#ffd66b'; across ? c.fillRect(4, -26, 3, 52) : c.fillRect(-27, 4, 54, 3);
    for (let i = 0; i < w; i++) {
      c.save();
      c.translate(across ? -2 : -20 + i * 13, (across ? -18 + i * 13 : -2) - (calm ? 0 : Math.abs(Math.sin(t * 4 + i)) * 3));
      c.fillStyle = ['#ffd6ea', '#d0e8ff', '#fff2c0', '#d8ffd0'][i % 4];
      for (const f of [-1, 1]) { c.beginPath(); c.ellipse(f * 2.6, -10, 1.9, 5.5, f * .15, 0, 7); c.fill(); }
      c.beginPath(); c.arc(0, -2, 6, 0, 7); c.fill();
      c.fillStyle = '#1d2350'; for (const f of [-1, 1]) { c.beginPath(); c.arc(f * 2.2, -2.5, 1, 0, 7); c.fill(); }
      c.restore();
    }
    if (!across) {
      c.fillStyle = '#dc3f38'; c.beginPath(); c.roundRect(-30, -31, 60, 9, 4); c.fill();
      c.fillStyle = '#fff'; for (let i = 0; i < 5; i++) c.fillRect(-27 + i * 12, -31, 6, 9);
      c.fillStyle = '#6b4a2e'; c.fillRect(-26, -22, 3, 16); c.fillRect(23, -22, 3, 16);
    }
  }
  if (kind === 'tunnel') {
    const across = tall ? !(track.get(k)?.m & 5) : !!(track.get(k)?.m & 5);
    if (across) c.rotate(Math.PI / 2);
    el(0, 4, 36, 30, '#0002');
    c.fillStyle = '#5a9a4a'; c.beginPath(); c.ellipse(0, 0, 33, 31, 0, 0, 7); c.fill();
    c.fillStyle = '#78c25a'; c.beginPath(); c.ellipse(-2, -6, 24, 19, 0, 0, 7); c.fill();
    for (const f of [-1, 1]) {
      c.fillStyle = '#9a8f88'; c.beginPath(); c.roundRect(f * 30 - 5, -19, 10, 38, 5); c.fill();
      c.fillStyle = '#2b2440'; c.beginPath(); c.roundRect(f * 32 - 3, -14, 6, 28, 3); c.fill();
    }
  }
  c.restore();
}

const main = $('#main'), view = h('div', { class: 'full' }), hint = h('div', { class: 'hint', role: 'status' }), tools = h('div', { class: 'tools' });
main.append(view);
view.append(hint, tools);
const tell = () => { hint.textContent = rides ? `${rides.toLocaleString()} bunnies taken home · ${TRAIN_THEMES[theme].name}` : 'Drag to lay track. Tap a yellow arrow to flick the points!'; };

S = stage(view, (c, w, hh, dt) => {
  t += dt;
  const g = c.createLinearGradient(0, 0, w, hh);
  if (theme === 'night') { g.addColorStop(0, '#1e2c5c'); g.addColorStop(1, '#12183a'); }
  else if (theme === 'polar') { g.addColorStop(0, '#5a96c8'); g.addColorStop(1, '#3b649a'); }
  else { g.addColorStop(0, '#3fa0b8'); g.addColorStop(1, '#2f6f9f'); }
  c.fillStyle = g; c.fillRect(0, 0, w, hh);

  const cw = (tall ? ROWS : COLS) * T, ch = (tall ? COLS : ROWS) * T;
  c.fillStyle = '#0a2a4438'; c.beginPath(); c.roundRect(ox - 8, oy - 2, cw + 22, ch + 20, 26); c.fill();
  c.fillStyle = theme === 'polar' ? '#dceeff' : theme === 'night' ? '#4a7a52' : '#7fc86a';
  c.beginPath(); c.roundRect(ox - 12, oy - 12, cw + 24, ch + 24, 26); c.fill();
  c.strokeStyle = '#ffffffa0'; c.lineWidth = 3; c.setLineDash([11, 9]); c.beginPath(); c.roundRect(ox - 5, oy - 5, cw + 10, ch + 10, 20); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#ffffff14';
  for (let y = 0; y < ch / T; y++) for (let x = 0; x < cw / T; x++) if ((x + y) % 2) c.fillRect(ox + x * T, oy + y * T, T, T);

  for (const [k, v] of pops) { const n = v - dt * 4; if (n <= 0) pops.delete(k); else pops.set(k, n); }
  for (const [k, kind] of things) if (kind === 'bridge') prop(c, k, kind);
  for (const pass of [0, 1]) for (const [k, q] of track) rails(c, k, q, pass);
  for (const [k, kind] of things) if (kind === 'station' && (waiting.get(k) ?? 0) < 4 && Math.random() < dt * .35) waiting.set(k, (waiting.get(k) ?? 0) + 1);
  for (const q of [...trains]) run(q, dt);
  for (let i = 0; i < trains.length; i++) for (let j = 0; j < i; j++) {
    const a = trains[i].trail[0], b = trains[j].trail[0];
    if (a && b && Math.hypot(a[0] - b[0], a[1] - b[1]) < .9 && !trains[i].hop && !trains[j].hop) {
      trains[i].hop = 1;
      sfx('train-toot', { vol: .4, rate: 1.3 });
      sfx('boing', { vol: .4, at: .1 });
    }
  }
  const order = [...things].filter(([, k]) => k !== 'tunnel' && k !== 'bridge').sort((a, b) => at(X(a[0]), Y(a[0]))[1] - at(X(b[0]), Y(b[0]))[1]);
  for (const [k, kind] of order) if (kind === 'station' || kind === 'pond') prop(c, k, kind);
  for (const q of trains) {
    for (let i = q.wagons; i >= 1; i--) { const p = back(i * .74, q); if (p) car(c, q, p, i); }
    if (q.trail[0]) car(c, q, q.trail[0], 0);
  }
  for (const [k, kind] of order) if (kind !== 'station' && kind !== 'pond') prop(c, k, kind);
  for (const [k, kind] of things) if (kind === 'tunnel') prop(c, k, kind);

  smoke = smoke.filter((p) => {
    p.l -= dt * .8; p.y -= dt * 26; p.x += Math.sin(p.y * .05) * dt * 14; p.r += dt * T * .14;
    c.fillStyle = `${p.col ?? 'rgba(255,255,255,'}${Math.max(0, p.l) * .75})`;
    c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill();
    return p.l > 0;
  });
  fx.draw(c, dt);
  if (last !== null && tool === 'track') {
    const [x, y] = at(X(last) + .5, Y(last) + .5);
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, T * .42 + Math.sin(t * 8) * 3, 0, 7); c.stroke();
  }
}, { resize: () => S && fit() });

function fit() {
  const w = S.w, hh = S.h;
  tall = hh > w * 1.05;
  const a = tall ? ROWS : COLS, b = tall ? COLS : ROWS, low = tools.offsetHeight + 28, top = w < 560 ? 78 : 56;
  T = Math.min((w - 30) / a, (hh - 12 - top - low) / b);
  ox = (w - T * a) / 2;
  oy = top + (hh - 12 - top - low - T * b) / 2;
}

let down = null, didMove = false;
const rub = (k) => {
  if (things.delete(k)) { sfx('pop', { vol: .5 }); return; }
  const q = track.get(k);
  if (!q) return;
  for (const d of sides(q.m)) {
    const n = key(X(k) + DX[d], Y(k) + DY[d]), o = track.get(n);
    if (o) { o.m &= ~(1 << opp(d)); if (!o.m) track.delete(n); }
  }
  track.delete(k);
  sfx('piece-slide', { vol: .4 });
};

drag(S.canvas, {
  down: (x, y) => {
    const k = cellAt(x, y); down = k; didMove = false;
    if (k === null) return;
    if (tool === 'track') last = k;
    else if (tool === 'rub') { remember(); rub(k); }
  },
  move: (x, y) => {
    const k = cellAt(x, y);
    if (k === null || k === down && !didMove) return;
    if (tool === 'rub') { if (track.has(k) || things.has(k)) rub(k); didMove = true; return; }
    if (tool !== 'track' || last === null || k === last) return;
    if (!didMove) remember();
    didMove = true;
    let guard = 0;
    while (last !== k && guard++ < 30) {
      const dx = X(k) - X(last), dy = Y(k) - Y(last), d = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 1 : 3) : dy > 0 ? 2 : 0;
      join(last, d);
      last = key(X(last) + DX[d], Y(last) + DY[d]);
      sfx('piece-place', { vol: .35, rate: rnd(.9, 1.2) });
    }
    if (!trains.length) addTrain();
  },
  up: (x, y) => {
    const k = down; last = null; down = null;
    if (k === null) return;
    if (didMove || tool === 'rub') { keepIt(); return; }
    const near = trains.find((q) => q.trail[0] && Math.hypot(...[0, 1].map((i) => at(q.trail[0][0], q.trail[0][1])[i] - [x, y][i])) < T * .8);
    if (near) { near.go = !near.go; near.hop = near.go ? .6 : 0; sfx('train-toot'); return; }
    const q = track.get(k);
    if (tool === 'track') {
      if (q && sides(q.m).length === 3) { q.sw = (q.sw + 1) % 2; pops.set(k, .6); sfx('click-switch'); keepIt(); }
      else if (things.get(k) === 'cow') { sfx('cow'); pops.set(k, 1); }
      else if (things.get(k) === 'sheep') { sfx('sheep'); pops.set(k, 1); }
      else if (things.has(k)) { pops.set(k, 1); sfx('pop'); }
      else toast('Drag from square to square to lay track.');
      return;
    }
    remember();
    if (ON.includes(tool)) {
      const s = q && sides(q.m);
      if (!s || s.length !== 2 || s[1] !== opp(s[0])) return toast(`A ${tool} goes on a straight bit of track.`);
    } else if (q) return toast('Something is already there. Try an empty square.');
    things.set(k, tool);
    pops.set(k, 1);
    sfx(tool === 'cow' ? 'cow' : tool === 'sheep' ? 'sheep' : 'piece-place');
    keepIt();
  },
});

function layoutModal() {
  const d = modal('Carpet track layouts (12)', h('p', 'Pick a track to unroll on the carpet, then tweak it however you like!'), h('div', { class: 'pick-grid' }, PRESET_LAYOUTS.map((p) => h('button', {
    class: 'pick-card', type: 'button',
    onclick: () => {
      remember();
      applyPreset(p);
      made = { id: null, title: '', shared: false };
      keepIt();
      tell();
      kit();
      d.close();
      sfx('train-toot', { vol: .6 });
      toast(`${p.name} unrolled!`);
    },
  }, p.name, h('small', p.desc)))));
}

function themeModal() {
  const d = modal('Train themes (6)', h('p', 'Choose which trains run on your carpet railway!'), h('div', { class: 'pick-grid' }, Object.entries(TRAIN_THEMES).map(([k, v]) => h('button', {
    class: 'pick-card', type: 'button', 'aria-pressed': String(theme === k),
    onclick: () => {
      theme = k;
      keepIt();
      tell();
      kit();
      d.close();
      sfx('chime', { vol: .6 });
      toast(`All aboard the ${v.name}!`);
    },
  }, v.name, h('small', v.desc)))));
}

function sceneryModal() {
  const d = modal('Carpet scenery', h('p', 'Pick something to place on any empty square of carpet.'), h('div', { class: 'pick-grid' }, SCENERY_TOOLS.map((k) => h('button', {
    class: 'pick-card', type: 'button', 'aria-pressed': String(tool === k),
    onclick: () => {
      tool = k;
      kit();
      d.close();
      sound.tick();
      toast(`Tap an empty carpet square to place a ${TOOLS[k].toLowerCase()}.`);
    },
  }, TOOLS[k]))));
}

const kit = () => {
  const sceneryActive = SCENERY_TOOLS.includes(tool);
  tools.replaceChildren(
    ...QUICK_TOOLS.map((k) => button(TOOLS[k], () => { tool = k; kit(); sound.tick(); }, { class: 'btn soft', 'aria-pressed': String(tool === k) })),
    button(sceneryActive ? `Scenery: ${TOOLS[tool]}` : 'Scenery', sceneryModal, { class: 'btn soft', 'aria-pressed': String(sceneryActive) }),
    button('Layouts (12)', layoutModal),
    button('Trains (6)', themeModal, { class: 'btn soft' }),
    button('+ Train', () => {
      if (trains.length >= 4) { trains.length = 1; toast('Back to one train.'); }
      else if (!addTrain()) toast('Lay some track first.');
      sfx('train-toot');
      keepIt();
    }),
    button(quick > 1 ? 'Slower' : 'Faster', () => { quick = quick > 1 ? 1 : 1.9; kit(); sfx('whoosh', { vol: .4 }); }, { class: 'btn soft' }),
    button('Undo', () => {
      const p = past.pop();
      if (p) {
        const n = trains;
        unpack(JSON.parse(p));
        if (n.length && n.every((q) => track.has(q.k))) trains = n;
        keepIt();
        sfx('undo');
      }
    }, { class: 'btn soft' }),
    button('Clear', async () => {
      if (await sure('Tidy it all away?', 'The whole railway goes back in the box.', 'Tidy up')) {
        remember(); track = new Map(); things = new Map(); trains = []; keepIt();
      }
    }, { class: 'btn soft' }),
    button('Keep', async () => {
      const s = h('canvas', { width: 320, height: 210 });
      const a = tall ? [ox, oy + 60, ROWS * T, ROWS * T * .656] : [ox, oy, COLS * T, ROWS * T];
      const d = S.canvas.width / S.w;
      s.getContext('2d').drawImage(S.canvas, ...a.map((v) => v * d), 0, 0, 320, 210);
      const r = await keep('railway', { data: pack(), thumb: s.toDataURL('image/webp', .75), ...made });
      if (r) made = r;
    }),
    button('Open', () => load(), { class: 'btn soft' })
  );
  if (S) fit();
};

async function load(id) {
  try {
    const m = id ? await api(`made/${id}`) : await open('railway');
    if (!m) return;
    unpack(m.data);
    made = { id: m.mine === false ? null : m.id, title: m.title, shared: m.shared };
    past = [];
    tell();
    kit();
  } catch (e) { toast(e.message); }
}

const old = await save.get('layout', null);
if (old?.track) unpack(old); else applyPreset(PRESET_LAYOUTS[0]);
if (!trains.length) addTrain();
kit();
fit();
tell();
const go = /^#open\/(\w+)/.exec(location.hash);
if (go) load(go[1]);
