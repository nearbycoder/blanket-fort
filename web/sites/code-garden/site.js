import { h, $, ready, stage, button, save, sound, toast, sayButton, clamp, keep, rnd } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { CHAPTERS, DIRS, BLOCK_DEFS, FLOWER_COLORS, LEVELS, countBlocks, makeGrid } from './levels.js';

await ready;

// Declare all state & timers upfront (avoid TDZ)
const WORLD_W = 600;
const WORLD_H = 450;
const solved = new Set(await save.get('solved', []));
const fx = sparks();

let nextBlockId = 1;
const state = {
  mode: 'puzzle', // 'puzzle' | 'free'
  chapter: 'steps',
  levelIdx: 0,
  program: [],
  targetContainerId: null, // null = root program, or block.id to insert inside Repeat/If
  grid: [],
  bee: { x: 1, y: 2, dir: 0, rx: 1, ry: 2, rdir: 0 },
  running: false,
  fastMode: false,
  showHint: false,
  wonNow: false,
  activeBlockId: null,
  freeColorIdx: 0,
  freePaint: 'stone', // 'stone' | 'pond' | 'soil' | 'grass'
};

let execStack = []; // frame stack for step-by-step execution
let stepTimer = 0;
let animT = 0;
let splashes = [];
let butterflies = [];
let stageObj = null;
let canvasRect = { w: WORLD_W, h: WORLD_H };

function freeLevelTemplate() {
  return {
    id: 'free',
    title: 'Free Code Garden',
    par: 0,
    tools: ['fwd', 'left', 'right', 'plant', 'water', 'repeat', 'ifSprout', 'ifSoil', 'ifBlocked'],
    mission: 'Snap loops & turns to grow your own floral patterns! Click garden tiles to place stones, ponds, or soil, then save to your backpack.',
    fact: 'Artists and scientists use loops in code to generate symmetric spirals, mosaics, and flower patterns!',
    start: { x: 1, y: 2, dir: 0 },
    grid: [
      '........',
      '........',
      '........',
      '........',
      '........',
      '........',
    ],
  };
}

function currentLevel() {
  return state.mode === 'puzzle' ? LEVELS[state.levelIdx] : freeLevelTemplate();
}

function resetGridOnly() {
  const lvl = currentLevel();
  if (state.mode === 'puzzle' || !state.grid.length) {
    state.grid = makeGrid(lvl.grid);
  } else {
    // In free mode keep user's stones/ponds, clear blooms
    for (const row of state.grid) {
      for (const cell of row) {
        cell.bloomed = false;
        if (cell.kind === 'sprout') cell.kind = 'grass';
      }
    }
  }
  state.bee = {
    x: lvl.start.x, y: lvl.start.y, dir: lvl.start.dir,
    rx: lvl.start.x, ry: lvl.start.y, rdir: lvl.start.dir,
  };
  state.running = false;
  state.wonNow = false;
  state.activeBlockId = null;
  execStack = [];
  splashes = [];
  butterflies = [];
}

function loadLevel(idx) {
  state.mode = 'puzzle';
  state.levelIdx = clamp(idx, 0, LEVELS.length - 1);
  const lvl = LEVELS[state.levelIdx];
  state.chapter = lvl.chapter;
  state.program = [];
  state.targetContainerId = null;
  state.showHint = false;
  state.grid = makeGrid(lvl.grid);
  resetGridOnly();
  renderAll();
}

function loadFreeMode() {
  state.mode = 'free';
  state.showHint = false;
  state.grid = makeGrid(freeLevelTemplate().grid);
  state.program = [
    {
      id: nextBlockId++, type: 'repeat', times: 4,
      children: [
        { id: nextBlockId++, type: 'fwd', children: [] },
        { id: nextBlockId++, type: 'plant', children: [] },
        { id: nextBlockId++, type: 'water', children: [] },
        { id: nextBlockId++, type: 'fwd', children: [] },
        { id: nextBlockId++, type: 'right', children: [] },
      ],
    },
  ];
  state.targetContainerId = null;
  resetGridOnly();
  renderAll();
}

// Tree helpers for editing nested blocks
function findBlockById(list, id) {
  for (const b of list) {
    if (b.id === id) return b;
    if (b.children?.length) {
      const f = findBlockById(b.children, id);
      if (f) return f;
    }
  }
  return null;
}

function addBlock(type) {
  if (state.running) resetGridOnly();
  if (countBlocks(state.program) >= 32) {
    toast('Program tray is full (32 blocks max)! Try a Repeat loop!', 2400);
    return;
  }
  const blk = {
    id: nextBlockId++,
    type,
    times: type === 'repeat' ? 3 : undefined,
    children: BLOCK_DEFS[type].container ? [] : undefined,
  };
  const target = state.targetContainerId ? findBlockById(state.program, state.targetContainerId) : null;
  if (target && target.children) {
    target.children.push(blk);
  } else {
    state.program.push(blk);
    state.targetContainerId = null;
  }
  // If we just added a container, automatically aim inside it for super smooth snapping!
  if (BLOCK_DEFS[type].container) {
    state.targetContainerId = blk.id;
  }
  sfx('piece-place');
  renderPanel();
}

function removeBlockIn(list, id) {
  const idx = list.findIndex((b) => b.id === id);
  if (idx >= 0) {
    list.splice(idx, 1);
    if (state.targetContainerId === id) state.targetContainerId = null;
    return true;
  }
  for (const b of list) {
    if (b.children && removeBlockIn(b.children, id)) return true;
  }
  return false;
}

function moveBlockIn(list, id, delta) {
  const idx = list.findIndex((b) => b.id === id);
  if (idx >= 0) {
    const ni = idx + delta;
    if (ni >= 0 && ni < list.length) {
      const [item] = list.splice(idx, 1);
      list.splice(ni, 0, item);
    }
    return true;
  }
  for (const b of list) {
    if (b.children && moveBlockIn(b.children, id, delta)) return true;
  }
  return false;
}

// Execution engine (supports arbitrary nesting of Repeat and If blocks!)
function startExecution() {
  if (!state.program.length) {
    toast('Snap some blocks into your program first!', 2200);
    return;
  }
  resetGridOnly();
  execStack = [{ list: state.program, idx: 0, remaining: 1 }];
  state.running = true;
  stepTimer = 0.05;
  sfx('go');
  renderPanel();
}

function isBlockedAhead() {
  const rows = state.grid.length;
  const cols = state.grid[0]?.length ?? 0;
  const d = DIRS[state.bee.dir];
  const nx = state.bee.x + d.dx;
  const ny = state.bee.y + d.dy;
  if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) return true;
  const cell = state.grid[ny][nx];
  return cell.kind === 'stone' || cell.kind === 'pond';
}

function allTargetsBloomed() {
  let needed = 0;
  for (const row of state.grid) {
    for (const c of row) {
      if (c.kind === 'sprout' || c.kind === 'soil') needed++;
    }
  }
  return needed === 0;
}

function cellCenterPx(gx, gy) {
  const rows = state.grid.length || 5;
  const cols = state.grid[0]?.length || 6;
  const pad = 28;
  const cell = Math.min((WORLD_W - pad * 2) / cols, (WORLD_H - pad * 2) / rows);
  const ox = (WORLD_W - cell * cols) / 2;
  const oy = (WORLD_H - cell * rows) / 2;
  return { x: ox + (gx + 0.5) * cell, y: oy + (gy + 0.5) * cell, cell, ox, oy };
}

function finishRun() {
  state.running = false;
  state.activeBlockId = null;
  if (state.mode === 'puzzle') {
    if (allTargetsBloomed()) {
      state.wonNow = true;
      const lvl = LEVELS[state.levelIdx];
      const fresh = !solved.has(lvl.id);
      if (fresh) {
        solved.add(lvl.id);
        save.set('solved', [...solved]);
      }
      for (let i = 0; i < 5; i++) {
        butterflies.push({ x: rnd(80, WORLD_W - 80), y: rnd(70, WORLD_H - 70), vx: rnd(-45, 45), vy: rnd(-35, 35), col: FLOWER_COLORS[i % FLOWER_COLORS.length].petal });
      }
      fx.burst(WORLD_W * 0.5, WORLD_H * 0.45, { n: 34, colours: ['#fde047', '#4ade80', '#fb7185', '#38bdf8'] });
      const used = countBlocks(state.program);
      const starMsg = used <= lvl.par ? ` 🌟 Par Master (${used} blocks)!` : '';
      if (fresh && solved.size === LEVELS.length) {
        sound.win();
        toast('All 24 Code Gardens blooming! Master Garden Coder!', 5200);
      } else {
        sfx(fresh ? 'level-up' : 'good');
        toast(`Every flower bloomed!${starMsg}`, 3200);
      }
      renderTop();
      renderTabs();
      renderPuzzleBar();
    } else {
      sfx('lose-gently');
      toast('Almost! Some sprouts or soil patches still need Pip — adjust your blocks and try again!', 2800);
    }
  } else {
    sfx('chime');
    toast('Garden program finished!', 1800);
  }
  renderPanel();
}

// Execute one atomic bee step (returns true if still running)
function executeNextStep() {
  let guard = 0;
  while (execStack.length > 0 && guard++ < 80) {
    const top = execStack[execStack.length - 1];
    if (top.idx >= top.list.length) {
      top.remaining -= 1;
      if (top.remaining > 0) {
        top.idx = 0;
      } else {
        execStack.pop();
      }
      continue;
    }

    const blk = top.list[top.idx++];
    state.activeBlockId = blk.id;

    if (blk.type === 'repeat') {
      if (blk.children?.length && (blk.times ?? 2) > 0) {
        execStack.push({ list: blk.children, idx: 0, remaining: blk.times ?? 2 });
      }
      continue;
    }

    if (blk.type === 'ifSprout' || blk.type === 'ifSoil' || blk.type === 'ifBlocked') {
      const cell = state.grid[state.bee.y]?.[state.bee.x];
      const cond = blk.type === 'ifSprout'
        ? cell?.kind === 'sprout'
        : blk.type === 'ifSoil'
          ? cell?.kind === 'soil'
          : isBlockedAhead();
      if (cond && blk.children?.length) {
        execStack.push({ list: blk.children, idx: 0, remaining: 1 });
      }
      continue;
    }

    // Atomic action!
    const cell = state.grid[state.bee.y]?.[state.bee.x];
    const px = cellCenterPx(state.bee.x, state.bee.y);

    if (blk.type === 'fwd') {
      if (isBlockedAhead()) {
        sfx('bump');
        fx.burst(px.x, px.y, { n: 8, colours: ['#f97316', '#fde047'] });
      } else {
        const d = DIRS[state.bee.dir];
        state.bee.x += d.dx;
        state.bee.y += d.dy;
        sfx('bee');
      }
    } else if (blk.type === 'left') {
      state.bee.dir = (state.bee.dir + 3) % 4;
      sfx('tick');
    } else if (blk.type === 'right') {
      state.bee.dir = (state.bee.dir + 1) % 4;
      sfx('tick');
    } else if (blk.type === 'plant') {
      if (cell && (cell.kind === 'soil' || (state.mode === 'free' && cell.kind === 'grass'))) {
        cell.kind = 'sprout';
        if (state.mode === 'free') cell.colorIdx = state.freeColorIdx;
        sfx('dig');
        fx.burst(px.x, px.y, { n: 10, colours: ['#86efac', '#8c5832'] });
      } else {
        sfx('tap');
      }
    } else if (blk.type === 'water') {
      sfx('splash');
      for (let i = 0; i < 8; i++) {
        splashes.push({ x: px.x + rnd(-12, 12), y: px.y + rnd(-12, 12), vx: rnd(-35, 35), vy: rnd(-45, 10), life: 0.45 });
      }
      if (cell && cell.kind === 'sprout') {
        cell.kind = 'flower';
        cell.bloomed = true;
        sfx('sparkle');
        fx.burst(px.x, px.y, { n: 16, colours: [FLOWER_COLORS[cell.colorIdx].petal, '#fde047', '#4ade80'] });
      }
    }

    renderPanel();
    if (state.mode === 'puzzle' && allTargetsBloomed()) {
      finishRun();
      return false;
    }
    return true;
  }

  finishRun();
  return false;
}

async function keepGardenProgram() {
  const thumb = stageObj?.canvas?.toDataURL('image/png', 0.88) ?? null;
  const lvl = currentLevel();
  await keep('codebloom', {
    title: state.mode === 'free' ? 'My Blooming Code Garden' : `Code Garden: ${lvl.title}`,
    thumb,
    data: {
      mode: state.mode,
      levelId: lvl.id,
      program: state.program,
    },
  });
}

// ---------- UI skeleton
const topBar = h('div', { class: 'cg-top' });
const tabBar = h('div', { class: 'cg-tabs' });
const puzzleBar = h('div', { class: 'cg-pbar' });
const stageBox = h('div', { class: 'cg-stage' });
const panelBox = h('div', { class: 'cg-panel' });
const tipBox = h('div', { class: 'cg-tip' });

$('#main').append(
  h('div', { class: 'wrap' },
    topBar,
    tabBar,
    puzzleBar,
    h('div', { class: 'cg-grid' },
      h('div', { class: 'cg-stage-card' }, stageBox),
      panelBox,
    ),
    tipBox,
  ),
);

function renderTop() {
  topBar.replaceChildren(
    h('div',
      h('h1', 'Code Garden'),
      h('p', { style: 'margin:2px 0 0;color:#42593b' }, 'Snap visual coding blocks to guide Pip the garden bee-bot!'),
    ),
    h('span', { class: 'cg-badge' }, `🌻 ${solved.size} / ${LEVELS.length} Blooming`),
  );
}

function renderTabs() {
  const btns = CHAPTERS.map((ch) => {
    const cnt = LEVELS.slice(ch.range[0], ch.range[1]).filter((l) => solved.has(l.id)).length;
    return h('button', {
      type: 'button', class: 'cg-tab',
      'aria-pressed': String(state.mode === 'puzzle' && state.chapter === ch.id),
      onclick: () => { sfx('page'); loadLevel(ch.range[0]); },
    }, h('span', `${ch.icon} ${ch.title}`), h('small', `${cnt}/6 bloomed`));
  });
  btns.push(h('button', {
    type: 'button', class: 'cg-tab', 'aria-pressed': String(state.mode === 'free'),
    onclick: () => { sfx('open'); loadFreeMode(); },
  }, h('span', '🎨 Free Garden'), h('small', 'Code art & keep')));
  tabBar.replaceChildren(...btns);
}

function renderPuzzleBar() {
  if (state.mode === 'free') {
    puzzleBar.replaceChildren(
      h('span', { style: 'font:700 .88rem var(--plain);color:#42593b' }, 'Click any garden tile to paint, pick flower colours, and code looping patterns!'),
    );
    return;
  }
  const ch = CHAPTERS.find((c) => c.id === state.chapter) || CHAPTERS[0];
  const btns = [];
  for (let i = ch.range[0]; i < ch.range[1]; i++) {
    const l = LEVELS[i];
    btns.push(h('button', {
      type: 'button',
      class: `cg-pnum${solved.has(l.id) ? ' solved' : ''}`,
      'aria-pressed': String(i === state.levelIdx),
      onclick: () => { sfx('tap'); loadLevel(i); },
    }, solved.has(l.id) ? `✓ ${i + 1}` : `${i + 1}`));
  }
  puzzleBar.replaceChildren(...btns);
}

function renderBlockNode(blk) {
  const def = BLOCK_DEFS[blk.type];
  const isTarget = state.targetContainerId === blk.id;
  const isRun = state.activeBlockId === blk.id;

  const headBtns = [];
  if (blk.type === 'repeat') {
    headBtns.push(
      h('button', {
        type: 'button', class: 'cg-mini', 'aria-label': 'Decrease repeats',
        onclick: () => { blk.times = clamp((blk.times ?? 3) - 1, 2, 18); sfx('tick'); renderPanel(); },
      }, '−'),
      h('span', { style: 'min-width:26px;text-align:center' }, `×${blk.times}`),
      h('button', {
        type: 'button', class: 'cg-mini', 'aria-label': 'Increase repeats',
        onclick: () => { blk.times = clamp((blk.times ?? 3) + 1, 2, 18); sfx('tick'); renderPanel(); },
      }, '+'),
    );
  }
  if (def.container) {
    headBtns.push(h('button', {
      type: 'button', class: `cg-mini${isTarget ? ' picked' : ''}`,
      onclick: () => {
        state.targetContainerId = isTarget ? null : blk.id;
        sfx('tap');
        renderPanel();
      },
    }, isTarget ? '✓ Snapping Inside' : '↳ Inside'));
  }
  headBtns.push(
    h('button', { type: 'button', class: 'cg-mini', 'aria-label': 'Move up', onclick: () => { moveBlockIn(state.program, blk.id, -1); sfx('tick'); renderPanel(); } }, '↑'),
    h('button', { type: 'button', class: 'cg-mini', 'aria-label': 'Move down', onclick: () => { moveBlockIn(state.program, blk.id, 1); sfx('tick'); renderPanel(); } }, '↓'),
    h('button', { type: 'button', class: 'cg-mini', 'aria-label': 'Remove block', onclick: () => { removeBlockIn(state.program, blk.id); sfx('pop'); renderPanel(); } }, '✕'),
  );

  const kids = [
    h('div', { class: 'cg-blk-head' },
      h('span', def.label),
      h('div', { class: 'cg-blk-btns' }, ...headBtns),
    ),
  ];

  if (def.container) {
    kids.push(
      h('div', { class: `cg-children${isTarget ? ' target' : ''}` },
        blk.children.length
          ? blk.children.map((ch) => renderBlockNode(ch))
          : h('small', { style: 'opacity:.85' }, isTarget ? 'Click any block above to snap it inside here!' : 'Click “↳ Inside” to add blocks here'),
      ),
    );
  }

  return h('div', { class: `cg-blk ${def.cat}${isRun ? ' running' : ''}` }, ...kids);
}

function renderPanel() {
  const lvl = currentLevel();
  const used = countBlocks(state.program);

  const items = [
    h('div', { style: 'display:flex;justify-content:space-between;align-items:baseline;gap:8px' },
      h('h2', lvl.title),
      lvl.par > 0 && h('small', { style: 'font-weight:700;color:#4d6b45' }, `Blocks: ${used} (Par ${lvl.par})`),
    ),
    h('div', { class: 'cg-mission' }, lvl.mission),
    h('div', { class: 'cg-palette' },
      lvl.tools.map((t) => h('button', {
        type: 'button',
        class: `cg-pbtn ${BLOCK_DEFS[t].cat}`,
        onclick: () => addBlock(t),
      }, `+ ${BLOCK_DEFS[t].label}`)),
    ),
  ];

  if (state.targetContainerId !== null) {
    items.push(
      h('div', { class: 'cg-row', style: 'font-size:.82rem;color:#9a5204;font-weight:700' },
        h('span', '↳ Snapping inside loop/sensor block'),
        h('button', { type: 'button', class: 'cg-mini picked', onclick: () => { state.targetContainerId = null; renderPanel(); } }, 'Done (Back to Main)'),
      ),
    );
  }

  items.push(
    h('div', { class: `cg-prog${state.targetContainerId === null ? ' target' : ''}` },
      state.program.length
        ? state.program.map((b) => renderBlockNode(b))
        : h('small', { style: 'color:#5a6e54' }, 'Your program is empty — tap colourful blocks above to snap them together!'),
    ),
    h('div', { class: 'cg-row' },
      button(state.running ? '⏹ Stop' : '▶ Run Program', () => {
        if (state.running) { resetGridOnly(); sfx('undo'); renderPanel(); }
        else startExecution();
      }),
      !state.running && button('👣 Step', () => {
        if (!execStack.length) {
          if (!state.program.length) { toast('Add a block first!', 1800); return; }
          resetGridOnly();
          execStack = [{ list: state.program, idx: 0, remaining: 1 }];
        }
        executeNextStep();
      }, { class: 'btn soft' }),
      button(state.fastMode ? '⚡ Fast' : '🐝 Normal', () => { state.fastMode = !state.fastMode; sfx('tick'); renderPanel(); }, { class: 'btn soft' }),
      button('🗑️ Clear', () => { state.program = []; state.targetContainerId = null; resetGridOnly(); sfx('undo'); renderPanel(); }, { class: 'btn soft' }),
    ),
  );

  if (state.mode === 'free') {
    items.push(
      h('div', { class: 'cg-row' },
        h('small', { style: 'font-weight:700;color:#42593b' }, 'Seed Colour:'),
        FLOWER_COLORS.map((fc, i) => h('button', {
          type: 'button',
          style: `width:26px;height:26px;border-radius:50%;border:${i === state.freeColorIdx ? '3px solid #22301d' : '2px solid #fff'};background:${fc.petal};cursor:pointer`,
          'aria-label': fc.name,
          onclick: () => { state.freeColorIdx = i; sfx('tap'); renderPanel(); },
        })),
      ),
    );
  }

  items.push(
    h('div', { class: 'cg-row' },
      state.mode === 'puzzle' && button(state.showHint ? 'Hide Hint' : '💡 Hint', () => { state.showHint = !state.showHint; sfx('chime'); renderPanel(); }, { class: 'btn soft' }),
      state.mode === 'puzzle' && state.wonNow && state.levelIdx < LEVELS.length - 1 && button('Next Garden →', () => { sfx('page'); loadLevel(state.levelIdx + 1); }),
      button('🎒 Keep Program', () => keepGardenProgram(), { class: 'btn soft' }),
    ),
  );

  if (state.showHint && lvl.hint) {
    items.push(h('div', { class: 'cg-mission', style: 'background:#eef8ff;border-color:#93c5fd' }, `💡 ${lvl.hint}`));
  }

  panelBox.replaceChildren(...items);
}

function renderTip() {
  const lvl = currentLevel();
  tipBox.replaceChildren(
    h('p', h('strong', 'Coding Idea: '), lvl.fact),
    sayButton(() => `${lvl.title}. ${lvl.mission} ${lvl.fact}`),
  );
}

function renderAll() {
  renderTop();
  renderTabs();
  renderPuzzleBar();
  renderPanel();
  renderTip();
}

// ---------- Canvas rendering
function drawGarden(ctx) {
  // Raised wooden garden bed background
  ctx.fillStyle = '#4e7a3b';
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  const rows = state.grid.length || 5;
  const cols = state.grid[0]?.length || 6;
  const { cell, ox, oy } = cellCenterPx(0, 0);

  // Wooden border frame around bed
  ctx.fillStyle = '#8a572f';
  ctx.beginPath();
  ctx.roundRect(ox - 12, oy - 12, cols * cell + 24, rows * cell + 24, 16);
  ctx.fill();
  ctx.strokeStyle = '#b87c49';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Draw each garden tile
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const c = state.grid[y][x];
      const tx = ox + x * cell;
      const ty = oy + y * cell;
      const cx = tx + cell * 0.5;
      const cy = ty + cell * 0.5;

      // Checkerboard lush grass tile
      ctx.fillStyle = (x + y) % 2 === 0 ? '#86c963' : '#79bd56';
      ctx.fillRect(tx + 1, ty + 1, cell - 2, cell - 2);

      if (c.kind === 'stone') {
        // Mossy hedge/stone wall
        ctx.fillStyle = '#5f6f7d';
        ctx.beginPath();
        ctx.roundRect(tx + 6, ty + 6, cell - 12, cell - 12, 11);
        ctx.fill();
        ctx.fillStyle = '#8b9ba8';
        ctx.beginPath();
        ctx.roundRect(tx + 9, ty + 9, cell - 20, cell * 0.35, 6);
        ctx.fill();
      } else if (c.kind === 'pond') {
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.roundRect(tx + 4, ty + 4, cell - 8, cell - 8, 12);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, cell * 0.22 + Math.sin(animT * 3 + x) * 2, 0, Math.PI * 1.4);
        ctx.stroke();
      } else if (c.kind === 'soil') {
        ctx.fillStyle = '#7c4d2b';
        ctx.beginPath();
        ctx.roundRect(tx + 6, ty + 6, cell - 12, cell - 12, 10);
        ctx.fill();
        ctx.strokeStyle = '#5c361b';
        ctx.lineWidth = 2;
        for (let r = -1; r <= 1; r++) {
          ctx.beginPath();
          ctx.moveTo(tx + 12, cy + r * 9);
          ctx.lineTo(tx + cell - 12, cy + r * 9);
          ctx.stroke();
        }
      } else if (c.kind === 'sprout') {
        // Rich soil circle + thirsty drooping green sprout
        ctx.fillStyle = '#7c4d2b';
        ctx.beginPath();
        ctx.arc(cx, cy + cell * 0.14, cell * 0.24, 0, Math.PI * 2);
        ctx.fill();
        const wobble = Math.sin(animT * 4 + x) * 2;
        ctx.strokeStyle = '#228b22';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy + cell * 0.12);
        ctx.quadraticCurveTo(cx + wobble, cy - cell * 0.08, cx + wobble, cy - cell * 0.16);
        ctx.stroke();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.ellipse(cx - 8 + wobble, cy - cell * 0.12, 8, 4.5, -0.5, 0, Math.PI * 2);
        ctx.ellipse(cx + 8 + wobble, cy - cell * 0.12, 8, 4.5, 0.5, 0, Math.PI * 2);
        ctx.fill();
        // Little blue droplet thought cue
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(cx + cell * 0.22, cy - cell * 0.22 + Math.sin(animT * 5) * 2, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (c.kind === 'flower') {
        // Full vibrant swaying blossom!
        const fc = FLOWER_COLORS[c.colorIdx % FLOWER_COLORS.length];
        const sway = Math.sin(animT * 3 + x + y) * 2.5;
        ctx.fillStyle = '#7c4d2b';
        ctx.beginPath();
        ctx.arc(cx, cy + cell * 0.18, cell * 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1f7a3e';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx, cy + cell * 0.16);
        ctx.lineTo(cx + sway, cy - cell * 0.06);
        ctx.stroke();
        const fx0 = cx + sway, fy0 = cy - cell * 0.08;
        const pr = cell * 0.15;
        ctx.fillStyle = fc.petal;
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI * 2) / 6 + animT * 0.4;
          ctx.beginPath();
          ctx.arc(fx0 + Math.cos(a) * pr, fy0 + Math.sin(a) * pr, pr * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = fc.center;
        ctx.beginPath();
        ctx.arc(fx0, fy0, pr * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

function drawBeeBot(ctx) {
  const { x, y, cell } = cellCenterPx(state.bee.rx, state.bee.ry);
  const bob = Math.sin(animT * 7) * 3;
  const ang = state.bee.rdir * (Math.PI / 2);

  ctx.save();
  ctx.translate(x, y + bob);
  // Shadow on grass
  ctx.fillStyle = 'rgba(20, 35, 15, 0.24)';
  ctx.beginPath();
  ctx.ellipse(0, cell * 0.26 - bob, cell * 0.24, cell * 0.1, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(ang);
  const s = cell * 0.32;

  // Fluttering translucent bee wings
  const flap = Math.sin(animT * 28) * 4;
  ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
  ctx.beginPath();
  ctx.ellipse(-s * 0.1, -s * 0.88 + flap * 0.2, s * 0.62, s * 0.42, -0.3, 0, Math.PI * 2);
  ctx.ellipse(-s * 0.1, s * 0.88 - flap * 0.2, s * 0.62, s * 0.42, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // Golden bee-bot body
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 1.05, s * 0.78, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Stripes
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-s * 0.48, -s * 0.72, s * 0.26, s * 1.44);
  ctx.fillRect(0, -s * 0.74, s * 0.26, s * 1.48);

  // Friendly eyes pointing forward (+X)
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(s * 0.58, -s * 0.28, s * 0.22, 0, Math.PI * 2);
  ctx.arc(s * 0.58, s * 0.28, s * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(s * 0.65, -s * 0.28, s * 0.11, 0, Math.PI * 2);
  ctx.arc(s * 0.65, s * 0.28, s * 0.11, 0, Math.PI * 2);
  ctx.fill();

  // Cute directional pointer nose
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.moveTo(s * 1.15, 0);
  ctx.lineTo(s * 0.9, -s * 0.22);
  ctx.lineTo(s * 0.9, s * 0.22);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

stageObj = stage(stageBox, (ctx, w, h, dt) => {
  canvasRect = { w, h };
  animT += dt;

  // Smooth bee glide & shortest-angle rotation interpolation
  state.bee.rx += (state.bee.x - state.bee.rx) * Math.min(1, dt * 14);
  state.bee.ry += (state.bee.y - state.bee.ry) * Math.min(1, dt * 14);
  let diff = state.bee.dir - state.bee.rdir;
  while (diff > 2) diff -= 4;
  while (diff < -2) diff += 4;
  state.bee.rdir += diff * Math.min(1, dt * 16);

  if (state.running) {
    stepTimer -= dt;
    if (stepTimer <= 0) {
      stepTimer = state.fastMode ? 0.15 : 0.36;
      executeNextStep();
    }
  }

  ctx.save();
  ctx.scale(w / WORLD_W, h / WORLD_H);

  drawGarden(ctx);
  drawBeeBot(ctx);

  // Water splash droplets
  splashes = splashes.filter((s) => (s.life -= dt) > 0);
  for (const s of splashes) {
    s.vy += 180 * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(s.x, s.y, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Victory butterflies!
  for (const b of butterflies) {
    b.x = (b.x + b.vx * dt + WORLD_W) % WORLD_W;
    b.y = clamp(b.y + b.vy * dt + Math.sin(animT * 6) * 0.6, 40, WORLD_H - 40);
    const wing = 4 + Math.abs(Math.sin(animT * 14)) * 7;
    ctx.fillStyle = b.col;
    ctx.beginPath();
    ctx.ellipse(b.x - 5, b.y, wing, 5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(b.x + 5, b.y, wing, 5, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  fx.draw(ctx, dt);
  ctx.restore();
});

// In Free Garden mode, clicking a tile cycles Grass -> Soil -> Stone -> Pond -> Grass!
stageObj.canvas.addEventListener('pointerdown', (e) => {
  if (state.mode !== 'free' || state.running) return;
  const r = stageObj.canvas.getBoundingClientRect();
  const wx = ((e.clientX - r.left) / Math.max(1, r.width)) * WORLD_W;
  const wy = ((e.clientY - r.top) / Math.max(1, r.height)) * WORLD_H;
  const { cell, ox, oy } = cellCenterPx(0, 0);
  const gx = Math.floor((wx - ox) / cell);
  const gy = Math.floor((wy - oy) / cell);
  const tile = state.grid[gy]?.[gx];
  if (!tile) return;
  if (gx === state.bee.x && gy === state.bee.y) return;
  const order = ['grass', 'soil', 'stone', 'pond'];
  tile.kind = order[(order.indexOf(tile.kind) + 1) % order.length];
  tile.bloomed = false;
  sfx('tap');
});

loadLevel(0);
