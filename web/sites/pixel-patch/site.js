import { h, $, ready, button, drag, keep, open, save, sure, toast, sound, api, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop } from '/shared/scenery.js';
import { PATTERNS, CATEGORIES } from './patterns.js';
import { PALETTES, remapPx } from './palettes.js';

await ready;
backdrop({ from: '#2a1258', to: '#0e6f86', shapes: ['square', 'square', 'heart', 'star'], colours: ['#ff7ac2', '#7af0ff', '#ffd66b', '#9dff9a'], n: 44, size: [5, 16], alpha: .28 });

let palIdx = 0, inkIdx = 6;
const pal = () => PALETTES[palIdx];
let n = 16, frames = [[]], f = 0, ink = pal().colors[inkIdx], tool = 'pen', mirror = false, guide = null, then = null, guideSrc = null, made = { id: null, title: '', shared: false }, past = [], playing = 0, patCat = 'all';
const blank = () => Array(n * n).fill('');
frames = [blank()];

const board = h('canvas', { width: 640, height: 640, 'aria-label': 'Drawing grid' });
const c = board.getContext('2d');
const dancer = h('canvas', { width: 160, height: 160, class: 'dancer' });
const dc = dancer.getContext('2d');
const strip = h('div', { class: 'strip' });
const tools = h('div', { class: 'row' });
const pals = h('div', { class: 'pals', role: 'group', 'aria-label': 'Colour palettes' });
const wells = h('div', { class: 'wells' });

const paint = (ctx, px, size, grid = n) => {
  const s = size / grid;
  ctx.clearRect(0, 0, size, size);
  px.forEach((v, i) => {
    if (v) {
      ctx.fillStyle = v;
      ctx.fillRect(Math.floor(i % grid * s), Math.floor(Math.floor(i / grid) * s), Math.ceil(s), Math.ceil(s));
    }
  });
};

let pops = [];
function draw() {
  const s = 640 / n;
  c.clearRect(0, 0, 640, 640);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    c.fillStyle = (x + y) % 2 ? '#f3f1ff' : '#e6e3f8';
    c.fillRect(x * s, y * s, s, s);
  }
  if (guide) guide.forEach((v, i) => {
    if (v) {
      const x = i % n * s, y = Math.floor(i / n) * s;
      c.globalAlpha = .3; c.fillStyle = v; c.fillRect(x, y, s, s);
      c.globalAlpha = 1; c.fillStyle = v; c.beginPath(); c.arc(x + s / 2, y + s / 2, s * .16, 0, 7); c.fill();
    }
  });
  else if (f > 0) {
    c.globalAlpha = .16;
    frames[f - 1].forEach((v, i) => { if (v) { c.fillStyle = v; c.fillRect(i % n * s, Math.floor(i / n) * s, s, s); } });
    c.globalAlpha = 1;
  }
  frames[f].forEach((v, i) => { if (v) { c.fillStyle = v; c.fillRect(i % n * s, Math.floor(i / n) * s, s + .5, s + .5); } });
  if (guide && f > 0) frames[f].forEach((v, i) => {
    if (v === guide[i]) return;
    const x = (i % n + .5) * s, y = (Math.floor(i / n) + .5) * s, r = s * .2;
    if (guide[i]) {
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r * 1.5, 0, 7); c.fill();
      c.fillStyle = guide[i]; c.beginPath(); c.arc(x, y, r * 1.1, 0, 7); c.fill();
    } else {
      c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath();
      c.moveTo(x - r, y - r); c.lineTo(x + r, y + r); c.moveTo(x + r, y - r); c.lineTo(x - r, y + r); c.stroke();
    }
  });
  const now = performance.now();
  pops = pops.filter((p) => now - p.t < 260);
  for (const p of pops) {
    const k = 1 - (now - p.t) / 260, g = s * .35 * k;
    c.fillStyle = p.v || '#fff'; c.fillRect(p.x * s - g, p.y * s - g, s + g * 2, s + g * 2);
    c.fillStyle = '#ffffff' + Math.round(k * 160).toString(16).padStart(2, '0'); c.fillRect(p.x * s - g, p.y * s - g, s + g * 2, s + g * 2);
  }
  c.strokeStyle = '#1d235018'; c.lineWidth = 1; c.beginPath();
  for (let i = 1; i < n; i++) { c.moveTo(i * s, 0); c.lineTo(i * s, 640); c.moveTo(0, i * s); c.lineTo(640, i * s); }
  c.stroke();
  if (mirror) {
    c.strokeStyle = '#ff4f9a'; c.lineWidth = 3; c.setLineDash([12, 9]); c.beginPath();
    c.moveTo(320, 0); c.lineTo(320, 640); c.stroke(); c.setLineDash([]);
  }
}

const remember = () => { past.push([f, [...frames[f]]]); if (past.length > 60) past.shift(); };
function set(x, y) {
  if (x < 0 || y < 0 || x >= n || y >= n) return;
  const v = tool === 'rub' ? '' : ink;
  for (const X of mirror ? [x, n - 1 - x] : [x]) {
    const i = y * n + X;
    if (frames[f][i] === v) continue;
    frames[f][i] = v;
    pops.push({ x: X, y, v, t: performance.now() });
    sfx('tick', { vol: .35, rate: .8 + (n - y) / n * .9 });
  }
}
function fill(x, y) {
  const from = frames[f][y * n + x];
  if (from === ink) return;
  const q = [[x, y]];
  while (q.length) {
    const [a, b] = q.pop();
    if (a < 0 || b < 0 || a >= n || b >= n || frames[f][b * n + a] !== from) continue;
    frames[f][b * n + a] = ink;
    q.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]);
  }
  sfx('splash');
}

let last = null;
const cell = (x, y) => { const r = board.getBoundingClientRect(); return [Math.floor(x / r.width * n), Math.floor(y / r.height * n)]; };
drag(board, {
  down(x, y) {
    const [a, b] = cell(x, y), v = frames[f][b * n + a];
    if (tool === 'pick') {
      if (v) {
        ink = v;
        const idx = pal().colors.indexOf(v);
        if (idx >= 0) inkIdx = idx;
        tool = 'pen'; kit(); sound.pop();
      }
      return false;
    }
    remember();
    if (tool === 'fill') { fill(a, b); after(); return false; }
    last = [a, b]; set(a, b);
  },
  move(x, y) {
    const [a, b] = cell(x, y), [p, q] = last, k = Math.max(Math.abs(a - p), Math.abs(b - q));
    for (let i = 1; i <= k; i++) set(Math.round(p + (a - p) * i / k), Math.round(q + (b - q) * i / k));
    last = [a, b];
  },
  up() { after(); },
});

let praised = false;
function persist() { save.set('draft', { n, frames, pal: pal().id }); }
function after() {
  shots(); persist();
  if (guide && !praised && guide.every((v, i) => (v ? frames[f][i] === v : f === 0 || !frames[f][i]))) {
    sound.win();
    if (then) {
      guide = then; then = null;
      frames.splice(f + 1, 0, [...frames[f]]);
      f++; past = []; shots();
      toast('Perfect! Now a second one. Rub out the crosses, colour in the dots, and it will come alive.', 7000);
    } else {
      praised = true; guide = null; guideSrc = null;
      toast(frames.length > 1 ? 'Look at it go! You made a cartoon.' : 'Perfect copy! Now change it and make it yours.', 5000);
    }
  }
}

function shots() {
  strip.replaceChildren(...[
    ...frames.map((px, i) => {
      const t = h('canvas', { width: 64, height: 64 });
      paint(t.getContext('2d'), px, 64);
      return h('button', { type: 'button', 'aria-label': `Picture ${i + 1}`, 'aria-pressed': String(i === f), onclick: () => { f = i; sound.tick(); shots(); } }, t);
    }),
    frames.length < 8 && h('button', { type: 'button', class: 'more', title: 'Another picture, to make it move', 'aria-label': 'Add a picture', onclick: () => { frames.splice(f + 1, 0, [...frames[f]]); f++; guide = null; guideSrc = null; sfx('snip'); after(); } }, '+'),
    frames.length > 1 && h('button', { type: 'button', class: 'more', 'aria-label': 'Take this picture out', onclick: () => { frames.splice(f, 1); f = Math.max(0, f - 1); past = []; after(); } }, '-'),
  ].filter(Boolean));
}

const used = () => frames.some((p) => p.some(Boolean));

function setPalette(idx) {
  if (idx === palIdx) return;
  palIdx = idx;
  ink = pal().colors[inkIdx] ?? pal().colors[6];
  if (guideSrc && !used()) {
    guide = remapPx(guideSrc.px, pal());
    then = guideSrc.then ? remapPx(guideSrc.then, pal()) : null;
  }
  kit();
  persist();
  sfx('chime', { vol: .35, rate: .95 + idx * .05 });
}

function kit() {
  pals.replaceChildren(...PALETTES.map((p, idx) => h('button', {
    type: 'button',
    class: 'pal',
    title: p.label,
    'aria-label': `${p.label} palette`,
    'aria-pressed': String(idx === palIdx),
    onclick: () => setPalette(idx),
  }, h('div', { class: 'swatches', 'aria-hidden': 'true' }, [6, 9, 12, 18].map((s) => h('i', { style: `--c:${p.colors[s]}` }))), h('span', p.name))));

  tools.replaceChildren(
    ...[['pen', 'Pen'], ['fill', 'Fill'], ['rub', 'Rubber'], ['pick', 'Pick up']].map(([k, t]) => h('button', { class: 'btn soft', type: 'button', 'aria-pressed': String(tool === k), onclick: () => { tool = k; kit(); sound.tick(); } }, t)),
    h('button', { class: 'btn soft', type: 'button', 'aria-pressed': String(mirror), onclick: () => { mirror = !mirror; kit(); sound.tick(); } }, 'Mirror'),
    button('Undo', () => { const p = past.pop(); if (!p) return; f = Math.min(p[0], frames.length - 1); frames[f] = p[1]; sfx('undo'); after(); }, { class: 'btn soft' }),
  );

  wells.replaceChildren(...pal().colors.map((v, idx) => h('button', {
    type: 'button',
    class: 'well',
    style: `--c:${v}`,
    'aria-label': `Colour ${idx + 1} (${v})`,
    'aria-pressed': String(v === ink),
    onclick: () => { ink = v; inkIdx = idx; if (tool === 'rub' || tool === 'pick') tool = 'pen'; kit(); sound.pop(); },
  })));
}

const thumb = () => {
  const t = h('canvas', { width: 192, height: 192 }), k = t.getContext('2d');
  paint(k, frames[0], 192);
  k.globalCompositeOperation = 'destination-over';
  k.fillStyle = '#e6e3f8';
  k.fillRect(0, 0, 192, 192);
  return t.toDataURL('image/png');
};

function fresh(size, g = null, b = null, src = null) {
  then = b; n = size; frames = [blank()]; f = 0; past = []; guide = g; guideSrc = src; praised = false;
  made = { id: null, title: '', shared: false };
  kit(); shots();
}

async function start(size, g = null, b = null, src = null) {
  if (used() && !await sure('Start again?', 'This picture will go. Press Keep first if you want it later.', 'Start again')) return;
  fresh(size, g, b, src);
  sfx('page');
}

const filterPatterns = (cat) => (cat === 'all' ? PATTERNS : cat === 'moves' ? PATTERNS.filter((p) => p.then) : PATTERNS.filter((p) => p.cat === cat));

async function copyMe() {
  const { modal } = await import('/shared/fort.js');
  const tabs = h('div', { class: 'pat-tabs', role: 'tablist', 'aria-label': 'Pattern categories' });
  const grid = h('div', { class: 'pats' });
  let d;

  const render = () => {
    tabs.replaceChildren(...CATEGORIES.map(([id, label]) => {
      const count = filterPatterns(id).length;
      return h('button', {
        type: 'button',
        role: 'tab',
        class: 'pat-tab',
        'aria-selected': String(patCat === id),
        onclick: () => { patCat = id; sfx('tap', { vol: .4 }); render(); grid.scrollTop = 0; },
      }, label, h('em', String(count)));
    }));

    const activePal = pal();
    grid.replaceChildren(...filterPatterns(patCat).map((p) => {
      const t = h('canvas', { width: 96, height: 96 });
      const px = remapPx(p.px, activePal);
      paint(t.getContext('2d'), px, 96, 16);
      return h('button', {
        type: 'button',
        onclick: async () => {
          d.close();
          const cur = pal();
          await start(16, remapPx(p.px, cur), p.then ? remapPx(p.then, cur) : null, p);
        },
      }, t, p.name, p.then && h('small', 'It moves'));
    }));
  };

  render();
  d = modal(
    'Copy one of these',
    h('p', { class: 'pat-intro' }, 'Pick a pattern and follow the coloured dots, one square at a time. Patterns marked “It moves” have a second picture to bring them alive.'),
    tabs,
    grid,
  );
  d.classList.add('pat-modal');
}

async function load(id) {
  try {
    const m = id ? await api(`made/${id}`) : await open('pixel');
    if (!m) return;
    n = m.data.n; frames = m.data.frames; f = 0; past = []; guide = null; guideSrc = null;
    made = { id: m.mine === false ? null : m.id, title: m.title, shared: m.shared };
    shots(); kit();
  } catch (e) { toast(e.message); }
}

$('#main').append(h('div', { class: 'desk' },
  h('div', { class: 'screen' }, board),
  h('div', { class: 'side' },
    h('div', { class: 'show' }, dancer, h('div', { class: 'floor' })),
    h('div', { class: 'tray' }, pals, wells, tools, strip),
    h('div', { class: 'row' },
      button('Keep', async () => { const r = await keep('pixel', { data: { n, frames }, thumb: thumb(), ...made }); if (r) made = r; }),
      button('Open', () => load(), { class: 'btn soft' }),
      button('Copy a pattern', copyMe, { class: 'btn soft' }),
      button('New, chunky', () => start(12), { class: 'btn soft' }),
      button('New', () => start(16), { class: 'btn soft' }),
      button('New, tiny squares', () => start(24), { class: 'btn soft' }),
    ),
  ),
));

// Your picture dances while you work. More than one frame, and it plays like a cartoon.
let clock = 0, lastT = performance.now();
(function loop(t) {
  const dt = Math.min(.1, (t - lastT) / 1000 || 0);
  lastT = t;
  if (!document.hidden) {
    clock += dt;
    playing = Math.floor(clock * 5) % frames.length;
    paint(dc, frames[playing], 160);
    if (!calm) {
      const b = Math.abs(Math.sin(clock * 5));
      dancer.style.transform = `translateY(${-b * 26}px) scale(${1.06 - b * .08}, ${.94 + b * .08}) rotate(${Math.sin(clock * 2.5) * 6}deg)`;
    }
    draw();
  }
  requestAnimationFrame(loop);
})(lastT);

const link = /^#open\/(\d+)/.exec(location.hash), draft = await save.get('draft');
if (draft?.pal) {
  const idx = PALETTES.findIndex((p) => p.id === draft.pal);
  if (idx >= 0) { palIdx = idx; ink = pal().colors[inkIdx]; }
}
if (link) await load(link[1]);
else if (draft?.frames) { n = draft.n; frames = draft.frames; }
else { n = 16; frames = [[...PATTERNS[0].px]]; }
kit(); shots();
