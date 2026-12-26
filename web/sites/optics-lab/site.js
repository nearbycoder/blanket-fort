import { h, $, ready, stage, drag, button, save, sound, toast, sayButton, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import {
  WORLD_W, WORLD_H, ELEMENT_INFO, BEAM_COLORS, CHAPTERS, PUZZLES,
  traceOptics, evaluatePuzzle,
} from './puzzles.js';

await ready;

const solved = new Set(await save.get('solved', []));
const fx = sparks();

const state = {
  mode: 'puzzle', // 'puzzle' | 'sandbox'
  chapter: 'mirrors',
  puzzleIdx: 0, // 0..23
  pieces: [],
  selectedIdx: -1,
  showHint: false,
  solvedNow: false,
  // Sandbox settings
  sandboxRays: 3,
  sandboxFan: 0,
  sandboxLampY: 190,
  sandboxColor: 'white',
};

let draggingIdx = -1;
let draggingLamp = false;
let dragOffset = { x: 0, y: 0 };
let canvasRect = { w: WORLD_W, h: WORLD_H };
let animT = 0;

function currentPuzzle() {
  return state.mode === 'puzzle' ? PUZZLES[state.puzzleIdx] : null;
}

function loadPuzzle(idx) {
  state.mode = 'puzzle';
  state.puzzleIdx = clamp(idx, 0, PUZZLES.length - 1);
  const p = PUZZLES[state.puzzleIdx];
  state.chapter = p.chapter;
  state.showHint = false;
  state.solvedNow = false;
  // Place tray pieces in a neat starting row along the bottom-left so kids can drag immediately!
  state.pieces = p.tray.map((item, i) => ({
    ...item,
    x: 150 + i * 115,
    y: 332,
  }));
  state.selectedIdx = state.pieces.length ? 0 : -1;
  renderAll();
}

function loadSandbox() {
  state.mode = 'sandbox';
  state.showHint = false;
  state.solvedNow = false;
  state.pieces = [
    { type: 'lens-convex', x: 260, y: 190, angle: 90, focal: 150 },
    { type: 'prism', x: 430, y: 190, angle: 90 },
  ];
  state.selectedIdx = 0;
  renderAll();
}

function addSandboxPiece(type) {
  const info = ELEMENT_INFO[type];
  const piece = {
    type,
    x: 200 + (state.pieces.length * 44) % 280,
    y: 120 + (state.pieces.length * 36) % 160,
    angle: type === 'mirror-flat' ? 135 : 90,
    ...(info.focal ? { focal: info.focal } : {}),
  };
  state.pieces.push(piece);
  state.selectedIdx = state.pieces.length - 1;
  sfx('piece-place');
  renderPanel();
}

function toWorld(cx, cy) {
  return {
    x: (cx / Math.max(1, canvasRect.w)) * WORLD_W,
    y: (cy / Math.max(1, canvasRect.h)) * WORLD_H,
  };
}

function getEvaluation() {
  if (state.mode === 'sandbox') {
    const sources = [{
      x: 55,
      y: state.sandboxLampY,
      angle: 0,
      count: state.sandboxRays,
      spread: state.sandboxFan ? 0 : (state.sandboxRays === 1 ? 0 : 62),
      fan: state.sandboxFan,
      color: state.sandboxColor,
    }];
    return {
      sources,
      segments: traceOptics(sources, state.pieces, [], null),
      hits: [],
      solved: false,
      walls: [],
      eye: null,
    };
  }
  const p = currentPuzzle();
  const ev = evaluatePuzzle(p, state.pieces);
  return { ...ev, sources: p.sources, walls: p.walls ?? [], eye: p.eye ?? null };
}

function checkSolved() {
  if (state.mode !== 'puzzle') return;
  const p = currentPuzzle();
  const ev = evaluatePuzzle(p, state.pieces);
  updateStatusPills(ev);
  if (ev.solved && !state.solvedNow) {
    state.solvedNow = true;
    const fresh = !solved.has(p.id);
    if (fresh) {
      solved.add(p.id);
      save.set('solved', [...solved]);
    }
    if (fresh && solved.size === PUZZLES.length) {
      sound.win();
      toast('All 24 optical puzzles solved! Master of Light!', 5000);
    } else {
      sfx(fresh ? 'level-up' : 'good');
      toast(`Solved: ${p.title}!`, 3000);
    }
    fx.burst(canvasRect.w * 0.55, canvasRect.h * 0.45, {
      n: 28,
      colours: ['#ffd84d', '#4cc3ff', '#ff5c77', '#45e58a'],
    });
    renderTop();
    renderTabs();
    renderPuzzleBar();
  } else if (!ev.solved) {
    state.solvedNow = false;
  }
}

// ---------- UI skeleton
const topBar = h('div', { class: 'ol-top' });
const tabBar = h('div', { class: 'ol-tabs' });
const puzzleBar = h('div', { class: 'ol-pbar' });
const stageBox = h('div', { class: 'ol-stage' });
const panelBox = h('div', { class: 'ol-panel' });
const tipBox = h('div', { class: 'ol-tip' });
const statusBox = h('div', { class: 'ol-status' });

$('#main').append(
  h('div', { class: 'wrap' },
    topBar,
    tabBar,
    puzzleBar,
    h('div', { class: 'ol-grid' },
      h('div', { class: 'ol-stage-card' }, stageBox),
      panelBox,
    ),
    tipBox,
  ),
);

function renderTop() {
  topBar.replaceChildren(
    h('div',
      h('h1', 'Lens & Mirror Lab'),
      h('p', { style: 'margin:2px 0 0;color:#424c78' }, 'Drag lenses, mirrors, prisms, and filters to steer sunbeams!'),
    ),
    h('span', { class: 'ol-badge' }, `⭐ ${solved.size} / ${PUZZLES.length} Solved`),
  );
}

function renderTabs() {
  const btns = CHAPTERS.map((ch) => {
    const count = PUZZLES.slice(ch.range[0], ch.range[1]).filter((p) => solved.has(p.id)).length;
    return h('button', {
      type: 'button',
      class: 'ol-tab',
      'aria-pressed': String(state.mode === 'puzzle' && state.chapter === ch.id),
      onclick: () => {
        sfx('page');
        loadPuzzle(ch.range[0]);
      },
    }, h('span', `${ch.icon} ${ch.title}`), h('small', `${count}/6 solved`));
  });
  btns.push(h('button', {
    type: 'button',
    class: 'ol-tab',
    'aria-pressed': String(state.mode === 'sandbox'),
    onclick: () => {
      sfx('open');
      loadSandbox();
    },
  }, h('span', '✨ Free Lab'), h('small', 'Build anything')));
  tabBar.replaceChildren(...btns);
}

function renderPuzzleBar() {
  if (state.mode === 'sandbox') {
    puzzleBar.replaceChildren(
      h('span', { style: 'font-weight:700;color:#2e48b8' }, 'Free Optics Sandbox — drag the lamp up/down or add any pieces below!'),
    );
    return;
  }
  const ch = CHAPTERS.find((c) => c.id === state.chapter) ?? CHAPTERS[0];
  const nums = [];
  for (let i = ch.range[0]; i < ch.range[1]; i++) {
    const p = PUZZLES[i];
    nums.push(h('button', {
      type: 'button',
      class: `ol-pnum${solved.has(p.id) ? ' solved' : ''}`,
      'aria-pressed': String(state.puzzleIdx === i),
      onclick: () => {
        sfx('tap');
        loadPuzzle(i);
      },
    }, String(i + 1)));
  }
  const prev = button('← Prev', () => loadPuzzle((state.puzzleIdx - 1 + PUZZLES.length) % PUZZLES.length), { class: 'btn soft', style: 'min-height:38px;padding:.25em .75em;font-size:.9rem' });
  const next = button('Next →', () => loadPuzzle((state.puzzleIdx + 1) % PUZZLES.length), { class: 'btn soft', style: 'min-height:38px;padding:.25em .75em;font-size:.9rem' });
  puzzleBar.replaceChildren(...nums, prev, next);
}

function updateStatusPills(ev) {
  if (state.mode === 'sandbox') {
    statusBox.replaceChildren(
      h('span', { class: 'ol-pill lit' }, `${state.pieces.length} optical piece${state.pieces.length === 1 ? '' : 's'} on bench`),
    );
    return;
  }
  statusBox.replaceChildren(...ev.hits.map((ht, i) => {
    const colLabel = ht.target.color && ht.target.color !== 'any' ? `${ht.target.color.toUpperCase()} ` : '';
    const need = ht.target.minRays ? ` (${Math.min(ht.count, ht.target.minRays)}/${ht.target.minRays})` : '';
    return h('span', { class: `ol-pill${ht.lit ? ' lit' : ''}` }, `${ht.lit ? '★' : '☆'} ${colLabel}Star ${i + 1}${need}`);
  }));
}

function renderPanel() {
  const sel = state.pieces[state.selectedIdx] ?? null;
  const selInfo = sel ? ELEMENT_INFO[sel.type] : null;
  const ev = getEvaluation();
  updateStatusPills(ev);

  const selectedControls = sel
    ? h('div', { class: 'ol-controls' },
        h('label',
          h('span', `Selected: ${selInfo.label}`),
          h('span', `${Math.round(((sel.angle % 360) + 360) % 360)}°`),
        ),
        h('input', {
          type: 'range',
          min: 0,
          max: 355,
          step: 5,
          value: ((sel.angle % 360) + 360) % 360,
          oninput: (e) => {
            sel.angle = Number(e.target.value);
            renderAngleLabel();
            checkSolved();
          },
        }),
        h('div', { class: 'row', style: 'gap:6px' },
          button('↺ -15°', () => { sel.angle = (sel.angle - 15 + 360) % 360; sfx('tick'); renderPanel(); checkSolved(); }, { class: 'btn soft', style: 'min-height:38px;padding:.25em .7em;font-size:.88rem' }),
          button('↻ +15°', () => { sel.angle = (sel.angle + 15) % 360; sfx('tick'); renderPanel(); checkSolved(); }, { class: 'btn soft', style: 'min-height:38px;padding:.25em .7em;font-size:.88rem' }),
          button('90° ↕', () => { sel.angle = 90; sfx('tick'); renderPanel(); checkSolved(); }, { class: 'btn soft', style: 'min-height:38px;padding:.25em .7em;font-size:.88rem' }),
          state.mode === 'sandbox' && button('Remove', () => {
            state.pieces.splice(state.selectedIdx, 1);
            state.selectedIdx = state.pieces.length - 1;
            sfx('close');
            renderPanel();
          }, { class: 'btn soft', style: 'min-height:38px;padding:.25em .7em;font-size:.88rem' }),
        ),
      )
    : h('div', { class: 'ol-controls' }, h('span', { style: 'font-size:.9rem;color:#5b648a' }, 'Tap or drag any piece on the optics table to aim it.'));

  function renderAngleLabel() {
    const lbl = selectedControls.querySelector('label span:last-child');
    if (lbl && sel) lbl.textContent = `${Math.round(((sel.angle % 360) + 360) % 360)}°`;
  }

  if (state.mode === 'puzzle') {
    const p = currentPuzzle();
    panelBox.replaceChildren(
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
        h('h2', `${state.puzzleIdx + 1}. ${p.title}`),
        sayButton(() => `${p.title}. ${p.mission} ${p.tip}`),
      ),
      h('div', { class: 'ol-mission' }, p.mission),
      statusBox,
      selectedControls,
      h('div', { class: 'row', style: 'gap:8px' },
        button(state.showHint ? 'Hide Hint' : '💡 Hint', () => {
          state.showHint = !state.showHint;
          sfx('chime');
          renderPanel();
        }, { class: 'btn soft', style: 'min-height:42px;font-size:.92rem' }),
        button('Reset', () => {
          sfx('whoosh');
          loadPuzzle(state.puzzleIdx);
        }, { class: 'btn soft', style: 'min-height:42px;font-size:.92rem' }),
        state.solvedNow && button('Next Puzzle →', () => {
          sfx('page');
          loadPuzzle((state.puzzleIdx + 1) % PUZZLES.length);
        }, { class: 'btn', style: 'min-height:42px;font-size:.92rem' }),
      ),
    );
    tipBox.replaceChildren(
      h('p', h('strong', 'Prism’s Lab Note: '), p.tip),
    );
  } else {
    const addButtons = Object.entries(ELEMENT_INFO).map(([type, info]) =>
      h('button', {
        type: 'button',
        class: 'ol-chip',
        onclick: () => addSandboxPiece(type),
      }, `+ ${info.short}`),
    );
    panelBox.replaceChildren(
      h('h2', 'Free Optics Sandbox'),
      statusBox,
      h('div', { class: 'ol-tray' }, ...addButtons),
      h('div', { class: 'ol-controls' },
        h('label', h('span', 'Lamp Beam Mode'), h('span', state.sandboxFan ? 'Fan' : `${state.sandboxRays} Parallel`)),
        h('div', { class: 'ol-tray' },
          h('button', { type: 'button', class: 'ol-chip', 'aria-pressed': String(state.sandboxRays === 1 && !state.sandboxFan), onclick: () => { state.sandboxRays = 1; state.sandboxFan = 0; sfx('tap'); renderPanel(); } }, '1 Ray'),
          h('button', { type: 'button', class: 'ol-chip', 'aria-pressed': String(state.sandboxRays === 3 && !state.sandboxFan), onclick: () => { state.sandboxRays = 3; state.sandboxFan = 0; sfx('tap'); renderPanel(); } }, '3 Parallel'),
          h('button', { type: 'button', class: 'ol-chip', 'aria-pressed': String(state.sandboxRays === 5 && !state.sandboxFan), onclick: () => { state.sandboxRays = 5; state.sandboxFan = 0; sfx('tap'); renderPanel(); } }, '5 Parallel'),
          h('button', { type: 'button', class: 'ol-chip', 'aria-pressed': String(state.sandboxFan > 0), onclick: () => { state.sandboxRays = 5; state.sandboxFan = 28; sfx('tap'); renderPanel(); } }, 'Lamp Fan'),
        ),
        h('div', { class: 'ol-tray' },
          ...['white', 'red', 'green', 'blue'].map((c) =>
            h('button', {
              type: 'button',
              class: 'ol-chip',
              'aria-pressed': String(state.sandboxColor === c),
              onclick: () => { state.sandboxColor = c; sfx('tap'); renderPanel(); },
            }, c[0].toUpperCase() + c.slice(1)),
          ),
        ),
      ),
      selectedControls,
      h('div', { class: 'row', style: 'gap:8px' },
        button('Clear Table', () => { state.pieces = []; state.selectedIdx = -1; sfx('whoosh'); renderPanel(); }, { class: 'btn soft', style: 'min-height:40px;font-size:.9rem' }),
        button('Telescope Demo', () => {
          state.sandboxRays = 5; state.sandboxFan = 0; state.sandboxColor = 'white'; state.sandboxLampY = 190;
          state.pieces = [
            { type: 'lens-convex', x: 220, y: 190, angle: 90, focal: 180 },
            { type: 'lens-concave', x: 310, y: 190, angle: 90, focal: 90 },
          ];
          state.selectedIdx = 0;
          sfx('magic');
          renderPanel();
        }, { class: 'btn soft', style: 'min-height:40px;font-size:.9rem' }),
      ),
    );
    tipBox.replaceChildren(
      h('p', h('strong', 'Sandbox Tip: '), 'Drag the glowing lamp up or down, stack convex and concave lenses, or bounce white light through a prism to make rainbows!'),
    );
  }
}

function renderAll() {
  renderTop();
  renderTabs();
  renderPuzzleBar();
  renderPanel();
}

// ---------- Canvas rendering
function drawElement(ctx, el, selected, ghost = false) {
  const info = ELEMENT_INFO[el.type];
  const hl = el.halfLen ?? info.halfLen ?? 46;
  const ang = (el.angle ?? 90) * Math.PI / 180;

  ctx.save();
  ctx.translate(el.x, el.y);
  ctx.rotate(ang);
  if (ghost) ctx.globalAlpha = 0.42;

  if (selected && !ghost) {
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(-hl - 10, -22, hl * 2 + 20, 44);
    ctx.setLineDash([]);
  }

  if (el.type === 'mirror-flat') {
    ctx.fillStyle = '#334155';
    ctx.fillRect(-hl, -6, hl * 2, 12);
    ctx.fillStyle = '#c8eeff';
    ctx.fillRect(-hl, -6, hl * 2, 5);
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.strokeRect(-hl, -6, hl * 2, 12);
  } else if (el.type === 'mirror-concave') {
    ctx.beginPath();
    ctx.moveTo(-hl, -9);
    ctx.quadraticCurveTo(0, 12, hl, -9);
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#334155';
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#bfefff';
    ctx.stroke();
  } else if (el.type === 'lens-convex') {
    ctx.beginPath();
    ctx.moveTo(-hl, 0);
    ctx.quadraticCurveTo(0, -22, hl, 0);
    ctx.quadraticCurveTo(0, 22, -hl, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(110, 231, 255, 0.34)';
    ctx.fill();
    ctx.strokeStyle = '#7ef3ff';
    ctx.lineWidth = 2.6;
    ctx.stroke();
  } else if (el.type === 'lens-concave') {
    ctx.beginPath();
    ctx.moveTo(-hl, -15);
    ctx.quadraticCurveTo(0, -4, hl, -15);
    ctx.lineTo(hl, 15);
    ctx.quadraticCurveTo(0, 4, -hl, 15);
    ctx.closePath();
    ctx.fillStyle = 'rgba(165, 180, 252, 0.35)';
    ctx.fill();
    ctx.strokeStyle = '#a5b4fc';
    ctx.lineWidth = 2.6;
    ctx.stroke();
  } else if (el.type === 'prism') {
    ctx.beginPath();
    ctx.moveTo(0, -hl * 0.92);
    ctx.lineTo(hl * 0.85, hl * 0.72);
    ctx.lineTo(-hl * 0.85, hl * 0.72);
    ctx.closePath();
    ctx.fillStyle = 'rgba(224, 242, 254, 0.34)';
    ctx.fill();
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 2.6;
    ctx.stroke();
  } else if (el.type.startsWith('filter-')) {
    ctx.fillStyle = info.color + '55';
    ctx.strokeStyle = info.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-hl, -7, hl * 2, 14, 5);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();

  if (!ghost) {
    ctx.save();
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(info.short, el.x, el.y + hl * 0.65 + 18);
    ctx.restore();
  }
}

function drawEye(ctx, eye) {
  ctx.save();
  const cx = (eye.lensX + eye.retinaX) / 2;
  const rx = (eye.retinaX - eye.lensX) * 0.56;
  const ry = 60;
  // Eyeball shell
  ctx.beginPath();
  ctx.ellipse(cx, eye.y, rx + 8, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#1e293b';
  ctx.fill();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Retina arc at the back
  ctx.beginPath();
  ctx.moveTo(eye.retinaX, eye.y - 50);
  ctx.quadraticCurveTo(eye.retinaX + 12, eye.y, eye.retinaX, eye.y + 50);
  ctx.strokeStyle = '#fb923c';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Biological lens at front of eye
  ctx.beginPath();
  ctx.moveTo(eye.lensX, eye.y - 40);
  ctx.quadraticCurveTo(eye.lensX + 14, eye.y, eye.lensX, eye.y + 40);
  ctx.quadraticCurveTo(eye.lensX - 14, eye.y, eye.lensX, eye.y - 40);
  ctx.fillStyle = 'rgba(147, 197, 253, 0.42)';
  ctx.fill();
  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(eye.label ?? 'Eye', cx, eye.y - ry - 12);
  ctx.fillStyle = '#fb923c';
  ctx.font = '700 10px system-ui, sans-serif';
  ctx.fillText('Retina', eye.retinaX + 24, eye.y + 4);
  ctx.restore();
}

function drawStar(ctx, x, y, r, color, lit, t) {
  ctx.save();
  ctx.translate(x, y);
  const pulse = lit && !calm ? 1 + 0.1 * Math.sin(t * 7) : 1;
  ctx.scale(pulse, pulse);
  if (lit) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
  }
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.46;
    ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fillStyle = lit ? color : '#28345a';
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}

const s = stage(stageBox, (ctx, w, h, dt) => {
  canvasRect = { w, h };
  if (!calm) animT += dt;
  const sx = w / WORLD_W;
  const sy = h / WORLD_H;

  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.scale(sx, sy);

  // Dark lab optical bench background + subtle grid
  ctx.fillStyle = '#0c132b';
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.11)';
  ctx.lineWidth = 1;
  for (let x = 40; x < WORLD_W; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, WORLD_H); ctx.stroke();
  }
  for (let y = 40; y < WORLD_H; y += 40) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WORLD_W, y); ctx.stroke();
  }

  const ev = getEvaluation();

  // Draw walls
  for (const wl of ev.walls) {
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(wl.x1, wl.y1);
    ctx.lineTo(wl.x2, wl.y2);
    ctx.stroke();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Draw cartoon eye if present
  if (ev.eye) drawEye(ctx, ev.eye);

  // Draw hint ghost pieces if enabled
  if (state.mode === 'puzzle' && state.showHint) {
    const p = currentPuzzle();
    for (const sol of p.solution) {
      drawElement(ctx, sol, false, true);
    }
  }

  // Draw light rays with glowing aura
  ctx.lineCap = 'round';
  for (const seg of ev.segments) {
    const col = BEAM_COLORS[seg.color] ?? BEAM_COLORS.white;
    ctx.save();
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(seg.x1, seg.y1);
    ctx.lineTo(seg.x2, seg.y2);
    ctx.stroke();

    ctx.globalAlpha = 0.96;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(seg.x1, seg.y1);
    ctx.lineTo(seg.x2, seg.y2);
    ctx.stroke();
    ctx.restore();
  }

  // Draw lamps
  for (const src of ev.sources) {
    ctx.save();
    ctx.translate(src.x, src.y);
    ctx.rotate((src.angle ?? 0) * Math.PI / 180);
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-22, -16, 30, 32, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = BEAM_COLORS[src.color ?? 'white'];
    ctx.beginPath();
    ctx.arc(8, 0, 9, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.restore();
  }

  // Draw target stars
  for (const ht of ev.hits) {
    const col = ht.target.color && ht.target.color !== 'any'
      ? BEAM_COLORS[ht.target.color]
      : '#ffd84d';
    drawStar(ctx, ht.target.x, ht.target.y, Math.max(13, ht.target.r * 0.78), col, ht.lit, animT);
  }

  // Draw optical pieces
  state.pieces.forEach((el, idx) => {
    drawElement(ctx, el, idx === state.selectedIdx, false);
  });

  ctx.restore();

  // Celebration sparks in CSS pixel space
  fx.draw(ctx, dt);
});

// ---------- Drag & drop on canvas
drag(s.canvas, {
  down(cx, cy) {
    const pt = toWorld(cx, cy);
    // Check pieces from top down
    for (let i = state.pieces.length - 1; i >= 0; i--) {
      const el = state.pieces[i];
      if (Math.hypot(pt.x - el.x, pt.y - el.y) <= 44) {
        draggingIdx = i;
        state.selectedIdx = i;
        dragOffset = { x: el.x - pt.x, y: el.y - pt.y };
        sfx('tap');
        renderPanel();
        return true;
      }
    }
    // In sandbox mode, allow dragging the lamp vertically!
    if (state.mode === 'sandbox' && Math.hypot(pt.x - 55, pt.y - state.sandboxLampY) <= 38) {
      draggingLamp = true;
      sfx('tap');
      return true;
    }
    return false;
  },
  move(cx, cy) {
    const pt = toWorld(cx, cy);
    if (draggingIdx >= 0 && state.pieces[draggingIdx]) {
      const el = state.pieces[draggingIdx];
      el.x = clamp(Math.round((pt.x + dragOffset.x) / 5) * 5, 36, WORLD_W - 36);
      el.y = clamp(Math.round((pt.y + dragOffset.y) / 5) * 5, 32, WORLD_H - 32);
      checkSolved();
    } else if (draggingLamp) {
      state.sandboxLampY = clamp(Math.round(pt.y / 5) * 5, 50, WORLD_H - 50);
    }
  },
  up() {
    if (draggingIdx >= 0) sfx('piece-place');
    draggingIdx = -1;
    draggingLamp = false;
    checkSolved();
  },
});

loadPuzzle(0);
