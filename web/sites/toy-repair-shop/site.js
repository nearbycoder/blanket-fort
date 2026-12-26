import { h, $, ready, stage, button, save, keep, open as openMade, sound, score, toast, rnd, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { TOOLS, TOOL_MAP, TOYS, drawToy } from './toys.js';

await ready;

// Declare all state variables up front (avoid TDZ)
let fixedIds = await save.get('fixedIds', []);
let stars = await save.get('stars', 0);
let toyIdx = await save.get('toyIdx', 0);
let tab = 'bench'; // bench | shelf
let activeTool = 'needle';
let stepDone = [false, false, false];
let testAnim = 0;
let t = 0;
let W = 600;
let H = 460;
let toolSpark = null;
const fx = sparks();

if (typeof toyIdx !== 'number' || toyIdx < 0 || toyIdx >= TOYS.length) toyIdx = 0;

function loadToy(idx, silent = false) {
  toyIdx = (idx + TOYS.length) % TOYS.length;
  const toy = TOYS[toyIdx];
  const already = fixedIds.includes(toy.id);
  stepDone = already ? [true, true, true] : [false, false, false];
  activeTool = toy.steps[0].tool;
  testAnim = 0;
  save.set('toyIdx', toyIdx);
  if (!silent) sfx('door');
  renderTop();
  renderBanner();
  renderBody();
}

function toyTransform(w = W, hh = H) {
  const cx = w * 0.5;
  const cy = hh * 0.54;
  const sc = Math.min((w - 40) / 300, (hh - 130) / 260, 1.35);
  return { cx, cy, sc };
}

function applyToolAtStep(stepIndex) {
  const toy = TOYS[toyIdx];
  const step = toy.steps[stepIndex];
  if (!step || stepDone[stepIndex]) return;

  if (activeTool !== step.tool) {
    sfx('bad');
    const need = TOOL_MAP[step.tool];
    toast(`Pick the ${need.name} to ${step.label.toLowerCase()}!`);
    return;
  }

  stepDone[stepIndex] = true;
  const tool = TOOL_MAP[activeTool];
  sfx(tool.sfx);
  const { cx, cy, sc } = toyTransform();
  const px = cx + step.x * sc;
  const py = cy + step.y * sc;
  toolSpark = { x: px, y: py, color: tool.color, life: 0.65 };
  fx.burst(px, py, { n: 16, colours: [tool.color, '#ffd166', '#fff8ec'], shapes: ['star', 'dot'] });

  const nextIdx = stepDone.findIndex((d) => !d);
  if (nextIdx >= 0) {
    activeTool = toy.steps[nextIdx].tool;
    toast(`Nice work! Next: ${toy.steps[nextIdx].label}.`);
  } else {
    if (!fixedIds.includes(toy.id)) {
      fixedIds.push(toy.id);
      save.set('fixedIds', fixedIds);
      stars += 3;
      save.set('stars', stars);
      score('toy-repair-shop', fixedIds.length).catch(() => null);
    } else {
      stars += 1;
      save.set('stars', stars);
    }
    sfx('good');
    toast(`${toy.name} is mended! Press "Test Toy!" to see it work!`);
  }

  renderTop();
  renderBanner();
  renderBody();
}

function testToy() {
  const toy = TOYS[toyIdx];
  if (!stepDone.every(Boolean)) {
    sfx('bad');
    toast('Finish all 3 repairs before testing the toy!');
    return;
  }
  testAnim = 1.0;
  sfx(toy.testSfx);
  sound.win();
  const { cx, cy } = toyTransform();
  fx.burst(cx, cy - 20, { n: 28, colours: ['#ffd166', '#ff85a2', '#7ce6a8', '#70cfff'], shapes: ['star', 'heart'] });
  toast(toy.testLine, 4000);
}

async function keepPhoto() {
  const toy = TOYS[toyIdx];
  if (!stepDone.every(Boolean)) {
    sfx('bad');
    toast('Mend all 3 parts of the toy first so we can take a gleaming keepsake photo!');
    return;
  }
  sfx('camera');
  const cv = h('canvas', { width: 320, height: 320 });
  const c = cv.getContext('2d');
  // Framed Polaroid photo
  c.fillStyle = '#fffaf2';
  c.fillRect(0, 0, 320, 320);
  const bg = c.createLinearGradient(0, 0, 0, 260);
  bg.addColorStop(0, '#fae5c8');
  bg.addColorStop(1, '#e6be8c');
  c.fillStyle = bg;
  c.fillRect(16, 16, 288, 240);
  c.fillStyle = '#a86938';
  c.fillRect(16, 212, 288, 44);
  c.save();
  c.translate(160, 146);
  c.scale(0.95, 0.95);
  drawToy(c, toy, [true, true, true], 1.2, 0);
  c.restore();
  c.fillStyle = '#4d2b14';
  c.font = 'bold 17px sans-serif';
  c.textAlign = 'center';
  c.fillText(`${toy.name} — Mended!`, 160, 292);
  const thumb = cv.toDataURL('image/png');
  await keep('fixedtoy', {
    title: toy.name,
    thumb,
    data: { toyId: toy.id, name: toy.name, owner: toy.owner },
  });
}

async function openPhotos() {
  const m = await openMade('fixedtoy');
  if (!m?.data?.toyId) return;
  const idx = TOYS.findIndex((x) => x.id === m.data.toyId);
  if (idx >= 0) {
    loadToy(idx, true);
    stepDone = [true, true, true];
    sfx('page');
    renderBanner();
    renderBody();
  }
}

// ---------------- Layout ----------------
const topBar = h('div', { class: 'tr-top' });
const bannerEl = h('div', { class: 'tr-banner' });
const stageEl = h('div', { class: 'tr-stage' }, topBar, bannerEl);
const tabsEl = h('div', { class: 'tr-tabs' });
const bodyEl = h('div', { class: 'tr-body' });
const footEl = h('div', { class: 'tr-foot' });
const panelEl = h('aside', { class: 'tr-panel' }, tabsEl, bodyEl, footEl);
$('#main').append(h('div', { class: 'tr-shell' }, stageEl, panelEl));

function renderTop() {
  topBar.replaceChildren(
    h('span', { class: 'tr-pill' }, h('b', `${fixedIds.length}/16`), 'Toys Mended'),
    h('span', { class: 'tr-pill' }, h('b', `★ ${stars}`), 'Workshop Stars'),
    button('Next Toy ▶', () => loadToy(toyIdx + 1), { class: 'btn soft', style: 'min-height:34px;font-size:.8rem;padding:.2em .7em' }),
  );
}

function renderBanner() {
  const toy = TOYS[toyIdx];
  const nextIdx = stepDone.findIndex((d) => !d);
  if (nextIdx < 0) {
    bannerEl.replaceChildren(
      h('span', `All fixed! ${toy.name} is ready for a test!`),
      button('Test Toy!', testToy, { class: 'btn test-btn' }),
    );
  } else {
    const need = TOOL_MAP[toy.steps[nextIdx].tool];
    bannerEl.replaceChildren(
      h('span', `Tap the glowing ring on the toy with ${need.name}`),
      button('Use Tool Here', () => applyToolAtStep(nextIdx), { class: 'btn' }),
    );
  }
}

function renderTabs() {
  tabsEl.replaceChildren(
    button('Workbench', () => { tab = 'bench'; sfx('tick'); renderTabs(); renderBody(); }, { 'aria-pressed': String(tab === 'bench') }),
    button(`Toy Shelf (${fixedIds.length}/16)`, () => { tab = 'shelf'; sfx('page'); renderTabs(); renderBody(); }, { 'aria-pressed': String(tab === 'shelf') }),
  );
}

function renderBody() {
  if (tab === 'shelf') {
    bodyEl.replaceChildren(
      h('div', { class: 'shelf-grid' },
        ...TOYS.map((toy, i) => {
          const isFixed = fixedIds.includes(toy.id);
          return h('button', {
            type: 'button',
            class: 'shelf-btn' + (isFixed ? ' fixed' : '') + (i === toyIdx ? ' current' : ''),
            onclick: () => { tab = 'bench'; renderTabs(); loadToy(i); },
          },
            h('strong', `${isFixed ? '✓ ' : ''}${toy.name}`),
            h('small', `For ${toy.owner} · ${isFixed ? 'Mended!' : 'Needs mending'}`),
          );
        }),
      ),
    );
    return;
  }

  const toy = TOYS[toyIdx];
  const nextIdx = stepDone.findIndex((d) => !d);
  bodyEl.replaceChildren(
    h('div', { class: 'toy-card' },
      h('div', { class: 'toy-card-head' },
        h('h2', toy.name),
        h('small', { style: 'font-weight:700;opacity:.75' }, `For ${toy.owner}`),
      ),
      h('p', toy.note),
      h('div', { class: 'step-list' },
        ...toy.steps.map((st, idx) => {
          const done = stepDone[idx];
          const active = idx === nextIdx;
          const tool = TOOL_MAP[st.tool];
          return h('div', { class: 'step-row' + (done ? ' done' : active ? ' active' : '') },
            h('span', { class: 'step-dot' }, done ? '✓' : String(idx + 1)),
            h('span', { style: 'flex:1' }, `${st.label} (${tool.name})`),
          );
        }),
      ),
    ),
    h('div', { class: 'tool-grid' },
      ...TOOLS.map((tool) =>
        h('button', {
          type: 'button',
          class: 'tool-btn',
          'aria-pressed': String(activeTool === tool.id),
          onclick: () => { activeTool = tool.id; sfx('tap'); renderBody(); },
        },
          h('span', { class: 'tool-swatch', style: `background:${tool.color}` }, tool.icon),
          h('span', tool.name),
        )
      ),
    ),
  );
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Photo', keepPhoto, { class: 'btn keep' }),
    button('My Photos', openPhotos, { class: 'btn soft' }),
    button('Replay Fix', () => {
      stepDone = [false, false, false];
      activeTool = TOYS[toyIdx].steps[0].tool;
      testAnim = 0;
      sfx('whoosh');
      renderBanner();
      renderBody();
    }, { class: 'btn soft' }),
  );
}

// ---------------- Workbench Canvas ----------------
function drawBench(c, w, hh, dt) {
  W = w; H = hh;
  t += dt;
  if (testAnim > 0) testAnim = Math.max(0, testAnim - dt * 0.45);
  if (toolSpark) {
    toolSpark.life -= dt;
    if (toolSpark.life <= 0) toolSpark = null;
  }

  // Warm wooden workshop pegboard backdrop
  const wall = c.createLinearGradient(0, 0, 0, hh);
  wall.addColorStop(0, '#6e4022');
  wall.addColorStop(0.68, '#593119');
  wall.addColorStop(1, '#472512');
  c.fillStyle = wall;
  c.fillRect(0, 0, w, hh);

  // Pegboard holes
  c.fillStyle = 'rgba(35, 16, 6, 0.35)';
  for (let y = 58; y < hh * 0.64; y += 26) {
    for (let x = 24; x < w - 20; x += 28) {
      c.beginPath(); c.arc(x, y, 2.3, 0, 7); c.fill();
    }
  }

  // Warm lamp glow cone from top centre
  const glow = c.createRadialGradient(w * 0.5, 40, 20, w * 0.5, hh * 0.48, Math.max(w, hh) * 0.65);
  glow.addColorStop(0, 'rgba(255, 224, 152, 0.32)');
  glow.addColorStop(1, 'rgba(255, 224, 152, 0)');
  c.fillStyle = glow;
  c.fillRect(0, 0, w, hh);

  // Oak workbench tabletop
  const tableY = hh * 0.68;
  c.fillStyle = '#c48347';
  c.fillRect(0, tableY, w, hh - tableY);
  c.fillStyle = '#dfa060';
  c.fillRect(0, tableY, w, 12);
  c.strokeStyle = 'rgba(92, 46, 16, 0.25)';
  c.lineWidth = 2;
  for (let y = tableY + 26; y < hh; y += 22) {
    c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
  }

  // Green cutting mat under the toy
  const { cx, cy, sc } = toyTransform(w, hh);
  c.fillStyle = '#2d6e57';
  c.strokeStyle = '#6ec9a8';
  c.lineWidth = 2;
  c.beginPath();
  c.roundRect(cx - 140 * sc, tableY + 14, 280 * sc, Math.max(68, hh - tableY - 76), 12);
  c.fill(); c.stroke();

  // Draw the current toy!
  const toy = TOYS[toyIdx];
  c.save();
  c.translate(cx, cy);
  c.scale(sc, sc);
  drawToy(c, toy, stepDone, t, testAnim);
  c.restore();

  // Draw glowing repair hotspots for unfixed steps
  const pulse = calm ? 1 : 1 + Math.sin(t * 5) * 0.14;
  toy.steps.forEach((st, idx) => {
    if (stepDone[idx]) return;
    const hx = cx + st.x * sc;
    const hy = cy + st.y * sc;
    const tool = TOOL_MAP[st.tool];
    const match = activeTool === st.tool;

    c.save();
    c.strokeStyle = match ? '#ffe873' : '#fff5e6bb';
    c.fillStyle = match ? tool.color + 'cc' : 'rgba(55, 28, 12, 0.62)';
    c.lineWidth = match ? 3.5 : 2;
    c.beginPath();
    c.arc(hx, hy, 18 * pulse, 0, Math.PI * 2);
    c.fill(); c.stroke();

    c.fillStyle = '#fff';
    c.font = 'bold 13px sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(String(idx + 1), hx, hy);
    c.restore();
  });

  // Animated tool-action flash ring
  if (toolSpark) {
    c.save();
    c.strokeStyle = toolSpark.color;
    c.globalAlpha = clamp(toolSpark.life * 1.5, 0, 1);
    c.lineWidth = 4;
    c.beginPath();
    c.arc(toolSpark.x, toolSpark.y, (1 - toolSpark.life) * 58 + 12, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }

  fx.draw(c, dt);
}

const S = stage(stageEl, drawBench);
S.canvas.addEventListener('pointerdown', (e) => {
  const r = S.canvas.getBoundingClientRect();
  const px = e.clientX - r.left;
  const py = e.clientY - r.top;
  const { cx, cy, sc } = toyTransform();
  const toy = TOYS[toyIdx];

  // Check if tapping any unfixed hotspot
  let hitIdx = -1;
  let bestDist = 42;
  toy.steps.forEach((st, idx) => {
    if (stepDone[idx]) return;
    const d = Math.hypot(px - (cx + st.x * sc), py - (cy + st.y * sc));
    if (d < bestDist) { bestDist = d; hitIdx = idx; }
  });

  if (hitIdx >= 0) {
    applyToolAtStep(hitIdx);
  } else if (stepDone.every(Boolean) && Math.hypot(px - cx, py - cy) < 110 * sc) {
    testToy();
  }
});

renderTabs();
renderFoot();
loadToy(toyIdx, true);
