import { h, $, ready, stage, button, save, keep, open as openMade, sound, score, toast, rnd, pick, clamp, calm, keys } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { SHIFTS, VESSELS, COCOA_MILKS, COCOA_FLAVORS, COCOA_TOPS, drawShip, drawLogSheet } from './lighthouse.js';

await ready;

// Declare all state variables up front (zero TDZ)
let shiftIdx = await save.get('shiftIdx', 0);
let shiftsDone = await save.get('shiftsDone', []);
let rescueLog = await save.get('rescueLog', []);
let tab = 'watch'; // watch | kitchen | log
let beamAngle = 0.25; // radians pointing from lantern out across sea
let clockwork = 100; // 0..100 lamp power
let lensClarity = 100; // 0..100 Fresnel polish
let warmth = 100; // keeper cocoa warmth
let ships = [];
let guidedThisShift = 0;
let spawnTimer = 1.2;
let bellWave = 0;
let cocoaSteam = 0;
let cocoaMilk = 'whole';
let cocoaFlavor = 'dark';
let cocoaTop = 'mallows';
let draggingBeam = false;
let t = 0;
let W = 640;
let H = 480;
const fx = sparks();

if (typeof shiftIdx !== 'number' || shiftIdx < 0 || shiftIdx >= SHIFTS.length) shiftIdx = 0;

function lanternPos(w = W, hh = H) {
  return { lx: Math.max(76, w * 0.14), ly: hh * 0.34 };
}

function reefSpots(w = W, hh = H) {
  return [
    { x: w * 0.42, y: hh * 0.62, r: 26 },
    { x: w * 0.64, y: hh * 0.78, r: 28 },
    { x: w * 0.76, y: hh * 0.56, r: 24 },
  ];
}

function startShift(idx, silent = false) {
  shiftIdx = clamp(idx, 0, SHIFTS.length - 1);
  save.set('shiftIdx', shiftIdx);
  ships = [];
  guidedThisShift = 0;
  spawnTimer = 0.8;
  clockwork = Math.max(clockwork, 85);
  lensClarity = Math.max(lensClarity, 85);
  if (!silent) {
    sfx('chime');
    toast(`Shift ${SHIFTS[shiftIdx].num}: ${SHIFTS[shiftIdx].name} — steer the Fresnel beam onto incoming ships!`);
  }
  renderTop();
  renderHint();
  renderBody();
}

function spawnShip() {
  const sh = SHIFTS[shiftIdx];
  const vessel = pick(VESSELS);
  const y = rnd(H * 0.52, H * 0.84);
  ships.push({
    vessel,
    x: W + 28,
    y,
    vx: -sh.speed * rnd(0.85, 1.15),
    vy: rnd(-4, 4),
    phase: rnd(0, 6),
    progress: 0,
    lit: 0,
    guided: false,
    revealed: 0,
  });
}

function windClockwork() {
  clockwork = Math.min(100, clockwork + 34);
  sfx('gears');
  const { lx, ly } = lanternPos();
  fx.burst(lx, ly, { n: 10, colours: ['#ffd166', '#fff5cc'], shapes: ['star'] });
  renderBody();
}

function polishLens() {
  lensClarity = Math.min(100, lensClarity + 38);
  sfx('sparkle');
  const { lx, ly } = lanternPos();
  fx.burst(lx, ly, { n: 14, colours: ['#9ce6ff', '#fff', '#ffe680'], shapes: ['star', 'ring'] });
  renderBody();
}

function ringFogBell() {
  bellWave = 1.0;
  sfx('sonar');
  setTimeout(() => sfx('chime'), 160);
  const reefs = reefSpots();
  for (const s of ships) {
    s.revealed = 4.5;
    // Gently nudge vessels away from nearby reefs!
    for (const rf of reefs) {
      const d = Math.hypot(s.x - rf.x, s.y - rf.y);
      if (d < 88) s.y += s.y < rf.y ? -22 : 22;
    }
  }
  toast('BONG! The brass fog bell echoes across the waves, revealing hidden ships!');
}

function brewCocoa() {
  warmth = 100;
  lensClarity = Math.min(100, lensClarity + 25);
  clockwork = Math.min(100, clockwork + 20);
  cocoaSteam = 3.5;
  sfx('fill');
  setTimeout(() => sfx('good'), 200);
  const fl = COCOA_FLAVORS.find((f) => f.id === cocoaFlavor) ?? COCOA_FLAVORS[0];
  const tp = COCOA_TOPS.find((x) => x.id === cocoaTop) ?? COCOA_TOPS[0];
  const { lx, ly } = lanternPos();
  fx.burst(lx, ly + 110, { n: 18, colours: ['#ffd166', '#ff9f6b', '#fff5e0'], shapes: ['heart', 'star'] });
  toast(`Steaming ${fl.name} with ${tp.name}! Keeper warmth & lantern clarity restored!`);
  renderBody();
}

async function keepLogPage() {
  sfx('stamp');
  const cv = h('canvas', { width: 320, height: 320 });
  const c = cv.getContext('2d');
  drawLogSheet(c, rescueLog, shiftsDone.length);
  const thumb = cv.toDataURL('image/png');
  await keep('beaconlog', {
    title: `Keeper Log · ${rescueLog.length} Guided`,
    thumb,
    data: { guided: rescueLog.length, shifts: shiftsDone.length, recent: rescueLog.slice(0, 6) },
  });
}

async function openLogPages() {
  const m = await openMade('beaconlog');
  if (m) {
    sfx('page');
    toast(`Opened "${m.title}" from your backpack!`);
  }
}

function aimBeamAt(px, py) {
  const { lx, ly } = lanternPos();
  beamAngle = clamp(Math.atan2(py - ly, Math.max(12, px - lx)), -0.35, 1.12);
}

// ---------------- Layout ----------------
const topBar = h('div', { class: 'lk-top' });
const hintBar = h('div', { class: 'lk-hint' });
const stageEl = h('div', { class: 'lk-stage' }, topBar, hintBar);
const tabsEl = h('div', { class: 'lk-tabs' });
const bodyEl = h('div', { class: 'lk-body' });
const panelEl = h('aside', { class: 'lk-panel' }, tabsEl, bodyEl);
$('#main').append(h('div', { class: 'lk-shell' }, stageEl, panelEl));

function renderTop() {
  const sh = SHIFTS[shiftIdx];
  topBar.replaceChildren(
    h('span', { class: 'lk-pill' }, h('b', `Shift ${sh.num}/12`), sh.name),
    h('span', { class: 'lk-pill' }, h('b', `${guidedThisShift}/${sh.ships}`), 'Guided'),
    h('span', { class: 'lk-pill' }, h('b', String(rescueLog.length)), 'Total Rescued'),
  );
}

function renderHint() {
  hintBar.replaceChildren(
    h('span', 'Drag or tap the sea to sweep your Fresnel beam onto ships!'),
    h('div', { style: 'display:flex;gap:5px' },
      button('▲ Sweep Up', () => { beamAngle = clamp(beamAngle - 0.16, -0.35, 1.12); sfx('tick'); }, { class: 'btn soft' }),
      button('▼ Sweep Down', () => { beamAngle = clamp(beamAngle + 0.16, -0.35, 1.12); sfx('tick'); }, { class: 'btn soft' }),
    ),
  );
}

function renderTabs() {
  tabsEl.replaceChildren(
    ...[
      ['watch', 'Lantern Watch'],
      ['kitchen', 'Cocoa Kitchen'],
      ['log', `Log (${rescueLog.length})`],
    ].map(([id, label]) =>
      button(label, () => { tab = id; sfx('tick'); renderTabs(); renderBody(); }, { 'aria-pressed': String(tab === id) })
    ),
  );
}

function renderBody() {
  const sh = SHIFTS[shiftIdx];

  if (tab === 'watch') {
    bodyEl.replaceChildren(
      h('div', { class: 'lk-card' },
        h('h3', `Shift ${sh.num}: ${sh.name}`),
        h('p', `Guide ${sh.ships} ships safely past the rocky reefs into harbour.`),
        h('div', { class: 'm-row' },
          h('div', { class: 'm-lbl' }, h('span', 'Clockwork Lamp Power'), h('span', `${Math.round(clockwork)}%`)),
          h('div', { class: 'm-bar' }, h('div', { class: 'm-fill', style: `width:${clockwork}%;background:#f2b838` })),
        ),
        h('div', { class: 'm-row' },
          h('div', { class: 'm-lbl' }, h('span', 'Fresnel Lens Clarity'), h('span', `${Math.round(lensClarity)}%`)),
          h('div', { class: 'm-bar' }, h('div', { class: 'm-fill', style: `width:${lensClarity}%;background:#4da3e0` })),
        ),
        h('div', { class: 'duty-grid' },
          h('button', { type: 'button', class: 'duty-btn', onclick: windClockwork }, 'Wind Clockwork', h('small', 'Boost beam strength')),
          h('button', { type: 'button', class: 'duty-btn', onclick: polishLens }, 'Polish Fresnel Lens', h('small', 'Clear sea spray')),
          h('button', { type: 'button', class: 'duty-btn bell', onclick: ringFogBell }, 'Ring Brass Fog Bell', h('small', 'Reveals ships in fog & warns away from reefs!')),
        ),
      ),
      h('div', { class: 'lk-card' },
        h('h3', `12 Coastal Shifts (${shiftsDone.length}/12 Complete)`),
        h('div', { class: 'shift-grid' },
          ...SHIFTS.map((s, i) =>
            h('button', {
              type: 'button',
              class: 'shift-btn' + (shiftsDone.includes(s.num) ? ' done' : ''),
              'aria-pressed': String(i === shiftIdx),
              onclick: () => startShift(i),
            }, `#${s.num}${shiftsDone.includes(s.num) ? ' ✓' : ''}`)
          ),
        ),
      ),
    );
    return;
  }

  if (tab === 'kitchen') {
    bodyEl.replaceChildren(
      h('div', { class: 'lk-card' },
        h('h3', 'Keeper’s Cosy Kitchen'),
        h('p', 'Brew a steaming mug of coastal cocoa to warm the tower and clear mist from the lantern glass!'),
        h('strong', '1. Warm Base'),
        h('div', { class: 'opt-row' },
          ...COCOA_MILKS.map((m) => h('button', {
            type: 'button', class: 'opt-btn', 'aria-pressed': String(cocoaMilk === m.id),
            onclick: () => { cocoaMilk = m.id; sfx('tap'); renderBody(); },
          }, m.name)),
        ),
        h('strong', '2. Cocoa Blend'),
        h('div', { class: 'opt-row' },
          ...COCOA_FLAVORS.map((f) => h('button', {
            type: 'button', class: 'opt-btn', 'aria-pressed': String(cocoaFlavor === f.id),
            onclick: () => { cocoaFlavor = f.id; sfx('pop'); renderBody(); },
          }, f.name)),
        ),
        h('strong', '3. Cosy Topping'),
        h('div', { class: 'opt-row' },
          ...COCOA_TOPS.map((tp) => h('button', {
            type: 'button', class: 'opt-btn', 'aria-pressed': String(cocoaTop === tp.id),
            onclick: () => { cocoaTop = tp.id; sfx('sparkle'); renderBody(); },
          }, tp.name)),
        ),
        button('Pour Steaming Mug of Cocoa', brewCocoa, { class: 'btn', style: 'background:#d96c3b;color:#fff;min-height:44px;margin-top:4px' }),
      ),
    );
    return;
  }

  // Keeper's Logbook tab
  bodyEl.replaceChildren(
    h('div', { class: 'lk-card' },
      h('h3', `Keeper’s Logbook (${rescueLog.length} Ships)`),
      h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap' },
        button('Keep Log Page', keepLogPage, { class: 'btn', style: 'background:#3eb572;color:#fff;flex:1' }),
        button('My Logs', openLogPages, { class: 'btn soft' }),
      ),
      rescueLog.length
        ? h('div', { class: 'log-list' },
            ...rescueLog.slice(0, 24).map((entry) =>
              h('div', { class: 'log-item' },
                h('div', h('strong', entry.name), h('small', entry.kind)),
                h('small', { style: 'font-weight:700;color:#255b8a' }, entry.shift),
              )
            ),
          )
        : h('p', 'Guide your first ship into harbour to stamp it into the Keeper’s Logbook!'),
    ),
  );
}

// ---------------- Live Coastal Lighthouse Canvas ----------------
function drawCoast(c, w, hh, dt) {
  W = w; H = hh;
  t += dt;

  // Keyboard beam control
  if (keys.has('up') || keys.has('left')) beamAngle = clamp(beamAngle - dt * 0.9, -0.35, 1.12);
  if (keys.has('down') || keys.has('right')) beamAngle = clamp(beamAngle + dt * 0.9, -0.35, 1.12);

  const sh = SHIFTS[shiftIdx];
  const { lx, ly } = lanternPos(w, hh);
  const reefs = reefSpots(w, hh);

  // Gentle drain of clockwork & lens clarity while on watch
  clockwork = Math.max(25, clockwork - dt * 1.4);
  lensClarity = Math.max(30, lensClarity - dt * (0.9 + sh.fog * 1.2));
  if (bellWave > 0) bellWave = Math.max(0, bellWave - dt * 0.75);
  if (cocoaSteam > 0) cocoaSteam = Math.max(0, cocoaSteam - dt);

  // Spawn incoming ships up to 3 active at once
  spawnTimer -= dt;
  const activeUnguided = ships.filter((s) => !s.guided).length;
  if (spawnTimer <= 0 && activeUnguided < Math.min(3, sh.ships - guidedThisShift) && guidedThisShift < sh.ships) {
    spawnShip();
    spawnTimer = Math.max(2.2, 4.4 - shiftIdx * 0.16);
  }

  // Update ships & check Fresnel beam hit
  const beamStrength = (clockwork / 100) * (lensClarity / 100);
  const beamHalfSpread = 0.15 + beamStrength * 0.08;
  const beamReach = Math.max(w, hh) * (0.65 + beamStrength * 0.45);

  for (const s of ships) {
    if (s.revealed > 0) s.revealed = Math.max(0, s.revealed - dt);
    if (s.guided) {
      // Sail happily to the warm harbour pier at bottom left!
      const tx = lx + 30, ty = hh * 0.86;
      const dx = tx - s.x, dy = ty - s.y;
      const dist = Math.hypot(dx, dy) || 1;
      s.x += (dx / dist) * 90 * dt;
      s.y += (dy / dist) * 90 * dt;
      if (dist < 24) s.done = true;
      continue;
    }

    s.x += s.vx * dt;
    s.y = clamp(s.y + s.vy * dt, hh * 0.48, hh * 0.88);

    // Check if caught inside the sweeping Fresnel beam
    const dx = s.x - lx;
    const dy = s.y - ly;
    const dist = Math.hypot(dx, dy);
    const ang = Math.atan2(dy, dx);
    const angDiff = Math.abs(ang - beamAngle);
    const inBeam = dx > 0 && dist < beamReach && angDiff < beamHalfSpread;

    if (inBeam) {
      s.lit = Math.min(1, s.lit + dt * 3);
      s.progress += dt * (0.62 + beamStrength * 0.48);
      if (s.progress >= 1) {
        s.guided = true;
        guidedThisShift++;
        rescueLog.unshift({ name: s.vessel.name, kind: s.vessel.kind, shift: sh.name });
        if (rescueLog.length > 60) rescueLog.pop();
        save.set('rescueLog', rescueLog);
        score('lighthouse-keeper', rescueLog.length).catch(() => null);
        sfx('good');
        fx.burst(s.x, s.y - 12, { n: 20, colours: ['#ffe680', '#7cf5a8', '#fff'], shapes: ['star'] });
        toast(`${s.vessel.name} spotted your beacon and is sailing safely into harbour!`);

        if (guidedThisShift >= sh.ships) {
          if (!shiftsDone.includes(sh.num)) {
            shiftsDone.push(sh.num);
            save.set('shiftsDone', shiftsDone);
          }
          sound.win();
          toast(`Shift ${sh.num} (${sh.name}) Complete! Advancing to the next watch!`, 4200);
          setTimeout(() => startShift((shiftIdx + 1) % SHIFTS.length, true), 2400);
        }
        renderTop();
        if (tab === 'log') renderBody();
      }
    } else {
      s.lit = Math.max(0, s.lit - dt * 2);
    }

    // Gentle bounce if getting too close to reef or headland
    for (const rf of reefs) {
      if (Math.hypot(s.x - rf.x, s.y - rf.y) < rf.r + 18) {
        s.x += 54;
        s.y += s.y < rf.y ? -28 : 28;
        sfx('waves');
      }
    }
    if (s.x < lx + 70) {
      s.x = W + 24;
      s.y = rnd(hh * 0.52, hh * 0.84);
      s.progress = Math.max(0, s.progress - 0.3);
    }
  }
  ships = ships.filter((s) => !s.done);

  // --- Draw Sky, Stars & Moon ---
  const sky = c.createLinearGradient(0, 0, 0, hh * 0.46);
  sky.addColorStop(0, sh.skyTop);
  sky.addColorStop(1, sh.skyBot);
  c.fillStyle = sky; c.fillRect(0, 0, w, hh * 0.46);

  for (let i = 0; i < 24; i++) {
    const sx = ((i * 173) % 100) / 100 * w;
    const sy = ((i * 59) % 36) / 100 * hh + 12;
    const al = (0.3 + 0.5 * Math.sin(t * 2 + i)) * (shiftIdx > 1 ? 0.9 : 0.4);
    c.fillStyle = `rgba(255, 245, 200, ${al.toFixed(2)})`;
    c.beginPath(); c.arc(sx, sy, (i % 2) + 1.1, 0, 7); c.fill();
  }
  // Crescent moon
  c.fillStyle = '#fff3c4';
  c.beginPath(); c.arc(w * 0.82, hh * 0.16, 18, 0, 7); c.fill();
  c.fillStyle = sh.skyTop;
  c.beginPath(); c.arc(w * 0.82 + 7, hh * 0.16 - 4, 15, 0, 7); c.fill();

  // --- Draw Ocean & Waves ---
  c.fillStyle = sh.sea;
  c.fillRect(0, hh * 0.45, w, hh * 0.55);
  c.strokeStyle = 'rgba(200, 235, 255, 0.18)';
  c.lineWidth = 2;
  for (let row = 0; row < 7; row++) {
    const wy = hh * 0.5 + row * (hh * 0.075);
    c.beginPath();
    for (let x = 0; x <= w; x += 28) {
      c.lineTo(x, wy + Math.sin(x * 0.03 + t * 2 + row) * 3.5);
    }
    c.stroke();
  }

  // --- Draw Rocky Reefs with foaming surf ---
  for (const rf of reefs) {
    c.fillStyle = 'rgba(225, 245, 255, 0.28)';
    c.beginPath(); c.ellipse(rf.x, rf.y + 6, rf.r + 7 + Math.sin(t * 3 + rf.x) * 3, 12, 0, 0, 7); c.fill();
    c.fillStyle = '#364654'; c.strokeStyle = '#182430'; c.lineWidth = 2;
    c.beginPath();
    c.moveTo(rf.x - rf.r, rf.y + 8);
    c.lineTo(rf.x - rf.r * 0.4, rf.y - 12);
    c.lineTo(rf.x + rf.r * 0.2, rf.y - 6);
    c.lineTo(rf.x + rf.r * 0.65, rf.y - 14);
    c.lineTo(rf.x + rf.r, rf.y + 8);
    c.closePath(); c.fill(); c.stroke();
  }

  // --- Draw Sweeping Fresnel Light Beam! ---
  c.save();
  const beamGrad = c.createRadialGradient(lx, ly, 8, lx, ly, beamReach);
  beamGrad.addColorStop(0, `rgba(255, 240, 150, ${(0.52 + beamStrength * 0.34).toFixed(2)})`);
  beamGrad.addColorStop(0.55, `rgba(255, 230, 130, ${(0.2 + beamStrength * 0.18).toFixed(2)})`);
  beamGrad.addColorStop(1, 'rgba(255, 230, 130, 0)');
  c.fillStyle = beamGrad;
  c.beginPath();
  c.moveTo(lx, ly);
  c.arc(lx, ly, beamReach, beamAngle - beamHalfSpread, beamAngle + beamHalfSpread);
  c.closePath();
  c.fill();
  c.restore();

  // --- Draw Ships ---
  for (const s of ships) {
    // Fog dims unlit/unrevealed ships slightly
    const vis = (s.lit > 0.1 || s.revealed > 0 || s.guided) ? 1 : clamp(1 - sh.fog * 0.72, 0.25, 1);
    c.save();
    c.globalAlpha = vis;
    drawShip(c, s, t);
    c.restore();
  }

  // --- Draw Drifting Coastal Fog Banks ---
  if (sh.fog > 0.1) {
    c.fillStyle = `rgba(215, 232, 245, ${(sh.fog * 0.22).toFixed(2)})`;
    for (let i = 0; i < 4; i++) {
      const fx0 = ((i * 210 + t * 14) % (w + 220)) - 110;
      const fy0 = hh * (0.52 + (i % 3) * 0.13);
      c.beginPath(); c.ellipse(fx0, fy0, 110, 26, 0, 0, 7); c.fill();
    }
  }

  // --- Draw Expanding Brass Fog Bell Ring ---
  if (bellWave > 0) {
    c.save();
    c.strokeStyle = `rgba(255, 236, 150, ${bellWave.toFixed(2)})`;
    c.lineWidth = 4;
    c.beginPath();
    c.arc(lx, ly + 18, (1 - bellWave) * w * 0.9 + 24, -0.5, 1.3);
    c.stroke();
    c.restore();
  }

  // --- Draw Headland Cliff, Striped Lighthouse & Warm Keeper's Cottage ---
  c.fillStyle = '#33454f';
  c.beginPath();
  c.moveTo(0, hh * 0.62);
  c.lineTo(lx + 46, hh * 0.66);
  c.lineTo(lx + 72, hh * 0.9);
  c.lineTo(0, hh);
  c.closePath(); c.fill();

  // Cosy harbour pier & glowing lantern post
  c.fillStyle = '#734b2a';
  c.fillRect(lx + 24, hh * 0.85, 62, 10);
  c.fillStyle = '#ffe585';
  c.beginPath(); c.arc(lx + 78, hh * 0.81, 6, 0, 7); c.fill();

  // Keeper's cottage beside tower
  c.fillStyle = '#e8dfd1'; c.strokeStyle = '#243442'; c.lineWidth = 2;
  c.fillRect(lx - 66, hh * 0.56, 46, 36); c.strokeRect(lx - 66, hh * 0.56, 46, 36);
  c.fillStyle = '#b54135';
  c.beginPath(); c.moveTo(lx - 72, hh * 0.56); c.lineTo(lx - 43, hh * 0.49); c.lineTo(lx - 14, hh * 0.56); c.closePath(); c.fill();
  c.fillStyle = cocoaSteam > 0 ? '#ffd269' : '#ffe9a8';
  c.fillRect(lx - 54, hh * 0.6, 18, 16);

  // Red-and-white striped Lighthouse Tower
  const baseY = hh * 0.68;
  c.fillStyle = '#fff8ee'; c.strokeStyle = '#182b3d'; c.lineWidth = 2.4;
  c.beginPath();
  c.moveTo(lx - 24, baseY); c.lineTo(lx - 14, ly + 16); c.lineTo(lx + 14, ly + 16); c.lineTo(lx + 24, baseY); c.closePath();
  c.fill(); c.stroke();
  // Red stripes
  c.fillStyle = '#d9483b';
  c.fillRect(lx - 17, ly + 36, 34, 22);
  c.fillRect(lx - 21, ly + 78, 42, 24);
  // Brass gallery & Fresnel lantern room
  c.fillStyle = '#25384a';
  c.fillRect(lx - 20, ly + 12, 40, 7);
  c.fillStyle = '#ffe680';
  c.fillRect(lx - 13, ly - 10, 26, 22); c.strokeRect(lx - 13, ly - 10, 26, 22);
  // Roof dome
  c.fillStyle = '#d9483b';
  c.beginPath(); c.moveTo(lx - 18, ly - 10); c.lineTo(lx, ly - 26); c.lineTo(lx + 18, ly - 10); c.closePath(); c.fill(); c.stroke();

  fx.draw(c, dt);
}

const S = stage(stageEl, drawCoast);
const pt = (e) => { const r = S.canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
S.canvas.addEventListener('pointerdown', (e) => {
  draggingBeam = true;
  aimBeamAt(...pt(e));
  S.canvas.setPointerCapture(e.pointerId);
});
S.canvas.addEventListener('pointermove', (e) => {
  if (draggingBeam) aimBeamAt(...pt(e));
});
for (const ev of ['pointerup', 'pointercancel']) {
  S.canvas.addEventListener(ev, () => { draggingBeam = false; });
}

renderTabs();
renderHint();
startShift(shiftIdx, true);
