import { h, $, ready, stage, button, save, keep, open as openMade, api, toast, oops, sure, sound, calm, pick, clamp, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { GRID, COLOURS, COLOUR_MAP, SHAPES, GROUTS, GROUT_MAP, TEMPLATES, TEMPLATE_MAP } from './data.js';

await ready;
const main = $('#main');
const fx = sparks();

// Declare timer BEFORE any init/store calls
let saveTimer = null;

// Restore saved draft
const saved = await save.get('draft', null);
let templateId = saved?.templateId && TEMPLATE_MAP[saved.templateId] ? saved.templateId : 'sunburst';
let groutId = saved?.groutId && GROUT_MAP[saved.groutId] ? saved.groutId : 'sand';
let groutLevel = typeof saved?.groutLevel === 'number' ? clamp(saved.groutLevel, 0, 1) : 0.35;
let sunAngle = typeof saved?.sunAngle === 'number' ? clamp(saved.sunAngle, 0, 100) : 35;
let showGuide = saved?.showGuide !== false;
let tiles = Array.isArray(saved?.tiles) && saved.tiles.length === GRID * GRID
  ? saved.tiles
  : Array(GRID * GRID).fill(null);

// Pre-seed a few starter tiles on first visit so it looks immediately inviting
if (!saved) {
  const starter = TEMPLATE_MAP[templateId]?.cells ?? [];
  for (const cell of starter) {
    if (cell.r >= 5 && cell.r <= 10 && cell.c >= 5 && cell.c <= 10) {
      tiles[cell.r * GRID + cell.c] = { color: cell.color, shape: cell.shape, rot: cell.rot ?? 0 };
    }
  }
}

let activeColour = 'cobalt';
let activeShape = 'square';
let activeRot = 0;
let tool = 'place'; // place | sponge | erase
let sideTab = 'tiles'; // tiles | templates | grout
let past = [];
let currentId = null;
let currentTitle = '';

// Interaction state
let V = null;
let dragging = false;
let lastCell = -1;
let t = 0;
let spongePos = null;

function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 650);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { templateId, groutId, groutLevel, sunAngle, showGuide, tiles });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push({
    templateId, groutId, groutLevel,
    tiles: tiles.map((cell) => (cell ? { ...cell } : null)),
  });
  if (past.length > 35) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo yet.');
  templateId = p.templateId; groutId = p.groutId; groutLevel = p.groutLevel; tiles = p.tiles;
  sfx('undo');
  syncAll();
  store();
}

function guideMap() {
  const map = new Map();
  const tpl = TEMPLATE_MAP[templateId];
  if (tpl) for (const cell of tpl.cells) map.set(cell.r * GRID + cell.c, cell);
  return map;
}

function tileCount() {
  let n = 0;
  for (const x of tiles) if (x) n++;
  return n;
}

// ---------- Build layout
const view = h('div', { class: 'view' });
const topBar = h('div', { class: 'top-bar' });
const sunRange = h('input', {
  type: 'range', min: 0, max: 100, value: String(sunAngle), 'aria-label': 'Sunlight angle',
  oninput: () => { sunAngle = Number(sunRange.value); store(); },
});
const sunDock = h('div', { class: 'sun-dock' },
  h('label', '☀️ Sunlight'),
  sunRange,
  button('🧽 Grout Sweep', () => {
    remember();
    groutLevel = 1;
    tool = 'sponge';
    sfx('brush');
    if (V) fx.burst(V.w * .5, V.h * .5, { n: 24, colours: ['#ffffff', '#ffe9a8', '#8ee7f5'] });
    toast('Grout smoothed & tiles polished to a Mediterranean shine!');
    syncAll();
    store();
  }, { class: 'btn', style: 'min-height:34px;padding:.18em .7em;font-size:.84rem' }),
);
view.append(topBar, sunDock);

const tabsEl = h('div', { class: 'tabs' });
const wellEl = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, wellEl, footEl);
main.append(h('div', { class: 'studio' }, view, side));

// ---------- Board geometry & tile rendering
function boardRect(w, h) {
  const padTop = 64, padBot = 72, padX = 22;
  const size = Math.max(180, Math.min(w - padX * 2, h - padTop - padBot));
  return { x: (w - size) * .5, y: padTop + (h - padTop - padBot - size) * .5, size };
}

function drawTileShape(ctx, x, y, s, cell, sunX, sunY, shineBoost) {
  const col = COLOUR_MAP[cell.color] ?? COLOURS[0];
  const pad = s * (0.06 + groutLevel * 0.045);
  const bx = x + pad, by = y + pad, bs = s - pad * 2;
  const cx = x + s * .5, cy = y + s * .5;

  ctx.save();
  // Base shape path
  const trace = () => {
    ctx.beginPath();
    if (cell.shape === 'pebble') {
      ctx.arc(cx, cy, bs * .48, 0, Math.PI * 2);
    } else if (cell.shape === 'diamond') {
      ctx.moveTo(cx, by);
      ctx.lineTo(bx + bs, cy);
      ctx.lineTo(cx, by + bs);
      ctx.lineTo(bx, cy);
      ctx.closePath();
    } else if (cell.shape === 'triangle') {
      const pts = [
        [bx, by], [bx + bs, by], [bx + bs, by + bs], [bx, by + bs],
      ];
      const r = (cell.rot ?? 0) % 4;
      const a = pts[r], b = pts[(r + 1) % 4], d = pts[(r + 2) % 4];
      ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(d[0], d[1]); ctx.closePath();
    } else {
      ctx.roundRect(bx, by, bs, bs, Math.max(2, bs * .16));
    }
  };

  // Subtle cast shadow inside grout bed
  ctx.save();
  ctx.shadowColor = '#00000044';
  ctx.shadowBlur = 3;
  ctx.shadowOffsetX = 1.2;
  ctx.shadowOffsetY = 1.6;
  trace();
  ctx.fillStyle = col.hex;
  ctx.fill();
  ctx.restore();

  // Glazed gradient & ceramic bevel
  trace();
  const g = ctx.createLinearGradient(bx, by, bx + bs, by + bs);
  g.addColorStop(0, col.hi);
  g.addColorStop(0.28, col.hex);
  g.addColorStop(1, col.lo);
  ctx.fillStyle = g;
  ctx.fill();

  ctx.save();
  ctx.clip();
  // Specular sunlight reflection
  const dist = Math.hypot(cx - sunX, cy - sunY);
  const glint = Math.max(0, 1 - dist / (s * 8.5)) * (0.38 + shineBoost * 0.42);
  if (glint > 0.03) {
    ctx.fillStyle = `rgba(255, 253, 232, ${glint.toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(bx + bs * .32, by + bs * .26, bs * .34, bs * .16, -.45, 0, Math.PI * 2);
    ctx.fill();
  }
  // Gloss edge highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.42)';
  ctx.lineWidth = Math.max(1, bs * .09);
  trace();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function drawMosaicTo(ctx, rx, ry, size, { includeGuides = true, sunNorm = sunAngle / 100 } = {}) {
  const grout = GROUT_MAP[groutId] ?? GROUTS[0];
  const cellS = size / GRID;
  const sunX = rx + size * (0.1 + sunNorm * 0.8);
  const sunY = ry + size * (0.15 + Math.sin(sunNorm * Math.PI) * 0.25);

  // Carved Mediterranean wooden frame
  ctx.save();
  ctx.shadowColor = '#07111888';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#75492e';
  ctx.beginPath();
  ctx.roundRect(rx - 14, ry - 14, size + 28, size + 28, 18);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = '#b37a52';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(rx - 10, ry - 10, size + 20, size + 20, 14);
  ctx.stroke();

  // Grout / Mortar bed
  const bedGrad = ctx.createLinearGradient(rx, ry, rx + size, ry + size);
  bedGrad.addColorStop(0, grout.hex);
  bedGrad.addColorStop(1, grout.edge);
  ctx.fillStyle = bedGrad;
  ctx.beginPath();
  ctx.roundRect(rx, ry, size, size, 6);
  ctx.fill();

  // Faint grid lines when mortar is still fresh
  ctx.strokeStyle = groutId === 'charcoal' ? '#ffffff14' : '#00000014';
  ctx.lineWidth = 1;
  for (let i = 1; i < GRID; i++) {
    ctx.beginPath(); ctx.moveTo(rx + i * cellS, ry); ctx.lineTo(rx + i * cellS, ry + size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(rx, ry + i * cellS); ctx.lineTo(rx + size, ry + i * cellS); ctx.stroke();
  }

  // Optional template guide markers on empty cells
  const gMap = includeGuides && showGuide ? guideMap() : null;
  if (gMap && gMap.size) {
    for (let i = 0; i < GRID * GRID; i++) {
      if (tiles[i]) continue;
      const gCell = gMap.get(i);
      if (!gCell) continue;
      const col = COLOUR_MAP[gCell.color];
      if (!col) continue;
      const r = Math.floor(i / GRID), c = i % GRID;
      const cx = rx + (c + .5) * cellS, cy = ry + (r + .5) * cellS;
      ctx.fillStyle = col.hex + '55';
      ctx.beginPath();
      ctx.arc(cx, cy, cellS * .24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = col.hex + 'aa';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  }

  // Placed glossy tiles
  for (let i = 0; i < GRID * GRID; i++) {
    const cell = tiles[i];
    if (!cell) continue;
    const r = Math.floor(i / GRID), c = i % GRID;
    drawTileShape(ctx, rx + c * cellS, ry + r * cellS, cellS, cell, sunX, sunY, groutLevel);
  }

  // Subtle diagonal sunlight sheen across the completed mosaic
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(rx, ry, size, size, 6);
  ctx.clip();
  const beam = ctx.createRadialGradient(sunX, sunY, size * .04, sunX, sunY, size * .7);
  beam.addColorStop(0, `rgba(255, 250, 224, ${(0.18 + groutLevel * 0.14).toFixed(3)})`);
  beam.addColorStop(1, 'rgba(255, 250, 224, 0)');
  ctx.fillStyle = beam;
  ctx.fillRect(rx, ry, size, size);
  ctx.restore();
}

function drawStage(ctx, w, h, dt) {
  t += dt;
  fx.before(ctx);
  ctx.clearRect(0, 0, w, h);

  const b = boardRect(w, h);
  drawMosaicTo(ctx, b.x, b.y, b.size, { includeGuides: true, sunNorm: sunAngle / 100 });

  // Draw floating grout sponge cursor when sweeping
  if (tool === 'sponge' && spongePos) {
    ctx.save();
    ctx.translate(spongePos.x, spongePos.y);
    ctx.rotate(-0.2);
    ctx.fillStyle = '#f7d560';
    ctx.strokeStyle = '#9c7417';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(-24, -15, 48, 30, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d4a62a';
    for (const [px, py] of [[-12, -4], [4, 5], [14, -5], [-4, 6]]) {
      ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  fx.draw(ctx, dt);
  fx.after(ctx);
}

// ---------- Editing helpers
function applyAt(clientX, clientY, isTap) {
  if (!V) return;
  const b = boardRect(V.w, V.h);
  const c = Math.floor((clientX - b.x) / (b.size / GRID));
  const r = Math.floor((clientY - b.y) / (b.size / GRID));
  if (r < 0 || r >= GRID || c < 0 || c >= GRID) return;
  const idx = r * GRID + c;

  if (tool === 'sponge') {
    spongePos = { x: clientX, y: clientY };
    if (groutLevel < 1) {
      groutLevel = Math.min(1, groutLevel + 0.045);
      store();
    }
    if (Math.random() < .35) {
      fx.burst(clientX, clientY, { n: 4, colours: [GROUT_MAP[groutId]?.hex ?? '#fff', '#ffffff'], speed: 70, size: 3.5, gravity: 40, life: .45 });
    }
    if (idx !== lastCell) {
      lastCell = idx;
      sfx('brush', { vol: .45 });
    }
    return;
  }

  if (idx === lastCell && !isTap) return;
  lastCell = idx;

  if (tool === 'erase') {
    if (!tiles[idx]) return;
    tiles[idx] = null;
    sfx('pop', { rate: .8 });
    renderTop();
    store();
    return;
  }

  // Place tile (if tapping an existing triangle with same color, rotate it 90deg!)
  const cur = tiles[idx];
  if (isTap && cur && cur.shape === 'triangle' && activeShape === 'triangle' && cur.color === activeColour) {
    cur.rot = ((cur.rot ?? 0) + 1) % 4;
    activeRot = cur.rot;
    sfx('piece-place', { rate: 1.15 });
  } else {
    tiles[idx] = { color: activeColour, shape: activeShape, rot: activeRot };
    sfx('piece-place', { rate: .95 + ((r + c) % 5) * .04 });
  }
  fx.burst(clientX, clientY, { n: 6, colours: [COLOUR_MAP[activeColour]?.hi ?? '#fff', '#ffd369'], speed: 95, size: 3.5, life: .4 });
  renderTop();
  store();
}

function makeTemplateThumb(tpl) {
  const cv = h('canvas', { width: 64, height: 64 });
  const c = cv.getContext('2d');
  c.fillStyle = '#e4d6be';
  c.fillRect(0, 0, 64, 64);
  if (!tpl.cells.length) {
    c.strokeStyle = '#b8a88e';
    for (let i = 1; i < 4; i++) {
      c.beginPath(); c.moveTo(i * 16, 0); c.lineTo(i * 16, 64); c.stroke();
      c.beginPath(); c.moveTo(0, i * 16); c.lineTo(64, i * 16); c.stroke();
    }
    return cv;
  }
  const s = 64 / GRID;
  for (const cell of tpl.cells) {
    c.fillStyle = COLOUR_MAP[cell.color]?.hex ?? '#2884b8';
    c.fillRect(cell.c * s + .4, cell.r * s + .4, s - .8, s - .8);
  }
  return cv;
}

function makeThumbnail() {
  const cv = document.createElement('canvas');
  cv.width = 300; cv.height = 300;
  const c = cv.getContext('2d');
  c.fillStyle = '#254457';
  c.fillRect(0, 0, 300, 300);
  drawMosaicTo(c, 22, 22, 256, { includeGuides: false, sunNorm: sunAngle / 100 });
  return cv.toDataURL('image/png');
}

async function keepMosaic() {
  const tpl = TEMPLATE_MAP[templateId];
  const r = await keep('mosaictile', {
    id: currentId,
    title: currentTitle || `${tpl?.name ?? 'My'} Mosaic`,
    thumb: makeThumbnail(),
    data: { templateId, groutId, groutLevel, sunAngle, showGuide, tiles },
  });
  if (r) { currentId = r.id; currentTitle = r.title; }
}

function loadMosaic(item) {
  if (!item?.data) return;
  const d = item.data;
  templateId = d.templateId && TEMPLATE_MAP[d.templateId] ? d.templateId : 'free';
  groutId = d.groutId && GROUT_MAP[d.groutId] ? d.groutId : 'sand';
  groutLevel = typeof d.groutLevel === 'number' ? clamp(d.groutLevel, 0, 1) : 0.6;
  sunAngle = typeof d.sunAngle === 'number' ? clamp(d.sunAngle, 0, 100) : 35;
  sunRange.value = String(sunAngle);
  showGuide = d.showGuide !== false;
  tiles = Array.isArray(d.tiles) && d.tiles.length === GRID * GRID ? d.tiles : Array(GRID * GRID).fill(null);
  currentId = item.id ?? null;
  currentTitle = item.title ?? '';
  syncAll();
  store();
}

async function openSaved() {
  const item = await openMade('mosaictile');
  if (item) { loadMosaic(item); sfx('open'); }
}

// ---------- UI Rendering
function renderTop() {
  topBar.replaceChildren(
    button('🧱 Place Tile', () => { tool = 'place'; spongePos = null; renderTop(); }, { class: 'btn soft', 'aria-pressed': String(tool === 'place') }),
    button('🧽 Sponge Grout', () => { tool = 'sponge'; renderTop(); }, { class: 'btn soft', 'aria-pressed': String(tool === 'sponge') }),
    button('✖ Pry Tile', () => { tool = 'erase'; spongePos = null; renderTop(); }, { class: 'btn soft', 'aria-pressed': String(tool === 'erase') }),
    button(showGuide ? 'Guide: On' : 'Guide: Off', () => { showGuide = !showGuide; renderTop(); store(); }, { class: 'btn soft', 'aria-pressed': String(showGuide) }),
    h('div', { class: 'stat-pill' }, `${tileCount()} / ${GRID * GRID} tiles`),
  );
}

function renderTabs() {
  const items = [['tiles', 'Tiles (24)'], ['templates', 'Templates (15)'], ['grout', 'Grout & Shine']];
  tabsEl.replaceChildren(...items.map(([id, label]) =>
    button(label, () => { sideTab = id; renderTabs(); renderSide(); }, { class: 'btn', 'aria-pressed': String(sideTab === id) })
  ));
}

function renderSide() {
  if (sideTab === 'tiles') {
    const active = COLOUR_MAP[activeColour] ?? COLOURS[0];
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Tile Shape'),
        h('div', { class: 'opt-row' },
          SHAPES.map((s) => button(`${s.icon} ${s.name}`, () => {
            activeShape = s.id; tool = 'place'; sfx('tap'); renderTop(); renderSide();
          }, { class: 'btn', 'aria-pressed': String(activeShape === s.id) })),
          activeShape === 'triangle' && button('↻ Rotate', () => {
            activeRot = (activeRot + 1) % 4; sfx('click-switch'); toast('Triangle rotated 90°');
          }, { class: 'btn' }),
        )
      ),
      h('div', { class: 'sec' },
        h('h3', `Glossy Glaze Colours — ${active.name}`),
        h('p', 'Tap or drag across the mortar board to snap ceramic & glass tiles.'),
        h('div', { class: 'colour-grid' },
          COLOURS.map((c) => h('button', {
            type: 'button',
            class: 'col-btn',
            title: c.name,
            'aria-label': c.name,
            'aria-pressed': String(activeColour === c.id),
            style: `background:linear-gradient(135deg,${c.hi} 0%,${c.hex} 45%,${c.lo} 100%)`,
            onclick: () => { activeColour = c.id; tool = 'place'; sfx('tap'); renderTop(); renderSide(); },
          }))
        )
      )
    );
  } else if (sideTab === 'templates') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Guided Templates & Free Grid'),
        h('p', 'Pick a Mediterranean blueprint to show faint guide dots, or Fill Template to study & remix!'),
        h('div', { class: 'opt-row' },
          button('✨ Auto-Fill This Guide', () => {
            const tpl = TEMPLATE_MAP[templateId];
            if (!tpl || !tpl.cells.length) return toast('Pick a guided template first!');
            remember();
            tiles = Array(GRID * GRID).fill(null);
            for (const cell of tpl.cells) {
              tiles[cell.r * GRID + cell.c] = { color: cell.color, shape: cell.shape, rot: cell.rot ?? 0 };
            }
            sfx('sparkle');
            if (V) fx.burst(V.w * .5, V.h * .5, { n: 28 });
            syncAll();
            store();
          }, { class: 'btn' }),
        ),
        h('div', { class: 'tpl-grid' },
          TEMPLATES.map((tpl) => h('button', {
            type: 'button',
            class: 'tpl-btn',
            'aria-pressed': String(templateId === tpl.id),
            onclick: () => {
              remember();
              templateId = tpl.id;
              showGuide = tpl.id !== 'free';
              sfx('swoosh-in');
              syncAll();
              store();
              toast(tpl.id === 'free' ? 'Free Grid ready!' : `${tpl.name} guide loaded!`);
            },
          }, makeTemplateThumb(tpl), h('span', tpl.name)))
        )
      )
    );
  } else {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Grout Mortar Colour'),
        h('p', 'Choose white, warm sand, terracotta clay, or charcoal grout, then sweep the sponge over your mosaic!'),
        h('div', { class: 'grout-row' },
          GROUTS.map((g) => h('button', {
            type: 'button',
            class: 'grout-btn',
            'aria-pressed': String(groutId === g.id),
            onclick: () => { remember(); groutId = g.id; sfx('squish'); renderSide(); store(); },
          }, h('span', { class: 'grout-dot', style: `background:${g.hex}` }), g.name))
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Sponge Finish & Polish'),
        h('p', `Polish level: ${Math.round(groutLevel * 100)}%`),
        h('div', { class: 'opt-row' },
          button('Use Sponge Tool', () => { tool = 'sponge'; renderTop(); toast('Swipe your sponge across the tiles!'); }, { class: 'btn' }),
          button('Full Gloss Polish', () => {
            remember(); groutLevel = 1; sfx('sparkle');
            if (V) fx.burst(V.w * .5, V.h * .5, { n: 22 });
            renderSide(); store();
          }, { class: 'btn' }),
        )
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Mosaic', keepMosaic, { class: 'btn go' }),
    button('My Mosaics', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Clear Board', async () => {
      if (await sure('Clear all mosaic tiles?', 'Your mortar board will be wiped clean so you can start fresh.', 'Clear tiles')) {
        remember();
        tiles = Array(GRID * GRID).fill(null);
        groutLevel = 0.2;
        sfx('whoosh');
        syncAll();
        store();
      }
    }, { class: 'btn soft' }),
  );
}

function syncAll() {
  renderTop();
  renderTabs();
  renderSide();
}

// ---------- Canvas pointer events
V = stage(view, drawStage);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

cv.addEventListener('pointerdown', (e) => {
  const [x, y] = pt(e);
  cv.setPointerCapture(e.pointerId);
  remember();
  dragging = true;
  lastCell = -1;
  applyAt(x, y, true);
});

cv.addEventListener('pointermove', (e) => {
  const [x, y] = pt(e);
  if (tool === 'sponge') spongePos = { x, y };
  if (dragging) applyAt(x, y, false);
});

for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => {
    dragging = false;
    lastCell = -1;
  });
}

syncAll();
renderFoot();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadMosaic, oops);
