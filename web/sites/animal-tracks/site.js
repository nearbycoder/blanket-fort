import { h, $, ready, stage, drag, button, modal, save, sound, toast, sayButton, pick, shuffle, rnd, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { ANIMALS, GROUNDS, drawPrint, trackSvg } from './tracks.js';

await ready;

const solvedIds = new Set(await save.get('solved', []));
const fx = sparks();

const state = {
  mode: 'mystery', // mystery | atlas | stamp
  // Mystery state
  mystery: null,
  choices: [],
  wrongIds: new Set(),
  answered: false,
  showHint: false,
  // Atlas state
  habitat: 'All',
  // Stamp state
  stampAnimal: ANIMALS[0],
  stampGround: 'mud',
  stamps: [], // [{ x, y, rot, shape, size, ground }]
  walker: null, // animated walking animal across canvas
};

let currentStage = null;

function pickNextMystery() {
  const unsolved = ANIMALS.filter((a) => !solvedIds.has(a.id));
  const target = pick(unsolved.length ? unsolved : ANIMALS);
  const decoys = shuffle(ANIMALS.filter((a) => a.id !== target.id)).slice(0, 3);
  state.mystery = target;
  state.choices = shuffle([target, ...decoys]);
  state.wrongIds = new Set();
  state.answered = false;
  state.showHint = false;
}

function generateGaitPoints(animal, w, h) {
  const pts = [];
  const yMid = h * 0.54;
  const count = animal.gait === 'hop' ? 4 : animal.gait === 'sideways' ? 7 : 6;
  const stepX = (w - 100) / Math.max(1, count - 1);
  for (let i = 0; i < count; i++) {
    const x = 50 + i * stepX;
    if (animal.gait === 'hop') {
      // Y-shaped bounding prints: 2 front smaller, 2 hind larger ahead!
      pts.push({ x: x - 16, y: yMid - 10, rot: Math.PI * 0.5, scale: 0.62 });
      pts.push({ x: x - 6, y: yMid + 10, rot: Math.PI * 0.5, scale: 0.62 });
      pts.push({ x: x + 16, y: yMid - 18, rot: Math.PI * 0.5, scale: 1.05 });
      pts.push({ x: x + 16, y: yMid + 18, rot: Math.PI * 0.5, scale: 1.05 });
    } else if (animal.gait === 'direct') {
      pts.push({ x, y: yMid + (i % 2 ? 5 : -5), rot: Math.PI * 0.5, scale: 0.92 });
    } else if (animal.gait === 'waddle') {
      pts.push({ x, y: yMid + (i % 2 ? 22 : -22), rot: Math.PI * 0.5 + (i % 2 ? -0.25 : 0.25), scale: 0.95 });
    } else if (animal.gait === 'sideways') {
      pts.push({ x, y: yMid + (i % 2 ? 12 : -12), rot: 0, scale: 0.85 });
    } else if (animal.gait === 'crawl') {
      pts.push({ x, y: yMid, rot: Math.PI * 0.5, scale: 1.1 });
    } else {
      pts.push({ x, y: yMid + (i % 2 ? 14 : -14), rot: Math.PI * 0.5, scale: 0.92 });
    }
  }
  return pts;
}

function drawGroundSurface(c, w, h, groundKey) {
  const g = GROUNDS[groundKey] || GROUNDS.mud;
  c.fillStyle = g.bg;
  c.fillRect(0, 0, w, h);
  // Subtle organic texture speckles
  c.fillStyle = g.grain;
  for (let i = 0; i < 65; i++) {
    const px = ((i * 97) % 1000) / 1000 * w;
    const py = ((i * 53 + 17) % 1000) / 1000 * h;
    c.beginPath(); c.arc(px, py, 2 + (i % 3), 0, Math.PI * 2); c.fill();
  }
  return g;
}

function drawMysteryStage(c, w, h, dt) {
  const a = state.mystery;
  const g = drawGroundSurface(c, w, h, a.ground);

  // Trail across lower half
  const pts = generateGaitPoints(a, w, h + 110);
  const printR = Math.min(20, Math.max(12, 10 + Math.sqrt(a.size) * 1.9));
  for (const pt of pts) {
    c.save();
    c.translate(pt.x, pt.y);
    c.rotate(pt.rot);
    drawPrint(c, a.shape, printR * pt.scale, g.print, g.rim);
    c.restore();
  }

  // Magnifying glass loupe at top-center showing crisp enlarged print + cm ruler!
  const lx = w * 0.5, ly = Math.min(110, h * 0.34), lr = Math.min(82, h * 0.28);
  c.save();
  c.fillStyle = g.bg;
  c.strokeStyle = '#3b2818';
  c.lineWidth = 7;
  c.beginPath(); c.arc(lx, ly, lr, 0, Math.PI * 2); c.fill(); c.stroke();
  c.strokeStyle = '#e6b84c';
  c.lineWidth = 3;
  c.beginPath(); c.arc(lx, ly, lr + 3, 0, Math.PI * 2); c.stroke();

  c.save();
  c.beginPath(); c.arc(lx, ly, lr - 4, 0, Math.PI * 2); c.clip();
  c.translate(lx, ly);
  drawPrint(c, a.shape, lr * 0.68, g.print, g.rim);
  c.restore();

  // Size ruler tag beside magnifying glass
  const rx = Math.min(w - 92, lx + lr + 14);
  c.fillStyle = '#2d2016dd';
  c.beginPath(); c.roundRect(rx, ly - 24, 82, 48, 12); c.fill();
  c.fillStyle = '#ffe099';
  c.font = '700 11px "Andika", sans-serif';
  c.textAlign = 'center';
  c.fillText('Print Size', rx + 41, ly - 6);
  c.fillStyle = '#fff';
  c.font = '400 18px "Bagel Fat One", sans-serif';
  c.fillText(`${a.size} cm`, rx + 41, ly + 15);
  c.restore();

  // Habitat & Ground pill top-left
  c.fillStyle = '#2d2016cc';
  c.beginPath(); c.roundRect(12, 12, 152, 32, 12); c.fill();
  c.fillStyle = '#fff';
  c.font = '700 12px "Andika", sans-serif';
  c.textAlign = 'left';
  c.fillText(`${a.habitat} • ${g.name}`, 22, 32);

  fx.draw(c, dt);
}

function drawStampStage(c, w, h, dt) {
  const g = drawGroundSurface(c, w, h, state.stampGround);

  // Animated walker stamping footprints across ground!
  if (state.walker) {
    state.walker.timer += dt;
    const interval = calm ? 0.12 : 0.24;
    if (state.walker.timer >= interval && state.walker.idx < state.walker.pts.length) {
      state.walker.timer = 0;
      const pt = state.walker.pts[state.walker.idx++];
      state.stamps.push({
        x: pt.x,
        y: pt.y,
        rot: pt.rot,
        shape: state.walker.animal.shape,
        size: Math.min(24, Math.max(12, 11 + Math.sqrt(state.walker.animal.size) * 2)) * pt.scale,
      });
      sfx('felt-step', { vol: 0.35, rate: rnd(0.85, 1.15) });
    }
    if (state.walker.idx >= state.walker.pts.length) state.walker = null;
  }

  for (const st of state.stamps) {
    c.save();
    c.translate(st.x, st.y);
    c.rotate(st.rot);
    drawPrint(c, st.shape, st.size, g.print, g.rim);
    c.restore();
  }

  c.fillStyle = '#2d2016cc';
  c.beginPath(); c.roundRect(12, 12, 260, 32, 12); c.fill();
  c.fillStyle = '#fff';
  c.font = '700 12px "Andika", sans-serif';
  c.textAlign = 'left';
  c.fillText(`Tap/drag to stamp ${state.stampAnimal.name} tracks!`, 22, 32);

  fx.draw(c, dt);
}

// ---------- Modals & Actions
function openAnimalCard(a) {
  sfx('open');
  const ratio = Math.min(100, Math.round((a.size / 46) * 100));
  const handPct = Math.round((14 / 46) * 100);
  const readText = `${a.name}. Habitat: ${a.habitat}. Foot type: ${a.foot}. Print size: ${a.size} centimetres. ${a.fact}`;
  modal(
    a.name,
    h('div', { class: 'at-modal-hero' },
      h('div', { svg: trackSvg(a) }),
      h('div', {},
        h('p', { style: 'margin:0 0 6px;font-weight:700;color:#6e4320' }, `${a.habitat}  •  ${a.foot}`),
        h('p', { style: 'margin:0' }, a.fact),
      ),
    ),
    h('div', { class: 'at-clues' },
      h('div', { class: 'at-clue-box' }, h('b', 'Print Length'), `${a.size} cm`),
      h('div', { class: 'at-clue-box' }, h('b', 'Stride Length'), `${a.stride} cm`),
      h('div', { class: 'at-clue-box' }, h('b', 'Gait Pattern'), a.gait),
      h('div', { class: 'at-clue-box' }, h('b', 'Best Surface'), GROUNDS[a.ground].name),
    ),
    h('div', { class: 'at-scale-bar' },
      h('strong', { style: 'font-size:.88rem' }, `Size vs Kid’s Handprint (14 cm): ${a.size} cm`),
      h('div', { class: 'at-bar-track' }, h('div', { class: 'at-bar-fill', style: `width:${Math.max(6, ratio)}%` })),
      h('small', { style: 'color:#6e533c' }, a.size < 10 ? 'Smaller than your hand!' : a.size <= 16 ? 'About the size of your hand!' : `Bigger than your hand (${Math.round((a.size / 14) * 10) / 10}× handprints)!`),
      h('div', { style: `margin-top:4px;font-size:.76rem;color:#825a38` }, `Reference: 14 cm handprint = ${handPct}% of an elephant print`),
    ),
    h('div', { class: 'row' },
      sayButton(() => readText),
      button('Stamp This Trail', () => {
        const dlg = $('dialog[open]');
        if (dlg) dlg.close();
        state.stampAnimal = a;
        state.stampGround = a.ground;
        state.mode = 'stamp';
        syncModes();
        renderView();
      }, { class: 'btn soft' }),
    ),
  );
}

// ---------- UI Construction
const main = $('#main');
const badgeEl = h('div', { class: 'at-badge' });
const viewHost = h('div');

function updateBadge() {
  badgeEl.textContent = `Tracks Identified: ${solvedIds.size} / ${ANIMALS.length}`;
}

const btnMystery = button('Trail Mystery', () => { sfx('page'); state.mode = 'mystery'; syncModes(); renderView(); }, { class: 'btn' });
const btnAtlas = button('Track Atlas (36)', () => { sfx('page'); state.mode = 'atlas'; syncModes(); renderView(); }, { class: 'btn soft' });
const btnStamp = button('Stamp a Trail', () => { sfx('page'); state.mode = 'stamp'; syncModes(); renderView(); }, { class: 'btn soft' });

function syncModes() {
  btnMystery.setAttribute('aria-pressed', String(state.mode === 'mystery'));
  btnAtlas.setAttribute('aria-pressed', String(state.mode === 'atlas'));
  btnStamp.setAttribute('aria-pressed', String(state.mode === 'stamp'));
}

function renderMystery() {
  if (!state.mystery) pickNextMystery();
  const a = state.mystery;
  const stageWrap = h('div', { class: 'at-stage' });
  const panel = h('div', { class: 'at-panel' });

  const renderPanel = () => {
    const kids = [
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
        h('h2', state.answered ? `It’s a ${a.name}!` : 'Who walked past?'),
        sayButton(() => state.answered ? `${a.name}. ${a.fact}` : `Habitat: ${a.habitat}. Foot type: ${a.foot}. Print size: ${a.size} centimetres. ${a.clue}`),
      ),
      h('div', { class: 'at-clues' },
        h('div', { class: 'at-clue-box' }, h('b', 'Habitat'), a.habitat),
        h('div', { class: 'at-clue-box' }, h('b', 'Print Size'), `${a.size} cm`),
        h('div', { class: 'at-clue-box' }, h('b', 'Stride'), `${a.stride} cm`),
        h('div', { class: 'at-clue-box' }, h('b', 'Foot Type'), a.foot),
      ),
      state.answered
        ? h('div', { class: 'at-hint', style: 'background:#e8f8f0;border-color:#2d9e64;color:#12452b' }, a.fact)
        : (state.showHint
          ? h('div', { class: 'at-hint' }, `Field Clue: ${a.clue}`)
          : button('Need a Detective Clue?', () => { sfx('sparkle'); state.showHint = true; renderPanel(); }, { class: 'btn soft' })),
      h('div', { class: 'at-choices' },
        state.choices.map((ch) => {
          const isRight = state.answered && ch.id === a.id;
          const isWrong = state.wrongIds.has(ch.id);
          return h('button', {
            type: 'button',
            class: `at-choice ${isRight ? 'right' : isWrong ? 'wrong' : ''}`,
            disabled: state.answered || isWrong,
            onclick: () => {
              if (ch.id === a.id) {
                state.answered = true;
                const fresh = !solvedIds.has(a.id);
                if (fresh) {
                  solvedIds.add(a.id);
                  save.set('solved', [...solvedIds]);
                }
                if (fresh && solvedIds.size === ANIMALS.length) {
                  sound.win();
                  toast('All 36 animal tracks identified! Master Wildlife Tracker!', 5000);
                } else {
                  sfx(a.sfx || 'good');
                  sfx('star', { vol: 0.4 });
                  toast(`Spot on! That trail belongs to the ${a.name}!`, 3000);
                }
                const r = stageWrap.getBoundingClientRect();
                fx.burst(r.width * 0.5, r.height * 0.35, { n: 24, colours: ['#ffd56b', '#2d9e64', '#fff'] });
                updateBadge();
                renderPanel();
              } else {
                state.wrongIds.add(ch.id);
                sfx('bad');
                toast(`Not ${ch.name}—check the toes and print size!`, 2400);
                renderPanel();
              }
            },
          }, ch.name);
        }),
      ),
      state.answered && button('Next Trail Mystery →', () => {
        sfx('page');
        pickNextMystery();
        renderPanel();
      }, { class: 'btn big', style: 'width:100%' }),
    ];
    panel.replaceChildren(...kids.filter(Boolean));
  };

  viewHost.replaceChildren(
    h('div', { class: 'at-grid' },
      h('div', { class: 'at-stage-card' }, stageWrap),
      panel,
    ),
  );
  if (currentStage) currentStage.running = false;
  currentStage = stage(stageWrap, drawMysteryStage);
  renderPanel();
}

function renderAtlas() {
  if (currentStage) { currentStage.running = false; currentStage = null; }
  const habitats = ['All', 'Forest', 'Wetland', 'Snow & Ice', 'Savanna', 'Coast & Desert'];
  const filters = h('div', { class: 'at-filters' },
    habitats.map((hab) => button(hab, () => {
      sfx('tap');
      state.habitat = hab;
      renderAtlas();
    }, { class: 'btn soft', 'aria-pressed': String(state.habitat === hab) })),
  );
  const shown = state.habitat === 'All' ? ANIMALS : ANIMALS.filter((a) => a.habitat === state.habitat);
  const grid = h('div', { class: 'at-atlas' },
    shown.map((a) => h('button', {
      type: 'button',
      class: `at-card ${solvedIds.has(a.id) ? 'found' : ''}`,
      onclick: () => openAnimalCard(a),
    },
      h('div', { svg: trackSvg(a) }),
      h('strong', a.name),
      h('small', `${a.size} cm • ${a.habitat}`),
    )),
  );
  viewHost.replaceChildren(
    h('p', { style: 'margin-bottom:10px' }, 'Browse all 36 real animal tracks! Tap any print to compare it with your handprint and learn how it walks.'),
    filters,
    grid,
  );
}

function renderStamp() {
  const stageWrap = h('div', { class: 'at-stage' });
  const panel = h('div', { class: 'at-panel' });

  const renderPanel = () => {
    const a = state.stampAnimal;
    panel.replaceChildren(
      h('h2', `Stamp: ${a.name}`),
      h('div', {},
        h('strong', '1. Choose Ground Surface:'),
        h('div', { class: 'row', style: 'margin-top:6px' },
          Object.entries(GROUNDS).map(([key, g]) => button(g.name, () => {
            sfx('tap');
            state.stampGround = key;
            renderPanel();
          }, { class: 'btn soft', 'aria-pressed': String(state.stampGround === key) })),
        ),
      ),
      h('div', {},
        h('strong', '2. Choose Animal (all 36):'),
        h('div', { class: 'at-stamp-list' },
          ANIMALS.map((an) => h('button', {
            type: 'button',
            class: 'at-chip',
            'aria-pressed': String(an.id === a.id),
            onclick: () => { sfx('tap'); state.stampAnimal = an; renderPanel(); },
          }, an.name)),
        ),
      ),
      h('div', { class: 'row' },
        button(`Walk ${a.name} Across!`, () => {
          const r = stageWrap.getBoundingClientRect();
          state.stamps = [];
          state.walker = { animal: a, pts: generateGaitPoints(a, r.width, r.height), idx: 0, timer: 99 };
        }, { class: 'btn' }),
        button('Clear Ground', () => { sfx('click-switch'); state.stamps = []; state.walker = null; }, { class: 'btn soft' }),
      ),
      h('small', { style: 'color:#6e533c' }, `Gait: ${a.gait} • Foot: ${a.foot} • Print: ${a.size} cm`),
    );
  };

  viewHost.replaceChildren(
    h('div', { class: 'at-grid' },
      h('div', { class: 'at-stage-card' }, stageWrap),
      panel,
    ),
  );
  if (currentStage) currentStage.running = false;
  currentStage = stage(stageWrap, drawStampStage);

  let lastStamp = null;
  const addStamp = (x, y) => {
    const a = state.stampAnimal;
    if (lastStamp && Math.hypot(x - lastStamp.x, y - lastStamp.y) < 34) return;
    const rot = lastStamp ? Math.atan2(y - lastStamp.y, x - lastStamp.x) + Math.PI * 0.5 : 0;
    lastStamp = { x, y };
    if (state.stamps.length > 90) state.stamps.shift();
    state.stamps.push({
      x, y, rot,
      shape: a.shape,
      size: Math.min(24, Math.max(12, 11 + Math.sqrt(a.size) * 2)),
    });
    sfx('stamp', { vol: 0.35, rate: rnd(0.85, 1.15) });
  };
  drag(currentStage.canvas, {
    down(x, y) { lastStamp = null; addStamp(x, y); },
    move(x, y) { addStamp(x, y); },
    up() { lastStamp = null; },
  });

  renderPanel();
}

function renderView() {
  if (state.mode === 'mystery') renderMystery();
  else if (state.mode === 'atlas') renderAtlas();
  else renderStamp();
}

main.append(
  h('div', { class: 'wrap' },
    h('div', { class: 'at-top' }, h('h1', 'Footprint Detective'), badgeEl),
    h('div', { class: 'at-modes' }, btnMystery, btnAtlas, btnStamp),
    viewHost,
  ),
);

updateBadge();
syncModes();
pickNextMystery();
renderView();
