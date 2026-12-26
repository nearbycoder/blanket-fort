import { h, $, ready, stage, button, save, sound, modal, sayButton, keep, api, toast, rnd, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { DOMES, PLANTS, drawPlant } from './plants.js';

await ready;

const fx = sparks();
let pressed = new Set(await save.get('pressed', []));
let domeIdx = 0;
let tool = 'inspect'; // 'inspect' | 'water' | 'mist' | 'pollinate'
let cardOpen = false;
let W = 900, H = 600, t = 0;
let raindrops = Array.from({ length: 48 }, () => ({ x: Math.random(), y: Math.random(), len: rnd(12, 24), vy: rnd(180, 310) }));
let plantState = new Map(); // id -> { bloom, react, cared }
let activeBees = [];

const getState = (id) => {
  if (!plantState.has(id)) plantState.set(id, { bloom: 0.45, react: 0, cared: false });
  return plantState.get(id);
};

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const domePill = h('div', { class: 'pill' });
const herbPill = h('div', { class: 'pill' });
const plantCard = h('div', { class: 'plant-card', hidden: true });

function updateHud() {
  const d = DOMES[domeIdx];
  domePill.replaceChildren(
    `${d.name} Dome`,
    h('small', d.temp),
  );
  herbPill.replaceChildren(
    `Herbarium: ${pressed.size}/${PLANTS.length}`,
    h('small', 'Water, mist, pollinate & press!'),
  );
}

// Render an authentic pressed Victorian Herbarium botanical card!
function renderPressedSheet(p) {
  const cv = h('canvas', { width: 320, height: 240 });
  const c = cv.getContext('2d');
  // Warm cream herbarium paper
  c.fillStyle = '#f8f0dc';
  c.fillRect(0, 0, 320, 240);
  c.strokeStyle = '#9c8b6d'; c.lineWidth = 3;
  c.strokeRect(8, 8, 304, 224);
  c.strokeStyle = '#c4b494'; c.lineWidth = 1;
  c.strokeRect(14, 14, 292, 212);

  // Draw pressed plant specimen
  c.save();
  c.translate(160, 178);
  c.scale(1.65, 1.5);
  drawPlant(c, p, 0.5, { bloom: 1, react: 0 });
  c.restore();

  // Victorian linen mounting tape strips!
  c.fillStyle = '#e8dec2cc';
  c.save(); c.translate(148, 152); c.rotate(-0.2); c.fillRect(-18, -4, 36, 8); c.restore();
  c.save(); c.translate(174, 120); c.rotate(0.25); c.fillRect(-14, -4, 28, 8); c.restore();

  // Specimen label in corner
  c.fillStyle = '#fffaf0';
  c.fillRect(194, 174, 108, 46);
  c.strokeStyle = '#9c8b6d'; c.lineWidth = 1.5;
  c.strokeRect(194, 174, 108, 46);
  c.fillStyle = '#243022'; c.font = '700 10px Andika, sans-serif';
  c.fillText(p.name.slice(0, 17), 200, 190);
  c.font = 'italic 9px serif';
  c.fillText(p.latin.slice(0, 20), 200, 203);
  c.font = '400 8.5px Andika, sans-serif';
  c.fillText(p.origin, 200, 215);
  return cv;
}

function openPlantCard(p) {
  const d = DOMES.find((x) => x.id === p.dome) ?? DOMES[0];
  const cv = renderPressedSheet(p);
  const thumb = cv.toDataURL('image/webp', 0.85);
  const isPressed = pressed.has(p.id);

  cardOpen = true;
  plantCard.hidden = false;
  plantCard.replaceChildren(
    h('img', { src: thumb, alt: p.name }),
    h('h3', p.name),
    h('div', { class: 'latin' }, `${p.latin} · ${p.origin}`),
    h('div', { class: 'care-tags' },
      h('span', { class: 'ctag' }, `${d.name} Dome`),
      h('span', { class: 'ctag' }, `Loves: ${p.need}`),
    ),
    h('p', p.fact),
    h('div', { class: 'row', style: 'justify-content:center' },
      sayButton(() => `${p.name}, from ${p.origin}. ${p.fact}`),
      button(isPressed ? 'In Herbarium ✓' : 'Press into Herbarium', () => {
        if (!pressed.has(p.id)) {
          pressed.add(p.id);
          save.set('pressed', [...pressed]);
          sfx('stamp');
          if (pressed.size === PLANTS.length) sound.win();
          else sound.good();
          toast(`Pressed ${p.name} into your Herbarium! (${pressed.size}/${PLANTS.length})`);
          updateHud();
          openPlantCard(p);
        } else {
          sfx('page');
          toast(`${p.name} is already pressed in your Herbarium!`);
        }
      }, { class: isPressed ? 'btn soft' : 'btn' }),
      button('Keep in Backpack', async () => {
        await keep('leafpress', {
          title: p.name,
          thumb,
          data: { id: p.id, name: p.name, latin: p.latin, dome: p.dome },
        });
      }),
      button('Back to Dome', () => { plantCard.hidden = true; cardOpen = false; sfx('tap'); }, { class: 'btn soft' }),
    ),
  );
}

function openHerbarium() {
  sfx('page');
  let filter = 'all';
  const grid = h('div', { class: 'herb-grid' });
  const tabs = [['all', 'All (36)'], ...DOMES.map((d) => [d.id, d.short])];
  const tabEls = tabs.map(([id, label]) => h('button', {
    type: 'button',
    'aria-pressed': String(id === filter),
    onclick: () => {
      filter = id;
      tabEls.forEach((b, i) => b.setAttribute('aria-pressed', String(tabs[i][0] === filter)));
      sfx('tap');
      render();
    },
  }, label));

  const render = () => {
    const list = filter === 'all' ? PLANTS : PLANTS.filter((p) => p.dome === filter);
    grid.replaceChildren(...list.map((p) => {
      const got = pressed.has(p.id);
      const cv = renderPressedSheet(p);
      if (!got) cv.style.filter = 'brightness(0.25) sepia(0.3)';
      const d = DOMES.find((x) => x.id === p.dome);
      return h('button', {
        type: 'button',
        class: `herb-tile ${got ? 'pressed' : ''}`,
        onclick: () => {
          if (!got) {
            sfx('tap');
            toast(`Visit the ${d.name} Dome to inspect and press this plant!`);
            return;
          }
          sfx('page');
          modal(p.name,
            h('img', { src: cv.toDataURL('image/webp', 0.86), alt: p.name, style: 'width:100%;border-radius:12px;margin-bottom:10px' }),
            h('p', h('strong', `${p.latin} · ${p.origin}`)),
            h('p', p.fact),
            h('div', { class: 'row' }, sayButton(() => `${p.name}. ${p.fact}`)),
          );
        },
      }, cv, h('span', got ? p.name : '???'), h('small', d.short));
    }));
  };
  render();
  modal(`Botanical Herbarium (${pressed.size}/${PLANTS.length})`,
    h('p', 'Care for plants across all six glowing Victorian glass domes, then inspect and press specimens into your Herbarium!'),
    h('div', { class: 'herb-tabs' }, tabEls),
    grid,
  );
}

const hud = h('div', { class: 'gh-hud' },
  h('div', { class: 'hud-group' }, domePill, herbPill),
  h('div', { class: 'hud-group' }, button('Herbarium', openHerbarium, { class: 'btn' })),
);

const domeBtns = DOMES.map((d, i) => h('button', {
  type: 'button',
  class: 'dome-btn',
  'aria-pressed': String(i === 0),
  onclick: () => {
    domeIdx = i;
    domeBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    sfx('door');
    updateHud();
    toast(`Entered the ${d.name} Dome (${d.temp})`);
  },
}, d.short));
const domeStrip = h('div', { class: 'dome-strip' }, domeBtns);

const TOOLS = [
  ['inspect', 'Inspect & Press'],
  ['water', 'Watering Can'],
  ['mist', 'Glass Mister'],
  ['pollinate', 'Pollen Brush'],
];
const toolBtns = TOOLS.map(([id, label]) => h('button', {
  type: 'button',
  class: 'tool-btn',
  'aria-pressed': String(id === tool),
  onclick: () => {
    tool = id;
    toolBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(TOOLS[j][0] === tool)));
    sfx('click-switch');
  },
}, label));
const toolDock = h('div', { class: 'tool-dock' }, toolBtns);

view.append(hud, domeStrip, plantCard, toolDock);

// Support opening saved pressed plants from Backpack (#open/<id>)
if (location.hash.startsWith('#open/')) {
  const id = location.hash.slice(6);
  api(`made/${id}`).then((m) => {
    const p = PLANTS.find((x) => x.id === m?.data?.id);
    if (p) openPlantCard(p);
  }).catch(() => {});
}

// ---------- LAYOUT OF 6 PLANTERS PER DOME
function plantPositions(w, hh) {
  const cols = w < 560 ? 2 : 3;
  const rows = 6 / cols;
  const topY = hh * (w < 560 ? 0.36 : 0.48);
  const botY = hh * 0.78;
  const list = PLANTS.filter((p) => p.dome === DOMES[domeIdx].id);
  return list.map((p, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = w * ((col + 0.5) / cols);
    const y = rows === 2 ? (row === 0 ? topY : botY) : (topY + (row / (rows - 1)) * (botY - topY));
    return { p, x, y };
  });
}

function drawVictorianDome(c, w, hh, d) {
  const bg = c.createLinearGradient(0, 0, 0, hh);
  bg.addColorStop(0, d.tint[0]);
  bg.addColorStop(1, d.tint[1]);
  c.fillStyle = bg;
  c.fillRect(0, 0, w, hh);

  // Soft rain streaks sliding down glass panes outside!
  c.strokeStyle = '#ffffff26'; c.lineWidth = 1.6;
  for (const r of raindrops) {
    c.beginPath(); c.moveTo(r.x * w, r.y * hh); c.lineTo(r.x * w - 4, r.y * hh + r.len); c.stroke();
  }

  // Glowing Victorian curved glasshouse ribs & arches!
  c.strokeStyle = '#d9f5e644';
  c.lineWidth = 3;
  c.beginPath();
  c.arc(w * 0.5, hh * 0.86, Math.max(w, hh) * 0.68, Math.PI, 0);
  c.stroke();
  for (let i = 1; i < 6; i++) {
    const x = (i / 6) * w;
    c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(w * 0.5 + (x - w * 0.5) * 0.65, hh * 0.45, x, hh); c.stroke();
  }
  for (let y = hh * 0.22; y < hh * 0.85; y += hh * 0.2) {
    c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(w * 0.5, y - 22, w, y); c.stroke();
  }

  // Sunbeam glow inside dome
  const sg = c.createRadialGradient(w * 0.5, hh * 0.14, 18, w * 0.5, hh * 0.36, Math.max(w, hh) * 0.55);
  sg.addColorStop(0, '#fff7cc33');
  sg.addColorStop(1, 'transparent');
  c.fillStyle = sg;
  c.fillRect(0, 0, w, hh);

  // Botanical conservatory tiled floor
  c.fillStyle = '#24382c';
  c.fillRect(0, hh * 0.78, w, hh * 0.22);
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.35 : dt;

  if (!calm) {
    for (const r of raindrops) {
      r.y = (r.y + (r.vy * dt) / hh) % 1;
      r.x = (r.x - (18 * dt) / w + 1) % 1;
    }
  }

  const d = DOMES[domeIdx];
  drawVictorianDome(c, w, hh, d);

  const slots = plantPositions(w, hh);
  const scale = clamp(Math.min(w / 720, hh / 560), 0.74, 1.12);

  for (const { p, x, y } of slots) {
    const st = getState(p.id);
    if (st.react > 0) st.react = Math.max(0, st.react - dt * 0.45);

    c.save();
    c.translate(x, y);
    c.scale(scale, scale);

    // Terracotta / Victorian conservatory planter pot
    c.fillStyle = d.bench;
    c.beginPath(); c.moveTo(-36, 0); c.lineTo(36, 0); c.lineTo(28, 30); c.lineTo(-28, 30); c.closePath(); c.fill();
    c.fillStyle = '#b57b4a';
    c.beginPath(); c.roundRect(-40, -7, 80, 10, 4); c.fill();
    c.fillStyle = '#3b2618';
    c.beginPath(); c.ellipse(0, -6, 33, 5, 0, 0, Math.PI * 2); c.fill();

    // Draw living specimen!
    c.save();
    c.translate(0, -6);
    drawPlant(c, p, t, st);
    c.restore();

    // Crisp Victorian brass plant nameplate
    const isPressed = pressed.has(p.id);
    c.fillStyle = isPressed ? '#278a5d' : '#f7efd9';
    c.beginPath(); c.roundRect(-62, 34, 124, 24, 9); c.fill();
    c.strokeStyle = isPressed ? '#9ff5c4' : '#8f7d5e'; c.lineWidth = 1.8; c.stroke();
    c.fillStyle = isPressed ? '#fff' : '#24291e';
    c.font = '700 11.5px Andika, sans-serif';
    c.textAlign = 'center';
    c.fillText(isPressed ? `✓ ${p.name}` : p.name, 0, 50);

    c.restore();
  }

  // Visiting golden pollinator bees after using Pollen Brush!
  for (let i = activeBees.length - 1; i >= 0; i--) {
    const b = activeBees[i];
    b.life -= dt;
    b.x += Math.cos(t * 6 + b.phase) * 55 * dt;
    b.y += Math.sin(t * 7 + b.phase) * 32 * dt - 8 * dt;
    if (b.life <= 0) { activeBees.splice(i, 1); continue; }
    c.save();
    c.translate(b.x, b.y);
    c.fillStyle = '#ffd238'; c.beginPath(); c.ellipse(0, 0, 6, 4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#1d1d26'; c.fillRect(-1, -4, 2.5, 8);
    c.fillStyle = '#ffffffcc'; c.beginPath(); c.ellipse(-1, -5, 4, 2.5, 0.3, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  fx.draw(c, dt);
}

const S = stage(view, draw);
updateHud();

S.canvas.addEventListener('pointerdown', (e) => {
  if (cardOpen) return;
  const r = S.canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  const slots = plantPositions(W, H);
  let hit = null, bestD = 78;
  for (const s of slots) {
    const d = Math.hypot(x - s.x, y - (s.y - 26));
    if (d < bestD) { hit = s; bestD = d; }
  }
  if (!hit) return;

  const { p, x: px, y: py } = hit;
  const st = getState(p.id);

  if (tool === 'inspect') {
    sfx('page');
    openPlantCard(p);
  } else if (tool === 'water') {
    sfx('fill', { vol: 0.7 });
    st.bloom = clamp(st.bloom + 0.35, 0.3, 1.15);
    fx.burst(px, py - 42, { n: 18, colours: ['#6ee2ff', '#b8f4ff', '#ffffff'], shapes: ['dot', 'ring'], gravity: 380 });
    fx.words(px, py - 74, p.need === 'water' ? 'Loves water!' : 'Refreshed!', '#9ff0ff', 14);
    if (p.need === 'water') sfx('chime', { vol: 0.65 });
  } else if (tool === 'mist') {
    sfx('bubbles', { vol: 0.7 });
    st.bloom = clamp(st.bloom + 0.3, 0.3, 1.15);
    st.react = 1.4;
    fx.burst(px, py - 46, { n: 22, colours: ['#dffaff', '#a8f5e0', '#ffffff'], shapes: ['dot'], speed: 120, gravity: 40 });
    const msg = p.id === 'mimosa' ? 'Leaves folded shyly!' : p.id === 'flytrap' ? 'SNAP!' : p.need === 'mist' ? 'Loves cool mist!' : 'Misted!';
    if (p.id === 'flytrap') sfx('eat', { vol: 0.75 });
    else if (p.need === 'mist') sfx('chime', { vol: 0.65 });
    fx.words(px, py - 74, msg, '#c8fff0', 14);
  } else if (tool === 'pollinate') {
    sfx('brush', { vol: 0.75 });
    sfx('sparkle', { vol: 0.65 });
    if (p.need === 'pollinate') sfx('bee', { vol: 0.55 });
    st.bloom = 1.15;
    fx.burst(px, py - 56, { n: 20, colours: ['#ffe14d', '#ff9ec4', '#fff5b8'], shapes: ['star', 'dot'], speed: 140, gravity: 60 });
    fx.words(px, py - 78, p.need === 'pollinate' ? 'Full bloom!' : 'Golden pollen!', '#ffe878', 14);
    if (!calm) activeBees.push({ x: px, y: py - 58, phase: rnd(0, 6.28), life: 3.5 });
  }
});

toast('Pick Watering Can, Glass Mister, Pollen Brush or Inspect & Press — and explore all 6 Victorian glass domes!');
