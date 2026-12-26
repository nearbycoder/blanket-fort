import { h, $, ready, stage, drag, button, save, sound, score, toast, keep, open as openMade, api, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { MODELS, PAPER_COLORS, PATTERNS, STICKERS, ARENAS, getModel, effectiveStats, drawPlaneTop, drawPlaneSide } from './planes.js';

await ready;

let cfg = {
  model: 'classic-dart',
  elevator: 0,
  clips: 0,
  dihedral: 1,
  color: 'white',
  pattern: 'stripes',
  sticker: 'star',
  arena: 'hallway',
  ...(await save.get('plane', {})),
};
let bests = await save.get('bests', {});
let wbTab = 'models'; // models | tune | paint | arena | fold
let mode = 'workbench'; // workbench | flight

// Open saved paper plane from Backpack if requested via #open/<id>
const openMatch = /^#open\/(.+)$/.exec(location.hash);
if (openMatch) {
  try {
    const made = await api('made/' + openMatch[1]);
    if (made?.data?.model) cfg = { ...cfg, ...made.data };
  } catch { /* ignore */ }
}

const fx = sparks();
const root = h('div', { class: 'hangar-root' });
$('#main').append(root);

// ---------- Live Flight State
const PX_PER_M = 28;
let flight = null;
let pull = null;
let camX = 0;
let camY = 0;
let t = 0;
let S = null;
let reportEl = null;

function getArena() {
  return ARENAS.find((a) => a.id === cfg.arena) ?? ARENAS[0];
}

function resetFlight() {
  const arena = getArena();
  flight = {
    state: 'ready', // ready | flying | landed
    x: 110, y: 120,
    vx: 0, vy: 0,
    angle: 0.14,
    angVel: 0,
    cumTurn: 0,
    loops: 0,
    ringsHit: 0,
    maxDist: 0,
    trail: [],
    rings: arena.rings.map(([rx, ry], i) => ({ x: rx, y: ry, r: 44, hit: false, i })),
    time: 0,
  };
  pull = null;
  camX = 0;
  camY = 0;
  hideReport();
  updateFlightHud();
}

function launchPlane(power, angle) {
  if (!flight || flight.state !== 'ready') return;
  const m = getModel(cfg.model);
  const speed = clamp(power, 260, 740) * (0.85 + m.speed * 0.025 + (cfg.clips ?? 0) * 0.04);
  flight.vx = Math.cos(angle) * speed;
  flight.vy = Math.sin(angle) * speed;
  flight.angle = angle;
  flight.state = 'flying';
  flight.time = 0;
  flight.cumTurn = 0;
  sfx('whoosh', { rate: 1.05 + power / 1600 });
  fx.burst(flight.x, flight.y, { n: 14, colours: ['#fff', '#ffe27a', '#9ad4ff'], speed: 150 });
  updateFlightHud();
}

function stepFlight(dt) {
  if (!flight || flight.state !== 'flying') return;
  const arena = getArena();
  const m = getModel(cfg.model);
  const elev = cfg.elevator ?? 0;
  const clips = cfg.clips ?? 0;
  const dih = cfg.dihedral ?? 1;

  flight.time += dt;

  // Wind & thermals
  let wx = arena.windX;
  let wy = 0;
  for (const [tx, tw, power] of arena.thermals) {
    if (Math.abs(flight.x - tx) < tw * 0.65) {
      wy += power * (1 - Math.abs(flight.x - tx) / (tw * 0.65));
    }
  }

  const rvx = flight.vx - wx;
  const rvy = flight.vy - wy;
  const speed = Math.hypot(rvx, rvy) || 1;
  const velAng = Math.atan2(rvy, rvx);

  // Angle of attack & natural weathercock alignment
  let aoa = flight.angle - velAng;
  while (aoa > Math.PI) aoa -= Math.PI * 2;
  while (aoa < -Math.PI) aoa += Math.PI * 2;

  // Elevator trim creates gentle upward pitch torque; nose clips counteract it
  const trimTorque = (elev * 0.82 - clips * 0.38) * m.pitchRate * clamp(speed / 340, 0.2, 1.5);
  const restoreTorque = -aoa * (4.6 + dih * 0.65 + clips * 0.7);
  flight.angVel += (trimTorque + restoreTorque - flight.angVel * (3.2 + Math.max(0, dih) * 0.4)) * dt;
  const dAng = flight.angVel * dt;
  flight.angle += dAng;

  // Detect complete 360-degree loops!
  flight.cumTurn += dAng;
  if (Math.abs(flight.cumTurn) >= Math.PI * 1.9) {
    flight.loops++;
    flight.cumTurn = 0;
    sfx('sparkle');
    sound.chime(flight.loops + 2);
    fx.burst(flight.x, flight.y, { n: 22, colours: ['#ffe27a', '#ff6b57', '#fff'] });
    fx.words(flight.x, flight.y + 42, 'Loop-the-Loop!', '#ffe27a', 20);
  }

  // Aerodynamic lift & drag
  const liftMag = speed * speed * m.liftCoef * (0.42 + Math.sin(aoa + 0.16 + elev * 0.045) * 1.1);
  const dragMag = speed * speed * (m.drag + Math.abs(aoa) * 0.014) * 0.045;

  const lx = -Math.sin(velAng) * liftMag;
  const ly = Math.cos(velAng) * liftMag;
  const dx = -Math.cos(velAng) * dragMag;
  const dy = -Math.sin(velAng) * dragMag;
  const gravity = 250 + clips * 22;

  flight.vx += (lx + dx) * dt;
  flight.vy += (ly + dy - gravity) * dt;

  // Gentle ceiling cushion
  if (flight.y > arena.ceiling) {
    flight.y = arena.ceiling;
    if (flight.vy > 0) flight.vy *= -0.25;
  }

  flight.x += flight.vx * dt;
  flight.y += flight.vy * dt;

  // Ring collection
  for (const ring of flight.rings) {
    if (!ring.hit && Math.hypot(flight.x - ring.x, flight.y - ring.y) < ring.r + 16) {
      ring.hit = true;
      flight.ringsHit++;
      sfx('coin');
      sound.chime(ring.i % 6);
      fx.burst(ring.x, ring.y, { n: 20, colours: ['#ffe27a', '#fff6b0', '#ff6b57'] });
      fx.words(ring.x, ring.y + 34, '+25 Ring!', '#ffe27a', 18);
    }
  }

  // Trail breadcrumbs
  if (!calm && (flight.trail.length === 0 || Math.hypot(flight.x - flight.trail.at(-1)[0], flight.y - flight.trail.at(-1)[1]) > 14)) {
    flight.trail.push([flight.x, flight.y]);
    if (flight.trail.length > 90) flight.trail.shift();
  }

  flight.maxDist = Math.max(flight.maxDist, Math.max(0, (flight.x - 110) / PX_PER_M));

  // Landing on floor
  if (flight.y <= 14) {
    flight.y = 14;
    flight.vx *= 0.85;
    flight.vy = 0;
    flight.angle *= 0.8;
    if (Math.abs(flight.vx) < 28 || flight.time > 22) {
      flight.state = 'landed';
      sfx('land');
      finishFlight();
    }
  }
  updateFlightHud();
}

async function finishFlight() {
  const arena = getArena();
  const metres = Math.round(flight.maxDist * 10) / 10;
  const total = Math.round(metres * 10 + flight.ringsHit * 25 + flight.loops * 40);
  const prevBest = bests[arena.id] ?? 0;
  const isNew = total > prevBest;
  if (isNew) {
    bests[arena.id] = total;
    save.set('bests', bests);
  }
  const fam = await score('paper-planes', total).catch(() => null);
  if (isNew || fam?.best || flight.ringsHit >= 3) sound.win();
  else sound.good();

  const medal = metres >= arena.medals[2] ? 'Gold Wings' : metres >= arena.medals[1] ? 'Silver Wings' : metres >= arena.medals[0] ? 'Bronze Wings' : 'Nice Flight!';
  showReport({ metres, rings: flight.ringsHit, totalRings: flight.rings.length, loops: flight.loops, total, medal, isNew: isNew || fam?.best });
}

function hideReport() {
  if (reportEl) { reportEl.remove(); reportEl = null; }
}

function showReport(r) {
  hideReport();
  reportEl = h('div', { class: 'report-card' },
    h('div', { class: 'report-in' },
      h('h2', r.isNew ? `${r.medal} — New Best!` : r.medal),
      h('p', { style: 'margin:0;font-weight:700;opacity:.8' }, `${getModel(cfg.model).name} in ${getArena().name}`),
      h('div', { class: 'report-stats' },
        h('div', { class: 'report-stat' }, h('b', `${r.metres}m`), h('span', 'Distance')),
        h('div', { class: 'report-stat' }, h('b', `${r.rings}/${r.totalRings}`), h('span', 'Gold Rings')),
        h('div', { class: 'report-stat' }, h('b', String(r.loops)), h('span', 'Loops')),
      ),
      h('p', { style: 'margin:0;font-weight:700;font-size:1.1rem' }, `Flight Score: ${r.total}`),
      h('div', { class: 'row', style: 'justify-content:center' },
        button('Throw Again', () => { sfx('tap'); resetFlight(); }, { class: 'btn big' }),
        button('Back to Hangar', () => { sfx('open'); openWorkbench(); }, { class: 'btn soft' }),
      ),
    ),
  );
  root.append(reportEl);
}

// ---------- Canvas Stage (Flight Hall)
const hudTop = h('div', { class: 'hud-top', hidden: true });
const hudPills = h('div', { class: 'pills' });
const flightBar = h('div', { class: 'flight-bar', hidden: true });
const tipEl = h('div', { class: 'tip-bubble' }, 'Drag backward from the plane to aim & throw, or tap Quick Throw!');

hudTop.append(
  hudPills,
  h('div', { class: 'row', style: 'gap:6px' },
    button('Quick Throw', () => {
      if (flight?.state === 'ready') launchPlane(560, 0.24 + (cfg.elevator ?? 0) * 0.04);
      else resetFlight();
    }, { class: 'btn' }),
    button('Reset', () => { sfx('tap'); resetFlight(); }, { class: 'btn soft' }),
    button('Hangar', () => { sfx('open'); openWorkbench(); }, { class: 'btn soft' }),
  ),
);
flightBar.append(tipEl);
root.append(hudTop, flightBar);

function updateFlightHud() {
  if (!flight) return;
  const dist = Math.round(flight.maxDist * 10) / 10;
  hudPills.replaceChildren(
    h('span', { class: 'pill' }, getArena().name),
    h('span', { class: 'pill' }, h('b', `${dist}m`), 'distance'),
    h('span', { class: 'pill gold' }, h('b', `${flight.ringsHit}/${flight.rings.length}`), 'rings'),
    flight.loops > 0 && h('span', { class: 'pill gold' }, h('b', String(flight.loops)), 'loops'),
  );
  tipEl.textContent = flight.state === 'ready'
    ? 'Drag back from the plane to aim & release to throw!'
    : flight.state === 'flying'
      ? `${getModel(cfg.model).name} is soaring!`
      : 'Nice landing! Tap Throw Again or tweak flaps in the Hangar.';
}

function drawArenaScenery(c, arena, w, hh, baseFloorY) {
  // Sky gradient
  const grad = c.createLinearGradient(0, 0, 0, hh);
  grad.addColorStop(0, arena.sky[0]);
  grad.addColorStop(1, arena.sky[1]);
  c.fillStyle = grad;
  c.fillRect(0, 0, w, hh);

  // Parallax backdrop details by arena
  const px = camX * 0.35;
  c.save();
  if (arena.id === 'hallway') {
    for (let i = -1; i < 16; i++) {
      const x = i * 260 - (px % 260);
      c.fillStyle = '#d6b287'; c.fillRect(x + 40, baseFloorY - 260, 120, 260);
      c.fillStyle = '#fff4df'; c.fillRect(x + 54, baseFloorY - 245, 92, 130);
      c.fillStyle = '#8ac8ff'; c.fillRect(x + 62, baseFloorY - 237, 76, 114);
    }
  } else if (arena.id === 'garden') {
    c.fillStyle = '#ffe97a'; c.beginPath(); c.arc(w * 0.82, 85, 36, 0, 7); c.fill();
    for (let i = -1; i < 10; i++) {
      const x = i * 240 - (px % 240);
      c.fillStyle = '#ffffffcc';
      c.beginPath(); c.arc(x + 60, 95 + (i % 2) * 28, 28, 0, 7); c.arc(x + 90, 88 + (i % 2) * 28, 34, 0, 7); c.arc(x + 122, 96 + (i % 2) * 28, 26, 0, 7); c.fill();
      c.fillStyle = '#53a649';
      c.beginPath(); c.arc(x + 120, baseFloorY + 10, 95, Math.PI, 0); c.fill();
    }
  } else if (arena.id === 'library') {
    for (let i = -1; i < 14; i++) {
      const x = i * 220 - (px % 220);
      c.fillStyle = '#573c2e'; c.fillRect(x + 20, baseFloorY - 310, 150, 310);
      const bookCols = ['#ff6b57', '#ffd23a', '#4cd97b', '#5bb4ff', '#d48cff'];
      for (let r = 0; r < 5; r++) {
        c.fillStyle = '#3d281e'; c.fillRect(x + 28, baseFloorY - 295 + r * 58, 134, 10);
        for (let b = 0; b < 7; b++) {
          c.fillStyle = bookCols[(i + r + b + 20) % bookCols.length];
          c.fillRect(x + 32 + b * 18, baseFloorY - 285 + r * 58, 14, 42);
        }
      }
    }
  } else if (arena.id === 'tunnel') {
    c.strokeStyle = '#7ff2ff44'; c.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const y = 70 + i * 52;
      const off = (t * 220 + i * 90) % 240;
      for (let x = -240 + off; x < w + 240; x += 240) {
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + 95, y); c.stroke();
      }
    }
  } else if (arena.id === 'gym') {
    for (let i = -1; i < 12; i++) {
      const x = i * 280 - (px % 280);
      c.fillStyle = '#e2b67c'; c.fillRect(x, baseFloorY - 290, 276, 290);
      c.fillStyle = '#fff5e0'; c.fillRect(x + 40, baseFloorY - 240, 120, 70);
      c.strokeStyle = '#ff6b57'; c.lineWidth = 4; c.strokeRect(x + 70, baseFloorY - 220, 60, 42);
    }
  } else if (arena.id === 'roof') {
    for (let i = 0; i < 40; i++) {
      c.fillStyle = '#ffffffaa';
      c.beginPath(); c.arc((i * 97) % w, (i * 53) % (hh * 0.45), 1.5 + (i % 2), 0, 7); c.fill();
    }
    for (let i = -1; i < 12; i++) {
      const x = i * 230 - (px % 230);
      c.fillStyle = '#3b335c'; c.fillRect(x + 10, baseFloorY - 160, 190, 160);
      c.fillStyle = '#ffe184'; c.fillRect(x + 45, baseFloorY - 120, 34, 42); c.fillRect(x + 115, baseFloorY - 120, 34, 42);
    }
  }
  c.restore();
}

function drawStage(c, w, hh, dt) {
  t += dt;
  if (mode !== 'flight' || !flight) return;
  stepFlight(dt);

  const arena = getArena();
  const baseFloorY = hh - 88;
  const targetCamX = Math.max(0, flight.x - w * 0.32);
  const targetCamY = Math.max(0, flight.y - (hh * 0.52));
  camX += (targetCamX - camX) * (1 - Math.exp(-dt * 6));
  camY += (targetCamY - camY) * (1 - Math.exp(-dt * 5));

  drawArenaScenery(c, arena, w, hh, baseFloorY);

  // World transform: world Y goes UP from 0 (floor)
  const wxToSx = (x) => x - camX;
  const wyToSy = (y) => baseFloorY - (y - camY);

  // Thermals / updraft columns
  for (const [tx, tw] of arena.thermals) {
    const sx = wxToSx(tx);
    if (sx < -tw || sx > w + tw) continue;
    const g = c.createLinearGradient(sx, wyToSy(0), sx, wyToSy(460));
    g.addColorStop(0, '#ffffff38'); g.addColorStop(1, '#ffffff00');
    c.fillStyle = g;
    c.fillRect(sx - tw * 0.5, wyToSy(460), tw, 460);
    c.strokeStyle = '#ffffff88'; c.lineWidth = 2.5;
    for (let k = -1; k <= 1; k++) {
      const prog = ((t * 0.9 + k * 0.33) % 1 + 1) % 1;
      const sy = wyToSy(prog * 400);
      c.beginPath();
      c.moveTo(sx + k * tw * 0.24, sy);
      c.lineTo(sx + k * tw * 0.24 + Math.sin(t * 5 + k) * 6, sy - 42);
      c.stroke();
    }
  }

  // Floor & metre markers
  c.fillStyle = arena.floor;
  c.fillRect(0, wyToSy(0), w, hh - wyToSy(0) + 120);
  c.fillStyle = '#ffffff38';
  c.fillRect(0, wyToSy(0), w, 6);

  const startM = Math.max(0, Math.floor((camX - 110) / (PX_PER_M * 10)) * 10);
  c.fillStyle = '#ffffffdd'; c.font = '700 13px system-ui,sans-serif'; c.textAlign = 'center';
  for (let m = startM; m <= startM + 140; m += 10) {
    const sx = wxToSx(110 + m * PX_PER_M);
    if (sx < -30 || sx > w + 30) continue;
    c.fillRect(sx - 1.5, wyToSy(0), 3, 14);
    c.fillText(`${m}m`, sx, wyToSy(0) + 30);
  }

  // Launch stand
  const lx = wxToSx(110), ly = wyToSy(0);
  if (lx > -80 && lx < w + 80) {
    c.fillStyle = '#ff6b57'; c.fillRect(lx - 18, ly - 10, 36, 10);
  }

  // Golden Rings
  for (const ring of flight.rings) {
    const sx = wxToSx(ring.x), sy = wyToSy(ring.y);
    if (sx < -80 || sx > w + 80) continue;
    c.save(); c.translate(sx, sy);
    const pulse = ring.hit ? 1 : 1 + Math.sin(t * 4 + ring.i) * 0.05;
    c.scale(pulse, pulse);
    c.strokeStyle = ring.hit ? '#ffffff44' : '#d68a00';
    c.lineWidth = 10;
    c.beginPath(); c.ellipse(0, 0, ring.r * 0.55, ring.r, 0, 0, 7); c.stroke();
    c.strokeStyle = ring.hit ? '#ffffff55' : '#ffe259';
    c.lineWidth = 5;
    c.beginPath(); c.ellipse(0, 0, ring.r * 0.55, ring.r, 0, 0, 7); c.stroke();
    c.restore();
  }

  // Flight trail
  if (flight.trail.length > 1) {
    c.strokeStyle = '#ffffff99'; c.lineWidth = 3; c.setLineDash([7, 7]);
    c.beginPath();
    flight.trail.forEach(([tx, ty], i) => {
      const sx = wxToSx(tx), sy = wyToSy(ty);
      if (i === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
    });
    c.stroke(); c.setLineDash([]);
  }

  // Aim trajectory preview when dragging
  const px = wxToSx(flight.x), py = wyToSy(flight.y);
  if (pull && flight.state === 'ready') {
    const dx = pull.startX - pull.x;
    const dy = pull.startY - pull.y;
    const power = clamp(Math.hypot(dx, dy) * 3.8, 260, 740);
    const ang = clamp(Math.atan2(-dy, dx), -0.35, 1.05);
    c.strokeStyle = '#ffe27a'; c.lineWidth = 4; c.setLineDash([8, 6]);
    c.beginPath();
    for (let i = 1; i <= 12; i++) {
      const tt = i * 0.06;
      const sx = px + Math.cos(ang) * power * tt * 0.72;
      const sy = py - (Math.sin(ang) * power * tt * 0.72 - 125 * tt * tt);
      if (i === 1) c.moveTo(sx, sy); else c.lineTo(sx, sy);
    }
    c.stroke(); c.setLineDash([]);
    // Power ring
    c.strokeStyle = '#ffffffcc'; c.lineWidth = 3;
    c.beginPath(); c.arc(px, py, 24 + (power / 740) * 26, 0, 7); c.stroke();
    flight.angle = ang;
  }

  // Draw the paper plane!
  c.save();
  c.translate(px, py);
  c.rotate(-flight.angle);
  drawPlaneSide(c, cfg, 30);
  c.restore();

  // Sparks in world space
  c.save();
  c.translate(-camX, baseFloorY + camY);
  c.scale(1, -1);
  // Draw sparks directly in screen space via offset helper
  c.restore();
  c.save();
  c.translate(-camX, 0);
  // Flip sparks so they match screen space cleanly
  c.restore();
  // Render fx in screen coordinates by projecting sparks: simpler, keep fx in world-converted wrapper
  c.save();
  c.translate(-camX, baseFloorY + camY);
  c.scale(1, -1);
  fx.draw(c, dt);
  c.restore();
}

S = stage(root, drawStage);

drag(S.canvas, {
  down(x, y) {
    if (mode !== 'flight' || !flight || flight.state !== 'ready') return false;
    pull = { startX: x, startY: y, x, y };
    sfx('tick');
  },
  move(x, y) {
    if (!pull) return;
    pull.x = x; pull.y = y;
  },
  up(x, y) {
    if (!pull) return;
    const dx = pull.startX - x;
    const dy = pull.startY - y;
    const dist = Math.hypot(dx, dy);
    pull = null;
    if (dist < 18) {
      // Quick tap launches gently forward
      launchPlane(520, 0.22 + (cfg.elevator ?? 0) * 0.04);
      return;
    }
    // Support both slingshot (drag left) and forward swipe (drag right)
    const dirX = dx >= 0 ? dx : -dx;
    const dirY = dx >= 0 ? -dy : dy;
    const ang = clamp(Math.atan2(dirY, Math.max(20, dirX)), -0.25, 1.05);
    const power = clamp(dist * 3.8, 260, 740);
    launchPlane(power, ang);
  },
});

window.addEventListener('keydown', (e) => {
  if (mode !== 'flight') return;
  if (e.code === 'Space') {
    e.preventDefault();
    if (flight?.state === 'ready') launchPlane(580, 0.24 + (cfg.elevator ?? 0) * 0.04);
    else resetFlight();
  }
});

// ---------- Hangar Workbench UI
const wbPanel = h('div', { class: 'mode-panel' });
root.append(wbPanel);

let previewCanvas = null;
let previewCtx = null;

function paintPreview() {
  if (!previewCanvas || !previewCtx) return;
  const w = previewCanvas.width = 460;
  const hh = previewCanvas.height = 240;
  const c = previewCtx;
  c.clearRect(0, 0, w, hh);

  // Blueprint grid
  c.strokeStyle = '#3b8de624'; c.lineWidth = 1;
  for (let x = 20; x < w; x += 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, hh); c.stroke(); }
  for (let y = 20; y < hh; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }

  // Top-down big view on left
  c.save();
  c.translate(155, 120);
  c.rotate(-0.12);
  drawPlaneTop(c, cfg, 92);
  c.restore();

  // Side profile on right
  c.save();
  c.translate(362, 128);
  drawPlaneSide(c, cfg, 62);
  c.restore();

  c.fillStyle = '#1d2f54aa'; c.font = '700 13px system-ui,sans-serif'; c.textAlign = 'center';
  c.fillText('TOP VIEW', 155, 224);
  c.fillText('SIDE PROFILE', 362, 224);
}

function makeThumb() {
  const cv = Object.assign(document.createElement('canvas'), { width: 220, height: 150 });
  const c = cv.getContext('2d');
  c.fillStyle = '#6ec0ff'; c.fillRect(0, 0, 220, 150);
  c.save(); c.translate(110, 75); c.rotate(-0.2); drawPlaneTop(c, cfg, 70); c.restore();
  return cv.toDataURL('image/webp', 0.85);
}

function persistPlane() {
  save.set('plane', cfg);
}

function openFlight() {
  mode = 'flight';
  wbPanel.hidden = true;
  hudTop.hidden = false;
  flightBar.hidden = false;
  persistPlane();
  resetFlight();
  sfx('swoosh-in');
}

function openWorkbench() {
  mode = 'workbench';
  hideReport();
  wbPanel.hidden = false;
  hudTop.hidden = true;
  flightBar.hidden = true;
  renderWorkbench();
}

function miniModelCanvas(m) {
  const cv = Object.assign(document.createElement('canvas'), { width: 140, height: 86 });
  const c = cv.getContext('2d');
  c.save(); c.translate(70, 43);
  drawPlaneTop(c, { ...cfg, model: m.id }, 46);
  c.restore();
  return cv;
}

function renderWorkbench() {
  const m = getModel(cfg.model);
  const st = effectiveStats(cfg);
  const arena = getArena();
  previewCanvas = h('canvas');
  previewCtx = previewCanvas.getContext('2d');

  const statRow = (label, val) => h('div', { class: 'stat-row' },
    h('span', label),
    h('div', { class: 'bar-track' }, h('div', { class: 'bar-fill', style: `width:${Math.round(val * 10)}%` })),
    h('span', String(Math.round(val))),
  );

  let tabBody;
  if (wbTab === 'models') {
    tabBody = h('div', { class: 'model-grid' },
      ...MODELS.map((mod) => h('button', {
        type: 'button', class: 'model-btn', 'aria-pressed': String(cfg.model === mod.id),
        onclick: () => { cfg.model = mod.id; sfx('page'); persistPlane(); renderWorkbench(); },
      }, miniModelCanvas(mod), h('span', mod.name), h('small', mod.tag))),
    );
  } else if (wbTab === 'tune') {
    const elevLbl = cfg.elevator > 0 ? `Up +${cfg.elevator} (Loopy)` : cfg.elevator < 0 ? `Down ${cfg.elevator} (Fast Dive)` : 'Flat (Balanced)';
    const dihLbl = cfg.dihedral > 1 ? `High V (+${cfg.dihedral})` : cfg.dihedral < 0 ? `Droop (${cfg.dihedral})` : `Gentle (${cfg.dihedral})`;
    tabBody = h('div', { class: 'tune-grid' },
      h('div', { class: 'tune-row' },
        h('header', h('span', 'Elevator Flaps'), h('span', elevLbl)),
        h('input', {
          type: 'range', min: -3, max: 3, step: 1, value: cfg.elevator,
          oninput: (e) => { cfg.elevator = +e.target.value; sfx('tick'); persistPlane(); renderWorkbench(); },
        }),
        h('small', 'Bend back flaps UP to climb & loop, or DOWN for a speedy glide.'),
      ),
      h('div', { class: 'tune-row' },
        h('header', h('span', 'Nose Paperclips'), h('span', `${cfg.clips} clip${cfg.clips === 1 ? '' : 's'}`)),
        h('div', { class: 'chip-row' },
          ...[0, 1, 2].map((n) => h('button', {
            type: 'button', class: 'chip', 'aria-pressed': String(cfg.clips === n),
            onclick: () => { cfg.clips = n; sfx('click-switch'); persistPlane(); renderWorkbench(); },
          }, n === 0 ? 'No Clip' : n === 1 ? '1 Paperclip' : '2 Paperclips')),
        ),
        h('small', 'Extra nose weight keeps darts flying straight and stops stalling.'),
      ),
      h('div', { class: 'tune-row' },
        h('header', h('span', 'Wing Dihedral (V-Angle)'), h('span', dihLbl)),
        h('input', {
          type: 'range', min: -2, max: 3, step: 1, value: cfg.dihedral,
          oninput: (e) => { cfg.dihedral = +e.target.value; sfx('tick'); persistPlane(); renderWorkbench(); },
        }),
        h('small', 'A gentle upward V-shape keeps your plane steady in gusts.'),
      ),
    );
  } else if (wbTab === 'paint') {
    tabBody = h('div', { class: 'tune-grid' },
      h('div', { class: 'tune-row' },
        h('header', h('span', 'Paper Colour')),
        h('div', { class: 'swatches' },
          ...PAPER_COLORS.map((col) => h('button', {
            type: 'button', class: 'swatch', style: `--c:${col.hex}`, title: col.name, 'aria-label': col.name,
            'aria-pressed': String(cfg.color === col.id),
            onclick: () => { cfg.color = col.id; sfx('pop'); persistPlane(); renderWorkbench(); },
          })),
        ),
      ),
      h('div', { class: 'tune-row' },
        h('header', h('span', 'Wing Livery')),
        h('div', { class: 'chip-row' },
          ...PATTERNS.map((p) => h('button', {
            type: 'button', class: 'chip', 'aria-pressed': String(cfg.pattern === p.id),
            onclick: () => { cfg.pattern = p.id; sfx('brush'); persistPlane(); renderWorkbench(); },
          }, p.name)),
        ),
      ),
      h('div', { class: 'tune-row' },
        h('header', h('span', 'Wing Stickers')),
        h('div', { class: 'chip-row' },
          ...STICKERS.map((stItem) => h('button', {
            type: 'button', class: 'chip', 'aria-pressed': String(cfg.sticker === stItem.id),
            onclick: () => { cfg.sticker = stItem.id; sfx('stamp'); persistPlane(); renderWorkbench(); },
          }, stItem.name)),
        ),
      ),
    );
  } else if (wbTab === 'arena') {
    tabBody = h('div', { class: 'arena-grid' },
      ...ARENAS.map((a) => h('button', {
        type: 'button', class: 'arena-btn', 'aria-pressed': String(cfg.arena === a.id),
        onclick: () => { cfg.arena = a.id; sfx('tap'); persistPlane(); renderWorkbench(); },
      },
        h('b', a.name),
        h('small', a.blurb),
        bests[a.id] ? h('small', { style: 'color:#ff6b57;font-weight:700' }, `Best: ${bests[a.id]} pts`) : null,
      )),
    );
  } else {
    tabBody = h('div', { class: 'tune-row' },
      h('header', h('span', `How to fold a real ${m.name}`)),
      h('ol', { class: 'fold-steps' }, ...m.folds.map((step) => h('li', step))),
      h('small', 'Try folding this with real A4 paper at home too!'),
    );
  }

  wbPanel.replaceChildren(
    h('div', { class: 'workbench' },
      h('div', { class: 'wb-head' },
        h('h1', 'Paper Aeroplane Hangar'),
        h('div', { class: 'row', style: 'gap:8px' },
          button('Save Plane', async () => {
            try {
              await keep('paperplane', { data: { ...cfg }, thumb: makeThumb(), title: m.name });
              sound.good();
              toast(`${m.name} tucked into your backpack!`);
            } catch (e) { toast(e.message ?? 'Could not save right now.'); }
          }, { class: 'btn soft' }),
          button('Open Saved', async () => {
            try {
              const picked = await openMade('paperplane');
              if (picked?.data?.model) { cfg = { ...cfg, ...picked.data }; persistPlane(); renderWorkbench(); sfx('open'); }
            } catch { /* cancelled */ }
          }, { class: 'btn soft' }),
          button(`Fly in ${arena.name}!`, openFlight, { class: 'btn big' }),
        ),
      ),
      h('div', { class: 'card' },
        h('div', { class: 'preview-box' }, previewCanvas),
        h('div', { style: 'display:flex;justify-content:space-between;align-items:baseline;gap:8px' },
          h('strong', { style: 'font-size:1.15rem' }, m.name),
          h('span', { style: 'font-size:.86rem;opacity:.75;font-weight:700' }, m.tag),
        ),
        h('div', { class: 'stat-bars' },
          statRow('Speed', st.speed),
          statRow('Lift', st.lift),
          statRow('Stability', st.stability),
          statRow('Loops', st.loopiness),
        ),
        button(`Launch into ${arena.name}`, openFlight, { class: 'btn big', style: 'width:100%' }),
      ),
      h('div', { class: 'card' },
        h('div', { class: 'tabs' },
          ...[
            ['models', '12 Models'],
            ['tune', 'Flaps & Clips'],
            ['paint', 'Paint & Stickers'],
            ['arena', '6 Flight Halls'],
            ['fold', 'Fold Guide'],
          ].map(([id, lbl]) => h('button', {
            type: 'button', class: 'tab', 'aria-pressed': String(wbTab === id),
            onclick: () => { wbTab = id; sfx('tap'); renderWorkbench(); },
          }, lbl)),
        ),
        tabBody,
      ),
    ),
  );
  paintPreview();
}

renderWorkbench();
