import { h, $, ready, save, keep, open, button, sayButton, toast, sure, party, pick, shuffle, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { PLAYER_COLORS, PLAYER_ICONS, MARKERS, STAMPS, getFolds } from './prompts.js';

const me = await ready;
const main = $('#main');

const defaultName = me?.me?.name || 'Writer 1';
const saved = await save.get('story_chain_v1', null);

// Declare all mutable variables before functions
let strokes = [];
let doodleCanvas = null;
let drawingNow = false;
let currentStroke = null;

const state = {
  phase: 'setup', // 'setup' | 'pass' | 'write' | 'ready-unfold' | 'reveal'
  foldLength: saved?.foldLength === 9 ? 9 : 6,
  players: saved?.players?.length >= 2 ? saved.players : [
    { name: defaultName, icon: PLAYER_ICONS[0], color: PLAYER_COLORS[0] },
    { name: 'Writer 2', icon: PLAYER_ICONS[1], color: PLAYER_COLORS[1] },
    { name: 'Writer 3', icon: PLAYER_ICONS[2], color: PLAYER_COLORS[2] },
  ],
  foldIdx: 0,
  entries: [],
  draftText: '',
  ideaRoll: [],
  brushColor: MARKERS[0],
  brushSize: 5,
  unfoldedCount: 0,
  storyTitle: 'Our Silly Folded Storybook',
};

const persistPlayers = () => save.set('story_chain_v1', {
  foldLength: state.foldLength,
  players: state.players,
});

const currentFolds = () => getFolds(state.foldLength);
const currentPlayer = (idx = state.foldIdx) => state.players[idx % state.players.length];

function rollIdeasForFold(fold) {
  state.ideaRoll = shuffle(fold.ideas).slice(0, 4);
}

function startStory() {
  state.players = state.players.map((p, i) => ({
    ...p,
    name: (p.name || '').trim() || `Writer ${i + 1}`,
    color: PLAYER_COLORS[i % PLAYER_COLORS.length],
  }));
  persistPlayers();
  state.foldIdx = 0;
  state.entries = [];
  state.draftText = '';
  state.unfoldedCount = 0;
  state.storyTitle = 'Our Silly Folded Storybook';
  strokes = [];
  state.phase = 'pass';
  sfx('page');
  render();
}

function beginWritingTurn() {
  const fold = currentFolds()[state.foldIdx];
  state.draftText = '';
  strokes = [];
  rollIdeasForFold(fold);
  state.phase = 'write';
  sfx('open');
  render();
}

function exportDoodleIfDrawn() {
  if (!strokes.length || !doodleCanvas) return null;
  const out = document.createElement('canvas');
  out.width = 360;
  out.height = 240;
  const c = out.getContext('2d');
  c.fillStyle = '#fffdf8';
  c.fillRect(0, 0, 360, 240);
  paintStrokes(c, 360, 240);
  return out.toDataURL('image/png');
}

function paintStrokes(ctx, w, hgt) {
  ctx.clearRect(0, 0, w, hgt);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, hgt);
  for (const s of strokes) {
    if (s.kind === 'stamp') {
      ctx.font = '32px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(s.glyph, s.x * w, s.y * hgt);
    } else if (s.pts && s.pts.length) {
      ctx.save();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.size;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(s.pts[0][0] * w, s.pts[0][1] * hgt);
      for (let i = 1; i < s.pts.length; i++) {
        ctx.lineTo(s.pts[i][0] * w, s.pts[i][1] * hgt);
      }
      if (s.pts.length === 1) ctx.lineTo(s.pts[0][0] * w + 0.1, s.pts[0][1] * hgt + 0.1);
      ctx.stroke();
      ctx.restore();
    }
  }
}

function redrawDoodle() {
  if (!doodleCanvas) return;
  const r = doodleCanvas.getBoundingClientRect();
  const w = Math.max(100, r.width);
  const hgt = Math.max(100, r.height);
  const dpr = Math.min(2, devicePixelRatio || 1);
  if (doodleCanvas.width !== Math.round(w * dpr) || doodleCanvas.height !== Math.round(hgt * dpr)) {
    doodleCanvas.width = Math.round(w * dpr);
    doodleCanvas.height = Math.round(hgt * dpr);
  }
  const ctx = doodleCanvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  paintStrokes(ctx, w, hgt);
}

function attachDoodlePad(cv) {
  doodleCanvas = cv;
  const pt = (e) => {
    const r = cv.getBoundingClientRect();
    return [
      Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
      Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)),
    ];
  };
  cv.addEventListener('pointerdown', (e) => {
    drawingNow = true;
    cv.setPointerCapture(e.pointerId);
    e.preventDefault();
    currentStroke = { kind: 'path', color: state.brushColor, size: state.brushSize, pts: [pt(e)] };
    strokes.push(currentStroke);
    sfx('pencil', { vol: 0.35 });
    redrawDoodle();
  });
  cv.addEventListener('pointermove', (e) => {
    if (!drawingNow || !currentStroke) return;
    currentStroke.pts.push(pt(e));
    redrawDoodle();
  });
  const stop = () => { drawingNow = false; currentStroke = null; };
  cv.addEventListener('pointerup', stop);
  cv.addEventListener('pointercancel', stop);
  requestAnimationFrame(redrawDoodle);
}

function foldAndHide() {
  const folds = currentFolds();
  const fold = folds[state.foldIdx];
  const text = state.draftText.trim();
  if (!text) {
    toast('Write a silly line first—or roll the Idea Dice!');
    sfx('pop');
    return;
  }
  const player = currentPlayer();
  state.entries.push({
    foldId: fold.id,
    badge: fold.badge,
    bridge: fold.bridge,
    question: fold.question,
    text,
    author: player.name,
    icon: player.icon,
    color: player.color,
    doodle: exportDoodleIfDrawn(),
  });
  strokes = [];
  state.draftText = '';
  state.foldIdx += 1;
  sfx('page');

  if (state.foldIdx >= folds.length) {
    state.phase = 'ready-unfold';
    sfx('magic');
  } else {
    state.phase = 'pass';
  }
  render();
}

function stitchFullStory(entries) {
  return entries.map((e, i) => {
    const clean = e.text.trim();
    const joiner = i === 0 ? `${e.bridge} ${clean}` : `${e.bridge} ${clean}`;
    return /[.!?"]$/.test(joiner) ? joiner : `${joiner}.`;
  }).join(' ');
}

function makeStoryThumb(title, entries) {
  const cv = document.createElement('canvas');
  cv.width = 640;
  cv.height = 440;
  const c = cv.getContext('2d');

  // Warm lined paper cover
  c.fillStyle = '#fff8e6';
  c.fillRect(0, 0, 640, 440);
  c.strokeStyle = '#cfe5fa';
  c.lineWidth = 2;
  for (let y = 56; y < 420; y += 30) {
    c.beginPath();
    c.moveTo(28, y);
    c.lineTo(612, y);
    c.stroke();
  }
  c.strokeStyle = '#d47a28';
  c.lineWidth = 10;
  c.strokeRect(12, 12, 616, 416);

  // Spiral rings
  for (let x = 70; x <= 570; x += 62) {
    c.fillStyle = '#d9a03b';
    c.beginPath();
    c.arc(x, 22, 10, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fff8e6';
    c.beginPath();
    c.arc(x, 22, 4, 0, Math.PI * 2);
    c.fill();
  }

  c.fillStyle = '#8b3e12';
  c.font = '700 18px Andika, sans-serif';
  c.textAlign = 'center';
  c.fillText('PASS-THE-NOTEBOOK STORYBOOK', 320, 74);

  c.fillStyle = '#261a36';
  c.font = '400 32px "Bagel Fat One", Andika, sans-serif';
  c.fillText((title || 'Our Silly Story').slice(0, 32), 320, 122);

  // Sample lines preview
  c.textAlign = 'left';
  c.font = '700 18px Georgia, serif';
  const snippet = stitchFullStory(entries);
  const words = snippet.split(/\s+/);
  let line = '';
  let y = 172;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (c.measureText(test).width > 540) {
      c.fillText(line, 50, y);
      line = w;
      y += 30;
      if (y > 350) break;
    } else {
      line = test;
    }
  }
  if (line && y <= 350) c.fillText(line, 50, y);

  // Author badges
  const authors = [...new Set(entries.map((e) => `${e.icon} ${e.author}`))].join('  •  ');
  c.textAlign = 'center';
  c.fillStyle = '#a35418';
  c.font = '700 16px Andika, sans-serif';
  c.fillText(`By ${authors}`.slice(0, 64), 320, 396);

  return cv.toDataURL('image/png');
}

async function saveStorybook() {
  const thumb = makeStoryThumb(state.storyTitle, state.entries);
  const res = await keep('storychain', {
    title: state.storyTitle || 'Our Silly Folded Storybook',
    thumb,
    data: {
      title: state.storyTitle,
      date: new Date().toISOString(),
      entries: state.entries,
    },
  });
  if (res) {
    state.storyTitle = res.title;
    render();
  }
}

async function openSavedStory() {
  const item = await open('storychain');
  if (!item?.data?.entries?.length) return;
  state.storyTitle = item.title || item.data.title || 'Saved Chain Story';
  state.entries = item.data.entries;
  state.unfoldedCount = state.entries.length;
  state.phase = 'reveal';
  sfx('magic');
  render();
}

function spiralHeader() {
  return h('div', { class: 'spiral', 'aria-hidden': 'true' },
    Array.from({ length: 10 }, () => h('span', { class: 'ring' })),
  );
}

function renderSetup() {
  const playersBox = h('div', { class: 'players-grid' },
    state.players.map((p, i) => h('div', { class: 'player-card' },
      h('button', {
        type: 'button',
        class: 'ico-btn',
        title: 'Change player icon',
        onclick: () => {
          const next = (PLAYER_ICONS.indexOf(p.icon) + 1) % PLAYER_ICONS.length;
          p.icon = PLAYER_ICONS[next];
          sfx('pop');
          render();
        },
      }, p.icon),
      h('input', {
        value: p.name,
        maxlength: 20,
        placeholder: `Writer ${i + 1}`,
        oninput: (e) => { p.name = e.target.value; },
      }),
      state.players.length > 2 && button('✕', () => {
        state.players.splice(i, 1);
        sfx('undo');
        render();
      }, { class: 'btn soft', style: 'min-height:40px;padding:0 10px', 'aria-label': 'Remove player' }),
    )),
  );

  return h('div', { class: 'desk-panel' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('h2', { style: 'margin:0;color:#ffe29a' }, '✍️ Who Is Playing? (2–6 Players)'),
      button('+ Add Player', () => {
        if (state.players.length >= 6) { toast('Up to 6 players can join a notebook!'); return; }
        const idx = state.players.length;
        state.players.push({
          name: `Writer ${idx + 1}`,
          icon: PLAYER_ICONS[idx % PLAYER_ICONS.length],
          color: PLAYER_COLORS[idx % PLAYER_COLORS.length],
        });
        sfx('pop');
        render();
      }, { class: 'btn soft' }),
    ),
    playersBox,
    h('div', { class: 'row', style: 'justify-content:space-between;background:#3a2214;padding:12px 14px;border-radius:18px' },
      h('div', null,
        h('strong', { style: 'color:#ffe29a' }, 'Notebook Length: '),
        h('span', { style: 'opacity:.9' }, state.foldLength === 6 ? '6 Classic Folds (quick & giggles!)' : '9 Extra-Silly Folds (weather, surprise guest & victory snack!)'),
      ),
      h('div', { class: 'row' },
        button('6 Folds', () => { state.foldLength = 6; sfx('pop'); render(); }, {
          class: 'btn soft',
          'aria-pressed': String(state.foldLength === 6),
        }),
        button('9 Folds', () => { state.foldLength = 9; sfx('pop'); render(); }, {
          class: 'btn soft',
          'aria-pressed': String(state.foldLength === 9),
        }),
      ),
    ),
    h('div', { class: 'notebook' },
      spiralHeader(),
      h('div', { style: 'text-align:center;display:grid;gap:10px;justify-items:center' },
        h('h2', { style: 'margin:0;color:#2c183c' }, 'How Pass-the-Notebook Works'),
        h('p', { style: 'margin:0;max-width:52ch' }, 'Each player secretly answers ONE funny prompt and draws an optional mini doodle. Then we fold the paper over so nobody can peek—and unfold the whole hilarious storybook together at the end!'),
        button('📓 Open Fresh Notebook & Start!', startStory, {
          style: 'background:#d47a28;color:#fff;font-size:1.2rem;min-height:56px;padding:.5em 1.5em',
        }),
      ),
    ),
  );
}

function renderFoldStack() {
  if (!state.entries.length) return null;
  return h('div', { class: 'fold-stack' },
    state.entries.map((e, i) => h('div', { class: 'folded-strip' },
      h('span', `🔒 Fold ${i + 1} (${e.badge.split('•')[1]?.trim() || 'Secret'}) — Hidden!`),
      h('span', `${e.icon} ${e.author}`),
    )),
  );
}

function renderPassScreen() {
  const folds = currentFolds();
  const fold = folds[state.foldIdx];
  const player = currentPlayer();
  return h('div', { class: 'notebook' },
    spiralHeader(),
    renderFoldStack(),
    h('div', { class: 'pass-cover' },
      h('div', { style: 'font-size:3rem;line-height:1' }, '🤫📓'),
      h('span', { class: 'pass-badge', style: `background:${player.color}` }, `${player.icon} ${player.name}’s Turn!`),
      h('h2', { style: 'margin:0;color:#2c183c' }, `Pass the screen to ${player.name}!`),
      h('p', { style: 'margin:0;max-width:44ch;font-weight:700' }, `Fold ${state.foldIdx + 1} of ${folds.length}: ${fold.badge}. Everybody else—no peeking!`),
      button(`I’m ${player.name} — Peek at My Prompt!`, beginWritingTurn, {
        style: `background:${player.color};color:#fff;font-size:1.15rem;min-height:54px;padding:.5em 1.35em`,
      }),
    ),
  );
}

function renderWriteScreen() {
  const folds = currentFolds();
  const fold = folds[state.foldIdx];
  const player = currentPlayer();

  const ta = h('textarea', {
    class: 'story-ta',
    value: state.draftText,
    maxlength: 200,
    placeholder: fold.placeholder,
    oninput: (e) => { state.draftText = e.target.value; },
  });

  const cv = h('canvas', { class: 'doodle-cv', 'aria-label': 'Optional doodle pad' });

  const promptCard = h('div', { class: 'prompt-card' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('span', { class: 'who-pill', style: `background:${player.color};font-size:.92rem;padding:4px 12px` }, `${player.icon} ${player.name} • Fold ${state.foldIdx + 1}/${folds.length}`),
      h('span', { class: 'lead-tag' }, fold.badge),
    ),
    h('h2', { class: 'prompt-q' }, fold.question),
    h('p', { style: 'margin:0;font-size:.94rem;opacity:.85' }, `${fold.hint} (Story lead-in: "${fold.bridge} ...")`),
    ta,
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('strong', { style: 'font-size:.92rem;color:#7a4414' }, '🎲 Need a spark? Tap an idea or roll the dice:'),
      button('🎲 Roll Idea Dice', () => {
        rollIdeasForFold(fold);
        sfx('dice');
        render();
      }, { class: 'btn soft', style: 'min-height:38px;padding:.25em .85em;font-size:.9rem' }),
    ),
    h('div', { class: 'idea-box' },
      state.ideaRoll.map((idea) => h('button', {
        type: 'button',
        class: 'idea-chip',
        onclick: () => {
          state.draftText = idea;
          ta.value = idea;
          sfx('pop');
        },
      }, idea)),
    ),
  );

  const doodleCard = h('div', { class: 'doodle-card' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('strong', { style: 'color:#4a2b0d' }, '🎨 Optional Quick Doodle'),
      h('div', { class: 'row', style: 'gap:6px' },
        button('↩', () => { strokes.pop(); sfx('undo'); redrawDoodle(); }, { class: 'btn soft', style: 'min-height:34px;padding:0 10px', title: 'Undo stroke' }),
        button('Clear', () => { strokes = []; sfx('undo'); redrawDoodle(); }, { class: 'btn soft', style: 'min-height:34px;padding:0 10px;font-size:.85rem' }),
      ),
    ),
    cv,
    h('div', { class: 'tool-row' },
      MARKERS.map((col) => h('button', {
        type: 'button',
        class: 'swatch',
        style: `background:${col}`,
        'aria-pressed': String(state.brushColor === col),
        'aria-label': `Marker ${col}`,
        onclick: () => { state.brushColor = col; sfx('pop'); render(); },
      })),
    ),
    h('div', { class: 'tool-row' },
      STAMPS.map((em) => h('button', {
        type: 'button',
        class: 'stamp-btn',
        title: `Stamp ${em}`,
        onclick: () => {
          strokes.push({ kind: 'stamp', glyph: em, x: 0.2 + Math.random() * 0.6, y: 0.2 + Math.random() * 0.6 });
          sfx('stamp');
          redrawDoodle();
        },
      }, em)),
    ),
  );

  const view = h('div', { class: 'notebook' },
    spiralHeader(),
    renderFoldStack(),
    h('div', { class: 'turn-grid' }, promptCard, doodleCard),
    h('div', { class: 'row', style: 'justify-content:center' },
      button('📄 Fold & Hide My Line! →', foldAndHide, {
        style: 'background:#239c6f;color:#fff;font-size:1.18rem;min-height:56px;padding:.5em 1.5em',
      }),
    ),
  );

  requestAnimationFrame(() => attachDoodlePad(cv));
  return view;
}

function renderReadyUnfold() {
  return h('div', { class: 'notebook' },
    spiralHeader(),
    renderFoldStack(),
    h('div', { class: 'pass-cover' },
      h('div', { style: 'font-size:3.2rem;line-height:1' }, '🎉📜✨'),
      h('h2', { style: 'margin:0;color:#2c183c' }, 'All Folds Complete! Gather Everyone Round!'),
      h('p', { style: 'margin:0;max-width:46ch;font-weight:700' }, 'Nobody knows what the other writers wrote! Ready to dramatically unfold your brand-new family storybook?'),
      h('div', { class: 'row', style: 'justify-content:center' },
        button('✨ Unfold Strip by Strip!', () => {
          state.phase = 'reveal';
          state.unfoldedCount = 1;
          sfx('page');
          render();
        }, { style: 'background:#d47a28;color:#fff;font-size:1.15rem;min-height:56px' }),
        button('🎊 Unfold Everything!', () => {
          state.phase = 'reveal';
          state.unfoldedCount = state.entries.length;
          sfx('win');
          if (!calm) party(innerWidth / 2, innerHeight * 0.35, 95);
          render();
        }, { style: 'background:#239c6f;color:#fff;font-size:1.15rem;min-height:56px' }),
      ),
    ),
  );
}

function renderReveal() {
  const allShown = state.unfoldedCount >= state.entries.length;
  const visible = state.entries.slice(0, state.unfoldedCount);
  const fullText = stitchFullStory(state.entries);

  return h('div', { class: 'notebook' },
    spiralHeader(),
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('input', {
        value: state.storyTitle,
        maxlength: 55,
        style: 'font-family:var(--puffy);font-size:clamp(1.25rem,3.2vw,1.8rem);max-width:480px;background:#fffdf8',
        'aria-label': 'Storybook title',
        oninput: (e) => { state.storyTitle = e.target.value; },
      }),
      allShown && sayButton(() => `${state.storyTitle}. ${fullText}`),
    ),
    h('div', { class: 'unfold-list' },
      visible.map((e, idx) => h('div', {
        class: `unfold-strip ${e.doodle ? '' : 'no-art'}`,
        style: `--pc:${e.color}`,
      },
      h('div', null,
        h('div', { class: 'unfold-meta' },
          h('span', { class: 'who-pill', style: `background:${e.color}` }, `${e.icon} ${e.author}`),
          h('span', { class: 'lead-tag' }, `Fold ${idx + 1} • ${e.question}`),
        ),
        h('p', { class: 'unfold-line' }, `${e.bridge} `, h('strong', e.text)),
      ),
      e.doodle && h('img', { class: 'unfold-img', src: e.doodle, alt: `Doodle by ${e.author}` }),
      )),
    ),
    !allShown && h('div', { class: 'row no-print', style: 'justify-content:center' },
      button(`📜 Unfold Next Strip (${state.unfoldedCount + 1}/${state.entries.length})`, () => {
        state.unfoldedCount += 1;
        if (state.unfoldedCount >= state.entries.length) {
          sfx('applause');
          if (!calm) party(innerWidth / 2, innerHeight * 0.35, 85);
        } else {
          sfx('page');
        }
        render();
      }, { style: 'background:#d47a28;color:#fff;font-size:1.15rem;min-height:54px' }),
      button('Unfold All', () => {
        state.unfoldedCount = state.entries.length;
        sfx('win');
        if (!calm) party(innerWidth / 2, innerHeight * 0.35, 85);
        render();
      }, { class: 'btn soft' }),
    ),
    allShown && h('div', { class: 'full-story-box' },
      h('div', { style: 'font-family:var(--puffy);font-size:1.15rem;color:#994d14;margin-bottom:6px' }, '📖 Read Your Whole Story Together:'),
      h('p', { style: 'margin:0;max-width:none' }, fullText),
    ),
    allShown && h('div', { class: 'row no-print', style: 'justify-content:center' },
      button('🎒 Save Storybook to Backpack', saveStorybook, { style: 'background:#d47a28;color:#fff' }),
      button('🖨️ Print Storybook', () => { sfx('sparkle'); window.print(); }, { style: 'background:#239c6f;color:#fff' }),
      button('📓 Play Another Round!', async () => {
        const ok = await sure('Start a fresh notebook?', 'Make sure you saved this story if you want to keep it!', 'Fresh Notebook');
        if (ok) startStory();
      }, { class: 'btn soft' }),
    ),
  );
}

function render() {
  const topBar = h('div', { class: 'sc-top' },
    h('h1', 'Pass-the-Notebook'),
    h('div', { class: 'row' },
      button('📚 Saved Stories', openSavedStory, { class: 'btn soft' }),
      state.phase !== 'setup' && button('👥 Players & Setup', async () => {
        const ok = await sure('Return to setup?', 'You can change players or start a brand-new notebook.', 'Go to Setup');
        if (ok) { state.phase = 'setup'; render(); }
      }, { class: 'btn soft' }),
    ),
  );

  let body;
  if (state.phase === 'setup') body = renderSetup();
  else if (state.phase === 'pass') body = renderPassScreen();
  else if (state.phase === 'write') body = renderWriteScreen();
  else if (state.phase === 'ready-unfold') body = renderReadyUnfold();
  else body = renderReveal();

  main.replaceChildren(h('div', { class: 'sc-wrap' }, topBar, body));
}

render();
