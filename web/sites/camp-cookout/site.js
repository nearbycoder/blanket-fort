import { h, $, ready, button, save, sound, score, toast, say, sayButton, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { CAMPERS, SKEWER_ITEMS, SOUP_ITEMS, DISH_LABELS, drawCamperPortrait } from './camp.js';

await ready;

let servedIds = await save.get('served', []);
let camperIdx = Math.min(servedIds.length, CAMPERS.length - 1);
let fulfilled = []; // indices in current camper's order already served
let tray = []; // cooked dishes waiting to serve: 'mallow' | 'smore' | 'skewer' | 'soup'
let station = 'mallow'; // mallow | skewer | soup | book
let lastStory = null;
let t = 0;

// Station 1: Marshmallow Roaster state
let mallow = { sideA: 0, sideB: 0, facing: 0, overFire: false, charred: false, puff: 0 };
// Station 2: Skewer Grill state
let skewer = { items: [], sideA: 0, sideB: 0, facing: 0, grilling: false };
// Station 3: Camp Soup Pot state
let soup = { items: [], stir: 0, stirAngle: 0, bubbleT: 0 };

const wrap = h('div', { class: 'cc-wrap' });
$('#main').append(wrap);

let fireCanvas = null;
let fireCtx = null;

function currentCamper() {
  return CAMPERS[camperIdx % CAMPERS.length];
}

function addToTray(dish) {
  tray.push(dish);
  if (tray.length > 6) tray.shift();
  sfx('good');
  toast(`${DISH_LABELS[dish]} ready on your camp tray!`);
  render();
}

function tryServeDish(dishIdx) {
  const dish = tray[dishIdx];
  const camper = currentCamper();
  const needIdx = camper.order.findIndex((want, idx) => want === dish && !fulfilled.includes(idx));
  if (needIdx < 0) {
    toast(`${camper.name} didn't order ${DISH_LABELS[dish]} right now — check their order!`);
    sfx('bad');
    return;
  }
  tray.splice(dishIdx, 1);
  fulfilled.push(needIdx);
  sfx('eat');
  sound.chime(fulfilled.length + 1);

  if (fulfilled.length >= camper.order.length) {
    // Camper fully served! Unlock their story!
    if (!servedIds.includes(camper.id)) {
      servedIds.push(camper.id);
      save.set('served', servedIds);
      score('camp-cookout', servedIds.length).catch(() => null);
    }
    lastStory = { camper, text: camper.story };
    sound.win();
    toast(`${camper.name} loved the feast and shared a campfire story!`);
  }
  render();
}

function nextCamper() {
  fulfilled = [];
  lastStory = null;
  // Pick next unserved camper if any, otherwise cycle
  const nextUnserved = CAMPERS.findIndex((c) => !servedIds.includes(c.id));
  camperIdx = nextUnserved >= 0 ? nextUnserved : (camperIdx + 1) % CAMPERS.length;
  sfx('door');
  render();
}

function mallowColor(heat) {
  if (heat < 35) return '#fff9ee';
  if (heat < 65) return '#f7d89c';
  if (heat <= 96) return '#d4873b'; // golden-brown perfection!
  return '#3b2e2a'; // silly char!
}

function mallowStatus() {
  if (mallow.charred || mallow.sideA > 98 || mallow.sideB > 98) return 'char';
  if (mallow.sideA >= 62 && mallow.sideB >= 62) return 'perfect';
  if (mallow.sideA >= 62 || mallow.sideB >= 62) return 'turn';
  return 'raw';
}

function resetMallow() {
  mallow = { sideA: 0, sideB: 0, facing: 0, overFire: false, charred: false, puff: 0 };
  sfx('pop');
  render();
}

function resetSkewer() {
  skewer = { items: [], sideA: 0, sideB: 0, facing: 0, grilling: false };
  sfx('tap');
  render();
}

function resetSoup() {
  soup = { items: [], stir: 0, stirAngle: 0, bubbleT: 0 };
  sfx('tap');
  render();
}

// ---------------- Live Campfire Station Canvas Loop ----------------
function drawFlames(c, cx, baseY, sc = 1) {
  // Logs
  c.fillStyle = '#5e3922';
  c.beginPath(); c.roundRect(cx - 64 * sc, baseY - 6, 128 * sc, 16, 8); c.fill();
  c.fillStyle = '#7c4c2d';
  c.beginPath(); c.roundRect(cx - 54 * sc, baseY - 12, 108 * sc, 14, 7); c.fill();

  // Glowing ember bed
  const g = c.createRadialGradient(cx, baseY - 12, 6, cx, baseY - 10, 74 * sc);
  g.addColorStop(0, '#ffd859cc'); g.addColorStop(0.5, '#ff6a2677'); g.addColorStop(1, '#ff6a2600');
  c.fillStyle = g; c.beginPath(); c.arc(cx, baseY - 12, 74 * sc, 0, 7); c.fill();

  // Animated flames
  const wob = calm ? 0 : Math.sin(t * 7) * 5;
  c.fillStyle = '#ff5f2e';
  c.beginPath();
  c.moveTo(cx - 38 * sc, baseY - 6);
  c.quadraticCurveTo(cx - 34 * sc, baseY - 58 * sc, cx + wob, baseY - 82 * sc);
  c.quadraticCurveTo(cx + 34 * sc, baseY - 58 * sc, cx + 38 * sc, baseY - 6);
  c.closePath(); c.fill();

  c.fillStyle = '#ffd44a';
  c.beginPath();
  c.moveTo(cx - 21 * sc, baseY - 6);
  c.quadraticCurveTo(cx - 18 * sc, baseY - 38 * sc, cx - wob * 0.6, baseY - 54 * sc);
  c.quadraticCurveTo(cx + 18 * sc, baseY - 38 * sc, cx + 21 * sc, baseY - 6);
  c.closePath(); c.fill();
}

function tickStations(dt) {
  t += dt;
  // Marshmallow toasting
  if (station === 'mallow' && mallow.overFire && !mallow.charred) {
    const rate = 24; // ~3s per side to golden perfection
    if (mallow.facing === 0) mallow.sideA = Math.min(115, mallow.sideA + rate * dt);
    else mallow.sideB = Math.min(115, mallow.sideB + rate * dt);

    if (mallow.sideA > 100 || mallow.sideB > 100) {
      mallow.charred = true;
      mallow.overFire = false;
      mallow.puff = 1;
      sfx('explode-soft');
      setTimeout(() => sfx('giggle'), 180);
      toast('Poof! Silly crispy puff! Grab a fresh marshmallow!');
      render();
    } else {
      updateMeters();
    }
  }
  if (mallow.puff > 0) mallow.puff = Math.max(0, mallow.puff - dt * 1.4);

  // Skewer grilling
  if (station === 'skewer' && skewer.grilling && skewer.items.length === 4) {
    const rate = 26;
    if (skewer.facing === 0) skewer.sideA = Math.min(100, skewer.sideA + rate * dt);
    else skewer.sideB = Math.min(100, skewer.sideB + rate * dt);
    if (skewer.sideA >= 100 && skewer.sideB >= 100) {
      skewer.grilling = false;
      sfx('sparkle');
      render();
    } else {
      updateMeters();
    }
  }

  if (fireCanvas && fireCtx) paintStationCanvas();
  requestAnimationFrame(() => tickStations(1 / 60));
}

function updateMeters() {
  const mA = $('#meter-a'), mB = $('#meter-b');
  if (station === 'mallow' && mA && mB) {
    mA.style.width = `${Math.min(100, mallow.sideA)}%`;
    mA.style.background = mallow.sideA > 96 ? '#3b2e2a' : mallow.sideA >= 62 ? '#d9822b' : '#f2c16b';
    mB.style.width = `${Math.min(100, mallow.sideB)}%`;
    mB.style.background = mallow.sideB > 96 ? '#3b2e2a' : mallow.sideB >= 62 ? '#d9822b' : '#f2c16b';
  } else if (station === 'skewer' && mA && mB) {
    mA.style.width = `${Math.min(100, skewer.sideA)}%`;
    mB.style.width = `${Math.min(100, skewer.sideB)}%`;
  }
}

function paintStationCanvas() {
  const w = fireCanvas.width = 620;
  const hh = fireCanvas.height = 260;
  const c = fireCtx;

  // Starry woodland sky
  const bg = c.createLinearGradient(0, 0, 0, hh);
  bg.addColorStop(0, '#141b38'); bg.addColorStop(0.7, '#2a2e59'); bg.addColorStop(1, '#3d2c36');
  c.fillStyle = bg; c.fillRect(0, 0, w, hh);

  // Stars & pine silhouettes
  c.fillStyle = '#fff5b8bb';
  for (let i = 0; i < 24; i++) {
    c.beginPath(); c.arc((i * 79 + 18) % w, (i * 37 + 12) % 120, 1.4 + (i % 2) * 0.7, 0, 7); c.fill();
  }
  c.fillStyle = '#141e2e';
  for (let i = 0; i < 7; i++) {
    const px = 40 + i * 95;
    c.beginPath(); c.moveTo(px - 36, hh); c.lineTo(px, 115 + (i % 2) * 24); c.lineTo(px + 36, hh); c.fill();
  }

  // Rising fire sparks
  if (!calm) {
    for (let i = 0; i < 10; i++) {
      const p = (t * 0.55 + i * 0.13) % 1;
      c.globalAlpha = 1 - p;
      c.fillStyle = '#ffd452';
      c.beginPath(); c.arc(w / 2 + Math.sin(t * 3 + i * 2) * 35, hh - 40 - p * 170, 2.2, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
  }

  drawFlames(c, w / 2, hh - 20, 1.05);

  if (station === 'mallow') {
    const tipX = mallow.overFire ? w / 2 : w / 2 - 125;
    const tipY = mallow.overFire ? hh - 108 : hh - 148;
    // Wooden stick
    c.strokeStyle = '#c48d56'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(60, hh - 95); c.lineTo(tipX, tipY); c.stroke();

    // Two-sided marshmallow cylinder!
    c.save(); c.translate(tipX, tipY);
    const botHeat = mallow.facing === 0 ? mallow.sideA : mallow.sideB;
    const topHeat = mallow.facing === 0 ? mallow.sideB : mallow.sideA;
    // Top half
    c.fillStyle = mallowColor(topHeat);
    c.strokeStyle = '#6e4526'; c.lineWidth = 2.5;
    c.beginPath(); c.roundRect(-24, -22, 48, 22, [10, 10, 0, 0]); c.fill(); c.stroke();
    // Bottom half (facing embers)
    c.fillStyle = mallowColor(botHeat);
    c.beginPath(); c.roundRect(-24, 0, 48, 22, [0, 0, 10, 10]); c.fill(); c.stroke();

    // Cute face on marshmallow!
    c.fillStyle = mallow.charred ? '#fff' : '#3a2418';
    c.beginPath(); c.arc(-8, -4, 2.6, 0, 7); c.arc(8, -4, 2.6, 0, 7); c.fill();
    if (mallowStatus() === 'perfect') {
      c.strokeStyle = '#ffe259'; c.lineWidth = 3;
      c.beginPath(); c.arc(0, 0, 34 + Math.sin(t * 6) * 3, 0, 7); c.stroke();
    }
    // Silly char puff cloud
    if (mallow.puff > 0) {
      c.globalAlpha = mallow.puff;
      c.fillStyle = '#dcdcdc';
      c.beginPath(); c.arc(-18, -28, 20, 0, 7); c.arc(8, -36, 24, 0, 7); c.arc(24, -22, 16, 0, 7); c.fill();
      c.globalAlpha = 1;
    }
    c.restore();
  } else if (station === 'skewer') {
    // Iron grill grate
    const gy = hh - 102;
    c.strokeStyle = '#707b94'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(w / 2 - 125, gy); c.lineTo(w / 2 + 125, gy); c.stroke();
    // Wooden skewer stick
    const sy = skewer.grilling ? gy - 12 : gy - 54;
    c.strokeStyle = '#e0b377'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(w / 2 - 115, sy); c.lineTo(w / 2 + 115, sy); c.stroke();
    // Pieces on skewer
    skewer.items.forEach((id, i) => {
      const it = SKEWER_ITEMS.find((x) => x.id === id) ?? SKEWER_ITEMS[0];
      const px = w / 2 - 66 + i * 44;
      c.fillStyle = it.color; c.strokeStyle = '#332015'; c.lineWidth = 2.2;
      c.beginPath(); c.roundRect(px - 16, sy - 16, 32, 32, 9); c.fill(); c.stroke();
      const heat = skewer.facing === 0 ? skewer.sideA : skewer.sideB;
      if (heat > 45) {
        c.strokeStyle = '#4f2c16aa'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(px - 9, sy - 8); c.lineTo(px + 9, sy - 8); c.moveTo(px - 9, sy + 6); c.lineTo(px + 9, sy + 6); c.stroke();
      }
    });
  } else if (station === 'soup') {
    // Cast-iron cauldron hanging over fire
    const px = w / 2, py = hh - 110;
    c.fillStyle = '#303445'; c.strokeStyle = '#181a26'; c.lineWidth = 3;
    c.beginPath(); c.ellipse(px, py + 12, 74, 48, 0, 0, 7); c.fill(); c.stroke();
    // Rim & broth
    c.fillStyle = soup.items.length ? '#f0a243' : '#7cb8d9';
    c.beginPath(); c.ellipse(px, py - 18, 64, 20, 0, 0, 7); c.fill(); c.stroke();
    // Floating ingredients swirling
    soup.items.forEach((id, i) => {
      const it = SOUP_ITEMS.find((x) => x.id === id) ?? SOUP_ITEMS[0];
      const a = soup.stirAngle + i * (Math.PI * 2 / Math.max(1, soup.items.length));
      c.fillStyle = it.color; c.beginPath(); c.arc(px + Math.cos(a) * 32, py - 18 + Math.sin(a) * 9, 9, 0, 7); c.fill();
    });
    // Ladle
    const lx = px + Math.cos(soup.stirAngle) * 24, ly = py - 18 + Math.sin(soup.stirAngle) * 7;
    c.strokeStyle = '#b87d44'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(lx, ly); c.lineTo(lx + 42, ly - 64); c.stroke();
    // Steam bubbles
    if (!calm && soup.stir > 15) {
      c.strokeStyle = '#ffffff88'; c.lineWidth = 2.5;
      for (let i = -1; i <= 1; i++) {
        const yOff = ((t * 45 + (i + 2) * 20) % 50);
        c.beginPath(); c.arc(px + i * 24, py - 35 - yOff, 5, 0, 7); c.stroke();
      }
    }
  }
}

// ---------------- UI Renderer ----------------
function camperPortraitCanvas(camper, size = 104, happy = false) {
  const cv = Object.assign(document.createElement('canvas'), { width: size, height: size });
  drawCamperPortrait(cv.getContext('2d'), camper, size, size, happy);
  return cv;
}

function render() {
  const camper = currentCamper();
  const orderDone = fulfilled.length >= camper.order.length;

  let stationBody;
  if (station === 'book') {
    stationBody = h('div', { style: 'display:grid;gap:10px' },
      h('p', { style: 'margin:0;font-weight:700' }, `Woodland Camper Storybook (${servedIds.length}/24 friends served):`),
      h('div', { class: 'book-grid' },
        ...CAMPERS.map((c) => {
          const met = servedIds.includes(c.id);
          return h('div', { class: 'book-entry' + (met ? '' : ' locked') },
            camperPortraitCanvas(c, 84, met),
            h('strong', { style: 'font-size:.9rem' }, c.name),
            met
              ? h('small', { style: 'line-height:1.3' }, `"${c.story}"`)
              : h('small', 'Serve this camper to hear their story!'),
            met && button('Invite Back', () => {
              camperIdx = CAMPERS.indexOf(c); fulfilled = []; lastStory = null; station = 'mallow'; sfx('tap'); render();
            }, { class: 'btn soft', style: 'min-height:34px;font-size:.8rem;padding:.25em .7em' }),
          );
        }),
      ),
    );
  } else {
    fireCanvas = h('canvas');
    fireCtx = fireCanvas.getContext('2d');

    // Allow stirring soup by dragging on canvas
    fireCanvas.addEventListener('pointermove', (e) => {
      if (station === 'soup' && e.buttons > 0 && soup.items.length >= 3 && soup.stir < 100) {
        soup.stirAngle += 0.24;
        soup.stir = Math.min(100, soup.stir + 2.4);
        if (Math.random() < 0.08) sfx('bubble');
        if (soup.stir >= 100) { sfx('sparkle'); render(); }
      }
    });

    let controls;
    if (station === 'mallow') {
      const st = mallowStatus();
      const statusText = st === 'char' ? 'Oh no, silly crispy puff! Grab a fresh mallow!'
        : st === 'perfect' ? 'Golden-Brown Perfection! Serve as Marshmallow or make a S\'more!'
          : st === 'turn' ? 'One side is golden! Tap Rotate Stick to toast the other side!'
            : 'Hold over the embers to toast gently, then rotate for even golden-brown!';
      controls = h('div', { style: 'display:grid;gap:10px' },
        h('div', { class: 'meter-row' },
          h('div', { class: 'meter-box' },
            h('span', `Side 1 ${mallow.facing === 0 ? '(Facing Fire)' : ''}`),
            h('div', { class: 'meter-bar' }, h('div', { id: 'meter-a', class: 'meter-fill', style: `width:${Math.min(100, mallow.sideA)}%;background:${mallowColor(mallow.sideA)}` })),
          ),
          h('div', { class: 'meter-box' },
            h('span', `Side 2 ${mallow.facing === 1 ? '(Facing Fire)' : ''}`),
            h('div', { class: 'meter-bar' }, h('div', { id: 'meter-b', class: 'meter-fill', style: `width:${Math.min(100, mallow.sideB)}%;background:${mallowColor(mallow.sideB)}` })),
          ),
        ),
        h('p', { style: 'margin:0;font-weight:700;font-size:.9rem' }, statusText),
        h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap' },
          !mallow.charred && button(mallow.overFire ? 'Pull Back from Fire' : 'Hold Over Embers', () => {
            mallow.overFire = !mallow.overFire; sfx(mallow.overFire ? 'whoosh' : 'tap'); render();
          }, { class: 'btn' }),
          !mallow.charred && button('Rotate Stick', () => {
            mallow.facing = 1 - mallow.facing; sfx('flip-card'); render();
          }, { class: 'btn soft' }),
          st === 'perfect' && button('Plate Marshmallow', () => {
            addToTray('mallow'); resetMallow();
          }, { class: 'btn big' }),
          st === 'perfect' && button('Make S\'more Sandwich', () => {
            addToTray('smore'); resetMallow();
          }, { class: 'btn big' }),
          button('Fresh Marshmallow', resetMallow, { class: 'btn soft' }),
        ),
      );
    } else if (station === 'skewer') {
      const done = skewer.sideA >= 100 && skewer.sideB >= 100;
      controls = h('div', { style: 'display:grid;gap:10px' },
        h('div', { style: 'font-weight:700;font-size:.9rem' }, `1. Pick 4 colourful skewer pieces (${skewer.items.length}/4):`),
        h('div', { class: 'ing-grid' },
          ...SKEWER_ITEMS.map((it) => h('button', {
            type: 'button', class: 'ing-btn',
            onclick: () => {
              if (skewer.items.length >= 4) { toast('Skewer is full! Time to grill!'); return; }
              skewer.items.push(it.id); sfx('pop'); render();
            },
          }, h('span', { class: 'ing-dot', style: `--c:${it.color}` }), it.name)),
        ),
        h('div', { class: 'meter-row' },
          h('div', { class: 'meter-box' },
            h('span', `Side A ${skewer.facing === 0 ? '(Sizzling)' : ''}`),
            h('div', { class: 'meter-bar' }, h('div', { id: 'meter-a', class: 'meter-fill', style: `width:${skewer.sideA}%;background:#e87d2e` })),
          ),
          h('div', { class: 'meter-box' },
            h('span', `Side B ${skewer.facing === 1 ? '(Sizzling)' : ''}`),
            h('div', { class: 'meter-bar' }, h('div', { id: 'meter-b', class: 'meter-fill', style: `width:${skewer.sideB}%;background:#e87d2e` })),
          ),
        ),
        h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap' },
          skewer.items.length === 4 && !done && button(skewer.grilling ? 'Lift Off Grill' : 'Place on Grill', () => {
            skewer.grilling = !skewer.grilling; sfx('fire', { vol: 0.35 }); render();
          }, { class: 'btn' }),
          skewer.items.length === 4 && !done && button('Flip Skewer', () => {
            skewer.facing = 1 - skewer.facing; sfx('flip-card'); render();
          }, { class: 'btn soft' }),
          done && button('Serve Grilled Skewer!', () => { addToTray('skewer'); resetSkewer(); }, { class: 'btn big' }),
          button('Clear Skewer', resetSkewer, { class: 'btn soft' }),
        ),
      );
    } else {
      const done = soup.stir >= 100;
      controls = h('div', { style: 'display:grid;gap:10px' },
        h('div', { style: 'font-weight:700;font-size:.9rem' }, `1. Toss 3+ forest ingredients into the kettle (${soup.items.length}/5):`),
        h('div', { class: 'ing-grid' },
          ...SOUP_ITEMS.map((it) => h('button', {
            type: 'button', class: 'ing-btn',
            onclick: () => {
              if (soup.items.length >= 5) { toast('Kettle is brimming! Stir it up!'); return; }
              soup.items.push(it.id); sfx('splash'); render();
            },
          }, h('span', { class: 'ing-dot', style: `--c:${it.color}` }), it.name)),
        ),
        h('div', { class: 'meter-box' },
          h('span', `Bubbly Stir Progress: ${Math.round(soup.stir)}%`),
          h('div', { class: 'meter-bar' }, h('div', { class: 'meter-fill', style: `width:${soup.stir}%;background:#4fd19b` })),
        ),
        h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap' },
          soup.items.length >= 3 && !done && button('Stir Ladle!', () => {
            soup.stirAngle += 1.25;
            soup.stir = Math.min(100, soup.stir + 20);
            sfx('bubbles');
            if (soup.stir >= 100) sfx('sparkle');
            render();
          }, { class: 'btn' }),
          done && button('Ladle Soup Bowl!', () => { addToTray('soup'); resetSoup(); }, { class: 'btn big' }),
          button('Empty Pot', resetSoup, { class: 'btn soft' }),
        ),
      );
    }

    stationBody = h('div', { style: 'display:grid;gap:11px' },
      h('div', { class: 'fire-canvas-wrap' }, fireCanvas),
      controls,
    );
  }

  wrap.replaceChildren(
    h('div', { class: 'cc-head' },
      h('h1', 'Campfire Cookout'),
      h('div', { class: 'cc-pills' },
        h('span', { class: 'cc-pill' }, h('b', `${servedIds.length}/24`), 'Campers Served'),
        button(station === 'book' ? 'Back to Fire' : 'Camper Storybook (24)', () => {
          station = station === 'book' ? 'mallow' : 'book'; sfx('page'); render();
        }, { class: 'btn soft' }),
      ),
    ),
    h('div', { class: 'cc-main' },
      // Left: Current Woodland Camper & Tray
      h('div', { class: 'cc-card' },
        h('div', { class: 'camper-box' },
          camperPortraitCanvas(camper, 104, orderDone),
          h('div', { style: 'display:grid;gap:4px' },
            h('strong', { style: 'font-size:1.1rem' }, camper.name),
            h('small', { style: 'opacity:.75;font-weight:700;text-transform:capitalize' }, `Woodland ${camper.species}`),
            h('small', orderDone ? 'So happy and full!' : 'Warming paws by the fire...'),
          ),
        ),
        h('div', { class: 'order-list' },
          h('strong', { style: 'font-size:.9rem' }, `${camper.name}'s Order:`),
          ...camper.order.map((dish, idx) => {
            const ok = fulfilled.includes(idx);
            return h('div', { class: 'order-item' + (ok ? ' done' : '') },
              h('span', DISH_LABELS[dish]),
              h('span', ok ? 'Served!' : 'Waiting'),
            );
          }),
        ),
        lastStory && h('div', { class: 'story-card' },
          h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:6px' },
            h('strong', `${lastStory.camper.name}'s Campfire Story`),
            sayButton(() => lastStory.text),
          ),
          h('p', { style: 'margin:0;font-size:.92rem;line-height:1.4' }, `"${lastStory.text}"`),
          button('Welcome Next Camper!', nextCamper, { class: 'btn big' }),
        ),
        !orderDone && h('div', { style: 'display:grid;gap:6px' },
          h('strong', { style: 'font-size:.9rem' }, 'Your Serving Tray (tap a dish to serve):'),
          h('div', { class: 'tray-bar' },
            ...(tray.length
              ? tray.map((dish, idx) => button(DISH_LABELS[dish], () => tryServeDish(idx), { class: 'btn', style: 'min-height:38px;font-size:.84rem;padding:.3em .75em' }))
              : [h('span', { class: 'tray-tag' }, 'Cook a dish on the right, then tap it here to serve!')]),
          ),
        ),
        !orderDone && button('Switch Camper', nextCamper, { class: 'btn soft' }),
      ),

      // Right: Cooking Stations or Storybook
      h('div', { class: 'cc-card' },
        h('div', { class: 'station-tabs' },
          ...[
            ['mallow', 'Marshmallows & S\'mores'],
            ['skewer', 'Veggie Skewers'],
            ['soup', 'Camp Soup Pot'],
            ['book', `Storybook (${servedIds.length}/24)`],
          ].map(([id, lbl]) => h('button', {
            type: 'button', class: 'st-tab', 'aria-pressed': String(station === id),
            onclick: () => { station = id; sfx('tap'); render(); },
          }, lbl)),
        ),
        stationBody,
      ),
    ),
  );
  if (fireCanvas && fireCtx) paintStationCanvas();
}

render();
requestAnimationFrame(() => tickStations(1 / 60));
