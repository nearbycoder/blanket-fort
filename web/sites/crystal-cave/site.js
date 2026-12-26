import { h, $, ready, stage, button, save, sound, toast, sayButton, clamp, keep, rnd } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { SEED_MODES, CRYSTALS, maxSolubility } from './crystals.js';

await ready;

// Declare all state & timers upfront (avoid TDZ)
const WORLD_W = 640;
const WORLD_H = 430;
const shelf = await save.get('shelf', []);
const fx = sparks();

const state = {
  chemIdx: 0,
  seedMode: 'single', // 'single' | 'star' | 'geode'
  tempC: 78, // 20..95°C
  scoops: 0, // 0..9
  dissolved: 0,
  growth: 0, // 0..1
  growing: false,
  speed: 5, // 1, 5, 20
  polarizerOn: false,
  polarAngle: 35, // 0..180
  showProtractor: false,
  hoursElapsed: 0,
  crystalQuality: 'Crisp Single Facets',
};

let animT = 0;
let stirEnergy = 0;
let solutes = [];
let stageObj = null;
let uiTimer = 0;

function currentChem() {
  return CRYSTALS[state.chemIdx];
}

function supersaturation() {
  const sol = maxSolubility(state.tempC);
  return state.dissolved / Math.max(0.5, sol); // > 1.0 means supersaturated!
}

function selectChem(idx) {
  state.chemIdx = clamp(idx, 0, CRYSTALS.length - 1);
  state.scoops = 0;
  state.dissolved = 0;
  state.growth = 0;
  state.growing = false;
  state.tempC = 80;
  state.hoursElapsed = 0;
  solutes = [];
  sfx('page');
  renderAll();
}

function addScoop() {
  if (state.scoops >= 9) {
    toast('Jar is loaded with solute! Stir or cool to grow crystals.', 2000);
    return;
  }
  state.scoops += 1;
  sfx('dig');
  const ch = currentChem();
  for (let i = 0; i < 14; i++) {
    solutes.push({
      x: 320 + rnd(-55, 55),
      y: 130 + rnd(-10, 20),
      vx: rnd(-18, 18),
      vy: rnd(45, 95),
      r: rnd(2.2, 4.2),
      col: ch.baseColor,
    });
  }
  // Auto-dissolve a portion right away if water is hot
  const cap = maxSolubility(state.tempC);
  state.dissolved = Math.min(state.scoops, Math.max(state.dissolved, Math.min(cap, state.dissolved + 0.75)));
  renderPanel();
}

function stirJar() {
  stirEnergy = 1.6;
  sfx('bubbles');
  const cap = maxSolubility(state.tempC);
  if (state.dissolved < Math.min(state.scoops, cap)) {
    state.dissolved = Math.min(state.scoops, cap);
    toast('Swirled! Warm solution dissolved the powder!', 2000);
  } else if (state.scoops < 4) {
    toast('Add 4+ scoops in warm water so the solution can become supersaturated!', 2400);
  }
  renderPanel();
}

function toggleGrowth() {
  if (state.scoops < 3) {
    // Helpful auto-prep if kid clicks Grow straight away
    state.tempC = 85;
    state.scoops = 6;
    state.dissolved = 6;
    toast('Added 6 scoops of warm solution and cooled to start crystal growth!', 2600);
  }
  if (supersaturation() < 1.05 && state.tempC > 32) {
    state.tempC = 26;
    toast('Cooled the bath to 26°C so the solution becomes supersaturated!', 2400);
  }
  state.growing = !state.growing;
  sfx(state.growing ? 'magic' : 'tap');
  renderPanel();
}

function saveToShelf() {
  if (state.growth < 0.2) {
    toast('Grow your crystal a little bigger first!', 2200);
    return;
  }
  const ch = currentChem();
  const entry = {
    id: `${ch.id}-${Date.now()}`,
    chemId: ch.id,
    name: ch.name,
    system: ch.system,
    angle: ch.angle,
    seedMode: state.seedMode,
    sizePct: Math.round(state.growth * 100),
    color: ch.baseColor,
  };
  shelf.unshift(entry);
  if (shelf.length > 18) shelf.pop();
  save.set('shelf', shelf);
  sfx('level-up');
  fx.burst(320, 230, { n: 28, colours: [ch.baseColor, ch.hiColor, '#fde047'] });
  toast(`Displayed ${ch.name} (${entry.sizePct}%) on your glowing shelf!`, 2800);
  renderTop();
  renderShelf();
}

async function keepSpecimen() {
  const ch = currentChem();
  const thumb = stageObj?.canvas?.toDataURL('image/png', 0.88) ?? null;
  await keep('crystaljar', {
    title: `${ch.name} (${ch.system} Crystal)`,
    thumb,
    data: {
      chemId: ch.id,
      seedMode: state.seedMode,
      growth: Number(state.growth.toFixed(2)),
      polarizerOn: state.polarizerOn,
      polarAngle: state.polarAngle,
    },
  });
}

// ---------- UI skeleton
const topBar = h('div', { class: 'cc-top' });
const chemBar = h('div', { class: 'cc-chems' });
const stageBox = h('div', { class: 'cc-stage' });
const panelBox = h('div', { class: 'cc-panel' });
const shelfBox = h('div', { class: 'cc-shelf' });
const tipBox = h('div', { class: 'cc-tip' });

const satFill = h('i', { style: 'width:0%' });
const satText = h('span', '0%');
const growFill = h('i', { style: 'width:0%' });
const growText = h('span', '0%');

$('#main').append(
  h('div', { class: 'wrap' },
    topBar,
    chemBar,
    h('div', { class: 'cc-grid' },
      h('div', { class: 'cc-stage-card' }, stageBox),
      panelBox,
    ),
    tipBox,
    h('h3', { style: 'margin:18px 0 8px' }, '✨ Glowing Display Shelf'),
    shelfBox,
  ),
);

function renderTop() {
  topBar.replaceChildren(
    h('div',
      h('h1', 'Crystal Growing Lab'),
      h('p', { style: 'margin:2px 0 0;color:#473b6b' }, 'Mix supersaturated solutions, cool the bath, watch crystal lattices grow, and inspect under polarized light!'),
    ),
    h('span', { class: 'cc-badge' }, `💎 ${shelf.length} Specimens Grown`),
  );
}

function renderChems() {
  chemBar.replaceChildren(
    CRYSTALS.map((ch, idx) => h('button', {
      type: 'button',
      class: 'cc-chem',
      'aria-pressed': String(idx === state.chemIdx),
      onclick: () => selectChem(idx),
    },
      h('span', { class: 'cc-dot', style: `background:${ch.baseColor}` }),
      h('span', ch.name),
      h('small', { style: 'font-weight:400;opacity:.8;font-size:.7rem' }, ch.system),
    )),
  );
}

function updateMeters() {
  const sup = supersaturation();
  const supPct = clamp(Math.round(sup * 62), 0, 100);
  satFill.style.width = `${supPct}%`;
  satText.textContent = sup >= 1.1 ? 'SUPER!' : sup >= 0.85 ? 'Saturated' : `${Math.round(sup * 100)}%`;

  const gPct = Math.round(state.growth * 100);
  growFill.style.width = `${gPct}%`;
  growText.textContent = `${gPct}% (${Math.round(state.hoursElapsed)}h)`;
}

function renderPanel() {
  const ch = currentChem();
  const tempLbl = h('span', `${state.tempC}°C ${state.tempC >= 70 ? '🔥 Hot' : state.tempC <= 32 ? '❄️ Cool' : '🌡️ Warm'}`);
  const polLbl = h('span', `${state.polarAngle}°`);

  panelBox.replaceChildren(
    h('h2', `${ch.name} (${ch.formula})`),
    h('div', { class: 'cc-info' },
      h('strong', `Lattice: ${ch.system} • Facet Angle: ${ch.angle}`),
      h('div', `Scoops: ${state.scoops}/9 • Dissolved: ${state.dissolved.toFixed(1)} • Cooling style: ${state.tempC <= 26 ? 'Fast Sparkle' : 'Slow Giant Facets'}`),
    ),
    h('div', { class: 'cc-meter' }, h('span', 'Solution'), h('div', { class: 'cc-bar' }, satFill), satText),
    h('div', { class: 'cc-meter' }, h('span', 'Crystal'), h('div', { class: 'cc-bar' }, growFill), growText),
    h('div', { class: 'cc-box' },
      h('div', { class: 'cc-row' },
        button('🥄 Add Scoop', () => addScoop()),
        button('🌀 Stir Jar', () => stirJar(), { class: 'btn soft' }),
        button(state.growing ? '⏸ Pause Growth' : '⏱️ Grow Time-Lapse', () => toggleGrowth()),
      ),
      h('label', h('span', 'Water Bath Temperature (Hot dissolves → Cool grows!)'), tempLbl),
      h('input', {
        type: 'range', min: 20, max: 95, step: 1, value: state.tempC,
        oninput: (e) => {
          state.tempC = Number(e.target.value);
          tempLbl.textContent = `${state.tempC}°C ${state.tempC >= 70 ? '🔥 Hot' : state.tempC <= 32 ? '❄️ Cool' : '🌡️ Warm'}`;
          // Dissolve extra if heated
          const cap = maxSolubility(state.tempC);
          if (state.dissolved < Math.min(state.scoops, cap)) {
            state.dissolved = Math.min(state.scoops, cap);
          }
          updateMeters();
        },
      }),
      h('div', { class: 'cc-row' },
        h('small', { style: 'font-weight:700;color:#473b6b' }, 'Seed:'),
        SEED_MODES.map((m) => h('button', {
          type: 'button', class: 'cc-chip', 'aria-pressed': String(state.seedMode === m.id),
          onclick: () => { state.seedMode = m.id; sfx('tap'); renderPanel(); },
        }, m.name)),
      ),
      h('div', { class: 'cc-row' },
        h('small', { style: 'font-weight:700;color:#473b6b' }, 'Time-Lapse:'),
        [1, 5, 20].map((sp) => h('button', {
          type: 'button', class: 'cc-chip', 'aria-pressed': String(state.speed === sp),
          onclick: () => { state.speed = sp; sfx('tick'); renderPanel(); },
        }, `${sp}×`)),
      ),
    ),
    h('div', { class: 'cc-box' },
      h('div', { class: 'cc-row' },
        h('button', {
          type: 'button', class: 'cc-chip', 'aria-pressed': String(state.polarizerOn),
          onclick: () => { state.polarizerOn = !state.polarizerOn; sfx('sparkle'); renderPanel(); },
        }, state.polarizerOn ? '🌈 Polarizing Lens: ON' : '🌈 Polarizing Lens: OFF'),
        h('button', {
          type: 'button', class: 'cc-chip', 'aria-pressed': String(state.showProtractor),
          onclick: () => { state.showProtractor = !state.showProtractor; sfx('tap'); renderPanel(); },
        }, state.showProtractor ? '📐 Angles: ON' : '📐 Inspect Angles'),
      ),
      state.polarizerOn && h('div', { style: 'display:grid;gap:4px' },
        h('label', h('span', 'Rotate Polarizer Filter'), polLbl),
        h('input', {
          type: 'range', min: 0, max: 180, step: 2, value: state.polarAngle,
          oninput: (e) => {
            state.polarAngle = Number(e.target.value);
            polLbl.textContent = `${state.polarAngle}°`;
          },
        }),
      ),
    ),
    h('div', { class: 'cc-row' },
      button('✨ Save to Shelf', () => saveToShelf()),
      button('🎒 Keep Specimen Jar', () => keepSpecimen(), { class: 'btn soft' }),
      button('↺ New Jar', () => selectChem(state.chemIdx), { class: 'btn soft' }),
    ),
  );
  updateMeters();
}

function renderShelf() {
  if (!shelf.length) {
    shelfBox.replaceChildren(h('p', { style: 'color:#5b4b7a;margin:0' }, 'Your glowing shelf is ready! Mix a warm supersaturated solution, cool it down, and save your first crystal specimen.'));
    return;
  }
  shelfBox.replaceChildren(
    shelf.map((s) => h('div', { class: 'cc-jar-card' },
      h('div', { style: `width:36px;height:36px;margin:0 auto;border-radius:10px;background:${s.color};box-shadow:0 0 18px ${s.color}` }),
      h('strong', s.name),
      h('small', `${s.system} (${s.angle}) • ${s.sizePct}%`),
    )),
  );
}

function renderTip() {
  const ch = currentChem();
  tipBox.replaceChildren(
    h('p', h('strong', `Crystal Chemistry (${ch.name}): `), ch.fact),
    sayButton(() => `${ch.name}. ${ch.system} crystal system with ${ch.angle} angles. ${ch.fact}`),
  );
}

function renderAll() {
  renderTop();
  renderChems();
  renderPanel();
  renderShelf();
  renderTip();
}

// ---------- Canvas rendering
function polarHueColor(baseCol, facetIndex, ch) {
  if (!state.polarizerOn && ch.shape !== 'hopper') return baseCol;
  const shift = state.polarizerOn
    ? (state.polarAngle * 2.4 + facetIndex * 48 + animT * 18) % 360
    : (facetIndex * 54 + 290) % 360;
  return `hsl(${shift}, 88%, ${state.polarizerOn ? 64 : 62}%)`;
}

function drawCrystalUnit(ctx, ch, x, y, size, rot, idx) {
  if (size < 3) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  const mainCol = polarHueColor(ch.baseColor, idx, ch);
  const hiCol = polarHueColor(ch.hiColor, idx + 2, ch);
  const deepCol = polarHueColor(ch.deepColor, idx + 4, ch);

  if (ch.shape === 'cube') {
    // 3D isometric Halite cube
    const s = size * 0.85;
    ctx.fillStyle = mainCol;
    ctx.fillRect(-s, -s, s * 2, s * 2);
    ctx.fillStyle = hiCol;
    ctx.beginPath();
    ctx.moveTo(-s, -s); ctx.lineTo(-s * 0.55, -s * 1.38); ctx.lineTo(s * 1.45, -s * 1.38); ctx.lineTo(s, -s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = deepCol;
    ctx.beginPath();
    ctx.moveTo(s, -s); ctx.lineTo(s * 1.45, -s * 1.38); ctx.lineTo(s * 1.45, s * 0.62); ctx.lineTo(s, s);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(-s, -s, s * 2, s * 2);
  } else if (ch.shape === 'octa') {
    // 8-sided diamond octahedron
    ctx.fillStyle = mainCol;
    ctx.beginPath();
    ctx.moveTo(0, -size * 1.35);
    ctx.lineTo(size * 1.05, 0);
    ctx.lineTo(0, size * 1.35);
    ctx.lineTo(-size * 1.05, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = hiCol;
    ctx.beginPath();
    ctx.moveTo(0, -size * 1.35); ctx.lineTo(0, 0); ctx.lineTo(-size * 1.05, 0); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = deepCol;
    ctx.beginPath();
    ctx.moveTo(0, size * 1.35); ctx.lineTo(size * 1.05, 0); ctx.lineTo(0, 0); ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  } else if (ch.shape === 'hopper') {
    // Bismuth rainbow stepped hopper staircase!
    const steps = 5;
    for (let st = 0; st < steps; st++) {
      const f = 1 - st * 0.17;
      const s = size * 1.15 * f;
      ctx.fillStyle = polarHueColor(ch.baseColor, idx + st * 2, ch);
      ctx.strokeStyle = '#ffffffcc';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.rect(-s, -s, s * 2, s * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (ch.shape === 'triclinic') {
    // Slanted electric-blue copper sulfate rhomboid
    ctx.fillStyle = mainCol;
    ctx.beginPath();
    ctx.moveTo(-size * 0.4, -size * 1.25);
    ctx.lineTo(size * 1.1, -size * 0.75);
    ctx.lineTo(size * 0.4, size * 1.25);
    ctx.lineTo(-size * 1.1, size * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = hiCol;
    ctx.beginPath();
    ctx.moveTo(-size * 0.4, -size * 1.25); ctx.lineTo(size * 1.1, -size * 0.75); ctx.lineTo(0, 0); ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  } else {
    // Hexagonal pointed (amethyst) or flat-topped (emerald) or chunky prism (sugar)
    const w = size * (ch.shape === 'prism' ? 0.85 : 0.62);
    const hgt = size * (ch.shape === 'emerald' ? 1.55 : 1.75);
    const tip = ch.shape === 'emerald' ? hgt * 0.14 : hgt * 0.42;
    ctx.fillStyle = mainCol;
    ctx.beginPath();
    ctx.moveTo(0, -hgt);
    ctx.lineTo(w, -hgt + tip);
    ctx.lineTo(w, hgt * 0.55);
    ctx.lineTo(-w, hgt * 0.55);
    ctx.lineTo(-w, -hgt + tip);
    ctx.closePath();
    ctx.fill();
    // Bright left facet
    ctx.fillStyle = hiCol;
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.moveTo(0, -hgt); ctx.lineTo(-w, -hgt + tip); ctx.lineTo(-w, hgt * 0.55); ctx.lineTo(-w * 0.18, hgt * 0.55); ctx.closePath();
    ctx.fill();
    // Deep right facet
    ctx.fillStyle = deepCol;
    ctx.beginPath();
    ctx.moveTo(0, -hgt); ctx.lineTo(w, -hgt + tip); ctx.lineTo(w, hgt * 0.55); ctx.lineTo(w * 0.22, hgt * 0.55); ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  ctx.restore();
}

function drawCrystalGrowth(ctx, ch) {
  const g = state.growth;
  if (g <= 0.01 && state.scoops === 0) return;
  const cx = 320, cy = 248;

  if (state.seedMode === 'single') {
    // Hanging nylon thread from wooden pencil across jar rim
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, 108);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    // Seed + main crystal + twin side facets
    const mainR = 8 + g * 58;
    drawCrystalUnit(ctx, ch, cx, cy, mainR, Math.sin(animT * 0.8) * 0.04, 0);
    if (g > 0.35) {
      drawCrystalUnit(ctx, ch, cx - mainR * 0.65, cy + mainR * 0.35, mainR * 0.45, -0.45, 2);
      drawCrystalUnit(ctx, ch, cx + mainR * 0.68, cy + mainR * 0.28, mainR * 0.42, 0.5, 4);
    }
  } else if (state.seedMode === 'star') {
    // Hanging pipe-cleaner star
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, 108);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    const rays = 7;
    for (let i = 0; i < rays; i++) {
      const a = (i * Math.PI * 2) / rays + animT * 0.08;
      const dist = 16 + g * 46;
      const sx = cx + Math.cos(a) * dist * 0.55;
      const sy = cy + Math.sin(a) * dist * 0.55;
      drawCrystalUnit(ctx, ch, sx, sy, 6 + g * 28, a + Math.PI / 2, i);
    }
    drawCrystalUnit(ctx, ch, cx, cy, 8 + g * 22, 0, 9);
  } else {
    // Geode bed along jar floor
    const baseY = 342;
    const positions = [-68, -44, -22, 0, 22, 46, 68];
    positions.forEach((ox, idx) => {
      const heightF = 1 - Math.abs(ox) / 115;
      const sz = (5 + g * 42) * heightF;
      drawCrystalUnit(ctx, ch, cx + ox, baseY - sz * 0.5, sz, (ox / 130) * 0.65, idx);
    });
  }
}

function drawProtractorOverlay(ctx, ch) {
  if (!state.showProtractor) return;
  const cx = 320, cy = 248;
  ctx.save();
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.arc(cx, cy, 88, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  // Interfacial angle rays
  const deg = parseFloat(ch.angle) || 90;
  const rad = (deg * Math.PI) / 180;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx + 84, cy);
  ctx.lineTo(cx, cy);
  ctx.lineTo(cx + Math.cos(-rad) * 84, cy + Math.sin(-rad) * 84);
  ctx.stroke();
  ctx.fillStyle = 'rgba(20, 14, 41, 0.85)';
  ctx.beginPath();
  ctx.roundRect(cx - 88, 128, 176, 32, 99);
  ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.font = '700 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${ch.system} • ${ch.angle} Facets`, cx, 144);
  ctx.restore();
}

stageObj = stage(stageBox, (ctx, w, h, dt) => {
  animT += dt;
  stirEnergy = Math.max(0, stirEnergy - dt * 0.9);
  const ch = currentChem();

  // Crystal growth simulation
  if (state.growing) {
    const sup = supersaturation();
    if (sup > 1.02 && state.growth < 1) {
      const rate = (sup - 0.95) * 0.018 * state.speed * dt;
      state.growth = Math.min(1, state.growth + rate);
      state.hoursElapsed += state.speed * 1.4 * dt;
      if (state.growth >= 1) {
        state.growing = false;
        sfx('sparkle');
        fx.burst(320, 240, { n: 32, colours: [ch.baseColor, '#fde047', '#fff'] });
        toast(`Full-grown ${ch.name} crystal! Try the Polarizing Lens or save to your shelf!`, 3400);
        renderPanel();
      }
    }
  }

  uiTimer += dt;
  if (uiTimer > 0.18) {
    uiTimer = 0;
    updateMeters();
  }

  ctx.save();
  ctx.scale(w / WORLD_W, h / WORLD_H);

  // Dark glowing crystal cave lab bench backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, WORLD_H);
  bg.addColorStop(0, state.polarizerOn ? '#060312' : '#1b1138');
  bg.addColorStop(1, state.polarizerOn ? '#12082e' : '#2a1a52');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  // Warm lab glow behind jar
  const glow = ctx.createRadialGradient(320, 250, 15, 320, 250, 175);
  glow.addColorStop(0, state.polarizerOn ? 'rgba(192, 132, 252, 0.35)' : `${ch.baseColor}44`);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(100, 70, 440, 320);

  // Wooden lab table & hotplate base
  ctx.fillStyle = '#3f291c';
  ctx.fillRect(0, 366, WORLD_W, WORLD_H - 366);
  // Hotplate ring glowing red when hot!
  const heatGlow = clamp((state.tempC - 35) / 60, 0, 1);
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(195, 355, 250, 24, 9);
  ctx.fill();
  ctx.fillStyle = `rgba(239, 68, 68, ${0.12 + heatGlow * 0.78})`;
  ctx.beginPath();
  ctx.roundRect(216, 361, 208, 10, 5);
  ctx.fill();

  // Glass jar body
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(210, 114, 220, 244, 26);
  ctx.clip();

  // Liquid solution inside jar
  ctx.fillStyle = ch.liquidColor;
  ctx.fillRect(210, 148, 220, 210);
  // Meniscus shimmer
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(212, 150);
  ctx.quadraticCurveTo(320, 156 + Math.sin(animT * 3) * (1.5 + stirEnergy * 4), 428, 150);
  ctx.stroke();

  // Swirling solute particles
  for (const s of solutes) {
    if (stirEnergy > 0.1) {
      const ang = Math.atan2(s.y - 250, s.x - 320) + dt * (3 + stirEnergy * 4);
      const rad = Math.min(82, Math.hypot(s.x - 320, s.y - 250));
      s.x = 320 + Math.cos(ang) * rad;
      s.y = 250 + Math.sin(ang) * rad * 0.75;
    } else {
      s.y = Math.min(346, s.y + s.vy * dt);
      s.x = clamp(s.x + s.vx * dt, 224, 416);
      s.vx *= 0.96;
    }
    ctx.fillStyle = s.col;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Growing crystal specimen!
  drawCrystalGrowth(ctx, ch);
  ctx.restore();

  // Glass jar outline & reflections
  ctx.strokeStyle = 'rgba(226, 240, 255, 0.72)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(210, 114, 220, 244, 26);
  ctx.stroke();
  // Vertical specular glass highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(226, 138);
  ctx.lineTo(226, 330);
  ctx.stroke();

  // Wooden pencil across top of jar holding the seed string
  if (state.seedMode !== 'geode') {
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.roundRect(178, 102, 284, 12, 5);
    ctx.fill();
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(178, 102, 20, 12);
  }

  // Polarizer lens vignette ring when active
  if (state.polarizerOn) {
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(320, 242, 160, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(192, 132, 252, 0.9)';
    ctx.font = '700 12px sans-serif';
    ctx.fillText(`POLARIZER ${state.polarAngle}°`, 24, 30);
  }

  drawProtractorOverlay(ctx, ch);
  fx.draw(ctx, dt);
  ctx.restore();
});

// Clicking the jar stirs it!
stageObj.canvas.addEventListener('pointerdown', () => stirJar());

renderAll();
