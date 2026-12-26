import { h, $, ready, stage, drag, button, save, sound, toast, sayButton, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { MINERALS, TUMBLER_STAGES, MOHS_TOOLS, testScratch } from './minerals.js';

await ready;

// Persistent mineral collection state: { [id]: { found, stage: 0..4, testedMohs, testedStreak } }
const savedCol = await save.get('collection', {});
const collection = {};
for (const m of MINERALS) {
  collection[m.id] = {
    found: Boolean(savedCol?.[m.id]?.found),
    stage: Number(savedCol?.[m.id]?.stage ?? 0),
    testedMohs: Boolean(savedCol?.[m.id]?.testedMohs),
    testedStreak: Boolean(savedCol?.[m.id]?.testedStreak),
  };
}
// Give 1 starter rock ready to crack or explore smoothly? No, let kids crack their very first geode in 3 taps!

function persist() {
  save.set('collection', collection);
}

const fx = sparks();

const state = {
  tab: 'crack', // 'crack' | 'tumbler' | 'test' | 'cabinet'
  // Crack station
  targetMineral: nextUnfoundMineral(),
  hits: 0,
  hitsNeeded: 4,
  justCracked: null,
  hammerAnim: 0,
  // Tumbler station
  selectedId: null,
  tumbling: false,
  tumbleProg: 0,
  barrelAngle: 0,
  // Test bench
  lastScratch: null,
  scratchAnim: 0,
  streakMarks: [],
  // Cabinet
  inspectId: MINERALS[0].id,
};

let canvasSize = { w: 480, h: 320 };
let draggingStreak = false;
let animT = 0;

function nextUnfoundMineral() {
  const unfound = MINERALS.filter((m) => !collection[m.id].found);
  if (unfound.length) return unfound[0];
  return MINERALS[Math.floor(Math.random() * MINERALS.length)];
}

function foundList() {
  return MINERALS.filter((m) => collection[m.id].found);
}

function counts() {
  let found = 0, polished = 0, tested = 0;
  for (const m of MINERALS) {
    const c = collection[m.id];
    if (c.found) found++;
    if (c.stage >= 4) polished++;
    if (c.testedMohs && c.testedStreak) tested++;
  }
  return { found, polished, tested };
}

function ensureSelected() {
  const list = foundList();
  if (!list.length) { state.selectedId = null; return null; }
  if (!state.selectedId || !collection[state.selectedId]?.found) {
    state.selectedId = list[0].id;
  }
  return MINERALS.find((m) => m.id === state.selectedId) ?? list[0];
}

// ---------- UI skeleton
const topBar = h('div', { class: 'rt-top' });
const tabBar = h('div', { class: 'rt-tabs' });
const bodyBox = h('div');
const stageBox = h('div', { class: 'rt-stage' });
const panelBox = h('div', { class: 'rt-panel' });

$('#main').append(
  h('div', { class: 'wrap' },
    topBar,
    tabBar,
    bodyBox,
  ),
);

function renderTop() {
  const c = counts();
  topBar.replaceChildren(
    h('div',
      h('h1', 'Rock & Gem Lab'),
      h('p', { style: 'margin:2px 0 0;color:#5b4b7a' }, 'Crack geodes, polish gems in a 4-stage tumbler, and run Mohs & Streak tests!'),
    ),
    h('div', { class: 'rt-badges' },
      h('span', { class: 'rt-badge' }, `🪨 ${c.found}/24 Found`),
      h('span', { class: 'rt-badge' }, `✨ ${c.polished}/24 Polished`),
      h('span', { class: 'rt-badge' }, `🔬 ${c.tested}/24 Tested`),
    ),
  );
}

function renderTabs() {
  const c = counts();
  const defs = [
    ['crack', '🔨 Crack Geodes', `${c.found}/24 discovered`],
    ['tumbler', '🌀 Rock Tumbler', '4-stage polish'],
    ['test', '🔬 Mohs & Streak', 'Hardness lab'],
    ['cabinet', '🏛️ Gem Cabinet', 'Museum shelf'],
  ];
  tabBar.replaceChildren(...defs.map(([id, title, sub]) =>
    h('button', {
      type: 'button',
      class: 'rt-tab',
      'aria-pressed': String(state.tab === id),
      onclick: () => {
        state.tab = id;
        state.tumbling = false;
        state.streakMarks = [];
        state.lastScratch = null;
        sfx('page');
        renderView();
      },
    }, h('span', title), h('small', sub)),
  ));
}

function renderView() {
  renderTop();
  renderTabs();
  if (state.tab === 'cabinet') {
    renderCabinet();
    return;
  }
  bodyBox.replaceChildren(
    h('div', { class: 'rt-grid' },
      h('div', { class: 'rt-stage-card' }, stageBox),
      panelBox,
    ),
  );
  renderPanel();
}

function tapGeode() {
  if (state.justCracked) {
    state.justCracked = null;
    state.targetMineral = nextUnfoundMineral();
    state.hits = 0;
    sfx('piece-place');
    renderPanel();
    return;
  }
  state.hits++;
  state.hammerAnim = 1;
  fx.shake(5);
  fx.burst(canvasSize.w * 0.5, canvasSize.h * 0.5, {
    n: 12,
    colours: ['#d6d3d1', '#a8a29e', state.targetMineral.accent],
    speed: 170,
  });

  if (state.hits >= state.hitsNeeded) {
    const m = state.targetMineral;
    const fresh = !collection[m.id].found;
    collection[m.id].found = true;
    state.selectedId = m.id;
    state.inspectId = m.id;
    state.justCracked = m;
    persist();
    sfx(fresh ? 'sparkle' : 'good');
    fx.burst(canvasSize.w * 0.5, canvasSize.h * 0.45, {
      n: 34,
      colours: [m.color, m.accent, '#fde047', '#ffffff'],
      speed: 260,
    });
    if (fresh && counts().found === MINERALS.length) {
      sound.win();
      toast('All 24 geodes and minerals discovered! Master Geologist!', 5000);
    } else {
      toast(`Cracked open ${m.name}!`, 2800);
    }
    renderTop();
    renderTabs();
  } else {
    sfx('knock');
  }
  renderPanel();
}

function startTumbleStage() {
  const m = ensureSelected();
  if (!m) return;
  const rec = collection[m.id];
  if (rec.stage >= 4 || state.tumbling) return;
  state.tumbling = true;
  state.tumbleProg = 0;
  sfx('marble');
  renderPanel();
}

function renderStonePicker(onPick) {
  const list = foundList();
  if (!list.length) {
    return h('div', { class: 'rt-box' },
      'Crack open your first geode in the ', h('strong', 'Crack Geodes'), ' station to bring stones here!',
    );
  }
  return h('div', { class: 'rt-picker' }, ...list.map((m) => {
    const rec = collection[m.id];
    const mark = rec.stage >= 4 ? '✨' : '';
    return h('button', {
      type: 'button',
      class: 'rt-pill',
      'aria-pressed': String(state.selectedId === m.id),
      onclick: () => {
        state.selectedId = m.id;
        state.tumbling = false;
        state.tumbleProg = 0;
        state.lastScratch = null;
        state.streakMarks = [];
        sfx('tap');
        onPick?.(m);
        renderPanel();
      },
    }, h('span', { class: 'rt-dot', style: `background:${m.color}` }), `${m.name} ${mark}`);
  }));
}

function renderPanel() {
  if (state.tab === 'crack') {
    const m = state.justCracked;
    if (m) {
      panelBox.replaceChildren(
        h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
          h('h2', `✨ ${m.name}!`),
          sayButton(() => `${m.name}. ${m.family}. Mohs hardness ${m.mohs}. ${m.fact}`),
        ),
        h('div', { class: 'rt-box' },
          h('strong', `${m.family} • Mohs ${m.mohs} • Streak: ${m.streak}`),
          h('p', { style: 'margin:6px 0 0' }, m.fact),
        ),
        h('div', { class: 'row', style: 'gap:8px' },
          button('🪨 Next Rough Geode', () => tapGeode(), { class: 'btn' }),
          button('🌀 Polish in Tumbler', () => {
            state.tab = 'tumbler';
            state.selectedId = m.id;
            sfx('open');
            renderView();
          }, { class: 'btn soft' }),
        ),
      );
    } else {
      const left = state.hitsNeeded - state.hits;
      panelBox.replaceChildren(
        h('h2', 'Quarry Cracking Table'),
        h('div', { class: 'rt-box' },
          'Tap the rough rock on the anvil (or press the hammer button) to gently crack it open and see what crystal grew inside!',
        ),
        h('p', { style: 'margin:0;font-weight:700;color:#5b21b6' },
          `Cracks: ${state.hits} / ${state.hitsNeeded} (${left} more gentle tap${left === 1 ? '' : 's'}!)`,
        ),
        h('div', { class: 'row', style: 'gap:8px' },
          button('🔨 Tap with Hammer', () => tapGeode(), { class: 'btn big' }),
          button('Pick Another Rock', () => {
            const pool = MINERALS.filter((x) => x.id !== state.targetMineral.id);
            state.targetMineral = pool[Math.floor(Math.random() * pool.length)];
            state.hits = 0;
            sfx('piece-slide');
            renderPanel();
          }, { class: 'btn soft' }),
        ),
      );
    }
    return;
  }

  if (state.tab === 'tumbler') {
    const m = ensureSelected();
    if (!m) {
      panelBox.replaceChildren(
        h('h2', '4-Stage Rock Tumbler'),
        renderStonePicker(),
        button('🔨 Go Crack a Geode', () => { state.tab = 'crack'; renderView(); }),
      );
      return;
    }
    const rec = collection[m.id];
    const nextStage = TUMBLER_STAGES[rec.stage] ?? null;
    panelBox.replaceChildren(
      h('h2', `Tumbler: ${m.name}`),
      renderStonePicker(),
      h('div', { class: 'rt-stages' }, ...TUMBLER_STAGES.map((st, i) => {
        const cls = i < rec.stage ? 'rt-step done' : (i === rec.stage ? 'rt-step now' : 'rt-step');
        return h('div', { class: cls }, `${i < rec.stage ? '✓ ' : `${st.id}. `}${st.name}`);
      })),
      h('div', { class: 'rt-box' },
        nextStage
          ? `Stage ${nextStage.id}: ${nextStage.desc}`
          : `${m.name} is fully tumbled to a dazzling mirror shine! Display it in your Gem Cabinet or polish another stone!`,
      ),
      h('div', { class: 'row', style: 'gap:8px' },
        nextStage
          ? button(state.tumbling ? `Tumbling Stage ${nextStage.id}…` : `🌀 Run Stage ${nextStage.id}: ${nextStage.name}`, startTumbleStage, { class: 'btn big', disabled: state.tumbling })
          : button('🔬 Test Mohs & Streak', () => { state.tab = 'test'; renderView(); }, { class: 'btn' }),
      ),
    );
    return;
  }

  if (state.tab === 'test') {
    const m = ensureSelected();
    if (!m) {
      panelBox.replaceChildren(
        h('h2', 'Mohs & Streak Bench'),
        renderStonePicker(),
        button('🔨 Go Crack a Geode', () => { state.tab = 'crack'; renderView(); }),
      );
      return;
    }
    const rec = collection[m.id];
    panelBox.replaceChildren(
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
        h('h2', `Testing: ${m.name}`),
        sayButton(() => `${m.name} has a Mohs hardness of ${m.mohs} and leaves a ${m.streak} streak. ${m.fact}`),
      ),
      renderStonePicker(),
      h('div', { style: 'font-weight:700;font-size:.9rem;color:#5b21b6' }, '1. Mohs Scratch Test — tap a tool to test hardness:'),
      h('div', { class: 'rt-tools' }, ...MOHS_TOOLS.map((tool) =>
        h('button', {
          type: 'button',
          class: 'rt-tool',
          onclick: () => {
            const res = testScratch(m, tool);
            state.lastScratch = { tool, ...res };
            state.scratchAnim = 1;
            if (!rec.testedMohs) {
              rec.testedMohs = true;
              persist();
              renderTop();
            }
            sfx(res.scratched ? 'dig' : 'chime');
            renderPanel();
          },
        }, `${tool.icon} ${tool.name}`, h('small', `Mohs ${tool.mohs}`)),
      )),
      state.lastScratch && h('div', { class: 'rt-box', style: `border-color:${state.lastScratch.scratched ? '#fb923c' : '#4ade80'}` },
        state.lastScratch.message,
        h('div', { style: 'margin-top:4px;font-weight:700;color:#6d28d9' }, `Measured Mohs Hardness: ${m.mohs}`),
      ),
      h('div', { class: 'rt-box' },
        h('strong', '2. Porcelain Streak Plate: '),
        'Drag your finger or mouse across the white porcelain tile on the left to rub ',
        h('strong', m.name),
        ' and reveal its real powder colour!',
        rec.testedStreak && h('div', { style: 'margin-top:5px;font-weight:700;color:#166534' }, `✓ Streak colour recorded: ${m.streak}!`),
      ),
    );
  }
}

function renderCabinet() {
  const m = MINERALS.find((x) => x.id === state.inspectId) ?? MINERALS[0];
  const rec = collection[m.id];

  const cards = MINERALS.map((gem) => {
    const g = collection[gem.id];
    const bg = g.found
      ? `radial-gradient(circle at 30% 25%, ${gem.accent}, ${gem.color} 68%)`
      : '#d4cde3';
    return h('button', {
      type: 'button',
      class: `rt-gem-card${g.found ? '' : ' locked'}`,
      'aria-pressed': String(state.inspectId === gem.id),
      onclick: () => {
        state.inspectId = gem.id;
        sfx('tap');
        renderCabinet();
      },
    },
      h('div', { class: 'rt-swatch', style: `background:${bg}` }, g.found ? (g.stage >= 4 ? '✨' : '💎') : '🪨'),
      h('strong', { style: 'font-size:.9rem' }, g.found ? gem.name : 'Unknown Geode'),
      h('div', { class: 'rt-tags' },
        g.found && h('span', { class: 'rt-tag' }, `Mohs ${gem.mohs}`),
        g.stage >= 4 && h('span', { class: 'rt-tag shine' }, 'Polished'),
        g.testedMohs && g.testedStreak && h('span', { class: 'rt-tag test' }, 'Tested'),
      ),
    );
  });

  const detail = rec.found
    ? h('div', { class: 'rt-panel', style: 'margin-bottom:14px' },
        h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap' },
          h('h2', `${m.name} — ${m.family}`),
          h('div', { class: 'row', style: 'gap:8px' },
            sayButton(() => `${m.name}. ${m.family}. Mohs hardness ${m.mohs}. Streak colour ${m.streak}. ${m.fact}`),
            rec.stage < 4 && button('🌀 Polish', () => { state.selectedId = m.id; state.tab = 'tumbler'; renderView(); }, { class: 'btn soft', style: 'min-height:40px;font-size:.88rem' }),
            button('🔬 Test', () => { state.selectedId = m.id; state.tab = 'test'; renderView(); }, { class: 'btn soft', style: 'min-height:40px;font-size:.88rem' }),
          ),
        ),
        h('div', { class: 'rt-box' },
          h('strong', `Mohs Hardness: ${m.mohs} • Streak: ${m.streak} • Tumbler Stage: ${rec.stage}/4`),
          h('p', { style: 'margin:6px 0 0' }, m.fact),
        ),
      )
    : h('div', { class: 'rt-panel', style: 'margin-bottom:14px' },
        h('h2', 'Mystery Specimen'),
        h('p', { style: 'margin:0' }, 'Crack open more rough geodes in the Quarry Cracking Table to unlock this specimen card!'),
        button('🔨 Crack Geodes', () => { state.tab = 'crack'; renderView(); }, { class: 'btn' }),
      );

  bodyBox.replaceChildren(detail, h('div', { class: 'rt-cabinet' }, ...cards));
}

// ---------- Canvas drawing helpers
function drawGemStone(ctx, x, y, r, mineral, polishStage, t) {
  ctx.save();
  ctx.translate(x, y);

  // Outer stone shape becomes rounder/smoother as polishStage goes 0 -> 4
  const smooth = polishStage / 4;
  ctx.beginPath();
  const sides = mineral.shape === 'cubes' ? 4 : mineral.shape === 'hex' ? 6 : 9;
  for (let i = 0; i <= sides; i++) {
    const a = (i / sides) * Math.PI * 2 - Math.PI / 2;
    const jag = (1 - smooth) * ((i % 2 === 0 ? 1 : 0.84) - 0.92);
    const rad = r * (1 + jag);
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad * 0.88;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();

  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 1.1);
  grad.addColorStop(0, mineral.accent);
  grad.addColorStop(0.55, mineral.color);
  grad.addColorStop(1, '#141024');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Internal pattern (bands, crystal points, or speckles)
  ctx.save();
  ctx.clip();
  if (mineral.shape === 'banded') {
    ctx.strokeStyle = mineral.accent + 'aa';
    ctx.lineWidth = 5;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.arc(0, k * 16, r * 0.9, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (mineral.shape === 'points') {
    for (let k = -2; k <= 2; k++) {
      ctx.fillStyle = k % 2 === 0 ? mineral.accent + '99' : mineral.color;
      ctx.beginPath();
      ctx.moveTo(k * 14 - 10, r * 0.7);
      ctx.lineTo(k * 14, -r * 0.55);
      ctx.lineTo(k * 14 + 10, r * 0.7);
      ctx.closePath();
      ctx.fill();
    }
  } else if (mineral.shape === 'speckled') {
    for (let k = 0; k < 10; k++) {
      ctx.fillStyle = k % 2 === 0 ? mineral.accent : '#fde047';
      ctx.beginPath();
      ctx.arc(Math.cos(k * 2.1) * r * 0.52, Math.sin(k * 1.7) * r * 0.44, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Glossy specular shine grows with polishStage!
  if (polishStage > 0) {
    ctx.fillStyle = `rgba(255,255,255,${0.12 + smooth * 0.42})`;
    ctx.beginPath();
    ctx.ellipse(-r * 0.28, -r * 0.28, r * (0.2 + smooth * 0.16), r * (0.1 + smooth * 0.08), -0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Twinkling starlight on fully polished gems
  if (polishStage >= 4) {
    const tw = calm ? 1 : 0.75 + 0.35 * Math.sin(t * 5);
    ctx.fillStyle = '#fef9c3';
    for (const [sx, sy, sr] of [[-r * 0.55, -r * 0.55, 8], [r * 0.6, -r * 0.3, 6]]) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(tw, tw);
      ctx.beginPath();
      ctx.moveTo(0, -sr); ctx.lineTo(sr * 0.28, -sr * 0.28); ctx.lineTo(sr, 0);
      ctx.lineTo(sr * 0.28, sr * 0.28); ctx.lineTo(0, sr); ctx.lineTo(-sr * 0.28, sr * 0.28);
      ctx.lineTo(-sr, 0); ctx.lineTo(-sr * 0.28, -sr * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

const s = stage(stageBox, (ctx, w, h, dt) => {
  canvasSize = { w, h };
  if (!calm) animT += dt;
  if (state.hammerAnim > 0) state.hammerAnim = Math.max(0, state.hammerAnim - dt * 4.5);
  if (state.scratchAnim > 0) state.scratchAnim = Math.max(0, state.scratchAnim - dt * 2.4);

  // Advance tumbler simulation
  if (state.tab === 'tumbler' && state.tumbling) {
    const m = ensureSelected();
    if (m) {
      const rec = collection[m.id];
      const st = TUMBLER_STAGES[rec.stage];
      if (st) {
        state.tumbleProg += dt / st.duration;
        if (!calm) state.barrelAngle += dt * 4.2;
        if (state.tumbleProg >= 1) {
          state.tumbling = false;
          state.tumbleProg = 0;
          rec.stage = Math.min(4, rec.stage + 1);
          persist();
          if (rec.stage === 4) {
            sfx('level-up');
            toast(`${m.name} now has a mirror polish!`, 3000);
            fx.burst(w * 0.5, h * 0.45, { n: 30, colours: [m.accent, m.color, '#fde047', '#fff'] });
          } else {
            sfx('good');
            toast(`Stage ${rec.stage} complete! Ready for the next grit!`, 2200);
          }
          renderTop();
          renderTabs();
          renderPanel();
        }
      }
    }
  }

  ctx.clearRect(0, 0, w, h);
  fx.before(ctx);

  // Background workshop table
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#1e1936');
  bg.addColorStop(1, '#312654');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#47396b';
  ctx.fillRect(0, h * 0.72, w, h * 0.28);

  if (state.tab === 'crack') {
    const cx = w * 0.5, cy = h * 0.52;
    const rad = Math.min(w, h) * 0.27;
    if (state.justCracked) {
      // Split geode halves showing sparkling interior!
      const m = state.justCracked;
      ctx.save();
      ctx.fillStyle = m.shell;
      ctx.beginPath(); ctx.ellipse(cx - rad * 0.48, cy, rad * 0.76, rad * 0.66, -0.18, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + rad * 0.48, cy, rad * 0.76, rad * 0.66, 0.18, 0, Math.PI * 2); ctx.fill();
      drawGemStone(ctx, cx - rad * 0.44, cy, rad * 0.56, m, 2, animT);
      drawGemStone(ctx, cx + rad * 0.44, cy, rad * 0.56, m, 2, animT);
      ctx.restore();
      ctx.fillStyle = '#fde047';
      ctx.font = '700 18px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`✨ ${m.name} Discovered! Tap for next geode`, cx, h * 0.14);
    } else {
      // Rough closed geode with growing cracks
      const m = state.targetMineral;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rr = rad * (0.9 + 0.12 * Math.sin(i * 3.1));
        const px = Math.cos(a) * rr * 1.15;
        const py = Math.sin(a) * rr * 0.92;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      const rg = ctx.createRadialGradient(-rad * 0.3, -rad * 0.3, 10, 0, 0, rad * 1.2);
      rg.addColorStop(0, '#9c8c80');
      rg.addColorStop(1, '#4a403a');
      ctx.fillStyle = rg;
      ctx.fill();
      ctx.strokeStyle = '#2e2724';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Cracks glowing with crystal hints!
      if (state.hits > 0) {
        ctx.strokeStyle = m.accent;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -rad * 0.15);
        ctx.lineTo(-rad * 0.35 * (state.hits / 3), rad * 0.25);
        if (state.hits >= 2) {
          ctx.moveTo(0, -rad * 0.15);
          ctx.lineTo(rad * 0.45, -rad * 0.35);
          ctx.lineTo(rad * 0.55, rad * 0.2);
        }
        if (state.hits >= 3) {
          ctx.moveTo(0, -rad * 0.15);
          ctx.lineTo(-rad * 0.5, -rad * 0.45);
          ctx.moveTo(0, -rad * 0.15);
          ctx.lineTo(0, rad * 0.62);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Geologist hammer icon swinging in
      ctx.save();
      const swing = state.hammerAnim > 0 ? Math.sin(state.hammerAnim * Math.PI) * -0.95 : 0.25;
      ctx.translate(cx + rad * 0.95, cy - rad * 0.55);
      ctx.rotate(swing);
      ctx.fillStyle = '#d97706';
      ctx.fillRect(-5, 0, 10, 56);
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(-24, -12, 44, 18, 5);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#e9d5ff';
      ctx.font = '700 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Tap the rough geode to crack it open!', cx, h * 0.13);
    }
  } else if (state.tab === 'tumbler') {
    const m = ensureSelected();
    const cx = w * 0.5, cy = h * 0.46;
    const br = Math.min(w, h) * 0.3;

    // Tumbler base rollers
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(cx - br * 1.15, cy + br * 0.68, br * 2.3, 28, 10);
    ctx.fill();

    // Spinning rubber barrel (hexagonal inside)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(state.barrelAngle);
    ctx.beginPath();
    ctx.arc(0, 0, br, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#64748b';
    ctx.stroke();

    // Inner tumbler baffles + swirling grit water
    ctx.beginPath();
    ctx.arc(0, 0, br * 0.84, 0, Math.PI * 2);
    ctx.fillStyle = state.tumbling ? '#3b82f633' : '#1e293b';
    ctx.fill();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.fillStyle = '#475569';
      ctx.fillRect(Math.cos(a) * br * 0.72 - 5, Math.sin(a) * br * 0.72 - 5, 10, 10);
    }
    if (m) {
      const rec = collection[m.id];
      drawGemStone(ctx, state.tumbling ? br * 0.22 : 0, state.tumbling ? br * 0.14 : 0, br * 0.42, m, rec.stage, animT);
    }
    ctx.restore();

    // Progress bar under barrel
    if (state.tumbling) {
      const pw = Math.min(260, w * 0.7);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.roundRect(cx - pw / 2, h * 0.85, pw, 16, 8); ctx.fill();
      ctx.fillStyle = '#a855f7';
      ctx.beginPath(); ctx.roundRect(cx - pw / 2, h * 0.85, pw * clamp(state.tumbleProg, 0, 1), 16, 8); ctx.fill();
    } else if (m) {
      const rec = collection[m.id];
      ctx.fillStyle = '#e9d5ff';
      ctx.font = '700 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(rec.stage >= 4 ? `✨ ${m.name} is Mirror-Polished!` : `${m.name} • Stage ${rec.stage}/4`, cx, h * 0.9);
    }
  } else if (state.tab === 'test') {
    const m = ensureSelected();
    // Porcelain Streak Plate on the bottom half + Specimen on top
    const plateX = w * 0.14, plateY = h * 0.54, plateW = w * 0.72, plateH = h * 0.34;
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(plateX, plateY, plateW, plateH, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('UNGLAZED PORCELAIN STREAK PLATE — DRAG HERE TO RUB!', w * 0.5, plateY + 18);

    // Draw mineral streak powder lines
    if (m && state.streakMarks.length) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(plateX + 6, plateY + 24, plateW - 12, plateH - 30, 8);
      ctx.clip();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = m.streakHex === '#f8fafc' ? '#cbd5e1' : m.streakHex;
      ctx.lineWidth = 10;
      ctx.beginPath();
      state.streakMarks.forEach((pt, idx) => {
        if (idx === 0 || pt.gap) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
      ctx.restore();
    }

    if (m) {
      const rec = collection[m.id];
      drawGemStone(ctx, w * 0.5, h * 0.28, Math.min(w, h) * 0.18, m, rec.stage, animT);
      // Animated scratch line across stone if Mohs test just ran
      if (state.scratchAnim > 0 && state.lastScratch) {
        const p = 1 - state.scratchAnim;
        ctx.strokeStyle = state.lastScratch.scratched ? '#fef08a' : '#94a3b8';
        ctx.lineWidth = state.lastScratch.scratched ? 4 : 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 30, h * 0.28 - 18);
        ctx.lineTo(w * 0.5 - 30 + 60 * p, h * 0.28 - 18 + 36 * p);
        ctx.stroke();
      }
    }
  }

  fx.after(ctx);
  fx.draw(ctx, dt);
});

drag(s.canvas, {
  down(cx, cy) {
    if (state.tab === 'crack') {
      tapGeode();
      return false;
    }
    if (state.tab === 'test') {
      const m = ensureSelected();
      if (!m) return false;
      if (cy >= canvasSize.h * 0.52) {
        draggingStreak = true;
        state.streakMarks.push({ x: cx, y: cy, gap: true });
        sfx('brush');
        return true;
      }
    }
    return false;
  },
  move(cx, cy) {
    if (draggingStreak && state.tab === 'test') {
      state.streakMarks.push({ x: cx, y: cy, gap: false });
      const m = ensureSelected();
      if (m && state.streakMarks.length > 6 && !collection[m.id].testedStreak) {
        collection[m.id].testedStreak = true;
        persist();
        sfx('good');
        toast(`${m.name} leaves a ${m.streak} powder streak!`, 3000);
        renderTop();
        renderTabs();
        renderPanel();
      }
    }
  },
  up() {
    draggingStreak = false;
  },
});

renderView();
