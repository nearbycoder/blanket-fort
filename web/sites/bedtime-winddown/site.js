import { h, $, ready, save, stage, button, sayButton, toast, dayNumber, rnd, calm, beforeSleep } from '/shared/fort.js';
import { sfx, ambience } from '/shared/sounds.js';
import { STORIES, GRATITUDE_CHIPS } from './stories.js';

await ready;
const main = $('#main');

const todayKey = String(dayNumber());
const todayLabel = new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
const saved = await save.get('bedtime_winddown_v1', null);

const state = {
  tab: 'lantern', // 'lantern' | 'stories' | 'diary'
  storyId: saved?.storyId ?? STORIES[0].id,
  storyStep: 0,
  breathingOn: true,
  chimeOn: false,
  breathsDone: 0,
  mixer: saved?.mixer ?? { rain: 0, crickets: 2, fire: 0, wind: 0 },
  diary: saved?.diary ?? {},
  draft: saved?.diary?.[todayKey]?.items ? [...saved.diary[todayKey].items] : ['', '', ''],
};

const persist = () => save.set('bedtime_winddown_v1', {
  storyId: state.storyId,
  mixer: state.mixer,
  diary: state.diary,
});

// ---- Cosy Night Sound Mixer (rain, crickets, fire, wind)
const MIX_CHANNELS = [
  { id: 'rain', label: 'Soft Rain', icon: '🌧️' },
  { id: 'crickets', label: 'Night Crickets', icon: '🦗' },
  { id: 'fire', label: 'Warm Hearth Fire', icon: '🔥' },
  { id: 'wind', label: 'Gentle Breeze', icon: '🍃' },
];
const LEVEL_NAMES = ['Off', 'Whisper', 'Cosy', 'Warm'];
const LEVEL_VOLS = [0, 0.14, 0.28, 0.46];
const activeLoops = {};
let mixerClaimed = false;

function playChannelLoop(id, vol) {
  if (id === 'rain') return sfx('rain', { vol, loop: true });
  if (id === 'crickets') return sfx('crickets', { vol, loop: true });
  if (id === 'fire') return sfx('fire', { vol, loop: true });
  return sfx('wind', { vol, loop: true });
}

function syncMixerChannel(id) {
  if (!mixerClaimed) {
    mixerClaimed = true;
    ambience(null); // take clean control over site.json default air
  }
  activeLoops[id]?.stop();
  delete activeLoops[id];
  const lvl = state.mixer[id] || 0;
  if (lvl > 0) {
    activeLoops[id] = playChannelLoop(id, LEVEL_VOLS[lvl]);
  }
}

function stopAllMixer() {
  for (const k of Object.keys(activeLoops)) {
    activeLoops[k]?.stop();
    delete activeLoops[k];
  }
}

function applyPreset(name, vals) {
  state.mixer = { ...vals };
  for (const ch of MIX_CHANNELS) syncMixerChannel(ch.id);
  persist();
  toast(`Soundscape: ${name}`);
  render();
}

beforeSleep(stopAllMixer);
addEventListener('pagehide', stopAllMixer);

// ---- Firefly Breathing Lantern (4-4-4 slow breathing cycle)
const CYCLE = 12; // 4s Breathe In, 4s Hold Gently, 4s Breathe Out
let breathTime = 0;
let lastPhaseIdx = -1;
const fireflies = Array.from({ length: 18 }, (_, i) => ({
  x: rnd(-38, 38),
  y: rnd(-46, 46),
  vx: rnd(-8, 8),
  vy: rnd(-7, 7),
  r: rnd(1.8, 3.6),
  p: i * 0.85,
  outside: i >= 12,
  ox: rnd(0.1, 0.9),
  oy: rnd(0.12, 0.85),
}));
const releasedFlies = [];

function releaseFirefly() {
  sfx('twinkle', { vol: 0.35 });
  if (!calm) {
    releasedFlies.push({ x: 0, y: -35, vx: rnd(-18, 18), vy: rnd(-28, -48), life: 1 });
  }
}

function getBreathInfo(t) {
  const cyc = t % CYCLE;
  if (cyc < 4) return { idx: 0, label: 'Breathe In Slowly…', sec: Math.floor(cyc) + 1, scale: cyc / 4 };
  if (cyc < 8) return { idx: 1, label: 'Hold Softly…', sec: Math.floor(cyc - 4) + 1, scale: 1 };
  return { idx: 2, label: 'Breathe Out Gently…', sec: Math.floor(cyc - 8) + 1, scale: 1 - (cyc - 8) / 4 };
}

function drawLantern(ctx, w, hgt, dt) {
  if (state.breathingOn) {
    const prevCycle = Math.floor(breathTime / CYCLE);
    breathTime += dt;
    const nextCycle = Math.floor(breathTime / CYCLE);
    if (nextCycle > prevCycle) {
      state.breathsDone++;
      const cnt = $('#breath-count');
      if (cnt) cnt.textContent = `${state.breathsDone} calm ${state.breathsDone === 1 ? 'breath' : 'breaths'}`;
    }
  }
  const info = getBreathInfo(breathTime);
  if (state.breathingOn && info.idx !== lastPhaseIdx) {
    lastPhaseIdx = info.idx;
    if (state.chimeOn) sfx('twinkle', { vol: 0.22 });
  }

  // Update DOM readout smoothly
  const wordEl = $('#phase-word');
  if (wordEl) wordEl.textContent = state.breathingOn ? `${info.label} (${info.sec})` : 'Lantern Paused — Tap Start to Breathe';
  const dots = document.querySelectorAll('.p-dot');
  dots.forEach((d, i) => d.classList.toggle('lit', state.breathingOn && i < info.sec));

  // Background twilight
  const bg = ctx.createRadialGradient(w * 0.5, hgt * 0.52, 16, w * 0.5, hgt * 0.52, Math.max(w, hgt) * 0.65);
  bg.addColorStop(0, '#2a3269');
  bg.addColorStop(1, '#121633');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, hgt);

  // Soft stars
  ctx.fillStyle = 'rgba(255, 240, 196, 0.55)';
  for (let i = 0; i < 24; i++) {
    const sx = ((i * 89) % 100) / 100 * w;
    const sy = ((i * 53) % 85) / 100 * hgt;
    ctx.beginPath();
    ctx.arc(sx, sy, 1 + (i % 2) * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }

  const cx = w * 0.5;
  const cy = hgt * 0.54;
  const breathScale = calm ? 0.55 + info.scale * 0.12 : 0.62 + info.scale * 0.42;

  // Breathing warm aura
  const auraR = 92 * breathScale;
  const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, auraR);
  aura.addColorStop(0, `rgba(255, 232, 148, ${(0.28 + info.scale * 0.25).toFixed(2)})`);
  aura.addColorStop(0.55, `rgba(255, 206, 108, ${(0.12 + info.scale * 0.12).toFixed(2)})`);
  aura.addColorStop(1, 'rgba(255, 206, 108, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
  ctx.fill();

  // Lantern hook & brass handle
  ctx.strokeStyle = '#d9b25f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy - 72, 18, Math.PI, 0);
  ctx.stroke();

  // Glass body
  const lw = 86;
  const lh = 114;
  ctx.fillStyle = `rgba(255, 238, 175, ${(0.14 + info.scale * 0.12).toFixed(2)})`;
  ctx.strokeStyle = '#e8c474';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.roundRect(cx - lw / 2, cy - lh / 2, lw, lh, 24);
  ctx.fill();
  ctx.stroke();

  // Brass cap & base
  ctx.fillStyle = '#d9b25f';
  ctx.beginPath();
  ctx.roundRect(cx - 34, cy - lh / 2 - 12, 68, 14, 6);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(cx - 38, cy + lh / 2 - 2, 76, 14, 6);
  ctx.fill();

  // Inner glowing core orb that expands/contracts smoothly on 4-4-4
  const orbR = (calm ? 18 : 14 + info.scale * 16);
  ctx.fillStyle = 'rgba(255, 244, 190, 0.85)';
  ctx.beginPath();
  ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
  ctx.fill();

  // Fireflies inside & outside the lantern
  for (const f of fireflies) {
    if (!calm) {
      f.p += dt * 1.6;
      if (!f.outside) {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        if (Math.abs(f.x) > 30) f.vx *= -1;
        if (Math.abs(f.y) > 42) f.vy *= -1;
      }
    }
    const fx = f.outside ? f.ox * w + (calm ? 0 : Math.sin(f.p) * 14) : cx + f.x;
    const fy = f.outside ? f.oy * hgt + (calm ? 0 : Math.cos(f.p * 0.8) * 10) : cy + f.y;
    const alpha = calm ? 0.78 : 0.45 + 0.5 * Math.sin(f.p * 2);
    ctx.fillStyle = `rgba(255, 236, 145, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(fx, fy, f.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Released sleepy fireflies when tapped
  for (let i = releasedFlies.length - 1; i >= 0; i--) {
    const r = releasedFlies[i];
    r.x += r.vx * dt;
    r.y += r.vy * dt;
    r.life -= dt * 0.45;
    if (r.life <= 0) { releasedFlies.splice(i, 1); continue; }
    ctx.fillStyle = `rgba(255, 240, 155, ${r.life.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(cx + r.x, cy + r.y, 3.6 * r.life + 1, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---- UI Shell
const wrap = h('div', { class: 'bw-wrap' });
const topBar = h('div', { class: 'bw-top' });
const bodySlot = h('div');
main.append(wrap);
wrap.append(topBar, bodySlot);

let lanternBox = null;
let lanternStage = null;

function ensureLanternBox() {
  if (lanternBox) return;
  lanternBox = h('div', { class: 'lantern-stage', onclick: releaseFirefly, title: 'Tap to release a sleepy firefly' });
  lanternStage = stage(lanternBox, drawLantern);
}

function renderLanternAndMixer() {
  ensureLanternBox();
  if (lanternStage) lanternStage.running = true;

  const lanternCard = h('section', { class: 'night-card' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('h2', 'Firefly Breathing Lantern'),
      h('span', { id: 'breath-count', style: 'font-weight:700;color:#c9c5f5;font-size:.9rem' }, `${state.breathsDone} calm ${state.breathsDone === 1 ? 'breath' : 'breaths'}`),
    ),
    lanternBox,
    h('div', { class: 'breath-readout' },
      h('div', { id: 'phase-word', class: 'phase-word' }, 'Breathe In Slowly… (1)'),
      h('div', { class: 'phase-dots', 'aria-hidden': 'true' },
        h('span', { class: 'p-dot' }),
        h('span', { class: 'p-dot' }),
        h('span', { class: 'p-dot' }),
        h('span', { class: 'p-dot' }),
      ),
      h('small', { style: 'color:#c9c5f5' }, 'Slow 4-4-4 rhythm: In 4 · Hold 4 · Out 4. Tap the lantern for a tiny firefly!'),
    ),
    h('div', { class: 'row', style: 'justify-content:center' },
      button(state.breathingOn ? 'Pause Lantern' : 'Start 4-4-4 Breathing', () => {
        state.breathingOn = !state.breathingOn;
        if (state.breathingOn) breathTime = 0;
        render();
      }),
      button(state.chimeOn ? 'Soft Chime: ON' : 'Soft Chime: OFF', () => {
        state.chimeOn = !state.chimeOn;
        if (state.chimeOn) sfx('twinkle', { vol: 0.3 });
        render();
      }, { class: 'btn soft', 'aria-pressed': String(state.chimeOn) }),
    ),
  );

  const mixerCard = h('section', { class: 'night-card' },
    h('h2', 'Cosy Night Sound Mixer'),
    h('p', { style: 'margin:0;color:#d6d2f8;font-size:.96rem' }, 'Blend rain, crickets, hearth fire, and gentle wind for your perfect sleepy soundscape.'),
    h('div', { class: 'chip-row' },
      h('button', { type: 'button', class: 'soft-chip', onclick: () => applyPreset('Rainy Cabin', { rain: 2, crickets: 0, fire: 2, wind: 1 }) }, '🌧️ Rainy Cabin'),
      h('button', { type: 'button', class: 'soft-chip', onclick: () => applyPreset('Summer Meadow', { rain: 0, crickets: 2, fire: 0, wind: 1 }) }, '🦗 Summer Meadow'),
      h('button', { type: 'button', class: 'soft-chip', onclick: () => applyPreset('Hearth & Breeze', { rain: 0, crickets: 1, fire: 3, wind: 1 }) }, '🔥 Hearth & Breeze'),
      h('button', { type: 'button', class: 'soft-chip', onclick: () => applyPreset('All Quiet', { rain: 0, crickets: 0, fire: 0, wind: 0 }) }, '🤫 All Quiet'),
    ),
    h('div', { class: 'mixer-grid' },
      ...MIX_CHANNELS.map((ch) => {
        const lvl = state.mixer[ch.id] || 0;
        return h('div', { class: `mix-row ${lvl > 0 ? 'on' : ''}` },
          h('div', { class: 'mix-head' },
            h('strong', `${ch.icon} ${ch.label}`),
            h('span', { style: 'font-size:.86rem;color:#ffe6a8;font-weight:700' }, LEVEL_NAMES[lvl]),
          ),
          h('div', { class: 'mix-steps', role: 'group', 'aria-label': `${ch.label} level` },
            ...LEVEL_NAMES.map((name, idx) => h('button', {
              type: 'button',
              class: 'm-step',
              'aria-pressed': String(lvl === idx),
              onclick: () => {
                state.mixer[ch.id] = idx;
                syncMixerChannel(ch.id);
                persist();
                render();
              },
            }, name)),
          ),
        );
      }),
    ),
  );

  return h('div', { class: 'grid-2' }, lanternCard, mixerCard);
}

function renderStories() {
  if (lanternStage) lanternStage.running = false;
  const active = STORIES.find((s) => s.id === state.storyId) || STORIES[0];
  state.storyStep = Math.max(0, Math.min(active.steps.length - 1, state.storyStep));
  const fullNarration = `${active.title}. ${active.steps.join(' ')}`;

  const list = h('div', { class: 'night-card' },
    h('h2', `12 Sleepy Stories & Body Scans`),
    h('div', { class: 'story-list' },
      ...STORIES.map((s) => h('button', {
        type: 'button',
        class: 'story-item',
        'aria-current': String(s.id === active.id),
        onclick: () => {
          state.storyId = s.id;
          state.storyStep = 0;
          persist();
          sfx('page');
          render();
        },
      },
        h('strong', `${s.icon} ${s.title}`),
        h('small', `${s.kind} · ${s.mins} · ${s.steps.length} gentle steps`),
      )),
    ),
  );

  const reader = h('div', { class: 'reader-box' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('div',
        h('span', { style: 'background:#343e82;color:#ffe6a8;padding:4px 12px;border-radius:99px;font-size:.84rem;font-weight:700' }, `${active.icon} ${active.kind} · Step ${state.storyStep + 1} of ${active.steps.length}`),
        h('h2', { style: 'margin:8px 0 0;color:#ffe6a8' }, active.title),
      ),
      sayButton(() => fullNarration),
    ),
    h('p', { class: 'reader-step' }, active.steps[state.storyStep]),
    h('div', { class: 'row', style: 'justify-content:space-between' },
      button('← Earlier Step', () => {
        state.storyStep = Math.max(0, state.storyStep - 1);
        sfx('page');
        render();
      }, { class: 'btn soft', disabled: state.storyStep === 0 }),
      sayButton(() => active.steps[state.storyStep]),
      button(state.storyStep < active.steps.length - 1 ? 'Next Gentle Step →' : 'Sweet Dreams ✨', () => {
        if (state.storyStep < active.steps.length - 1) {
          state.storyStep++;
          sfx('page');
        } else {
          sfx('chime');
          toast('Goodnight, sleep tight ✨');
        }
        render();
      }),
    ),
    h('details', { style: 'background:#151a3c;border-radius:16px;padding:12px 14px' },
      h('summary', { style: 'cursor:pointer;font-weight:700;color:#ffe6a8' }, 'Read all 5 steps together on one page'),
      h('div', { style: 'display:grid;gap:10px;margin-top:10px' },
        ...active.steps.map((p) => h('p', { style: 'margin:0;line-height:1.6' }, p)),
      ),
    ),
  );

  return h('div', { class: 'story-grid' }, list, reader);
}

function renderDiary() {
  if (lanternStage) lanternStage.running = false;

  const saveToday = () => {
    const cleaned = state.draft.map((s) => s.trim()).filter(Boolean);
    if (!cleaned.length) {
      toast('Write at least one good thing from today first!');
      return;
    }
    state.diary[todayKey] = {
      day: Number(todayKey),
      label: todayLabel,
      items: [...state.draft.map((s) => s.trim())],
    };
    persist();
    sfx('chime');
    sfx('twinkle', { vol: 0.5 });
    toast('Tucked today’s good things into the stars! ✨');
    render();
  };

  const placeholders = [
    '1. Something that made me smile today…',
    '2. Someone who was kind or fun…',
    '3. A tiny cosy moment I’m glad for…',
  ];

  const formCard = h('section', { class: 'night-card' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('h2', `Three Good Things Today`),
      h('span', { style: 'color:#ffe6a8;font-weight:700' }, `🌙 ${todayLabel}`),
    ),
    h('p', { style: 'margin:0;color:#d6d2f8' }, 'Before lights out, tuck up to three happy moments from today into your starlight diary.'),
    h('div', { class: 'grat-form' },
      ...[0, 1, 2].map((i) => h('div', { class: 'grat-line' },
        h('span', { class: `grat-star ${state.draft[i]?.trim() ? 'lit' : ''}` }, '⭐'),
        h('input', {
          class: 'grat-input',
          maxlength: 110,
          placeholder: placeholders[i],
          value: state.draft[i] || '',
          oninput: (e) => {
            state.draft[i] = e.target.value;
            const star = e.target.previousElementSibling;
            if (star) star.classList.toggle('lit', !!e.target.value.trim());
          },
        }),
      )),
    ),
    h('div', { class: 'chip-row' },
      ...GRATITUDE_CHIPS.map((chip) => h('button', {
        type: 'button',
        class: 'soft-chip',
        onclick: () => {
          const emptyIdx = state.draft.findIndex((x) => !x.trim());
          const slot = emptyIdx >= 0 ? emptyIdx : 2;
          state.draft[slot] = chip;
          sfx('twinkle', { vol: 0.35 });
          render();
        },
      }, `+ ${chip}`)),
    ),
    h('div', { class: 'row' },
      button('✨ Tuck Today Into Stars', saveToday),
      sayButton(() => {
        const lines = state.draft.map((s) => s.trim()).filter(Boolean);
        return lines.length ? `Three good things today. ${lines.join('. ')}. Goodnight!` : 'Tell me three good things that happened today.';
      }),
    ),
  );

  const entries = Object.values(state.diary).sort((a, b) => (b.day || 0) - (a.day || 0));
  const pastCard = h('section', { class: 'night-card' },
    h('h2', `Past Goodnights (${entries.length})`),
    entries.length === 0
      ? h('p', { style: 'color:#c9c5f5' }, 'Your saved bedtime gratitude stars will glow right here each evening.')
      : h('div', { class: 'past-list' },
        ...entries.map((e) => h('div', { class: 'past-card' },
          h('strong', { style: 'color:#ffe6a8' }, `🌙 ${e.label}`),
          h('ul', ...(e.items || []).filter(Boolean).map((txt) => h('li', txt))),
        )),
      ),
  );

  return h('div', { class: 'grid-2' }, formCard, pastCard);
}

function render() {
  topBar.replaceChildren(
    h('h1', 'Starlight Wind-Down'),
    h('div', { class: 'bw-tabs' },
      button('🏮 Breathing & Sounds', () => { state.tab = 'lantern'; render(); }, { 'aria-pressed': String(state.tab === 'lantern') }),
      button('📖 12 Sleepy Stories', () => { state.tab = 'stories'; render(); }, { 'aria-pressed': String(state.tab === 'stories') }),
      button('⭐ Three Good Things', () => { state.tab = 'diary'; render(); }, { 'aria-pressed': String(state.tab === 'diary') }),
    ),
  );

  if (state.tab === 'lantern') bodySlot.replaceChildren(renderLanternAndMixer());
  else if (state.tab === 'stories') bodySlot.replaceChildren(renderStories());
  else bodySlot.replaceChildren(renderDiary());
}

render();
