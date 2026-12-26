import { h, $, ready, stage, keys, button, save, sound, modal, sayButton, toast, rnd, pick, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { WEATHERS, BOTTLES, MORSE_SIGNALS } from './bottles.js';

await ready;

const fx = sparks();
let guided = await save.get('guided', 0);
let foundBottles = new Set(await save.get('bottles', []));

let weatherId = 'sunset';
let W = 900, H = 600;
let t = 0;
let beamAngle = 0.22; // radians from horizontal right
let targetAngle = 0.22;
let autoSweep = false;
let fogClear = 0;
let hornWaves = [];
let morseFlash = 0;
let morseQueue = [];
let morseTimer = 0;
let morseOpen = false;
let manualCode = '';

const hash = (n) => { const s = Math.sin(n * 127.1 + 19.3) * 43758.5453; return s - Math.floor(s); };
const weather = () => WEATHERS.find((w) => w.id === weatherId) ?? WEATHERS[0];

// Rocky shoals in normalized sea coordinates (xFrac 0.25..0.78, yFrac 0.58..0.88)
const SHOALS = [
  { x: 0.34, y: 0.68, r: 28 },
  { x: 0.52, y: 0.79, r: 32 },
  { x: 0.64, y: 0.62, r: 26 },
  { x: 0.44, y: 0.57, r: 22 },
];

const BOAT_TYPES = [
  { kind: 'fishing', name: 'Fishing Boat', col: '#e85a44', trim: '#fff', spd: 34 },
  { kind: 'tug', name: 'Harbour Tug', col: '#f0b63a', trim: '#23364c', spd: 28 },
  { kind: 'sail', name: 'Sailboat', col: '#58c4d8', trim: '#fff7e8', spd: 38 },
  { kind: 'ferry', name: 'Island Ferry', col: '#f2f5fa', trim: '#2b6e9e', spd: 30 },
];

let boats = [];
let bottles = [];
let whale = null;
let whaleCooldown = 8;

function spawnBoat() {
  if (boats.length >= 3) return;
  const spec = pick(BOAT_TYPES);
  const fromTop = Math.random() < 0.5;
  boats.push({
    ...spec,
    x: W + 60,
    y: H * (fromTop ? rnd(0.56, 0.66) : rnd(0.74, 0.86)),
    vx: -spec.spd,
    vy: 0,
    lit: 0,
    blink: 0,
    warned: 0,
    bob: rnd(0, 6.28),
  });
}

function spawnBottle() {
  if (bottles.length >= 2) return;
  const unfound = BOTTLES.filter((b) => !foundBottles.has(b.id));
  const data = unfound.length ? pick(unfound) : pick(BOTTLES);
  bottles.push({
    data,
    x: W * rnd(0.32, 0.86),
    y: H * rnd(0.56, 0.86),
    vx: -rnd(6, 12),
    bob: rnd(0, 6.28),
    glint: 0,
  });
}

function triggerWhale() {
  if (whale) return;
  whale = {
    x: W * rnd(0.4, 0.78),
    y: H * rnd(0.52, 0.66),
    phase: 0,
    dir: Math.random() < 0.5 ? 1 : -1,
  };
  sfx('whale', { vol: 0.65 });
  setTimeout(() => sfx('splash', { vol: 0.45 }), 420);
}

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const statsPill = h('div', { class: 'pill' });
const updateStats = () => {
  statsPill.textContent = `Boats guided: ${guided} · Bottles: ${foundBottles.size}/${BOTTLES.length}`;
};

const morseCodeEl = h('div', { class: 'code' }, 'Tap • or — or pick a message');
const morsePanel = h('div', { class: 'morse-bar', hidden: true },
  h('strong', 'Signal Lamp (Morse Code)'),
  morseCodeEl,
  h('div', { class: 'row', style: 'margin-bottom:8px' },
    button('• Dot', () => tapMorse('.'), { class: 'btn', style: 'min-height:40px' }),
    button('— Dash', () => tapMorse('-'), { class: 'btn', style: 'min-height:40px' }),
    button('Clear', () => { manualCode = ''; morseCodeEl.textContent = 'Ready to flash!'; sfx('tap'); }, { class: 'btn soft', style: 'min-height:40px' }),
  ),
  h('div', { class: 'row' },
    MORSE_SIGNALS.map((sig) => button(sig.word, () => sendPresetMorse(sig), { class: 'btn soft', style: 'min-height:38px;font-size:.86rem;padding:.3em .75em' })),
  ),
);

function tapMorse(sym) {
  manualCode = (manualCode + sym).slice(-14);
  morseCodeEl.textContent = manualCode;
  morseFlash = sym === '-' ? 0.42 : 0.18;
  sfx('click-switch');
  sfx('twinkle', { rate: sym === '-' ? 0.85 : 1.15, vol: 0.5 });
  boats.forEach((b) => { b.blink = 1.4; });
}

function sendPresetMorse(sig) {
  manualCode = `${sig.word}: ${sig.code}`;
  morseCodeEl.textContent = manualCode;
  morseQueue = [...sig.code].filter((ch) => ch === '.' || ch === '-');
  morseTimer = 0.01;
  sfx('click-switch');
  boats.forEach((b) => { b.blink = 2.4; });
  if (sig.word === 'WAVE') triggerWhale();
  toast(sig.reply);
}

function blastFoghorn() {
  sfx('train-toot', { rate: 0.52, vol: 0.8 });
  fogClear = 5.5;
  hornWaves.push({ r: 16, alpha: 1 });
  setTimeout(() => hornWaves.push({ r: 16, alpha: 0.9 }), 240);
  if (weatherId === 'fog') toast('BWWOOOOOM! Your foghorn clears the mist so you can spot every boat!');
}

function openBottleModal(bData) {
  const isNew = !foundBottles.has(bData.id);
  if (isNew) {
    foundBottles.add(bData.id);
    save.set('bottles', [...foundBottles]);
    sound.win();
  } else {
    sfx('sparkle');
  }
  updateStats();
  modal(isNew ? `Bottle Rescued! ${bData.title}` : bData.title,
    h('p', h('span', { class: 'glass-dot', style: `background:${bData.glass}` }), h('strong', bData.kind === 'fact' ? `Lighthouse Fact · ${bData.from}` : `Sea-Glass Note · ${bData.from}`)),
    h('p', bData.body),
    h('div', { class: 'row' }, sayButton(() => `${bData.title}. ${bData.body}`)),
  );
}

function openLogbook() {
  sfx('page');
  const items = BOTTLES.map((b) => {
    const found = foundBottles.has(b.id);
    if (!found) {
      return h('div', { class: 'note-item', style: 'opacity:.52' },
        h('h3', 'Drifting Bottle — Not Yet Found'),
        h('p', 'Sweep your beam across the waves or tap twinkling bottles to rescue this note!'),
      );
    }
    return h('div', { class: `note-item ${b.kind}` },
      h('h3', h('span', { class: 'glass-dot', style: `background:${b.glass}` }), b.title),
      h('small', `${b.kind === 'fact' ? 'Lighthouse Fact' : 'Coastal Note'} · ${b.from}`),
      h('p', b.body),
    );
  });
  modal(`Keeper’s Logbook (${foundBottles.size}/${BOTTLES.length})`,
    h('p', `You have safely guided ${guided} boats into harbour and rescued ${foundBottles.size} sea-glass bottles!`),
    h('div', { class: 'log-grid' }, items),
  );
}

const weatherBtns = WEATHERS.map((w) => h('button', {
  type: 'button',
  'aria-pressed': String(w.id === weatherId),
  onclick: () => {
    weatherId = w.id;
    weatherBtns.forEach((btn, i) => btn.setAttribute('aria-pressed', String(WEATHERS[i].id === weatherId)));
    sfx('whoosh');
    if (weatherId === 'fog') toast('Thick sea fog rolling in! Blast the Foghorn to see through the mist.');
    if (weatherId === 'night') toast('Starry night watch — keep an eye out for whales and glowing waves!');
  },
}, w.label));

const sweepBtn = h('button', {
  type: 'button',
  'aria-pressed': 'false',
  onclick: () => {
    autoSweep = !autoSweep;
    sweepBtn.setAttribute('aria-pressed', String(autoSweep));
    sfx('click-switch');
  },
}, 'Auto-Sweep');

const morseBtn = h('button', {
  type: 'button',
  class: 'morse',
  'aria-pressed': 'false',
  onclick: () => {
    morseOpen = !morseOpen;
    morsePanel.hidden = !morseOpen;
    morseBtn.setAttribute('aria-pressed', String(morseOpen));
    sfx('tap');
  },
}, 'Morse Lamp');

const hud = h('div', { class: 'hud' },
  h('div', { class: 'group' }, statsPill),
  h('div', { class: 'group' }, button('Logbook', openLogbook, { class: 'btn' })),
);

const controls = h('div', { class: 'controls' },
  h('div', { class: 'dock' },
    weatherBtns,
    h('button', { type: 'button', class: 'horn', onclick: blastFoghorn }, 'Foghorn'),
    morseBtn,
    sweepBtn,
  ),
);

view.append(hud, morsePanel, controls);

// ---------- CANVAS RENDERING & GAMEPLAY
function lanternPos() {
  return [clamp(W * 0.13, 62, 130), H * 0.34];
}

function pointInBeam(px, py) {
  const [lx, ly] = lanternPos();
  const dx = px - lx, dy = py - ly;
  const dist = Math.hypot(dx, dy);
  if (dist < 25) return false;
  let ang = Math.atan2(dy, dx) - beamAngle;
  while (ang > Math.PI) ang -= Math.PI * 2;
  while (ang < -Math.PI) ang += Math.PI * 2;
  return Math.abs(ang) < 0.22;
}

function drawBoat(c, b, alpha) {
  c.save();
  c.globalAlpha = alpha;
  const bobY = calm ? 0 : Math.sin(t * 2.6 + b.bob) * 3;
  c.translate(b.x, b.y + bobY);

  // Soft golden aura when illuminated by Fresnel beam
  if (b.lit > 0.1) {
    c.fillStyle = `rgba(255, 232, 140, ${b.lit * 0.32})`;
    c.beginPath(); c.ellipse(0, 0, 38, 18, 0, 0, Math.PI * 2); c.fill();
  }

  // Wake ripples
  c.strokeStyle = '#ffffff66';
  c.lineWidth = 2;
  c.beginPath(); c.moveTo(22, 8); c.lineTo(44, 10); c.stroke();

  if (b.kind === 'sail') {
    c.fillStyle = b.col;
    c.beginPath(); c.moveTo(-22, 2); c.lineTo(22, 2); c.lineTo(15, 11); c.lineTo(-16, 11); c.closePath(); c.fill();
    c.fillStyle = b.trim;
    c.beginPath(); c.moveTo(0, -28); c.lineTo(-15, 0); c.lineTo(0, 0); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(2, -22); c.lineTo(14, 0); c.lineTo(2, 0); c.closePath(); c.fill();
  } else if (b.kind === 'ferry') {
    c.fillStyle = b.trim;
    c.beginPath(); c.roundRect(-28, 1, 56, 11, 5); c.fill();
    c.fillStyle = b.col;
    c.beginPath(); c.roundRect(-22, -12, 44, 14, 4); c.fill();
    c.fillStyle = '#ffe588';
    for (let i = -14; i <= 14; i += 7) c.fillRect(i - 2, -8, 4, 5);
  } else if (b.kind === 'tug') {
    c.fillStyle = b.trim;
    c.beginPath(); c.moveTo(-22, 0); c.lineTo(22, 0); c.lineTo(18, 11); c.lineTo(-18, 11); c.closePath(); c.fill();
    c.fillStyle = b.col;
    c.fillRect(-12, -13, 20, 14);
    c.fillStyle = '#dc4438';
    c.fillRect(-2, -23, 7, 11);
    c.fillStyle = '#ffe588';
    c.fillRect(-9, -9, 10, 5);
  } else {
    // Fishing boat
    c.fillStyle = b.col;
    c.beginPath(); c.moveTo(-24, 0); c.lineTo(22, 0); c.lineTo(16, 11); c.lineTo(-18, 11); c.closePath(); c.fill();
    c.fillStyle = b.trim;
    c.fillRect(-6, -12, 15, 12);
    c.fillStyle = '#ffe588';
    c.fillRect(-3, -9, 7, 5);
  }

  // Mast reply lantern blink
  if (b.blink > 0 && Math.sin(t * 14) > 0) {
    c.fillStyle = '#fff8a0';
    c.beginPath(); c.arc(0, -24, 6, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}

function drawLighthouse(c, lx, ly) {
  const baseY = H * 0.72;
  // Rocky headland on left
  c.fillStyle = '#2d3748';
  c.beginPath();
  c.moveTo(0, H);
  c.lineTo(0, baseY - 22);
  c.quadraticCurveTo(lx * 0.7, baseY - 40, lx + 64, baseY - 4);
  c.quadraticCurveTo(lx + 96, baseY + 34, lx + 42, H);
  c.closePath();
  c.fill();
  c.fillStyle = '#3f4d62';
  c.beginPath();
  c.moveTo(0, baseY - 12);
  c.quadraticCurveTo(lx * 0.65, baseY - 34, lx + 48, baseY - 4);
  c.lineTo(lx + 10, baseY + 26);
  c.lineTo(0, baseY + 26);
  c.closePath();
  c.fill();

  // Warm keeper's cottage beside tower
  const cx = Math.max(8, lx - 66);
  c.fillStyle = '#d8d2c6';
  c.fillRect(cx, baseY - 42, 42, 26);
  c.fillStyle = '#b43e32';
  c.beginPath(); c.moveTo(cx - 4, baseY - 42); c.lineTo(cx + 21, baseY - 58); c.lineTo(cx + 46, baseY - 42); c.closePath(); c.fill();
  c.fillStyle = '#ffe17a';
  c.fillRect(cx + 8, baseY - 34, 9, 10);
  c.fillRect(cx + 24, baseY - 34, 9, 10);

  // Stone lighthouse tower
  const twTop = 20, twBot = 34;
  c.fillStyle = '#f2efe8';
  c.beginPath();
  c.moveTo(lx - twTop, ly + 18);
  c.lineTo(lx + twTop, ly + 18);
  c.lineTo(lx + twBot, baseY - 12);
  c.lineTo(lx - twBot, baseY - 12);
  c.closePath();
  c.fill();

  // Bold red daymark stripes
  c.save();
  c.clip();
  c.fillStyle = '#cf3f32';
  const span = baseY - 12 - (ly + 18);
  c.fillRect(lx - 40, ly + 18 + span * 0.22, 80, span * 0.2);
  c.fillRect(lx - 40, ly + 18 + span * 0.62, 80, span * 0.2);
  c.restore();

  // Gallery deck
  c.fillStyle = '#243040';
  c.fillRect(lx - 26, ly + 14, 52, 7);

  // Glowing Fresnel lantern room
  const glow = morseFlash > 0 ? 1.4 : 1;
  const lg = c.createRadialGradient(lx, ly, 4, lx, ly, 46 * glow);
  lg.addColorStop(0, '#fffce0');
  lg.addColorStop(0.45, '#ffe074aa');
  lg.addColorStop(1, '#ffe07400');
  c.fillStyle = lg;
  c.beginPath(); c.arc(lx, ly, 46 * glow, 0, Math.PI * 2); c.fill();

  c.fillStyle = '#fff5b0';
  c.fillRect(lx - 15, ly - 14, 30, 28);
  c.strokeStyle = '#243040';
  c.lineWidth = 2.5;
  c.strokeRect(lx - 15, ly - 14, 30, 28);

  // Red dome roof
  c.fillStyle = '#c4372b';
  c.beginPath();
  c.arc(lx, ly - 14, 17, Math.PI, 0);
  c.closePath();
  c.fill();
  c.beginPath(); c.moveTo(lx, ly - 31); c.lineTo(lx, ly - 40); c.stroke();
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.3 : dt;
  const wk = weather();
  const [lx, ly] = lanternPos();
  const horizon = hh * 0.48;

  // Keyboard aim
  if (keys.has('up') || keys.has('left')) { autoSweep = false; targetAngle -= dt * 1.1; }
  if (keys.has('down') || keys.has('right')) { autoSweep = false; targetAngle += dt * 1.1; }
  if (autoSweep) targetAngle = 0.25 + Math.sin(t * 0.7) * 0.55;
  targetAngle = clamp(targetAngle, -0.35, 1.05);
  beamAngle += (targetAngle - beamAngle) * Math.min(1, dt * 8);

  // Morse sequence playback
  if (morseFlash > 0) morseFlash -= dt;
  if (morseQueue.length) {
    morseTimer -= dt;
    if (morseTimer <= 0) {
      const sym = morseQueue.shift();
      morseFlash = sym === '-' ? 0.38 : 0.16;
      sfx('twinkle', { rate: sym === '-' ? 0.85 : 1.18, vol: 0.45 });
      morseTimer = sym === '-' ? 0.52 : 0.3;
    }
  }

  // Sky
  const sg = c.createLinearGradient(0, 0, 0, horizon);
  sg.addColorStop(0, wk.sky[0]);
  sg.addColorStop(0.6, wk.sky[1]);
  sg.addColorStop(1, wk.sky[2]);
  c.fillStyle = sg;
  c.fillRect(0, 0, w, horizon + 4);

  // Stars
  if (wk.stars > 0) {
    for (let i = 0; i < 75; i++) {
      c.globalAlpha = wk.stars * (0.4 + 0.6 * Math.sin(t * 1.8 + i));
      c.fillStyle = '#fff9d8';
      c.beginPath();
      c.arc(hash(i) * w, hash(i + 40) * horizon * 0.9, 1 + hash(i + 7) * 1.5, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
  }

  // Setting sun or crescent moon
  if (weatherId === 'sunset') {
    c.fillStyle = '#ffe09055';
    c.beginPath(); c.arc(w * 0.72, horizon - 12, 54, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffda78';
    c.beginPath(); c.arc(w * 0.72, horizon - 12, 32, 0, Math.PI * 2); c.fill();
  } else if (weatherId === 'night') {
    c.fillStyle = '#fff8d4';
    c.beginPath(); c.arc(w * 0.78, horizon * 0.34, 22, 0, Math.PI * 2); c.fill();
    c.fillStyle = wk.sky[0];
    c.beginPath(); c.arc(w * 0.78 + 9, horizon * 0.34 - 4, 18, 0, Math.PI * 2); c.fill();
  }

  // Cosy harbour village glowing at the horizon left-center
  const hx = clamp(lx + 92, 145, w * 0.3);
  c.fillStyle = '#1d2d44';
  c.beginPath();
  c.moveTo(hx - 48, horizon + 4);
  c.quadraticCurveTo(hx, horizon - 26, hx + 62, horizon + 4);
  c.closePath();
  c.fill();
  // Little warm harbour pier lights
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? '#ffe480' : '#ff9f60';
    c.fillRect(hx - 24 + i * 14, horizon - 12 + (i % 2) * 3, 6, 7);
  }
  // Harbour beacon buoy
  const buoyX = clamp(lx + 115, 165, w * 0.32), buoyY = horizon + 24;

  // Ocean gradient
  const og = c.createLinearGradient(0, horizon, 0, hh);
  og.addColorStop(0, wk.sea[0]);
  og.addColorStop(1, wk.sea[1]);
  c.fillStyle = og;
  c.fillRect(0, horizon, w, hh - horizon);

  // Rolling wave lines (with subtle bioluminescence at night!)
  for (let row = 0; row < 10; row++) {
    const wy = horizon + 16 + row * ((hh - horizon) / 10);
    c.strokeStyle = weatherId === 'night' && row % 3 === 0 ? '#5cf0ff44' : '#ffffff24';
    c.lineWidth = 2;
    c.beginPath();
    for (let x = 0; x <= w; x += 28) {
      const y = wy + Math.sin(x * 0.02 + t * (weatherId === 'storm' ? 3.2 : 1.4) + row) * (weatherId === 'storm' ? 6 : 3);
      if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
  }

  // Harbour entrance buoy
  c.fillStyle = '#4ad888';
  c.beginPath(); c.arc(buoyX, buoyY, 6, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#c8ffe0';
  c.beginPath(); c.arc(buoyX, buoyY - 5, 3 + Math.sin(t * 4) * 1.2, 0, Math.PI * 2); c.fill();

  // Rocky shoals
  const effFog = Math.max(0, wk.fog - (fogClear > 0 ? 0.58 : 0));
  for (const s of SHOALS) {
    const sx = s.x * w, sy = s.y * hh;
    const lit = pointInBeam(sx, sy);
    const vis = clamp(1 - effFog * 0.85 + (lit ? 0.7 : 0), 0.16, 1);
    c.save();
    c.globalAlpha = vis;
    // Foam ring
    c.strokeStyle = '#d8f0ff88';
    c.lineWidth = 3;
    c.beginPath(); c.ellipse(sx, sy + 6, s.r + 5 + Math.sin(t * 2.5 + s.x * 10) * 2, s.r * 0.42, 0, 0, Math.PI * 2); c.stroke();
    // Dark jagged shoal rocks
    c.fillStyle = lit ? '#596a7c' : '#263242';
    c.beginPath();
    c.moveTo(sx - s.r, sy + 6);
    c.lineTo(sx - s.r * 0.45, sy - s.r * 0.55);
    c.lineTo(sx + s.r * 0.1, sy - s.r * 0.25);
    c.lineTo(sx + s.r * 0.55, sy - s.r * 0.6);
    c.lineTo(sx + s.r, sy + 6);
    c.closePath();
    c.fill();
    c.restore();
  }

  // Migrating Whale!
  whaleCooldown -= dt;
  if (!whale && whaleCooldown <= 0) {
    whaleCooldown = rnd(18, 30);
    if (Math.random() < 0.7) triggerWhale();
  }
  if (whale) {
    whale.phase += dt * 0.45;
    if (whale.phase >= 1) {
      whale = null;
    } else {
      const arc = Math.sin(whale.phase * Math.PI);
      const wx = whale.x + whale.dir * whale.phase * 70;
      const wy = whale.y - arc * 26;
      c.save();
      c.translate(wx, wy);
      c.scale(whale.dir, 1);
      // Whale back & tail fluke
      c.fillStyle = '#2d5178';
      c.beginPath(); c.ellipse(0, 8, 34, 15, 0, Math.PI, 0); c.fill();
      if (whale.phase > 0.55) {
        c.beginPath(); c.moveTo(-24, 4); c.lineTo(-42, -12); c.lineTo(-32, 0); c.lineTo(-44, 6); c.closePath(); c.fill();
      }
      // Misty spout
      if (whale.phase < 0.55) {
        c.strokeStyle = '#dff6ffcc';
        c.lineWidth = 3;
        c.beginPath(); c.moveTo(14, -4); c.quadraticCurveTo(14, -28 * arc, 4, -34 * arc); c.stroke();
        c.beginPath(); c.moveTo(14, -4); c.quadraticCurveTo(18, -28 * arc, 26, -32 * arc); c.stroke();
      }
      c.restore();
    }
  }

  // Update & draw drifting sea-glass bottles
  if (bottles.length < 2 && Math.random() < dt * 0.22) spawnBottle();
  for (let i = bottles.length - 1; i >= 0; i--) {
    const b = bottles[i];
    b.x += b.vx * dt * (calm ? 0.35 : 1);
    if (b.x < lx + 70) { bottles.splice(i, 1); continue; }
    const lit = pointInBeam(b.x, b.y);
    b.glint = clamp(b.glint + (lit ? dt * 2 : -dt), 0, 1);
    const by = b.y + Math.sin(t * 2.5 + b.bob) * 4;
    c.save();
    c.translate(b.x, by);
    c.rotate(Math.sin(t * 1.8 + b.bob) * 0.22 - 0.35);
    c.fillStyle = b.data.glass;
    c.strokeStyle = '#ffffffcc';
    c.lineWidth = 1.8;
    c.beginPath(); c.roundRect(-8, -5, 16, 10, 4); c.fill(); c.stroke();
    c.fillRect(8, -2.5, 6, 5);
    c.fillStyle = '#c89050';
    c.fillRect(13, -2.5, 3, 5);
    // Twinkle star when beam touches bottle
    if (lit || Math.sin(t * 4 + b.bob) > 0.65) {
      c.fillStyle = '#fff9c0';
      c.beginPath(); c.arc(0, -10, lit ? 5 : 3, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  // Spawn & update boats
  if (boats.length < 2 && Math.random() < dt * 0.45) spawnBoat();
  for (let i = boats.length - 1; i >= 0; i--) {
    const b = boats[i];
    const lit = pointInBeam(b.x, b.y);
    b.lit = clamp(b.lit + (lit ? dt * 3 : -dt * 1.4), 0, 1);
    if (b.blink > 0) b.blink -= dt;

    // Steer toward harbour entrance, dodging shoals strongly when illuminated!
    const dxH = buoyX - b.x, dyH = buoyY - b.y;
    const distH = Math.hypot(dxH, dyH) || 1;
    let aimVx = (dxH / distH) * b.spd * (1 + b.lit * 0.55);
    let aimVy = (dyH / distH) * b.spd * (1 + b.lit * 0.55);

    for (const s of SHOALS) {
      const sx = s.x * w, sy = s.y * hh;
      const d = Math.hypot(b.x - sx, b.y - sy);
      const safeRad = s.r + (b.lit > 0.2 ? 68 : 42);
      if (d < safeRad) {
        const push = ((safeRad - d) / safeRad) * (b.lit > 0.2 ? 120 : 50);
        aimVy += ((b.y - sy) / (d || 1)) * push;
        aimVx += ((b.x - sx) / (d || 1)) * push * 0.4;
        if (d < s.r + 14 && b.warned <= 0) {
          b.warned = 3;
          sfx('bump', { vol: 0.45 });
          toast(`Careful! Shine your Fresnel beam on the ${b.name} to steer it around the rocks!`);
        }
      }
    }
    if (b.warned > 0) b.warned -= dt;

    const factor = calm ? 0.55 : 1;
    b.vx += (aimVx - b.vx) * dt * 2.5;
    b.vy += (aimVy - b.vy) * dt * 2.5;
    b.x += b.vx * dt * factor;
    b.y = clamp(b.y + b.vy * dt * factor, horizon + 18, hh - 46);

    const vis = clamp(1 - effFog * 0.9 + b.lit * 0.95, 0.12, 1);
    drawBoat(c, b, vis);

    // Safe arrival at harbour!
    if (distH < 36) {
      guided++;
      save.set('guided', guided);
      updateStats();
      sfx('bell-bike', { vol: 0.65 });
      sound.chime(guided);
      fx.burst(buoyX, buoyY, { n: 20, colours: ['#ffe480', '#70f0c8', '#ffffff'] });
      fx.words(buoyX + 10, buoyY - 12, 'Safe!', '#ffe480', 14);
      boats.splice(i, 1);
    }
  }

  // Thick sea fog veil (clears temporarily when Foghorn blasts!)
  if (fogClear > 0) fogClear -= dt;
  if (effFog > 0.04) {
    c.fillStyle = `rgba(195, 214, 228, ${effFog * 0.72})`;
    c.fillRect(0, horizon - 30, w, hh - horizon + 30);
  }

  // Fresnel rotating light beam!
  c.save();
  c.translate(lx, ly);
  c.rotate(beamAngle);
  const beamLen = Math.hypot(w, hh);
  const spread = 0.2;
  const bg = c.createLinearGradient(0, 0, beamLen * 0.85, 0);
  const boost = morseFlash > 0 ? 0.75 : 0.44;
  bg.addColorStop(0, `rgba(255, 245, 170, ${boost})`);
  bg.addColorStop(0.5, `rgba(255, 232, 130, ${boost * 0.42})`);
  bg.addColorStop(1, 'rgba(255, 232, 130, 0)');
  c.fillStyle = bg;
  c.beginPath();
  c.moveTo(0, -10);
  c.lineTo(beamLen, -Math.tan(spread) * beamLen);
  c.lineTo(beamLen, Math.tan(spread) * beamLen);
  c.lineTo(0, 10);
  c.closePath();
  c.fill();
  c.restore();

  // Foghorn expanding sound rings
  for (let i = hornWaves.length - 1; i >= 0; i--) {
    const hw = hornWaves[i];
    hw.r += dt * 360;
    hw.alpha -= dt * 0.55;
    if (hw.alpha <= 0) { hornWaves.splice(i, 1); continue; }
    c.save();
    c.strokeStyle = `rgba(255, 236, 170, ${hw.alpha})`;
    c.lineWidth = 4;
    c.beginPath();
    c.arc(lx, ly, hw.r, -0.7, 1.3);
    c.stroke();
    c.restore();
  }

  // Stormy rain streaks
  if (wk.rain > 0 && !calm) {
    c.strokeStyle = '#c8e4ff48';
    c.lineWidth = 1.6;
    for (let i = 0; i < 64; i++) {
      const rx = (hash(i + 2) * w + t * 90) % w;
      const ry = (hash(i + 88) * hh + t * 420) % hh;
      c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 7, ry + 18); c.stroke();
    }
  }

  drawLighthouse(c, lx, ly);
  fx.draw(c, dt);
}

const S = stage(view, draw);
spawnBoat();
spawnBottle();
updateStats();

function aimTo(clientX, clientY) {
  const r = S.canvas.getBoundingClientRect();
  const x = clientX - r.left, y = clientY - r.top;
  const [lx, ly] = lanternPos();
  autoSweep = false;
  sweepBtn.setAttribute('aria-pressed', 'false');
  targetAngle = Math.atan2(y - ly, Math.max(20, x - lx));
  return [x, y];
}

S.canvas.addEventListener('pointermove', (e) => {
  if (e.buttons || e.pointerType === 'mouse') aimTo(e.clientX, e.clientY);
});

S.canvas.addEventListener('pointerdown', (e) => {
  const [x, y] = aimTo(e.clientX, e.clientY);
  // Check if tapping a drifting bottle to rescue it!
  for (let i = bottles.length - 1; i >= 0; i--) {
    const b = bottles[i];
    if (Math.hypot(x - b.x, y - b.y) < 38) {
      const picked = bottles.splice(i, 1)[0];
      sfx('splash');
      fx.burst(x, y, { n: 22, colours: [picked.data.glass, '#fff9c0', '#8ce8ff'] });
      openBottleModal(picked.data);
      return;
    }
  }
  // Check if tapping a whale!
  if (whale && Math.hypot(x - whale.x, y - whale.y) < 54) {
    sfx('whale');
    fx.burst(whale.x, whale.y - 16, { n: 16, colours: ['#9ef0ff', '#fff'] });
    toast('The migrating whale sings a warm hello as it swims by!');
  }
});

addEventListener('press', (e) => {
  if (e.detail === 'jump') blastFoghorn();
});
