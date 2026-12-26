import { h, $, ready, save, keep, open, button, sayButton, toast, modal, sure, party, shuffle, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { CATEGORIES, POOLS } from './questions.js';

await ready;
const main = $('#main');

const TEAM_COLORS = ['#e63946', '#2a9d8f', '#4ea8de', '#9b5de5'];
const TEAM_ICONS = ['🦊', '🦁', '🐼', '🐸', '🦄', '🐙', '🐝', '🚀'];
const TOTAL_ROUNDS = 7; // 6 normal rounds + Round 7 Bonus Double-Points Finale!

const saved = await save.get('family_quiz_v1', null);

// Declare all mutable state and timers before functions
let wheelAngle = 0;
let wheelVel = 0;
let wheelSpinning = false;
let lastWedge = -1;
let wheelAnimId = null;
let wheelCanvas = null;

const state = {
  phase: 'play', // 'play' | 'trophy'
  teams: saved?.teams?.length >= 2 ? saved.teams : [
    { name: 'Team Foxes', icon: '🦊', color: TEAM_COLORS[0], score: 0 },
    { name: 'Team Otters', icon: '🐼', color: TEAM_COLORS[1], score: 0 },
  ],
  round: 1,
  usedIdx: { riddle: [], truefalse: [], animal: [], house: [], rhyme: [], picture: [] },
  activeCat: null,
  question: null,
  choices: [],
  cluesShown: 1,
  buzzedIdx: null,
  lockedTeams: [],
  revealed: false,
  pickedChoice: null,
  showHint: false,
  trophyTitle: '',
  trophyDataUrl: '',
};

const persist = () => save.set('family_quiz_v1', {
  teams: state.teams.map((t) => ({ name: t.name, icon: t.icon, color: t.color, score: t.score })),
});

const isFinale = () => state.round === TOTAL_ROUNDS;
const roundPoints = () => (isFinale() ? 200 : 100);

function drawWheel(ctx, size) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.44;
  const n = CATEGORIES.length;
  const slice = (Math.PI * 2) / n;

  ctx.clearRect(0, 0, size, size);

  // Outer studio rim with marquee bulbs
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r + 13, 0, Math.PI * 2);
  ctx.fillStyle = '#381b68';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#ffcb47';
  ctx.stroke();

  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + wheelAngle * 0.25;
    const bx = cx + Math.cos(a) * (r + 7);
    const by = cy + Math.sin(a) * (r + 7);
    ctx.fillStyle = i % 2 === 0 ? '#fff3a8' : '#ff9f43';
    ctx.beginPath();
    ctx.arc(bx, by, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Wedges
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(wheelAngle);
  for (let i = 0; i < n; i++) {
    const cat = CATEGORIES[i];
    const start = i * slice;
    const end = start + slice;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r, start, end);
    ctx.closePath();
    ctx.fillStyle = cat.color;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#fff7df';
    ctx.stroke();

    // Label + Icon
    ctx.save();
    ctx.rotate(start + slice / 2);
    ctx.fillStyle = '#fff';
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cat.icon, r * 0.72, 0);

    ctx.font = '700 11px Andika, sans-serif';
    ctx.fillStyle = '#fffef8';
    const shortName = cat.name.split(' ')[0];
    ctx.fillText(shortName, r * 0.44, 0);
    ctx.restore();
  }

  // Center hub
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fillStyle = '#fff7df';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#23144a';
  ctx.stroke();
  ctx.fillStyle = '#23144a';
  ctx.font = '700 12px Andika, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(isFinale() ? '2x!' : 'SPIN', 0, 1);
  ctx.restore();

  // Top pointer flapper
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, cy - r + 10);
  ctx.lineTo(cx - 11, cy - r - 14);
  ctx.lineTo(cx + 11, cy - r - 14);
  ctx.closePath();
  ctx.fillStyle = '#ffe066';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#23144a';
  ctx.stroke();
  ctx.restore();
}

function getWedgeAtTop(angle) {
  const n = CATEGORIES.length;
  const slice = (Math.PI * 2) / n;
  // Pointer is at -Math.PI/2 (top)
  let rel = (-Math.PI / 2 - angle) % (Math.PI * 2);
  if (rel < 0) rel += Math.PI * 2;
  return Math.floor(rel / slice) % n;
}

function pickQuestionForCategory(catId) {
  const pool = POOLS[catId];
  let used = state.usedIdx[catId];
  if (used.length >= pool.length) {
    used = [];
    state.usedIdx[catId] = used;
  }
  const avail = [];
  for (let i = 0; i < pool.length; i++) {
    if (!used.includes(i)) avail.push(i);
  }
  const idx = avail[Math.floor(Math.random() * avail.length)];
  used.push(idx);
  const item = pool[idx];

  state.activeCat = CATEGORIES.find((c) => c.id === catId);
  state.question = item;
  state.choices = catId === 'truefalse' ? ['True', 'False'] : shuffle(item.choices || []);
  state.cluesShown = 1;
  state.buzzedIdx = null;
  state.lockedTeams = [];
  state.revealed = false;
  state.pickedChoice = null;
  state.showHint = false;
}

function spinWheel() {
  if (wheelSpinning) return;
  if (state.phase !== 'play') return;
  wheelSpinning = true;
  state.buzzedIdx = null;
  state.lockedTeams = [];
  state.revealed = false;
  state.pickedChoice = null;
  sfx('drum-roll', { vol: 0.7 });

  if (calm) {
    const pickIdx = Math.floor(Math.random() * CATEGORIES.length);
    const slice = (Math.PI * 2) / CATEGORIES.length;
    wheelAngle = -Math.PI / 2 - (pickIdx + 0.5) * slice;
    wheelSpinning = false;
    pickQuestionForCategory(CATEGORIES[pickIdx].id);
    sfx('flip-card');
    render();
    return;
  }

  wheelVel = 14 + Math.random() * 9;
  lastWedge = getWedgeAtTop(wheelAngle);
  let lastT = performance.now();

  const step = (now) => {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    wheelAngle += wheelVel * dt;
    wheelVel *= Math.pow(0.24, dt);

    const wIdx = getWedgeAtTop(wheelAngle);
    if (wIdx !== lastWedge) {
      lastWedge = wIdx;
      sfx('tick', { vol: 0.55 });
    }
    paintWheelNow();

    if (wheelVel > 0.18) {
      wheelAnimId = requestAnimationFrame(step);
    } else {
      wheelSpinning = false;
      wheelVel = 0;
      const landed = CATEGORIES[getWedgeAtTop(wheelAngle)];
      pickQuestionForCategory(landed.id);
      sfx('flip-card');
      toast(`${landed.icon} ${landed.name}!`);
      render();
    }
  };
  wheelAnimId = requestAnimationFrame(step);
}

function paintWheelNow() {
  if (!wheelCanvas) return;
  const r = wheelCanvas.getBoundingClientRect();
  const size = Math.max(200, Math.round(r.width || 280));
  const dpr = Math.min(2, devicePixelRatio || 1);
  if (wheelCanvas.width !== Math.round(size * dpr)) {
    wheelCanvas.width = Math.round(size * dpr);
    wheelCanvas.height = Math.round(size * dpr);
  }
  const ctx = wheelCanvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawWheel(ctx, size);
}

function buzzIn(teamIdx) {
  if (!state.question || state.revealed || wheelSpinning) return;
  if (state.buzzedIdx !== null) return;
  if (state.lockedTeams.includes(teamIdx)) return;
  state.buzzedIdx = teamIdx;
  sfx('bell-bike', { vol: 0.9, rate: 0.9 + teamIdx * 0.1 });
  toast(`${state.teams[teamIdx].icon} ${state.teams[teamIdx].name} buzzed in!`);
  render();
}

function judgeAnswer(isRight, picked = null) {
  if (state.buzzedIdx === null || state.revealed) return;
  const team = state.teams[state.buzzedIdx];
  if (picked !== null) state.pickedChoice = picked;

  if (isRight) {
    const pts = roundPoints();
    team.score += pts;
    state.revealed = true;
    persist();
    sfx('applause', { vol: 0.85 });
    sfx('star', { vol: 0.8 });
    if (!calm) party(innerWidth / 2, innerHeight * 0.35, isFinale() ? 100 : 55);
    toast(`Bravo ${team.name}! +${pts} points!`);
  } else {
    sfx('lose-gently', { vol: 0.75 });
    state.lockedTeams.push(state.buzzedIdx);
    state.buzzedIdx = null;
    if (state.lockedTeams.length >= state.teams.length) {
      state.revealed = true;
      toast('Good try everyone! Here is the answer!');
    } else {
      toast('Not quite—another team can buzz in!');
    }
  }
  render();
}

function chooseOption(opt) {
  if (!state.question || state.revealed) return;
  if (state.buzzedIdx === null) {
    toast('Press a team buzzer first to answer!');
    sfx('pop');
    return;
  }
  const correct = opt === state.question.a;
  judgeAnswer(correct, opt);
}

function nextRound() {
  if (state.round >= TOTAL_ROUNDS) {
    finishShow();
    return;
  }
  state.round += 1;
  state.question = null;
  state.activeCat = null;
  state.buzzedIdx = null;
  state.lockedTeams = [];
  state.revealed = false;
  state.pickedChoice = null;
  sfx(isFinale() ? 'magic' : 'shuffle');
  if (isFinale()) toast('DOUBLE POINTS FINALE! Spin for 200 points!');
  render();
}

function finishShow() {
  state.phase = 'trophy';
  const sorted = [...state.teams].sort((a, b) => b.score - a.score);
  const topScore = sorted[0]?.score ?? 0;
  const winners = sorted.filter((t) => t.score === topScore);
  state.trophyTitle = winners.length > 1
    ? `Tie Champs: ${winners.map((w) => w.name).join(' & ')}`
    : `${winners[0].name} Trivia Trophy`;
  state.trophyDataUrl = renderTrophyPoster(sorted, winners);
  sfx('win');
  if (!calm) party(innerWidth / 2, innerHeight * 0.3, 120);
  render();
}

function renderTrophyPoster(sorted, winners) {
  const cv = document.createElement('canvas');
  cv.width = 760;
  cv.height = 540;
  const c = cv.getContext('2d');

  // Rich royal background
  const g = c.createLinearGradient(0, 0, 0, 540);
  g.addColorStop(0, '#2a1554');
  g.addColorStop(1, '#150a2e');
  c.fillStyle = g;
  c.fillRect(0, 0, 760, 540);

  // Gold double border
  c.strokeStyle = '#ffd24c';
  c.lineWidth = 8;
  c.strokeRect(18, 18, 724, 504);
  c.strokeStyle = '#ff9f43';
  c.lineWidth = 2;
  c.setLineDash([10, 8]);
  c.strokeRect(30, 30, 700, 480);
  c.setLineDash([]);

  // Confetti stars
  const starPts = [[80, 90], [680, 90], [115, 220], [645, 210], [95, 430], [665, 420], [210, 76], [550, 76]];
  c.fillStyle = '#ffe066';
  for (const [sx, sy] of starPts) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = i * 0.6283;
      const rad = i % 2 ? 6 : 14;
      c.lineTo(sx + Math.sin(a) * rad, sy - Math.cos(a) * rad);
    }
    c.closePath();
    c.fill();
  }

  // Golden Trophy Cup
  c.save();
  c.translate(380, 155);
  c.strokeStyle = '#f39c12';
  c.lineWidth = 10;
  c.beginPath();
  c.moveTo(-48, -42);
  c.bezierCurveTo(-84, -42, -84, 12, -40, 18);
  c.moveTo(48, -42);
  c.bezierCurveTo(84, -42, 84, 12, 40, 18);
  c.stroke();

  const cupG = c.createLinearGradient(-50, -56, 50, 40);
  cupG.addColorStop(0, '#fff3a8');
  cupG.addColorStop(0.5, '#ffd24c');
  cupG.addColorStop(1, '#d98a12');
  c.fillStyle = cupG;
  c.beginPath();
  c.moveTo(-50, -56);
  c.lineTo(50, -56);
  c.lineTo(42, 10);
  c.quadraticCurveTo(0, 46, -42, 10);
  c.closePath();
  c.fill();

  c.fillStyle = '#e09619';
  c.fillRect(-12, 28, 24, 34);
  c.fillStyle = '#b96d0f';
  c.fillRect(-44, 58, 88, 18);
  c.fillStyle = '#fff5cc';
  c.font = '700 26px sans-serif';
  c.textAlign = 'center';
  c.fillText(winners[0]?.icon || '🏆', 0, -10);
  c.restore();

  // Headline
  c.fillStyle = '#ffe074';
  c.font = '400 38px "Bagel Fat One", Andika, sans-serif';
  c.textAlign = 'center';
  c.fillText('FAMILY TRIVIA SHOW', 380, 262);

  c.fillStyle = '#ffffff';
  c.font = '700 28px Andika, sans-serif';
  const winLine = winners.length > 1
    ? `Co-Champions: ${winners.map((w) => w.name).join(' & ')}!`
    : `Champion: ${winners[0]?.name || 'Family Team'}!`;
  c.fillText(winLine, 380, 306);

  // Scoreboard strip
  const boxW = Math.min(156, Math.floor(620 / sorted.length) - 10);
  const totalW = sorted.length * (boxW + 12) - 12;
  let startX = 380 - totalW / 2;
  sorted.forEach((t, i) => {
    c.fillStyle = '#311a61';
    c.strokeStyle = t.color;
    c.lineWidth = 3;
    c.beginPath();
    c.roundRect(startX, 336, boxW, 96, 14);
    c.fill();
    c.stroke();

    c.fillStyle = '#fff';
    c.font = '24px sans-serif';
    c.fillText(`${i === 0 ? '👑 ' : ''}${t.icon}`, startX + boxW / 2, 366);
    c.font = '700 15px Andika, sans-serif';
    c.fillText(t.name.slice(0, 14), startX + boxW / 2, 392);
    c.fillStyle = '#ffe074';
    c.font = '400 22px "Bagel Fat One", Andika, sans-serif';
    c.fillText(`${t.score} pts`, startX + boxW / 2, 420);
    startX += boxW + 12;
  });

  // Date stamp
  c.fillStyle = '#d4c3f0';
  c.font = '700 16px Andika, sans-serif';
  c.fillText(`Awarded on ${new Date().toLocaleDateString()} • Blanket Fort Studio`, 380, 474);

  return cv.toDataURL('image/png');
}

function openTeamsModal() {
  const draft = state.teams.map((t) => ({ ...t }));
  const box = h('div', { class: 'setup-teams', style: 'margin-bottom:12px' });

  const redraw = () => {
    box.replaceChildren(...draft.map((t, i) => h('div', { class: 'team-edit' },
      h('button', {
        type: 'button',
        class: 'ico-cycle',
        title: 'Change mascot',
        onclick: () => {
          const next = (TEAM_ICONS.indexOf(t.icon) + 1) % TEAM_ICONS.length;
          t.icon = TEAM_ICONS[next];
          sfx('pop');
          redraw();
        },
      }, t.icon),
      h('input', {
        value: t.name,
        maxlength: 20,
        placeholder: `Team ${i + 1}`,
        oninput: (e) => { t.name = e.target.value; },
      }),
      draft.length > 2 && button('✕', () => { draft.splice(i, 1); redraw(); }, {
        class: 'btn soft',
        style: 'min-height:42px;padding:0 12px',
        'aria-label': 'Remove team',
      }),
    )));
  };
  redraw();

  const d = modal(
    'Game Show Teams (2–4)',
    h('p', 'Tap a team mascot to switch it! On a keyboard, keys 1–4 buzz in for each team.'),
    box,
    h('div', { class: 'row', style: 'margin-bottom:12px' },
      button('+ Add Team', () => {
        if (draft.length >= 4) { toast('Up to 4 teams can compete!'); return; }
        const idx = draft.length;
        draft.push({
          name: `Team ${idx + 1}`,
          icon: TEAM_ICONS[idx % TEAM_ICONS.length],
          color: TEAM_COLORS[idx % TEAM_COLORS.length],
          score: 0,
        });
        sfx('pop');
        redraw();
      }, { class: 'btn soft' }),
      button('Reset Scores', () => {
        draft.forEach((t) => { t.score = 0; });
        toast('All team scores set to 0!');
      }, { class: 'btn soft' }),
    ),
    h('div', { class: 'row' },
      button('Save Teams', () => {
        state.teams = draft.map((t, i) => ({
          ...t,
          name: t.name.trim() || `Team ${i + 1}`,
          color: TEAM_COLORS[i % TEAM_COLORS.length],
        }));
        state.buzzedIdx = null;
        state.lockedTeams = [];
        persist();
        sfx('good');
        d.close();
        render();
      }),
      button('Cancel', () => d.close(), { class: 'btn soft' }),
    ),
  );
}

async function startNewShow() {
  const ok = await sure('Start a brand-new show?', 'Scores will reset to 0 and we will jump back to Round 1!', 'New Show');
  if (!ok) return;
  state.teams.forEach((t) => { t.score = 0; });
  state.round = 1;
  state.phase = 'play';
  state.question = null;
  state.activeCat = null;
  state.buzzedIdx = null;
  state.lockedTeams = [];
  state.revealed = false;
  state.pickedChoice = null;
  persist();
  sfx('shuffle');
  render();
}

async function saveTrophy() {
  const sorted = [...state.teams].sort((a, b) => b.score - a.score);
  await keep('quiztrophy', {
    title: state.trophyTitle || 'Family Trivia Trophy',
    thumb: state.trophyDataUrl,
    data: {
      date: new Date().toISOString(),
      teams: sorted,
      rounds: TOTAL_ROUNDS,
    },
  });
}

async function openSavedTrophy() {
  const item = await open('quiztrophy');
  if (!item) return;
  const teams = item.data?.teams || [];
  const top = teams[0]?.score ?? 0;
  const winners = teams.filter((t) => t.score === top);
  state.trophyTitle = item.title;
  state.trophyDataUrl = item.thumb || renderTrophyPoster(teams, winners);
  state.phase = 'trophy';
  sfx('magic');
  render();
}

function buildQuestionCard() {
  if (!state.question || !state.activeCat) {
    return h('div', { class: 'q-stage', style: 'text-align:center;justify-items:center;padding:34px 18px' },
      h('div', { style: 'font-size:3rem;line-height:1' }, isFinale() ? '🌟🏆🌟' : '🎡✨'),
      h('h2', { style: 'margin:0;color:#211238' }, isFinale() ? 'Bonus Double-Points Finale!' : `Ready for Round ${state.round}!`),
      h('p', { style: 'margin:0;max-width:42ch' }, isFinale()
        ? 'Every right answer in the final round is worth 200 POINTS! Spin the wheel to reveal the championship challenge!'
        : 'Spin the colorful studio wheel to pick a category, then race to slap your team buzzer!'),
      button(wheelSpinning ? 'Spinning...' : '🎡 Spin the Wheel!', spinWheel, {
        disabled: wheelSpinning,
        style: 'background:#d9462f;color:#fff;font-size:1.2rem;min-height:56px;padding:.5em 1.4em',
      }),
    );
  }

  const cat = state.activeCat;
  const q = state.question;
  const readText = cat.id === 'animal'
    ? `Animal Clues! ${q.clues.slice(0, state.cluesShown).join(' ')}`
    : cat.id === 'picture'
      ? `Mystery Picture! Hint: ${q.hint}`
      : q.q;

  const bodyNodes = [];

  if (cat.id === 'animal') {
    bodyNodes.push(
      h('p', { class: 'q-prompt' }, 'Who is this mystery animal?'),
      h('div', { class: 'clue-list' },
        q.clues.map((clue, idx) => idx < state.cluesShown
          ? h('div', { class: 'clue-item' }, `Clue ${idx + 1}: ${clue}`)
          : h('button', {
            type: 'button',
            class: 'clue-item hidden-clue',
            onclick: () => { state.cluesShown = idx + 1; sfx('pop'); render(); },
          }, `Tap to reveal Clue ${idx + 1} 🔍`),
        ),
      ),
    );
  } else if (cat.id === 'picture') {
    bodyNodes.push(
      h('p', { class: 'q-prompt' }, state.revealed ? `It’s a ${q.a}!` : 'What is hiding in the spotlight?'),
      h('div', { class: `mystery-frame ${state.revealed ? '' : 'sil'}`, svg: q.svg }),
      state.showHint || state.revealed
        ? h('div', { class: 'clue-item', style: 'text-align:center' }, `💡 Hint: ${q.hint}`)
        : button('💡 Peek at a Hint', () => { state.showHint = true; sfx('sparkle'); render(); }, { class: 'btn soft', style: 'justify-self:center' }),
    );
  } else {
    bodyNodes.push(h('p', { class: 'q-prompt' }, q.q));
  }

  // Buzzed-in banner
  const buzzBanner = state.buzzedIdx !== null && !state.revealed
    ? h('div', {
      style: `background:${state.teams[state.buzzedIdx].color};color:#fff;border-radius:16px;padding:10px 14px;font-weight:700;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between`,
    },
    h('span', `${state.teams[state.buzzedIdx].icon} ${state.teams[state.buzzedIdx].name} buzzed in! Pick an answer below or let the host judge:`),
    h('div', { class: 'row' },
      button(`✓ Right (+${roundPoints()})`, () => judgeAnswer(true), { style: 'background:#1b998b;color:#fff;min-height:40px;padding:.3em .85em' }),
      button('✗ Pass', () => judgeAnswer(false), { style: 'background:#24113a;color:#fff;min-height:40px;padding:.3em .85em' }),
    ))
    : null;

  // Multiple choice / True-False options
  const choicesEl = h('div', { class: 'choices-grid' },
    state.choices.map((opt) => {
      let cls = 'choice-btn';
      if (state.revealed && opt === q.a) cls += ' correct';
      else if (state.pickedChoice === opt && opt !== q.a) cls += ' wrong';
      return h('button', {
        type: 'button',
        class: cls,
        disabled: state.revealed,
        onclick: () => chooseOption(opt),
      }, opt);
    }),
  );

  // Answer reveal box
  const answerEl = state.revealed
    ? h('div', { class: 'answer-box' },
      h('strong', `🎉 Answer: ${q.a}`),
      q.fact && h('span', q.fact),
      h('div', { class: 'row', style: 'margin-top:6px' },
        button(state.round >= TOTAL_ROUNDS ? '🏆 Crown the Winner!' : `Next Round (${state.round + 1}/${TOTAL_ROUNDS}) →`, nextRound, {
          style: 'background:#239c6f;color:#fff',
        }),
      ),
    )
    : h('div', { class: 'row', style: 'justify-content:space-between' },
      h('small', { style: 'font-weight:700;opacity:.75' }, state.buzzedIdx === null ? 'Tap a team buzzer below (or press keys 1–4)!' : 'Pick an answer above!'),
      button('Reveal Answer', () => { state.revealed = true; sfx('flip-card'); render(); }, { class: 'btn soft', style: 'min-height:40px;font-size:.92rem' }),
    );

  return h('div', { class: 'q-stage' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('span', { class: 'cat-tag', style: `background:${cat.color}` }, `${cat.icon} ${cat.name} • ${roundPoints()} pts`),
      sayButton(() => readText),
    ),
    ...bodyNodes,
    buzzBanner,
    choicesEl,
    answerEl,
  );
}

function render() {
  const maxScore = Math.max(100, ...state.teams.map((t) => t.score));
  const bestScore = Math.max(...state.teams.map((t) => t.score));

  const topBar = h('div', { class: 'fq-top' },
    h('h1', 'Family Trivia Show'),
    h('div', { class: 'row' },
      button('👥 Teams', openTeamsModal, { class: 'btn soft' }),
      button('🏆 Saved Trophies', openSavedTrophy, { class: 'btn soft' }),
      button('🔄 New Show', startNewShow, { class: 'btn soft' }),
    ),
  );

  const marquee = h('div', { class: 'marquee' },
    isFinale()
      ? h('span', { class: 'finale-pill' }, `🌟 ROUND ${TOTAL_ROUNDS}/${TOTAL_ROUNDS} • DOUBLE POINTS FINALE (200 PTS!)`)
      : h('span', { class: 'round-pill' }, `Round ${state.round} of ${TOTAL_ROUNDS} • ${roundPoints()} pts`),
    h('div', { class: 'row' },
      state.phase === 'play' && state.round < TOTAL_ROUNDS && button('⚡ Jump to Finale', () => {
        state.round = TOTAL_ROUNDS;
        state.question = null;
        state.activeCat = null;
        sfx('magic');
        toast('Welcome to the Double-Points Finale!');
        render();
      }, { class: 'btn soft', style: 'min-height:40px;font-size:.9rem' }),
      state.phase === 'play' && button('🏆 End & Award Trophy', finishShow, { class: 'btn soft', style: 'min-height:40px;font-size:.9rem' }),
    ),
  );

  const podiums = h('div', { class: 'podiums' },
    state.teams.map((t, i) => h('div', {
      class: `podium ${state.buzzedIdx === i ? 'buzzed' : ''} ${bestScore > 0 && t.score === bestScore ? 'leader' : ''}`,
      style: `--tc:${t.color}`,
    },
    h('div', { class: 'pod-ico' }, t.icon),
    h('div', { class: 'pod-name' }, t.name),
    h('div', { class: 'pod-score' }, String(t.score)),
    h('div', { class: 'pod-bar' }, h('div', { class: 'pod-fill', style: `width:${Math.round((t.score / maxScore) * 100)}%` })),
    )),
  );

  if (state.phase === 'trophy') {
    const trophyView = h('div', { class: 'trophy-stage' },
      h('h2', { style: 'margin:0;color:#25143c;font-size:clamp(1.6rem,4vw,2.4rem)' }, '🏆 Championship Trophy Ceremony!'),
      h('img', { class: 'trophy-preview', src: state.trophyDataUrl, alt: state.trophyTitle }),
      h('div', { class: 'row no-print', style: 'justify-content:center' },
        button('🎒 Save Trophy to Backpack', saveTrophy, { style: 'background:#d9462f;color:#fff' }),
        button('🖨️ Print Trophy', () => { sfx('camera'); window.print(); }, { style: 'background:#2a9d8f;color:#fff' }),
        button('🎡 Play Another Show', startNewShow, { class: 'btn soft' }),
      ),
    );
    main.replaceChildren(h('div', { class: 'fq-wrap' }, topBar, podiums, trophyView));
    return;
  }

  wheelCanvas = h('canvas', {
    'aria-label': 'Spinning trivia category wheel',
    onclick: spinWheel,
  });

  const wheelPanel = h('div', { class: 'panel wheel-box' },
    h('div', { class: 'wheel-stage' }, wheelCanvas),
    button(wheelSpinning ? 'Spinning...' : (state.question ? '🎡 Spin a New Category' : '🎡 Spin the Wheel!'), spinWheel, {
      disabled: wheelSpinning,
      style: 'width:100%;font-size:1.15rem',
    }),
    h('small', { style: 'opacity:.85' }, '6 categories • 168 family questions • Spin anytime!'),
  );

  const buzzerDeck = h('div', { class: 'panel' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('h3', { style: 'margin:0;color:#ffe074' }, '🔴 Team Buzzer Pads'),
      h('small', { style: 'opacity:.82' }, 'Tap your team button or press keys 1–4'),
    ),
    h('div', { class: 'buzzer-deck' },
      state.teams.map((t, i) => {
        const locked = state.lockedTeams.includes(i);
        const disabled = !state.question || state.revealed || wheelSpinning || locked || (state.buzzedIdx !== null && state.buzzedIdx !== i);
        return h('button', {
          type: 'button',
          class: 'buzzer-btn',
          style: `--tc:${t.color}`,
          disabled,
          onclick: () => buzzIn(i),
        },
        h('span', `${t.icon} BUZZ!`),
        h('small', locked ? `${t.name} (Tried)` : `${t.name} [Key ${i + 1}]`),
        );
      }),
    ),
  );

  const rightCol = h('div', { style: 'display:grid;gap:14px' },
    buildQuestionCard(),
    buzzerDeck,
  );

  main.replaceChildren(h('div', { class: 'fq-wrap' },
    topBar,
    marquee,
    podiums,
    h('div', { class: 'studio-grid' }, wheelPanel, rightCol),
  ));

  requestAnimationFrame(paintWheelNow);
}

// Keyboard shortcuts 1..4 for buzzer pads
addEventListener('keydown', (e) => {
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
  if (document.querySelector('dialog[open]')) return;
  const idx = ['1', '2', '3', '4'].indexOf(e.key);
  if (idx >= 0 && idx < state.teams.length) {
    buzzIn(idx);
  }
});

addEventListener('resize', () => {
  if (state.phase === 'play') paintWheelNow();
});

render();
