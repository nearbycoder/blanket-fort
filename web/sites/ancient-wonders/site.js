import { h, $, ready, stage, button, save, sound, sayButton, toast, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { WONDERS, drawWonderHalf } from './wonders.js';

await ready;

let visited = new Set(await save.get('visited', ['giza']));
let clues = new Set(await save.get('clues', []));
let curIdx = 0;
let split = 0.52; // 0 = all Now, 1 = all Then
let filter = 'All';
let dragging = false;
let t = 0;
let activeHotspot = null;

const totalClues = WONDERS.reduce((n, w) => n + w.hotspots.length, 0);

// ---------- UI
const wrap = h('div', { class: 'atlas-wrap' });
$('#main').append(wrap);

const progressPill = h('div', { class: 'pill' });
const stageBox = h('div', { class: 'stage-box' });
const thenTag = h('span', { class: 'era-tag then' }, 'THEN · Heyday');
const nowTag = h('span', { class: 'era-tag now' }, 'NOW · Today');
const hotspotLayer = h('div', { style: 'position:absolute;inset:0;pointer-events:none' });
stageBox.append(thenTag, nowTag, hotspotLayer);

const slider = h('input', {
  type: 'range', min: '0', max: '100', value: '52', 'aria-label': 'Then and Now time slider',
  oninput: () => { split = Number(slider.value) / 100; },
});

const headBox = h('div', { class: 'wonder-head' });
const compareGrid = h('div', { class: 'compare-grid' });
const cluePanel = h('div', { class: 'clue-panel', hidden: true });
const wonderGrid = h('div', { class: 'wonder-grid' });

const tabs = ['All', 'Ancient 7', 'World Marvel'];
const tabBtns = tabs.map((name) => h('button', {
  type: 'button',
  'aria-pressed': String(name === filter),
  onclick: () => {
    filter = name;
    tabBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(tabs[i] === filter)));
    sfx('tap');
    renderGrid();
  },
}, name === 'All' ? 'All 18 Wonders' : name === 'Ancient 7' ? '7 Ancient Wonders' : '11 World Marvels'));

function updateProgress() {
  progressPill.textContent = `Explored: ${visited.size}/18 · Clues: ${clues.size}/${totalClues}`;
}

function selectWonder(idx) {
  curIdx = (idx + WONDERS.length) % WONDERS.length;
  const w = WONDERS[curIdx];
  activeHotspot = null;
  cluePanel.hidden = true;
  if (!visited.has(w.id)) {
    visited.add(w.id);
    save.set('visited', [...visited]);
  }
  renderWonderInfo();
  renderHotspots();
  renderGrid();
  updateProgress();
}

function renderHotspots() {
  const w = WONDERS[curIdx];
  hotspotLayer.replaceChildren(...w.hotspots.map((hs, i) => {
    const key = `${w.id}:${i}`;
    const found = clues.has(key);
    return h('button', {
      type: 'button',
      class: `hotspot ${found ? 'found' : ''}`,
      style: `left:${hs.x * 100}%;top:${hs.y * 100}%;pointer-events:auto`,
      'aria-label': `Inspect ${hs.title}`,
      title: hs.title,
      onclick: (e) => {
        e.stopPropagation();
        activeHotspot = hs;
        const isNew = !clues.has(key);
        if (isNew) {
          clues.add(key);
          save.set('clues', [...clues]);
          sfx('sparkle');
          if (clues.size === totalClues) sound.win();
          else sound.good();
        } else {
          sfx('page');
        }
        cluePanel.hidden = false;
        cluePanel.replaceChildren(
          h('h3', `Magnifying Clue: ${hs.title}`),
          h('p', hs.note),
          h('div', { class: 'row', style: 'margin-top:8px' },
            sayButton(() => `${hs.title}. ${hs.note}`),
          ),
        );
        renderHotspots();
        updateProgress();
      },
    }, found ? '✓' : '🔍');
  }));
}

function renderWonderInfo() {
  const w = WONDERS[curIdx];
  headBox.replaceChildren(
    h('div', null,
      h('div', { class: 'meta-row' },
        h('span', { class: `tag ${w.group === 'Ancient 7' ? 'ancient' : ''}` }, w.group),
        h('span', { class: 'tag' }, w.place),
        h('span', { class: 'tag' }, `Built ${w.built}`),
        h('span', { class: 'tag' }, w.status),
      ),
      h('h2', w.name),
    ),
    h('div', { class: 'row' },
      sayButton(() => `${w.name}, in ${w.place}, built ${w.built}. In its heyday: ${w.thenFact} Today: ${w.nowFact}`),
      button('◀ Prev', () => { sfx('page'); selectWonder(curIdx - 1); }, { class: 'btn soft' }),
      button('Next ▶', () => { sfx('page'); selectWonder(curIdx + 1); }, { class: 'btn' }),
    ),
  );
  compareGrid.replaceChildren(
    h('div', { class: 'compare-box' }, h('strong', 'Then · In its Heyday'), w.thenFact),
    h('div', { class: 'compare-box now' }, h('strong', 'Now · Today'), w.nowFact),
  );
}

function renderGrid() {
  const list = filter === 'All' ? WONDERS : WONDERS.filter((w) => w.group === filter);
  wonderGrid.replaceChildren(...list.map((w) => {
    const idx = WONDERS.indexOf(w);
    const foundCount = w.hotspots.filter((_, i) => clues.has(`${w.id}:${i}`)).length;
    return h('button', {
      type: 'button',
      class: 'w-tile',
      'aria-current': String(idx === curIdx),
      onclick: () => {
        sfx('page');
        selectWonder(idx);
        stageBox.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' });
      },
    },
      h('strong', w.name),
      h('small', `${w.place} · ${w.group}`),
      h('small', `Clues: ${foundCount}/${w.hotspots.length}`),
    );
  }));
}

const viewerCard = h('section', { class: 'viewer-card' },
  stageBox,
  h('div', { class: 'slider-row' },
    h('span', 'NOW'),
    slider,
    h('span', 'THEN'),
  ),
  headBox,
  cluePanel,
  compareGrid,
);

wrap.append(
  h('div', { class: 'top-bar' }, h('h1', 'Ancient Wonders'), progressPill),
  viewerCard,
  h('div', { class: 'strip-tabs' }, tabBtns),
  wonderGrid,
);

// ---------- SPLIT-SCREEN CANVAS
function draw(c, w, hh, dt) {
  t += calm ? dt * 0.2 : dt;
  const wonder = WONDERS[curIdx];
  const cutX = w * split;

  // Draw NOW (full canvas)
  drawWonderHalf(c, w, hh, wonder, true, t);

  // Clip LEFT side (0 .. cutX) and draw THEN (Heyday)!
  c.save();
  c.beginPath();
  c.rect(0, 0, cutX, hh);
  c.clip();
  drawWonderHalf(c, w, hh, wonder, false, t);
  c.restore();

  // Golden brass divider curtain & draggable handle
  c.strokeStyle = '#fff9e6';
  c.lineWidth = 4;
  c.beginPath(); c.moveTo(cutX, 0); c.lineTo(cutX, hh); c.stroke();

  c.fillStyle = '#c8842e';
  c.beginPath(); c.arc(cutX, hh * 0.5, 19, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#fff9e6'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#fff';
  c.font = '700 13px Andika, sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText('◀ ▶', cutX, hh * 0.5);
}

const S = stage(stageBox, draw);

const updateSplitFromPointer = (e) => {
  const r = S.canvas.getBoundingClientRect();
  split = clamp((e.clientX - r.left) / Math.max(1, r.width), 0.04, 0.96);
  slider.value = String(Math.round(split * 100));
};
S.canvas.addEventListener('pointerdown', (e) => {
  dragging = true;
  S.canvas.setPointerCapture(e.pointerId);
  updateSplitFromPointer(e);
});
S.canvas.addEventListener('pointermove', (e) => {
  if (dragging) updateSplitFromPointer(e);
});
for (const ev of ['pointerup', 'pointercancel']) {
  S.canvas.addEventListener(ev, () => { dragging = false; });
}

selectWonder(0);
toast('Drag the gold handle left and right to compare Then & Now — tap 🔍 circles for archaeology clues!');
