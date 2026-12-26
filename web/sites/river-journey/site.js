import { h, $, ready, stage, button, save, sound, modal, sayButton, toast, rnd, calm, clamp, keys, pad } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { STRETCHES, CREATURES, drawRiverCreature } from './river.js';

await ready;

const fx = sparks();
let seenCreatures = new Set(await save.get('creatures', []));
let seenCards = new Set(await save.get('cards', ['source']));
let progress = await save.get('progress', 0); // 0 .. 11.99
let canoeX = 0; // -1 .. 1 relative to river half-width
let paddling = true;
let paddleTimer = 0;
let t = 0;
let W = 900, H = 600;
let currentStretchIdx = Math.floor(clamp(progress, 0, STRETCHES.length - 1));
let pointerDown = false;
let pointerX = 0.5;
let ripples = [];
let activeCritters = [];

function spawnCrittersFor(stretchIdx) {
  const pair = CREATURES.filter((c) => c.stretch === stretchIdx);
  activeCritters = pair.map((cr, i) => ({
    cr,
    yFrac: 0.24 + i * 0.28,
    side: i === 0 ? -1 : 1,
    offset: cr.where === 'bank' ? 1.15 : cr.where === 'air' ? 0.35 : 0.45,
    phase: rnd(0, 6.28),
  }));
}

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const placePill = h('div', { class: 'pill' });
const logPill = h('div', { class: 'pill' });
const geoToast = h('div', { class: 'geo-toast', hidden: true });

const updateHud = () => {
  const s = STRETCHES[currentStretchIdx];
  placePill.replaceChildren(
    `${currentStretchIdx + 1}/12 · ${s.name}`,
    h('small', `Geography: ${s.term}`),
  );
  logPill.replaceChildren(
    `Creatures: ${seenCreatures.size}/${CREATURES.length}`,
    h('small', `Geography Cards: ${seenCards.size}/${STRETCHES.length}`),
  );
};

function showGeoCard(st, isNew = false) {
  geoToast.hidden = false;
  geoToast.replaceChildren(
    h('span', { class: 'badge-term' }, isNew ? `New River Card! ${st.term}` : st.term),
    h('h3', st.name),
    h('p', st.cardFact),
    h('div', { class: 'row' },
      sayButton(() => `${st.name}. ${st.term}. ${st.cardFact}`),
      button('Keep Paddling', () => { geoToast.hidden = true; sfx('tap'); }, { class: 'btn soft' }),
    ),
  );
}

function spotCreature(cr, screenX, screenY) {
  sfx(cr.call, { vol: 0.7 });
  const isNew = !seenCreatures.has(cr.id);
  if (isNew) {
    seenCreatures.add(cr.id);
    save.set('creatures', [...seenCreatures]);
    sound.good();
    if (seenCreatures.size === CREATURES.length) sound.win();
  } else {
    sfx('camera', { vol: 0.6 });
  }
  fx.burst(screenX, screenY, { n: isNew ? 24 : 12, colours: ['#ffd66b', '#7af0ff', '#a8ff82'] });
  fx.words(screenX, screenY - 16, isNew ? `New: ${cr.name}!` : cr.name, '#fff7b0', 14);
  updateHud();
  geoToast.hidden = false;
  geoToast.replaceChildren(
    h('span', { class: 'badge-term' }, isNew ? 'New River Creature!' : 'River Creature'),
    h('h3', cr.name),
    h('p', cr.fact),
    h('div', { class: 'row' },
      sayButton(() => `${cr.name}. ${cr.fact}`),
      button('Keep Paddling', () => { geoToast.hidden = true; sfx('tap'); }, { class: 'btn soft' }),
    ),
  );
}

function renderCreatureIcon(cr) {
  const cv = h('canvas', { width: 150, height: 96 });
  const c = cv.getContext('2d');
  c.fillStyle = cr.where === 'bank' ? '#d8efd4' : '#cceef9';
  c.fillRect(0, 0, 150, 96);
  c.save();
  c.translate(75, 50);
  c.scale(1.6, 1.6);
  drawRiverCreature(c, cr, 1.1);
  c.restore();
  return cv;
}

function openRiverLog() {
  sfx('page');
  let tab = 'cards';
  const grid = h('div', { class: 'log-grid' });
  const bCards = h('button', { type: 'button', 'aria-pressed': 'true', onclick: () => { tab = 'cards'; bCards.setAttribute('aria-pressed', 'true'); bCreatures.setAttribute('aria-pressed', 'false'); sfx('tap'); render(); } }, `Geography (${seenCards.size}/12)`);
  const bCreatures = h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => { tab = 'creatures'; bCards.setAttribute('aria-pressed', 'false'); bCreatures.setAttribute('aria-pressed', 'true'); sfx('tap'); render(); } }, `Creatures (${seenCreatures.size}/24)`);
  let dlg;

  const render = () => {
    if (tab === 'cards') {
      grid.replaceChildren(...STRETCHES.map((st, i) => {
        const got = seenCards.has(st.id);
        return h('button', {
          type: 'button',
          class: `log-card ${got ? 'seen' : ''}`,
          onclick: () => {
            progress = i + 0.05;
            currentStretchIdx = i;
            spawnCrittersFor(i);
            save.set('progress', progress);
            dlg.close();
            sfx('splash');
            showGeoCard(st, false);
            updateHud();
          },
        },
          h('strong', `${i + 1}. ${got ? st.term : '???'}`),
          h('small', st.name),
          h('small', got ? 'Tap to paddle here' : 'Explore downstream to unlock'),
        );
      }));
    } else {
      grid.replaceChildren(...CREATURES.map((cr) => {
        const got = seenCreatures.has(cr.id);
        const cv = renderCreatureIcon(cr);
        if (!got) cv.style.filter = 'brightness(0.2)';
        const st = STRETCHES[cr.stretch];
        return h('button', {
          type: 'button',
          class: `log-card ${got ? 'seen' : ''}`,
          onclick: () => {
            if (!got) {
              sfx('tap');
              toast(`Look carefully near the ${st.name}!`);
              return;
            }
            sfx(cr.call, { vol: 0.7 });
            modal(cr.name,
              h('p', h('strong', `Found at: ${st.name} (${st.term})`)),
              h('p', cr.fact),
              h('div', { class: 'row' }, sayButton(() => `${cr.name}. ${cr.fact}`)),
            );
          },
        }, cv, h('strong', got ? cr.name : '???'), h('small', st.name));
      }));
    }
  };
  render();
  dlg = modal('River Explorer Log',
    h('p', 'Paddle from the Mountain Spring to the River Delta to unlock all 12 river-geography cards and spot 24 creatures!'),
    h('div', { class: 'log-tabs' }, bCards, bCreatures),
    grid,
  );
}

const driftBtn = button('Pause Paddle', () => {
  paddling = !paddling;
  driftBtn.textContent = paddling ? 'Pause Paddle' : 'Paddle On';
  driftBtn.setAttribute('aria-pressed', String(!paddling));
  sfx('tap');
}, { class: 'btn soft', 'aria-pressed': 'false' });

const hud = h('div', { class: 'riv-hud' },
  h('div', { class: 'hud-group' }, placePill, logPill),
  h('div', { class: 'hud-group' }, button('River Log', openRiverLog, { class: 'btn' })),
);

const dock = h('div', { class: 'riv-dock' },
  button('◀ Prev Stretch', () => {
    currentStretchIdx = clamp(currentStretchIdx - 1, 0, STRETCHES.length - 1);
    progress = currentStretchIdx + 0.05;
    spawnCrittersFor(currentStretchIdx);
    sfx('splash');
    updateHud();
  }, { class: 'btn soft' }),
  driftBtn,
  button('Next Stretch ▶', () => {
    currentStretchIdx = clamp(currentStretchIdx + 1, 0, STRETCHES.length - 1);
    progress = currentStretchIdx + 0.05;
    unlockStretch(currentStretchIdx);
    spawnCrittersFor(currentStretchIdx);
    sfx('splash');
    updateHud();
  }, { class: 'btn soft' }),
  button('Geography Card', () => showGeoCard(STRETCHES[currentStretchIdx], false), { class: 'btn' }),
);

view.append(hud, geoToast, dock);
pad(view, ['left', 'right'], ['up']);

function unlockStretch(idx) {
  const st = STRETCHES[idx];
  if (!seenCards.has(st.id)) {
    seenCards.add(st.id);
    save.set('cards', [...seenCards]);
    sfx('unlock');
    if (seenCards.size === STRETCHES.length) sound.win();
    showGeoCard(st, true);
  }
}

// ---------- SCENE RENDERING
function riverCenter(y, st, scroll) {
  return W * 0.5 + Math.sin((y - scroll) * 0.0065) * W * st.curve;
}

function drawLandmarks(c, w, hh, st, scroll) {
  const cy = hh * 0.36;
  const cx = riverCenter(cy, st, scroll);
  const hw = (w * st.width) * 0.5;

  if (st.landmark === 'waterfall') {
    // Foaming white cascade band across river
    const wy = ((scroll * 0.9) % (hh + 120)) - 60;
    c.fillStyle = '#ffffffcc';
    c.fillRect(cx - hw, wy, hw * 2, 22);
    for (let i = 0; i < 8; i++) {
      c.beginPath(); c.arc(cx - hw + (i + 0.5) * (hw * 2 / 8), wy + 22, 12 + Math.sin(t * 7 + i) * 3, 0, Math.PI * 2); c.fill();
    }
  } else if (st.landmark === 'tributary') {
    // Joining forest side-stream from left bank!
    c.strokeStyle = st.water; c.lineWidth = hw * 0.55; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, hh * 0.18); c.quadraticCurveTo(cx * 0.5, hh * 0.3, cx, hh * 0.42); c.stroke();
  } else if (st.landmark === 'beaver') {
    // Woven log beaver dam & cosy dome lodge on bank
    c.strokeStyle = '#734a28'; c.lineWidth = 8;
    c.beginPath(); c.moveTo(cx - hw, hh * 0.32); c.quadraticCurveTo(cx - hw * 0.2, hh * 0.38, cx + hw * 0.35, hh * 0.3); c.stroke();
    c.fillStyle = '#6b4226';
    c.beginPath(); c.arc(cx - hw - 26, hh * 0.34, 24, Math.PI, 0); c.fill();
  } else if (st.landmark === 'mill') {
    // Stone watermill + spinning wooden wheel on right bank
    const mx = cx + hw + 18, my = hh * 0.38;
    c.fillStyle = '#8b8a82'; c.fillRect(mx, my - 34, 56, 54);
    c.fillStyle = '#a84732'; c.beginPath(); c.moveTo(mx - 6, my - 34); c.lineTo(mx + 28, my - 60); c.lineTo(mx + 62, my - 34); c.closePath(); c.fill();
    c.save(); c.translate(mx - 6, my); c.rotate(t * 2.2);
    c.strokeStyle = '#6e4320'; c.lineWidth = 4;
    c.beginPath(); c.arc(0, 0, 20, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 20, Math.sin(a) * 20); c.stroke(); }
    c.restore();
  } else if (st.landmark === 'oxbow') {
    // Cut-off horseshoe oxbow lake shimmering on left meadow!
    c.strokeStyle = '#3ba6cf'; c.lineWidth = 22; c.lineCap = 'round';
    c.beginPath(); c.arc(cx - hw - 48, hh * 0.42, 42, 0.7, Math.PI * 1.8); c.stroke();
  } else if (st.landmark === 'bridge') {
    // Arched stone river town bridge + warm cottages
    const by = hh * 0.34;
    c.fillStyle = '#99948b';
    c.fillRect(cx - hw - 50, by - 10, hw * 2 + 100, 22);
    c.fillStyle = '#6e6a62';
    c.fillRect(cx - hw - 50, by - 12, hw * 2 + 100, 4);
    c.fillStyle = '#e07a5f'; c.fillRect(cx - hw - 76, by - 36, 36, 30);
    c.fillStyle = '#f2cc8f'; c.fillRect(cx + hw + 38, by - 34, 38, 28);
  } else if (st.landmark === 'delta') {
    // Sandy delta islands + red-and-white coastal lighthouse!
    c.fillStyle = '#e8d49c';
    c.beginPath(); c.ellipse(cx - hw * 0.35, hh * 0.34, 42, 22, 0.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(cx + hw * 0.38, hh * 0.56, 36, 18, -0.2, 0, Math.PI * 2); c.fill();
    // Lighthouse
    const lx = w - 64, ly = hh * 0.24;
    c.fillStyle = '#fff'; c.fillRect(lx - 10, ly - 44, 20, 44);
    c.fillStyle = '#d94436'; c.fillRect(lx - 10, ly - 32, 20, 12); c.fillRect(lx - 10, ly - 54, 20, 10);
    c.fillStyle = '#ffe878'; c.beginPath(); c.arc(lx, ly - 48, 6, 0, Math.PI * 2); c.fill();
  }
}

function drawCanoe(c, x, y, tilt) {
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  // Wooden canoe hull
  c.fillStyle = '#b8682c';
  c.beginPath();
  c.moveTo(0, -34);
  c.quadraticCurveTo(18, -6, 12, 24);
  c.lineTo(0, 34);
  c.lineTo(-12, 24);
  c.quadraticCurveTo(-18, -6, 0, -34);
  c.closePath(); c.fill();
  c.strokeStyle = '#6e3a14'; c.lineWidth = 2.5; c.stroke();
  // Inner wooden thwarts
  c.fillStyle = '#e6aa65';
  c.fillRect(-10, -8, 20, 4);
  c.fillRect(-9, 10, 18, 4);
  // Paddler with bright yellow sun hat + moving paddle!
  const swing = paddling && !calm ? Math.sin(t * 5.2) * 0.55 : 0;
  c.save(); c.rotate(swing);
  c.strokeStyle = '#f2d394'; c.lineWidth = 3.5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-26, -4); c.lineTo(26, 4); c.stroke();
  c.fillStyle = '#d98932';
  c.beginPath(); c.ellipse(-28, -5, 7, 3.5, 0.2, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(28, 5, 7, 3.5, 0.2, 0, Math.PI * 2); c.fill();
  c.restore();
  c.fillStyle = '#ffd24d';
  c.beginPath(); c.arc(0, 2, 9.5, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#dc3f38';
  c.beginPath(); c.arc(0, 2, 4.5, 0, Math.PI * 2); c.fill();
  c.restore();
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.35 : dt;

  const st = STRETCHES[currentStretchIdx];

  // Steer canoe with keys or pointer drag
  const steerKey = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
  if (steerKey) canoeX = clamp(canoeX + steerKey * dt * 1.4, -0.78, 0.78);
  else if (pointerDown) {
    const cx = riverCenter(hh * 0.7, st, progress * 700);
    const hw = w * st.width * 0.5;
    const target = clamp((pointerX * w - cx) / hw, -0.78, 0.78);
    canoeX += (target - canoeX) * Math.min(1, dt * 6);
  }

  // Advance downstream gently when paddling
  const boost = keys.has('up') ? 1.8 : 1;
  if (paddling) {
    progress += st.speed * 0.16 * boost * dt;
    if (progress >= STRETCHES.length) {
      progress = 0;
      toast('You reached the open sea! Starting a fresh canoe trip from the Mountain Spring.');
    }
    const nextIdx = Math.floor(clamp(progress, 0, STRETCHES.length - 1));
    if (nextIdx !== currentStretchIdx) {
      currentStretchIdx = nextIdx;
      save.set('progress', currentStretchIdx);
      spawnCrittersFor(currentStretchIdx);
      unlockStretch(currentStretchIdx);
      updateHud();
    }
    paddleTimer -= dt;
    if (!calm && paddleTimer <= 0) {
      paddleTimer = 0.45;
      const cx = riverCenter(hh * 0.7, st, progress * 700) + canoeX * w * st.width * 0.5;
      ripples.push({ x: cx, y: hh * 0.72, r: 8, life: 1 });
    }
  }

  const scroll = progress * 700;

  // Riverbank ground
  c.fillStyle = st.bank;
  c.fillRect(0, 0, w, hh);

  // Textured trees / reeds along banks
  for (let i = 0; i < 16; i++) {
    const by = ((i * 74 + scroll * 0.6) % (hh + 80)) - 40;
    const cx = riverCenter(by, st, scroll);
    const hw = w * st.width * 0.5;
    const leftX = cx - hw - 28 - (i % 3) * 26;
    const rightX = cx + hw + 28 + ((i + 1) % 3) * 26;
    c.fillStyle = st.id === 'estuary' || st.id === 'delta' ? '#6c8750' : '#2e6b3c';
    c.beginPath(); c.arc(leftX, by, 18 + (i % 3) * 4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(rightX, by, 18 + ((i + 1) % 3) * 4, 0, Math.PI * 2); c.fill();
  }

  // Flowing River channel (ribbon polygon)
  const hw = w * st.width * 0.5;
  c.fillStyle = st.water;
  c.beginPath();
  for (let y = -20; y <= hh + 20; y += 20) {
    const x = riverCenter(y, st, scroll) - hw;
    if (y === -20) c.moveTo(x, y); else c.lineTo(x, y);
  }
  for (let y = hh + 20; y >= -20; y -= 20) {
    c.lineTo(riverCenter(y, st, scroll) + hw, y);
  }
  c.closePath(); c.fill();

  // Soft shoreline edge
  c.strokeStyle = '#e8d7a888'; c.lineWidth = 5;
  for (const sgn of [-1, 1]) {
    c.beginPath();
    for (let y = -20; y <= hh + 20; y += 20) {
      const x = riverCenter(y, st, scroll) + sgn * hw;
      if (y === -20) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
  }

  // Animated water current streaks & boulders in rapids
  c.strokeStyle = '#ffffff44'; c.lineWidth = 2.5;
  for (let i = 0; i < 12; i++) {
    const sy = ((i * 80 + scroll * 1.1) % (hh + 60)) - 30;
    const sx = riverCenter(sy, st, scroll) + (((i * 53) % 100) / 100 - 0.5) * hw * 1.5;
    c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx, sy + 24); c.stroke();
  }
  if (st.landmark === 'rapids' || st.landmark === 'rocks') {
    for (let i = 0; i < 5; i++) {
      const ry = ((i * 150 + scroll * 0.9) % (hh + 80)) - 40;
      const rx = riverCenter(ry, st, scroll) + (i % 2 ? 0.42 : -0.42) * hw;
      c.fillStyle = '#6c757d';
      c.beginPath(); c.ellipse(rx, ry, 18, 12, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#ffffffaa'; c.lineWidth = 2;
      c.beginPath(); c.arc(rx, ry + 5, 16, 0.2, Math.PI - 0.2); c.stroke();
    }
  }

  drawLandmarks(c, w, hh, st, scroll);

  // Ripples behind canoe
  for (let i = ripples.length - 1; i >= 0; i--) {
    const r = ripples[i];
    r.y += dt * 70; r.r += dt * 24; r.life -= dt;
    if (r.life <= 0) { ripples.splice(i, 1); continue; }
    c.strokeStyle = `rgba(255,255,255,${r.life * 0.5})`; c.lineWidth = 2;
    c.beginPath(); c.arc(r.x, r.y, r.r, 0, Math.PI * 2); c.stroke();
  }

  // Draw the 2 creatures for this river stretch (interactive!)
  for (const a of activeCritters) {
    const ay = a.yFrac * hh + Math.sin(t * 1.4 + a.phase) * 18;
    const cx = riverCenter(ay, st, scroll);
    const ax = clamp(cx + a.side * hw * a.offset + Math.cos(t * 1.2 + a.phase) * 12, 42, w - 42);
    a.screenX = ax; a.screenY = ay;
    c.save();
    c.translate(ax, ay);
    // Gentle pulsing discovery halo if not spotted yet
    if (!seenCreatures.has(a.cr.id)) {
      c.strokeStyle = '#ffe57a99'; c.lineWidth = 2.5;
      c.beginPath(); c.arc(0, 0, 26 + Math.sin(t * 4) * 3, 0, Math.PI * 2); c.stroke();
    }
    drawRiverCreature(c, a.cr, t + a.phase);
    c.restore();
  }

  // Draw the wooden canoe
  const canoeScreenX = riverCenter(hh * 0.7, st, scroll) + canoeX * hw;
  const canoeScreenY = hh * 0.7;
  drawCanoe(c, canoeScreenX, canoeScreenY, canoeX * 0.25);

  fx.draw(c, dt);
}

const S = stage(view, draw);
spawnCrittersFor(currentStretchIdx);
updateHud();

S.canvas.addEventListener('pointerdown', (e) => {
  const r = S.canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  pointerDown = true;
  pointerX = x / Math.max(1, W);

  // Check if tapping a river creature!
  for (const a of activeCritters) {
    if (Math.hypot(x - (a.screenX ?? -999), y - (a.screenY ?? -999)) < 48) {
      spotCreature(a.cr, a.screenX, a.screenY);
      return;
    }
  }
  sfx('splash', { vol: 0.45 });
});
S.canvas.addEventListener('pointermove', (e) => {
  if (!pointerDown) return;
  const r = S.canvas.getBoundingClientRect();
  pointerX = (e.clientX - r.left) / Math.max(1, W);
});
for (const ev of ['pointerup', 'pointercancel']) {
  S.canvas.addEventListener(ev, () => { pointerDown = false; });
}
toast('Drag or use ◀ ▶ to steer your canoe downstream — tap glowing creatures to add them to your River Log!');
