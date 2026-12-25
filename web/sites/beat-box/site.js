import { h, $, $$, ready, stage, button, keep, open, save, api, audio, sound, toast, modal, oops, rnd, pick, clamp, calm, beforeSleep, sure } from '/shared/fort.js';
import { icon } from '/shared/art.js';
import { sfx, level } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { KITS, TRACKS, MOODS, trackOf, kit } from './voices.js';
import { player } from './crew.js';
import { CATEGORIES, GROOVES, groove, blank } from './grooves.js';

await ready;
const PC = ['#ff9ad0', '#7be07a', '#5fe0ff', '#ffb02e'], L = 'ABCD', small = matchMedia('(max-width:760px)'), fx = sparks(), main = $('#main');

const normalize = (d) => {
  const crew = Array.isArray(d?.crew) && d.crew.length === 8 ? d.crew.map((k) => (k >= 0 && k < KITS.length ? k : 0)) : Array(8).fill(0);
  const stageKit = d?.stageKit >= 0 && d.stageKit < KITS.length ? d.stageKit : crew[0];
  return {
    pats: d?.pats ?? Array.from({ length: 4 }, blank),
    voice: d?.voice ?? Array(8).fill(0),
    vol: d?.vol ?? Array(8).fill(.75),
    echo: d?.echo ?? [0, 0, 0, 0, 1, 0, 0, 0],
    off: d?.off ?? Array(8).fill(0),
    bpm: d?.bpm ?? 108,
    swing: d?.swing ?? .2,
    mood: (d?.mood ?? 0) % MOODS.length,
    song: d?.song ?? [0, 0, 1, 1, 2, 0, 3, 3],
    songOn: !!d?.songOn,
    fills: d?.fills ?? true,
    crew,
    stageKit,
    grooveId: d?.grooveId ?? null,
  };
};

const fresh = (g, crew = null, stageKit = null) => {
  const k = g?.kit ?? 0;
  return normalize({
    pats: g?.pats ?? Array.from({ length: 4 }, blank),
    voice: g?.voice ?? Array(8).fill(0),
    bpm: g?.bpm ?? 108,
    swing: g?.swing ?? .2,
    mood: g?.mood ?? 0,
    crew: crew ?? Array(8).fill(k),
    stageKit: stageKit ?? k,
    grooveId: g?.id ?? null,
  });
};

const old = await save.get('draft');
let b = old?.b ? normalize(old.b) : fresh(groove(rnd, pick));
let made = old?.made ?? { id: null, title: '', shared: false };
let past = [], cur = 0, soon = null, tr = 4, panel = 'pads', half = 0, wild = false, rec = false;
let grooveCat = 'dance', pairBand = true;
let playing = false, step = 0, bar = 0, spot = 0, at = 0, clock = 0, fill = false, filling = false, K = null, queue = [], times = [], nowStep = -1, spotAt = -1, t = 0;
const pulse = Array(8).fill(0), rows = Array(8).fill(0), floor = Array.from({ length: 16 }, () => [0, '#fff']);

const draft = () => { clearTimeout(draft.t); draft.t = setTimeout(putDraft, 900); };
const putDraft = () => save.set('draft', { b, made });
beforeSleep(() => { stop(); return putDraft(); });
const remember = () => { past.push(JSON.stringify([b, cur])); if (past.length > 60) past.shift(); };
function undo() {
  if (!past.length) return toast('Nothing to undo yet.');
  const [prevB, prevCur] = JSON.parse(past.pop());
  b = normalize(prevB); cur = prevCur;
  sfx('undo'); tune(); ui(); draft();
}

// ---------- keeping time. Notes are booked a little ahead on the sound card's own clock, so a busy page cannot make them late.
const band = () => { if (!K) { const a = audio(); K = kit(a, a.destination); K.fetchZoo(); tune(); } return K; };
function tune() { if (!K) return; b.vol.forEach((v, i) => { K.level(i, v * 1.15); K.echoes(i, b.echo[i]); }); K.loud(level.sfx * .82); K.beat(60 / b.bpm); }
const stepLen = () => 60 / b.bpm / 4, late = (s) => (s % 2 ? stepLen() * b.swing * .5 : 0);
const FILL = [[1, 8, .5], [1, 9, .45], [1, 10, .65], [0, 10, .9], [1, 11, .6], [1, 12, .8], [6, 12, .8], [1, 13, .75], [0, 13, .8], [1, 14, .95], [6, 14, .9], [1, 15, 1], [2, 15, .8]];

function hit(i, row, when, v = 1, q = null) {
  if (b.off[i]) return;
  K.hit(i, b.voice[i], row, when, v * rnd(.93, 1), b.mood, bar, b.crew[i]);
  queue.push({ t: when, i, row, s: q });
}

function tick() {
  const a = audio(); if (at < a.currentTime - .25) at = a.currentTime + .05; K.loud(level.sfx * .82);
  while (at < a.currentTime + .14) {
    if (step === 0) {
      if (b.songOn) {
        const list = b.song.map((v, i) => [v, i]).filter(([v]) => v >= 0);
        if (list.length) { spot %= list.length; cur = list[spot][0]; spotAt = list[spot][1]; spot++; later(at, ui); }
      } else if (soon !== null) { cur = soon; soon = null; later(at, ui); }
      filling = fill || (b.fills && bar % 4 === 3);
      if (fill) later(at, () => { fill = false; ui(); });
    }
    const when = at + late(step), P = b.pats[cur];
    times.push([when, cur, step]); if (times.length > 24) times.shift();
    queue.push({ t: when, i: -1, s: step });
    for (let i = 0; i < 8; i++) {
      if (filling && step >= 8 && i < 2) continue;
      const m = P[i][step];
      if (m) for (let r = 0; r < TRACKS[i].rows; r++) if (m & 1 << r) hit(i, r, when, step % 4 === 0 ? 1 : .84, step);
    }
    if (filling) for (const [i, s, v] of FILL) if (s === step) hit(i, 0, when, v, step);
    if (step === 0 && bar && (bar % 4 === 0) && b.fills) hit(2, 1, when, .8, 0);
    at += stepLen(); step = (step + 1) % 16; if (!step) bar++;
  }
}

const later = (when, fn) => queue.push({ t: when, i: -2, fn });
function play() { band(); if (playing) return stop(); playing = true; step = bar = spot = 0; at = audio().currentTime + .08; clock = setInterval(tick, 25); tick(); ui(); }
function stop() { playing = false; clearInterval(clock); queue = queue.filter((q) => q.i === -2); nowStep = -1; spotAt = -1; $$('.now').forEach((e) => e.classList.remove('now')); ui(); }
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) stop(); });

const jam = (i, row) => {
  band();
  K.hit(i, b.voice[i], row, audio().currentTime + .005, 1, b.mood, bar, b.crew[i]);
  pulse[i] = 1; rows[i] = row; bits(i, row);
  if (rec && playing) {
    const n = audio().currentTime - .02;
    const best = times.reduce((p, q) => (Math.abs(q[0] - n) < Math.abs(p[0] - n) ? q : p), times[0]);
    if (best) { remember(); b.pats[best[1]][i][best[2]] |= 1 << row; draft(); }
  }
};

// ---------- the show
let thump = 0, spotXY = Array(8).fill([0, 0, 1]), sky = null, skyKit = -1, skyW = 0, skyH = 0;
const eq = new Uint8Array(128);
const bits = (i, row) => {
  const [x, y, s] = spotXY[i], T = trackOf(b.crew, i);
  fx.burst(x + rnd(-30, 30) * s, y - 128 * s, { n: i === 4 || i === 5 ? 4 : 2, shapes: i === 4 || i === 5 ? ['note'] : i > 5 ? ['star', 'dot'] : ['dot'], colours: [T.col, '#fff'], speed: 90 + row * 14, gravity: -70, life: 1.1, size: 5 * s + 3 });
};

function makeSky(w, hh, ki) {
  skyW = w; skyH = hh; skyKit = ki;
  const KDEF = KITS[ki] ?? KITS[0];
  sky = h('canvas', { width: Math.max(1, w | 0), height: Math.max(1, hh | 0) });
  const c = sky.getContext('2d'), g = c.createLinearGradient(0, 0, 0, hh);
  g.addColorStop(0, KDEF.sky[0]); g.addColorStop(.7, KDEF.sky[1]); g.addColorStop(1, KDEF.sky[2]);
  c.fillStyle = g; c.fillRect(0, 0, w, hh);

  if (ki === 1) {
    // Arcade Bots: glowing retro grid + pixel speaker towers
    c.strokeStyle = '#32e2ff22'; c.lineWidth = 1;
    for (let x = 0; x < w; x += 36) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, hh * .7); c.stroke(); }
    for (let y = 0; y < hh * .7; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    for (const s of [-1, 1]) {
      const x = s < 0 ? 0 : w, q = Math.min(115, w * .13);
      c.fillStyle = '#081028'; c.beginPath(); c.roundRect(x - q, hh * .12, q * 2, hh * .58, 12); c.fill();
      c.strokeStyle = '#32e2ff66'; c.lineWidth = 3; c.stroke();
      for (const [y, r] of [[.28, .28], [.52, .48]]) {
        c.fillStyle = '#18356b'; c.beginPath(); c.arc(x - s * q * .42, hh * y, q * r * .8, 0, 7); c.fill();
        c.strokeStyle = '#ff5f98'; c.lineWidth = 3; c.stroke();
      }
    }
  } else if (ki === 2) {
    // Woodland Folk: cozy forest tree trunks & leafy canopies at edges + firefly stars
    c.fillStyle = '#ffe99955';
    for (let i = 0; i < 24; i++) {
      c.beginPath(); c.arc(((i * 97) % 100) / 100 * w, ((i * 53) % 62) / 100 * hh, 2 + (i % 3), 0, 7); c.fill();
    }
    for (const s of [-1, 1]) {
      const x = s < 0 ? 0 : w, q = Math.min(115, w * .14);
      c.fillStyle = '#14332a'; c.fillRect(x - q * .7, hh * .08, q * 1.4, hh * .65);
      c.fillStyle = '#245746';
      for (const [oy, r] of [[.12, .9], [.26, .75], [.42, .65]]) {
        c.beginPath(); c.arc(x - s * q * .35, hh * oy, q * r, 0, 7); c.fill();
      }
    }
  } else {
    // Fort Band: classic disco speaker towers
    for (const s of [-1, 1]) {
      const x = s < 0 ? 0 : w, q = Math.min(120, w * .14);
      c.fillStyle = '#0d0726'; c.beginPath(); c.roundRect(x - q, hh * .12, q * 2, hh * .6, 16); c.fill();
      for (const [y, r] of [[.27, .3], [.52, .52]]) {
        c.fillStyle = '#2c1c60'; c.beginPath(); c.arc(x - s * q * .42, hh * y, q * r * .8, 0, 7); c.fill();
        c.fillStyle = '#5a3fb0'; c.beginPath(); c.arc(x - s * q * .42, hh * y, q * r * .34, 0, 7); c.fill();
      }
    }
  }
}

const show = h('div', { class: 'stage' }), box = h('div', { class: 'box' }), club = h('div', { class: 'club' }, show, box);
main.append(club);

const V = stage(show, (c, w, hh, dt) => {
  t += dt;
  const a = playing || queue.length ? audio() : null, n = a ? a.currentTime - (a.outputLatency || 0) : 0;
  queue.sort((x, y) => x.t - y.t);
  while (queue.length && queue[0].t <= n) {
    const q = queue.shift();
    if (q.fn) q.fn();
    else if (q.i < 0) mark(q.s);
    else { pulse[q.i] = 1; rows[q.i] = q.row; floor[q.s] = [1, trackOf(b.crew, q.i).col]; bits(q.i, q.row); if (q.i === 0) thump = 1; }
  }
  thump *= .9 ** (dt * 60);
  if (!sky || skyKit !== b.stageKit || Math.abs(skyW - w) > 2 || Math.abs(skyH - hh) > 2) makeSky(w, hh, b.stageKit);
  c.drawImage(sky, 0, 0, w, hh);
  const f = hh * .7, KDEF = KITS[b.stageKit] ?? KITS[0];

  const E = K && playing ? (K.ear.getByteFrequencyData(eq), eq) : null, bars = Math.min(44, Math.floor(w / 24));
  for (let i = 0; i < bars; i++) {
    const v = E ? E[Math.floor(2 + i * 60 / bars)] / 255 : .1 + .08 * Math.sin(t * 2 + i * .5), bh = 10 + v * f * .8, x = w * i / bars;
    for (let y = 0; y < bh; y += 13) { c.globalAlpha = .16 + .3 * y / (f * .8); c.fillStyle = PC[(cur + Math.floor(y / 60)) % 4]; c.fillRect(x + 3, f - y - 11, w / bars - 6, 9); }
  }
  c.globalAlpha = 1;

  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) {
    const x = w * (i + .5) / 4, l = Math.sin(t * (calm ? .3 : .9) + i * 1.8) * .4, g = c.createLinearGradient(0, 0, 0, hh);
    g.addColorStop(0, PC[(cur + i) % 4] + (playing ? '88' : '44')); g.addColorStop(1, PC[(cur + i) % 4] + '00');
    c.fillStyle = g; c.beginPath(); c.moveTo(x, -10); c.lineTo(x + l * hh - 70 - thump * 34, hh); c.lineTo(x + l * hh + 70 + thump * 34, hh); c.fill();
  }
  c.globalCompositeOperation = 'source-over';

  for (let r = 0; r < 4; r++) {
    for (let i = 0; i < 16; i++) {
      const y0 = f + (hh - f) * (r / 4) ** 1.3, y1 = f + (hh - f) * ((r + 1) / 4) ** 1.3;
      const z = (y) => .72 + .5 * (y - f) / (hh - f), X = (k, y) => w / 2 + (k / 16 - .5) * w * 1.1 * z(y), [v, col] = floor[i];
      c.fillStyle = i === nowStep ? '#ffffff' : v > .06 ? col : (i + r) % 2 ? KDEF.floor[0] : KDEF.floor[1];
      c.globalAlpha = i === nowStep ? .5 : v > .06 ? .3 + v * .7 : 1;
      c.beginPath(); c.moveTo(X(i, y0) + 1, y0 + 1); c.lineTo(X(i + 1, y0) - 1, y0 + 1); c.lineTo(X(i + 1, y1) - 1, y1 - 1); c.lineTo(X(i, y1) + 1, y1 - 1); c.fill();
    }
  }
  c.globalAlpha = 1;
  for (const q of floor) q[0] *= .9 ** (dt * 60);

  stageOrb(c, w / 2, Math.min(46, hh * .16), Math.min(26, hh * .08), b.stageKit);

  const two = w < 700 || wild;
  for (let i = 0; i < 8; i++) {
    const per = two ? 4 : 8, col = i % per, row = Math.floor(i / per);
    const s = Math.min(w / per / 134, two ? hh / 330 : hh / 215, 2);
    const x = w * (col + .5) / per, y = two ? (row ? hh - 24 : hh * .5 + 2) : hh - 26 - Math.sin((col + .5) / 8 * Math.PI) * hh * .05;
    const T = trackOf(b.crew, i);
    spotXY[i] = [x, y, s];
    if (i === tr && !wild) {
      c.strokeStyle = T.col; c.lineWidth = 5; c.beginPath(); c.ellipse(x, y + 3, 60 * s, 13 * s, 0, 0, 7); c.stroke();
    }
    pulse[i] *= .86 ** (dt * 60);
    player(c, i, x, y, s, { b: Math.min(1, pulse[i]), t: t + i * .7, off: b.off[i], row: rows[i] }, b.crew[i]);
    c.font = `400 ${two ? 13 : 15}px "Bagel Fat One"`; c.textAlign = 'center';
    c.fillStyle = b.off[i] ? '#ffffff99' : '#fff';
    c.fillText(b.off[i] ? 'asleep' : T.name, x, y + 19);
  }
  fx.draw(c, dt);
}, { resize: (w, hh) => makeSky(w, hh, b.stageKit) });

function stageOrb(c, x, y, r, ki) {
  c.strokeStyle = '#fff6'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y - r); c.stroke();
  if (ki === 1) {
    // Arcade neon ringed planet
    const g = c.createRadialGradient(x - r * .3, y - r * .3, 1, x, y, r);
    g.addColorStop(0, '#fff'); g.addColorStop(.5, '#32e2ff'); g.addColorStop(1, '#5a3fb0');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.strokeStyle = '#ff5f98'; c.lineWidth = 3;
    c.beginPath(); c.ellipse(x, y, r * 1.6, r * .4, Math.sin(t) * .2, 0, 7); c.stroke();
  } else if (ki === 2) {
    // Woodland glowing moon lantern
    const g = c.createRadialGradient(x, y, 2, x, y, r * 1.4);
    g.addColorStop(0, '#fffbe0'); g.addColorStop(.65, '#ffd23a'); g.addColorStop(1, '#ffd23a00');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 1.4, 0, 7); c.fill();
    c.fillStyle = '#fff5b8'; c.beginPath(); c.arc(x, y, r * .92, 0, 7); c.fill();
  } else {
    // Fort Band disco mirror ball
    const g = c.createRadialGradient(x - r * .4, y - r * .4, 1, x, y, r);
    g.addColorStop(0, '#fff'); g.addColorStop(.6, '#b9a8f0'); g.addColorStop(1, '#5a3fb0');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    for (let i = 0; i < 26; i++) {
      const la = (i % 5 - 2) * .5, lo = i * 1.3 + t * (playing ? 1.4 : .4), z = Math.cos(lo);
      if (z < 0) continue;
      c.fillStyle = PC[i % 4]; c.globalAlpha = z * (.4 + .6 * Math.abs(Math.sin(t * 3 + i)));
      c.fillRect(x + Math.sin(lo) * Math.cos(la) * r - 2, y + Math.sin(la) * r - 2, 5 * z, 5);
    }
    c.globalAlpha = 1;
  }
}

V.canvas.addEventListener('pointerdown', (e) => {
  const r = V.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  let best = -1, bd = 99;
  spotXY.forEach(([X, Y, s], i) => { const d = Math.hypot(x - X, (y - Y + 55 * s) * .8) / s; if (d < Math.min(bd, 78)) { bd = d; best = i; } });
  if (best < 0) return fx.burst(x, y);
  if (b.off[best]) { b.off[best] = 0; sfx('pop'); }
  jam(best, rows[best] % TRACKS[best].rows);
  if (!wild && tr !== best) { tr = best; if (panel !== 'mix' && panel !== 'live' && panel !== 'band') panel = 'pads'; }
  ui(); draft();
});

// ---------- the pads & controls
let painting = null;
const mark = (s) => {
  nowStep = s;
  if (panel === 'pads') $$('.pad16').forEach((e) => e.classList.toggle('now', e.at[1] === s));
  if (panel === 'song') $$('.slots button').forEach((e, i) => e.classList.toggle('now', i === spotAt));
};
const set = (el, on) => {
  const [r, s] = el.at, P = b.pats[cur][tr];
  if (!!(P[s] & 1 << r) === on) return;
  P[s] = on ? P[s] | 1 << r : P[s] & ~(1 << r);
  el.classList.toggle('on', on);
  if (on && !playing) {
    band();
    if (!b.off[tr]) { K.hit(tr, b.voice[tr], r, audio().currentTime + .005, 1, b.mood, 0, b.crew[tr]); pulse[tr] = 1; rows[tr] = r; bits(tr, r); }
  }
  draft();
};
box.addEventListener('pointerdown', (e) => { if (!e.target.at) return; e.preventDefault(); e.target.releasePointerCapture?.(e.pointerId); remember(); painting = !e.target.classList.contains('on'); set(e.target, painting); });
box.addEventListener('pointermove', (e) => { if (painting === null) return; const el = document.elementFromPoint(e.clientX, e.clientY); if (el?.at) set(el, painting); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { painting = null; });

const ROWNAME = (i, r) => {
  const T = trackOf(b.crew, i);
  return T.rowNames?.[r] ?? `note ${r + 1}`;
};

const jamQuiet = (slot = tr) => {
  band();
  K.hit(slot, b.voice[slot], Math.min(1, TRACKS[slot].rows - 1), audio().currentTime + .01, 1, b.mood, 0, b.crew[slot]);
  pulse[slot] = 1; bits(slot, 0);
};

function padsPanel() {
  const T = trackOf(b.crew, tr), two = small.matches, n = two ? 8 : 16;
  const from = two && T.rows > 1 ? half * 8 : 0, upto = two && T.rows > 1 ? from + 8 : 16;
  const P = b.pats[cur][tr], cells = [], list = [];
  if (T.rows === 1 && two) for (let s = 0; s < 16; s++) list.push([0, s]);
  else for (let r = T.rows - 1; r >= 0; r--) for (let s = from; s < upto; s++) list.push([r, s]);
  for (const [r, s] of list) {
    const el = h('button', {
      type: 'button',
      class: `pad16 ${s % 4 === 0 ? 'b' : ''} ${P[s] & 1 << r ? 'on' : ''}`,
      'aria-label': `${T.name} ${ROWNAME(tr, r)}, beat ${s + 1}`,
      onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); remember(); set(el, !el.classList.contains('on')); } },
    });
    el.at = [r, s]; cells.push(el);
  }
  const hgt = { 1: two ? 58 : 74, 2: 56, 3: 46, 5: two ? 34 : 32, 7: two ? 26 : 25 }[T.rows];
  return [
    h('div', { class: 'who', style: `--c:${T.col}` },
      h('b', T.name),
      h('span', T.says),
      h('i'),
      two && T.rows > 1 && h('button', { class: 'chip', type: 'button', onclick: () => { half = 1 - half; ui(); } }, half ? '9–16' : '1–8'),
      h('button', { class: 'chip', type: 'button', 'aria-label': `Switch ${T.name} band`, onclick: () => { remember(); b.crew[tr] = (b.crew[tr] + 1) % KITS.length; sfx('pop', { vol: .5 }); jamQuiet(tr); ui(); draft(); } }, KITS[b.crew[tr]].short),
      h('button', { class: 'chip', type: 'button', onclick: () => { remember(); b.voice[tr] = (b.voice[tr] + 1) % 3; jamQuiet(tr); ui(); draft(); } }, T.voices[b.voice[tr]]),
      h('button', { class: 'chip', type: 'button', 'aria-pressed': String(!!b.off[tr]), onclick: () => { b.off[tr] = b.off[tr] ? 0 : 1; sfx(b.off[tr] ? 'close' : 'open'); ui(); draft(); } }, b.off[tr] ? 'Wake' : 'Sleep'),
      h('button', { class: 'chip', type: 'button', onclick: () => { remember(); b.pats[cur][tr].fill(0); sfx('whoosh'); ui(); draft(); } }, 'Clear')),
    h('div', { class: 'pads', style: `--n:${n};--c:${T.col};--h:${hgt}px` }, cells),
  ];
}

const slide = (el, fn, tall) => {
  const go = (e) => { const r = el.getBoundingClientRect(); fn(clamp(tall ? 1 - (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width, 0, 1)); };
  el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); go(e); });
  el.addEventListener('pointermove', (e) => { if (e.buttons) go(e); });
  return el;
};

const line = (label, v, text, fn) => {
  const say = h('b', text(v)), run = h('div', { class: 'run', role: 'slider', tabindex: 0, 'aria-label': label, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(v * 100), style: `--v:${v}` }, say);
  const put = (x) => { v = clamp(x, 0, 1); run.style.setProperty('--v', v); run.setAttribute('aria-valuenow', Math.round(v * 100)); fn(v); say.textContent = text(v); draft(); };
  run.addEventListener('keydown', (e) => { const d = { ArrowRight: .05, ArrowUp: .05, ArrowLeft: -.05, ArrowDown: -.05 }[e.key]; if (d) { e.preventDefault(); put(v + d); } });
  return h('div', { class: 'sl' }, slide(run, put));
};

const mixPanel = () => [h('div', { class: 'mix' },
  Array.from({ length: 8 }, (_, i) => {
    const T = trackOf(b.crew, i);
    const tube = h('div', { class: 'tube', role: 'slider', tabindex: 0, 'aria-label': `${T.name} loudness`, 'aria-valuenow': Math.round(b.vol[i] * 100), style: `--v:${b.vol[i]}` });
    const put = (v) => { b.vol[i] = clamp(v, 0, 1); tube.style.setProperty('--v', b.vol[i]); tube.setAttribute('aria-valuenow', Math.round(b.vol[i] * 100)); tune(); draft(); };
    tube.addEventListener('keydown', (e) => { const d = { ArrowUp: .08, ArrowDown: -.08 }[e.key]; if (d) { e.preventDefault(); put(b.vol[i] + d); } });
    return h('div', { class: 'fad', style: `--c:${T.col}` }, slide(tube, put, true), T.name, h('button', { class: 'chip', type: 'button', 'aria-pressed': String(!!b.echo[i]), onclick: () => { b.echo[i] = b.echo[i] ? 0 : 1; band(); tune(); ui(); draft(); } }, 'Echo'));
  }),
  h('div', { class: 'lines' },
    line('Speed', (b.bpm - 60) / 110, (v) => `Speed ${Math.round(60 + v * 110)}`, (v) => { b.bpm = Math.round(60 + v * 110); tune(); }),
    line('Swing', b.swing, (v) => (v < .08 ? 'Straight' : v < .4 ? 'A bit of swing' : v < .75 ? 'Swinging' : 'Very wobbly'), (v) => { b.swing = v; }),
    h('button', { class: 'chip', type: 'button', style: '--c:#ffd23a', onclick: () => { b.mood = (b.mood + 1) % MOODS.length; band(); [0, 1, 2].forEach((r, j) => K.hit(4, b.voice[4], r * 2, audio().currentTime + .02 + j * .09, .8, b.mood, 0, b.crew[4])); ui(); draft(); } }, `Mood: ${MOODS[b.mood].name}`),
    h('button', { class: 'chip', type: 'button', 'aria-pressed': String(b.fills), onclick: () => { b.fills = !b.fills; ui(); draft(); } }, b.fills ? 'Fills by itself' : 'No fills')))];

const livePanel = () => [
  h('div', { class: 'who', style: '--c:#fff' }, h('b', 'Play along'), h('span', 'Bash these, or press 1 to 8. Slide along one for other notes.'), h('i'), h('button', { class: 'chip', type: 'button', style: '--c:#ff5f5f', 'aria-pressed': String(rec), onclick: () => { rec = !rec; if (rec && !playing) play(); sfx(rec ? 'countdown' : 'tick'); ui(); } }, rec ? 'Recording' : 'Record')),
  h('div', { class: 'live' }, Array.from({ length: 8 }, (_, i) => {
    const T = trackOf(b.crew, i);
    let last = -1;
    const el = h('button', { class: 'hitme', type: 'button', style: `--c:${T.col}` }, T.name, h('small', `press ${i + 1}`));
    const go = (e) => { const r = el.getBoundingClientRect(), row = clamp(Math.floor((e.clientX - r.left) / r.width * T.rows), 0, T.rows - 1); if (row !== last) { last = row; jam(i, row); } };
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('down'); last = -1; go(e); });
    el.addEventListener('pointermove', (e) => { if (el.classList.contains('down')) go(e); });
    for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => el.classList.remove('down'));
    el.dataset.i = i; return el;
  })),
];

const songPanel = () => [
  h('div', { class: 'who', style: '--c:#fff' }, h('b', 'Make a whole song'), h('span', 'Tap a square to change its letter.'), h('i'), h('button', { class: 'chip', type: 'button', 'aria-pressed': String(b.songOn), onclick: () => { b.songOn = !b.songOn; spot = 0; spotAt = -1; sfx('good'); if (b.songOn && !playing) play(); ui(); draft(); } }, b.songOn ? 'Playing as a song' : 'Play as a song')),
  h('div', { class: 'slots' }, b.song.map((v, i) => h('button', { type: 'button', class: v < 0 ? 'none' : i === spotAt ? 'now' : '', style: v < 0 ? '' : `--c:${PC[v]}`, 'aria-label': `Square ${i + 1}: ${v < 0 ? 'nothing' : L[v]}`, onclick: () => { remember(); b.song[i] = v === 3 ? -1 : v + 1; if (b.song.every((x) => x < 0)) b.song[i] = 0; sound.chime(b.song[i] + 1); ui(); draft(); } }, v < 0 ? '-' : L[v]))),
];

function switchBand(ki) {
  remember();
  b.crew = Array(8).fill(ki);
  b.stageKit = ki;
  band();
  sfx('sparkle', { vol: .45 });
  for (let i = 0; i < 8; i++) pulse[i] = .8;
  toast(`${KITS[ki].name} on stage!`);
  ui(); draft();
}

function bandPanel() {
  const allSame = b.crew.every((k) => k === b.crew[0]) ? b.crew[0] : -1;
  return [
    h('div', { class: 'kitbar' },
      KITS.map((KDEF, ki) => h('button', {
        class: 'kitbtn', type: 'button', style: `--c:${KDEF.accent}`,
        'aria-pressed': String(allSame === ki),
        onclick: () => switchBand(ki),
      }, small.matches ? KDEF.short : KDEF.name, h('small', KDEF.tagline))),
      h('button', {
        class: 'chip', type: 'button',
        onclick: () => {
          remember();
          b.crew = b.crew.map(() => Math.floor(rnd(0, KITS.length)));
          b.stageKit = Math.floor(rnd(0, KITS.length));
          band(); sfx('shuffle', { vol: .55 });
          for (let i = 0; i < 8; i++) pulse[i] = .9;
          toast('Supergroup mixed!');
          ui(); draft();
        },
      }, 'Mix!')),
    h('div', { class: 'crewgrid' }, Array.from({ length: 8 }, (_, i) => {
      const T = trackOf(b.crew, i), KDEF = KITS[b.crew[i]];
      return h('button', {
        class: 'crewpick', type: 'button', style: `--c:${T.col}`,
        'aria-label': `Swap ${T.name} (${KDEF.name})`,
        onclick: () => {
          remember();
          b.crew[i] = (b.crew[i] + 1) % KITS.length;
          tr = i;
          sfx('pop', { vol: .45 });
          jamQuiet(i);
          ui(); draft();
        },
      }, h('b', T.name), h('small', `${KDEF.short} · ${T.says}`));
    })),
  ];
}

function applyGroove(id) {
  remember();
  const g = groove(rnd, pick, id);
  const keepVol = b.vol;
  const crew = pairBand ? Array(8).fill(g.kit) : [...b.crew];
  const stageKit = pairBand ? g.kit : b.stageKit;
  b = { ...fresh(g, crew, stageKit), vol: keepVol, song: b.song, fills: b.fills };
  made = { id: null, title: '', shared: false };
  cur = 0; soon = null;
  band(); tune();
  sfx('magic', { vol: .45 });
  toast(`${g.name} · ${KITS[b.stageKit].short} · ${g.bpm} BPM`);
  if (!playing) play();
  ui(); draft();
}

function groovesPanel() {
  const list = grooveCat === 'all' ? GROOVES : GROOVES.filter((g) => g.cat === grooveCat);
  return [
    h('div', { class: 'cats' },
      CATEGORIES.map((c) => h('button', {
        class: 'chip', type: 'button', 'aria-pressed': String(grooveCat === c.id),
        onclick: () => { grooveCat = c.id; sfx('click-switch', { vol: .4 }); ui(); },
      }, `${c.name}`)),
      h('button', {
        class: 'chip', type: 'button', 'aria-pressed': String(grooveCat === 'all'),
        onclick: () => { grooveCat = 'all'; sfx('click-switch', { vol: .4 }); ui(); },
      }, `All (${GROOVES.length})`),
      h('i'),
      h('button', {
        class: 'chip', type: 'button', style: '--c:#5fe0ff', 'aria-pressed': String(pairBand),
        onclick: () => { pairBand = !pairBand; sfx('click-switch', { vol: .4 }); ui(); },
      }, small.matches ? (pairBand ? '+Band' : 'Keep band') : (pairBand ? 'Match band' : 'Keep my band'))),
    h('div', { class: 'ggrid' }, list.map((g) => {
      const KDEF = KITS[g.kit];
      const midBpm = Math.round((g.bpm[0] + g.bpm[1]) / 2);
      return h('button', {
        class: 'gcard', type: 'button', style: `--c:${KDEF.accent}`,
        'aria-pressed': String(b.grooveId === g.id),
        onclick: () => applyGroove(g.id),
      }, h('b', g.name), h('small', `${KDEF.short} · ${midBpm} BPM`));
    })),
  ];
}

function ui() {
  club.classList.toggle('wild', wild);
  if (wild) {
    box.replaceChildren(h('div', { class: 'deck' }, playBtn(), button('Fill', doFill, { class: 'btn hot' }), pats(), button('Back to the box', () => { wild = false; sfx('close'); ui(); })));
    return;
  }
  const f = document.activeElement?.at;
  const tabLabels = {
    pads: 'Pads',
    live: small.matches ? 'Jam' : 'Play along',
    mix: small.matches ? 'Mix' : 'Mixer',
    song: 'Song',
    band: 'Band',
    beats: small.matches ? 'Beats' : 'Grooves',
  };
  box.replaceChildren(
    h('div', { class: 'deck' },
      playBtn(),
      pats(),
      button(fill ? 'Here it comes' : 'Fill', doFill, { class: 'btn hot' }),
      button(small.matches ? 'Surprise' : 'Surprise me', surprise, { class: 'btn dim' }),
      button('Undo', undo, { class: 'btn dim' }),
      button(small.matches ? 'Show' : 'Show time', () => { wild = true; if (!playing) play(); sfx('applause', { vol: .4 }); ui(); }, { class: 'btn dim' }),
      button('Keep', keepIt),
      button('More', more, { class: 'btn dim' })),
    h('div', { class: 'modes' }, Object.entries(tabLabels).map(([k, n]) => h('button', { type: 'button', 'aria-pressed': String(k === panel), onclick: () => { panel = k; sfx('click-switch'); ui(); } }, n))),
    h('div', { class: 'desk' }, ...{ pads: padsPanel, live: livePanel, mix: mixPanel, song: songPanel, band: bandPanel, beats: groovesPanel }[panel]()));
  if (f && panel === 'pads') $$('.pad16').find((e) => e.at[0] === f[0] && e.at[1] === f[1])?.focus();
}

const playBtn = () => h('button', { class: 'play', type: 'button', 'aria-label': playing ? 'Stop' : 'Play', svg: playing ? icon.stop : icon.play, onclick: play });
const pats = () => h('div', { class: 'pats' }, [0, 1, 2, 3].map((i) => h('button', { type: 'button', style: `--c:${PC[i]}`, class: soon === i ? 'soon' : '', 'aria-label': `Pattern ${L[i]}`, 'aria-pressed': String(i === cur), onclick: () => { b.songOn = false; if (playing) soon = i === cur ? null : i; else cur = i; ui(); } }, L[i])));
const doFill = () => { if (!playing) play(); fill = true; ui(); };

function surprise() {
  const pool = GROOVES.filter((g) => g.id !== b.grooveId);
  const chosen = pick(pool.length ? pool : GROOVES);
  applyGroove(chosen.id);
}

function more() {
  const d = modal('More',
    h('p', 'Tap a musician to edit their squares, switch between 3 bands (24 musicians!) in Band, or pick any of 18 rhythms in Grooves.'),
    h('div', { class: 'row' },
      button('Open one of mine', async () => { d.close(); const r = await open('beatbox'); if (r) load(r); }, { class: 'btn soft' }),
      cur > 0 && button(`Copy A into ${L[cur]}`, () => { remember(); b.pats[cur] = structuredClone(b.pats[0]); d.close(); sfx('stamp'); ui(); draft(); }, { class: 'btn soft' }),
      button('Everybody up', () => { b.off.fill(0); d.close(); ui(); draft(); }, { class: 'btn soft' }),
      button('Start from nothing', async () => {
        d.close();
        if (!await sure('Clear every pattern?', 'All four go quiet. Undo brings them back.', 'Clear them')) return;
        remember(); b = fresh(null, [...b.crew], b.stageKit); made = { id: null, title: '', shared: false }; stop(); ui(); draft();
      }, { class: 'btn soft' })));
}

function thumb() {
  const cv = h('canvas', { width: 280, height: 190 }), c = cv.getContext('2d');
  c.fillStyle = KITS[b.stageKit]?.accent ?? '#ff4f8b'; c.fillRect(0, 0, 280, 190);
  c.fillStyle = '#1c1240'; c.beginPath(); c.roundRect(10, 62, 260, 118, 14); c.fill();
  b.pats[cur].forEach((P, i) => {
    const T = trackOf(b.crew, i);
    P.forEach((m, s) => { c.fillStyle = m ? T.col : s % 4 ? '#35276b' : '#4a3990'; c.beginPath(); c.roundRect(20 + s * 15.1, 72 + i * 12.7, 12.5, 10, 3); c.fill(); });
  });
  [0, 4, 6, 3].forEach((i, k) => player(c, i, 44 + k * 64, 60, .44, { b: .5, t: 1, off: 0, row: 0 }, b.crew[i]));
  return cv.toDataURL('image/webp', .88);
}

async function keepIt() { const r = await keep('beatbox', { data: b, thumb: thumb(), ...made }); if (r) { made = r; draft(); } }
function load(r) { b = normalize(structuredClone(r.data)); made = { id: r.mine === false ? null : r.id, title: r.title, shared: !!r.shared }; past = []; cur = 0; soon = null; tune(); ui(); if (navigator.userActivation?.hasBeenActive && !playing) play(); }
const fromHash = async () => { const id = /^#open\/(\d+)/.exec(location.hash)?.[1]; if (id) try { load(await api(`made/${id}`)); } catch (e) { oops(e); } };
addEventListener('hashchange', fromHash);

addEventListener('keydown', (e) => {
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || $('dialog[open]')) return;
  if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); return undo(); }
  if (e.repeat) return;
  const n = +e.key;
  if (n >= 1 && n <= 8) {
    jam(n - 1, TRACKS[n - 1].rows > 1 ? pick([...Array(TRACKS[n - 1].rows).keys()]) : 0);
    const el = $(`.hitme[data-i="${n - 1}"]`);
    if (el) { el.classList.add('down'); setTimeout(() => el.classList.remove('down'), 120); }
  } else if (e.key === ' ' && !/BUTTON|A/.test(e.target.tagName) && e.target.getAttribute('role') !== 'slider') {
    e.preventDefault(); play();
  }
});

small.addEventListener('change', ui);
ui();
fromHash();
