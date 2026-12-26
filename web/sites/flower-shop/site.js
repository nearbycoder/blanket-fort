import { h, $, ready, stage, button, save, keep, open as openMade, api, sure, sound, score, toast, oops, clamp, calm, rnd, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { FLOWERS, FLOWER_MAP, WRAPS, RIBBONS, CUSTOMERS, drawFlowerHead, drawCustomerAvatar } from './flowers.js';

await ready;
const main = $('#main');
const fx = sparks();

// Persistent florist state
const saved = await save.get('draft', null);
let mode = saved?.mode ?? 'orders'; // 'orders' | 'free'
let orderIdx = typeof saved?.orderIdx === 'number' ? saved.orderIdx % CUSTOMERS.length : 0;
let filledOrders = await save.get('filledOrders', []); // array of customer IDs completed
let wrapId = WRAPS.some((w) => w.id === saved?.wrapId) ? saved.wrapId : 'kraft';
let ribbonId = RIBBONS.some((r) => r.id === saved?.ribbonId) ? saved.ribbonId : 'rose';
let stems = Array.isArray(saved?.stems) ? saved.stems : [
  { id: 'sunflower', x: -34, y: -42, rot: -0.22, scale: 1.05 },
  { id: 'daisy', x: 32, y: -36, rot: 0.2, scale: 1.0 },
  { id: 'fern', x: -58, y: -12, rot: -0.42, scale: 1.0 },
  { id: 'eucalyptus', x: 56, y: -14, rot: 0.38, scale: 1.0 },
];
let made = saved?.made ?? {};

let sideTab = 'flowers'; // flowers | greens | wraps
let selected = -1;
let dewdrops = [];
let past = [];
let t = 0;
let W = 400, H = 400;

let saveTimer = null;
function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 600);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { mode, orderIdx, wrapId, ribbonId, stems, made });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push({ wrapId, ribbonId, stems: stems.map((s) => ({ ...s })) });
  if (past.length > 30) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo!');
  wrapId = p.wrapId; ribbonId = p.ribbonId; stems = p.stems; selected = -1;
  sfx('undo');
  renderOrderCard(); renderSide(); renderSelBar(); store();
}

function bouquetTransform(w = W, hh = H) {
  const cx = w * 0.5;
  const cy = hh * (mode === 'orders' ? 0.62 : 0.56);
  const s = Math.min((w - 36) / 340, (hh - 170) / 340, 1.24);
  return { cx, cy, s };
}
function toLocal(sx, sy) {
  const { cx, cy, s } = bouquetTransform();
  return [(sx - cx) / s, (sy - cy) / s];
}

function checkRequirement(req) {
  const wrapObj = WRAPS.find((w) => w.id === wrapId) ?? WRAPS[0];
  if (req.type === 'total') return stems.length >= req.n;
  if (req.type === 'green') return stems.filter((s) => FLOWER_MAP[s.id]?.green).length >= req.n;
  if (req.type === 'color') return stems.filter((s) => FLOWER_MAP[s.id]?.colors.includes(req.val)).length >= req.n;
  if (req.type === 'tag') return stems.filter((s) => FLOWER_MAP[s.id]?.tags.includes(req.val)).length >= req.n;
  if (req.type === 'flower') return stems.filter((s) => s.id === req.val).length >= req.n;
  if (req.type === 'vase') return wrapObj.kind === 'vase';
  if (req.type === 'wrap') return wrapId === req.val;
  if (req.type === 'ribbon') return ribbonId === req.val;
  return false;
}

function addStem(id) {
  remember();
  const n = stems.length;
  // Auto-fan stems nicely like a real florist spiral!
  const spread = ((n % 7) - 3) * 24 + rnd(-10, 10);
  const height = -45 - (n % 3) * 24 + rnd(-8, 8);
  stems.push({
    id,
    x: clamp(spread, -92, 92),
    y: clamp(height, -125, 18),
    rot: clamp(spread * 0.006, -0.55, 0.55),
    scale: 1.0,
  });
  selected = stems.length - 1;
  sfx('snip', { vol: 0.45, rate: rnd(0.95, 1.15) });
  const { cx, cy, s } = bouquetTransform();
  const st = stems[selected];
  if (!calm) fx.burst(cx + st.x * s, cy + st.y * s, { shapes: ['star'], n: 7, colours: ['#ffd43b', '#ff85b3', '#7ce6a8'] });
  renderOrderCard();
  renderSelBar();
  store();
}

function spritzWater() {
  sfx('splash', { vol: 0.35, rate: 1.5 });
  for (let i = 0; i < 16; i++) {
    dewdrops.push({ x: rnd(-85, 85), y: rnd(-115, 25), r: rnd(2, 4), life: rnd(1.0, 2.2) });
  }
  toast('Fresh cool mist — petals are sparkling!');
}

function deliverOrder() {
  const cust = CUSTOMERS[orderIdx];
  const allMet = cust.reqs.every(checkRequirement);
  if (!allMet) {
    sfx('bad');
    toast('Check the little green badges on the customer card — almost there!');
    return;
  }
  if (!filledOrders.includes(cust.id)) {
    filledOrders.push(cust.id);
    save.set('filledOrders', filledOrders);
  }
  score('flower-shop', filledOrders.length).catch(() => null);
  sound.win();
  sfx('applause', { vol: 0.55 });
  const { cx, cy } = bouquetTransform();
  fx.burst(cx, cy - 30, { n: 26, shapes: ['heart', 'star'], colours: ['#ff7597', '#ffd43b', '#7be3a8', '#80beff'] });
  toast(`${cust.name} loves the bouquet! (${filledOrders.length}/30 Village Orders filled!)`);

  // Advance to next customer & clear bench gently
  orderIdx = (orderIdx + 1) % CUSTOMERS.length;
  stems = [];
  selected = -1;
  renderTop();
  renderOrderCard();
  renderSelBar();
  store();
}

// ---------------- Drawing the Corner Florist & Bouquet ----------------
function drawBackdrop(c, w, hh) {
  // Sunlit corner flower shop interior
  const bg = c.createLinearGradient(0, 0, 0, hh);
  bg.addColorStop(0, '#fff5f8');
  bg.addColorStop(0.68, '#ffe7ef');
  bg.addColorStop(1, '#f5d2df');
  c.fillStyle = bg; c.fillRect(0, 0, w, hh);

  // Scalloped striped awning at top
  const sw = 36;
  for (let x = 0, i = 0; x < w + sw; x += sw, i++) {
    c.fillStyle = i % 2 === 0 ? '#f06d97' : '#fff7fa';
    c.beginPath(); c.arc(x + sw / 2, 16, sw / 2, 0, Math.PI); c.fill();
    c.fillRect(x, 0, sw, 16);
  }

  // Sunlit florist wooden counter
  const tableY = hh * 0.78;
  c.fillStyle = '#c48d5e'; c.fillRect(0, tableY, w, hh - tableY);
  c.fillStyle = '#dfa878'; c.fillRect(0, tableY, w, 12);
}

function drawBouquetScene(c, cx, cy, s, dt, interactive = true) {
  const wrap = WRAPS.find((w) => w.id === wrapId) ?? WRAPS[0];
  const rib = RIBBONS.find((r) => r.id === ribbonId) ?? RIBBONS[0];

  c.save();
  c.translate(cx, cy);

  // Soft tabletop shadow
  c.fillStyle = 'rgba(72, 32, 48, 0.16)';
  c.beginPath(); c.ellipse(0, 128 * s, 72 * s, 14 * s, 0, 0, 7); c.fill();

  // Back paper cone if wrapped bouquet
  if (wrap.kind === 'wrap') {
    c.fillStyle = wrap.accent;
    c.beginPath();
    c.moveTo(-98 * s, -48 * s);
    c.lineTo(0, -82 * s);
    c.lineTo(98 * s, -48 * s);
    c.lineTo(30 * s, 118 * s);
    c.lineTo(-30 * s, 118 * s);
    c.closePath();
    c.fill();
  }

  // Green stems converging to the bouquet neck!
  for (const st of stems) {
    c.strokeStyle = '#3b8c50';
    c.lineWidth = 4.2 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(st.x * s, st.y * s);
    c.quadraticCurveTo(st.x * 0.45 * s, 32 * s, (st.x * 0.14) * s, 108 * s);
    c.stroke();
  }

  // Draw greenery behind, then flowers in front!
  const drawList = stems.map((st, idx) => ({ st, idx, fl: FLOWER_MAP[st.id] })).filter((x) => x.fl);
  drawList.sort((a, b) => (b.fl.green ? 1 : 0) - (a.fl.green ? 1 : 0));

  for (const { st, idx, fl } of drawList) {
    const sway = calm ? 0 : Math.sin(t * 1.8 + idx) * 0.03;
    c.save();
    c.translate(st.x * s, st.y * s);
    c.rotate(st.rot + sway);
    drawFlowerHead(c, fl, 24 * st.scale * s);
    c.restore();

    if (interactive && idx === selected) {
      c.save();
      c.strokeStyle = '#e85d8a';
      c.lineWidth = 2.4;
      c.setLineDash([5, 4]);
      c.beginPath(); c.arc(st.x * s, st.y * s, 28 * st.scale * s, 0, 7); c.stroke();
      c.setLineDash([]);
      c.restore();
    }
  }

  // Front Paper Wrap or Ceramic Vase / Hatbox
  if (wrap.kind === 'wrap') {
    c.fillStyle = wrap.col;
    c.strokeStyle = '#6e453244'; c.lineWidth = 2 * s;
    c.beginPath();
    c.moveTo(-82 * s, 10 * s);
    c.quadraticCurveTo(0, 34 * s, 82 * s, 10 * s);
    c.lineTo(34 * s, 124 * s);
    c.lineTo(-34 * s, 124 * s);
    c.closePath();
    c.fill(); c.stroke();

    // Cute pattern detail on wrap
    if (wrap.id === 'polka') {
      c.fillStyle = wrap.accent;
      for (const [px, py] of [[-38, 42], [-8, 52], [28, 44], [-22, 82], [14, 86], [0, 108]]) {
        c.beginPath(); c.arc(px * s, py * s, 5.5 * s, 0, 7); c.fill();
      }
    } else if (wrap.id === 'gingham') {
      c.strokeStyle = wrap.accent + '88'; c.lineWidth = 5 * s;
      for (let x = -48; x <= 48; x += 24) {
        c.beginPath(); c.moveTo(x * s, 26 * s); c.lineTo(x * 0.55 * s, 118 * s); c.stroke();
      }
    }
  } else if (wrap.id === 'hatbox') {
    c.fillStyle = wrap.col; c.strokeStyle = '#b59a7a'; c.lineWidth = 2 * s;
    c.beginPath(); c.roundRect(-62 * s, 20 * s, 124 * s, 106 * s, 12 * s); c.fill(); c.stroke();
    c.fillStyle = wrap.accent + 'cc';
    for (let x = -46; x <= 46; x += 23) c.fillRect(x * s, 22 * s, 10 * s, 102 * s);
    c.fillStyle = wrap.col;
    c.beginPath(); c.roundRect(-68 * s, 14 * s, 136 * s, 18 * s, 8 * s); c.fill(); c.stroke();
  } else if (wrap.id === 'pitcher') {
    c.strokeStyle = wrap.accent; c.lineWidth = 8 * s;
    c.beginPath(); c.arc(54 * s, 68 * s, 22 * s, -Math.PI * 0.45, Math.PI * 0.45); c.stroke();
    c.fillStyle = wrap.col; c.strokeStyle = '#9aa6b5'; c.lineWidth = 2.4 * s;
    c.beginPath();
    c.moveTo(-42 * s, 22 * s); c.lineTo(42 * s, 22 * s);
    c.quadraticCurveTo(64 * s, 72 * s, 44 * s, 124 * s);
    c.lineTo(-44 * s, 124 * s);
    c.quadraticCurveTo(-64 * s, 72 * s, -42 * s, 22 * s);
    c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = wrap.accent; c.lineWidth = 3 * s;
    c.beginPath(); c.moveTo(-46 * s, 54 * s); c.lineTo(46 * s, 54 * s); c.stroke();
  } else {
    c.fillStyle = wrap.col; c.strokeStyle = wrap.accent; c.lineWidth = 2.4 * s;
    c.beginPath();
    c.moveTo(-50 * s, 20 * s); c.lineTo(50 * s, 20 * s);
    c.quadraticCurveTo(62 * s, 78 * s, 38 * s, 126 * s);
    c.lineTo(-38 * s, 126 * s);
    c.quadraticCurveTo(-62 * s, 78 * s, -50 * s, 20 * s);
    c.closePath(); c.fill(); c.stroke();
    c.fillStyle = wrap.accent;
    c.beginPath(); c.roundRect(-55 * s, 14 * s, 110 * s, 14 * s, 6 * s); c.fill();
  }

  // Tied Silk Ribbon Bow!
  const ry = wrap.kind === 'wrap' ? 76 * s : 62 * s;
  c.fillStyle = rib.col;
  c.fillRect(-46 * s, ry - 6 * s, 92 * s, 12 * s);
  // Bow loops & tails
  c.beginPath(); c.ellipse(-18 * s, ry, 18 * s, 11 * s, -0.25, 0, 7); c.fill();
  c.beginPath(); c.ellipse(18 * s, ry, 18 * s, 11 * s, 0.25, 0, 7); c.fill();
  c.strokeStyle = rib.col; c.lineWidth = 7 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-4 * s, ry + 5 * s); c.lineTo(-18 * s, ry + 30 * s); c.moveTo(4 * s, ry + 5 * s); c.lineTo(18 * s, ry + 30 * s); c.stroke();
  c.fillStyle = '#ffffff66'; c.beginPath(); c.arc(0, ry, 7 * s, 0, 7); c.fill();

  // Sparkling mist dewdrops
  for (let i = dewdrops.length - 1; i >= 0; i--) {
    const d = dewdrops[i];
    d.life -= dt;
    d.y += 14 * dt;
    c.fillStyle = `rgba(210, 244, 255, ${clamp(d.life, 0, 0.9)})`;
    c.beginPath(); c.arc(d.x * s, d.y * s, d.r * s, 0, 7); c.fill();
    if (d.life <= 0) dewdrops.splice(i, 1);
  }

  c.restore();
}

function draw(c, w, hh, dt) {
  W = w; H = hh; t += dt;
  drawBackdrop(c, w, hh);
  const { cx, cy, s } = bouquetTransform(w, hh);
  drawBouquetScene(c, cx, cy, s, dt, true);
  fx.draw(c, dt);
}

// ---------------- Backpack Keep & Open ----------------
function makeThumb() {
  const cv = document.createElement('canvas');
  cv.width = 220; cv.height = 200;
  const c = cv.getContext('2d');
  drawBackdrop(c, 220, 200);
  drawBouquetScene(c, 110, 112, 0.56, 0, false);
  return cv.toDataURL('image/webp', 0.88);
}

async function keepBouquet() {
  if (!stems.length) return toast('Add at least one flower first!');
  const r = await keep('bouquet', {
    data: { wrapId, ribbonId, stems },
    thumb: makeThumb(),
    id: made.id ?? null,
    title: made.title || 'My Flower Bouquet',
    shared: !!made.shared,
  });
  if (r) {
    made = r;
    sfx('sparkle');
    store();
  }
}

async function openSaved() {
  const m = await openMade('bouquet');
  if (m) loadSaved(m);
}

function loadSaved(m) {
  const d = m?.data;
  if (!d) return;
  remember();
  wrapId = WRAPS.some((w) => w.id === d.wrapId) ? d.wrapId : 'kraft';
  ribbonId = RIBBONS.some((r) => r.id === d.ribbonId) ? d.ribbonId : 'rose';
  stems = Array.isArray(d.stems) ? d.stems.map((s) => ({ ...s })) : [];
  made = m.mine ? { id: m.id, title: m.title, shared: !!m.shared } : {};
  selected = -1;
  sfx('open');
  renderOrderCard(); renderSide(); renderSelBar(); store();
}

// ---------------- UI Layout ----------------
const topBar = h('div', { class: 'fs-top' });
const orderCard = h('div', { class: 'fs-order' });
const selBar = h('div', { class: 'fs-sel', hidden: true });
const view = h('div', { class: 'fs-view' }, topBar, orderCard, selBar);
const tabsEl = h('div', { class: 'fs-tabs' });
const well = h('div', { class: 'fs-well' });
const footEl = h('div', { class: 'fs-foot' });
const side = h('aside', { class: 'fs-side' }, tabsEl, well, footEl);
main.append(h('div', { class: 'fs-lab' }, view, side));

function renderTop() {
  topBar.replaceChildren(
    button(mode === 'orders' ? `Orders (${filledOrders.length}/30)` : 'Customer Orders', () => {
      mode = 'orders'; sfx('tap'); renderTop(); renderOrderCard(); store();
    }, { class: mode === 'orders' ? 'btn' : 'btn soft' }),
    button('Free Design', () => {
      mode = 'free'; sfx('tap'); renderTop(); renderOrderCard(); store();
    }, { class: mode === 'free' ? 'btn' : 'btn soft' }),
    button('Spritz Dew', spritzWater, { class: 'btn soft' }),
  );
}

function renderOrderCard() {
  if (mode !== 'orders') {
    orderCard.hidden = true;
    return;
  }
  orderCard.hidden = false;
  const cust = CUSTOMERS[orderIdx];
  const avatar = h('canvas', { width: 56, height: 56 });
  drawCustomerAvatar(avatar.getContext('2d'), cust, 56);
  const allMet = cust.reqs.every(checkRequirement);

  orderCard.replaceChildren(
    h('div', { class: 'fs-order-row' },
      avatar,
      h('div', { style: 'flex:1' },
        h('strong', `${cust.name} `),
        h('small', { style: 'opacity:.7' }, `Order #${orderIdx + 1}/30`),
        h('p', `“${cust.line}”`),
      ),
      button('Next', () => { orderIdx = (orderIdx + 1) % CUSTOMERS.length; sfx('page'); renderOrderCard(); store(); }, { class: 'btn soft', style: 'min-height:34px;font-size:.78rem;padding:.2em .6em' }),
    ),
    h('div', { class: 'fs-reqs' },
      ...cust.reqs.map((r) => {
        const ok = checkRequirement(r);
        return h('span', { class: 'req-pill' + (ok ? ' done' : '') }, `${ok ? '✓ ' : ''}${r.label}`);
      }),
      allMet && button('Deliver Bouquet!', deliverOrder, { class: 'btn', style: 'min-height:32px;font-size:.82rem;padding:.2em .75em;background:#3eb572' }),
    ),
  );
}

function renderSelBar() {
  if (selected < 0 || !stems[selected]) { selBar.hidden = true; return; }
  const st = stems[selected];
  const fl = FLOWER_MAP[st.id];
  selBar.hidden = false;
  selBar.replaceChildren(
    h('span', { style: 'color:#ffd4e6;font-weight:700;padding:0 5px;align-self:center;font-size:.84rem' }, fl?.name ?? 'Stem'),
    button('Tilt ↺', () => { remember(); st.rot = clamp(st.rot - 0.16, -0.9, 0.9); sfx('tick'); store(); }),
    button('Tilt ↻', () => { remember(); st.rot = clamp(st.rot + 0.16, -0.9, 0.9); sfx('tick'); store(); }),
    button('Bigger', () => { remember(); st.scale = clamp(st.scale + 0.15, 0.65, 1.5); sfx('tick'); store(); }),
    button('Smaller', () => { remember(); st.scale = clamp(st.scale - 0.15, 0.65, 1.5); sfx('tick'); store(); }),
    button('Trim', () => { remember(); stems.splice(selected, 1); selected = -1; sfx('snip'); renderOrderCard(); renderSelBar(); store(); }, { class: 'btn del' }),
    button('Done', () => { selected = -1; renderSelBar(); }),
  );
}

function flowerIcon(fl) {
  const cv = h('canvas', { width: 72, height: 72 });
  const c = cv.getContext('2d');
  c.translate(36, 36);
  drawFlowerHead(c, fl, 24);
  return cv;
}

function renderSide() {
  tabsEl.replaceChildren(
    ...[['flowers', '26 Flowers'], ['greens', '4 Greenery'], ['wraps', '12 Wraps']].map(([id, label]) =>
      button(label, () => { sideTab = id; sfx('tick'); renderSide(); }, { 'aria-pressed': String(sideTab === id) })
    ),
  );

  if (sideTab === 'wraps') {
    well.replaceChildren(
      h('div', { class: 'fl-card' },
        h('h3', '6 Paper Wraps & Vases'),
        h('div', { class: 'wrap-grid' },
          ...WRAPS.map((w) => h('button', {
            type: 'button', class: 'sw-btn', 'aria-pressed': String(wrapId === w.id),
            onclick: () => { remember(); wrapId = w.id; sfx('page'); renderOrderCard(); renderSide(); store(); },
          }, h('span', { class: 'sw-dot', style: `background:${w.col}` }), w.name)),
        ),
      ),
      h('div', { class: 'fl-card' },
        h('h3', '6 Silk Ribbons & Twines'),
        h('div', { class: 'rib-grid' },
          ...RIBBONS.map((r) => h('button', {
            type: 'button', class: 'sw-btn', 'aria-pressed': String(ribbonId === r.id),
            onclick: () => { remember(); ribbonId = r.id; sfx('stitch'); renderOrderCard(); renderSide(); store(); },
          }, h('span', { class: 'sw-dot', style: `background:${r.col}` }), r.name)),
        ),
      ),
    );
    return;
  }

  const list = FLOWERS.filter((f) => sideTab === 'greens' ? f.green : !f.green);
  well.replaceChildren(
    h('div', { class: 'fl-grid' },
      ...list.map((fl) => h('button', {
        type: 'button', class: 'fl-btn',
        onclick: () => addStem(fl.id),
      }, flowerIcon(fl), fl.name)),
    ),
  );
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Bouquet', keepBouquet, { class: 'btn go' }),
    button('My Bouquets', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Clear', async () => {
      if (!stems.length) return;
      if (await sure('Clear this bouquet?', 'Start fresh on the florist bench?', 'Clear it')) {
        remember(); stems = []; selected = -1; made = {}; sfx('whoosh'); renderOrderCard(); renderSelBar(); store();
      }
    }, { class: 'btn soft' }),
  );
}

// ---------------- Dragging Stems on Bench ----------------
const V = stage(view, draw);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
let dragging = null;

cv.addEventListener('pointerdown', (e) => {
  const [sx, sy] = pt(e);
  const [lx, ly] = toLocal(sx, sy);
  let hit = -1;
  for (let i = stems.length - 1; i >= 0; i--) {
    if (Math.hypot(lx - stems[i].x, ly - stems[i].y) < 30 * stems[i].scale) { hit = i; break; }
  }
  if (hit >= 0) {
    remember();
    selected = hit;
    dragging = { id: e.pointerId, idx: hit, dx: stems[hit].x - lx, dy: stems[hit].y - ly };
    cv.setPointerCapture(e.pointerId);
    sfx('tick', { vol: 0.5 });
    renderSelBar();
    e.preventDefault();
  } else {
    selected = -1;
    renderSelBar();
  }
});

cv.addEventListener('pointermove', (e) => {
  if (!dragging || e.pointerId !== dragging.id) return;
  const [sx, sy] = pt(e);
  const [lx, ly] = toLocal(sx, sy);
  const st = stems[dragging.idx];
  if (st) {
    st.x = clamp(lx + dragging.dx, -115, 115);
    st.y = clamp(ly + dragging.dy, -145, 25);
  }
});
for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => { if (dragging) { dragging = null; store(); } });
}

renderTop();
renderOrderCard();
renderSide();
renderFoot();
renderSelBar();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadSaved, oops);
