import { h, $, ready, stage, button, save, keep, open as openMade, api, sure, toast, oops, clamp, calm, rnd, pick, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { JARS, BOTANICALS, PROPS, ITEM_MAP, traceJar, drawItem } from './catalog.js';

await ready;
const main = $('#main');
const fx = sparks();

// State
const saved = await save.get('draft', null);
let jarId = JARS.some((j) => j.id === saved?.jarId) ? saved.jarId : 'apothecary';
let layers = saved?.layers ?? { pebbles: true, charcoal: true, soil: true };
let items = Array.isArray(saved?.items) ? saved.items : [
  { id: 'cushion-moss', x: -46, y: 46, scale: 1.15, flip: false },
  { id: 'boston-fern', x: -34, y: 12, scale: 1.15, flip: false },
  { id: 'toadstool', x: 38, y: 38, scale: 1.05, flip: false },
  { id: 'fairy-door', x: 4, y: 32, scale: 1.0, flip: false },
  { id: 'snail', x: -4, y: 54, scale: 0.9, flip: false },
];
let humidity = typeof saved?.humidity === 'number' ? saved.humidity : 0.42;
let timeOfDay = saved?.timeOfDay ?? 'day'; // day | dusk | night
let made = saved?.made ?? {};

let sideTab = 'plants'; // plants | props | critters | jar
let activeTool = 'boston-fern';
let selected = -1;
let past = [];
let t = 0;
let W = 400, H = 400;

// Water-cycle mist & condensation particles
let mistParticles = [];
let droplets = []; // { x, y, r, vy, running }
let granules = []; // tumbling pebbles/charcoal/soil animation

let saveTimer = null;
function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 800);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { jarId, layers, items, humidity, timeOfDay, made });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push({ jarId, layers: { ...layers }, items: items.map((x) => ({ ...x })) });
  if (past.length > 35) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo.');
  jarId = p.jarId; layers = p.layers; items = p.items; selected = -1;
  sfx('undo');
  renderSide(); renderSelBar(); store();
}

// Jar geometry transform on screen
function jarTransform(w = W, hh = H) {
  const cx = w * 0.5;
  const cy = hh * 0.52;
  const s = Math.min((w - 40) / 360, (hh - 120) / 360, 1.28);
  return { cx, cy, s };
}

function toJarLocal(sx, sy) {
  const { cx, cy, s } = jarTransform();
  return [(sx - cx) / s, (sy - cy) / s];
}

// Soil top Y in jar local coords
function soilTopY() {
  let y = 148;
  if (layers.pebbles) y -= 34;
  if (layers.charcoal) y -= 18;
  if (layers.soil) y -= 38;
  return y;
}

// Mist spray bottle!
function sprayMist() {
  sfx('splash', { vol: 0.35, rate: 1.45 });
  sfx('bubbles', { vol: 0.28, rate: 1.25 });
  humidity = clamp(humidity + 0.16, 0, 1);
  for (let i = 0; i < 24; i++) {
    mistParticles.push({
      x: rnd(-40, 40),
      y: rnd(-115, -70),
      vx: rnd(-65, 65),
      vy: rnd(45, 130),
      r: rnd(1.8, 4.5),
      life: rnd(0.6, 1.3),
    });
  }
  // Spawn condensation droplets on the inside glass!
  const addCount = Math.floor(4 + humidity * 6);
  for (let i = 0; i < addCount && droplets.length < 48; i++) {
    droplets.push({
      x: rnd(-104, 104),
      y: rnd(-96, 48),
      r: rnd(1.8, 3.2),
      vy: 0,
      running: false,
    });
  }
  updateHumidityUI();
  store();
}

function pourLayer(key, color) {
  remember();
  layers[key] = !layers[key];
  if (layers[key]) {
    sfx(key === 'pebbles' ? 'marble' : 'dig', { vol: 0.55 });
    for (let i = 0; i < 28; i++) {
      granules.push({
        x: rnd(-46, 46),
        y: rnd(-145, -105),
        vx: rnd(-35, 35),
        vy: rnd(90, 210),
        r: key === 'pebbles' ? rnd(4.5, 7) : rnd(2.5, 4.5),
        col: color,
        life: 1.1,
      });
    }
  } else {
    sfx('pop', { vol: 0.4 });
  }
  renderSide();
  store();
}

// ---------- Drawing the Terrarium Scene
function drawBackdrop(ctx, w, hh) {
  const sky = ctx.createLinearGradient(0, 0, 0, hh);
  if (timeOfDay === 'day') {
    sky.addColorStop(0, '#a6dff5');
    sky.addColorStop(0.65, '#dff6e8');
    sky.addColorStop(1, '#c8e4d0');
  } else if (timeOfDay === 'dusk') {
    sky.addColorStop(0, '#4f468a');
    sky.addColorStop(0.55, '#d48278');
    sky.addColorStop(1, '#f4c482');
  } else {
    sky.addColorStop(0, '#101836');
    sky.addColorStop(0.65, '#1d2d4e');
    sky.addColorStop(1, '#193038');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, hh);

  // Twinkling stars at night / soft sunlight rays by day
  if (timeOfDay === 'night') {
    ctx.fillStyle = '#fff9d6';
    for (let i = 0; i < 26; i++) {
      const sx = (i * 97) % w, sy = (i * 53) % (hh * 0.65);
      const a = calm ? 0.8 : 0.4 + 0.6 * Math.sin(t * 2.2 + i);
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(sx, sy, (i % 3) ? 1.5 : 2.3, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (timeOfDay === 'day') {
    ctx.fillStyle = 'rgba(255, 252, 224, 0.25)';
    ctx.beginPath();
    ctx.moveTo(w * 0.08, 0); ctx.lineTo(w * 0.42, 0);
    ctx.lineTo(w * 0.72, hh); ctx.lineTo(w * 0.22, hh);
    ctx.closePath(); ctx.fill();
  }

  // Cosy wooden windowsill tabletop
  const sillY = hh * 0.75;
  ctx.fillStyle = timeOfDay === 'night' ? '#472d1e' : '#96623d';
  ctx.fillRect(0, sillY, w, hh - sillY);
  ctx.fillStyle = timeOfDay === 'night' ? '#5c3b27' : '#b87d50';
  ctx.fillRect(0, sillY, w, 12);
}

function drawJarScene(ctx, cx, cy, s, dt, interactive = true) {
  const night = timeOfDay === 'night';
  const jar = JARS.find((j) => j.id === jarId) ?? JARS[0];

  ctx.save();
  ctx.translate(cx, cy);

  // Soft shadow on windowsill
  ctx.fillStyle = 'rgba(10, 18, 16, 0.28)';
  ctx.beginPath(); ctx.ellipse(0, 156 * s, 118 * s, 20 * s, 0, 0, 7); ctx.fill();

  // Bell cloche wooden base
  if (jar.base) {
    ctx.fillStyle = '#6c3e20';
    ctx.beginPath(); ctx.roundRect(-134 * s, 136 * s, 268 * s, 24 * s, 10 * s); ctx.fill();
    ctx.fillStyle = '#8f5730';
    ctx.beginPath(); ctx.roundRect(-130 * s, 138 * s, 260 * s, 10 * s, 6 * s); ctx.fill();
  }

  // Back glass tint
  traceJar(ctx, jarId, s);
  ctx.fillStyle = night ? 'rgba(155, 220, 215, 0.14)' : 'rgba(232, 252, 248, 0.34)';
  ctx.fill();

  // Clip interior contents cleanly to jar shape!
  ctx.save();
  traceJar(ctx, jarId, s);
  ctx.clip();

  // Subtle mist haze inside when humid
  if (humidity > 0.25) {
    const haze = ctx.createLinearGradient(0, -150 * s, 0, 100 * s);
    haze.addColorStop(0, `rgba(225, 248, 255, ${(humidity - 0.2) * 0.32})`);
    haze.addColorStop(1, 'rgba(225, 248, 255, 0)');
    ctx.fillStyle = haze;
    ctx.fillRect(-165 * s, -170 * s, 330 * s, 340 * s);
  }

  // ---- Terrarium Strata Layers
  let curY = 154;
  // 1. River Pebbles (drainage)
  if (layers.pebbles) {
    const top = curY - 36;
    ctx.fillStyle = '#9aa09a';
    ctx.fillRect(-165 * s, top * s, 330 * s, 44 * s);
    const pCols = ['#c2c6be', '#828a84', '#d8d4c8', '#707874', '#b0a89c'];
    for (let i = 0; i < 42; i++) {
      const px = (-125 + ((i * 29) % 250)) * s;
      const py = (top + 6 + ((i * 17) % 28)) * s;
      ctx.fillStyle = pCols[i % pCols.length];
      ctx.beginPath(); ctx.ellipse(px, py, (8 + (i % 5)) * s, (5 + (i % 3)) * s, (i % 4) * 0.3, 0, 7); ctx.fill();
    }
    curY = top;
  }

  // 2. Activated Charcoal
  if (layers.charcoal) {
    const top = curY - 18;
    ctx.fillStyle = '#2d3136';
    ctx.fillRect(-165 * s, top * s, 330 * s, 22 * s);
    ctx.fillStyle = '#474d54';
    for (let i = 0; i < 36; i++) {
      const px = (-124 + ((i * 37) % 248)) * s;
      const py = (top + 3 + ((i * 11) % 13)) * s;
      ctx.beginPath(); ctx.arc(px, py, (2.4 + (i % 3)) * s, 0, 7); ctx.fill();
    }
    curY = top;
  }

  // 3. Rich Moss Soil (darkens gently when freshly misted!)
  if (layers.soil) {
    const top = curY - 38;
    ctx.fillStyle = humidity > 0.55 ? '#452b1b' : '#5e3d28';
    ctx.beginPath();
    ctx.moveTo(-165 * s, top * s);
    ctx.quadraticCurveTo(-55 * s, (top - 10) * s, 0, (top - 2) * s);
    ctx.quadraticCurveTo(60 * s, (top + 6) * s, 165 * s, (top - 4) * s);
    ctx.lineTo(165 * s, (curY + 8) * s);
    ctx.lineTo(-165 * s, (curY + 8) * s);
    ctx.closePath();
    ctx.fill();
    // Soil speckles & tiny moss rim
    ctx.fillStyle = '#755036';
    for (let i = 0; i < 30; i++) {
      ctx.beginPath();
      ctx.arc((-118 + (i * 41) % 236) * s, (top + 6 + (i * 19) % 28) * s, 2.2 * s, 0, 7);
      ctx.fill();
    }
    // Lush green surface crust when humid
    if (humidity > 0.3) {
      ctx.strokeStyle = '#4aa85e';
      ctx.lineWidth = 4 * s;
      ctx.beginPath();
      ctx.moveTo(-140 * s, top * s);
      ctx.quadraticCurveTo(-55 * s, (top - 10) * s, 0, (top - 2) * s);
      ctx.quadraticCurveTo(60 * s, (top + 6) * s, 140 * s, (top - 4) * s);
      ctx.stroke();
    }
  }

  // ---- Placed Botanicals, Props & Critters
  items.forEach((it, idx) => {
    ctx.save();
    ctx.translate(it.x * s, it.y * s);
    ctx.scale((it.flip ? -1 : 1) * it.scale * s, it.scale * s);
    drawItem(ctx, it.id, t + idx * 0.7, { night, calm });
    ctx.restore();

    if (interactive && idx === selected) {
      ctx.save();
      ctx.strokeStyle = '#ffd66b';
      ctx.lineWidth = 2.6;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(it.x * s, it.y * s, 28 * it.scale * s, 0, 7);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
  });

  // ---- Tumbling layer granules
  for (let i = granules.length - 1; i >= 0; i--) {
    const g = granules[i];
    g.life -= dt;
    g.vy += 420 * dt;
    g.x += g.vx * dt;
    g.y += g.vy * dt;
    ctx.fillStyle = g.col;
    ctx.beginPath(); ctx.arc(g.x * s, g.y * s, g.r * s, 0, 7); ctx.fill();
    if (g.life <= 0 || g.y > 140) granules.splice(i, 1);
  }

  // ---- Mist spray particles
  for (let i = mistParticles.length - 1; i >= 0; i--) {
    const m = mistParticles[i];
    m.life -= dt;
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    m.vx *= 0.96;
    m.vy *= 0.96;
    ctx.fillStyle = `rgba(215, 246, 255, ${clamp(m.life, 0, 0.85)})`;
    ctx.beginPath(); ctx.arc(m.x * s, m.y * s, m.r * s, 0, 7); ctx.fill();
    if (m.life <= 0) mistParticles.splice(i, 1);
  }

  // ---- Real Water-Cycle Condensation Droplets on Glass!
  const soilY = soilTopY();
  for (let i = droplets.length - 1; i >= 0; i--) {
    const d = droplets[i];
    if (!calm) {
      if (!d.running && humidity > 0.35 && Math.random() < dt * (0.18 + humidity * 0.4)) {
        d.r = Math.min(4.8, d.r + 0.35);
        if (d.r > 3.6) d.running = true;
      }
      if (d.running) {
        d.vy = Math.min(72, d.vy + 45 * dt);
        d.y += d.vy * dt;
      }
    }
    ctx.fillStyle = 'rgba(220, 248, 255, 0.72)';
    ctx.beginPath();
    ctx.ellipse(d.x * s, d.y * s, d.r * 0.8 * s, d.r * (d.running ? 1.5 : 1.05) * s, 0, 0, 7);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath(); ctx.arc((d.x - d.r * 0.25) * s, (d.y - d.r * 0.25) * s, d.r * 0.32 * s, 0, 7); ctx.fill();

    if (d.y > soilY + 4) {
      // Returned to soil — water cycle complete!
      droplets.splice(i, 1);
    }
  }

  // Gentle evaporation + new condensation when humid
  if (interactive && !calm) {
    humidity = Math.max(0.08, humidity - dt * 0.004);
    if (humidity > 0.45 && droplets.length < Math.floor(humidity * 32) && Math.random() < dt * 1.4) {
      droplets.push({ x: rnd(-100, 100), y: rnd(-92, 32), r: rnd(1.8, 3), vy: 0, running: false });
    }
  }

  ctx.restore(); // end interior clip

  // ---- Outer Glass Outline, Brass Seams & Glossy Highlights
  traceJar(ctx, jarId, s);
  ctx.strokeStyle = jar.hex ? '#d4a654' : 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = (jar.hex ? 4 : 3.4) * s;
  ctx.stroke();

  if (jar.hex) {
    ctx.strokeStyle = 'rgba(212, 166, 84, 0.65)';
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.moveTo(-58 * s, -142 * s); ctx.lineTo(-42 * s, 146 * s);
    ctx.moveTo(58 * s, -142 * s); ctx.lineTo(42 * s, 146 * s);
    ctx.stroke();
  }

  // Curved glass sheen
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 6 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-94 * s, -48 * s);
  ctx.quadraticCurveTo(-104 * s, 20 * s, -86 * s, 96 * s);
  ctx.stroke();
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(96 * s, -36 * s);
  ctx.quadraticCurveTo(104 * s, 10 * s, 94 * s, 54 * s);
  ctx.stroke();

  // Cork / Lid / Hanging Ring
  if (jar.cork) {
    ctx.fillStyle = '#c4864a';
    ctx.beginPath(); ctx.roundRect(-42 * s, -162 * s, 84 * s, 32 * s, 7 * s); ctx.fill();
    ctx.fillStyle = '#a06630';
    ctx.fillRect(-42 * s, -138 * s, 84 * s, 7 * s);
  } else if (jar.lid) {
    ctx.fillStyle = '#d4a654';
    ctx.beginPath(); ctx.roundRect(-72 * s, -152 * s, 144 * s, 24 * s, 6 * s); ctx.fill();
    ctx.strokeStyle = '#9e7226'; ctx.lineWidth = 2.4 * s;
    ctx.beginPath(); ctx.moveTo(-70 * s, -140 * s); ctx.lineTo(70 * s, -140 * s); ctx.stroke();
  } else if (jar.hang) {
    ctx.strokeStyle = '#d4a654'; ctx.lineWidth = 4.5 * s;
    ctx.beginPath(); ctx.arc(0, -172 * s, 14 * s, 0, 7); ctx.stroke();
  } else if (jar.dome) {
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath(); ctx.arc(0, -160 * s, 11 * s, 0, 7); ctx.fill();
  } else if (jar.open) {
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5 * s;
    ctx.beginPath(); ctx.ellipse(0, -116 * s, 88 * s, 10 * s, 0, 0, 7); ctx.stroke();
  }

  ctx.restore();
}

function draw(ctx, w, hh, dt) {
  W = w; H = hh;
  t += dt;
  drawBackdrop(ctx, w, hh);
  const { cx, cy, s } = jarTransform(w, hh);
  drawJarScene(ctx, cx, cy, s, dt, true);
  fx.draw(ctx, dt);
}

// ---------- Thumbnail & Backpack Keep / Open
function makeThumb() {
  const cv = document.createElement('canvas');
  cv.width = 220; cv.height = 190;
  const c = cv.getContext('2d');
  drawBackdrop(c, 220, 190);
  drawJarScene(c, 110, 98, 0.52, 0, false);
  return cv.toDataURL('image/webp', 0.88);
}

async function keepJar() {
  const jar = JARS.find((j) => j.id === jarId) ?? JARS[0];
  const r = await keep('terrarium', {
    data: { jarId, layers, items, humidity, timeOfDay },
    thumb: makeThumb(),
    id: made.id ?? null,
    title: made.title || `My ${jar.name}`,
    shared: !!made.shared,
  });
  if (r) {
    made = r;
    sfx('sparkle');
    store();
  }
}

async function openSaved() {
  const m = await openMade('terrarium');
  if (m) loadSaved(m);
}

function loadSaved(m) {
  const d = m?.data;
  if (!d) return;
  remember();
  jarId = JARS.some((j) => j.id === d.jarId) ? d.jarId : 'apothecary';
  layers = d.layers ?? { pebbles: true, charcoal: true, soil: true };
  items = Array.isArray(d.items) ? d.items.map((x) => ({ ...x })) : [];
  humidity = typeof d.humidity === 'number' ? d.humidity : 0.4;
  timeOfDay = d.timeOfDay ?? 'day';
  made = m.mine ? { id: m.id, title: m.title, shared: !!m.shared } : {};
  selected = -1;
  sfx('open');
  updateHumidityUI();
  renderTop();
  renderSide();
  renderSelBar();
  store();
}

// ---------- UI Building
const hudTop = h('div', { class: 'hud-top' });
const selBar = h('div', { class: 'sel-bar', hidden: true });
const view = h('div', { class: 'view' }, hudTop, selBar);
const tabsEl = h('div', { class: 'tabs' });
const well = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, well, footEl);
main.append(h('div', { class: 'lab' }, view, side));

const meterFill = h('div', { class: 'meter-fill' });
const meterLabel = h('span');
function updateHumidityUI() {
  meterFill.style.width = `${Math.round(humidity * 100)}%`;
  meterLabel.textContent = humidity < 0.25 ? 'Dry' : humidity < 0.65 ? 'Cosy Dew' : 'Misty Cycle';
}

function renderTop() {
  const nextLight = () => {
    timeOfDay = timeOfDay === 'day' ? 'dusk' : timeOfDay === 'dusk' ? 'night' : 'day';
    sfx('click-switch');
    renderTop();
    store();
  };
  const lightLabel = timeOfDay === 'day' ? 'Sunny Day' : timeOfDay === 'dusk' ? 'Cosy Dusk' : 'Firefly Night';
  hudTop.replaceChildren(
    button('Mist Jar', sprayMist, { class: 'btn mist' }),
    h('div', { class: 'meter', title: 'Water cycle humidity' }, meterLabel, h('div', { class: 'meter-bar' }, meterFill)),
    h('span', { style: 'flex:1' }),
    button(lightLabel, nextLight, { class: 'btn soft' }),
    button('Air Out', () => {
      humidity = Math.max(0.1, humidity - 0.35);
      droplets = droplets.slice(0, 4);
      sfx('whoosh', { vol: 0.45 });
      updateHumidityUI();
      store();
    }, { class: 'btn soft' }),
  );
  updateHumidityUI();
}

function renderSelBar() {
  if (selected < 0 || !items[selected]) {
    selBar.hidden = true;
    return;
  }
  const it = items[selected];
  const meta = ITEM_MAP[it.id];
  selBar.hidden = false;
  selBar.replaceChildren(
    h('span', { style: 'font-weight:700;padding:0 6px;align-self:center;color:#ffd66b' }, meta?.name ?? 'Item'),
    button('Bigger', () => { remember(); it.scale = clamp(it.scale + 0.18, 0.55, 1.9); sfx('tick'); store(); }),
    button('Smaller', () => { remember(); it.scale = clamp(it.scale - 0.18, 0.55, 1.9); sfx('tick'); store(); }),
    button('Flip', () => { remember(); it.flip = !it.flip; sfx('tick'); store(); }),
    button('Front', () => {
      if (selected < items.length - 1) {
        remember();
        const [el] = items.splice(selected, 1);
        items.push(el);
        selected = items.length - 1;
        sfx('tick'); store();
      }
    }),
    button('Remove', () => {
      remember();
      items.splice(selected, 1);
      selected = -1;
      sfx('pop');
      renderSelBar(); store();
    }, { class: 'btn del' }),
    button('Done', () => { selected = -1; renderSelBar(); })
  );
}

function previewCanvas(id) {
  const cv = h('canvas', { width: 100, height: 100 });
  const c = cv.getContext('2d');
  c.translate(50, 52);
  c.scale(1.45, 1.45);
  drawItem(c, id, 0, { night: false, calm: true });
  return cv;
}

function jarPreview(jId) {
  const cv = h('canvas', { width: 100, height: 100 });
  const c = cv.getContext('2d');
  c.translate(50, 52);
  traceJar(c, jId, 0.26);
  c.fillStyle = '#d4f5ec88';
  c.fill();
  c.strokeStyle = '#ffffff';
  c.lineWidth = 2.4;
  c.stroke();
  return cv;
}

function addInside(id) {
  remember();
  const topY = soilTopY();
  const meta = ITEM_MAP[id];
  const isAir = id === 'fireflies' || id === 'butterfly' || id === 'bee' || id === 'air-plant';
  const nx = rnd(-64, 64);
  const ny = isAir ? rnd(-56, topY - 26) : clamp(topY - rnd(2, 22), -40, 118);
  items.push({ id, x: nx, y: ny, scale: 1.0, flip: false });
  selected = items.length - 1;
  sfx(meta?.sfx ?? 'pop', { vol: 0.65 });
  const { cx, cy, s } = jarTransform();
  if (!calm) fx.burst(cx + nx * s, cy + ny * s, { shapes: ['star'], n: 9 });
  renderSelBar();
  store();
}

function renderSide() {
  tabsEl.replaceChildren(
    ...[['plants', '24 Plants'], ['props', '12 Props'], ['critters', '12 Critters'], ['jar', 'Jar & Soil']].map(([id, label]) =>
      button(label, () => { sideTab = id; sfx('tick'); renderSide(); }, { 'aria-pressed': String(sideTab === id) })
    )
  );

  if (sideTab === 'jar') {
    well.replaceChildren(
      h('div', { class: 'layer-card' },
        h('h3', '1. Pick Your Glass Jar (6 Shapes)'),
        h('div', { class: 'item-grid' }, JARS.map((j) =>
          h('button', {
            class: 'item-btn', type: 'button', 'aria-pressed': String(jarId === j.id),
            onclick: () => { remember(); jarId = j.id; sfx('open'); renderSide(); store(); },
          }, jarPreview(j.id), j.name)
        ))
      ),
      h('div', { class: 'layer-card' },
        h('h3', '2. Layer Your Terrarium Strata'),
        h('p', 'Real jar worlds stack three cosy layers to keep roots healthy and water sparkling clean!'),
        ...[
          ['pebbles', 'River Pebbles', 'Drainage layer at the bottom', '#b0b8b0'],
          ['charcoal', 'Activated Charcoal', 'Keeps the jar water sweet & fresh', '#3a4046'],
          ['soil', 'Rich Moss Soil', 'Soft earth for tiny roots to drink', '#66432a'],
        ].map(([key, name, desc, col]) =>
          h('div', { class: 'layer-row' },
            h('div', h('b', name), h('br'), h('small', { style: 'opacity:.85' }, desc)),
            button(layers[key] ? 'In Jar ✓' : 'Pour In', () => pourLayer(key, col), {
              class: 'btn', 'aria-pressed': String(layers[key]),
            })
          )
        )
      )
    );
    return;
  }

  const list = sideTab === 'plants' ? BOTANICALS : sideTab === 'props' ? PROPS.filter((x) => x.cat === 'prop') : PROPS.filter((x) => x.cat === 'critter');
  well.replaceChildren(
    h('p', { style: 'margin:0 2px;font-size:.88rem;opacity:.9' }, 'Tap an item to place it in your jar, then drag it anywhere inside!'),
    h('div', { class: 'item-grid' }, list.map((it) =>
      h('button', {
        class: 'item-btn', type: 'button', 'aria-pressed': String(activeTool === it.id),
        onclick: () => { activeTool = it.id; addInside(it.id); renderSide(); },
      }, previewCanvas(it.id), it.name)
    ))
  );
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Jar World', keepJar, { class: 'btn go' }),
    button('My Jars', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Empty Jar', async () => {
      if (!items.length) return;
      if (await sure('Clear the jar?', 'Take out all plants, props and critters to start fresh?', 'Clear it')) {
        remember();
        items = [];
        selected = -1;
        made = {};
        sfx('whoosh');
        renderSelBar(); store();
      }
    }, { class: 'btn soft' })
  );
}

// ---------- Interactive Dragging Inside the Jar
const V = stage(view, draw);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
let dragging = null;

cv.addEventListener('pointerdown', (e) => {
  const [sx, sy] = pt(e);
  const [jx, jy] = toJarLocal(sx, sy);

  // Check if tapping an existing item (top-most first)
  let hit = -1;
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    if (Math.hypot(jx - it.x, jy - it.y) < 30 * it.scale) { hit = i; break; }
  }
  if (hit >= 0) {
    remember();
    selected = hit;
    dragging = { id: e.pointerId, idx: hit, dx: items[hit].x - jx, dy: items[hit].y - jy };
    cv.setPointerCapture(e.pointerId);
    const meta = ITEM_MAP[items[hit].id];
    sfx(meta?.sfx ?? 'tick', { vol: 0.55 });
    renderSelBar();
    e.preventDefault();
    return;
  }

  // Otherwise if tapping inside jar bounds, place active tool right where they tapped!
  if (Math.abs(jx) < 118 && jy > -125 && jy < 135) {
    if (selected >= 0) { selected = -1; renderSelBar(); return; }
    remember();
    items.push({ id: activeTool, x: clamp(jx, -104, 104), y: clamp(jy, -105, 125), scale: 1.0, flip: false });
    selected = items.length - 1;
    sfx(ITEM_MAP[activeTool]?.sfx ?? 'pop', { vol: 0.6 });
    if (!calm) fx.burst(sx, sy, { shapes: ['star'], n: 8 });
    renderSelBar();
    store();
  } else {
    selected = -1;
    renderSelBar();
  }
});

cv.addEventListener('pointermove', (e) => {
  if (!dragging || e.pointerId !== dragging.id) return;
  const [sx, sy] = pt(e);
  const [jx, jy] = toJarLocal(sx, sy);
  const it = items[dragging.idx];
  if (it) {
    it.x = clamp(jx + dragging.dx, -106, 106);
    it.y = clamp(jy + dragging.dy, -112, 128);
  }
});

for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => {
    if (dragging) { dragging = null; store(); }
  });
}

renderTop();
renderSide();
renderFoot();
renderSelBar();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadSaved, oops);
