import { h, $, ready, stage, button, save, sound, toast, sayButton, beep, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import {
  ILLUSIONS, ANIMAL_HEARING, TOUCH_ZONES, TEXTURES, TASTES, AROMAS,
  describeFlavour, TRIVIA_CARDS,
} from './senses-data.js';

await ready;

const triviaDone = new Set(await save.get('triviaDone', []));
const fx = sparks();

const state = {
  tab: 'sight', // 'sight' | 'hearing' | 'touch' | 'flavour' | 'trivia'
  // Sight
  illusionIdx: 0,
  proveIt: false,
  blindDotX: 0.72,
  // Hearing
  freq: 440,
  stereoTarget: null, // -1 | 0 | 1
  stereoScore: 0,
  stereoMsg: 'Press "Play Mystery Sound", listen closely, and tap which bush it came from!',
  selectedAnimal: 1,
  // Touch
  touchZoneId: 'fingertip',
  caliperMm: 8,
  textureId: 'ice',
  // Flavour
  pickedTastes: ['sweet'],
  pickedAromas: ['strawberry', 'vanilla'],
  noseBlocked: false,
  // Trivia
  triviaIdx: 0,
  triviaFilter: 'All',
  triviaPicked: null,
};

let animT = 0;

// ---------- UI skeleton
const topBar = h('div', { class: 'hs-top' });
const tabBar = h('div', { class: 'hs-tabs' });
const bodyBox = h('div');

$('#main').append(
  h('div', { class: 'wrap' },
    topBar,
    tabBar,
    bodyBox,
  ),
);

function renderTop() {
  topBar.replaceChildren(
    h('div',
      h('h1', 'Five Senses Lab'),
      h('p', { style: 'margin:2px 0 0;color:#6b465c' }, 'Discover how your eyes, ears, skin, nose, tongue, and brain build the world around you!'),
    ),
    h('span', { class: 'hs-badge' }, `🧠 ${triviaDone.size} / ${TRIVIA_CARDS.length} Trivia Mastered`),
  );
}

function renderTabs() {
  const defs = [
    ['sight', '👁️ Sight Lab', '8 Illusions'],
    ['hearing', '👂 Hearing Lab', 'Pitch & Stereo'],
    ['touch', '✋ Touch Lab', 'Nerve Map'],
    ['flavour', '🍓 Smell & Taste', 'Flavour Mixer'],
    ['trivia', '🃏 Senses Trivia', `${triviaDone.size}/24 cards`],
  ];
  tabBar.replaceChildren(...defs.map(([id, label, sub]) =>
    h('button', {
      type: 'button',
      class: 'hs-tab',
      'aria-pressed': String(state.tab === id),
      onclick: () => {
        state.tab = id;
        sfx('page');
        renderView();
      },
    }, h('span', label), h('small', sub)),
  ));
}

// ================= 1. SIGHT LAB (8 ILLUSIONS ON CANVAS) =================
function drawIllusion(ctx, w, h, dt) {
  if (!calm) animT += dt;
  const il = ILLUSIONS[state.illusionIdx];
  const prove = state.proveIt;
  ctx.clearRect(0, 0, w, h);

  if (il.id === 'muller-lyer') {
    ctx.fillStyle = '#fff8f1';
    ctx.fillRect(0, 0, w, h);
    const L = Math.min(w * 0.44, 220);
    const x1 = w * 0.5 - L / 2, x2 = w * 0.5 + L / 2;
    const y1 = h * 0.34, y2 = h * 0.66;
    const fin = 28;

    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y1);
    ctx.moveTo(x1, y2); ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 4;
    // Top line: inward fins >---<
    ctx.beginPath();
    ctx.moveTo(x1 - fin, y1 - fin * 0.7); ctx.lineTo(x1, y1); ctx.lineTo(x1 - fin, y1 + fin * 0.7);
    ctx.moveTo(x2 + fin, y1 - fin * 0.7); ctx.lineTo(x2, y1); ctx.lineTo(x2 + fin, y1 + fin * 0.7);
    // Bottom line: outward fins <--- >
    ctx.moveTo(x1 + fin, y2 - fin * 0.7); ctx.lineTo(x1, y2); ctx.lineTo(x1 + fin, y2 + fin * 0.7);
    ctx.moveTo(x2 - fin, y2 - fin * 0.7); ctx.lineTo(x2, y2); ctx.lineTo(x2 - fin, y2 + fin * 0.7);
    ctx.stroke();

    if (prove) {
      ctx.strokeStyle = '#0ea5e9';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(x1, 24); ctx.lineTo(x1, h - 24);
      ctx.moveTo(x2, 24); ctx.lineTo(x2, h - 24);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#0284c7';
      ctx.font = '700 14px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Ruler Proof: Both lines = ${Math.round(L)} px!`, w * 0.5, 22);
    }
  } else if (il.id === 'cafe-wall') {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    const rows = 7;
    const rh = h / rows;
    const tw = Math.max(36, w / 9);
    const shifts = [0, 0.35, 0.65, 0.35, 0, 0.35, 0.65];
    for (let r = 0; r < rows; r++) {
      const off = shifts[r] * tw;
      for (let c = -2; c < 12; c++) {
        ctx.fillStyle = (c % 2 === 0) ? '#111827' : '#ffffff';
        ctx.fillRect(c * tw + off, r * rh, tw, rh);
      }
      ctx.strokeStyle = prove ? '#ef4444' : '#9ca3af';
      ctx.lineWidth = prove ? 4 : 2.5;
      ctx.beginPath();
      ctx.moveTo(0, r * rh);
      ctx.lineTo(w, r * rh);
      ctx.stroke();
    }
    if (prove) {
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillRect(w * 0.5 - 120, 8, 240, 26);
      ctx.fillStyle = '#dc2626';
      ctx.font = '700 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('100% Straight Parallel Lines!', w * 0.5, 26);
    }
  } else if (il.id === 'spinning-snakes') {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    const cols = ['#111827', '#2563eb', '#ffffff', '#facc15'];
    const centers = [[w * 0.3, h * 0.5], [w * 0.7, h * 0.5]];
    const maxR = Math.min(w * 0.21, h * 0.39);
    for (const [cx, cy] of centers) {
      for (let ring = 4; ring >= 1; ring--) {
        const r = maxR * (ring / 4);
        const segs = 24;
        for (let i = 0; i < segs; i++) {
          const a0 = (i / segs) * Math.PI * 2 + (ring % 2) * 0.14;
          const a1 = ((i + 1) / segs) * Math.PI * 2 + (ring % 2) * 0.14;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, r, a0, a1);
          ctx.closePath();
          ctx.fillStyle = cols[i % 4];
          ctx.fill();
        }
      }
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#e11d48';
      ctx.fill();
    }
    if (prove) {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.5;
      for (const [cx, cy] of centers) {
        ctx.beginPath();
        ctx.moveTo(cx - maxR - 8, cy); ctx.lineTo(cx + maxR + 8, cy);
        ctx.moveTo(cx, cy - maxR - 8); ctx.lineTo(cx, cy + maxR + 8);
        ctx.stroke();
      }
      ctx.fillStyle = '#dc2626';
      ctx.font = '700 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Grid Lock Proof: Zero pixels are moving!', w * 0.5, 22);
    }
  } else if (il.id === 'colour-contrast') {
    // Dark left half, bright right half, identical teal squares in the middle
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, w * 0.5, h);
    ctx.fillStyle = '#f4f4f5';
    ctx.fillRect(w * 0.5, 0, w * 0.5, h);
    const sz = Math.min(w * 0.18, h * 0.32);
    const teal = '#5fa8a8';
    ctx.fillStyle = teal;
    ctx.fillRect(w * 0.25 - sz / 2, h * 0.5 - sz / 2, sz, sz);
    ctx.fillRect(w * 0.75 - sz / 2, h * 0.5 - sz / 2, sz, sz);
    if (prove) {
      // Connect both squares with a solid bar of the EXACT SAME teal colour!
      ctx.fillStyle = teal;
      ctx.fillRect(w * 0.25, h * 0.5 - sz * 0.24, w * 0.5, sz * 0.48);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Exact Same #5FA8A8 Teal!', w * 0.5, h * 0.5 + 5);
    }
  } else if (il.id === 'ebbinghaus') {
    ctx.fillStyle = '#fffbeb';
    ctx.fillRect(0, 0, w, h);
    const cr = Math.min(w, h) * 0.095;
    const lx = w * 0.28, rx = w * 0.72, cy = h * 0.52;
    // Left surrounded by HUGE circles
    ctx.fillStyle = '#6366f1';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(lx + Math.cos(a) * cr * 2.55, cy + Math.sin(a) * cr * 2.55, cr * 1.28, 0, Math.PI * 2);
      ctx.fill();
    }
    // Right surrounded by TINY circles
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(rx + Math.cos(a) * cr * 1.65, cy + Math.sin(a) * cr * 1.65, cr * 0.42, 0, Math.PI * 2);
      ctx.fill();
    }
    // Identical orange centre circles
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.arc(lx, cy, cr, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(rx, cy, cr, 0, Math.PI * 2); ctx.fill();

    if (prove) {
      ctx.strokeStyle = '#0ea5e9';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(lx - cr, cy - cr); ctx.lineTo(rx + cr, cy - cr);
      ctx.moveTo(lx - cr, cy + cr); ctx.lineTo(rx + cr, cy + cr);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#0284c7';
      ctx.font = '700 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Caliper Proof: Both orange circles have radius ${Math.round(cr)} px!`, w * 0.5, 22);
    }
  } else if (il.id === 'ponzo') {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, w, h);
    // Converging railway tracks
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w * 0.14, h * 0.92); ctx.lineTo(w * 0.44, h * 0.1);
    ctx.moveTo(w * 0.86, h * 0.92); ctx.lineTo(w * 0.56, h * 0.1);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#475569';
    for (let i = 0; i < 8; i++) {
      const k = i / 7;
      const y = h * (0.14 + k * 0.76);
      const half = w * (0.07 + k * 0.30);
      ctx.beginPath(); ctx.moveTo(w * 0.5 - half, y); ctx.lineTo(w * 0.5 + half, y); ctx.stroke();
    }
    const barW = w * 0.24;
    ctx.fillStyle = '#facc15';
    ctx.fillRect(w * 0.5 - barW / 2, h * 0.28, barW, 14);
    ctx.fillRect(w * 0.5 - barW / 2, h * 0.72, barW, 14);

    if (prove) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - barW / 2, h * 0.18); ctx.lineTo(w * 0.5 - barW / 2, h * 0.86);
      ctx.moveTo(w * 0.5 + barW / 2, h * 0.18); ctx.lineTo(w * 0.5 + barW / 2, h * 0.86);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#7dd3fc';
      ctx.font = '700 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Both yellow bars are the exact same width!', w * 0.5, 22);
    }
  } else if (il.id === 'hermann') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    const cols = 6, rows = 4;
    const gap = 12;
    const bw = (w - gap * (cols + 1)) / cols;
    const bh = (h - gap * (rows + 1)) / rows;
    ctx.fillStyle = '#111827';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillRect(gap + c * (bw + gap), gap + r * (bh + gap), bw, bh);
      }
    }
    if (prove) {
      // Mask out everything except one intersection to prove it is pure white!
      ctx.fillStyle = 'rgba(225, 71, 103, 0.88)';
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      ctx.arc(gap + 2 * (bw + gap) - gap / 2, gap + 2 * (bh + gap) - gap / 2, 30, 0, Math.PI * 2, true);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '700 14px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Spotlight Proof: Pure White — No Grey Dots!', w * 0.5, 26);
    }
  } else if (il.id === 'blind-spot') {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);
    const cy = h * 0.5;
    // Left cross (+)
    const cx = w * 0.2;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy); ctx.lineTo(cx + 16, cy);
    ctx.moveTo(cx, cy - 16); ctx.lineTo(cx, cy + 16);
    ctx.stroke();

    // Moving golden dot on the right
    const dx = w * clamp(state.blindDotX, 0.35, 0.92);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(dx, cy, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('1) Cover LEFT eye  •  2) Stare at +  •  3) Slide dot until it vanishes!', w * 0.5, 28);
    if (prove) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(cx, cy + 34); ctx.lineTo(dx, cy + 34);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#7dd3fc';
      ctx.fillText('Optic nerve blind spot sits ~15° toward the outer side of your vision!', w * 0.5, h - 22);
    }
  }
}

function renderSightLab() {
  const il = ILLUSIONS[state.illusionIdx];
  const canvasWrap = h('div', { class: 'hs-canvas-wrap' });
  const selector = h('div', { class: 'hs-chips' }, ...ILLUSIONS.map((item, idx) =>
    h('button', {
      type: 'button',
      class: 'hs-chip',
      'aria-pressed': String(state.illusionIdx === idx),
      onclick: () => {
        state.illusionIdx = idx;
        state.proveIt = false;
        sfx('tap');
        renderSightLab();
      },
    }, `${idx + 1}. ${item.name}`),
  ));

  const blindSlider = il.id === 'blind-spot' && h('div', { style: 'display:grid;gap:4px' },
    h('label', { style: 'font-weight:700;font-size:.88rem' }, `Dot Distance Slider (${Math.round(state.blindDotX * 100)}%)`),
    h('input', {
      type: 'range', class: 'hs-slider', min: 35, max: 92, value: Math.round(state.blindDotX * 100),
      oninput: (e) => { state.blindDotX = Number(e.target.value) / 100; },
    }),
  );

  bodyBox.replaceChildren(
    h('div', { class: 'hs-grid' },
      h('div', { class: 'hs-card' },
        h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap' },
          h('h2', `👁️ ${il.name}`),
          sayButton(() => `${il.name}. ${il.prompt} ${state.proveIt ? il.proof : ''}`),
        ),
        canvasWrap,
        blindSlider,
        h('div', { class: 'row', style: 'gap:8px' },
          button(state.proveIt ? 'Hide Proof Ruler' : '📏 Prove It!', () => {
            state.proveIt = !state.proveIt;
            sfx(state.proveIt ? 'magic' : 'tap');
            renderSightLab();
          }, { class: 'btn' }),
          button('Next Illusion →', () => {
            state.illusionIdx = (state.illusionIdx + 1) % ILLUSIONS.length;
            state.proveIt = false;
            sfx('page');
            renderSightLab();
          }, { class: 'btn soft' }),
        ),
      ),
      h('div', { class: 'hs-card' },
        h('h2', 'Choose an Illusion (8)'),
        selector,
        h('div', { class: 'hs-box' }, h('strong', 'Look closely: '), il.prompt),
        state.proveIt && h('div', { class: 'hs-box', style: 'background:#dcfce7;border-color:#86efac;color:#14532d' },
          h('strong', 'Brain Science Proof: '), il.proof,
        ),
      ),
    ),
  );

  stage(canvasWrap, drawIllusion);
}

// ================= 2. HEARING LAB =================
function renderHearingLab() {
  const waveWrap = h('div', { class: 'hs-canvas-wrap', style: 'height:170px' });
  const animal = ANIMAL_HEARING[state.selectedAnimal];

  function playStereoRound() {
    const sides = [-1, 0, 1];
    const target = sides[Math.floor(Math.random() * 3)];
    state.stereoTarget = target;
    const pool = ['bird', 'bell-bike', 'frog', 'owl', 'cat'];
    const name = pool[Math.floor(Math.random() * pool.length)];
    sfx(name, { pan: target * 0.92, vol: 0.95 });
    state.stereoMsg = 'Listen carefully! Did that sound come from Left, Middle, or Right?';
    renderHearingLab();
  }

  function guessStereo(side) {
    if (state.stereoTarget === null) {
      toast('Press "Play Mystery Sound" first!', 2000);
      return;
    }
    if (side === state.stereoTarget) {
      state.stereoScore++;
      state.stereoTarget = null;
      state.stereoMsg = '🎉 Spot on! Your two ears timed the sound wave perfectly!';
      sfx('good');
    } else {
      state.stereoMsg = 'Close! Press "Play Mystery Sound" to listen again (headphones make it super clear!).';
      sfx('bad');
    }
    renderHearingLab();
  }

  const freqLabel = h('strong', `${state.freq} Hz (${state.freq < 300 ? 'Low Bass' : state.freq < 1200 ? 'Mid Pitch' : 'High Squeak'})`);

  const animalBars = ANIMAL_HEARING.map((an, idx) => {
    // Log scale from 10 Hz to 200,000 Hz
    const lo = ((Math.log10(an.min) - 1) / (Math.log10(200000) - 1)) * 100;
    const hi = ((Math.log10(an.max) - 1) / (Math.log10(200000) - 1)) * 100;
    return h('div', {
      class: 'hs-animal-row',
      style: `cursor:pointer;padding:4px 6px;border-radius:10px;background:${state.selectedAnimal === idx ? '#fce7f3' : 'transparent'}`,
      onclick: () => { state.selectedAnimal = idx; sfx('tap'); renderHearingLab(); },
    },
      h('span', { style: 'font-weight:700' }, `${an.icon} ${an.name}`),
      h('div', { class: 'hs-bar-bg' },
        h('div', { class: 'hs-bar-fill', style: `left:${lo.toFixed(1)}%;width:${Math.max(4, hi - lo).toFixed(1)}%;background:${an.color}` }),
      ),
      h('span', { style: 'font-size:.76rem;color:#6b465c;text-align:right' }, `${an.max >= 1000 ? `${Math.round(an.max / 1000)}k` : an.max} Hz`),
    );
  });

  bodyBox.replaceChildren(
    h('div', { class: 'hs-grid' },
      h('div', { class: 'hs-card' },
        h('h2', '〰️ Pitch & Frequency Wave Lab'),
        waveWrap,
        h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap' },
          freqLabel,
          button('🔊 Play Tone', () => { beep(state.freq, 0.35, { type: 'sine', vol: 0.1 }); }, { class: 'btn', style: 'min-height:40px;font-size:.9rem' }),
        ),
        h('input', {
          type: 'range', class: 'hs-slider', min: 110, max: 3000, step: 10, value: state.freq,
          oninput: (e) => {
            state.freq = Number(e.target.value);
            freqLabel.textContent = `${state.freq} Hz (${state.freq < 300 ? 'Low Bass' : state.freq < 1200 ? 'Mid Pitch' : 'High Squeak'})`;
          },
        }),
        h('h2', { style: 'margin-top:6px' }, `🎧 Stereo Sound-Finder (Score: ${state.stereoScore})`),
        h('div', { class: 'hs-box' }, state.stereoMsg),
        button('🔊 Play Mystery Sound', playStereoRound, { class: 'btn' }),
        h('div', { class: 'hs-bushes' },
          h('button', { type: 'button', class: 'hs-bush', onclick: () => guessStereo(-1) }, '🌿', 'Left Bush'),
          h('button', { type: 'button', class: 'hs-bush', onclick: () => guessStereo(0) }, '🌳', 'Middle Bush'),
          h('button', { type: 'button', class: 'hs-bush', onclick: () => guessStereo(1) }, '🌿', 'Right Bush'),
        ),
      ),
      h('div', { class: 'hs-card' },
        h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
          h('h2', '🐾 Animal Hearing Chart'),
          sayButton(() => `${animal.name}. ${animal.fact}`),
        ),
        h('p', { style: 'margin:0;font-size:.88rem;color:#6b465c' }, 'Tap any animal to compare infrasound, human hearing, and ultrasound!'),
        h('div', { style: 'display:grid;gap:6px' }, ...animalBars),
        h('div', { class: 'hs-box' },
          h('strong', `${animal.icon} ${animal.name} (${animal.min} Hz – ${animal.max.toLocaleString()} Hz): `),
          animal.fact,
        ),
      ),
    ),
  );

  stage(waveWrap, (ctx, w, h, dt) => {
    if (!calm) animT += dt;
    ctx.fillStyle = '#191326';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();

    const cycles = 1.5 + (state.freq - 110) / 220;
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const y = h / 2 + Math.sin((x / w) * cycles * Math.PI * 2 - animT * 6) * (h * 0.34);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillText(`Higher frequency = tighter, faster sound waves! (${state.freq} cycles/sec)`, 12, 22);
  });
}

// ================= 3. TOUCH LAB =================
function renderTouchLab() {
  const zone = TOUCH_ZONES.find((z) => z.id === state.touchZoneId) ?? TOUCH_ZONES[0];
  const tex = TEXTURES.find((t) => t.id === state.textureId) ?? TEXTURES[0];
  const feelsTwo = state.caliperMm >= zone.thresholdMm;
  const skinWrap = h('div', { class: 'hs-canvas-wrap', style: 'height:230px' });

  bodyBox.replaceChildren(
    h('div', { class: 'hs-grid' },
      h('div', { class: 'hs-card' },
        h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
          h('h2', '✋ Two-Point Nerve Map'),
          sayButton(() => `${zone.name}. ${zone.desc}`),
        ),
        skinWrap,
        h('label', { style: 'font-weight:700;font-size:.9rem;display:flex;justify-content:space-between' },
          h('span', 'Caliper Pin Spacing'),
          h('span', `${state.caliperMm} mm`),
        ),
        h('input', {
          type: 'range', class: 'hs-slider', min: 2, max: 46, value: state.caliperMm,
          oninput: (e) => { state.caliperMm = Number(e.target.value); renderTouchLab(); },
        }),
        h('div', { class: 'hs-box', style: `background:${feelsTwo ? '#dcfce7' : '#fef3c7'};border-color:${feelsTwo ? '#86efac' : '#fde047'}` },
          h('strong', feelsTwo ? '✌️ Brain feels TWO separate touches!' : '☝️ Brain feels ONLY ONE touch!'),
          h('p', { style: 'margin:4px 0 0' }, `${zone.name} needs pins at least ${zone.thresholdMm} mm apart to tell two touches apart (${zone.density}).`),
        ),
      ),
      h('div', { class: 'hs-card' },
        h('h2', 'Tap a Skin Zone'),
        h('div', { class: 'hs-zones' }, ...TOUCH_ZONES.map((z) =>
          h('button', {
            type: 'button',
            class: 'hs-zone',
            'aria-pressed': String(state.touchZoneId === z.id),
            onclick: () => { state.touchZoneId = z.id; sfx('tap'); renderTouchLab(); },
          }, z.name, h('small', `Threshold: ${z.thresholdMm} mm`)),
        )),
        h('h2', { style: 'margin-top:6px' }, '🧊 Warm, Cold & Bumpy Textures'),
        h('div', { class: 'hs-chips' }, ...TEXTURES.map((t) =>
          h('button', {
            type: 'button',
            class: 'hs-chip alt',
            'aria-pressed': String(state.textureId === t.id),
            onclick: () => { state.textureId = t.id; sfx('squish'); renderTouchLab(); },
          }, `${t.icon} ${t.name}`),
        )),
        h('div', { class: 'hs-box' },
          h('strong', `${tex.icon} ${tex.name} — ${tex.temp}, ${tex.feel}`),
          h('div', { style: 'color:#be123c;font-weight:700;margin-top:3px' }, `Firing: ${tex.receptor}`),
          h('p', { style: 'margin:4px 0 0' }, tex.desc),
        ),
      ),
    ),
  );

  stage(skinWrap, (ctx, w, h, dt) => {
    if (!calm) animT += dt;
    // Draw cross-section of skin + nerve endings + caliper pins!
    ctx.fillStyle = '#fef2f2';
    ctx.fillRect(0, 0, w, h);
    // Epidermis & Dermis layers
    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(0, h * 0.44, w, h * 0.16);
    ctx.fillStyle = '#fda4af';
    ctx.fillRect(0, h * 0.60, w, h * 0.40);

    // Draw receptor density dots spaced according to zone.thresholdMm
    const spacingPx = Math.max(12, zone.thresholdMm * 3.2);
    const pinSepPx = state.caliperMm * 3.2;
    const p1 = w * 0.5 - pinSepPx / 2;
    const p2 = w * 0.5 + pinSepPx / 2;

    for (let x = spacingPx / 2; x < w; x += spacingPx) {
      const active = Math.abs(x - p1) < spacingPx * 0.55 || Math.abs(x - p2) < spacingPx * 0.55;
      // Nerve stem
      ctx.strokeStyle = active ? '#facc15' : '#9f1239';
      ctx.lineWidth = active ? 3.5 : 2;
      ctx.beginPath();
      ctx.moveTo(x, h * 0.52);
      ctx.lineTo(x, h);
      ctx.stroke();
      // Receptor bulb
      ctx.fillStyle = active ? '#fde047' : '#be123c';
      ctx.beginPath();
      ctx.arc(x, h * 0.52, active ? 7 : 4.5, 0, Math.PI * 2);
      ctx.fill();
      if (active && !calm) {
        const pulseY = h * 0.52 + ((animT * 90) % (h * 0.48));
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(x, pulseY, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Draw 2 caliper pins gently touching skin top
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(p1, h * 0.14); ctx.lineTo(p1, h * 0.44);
    ctx.moveTo(p2, h * 0.14); ctx.lineTo(p2, h * 0.44);
    ctx.moveTo(p1, h * 0.14); ctx.lineTo(p2, h * 0.14);
    ctx.stroke();

    ctx.fillStyle = '#1e293b';
    ctx.font = '700 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${zone.name} Skin Cross-Section (${state.caliperMm} mm apart)`, w * 0.5, 22);
  });
}

// ================= 4. SMELL & TASTE FLAVOUR MIXER =================
function renderFlavourLab() {
  const result = describeFlavour(state.pickedTastes, state.pickedAromas, state.noseBlocked);

  function toggleItem(list, id, maxLen) {
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else {
      if (list.length >= maxLen) list.shift();
      list.push(id);
    }
    sfx('pop');
    renderFlavourLab();
  }

  bodyBox.replaceChildren(
    h('div', { class: 'hs-grid' },
      h('div', { class: 'hs-card' },
        h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap' },
          h('h2', `👅 ${result.title}`),
          sayButton(() => `${result.title}. ${result.summary}`),
        ),
        h('div', {
          class: 'hs-box',
          style: state.noseBlocked
            ? 'background:#f1f5f9;border-color:#94a3b8;color:#334155'
            : 'background:#fef3c7;border-color:#f59e0b;color:#451a03',
        },
          h('div', { style: 'font-size:1.8rem;margin-bottom:4px' }, state.noseBlocked ? '🤧 Nose Pinched Shut!' : '😋 Retronasal Smell Wide Open!'),
          h('p', { style: 'margin:0' }, result.summary),
        ),
        h('div', { class: 'row', style: 'gap:8px' },
          button(state.noseBlocked ? '👃 Unpinch Nose!' : '🤧 Pinch Nose (Blocked Nose Test)', () => {
            state.noseBlocked = !state.noseBlocked;
            sfx(state.noseBlocked ? 'squish' : 'sparkle');
            renderFlavourLab();
          }, { class: state.noseBlocked ? 'btn' : 'btn big' }),
          button('Clear Spoon', () => {
            state.pickedTastes = [];
            state.pickedAromas = [];
            sfx('whoosh');
            renderFlavourLab();
          }, { class: 'btn soft' }),
        ),
        h('div', { class: 'hs-box', style: 'background:#f0fdf4;border-color:#86efac;color:#14532d' },
          h('strong', 'Try a secret recipe: '),
          'Sweet + Strawberry + Vanilla • Sweet + Sour + Lemon • Salty + Umami + Basil + Garlic • Sweet + Apple + Cinnamon!',
        ),
      ),
      h('div', { class: 'hs-card' },
        h('h2', '1. Pick Basic Tastes (5 on Tongue)'),
        h('div', { class: 'hs-chips' }, ...TASTES.map((t) =>
          h('button', {
            type: 'button',
            class: 'hs-chip',
            'aria-pressed': String(state.pickedTastes.includes(t.id)),
            onclick: () => toggleItem(state.pickedTastes, t.id, 3),
          }, `${t.icon} ${t.name}`),
        )),
        h('h2', { style: 'margin-top:6px' }, '2. Add Aromas (12 in Nose)'),
        h('div', { class: 'hs-chips' }, ...AROMAS.map((a) =>
          h('button', {
            type: 'button',
            class: 'hs-chip alt',
            'aria-pressed': String(state.pickedAromas.includes(a.id)),
            onclick: () => toggleItem(state.pickedAromas, a.id, 3),
          }, `${a.icon} ${a.name}`),
        )),
      ),
    ),
  );
}

// ================= 5. SENSES TRIVIA (24 CARDS) =================
function renderTriviaLab() {
  const cats = ['All', 'Sight', 'Hearing', 'Touch', 'Smell', 'Taste'];
  const list = state.triviaFilter === 'All'
    ? TRIVIA_CARDS
    : TRIVIA_CARDS.filter((c) => c.sense === state.triviaFilter);
  const idx = clamp(state.triviaIdx, 0, list.length - 1);
  state.triviaIdx = idx;
  const card = list[idx];

  bodyBox.replaceChildren(
    h('div', { class: 'hs-card' },
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap' },
        h('h2', `🃏 Card ${card.id} / ${TRIVIA_CARDS.length} (${card.sense})`),
        sayButton(() => `${card.q} ${state.triviaPicked !== null ? card.fact : ''}`),
      ),
      h('div', { class: 'hs-chips' }, ...cats.map((c) =>
        h('button', {
          type: 'button',
          class: 'hs-chip',
          'aria-pressed': String(state.triviaFilter === c),
          onclick: () => {
            state.triviaFilter = c;
            state.triviaIdx = 0;
            state.triviaPicked = null;
            sfx('tap');
            renderTriviaLab();
          },
        }, c),
      )),
      h('div', { class: 'hs-box', style: 'font-size:1.1rem;font-weight:700' }, card.q),
      h('div', { class: 'hs-choices' }, ...card.choices.map((ch, ci) => {
        let cls = 'hs-choice';
        if (state.triviaPicked !== null) {
          if (ci === card.ans) cls += ' right';
          else if (ci === state.triviaPicked) cls += ' wrong';
        }
        return h('button', {
          type: 'button',
          class: cls,
          onclick: () => {
            if (state.triviaPicked !== null) return;
            state.triviaPicked = ci;
            if (ci === card.ans) {
              const fresh = !triviaDone.has(card.id);
              triviaDone.add(card.id);
              save.set('triviaDone', [...triviaDone]);
              if (fresh && triviaDone.size === TRIVIA_CARDS.length) {
                sound.win();
                toast('All 24 Senses Trivia cards mastered! Sensory Scientist!', 4500);
              } else {
                sfx('good');
              }
              renderTop();
              renderTabs();
            } else {
              sfx('bad');
            }
            renderTriviaLab();
          },
        }, ch);
      })),
      state.triviaPicked !== null && h('div', { class: 'hs-box', style: 'background:#dcfce7;border-color:#86efac;color:#14532d' },
        h('strong', state.triviaPicked === card.ans ? '✓ Brilliant! ' : '💡 Good try! '),
        card.fact,
      ),
      h('div', { class: 'row', style: 'gap:8px' },
        button('← Previous Card', () => {
          state.triviaIdx = (idx - 1 + list.length) % list.length;
          state.triviaPicked = null;
          sfx('page');
          renderTriviaLab();
        }, { class: 'btn soft' }),
        button('Next Card →', () => {
          state.triviaIdx = (idx + 1) % list.length;
          state.triviaPicked = null;
          sfx('page');
          renderTriviaLab();
        }, { class: 'btn' }),
      ),
    ),
  );
}

function renderView() {
  renderTop();
  renderTabs();
  if (state.tab === 'sight') renderSightLab();
  else if (state.tab === 'hearing') renderHearingLab();
  else if (state.tab === 'touch') renderTouchLab();
  else if (state.tab === 'flavour') renderFlavourLab();
  else renderTriviaLab();
}

renderView();
