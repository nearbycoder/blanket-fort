import { h, $, ready, save, stage, button, sayButton, sound, toast, modal, sure, party, pick, shuffle, rnd, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { OPENERS, TWISTS, STICKERS, STARTERS, PLAYER_COLORS } from './data.js';

const me = await ready;
const main = $('#main');

const defaultName = me?.me?.name || 'Storyteller 1';
const saved = await save.get('campfire_v1', null);

const state = {
  tab: 'circle', // 'circle' | 'book' | 'library'
  players: saved?.players?.length ? saved.players : [
    { name: defaultName, color: PLAYER_COLORS[0] },
    { name: 'Storyteller 2', color: PLAYER_COLORS[1] },
  ],
  turnIdx: saved?.turnIdx ?? 0,
  title: saved?.title ?? 'Our Campfire Tale',
  chapters: saved?.chapters ?? [],
  library: saved?.library ?? [],
  openerMood: 'All',
  openerIdx: 0,
  twistDeck: shuffle(TWISTS),
  activeTwist: null,
  selectedStickers: [],
  draftText: '',
  bookPage: 0,
};

const persist = () => save.set('campfire_v1', {
  players: state.players,
  turnIdx: state.turnIdx,
  title: state.title,
  chapters: state.chapters,
  library: state.library,
});

// ---- Animated Campfire Canvas state
const stars = Array.from({ length: 34 }, (_, i) => ({
  x: ((i * 73) % 100) / 100,
  y: ((i * 37) % 42) / 100 + 0.04,
  r: 1 + (i % 3) * 0.65,
  p: i * 0.9,
}));
const embers = Array.from({ length: 22 }, () => ({
  x: rnd(-18, 18),
  y: rnd(0, 90),
  vx: rnd(-12, 12),
  vy: rnd(18, 42),
  r: rnd(1.5, 3.3),
  life: rnd(0, 1),
}));
let fireBoost = 0;
let torchAngle = 0;
let time = 0;

function stokeFire() {
  fireBoost = 1;
  sfx('sparkle', { vol: 0.7 });
  for (let i = 0; i < 8; i++) {
    const e = embers[i % embers.length];
    e.x = rnd(-14, 14);
    e.y = rnd(0, 14);
    e.vy = rnd(45, 85);
    e.life = 1;
  }
}

function drawCampfire(ctx, w, hgt, dt) {
  time += dt;
  fireBoost = Math.max(0, fireBoost - dt * 1.4);

  // Twilight sky
  const sky = ctx.createLinearGradient(0, 0, 0, hgt);
  sky.addColorStop(0, '#130e27');
  sky.addColorStop(0.58, '#23173d');
  sky.addColorStop(1, '#321a22');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, hgt);

  // Crescent moon
  ctx.save();
  ctx.fillStyle = '#fff0b3';
  ctx.beginPath();
  ctx.arc(w * 0.84, hgt * 0.2, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#17112e';
  ctx.beginPath();
  ctx.arc(w * 0.84 + 6, hgt * 0.2 - 3, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Twinkling stars
  for (const s of stars) {
    const tw = calm ? 0.78 : 0.45 + 0.55 * Math.sin(time * 2.1 + s.p);
    ctx.fillStyle = `rgba(255, 240, 185, ${tw.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(s.x * w, s.y * hgt, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant pine trees
  const groundY = hgt * 0.66;
  ctx.fillStyle = '#162834';
  const treeCount = Math.max(7, Math.floor(w / 52));
  for (let i = 0; i < treeCount; i++) {
    const tx = (i / (treeCount - 1)) * w;
    if (Math.abs(tx - w * 0.5) < w * 0.16) continue;
    const th = 36 + ((i * 19) % 28);
    ctx.beginPath();
    ctx.moveTo(tx, groundY - th);
    ctx.lineTo(tx - 18, groundY + 4);
    ctx.lineTo(tx + 18, groundY + 4);
    ctx.closePath();
    ctx.fill();
  }

  // Meadow clearing
  const gGrad = ctx.createRadialGradient(w * 0.5, groundY + 24, 10, w * 0.5, groundY + 24, w * 0.55);
  gGrad.addColorStop(0, '#5a2d1e');
  gGrad.addColorStop(0.55, '#2b1b28');
  gGrad.addColorStop(1, '#151226');
  ctx.fillStyle = gGrad;
  ctx.fillRect(0, groundY, w, hgt - groundY);

  // Warm radial hearth glow
  const cx = w * 0.5;
  const cy = hgt * 0.71;
  const flicker = calm ? 1 : 0.94 + Math.sin(time * 9) * 0.04 + Math.cos(time * 15) * 0.03 + fireBoost * 0.18;
  const glow = ctx.createRadialGradient(cx, cy - 18, 6, cx, cy - 12, 130 * flicker);
  glow.addColorStop(0, 'rgba(255, 200, 90, 0.52)');
  glow.addColorStop(0.45, 'rgba(255, 120, 42, 0.22)');
  glow.addColorStop(1, 'rgba(255, 120, 42, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy - 12, 130 * flicker, 0, Math.PI * 2);
  ctx.fill();

  // Player circle logs & glowing torch around fire
  const n = Math.max(1, state.players.length);
  const rx = Math.min(w * 0.37, 155);
  const ry = Math.min(hgt * 0.18, 48);
  const activeIdx = state.turnIdx % n;
  const targetA = (activeIdx / n) * Math.PI * 2 + Math.PI * 0.5;
  if (calm) {
    torchAngle = targetA;
  } else {
    let diff = targetA - torchAngle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    torchAngle += diff * Math.min(1, dt * 6);
  }

  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.PI * 0.5;
    const px = cx + Math.cos(a) * rx;
    const py = cy + Math.sin(a) * ry + 6;
    const p = state.players[i];
    const isTurn = i === activeIdx;

    // Log cushion
    ctx.fillStyle = isTurn ? '#6e3c24' : '#3d2738';
    ctx.beginPath();
    ctx.ellipse(px, py + 8, 22, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Storyteller token
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(px, py - 4, isTurn ? 15 : 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = isTurn ? 3 : 2;
    ctx.strokeStyle = isTurn ? '#ffe894' : '#ffffff88';
    ctx.stroke();

    // Initial
    ctx.fillStyle = '#1b1128';
    ctx.font = '700 13px Andika, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText((p.name || '?').trim().slice(0, 1).toUpperCase(), px, py - 3);
  }

  // Floating glowing torch above active storyteller
  const tx = cx + Math.cos(torchAngle) * rx;
  const ty = cy + Math.sin(torchAngle) * ry - 26 + (calm ? 0 : Math.sin(time * 4) * 3);
  ctx.save();
  ctx.translate(tx, ty);
  ctx.fillStyle = 'rgba(255, 212, 102, 0.38)';
  ctx.beginPath();
  ctx.arc(0, -6, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#995c2e';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.lineTo(0, -2);
  ctx.stroke();
  ctx.fillStyle = '#ff9838';
  ctx.beginPath();
  ctx.arc(0, -6, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath();
  ctx.arc(0, -7, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Campfire stone ring & crossed logs
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.fillStyle = i % 2 ? '#59506b' : '#6c6280';
    ctx.beginPath();
    ctx.ellipse(cx + Math.cos(a) * 28, cy + Math.sin(a) * 10 + 4, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.lineCap = 'round';
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#6b3b20';
  ctx.beginPath();
  ctx.moveTo(cx - 20, cy + 5);
  ctx.lineTo(cx + 20, cy - 3);
  ctx.stroke();
  ctx.strokeStyle = '#8b4e2b';
  ctx.beginPath();
  ctx.moveTo(cx - 20, cy - 3);
  ctx.lineTo(cx + 20, cy + 5);
  ctx.stroke();

  // Layered campfire flames
  const sway = calm ? 0 : Math.sin(time * 6.5) * 4;
  const flameH = (52 + fireBoost * 18) * flicker;
  const drawFlame = (wRad, hRad, col, dx) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(cx, cy - hRad);
    ctx.quadraticCurveTo(cx + wRad + dx, cy - hRad * 0.4, cx + wRad * 0.72, cy + 2);
    ctx.quadraticCurveTo(cx, cy + 10, cx - wRad * 0.72, cy + 2);
    ctx.quadraticCurveTo(cx - wRad + dx, cy - hRad * 0.4, cx, cy - hRad);
    ctx.fill();
  };
  drawFlame(24, flameH, '#ef6026', sway * 0.9);
  drawFlame(16, flameH * 0.76, '#ffb536', -sway * 0.6);
  drawFlame(9, flameH * 0.46, '#fff4b8', sway * 0.35);

  // Rising golden embers
  if (!calm) {
    for (const e of embers) {
      e.y += e.vy * dt;
      e.x += (e.vx + Math.sin(time * 3 + e.r * 4) * 9) * dt;
      e.life -= dt * 0.45;
      if (e.life <= 0 || e.y > 125) {
        e.x = rnd(-14, 14);
        e.y = rnd(0, 12);
        e.vx = rnd(-10, 10);
        e.vy = rnd(20, 44);
        e.life = rnd(0.7, 1);
      }
      ctx.fillStyle = `rgba(255, 214, 112, ${Math.max(0, e.life).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(cx + e.x, cy - 14 - e.y, e.r * Math.max(0.3, e.life), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// ---- Helpers
function currentPlayer() {
  return state.players[state.turnIdx % state.players.length] || { name: 'Storyteller', color: PLAYER_COLORS[0] };
}

function fullStoryText(chapters = state.chapters, title = state.title) {
  if (!chapters.length) return `${title}. No pages yet! Add the first turn around the campfire.`;
  return `${title}. ` + chapters.map((ch, i) => `Page ${i + 1}, told by ${ch.author}. ${ch.text}`).join(' ');
}

function getFilteredOpeners() {
  if (state.openerMood === 'All') return OPENERS;
  return OPENERS.filter((o) => o.mood === state.openerMood);
}

function drawNextTwist() {
  if (!state.twistDeck.length) state.twistDeck = shuffle(TWISTS);
  state.activeTwist = state.twistDeck.pop();
  sfx('flip-card');
  renderMainPanel();
}

function addChapter(textOverride) {
  const txt = (textOverride ?? state.draftText).trim();
  if (!txt) {
    toast('Write a sentence or pick an opener first!');
    return;
  }
  const p = currentPlayer();
  state.chapters.push({
    author: p.name,
    color: p.color,
    text: txt,
    twist: state.activeTwist,
    stickers: [...state.selectedStickers],
  });
  state.draftText = '';
  state.activeTwist = null;
  state.selectedStickers = [];
  state.turnIdx = (state.turnIdx + 1) % state.players.length;
  state.bookPage = state.chapters.length - 1;
  stokeFire();
  sfx('whoosh', { vol: 0.55 });
  persist();
  toast(state.players.length > 1 ? `Torch passed to ${currentPlayer().name}!` : `Page ${state.chapters.length} added!`);
  render();
}

function saveToLibrary() {
  if (!state.chapters.length) {
    toast('Tell at least one page before saving to the shelf!');
    return;
  }
  const entry = {
    id: `tale_${Date.now()}`,
    title: state.title.trim() || 'Our Campfire Tale',
    savedAt: new Date().toLocaleDateString(),
    players: state.players.map((p) => p.name),
    chapters: state.chapters.map((c) => ({ ...c, stickers: [...(c.stickers || [])] })),
  };
  state.library.unshift(entry);
  state.library = state.library.slice(0, 24);
  persist();
  sound.win();
  toast(`Saved "${entry.title}" to your Campfire Shelf!`);
  render();
}

function openPlayerEditor() {
  const draft = state.players.map((p) => ({ ...p }));
  const listEl = h('div', { style: 'display:grid;gap:8px;margin-bottom:12px' });

  const redraw = () => {
    listEl.replaceChildren(...draft.map((p, i) => {
      const inp = h('input', {
        value: p.name,
        maxlength: 22,
        placeholder: `Storyteller ${i + 1}`,
        oninput: (e) => { p.name = e.target.value; },
      });
      const colorBtn = h('button', {
        type: 'button',
        class: 'btn round',
        style: `width:40px;height:40px;min-height:0;background:${p.color}`,
        'aria-label': 'Change colour',
        onclick: () => {
          const next = (PLAYER_COLORS.indexOf(p.color) + 1) % PLAYER_COLORS.length;
          p.color = PLAYER_COLORS[next];
          redraw();
        },
      });
      const del = draft.length > 1 && button('✕', () => {
        draft.splice(i, 1);
        redraw();
      }, { class: 'btn soft', style: 'min-height:42px;padding:0 12px', 'aria-label': 'Remove player' });
      return h('div', { style: 'display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:8px;align-items:center' }, colorBtn, inp, del);
    }));
  };
  redraw();

  const d = modal(
    'Around the Campfire (1–6 Players)',
    h('p', 'Play solo or pass the glowing torch around a circle of up to 6 storytellers!'),
    listEl,
    h('div', { class: 'row', style: 'margin-bottom:12px' },
      button('+ Add Storyteller', () => {
        if (draft.length >= 6) { toast('Up to 6 storytellers fit around the fire!'); return; }
        draft.push({ name: `Storyteller ${draft.length + 1}`, color: PLAYER_COLORS[draft.length % PLAYER_COLORS.length] });
        sfx('pop');
        redraw();
      }, { class: 'btn soft' }),
      button('Solo Mode (1)', () => {
        draft.splice(1);
        sfx('pop');
        redraw();
      }, { class: 'btn soft' }),
    ),
    h('div', { class: 'row' },
      button('Save Circle', () => {
        state.players = draft.map((p, i) => ({ name: p.name.trim() || `Storyteller ${i + 1}`, color: p.color }));
        state.turnIdx = state.turnIdx % state.players.length;
        persist();
        sfx('good');
        d.close();
        render();
      }),
      button('Cancel', () => d.close(), { class: 'btn soft' }),
    ),
  );
}

// ---- UI Shell
const wrap = h('div', { class: 'cf-wrap' });
const header = h('div', { class: 'cf-top' });
const bodySlot = h('div');
main.append(wrap);
wrap.append(header, bodySlot);

let fireStageHost = null;
let circleBarEl = null;
let mainPanelEl = null;
let stageHandle = null;

function ensureFireCard() {
  if (fireStageHost) return;
  fireStageHost = h('div', { class: 'fire-card' });
  const stageBox = h('div', { class: 'fire-stage', onclick: stokeFire, title: 'Tap to stoke the campfire' });
  const badge = h('div', { class: 'fire-badge' });
  const hint = h('div', { class: 'fire-hint' }, 'Tap the fire to send sparks up!');
  stageBox.append(badge, hint);
  circleBarEl = h('div', { class: 'circle-bar' });
  fireStageHost.append(stageBox, circleBarEl);
  stageHandle = stage(stageBox, drawCampfire);
}

function updateFireCardChrome() {
  ensureFireCard();
  const badge = $('.fire-badge', fireStageHost);
  const p = currentPlayer();
  badge.replaceChildren(
    h('span', { class: 'torch-pill' }, `🔥 ${p.name}'s Torch`),
    h('span', { class: 'torch-pill' }, `${state.chapters.length} ${state.chapters.length === 1 ? 'page' : 'pages'}`),
  );

  const chips = state.players.map((pl, idx) => h('button', {
    type: 'button',
    class: `player-chip ${idx === (state.turnIdx % state.players.length) ? 'active' : ''}`,
    onclick: () => {
      state.turnIdx = idx;
      sfx('tap');
      persist();
      updateFireCardChrome();
      renderMainPanel();
    },
  }, h('span', { class: 'player-dot', style: `background:${pl.color}` }), pl.name));

  circleBarEl.replaceChildren(
    h('div', { class: 'players-row' }, ...chips),
    h('div', { class: 'row' },
      button('Edit Circle (1–6)', openPlayerEditor, { class: 'btn soft', style: 'min-height:42px;font-size:.9rem' }),
      state.chapters.length > 0 && button('Finish & Read Book', () => {
        state.tab = 'book';
        state.bookPage = 0;
        sound.win();
        render();
      }, { style: 'min-height:42px;font-size:.9rem' }),
      state.chapters.length > 0 && button('New Tale', async () => {
        if (await sure('Start a fresh campfire story?', 'Your current story will clear unless you saved it to the Shelf first.', 'Start Fresh')) {
          state.chapters = [];
          state.draftText = '';
          state.activeTwist = null;
          state.selectedStickers = [];
          state.title = 'Our Campfire Tale';
          state.turnIdx = 0;
          persist();
          sfx('page');
          render();
        }
      }, { class: 'btn soft', style: 'min-height:42px;font-size:.9rem' }),
    ),
  );
}

function renderMainPanel() {
  if (!mainPanelEl) return;
  const p = currentPlayer();
  const isStart = state.chapters.length === 0;
  const filtered = getFilteredOpeners();
  const opener = filtered[state.openerIdx % filtered.length];

  const turnBanner = h('div', { class: 'turn-banner' },
    h('div',
      h('div', { class: 'turn-who' }, `Pass the Torch → ${p.name}`),
      h('div', { style: 'font-size:.9rem;opacity:.9' }, isStart ? 'Pick a story opener or invent the very first line!' : 'Add the next bit of the story, draw a twist, and stamp stickers!'),
    ),
    state.chapters.length > 0 && sayButton(() => fullStoryText()),
  );

  // Opener picker (especially helpful on page 1, or anytime via toggle)
  const moodBtns = ['All', 'Silly', 'Adventure', 'Magical', 'Cozy'].map((m) => h('button', {
    type: 'button',
    class: 'chip-btn',
    'aria-pressed': String(state.openerMood === m),
    onclick: () => {
      state.openerMood = m;
      state.openerIdx = 0;
      sfx('tap');
      renderMainPanel();
    },
  }, m));

  const openerSection = isStart && h('div', { class: 'opener-box' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('strong', `Story Opener (${filtered.length} choices)`),
      h('div', { class: 'mood-row' }, ...moodBtns),
    ),
    h('p', opener.text),
    h('div', { class: 'row' },
      button('Use This Opener', () => {
        state.draftText = opener.text;
        sfx('good');
        renderMainPanel();
      }, { style: 'min-height:42px;font-size:.92rem' }),
      button('Another Opener 🎲', () => {
        state.openerIdx = (state.openerIdx + 1 + Math.floor(Math.random() * Math.max(1, filtered.length - 1))) % filtered.length;
        sfx('dice');
        renderMainPanel();
      }, { class: 'btn soft', style: 'min-height:42px;font-size:.92rem;background:#efe0c2;color:#2a1939' }),
      sayButton(() => opener.text),
    ),
  );

  // Plot-twist card
  const twistSection = h('div', { style: 'display:grid;gap:8px' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('h3', 'Plot-Twist Deck (60 Cards)'),
      button(state.activeTwist ? 'Draw Another Twist 🃏' : 'Draw a Plot Twist 🃏', drawNextTwist, {
        class: 'btn soft',
        style: 'min-height:42px;font-size:.92rem;background:#442c66;color:#ffe7a8',
      }),
    ),
    state.activeTwist && h('div', { class: 'twist-card flip' },
      h('span', { class: 'twist-tag' }, 'PLOT TWIST!'),
      h('p', state.activeTwist),
      h('div', { class: 'row' },
        button('Drop Into My Turn', () => {
          state.draftText = state.draftText ? `${state.draftText.trim()} ${state.activeTwist}` : state.activeTwist;
          sfx('pop');
          renderMainPanel();
        }, { style: 'min-height:40px;font-size:.9rem' }),
        sayButton(() => state.activeTwist),
      ),
    ),
  );

  // Story textarea + starters
  const ta = h('textarea', {
    class: 'story-input',
    placeholder: isStart ? 'Once upon a campfire night…' : `What happens next, ${p.name}?`,
    value: state.draftText,
    oninput: (e) => { state.draftText = e.target.value; },
  });
  ta.value = state.draftText;

  const starterChips = h('div', { class: 'starter-row' },
    ...STARTERS.map((s) => h('button', {
      type: 'button',
      class: 'chip-btn',
      onclick: () => {
        state.draftText = state.draftText ? `${state.draftText.trim()} ${s} ` : `${s} `;
        sfx('type-key');
        renderMainPanel();
      },
    }, `+ ${s}`)),
  );

  // Character/prop sticker picker (36 stickers)
  const stickerTray = h('div', { class: 'sticker-tray', role: 'group', 'aria-label': 'Story stickers' },
    ...STICKERS.map((st) => {
      const on = state.selectedStickers.includes(st.id);
      return h('button', {
        type: 'button',
        class: 'st-btn',
        'aria-pressed': String(on),
        onclick: () => {
          if (on) state.selectedStickers = state.selectedStickers.filter((id) => id !== st.id);
          else if (state.selectedStickers.length < 4) state.selectedStickers.push(st.id);
          else { toast('Pick up to 4 stickers per page!'); return; }
          sfx('stamp');
          renderMainPanel();
        },
      }, h('span', { class: 'em' }, st.em), h('span', st.label));
    }),
  );

  const actions = h('div', { class: 'row' },
    button(state.players.length > 1 ? 'Add & Pass the Torch 🔥' : 'Add Page to Story 🔥', () => addChapter()),
    state.chapters.length > 0 && button('Save to Shelf', saveToLibrary, { class: 'btn soft' }),
  );

  const recentLog = state.chapters.length > 0 && h('div', { style: 'display:grid;gap:6px' },
    h('h3', 'Story So Far'),
    h('div', { class: 'mini-log' },
      ...state.chapters.map((ch, idx) => {
        const stIcons = (ch.stickers || []).map((id) => STICKERS.find((x) => x.id === id)?.em || '').join(' ');
        return h('div', { class: 'mini-turn', style: `--c:${ch.color}` },
          h('small', `Page ${idx + 1} · ${ch.author} ${stIcons}`),
          h('p', ch.text),
        );
      }),
    ),
  );

  mainPanelEl.replaceChildren(
    ...[
      turnBanner,
      openerSection,
      twistSection,
      h('div', { style: 'display:grid;gap:6px' },
        h('label', { class: 'field' }, `${p.name}'s Page`, ta),
        starterChips,
      ),
      h('div', { style: 'display:grid;gap:6px' },
        h('strong', { style: 'color:#ffe2a6' }, `Stamp Character & Prop Stickers (${state.selectedStickers.length}/4)`),
        stickerTray,
      ),
      actions,
      recentLog,
    ].filter(Boolean),
  );
}

function renderStorybook() {
  const titleInput = h('input', {
    class: 'book-title-input',
    value: state.title,
    maxlength: 48,
    'aria-label': 'Storybook title',
    oninput: (e) => { state.title = e.target.value; persist(); },
  });

  if (!state.chapters.length) {
    return h('div', { class: 'book-shell' },
      h('h2', 'Your Storybook is Waiting!'),
      h('p', 'Head back to the Campfire Circle to pick an opener and pass the torch.'),
      button('Go to Campfire Circle 🔥', () => { state.tab = 'circle'; render(); }),
    );
  }

  state.bookPage = Math.max(0, Math.min(state.chapters.length - 1, state.bookPage));
  const ch = state.chapters[state.bookPage];
  const stickers = (ch.stickers || []).map((id) => STICKERS.find((s) => s.id === id)).filter(Boolean);

  return h('div', { class: 'book-shell' },
    h('div', { class: 'book-head' },
      titleInput,
      h('div', { class: 'row' },
        sayButton(() => fullStoryText()),
        button('Read Whole Story', () => {
          const btn = sayButton(() => fullStoryText());
          if (btn) btn.click();
          else toast('Read-aloud voice is not available on this device.');
        }, { class: 'btn soft' }),
        button('Save to Shelf', saveToLibrary),
      ),
    ),
    h('div', { class: 'book-page' },
      h('div', { class: 'row', style: 'justify-content:space-between' },
        h('span', { style: `background:${ch.color};color:#1b1128;padding:4px 12px;border-radius:99px;font-weight:700;font-size:.9rem` },
          `Page ${state.bookPage + 1} of ${state.chapters.length} · By ${ch.author}`,
        ),
        sayButton(() => `Page ${state.bookPage + 1}, by ${ch.author}. ${ch.text}`),
      ),
      stickers.length > 0 && h('div', { class: 'page-stickers' },
        ...stickers.map((st) => h('span', { class: 'sticker-pill' }, st.em, ' ', st.label)),
      ),
      ch.twist && h('div', { class: 'book-twist' }, `🃏 Twist Card: ${ch.twist}`),
      h('p', { class: 'book-text' }, ch.text),
    ),
    h('div', { class: 'book-nav' },
      button('← Previous Page', () => {
        state.bookPage = Math.max(0, state.bookPage - 1);
        sfx('page');
        render();
      }, { class: 'btn soft', disabled: state.bookPage === 0 }),
      button('+ Add Another Turn', () => { state.tab = 'circle'; render(); }, { class: 'btn soft' }),
      button('Next Page →', () => {
        state.bookPage = Math.min(state.chapters.length - 1, state.bookPage + 1);
        sfx('page');
        render();
      }, { class: 'btn soft', disabled: state.bookPage >= state.chapters.length - 1 }),
    ),
  );
}

function renderLibrary() {
  if (!state.library.length) {
    return h('div', { class: 'panel' },
      h('h2', 'Campfire Story Shelf'),
      h('p', 'Stories you save appear right here so your family can read them aloud anytime!'),
      button('Start Telling a Story 🔥', () => { state.tab = 'circle'; render(); }),
    );
  }
  return h('div', { class: 'panel' },
    h('h2', `Saved Campfire Stories (${state.library.length})`),
    h('div', { class: 'lib-grid' },
      ...state.library.map((item, idx) => h('div', { class: 'lib-card' },
        h('div',
          h('h3', item.title),
          h('p', `${item.chapters.length} pages · ${item.savedAt}`),
          h('p', { style: 'margin-top:6px;font-style:italic' }, `"${(item.chapters[0]?.text || '').slice(0, 88)}…"`),
        ),
        h('div', { class: 'row' },
          button('Read Book', () => {
            state.title = item.title;
            state.chapters = item.chapters.map((c) => ({ ...c, stickers: [...(c.stickers || [])] }));
            state.bookPage = 0;
            state.tab = 'book';
            sfx('page');
            render();
          }, { style: 'min-height:40px;font-size:.9rem' }),
          sayButton(() => fullStoryText(item.chapters, item.title)),
          button('Delete', async () => {
            if (await sure('Remove this story?', `Delete "${item.title}" from the shelf?`, 'Delete')) {
              state.library.splice(idx, 1);
              persist();
              sfx('close');
              render();
            }
          }, { class: 'btn soft', style: 'min-height:40px;font-size:.86rem' }),
        ),
      )),
    ),
  );
}

function render() {
  header.replaceChildren(
    h('h1', 'Pass-the-Torch Stories'),
    h('div', { class: 'cf-tabs' },
      button('🔥 Campfire Circle', () => { state.tab = 'circle'; render(); }, { 'aria-pressed': String(state.tab === 'circle') }),
      button(`📖 Storybook (${state.chapters.length})`, () => { state.tab = 'book'; render(); }, { 'aria-pressed': String(state.tab === 'book') }),
      button(`📚 Shelf (${state.library.length})`, () => { state.tab = 'library'; render(); }, { 'aria-pressed': String(state.tab === 'library') }),
    ),
  );

  if (state.tab === 'circle') {
    ensureFireCard();
    updateFireCardChrome();
    mainPanelEl = h('div', { class: 'panel' });
    renderMainPanel();
    bodySlot.replaceChildren(h('div', { class: 'cf-grid' }, fireStageHost, mainPanelEl));
    if (stageHandle) stageHandle.running = true;
  } else if (state.tab === 'book') {
    if (stageHandle) stageHandle.running = false;
    bodySlot.replaceChildren(renderStorybook());
  } else {
    if (stageHandle) stageHandle.running = false;
    bodySlot.replaceChildren(renderLibrary());
  }
}

render();
