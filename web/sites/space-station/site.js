import { h, $, ready, stage, drag, keys, button, save, sound, toast, sayButton, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { CABIN_PROPS, CROPS, EVA_MISSIONS, ISS_FACTS } from './station-data.js';

await ready;

const unlockedFacts = new Set(await save.get('issFacts', [1]));
const evaDone = new Set(await save.get('evaDone', []));
const harvests = await save.get('harvests', { lettuce: 0, zinnia: 0 });
const fx = sparks();

const state = {
  tab: 'cabin', // 'cabin' | 'greenhouse' | 'eva' | 'cupola'
  // Zero-G Cabin
  gravity: 0, // 0 = 0G Orbit, 1 = 1G Earth
  items: [],
  dragItem: null,
  dragLast: { x: 0, y: 0, vx: 0, vy: 0 },
  // Greenhouse
  cropId: 'lettuce',
  ledMode: 'purple', // 'purple' | 'white'
  fanOn: true,
  waterLevel: 0.65,
  growth: 0.15, // 0..1
  // Spacewalk EVA
  missionIdx: 0,
  astro: { x: 0.2, y: 0.5, vx: 0, vy: 0, puff: null },
  bolts: [],
  autoBrake: true,
  // Cupola
  orbitPhase: 0.15, // 0..1 -> 1 full orbit = 1 sunrise/sunset!
  orbitSpeed: 1,
  sunrisesSeen: 1,
  activeFactId: 1,
};

let canvasSize = { w: 540, h: 360 };
let animT = 0;

function initCabinItems() {
  state.items = CABIN_PROPS.map((p, i) => ({
    ...p,
    x: 90 + (i * 68) % 360,
    y: 75 + ((i * 53) % 190),
    vx: calm ? 0 : (i % 2 === 0 ? 1 : -1) * (16 + i * 3),
    vy: calm ? 0 : (i % 3 === 0 ? 1 : -1) * (12 + i * 2),
    rot: i * 0.4,
    vr: calm ? 0 : (i % 2 === 0 ? 0.35 : -0.35),
  }));
}

function loadEvaMission(idx) {
  state.missionIdx = clamp(idx, 0, EVA_MISSIONS.length - 1);
  const m = EVA_MISSIONS[state.missionIdx];
  state.astro = { x: 0.18, y: 0.5, vx: 0, vy: 0, puff: null };
  state.bolts = m.bolts.map((b, i) => ({ ...b, id: i, tight: false }));
}

function unlockNextFact() {
  const locked = ISS_FACTS.filter((f) => !unlockedFacts.has(f.id));
  const pick = locked.length ? locked[0] : ISS_FACTS[(state.activeFactId) % ISS_FACTS.length];
  const fresh = !unlockedFacts.has(pick.id);
  unlockedFacts.add(pick.id);
  state.activeFactId = pick.id;
  save.set('issFacts', [...unlockedFacts]);
  if (fresh && unlockedFacts.size === ISS_FACTS.length) {
    sound.win();
    toast('All 24 real ISS Space-Life Facts unlocked! Flight Commander!', 5000);
  } else {
    sfx(fresh ? 'twinkle' : 'page');
    if (fresh) toast(`Unlocked ISS Fact #${pick.id}: ${pick.title}!`, 2600);
  }
  renderTop();
  renderTabs();
  renderPanel();
}

// ---------- UI skeleton
const topBar = h('div', { class: 'ss-top' });
const tabBar = h('div', { class: 'ss-tabs' });
const stageBox = h('div', { class: 'ss-stage' });
const panelBox = h('div', { class: 'ss-panel' });

$('#main').append(
  h('div', { class: 'wrap' },
    topBar,
    tabBar,
    h('div', { class: 'ss-grid' },
      h('div', { class: 'ss-stage-card' }, stageBox),
      panelBox,
    ),
  ),
);

function renderTop() {
  topBar.replaceChildren(
    h('div',
      h('h1', 'Space Station Lab'),
      h('p', { style: 'margin:2px 0 0;color:#33497a' }, 'Float in zero gravity, grow space veggies, repair solar panels on a spacewalk, and orbit Earth!'),
    ),
    h('div', { class: 'ss-badges' },
      h('span', { class: 'ss-badge' }, `🌍 ${unlockedFacts.size}/24 ISS Facts`),
      h('span', { class: 'ss-badge' }, `🔧 ${evaDone.size}/3 EVAs`),
      h('span', { class: 'ss-badge' }, `🥬 ${harvests.lettuce + harvests.zinnia} Harvests`),
    ),
  );
}

function renderTabs() {
  const defs = [
    ['cabin', '🫧 Zero-G Cabin', 'Float & fling'],
    ['greenhouse', '🌱 Greenhouse', 'Purple LEDs'],
    ['eva', '👩‍🚀 Spacewalk EVA', 'Jetpack repair'],
    ['cupola', '🌍 Cupola Window', `${unlockedFacts.size}/24 facts`],
  ];
  tabBar.replaceChildren(...defs.map(([id, title, sub]) =>
    h('button', {
      type: 'button',
      class: 'ss-tab',
      'aria-pressed': String(state.tab === id),
      onclick: () => {
        state.tab = id;
        sfx('page');
        renderTabs();
        renderPanel();
      },
    }, h('span', title), h('small', sub)),
  ));
}

function applyJetpack(dx, dy) {
  const push = calm ? 0.14 : 0.22;
  state.astro.vx = clamp(state.astro.vx + dx * push, -0.42, 0.42);
  state.astro.vy = clamp(state.astro.vy + dy * push, -0.42, 0.42);
  state.astro.puff = { dx: -dx, dy: -dy, life: 0.3 };
  sfx('whoosh', { vol: 0.45, rate: 1.4 });
}

function tryTightenBolt() {
  let tightened = false;
  for (const b of state.bolts) {
    if (b.tight) continue;
    if (Math.hypot(b.x - state.astro.x, b.y - state.astro.y) < 0.11) {
      b.tight = true;
      tightened = true;
      sfx('click-switch');
      fx.burst(b.x * canvasSize.w, b.y * canvasSize.h, { n: 22, colours: ['#fde047', '#38bdf8', '#4ade80'] });
      break;
    }
  }
  if (!tightened) {
    toast('Float closer to a glowing golden bolt first!', 2000);
    return;
  }
  const left = state.bolts.filter((b) => !b.tight).length;
  if (left === 0) {
    const m = EVA_MISSIONS[state.missionIdx];
    const fresh = !evaDone.has(m.id);
    evaDone.add(m.id);
    save.set('evaDone', [...evaDone]);
    if (fresh && evaDone.size === EVA_MISSIONS.length) {
      sound.win();
      toast('All 3 Spacewalk EVA missions complete! Master Astronaut!', 4500);
    } else {
      sfx('level-up');
      toast(`${m.name} repaired! All bolts tight!`, 3000);
    }
    renderTop();
  }
  renderPanel();
}

function renderPanel() {
  if (state.tab === 'cabin') {
    panelBox.replaceChildren(
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
        h('h2', '🫧 Zero-G Living Cabin'),
        sayButton(() => 'In orbit, everything floats in microgravity! Drag and fling water blobs, sleeping bags, and snacks to watch them drift and bounce softly!'),
      ),
      h('div', { class: 'ss-box' },
        state.gravity === 0
          ? 'Microgravity (0G): Drag and toss floating water blobs, sleeping bags, tortillas & tools! Tap a water blob to split off a tiny droplet!'
          : 'Earth Gravity (1G): Everything drops to the floor! Flip back to 0G Orbit to watch it float away!',
      ),
      h('div', { class: 'row', style: 'gap:8px' },
        button(state.gravity === 0 ? '🌍 Test 1G Earth Gravity' : '🚀 Back to 0G Orbit!', () => {
          state.gravity = state.gravity === 0 ? 1 : 0;
          if (state.gravity === 0 && !calm) {
            for (const it of state.items) { it.vy -= 45 + Math.random() * 45; }
          }
          sfx(state.gravity === 0 ? 'magic' : 'bump');
          renderPanel();
        }, { class: 'btn' }),
        button('💧 Squirt Water Blob', () => {
          if (state.items.length < 14) {
            state.items.push({
              id: `drop-${Date.now()}`, kind: 'water', label: 'Droplet', r: 15, color: '#38bdf8',
              x: canvasSize.w * 0.5, y: canvasSize.h * 0.4,
              vx: calm ? 0 : (Math.random() - 0.5) * 90, vy: calm ? 0 : (Math.random() - 0.5) * 90,
              rot: 0, vr: 0.4,
            });
            sfx('bubble');
          } else {
            toast('Lots of water blobs already floating — tidy up first!', 2200);
          }
        }, { class: 'btn soft' }),
        button('🧲 Tidy Velcro Wall', () => {
          initCabinItems();
          sfx('zip');
        }, { class: 'btn soft' }),
      ),
    );
    return;
  }

  if (state.tab === 'greenhouse') {
    const crop = CROPS.find((c) => c.id === state.cropId) ?? CROPS[0];
    const stageIdx = Math.min(4, Math.floor(state.growth * 4.99));
    const readyHarvest = state.growth >= 0.99;

    panelBox.replaceChildren(
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
        h('h2', `🌱 Veggie Lab: ${crop.name}`),
        sayButton(() => `${crop.name}. ${crop.fact}`),
      ),
      h('div', { class: 'ss-chips' }, ...CROPS.map((c) =>
        h('button', {
          type: 'button', class: 'ss-chip', 'aria-pressed': String(state.cropId === c.id),
          onclick: () => { state.cropId = c.id; state.growth = 0.15; sfx('tap'); renderPanel(); },
        }, `${c.icon} ${c.name}`),
      )),
      h('div', { class: 'ss-box' },
        h('strong', `Stage ${stageIdx + 1}/5: ${crop.stages[stageIdx]}`),
        h('div', { style: 'margin-top:4px' }, `Root Pillow Water: ${Math.round(state.waterLevel * 100)}% • LED: ${state.ledMode === 'purple' ? 'Purple Grow Boost' : 'White Inspection'}`),
        h('p', { style: 'margin:6px 0 0' }, crop.fact),
      ),
      h('div', { class: 'row', style: 'gap:8px' },
        button('💧 Inject Water Pillow', () => {
          state.waterLevel = Math.min(1, state.waterLevel + 0.35);
          state.growth = Math.min(1, state.growth + 0.22);
          sfx('bubbles');
          fx.burst(canvasSize.w * 0.5, canvasSize.h * 0.68, { n: 14, colours: ['#38bdf8', '#4ade80', '#e879f9'] });
          renderPanel();
        }, { class: 'btn' }),
        button(state.ledMode === 'purple' ? '💡 Switch White Light' : '🟣 Purple Grow LEDs', () => {
          state.ledMode = state.ledMode === 'purple' ? 'white' : 'purple';
          sfx('click-switch');
          renderPanel();
        }, { class: 'btn soft' }),
        button(state.fanOn ? '🌀 Air Fan: ON' : '🌀 Air Fan: OFF', () => {
          state.fanOn = !state.fanOn;
          sfx('tap');
          renderPanel();
        }, { class: 'btn soft' }),
        readyHarvest && button(`✨ Harvest ${crop.icon}!`, () => {
          harvests[crop.id] = (harvests[crop.id] ?? 0) + 1;
          save.set('harvests', harvests);
          state.growth = 0.08;
          sfx('level-up');
          toast(`Fresh space ${crop.name} harvested!`, 2800);
          fx.burst(canvasSize.w * 0.5, canvasSize.h * 0.45, { n: 26, colours: ['#4ade80', '#f472b6', '#fde047'] });
          renderTop();
          renderPanel();
        }, { class: 'btn big' }),
      ),
    );
    return;
  }

  if (state.tab === 'eva') {
    const m = EVA_MISSIONS[state.missionIdx];
    const left = state.bolts.filter((b) => !b.tight).length;
    const nearBolt = state.bolts.some((b) => !b.tight && Math.hypot(b.x - state.astro.x, b.y - state.astro.y) < 0.11);

    panelBox.replaceChildren(
      h('h2', `👩‍🚀 EVA: ${m.name}`),
      h('div', { class: 'ss-chips' }, ...EVA_MISSIONS.map((ms, idx) =>
        h('button', {
          type: 'button', class: 'ss-chip', 'aria-pressed': String(state.missionIdx === idx),
          onclick: () => { loadEvaMission(idx); sfx('tap'); renderPanel(); },
        }, `${evaDone.has(ms.id) ? '✓ ' : ''}${ms.name}`),
      )),
      h('div', { class: 'ss-box' },
        left === 0
          ? `🎉 Mission Complete! All bolts on ${m.name} are secure!`
          : `${m.desc} (${left} loose bolt${left === 1 ? '' : 's'} left!)`,
      ),
      h('div', { class: 'ss-dpad' },
        h('span', { class: 'empty' }),
        h('button', { type: 'button', 'aria-label': 'Puff Up', onclick: () => applyJetpack(0, -1) }, '▲'),
        h('span', { class: 'empty' }),
        h('button', { type: 'button', 'aria-label': 'Puff Left', onclick: () => applyJetpack(-1, 0) }, '◀'),
        h('button', { type: 'button', 'aria-label': 'Stop Drift', style: 'background:#475569;font-size:.82rem', onclick: () => { state.astro.vx = 0; state.astro.vy = 0; sfx('tap'); } }, 'STOP'),
        h('button', { type: 'button', 'aria-label': 'Puff Right', onclick: () => applyJetpack(1, 0) }, '▶'),
        h('span', { class: 'empty' }),
        h('button', { type: 'button', 'aria-label': 'Puff Down', onclick: () => applyJetpack(0, 1) }, '▼'),
        h('span', { class: 'empty' }),
      ),
      h('div', { class: 'row', style: 'justify-content:center;gap:8px' },
        button(nearBolt ? '🔧 Tighten Bolt NOW!' : '🔧 Tighten Bolt', tryTightenBolt, { class: nearBolt ? 'btn big' : 'btn' }),
        button('Reset Mission', () => { loadEvaMission(state.missionIdx); sfx('whoosh'); renderPanel(); }, { class: 'btn soft' }),
      ),
    );
    return;
  }

  // Cupola Window & 24 Real ISS Space-Life Facts
  const fact = ISS_FACTS.find((f) => f.id === state.activeFactId) ?? ISS_FACTS[0];
  panelBox.replaceChildren(
    h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
      h('h2', `🌍 Cupola Fact #${fact.id}: ${fact.title}`),
      sayButton(() => `${fact.title}. ${fact.text}`),
    ),
    h('div', { class: 'ss-box' }, fact.text),
    h('div', { class: 'row', style: 'gap:8px' },
      button('🌅 Next Sunrise & Unlock Fact', () => {
        state.orbitPhase = (state.orbitPhase + 0.35) % 1;
        state.sunrisesSeen = (state.sunrisesSeen % 16) + 1;
        unlockNextFact();
      }, { class: 'btn' }),
      button(`Orbit Speed: ${state.orbitSpeed === 1 ? 'Real-Feel' : 'Fast 4×'}`, () => {
        state.orbitSpeed = state.orbitSpeed === 1 ? 4 : 1;
        sfx('tap');
        renderPanel();
      }, { class: 'btn soft' }),
    ),
    h('div', { style: 'font-weight:700;font-size:.86rem;color:#33497a' }, `ISS Space-Life Log (${unlockedFacts.size}/24 unlocked • Sunrise ${state.sunrisesSeen}/16 today):`),
    h('div', { class: 'ss-facts-grid' }, ...ISS_FACTS.map((f) =>
      h('button', {
        type: 'button',
        class: `ss-fnum${unlockedFacts.has(f.id) ? ' open' : ''}`,
        'aria-pressed': String(state.activeFactId === f.id),
        onclick: () => {
          unlockedFacts.add(f.id);
          state.activeFactId = f.id;
          save.set('issFacts', [...unlockedFacts]);
          sfx('tap');
          renderTop();
          renderPanel();
        },
      }, String(f.id)),
    )),
  );
}

// ---------- Canvas drawing for all 4 modules
function drawCabinProp(ctx, it, t) {
  ctx.save();
  ctx.translate(it.x, it.y);
  ctx.rotate(it.rot);
  const r = it.r;

  if (it.kind === 'water') {
    // Wobbly shimmering zero-G sphere!
    const wob = calm ? 0 : Math.sin(t * 6 + it.x * 0.1) * 2.5;
    const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r + 3);
    g.addColorStop(0, '#e0f2fe');
    g.addColorStop(0.55, it.color + 'cc');
    g.addColorStop(1, '#0284c7aa');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, r + wob, r - wob * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.32, -r * 0.32, r * 0.28, r * 0.16, -0.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (it.kind === 'bag') {
    ctx.fillStyle = '#4f46e5';
    ctx.strokeStyle = '#c7d2fe';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(-r * 0.65, -r, r * 1.3, r * 2, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e0e7ff';
    ctx.beginPath(); ctx.arc(0, -r * 0.55, r * 0.42, 0, Math.PI * 2); ctx.fill();
  } else if (it.kind === 'snack') {
    ctx.fillStyle = '#fcd34d';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d97706';
    for (const [ox, oy] of [[-7, -5], [6, -7], [4, 7], [-8, 5]]) {
      ctx.beginPath(); ctx.arc(ox, oy, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  } else if (it.kind === 'bunny') {
    ctx.fillStyle = '#fce7f3';
    ctx.beginPath(); ctx.arc(0, 4, r * 0.72, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-7, -r * 0.62, 5, 11, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(7, -r * 0.62, 5, 11, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 2, r * 0.92, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.arc(-5, 3, 2.2, 0, Math.PI * 2); ctx.arc(5, 3, 2.2, 0, Math.PI * 2); ctx.fill();
  } else if (it.kind === 'wrench') {
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(-r, -4, r * 1.8, 8);
    ctx.beginPath(); ctx.arc(r * 0.75, 0, 9, 0.5, Math.PI * 2 - 0.5); ctx.fill();
  } else {
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-r * 0.85, -r * 0.62, r * 1.7, r * 1.24, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(2, 0, r * 0.38, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

const s = stage(stageBox, (ctx, w, h, dt) => {
  canvasSize = { w, h };
  if (!calm) animT += dt;

  // Handle EVA keyboard input seamlessly
  if (state.tab === 'eva') {
    const kPush = (calm ? 0.35 : 0.65) * dt;
    if (keys.has('left')) { state.astro.vx -= kPush; state.astro.puff = { dx: 1, dy: 0, life: 0.15 }; }
    if (keys.has('right')) { state.astro.vx += kPush; state.astro.puff = { dx: -1, dy: 0, life: 0.15 }; }
    if (keys.has('up')) { state.astro.vy -= kPush; state.astro.puff = { dx: 0, dy: 1, life: 0.15 }; }
    if (keys.has('down')) { state.astro.vy += kPush; state.astro.puff = { dx: 0, dy: -1, life: 0.15 }; }
  }

  ctx.clearRect(0, 0, w, h);

  if (state.tab === 'cabin') {
    // ISS cabin interior with padded white/blue lockers & round porthole
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 90) ctx.strokeRect(x + 8, 12, 74, h - 24);
    // Blue Earth porthole window in centre background
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.48, Math.min(w, h) * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.8, Math.min(w, h) * 0.44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.ellipse(w * 0.46, h * 0.54, 34, 18, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 6; ctx.stroke();

    // Update physics of floating items
    for (const it of state.items) {
      if (it !== state.dragItem) {
        if (state.gravity > 0) it.vy += 420 * dt;
        it.x += it.vx * dt;
        it.y += it.vy * dt;
        if (!calm) it.rot += it.vr * dt;
        if (state.gravity > 0) it.vx *= 0.99;
        if (it.x < it.r + 10) { it.x = it.r + 10; it.vx = Math.abs(it.vx) * 0.85; }
        if (it.x > w - it.r - 10) { it.x = w - it.r - 10; it.vx = -Math.abs(it.vx) * 0.85; }
        if (it.y < it.r + 10) { it.y = it.r + 10; it.vy = Math.abs(it.vy) * 0.85; }
        if (it.y > h - it.r - 10) {
          it.y = h - it.r - 10;
          it.vy = state.gravity > 0 ? -Math.abs(it.vy) * 0.45 : -Math.abs(it.vy) * 0.85;
          if (state.gravity > 0 && Math.abs(it.vy) < 18) it.vy = 0;
        }
      }
      drawCabinProp(ctx, it, animT);
    }

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 13px system-ui, sans-serif';
    ctx.fillText(state.gravity === 0 ? '0G MICROGRAVITY — Drag & fling objects!' : '1G EARTH GRAVITY — Notice everything falls!', 14, 24);
  } else if (state.tab === 'greenhouse') {
    // Passive gentle plant growth when watered + purple LEDs + fan
    if (state.waterLevel > 0.05 && state.growth < 1) {
      const rate = (state.ledMode === 'purple' ? 0.045 : 0.02) * (state.fanOn ? 1.25 : 0.6);
      state.growth = Math.min(1, state.growth + rate * dt);
      state.waterLevel = Math.max(0.05, state.waterLevel - 0.015 * dt);
    }

    // Chamber background
    const isPurple = state.ledMode === 'purple';
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, isPurple ? '#581c87' : '#334155');
    g.addColorStop(0.55, isPurple ? '#3b0764' : '#1e293b');
    g.addColorStop(1, '#0f172a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Top LED Light Bar
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(w * 0.14, 14, w * 0.72, 22);
    for (let i = 0; i < 9; i++) {
      const lx = w * 0.18 + (i / 8) * w * 0.64;
      ctx.fillStyle = isPurple ? (i % 2 === 0 ? '#f43f5e' : '#3b82f6') : '#fef9c3';
      ctx.beginPath(); ctx.arc(lx, 26, 6, 0, Math.PI * 2); ctx.fill();
    }
    // Light cone
    ctx.fillStyle = isPurple ? 'rgba(217, 70, 239, 0.16)' : 'rgba(254, 249, 195, 0.12)';
    ctx.beginPath();
    ctx.moveTo(w * 0.16, 36); ctx.lineTo(w * 0.84, 36);
    ctx.lineTo(w * 0.94, h * 0.8); ctx.lineTo(w * 0.06, h * 0.8);
    ctx.closePath(); ctx.fill();

    // 3 Root Pillows along bottom tray
    ctx.fillStyle = '#475569';
    ctx.fillRect(w * 0.12, h * 0.78, w * 0.76, 26);
    const positions = [w * 0.28, w * 0.5, w * 0.72];
    const gAmt = state.growth;

    for (const px of positions) {
      // White fabric plant pillow
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.roundRect(px - 34, h * 0.71, 68, 22, 9); ctx.fill();
      // Plant stem & leaves scaling with gAmt
      const stemH = 18 + gAmt * (h * 0.36);
      const sway = state.fanOn && !calm ? Math.sin(animT * 3 + px) * 5 : 0;
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(px, h * 0.72);
      ctx.quadraticCurveTo(px + sway * 0.5, h * 0.72 - stemH * 0.5, px + sway, h * 0.72 - stemH);
      ctx.stroke();

      if (state.cropId === 'lettuce') {
        const leaves = Math.max(2, Math.floor(2 + gAmt * 6));
        for (let l = 0; l < leaves; l++) {
          const ang = -Math.PI * 0.85 + (l / Math.max(1, leaves - 1)) * Math.PI * 0.7;
          ctx.save();
          ctx.translate(px + sway * 0.4, h * 0.71 - stemH * 0.35);
          ctx.rotate(ang);
          ctx.fillStyle = l % 2 === 0 ? '#16a34a' : '#be123c';
          ctx.beginPath();
          ctx.ellipse(0, -14 - gAmt * 22, 9 + gAmt * 12, 16 + gAmt * 24, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else {
        // Orbit Zinnia leaves + bright orange flower at top!
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.ellipse(px - 16, h * 0.72 - stemH * 0.45, 14, 6, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(px + 16, h * 0.72 - stemH * 0.55, 14, 6, 0.4, 0, Math.PI * 2); ctx.fill();
        if (gAmt > 0.55) {
          const fx2 = px + sway, fy2 = h * 0.72 - stemH;
          const pr = (gAmt - 0.5) * 44;
          for (let p = 0; p < 10; p++) {
            const a = (p / 10) * Math.PI * 2;
            ctx.fillStyle = p % 2 === 0 ? '#fb923c' : '#f97316';
            ctx.beginPath();
            ctx.ellipse(fx2 + Math.cos(a) * pr * 0.7, fy2 + Math.sin(a) * pr * 0.7, pr * 0.45, pr * 0.24, a, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.arc(fx2, fy2, pr * 0.36, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    // Air flow wisps if fan is on
    if (state.fanOn && !calm) {
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.35)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const ax = ((animT * 75 + i * 140) % (w + 60)) - 30;
        const ay = h * (0.28 + i * 0.11);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + 32, ay); ctx.stroke();
      }
    }
  } else if (state.tab === 'eva') {
    // Spacewalk EVA simulation
    const a = state.astro;
    a.x = clamp(a.x + a.vx * dt, 0.08, 0.92);
    a.y = clamp(a.y + a.vy * dt, 0.1, 0.9);
    if (state.autoBrake) {
      a.vx *= Math.pow(0.45, dt);
      a.vy *= Math.pow(0.45, dt);
    }
    if (a.puff) {
      a.puff.life -= dt;
      if (a.puff.life <= 0) a.puff = null;
    }

    // Deep space stars + curved Earth limb at bottom
    ctx.fillStyle = '#050a1c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 35; i++) {
      ctx.fillRect((i * 97) % w, (i * 53) % (h * 0.8), 2, 2);
    }
    ctx.fillStyle = '#1d4ed8';
    ctx.beginPath(); ctx.arc(w * 0.5, h * 1.55, h * 0.72, 0, Math.PI * 2); ctx.fill();

    // Station airlock hatch on left + giant golden solar wing on right
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath(); ctx.roundRect(0, h * 0.3, w * 0.13, h * 0.4, 8); ctx.fill();
    ctx.fillStyle = '#92400e';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.fillRect(w * 0.46, h * 0.14, w * 0.48, h * 0.72);
    ctx.strokeRect(w * 0.46, h * 0.14, w * 0.48, h * 0.72);
    // Solar cell grid lines
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.3)';
    ctx.lineWidth = 1.5;
    for (let gx = 0.54; gx < 0.92; gx += 0.08) {
      ctx.beginPath(); ctx.moveTo(w * gx, h * 0.14); ctx.lineTo(w * gx, h * 0.86); ctx.stroke();
    }

    // Flexible curved safety tether from airlock to astronaut
    const ax = a.x * w, ay = a.y * h;
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(w * 0.12, h * 0.5);
    ctx.quadraticCurveTo((w * 0.12 + ax) * 0.5, (h * 0.5 + ay) * 0.5 + 34, ax, ay);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw bolts
    for (const b of state.bolts) {
      const bx = b.x * w, by = b.y * h;
      const near = !b.tight && Math.hypot(b.x - a.x, b.y - a.y) < 0.11;
      if (near && !calm) {
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(bx, by, 18 + Math.sin(animT * 8) * 3, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = b.tight ? '#22c55e' : '#facc15';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.tight ? '✓' : '!', bx, by + 4);
    }

    // Astronaut jetpack puff
    if (a.puff) {
      ctx.fillStyle = 'rgba(186, 230, 253, 0.7)';
      ctx.beginPath();
      ctx.arc(ax + a.puff.dx * 24, ay + a.puff.dy * 24, 11, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cute spacewalk astronaut!
    ctx.save();
    ctx.translate(ax, ay);
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.roundRect(-16, -12, 10, 24, 4); ctx.fill(); // backpack
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.roundRect(-10, -10, 22, 26, 8); ctx.fill(); // suit
    ctx.beginPath(); ctx.arc(2, -16, 12, 0, Math.PI * 2); ctx.fill(); // helmet
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.arc(5, -16, 8, -1.1, 1.1); ctx.fill(); // gold visor
    ctx.restore();
  } else {
    // Cupola Window looking down at spinning curved Earth through 16 sunrises/day!
    if (!calm) {
      const prev = state.orbitPhase;
      state.orbitPhase = (state.orbitPhase + dt * 0.045 * state.orbitSpeed) % 1;
      if (state.orbitPhase < prev) {
        state.sunrisesSeen = (state.sunrisesSeen % 16) + 1;
      }
    }
    const dayPhase = Math.sin(state.orbitPhase * Math.PI * 2); // -1 night .. +1 day

    // Deep starfield
    ctx.fillStyle = '#040817';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 42; i++) {
      ctx.fillRect((i * 83 + 17) % w, (i * 41 + 9) % (h * 0.5), 2, 2);
    }

    // Rising/setting sun glow on the horizon!
    const horizonGlow = Math.max(0, 1 - Math.abs(dayPhase) * 2.2);
    if (horizonGlow > 0.05) {
      const sg = ctx.createRadialGradient(w * 0.5, h * 0.42, 8, w * 0.5, h * 0.42, w * 0.55);
      sg.addColorStop(0, `rgba(253, 224, 71, ${horizonGlow * 0.9})`);
      sg.addColorStop(0.4, `rgba(249, 115, 22, ${horizonGlow * 0.45})`);
      sg.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, w, h);
    }

    // Spinning curved Earth below
    const er = Math.max(w, h) * 0.92;
    const ex = w * 0.5, ey = h * 0.42 + er;
    ctx.save();
    ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.clip();

    // Ocean colour shifts smoothly between bright daytime blue and deep midnight blue
    ctx.fillStyle = dayPhase > -0.1 ? '#1d4ed8' : '#0f172a';
    ctx.fillRect(0, h * 0.35, w, h * 0.7);

    // Drifting continents
    const driftX = (state.orbitPhase * w * 2.2) % (w * 1.4);
    ctx.fillStyle = dayPhase > -0.1 ? '#22c55e' : '#1e293b';
    for (let k = -1; k <= 2; k++) {
      const lx = k * (w * 0.7) - driftX * 0.5;
      ctx.beginPath(); ctx.ellipse(lx + 110, h * 0.65, 95, 42, -0.12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(lx + 320, h * 0.76, 75, 34, 0.2, 0, Math.PI * 2); ctx.fill();
      // Twinkling city lights on the night side!
      if (dayPhase <= 0.1) {
        ctx.fillStyle = '#fde047';
        for (let c = 0; c < 8; c++) {
          ctx.fillRect(lx + 80 + c * 22, h * 0.62 + (c % 3) * 14, 3, 3);
        }
        ctx.fillStyle = '#1e293b';
      }
    }

    // White swirling clouds
    ctx.fillStyle = `rgba(255,255,255,${dayPhase > -0.1 ? 0.36 : 0.12})`;
    for (let c = 0; c < 5; c++) {
      const cx2 = ((c * 140 - state.orbitPhase * 320) % (w + 180) + w + 180) % (w + 180) - 90;
      ctx.beginPath(); ctx.ellipse(cx2, h * (0.5 + (c % 3) * 0.12), 70, 14, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Thin glowing blue atmosphere & aurora ribbon
    ctx.strokeStyle = dayPhase < 0 ? '#34d399' : '#60a5fa';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(ex, ey, er, Math.PI * 1.25, Math.PI * 1.75); ctx.stroke();

    // Iconic ISS Cupola metal window frame overlay!
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.52, Math.min(w, h) * 0.46, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 7;
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + Math.cos(ang) * Math.min(w, h) * 0.22, h * 0.52 + Math.sin(ang) * Math.min(w, h) * 0.22);
      ctx.lineTo(w * 0.5 + Math.cos(ang) * Math.min(w, h) * 0.48, h * 0.52 + Math.sin(ang) * Math.min(w, h) * 0.48);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.52, Math.min(w, h) * 0.22, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = '#fde047';
    ctx.font = '700 13px system-ui, sans-serif';
    ctx.fillText(`Sunrise ${state.sunrisesSeen} / 16 • ${dayPhase > 0.1 ? '☀️ Orbital Day' : dayPhase < -0.1 ? '🌌 Orbital Night' : '🌅 Sunrise Glow!'}`, 14, 24);
  }

  fx.draw(ctx, dt);
});

// Canvas pointer interaction (drag/fling in Cabin, tap-to-puff in EVA, tap-to-discover in Cupola)
drag(s.canvas, {
  down(cx, cy) {
    if (state.tab === 'cabin') {
      for (let i = state.items.length - 1; i >= 0; i--) {
        const it = state.items[i];
        if (Math.hypot(cx - it.x, cy - it.y) <= it.r + 12) {
          state.dragItem = it;
          state.dragLast = { x: cx, y: cy, vx: 0, vy: 0 };
          sfx(it.kind === 'water' ? 'bubble' : 'tap');
          return true;
        }
      }
      return false;
    }
    if (state.tab === 'eva') {
      // Tap anywhere on the spacewalk canvas to puff gently toward that spot!
      const tx = cx / Math.max(1, canvasSize.w);
      const ty = cy / Math.max(1, canvasSize.h);
      const dx = tx - state.astro.x, dy = ty - state.astro.y;
      const d = Math.hypot(dx, dy) || 1;
      applyJetpack(dx / d, dy / d);
      return false;
    }
    if (state.tab === 'cupola') {
      unlockNextFact();
      return false;
    }
    return false;
  },
  move(cx, cy) {
    if (state.tab === 'cabin' && state.dragItem) {
      const vx = (cx - state.dragLast.x) * 14;
      const vy = (cy - state.dragLast.y) * 14;
      state.dragItem.x = clamp(cx, state.dragItem.r + 8, canvasSize.w - state.dragItem.r - 8);
      state.dragItem.y = clamp(cy, state.dragItem.r + 8, canvasSize.h - state.dragItem.r - 8);
      state.dragLast = { x: cx, y: cy, vx: clamp(vx, -260, 260), vy: clamp(vy, -260, 260) };
    }
  },
  up() {
    if (state.tab === 'cabin' && state.dragItem) {
      state.dragItem.vx = state.dragLast.vx;
      state.dragItem.vy = state.dragLast.vy;
      state.dragItem = null;
    }
  },
});

initCabinItems();
loadEvaMission(0);
renderTop();
renderTabs();
renderPanel();
