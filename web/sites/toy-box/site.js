import { h, $, ready, stage, drag, sound, button, modal, api, oops } from '/shared/fort.js';
import { TOYS, SHELVES } from './toys.js';
import { swirls } from './swirl.js';

const me = (await ready).me;
const view = h('div', { class: 'full' });
const how = h('div', { class: 'how' });
const tools = h('div', { class: 'tools' });
$('#main').append(view);

let toy = null, S, turn = 0, shelf = 'all', current = TOYS[0];

S = stage(view, (c, w, hh, dt) => toy?.draw(c, w, hh, dt), { resize: (w, hh) => toy?.size?.(w, hh) });
drag(S.canvas, {
  down: (x, y) => { how.style.opacity = 0; toy?.down?.(x, y); },
  move: (x, y) => toy?.move?.(x, y),
  up: (x, y) => toy?.up?.(x, y),
});
S.canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') toy?.hover?.(e.offsetX, e.offsetY);
});

const pickToy = (x) => {
  sound.pop();
  if (location.hash.slice(1) === x.id) show();
  else location.hash = x.id;
};

const tiles = TOYS.map((x) => {
  const b = h('button', { class: 'toy', type: 'button', title: x.name, 'aria-label': x.name, svg: x.icon, onclick: () => pickToy(x) });
  b.append(h('span', x.name));
  return b;
});

const toysBar = h('div', { class: 'toys' }, tiles);

function applyShelf(id) {
  shelf = id;
  shelfBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.shelf === shelf)));
  tiles.forEach((b, i) => {
    b.hidden = shelf !== 'all' && TOYS[i].cat !== shelf;
  });
  const activeTile = tiles[TOYS.indexOf(current)];
  if (activeTile && !activeTile.hidden) activeTile.scrollIntoView({ block: 'nearest', inline: 'center' });
  else toysBar.scrollLeft = 0;
}

const shelfBtns = SHELVES.map(([id, label]) => {
  const count = id === 'all' ? TOYS.length : TOYS.filter((t) => t.cat === id).length;
  return h('button', {
    class: 'shelf',
    type: 'button',
    'data-shelf': id,
    'aria-pressed': String(id === shelf),
    onclick: () => { sound.tick(); applyShelf(id); },
  }, `${label} (${count})`);
});

function openAllModal() {
  const parts = [];
  for (const [id, label] of SHELVES) {
    if (id === 'all') continue;
    const list = TOYS.filter((t) => t.cat === id);
    parts.push(h('div', { class: 'box-head' }, `${label} (${list.length})`));
    parts.push(h('div', { class: 'box-grid' }, list.map((x) => {
      const b = h('button', {
        class: 'box-tile',
        type: 'button',
        'aria-pressed': String(x === current),
        svg: x.icon,
        onclick: () => { d.close(); pickToy(x); },
      });
      b.append(h('span', x.name));
      return b;
    })));
  }
  const d = modal(`All ${TOYS.length} Toys`, ...parts);
}

const gridBtn = h('button', { class: 'shelf grid-btn', type: 'button', onclick: openAllModal }, `All ${TOYS.length} Box`);
const shelvesBar = h('div', { class: 'shelves' }, ...shelfBtns, gridBtn);

const scrollLeft = h('button', { class: 'scroll-btn', type: 'button', 'aria-label': 'Scroll toys left', onclick: () => { toysBar.scrollLeft -= 280; } }, '‹');
const scrollRight = h('button', { class: 'scroll-btn', type: 'button', 'aria-label': 'Scroll toys right', onclick: () => { toysBar.scrollLeft += 280; } }, '›');
const dock = h('div', { class: 'dock' }, shelvesBar, h('div', { class: 'strip' }, scrollLeft, toysBar, scrollRight));

async function show() {
  const my = ++turn;
  const open = /^#open\/(\d+)/.exec(location.hash)?.[1];
  const T = open ? swirls : TOYS.find((x) => x.id === location.hash.slice(1)) ?? TOYS[0];
  let saved = null;
  if (open) {
    try { saved = await api('made/' + open); saved.mine = saved.kid === me.id; } catch (e) { oops(e); }
    if (my !== turn) return;
  }
  toy?.end?.();
  const d = Math.min(2, devicePixelRatio || 1);
  S.ctx.setTransform(d, 0, 0, d, 0, 0);
  S.ctx.globalAlpha = 1;
  S.ctx.globalCompositeOperation = 'source-over';
  S.ctx.setLineDash([]);
  current = T;
  toy = T.make(S.w, S.h, S.ctx, saved);
  how.replaceChildren(h('b', T.name), h('span', T.how));
  how.style.cssText = 'transition:opacity 1s';

  const renderTools = () => {
    tools.replaceChildren(
      button('Start over', () => { if (open) location.hash = T.id; else show(); }),
      ...(toy.tools ?? []).map(([label, fn]) => button(label, () => { const r = fn(); renderTools(); return r; })),
    );
  };
  renderTools();

  if (shelf !== 'all' && T.cat !== shelf) applyShelf('all');
  tiles.forEach((b, i) => b.setAttribute('aria-pressed', String(TOYS[i] === T)));
  tiles[TOYS.indexOf(T)]?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

view.append(how, dock, tools);
addEventListener('hashchange', show);
show();
