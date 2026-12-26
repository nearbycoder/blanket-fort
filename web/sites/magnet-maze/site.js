import { h, $, ready, stage, drag, button, save, sound, toast, sayButton, clamp, keep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import {
  WORLD_W, WORLD_H, MARBLE_R, GOAL_R, PIECE_INFO, CHAPTERS, PUZZLES,
  pieceEndpoints, fieldVectorAt, stepMarble, simulatePreview,
} from './puzzles.js';

await ready;

// Declare all state & timers upfront (avoid TDZ)
const solved = new Set(await save.get('solved', []));
const fx = sparks();

const state = {
  mode: 'puzzle', // 'puzzle' | 'sandbox'
  chapter: 'attract',
  puzzleIdx: 0,
  pieces: [],
  selectedIdx: -1,
  showHint: false,
  showFilings: true,
  showPreview: true,
  running: false,
  wonNow: false,
  marble: { x: 64, y: 270, vx: 0, vy: 0, trail: [] },
  sandboxStart: { x: 68, y: 200 },
  sandboxGoal: { x: 560, y: 200 },
  sandboxAngle: 0,
  sandboxSpeed: 205,
};

let draggingIdx = -1;
let dragOffset = { x: 0, y: 0 };
let draggingGoal = false;
let canvasRect = { w: WORLD_W, h: WORLD_H };
let animT = 0;
let bumpCooldown = 0;
let stageObj = null;

function activePuzzle() {
  if (state.mode === 'puzzle') return PUZZLES[state.puzzleIdx];
  const rad = (state.sandboxAngle * Math.PI) / 180;
  return {
    id: 'sandbox',
    title: 'Free Magnet Lab',
    mission: 'Build your own magnetic maze! Drag the brass cup too, test iron filings, and save your maze to your backpack.',
    fact: 'Iron filings act like hundreds of tiny compass needles lining up along invisible magnetic field lines!',
    start: state.sandboxStart,
    launch: { vx: Math.cos(rad) * state.sandboxSpeed, vy: Math.sin(rad) * state.sandboxSpeed },
    goal: state.sandboxGoal,
    walls: [],
    pegs: [],
    hazards: [],
    fixed: [],
  };
}

function allPieces() {
  const p = activePuzzle();
  return [...(p.fixed ?? []).map((f) => ({ ...f, locked: true })), ...state.pieces];
}

function resetMarble() {
  const p = activePuzzle();
  state.running = false;
  state.wonNow = false;
  state.marble = { x: p.start.x, y: p.start.y, vx: 0, vy: 0, trail: [] };
}

function launchMarble() {
  const p = activePuzzle();
  state.running = true;
  state.wonNow = false;
  state.marble = {
    x: p.start.x,
    y: p.start.y,
    vx: p.launch.vx,
    vy: p.launch.vy,
    trail: [{ x: p.start.x, y: p.start.y }],
  };
  sfx('whoosh');
  renderPanel();
}

function loadPuzzle(idx) {
  state.mode = 'puzzle';
  state.puzzleIdx = clamp(idx, 0, PUZZLES.length - 1);
  const p = PUZZLES[state.puzzleIdx];
  state.chapter = p.chapter;
  state.showHint = false;
  state.pieces = p.tray.map((item, i) => ({
    ...item,
    x: 155 + i * 112,
    y: 356,
    on: item.on ?? true,
  }));
  state.selectedIdx = state.pieces.length ? 0 : -1;
  resetMarble();
  renderAll();
}

function loadSandbox() {
  state.mode = 'sandbox';
  state.showHint = false;
  state.pieces = [
    { type: 'bar', x: 255, y: 120, angle: 0, on: true },
    { type: 'repel', x: 390, y: 270, angle: 0, on: true },
  ];
  state.selectedIdx = 0;
  resetMarble();
  renderAll();
}

function addSandboxPiece(type) {
  if (state.pieces.length >= 12) {
    toast('Lab table is full (12 pieces max). Remove one first!');
    return;
  }
  state.pieces.push({
    type,
    x: 180 + ((state.pieces.length * 57) % 300),
    y: 105 + ((state.pieces.length * 49) % 190),
    angle: 0,
    on: true,
  });
  state.selectedIdx = state.pieces.length - 1;
  sfx('piece-place');
  renderPanel();
}

function toggleAllElectros() {
  let flipped = 0;
  for (const p of state.pieces) {
    if (p.type === 'electro') {
      p.on = !p.on;
      flipped++;
    }
  }
  if (flipped) {
    sfx('click-switch');
    renderPanel();
  }
}

function toWorld(cx, cy) {
  return {
    x: (cx / Math.max(1, canvasRect.w)) * WORLD_W,
    y: (cy / Math.max(1, canvasRect.h)) * WORLD_H,
  };
}

// ---------- UI skeleton
const topBar = h('div', { class: 'mm-top' });
const tabBar = h('div', { class: 'mm-tabs' });
const puzzleBar = h('div', { class: 'mm-pbar' });
const stageBox = h('div', { class: 'mm-stage' });
const panelBox = h('div', { class: 'mm-panel' });
const tipBox = h('div', { class: 'mm-tip' });

$('#main').append(
  h('div', { class: 'wrap' },
    topBar,
    tabBar,
    puzzleBar,
    h('div', { class: 'mm-grid' },
      h('div', { class: 'mm-stage-card' }, stageBox),
      panelBox,
    ),
    tipBox,
  ),
);

function renderTop() {
  topBar.replaceChildren(
    h('div',
      h('h1', 'Magnet Maze Lab'),
      h('p', { style: 'margin:2px 0 0;color:#454966' }, 'Place magnets, repulsors, electromagnets & iron shields to steer the steel marble!'),
    ),
    h('div', { class: 'mm-badges' },
      h('span', { class: 'mm-badge' }, `⭐ ${solved.size} / ${PUZZLES.length} Solved`),
    ),
  );
}

function renderTabs() {
  const btns = CHAPTERS.map((ch) => {
    const count = PUZZLES.slice(ch.range[0], ch.range[1]).filter((p) => solved.has(p.id)).length;
    return h('button', {
      type: 'button',
      class: 'mm-tab',
      'aria-pressed': String(state.mode === 'puzzle' && state.chapter === ch.id),
      onclick: () => {
        sfx('page');
        loadPuzzle(ch.range[0]);
      },
    }, h('span', `${ch.icon} ${ch.title}`), h('small', `${count}/6 solved`));
  });
  btns.push(h('button', {
    type: 'button',
    class: 'mm-tab',
    'aria-pressed': String(state.mode === 'sandbox'),
    onclick: () => {
      sfx('open');
      loadSandbox();
    },
  }, h('span', '✨ Free Lab'), h('small', 'Build & keep')));
  tabBar.replaceChildren(...btns);
}

function renderPuzzleBar() {
  if (state.mode === 'sandbox') {
    puzzleBar.replaceChildren(
      h('span', { style: 'font:700 .9rem var(--plain);color:#454966' }, 'Free Lab: drag magnets and the brass cup anywhere, then press Launch!'),
    );
    return;
  }
  const ch = CHAPTERS.find((c) => c.id === state.chapter) || CHAPTERS[0];
  const btns = [];
  for (let i = ch.range[0]; i < ch.range[1]; i++) {
    const p = PUZZLES[i];
    btns.push(h('button', {
      type: 'button',
      class: `mm-pnum${solved.has(p.id) ? ' solved' : ''}`,
      'aria-pressed': String(i === state.puzzleIdx),
      onclick: () => {
        sfx('tap');
        loadPuzzle(i);
      },
    }, solved.has(p.id) ? `✓ ${i + 1}` : `${i + 1}`));
  }
  puzzleBar.replaceChildren(...btns);
}

async function keepMaze() {
  const thumb = stageObj?.canvas?.toDataURL('image/png', 0.85) ?? null;
  const p = activePuzzle();
  await keep('magnetpath', {
    title: state.mode === 'sandbox' ? 'My Magnet Maze' : p.title,
    thumb,
    data: {
      mode: state.mode,
      puzzleId: p.id,
      pieces: state.pieces,
      goal: p.goal,
      sandboxAngle: state.sandboxAngle,
    },
  });
}

function renderPanel() {
  const p = activePuzzle();
  const sel = state.pieces[state.selectedIdx] || null;
  const hasElectro = state.pieces.some((x) => x.type === 'electro');
  const items = [
    h('h2', p.title),
    h('div', { class: 'mm-mission' }, p.mission),
    h('div', { class: 'mm-actions' },
      button(state.running ? '↺ Re-Launch' : '▶ Launch Marble', () => launchMarble()),
      state.running && button('⏹ Reset', () => { sfx('undo'); resetMarble(); renderPanel(); }, { class: 'btn soft' }),
      hasElectro && button('⚡ Flip Electromagnets', () => toggleAllElectros(), { class: 'btn soft' }),
      state.mode === 'puzzle' && state.wonNow && state.puzzleIdx < PUZZLES.length - 1 && button('Next Puzzle →', () => {
        sfx('page');
        loadPuzzle(state.puzzleIdx + 1);
      }),
    ),
  ];

  // Piece selector strip
  if (state.pieces.length) {
    items.push(
      h('div', { class: 'mm-tray' },
        state.pieces.map((pc, idx) => {
          const info = PIECE_INFO[pc.type];
          const extra = pc.type === 'electro' ? (pc.on ? ' ON' : ' OFF') : '';
          return h('button', {
            type: 'button',
            class: `mm-chip${pc.type === 'electro' ? (pc.on ? ' on' : ' off') : ''}`,
            'aria-pressed': String(idx === state.selectedIdx),
            onclick: () => {
              state.selectedIdx = idx;
              if (pc.type === 'electro' && state.running) {
                pc.on = !pc.on;
                sfx('click-switch');
              } else {
                sfx('tap');
              }
              renderPanel();
            },
          }, `${info.icon} ${info.short}${extra}`);
        }),
      ),
    );
  }

  // Selected piece controls
  if (sel) {
    const info = PIECE_INFO[sel.type];
    const ctrlKids = [];
    if (sel.type !== 'repel') {
      const angLabel = h('span', `${Math.round(sel.angle)}°`);
      const slider = h('input', {
        type: 'range', min: -180, max: 180, step: 5, value: Math.round(sel.angle),
        oninput: (e) => {
          sel.angle = Number(e.target.value);
          angLabel.textContent = `${Math.round(sel.angle)}°`;
        },
      });
      ctrlKids.push(
        h('label', h('span', `Rotate ${info.name}`), angLabel),
        slider,
        h('div', { class: 'mm-tray' },
          h('button', { type: 'button', class: 'mm-chip', onclick: () => { sel.angle = ((sel.angle - 15 + 180) % 360) - 180; sfx('tick'); renderPanel(); } }, '↺ -15°'),
          h('button', { type: 'button', class: 'mm-chip', onclick: () => { sel.angle = ((sel.angle + 15 + 180) % 360) - 180; sfx('tick'); renderPanel(); } }, '↻ +15°'),
          h('button', { type: 'button', class: 'mm-chip', onclick: () => { sel.angle = 0; sfx('tick'); renderPanel(); } }, '— Flat'),
          h('button', { type: 'button', class: 'mm-chip', onclick: () => { sel.angle = 90; sfx('tick'); renderPanel(); } }, '| Upright'),
        ),
      );
    }
    if (sel.type === 'electro') {
      ctrlKids.push(
        h('div', { class: 'mm-tray' },
          button(sel.on ? '🔋 Power: ON (click to cut)' : '🪫 Power: OFF (click to turn ON)', () => {
            sel.on = !sel.on;
            sfx('click-switch');
            renderPanel();
          }, { class: sel.on ? 'btn' : 'btn soft' }),
        ),
      );
    }
    if (state.mode === 'sandbox') {
      ctrlKids.push(
        button('Remove Piece', () => {
          state.pieces.splice(state.selectedIdx, 1);
          state.selectedIdx = Math.min(state.selectedIdx, state.pieces.length - 1);
          sfx('pop');
          renderPanel();
        }, { class: 'btn soft' }),
      );
    }
    ctrlKids.push(h('small', { style: 'color:#52587a' }, info.note));
    items.push(h('div', { class: 'mm-controls' }, ...ctrlKids));
  }

  // Sandbox toolbox
  if (state.mode === 'sandbox') {
    const angLbl = h('span', `${state.sandboxAngle}°`);
    items.push(
      h('div', { class: 'mm-controls' },
        h('label', h('span', 'Add Magnet or Shield')),
        h('div', { class: 'mm-tray' },
          Object.entries(PIECE_INFO).map(([k, info]) =>
            h('button', { type: 'button', class: 'mm-chip', onclick: () => addSandboxPiece(k) }, `+ ${info.icon} ${info.short}`),
          ),
        ),
        h('label', h('span', 'Launch Aim'), angLbl),
        h('input', {
          type: 'range', min: -45, max: 45, step: 5, value: state.sandboxAngle,
          oninput: (e) => {
            state.sandboxAngle = Number(e.target.value);
            angLbl.textContent = `${state.sandboxAngle}°`;
          },
        }),
      ),
    );
  }

  // View toggles & Hint / Keep
  items.push(
    h('div', { class: 'mm-tray' },
      h('button', {
        type: 'button', class: 'mm-chip', 'aria-pressed': String(state.showFilings),
        onclick: () => { state.showFilings = !state.showFilings; sfx('tap'); renderPanel(); },
      }, state.showFilings ? '🧭 Iron Filings: ON' : '🧭 Iron Filings: OFF'),
      h('button', {
        type: 'button', class: 'mm-chip', 'aria-pressed': String(state.showPreview),
        onclick: () => { state.showPreview = !state.showPreview; sfx('tap'); renderPanel(); },
      }, state.showPreview ? '⋯ Path Hint: ON' : '⋯ Path Hint: OFF'),
      state.mode === 'puzzle' && h('button', {
        type: 'button', class: 'mm-chip',
        onclick: () => { state.showHint = !state.showHint; sfx('chime'); renderPanel(); },
      }, state.showHint ? 'Hide Hint' : '💡 Hint'),
      button('🎒 Keep Maze', () => keepMaze(), { class: 'btn soft' }),
    ),
  );

  if (state.showHint && p.hint) {
    items.push(h('div', { class: 'mm-mission', style: 'background:#fffbe6;border-color:#f5d565' }, `💡 ${p.hint}`));
  }

  panelBox.replaceChildren(...items);
}

function renderTip() {
  const p = activePuzzle();
  tipBox.replaceChildren(
    h('p', h('strong', 'Magnet Science: '), p.fact),
    sayButton(() => `${p.title}. ${p.mission} ${p.fact}`),
  );
}

function renderAll() {
  renderTop();
  renderTabs();
  renderPuzzleBar();
  renderPanel();
  renderTip();
}

// Spacebar toggles electromagnets or launches!
addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !/INPUT|BUTTON|TEXTAREA/.test(document.activeElement?.tagName ?? '')) {
    e.preventDefault();
    if (state.running && state.pieces.some((p) => p.type === 'electro')) {
      toggleAllElectros();
    } else {
      launchMarble();
    }
  }
});

// ---------- Canvas rendering
function drawBoard(ctx) {
  // Warm wooden workbench surface
  const g = ctx.createLinearGradient(0, 0, 0, WORLD_H);
  g.addColorStop(0, '#f3e5cc');
  g.addColorStop(1, '#e6d1ae');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  // Subtle wood grain lines
  ctx.strokeStyle = 'rgba(130, 88, 42, 0.08)';
  ctx.lineWidth = 1.5;
  for (let y = 24; y < WORLD_H; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(200, y + Math.sin(y) * 5, 440, y - Math.sin(y) * 5, WORLD_W, y);
    ctx.stroke();
  }

  // Outer wooden frame
  ctx.strokeStyle = '#6d4524';
  ctx.lineWidth = 28;
  ctx.strokeRect(0, 0, WORLD_W, WORLD_H);
  ctx.strokeStyle = '#9c6838';
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 14, WORLD_W - 28, WORLD_H - 28);
}

function drawFilings(ctx, pieces) {
  if (!state.showFilings) return;
  const stepX = 28, stepY = 26;
  ctx.lineCap = 'round';
  for (let y = 28; y <= WORLD_H - 28; y += stepY) {
    for (let x = 28; x <= WORLD_W - 28; x += stepX) {
      const { bx, by, mag } = fieldVectorAt(x, y, pieces);
      const strength = Math.min(1, mag * 0.24);
      const ang = mag > 0.001 ? Math.atan2(by, bx) : 0;
      const len = 4.5 + strength * 6;
      const dx = Math.cos(ang) * len;
      const dy = Math.sin(ang) * len;
      ctx.strokeStyle = `rgba(38, 42, 62, ${0.14 + strength * 0.62})`;
      ctx.lineWidth = 1.3 + strength * 1.4;
      ctx.beginPath();
      ctx.moveTo(x - dx, y - dy);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
      if (strength > 0.35) {
        ctx.fillStyle = `rgba(217, 56, 72, ${strength * 0.55})`;
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

function drawPiece(ctx, p, isSelected) {
  const info = PIECE_INFO[p.type] || PIECE_INFO.bar;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(((p.angle ?? 0) * Math.PI) / 180);

  // Soft shadow
  ctx.fillStyle = 'rgba(28, 20, 12, 0.24)';
  if (p.type === 'repel') {
    ctx.beginPath();
    ctx.arc(3, 5, info.halfLen, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.roundRect(-info.halfLen + 3, -info.halfThick + 4, info.halfLen * 2, info.halfThick * 2, 7);
    ctx.fill();
  }

  if (p.type === 'repel') {
    const pulse = 1 + Math.sin(animT * 5) * 0.08;
    ctx.strokeStyle = 'rgba(14, 165, 233, 0.32)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, (info.halfLen + 9) * pulse, 0, Math.PI * 2);
    ctx.stroke();

    const rg = ctx.createRadialGradient(-4, -4, 3, 0, 0, info.halfLen);
    rg.addColorStop(0, '#67e8f9');
    rg.addColorStop(1, '#0284c7');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(0, 0, info.halfLen, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '700 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PUSH', 0, 1);
  } else if (p.type === 'shield') {
    const sg = ctx.createLinearGradient(0, -info.halfThick, 0, info.halfThick);
    sg.addColorStop(0, '#94a3b8');
    sg.addColorStop(0.5, '#475569');
    sg.addColorStop(1, '#334155');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.roundRect(-info.halfLen, -info.halfThick, info.halfLen * 2, info.halfThick * 2, 5);
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Rivets
    ctx.fillStyle = '#e2e8f0';
    for (const rx of [-info.halfLen + 9, 0, info.halfLen - 9]) {
      ctx.beginPath();
      ctx.arc(rx, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (p.type === 'electro') {
    const on = !!p.on;
    if (on) {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-info.halfLen - 5, -info.halfThick - 5, info.halfLen * 2 + 10, info.halfThick * 2 + 10, 11);
      ctx.stroke();
    }
    // Iron core ends
    ctx.fillStyle = on ? '#e53e4e' : '#64748b';
    ctx.beginPath();
    ctx.roundRect(0, -info.halfThick, info.halfLen, info.halfThick * 2, [0, 7, 7, 0]);
    ctx.fill();
    ctx.fillStyle = on ? '#2563eb' : '#475569';
    ctx.beginPath();
    ctx.roundRect(-info.halfLen, -info.halfThick, info.halfLen, info.halfThick * 2, [7, 0, 0, 7]);
    ctx.fill();
    // Copper wire coil bands in center
    ctx.fillStyle = on ? '#f59e0b' : '#92400e';
    for (let cx = -14; cx <= 10; cx += 6) {
      ctx.fillRect(cx, -info.halfThick - 1, 4, info.halfThick * 2 + 2);
    }
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-info.halfLen, -info.halfThick, info.halfLen * 2, info.halfThick * 2, 7);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '700 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(on ? 'ON' : 'OFF', 0, 0.5);
  } else {
    // Bar or Super magnet
    ctx.fillStyle = '#e53e4e';
    ctx.beginPath();
    ctx.roundRect(0, -info.halfThick, info.halfLen, info.halfThick * 2, [0, 7, 7, 0]);
    ctx.fill();
    ctx.fillStyle = '#2b6de0';
    ctx.beginPath();
    ctx.roundRect(-info.halfLen, -info.halfThick, info.halfLen, info.halfThick * 2, [7, 0, 0, 7]);
    ctx.fill();
    // Metallic tips
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(-info.halfLen, -info.halfThick, info.halfLen * 2, info.halfThick * 0.65);
    ctx.strokeStyle = p.type === 'strong' ? '#ffd84d' : '#fff';
    ctx.lineWidth = p.type === 'strong' ? 2.6 : 1.8;
    ctx.beginPath();
    ctx.roundRect(-info.halfLen, -info.halfThick, info.halfLen * 2, info.halfThick * 2, 7);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '700 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', info.halfLen * 0.52, 1);
    ctx.fillText('S', -info.halfLen * 0.52, 1);
  }

  if (p.locked) {
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  if (isSelected) {
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 4]);
    if (p.type === 'repel') {
      ctx.beginPath();
      ctx.arc(0, 0, info.halfLen + 6, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.roundRect(-info.halfLen - 5, -info.halfThick - 5, info.halfLen * 2 + 10, info.halfThick * 2 + 10, 10);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }
  ctx.restore();
}

function drawLauncherAndGoal(ctx, p) {
  // Launcher spring tube
  const ang = Math.atan2(p.launch.vy, p.launch.vx);
  ctx.save();
  ctx.translate(p.start.x, p.start.y);
  ctx.rotate(ang);
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.roundRect(-24, -14, 32, 28, 8);
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Direction arrow
  ctx.strokeStyle = '#d93848';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(36, 0);
  ctx.lineTo(29, -6);
  ctx.moveTo(36, 0);
  ctx.lineTo(29, 6);
  ctx.stroke();
  ctx.restore();

  // Brass goal cup
  const { x, y } = p.goal;
  ctx.save();
  const glow = 1 + Math.sin(animT * 4) * 0.08;
  ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
  ctx.beginPath();
  ctx.arc(x, y, (GOAL_R + 7) * glow, 0, Math.PI * 2);
  ctx.fill();
  const cg = ctx.createRadialGradient(x - 5, y - 5, 4, x, y, GOAL_R);
  cg.addColorStop(0, '#fef08a');
  cg.addColorStop(0.55, '#d97706');
  cg.addColorStop(1, '#78350f');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(x, y, GOAL_R, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3b1d06';
  ctx.beginPath();
  ctx.arc(x, y, GOAL_R * 0.56, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.font = '700 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★', x, y + 1);
  ctx.restore();
}

function drawObstacles(ctx, p) {
  // Wooden walls
  for (const w of p.walls ?? []) {
    ctx.fillStyle = 'rgba(30, 18, 8, 0.25)';
    ctx.beginPath();
    ctx.roundRect(w.x + 3, w.y + 4, w.w, w.h, 6);
    ctx.fill();
    const wg = ctx.createLinearGradient(w.x, w.y, w.x + w.w, w.y + w.h);
    wg.addColorStop(0, '#9c6639');
    wg.addColorStop(1, '#6c4221');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.roundRect(w.x, w.y, w.w, w.h, 6);
    ctx.fill();
    ctx.strokeStyle = '#c48d59';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // Wooden pegs
  for (const peg of p.pegs ?? []) {
    const r = peg.r ?? 16;
    ctx.fillStyle = 'rgba(30, 18, 8, 0.25)';
    ctx.beginPath();
    ctx.arc(peg.x + 2, peg.y + 4, r, 0, Math.PI * 2);
    ctx.fill();
    const pg = ctx.createRadialGradient(peg.x - 4, peg.y - 4, 2, peg.x, peg.y, r);
    pg.addColorStop(0, '#d8a46c');
    pg.addColorStop(1, '#7c4c24');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(peg.x, peg.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#523015';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // Pit traps
  for (const hz of p.hazards ?? []) {
    const r = hz.r ?? 22;
    const hg = ctx.createRadialGradient(hz.x, hz.y, 4, hz.x, hz.y, r);
    hg.addColorStop(0, '#090b12');
    hg.addColorStop(0.75, '#1e2436');
    hg.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(hz.x, hz.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawMarble(ctx) {
  const m = state.marble;
  // Motion trail
  if (m.trail.length > 1) {
    ctx.strokeStyle = 'rgba(217, 56, 72, 0.35)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.trail[0].x, m.trail[0].y);
    for (let i = 1; i < m.trail.length; i++) ctx.lineTo(m.trail[i].x, m.trail[i].y);
    ctx.stroke();
  }
  // Drop shadow
  ctx.fillStyle = 'rgba(20, 15, 10, 0.3)';
  ctx.beginPath();
  ctx.arc(m.x + 3, m.y + 4, MARBLE_R, 0, Math.PI * 2);
  ctx.fill();
  // Gleaming chrome steel marble
  const mg = ctx.createRadialGradient(m.x - 4, m.y - 4, 2, m.x, m.y, MARBLE_R);
  mg.addColorStop(0, '#ffffff');
  mg.addColorStop(0.35, '#cbd5e1');
  mg.addColorStop(0.78, '#64748b');
  mg.addColorStop(1, '#1e293b');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(m.x, m.y, MARBLE_R, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath();
  ctx.arc(m.x - 3.5, m.y - 3.5, 3, 0, Math.PI * 2);
  ctx.fill();
}

function onGoalReached() {
  state.running = false;
  state.wonNow = true;
  const p = activePuzzle();
  state.marble.x = p.goal.x;
  state.marble.y = p.goal.y;
  fx.burst(p.goal.x, p.goal.y, { n: 32, colours: ['#ffd84d', '#e53e4e', '#38bdf8', '#4ade80'] });
  if (state.mode === 'puzzle') {
    const fresh = !solved.has(p.id);
    if (fresh) {
      solved.add(p.id);
      save.set('solved', [...solved]);
    }
    if (fresh && solved.size === PUZZLES.length) {
      sound.win();
      toast('All 24 Magnet Mazes solved! Master of Magnetism!', 5000);
    } else {
      sfx(fresh ? 'level-up' : 'good');
      toast(`Goal! Solved ${p.title}!`, 3000);
    }
    renderTop();
    renderTabs();
    renderPuzzleBar();
  } else {
    sfx('good');
    toast('Bullseye in the Free Lab!', 2400);
  }
  renderPanel();
}

stageObj = stage(stageBox, (ctx, w, h, dt) => {
  canvasRect = { w, h };
  animT += dt;
  bumpCooldown = Math.max(0, bumpCooldown - dt);

  const p = activePuzzle();
  const pieces = allPieces();

  // Physics sub-steps while marble is rolling
  if (state.running) {
    const sub = 3;
    const sdt = Math.min(dt, 0.035) / sub;
    let bumped = false;
    for (let i = 0; i < sub; i++) {
      const res = stepMarble(state.marble, sdt, pieces, p);
      if (res.hitWall) bumped = true;
      if (res.hitHazard) {
        sfx('lose-gently');
        fx.burst(state.marble.x, state.marble.y, { n: 14, colours: ['#ef4444', '#f97316'] });
        toast('Oops! The marble fell into the pit — adjust your magnets and try again.', 2600);
        resetMarble();
        renderPanel();
        break;
      }
      if (res.reachedGoal) {
        onGoalReached();
        break;
      }
    }
    if (bumped && bumpCooldown <= 0) {
      sfx('bump');
      bumpCooldown = 0.14;
    }
    if (state.running) {
      state.marble.trail.push({ x: state.marble.x, y: state.marble.y });
      if (state.marble.trail.length > 75) state.marble.trail.shift();
    }
  }

  ctx.save();
  ctx.scale(w / WORLD_W, h / WORLD_H);

  drawBoard(ctx);
  drawFilings(ctx, pieces);
  drawObstacles(ctx, p);

  // Dotted trajectory preview when ready
  if (!state.running && state.showPreview) {
    const pts = simulatePreview(p, pieces, 80);
    ctx.strokeStyle = 'rgba(217, 56, 72, 0.45)';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([5, 7]);
    ctx.beginPath();
    pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.stroke();
    ctx.setLineDash([]);
  }

  drawLauncherAndGoal(ctx, p);

  // Fixed puzzle pieces
  for (const fp of p.fixed ?? []) drawPiece(ctx, { ...fp, locked: true }, false);
  // Movable pieces
  state.pieces.forEach((pc, idx) => drawPiece(ctx, pc, idx === state.selectedIdx));

  drawMarble(ctx);
  fx.draw(ctx, dt);

  ctx.restore();
});

// Pointer dragging & click-to-toggle electromagnets
let pointerDownPos = null;
drag(stageObj.canvas, {
  down(cx, cy) {
    const pt = toWorld(cx, cy);
    pointerDownPos = pt;

    // Sandbox goal dragging
    if (state.mode === 'sandbox' && !state.running && Math.hypot(pt.x - state.sandboxGoal.x, pt.y - state.sandboxGoal.y) < GOAL_R + 10) {
      draggingGoal = true;
      return true;
    }

    // Check movable pieces (topmost first)
    for (let i = state.pieces.length - 1; i >= 0; i--) {
      const pc = state.pieces[i];
      const hitR = PIECE_INFO[pc.type].halfLen + 10;
      if (Math.hypot(pt.x - pc.x, pt.y - pc.y) < hitR) {
        state.selectedIdx = i;
        if (state.running && pc.type === 'electro') {
          pc.on = !pc.on;
          sfx('click-switch');
          renderPanel();
          return false;
        }
        if (state.running) return false;
        draggingIdx = i;
        dragOffset = { x: pc.x - pt.x, y: pc.y - pt.y };
        sfx('tap');
        renderPanel();
        return true;
      }
    }
    return false;
  },
  move(cx, cy) {
    const pt = toWorld(cx, cy);
    if (draggingGoal) {
      state.sandboxGoal.x = clamp(pt.x, 120, WORLD_W - 42);
      state.sandboxGoal.y = clamp(pt.y, 42, WORLD_H - 42);
      return;
    }
    if (draggingIdx >= 0 && state.pieces[draggingIdx]) {
      const pc = state.pieces[draggingIdx];
      pc.x = clamp(pt.x + dragOffset.x, 42, WORLD_W - 42);
      pc.y = clamp(pt.y + dragOffset.y, 38, WORLD_H - 38);
    }
  },
  up(cx, cy) {
    const pt = toWorld(cx, cy);
    if (draggingIdx >= 0 && pointerDownPos) {
      const moved = Math.hypot(pt.x - pointerDownPos.x, pt.y - pointerDownPos.y);
      const pc = state.pieces[draggingIdx];
      if (moved < 5 && pc?.type === 'electro') {
        pc.on = !pc.on;
        sfx('click-switch');
        renderPanel();
      } else {
        sfx('piece-place');
      }
    }
    draggingIdx = -1;
    draggingGoal = false;
    pointerDownPos = null;
  },
});

loadPuzzle(0);
