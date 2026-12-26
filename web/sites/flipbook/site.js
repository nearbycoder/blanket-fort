import { sfx } from '/shared/sounds.js';
import { h, $, ready, save, keep, open, api, sound, beep, button, iconButton, modal, sure, toast, calm, oops, beforeSleep } from '/shared/fort.js';
import { painter, COLOURS } from '/shared/paint.js';
import { backdrop } from '/shared/scenery.js';
import { STARTERS } from './starters.js';
await ready;
backdrop({ from: '#113a4a', to: '#2f8a9a', shapes: ['square', 'pencil', 'star'], colours: ['#fff', '#ffd66b'], alpha: .16, n: 26 });

const MAX = 48;
const PALETTE = [
  ...COLOURS,
  '#ff5a7a', '#ffb84d', '#fff07a', '#b6e86a', '#5ae0b8', '#7ac4ff', '#b89cff', '#ff9ad0', '#5a3a28',
];
const SIZES = [3, 7, 14, 24, 38];
const SPEEDS = [['Slow', 4], ['Normal', 8], ['Fast', 15]];

const p = painter({ width: 640, height: 480, paper: '#fffdf6', brush: 'pen', colour: '#20223a', size: 7 });
const onion = h('canvas', { width: 640, height: 480, class: 'onion' });
const book = h('div', { class: 'book' }, p.canvas, onion);
const strip = h('div', { class: 'strip' });
p.canvas.style.cursor = 'crosshair';

let pages = [null], now = 0, playing = null, rate = 8, ghost = true, made = { id: null, title: '' }, dirty = false;

const store = () => {
  pages[now] = p.save('image/webp', .75);
  const im = strip.children[now]?.querySelector('img');
  if (im) im.src = pages[now];
  dirty = true;
  clearTimeout(store.t);
  store.t = setTimeout(draft, 3000);
};
const draft = () => {
  if (!dirty) return;
  dirty = false;
  const v = { pages, rate };
  if (JSON.stringify(v).length < 190000) return save.set('draft', v).catch(() => {});
};
p.onchange = store;
beforeSleep(draft);

const shadow = async () => {
  const c = onion.getContext('2d');
  c.clearRect(0, 0, 640, 480);
  if (!ghost || !now || !pages[now - 1] || playing) return;
  const drawFrame = async (src, alpha) => {
    const i = new Image();
    i.src = src;
    await i.decode().catch(() => {});
    c.save();
    c.globalAlpha = alpha;
    c.drawImage(i, 0, 0);
    c.restore();
  };
  if (now > 1 && pages[now - 2]) await drawFrame(pages[now - 2], .32);
  await drawFrame(pages[now - 1], 1);
  // Soft blue tint on onion skin so ghost lines are easy to tell apart from new ink
  c.save();
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = 'rgba(40, 120, 220, 0.25)';
  c.fillRect(0, 0, 640, 480);
  c.restore();
};

const flip = () => {
  if (calm) return;
  const f = h('div', { class: 'turn' });
  book.append(f);
  setTimeout(() => f.remove(), 380);
  sfx('page', { vol: .5 });
};

async function goto(i, turn = true) {
  now = (i + pages.length) % pages.length;
  if (turn) flip();
  await p.load(pages[now]);
  p.forget();
  shadow();
  film();
}

function film() {
  strip.replaceChildren(...pages.map((s, i) => h('button', {
    class: 'cell',
    type: 'button',
    'aria-label': `Page ${i + 1}`,
    'aria-current': String(i === now),
    onclick: () => { stop(); goto(i); },
  }, h('img', { src: s ?? 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', alt: '' }), h('b', String(i + 1)))));
  strip.children[now]?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

const add = (copy) => {
  stop();
  if (pages.length >= MAX) return toast('That is a full book! 48 pages.');
  pages.splice(now + 1, 0, copy ? pages[now] : null);
  sound.pop();
  goto(now + 1);
};

async function play() {
  if (playing) return stop();
  if (pages.length < 2) return toast('Add another page first, then press play.');
  sound.good();
  const ims = await Promise.all(pages.map(async (s) => {
    if (!s) return null;
    const i = new Image();
    i.src = s;
    await i.decode().catch(() => {});
    return i;
  }));
  let i = 0, t = 0;
  playing = true;
  shadow();
  go.textContent = 'Stop';
  p.canvas.style.pointerEvents = 'none';
  const c = p.ctx;
  const step = (n) => {
    if (!playing) return;
    if (n - t > 1000 / rate) {
      t = n;
      c.fillStyle = '#fffdf6';
      c.fillRect(0, 0, 640, 480);
      if (ims[i]) c.drawImage(ims[i], 0, 0);
      [...strip.children].forEach((q, k) => q.setAttribute('aria-current', String(k === i)));
      if (i === 0) beep(660, .06, { vol: .04 });
      i = (i + 1) % ims.length;
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const stop = () => {
  if (!playing) return;
  playing = null;
  go.textContent = 'Play';
  p.canvas.style.pointerEvents = '';
  goto(now, false);
};
const go = button('Play', play, { class: 'btn', style: 'background:#dc3f38;color:#fff;font:400 1.3rem var(--puffy);min-width:104px' });

const sizeRange = h('input', {
  type: 'range', min: 2, max: 44, value: 7, style: 'width:96px', 'aria-label': 'How thick',
  oninput: (e) => { p.size = +e.target.value; syncSizes(); },
});
const sizeBtns = SIZES.map((s) => h('button', {
  class: 'sz', type: 'button', 'aria-label': `Brush size ${s}`, 'aria-pressed': String(s === 7),
  onclick: () => { p.size = s; sizeRange.value = s; syncSizes(); sound.tick(); },
}, h('i', { style: `width:${Math.max(5, Math.min(24, s * .65))}px;height:${Math.max(5, Math.min(24, s * .65))}px` })));
const syncSizes = () => sizeBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(SIZES[i] === p.size)));

const dots = PALETTE.map((c) => h('button', {
  class: 'dot', type: 'button', style: `background:${c}`, 'aria-label': 'Colour', 'aria-pressed': String(c === '#20223a'),
  onclick: (e) => {
    p.colour = c;
    if (p.brush === 'rub') pen('pen');
    dots.forEach((d) => d.setAttribute('aria-pressed', String(d === e.currentTarget)));
    sound.tick();
  },
}));

const pens = [['pen', 'Pen'], ['crayon', 'Crayon'], ['paint', 'Paint'], ['rainbow', 'Rainbow'], ['stars', 'Stars'], ['fill', 'Fill'], ['rub', 'Rubber']].map(([k, n]) => button(n, () => pen(k), { class: 'btn soft', 'data-k': k, 'aria-pressed': String(k === 'pen') }));
const pen = (k) => { p.brush = k; pens.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k))); };

const rateSlider = h('input', {
  type: 'range', min: 2, max: 20, value: 8, style: 'width:96px', id: 'rate', 'aria-label': 'Frames per second',
  oninput: (e) => { setRate(+e.target.value); },
});
const speedBtns = SPEEDS.map(([label, fps]) => h('button', {
  class: 'btn soft', type: 'button', 'data-fps': String(fps), 'aria-pressed': String(fps === rate),
  onclick: () => { setRate(fps); sound.tick(); },
}, label));
const setRate = (r) => {
  rate = r;
  rateSlider.value = r;
  speedBtns.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.fps === r)));
};

const starterCache = new Map();
function starterModal() {
  stop();
  const d = modal('Starter flipbooks (12)', h('p', 'Tap one to watch it move, then draw on any page to make it yours!'), h('div', { class: 'starters' }, STARTERS.map((s) => {
    let frames = starterCache.get(s.id);
    if (!frames) { frames = s.make(); starterCache.set(s.id, frames); }
    const preview = frames[Math.floor(frames.length * .6)] ?? frames[0];
    return h('button', {
      class: 'starter', type: 'button',
      onclick: async () => {
        d.close();
        pages = [...frames];
        setRate(s.rate);
        made = { id: null, title: '' };
        await goto(0, false);
        toast(`${s.name}! Tap any page to edit it.`);
        play();
      },
    }, h('img', { src: preview, alt: '' }), s.name);
  })));
}

$('#main').append(h('div', { class: 'studio' },
  h('div', { class: 'bar' }, pens, sizeBtns, sizeRange, iconButton('undo', 'Undo', () => p.undo(), { class: 'btn round soft', style: 'width:44px;height:44px' })),
  h('div', { class: 'bar' }, dots),
  book,
  strip,
  h('div', { class: 'bar' },
    button('New page', () => add(false)),
    button('Copy page', () => add(true)),
    go,
    speedBtns,
    rateSlider,
    h('button', {
      class: 'btn soft', type: 'button', 'aria-pressed': 'true',
      onclick: (e) => {
        ghost = !ghost;
        e.currentTarget.setAttribute('aria-pressed', String(ghost));
        e.currentTarget.textContent = ghost ? 'Onion skin: On' : 'Onion skin: Off';
        shadow();
        sound.tick();
      },
    }, 'Onion skin: On'),
    button('Tear out', () => {
      stop();
      if (pages.length === 1) { p.clear(); return; }
      pages.splice(now, 1);
      sfx('snip');
      goto(Math.max(0, now - 1), false);
    }, { class: 'btn soft' })
  ),
  h('div', { class: 'bar' },
    button('Starters (12)', starterModal),
    button('Keep', async () => {
      stop();
      const best = pages.find(Boolean);
      if (!best) return toast('Draw something first.');
      const c = h('canvas', { width: 320, height: 240 }), i = new Image();
      i.src = best;
      await i.decode().catch(() => {});
      c.getContext('2d').drawImage(i, 0, 0, 320, 240);
      const r = await keep('flip', { data: { pages, rate }, thumb: c.toDataURL('image/jpeg', .8), ...made });
      if (r) made = r;
    }),
    button('Open', async () => { const m = await open('flip'); if (m) load(m, true); }, { class: 'btn soft' }),
    button('New book', async () => {
      if (await sure('Start a new flipbook?', 'This one will be gone unless you kept it.', 'New book')) {
        stop();
        pages = [null];
        made = { id: null, title: '' };
        goto(0);
      }
    }, { class: 'btn soft' })
  )
));

const load = async (m, go2) => {
  stop();
  pages = m.data.pages;
  setRate(m.data.rate ?? 8);
  made = { id: m.mine ? m.id : null, title: m.title ?? '' };
  await goto(0, false);
  if (go2) play();
};

const hello = () => {
  pages = STARTERS[0].make();
  setRate(STARTERS[0].rate);
  goto(0, false);
};

addEventListener('press', (e) => {
  if (e.detail === 'left') { stop(); goto(now - 1); }
  if (e.detail === 'right') { stop(); goto(now + 1); }
  if (e.detail === 'jump') play();
});

const q = /^#open\/(\d+)$/.exec(location.hash);
if (q) api(`made/${q[1]}`).then((m) => load(m, true), oops);
else save.get('draft').then((d) => (d?.pages ? load({ data: d }) : hello()), hello);
