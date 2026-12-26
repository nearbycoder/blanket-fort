import { h, $, ready, save, button, sayButton, sound, toast, modal, sure, party, shuffle, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { CATEGORIES, PROMPTS } from './prompts.js';

await ready;
const main = $('#main');

const saved = await save.get('silly_hat_v1', null);

const MODES = [
  { id: 'charades', icon: '🎭', name: 'Act It Out', desc: 'No words — act with silly moves!' },
  { id: 'draw', icon: '🖍️', name: 'Draw It Quick', desc: 'Sketch it on the mini canvas!' },
  { id: 'q20', icon: '❓', name: '20 Questions', desc: 'Answer Yes, No, or Warm!' },
];

const CRAYONS = ['#1f1336', '#dc3f38', '#f39c12', '#239c6f', '#2e86de', '#8e44b5'];

const state = {
  phase: 'setup', // 'setup' | 'cover' | 'play' | 'summary'
  mode: saved?.mode ?? 'charades',
  useTimer: saved?.useTimer ?? true,
  selectedCats: new Set(saved?.selectedCats?.length ? saved.selectedCats : CATEGORIES.map((c) => c.id)),
  teams: saved?.teams?.length ? saved.teams : [
    { name: 'Team Star', score: 0, icon: '⭐' },
    { name: 'Team Rocket', score: 0, icon: '🚀' },
  ],
  turnIdx: 0,
  deck: [],
  current: null,
  roundPoints: 0,
  timeLeft: 60,
  timerRunning: false,
  hidePromptForDraw: false,
  qUsed: 0,
  lastReply: '',
  brushColor: CRAYONS[0],
  brushSize: 6,
};

let timerId = null;
let strokes = [];
let drawCanvasEl = null;

const persist = () => save.set('silly_hat_v1', {
  mode: state.mode,
  useTimer: state.useTimer,
  selectedCats: [...state.selectedCats],
  teams: state.teams,
});

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  state.timerRunning = false;
}

function buildPool() {
  const pool = PROMPTS.filter((p) => state.selectedCats.has(p.cat));
  return shuffle(pool.length ? pool : PROMPTS);
}

function drawNextCard() {
  if (!state.deck.length) state.deck = buildPool();
  state.current = state.deck.pop();
  state.qUsed = 0;
  state.lastReply = '';
  state.hidePromptForDraw = false;
  strokes = [];
}

function startTurn() {
  stopTimer();
  state.roundPoints = 0;
  state.timeLeft = 60;
  drawNextCard();
  state.phase = 'cover';
  sfx('shuffle');
  render();
}

function revealCard() {
  state.phase = 'play';
  sfx('flip-card');
  if (state.useTimer && state.mode !== 'q20') {
    state.timerRunning = true;
    startCountdown();
  }
  render();
}

function startCountdown() {
  stopTimer();
  state.timerRunning = true;
  timerId = setInterval(() => {
    if (state.phase !== 'play') {
      stopTimer();
      return;
    }
    state.timeLeft = Math.max(0, state.timeLeft - 1);
    if (state.timeLeft > 0 && state.timeLeft <= 5) sfx('tick');
    updateTimerDom();
    if (state.timeLeft <= 0) {
      stopTimer();
      sfx('bell-bike');
      toast('Time is up! Lovely round!');
      state.phase = 'summary';
      render();
    }
  }, 1000);
}

function updateTimerDom() {
  const num = $('#timer-num');
  if (num) num.textContent = state.useTimer ? `${state.timeLeft}s` : 'Relaxed Mode';
  const bubs = document.querySelectorAll('.bub');
  const lit = Math.ceil((state.timeLeft / 60) * 12);
  bubs.forEach((b, i) => {
    b.classList.toggle('popped', i >= lit);
    b.classList.toggle('warn', state.timeLeft <= 12);
  });
}

function scoreHit() {
  const team = state.teams[state.turnIdx % state.teams.length];
  team.score += 1;
  state.roundPoints += 1;
  persist();
  sfx('applause', { vol: 0.85 });
  sfx('star', { vol: 0.75 });
  if (!calm) party(innerWidth / 2, innerHeight * 0.35, 55);
  toast(`Hooray! +1 point for ${team.name}!`);
  if (state.mode === 'q20') {
    state.phase = 'summary';
    render();
  } else {
    drawNextCard();
    render();
  }
}

function nextTeamTurn() {
  stopTimer();
  state.turnIdx = (state.turnIdx + 1) % state.teams.length;
  startTurn();
}

function openTeamsModal() {
  const icons = ['⭐', '🚀', '🦄', '🦊'];
  const draft = state.teams.map((t) => ({ ...t }));
  const box = h('div', { style: 'display:grid;gap:8px;margin-bottom:12px' });
  const redraw = () => {
    box.replaceChildren(...draft.map((t, i) => h('div', { style: 'display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:8px;align-items:center' },
      h('span', { style: 'font-size:1.5rem;text-align:center' }, t.icon),
      h('input', { value: t.name, maxlength: 20, oninput: (e) => { t.name = e.target.value; } }),
      draft.length > 1 && button('✕', () => { draft.splice(i, 1); redraw(); }, { class: 'btn soft', style: 'min-height:42px;padding:0 12px' }),
    )));
  };
  redraw();

  const d = modal(
    'Teams (1–4)',
    h('p', 'Play with 2 to 4 teams, or 1 big family team playing together!'),
    box,
    h('div', { class: 'row', style: 'margin-bottom:12px' },
      button('+ Add Team', () => {
        if (draft.length >= 4) { toast('Up to 4 teams can play!'); return; }
        draft.push({ name: `Team ${draft.length + 1}`, score: 0, icon: icons[draft.length % icons.length] });
        sfx('pop');
        redraw();
      }, { class: 'btn soft' }),
      button('Reset Scores', () => {
        draft.forEach((t) => { t.score = 0; });
        toast('Scores reset to 0!');
      }, { class: 'btn soft' }),
    ),
    h('div', { class: 'row' },
      button('Save Teams', () => {
        state.teams = draft.map((t, i) => ({ ...t, name: t.name.trim() || `Team ${i + 1}` }));
        state.turnIdx = state.turnIdx % state.teams.length;
        persist();
        sfx('good');
        d.close();
        render();
      }),
      button('Cancel', () => d.close(), { class: 'btn soft' }),
    ),
  );
}

// ---- Mini Drawing Canvas for Draw It Quick
function attachDrawingCanvas(canvas) {
  drawCanvasEl = canvas;
  const ctx = canvas.getContext('2d');
  const fit = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.max(10, Math.round(r.width * dpr));
    canvas.height = Math.max(10, Math.round(r.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawStrokes();
  };
  const redrawStrokes = () => {
    const r = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, r.width, r.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const s of strokes) {
      if (s.pts.length < 1) continue;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.size;
      ctx.beginPath();
      ctx.moveTo(s.pts[0][0], s.pts[0][1]);
      for (let i = 1; i < s.pts.length; i++) ctx.lineTo(s.pts[i][0], s.pts[i][1]);
      if (s.pts.length === 1) ctx.lineTo(s.pts[0][0] + 0.1, s.pts[0][1]);
      ctx.stroke();
    }
  };
  canvas._redraw = redrawStrokes;
  requestAnimationFrame(fit);

  let active = null;
  const pos = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    active = { color: state.brushColor, size: state.brushSize, pts: [pos(e)] };
    strokes.push(active);
    redrawStrokes();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!active) return;
    active.pts.push(pos(e));
    redrawStrokes();
  });
  const end = () => { active = null; };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
}

// ---- Layout
const wrap = h('div', { class: 'sh-wrap' });
const topBar = h('div', { class: 'sh-top' });
const scoreEl = h('div', { class: 'scoreboard' });
const stageSlot = h('div');
main.append(wrap);
wrap.append(topBar, scoreEl, stageSlot);

function renderSetup() {
  const activeCount = PROMPTS.filter((p) => state.selectedCats.has(p.cat)).length;
  return h('div', { class: 'panel' },
    h('h2', { style: 'margin:0;color:#ffe074' }, '1. Pick How to Play'),
    h('div', { class: 'mode-grid' },
      ...MODES.map((m) => h('button', {
        type: 'button',
        class: 'mode-btn',
        'aria-pressed': String(state.mode === m.id),
        onclick: () => { state.mode = m.id; sfx('pop'); persist(); render(); },
      }, h('span', { class: 'ico' }, m.icon), h('span', m.name), h('small', m.desc))),
    ),
    h('div', { style: 'display:grid;gap:8px' },
      h('div', { class: 'row', style: 'justify-content:space-between' },
        h('h2', { style: 'margin:0;color:#ffe074' }, `2. Fill the Silly Hat (${activeCount} Prompts)`),
        button('Select All 6', () => {
          state.selectedCats = new Set(CATEGORIES.map((c) => c.id));
          sfx('sparkle', { vol: 0.6 });
          persist();
          render();
        }, { class: 'btn soft', style: 'min-height:38px;font-size:.88rem' }),
      ),
      h('div', { class: 'cat-row' },
        ...CATEGORIES.map((c) => {
          const on = state.selectedCats.has(c.id);
          return h('button', {
            type: 'button',
            class: 'cat-btn',
            'aria-pressed': String(on),
            onclick: () => {
              if (on && state.selectedCats.size === 1) { toast('Keep at least one category in the hat!'); return; }
              if (on) state.selectedCats.delete(c.id); else state.selectedCats.add(c.id);
              sfx('tap');
              persist();
              render();
            },
          }, `${c.icon} ${c.name}`);
        }),
      ),
    ),
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('label', { class: 'check' },
        h('input', {
          type: 'checkbox',
          checked: state.useTimer,
          onchange: (e) => { state.useTimer = e.target.checked; persist(); },
        }),
        'Friendly 60-Second Bubble Timer (uncheck for Relaxed No-Timer mode!)',
      ),
    ),
    h('div', { class: 'row', style: 'justify-content:center;padding-top:4px' },
      button('🎩 Pull From the Silly Hat!', () => {
        state.deck = buildPool();
        startTurn();
      }, { class: 'btn big', style: 'background:#ef5b5b' }),
    ),
  );
}

function renderCover() {
  const team = state.teams[state.turnIdx % state.teams.length];
  const modeInfo = MODES.find((m) => m.id === state.mode);
  return h('div', { class: 'hat-cover' },
    h('div', { style: 'font-size:3.2rem;line-height:1' }, '🎩✨'),
    h('h2', { style: 'margin:0;color:#ffe074;font-size:clamp(1.6rem,4vw,2.3rem)' }, `Pass the Device to ${team.icon} ${team.name}!`),
    h('p', { style: 'margin:0;font-size:1.08rem' },
      state.mode === 'charades' ? 'Everyone else, look away! Tap below to peek at your secret acting card.'
      : state.mode === 'draw' ? 'Artist, get your drawing finger ready! Tap below to see what to draw.'
      : 'Secret-keeper, tap below to peek at the secret word for 20 Questions!',
    ),
    h('span', { class: 'cat-badge' }, `${modeInfo.icon} ${modeInfo.name} · ${state.useTimer && state.mode !== 'q20' ? '60s Bubble Timer' : 'Relaxed No-Timer'}`),
    button('👀 Peek at Secret Card!', revealCard, { class: 'btn big', style: 'background:#ffd046;color:#24113d;margin-top:6px' }),
  );
}

function renderPlay() {
  const team = state.teams[state.turnIdx % state.teams.length];
  const card = state.current;
  const cat = CATEGORIES.find((c) => c.id === card.cat);

  // Bubble timer
  const showTimer = state.mode !== 'q20';
  const lit = Math.ceil((state.timeLeft / 60) * 12);
  const timerUi = showTimer && h('div', { class: 'bubble-timer' },
    h('div', { class: 'row', style: 'justify-content:center;gap:12px' },
      h('span', { id: 'timer-num', class: 'timer-num' }, state.useTimer ? `${state.timeLeft}s` : '🫧 Relaxed No-Timer'),
      state.useTimer && button(state.timerRunning ? 'Pause ⏸' : 'Resume ▶', () => {
        if (state.timerRunning) stopTimer(); else startCountdown();
        render();
      }, { class: 'btn soft', style: 'min-height:38px;padding:.2em .8em;font-size:.88rem' }),
    ),
    state.useTimer && h('div', { class: 'bubbles', 'aria-hidden': 'true' },
      ...Array.from({ length: 12 }, (_, i) => h('span', {
        class: `bub ${i >= lit ? 'popped' : ''} ${state.timeLeft <= 12 ? 'warn' : ''}`,
      })),
    ),
  );

  // Draw canvas for Draw It Quick
  let drawArea = null;
  if (state.mode === 'draw') {
    const cv = h('canvas', { class: 'draw-canvas' });
    attachDrawingCanvas(cv);
    drawArea = h('div', { class: 'draw-box' },
      cv,
      h('div', { class: 'draw-tools' },
        ...CRAYONS.map((col) => h('button', {
          type: 'button',
          class: 'swatch',
          style: `background:${col}`,
          'aria-label': `Colour ${col}`,
          'aria-pressed': String(state.brushColor === col),
          onclick: () => { state.brushColor = col; sfx('tap'); render(); },
        })),
        button('Thin', () => { state.brushSize = 4; render(); }, { class: 'btn soft', 'aria-pressed': String(state.brushSize === 4), style: 'min-height:38px;padding:.2em .7em;font-size:.86rem' }),
        button('Bold', () => { state.brushSize = 10; render(); }, { class: 'btn soft', 'aria-pressed': String(state.brushSize === 10), style: 'min-height:38px;padding:.2em .7em;font-size:.86rem' }),
        button('Undo', () => { strokes.pop(); drawCanvasEl?._redraw?.(); sfx('undo'); }, { class: 'btn soft', style: 'min-height:38px;padding:.2em .7em;font-size:.86rem' }),
        button('Clear', () => { strokes = []; drawCanvasEl?._redraw?.(); sfx('whoosh', { vol: 0.4 }); }, { class: 'btn soft', style: 'min-height:38px;padding:.2em .7em;font-size:.86rem' }),
        button(state.hidePromptForDraw ? 'Show Word 👀' : 'Hide Word 🙈', () => {
          state.hidePromptForDraw = !state.hidePromptForDraw;
          sfx('tap');
          render();
        }, { class: 'btn soft', style: 'min-height:38px;padding:.2em .8em;font-size:.86rem' }),
      ),
    );
  }

  // 20 Questions UI
  let q20Area = null;
  if (state.mode === 'q20') {
    const left = Math.max(0, 20 - state.qUsed);
    const askReply = (label, soundName) => {
      if (state.qUsed < 20) state.qUsed++;
      state.lastReply = label;
      sfx(soundName);
      render();
    };
    q20Area = h('div', { style: 'display:grid;gap:10px;justify-items:center;width:100%' },
      h('div', { class: 'prompt-hint' },
        left > 0 ? `Questions Left: ${left} of 20${state.lastReply ? ` · Last answer: ${state.lastReply}` : ''}` : 'All 20 questions asked — time for a final guess!',
      ),
      h('div', { class: 'q20-dots' },
        ...Array.from({ length: 20 }, (_, i) => h('div', { class: `qdot ${i < state.qUsed ? 'used' : ''}` }, String(i + 1))),
      ),
      h('div', { class: 'q-replies' },
        button('Yes! ✅', () => askReply('YES!', 'good'), { style: 'min-height:44px;background:#239c6f;color:#fff' }),
        button('No ❌', () => askReply('NO', 'boing'), { style: 'min-height:44px;background:#dc3f38;color:#fff' }),
        button('Maybe 🤔', () => askReply('MAYBE', 'pop'), { style: 'min-height:44px;background:#f3ae22;color:#24113d' }),
        button('Getting Warm! 🔥', () => askReply('GETTING WARM!', 'sparkle'), { style: 'min-height:44px;background:#8e44b5;color:#fff' }),
      ),
    );
  }

  const promptVisible = !(state.mode === 'draw' && state.hidePromptForDraw);

  return h('div', { class: 'stage-card' },
    h('div', { class: 'row', style: 'justify-content:space-between;width:100%' },
      h('span', { class: 'cat-badge' }, `${team.icon} ${team.name} · ${cat?.icon || '🎩'} ${cat?.name || ''}`),
      promptVisible && sayButton(() => card.text),
    ),
    timerUi,
    promptVisible
      ? h('h2', { class: 'prompt-big' }, card.text)
      : h('div', { class: 'prompt-hint' }, '🙈 Secret word hidden while everyone watches your drawing!'),
    state.mode === 'charades' && h('div', { class: 'prompt-hint' }, 'Tip: Use big silly faces, gestures, and zero talking!'),
    drawArea,
    q20Area,
    h('div', { class: 'big-actions' },
      button('🎉 Got It! (+1 Point)', scoreHit, { class: 'btn btn-got' }),
      button('🎩 Skip / New Card', () => {
        drawNextCard();
        sfx('shuffle');
        render();
      }, { class: 'btn btn-skip' }),
      button('End Turn', () => {
        stopTimer();
        state.phase = 'summary';
        sfx('close');
        render();
      }, { class: 'btn soft' }),
    ),
  );
}

function renderSummary() {
  const team = state.teams[state.turnIdx % state.teams.length];
  const nextTeam = state.teams[(state.turnIdx + 1) % state.teams.length];
  const leader = [...state.teams].sort((a, b) => b.score - a.score)[0];

  return h('div', { class: 'stage-card' },
    h('div', { style: 'font-size:3rem;line-height:1' }, '👏🌟🎩'),
    h('h2', { style: 'margin:0;color:#24113d' }, `Bravo, ${team.icon} ${team.name}!`),
    h('p', { style: 'font-size:1.18rem;font-weight:700;margin:0' },
      state.roundPoints > 0
        ? `You guessed ${state.roundPoints} ${state.roundPoints === 1 ? 'card' : 'cards'} this round! (Total: ${team.score})`
        : `Great acting! Last card was: "${state.current?.text || ''}"`,
    ),
    h('div', { class: 'row', style: 'justify-content:center;margin-top:6px' },
      button(`Next Turn → ${nextTeam.icon} ${nextTeam.name}`, nextTeamTurn, { class: 'btn big', style: 'background:#8e44b5;font-size:1.2rem;min-height:56px' }),
      button('🏆 Finish & Crown Winner', () => {
        sound.win();
        modal(
          'Hats Off to Everyone! 🏆',
          h('p', `${leader.icon} ${leader.name} leads with ${leader.score} points!`),
          h('ol', { style: 'padding-left:1.4em;font-weight:700' },
            ...[...state.teams].sort((a, b) => b.score - a.score).map((t) => h('li', `${t.icon} ${t.name}: ${t.score} pts`)),
          ),
          button('Play Again!', () => { state.phase = 'setup'; render(); }),
        );
      }, { class: 'btn soft' }),
      button('Change Mode / Categories', () => { state.phase = 'setup'; render(); }, { class: 'btn soft' }),
    ),
  );
}

function render() {
  topBar.replaceChildren(
    h('h1', 'The Silly Hat'),
    h('div', { class: 'row' },
      button('Teams (1–4)', openTeamsModal, { class: 'btn soft', style: 'min-height:42px;font-size:.92rem;background:#3e2068;color:#fff' }),
      state.phase !== 'setup' && button('Game Setup', () => { stopTimer(); state.phase = 'setup'; render(); }, { class: 'btn soft', style: 'min-height:42px;font-size:.92rem;background:#3e2068;color:#fff' }),
    ),
  );

  scoreEl.replaceChildren(
    ...state.teams.map((t, i) => h('div', { class: `team-card ${i === (state.turnIdx % state.teams.length) && state.phase !== 'setup' ? 'turn' : ''}` },
      h('span', { class: 'team-name' }, `${t.icon} ${t.name}`),
      h('span', { class: 'team-pts' }, String(t.score)),
    )),
  );

  if (state.phase === 'setup') stageSlot.replaceChildren(renderSetup());
  else if (state.phase === 'cover') stageSlot.replaceChildren(renderCover());
  else if (state.phase === 'play') stageSlot.replaceChildren(renderPlay());
  else stageSlot.replaceChildren(renderSummary());
}

addEventListener('pagehide', stopTimer);
render();
