import { h, $, ready, stage, drag, button, save, sound, score, toast, rnd, pick, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { CATS, DECORATIONS, TREATS, SPOTS, drawCat } from './cats.js';

await ready;

// Persistent café progress
let hearts = await save.get('hearts', 0);
let album = await save.get('album', {}); // { [catId]: friendshipHearts }
let ownedDecos = await save.get('ownedDecos', ['cattree', 'cushion', 'rug']);
let placedDecos = await save.get('placedDecos', ['cattree', 'cushion', 'rug']);

let tool = 'hand'; // hand | wand | brush | milk | tea | smoothie
let openModal = null; // null | 'album' | 'decor'
let t = 0;
let ptr = { x: -999, y: -999, down: false };
let draggingCat = null;

const ROOM_W = 920;
const ROOM_H = 540;
let scale = 1, offX = 0, offY = 0;

// Active cats strolling in the café (6 cozy guests at a time!)
let guests = [];

function spawnGuest(catObj, x, y) {
  if (!album[catObj.id]) {
    album[catObj.id] = 1;
    save.set('album', album);
  }
  return {
    cat: catObj,
    x: x ?? rnd(150, ROOM_W - 150),
    y: y ?? rnd(280, ROOM_H - 95),
    tx: rnd(160, ROOM_W - 160),
    ty: rnd(280, ROOM_H - 95),
    facing: 1,
    state: 'walk', // walk | sit | nap | play
    timer: rnd(2, 5),
    happy: 0,
    want: Math.random() < 0.7 ? catObj.favTreat : pick(TREATS).id,
    wantTimer: rnd(2, 6),
    spot: null,
  };
}

function seedGuests() {
  guests = [];
  const startCats = CATS.slice(0, 6);
  startCats.forEach((c, i) => guests.push(spawnGuest(c, 180 + i * 115, 340 + (i % 2) * 75)));
}
seedGuests();

function inviteNewVisitors() {
  // Prefer cats not yet in album so kids can meet all 24 easily!
  const unmet = CATS.filter((c) => !album[c.id]);
  const pool = unmet.length >= 3 ? [...unmet, ...CATS] : CATS;
  const chosen = [];
  while (chosen.length < 6) {
    const pickOne = chosen.length < 3 && unmet.length
      ? unmet[chosen.length % unmet.length]
      : pick(pool);
    if (!chosen.includes(pickOne)) chosen.push(pickOne);
  }
  guests = chosen.map((c, i) => spawnGuest(c, 160 + i * 118, 330 + (i % 2) * 80));
  sfx('door');
  setTimeout(() => sfx('cat', { vol: 0.45 }), 220);
  toast('Fresh pawprints! New cats wandered into the café!');
  renderChrome();
}

function addPurrHearts(g, amount, msg) {
  hearts += amount;
  album[g.cat.id] = (album[g.cat.id] ?? 0) + amount;
  g.happy = 2.8;
  save.set('hearts', hearts);
  save.set('album', album);
  score('cat-cafe', hearts).catch(() => null);
  fx.burst(g.x, g.y - 25, { n: 10 + amount * 3, shapes: ['heart', 'star'], colours: ['#ff748c', '#ffe259', '#ff9eb5'] });
  fx.words(g.x, g.y - 45, msg ?? `+${amount} Purr!`, '#ff5a78', 18);
  renderChrome();
}

const fx = sparks();
const root = h('div', { class: 'cf-root' });
$('#main').append(root);

const topBar = h('div', { class: 'cf-top' });
const dockBar = h('div', { class: 'cf-dock' });
const modalHost = h('div', { class: 'cf-modal', hidden: true });
root.append(topBar, dockBar, modalHost);

function toRoom(sx, sy) {
  return [(sx - offX) / scale, (sy - offY) / scale];
}

// Cozy furniture hot-spots in room coordinates
function getDropZones() {
  const zones = [
    { id: 'sunbeam', x: 465, y: 360, rx: 105, ry: 55 },
  ];
  if (placedDecos.includes('cushion')) zones.push({ id: 'cushion', x: 255, y: 415, rx: 68, ry: 38 });
  if (placedDecos.includes('cattree')) zones.push({ id: 'cattree', x: 755, y: 245, rx: 68, ry: 48 });
  if (placedDecos.includes('rug')) zones.push({ id: 'rug', x: 465, y: 425, rx: 115, ry: 48 });
  if (placedDecos.includes('donutbed')) zones.push({ id: 'cushion', x: 650, y: 430, rx: 58, ry: 36 });
  return zones;
}

// ---------------- UI Chrome & Modals ----------------
function renderChrome() {
  const metCount = Object.keys(album).length;
  topBar.replaceChildren(
    h('div', { class: 'cf-pills' },
      h('span', { class: 'cf-pill' }, h('b', `♥ ${hearts}`), 'Purr Hearts'),
      h('span', { class: 'cf-pill' }, h('b', `${metCount}/24`), 'Purr Album'),
      h('span', { class: 'cf-pill' }, h('b', `${ownedDecos.length}/18`), 'Decor'),
    ),
    h('div', { class: 'row', style: 'gap:6px' },
      button('New Visitors', inviteNewVisitors, { class: 'btn' }),
      button(`Decor (${ownedDecos.length}/18)`, () => { openModal = 'decor'; sfx('open'); renderModal(); }, { class: 'btn soft' }),
      button(`Purr Album (${metCount}/24)`, () => { openModal = 'album'; sfx('page'); renderModal(); }, { class: 'btn soft' }),
    ),
  );

  const tBtn = (id, label) => h('button', {
    type: 'button', class: 'cf-tool', 'aria-pressed': String(tool === id),
    onclick: () => { tool = id; sfx('tap'); renderChrome(); },
  }, label);

  dockBar.replaceChildren(
    h('div', { class: 'dock-tray' },
      tBtn('hand', 'Pick Up / Place'),
      tBtn('wand', 'Feather Wand'),
      tBtn('brush', 'Fluffy Brush'),
      tBtn('milk', 'Pour Warm Milk'),
      tBtn('tea', 'Fish-Biscuit Tea'),
      tBtn('smoothie', 'Berry Smoothie'),
    ),
  );
}

function catThumb(cat) {
  const cv = Object.assign(document.createElement('canvas'), { width: 120, height: 100 });
  drawCat(cv.getContext('2d'), cat, 62, 58, { scale: 1.15, happy: Boolean(album[cat.id]) });
  return cv;
}

function renderModal() {
  if (!openModal) { modalHost.hidden = true; return; }
  modalHost.hidden = false;

  if (openModal === 'album') {
    const metCount = Object.keys(album).length;
    modalHost.replaceChildren(
      h('div', { class: 'cf-sheet' },
        h('div', { class: 'cf-sheet-head' },
          h('h2', `Purr Album (${metCount}/24 Cats Met)`),
          button('Back to Café', () => { openModal = null; sfx('close'); renderModal(); }, { class: 'btn' }),
        ),
        h('div', { class: 'album-grid' },
          ...CATS.map((cat) => {
            const pts = album[cat.id] ?? 0;
            const met = pts > 0;
            const stars = pts >= 10 ? '♥♥♥' : pts >= 5 ? '♥♥♡' : met ? '♥♡♡' : '♡♡♡';
            return h('div', { class: 'cat-card' + (met ? '' : ' unmet') },
              catThumb(cat),
              h('strong', cat.name),
              h('span', { style: 'color:#ff5a78;font-size:.95rem;letter-spacing:2px' }, stars),
              h('small', met ? cat.bio : 'Tap New Visitors to invite this cat!'),
              met && h('small', { style: 'font-weight:700;color:#b85828' }, `Loves: ${TREATS.find((x) => x.id === cat.favTreat)?.name} & ${SPOTS[cat.favSpot]}`),
              button(guests.some((g) => g.cat.id === cat.id) ? 'In Café Now' : 'Call to Café', () => {
                if (!guests.some((g) => g.cat.id === cat.id)) {
                  guests.shift();
                  guests.push(spawnGuest(cat, 460, 360));
                  sfx('cat');
                  toast(`${cat.name} trotted into the café!`);
                }
                openModal = null; renderModal(); renderChrome();
              }, { class: 'btn soft', style: 'min-height:34px;font-size:.78rem;padding:.25em .7em' }),
            );
          }),
        ),
      ),
    );
  } else if (openModal === 'decor') {
    modalHost.replaceChildren(
      h('div', { class: 'cf-sheet' },
        h('div', { class: 'cf-sheet-head' },
          h('h2', `Café Decorations (${ownedDecos.length}/18 Unlocked · ♥ ${hearts} Purr Hearts)`),
          button('Back to Café', () => { openModal = null; sfx('close'); renderModal(); }, { class: 'btn' }),
        ),
        h('div', { class: 'deco-grid' },
          ...DECORATIONS.map((d) => {
            const owned = ownedDecos.includes(d.id);
            const placed = placedDecos.includes(d.id);
            return h('div', { class: 'deco-card' + (owned ? ' owned' : '') },
              h('b', d.name),
              h('small', d.blurb),
              owned
                ? button(placed ? 'Placed in Café' : 'Place in Café', () => {
                  if (placed) placedDecos = placedDecos.filter((id) => id !== d.id);
                  else placedDecos.push(d.id);
                  save.set('placedDecos', placedDecos);
                  sfx('piece-place');
                  renderModal();
                }, { class: placed ? 'btn soft' : 'btn', style: 'min-height:36px;font-size:.82rem' })
                : button(`Unlock (♥ ${d.cost})`, () => {
                  if (hearts < d.cost) { toast(`You need ♥ ${d.cost} Purr Hearts — pet, play, or serve treats to earn more!`); sfx('bad'); return; }
                  hearts -= d.cost;
                  ownedDecos.push(d.id);
                  placedDecos.push(d.id);
                  save.set('hearts', hearts);
                  save.set('ownedDecos', ownedDecos);
                  save.set('placedDecos', placedDecos);
                  sound.win();
                  toast(`Unlocked ${d.name} for your Cat Café!`);
                  renderChrome();
                  renderModal();
                }, { class: 'btn', style: 'min-height:36px;font-size:.82rem' }),
            );
          }),
        ),
      ),
    );
  }
}

// ---------------- Live Café Room Canvas ----------------
function drawRoomDecor(c) {
  const has = (id) => placedDecos.includes(id);

  // Cream sunny walls + warm wooden wainscoting & floorboards
  c.fillStyle = '#fff3df'; c.fillRect(0, 0, ROOM_W, 275);
  c.fillStyle = '#e5bd8c'; c.fillRect(0, 275, ROOM_W, ROOM_H - 275);
  c.strokeStyle = '#d4a672'; c.lineWidth = 2;
  for (let y = 305; y < ROOM_H; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(ROOM_W, y); c.stroke(); }

  // Big sunny bay window in centre
  c.fillStyle = '#9cd9ff'; c.strokeStyle = '#8c5d38'; c.lineWidth = 8;
  c.beginPath(); c.roundRect(310, 42, 310, 175, 14); c.fill(); c.stroke();
  // Window clouds
  c.fillStyle = '#ffffffcc';
  c.beginPath(); c.arc(385 + Math.sin(t * 0.2) * 14, 96, 20, 0, 7); c.arc(410 + Math.sin(t * 0.2) * 14, 92, 24, 0, 7); c.fill();
  c.strokeStyle = '#8c5d38'; c.lineWidth = 6;
  c.beginPath(); c.moveTo(465, 42); c.lineTo(465, 217); c.moveTo(310, 130); c.lineTo(620, 130); c.stroke();

  // Golden drifting sunbeam across floor!
  const beamShift = calm ? 0 : Math.sin(t * 0.35) * 18;
  const gBeam = c.createLinearGradient(420, 160, 480, 440);
  gBeam.addColorStop(0, '#fff39955'); gBeam.addColorStop(1, '#fff39900');
  c.fillStyle = gBeam;
  c.beginPath();
  c.moveTo(330, 215); c.lineTo(600, 215);
  c.lineTo(645 + beamShift, 440); c.lineTo(295 + beamShift, 440);
  c.closePath(); c.fill();

  // Optional 18 decorations!
  if (has('bunting')) {
    const cols = ['#ff748c', '#ffe259', '#6ed4a0', '#7cc4ff', '#d49eff'];
    c.strokeStyle = '#8c5d38'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(20, 32); c.quadraticCurveTo(460, 62, 900, 32); c.stroke();
    for (let i = 0; i < 14; i++) {
      const bx = 55 + i * 62, by = 38 + Math.sin((i / 13) * Math.PI) * 18;
      c.fillStyle = cols[i % cols.length];
      c.beginPath(); c.moveTo(bx - 12, by); c.lineTo(bx + 12, by); c.lineTo(bx, by + 22); c.closePath(); c.fill();
    }
  }
  if (has('fairylights')) {
    for (let i = 0; i < 12; i++) {
      const fxX = 315 + i * 28, fy = 46 + Math.sin(i * 0.7) * 6;
      c.fillStyle = '#ffe97a'; c.beginPath(); c.arc(fxX, fy, 4 + Math.sin(t * 4 + i) * 1, 0, 7); c.fill();
    }
  }
  if (has('mirror')) {
    c.fillStyle = '#ffd242'; c.beginPath(); c.arc(235, 110, 34, 0, 7); c.fill();
    c.fillStyle = '#d4f0ff'; c.beginPath(); c.arc(235, 110, 24, 0, 7); c.fill();
  }
  if (has('clock')) {
    c.fillStyle = '#9c6438'; c.strokeStyle = '#4a2c1a'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(656, 72, 46, 54, 8); c.fill(); c.stroke();
    c.fillStyle = '#fff8e8'; c.beginPath(); c.arc(679, 98, 15, 0, 7); c.fill();
    c.strokeStyle = '#4a2c1a'; c.beginPath(); c.moveTo(679, 98); c.lineTo(679, 88); c.moveTo(679, 98); c.lineTo(687, 98); c.stroke();
  }
  if (has('catwalk')) {
    c.fillStyle = '#a87042';
    c.beginPath(); c.roundRect(645, 152, 120, 12, 5); c.fill();
    c.beginPath(); c.roundRect(745, 115, 125, 12, 5); c.fill();
  }
  if (has('bookshelf')) {
    c.fillStyle = '#8c5934'; c.strokeStyle = '#4a2c1a'; c.lineWidth = 2.5;
    c.beginPath(); c.roundRect(36, 95, 130, 185, 8); c.fill(); c.stroke();
    const bCols = ['#ff6b57', '#ffd242', '#52c482', '#5cbfff', '#c08cff'];
    for (let r = 0; r < 3; r++) {
      c.fillStyle = '#6b4124'; c.fillRect(44, 145 + r * 52, 114, 8);
      for (let b = 0; b < 7; b++) {
        c.fillStyle = bCols[(r * 3 + b) % bCols.length];
        c.fillRect(48 + b * 15, 110 + r * 52, 12, 35);
      }
    }
  }
  if (has('fern')) {
    c.strokeStyle = '#6b4124'; c.lineWidth = 2; c.beginPath(); c.moveTo(355, 42); c.lineTo(355, 76); c.stroke();
    c.fillStyle = '#c96f42'; c.beginPath(); c.arc(355, 84, 14, 0, Math.PI); c.fill();
    c.fillStyle = '#4cb864';
    for (let i = -3; i <= 3; i++) {
      c.beginPath(); c.ellipse(355 + i * 9, 86 + Math.abs(i) * 5, 8, 4, i * 0.3, 0, 7); c.fill();
    }
  }
  if (has('perch')) {
    c.fillStyle = '#ff9cb5'; c.strokeStyle = '#6b4124'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(350, 206, 230, 18, 9); c.fill(); c.stroke();
  }
  if (has('monstera')) {
    c.fillStyle = '#c9683e'; c.beginPath(); c.roundRect(175, 240, 42, 42, 8); c.fill();
    c.fillStyle = '#389955';
    for (const [lx, ly, a] of [[-16, -24, -0.5], [16, -24, 0.5], [0, -36, 0]]) {
      c.beginPath(); c.ellipse(196 + lx, 242 + ly, 15, 22, a, 0, 7); c.fill();
    }
  }
  if (has('trolley')) {
    c.fillStyle = '#b57b4a'; c.strokeStyle = '#4a2c1a'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(195, 260, 82, 48, 8); c.fill(); c.stroke();
    c.fillStyle = '#fff5e0'; c.beginPath(); c.arc(225, 256, 11, 0, 7); c.fill();
  }
  if (has('fishbowl')) {
    c.fillStyle = '#b8ebffbb'; c.strokeStyle = '#4a85a8'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(245, 248, 22, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#ff8538';
    const fxX = 245 + Math.sin(t * 2) * 9;
    c.beginPath(); c.ellipse(fxX, 250, 6, 4, 0, 0, 7); c.fill();
  }
  if (has('lamp')) {
    c.fillStyle = '#ffe585'; c.beginPath(); c.arc(640, 215, 28, 0, 7); c.fill();
    c.fillStyle = '#ff9eb5'; c.beginPath(); c.roundRect(624, 206, 32, 22, 8); c.fill();
    c.fillStyle = '#8c5934'; c.fillRect(635, 228, 10, 48);
  }
  if (has('rug')) {
    c.fillStyle = '#f28b79'; c.strokeStyle = '#ffe0a8'; c.lineWidth = 5;
    c.beginPath(); c.ellipse(465, 425, 130, 52, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#ffd573'; c.beginPath(); c.ellipse(465, 425, 86, 32, 0, 0, 7); c.fill();
  }
  if (has('cushion')) {
    c.fillStyle = '#e65c73'; c.strokeStyle = '#732434'; c.lineWidth = 2.5;
    c.beginPath(); c.ellipse(255, 415, 62, 30, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#ff8599'; c.beginPath(); c.ellipse(255, 409, 44, 18, 0, 0, 7); c.fill();
  }
  if (has('donutbed')) {
    c.fillStyle = '#f7e6ff'; c.strokeStyle = '#a380c4'; c.lineWidth = 3;
    c.beginPath(); c.ellipse(650, 430, 56, 28, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#e4c9f7'; c.beginPath(); c.ellipse(650, 430, 32, 14, 0, 0, 7); c.fill();
  }
  if (has('yarn')) {
    c.fillStyle = '#c48f5a'; c.strokeStyle = '#5c3c1e'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(84, 388, 66, 36, 12); c.fill(); c.stroke();
    for (const [yx, yy, yc] of [[102, 386, '#ff6b8b'], [120, 382, '#ffd242'], [136, 388, '#62c4ff']]) {
      c.fillStyle = yc; c.beginPath(); c.arc(yx, yy, 13, 0, 7); c.fill();
    }
  }
  if (has('scratcher')) {
    c.fillStyle = '#d9b57e'; c.strokeStyle = '#5c3c1e'; c.lineWidth = 2;
    c.fillRect(830, 295, 22, 115); c.strokeRect(830, 295, 22, 115);
    c.fillStyle = '#a86e42'; c.beginPath(); c.ellipse(841, 410, 34, 12, 0, 0, 7); c.fill();
  }
  if (has('cattree')) {
    c.fillStyle = '#d4a672'; c.strokeStyle = '#5c3c1e'; c.lineWidth = 2.5;
    c.fillRect(745, 245, 20, 155); c.strokeRect(745, 245, 20, 155);
    c.fillStyle = '#f2d8b3';
    c.beginPath(); c.roundRect(695, 386, 120, 22, 8); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(700, 305, 110, 16, 8); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(695, 232, 120, 22, 9); c.fill(); c.stroke();
  }
}

function stepCats(dt) {
  const [rx, ry] = toRoom(ptr.x, ptr.y);
  for (const g of guests) {
    if (g.happy > 0) g.happy = Math.max(0, g.happy - dt);
    if (g === draggingCat) continue;

    // Feather wand draws playful cats right over!
    if (tool === 'wand' && ptr.x > 0 && Math.hypot(g.x - rx, g.y - ry) < 220) {
      g.state = 'play';
      const dx = rx - g.x, dy = clamp(ry + 30, 275, ROOM_H - 75) - g.y;
      const d = Math.hypot(dx, dy) || 1;
      g.facing = dx >= 0 ? 1 : -1;
      if (d > 26) {
        g.x += (dx / d) * 135 * dt;
        g.y += (dy / d) * 95 * dt;
      } else if (Math.random() < dt * 2.4) {
        sfx('cat', { vol: 0.4, rate: rnd(0.95, 1.2) });
        addPurrHearts(g, 1, 'Pounce!');
      }
      continue;
    }

    g.timer -= dt;
    if (g.state === 'walk') {
      const dx = g.tx - g.x, dy = g.ty - g.y, d = Math.hypot(dx, dy);
      if (d < 10 || g.timer <= 0) {
        g.state = Math.random() < 0.45 ? 'nap' : 'sit';
        g.timer = rnd(3.5, 7.5);
      } else {
        g.facing = dx >= 0 ? 1 : -1;
        g.x += (dx / d) * 48 * dt;
        g.y += (dy / d) * 34 * dt;
      }
    } else if (g.timer <= 0) {
      g.state = 'walk';
      g.tx = rnd(120, ROOM_W - 120);
      g.ty = rnd(295, ROOM_H - 85);
      g.timer = rnd(3, 6);
    }

    // Periodically crave a treat
    if (!g.want) {
      g.wantTimer -= dt;
      if (g.wantTimer <= 0) {
        g.want = Math.random() < 0.65 ? g.cat.favTreat : pick(TREATS).id;
        g.wantTimer = rnd(8, 14);
      }
    }
  }
}

function drawScene(c, w, hh, dt) {
  t += dt;
  if (!openModal) stepCats(dt);

  const padTop = 58, padBot = 74;
  const availH = Math.max(200, hh - padTop - padBot);
  scale = Math.min((w - 10) / ROOM_W, availH / ROOM_H);
  offX = (w - ROOM_W * scale) / 2;
  offY = padTop + (availH - ROOM_H * scale) / 2;

  c.fillStyle = '#f2cfa3'; c.fillRect(0, 0, w, hh);

  c.save();
  c.translate(offX, offY);
  c.scale(scale, scale);

  drawRoomDecor(c);

  // Draw cats sorted by Y depth
  const sorted = [...guests].sort((a, b) => a.y - b.y);
  for (const g of sorted) {
    const bob = g.state === 'play' && !calm ? Math.abs(Math.sin(t * 10)) * 12 : 0;
    drawCat(c, g.cat, g.x, g.y - bob, {
      scale: g === draggingCat ? 1.14 : 1.0,
      sleeping: g.state === 'nap' && g !== draggingCat,
      happy: g.happy > 0,
      wag: t * 3 + g.x * 0.03,
      facing: g.facing,
    });

    // Cat name tag
    c.fillStyle = '#fffdf8dd';
    c.font = '700 12px system-ui,sans-serif'; c.textAlign = 'center';
    const nw = c.measureText(g.cat.name).width + 12;
    c.beginPath(); c.roundRect(g.x - nw / 2, g.y + 28, nw, 18, 9); c.fill();
    c.fillStyle = '#3b271c'; c.fillText(g.cat.name, g.x, g.y + 41);

    // Thought bubble if cat wants a treat!
    if (g.want && g !== draggingCat) {
      const tr = TREATS.find((x) => x.id === g.want);
      c.save(); c.translate(g.x + 26, g.y - 38);
      c.fillStyle = '#ffffffef'; c.strokeStyle = '#3b271c44'; c.lineWidth = 2;
      c.beginPath(); c.roundRect(-22, -16, 44, 28, 12); c.fill(); c.stroke();
      c.fillStyle = tr.color; c.strokeStyle = tr.rim; c.lineWidth = 2.5;
      c.beginPath(); c.arc(0, -2, 8, 0, 7); c.fill(); c.stroke();
      c.restore();
    }

    // Floating Zzz for napping cats
    if (g.state === 'nap' && !calm) {
      c.fillStyle = '#80649e'; c.font = '700 14px system-ui,sans-serif';
      c.fillText('z', g.x + 28, g.y - 16 - Math.sin(t * 2 + g.x) * 4);
    }
  }

  // Active Feather Wand visual
  if (tool === 'wand' && ptr.x > 0) {
    const [rx, ry] = toRoom(ptr.x, ptr.y);
    c.strokeStyle = '#8c5934'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(rx + 65, ry - 70); c.lineTo(rx, ry - 20); c.stroke();
    c.strokeStyle = '#ff9eb5'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(rx, ry - 20); c.quadraticCurveTo(rx + Math.sin(t * 8) * 10, ry, rx, ry + 18); c.stroke();
    for (const [dx, col] of [[-7, '#ff6b8b'], [0, '#ffe259'], [7, '#62c4ff']]) {
      c.fillStyle = col; c.beginPath(); c.ellipse(rx + dx, ry + 22, 5, 11, dx * 0.05, 0, 7); c.fill();
    }
  }

  fx.draw(c, dt);
  c.restore();
}

const S = stage(root, drawScene);

function catAt(rx, ry) {
  for (let i = guests.length - 1; i >= 0; i--) {
    const g = guests[i];
    if (Math.hypot(rx - g.x, ry - g.y) < 42) return g;
  }
  return null;
}

drag(S.canvas, {
  down(sx, sy) {
    if (openModal) return false;
    ptr = { x: sx, y: sy, down: true };
    const [rx, ry] = toRoom(sx, sy);
    const hit = catAt(rx, ry);

    if (tool === 'hand' && hit) {
      draggingCat = hit;
      hit.state = 'sit';
      sfx('cat', { vol: 0.45, rate: rnd(0.9, 1.15) });
      return true;
    }
    if (tool === 'brush' && hit) {
      sfx('brush');
      addPurrHearts(hit, 2, 'Purrrr~');
      return true;
    }
    if (tool === 'milk' || tool === 'tea' || tool === 'smoothie') {
      if (!hit) { toast('Tap a cat to serve them this cosy treat!'); return false; }
      const tr = TREATS.find((x) => x.id === tool);
      const isFav = hit.cat.favTreat === tool;
      const wanted = hit.want === tool;
      hit.want = null;
      hit.wantTimer = rnd(9, 15);
      sfx(tool === 'milk' ? 'fill' : 'eat');
      setTimeout(() => sfx('cat', { vol: 0.4 }), 150);
      addPurrHearts(hit, isFav ? 4 : wanted ? 3 : 2, isFav ? `${tr.name}! Favourite!` : 'Yum!');
      return false;
    }
    if (tool === 'wand') {
      sfx('whoosh', { vol: 0.3, rate: 1.4 });
      return true;
    }
    return false;
  },
  move(sx, sy) {
    ptr.x = sx; ptr.y = sy;
    const [rx, ry] = toRoom(sx, sy);
    if (draggingCat) {
      draggingCat.x = clamp(rx, 70, ROOM_W - 70);
      draggingCat.y = clamp(ry, 190, ROOM_H - 65);
    } else if (tool === 'brush') {
      const hit = catAt(rx, ry);
      if (hit && Math.random() < 0.08) {
        sfx('brush', { vol: 0.35 });
        addPurrHearts(hit, 1, 'Fluffy!');
      }
    }
  },
  up(sx, sy) {
    ptr.down = false;
    if (draggingCat) {
      const g = draggingCat;
      draggingCat = null;
      const zones = getDropZones();
      const landed = zones.find((z) => Math.abs(g.x - z.x) < z.rx && Math.abs(g.y - z.y) < z.ry);
      if (landed) {
        g.state = 'nap';
        g.timer = 14;
        const isFav = landed.id === g.cat.favSpot;
        sfx('sparkle');
        addPurrHearts(g, isFav ? 4 : 2, isFav ? 'Cosy Favourite Spot!' : 'Cosy Nap!');
      } else {
        sfx('land');
      }
    }
  },
});

S.canvas.addEventListener('pointermove', (e) => {
  const r = S.canvas.getBoundingClientRect();
  ptr.x = e.clientX - r.left;
  ptr.y = e.clientY - r.top;
});

renderChrome();
