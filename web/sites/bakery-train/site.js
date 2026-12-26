import { h, $, ready, stage, button, save, keep, open as openMade, sound, score, toast, rnd, pick, shuffle, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { STATIONS, TREATS, TREAT_MAP, COMMUTER_ANIMALS, GLAZE_COLORS, TOPPINGS, drawTreat, drawCommuter } from './bakery.js';

await ready;

// Declare all state up front (zero TDZ)
let stationIdx = await save.get('stationIdx', 0);
let boxesServed = await save.get('boxesServed', 0);
let stationsVisited = await save.get('stationsVisited', [STATIONS[0].id]);
let tab = 'bake'; // bake | station | studio
let selectedTreatId = TREATS[0].id;
let bakeStep = 0; // 0 = mix, 1 = shape, 2 = bake
let rack = []; // up to 6 warm baked treat IDs
let commuters = [];
let rolling = 0; // > 0 when train is chugging to next station
let scrollX = 0;
let steamPuffs = [];
let ovenGlow = 0;
let t = 0;
let W = 640;
let H = 480;
let customCfg = {
  title: 'Express Cinnamon Star',
  treatId: 'cinnamon',
  glazeHex: GLAZE_COLORS[0].hex,
  topping: 'stars',
};
const fx = sparks();

if (typeof stationIdx !== 'number' || stationIdx < 0 || stationIdx >= STATIONS.length) stationIdx = 0;

function spawnCommuters() {
  const animals = shuffle(COMMUTER_ANIMALS).slice(0, 3);
  const picks = shuffle(TREATS).slice(0, 3);
  commuters = animals.map((animal, i) => ({
    id: i,
    animal,
    want: picks[i].id,
    served: false,
  }));
}
spawnCommuters();

function doBakeStep(stepNum) {
  if (stepNum !== bakeStep) {
    sfx('tap');
    toast(['First mix the warm dough!', 'Next shape & glaze your dough!', 'Now pop it into the brick hearth oven!'][bakeStep]);
    return;
  }
  const treat = TREAT_MAP[selectedTreatId];
  if (bakeStep === 0) {
    bakeStep = 1;
    sfx('squish');
    fx.burst(W * 0.22, H * 0.72, { n: 10, colours: ['#fff3d6', '#e6b873'], shapes: ['dot'] });
  } else if (bakeStep === 1) {
    bakeStep = 2;
    sfx('brush');
    fx.burst(W * 0.5, H * 0.72, { n: 10, colours: [treat.glaze, '#ffd166'], shapes: ['star'] });
  } else {
    bakeStep = 0;
    ovenGlow = 1.6;
    sfx('fire');
    setTimeout(() => sfx('chime'), 240);
    if (rack.length >= 6) rack.shift();
    rack.push(treat.id);
    fx.burst(W * 0.78, H * 0.72, { n: 18, colours: ['#ffd166', '#ff984f', '#fff7e6'], shapes: ['star'] });
    toast(`Warm ${treat.name} packed into a bakery box! (${rack.length}/6 on cooling rack)`);
  }
  renderBody();
}

function serveCommuter(idx) {
  const cm = commuters[idx];
  if (!cm || cm.served) return;
  const rackPos = rack.indexOf(cm.want);
  if (rackPos < 0) {
    sfx('bad');
    selectedTreatId = cm.want;
    bakeStep = 0;
    const tr = TREAT_MAP[cm.want];
    toast(`${cm.animal.name} wants a warm ${tr.name}! Bake one in the Bake Treats tab.`);
    renderBody();
    return;
  }
  rack.splice(rackPos, 1);
  cm.served = true;
  boxesServed++;
  save.set('boxesServed', boxesServed);
  score('bakery-train', boxesServed).catch(() => null);
  sfx('coin');
  setTimeout(() => sfx('good'), 150);
  fx.burst(W * (0.28 + idx * 0.24), H * 0.34, { n: 22, colours: ['#ffd166', '#ff85a2', '#7ce6a8'], shapes: ['heart', 'star'] });
  toast(`Handed a warm ${TREAT_MAP[cm.want].name} to ${cm.animal.name}!`);

  if (commuters.every((c) => c.served)) {
    sound.win();
    toast(`Everyone at ${STATIONS[stationIdx].name} is happily fed! Pull the whistle for the next village!`, 4200);
  }
  renderTop();
  renderBody();
}

function pullWhistle() {
  if (rolling > 0) return;
  sfx('train-toot');
  rolling = 2.0;
  for (let i = 0; i < 8; i++) {
    steamPuffs.push({ x: W * 0.34, y: H * 0.24, vx: -rnd(25, 65), vy: -rnd(20, 48), r: rnd(10, 18), life: 1.5 });
  }
  setTimeout(() => {
    stationIdx = (stationIdx + 1) % STATIONS.length;
    save.set('stationIdx', stationIdx);
    const st = STATIONS[stationIdx];
    if (!stationsVisited.includes(st.id)) {
      stationsVisited.push(st.id);
      save.set('stationsVisited', stationsVisited);
    }
    spawnCommuters();
    sfx('bell-bike');
    toast(`Now arriving at ${st.name}! (${stationsVisited.length}/8 villages visited)`);
    renderTop();
    renderWhistle();
    renderBody();
  }, 1500);
}

async function keepSignature() {
  sfx('stamp');
  const base = TREAT_MAP[customCfg.treatId] ?? TREATS[0];
  const pastry = { ...base, glaze: customCfg.glazeHex };
  const cv = h('canvas', { width: 320, height: 320 });
  const c = cv.getContext('2d');
  const bg = c.createRadialGradient(160, 140, 20, 160, 160, 200);
  bg.addColorStop(0, '#fff5e0');
  bg.addColorStop(1, '#ecc796');
  c.fillStyle = bg; c.fillRect(0, 0, 320, 320);
  // Porcelain cake stand
  c.fillStyle = '#fffdf8'; c.strokeStyle = '#c48f56'; c.lineWidth = 3;
  c.beginPath(); c.ellipse(160, 224, 96, 22, 0, 0, 7); c.fill(); c.stroke();
  drawTreat(c, pastry, 160, 152, 76, customCfg.topping);
  c.fillStyle = '#5c2f14'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center';
  c.fillText(customCfg.title || 'Bakery Express Treat', 160, 286);
  const thumb = cv.toDataURL('image/png');
  await keep('trainloaf', {
    title: customCfg.title || base.name,
    thumb,
    data: { ...customCfg },
  });
}

async function openSignature() {
  const m = await openMade('trainloaf');
  if (!m?.data) return;
  customCfg = { ...customCfg, ...m.data };
  tab = 'studio';
  sfx('page');
  renderTabs();
  renderBody();
}

// ---------------- Layout ----------------
const topBar = h('div', { class: 'bt-top' });
const whistleBar = h('div', { class: 'bt-whistle' });
const stageEl = h('div', { class: 'bt-stage' }, topBar, whistleBar);
const tabsEl = h('div', { class: 'bt-tabs' });
const bodyEl = h('div', { class: 'bt-body' });
const panelEl = h('aside', { class: 'bt-panel' }, tabsEl, bodyEl);
$('#main').append(h('div', { class: 'bt-shell' }, stageEl, panelEl));

function renderTop() {
  topBar.replaceChildren(
    h('span', { class: 'bt-pill' }, h('b', STATIONS[stationIdx].name), `(${stationIdx + 1}/8)`),
    h('span', { class: 'bt-pill' }, h('b', String(boxesServed)), 'Boxes Served'),
    h('span', { class: 'bt-pill' }, h('b', `${rack.length}/6`), 'Warm Rack'),
  );
}

function renderWhistle() {
  const nextName = STATIONS[(stationIdx + 1) % STATIONS.length].name;
  whistleBar.replaceChildren(
    h('span', `Next stop: ${nextName} · Bake treats & serve waiting commuters!`),
    button('Pull Brass Whistle!', pullWhistle, { class: 'btn toot' }),
  );
}

function renderTabs() {
  tabsEl.replaceChildren(
    ...[
      ['bake', '14 Treats'],
      ['station', 'Station'],
      ['studio', 'My Pastry'],
    ].map(([id, label]) =>
      button(label, () => { tab = id; sfx('tick'); renderTabs(); renderBody(); }, { 'aria-pressed': String(tab === id) })
    ),
  );
}

function renderBody() {
  const wantedIds = new Set(commuters.filter((c) => !c.served).map((c) => c.want));

  if (tab === 'bake') {
    const cur = TREAT_MAP[selectedTreatId];
    bodyEl.replaceChildren(
      h('div', { class: 'bt-card' },
        h('h3', `Baking: ${cur.name}`),
        h('div', { class: 'bake-steps' },
          button('1. Mix Dough', () => doBakeStep(0), { class: 'btn' + (bakeStep === 0 ? ' ready' : ' soft') }),
          button('2. Shape', () => doBakeStep(1), { class: 'btn' + (bakeStep === 1 ? ' ready' : ' soft') }),
          button('3. Bake!', () => doBakeStep(2), { class: 'btn' + (bakeStep === 2 ? ' ready' : ' soft') }),
        ),
        rack.length
          ? h('div', { class: 'rack-row' }, ...rack.map((id) => h('span', { class: 'rack-chip' }, TREAT_MAP[id].name)))
          : h('small', { style: 'opacity:.75' }, 'Orange-outlined treats below are requested at this station!'),
      ),
      h('div', { class: 'treat-grid' },
        ...TREATS.map((tr) =>
          h('button', {
            type: 'button',
            class: 'treat-btn' + (wantedIds.has(tr.id) ? ' wanted' : ''),
            'aria-pressed': String(selectedTreatId === tr.id),
            onclick: () => { selectedTreatId = tr.id; bakeStep = 0; sfx('tap'); renderBody(); },
          },
            h('span', { class: 'treat-dot', style: `background:${tr.base};border-color:${tr.glaze}` }),
            h('span', `${tr.name}${wantedIds.has(tr.id) ? ' ★' : ''}`),
          )
        ),
      ),
    );
    return;
  }

  if (tab === 'station') {
    const st = STATIONS[stationIdx];
    bodyEl.replaceChildren(
      h('div', { class: 'bt-card' },
        h('h3', `${st.name} Platform`),
        h('div', { class: 'commuter-list' },
          ...commuters.map((cm, idx) => {
            const tr = TREAT_MAP[cm.want];
            const hasReady = rack.includes(cm.want);
            return h('div', { class: 'commuter-row' + (cm.served ? ' served' : '') },
              h('div',
                h('strong', { style: 'display:block;font-size:.84rem' }, cm.animal.name),
                h('small', cm.served ? 'Happily munching! ✓' : `Wants: ${tr.name}`),
              ),
              cm.served
                ? h('span', { style: 'font-weight:700;color:#20753f' }, 'Served ✓')
                : button(hasReady ? 'Hand Warm Box' : 'Bake This', () => {
                    if (hasReady) serveCommuter(idx);
                    else { selectedTreatId = cm.want; bakeStep = 0; tab = 'bake'; sfx('tick'); renderTabs(); renderBody(); }
                  }, { class: hasReady ? 'btn' : 'btn soft' }),
            );
          }),
        ),
      ),
      h('div', { class: 'bt-card' },
        h('h3', `Warm Cooling Rack (${rack.length}/6)`),
        rack.length
          ? h('div', { class: 'rack-row' }, ...rack.map((id) => h('span', { class: 'rack-chip' }, TREAT_MAP[id].name)))
          : h('small', 'Bake treats in the oven to fill your cooling rack!'),
      ),
    );
    return;
  }

  // Signature Pastry Studio
  const nameIn = h('input', {
    class: 'name-in',
    value: customCfg.title,
    maxlength: 26,
    placeholder: 'Name your signature pastry...',
    oninput: (e) => { customCfg.title = e.target.value; },
  });

  bodyEl.replaceChildren(
    h('div', { class: 'bt-card' },
      h('h3', 'Signature Train Pastry'),
      nameIn,
      h('strong', 'Pastry Base'),
      h('div', { class: 'opt-row' },
        ...TREATS.slice(0, 8).map((tr) => h('button', {
          type: 'button', class: 'opt-btn', 'aria-pressed': String(customCfg.treatId === tr.id),
          onclick: () => { customCfg.treatId = tr.id; sfx('tap'); renderBody(); },
        }, tr.name)),
      ),
      h('strong', 'Warm Glaze'),
      h('div', { class: 'sw-row' },
        ...GLAZE_COLORS.map((g) => h('button', {
          type: 'button', class: 'sw-dot', title: g.name,
          style: `background:${g.hex}`,
          'aria-pressed': String(customCfg.glazeHex === g.hex),
          onclick: () => { customCfg.glazeHex = g.hex; sfx('pop'); renderBody(); },
        })),
      ),
      h('strong', 'Finishing Topping'),
      h('div', { class: 'opt-row' },
        ...TOPPINGS.map((tp) => h('button', {
          type: 'button', class: 'opt-btn', 'aria-pressed': String(customCfg.topping === tp.id),
          onclick: () => { customCfg.topping = tp.id; sfx('sparkle'); renderBody(); },
        }, tp.name)),
      ),
      h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin-top:4px' },
        button('Keep Signature Treat', keepSignature, { class: 'btn', style: 'background:#3eb572;color:#fff;flex:1' }),
        button('My Treats', openSignature, { class: 'btn soft' }),
      ),
    ),
  );
}

// ---------------- Live Scenic Train + Bakery Car Canvas ----------------
function drawScene(c, w, hh, dt) {
  W = w; H = hh;
  t += dt;
  if (rolling > 0) {
    rolling = Math.max(0, rolling - dt);
    scrollX += dt * 260;
  } else if (!calm) {
    scrollX += dt * 8;
  }
  if (ovenGlow > 0) ovenGlow = Math.max(0, ovenGlow - dt);

  // Studio full-stage showcase when designing signature pastry
  if (tab === 'studio') {
    const bg = c.createRadialGradient(w / 2, hh * 0.46, 20, w / 2, hh * 0.46, Math.max(w, hh) * 0.65);
    bg.addColorStop(0, '#fff4df');
    bg.addColorStop(1, '#d9a46b');
    c.fillStyle = bg; c.fillRect(0, 0, w, hh);
    const sc = Math.min(w, hh) / 360;
    c.fillStyle = '#fffdf8'; c.strokeStyle = '#b57b42'; c.lineWidth = 3;
    c.beginPath(); c.ellipse(w / 2, hh * 0.58, 115 * sc, 26 * sc, 0, 0, 7); c.fill(); c.stroke();
    const base = TREAT_MAP[customCfg.treatId] ?? TREATS[0];
    drawTreat(c, { ...base, glaze: customCfg.glazeHex }, w / 2, hh * 0.44, 78 * sc, customCfg.topping);
    c.fillStyle = '#4f280e'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center';
    c.fillText(customCfg.title || 'Bakery Express Treat', w / 2, hh * 0.72);
    fx.draw(c, dt);
    return;
  }

  const st = STATIONS[stationIdx];
  const splitY = hh * 0.54;

  // --- Top Half: Village Station & Rolling Steam Bakery Train ---
  const sky = c.createLinearGradient(0, 0, 0, splitY);
  sky.addColorStop(0, st.sky);
  sky.addColorStop(1, '#fff6e5');
  c.fillStyle = sky; c.fillRect(0, 0, w, splitY);

  // Drifting clouds
  c.fillStyle = 'rgba(255, 255, 255, 0.82)';
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 190 - scrollX * 0.25) % (w + 160) + (w + 160)) % (w + 160) - 80;
    const cy = 62 + (i % 2) * 26;
    c.beginPath(); c.arc(cx, cy, 18, 0, 7); c.arc(cx + 18, cy - 6, 22, 0, 7); c.arc(cx + 38, cy, 17, 0, 7); c.fill();
  }

  // Rolling hills
  c.fillStyle = st.hill;
  c.beginPath(); c.moveTo(0, splitY);
  for (let x = 0; x <= w + 24; x += 24) {
    c.lineTo(x, splitY - 62 + Math.sin((x + scrollX * 0.4) * 0.014) * 20);
  }
  c.lineTo(w, splitY); c.closePath(); c.fill();

  // Village station platform
  const platY = splitY - 56;
  c.fillStyle = '#c4a482';
  c.fillRect(0, platY, w, 56);
  c.fillStyle = '#e6c9a8';
  c.fillRect(0, platY, w, 10);

  // Station signboard
  c.fillStyle = '#4a2b18';
  c.fillRect(w * 0.68, platY - 46, 6, 46);
  c.fillStyle = '#fff7e8';
  c.strokeStyle = st.accent;
  c.lineWidth = 3;
  c.beginPath(); c.roundRect(w * 0.56, platY - 62, 136, 28, 7); c.fill(); c.stroke();
  c.fillStyle = '#3b2213'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center';
  c.fillText(st.name, w * 0.56 + 68, platY - 44);

  // Waiting animal commuters on platform (visible when stopped)
  if (rolling < 0.3) {
    commuters.forEach((cm, idx) => {
      const cx = w * (0.24 + idx * 0.24);
      const cy = platY - 18;
      drawCommuter(c, cm.animal, cx, cy, 20, cm.served, t);
      if (!cm.served) {
        // Speech bubble showing requested pastry!
        c.fillStyle = '#fffdf8'; c.strokeStyle = '#c97b42'; c.lineWidth = 2;
        c.beginPath(); c.roundRect(cx - 24, cy - 68, 48, 36, 10); c.fill(); c.stroke();
        drawTreat(c, TREAT_MAP[cm.want], cx, cy - 50, 13);
      }
    });
  }

  // Railway tracks
  c.fillStyle = '#5c4033';
  c.fillRect(0, splitY - 12, w, 12);
  c.fillStyle = '#aab4bd';
  c.fillRect(0, splitY - 14, w, 4);

  // Steam-powered Bakery Express train!
  const trainX = w * 0.14 + (rolling > 0 ? Math.sin(t * 24) * 3 : 0);
  const trainY = splitY - 58;
  const wheelRot = rolling > 0 ? t * 14 : 0;
  // Steam puffs
  if (!calm && Math.random() < (rolling > 0 ? 0.35 : 0.06)) {
    steamPuffs.push({ x: trainX + 34, y: trainY - 18, vx: -rnd(18, 48), vy: -rnd(14, 30), r: rnd(7, 13), life: 1.4 });
  }
  steamPuffs = steamPuffs.filter((p) => (p.life -= dt) > 0);
  for (const p of steamPuffs) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 7;
    c.fillStyle = `rgba(255, 250, 240, ${clamp(p.life * 0.6, 0, 0.85)})`;
    c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill();
  }

  // Engine + Bakery Coach
  c.fillStyle = '#c93f32'; c.strokeStyle = '#3b1c10'; c.lineWidth = 2.4;
  c.beginPath(); c.roundRect(trainX + 12, trainY + 4, 96, 36, 8); c.fill(); c.stroke();
  c.fillStyle = '#3d2517'; c.fillRect(trainX + 26, trainY - 16, 14, 22); // funnel
  c.fillStyle = '#f2b838'; c.fillRect(trainX + 54, trainY - 4, 16, 10); // brass whistle dome
  c.fillStyle = '#e89948';
  c.beginPath(); c.roundRect(trainX + 114, trainY - 4, 128, 44, 8); c.fill(); c.stroke();
  c.fillStyle = '#fff5d6';
  for (let i = 0; i < 3; i++) c.fillRect(trainX + 126 + i * 38, trainY + 6, 26, 18);
  // Wheels
  for (const wx of [34, 64, 94, 138, 178, 218]) {
    c.save(); c.translate(trainX + wx, splitY - 14); c.rotate(wheelRot);
    c.fillStyle = '#3d2517'; c.strokeStyle = '#ffd166'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(0, 0, 11, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-8, 0); c.lineTo(8, 0); c.stroke();
    c.restore();
  }

  // --- Bottom Half: Cosy Interior Bakery Car Workbench ---
  c.fillStyle = '#6e3f22';
  c.fillRect(0, splitY, w, hh - splitY);
  c.fillStyle = '#c78a4e';
  c.fillRect(0, splitY + 12, w, hh - splitY - 12);
  c.fillStyle = '#e0a668';
  c.fillRect(0, splitY + 12, w, 10);

  const workY = splitY + (hh - splitY) * 0.45;
  const cur = TREAT_MAP[selectedTreatId];

  // Station 1: Mixing Bowl
  c.save(); c.translate(w * 0.2, workY);
  c.fillStyle = bakeStep === 0 ? '#ffe599' : '#f2d9b6';
  c.strokeStyle = '#5c3114'; c.lineWidth = 2.6;
  c.beginPath(); c.arc(0, 8, 34, 0, Math.PI); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#fff3d6'; c.beginPath(); c.ellipse(0, 8, 30, 9, 0, 0, 7); c.fill();
  c.fillStyle = '#47250e'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center';
  c.fillText('1. Mix Bowl', 0, 56);
  c.restore();

  // Station 2: Wooden Rolling Board
  c.save(); c.translate(w * 0.5, workY);
  c.fillStyle = bakeStep === 1 ? '#ffe599' : '#e6be8a';
  c.strokeStyle = '#5c3114'; c.lineWidth = 2.6;
  c.beginPath(); c.roundRect(-48, -22, 96, 56, 10); c.fill(); c.stroke();
  drawTreat(c, cur, 0, 6, 22);
  c.fillStyle = '#47250e'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center';
  c.fillText('2. Shape', 0, 56);
  c.restore();

  // Station 3: Brick Hearth Oven
  c.save(); c.translate(w * 0.8, workY);
  c.fillStyle = '#a84732'; c.strokeStyle = '#471b10'; c.lineWidth = 2.6;
  c.beginPath(); c.roundRect(-42, -32, 84, 68, [26, 26, 6, 6]); c.fill(); c.stroke();
  c.fillStyle = (bakeStep === 2 || ovenGlow > 0) ? '#ffb638' : '#5e2918';
  c.beginPath(); c.arc(0, 12, 24, Math.PI, Math.PI * 2); c.lineTo(24, 34); c.lineTo(-24, 34); c.closePath(); c.fill();
  c.fillStyle = '#47250e'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center';
  c.fillText('3. Brick Oven', 0, 56);
  c.restore();

  // Cooling rack of freshly baked treats
  if (rack.length) {
    const rx0 = w * 0.5 - (rack.length - 1) * 26;
    rack.forEach((id, i) => {
      drawTreat(c, TREAT_MAP[id], rx0 + i * 52, hh - 74, 16);
    });
  }

  fx.draw(c, dt);
}

const S = stage(stageEl, drawScene);
S.canvas.addEventListener('pointerdown', (e) => {
  if (tab === 'studio') return;
  const r = S.canvas.getBoundingClientRect();
  const px = e.clientX - r.left;
  const py = e.clientY - r.top;
  const splitY = H * 0.54;

  // Tap waiting commuters on platform to serve!
  if (py < splitY && rolling < 0.3) {
    const platY = splitY - 56;
    commuters.forEach((cm, idx) => {
      const cx = W * (0.24 + idx * 0.24);
      if (Math.hypot(px - cx, py - (platY - 30)) < 46) serveCommuter(idx);
    });
    return;
  }

  // Tap bowl / shaping board / brick oven!
  if (py >= splitY) {
    if (px < W * 0.35) doBakeStep(0);
    else if (px < W * 0.65) doBakeStep(1);
    else doBakeStep(2);
  }
});

renderTop();
renderWhistle();
renderTabs();
renderBody();
