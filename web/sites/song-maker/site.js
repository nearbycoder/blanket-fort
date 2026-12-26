import { h, $, ready, stage, save, keep, open, api, audio, button, modal, toast, pick, rnd, clamp, calm, sure, oops, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { bunny } from '/shared/art.js';
import { picture, stamp, sparks, shape } from '/shared/scenery.js';
import { SCALES, SONGS, groove } from './songs.js';
await ready;

const COL = ['#ff6b8b', '#ff8a5c', '#ffb03a', '#ffe03a', '#b6e34a', '#5fd67a', '#3fd0c0', '#4aa8ff', '#7a86ff', '#a96bff', '#e36bdc'];
const DRUMS = ['Boom', 'Snap', 'Tss', 'Pop'], DC = ['#ff5f5f', '#ffd66b', '#9df0ff', '#ff9ad0'];
const GROOVES = ['basic', 'march', 'bouncy', 'chill'];

let scale = 'pentatonic', steps = 16, on = new Set(), drum = new Set(), drumOn = true, grooveIdx = 0;
let voice = 'choir', bpm = 110, playing = false, at = -1, made = { id: null, title: '' }, t = 0;
const fx = sparks(), sing = Array(11).fill(0), thump = [0, 0, 0, 0];
const curScale = () => SCALES[scale] ?? SCALES.pentatonic;

// ---------- the sounds, all made from scratch (11 Web Audio instruments!)
let noise;
const hiss = (a) => {
  if (!noise) {
    noise = a.createBuffer(1, a.sampleRate, a.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = a.createBufferSource();
  s.buffer = noise;
  return s;
};
let bus;
const out = (a) => {
  if (!bus) {
    bus = a.createGain();
    bus.gain.value = .55;
    const c = a.createDynamicsCompressor(), d = a.createDelay(), f = a.createGain();
    d.delayTime.value = .19;
    f.gain.value = .2;
    bus.connect(c);
    bus.connect(d);
    d.connect(f);
    f.connect(d);
    f.connect(c);
    c.connect(a.destination);
  }
  return bus;
};
const env = (a, w, vol, attack, len) => {
  const g = a.createGain();
  g.gain.setValueAtTime(.0001, w);
  g.gain.linearRampToValueAtTime(vol, w + attack);
  g.gain.exponentialRampToValueAtTime(.0001, w + len);
  g.connect(out(a));
  return g;
};
const osc = (a, type, f, w, len, to) => {
  const o = a.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, w);
  o.connect(to);
  o.start(w);
  o.stop(w + len + .05);
  return o;
};

export const VOICES = {
  choir: ['Bunny choir', (a, f, w) => {
    const g = env(a, w, .2, .04, .55), b = a.createBiquadFilter();
    b.type = 'bandpass';
    b.frequency.setValueAtTime(700, w);
    b.frequency.linearRampToValueAtTime(1150, w + .12);
    b.Q.value = 2.4;
    b.connect(g);
    const o = osc(a, 'sawtooth', f, w, .55, b), l = a.createOscillator(), lg = a.createGain();
    l.frequency.value = 6;
    lg.gain.value = f * .012;
    l.connect(lg).connect(o.frequency);
    l.start(w);
    l.stop(w + .6);
    osc(a, 'sine', f, w, .4, env(a, w, .12, .03, .5));
  }],
  marimba: ['Marimba', (a, f, w) => {
    osc(a, 'sine', f, w, .42, env(a, w, .34, .003, .42));
    osc(a, 'triangle', f * 4, w, .07, env(a, w, .1, .002, .07));
    osc(a, 'sine', f * 2, w, .14, env(a, w, .07, .002, .14));
  }],
  bell: ['Synth bell', (a, f, w) => {
    osc(a, 'sine', f, w, 1.15, env(a, w, .24, .003, 1.15));
    osc(a, 'sine', f * 2, w, .6, env(a, w, .11, .003, .6));
    osc(a, 'sine', f * 3.01, w, .32, env(a, w, .06, .002, .32));
  }],
  guitar: ['Cosy guitar', (a, f, w) => {
    const b = a.createBiquadFilter();
    b.type = 'lowpass';
    b.frequency.setValueAtTime(Math.min(4200, f * 6), w);
    b.frequency.exponentialRampToValueAtTime(Math.max(320, f * 1.4), w + .45);
    b.connect(env(a, w, .26, .004, .65));
    osc(a, 'sawtooth', f, w, .65, b);
    osc(a, 'triangle', f * 2, w, .22, env(a, w, .05, .002, .22));
  }],
  flute: ['Flute', (a, f, w) => {
    const g = env(a, w, .22, .05, .58);
    const o = osc(a, 'sine', f, w, .58, g);
    const l = a.createOscillator(), lg = a.createGain();
    l.frequency.value = 5.2;
    lg.gain.value = f * .008;
    l.connect(lg).connect(o.frequency);
    l.start(w);
    l.stop(w + .62);
    osc(a, 'triangle', f * 2, w, .4, env(a, w, .035, .06, .4));
    const s = hiss(a), bp = a.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = Math.min(4000, f * 2.5);
    bp.Q.value = 3;
    s.connect(bp).connect(env(a, w, .04, .03, .18));
    s.start(w);
    s.stop(w + .22);
  }],
  chiptune: ['Chiptune', (a, f, w) => {
    const o = osc(a, 'square', f * 1.03, w, .24, env(a, w, .13, .002, .24));
    o.frequency.exponentialRampToValueAtTime(f, w + .025);
    osc(a, 'triangle', f * 2, w, .12, env(a, w, .06, .002, .12));
  }],
  brass: ['Toy brass', (a, f, w) => {
    const b = a.createBiquadFilter();
    b.type = 'lowpass';
    b.frequency.setValueAtTime(f * 1.6, w);
    b.frequency.linearRampToValueAtTime(Math.min(3600, f * 4.5), w + .07);
    b.frequency.exponentialRampToValueAtTime(f * 2.1, w + .42);
    b.Q.value = 2;
    b.connect(env(a, w, .24, .025, .48));
    osc(a, 'sawtooth', f, w, .48, b);
    osc(a, 'sawtooth', f * 1.004, w, .48, b);
  }],
  chimes: ['Chimes', (a, f, w) => {
    osc(a, 'sine', f, w, 1.3, env(a, w, .26, .004, 1.3));
    osc(a, 'sine', f * 2.76, w, .5, env(a, w, .08, .003, .45));
  }],
  piano: ['Toy piano', (a, f, w) => {
    osc(a, 'triangle', f, w, .7, env(a, w, .32, .004, .7));
    osc(a, 'square', f * 2, w, .12, env(a, w, .035, .002, .12));
  }],
  robot: ['Robot', (a, f, w) => osc(a, 'square', f, w, .2, env(a, w, .13, .003, .22))],
  bass: ['Big frog', (a, f, w) => {
    const o = osc(a, 'sawtooth', f / 2, w, .35, (() => {
      const b = a.createBiquadFilter();
      b.type = 'lowpass';
      b.frequency.setValueAtTime(1800, w);
      b.frequency.exponentialRampToValueAtTime(180, w + .25);
      b.connect(env(a, w, .34, .006, .4));
      return b;
    })());
    o.frequency.setValueAtTime(f / 2 * .8, w);
    o.frequency.linearRampToValueAtTime(f / 2, w + .05);
  }],
};

const hit = (a, d, w) => {
  if (d === 0) {
    const o = osc(a, 'sine', 150, w, .3, env(a, w, .8, .003, .3));
    o.frequency.exponentialRampToValueAtTime(42, w + .2);
  } else if (d === 3) {
    const o = osc(a, 'sine', 300, w, .12, env(a, w, .4, .002, .13));
    o.frequency.exponentialRampToValueAtTime(900, w + .1);
  } else {
    const s = hiss(a), b = a.createBiquadFilter();
    b.type = 'highpass';
    b.frequency.value = d === 1 ? 1500 : 7000;
    s.connect(b).connect(env(a, w, d === 1 ? .34 : .16, .002, d === 1 ? .16 : .06));
    s.start(w);
    s.stop(w + .2);
  }
};

// ---------- the choir on the hill
const F = [['#ff9ab0', 'up'], ['#ffb899', 'flop'], ['#ffd08a', 'one'], ['#ffec8a', 'short'], ['#d3f08a', 'up'], ['#a3eeb0', 'flop'], ['#94eadf', 'one'], ['#9acfff', 'short'], ['#b3baff', 'up'], ['#cfabff', 'flop'], ['#f3abec', 'one']].map(([fluff, ears]) => picture(bunny({ fluff, ears })));
const band = h('div', { class: 'band' });
stage(band, (c, w, hh, dt) => {
  t += dt;
  const g = c.createLinearGradient(0, 0, 0, hh);
  g.addColorStop(0, '#241052');
  g.addColorStop(1, '#a2479e');
  c.fillStyle = g;
  c.fillRect(0, 0, w, hh);
  for (let i = 0; i < 40; i++) {
    c.fillStyle = `rgba(255,255,255,${calm ? .45 : .3 + .4 * Math.sin(t * 2 + i * 3)})`;
    c.fillRect(i * 97.7 % w, i * 41.3 % (hh * .6), 2, 2);
  }
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) {
    const x = w * (i + .5) / 4, a = calm ? 0 : Math.sin(t * .8 + i * 1.9) * .35;
    const l = c.createLinearGradient(x, 0, x + a * hh, hh);
    l.addColorStop(0, DC[i] + (thump[i] > .2 ? 'cc' : '44'));
    l.addColorStop(1, DC[i] + '00');
    c.fillStyle = l;
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x + a * hh - 46 - thump[i] * 30, hh);
    c.lineTo(x + a * hh + 46 + thump[i] * 30, hh);
    c.fill();
  }
  c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#4a2a94';
  c.beginPath();
  c.moveTo(0, hh);
  for (let x = 0; x <= w; x += 20) c.lineTo(x, hh - 34 - Math.sin(x / w * Math.PI) * 24);
  c.lineTo(w, hh);
  c.fill();
  const sz = clamp(w / 11.5, 34, 92);
  for (let i = 0; i < 11; i++) {
    const k = 10 - i, x = w * (i + .5) / 11, base = hh - 40 - Math.sin(x / w * Math.PI) * 24, s = sing[k];
    sing[k] *= .9;
    const bob = calm ? 0 : Math.abs(Math.sin(t * 3 + i)) * 3;
    const y = base - sz * .3 - s * (calm ? 10 : 26) - bob;
    stamp(c, F[k], x, y, sz, { sy: 1 + s * (calm ? .08 : .22), sx: 1 - s * (calm ? .04 : .1), rot: calm ? 0 : Math.sin(t * 2.4 + i) * .06 });
    if (s > .15) {
      c.fillStyle = '#7a1f3a';
      c.beginPath();
      c.ellipse(x + sz * .01, y + sz * .23, sz * .07, sz * .1 * s + 1, 0, 0, 7);
      c.fill();
    }
  }
  for (let i = 0; i < 4; i++) thump[i] *= .86;
  fx.draw(c, dt);
  void shape;
});

const cheer = (n) => {
  sing[n] = 1;
  const r = band.getBoundingClientRect();
  fx.burst(r.width * (10 - n + .5) / 11, r.height * .4, { n: 5, shapes: ['note'], colours: [COL[n], '#fff'], speed: 120, gravity: -90, life: 1.3, size: 10 });
};
const tootle = (n, w) => {
  try {
    const a = audio();
    VOICES[voice][1](a, curScale().notes[n], w ?? a.currentTime + .01);
  } catch { /* no sound */ }
};
const bang = (d, w) => {
  try {
    const a = audio();
    hit(a, d, w ?? a.currentTime + .01);
  } catch { /* no sound */ }
};

// ---------- the squares
const roll = h('div', { class: 'roll' });
let cells = [];
const key = (r, s) => `${r}.${s}`;
const mark = (set, r, s, el, yes) => {
  const k = key(r, s);
  if (set.has(k) === yes) return;
  if (yes) set.add(k); else set.delete(k);
  el.classList.toggle('on', yes);
  if (yes && !playing) {
    if (set === on) { tootle(r); cheer(r); }
    else if (drumOn) { bang(r); thump[r] = 1; }
  }
  draft();
};
function grid() {
  const sc = curScale();
  roll.style.setProperty('--n', steps);
  roll.classList.toggle('muted-drums', !drumOn);
  cells = Array.from({ length: steps }, () => []);
  const make = (set, r, col, cls) => Array.from({ length: steps }, (_, s) => {
    const el = h('button', {
      type: 'button',
      class: `n ${cls} ${s % 4 === 0 ? 'b' : ''} ${set.has(key(r, s)) ? 'on' : ''}`,
      style: `--c:${col}`,
      'aria-label': `${set === on ? sc.names[r] : DRUMS[r]} on beat ${s + 1}`,
      onkeydown: (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          mark(set, r, s, el, !set.has(key(r, s)));
        }
      },
    });
    el.cell = [set, r, s];
    cells[s].push(el);
    return el;
  });
  roll.replaceChildren(
    ...sc.notes.flatMap((_, r) => make(on, r, COL[r], '')),
    h('div', { class: 'gapline' }),
    ...DRUMS.flatMap((_, r) => make(drum, r, DC[r], 'drum'))
  );
  pianos.forEach((el, i) => {
    const n = 10 - i;
    el.textContent = sc.short[n];
    el.setAttribute('aria-label', `Play ${sc.names[n]}`);
  });
}

let brush = null;
roll.addEventListener('pointerdown', (e) => {
  const c = e.target.cell;
  if (!c) return;
  e.target.releasePointerCapture?.(e.pointerId);
  brush = !c[0].has(key(c[1], c[2]));
  mark(...c, e.target, brush);
});
roll.addEventListener('pointermove', (e) => {
  if (brush === null) return;
  const el = document.elementFromPoint(e.clientX, e.clientY);
  if (el?.cell) mark(...el.cell, el, brush);
});
addEventListener('pointerup', () => { brush = null; });

let next = 0, clock;
const tick = () => {
  const a = audio(), len = 60 / bpm / 2;
  while (next < a.currentTime + .12) {
    at = (at + 1) % steps;
    const s = at, w = Math.max(next, a.currentTime);
    for (let r = 0; r < 11; r++) if (on.has(key(r, s))) tootle(r, w);
    if (drumOn) for (let d = 0; d < 4; d++) if (drum.has(key(d, s))) bang(d, w);
    setTimeout(() => {
      if (!playing) return;
      cells.forEach((col, i) => col.forEach((el) => el.classList.toggle('now', i === s)));
      for (let r = 0; r < 11; r++) if (on.has(key(r, s))) cheer(r);
      if (drumOn) for (let d = 0; d < 4; d++) if (drum.has(key(d, s))) thump[d] = 1;
    }, Math.max(0, (w - a.currentTime) * 1000));
    next += len;
  }
};

const play = () => {
  playing = !playing;
  go.textContent = playing ? 'Stop' : 'Play';
  clearInterval(clock);
  if (playing) {
    if (!on.size && (!drumOn || !drum.size)) toast('Dot some squares and listen!');
    at = -1;
    next = audio().currentTime + .05;
    clock = setInterval(tick, 25);
  } else {
    cells.flat().forEach((el) => el.classList.remove('now'));
  }
};
const go = button('Play', play, { class: 'btn big' });

const pack = () => ({ steps, on: [...on], drum: [...drum], voice, bpm, scale, drumOn });
const draft = () => { clearTimeout(draft.t); draft.t = setTimeout(() => save.set('draft', pack()), 1500); };
beforeSleep(() => { if (playing) play(); return save.set('draft', pack()); });

const voices = Object.entries(VOICES).map(([k, [n]]) => h('button', {
  class: 'btn soft',
  type: 'button',
  'data-k': k,
  onclick: () => {
    voice = k;
    tune();
    [5, 3, 2].forEach((x, i) => setTimeout(() => { tootle(x); cheer(x); }, i * 120));
    draft();
  },
}, n));
const scales = Object.entries(SCALES).map(([k, s]) => h('button', {
  class: 'btn soft',
  type: 'button',
  'data-s': k,
  onclick: () => {
    scale = k;
    tune();
    grid();
    [10, 8, 6, 3].forEach((x, i) => setTimeout(() => { tootle(x); cheer(x); }, i * 105));
    draft();
  },
}, s.label));

const bpmOut = h('span', { style: 'min-width:62px;text-align:center' }, '110 BPM');
const drumBtn = h('button', {
  class: 'btn soft',
  type: 'button',
  'aria-pressed': 'true',
  onclick: () => {
    drumOn = !drumOn;
    if (drumOn && !drum.size) drum = new Set(groove('basic', steps));
    tune();
    grid();
    sfx(drumOn ? 'good' : 'pop', { vol: .5 });
    draft();
  },
}, 'Drums: On');

const tune = () => {
  voices.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === voice)));
  scales.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.s === scale)));
  drumBtn.setAttribute('aria-pressed', String(drumOn));
  drumBtn.textContent = drumOn ? 'Drums: On' : 'Drums: Off';
  bpmOut.textContent = `${bpm} BPM`;
};

const load = (d) => {
  steps = d.steps ?? 16;
  scale = SCALES[d.scale] ? d.scale : 'pentatonic';
  on = new Set(d.on ?? []);
  drum = new Set(d.drum ?? []);
  drumOn = d.drumOn ?? true;
  voice = VOICES[d.voice] ? d.voice : 'choir';
  bpm = d.bpm ?? 110;
  $('#bpm').value = bpm;
  tune();
  grid();
};

function songPicker() {
  const d = modal('Starter songs (18)', h('p', 'Pick a song to play and remix however you like!'), h('div', { class: 'songs-grid' }, SONGS.map((s) => h('button', {
    class: 'song-card',
    type: 'button',
    onclick: () => {
      load(s);
      made = { id: null, title: '' };
      draft();
      d.close();
      sfx('chime', { vol: .6 });
      toast(`Loaded ${s.title}!`);
      if (!playing) play();
    },
  }, s.title, h('small', `${s.tag} · ${SCALES[s.scale].label} · ${VOICES[s.voice][0]}`)))));
}

const surprise = () => {
  on.clear();
  drum.clear();
  let r = 5;
  const phrase = Array.from({ length: 8 }, () => (Math.random() < .74 ? (r = clamp(r + pick([-2, -1, -1, 0, 1, 1, 2]), 0, 10)) : null));
  for (let s = 0; s < steps; s++) {
    const p = phrase[s % 8];
    if (p !== null) on.add(key(s % 16 > 11 && Math.random() < .5 ? clamp(p + pick([-1, 1]), 0, 10) : p, s));
    if (s % 8 === 0) on.add(key(10, s));
  }
  drum = new Set(groove(pick(GROOVES), steps));
  drumOn = true;
  if (rnd(0, 1) < .5) drum.add(key(3, steps - 1));
  tune();
  grid();
  draft();
  if (!playing) play();
};

const cycleBeat = () => {
  const g = GROOVES[grooveIdx++ % GROOVES.length];
  drum = new Set(groove(g, steps));
  drumOn = true;
  tune();
  grid();
  draft();
  sfx('pop', { vol: .5 });
  toast(`Drum beat: ${g}`);
};

// ---------- a keyboard to play along
const KEYS = "asdfghjkl;'".split('');
const pianos = Array.from({ length: 11 }, (_, i) => {
  const n = 10 - i;
  const el = h('button', {
    class: 'key',
    type: 'button',
    style: `--c:${COL[n]}`,
    'aria-label': `Play ${curScale().names[n]}`,
    onpointerdown: (e) => { e.preventDefault(); down(); },
    onpointerenter: (e) => { if (e.buttons) down(); },
    onpointerup: () => el.classList.remove('down'),
    onpointerleave: () => el.classList.remove('down'),
  }, curScale().short[n]);
  const down = () => { tootle(n); cheer(n); el.classList.add('down'); };
  el.press = down;
  return el;
});
addEventListener('keydown', (e) => {
  if (e.repeat || /INPUT|TEXTAREA/.test(e.target.tagName) || document.querySelector('dialog[open]')) return;
  const i = KEYS.indexOf(e.key.toLowerCase());
  if (i >= 0) { pianos[i].press(); }
  else if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); play(); }
});
addEventListener('keyup', (e) => pianos[KEYS.indexOf(e.key.toLowerCase())]?.classList.remove('down'));

const thumb = () => {
  const c = h('canvas', { width: 320, height: 210 }), x = c.getContext('2d');
  x.fillStyle = '#241052';
  x.fillRect(0, 0, 320, 210);
  const w = 304 / steps;
  for (const k of on) {
    const [r, s] = k.split('.').map(Number);
    x.fillStyle = COL[r];
    x.fillRect(8 + s * w, 8 + r * 13, w - 2, 11);
  }
  for (const k of drum) {
    const [r, s] = k.split('.').map(Number);
    x.fillStyle = DC[r];
    x.beginPath();
    x.arc(8 + s * w + w / 2, 160 + r * 12, 5, 0, 7);
    x.fill();
  }
  return c.toDataURL('image/png');
};

$('#main').append(
  band,
  h('div', { class: 'bar' }, go, button('Songs (18)', songPicker), button('Surprise tune', surprise), drumBtn, button('Drum beat', cycleBeat, { class: 'btn soft' })),
  h('div', { class: 'bar' }, voices),
  h('div', { class: 'bar' },
    scales,
    h('label', { class: 'pill' }, 'Slow', h('input', { id: 'bpm', type: 'range', min: 60, max: 200, value: 110, style: 'width:110px', oninput: (e) => { bpm = +e.target.value; bpmOut.textContent = `${bpm} BPM`; draft(); } }), 'Fast', bpmOut),
    button('Longer', () => { steps = steps === 16 ? 32 : 16; grid(); toast(steps === 32 ? 'Twice as long!' : 'Back to short.'); draft(); }, { class: 'btn soft' }),
    button('Keep', async () => { const r = await keep('song', { data: pack(), thumb: thumb(), ...made }); if (r) made = r; }, { class: 'btn soft' }),
    button('Open', async () => { const m = await open('song'); if (m) { load(m.data); made = { id: m.mine ? m.id : null, title: m.title }; } }, { class: 'btn soft' }),
    button('Wipe', async () => { if ((!on.size && !drum.size) || await sure('Wipe the song?', 'All the dots will go away.', 'Wipe')) { on.clear(); drum.clear(); made = { id: null, title: '' }; grid(); draft(); } }, { class: 'btn soft' })
  ),
  h('div', { class: 'wrap2' }, roll),
  h('div', { class: 'keysrow' }, pianos)
);

load(SONGS[0]);
const q = /^#open\/(\d+)$/.exec(location.hash);
if (q) api(`made/${q[1]}`).then((m) => { load(m.data); made = { id: m.mine ? m.id : null, title: m.title }; }, oops);
else save.get('draft').then((d) => { if (d) load(d); }, () => {});
