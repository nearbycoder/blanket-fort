import { h, $, ready, stage, button, save, sound, toast, sayButton, clamp, keep, rnd } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import {
  MAX_ALT, LAYERS, READINGS, layerFor, tempAt, pressureAt, windAt, balloonDiameter,
} from './atmosphere.js';

await ready;

// Declare all state & timers upfront (avoid TDZ)
const WORLD_W = 640;
const WORLD_H = 430;
const collected = new Set(await save.get('readings', []));
const fx = sparks();

const state = {
  phase: 'ready', // 'ready' | 'ascending' | 'hover' | 'descending' | 'landed'
  alt: 0, // km
  maxReached: 0,
  speedMult: 1, // 1, 3, 8
  heliumFill: 1.0, // 0.6..1.2 -> burst ceiling 38..120 km
  burstAlt: 120,
  balloonPopped: false,
  venting: false,
  lastFact: 'Fill the balloon with helium and press Launch to climb through all 5 layers of Earth’s atmosphere!',
};

let animT = 0;
let swayX = 0;
let stars = Array.from({ length: 75 }, () => ({ x: rnd(0, WORLD_W), y: rnd(0, WORLD_H), r: rnd(0.8, 2.2), tw: rnd(0, 6) }));
let meteors = [];
let clouds = Array.from({ length: 14 }, (_, i) => ({ x: (i * 97) % (WORLD_W + 120) - 60, y: rnd(45, 360), s: rnd(0.7, 1.4), spd: rnd(14, 34) }));
let stageObj = null;
let uiSyncTimer = 0;

function computeBurstAlt(fill) {
  return Math.round(clamp(40 + (fill - 0.5) * 115, 42, MAX_ALT));
}
state.burstAlt = computeBurstAlt(state.heliumFill);

function nearbyReading() {
  for (const r of READINGS) {
    if (collected.has(r.id)) continue;
    if (r.needDescent && state.phase !== 'descending' && state.phase !== 'landed') continue;
    if (!r.needDescent && state.phase === 'ready') continue;
    if (Math.abs(state.alt - r.alt) <= r.tol) return r;
  }
  return null;
}

function captureReading(r) {
  if (!r || collected.has(r.id)) return;
  collected.add(r.id);
  save.set('readings', [...collected]);
  state.lastFact = `${r.icon} ${r.name}: ${r.fact}`;
  fx.burst(320, 200, { n: 28, colours: ['#fde047', '#38bdf8', '#4ade80', '#c084fc'] });
  if (collected.size === READINGS.length) {
    sound.win();
    toast('All 16 atmospheric readings collected! Chief Sky Scientist!', 5000);
  } else {
    sfx('level-up');
    toast(`Logged: ${r.name} (${state.alt.toFixed(1)} km)!`, 2800);
  }
  renderAll();
}

function launchBalloon() {
  state.phase = 'ascending';
  state.alt = 0.05;
  state.maxReached = 0.05;
  state.balloonPopped = false;
  state.venting = false;
  state.burstAlt = computeBurstAlt(state.heliumFill);
  state.lastFact = 'Liftoff! Watch air pressure drop and the balloon expand as you climb into the Troposphere!';
  sfx('rocket');
  fx.burst(320, 340, { n: 22, colours: ['#fde047', '#fff', '#38bdf8'] });
  renderAll();
}

function triggerParachute(autoPop = false) {
  if (state.phase !== 'ascending' && state.phase !== 'hover') return;
  state.phase = 'descending';
  state.balloonPopped = true;
  state.venting = false;
  sfx(autoPop ? 'pop' : 'whoosh');
  fx.burst(320, 145, { n: 26, colours: ['#f8fafc', '#f97316', '#fde047'] });
  state.lastFact = autoPop
    ? `POP at ${state.alt.toFixed(1)} km! The stretched latex burst and your orange parachute unfurled for a gentle descent!`
    : `Parachute deployed at ${state.alt.toFixed(1)} km! Gliding smoothly back down toward the meadow.`;
  toast(autoPop ? `Balloon burst at ${state.alt.toFixed(1)} km — Parachute open!` : 'Parachute deployed!', 3000);
  renderAll();
}

function resetFlight() {
  state.phase = 'ready';
  state.alt = 0;
  state.balloonPopped = false;
  state.venting = false;
  sfx('undo');
  renderAll();
}

function jumpToLayer(layer) {
  state.alt = layer.min + 1.2;
  state.maxReached = Math.max(state.maxReached, state.alt);
  state.phase = 'hover';
  state.balloonPopped = false;
  state.lastFact = `${layer.name} (${layer.min}–${layer.max} km): ${layer.blurb}`;
  sfx('swoosh-in');
  renderAll();
}

function makeFlightLogThumb() {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = 320;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 320);
  g.addColorStop(0, '#050b24');
  g.addColorStop(0.55, '#1949a8');
  g.addColorStop(1, '#7cc8ff');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 480, 320);

  // Header
  ctx.fillStyle = '#fff';
  ctx.font = '700 20px sans-serif';
  ctx.fillText('SKY BALLOON FLIGHT LOG', 24, 38);
  ctx.fillStyle = '#fde047';
  ctx.font = '700 13px sans-serif';
  ctx.fillText(`Peak: ${state.maxReached.toFixed(1)} km  •  Readings: ${collected.size} / ${READINGS.length}`, 24, 62);

  // Draw temperature profile graph
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.roundRect(24, 82, 220, 210, 12);
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let km = 0; km <= MAX_ALT; km += 2) {
    const t = tempAt(km);
    const gx = 36 + ((t + 100) / 290) * 194;
    const gy = 278 - (km / MAX_ALT) * 184;
    if (km === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
  }
  ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 12px sans-serif';
  LAYERS.forEach((l, i) => {
    ctx.fillText(`${l.name} (${l.min}–${l.max} km)`, 262, 268 - i * 42);
  });
  return c.toDataURL('image/png', 0.9);
}

async function keepLog() {
  await keep('balloonlog', {
    title: `Balloon Flight (${state.maxReached.toFixed(0)} km Peak)`,
    thumb: makeFlightLogThumb(),
    data: {
      peakAlt: Number(state.maxReached.toFixed(1)),
      readings: [...collected],
      lastAlt: Number(state.alt.toFixed(1)),
    },
  });
}

// ---------- UI skeleton
const topBar = h('div', { class: 'wb-top' });
const layerBar = h('div', { class: 'wb-layers' });
const stageBox = h('div', { class: 'wb-stage' });
const panelBox = h('div', { class: 'wb-panel' });
const logBox = h('div', { class: 'wb-log' });
const tipBox = h('div', { class: 'wb-tip' });

// Live gauge value spans (updated smoothly without rebuilding DOM every frame)
const altVal = h('strong', '0.0 km');
const tempVal = h('strong', '+20 °C');
const presVal = h('strong', '1013 hPa');
const windVal = h('strong', '14 km/h');
const sizeVal = h('strong', '2.2 m');
const layerVal = h('strong', 'Troposphere');
const captureWrap = h('div', { class: 'wb-capture idle' });

$('#main').append(
  h('div', { class: 'wrap' },
    topBar,
    layerBar,
    h('div', { class: 'wb-grid' },
      h('div', { class: 'wb-stage-card' }, stageBox),
      panelBox,
    ),
    tipBox,
    h('h3', { style: 'margin:18px 0 8px' }, '📡 Atmospheric Readings Notebook (16 Discoveries)'),
    logBox,
  ),
);

function renderTop() {
  topBar.replaceChildren(
    h('div',
      h('h1', 'Sky Balloon Lab'),
      h('p', { style: 'margin:2px 0 0;color:#39537d' }, 'Launch from 0 km to 120 km! Watch temperature, pressure, auroras & meteors change live.'),
    ),
    h('span', { class: 'wb-badge' }, `📡 ${collected.size} / ${READINGS.length} Readings`),
  );
}

function renderLayers() {
  const cur = layerFor(state.alt);
  layerBar.replaceChildren(
    LAYERS.map((l) => h('button', {
      type: 'button',
      class: `wb-layer${cur.id === l.id ? ' now' : ''}`,
      onclick: () => jumpToLayer(l),
    }, l.name, h('small', `${l.min}–${l.max} km`))),
  );
}

function updateLiveGauges() {
  const t = tempAt(state.alt);
  const p = pressureAt(state.alt);
  const w = windAt(state.alt);
  const d = state.balloonPopped ? 0 : balloonDiameter(state.alt, state.heliumFill);
  const cur = layerFor(state.alt);

  altVal.textContent = `${state.alt.toFixed(1)} km`;
  tempVal.textContent = `${t >= 0 ? '+' : ''}${Math.round(t)} °C`;
  presVal.textContent = p >= 10 ? `${Math.round(p)} hPa` : p >= 0.1 ? `${p.toFixed(2)} hPa` : `${p.toFixed(4)} hPa`;
  windVal.textContent = `${Math.round(w)} km/h`;
  sizeVal.textContent = state.balloonPopped ? 'Parachute 🪂' : `${d.toFixed(1)} m wide`;
  layerVal.textContent = cur.name;

  // Nearby reading banner
  const near = nearbyReading();
  if (near) {
    captureWrap.className = 'wb-capture';
    captureWrap.replaceChildren(
      h('strong', `✨ Signal Detected: ${near.icon} ${near.name}!`),
      button(`📡 Capture Reading (${state.alt.toFixed(1)} km)`, () => captureReading(near)),
    );
  } else {
    captureWrap.className = 'wb-capture idle';
    const nextR = READINGS.find((r) => !collected.has(r.id) && !r.needDescent && r.alt > state.alt)
      || READINGS.find((r) => !collected.has(r.id));
    captureWrap.replaceChildren(
      h('small', { style: 'color:#46608c;font-weight:700' },
        nextR
          ? `Next unlogged discovery: ${nextR.icon} ${nextR.name} around ${nextR.alt} km${nextR.needDescent ? ' (on parachute return)' : ''}`
          : '🌟 Every atmospheric reading captured!'),
    );
  }
}

function renderPanel() {
  const fillLbl = h('span', `Peak ~${state.burstAlt} km`);
  panelBox.replaceChildren(
    h('h2', state.phase === 'ready' ? 'Launchpad Control' : state.phase === 'descending' ? 'Parachute Return' : 'Live Telemetry'),
    h('div', { class: 'wb-gauges' },
      h('div', { class: 'wb-gauge' }, h('small', 'Altitude'), altVal),
      h('div', { class: 'wb-gauge' }, h('small', 'Sky Layer'), layerVal),
      h('div', { class: 'wb-gauge' }, h('small', 'Temperature'), tempVal),
      h('div', { class: 'wb-gauge' }, h('small', 'Air Pressure'), presVal),
      h('div', { class: 'wb-gauge' }, h('small', 'Wind Shear'), windVal),
      h('div', { class: 'wb-gauge' }, h('small', 'Balloon Size'), sizeVal),
    ),
    captureWrap,
    h('div', { class: 'wb-controls' },
      h('div', { class: 'wb-row' },
        state.phase === 'ready' || state.phase === 'landed'
          ? button('🎈 Launch Balloon!', () => launchBalloon())
          : button(state.phase === 'hover' ? '⬆ Resume Climb' : '⏸ Hover Here', () => {
            state.phase = state.phase === 'hover' ? 'ascending' : 'hover';
            sfx('click-switch');
            renderPanel();
          }),
        (state.phase === 'ascending' || state.phase === 'hover') && button('🪂 Release Parachute', () => triggerParachute(false), { class: 'btn soft' }),
        state.phase !== 'ready' && button('↺ Ground Reset', () => resetFlight(), { class: 'btn soft' }),
      ),
      h('div', { class: 'wb-row' },
        h('small', { style: 'font-weight:700;color:#3b527a' }, 'Flight Speed:'),
        [1, 3, 8].map((sp) => h('button', {
          type: 'button', class: 'wb-chip', 'aria-pressed': String(state.speedMult === sp),
          onclick: () => { state.speedMult = sp; sfx('tick'); renderPanel(); },
        }, `${sp}×`)),
      ),
      state.phase === 'ready' && h('div', { style: 'display:grid;gap:4px' },
        h('label', h('span', 'Helium Fill (Sets Burst Ceiling)'), fillLbl),
        h('input', {
          type: 'range', min: 0.55, max: 1.2, step: 0.05, value: state.heliumFill,
          oninput: (e) => {
            state.heliumFill = Number(e.target.value);
            state.burstAlt = computeBurstAlt(state.heliumFill);
            fillLbl.textContent = `Peak ~${state.burstAlt} km`;
          },
        }),
      ),
      h('div', { class: 'wb-row' },
        button('🎒 Keep Flight Log', () => keepLog(), { class: 'btn soft' }),
      ),
    ),
  );
  updateLiveGauges();
}

function renderLogbook() {
  logBox.replaceChildren(
    READINGS.map((r) => {
      const ok = collected.has(r.id);
      return h('div', { class: `wb-entry${ok ? ' found' : ' locked'}` },
        h('strong', `${r.icon} ${r.name}`),
        h('div', { style: 'font-size:.75rem;color:#475569;margin:2px 0' }, `${r.alt} km${r.needDescent ? ' (Return)' : ''}`),
        h('div', ok ? r.fact : 'Fly near this altitude and tap Capture!'),
      );
    }),
  );
}

function renderTip() {
  tipBox.replaceChildren(
    h('p', h('strong', 'Mission Log: '), state.lastFact),
    sayButton(() => state.lastFact),
  );
}

function renderAll() {
  renderTop();
  renderLayers();
  renderPanel();
  renderLogbook();
  renderTip();
}

// ---------- Canvas rendering
function lerpColor(a, b, t) {
  const f = clamp(t, 0, 1);
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) * (1 - f) + ((pb >> 16) & 255) * f);
  const g = Math.round(((pa >> 8) & 255) * (1 - f) + ((pb >> 8) & 255) * f);
  const bl = Math.round((pa & 255) * (1 - f) + (pb & 255) * f);
  return `rgb(${r},${g},${bl})`;
}

function drawSkyBackdrop(ctx, alt) {
  const spaceFade = clamp((alt - 12) / 55, 0, 1);
  const topCol = lerpColor('#3592f2', '#020512', clamp(alt / 52, 0, 1));
  const botCol = lerpColor('#a8dcff', '#0b1d4a', clamp(alt / 78, 0, 1));
  const g = ctx.createLinearGradient(0, 0, 0, WORLD_H);
  g.addColorStop(0, topCol);
  g.addColorStop(1, botCol);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  // Stars appear smoothly above 18 km
  if (alt > 16) {
    const alpha = clamp((alt - 16) / 36, 0, 1);
    for (const s of stars) {
      const tw = 0.55 + 0.45 * Math.sin(animT * 2.5 + s.tw);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha * tw})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Curved glowing blue Earth limb visible above 45 km!
  if (alt > 35) {
    const rise = clamp((alt - 35) / 50, 0, 1);
    ctx.save();
    ctx.beginPath();
    ctx.arc(WORLD_W * 0.5, WORLD_H + 590 - rise * 95, 650, Math.PI * 1.15, Math.PI * 1.85);
    ctx.lineWidth = 22;
    ctx.strokeStyle = `rgba(56, 189, 248, ${0.42 * rise})`;
    ctx.stroke();
    ctx.fillStyle = '#1d4ed8';
    ctx.fill();
    ctx.restore();
  }

  // Meadow launchpad below 2.5 km
  if (alt < 2.8) {
    const groundY = WORLD_H - 55 + alt * 155;
    ctx.fillStyle = '#4ba856';
    ctx.fillRect(0, groundY, WORLD_W, WORLD_H - groundY + 40);
    ctx.fillStyle = '#3b8c45';
    ctx.beginPath();
    ctx.ellipse(320, groundY + 12, 130, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    // Little weather station dome
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(92, groundY - 26, 46, 28);
    ctx.beginPath();
    ctx.arc(115, groundY - 26, 23, Math.PI, 0);
    ctx.fill();
  }

  // Fluffy troposphere clouds (0..13 km)
  if (alt < 15) {
    const cloudAlpha = clamp(1 - Math.abs(alt - 4) / 10, 0, 0.9);
    ctx.fillStyle = `rgba(255, 255, 255, ${cloudAlpha})`;
    for (const c of clouds) {
      ctx.beginPath();
      ctx.arc(c.x, c.y, 24 * c.s, 0, Math.PI * 2);
      ctx.arc(c.x + 22 * c.s, c.y - 8 * c.s, 28 * c.s, 0, Math.PI * 2);
      ctx.arc(c.x + 48 * c.s, c.y, 22 * c.s, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Airliner cruising near 9..13 km
  if (alt > 7 && alt < 15) {
    const px = ((animT * 55) % (WORLD_W + 140)) - 70;
    const py = 120 + (alt - 10.5) * 32;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(px - 14, py);
    ctx.lineTo(px - 120, py);
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(px, py, 16, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(px - 4, py);
    ctx.lineTo(px - 14, py - 12);
    ctx.lineTo(px + 2, py);
    ctx.fill();
  }

  // Ozone shimmer band (20..36 km)
  if (alt > 18 && alt < 38) {
    const ozAlpha = 0.25 * (1 - Math.abs(alt - 27) / 11);
    const og = ctx.createLinearGradient(0, 80, 0, 320);
    og.addColorStop(0, 'rgba(56, 189, 248, 0)');
    og.addColorStop(0.5, `rgba(96, 225, 255, ${ozAlpha})`);
    og.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = og;
    ctx.fillRect(0, 80, WORLD_W, 240);
  }

  // Shooting meteors in Mesosphere (52..88 km)
  if (alt > 50 && alt < 92) {
    for (const m of meteors) {
      ctx.strokeStyle = `rgba(254, 240, 138, ${m.life})`;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.vx * 0.14, m.y - m.vy * 0.14);
      ctx.stroke();
    }
  }

  // Shimmering Aurora Borealis curtains (84..116 km)
  if (alt > 82 && alt < 118) {
    const au = clamp(1 - Math.abs(alt - 98) / 18, 0, 1);
    for (let i = 0; i < 4; i++) {
      const ag = ctx.createLinearGradient(0, 30, 0, 250);
      ag.addColorStop(0, `rgba(192, 132, 252, ${0.32 * au})`);
      ag.addColorStop(0.55, `rgba(52, 211, 153, ${0.42 * au})`);
      ag.addColorStop(1, 'rgba(52, 211, 153, 0)');
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.moveTo(0, 260);
      for (let x = 0; x <= WORLD_W; x += 24) {
        const y = 70 + i * 24 + Math.sin(x * 0.015 + animT * 1.4 + i) * 28;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(WORLD_W, 260);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Wind streaks
  const windSpd = windAt(alt);
  ctx.strokeStyle = `rgba(255,255,255,${spaceFade > 0.7 ? 0.06 : 0.22})`;
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 7; i++) {
    const wx = ((animT * windSpd * 1.8 + i * 110) % (WORLD_W + 90)) - 45;
    const wy = 40 + i * 54;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.lineTo(wx + 24 + windSpd * 0.18, wy);
    ctx.stroke();
  }
}

function drawBalloonAndPayload(ctx) {
  const bx = 320 + swayX;
  const by = state.phase === 'ready' ? 275 : 195;
  const diam = balloonDiameter(state.alt, state.heliumFill);
  const rad = clamp(18 + diam * 4.8, 24, 78);

  ctx.save();
  ctx.translate(bx, by);

  if (state.balloonPopped) {
    // Open orange-and-white drogue parachute!
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    for (const sx of [-36, -16, 16, 36]) {
      ctx.beginPath();
      ctx.moveTo(sx, -48);
      ctx.lineTo(0, 48);
      ctx.stroke();
    }
    const stripes = ['#f97316', '#f8fafc', '#f97316', '#f8fafc', '#f97316'];
    stripes.forEach((col, i) => {
      const a0 = Math.PI + (i * Math.PI) / 5;
      const a1 = Math.PI + ((i + 1) * Math.PI) / 5;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, -48);
      ctx.arc(0, -48, 42, a0, a1);
      ctx.closePath();
      ctx.fill();
    });
  } else {
    // Expanding translucent latex weather balloon!
    const bg = ctx.createRadialGradient(-rad * 0.3, -rad * 0.35, rad * 0.12, 0, -rad * 0.55, rad);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.65, '#e2eefc');
    bg.addColorStop(1, '#94b8e6');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(0, -rad * 0.55, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Balloon neck
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(-6, rad * 0.43);
    ctx.lineTo(6, rad * 0.43);
    ctx.lineTo(0, rad * 0.56);
    ctx.closePath();
    ctx.fill();
    // Tether line
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, rad * 0.55);
    ctx.lineTo(0, rad * 0.55 + 48);
    ctx.stroke();
  }

  // Orange radiosonde instrument box hanging below
  const py = state.balloonPopped ? 48 : rad * 0.55 + 48;
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.roundRect(-16, py, 32, 22, 5);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Blinking telemetry LED
  ctx.fillStyle = Math.sin(animT * 8) > 0 ? '#4ade80' : '#166534';
  ctx.beginPath();
  ctx.arc(8, py + 7, 3, 0, Math.PI * 2);
  ctx.fill();
  // Antenna
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, py + 22);
  ctx.lineTo(0, py + 38);
  ctx.stroke();

  ctx.restore();
}

function drawMiniProfileGraph(ctx) {
  // Translucent mini atmosphere temperature graph in top-right corner
  const gx = WORLD_W - 146, gy = 16, gw = 130, gh = 168;
  ctx.save();
  ctx.fillStyle = 'rgba(10, 18, 42, 0.64)';
  ctx.beginPath();
  ctx.roundRect(gx, gy, gw, gh, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#fde047';
  ctx.font = '700 10px sans-serif';
  ctx.fillText('TEMP PROFILE', gx + 10, gy + 16);

  // Layer bands
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1;
  for (const altMark of [12, 50, 85, 110]) {
    const ly = gy + gh - 14 - (altMark / MAX_ALT) * (gh - 36);
    ctx.beginPath();
    ctx.moveTo(gx + 8, ly);
    ctx.lineTo(gx + gw - 8, ly);
    ctx.stroke();
  }

  // Temperature curve
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let km = 0; km <= MAX_ALT; km += 3) {
    const t = tempAt(km);
    const px = gx + 12 + ((t + 100) / 290) * (gw - 24);
    const py = gy + gh - 14 - (km / MAX_ALT) * (gh - 36);
    if (km === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Current balloon marker dot
  const curT = tempAt(state.alt);
  const mx = gx + 12 + ((curT + 100) / 290) * (gw - 24);
  const my = gy + gh - 14 - (state.alt / MAX_ALT) * (gh - 36);
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(mx, my, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawAltitudeRuler(ctx) {
  // Left vertical altitude bar
  const rx = 20, ry = 24, rh = WORLD_H - 48;
  ctx.save();
  ctx.fillStyle = 'rgba(10, 18, 42, 0.55)';
  ctx.beginPath();
  ctx.roundRect(rx - 8, ry - 8, 46, rh + 16, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rx + 6, ry);
  ctx.lineTo(rx + 6, ry + rh);
  ctx.stroke();

  const markerY = ry + rh - (state.alt / MAX_ALT) * rh;
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.arc(rx + 6, markerY, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '700 10px sans-serif';
  ctx.fillText('120k', rx + 14, ry + 8);
  ctx.fillText('50k', rx + 14, ry + rh * (1 - 50 / 120));
  ctx.fillText('0k', rx + 14, ry + rh);
  ctx.restore();
}

stageObj = stage(stageBox, (ctx, w, h, dt) => {
  animT += dt;
  const wind = windAt(state.alt);
  swayX = Math.sin(animT * (1.2 + wind * 0.015)) * Math.min(26, wind * 0.14);

  // Move clouds
  for (const c of clouds) {
    c.x += c.spd * dt;
    if (c.x > WORLD_W + 70) c.x = -80;
  }

  // Spawn & move meteors in mesosphere
  if (state.alt > 50 && state.alt < 92 && Math.random() < dt * 2.2) {
    meteors.push({ x: rnd(80, WORLD_W), y: rnd(20, 190), vx: rnd(-260, -140), vy: rnd(120, 220), life: 1 });
  }
  meteors = meteors.filter((m) => (m.life -= dt * 1.4) > 0);
  for (const m of meteors) {
    m.x += m.vx * dt;
    m.y += m.vy * dt;
  }

  // Flight altitude step
  if (state.phase === 'ascending') {
    const climb = 2.6 * state.speedMult * dt;
    state.alt = Math.min(MAX_ALT, state.alt + climb);
    state.maxReached = Math.max(state.maxReached, state.alt);
    if (state.alt >= state.burstAlt) {
      triggerParachute(true);
    }
  } else if (state.phase === 'descending') {
    const fall = 3.2 * state.speedMult * dt;
    state.alt = Math.max(0, state.alt - fall);
    if (state.alt <= 0.01) {
      state.alt = 0;
      state.phase = 'landed';
      sfx('land');
      const touchR = READINGS.find((r) => r.id === 'r16');
      if (touchR && !collected.has('r16')) captureReading(touchR);
      else toast('Touchdown! Safe landing back in the meadow!', 3000);
      renderAll();
    }
  }

  uiSyncTimer += dt;
  if (uiSyncTimer >= 0.16) {
    uiSyncTimer = 0;
    updateLiveGauges();
    // Highlight active layer pill cleanly
    const cur = layerFor(state.alt);
    const pills = [...layerBar.children];
    LAYERS.forEach((l, i) => pills[i]?.classList.toggle('now', l.id === cur.id));
  }

  ctx.save();
  ctx.scale(w / WORLD_W, h / WORLD_H);

  drawSkyBackdrop(ctx, state.alt);
  drawBalloonAndPayload(ctx);
  drawAltitudeRuler(ctx);
  drawMiniProfileGraph(ctx);

  // Interactive clickable signal halo if a reading is right here!
  const near = nearbyReading();
  if (near) {
    const pulse = 1 + Math.sin(animT * 6) * 0.12;
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(320 + swayX, 200, 56 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(19, 35, 68, 0.82)';
    ctx.beginPath();
    ctx.roundRect(210, 14, 220, 34, 99);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.font = '700 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`📡 Click to Capture: ${near.name}`, 320, 31);
  }

  fx.draw(ctx, dt);
  ctx.restore();
});

// Clicking canvas captures any nearby reading right away!
stageObj.canvas.addEventListener('pointerdown', () => {
  const near = nearbyReading();
  if (near) captureReading(near);
  else if (state.phase === 'ready') launchBalloon();
});

renderAll();
