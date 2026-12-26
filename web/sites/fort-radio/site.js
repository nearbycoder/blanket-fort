import { h, $, ready, stage, button, save, sayButton, clamp, calm, pick } from '/shared/fort.js';
import { sfx, music, ambience, level, setLevel } from '/shared/sounds.js';
import { STATIONS, SOUNDBOARD, SCRIPT_CATS, SCRIPTS } from './stations.js';

await ready;
const main = $('#main');

// State
const saved = await save.get('radio', null);
let stationIdx = clamp(saved?.stationIdx ?? 0, 0, STATIONS.length - 1);
let radioOn = false;
let musicVol = clamp(saved?.musicVol ?? Math.max(0.45, level.music || 0.5), 0, 1);
let airVol = clamp(saved?.airVol ?? 0.35, 0, 1);
let scriptCat = 'All';
let scriptIdx = saved?.scriptIdx ?? 0;

let dialPos = stationIdx; // smooth interpolated needle position
let eqBars = new Float32Array(18);
let hitPulse = 0;
let t = 0;

function store() {
  save.set('radio', { stationIdx, musicVol, airVol, scriptIdx });
}

function applyAudio(announce = false) {
  const st = STATIONS[stationIdx];
  if (!radioOn) {
    music(null);
    ambience(null);
    return;
  }
  if (musicVol > 0.01) {
    setLevel('music', musicVol);
    music(st.song);
  } else {
    music(null);
  }
  if (st.air && airVol > 0.01) {
    ambience(st.air, airVol * 0.45);
  } else {
    ambience(null);
  }
  if (announce) {
    sfx('click-switch', { vol: 0.45 });
  }
}

function tuneTo(idx, quiet = false) {
  const next = ((idx % STATIONS.length) + STATIONS.length) % STATIONS.length;
  const changed = next !== stationIdx;
  stationIdx = next;
  if (!radioOn) radioOn = true;
  if (changed && !quiet) {
    sfx('whoosh', { vol: 0.25, rate: 1.6 });
    hitPulse = 0.7;
  }
  applyAudio(false);
  renderRadioUI();
  store();
}

function togglePower() {
  radioOn = !radioOn;
  sfx('click-switch', { vol: 0.6 });
  if (radioOn) {
    hitPulse = 0.9;
    applyAudio(false);
  } else {
    music(null);
    ambience(null);
  }
  renderRadioUI();
}

function triggerBoard(item, btnEl) {
  sfx(item.sfx, { vol: 0.85 });
  hitPulse = 1.2;
  if (btnEl) {
    btnEl.classList.add('hit');
    setTimeout(() => btnEl.classList.remove('hit'), 180);
  }
}

// ---------- Canvas Glowing Amber FM Dial & Live Equalizer
function drawDial(ctx, w, hh, dt) {
  t += dt;
  dialPos += (stationIdx - dialPos) * Math.min(1, dt * 10);
  hitPulse = Math.max(0, hitPulse - dt * 2.4);
  const st = STATIONS[stationIdx];

  // Warm backlit vacuum-tube radio glass
  const bg = ctx.createLinearGradient(0, 0, 0, hh);
  if (radioOn) {
    bg.addColorStop(0, '#3a2414');
    bg.addColorStop(0.5, '#543518');
    bg.addColorStop(1, '#26170c');
  } else {
    bg.addColorStop(0, '#1c1714');
    bg.addColorStop(1, '#120f0d');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, hh);

  // Subtle warm glow behind the dial when ON
  if (radioOn) {
    const g = ctx.createRadialGradient(w * 0.5, hh * 0.5, 10, w * 0.5, hh * 0.5, w * 0.56);
    g.addColorStop(0, st.color + '44');
    g.addColorStop(0.6, '#ffbe5522');
    g.addColorStop(1, '#00000000');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, hh);
  }

  // Live Equalizer Bars in the lower half!
  const n = eqBars.length;
  const padX = 22;
  const eqW = (w - padX * 2) / n;
  const eqBase = hh - 16;
  const eqMax = hh * 0.44;
  for (let i = 0; i < n; i++) {
    let target = 0.06;
    if (radioOn) {
      const volBoost = clamp(musicVol * 0.75 + (st.air ? airVol * 0.35 : 0), 0.12, 1);
      const wave = calm
        ? 0.42 + 0.16 * Math.sin(i * 0.65)
        : 0.35 + 0.35 * Math.sin(t * (3.2 + st.energy * 3.8) + i * 0.85) + 0.25 * Math.cos(t * 6.4 - i * 1.3);
      target = clamp(wave * (0.4 + st.energy * 0.6) * volBoost + hitPulse * (0.45 + 0.25 * Math.sin(i * 1.4)), 0.08, 1);
    }
    eqBars[i] += (target - eqBars[i]) * Math.min(1, dt * (calm ? 3 : 12));
    const bh = eqBars[i] * eqMax;
    const x = padX + i * eqW + 3;
    const bw = Math.max(4, eqW - 6);
    ctx.fillStyle = radioOn ? st.color + 'cc' : '#4a3d34';
    ctx.beginPath();
    ctx.roundRect(x, eqBase - bh, bw, bh, 4);
    ctx.fill();
    if (radioOn) {
      ctx.fillStyle = '#fff5cc';
      ctx.fillRect(x, eqBase - bh, bw, 3.5);
    }
  }

  // FM Frequency Scale across the upper half
  const scaleY = 42;
  const x0 = 28, x1 = w - 28;
  ctx.strokeStyle = radioOn ? '#ffe199cc' : '#6c5a4a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0, scaleY);
  ctx.lineTo(x1, scaleY);
  ctx.stroke();

  STATIONS.forEach((sItem, i) => {
    const u = i / (STATIONS.length - 1);
    const x = x0 + u * (x1 - x0);
    const active = i === stationIdx && radioOn;
    ctx.strokeStyle = active ? '#fff4b8' : (radioOn ? '#f2c672aa' : '#5c4c3e');
    ctx.lineWidth = active ? 3 : 1.6;
    ctx.beginPath();
    ctx.moveTo(x, scaleY - (active ? 14 : 9));
    ctx.lineTo(x, scaleY + (active ? 14 : 8));
    ctx.stroke();

    // Show frequency ticks cleanly (every other on narrow phones, all on wide screens)
    if (w > 580 || i % 2 === 0 || i === stationIdx) {
      ctx.fillStyle = active ? '#fff6c4' : (radioOn ? '#f5d292cc' : '#665648');
      ctx.font = `${active ? '700 12px' : '700 10px'} Andika, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(sItem.freq.toFixed(1), x, scaleY - 19);
    }
  });

  // Glowing Red Tuning Needle!
  const nu = dialPos / (STATIONS.length - 1);
  const nx = x0 + nu * (x1 - x0);
  ctx.strokeStyle = radioOn ? '#ff5545' : '#8a4038';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(nx, 14);
  ctx.lineTo(nx, hh - 10);
  ctx.stroke();
  if (radioOn) {
    ctx.fillStyle = '#fff0a8';
    ctx.beginPath();
    ctx.arc(nx, scaleY, 5.5, 0, 7);
    ctx.fill();
  }

  // Callsign badge top-right
  ctx.fillStyle = radioOn ? '#ffe18e' : '#7a6858';
  ctx.font = '700 13px Andika, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(radioOn ? `${st.freq.toFixed(1)} FM · ${st.call}` : 'RADIO OFF — PRESS POWER OR PICK A STATION', w - 16, hh - 20);
}

// ---------- Build Page UI
const powerBtn = h('button', { class: 'on-air', type: 'button', onclick: togglePower }, h('span', { class: 'dot' }), h('span', { class: 'lbl' }, 'OFF AIR'));
const dialFrame = h('div', { class: 'dial-frame' });
const stationNameEl = h('h2');
const stationSubEl = h('p');
const presetsEl = h('div', { class: 'presets' });

const musicRange = h('input', {
  type: 'range', min: 0, max: 100, value: Math.round(musicVol * 100), 'aria-label': 'Music volume',
  oninput: () => {
    musicVol = Number(musicRange.value) / 100;
    musicValEl.textContent = `${Math.round(musicVol * 100)}%`;
    applyAudio(false);
    store();
  },
});
const musicValEl = h('span', `${Math.round(musicVol * 100)}%`);

const airRange = h('input', {
  type: 'range', min: 0, max: 100, value: Math.round(airVol * 100), 'aria-label': 'Ambience volume',
  oninput: () => {
    airVol = Number(airRange.value) / 100;
    airValEl.textContent = `${Math.round(airVol * 100)}%`;
    applyAudio(false);
    store();
  },
});
const airValEl = h('span', `${Math.round(airVol * 100)}%`);
const airNameEl = h('span', 'Cosy Ambience');

const sfxGrid = h('div', { class: 'sfx-grid' });
const boardBtns = SOUNDBOARD.map((item) => {
  const b = h('button', {
    class: 'sfx-btn', type: 'button', style: `--c:${item.color}`,
    onclick: () => triggerBoard(item, b),
  }, item.label, item.key && h('small', `[${item.key}]`));
  return b;
});
sfxGrid.append(...boardBtns);

// Broadcast Script Prompter
const scriptTabs = h('div', { class: 'script-tabs' });
const prompterBox = h('div', { class: 'prompter' });

function filteredScripts() {
  return scriptCat === 'All' ? SCRIPTS : SCRIPTS.filter((s) => s.cat === scriptCat);
}

function renderPrompter() {
  const list = filteredScripts();
  scriptIdx = ((scriptIdx % list.length) + list.length) % list.length;
  const sc = list[scriptIdx];

  scriptTabs.replaceChildren(...SCRIPT_CATS.map((cat) =>
    button(cat, () => {
      scriptCat = cat;
      scriptIdx = 0;
      sfx('tick');
      renderPrompter();
      store();
    }, { class: 'btn', 'aria-pressed': String(scriptCat === cat) })
  ));

  prompterBox.replaceChildren(
    h('div', { class: 'prompter-head' },
      h('div',
        h('span', { class: 'tag' }, `${sc.cat} · ${scriptIdx + 1} of ${list.length}`),
        h('h3', { style: 'margin-top:4px' }, sc.title)
      ),
      sayButton(() => `${sc.title}. ${sc.text}`)
    ),
    h('p', sc.text),
    h('div', { class: 'prompter-foot' },
      button(sc.cueLabel, () => {
        sfx(sc.cue, { vol: 0.85 });
        hitPulse = 1.1;
      }, { class: 'btn cue' }),
      h('div', { class: 'row', style: 'gap:6px' },
        button('Prev', () => { scriptIdx = (scriptIdx - 1 + list.length) % list.length; sfx('page'); renderPrompter(); store(); }, { class: 'btn soft' }),
        button('Random', () => { scriptIdx = Math.floor(Math.random() * list.length); sfx('shuffle'); renderPrompter(); store(); }, { class: 'btn soft' }),
        button('Next', () => { scriptIdx = (scriptIdx + 1) % list.length; sfx('page'); renderPrompter(); store(); }, { class: 'btn soft' })
      )
    )
  );
}

function renderRadioUI() {
  const st = STATIONS[stationIdx];
  powerBtn.classList.toggle('live', radioOn);
  powerBtn.querySelector('.lbl').textContent = radioOn ? 'ON AIR' : 'TURN RADIO ON';
  stationNameEl.textContent = `${st.freq.toFixed(1)} FM — ${st.name}`;
  stationSubEl.textContent = `Host: ${st.dj} · ${st.blurb}`;
  airNameEl.textContent = st.air ? `Ambience: ${st.air[0].toUpperCase() + st.air.slice(1)}` : 'Ambience: Pure Music';
  airRange.disabled = !st.air;

  presetsEl.replaceChildren(...STATIONS.map((s, i) =>
    h('button', {
      class: 'preset', type: 'button',
      'aria-pressed': String(radioOn && i === stationIdx),
      onclick: () => tuneTo(i),
    }, h('span', s.name), h('small', `${s.freq.toFixed(1)} FM · ${s.dj}`))
  ));
}

main.append(
  h('div', { class: 'studio' },
    h('div', { class: 'head' },
      h('h1', 'Blanket Fort Radio'),
      powerBtn
    ),
    h('section', { class: 'cabinet' },
      dialFrame,
      h('div', { class: 'tuner-row' },
        button('◀ Tune', () => tuneTo(stationIdx - 1), { class: 'btn soft' }),
        h('div', { class: 'station-info' }, stationNameEl, stationSubEl),
        h('div', { class: 'dial-nav' },
          button('Surprise Me', () => tuneTo(Math.floor(Math.random() * STATIONS.length)), { class: 'btn soft' }),
          button('Tune ▶', () => tuneTo(stationIdx + 1), { class: 'btn' })
        )
      ),
      h('div', { class: 'faders' },
        h('label', { class: 'fader' }, h('div', { class: 'fader-top' }, h('span', 'Music Volume'), musicValEl), musicRange),
        h('label', { class: 'fader' }, h('div', { class: 'fader-top' }, airNameEl, airValEl), airRange)
      ),
      presetsEl
    ),
    h('div', { class: 'lower' },
      h('section', { class: 'panel' },
        h('h2', 'DJ Soundboard (16 Sounds)'),
        sfxGrid
      ),
      h('section', { class: 'panel' },
        h('h2', 'Broadcast Script Prompter (24 Scripts)'),
        scriptTabs,
        prompterBox
      )
    )
  )
);

// Mount dial canvas & interactive scrubbing along the frequency dial!
const dialStage = stage(dialFrame, drawDial);
const dcv = dialStage.canvas;
let scrubbing = false;
function scrubTo(e) {
  const r = dcv.getBoundingClientRect();
  const u = clamp((e.clientX - r.left - 28) / Math.max(1, r.width - 56), 0, 1);
  const idx = Math.round(u * (STATIONS.length - 1));
  if (idx !== stationIdx || !radioOn) tuneTo(idx);
}
dcv.addEventListener('pointerdown', (e) => {
  scrubbing = true;
  dcv.setPointerCapture(e.pointerId);
  scrubTo(e);
  e.preventDefault();
});
dcv.addEventListener('pointermove', (e) => { if (scrubbing) scrubTo(e); });
for (const ev of ['pointerup', 'pointercancel']) dcv.addEventListener(ev, () => { scrubbing = false; });

// Keyboard shortcuts 1-9 for soundboard
addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  const idx = SOUNDBOARD.findIndex((b) => b.key && b.key === e.key);
  if (idx >= 0) triggerBoard(SOUNDBOARD[idx], boardBtns[idx]);
});

addEventListener('pagehide', () => {
  music(null);
  ambience(null);
});

renderRadioUI();
renderPrompter();
