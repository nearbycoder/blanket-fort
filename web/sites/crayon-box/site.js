import { sfx } from '/shared/sounds.js';
import { h, $, ready, save, keep, open, api, sound, beep, button, iconButton, sure, modal, toast, rnd, calm, oops, beforeSleep } from '/shared/fort.js';
import { painter, BRUSHES } from '/shared/paint.js';
import { sparks, asURL, shape } from '/shared/scenery.js';
import { SHEETS, SHEET_CATS } from './sheets.js';
import { STAMPS, STAMP_CATS, STAMP_LABELS } from './stamps.js';
import { PALETTES } from './palettes.js';

await ready;
const p = painter({ width: 900, height: 620, size: 16 });
const paper = h('div', { class: 'paper' });
const over = h('canvas', { width: 900, height: 620, class: 'live' });
const o = over.getContext('2d');
const fx = sparks();
let made = { id: null, title: '' }, sheet = null, awake = false, t = 0, last = performance.now();
let palIdx = 0, colIdx = 0, sheetCat = 'all', stampCat = 'all';

p.canvas.className = 'art';
paper.append(p.canvas);
const line = h('img', { alt: '', class: 'outline', style: 'position:absolute;inset:0;width:100%;height:100%', hidden: true });
paper.append(line, over);

const crayonSvg = (c) => `<svg viewBox="0 0 40 100" preserveAspectRatio="none"><path d="M6 100V26L15 4q5-6 10 0l9 22v74z" fill="${c}" stroke="#0004" stroke-width="2"/><path d="M6 36h28v64H6z" fill="#fff" fill-opacity=".28"/><path d="M6 42h28M6 48h28" stroke="#0005" stroke-width="2.500"/></svg>`;
const crayonRow = h('div', { class: 'crayons' });
let crayons = [];

const use = (k) => {
  p.brush = k;
  p.stamp = null;
  brushes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.b === k)));
};
const brushes = Object.entries(BRUSHES).map(([k, n]) =>
  h('button', { class: 'btn', type: 'button', 'data-b': k, 'aria-pressed': String(k === 'crayon'), onclick: () => { use(k); sound.tick(); } }, n)
);

const renderCrayons = (keepIdx = true) => {
  const pal = PALETTES[palIdx];
  if (!keepIdx || colIdx >= pal.colours.length) colIdx = 0;
  p.colour = pal.colours[colIdx];
  crayons = pal.colours.map((c, i) =>
    h('button', {
      class: 'crayon',
      type: 'button',
      'aria-label': pal.names[i] ?? `Colour ${i + 1}`,
      title: pal.names[i] ?? `Colour ${i + 1}`,
      'aria-pressed': String(i === colIdx),
      svg: crayonSvg(c),
      onclick: (e) => {
        colIdx = i;
        p.colour = c;
        beep(400 + i * 50, .08);
        crayons.forEach((x) => x.setAttribute('aria-pressed', String(x === e.currentTarget)));
        if (p.brush === 'rub') use('crayon');
      },
    })
  );
  crayonRow.replaceChildren(...crayons);
};
renderCrayons(false);

const palButtons = PALETTES.map((pal, i) =>
  h('button', {
    class: 'pal-btn',
    type: 'button',
    'aria-pressed': String(i === palIdx),
    title: `${pal.name} crayon box`,
    onclick: () => {
      if (palIdx === i) return;
      palIdx = i;
      renderCrayons(true);
      palButtons.forEach((b, j) => b.setAttribute('aria-pressed', String(j === palIdx)));
      sfx('click-switch');
    },
  }, h('span', { class: 'pal-dots', 'aria-hidden': 'true' }, pal.swatches.map((s) => h('i', { style: `background:${s}` }))), pal.name)
);
const paletteBar = h('div', { class: 'palettes', role: 'group', 'aria-label': 'Crayon boxes' }, h('div', { class: 'palettes-in' }, palButtons));

const size = h('input', { type: 'range', min: 4, max: 60, value: 16, 'aria-label': 'How thick', oninput: () => { p.size = +size.value; } });
p.onmove = (x, y, first) => {
  const r = paper.getBoundingClientRect(), X = (x - r.left) / r.width * 900, Y = (y - r.top) / r.height * 620;
  if (p.brush === 'glitter' || p.brush === 'rainbow' || first) fx.burst(X, Y, { n: first ? 8 : 2, colours: p.brush === 'rub' ? ['#ccc'] : [p.colour, '#ffd66b'], speed: 120, size: 5, life: .6 });
  if (Math.random() < .12) sfx('pencil', { vol: .3 });
};

let dirty = false;
const draft = () => { if (dirty) { dirty = false; return save.set('draft', { art: p.save('image/webp', .8), sheet }).catch(() => {}); } };
p.onchange = () => { dirty = true; clearTimeout(draft.t); draft.t = setTimeout(draft, 2500); };
beforeSleep(draft);

const setSheet = (n) => {
  sheet = SHEETS[n] ? n : null;
  line.hidden = !sheet;
  p.walls = null;
  if (sheet) {
    line.src = asURL(SHEETS[sheet], 900);
    line.decode().then(() => {
      const c = h('canvas', { width: 900, height: 620 }).getContext('2d');
      c.drawImage(line, 0, 0, 900, 620);
      const d = c.getImageData(0, 0, 900, 620).data;
      p.walls = Uint8Array.from({ length: 900 * 620 }, (_, i) => (d[i * 4 + 3] > 150 ? 1 : 0));
    }, () => {});
  }
};

// Everything on the page, flattened, with white turned see-through so it can get up and dance.
async function flat(clear) {
  const c = h('canvas', { width: 900, height: 620 }), x = c.getContext('2d');
  x.drawImage(p.canvas, 0, 0);
  if (sheet) { await line.decode().catch(() => {}); x.drawImage(line, 0, 0, 900, 620); }
  if (clear) {
    const im = x.getImageData(0, 0, 900, 620), d = im.data;
    for (let i = 0; i < d.length; i += 4) { const m = Math.min(d[i], d[i + 1], d[i + 2]); if (m > 238) d[i + 3] = Math.max(0, (255 - m) * 14); }
    x.putImageData(im, 0, 0);
  }
  return c;
}

let dancer = null, tune = null;
const wake = button('Wake it up!', async () => {
  awake = !awake;
  wake.textContent = awake ? 'Back to bed' : 'Wake it up!';
  if (awake) {
    dancer = await flat(true);
    sound.good();
    let n = 0;
    tune = setInterval(() => {
      const N = [523, 659, 784, 659, 880, 784, 659, 587];
      beep(N[n++ % 8] * (n % 32 > 16 ? 1.122 : 1), .2, { vol: .06 });
      if (n % 2) beep(131, .1, { type: 'square', vol: .04 });
    }, 230);
  } else clearInterval(tune);
  paper.classList.toggle('awake', awake);
});

const loop = (now) => {
  requestAnimationFrame(loop);
  const dt = Math.min(.05, (now - last) / 1000);
  last = now;
  if (document.hidden) return;
  t += dt;
  o.clearRect(0, 0, 900, 620);
  if (awake && dancer) {
    const g = o.createLinearGradient(0, 0, 900, 620);
    g.addColorStop(0, `hsl(${t * 40 % 360} 90% 88%)`);
    g.addColorStop(1, `hsl(${(t * 40 + 120) % 360} 90% 82%)`);
    o.fillStyle = g;
    o.fillRect(0, 0, 900, 620);
    for (let i = 0; i < 14; i++) {
      o.save();
      o.translate(((i * 173 + t * 40) % 1000) - 50, 620 - ((i * 97 + t * 70) % 720));
      o.rotate(t + i);
      o.fillStyle = '#ffffff90';
      shape(o, ['star', 'note', 'heart'][i % 3], 16);
      o.restore();
    }
    const beat = Math.abs(Math.sin(t * 6.8)), amp = calm ? 2 : 1;
    for (let y = 0; y < 620; y += 4) {
      const k = 1 - y / 620;
      o.drawImage(dancer, 0, y, 900, 4, Math.sin(t * 6.8 + y * .012) * 26 * k * amp, 620 - (620 - y) * (1 - beat * .05 * amp), 900, 4.6);
    }
  }
  fx.draw(o, dt);
};
requestAnimationFrame(loop);

const mark = (c, s, r) => {
  c.save();
  if (STAMPS[s]) STAMPS[s](c, r);
  else shape(c, s, r);
  c.restore();
};

const allStampIds = STAMP_CATS.flatMap((cat) => cat.items);
const stampBook = () => {
  const grid = h('div', { class: 'stamps-grid' });
  const body = h('div', { class: 'picker-body' }, grid);
  const tabs = [{ id: 'all', label: `All (${allStampIds.length})`, items: allStampIds }, ...STAMP_CATS.map((cat) => ({ id: cat.id, label: cat.label, items: cat.items }))];
  let d = null;
  const drawGrid = (items) => {
    const col = /^#f[89a-f]f[89a-f]f[7-9a-f]$/i.test(p.colour) || p.colour.toLowerCase() === '#ffffff' ? '#7d849b' : p.colour;
    grid.replaceChildren(...items.map((s) => {
      const c = h('canvas', { width: 90, height: 90 }), x = c.getContext('2d');
      x.translate(45, 45);
      x.fillStyle = col;
      mark(x, s, 30);
      const label = STAMP_LABELS[s] ?? s;
      return h('button', {
        class: 'stamp-btn',
        type: 'button',
        'aria-label': label,
        onclick: () => {
          p.stamp = (q, X, Y, z) => {
            q.save();
            q.translate(X, Y);
            q.rotate(rnd(-.4, .4));
            q.fillStyle = p.colour;
            mark(q, s, z * 2.2);
            q.restore();
            sfx('stamp');
          };
          brushes.forEach((b) => b.setAttribute('aria-pressed', 'false'));
          d.close();
          toast('Tap the paper to stamp.');
        },
      }, c, h('span', label));
    }));
    body.scrollTop = 0;
  };
  const catBtns = tabs.map((tab) =>
    h('button', {
      class: 'cat-tab',
      type: 'button',
      'aria-pressed': String(tab.id === stampCat),
      onclick: () => {
        stampCat = tab.id;
        catBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(tabs[j].id === stampCat)));
        drawGrid(tab.items);
        sfx('tick');
      },
    }, tab.label)
  );
  const activeTab = tabs.find((tab) => tab.id === stampCat) ?? tabs[0];
  drawGrid(activeTab.items);
  d = modal('Stamps', h('div', { class: 'cats', role: 'group', 'aria-label': 'Stamp categories' }, catBtns), body);
  d.classList.add('picker-dlg');
};

const allSheetNames = SHEET_CATS.flatMap((cat) => cat.items);
const sheetBook = () => {
  const grid = h('div', { class: 'sheets' });
  const body = h('div', { class: 'picker-body' }, grid);
  const tabs = [{ id: 'all', label: `All (${allSheetNames.length})`, items: allSheetNames }, ...SHEET_CATS.map((cat) => ({ id: cat.id, label: cat.label, items: cat.items }))];
  let d = null;
  const drawGrid = (items) => {
    grid.replaceChildren(...items.map((n) =>
      h('button', {
        type: 'button',
        'aria-label': n,
        'aria-current': sheet === n ? 'true' : null,
        onclick: () => {
          p.clear();
          setSheet(n);
          use('fill');
          d.close();
          sound.good();
        },
      }, h('div', { svg: SHEETS[n] }), h('span', n))
    ));
    body.scrollTop = 0;
  };
  const catBtns = tabs.map((tab) =>
    h('button', {
      class: 'cat-tab',
      type: 'button',
      'aria-pressed': String(tab.id === sheetCat),
      onclick: () => {
        sheetCat = tab.id;
        catBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(tabs[j].id === sheetCat)));
        drawGrid(tab.items);
        sfx('tick');
      },
    }, tab.label)
  );
  const activeTab = tabs.find((tab) => tab.id === sheetCat) ?? tabs[0];
  drawGrid(activeTab.items);
  d = modal('Colouring sheets', h('div', { class: 'cats', role: 'group', 'aria-label': 'Sheet categories' }, catBtns), body);
  d.classList.add('picker-dlg');
};

const fresh = async () => {
  if (!(await sure('A clean sheet?', 'This drawing will go in the bin unless you kept it.', 'Clean sheet'))) return;
  paper.classList.add('bin');
  sfx('page');
  setTimeout(() => {
    p.clear();
    setSheet(null);
    made = { id: null, title: '' };
    paper.classList.remove('bin');
    paper.style.animation = 'none';
    void paper.offsetWidth;
    paper.style.animation = '';
  }, 650);
};

const thumb = async () => {
  const f = await flat(false), c = h('canvas', { width: 360, height: 248 });
  c.getContext('2d').drawImage(f, 0, 0, 360, 248);
  return c.toDataURL('image/jpeg', .8);
};

$('#main').append(h('div', { class: 'desk' },
  h('div', { class: 'sheet2' },
    paper,
    h('div', { class: 'side l' },
      iconButton('undo', 'Undo', () => { if (p.undo()) sound.pop(); }),
      h('button', { class: 'btn round', type: 'button', title: 'Mirror', 'aria-label': 'Mirror', 'aria-pressed': 'false', style: 'font-size:1.4rem', onclick: (e) => { p.mirror = !p.mirror; e.currentTarget.setAttribute('aria-pressed', String(p.mirror)); toast(p.mirror ? 'Mirror on. Everything you draw happens twice.' : 'Mirror off.'); } }, '⇹'),
      h('button', { class: 'btn round', type: 'button', title: 'Stamps', 'aria-label': 'Stamps', style: 'font-size:1.4rem', onclick: stampBook }, '★')
    ),
    h('div', { class: 'side r' },
      iconButton('save', 'Keep', async () => { const r = await keep('drawing', { data: { art: p.save('image/webp', .92), sheet }, thumb: await thumb(), ...made }); if (r) made = r; }),
      iconButton('pack', 'Open one of mine', async () => { const m = await open('drawing'); if (m) load(m); }),
      iconButton('bin', 'Clean sheet', fresh)
    )
  ),
  h('div', null,
    crayonRow,
    paletteBar,
    h('div', { class: 'shelf' }, brushes, size, button('Colouring sheets', sheetBook), wake)
  )
));

wake.style.cssText = 'background:#7a35c9;color:#fff';
const load = async (m) => {
  await p.load(m.data.art);
  p.forget();
  setSheet(m.data.sheet);
  made = { id: m.mine ? m.id : null, title: m.title };
};
const q = /^#open\/(\d+)$/.exec(location.hash);
if (q) api(`made/${q[1]}`).then(load, oops);
else save.get('draft').then((d) => { if (d?.art) load({ data: d }); }, () => {});
