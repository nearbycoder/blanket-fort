import { h, $, ready, stage, button, save, keep, open as openMade, api, sure, toast, oops, clamp, calm, rnd, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { PIECES, FRIENDS, ITEM_MAP, drawTreeItem } from './pieces.js';

await ready;
const main = $('#main');
const fx = sparks();

// Persistent Treehouse State
const saved = await save.get('draft', null);
let lighting = saved?.lighting ?? 'day'; // day | sunset | night
let snapGrid = saved?.snapGrid ?? true;
let placed = Array.isArray(saved?.placed) ? saved.placed : [
  { id: 'deck', x: -16, y: 12, scale: 1.15, flip: false },
  { id: 'cabin', x: -16, y: -32, scale: 1.05, flip: false },
  { id: 'shingleroof', x: -16, y: -74, scale: 1.1, flip: false },
  { id: 'ladder', x: 36, y: 58, scale: 1.0, flip: false },
  { id: 'tireswing', x: -115, y: 42, scale: 1.0, flip: false },
  { id: 'fairylights', x: 75, y: -42, scale: 1.0, flip: false },
  { id: 'squirrel', x: -58, y: -6, scale: 0.9, flip: false },
  { id: 'owl', x: 64, y: -88, scale: 0.95, flip: false },
];
let made = saved?.made ?? {};

let sideTab = 'struct'; // struct | play | cosy | roof | friends
let activeTool = 'cabin';
let selected = -1;
let past = [];
let t = 0;
let W = 400, H = 400;

let saveTimer = null;
function store() { clearTimeout(saveTimer); saveTimer = setTimeout(flush, 650); }
function flush() { clearTimeout(saveTimer); return save.set('draft', { lighting, snapGrid, placed, made }); }
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push(placed.map((p) => ({ ...p })));
  if (past.length > 35) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo!');
  placed = p; selected = -1;
  sfx('undo');
  renderSelBar(); store();
}

function treeTransform(w = W, hh = H) {
  const cx = w * 0.5;
  const cy = hh * 0.56;
  const s = Math.min((w - 20) / 560, (hh - 70) / 420, 1.32);
  return { cx, cy, s };
}
function toLocal(sx, sy) {
  const { cx, cy, s } = treeTransform();
  return [(sx - cx) / s, (sy - cy) / s];
}
function maybeSnap(v) {
  return snapGrid ? Math.round(v / 14) * 14 : v;
}

// ---------------- Giant Animated Ancient Oak Scene ----------------
function drawSky(c, w, hh) {
  const g = c.createLinearGradient(0, 0, 0, hh);
  if (lighting === 'day') {
    g.addColorStop(0, '#6bc4f5'); g.addColorStop(0.7, '#d0f2ff'); g.addColorStop(1, '#c8f0c8');
  } else if (lighting === 'sunset') {
    g.addColorStop(0, '#4d3b78'); g.addColorStop(0.5, '#e87a64'); g.addColorStop(1, '#ffd080');
  } else {
    g.addColorStop(0, '#0f1838'); g.addColorStop(0.65, '#1e3059'); g.addColorStop(1, '#1b3830');
  }
  c.fillStyle = g; c.fillRect(0, 0, w, hh);

  if (lighting === 'night') {
    // Twinkling stars & crescent moon
    c.fillStyle = '#fff9cc';
    for (let i = 0; i < 36; i++) {
      const sx = (i * 97 + 23) % w, sy = (i * 53 + 17) % (hh * 0.65);
      c.globalAlpha = calm ? 0.8 : 0.35 + 0.65 * Math.sin(t * 2.4 + i);
      c.beginPath(); c.arc(sx, sy, (i % 3) ? 1.4 : 2.3, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
    c.fillStyle = '#fff3b0';
    c.beginPath(); c.arc(w - 74, 64, 24, 0, 7); c.fill();
    c.fillStyle = '#121d42';
    c.beginPath(); c.arc(w - 65, 58, 21, 0, 7); c.fill();
  } else {
    // Sun & drifting clouds
    c.fillStyle = lighting === 'sunset' ? '#ffae42' : '#ffe86b';
    c.beginPath(); c.arc(w - 78, lighting === 'sunset' ? hh * 0.42 : 68, 30, 0, 7); c.fill();
    c.fillStyle = lighting === 'sunset' ? '#ffd9b3aa' : '#ffffffcc';
    const sh = calm ? 0 : (t * 7) % (w + 180);
    for (const [cx, cy, r] of [[90, 72, 22], [320, 56, 26]]) {
      const x = ((cx + sh) % (w + 140)) - 70;
      c.beginPath(); c.arc(x, cy, r, 0, 7); c.arc(x + r, cy - 5, r * 0.85, 0, 7); c.arc(x + r * 1.8, cy, r * 0.75, 0, 7); c.fill();
    }
  }

  // Rolling forest meadow ground
  const gy = hh * 0.82;
  c.fillStyle = lighting === 'night' ? '#1b4028' : lighting === 'sunset' ? '#497d3b' : '#5cb856';
  c.beginPath(); c.moveTo(0, gy); c.quadraticCurveTo(w * 0.5, gy - 26, w, gy); c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();
}

function drawOakAndHouse(c, cx, cy, s, dt, interactive = true) {
  const night = lighting === 'night';
  const breeze = calm ? 0 : Math.sin(t * 1.3) * 4;

  c.save();
  c.translate(cx, cy);

  // Back lush oak canopy clusters!
  const leafDark = night ? '#1b4a30' : lighting === 'sunset' ? '#366e3a' : '#358c44';
  const leafMid  = night ? '#26613e' : lighting === 'sunset' ? '#4c8f46' : '#49ab52';
  const leafTop  = night ? '#32784b' : lighting === 'sunset' ? '#6ca84d' : '#63c464';

  c.fillStyle = leafDark;
  for (const [lx, ly, r] of [[-170, -60, 78], [-85, -135, 92], [20, -155, 98], [125, -125, 88], [185, -52, 74], [0, -80, 115]]) {
    c.beginPath(); c.arc((lx + breeze * 0.4) * s, ly * s, r * s, 0, 7); c.fill();
  }
  c.fillStyle = leafMid;
  for (const [lx, ly, r] of [[-140, -90, 62], [-35, -152, 72], [85, -142, 68], [150, -76, 60]]) {
    c.beginPath(); c.arc((lx + breeze * 0.8) * s, ly * s, r * s, 0, 7); c.fill();
  }

  // Mighty oak trunk, roots & sturdy building boughs
  c.fillStyle = night ? '#4a3120' : '#7a4d2c';
  c.strokeStyle = night ? '#2e1d12' : '#4f3018';
  c.lineWidth = 3 * s;
  c.beginPath();
  c.moveTo(-66 * s, 165 * s);
  c.quadraticCurveTo(-36 * s, 115 * s, -36 * s, 18 * s);
  c.lineTo(-162 * s, -22 * s); c.lineTo(-152 * s, -44 * s); c.lineTo(-28 * s, -18 * s);
  c.lineTo(-22 * s, -108 * s); c.lineTo(14 * s, -108 * s); c.lineTo(22 * s, -20 * s);
  c.lineTo(156 * s, -50 * s); c.lineTo(164 * s, -26 * s); c.lineTo(36 * s, 16 * s);
  c.quadraticCurveTo(36 * s, 115 * s, 70 * s, 165 * s);
  c.closePath();
  c.fill(); c.stroke();

  // Warm bark grooves
  c.strokeStyle = night ? '#362215' : '#5e391e'; c.lineWidth = 2.2 * s;
  c.beginPath();
  c.moveTo(-12 * s, 30 * s); c.quadraticCurveTo(-6 * s, 90 * s, -18 * s, 150 * s);
  c.moveTo(12 * s, 25 * s); c.quadraticCurveTo(8 * s, 85 * s, 20 * s, 148 * s);
  c.stroke();

  // Sunlit crown highlights
  c.fillStyle = leafTop;
  for (const [lx, ly, r] of [[-120, -135, 38], [15, -172, 46], [125, -122, 36]]) {
    c.beginPath(); c.arc((lx + breeze) * s, ly * s, r * s, 0, 7); c.fill();
  }

  // Placed Treehouse Pieces & Woodland Friends!
  placed.forEach((it, idx) => {
    c.save();
    c.translate(it.x * s, it.y * s);
    c.scale((it.flip ? -1 : 1) * it.scale * s, it.scale * s);
    drawTreeItem(c, it.id, t + idx * 0.7, { night, calm });
    c.restore();

    if (interactive && idx === selected) {
      c.save();
      c.strokeStyle = '#ffd25a'; c.lineWidth = 2.6; c.setLineDash([6, 4]);
      c.beginPath(); c.arc(it.x * s, it.y * s, 34 * it.scale * s, 0, 7); c.stroke();
      c.setLineDash([]);
      c.restore();
    }
  });

  // Dancing golden fireflies at night!
  if (night && !calm) {
    for (let i = 0; i < 12; i++) {
      const fxX = (Math.sin(t * 0.7 + i * 2.1) * 195) * s;
      const fxY = (-40 + Math.cos(t * 0.9 + i * 1.7) * 115) * s;
      const glow = 0.4 + 0.6 * Math.sin(t * 4 + i);
      c.fillStyle = `rgba(255, 240, 128, ${glow})`;
      c.beginPath(); c.arc(fxX, fxY, 3.2 * s, 0, 7); c.fill();
    }
  }

  c.restore();
}

function draw(c, w, hh, dt) {
  W = w; H = hh; t += dt;
  drawSky(c, w, hh);
  const { cx, cy, s } = treeTransform(w, hh);
  drawOakAndHouse(c, cx, cy, s, dt, true);
  fx.draw(c, dt);
}

// ---------------- Backpack Keep & Open ----------------
function makeThumb() {
  const cv = document.createElement('canvas');
  cv.width = 220; cv.height = 180;
  const c = cv.getContext('2d');
  drawSky(c, 220, 180);
  drawOakAndHouse(c, 110, 102, 0.38, 0, false);
  return cv.toDataURL('image/webp', 0.88);
}

async function keepTreehouse() {
  if (!placed.length) return toast('Place at least one treehouse piece first!');
  const r = await keep('treehouse', {
    data: { lighting, placed },
    thumb: makeThumb(),
    id: made.id ?? null,
    title: made.title || 'My Dream Treehouse',
    shared: !!made.shared,
  });
  if (r) { made = r; sfx('sparkle'); store(); }
}

async function openSaved() {
  const m = await openMade('treehouse');
  if (m) loadSaved(m);
}

function loadSaved(m) {
  const d = m?.data;
  if (!d) return;
  remember();
  lighting = d.lighting ?? 'day';
  placed = Array.isArray(d.placed) ? d.placed.map((p) => ({ ...p })) : [];
  made = m.mine ? { id: m.id, title: m.title, shared: !!m.shared } : {};
  selected = -1;
  sfx('open');
  renderTop(); renderSelBar(); store();
}

// ---------------- UI Layout ----------------
const topBar = h('div', { class: 'th-top' });
const selBar = h('div', { class: 'th-sel', hidden: true });
const view = h('div', { class: 'th-view' }, topBar, selBar);
const tabsEl = h('div', { class: 'th-tabs' });
const well = h('div', { class: 'th-well' });
const footEl = h('div', { class: 'th-foot' });
const side = h('aside', { class: 'th-side' }, tabsEl, well, footEl);
main.append(h('div', { class: 'th-lab' }, view, side));

function renderTop() {
  const labels = { day: 'Sunny Day', sunset: 'Golden Sunset', night: 'Starry Night' };
  topBar.replaceChildren(
    button(labels[lighting], () => {
      lighting = lighting === 'day' ? 'sunset' : lighting === 'sunset' ? 'night' : 'day';
      sfx('click-switch');
      renderTop(); store();
    }, { class: 'btn soft' }),
    button(snapGrid ? 'Snap: On' : 'Snap: Free', () => {
      snapGrid = !snapGrid; sfx('tap'); renderTop(); store();
    }, { class: 'btn soft' }),
  );
}

function renderSelBar() {
  if (selected < 0 || !placed[selected]) { selBar.hidden = true; return; }
  const it = placed[selected];
  const meta = ITEM_MAP[it.id];
  selBar.hidden = false;
  selBar.replaceChildren(
    h('span', { style: 'color:#ffd25a;font-weight:700;padding:0 5px;align-self:center;font-size:.84rem' }, meta?.name ?? 'Piece'),
    button('Bigger', () => { remember(); it.scale = clamp(it.scale + 0.16, 0.55, 1.85); sfx('tick'); store(); }),
    button('Smaller', () => { remember(); it.scale = clamp(it.scale - 0.16, 0.55, 1.85); sfx('tick'); store(); }),
    button('Flip', () => { remember(); it.flip = !it.flip; sfx('tick'); store(); }),
    button('Front', () => {
      if (selected < placed.length - 1) {
        remember();
        const [el] = placed.splice(selected, 1);
        placed.push(el);
        selected = placed.length - 1;
        sfx('tick'); store();
      }
    }),
    button('Remove', () => { remember(); placed.splice(selected, 1); selected = -1; sfx('pop'); renderSelBar(); store(); }, { class: 'btn del' }),
    button('Done', () => { selected = -1; renderSelBar(); }),
  );
}

function piecePreview(id) {
  const cv = h('canvas', { width: 88, height: 88 });
  const c = cv.getContext('2d');
  c.translate(44, 46);
  c.scale(0.68, 0.68);
  drawTreeItem(c, id, 0, { night: false, calm: true });
  return cv;
}

function addPiece(id) {
  remember();
  const meta = ITEM_MAP[id];
  const nx = maybeSnap(rnd(-110, 110));
  const ny = maybeSnap(rnd(-85, 45));
  placed.push({ id, x: nx, y: ny, scale: 1.0, flip: false });
  selected = placed.length - 1;
  sfx(meta?.sfx ?? 'piece-place', { vol: 0.6 });
  const { cx, cy, s } = treeTransform();
  if (!calm) fx.burst(cx + nx * s, cy + ny * s, { shapes: ['star'], n: 8, colours: ['#ffd25a', '#7ce6a8'] });
  renderSelBar(); store();
}

function renderSide() {
  tabsEl.replaceChildren(
    ...[
      ['struct', 'Build'],
      ['play', 'Play'],
      ['cosy', 'Cosy'],
      ['roof', 'Top'],
      ['friends', '12 Pals'],
    ].map(([id, label]) =>
      button(label, () => { sideTab = id; sfx('tick'); renderSide(); }, { 'aria-pressed': String(sideTab === id) })
    ),
  );

  const list = sideTab === 'friends' ? FRIENDS : PIECES.filter((p) => p.cat === sideTab);
  well.replaceChildren(
    h('small', { style: 'opacity:.88;padding:0 2px' }, 'Tap a piece to add it to the oak, or tap anywhere on the tree to place it!'),
    h('div', { class: 'pc-grid' },
      ...list.map((it) => h('button', {
        type: 'button', class: 'pc-btn', 'aria-pressed': String(activeTool === it.id),
        onclick: () => { activeTool = it.id; addPiece(it.id); renderSide(); },
      }, piecePreview(it.id), it.name)),
    ),
  );
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Treehouse', keepTreehouse, { class: 'btn go' }),
    button('My Treehouses', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Clear', async () => {
      if (!placed.length) return;
      if (await sure('Clear the oak?', 'Take down all treehouse pieces and start fresh?', 'Clear it')) {
        remember(); placed = []; selected = -1; made = {}; sfx('whoosh'); renderSelBar(); store();
      }
    }, { class: 'btn soft' }),
  );
}

// ---------------- Dragging & Tapping on the Oak ----------------
const V = stage(view, draw);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
let dragging = null;

cv.addEventListener('pointerdown', (e) => {
  const [sx, sy] = pt(e);
  const [lx, ly] = toLocal(sx, sy);

  let hit = -1;
  for (let i = placed.length - 1; i >= 0; i--) {
    if (Math.hypot(lx - placed[i].x, ly - placed[i].y) < 34 * placed[i].scale) { hit = i; break; }
  }
  if (hit >= 0) {
    remember();
    selected = hit;
    dragging = { id: e.pointerId, idx: hit, dx: placed[hit].x - lx, dy: placed[hit].y - ly };
    cv.setPointerCapture(e.pointerId);
    sfx(ITEM_MAP[placed[hit].id]?.sfx ?? 'tick', { vol: 0.55 });
    renderSelBar();
    e.preventDefault();
    return;
  }

  if (selected >= 0) { selected = -1; renderSelBar(); return; }
  remember();
  const nx = clamp(maybeSnap(lx), -235, 235);
  const ny = clamp(maybeSnap(ly), -165, 130);
  placed.push({ id: activeTool, x: nx, y: ny, scale: 1.0, flip: false });
  selected = placed.length - 1;
  sfx(ITEM_MAP[activeTool]?.sfx ?? 'piece-place', { vol: 0.6 });
  if (!calm) fx.burst(sx, sy, { shapes: ['star'], n: 8, colours: ['#ffd25a', '#7ce6a8'] });
  renderSelBar(); store();
});

cv.addEventListener('pointermove', (e) => {
  if (!dragging || e.pointerId !== dragging.id) return;
  const [sx, sy] = pt(e);
  const [lx, ly] = toLocal(sx, sy);
  const it = placed[dragging.idx];
  if (it) {
    it.x = clamp(maybeSnap(lx + dragging.dx), -235, 235);
    it.y = clamp(maybeSnap(ly + dragging.dy), -165, 130);
  }
});
for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => { if (dragging) { dragging = null; store(); } });
}

renderTop();
renderSide();
renderFoot();
renderSelBar();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadSaved, oops);
