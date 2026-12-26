import { h, $, ready, stage, drag, button, save, sound, toast, sayButton, clamp, keep, rnd } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { SYMPTOM_INFO, LIGHT_LABELS, PLANTS } from './plants.js';

await ready;

// Declare all state and timers upfront (avoid TDZ)
const WORLD_W = 640;
const WORLD_H = 410;
const healedSet = new Set(await save.get('healed', []));
const fx = sparks();

const state = {
  tab: 'clinic', // 'clinic' | 'logbook'
  plantIdx: 0,
  tool: 'loupe', // 'loupe' | 'meter' | 'water' | 'dry' | 'repot' | 'ladybugs' | 'prune'
  light: 'full', // 'shade' | 'indirect' | 'full'
  remaining: new Set(),
  discovered: new Set(),
  meterChecked: false,
  potUpgraded: false,
  healedNow: false,
  bloomProg: 0,
  shyFold: 0,
};

let pointer = { x: 320, y: 210, inside: false };
let animT = 0;
let droplets = [];
let ladybugs = [];
let snips = [];
let canvasRect = { w: WORLD_W, h: WORLD_H };
let stageObj = null;

function currentPlant() {
  return PLANTS[state.plantIdx];
}

function loadPlant(idx) {
  state.tab = 'clinic';
  state.plantIdx = clamp(idx, 0, PLANTS.length - 1);
  const p = currentPlant();
  state.light = p.startLight;
  state.remaining = new Set(p.symptoms);
  state.discovered = new Set();
  state.meterChecked = false;
  state.potUpgraded = false;
  state.healedNow = false;
  state.bloomProg = 0;
  state.shyFold = 0;
  droplets = [];
  ladybugs = [];
  snips = [];
  renderAll();
}

function healthRatio() {
  const p = currentPlant();
  const total = Math.max(1, p.symptoms.length);
  return 1 - state.remaining.size / total;
}

function checkHealed() {
  if (state.remaining.size === 0 && !state.healedNow) {
    state.healedNow = true;
    const p = currentPlant();
    const fresh = !healedSet.has(p.id);
    if (fresh) {
      healedSet.add(p.id);
      save.set('healed', [...healedSet]);
    }
    fx.burst(320, 185, { n: 34, colours: ['#ffd84d', '#4ade80', '#f472b6', '#38bdf8'] });
    if (fresh && healedSet.size === PLANTS.length) {
      sound.win();
      toast('All 18 plants healed! You are Chief Plant Doctor!', 5000);
    } else {
      sfx(fresh ? 'level-up' : 'good');
      toast(`${p.name} the ${p.species} is blooming healthy again!`, 3200);
    }
    renderTop();
    renderPanel();
  }
}

function discoverSymptom(sym) {
  if (state.remaining.has(sym) && !state.discovered.has(sym)) {
    state.discovered.add(sym);
    sfx('chime');
    toast(`Found clue: ${SYMPTOM_INFO[sym].label}!`, 2200);
    renderPanel();
  }
}

function applyTreatment(kind) {
  const p = currentPlant();
  if (kind === 'water') {
    sfx('splash');
    for (let i = 0; i < 18; i++) {
      droplets.push({ x: 280 + rnd(-45, 45), y: 115 + rnd(-20, 15), vy: rnd(140, 220), c: '#38bdf8', life: 0.9 });
    }
    if (state.remaining.has('thirsty')) {
      state.remaining.delete('thirsty');
      state.discovered.add('thirsty');
      fx.burst(320, 260, { n: 16, colours: ['#38bdf8', '#4ade80'] });
      toast('Refreshing drink! The soil is moist and happy.', 2200);
      checkHealed();
    } else if (state.remaining.has('soggy')) {
      sfx('bad');
      toast('Careful! This pot is ALREADY soggy — aerate and dry the soil instead!', 2800);
    } else {
      toast('Moisture is already just right!', 1800);
    }
    renderPanel();
    return;
  }

  if (kind === 'dry') {
    sfx('brush-dust');
    for (let i = 0; i < 14; i++) {
      droplets.push({ x: 320 + rnd(-55, 55), y: 270 + rnd(-10, 15), vy: rnd(-90, -35), c: '#d6c598', life: 0.75 });
    }
    if (state.remaining.has('soggy')) {
      state.remaining.delete('soggy');
      state.discovered.add('soggy');
      fx.burst(320, 285, { n: 18, colours: ['#fde047', '#d6c598', '#4ade80'] });
      toast('Drained the puddles and mixed airy perlite into the soil!', 2400);
      checkHealed();
    } else {
      toast('This soil is not soggy.', 1800);
    }
    renderPanel();
    return;
  }

  if (kind === 'repot') {
    if (state.remaining.has('rootbound')) {
      sfx('dig');
      state.remaining.delete('rootbound');
      state.discovered.add('rootbound');
      state.potUpgraded = true;
      fx.burst(320, 315, { n: 22, colours: ['#d97706', '#4ade80', '#fde047'] });
      toast('Fresh roomy terracotta pot! Those roots can stretch now!', 2400);
      checkHealed();
    } else {
      sfx('tap');
      toast('This pot already has plenty of root space.', 1800);
    }
    renderPanel();
    return;
  }

  if (kind === 'ladybugs') {
    sfx('bee');
    for (let i = 0; i < 6; i++) {
      ladybugs.push({
        x: 110 + rnd(0, 40), y: 120 + rnd(0, 140),
        tx: 275 + rnd(0, 90), ty: 155 + rnd(0, 95),
        life: 2.6,
      });
    }
    if (state.remaining.has('aphids')) {
      state.remaining.delete('aphids');
      state.discovered.add('aphids');
      fx.burst(320, 195, { n: 18, colours: ['#ef4444', '#4ade80'] });
      toast('The spotted ladybugs happily munched every last aphid!', 2400);
      checkHealed();
    } else {
      toast('The ladybugs checked around — no aphids on this plant!', 2000);
    }
    renderPanel();
    return;
  }

  if (kind === 'prune') {
    sfx('snip');
    for (let i = 0; i < 8; i++) {
      snips.push({ x: 320 + rnd(-65, 65), y: 185 + rnd(-45, 35), vx: rnd(-70, 70), vy: rnd(-50, 20), rot: rnd(0, 6), life: 1.1 });
    }
    if (state.remaining.has('overgrown')) {
      state.remaining.delete('overgrown');
      state.discovered.add('overgrown');
      fx.burst(320, 185, { n: 18, colours: ['#4ade80', '#fde047'] });
      toast('Snip, snip! Trimmed dead twigs so healthy new shoots can sprout!', 2400);
      checkHealed();
    } else {
      toast('No dead twigs to trim here!', 1800);
    }
    renderPanel();
    return;
  }
}

function setLightLevel(lvl) {
  state.light = lvl;
  sfx('click-switch');
  const p = currentPlant();
  if (state.remaining.has('pale')) {
    if (lvl === p.needLight) {
      state.remaining.delete('pale');
      state.discovered.add('pale');
      fx.burst(320, 165, { n: 22, colours: ['#fde047', '#86efac'] });
      toast(`Perfect light (${LIGHT_LABELS[lvl]})! Chlorophyll is glowing green again!`, 2400);
      checkHealed();
    } else {
      toast(`${p.name} prefers ${LIGHT_LABELS[p.needLight]}!`, 2200);
    }
  } else if (lvl !== p.needLight) {
    toast(`Tip: ${p.name} likes ${LIGHT_LABELS[p.needLight]} best.`, 1900);
  }
  renderPanel();
}

function makeCertificateThumb() {
  const p = currentPlant();
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = 320;
  const ctx = c.getContext('2d');
  // Parchment certificate background
  ctx.fillStyle = '#fffdf5';
  ctx.fillRect(0, 0, 480, 320);
  ctx.strokeStyle = '#2f9e5b';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 460, 300);
  ctx.strokeStyle = '#d4a84f';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 440, 280);

  // Copy plant canvas crop on left
  if (stageObj?.canvas) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(34, 62, 185, 200, 14);
    ctx.clip();
    ctx.drawImage(stageObj.canvas, 0, 0, stageObj.canvas.width, stageObj.canvas.height, 14, 52, 230, 215);
    ctx.restore();
    ctx.strokeStyle = '#2f9e5b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(34, 62, 185, 200, 14);
    ctx.stroke();
  }

  ctx.fillStyle = '#1c3224';
  ctx.font = '700 22px sans-serif';
  ctx.fillText('PLANT DOCTOR CERTIFICATE', 34, 48);

  ctx.fillStyle = '#217a45';
  ctx.font = '700 20px sans-serif';
  ctx.fillText(`${p.name} the ${p.species}`, 236, 108);
  ctx.fillStyle = '#475569';
  ctx.font = 'italic 14px sans-serif';
  ctx.fillText(p.latin, 236, 130);

  ctx.fillStyle = '#1c3224';
  ctx.font = '600 14px sans-serif';
  ctx.fillText(state.healedNow ? 'Status: 100% Blooming Healthy!' : `Clinic Progress: ${Math.round(healthRatio() * 100)}%`, 236, 166);
  ctx.fillText(`Patients Healed: ${healedSet.size} / ${PLANTS.length}`, 236, 192);

  // Gold clinic seal
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(395, 244, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#78350f';
  ctx.font = '700 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CERTIFIED', 395, 240);
  ctx.fillText('BOTANIST', 395, 255);
  return c.toDataURL('image/png', 0.9);
}

async function keepCertificate() {
  const p = currentPlant();
  await keep('plantbadge', {
    title: `${p.name} — Plant Doctor Certificate`,
    thumb: makeCertificateThumb(),
    data: {
      plantId: p.id,
      species: p.species,
      healed: state.healedNow,
      totalHealed: healedSet.size,
    },
  });
}

// ---------- UI skeleton
const topBar = h('div', { class: 'pd-top' });
const tabBar = h('div', { class: 'pd-tabs' });
const mainArea = h('div');
const stageBox = h('div', { class: 'pd-stage' });
const panelBox = h('div', { class: 'pd-panel' });
const tipBox = h('div', { class: 'pd-tip' });

$('#main').append(
  h('div', { class: 'wrap' },
    topBar,
    tabBar,
    mainArea,
    tipBox,
  ),
);

function renderTop() {
  topBar.replaceChildren(
    h('div',
      h('h1', 'The Plant Doctor'),
      h('p', { style: 'margin:2px 0 0;color:#385944' }, 'Examine each potted plant with your magnifying glass & meter, then nurse it back to bloom!'),
    ),
    h('span', { class: 'pd-badge' }, `🌿 ${healedSet.size} / ${PLANTS.length} Healed`),
  );
}

function renderTabs() {
  tabBar.replaceChildren(
    h('button', {
      type: 'button', class: 'pd-tab', 'aria-pressed': String(state.tab === 'clinic'),
      onclick: () => { state.tab = 'clinic'; sfx('page'); renderAll(); },
    }, `🩺 Clinic Table (${currentPlant().name})`),
    h('button', {
      type: 'button', class: 'pd-tab', 'aria-pressed': String(state.tab === 'logbook'),
      onclick: () => { state.tab = 'logbook'; sfx('page'); renderAll(); },
    }, `📖 Waiting Room & Logbook (${healedSet.size}/${PLANTS.length})`),
  );
}

function renderMainLayout() {
  if (state.tab === 'clinic') {
    mainArea.replaceChildren(
      h('div', { class: 'pd-grid' },
        h('div', { class: 'pd-stage-card' }, stageBox),
        panelBox,
      ),
    );
    renderPanel();
  } else {
    mainArea.replaceChildren(
      h('div', { class: 'pd-roster' },
        PLANTS.map((p, idx) => h('button', {
          type: 'button',
          class: `pd-card${healedSet.has(p.id) ? ' healed' : ''}`,
          'aria-pressed': String(idx === state.plantIdx),
          onclick: () => { sfx('open'); loadPlant(idx); },
        },
          h('span', { class: 'pd-emoji' }, p.emoji),
          h('strong', p.name),
          h('small', { style: 'color:#4b6354' }, p.species),
          h('small', { style: healedSet.has(p.id) ? 'color:#166534;font-weight:700' : 'color:#b45309;font-weight:700' },
            healedSet.has(p.id) ? '✓ Healed & Blooming' : `${p.symptoms.length} symptom${p.symptoms.length > 1 ? 's' : ''}`),
        )),
      ),
    );
  }
}

function renderPanel() {
  if (state.tab !== 'clinic') return;
  const p = currentPlant();
  const pct = Math.round(healthRatio() * 100);

  // Doctor's Chart checklist
  const symRows = p.symptoms.map((sym) => {
    const info = SYMPTOM_INFO[sym];
    const fixed = !state.remaining.has(sym);
    const seen = state.discovered.has(sym) || fixed;
    if (fixed) {
      return h('div', { class: 'pd-sym fixed' }, h('span', `✓ ${info.label}`), h('span', 'Cured!'));
    }
    if (seen) {
      return h('div', { class: 'pd-sym' }, h('span', `⚠️ ${info.label}`), h('span', `Use ${info.fixName}`));
    }
    return h('div', { class: 'pd-sym hidden' }, h('span', '❓ Unchecked symptom'), h('span', 'Inspect with 🔍 or 🌡️'));
  });

  const soilText = !state.meterChecked
    ? 'Tap the pot with Moisture Meter to test'
    : state.remaining.has('thirsty')
      ? 'DRY (12%) — Needs Water!'
      : state.remaining.has('soggy')
        ? 'SOGGY (96%) — Too Wet!'
        : 'MOIST (58%) — Just Right!';

  panelBox.replaceChildren(
    h('div', { style: 'display:flex;justify-content:space-between;align-items:baseline;gap:8px' },
      h('h2', `${p.emoji} ${p.name}`),
      h('small', { style: 'color:#4d6b57;font-style:italic' }, p.latin),
    ),
    h('div', { class: 'pd-quote' }, state.healedNow ? `“Thank you, Doctor! I feel bright, bouncy, and ready to bloom!”` : p.quote),
    h('div', { class: 'pd-meter' },
      h('span', 'Health'),
      h('div', { class: 'pd-bar' }, h('i', { style: `width:${pct}%` })),
      h('span', `${pct}%`),
    ),
    h('div', { class: 'pd-chart' },
      h('strong', { style: 'font-size:.86rem;color:#6b4e16' }, `📋 Patient Chart — ${p.species} (Prefers ${LIGHT_LABELS[p.needLight]})`),
      ...symRows,
      h('small', { style: 'color:#475569' }, `🌡️ Soil Gauge: ${soilText}`),
    ),
    h('div', { class: 'pd-tools' },
      h('button', {
        type: 'button', class: 'pd-tool', 'aria-pressed': String(state.tool === 'loupe'),
        onclick: () => { state.tool = 'loupe'; sfx('tap'); renderPanel(); },
      }, '🔍 Magnifying Glass', h('small', 'Move over plant to spot clues')),
      h('button', {
        type: 'button', class: 'pd-tool', 'aria-pressed': String(state.tool === 'meter'),
        onclick: () => {
          state.tool = 'meter';
          state.meterChecked = true;
          sfx('sonar');
          if (state.remaining.has('thirsty')) discoverSymptom('thirsty');
          if (state.remaining.has('soggy')) discoverSymptom('soggy');
          renderPanel();
        },
      }, '🌡️ Moisture Meter', h('small', 'Check dry or soggy soil')),
      h('button', { type: 'button', class: 'pd-tool', onclick: () => applyTreatment('water') }, '🚿 Watering Can', h('small', 'Hydrate thirsty roots')),
      h('button', { type: 'button', class: 'pd-tool', onclick: () => applyTreatment('dry') }, '🧻 Aerate & Dry', h('small', 'Fix soggy wet soil')),
      h('button', { type: 'button', class: 'pd-tool', onclick: () => applyTreatment('repot') }, '🪴 Bigger Pot', h('small', 'Cure rootbound roots')),
      h('button', { type: 'button', class: 'pd-tool', onclick: () => applyTreatment('ladybugs') }, '🐞 Ladybugs', h('small', 'Natural aphid eaters')),
      h('button', { type: 'button', class: 'pd-tool', onclick: () => applyTreatment('prune') }, '✂️ Pruning Shears', h('small', 'Trim dead twigs')),
    ),
    h('div', { style: 'display:grid;gap:6px' },
      h('strong', { style: 'font-size:.85rem;color:#385944' }, '🪟 Clinic Window Blinds (Sunlight):'),
      h('div', { style: 'display:grid;grid-template-columns:repeat(3,1fr);gap:6px' },
        ['shade', 'indirect', 'full'].map((lvl) => h('button', {
          type: 'button', class: 'pd-tool', style: 'text-align:center;padding:8px 6px',
          'aria-pressed': String(state.light === lvl),
          onclick: () => setLightLevel(lvl),
        }, LIGHT_LABELS[lvl])),
      ),
    ),
    h('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;align-items:center' },
      button('← Prev', () => { sfx('page'); loadPlant((state.plantIdx + PLANTS.length - 1) % PLANTS.length); }, { class: 'btn soft' }),
      button('Next Patient →', () => { sfx('page'); loadPlant((state.plantIdx + 1) % PLANTS.length); }),
      button('🏅 Keep Certificate', () => keepCertificate(), { class: 'btn soft' }),
    ),
  );
}

function renderTip() {
  const p = currentPlant();
  tipBox.replaceChildren(
    h('p', h('strong', `Botany Fact (${p.species}): `), p.fact),
    sayButton(() => `${p.name} the ${p.species}. ${p.fact}`),
  );
}

function renderAll() {
  renderTop();
  renderTabs();
  renderMainLayout();
  renderTip();
}

// ---------- Canvas drawing
function drawClinicRoom(ctx) {
  // Wall
  const wallG = ctx.createLinearGradient(0, 0, 0, WORLD_H);
  wallG.addColorStop(0, '#eef8ef');
  wallG.addColorStop(1, '#d7edd9');
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  // Sunny window in background
  const skyCol = state.light === 'full' ? '#7dd3fc' : state.light === 'indirect' ? '#bae6fd' : '#94a3b8';
  ctx.fillStyle = skyCol;
  ctx.beginPath();
  ctx.roundRect(110, 22, 420, 215, 16);
  ctx.fill();

  // Fluffy cloud or sun in window
  if (state.light === 'full') {
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(465, 72, 26, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath();
  ctx.arc(190, 82, 20, 0, Math.PI * 2);
  ctx.arc(215, 76, 25, 0, Math.PI * 2);
  ctx.arc(242, 84, 18, 0, Math.PI * 2);
  ctx.fill();

  // Blinds drawn down for shade/indirect
  const blindH = state.light === 'shade' ? 165 : state.light === 'indirect' ? 85 : 22;
  ctx.fillStyle = '#e7d7be';
  ctx.fillRect(110, 22, 420, blindH);
  ctx.strokeStyle = '#c5af8b';
  ctx.lineWidth = 2;
  for (let y = 34; y < 22 + blindH; y += 16) {
    ctx.beginPath();
    ctx.moveTo(110, y);
    ctx.lineTo(530, y);
    ctx.stroke();
  }

  // Window frame
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.roundRect(110, 22, 420, 215, 16);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(320, 22);
  ctx.lineTo(320, 237);
  ctx.stroke();

  // Slanted sunbeams
  if (state.light !== 'shade') {
    ctx.save();
    ctx.fillStyle = state.light === 'full' ? 'rgba(254, 240, 138, 0.25)' : 'rgba(254, 249, 195, 0.14)';
    ctx.beginPath();
    ctx.moveTo(220, 40);
    ctx.lineTo(520, 40);
    ctx.lineTo(440, 390);
    ctx.lineTo(130, 390);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Wooden examination table
  const tbl = ctx.createLinearGradient(0, 322, 0, WORLD_H);
  tbl.addColorStop(0, '#c8925b');
  tbl.addColorStop(1, '#9c6838');
  ctx.fillStyle = tbl;
  ctx.fillRect(0, 322, WORLD_W, WORLD_H - 322);
  ctx.fillStyle = '#dfb07c';
  ctx.fillRect(0, 322, WORLD_W, 9);
}

function drawPotAndPlant(ctx, p, zoomMode = false) {
  const droop = state.remaining.has('thirsty') ? 0.52 : state.remaining.has('soggy') ? 0.28 : 0;
  const pale = state.remaining.has('pale');
  const rootbound = state.remaining.has('rootbound');
  const soggy = state.remaining.has('soggy');
  const overgrown = state.remaining.has('overgrown');
  const aphids = state.remaining.has('aphids');
  const sway = Math.sin(animT * 2.2) * (state.healedNow ? 4 : 1.5);
  const bloom = state.bloomProg;

  // Pot dimensions (bigger if repotted!)
  const potW = state.potUpgraded ? 148 : 114;
  const potH = state.potUpgraded ? 96 : 80;
  const potTopY = 352 - potH;

  // Soggy saucer puddle
  if (soggy) {
    ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.beginPath();
    ctx.ellipse(320, 355, potW * 0.72, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Terracotta saucer
  ctx.fillStyle = '#9a4d30';
  ctx.beginPath();
  ctx.ellipse(320, 354, potW * 0.56, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rootbound poking white roots!
  if (rootbound) {
    ctx.strokeStyle = '#f8f0dc';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(320 + i * 14, 348);
      ctx.quadraticCurveTo(320 + i * 21, 360 + Math.abs(i) * 2, 320 + i * 26, 356 + (i % 2) * 8);
      ctx.stroke();
    }
  }

  // Pot body
  const potColor = state.potUpgraded ? '#d47448' : p.pot;
  ctx.fillStyle = potColor;
  ctx.beginPath();
  ctx.moveTo(320 - potW * 0.48, potTopY);
  ctx.lineTo(320 + potW * 0.48, potTopY);
  ctx.lineTo(320 + potW * 0.36, 352);
  ctx.lineTo(320 - potW * 0.36, 352);
  ctx.closePath();
  ctx.fill();
  // Pot rim
  ctx.fillStyle = potColor;
  ctx.beginPath();
  ctx.roundRect(320 - potW * 0.54, potTopY - 8, potW * 1.08, 18, 7);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.16)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Soil surface color reflects moisture
  ctx.fillStyle = soggy ? '#2b1e16' : state.remaining.has('thirsty') ? '#b69b7a' : '#573c28';
  ctx.beginPath();
  ctx.ellipse(320, potTopY, potW * 0.46, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Plant foliage color shifts pale yellowish if sun-stressed
  const leafCol = pale ? '#b8c97a' : p.leaf;
  const stemBaseX = 320;
  const stemBaseY = potTopY + 1;

  ctx.save();
  ctx.translate(stemBaseX, stemBaseY);

  // Species-distinct procedural botanical drawing!
  if (p.art === 'cactus' || p.art === 'cactusbloom') {
    const lean = droop * 14;
    ctx.fillStyle = leafCol;
    ctx.beginPath();
    ctx.roundRect(-24 + lean * 0.3, -145, 48, 148, 24);
    ctx.fill();
    // Cactus arms
    ctx.beginPath();
    ctx.roundRect(-58 + lean * 0.4, -108, 38, 22, 11);
    ctx.roundRect(-58 + lean * 0.4, -140, 22, 48, 11);
    ctx.roundRect(20 + lean * 0.4, -88, 38, 22, 11);
    ctx.roundRect(36 + lean * 0.4, -125, 22, 52, 11);
    ctx.fill();
    // Ribs & tiny spines
    ctx.strokeStyle = 'rgba(0,0,0,0.16)';
    ctx.lineWidth = 2;
    for (const rx of [-10, 0, 10]) {
      ctx.beginPath();
      ctx.moveTo(rx, -4);
      ctx.lineTo(rx + lean * 0.3, -138);
      ctx.stroke();
    }
    if (bloom > 0.1 || state.healedNow) {
      const r = 10 + bloom * 11;
      for (let i = 0; i < 7; i++) {
        const a = (i * Math.PI * 2) / 7 + animT * 0.4;
        ctx.fillStyle = p.petal;
        ctx.beginPath();
        ctx.ellipse(lean * 0.3 + Math.cos(a) * r, -150 + Math.sin(a) * r * 0.65, r * 0.55, r * 0.36, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(lean * 0.3, -150, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (p.art === 'fern' || p.art === 'aloe' || p.art === 'jade') {
    const count = p.art === 'fern' ? 9 : 7;
    for (let i = 0; i < count; i++) {
      const t = (i / (count - 1)) * 2 - 1;
      const ang = t * 1.05 + droop * t * 0.65;
      const len = (p.art === 'fern' ? 128 : 108) - Math.abs(t) * 24;
      ctx.save();
      ctx.rotate(ang + sway * 0.012);
      ctx.fillStyle = leafCol;
      ctx.beginPath();
      if (p.art === 'aloe') {
        ctx.moveTo(-11, 0);
        ctx.quadraticCurveTo(-8, -len * 0.6, 0, -len);
        ctx.quadraticCurveTo(8, -len * 0.6, 11, 0);
      } else {
        ctx.ellipse(0, -len * 0.5, p.art === 'jade' ? 18 : 14, len * 0.52, 0, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.restore();
    }
    if (state.healedNow && p.art !== 'fern') {
      ctx.fillStyle = p.petal;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.arc(i * 22 + sway, -124 + Math.abs(i) * 8, 7 + bloom * 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (p.art === 'bonsai') {
    // Gnarled bonsai trunk
    ctx.strokeStyle = '#6b4423';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-24, -40, 32, -70, -6 + sway * 0.4, -120);
    ctx.stroke();
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(8, -62);
    ctx.lineTo(54, -84);
    ctx.moveTo(-10, -82);
    ctx.lineTo(-56, -98);
    ctx.stroke();
    // Cloud foliage pads
    const pads = [[-56, -104, 34], [54, -90, 32], [-4 + sway * 0.5, -134, 42]];
    ctx.fillStyle = leafCol;
    for (const [px, py, pr] of pads) {
      ctx.beginPath();
      ctx.ellipse(px, py + droop * 14, pr, pr * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (p.art === 'flytrap' || p.art === 'pitcher') {
    const heads = [[-46, -110], [0, -138], [48, -105]];
    heads.forEach(([hx, hy], idx) => {
      const tx = hx + sway * (idx === 1 ? 1 : 0.7);
      const ty = hy + droop * 34;
      ctx.strokeStyle = leafCol;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(tx * 0.35, ty * 0.55, tx, ty);
      ctx.stroke();
      if (p.art === 'flytrap') {
        const chomp = 0.25 + Math.abs(Math.sin(animT * 2 + idx)) * (state.healedNow ? 0.35 : 0.08);
        ctx.save();
        ctx.translate(tx, ty);
        ctx.fillStyle = leafCol;
        ctx.beginPath();
        ctx.arc(0, 0, 22, chomp, Math.PI * 2 - chomp);
        ctx.lineTo(0, 0);
        ctx.fill();
        ctx.fillStyle = p.petal;
        ctx.beginPath();
        ctx.arc(2, 0, 14, chomp + 0.2, Math.PI * 2 - chomp - 0.2);
        ctx.lineTo(0, 0);
        ctx.fill();
        ctx.restore();
      } else {
        // Hanging pitcher cup
        ctx.fillStyle = p.petal;
        ctx.beginPath();
        ctx.ellipse(tx, ty + 20, 14, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = leafCol;
        ctx.beginPath();
        ctx.ellipse(tx, ty - 2, 16, 6, -0.2, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  } else {
    // Classic stemmed flowering plant (sunflower, orchid, rose, strawberry, monstera, lavender, basil, dandelion, mimosa, lotus)
    const tipX = sway + droop * 42;
    const tipY = -148 + droop * 46;
    ctx.strokeStyle = leafCol;
    ctx.lineWidth = p.art === 'sunflower' ? 9 : 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(tipX * 0.35, -75, tipX, tipY);
    ctx.stroke();

    // Side leaves (mimosa folds when tapped!)
    const fold = p.art === 'mimosa' ? state.shyFold : 0;
    const leafPairs = [[-1, -46], [1, -64], [-1, -92], [1, -104]];
    for (const [side, ly] of leafPairs) {
      ctx.save();
      ctx.translate(tipX * (-ly / 150) * 0.45, ly + droop * 14);
      ctx.rotate(side * (0.65 - fold * 0.55) + droop * side * 0.5);
      ctx.fillStyle = leafCol;
      ctx.beginPath();
      ctx.ellipse(side * 24, 0, 26 * (1 - fold * 0.45), p.art === 'monstera' ? 18 : 12, 0, 0, Math.PI * 2);
      ctx.fill();
      if (p.art === 'monstera') {
        ctx.fillStyle = '#eef8ef';
        ctx.beginPath();
        ctx.arc(side * 22, -4, 3.2, 0, Math.PI * 2);
        ctx.arc(side * 32, 3, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Flower / berries / bloom head
    const headScale = 0.55 + healthRatio() * 0.55 + bloom * 0.12;
    ctx.save();
    ctx.translate(tipX, tipY);
    ctx.scale(headScale, headScale);
    if (p.art === 'lavender') {
      for (let k = -24; k <= 12; k += 8) {
        ctx.fillStyle = p.petal;
        ctx.beginPath();
        ctx.ellipse(-6, k, 7, 5, -0.3, 0, Math.PI * 2);
        ctx.ellipse(6, k + 2, 7, 5, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (p.art === 'strawberry') {
      // White blossoms + ripe red strawberries!
      for (const [bx, by] of [[-24, 24], [24, 28]]) {
        ctx.fillStyle = state.healedNow ? '#ef4444' : '#86efac';
        ctx.beginPath();
        ctx.ellipse(bx, by, 10, 13, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 11, Math.sin(a) * 11, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const petals = p.art === 'sunflower' || p.art === 'dandelion' ? 12 : p.art === 'lotus' ? 9 : 6;
      for (let i = 0; i < petals; i++) {
        const a = (i * Math.PI * 2) / petals + animT * 0.15;
        ctx.fillStyle = p.petal;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 20, Math.sin(a) * 20, 14, 8, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = p.art === 'sunflower' ? '#78350f' : '#fde047';
      ctx.beginPath();
      ctx.arc(0, 0, p.art === 'sunflower' ? 15 : 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Overgrown brown crispy twigs
  if (overgrown) {
    ctx.strokeStyle = '#78512a';
    ctx.lineWidth = 3.5;
    for (const [ax, ay, bx, by] of [[-12, -45, -72, -62], [14, -60, 76, -82], [-8, -95, -62, -132], [10, -90, 68, -124]]) {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + (bx > 0 ? 14 : -14), by - 12);
      ctx.stroke();
    }
  }

  // Cheeky crawling aphids! (extra clear inside magnifying glass!)
  if (aphids) {
    const spots = [[-16, -54], [22, -74], [-28, -96], [10, -118], [32, -52], [-6, -80]];
    for (let i = 0; i < spots.length; i++) {
      const [ax, ay] = spots[i];
      const wig = Math.sin(animT * 6 + i * 2) * 3;
      ctx.fillStyle = zoomMode ? '#84cc16' : '#65a30d';
      ctx.beginPath();
      ctx.ellipse(ax + wig, ay, zoomMode ? 5 : 3.2, zoomMode ? 3.5 : 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
      if (zoomMode) {
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(ax + wig + 3, ay - 1, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Cute smiling plant face on pot once healed!
  if (state.healedNow) {
    ctx.fillStyle = '#1c3224';
    ctx.beginPath();
    ctx.arc(-14, 34, 3.2, 0, Math.PI * 2);
    ctx.arc(14, 34, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1c3224';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 38, 10, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }

  ctx.restore();
}

function drawLoupe(ctx, p) {
  if (state.tool !== 'loupe' || !pointer.inside) return;
  const r = 56;
  ctx.save();
  ctx.beginPath();
  ctx.arc(pointer.x, pointer.y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(pointer.x, pointer.y);
  ctx.scale(1.85, 1.85);
  ctx.translate(-pointer.x, -pointer.y);
  drawClinicRoom(ctx);
  drawPotAndPlant(ctx, p, true);
  ctx.restore();

  // Glass rim & wooden handle
  ctx.save();
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(pointer.x, pointer.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(pointer.x - 12, pointer.y - 12, r * 0.62, -2.5, -1.6);
  ctx.stroke();
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(pointer.x + r * 0.72, pointer.y + r * 0.72);
  ctx.lineTo(pointer.x + r * 1.25, pointer.y + r * 1.25);
  ctx.stroke();
  ctx.restore();
}

function drawMoistureDial(ctx) {
  // Brass soil moisture meter badge in top-left corner of clinic
  const x = 58, y = 62;
  ctx.save();
  ctx.fillStyle = '#fffdf5';
  ctx.beginPath();
  ctx.arc(x, y, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 4;
  ctx.stroke();
  // Colored zones: Dry (red), Good (green), Soggy (blue)
  const arcs = [[-2.4, -1.7, '#ef4444'], [-1.7, -1.1, '#22c55e'], [-1.1, -0.4, '#3b82f6']];
  for (const [a, b, c] of arcs) {
    ctx.strokeStyle = c;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(x, y + 6, 24, a, b);
    ctx.stroke();
  }
  const needleAng = !state.meterChecked ? -2.4
    : state.remaining.has('thirsty') ? -2.15
      : state.remaining.has('soggy') ? -0.68
        : -1.42;
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y + 8);
  ctx.lineTo(x + Math.cos(needleAng) * 23, y + 8 + Math.sin(needleAng) * 23);
  ctx.stroke();
  ctx.fillStyle = '#1e293b';
  ctx.font = '700 9px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SOIL', x, y + 25);
  ctx.restore();
}

function inspectAt(wx, wy) {
  const p = currentPlant();
  if (p.art === 'mimosa' && Math.hypot(wx - 320, wy - 200) < 95) {
    state.shyFold = 1;
  }
  if (state.tool === 'meter' && Math.hypot(wx - 320, wy - 305) < 95) {
    state.meterChecked = true;
    sfx('sonar');
    if (state.remaining.has('thirsty')) discoverSymptom('thirsty');
    if (state.remaining.has('soggy')) discoverSymptom('soggy');
    renderPanel();
    return;
  }
  if (state.tool === 'loupe') {
    // Check regions to reveal clues
    if (wy > 325 && Math.abs(wx - 320) < 95 && state.remaining.has('rootbound')) discoverSymptom('rootbound');
    if (wy > 250 && wy < 365 && Math.abs(wx - 320) < 95) {
      if (state.remaining.has('soggy')) discoverSymptom('soggy');
      if (state.remaining.has('thirsty')) discoverSymptom('thirsty');
    }
    if (wy > 100 && wy < 275 && Math.abs(wx - 320) < 110) {
      if (state.remaining.has('aphids')) discoverSymptom('aphids');
      if (state.remaining.has('pale')) discoverSymptom('pale');
      if (state.remaining.has('overgrown')) discoverSymptom('overgrown');
      if (state.remaining.has('thirsty')) discoverSymptom('thirsty');
    }
  }
}

stageObj = stage(stageBox, (ctx, w, h, dt) => {
  canvasRect = { w, h };
  animT += dt;
  if (state.healedNow) state.bloomProg = Math.min(1, state.bloomProg + dt * 1.4);
  if (state.shyFold > 0) state.shyFold = Math.max(0, state.shyFold - dt * 0.45);

  const p = currentPlant();

  ctx.save();
  ctx.scale(w / WORLD_W, h / WORLD_H);

  drawClinicRoom(ctx);
  drawPotAndPlant(ctx, p, false);

  // Water / dust droplets
  droplets = droplets.filter((d) => (d.life -= dt) > 0);
  for (const d of droplets) {
    d.y += d.vy * dt;
    ctx.fillStyle = d.c;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Snipped twigs falling
  snips = snips.filter((s) => (s.life -= dt) > 0);
  for (const s of snips) {
    s.vy += 280 * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.rot += dt * 5;
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.rot);
    ctx.strokeStyle = '#78512a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.lineTo(10, 0);
    ctx.stroke();
    ctx.restore();
  }

  // Animated flying ladybugs
  ladybugs = ladybugs.filter((b) => (b.life -= dt) > 0);
  for (const b of ladybugs) {
    b.x += (b.tx - b.x) * dt * 2.5 + Math.sin(animT * 10) * 1.2;
    b.y += (b.ty - b.y) * dt * 2.5 + Math.cos(animT * 9) * 1.2;
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(b.x, b.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(b.x + 4, b.y, 2.5, 0, Math.PI * 2);
    ctx.arc(b.x - 1, b.y - 2, 1.3, 0, Math.PI * 2);
    ctx.arc(b.x - 2, b.y + 2, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  drawMoistureDial(ctx);
  drawLoupe(ctx, p);
  fx.draw(ctx, dt);

  ctx.restore();
});

// Pointer hover & drag for magnifying glass and tapping plant
stageObj.canvas.addEventListener('pointermove', (e) => {
  const r = stageObj.canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / Math.max(1, r.width)) * WORLD_W;
  pointer.y = ((e.clientY - r.top) / Math.max(1, r.height)) * WORLD_H;
  pointer.inside = true;
  if (state.tool === 'loupe') inspectAt(pointer.x, pointer.y);
});
stageObj.canvas.addEventListener('pointerleave', () => { pointer.inside = false; });

drag(stageObj.canvas, {
  down(cx, cy) {
    const wx = (cx / Math.max(1, canvasRect.w)) * WORLD_W;
    const wy = (cy / Math.max(1, canvasRect.h)) * WORLD_H;
    pointer = { x: wx, y: wy, inside: true };
    inspectAt(wx, wy);
    return true;
  },
  move(cx, cy) {
    const wx = (cx / Math.max(1, canvasRect.w)) * WORLD_W;
    const wy = (cy / Math.max(1, canvasRect.h)) * WORLD_H;
    pointer = { x: wx, y: wy, inside: true };
    inspectAt(wx, wy);
  },
  up() {},
});

loadPlant(0);
