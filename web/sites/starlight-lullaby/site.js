import { h, $, ready, save, keep, open, stage, audio, button, toast, rnd, calm } from '/shared/fort.js';
import { sfx, music, ambience } from '/shared/sounds.js';

await ready;
const main = $('#main');

const SCENES = [
  { id: 'fireflies', name: 'Glowing Fireflies', icon: '✨' },
  { id: 'clouds', name: 'Drifting Clouds', icon: '☁️' },
  { id: 'shooting', name: 'Shooting Stars', icon: '🌠' },
  { id: 'moonboat', name: 'Moon Boat', icon: '🌙' },
  { id: 'aurora', name: 'Aurora Sleep', icon: '🌌' },
];

const CHORD_MODES = [
  {
    id: 'dreamy',
    name: 'Dreamy C Major',
    chords: [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 392.00], // G6
    ],
  },
  {
    id: 'moonbeam',
    name: 'Moonbeam Lydian',
    chords: [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 392.00], // G
      [220.00, 261.63, 329.63, 440.00], // Am
      [261.63, 329.63, 392.00, 523.25], // C
    ],
  },
  {
    id: 'pentatonic',
    name: 'Sleepy Pentatonic',
    chords: [
      [261.63, 293.66, 329.63, 392.00],
      [220.00, 261.63, 293.66, 392.00],
      [196.00, 261.63, 329.63, 440.00],
      [261.63, 329.63, 392.00, 523.25],
    ],
  },
  {
    id: 'waltz',
    name: 'Cradle Waltz',
    chords: [
      [233.08, 293.66, 349.23, 466.16], // Bb
      [174.61, 220.00, 261.63, 349.23], // F
      [196.00, 233.08, 293.66, 392.00], // Gm7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
    ],
  },
];

const PRESETS = [
  {
    name: 'Rainy Cabin',
    icon: '🌧️',
    scene: 'fireflies',
    chordMode: 'dreamy',
    inst: { musicbox: 45, harp: 55, celesta: 35 },
    amb: { rain: 65, fire: 45, waves: 0, crickets: 0, wind: 20 },
  },
  {
    name: 'Moonlit Meadow',
    icon: '🌙',
    scene: 'moonboat',
    chordMode: 'pentatonic',
    inst: { musicbox: 60, harp: 40, celesta: 50 },
    amb: { rain: 0, fire: 0, waves: 0, crickets: 55, wind: 25 },
  },
  {
    name: 'Ocean Cradle',
    icon: '🌊',
    scene: 'clouds',
    chordMode: 'waltz',
    inst: { musicbox: 30, harp: 65, celesta: 45 },
    amb: { rain: 0, fire: 0, waves: 70, crickets: 0, wind: 20 },
  },
  {
    name: 'Starry Aurora',
    icon: '🌌',
    scene: 'aurora',
    chordMode: 'moonbeam',
    inst: { musicbox: 55, harp: 35, celesta: 70 },
    amb: { rain: 20, fire: 0, waves: 25, crickets: 20, wind: 35 },
  },
  {
    name: 'Hearth & Harp',
    icon: '🔥',
    scene: 'shooting',
    chordMode: 'dreamy',
    inst: { musicbox: 25, harp: 75, celesta: 30 },
    amb: { rain: 25, fire: 70, waves: 0, crickets: 0, wind: 15 },
  },
];

const saved = await save.get('starlight_lullaby_v1', null);

// Declare ALL mutable variables, audio nodes, and timers before any functions
let skyStage = null;
let skyTime = 0;
let playing = false;
let audioEngine = null;
let chordTimerId = null;
let ambientTickId = null;
let sleepTickId = null;
let chordStep = 0;
let noteStep = 0;
let timerTotalSec = 0;
let timerLeftSec = 0;
let fadeFactor = 1;
let ripples = [];
let shootingStars = [];

const bgStars = Array.from({ length: 78 }, (_, i) => ({
  x: ((i * 73 + 17) % 100) / 100,
  y: ((i * 41 + 9) % 78) / 100,
  r: 0.9 + (i % 4) * 0.55,
  p: i * 0.85,
  tint: i % 5 === 0 ? '#b7d4ff' : i % 7 === 0 ? '#ffd8b0' : '#fff7dc',
}));

const fireflies = Array.from({ length: 26 }, (_, i) => ({
  x: ((i * 61) % 100) / 100,
  y: 0.34 + ((i * 29) % 58) / 100,
  vx: rnd(-0.012, 0.012),
  vy: rnd(-0.008, 0.008),
  p: i * 1.3,
}));

const state = {
  mixName: saved?.mixName || 'Cozy Starlight Mix',
  scene: saved?.scene || 'fireflies',
  chordMode: saved?.chordMode || 'dreamy',
  expanded: false,
  inst: saved?.inst || { musicbox: 55, harp: 50, celesta: 40 },
  amb: saved?.amb || { rain: 40, fire: 25, waves: 0, crickets: 35, wind: 15 },
  timerMin: 0, // 0 = continuous, or 5, 10, 15, 30
};

const persist = () => save.set('starlight_lullaby_v1', {
  mixName: state.mixName,
  scene: state.scene,
  chordMode: state.chordMode,
  inst: state.inst,
  amb: state.amb,
});

// ---- Web Audio Lullaby & Cozy Ambient Synthesizer ----
function createNoiseBuffer(ac, seconds = 4) {
  const len = Math.floor(ac.sampleRate * seconds);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const out = buf.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.950 * b2 + white * 0.048;
    out[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.02) * 1.4));
  }
  return buf;
}

function initAudioEngine() {
  if (audioEngine) return audioEngine;
  const ac = audio();

  const master = ac.createGain();
  master.gain.setValueAtTime(0.001, ac.currentTime);
  const warmth = ac.createBiquadFilter();
  warmth.type = 'lowpass';
  warmth.frequency.value = 5200;
  const comp = ac.createDynamicsCompressor();
  comp.threshold.value = -10;
  comp.ratio.value = 6;
  master.connect(warmth).connect(comp).connect(ac.destination);

  const noiseBuf = createNoiseBuffer(ac, 5);
  const makeLoopNoise = (filterType, freq, q = 0.8) => {
    const src = ac.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const flt = ac.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.value = freq;
    flt.Q.value = q;
    const g = ac.createGain();
    g.gain.value = 0;
    src.connect(flt).connect(g).connect(master);
    src.start();
    return { src, flt, g };
  };

  // 1. Gentle Rain
  const rain = makeLoopNoise('bandpass', 1450, 0.55);

  // 2. Hearth Fire (low warm rumble)
  const fire = makeLoopNoise('lowpass', 240, 0.7);

  // 3. Ocean Waves (LFO swells low-pass surf)
  const waves = makeLoopNoise('lowpass', 420, 0.6);
  const waveLfo = ac.createOscillator();
  const waveLfoGain = ac.createGain();
  waveLfo.type = 'sine';
  waveLfo.frequency.value = 0.11;
  waveLfoGain.gain.value = 210;
  waveLfo.connect(waveLfoGain).connect(waves.flt.frequency);
  waveLfo.start();

  // 4. Soft Wind (slowly drifting bandpass)
  const wind = makeLoopNoise('bandpass', 540, 2.2);
  const windLfo = ac.createOscillator();
  const windLfoGain = ac.createGain();
  windLfo.type = 'sine';
  windLfo.frequency.value = 0.08;
  windLfoGain.gain.value = 180;
  windLfo.connect(windLfoGain).connect(wind.flt.frequency);
  windLfo.start();

  // 5. Crickets gain bus (pulsed gently in ambientTick)
  const cricketsGain = ac.createGain();
  cricketsGain.gain.value = 0;
  cricketsGain.connect(master);

  audioEngine = { ac, master, rain, fire, waves, wind, cricketsGain };
  return audioEngine;
}

function syncAmbientLevels() {
  if (!audioEngine) return;
  const { ac, master, rain, fire, waves, wind, cricketsGain } = audioEngine;
  const t = ac.currentTime;
  const targetMaster = playing ? 0.85 * fadeFactor : 0.0001;
  master.gain.setTargetAtTime(targetMaster, t, 0.25);

  rain.g.gain.setTargetAtTime((state.amb.rain / 100) * 0.28, t, 0.15);
  fire.g.gain.setTargetAtTime((state.amb.fire / 100) * 0.42, t, 0.15);
  waves.g.gain.setTargetAtTime((state.amb.waves / 100) * 0.34, t, 0.15);
  wind.g.gain.setTargetAtTime((state.amb.wind / 100) * 0.22, t, 0.15);
  cricketsGain.gain.setTargetAtTime((state.amb.crickets / 100) * 0.12, t, 0.15);
}

function playMusicBoxNote(freq, vol) {
  if (!audioEngine || vol <= 0.01) return;
  const { ac, master } = audioEngine;
  const t = ac.currentTime;
  const o1 = ac.createOscillator();
  const o2 = ac.createOscillator();
  const g = ac.createGain();
  o1.type = 'sine';
  o2.type = 'sine';
  o1.frequency.setValueAtTime(freq * 2, t);
  o2.frequency.setValueAtTime(freq * 4, t);
  const g2 = ac.createGain();
  g2.gain.value = 0.18;

  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol * 0.14, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);

  o1.connect(g);
  o2.connect(g2).connect(g);
  g.connect(master);
  o1.start(t);
  o2.start(t);
  o1.stop(t + 2.3);
  o2.stop(t + 2.3);
}

function playHarpNote(freq, vol) {
  if (!audioEngine || vol <= 0.01) return;
  const { ac, master } = audioEngine;
  const t = ac.currentTime;
  const o = ac.createOscillator();
  const f = ac.createBiquadFilter();
  const g = ac.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(freq, t);
  f.type = 'lowpass';
  f.frequency.setValueAtTime(1600, t);
  f.frequency.exponentialRampToValueAtTime(340, t + 2.1);

  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol * 0.19, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);

  o.connect(f).connect(g).connect(master);
  o.start(t);
  o.stop(t + 2.5);
}

function playCelestaNote(freq, vol) {
  if (!audioEngine || vol <= 0.01) return;
  const { ac, master } = audioEngine;
  const t = ac.currentTime;
  const o1 = ac.createOscillator();
  const o2 = ac.createOscillator();
  const g = ac.createGain();
  const g2 = ac.createGain();
  o1.type = 'sine';
  o2.type = 'sine';
  o1.frequency.setValueAtTime(freq * 1.5, t);
  o2.frequency.setValueAtTime(freq * 3, t);
  g2.gain.value = 0.12;

  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol * 0.13, t + 0.12);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 3.1);

  o1.connect(g);
  o2.connect(g2).connect(g);
  g.connect(master);
  o1.start(t);
  o2.start(t);
  o1.stop(t + 3.2);
  o2.stop(t + 3.2);
}

function playCricketChirp() {
  if (!audioEngine || !playing || state.amb.crickets < 5) return;
  const { ac, cricketsGain } = audioEngine;
  const t = ac.currentTime;
  for (let k = 0; k < 3; k++) {
    const start = t + k * 0.07;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = 'sine';
    o.frequency.value = 3950 + (k % 2) * 140;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(0.22, start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 0.055);
    o.connect(g).connect(cricketsGain);
    o.start(start);
    o.stop(start + 0.06);
  }
}

function playFireCrackle() {
  if (!audioEngine || !playing || state.amb.fire < 8) return;
  const { ac, master } = audioEngine;
  const t = ac.currentTime;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(600 + Math.random() * 900, t);
  o.frequency.exponentialRampToValueAtTime(120, t + 0.025);
  const v = (state.amb.fire / 100) * 0.045;
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + 0.035);
}

function stepLullabyNote() {
  if (!playing) return;
  const mode = CHORD_MODES.find((m) => m.id === state.chordMode) || CHORD_MODES[0];
  const chord = mode.chords[chordStep % mode.chords.length];
  const noteIdx = noteStep % chord.length;
  const freq = chord[noteIdx];

  if (state.inst.harp > 0) {
    playHarpNote(freq, state.inst.harp / 100);
  }
  if (state.inst.musicbox > 0 && (noteStep % 2 === 0 || Math.random() < 0.55)) {
    const mbFreq = chord[(noteIdx + 1) % chord.length];
    playMusicBoxNote(mbFreq, state.inst.musicbox / 100);
  }
  if (state.inst.celesta > 0 && noteIdx === 0) {
    playCelestaNote(chord[2], state.inst.celesta / 100);
  }

  noteStep += 1;
  if (noteStep % 4 === 0) chordStep += 1;
}

function startPlayback() {
  // Politely hush the default fort loop so the family's lullaby chords shine cleanly
  music(null);
  ambience(null);
  initAudioEngine();
  if (audioEngine.ac.state === 'suspended') audioEngine.ac.resume();
  playing = true;
  fadeFactor = 1;
  syncAmbientLevels();

  if (chordTimerId) clearInterval(chordTimerId);
  if (ambientTickId) clearInterval(ambientTickId);

  stepLullabyNote();
  chordTimerId = setInterval(stepLullabyNote, 1350);
  ambientTickId = setInterval(() => {
    if (!playing) return;
    if (Math.random() < 0.45) playCricketChirp();
    if (Math.random() < 0.5) playFireCrackle();
  }, 1100);

  if (state.timerMin > 0 && timerLeftSec <= 0) {
    startSleepTimer(state.timerMin);
  }
  render();
}

function stopPlayback(silent = false) {
  playing = false;
  if (chordTimerId) { clearInterval(chordTimerId); chordTimerId = null; }
  if (ambientTickId) { clearInterval(ambientTickId); ambientTickId = null; }
  syncAmbientLevels();
  if (!silent) render();
}

function startSleepTimer(minutes) {
  state.timerMin = minutes;
  if (sleepTickId) { clearInterval(sleepTickId); sleepTickId = null; }
  if (minutes <= 0) {
    timerTotalSec = 0;
    timerLeftSec = 0;
    fadeFactor = 1;
    syncAmbientLevels();
    render();
    return;
  }
  timerTotalSec = minutes * 60;
  timerLeftSec = timerTotalSec;
  fadeFactor = 1;
  syncAmbientLevels();

  sleepTickId = setInterval(() => {
    if (!playing) return;
    timerLeftSec = Math.max(0, timerLeftSec - 1);
    // Gentle 30-second fade-out at the end
    if (timerLeftSec <= 30) {
      fadeFactor = Math.max(0.02, timerLeftSec / 30);
      syncAmbientLevels();
    }
    const readEl = $('#sleep-read');
    if (readEl) readEl.textContent = formatCountdown(timerLeftSec);
    if (timerLeftSec <= 0) {
      clearInterval(sleepTickId);
      sleepTickId = null;
      stopPlayback(false);
      toast('Sweet dreams! Your Starlight Lullaby gently faded out.');
    }
  }, 1000);
  render();
}

function formatCountdown(sec) {
  if (!sec || sec <= 0) return 'Continuous';
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')} left`;
}

// ---- Starry Ceiling Projector Canvas ----
function drawSkyProjector(ctx, w, hgt, dt) {
  skyTime += dt;
  const dim = playing ? (0.35 + 0.65 * fadeFactor) : 0.92;

  // Deep night gradient
  const sky = ctx.createLinearGradient(0, 0, 0, hgt);
  if (state.scene === 'aurora') {
    sky.addColorStop(0, '#071126');
    sky.addColorStop(0.55, '#122248');
    sky.addColorStop(1, '#101433');
  } else if (state.scene === 'moonboat') {
    sky.addColorStop(0, '#0a102b');
    sky.addColorStop(0.62, '#1c285e');
    sky.addColorStop(1, '#0e1d44');
  } else {
    sky.addColorStop(0, '#090d24');
    sky.addColorStop(0.6, '#1a2152');
    sky.addColorStop(1, '#131638');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, hgt);

  // Twinkling starfield across all scenes
  for (const s of bgStars) {
    const tw = calm ? 0.72 : (0.32 + 0.68 * Math.abs(Math.sin(skyTime * 1.15 + s.p)));
    ctx.fillStyle = s.tint;
    ctx.globalAlpha = tw * dim;
    ctx.beginPath();
    ctx.arc(s.x * w, s.y * hgt, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Scene-specific visuals
  if (state.scene === 'aurora') {
    const bands = [
      { y: 0.28, c1: 'rgba(84,235,190,0.34)', c2: 'rgba(130,110,255,0.22)', spd: 0.35 },
      { y: 0.42, c1: 'rgba(162,120,255,0.3)', c2: 'rgba(255,130,195,0.2)', spd: -0.28 },
      { y: 0.54, c1: 'rgba(95,215,255,0.26)', c2: 'rgba(90,240,185,0.18)', spd: 0.22 },
    ];
    for (const b of bands) {
      const grad = ctx.createLinearGradient(0, hgt * (b.y - 0.18), 0, hgt * (b.y + 0.2));
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.5, b.c1);
      grad.addColorStop(0.8, b.c2);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.globalAlpha = dim;
      ctx.beginPath();
      ctx.moveTo(0, hgt);
      for (let x = 0; x <= w; x += 22) {
        const wave = Math.sin(x * 0.008 + (calm ? 0 : skyTime * b.spd)) * 28 + Math.cos(x * 0.015 - (calm ? 0 : skyTime * 0.2)) * 12;
        ctx.lineTo(x, hgt * b.y + wave);
      }
      ctx.lineTo(w, hgt);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Soft pine silhouette
    ctx.fillStyle = '#070b1c';
    ctx.fillRect(0, hgt * 0.84, w, hgt * 0.16);
  } else if (state.scene === 'clouds') {
    // Smiling crescent moon
    ctx.save();
    ctx.globalAlpha = dim;
    ctx.fillStyle = '#ffe9a6';
    ctx.beginPath();
    ctx.arc(w * 0.78, hgt * 0.26, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#131a45';
    ctx.beginPath();
    ctx.arc(w * 0.78 + 11, hgt * 0.26 - 5, 26, 0, Math.PI * 2);
    ctx.fill();
    // Velvet drifting clouds
    for (let i = 0; i < 6; i++) {
      const cx = ((i * 0.22 + (calm ? 0 : skyTime * (0.009 + (i % 3) * 0.004))) % 1.25 - 0.12) * w;
      const cy = hgt * (0.34 + (i % 3) * 0.21);
      ctx.fillStyle = i % 2 ? 'rgba(130, 146, 220, 0.24)' : 'rgba(190, 175, 240, 0.18)';
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.arc(cx + 30, cy - 10, 42, 0, Math.PI * 2);
      ctx.arc(cx + 66, cy, 32, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else if (state.scene === 'shooting') {
    if (!calm && Math.random() < dt * 0.9 && shootingStars.length < 4) {
      shootingStars.push({
        x: rnd(0.15, 0.95) * w,
        y: rnd(0.06, 0.36) * hgt,
        vx: -rnd(190, 320),
        vy: rnd(80, 150),
        life: 1.1,
      });
    }
    shootingStars = shootingStars.filter((st) => {
      st.life -= dt;
      st.x += st.vx * dt;
      st.y += st.vy * dt;
      if (st.life <= 0) return false;
      ctx.save();
      ctx.globalAlpha = Math.min(1, st.life) * dim;
      const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 0.22, st.y - st.vy * 0.22);
      grad.addColorStop(0, '#fff7cc');
      grad.addColorStop(1, 'rgba(255,247,204,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.vx * 0.22, st.y - st.vy * 0.22);
      ctx.stroke();
      ctx.fillStyle = '#fff9d6';
      ctx.beginPath();
      ctx.arc(st.x, st.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return true;
    });
    // Gentle constellation lines
    ctx.save();
    ctx.strokeStyle = `rgba(180, 204, 255, ${(0.28 * dim).toFixed(2)})`;
    ctx.lineWidth = 1.5;
    const pts = [[0.2, 0.35], [0.28, 0.28], [0.36, 0.34], [0.43, 0.24], [0.5, 0.31]];
    ctx.beginPath();
    pts.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(px * w, py * hgt); else ctx.lineTo(px * w, py * hgt); });
    ctx.stroke();
    ctx.restore();
  } else if (state.scene === 'moonboat') {
    // Shimmering night sea
    const waterY = hgt * 0.66;
    const wg = ctx.createLinearGradient(0, waterY, 0, hgt);
    wg.addColorStop(0, '#16275c');
    wg.addColorStop(1, '#09102b');
    ctx.fillStyle = wg;
    ctx.fillRect(0, waterY, w, hgt - waterY);

    // Moonlit shimmer lines
    ctx.strokeStyle = `rgba(255, 238, 170, ${(0.32 * dim).toFixed(2)})`;
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const sy = waterY + 14 + i * 16;
      const sway = calm ? 0 : Math.sin(skyTime * 1.4 + i) * 14;
      const rw = 64 - i * 7;
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - rw + sway, sy);
      ctx.lineTo(w * 0.5 + rw + sway, sy);
      ctx.stroke();
    }

    // Gently rocking golden crescent moon boat
    const bx = w * 0.5 + (calm ? 0 : Math.sin(skyTime * 0.45) * 26);
    const by = waterY - 8 + (calm ? 0 : Math.sin(skyTime * 1.3) * 5);
    const rot = calm ? 0 : Math.sin(skyTime * 1.1) * 0.08;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(rot);
    ctx.globalAlpha = dim;
    ctx.fillStyle = '#ffe48f';
    ctx.beginPath();
    ctx.arc(0, -14, 34, 0.18 * Math.PI, 0.82 * Math.PI, false);
    ctx.quadraticCurveTo(0, 6, -28, 4);
    ctx.closePath();
    ctx.fill();
    // Little star lantern hanging from prow
    ctx.strokeStyle = '#ffd97a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(28, -2);
    ctx.lineTo(28, 10);
    ctx.stroke();
    ctx.fillStyle = '#fff5b8';
    ctx.beginPath();
    ctx.arc(28, 12, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    // Glowing Fireflies over rolling dark hills
    ctx.fillStyle = '#0e1430';
    ctx.beginPath();
    ctx.moveTo(0, hgt);
    for (let x = 0; x <= w; x += 24) {
      ctx.lineTo(x, hgt * 0.72 + Math.sin(x * 0.008) * 18);
    }
    ctx.lineTo(w, hgt);
    ctx.fill();

    // Crescent moon
    ctx.save();
    ctx.globalAlpha = dim;
    ctx.fillStyle = '#ffe9a3';
    ctx.beginPath();
    ctx.arc(w * 0.84, hgt * 0.22, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#12183f';
    ctx.beginPath();
    ctx.arc(w * 0.84 + 9, hgt * 0.22 - 4, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    for (const f of fireflies) {
      if (!calm) {
        f.x = (f.x + f.vx * dt + 1) % 1;
        f.y += Math.sin(skyTime * 0.9 + f.p) * dt * 0.02;
        if (f.y < 0.22) f.y = 0.22;
        if (f.y > 0.88) f.y = 0.88;
      }
      const glow = (0.3 + 0.7 * Math.abs(Math.sin(skyTime * 1.6 + f.p))) * dim;
      const fx = f.x * w;
      const fy = f.y * hgt;
      const rg = ctx.createRadialGradient(fx, fy, 1, fx, fy, 16);
      rg.addColorStop(0, `rgba(255, 240, 145, ${glow.toFixed(2)})`);
      rg.addColorStop(1, 'rgba(255, 240, 145, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(fx, fy, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 250, 210, ${glow.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Interactive tap starlight ripples
  ripples = ripples.filter((rp) => {
    rp.life -= dt;
    rp.r += dt * 44;
    if (rp.life <= 0) return false;
    ctx.save();
    ctx.strokeStyle = `rgba(255, 236, 168, ${(rp.life * 0.7 * dim).toFixed(2)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    return true;
  });
}

function handleSkyTap(e) {
  const cv = skyStage?.canvas;
  if (!cv) return;
  const r = cv.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  ripples.push({ x, y, r: 6, life: 1.1 });

  initAudioEngine();
  if (audioEngine.ac.state === 'suspended') audioEngine.ac.resume();
  const mode = CHORD_MODES.find((m) => m.id === state.chordMode) || CHORD_MODES[0];
  const notes = mode.chords[chordStep % mode.chords.length];
  const note = notes[Math.floor((x / Math.max(1, r.width)) * notes.length) % notes.length];
  // Ensure master is audible for the gentle tap chime even if loop is paused
  if (!playing) {
    audioEngine.master.gain.setTargetAtTime(0.6, audioEngine.ac.currentTime, 0.05);
  }
  playMusicBoxNote(note, 0.7);
}

function applyPreset(p) {
  state.mixName = p.name;
  state.scene = p.scene;
  state.chordMode = p.chordMode;
  state.inst = { ...p.inst };
  state.amb = { ...p.amb };
  persist();
  syncAmbientLevels();
  sfx('twinkle');
  toast(`Loaded "${p.name}" bedtime mix!`);
  if (!playing) startPlayback();
  else render();
}

function makeMixThumb() {
  const cv = document.createElement('canvas');
  cv.width = 640;
  cv.height = 380;
  const c = cv.getContext('2d');
  drawSkyProjector(c, 640, 300, 0);
  c.fillStyle = '#151a40';
  c.fillRect(0, 300, 640, 80);
  c.fillStyle = '#ffe6a3';
  c.font = '400 24px "Bagel Fat One", Andika, sans-serif';
  c.textAlign = 'center';
  c.fillText(state.mixName.slice(0, 34), 320, 336);
  const sc = SCENES.find((s) => s.id === state.scene) || SCENES[0];
  c.fillStyle = '#cfd8ff';
  c.font = '700 15px Andika, sans-serif';
  c.fillText(`${sc.icon} ${sc.name}  •  Music Box ${state.inst.musicbox}% • Harp ${state.inst.harp}% • Celesta ${state.inst.celesta}%`, 320, 364);
  return cv.toDataURL('image/png');
}

async function saveBedtimeMix() {
  const thumb = makeMixThumb();
  const res = await keep('lullabymix', {
    title: state.mixName || 'Cozy Bedtime Mix',
    thumb,
    data: {
      mixName: state.mixName,
      scene: state.scene,
      chordMode: state.chordMode,
      inst: { ...state.inst },
      amb: { ...state.amb },
    },
  });
  if (res) {
    state.mixName = res.title;
    persist();
    render();
  }
}

async function openSavedMix() {
  const item = await open('lullabymix');
  if (!item?.data) return;
  const d = item.data;
  state.mixName = item.title || d.mixName || 'Saved Bedtime Mix';
  if (d.scene) state.scene = d.scene;
  if (d.chordMode) state.chordMode = d.chordMode;
  if (d.inst) state.inst = { ...state.inst, ...d.inst };
  if (d.amb) state.amb = { ...state.amb, ...d.amb };
  persist();
  syncAmbientLevels();
  sfx('magic');
  if (!playing) startPlayback();
  else render();
}

function makeFader(label, val, onChange) {
  const valSpan = h('span', { style: 'color:#ffe6a3' }, `${val}%`);
  const box = h('div', { class: `fader ${val > 0 ? 'active' : ''}` },
    h('div', { class: 'fader-top' }, h('span', label), valSpan),
    h('input', {
      type: 'range',
      min: '0',
      max: '100',
      value: String(val),
      oninput: (e) => {
        const n = Number(e.target.value);
        valSpan.textContent = `${n}%`;
        box.classList.toggle('active', n > 0);
        onChange(n);
      },
    }),
  );
  return box;
}

function render() {
  if (skyStage) {
    skyStage.running = false;
    skyStage = null;
  }

  const stageHost = h('div', { class: 'sky-stage', onclick: handleSkyTap });

  const projector = h('div', { class: `projector ${state.expanded ? 'expanded' : ''}` },
    stageHost,
    h('div', { class: 'sky-overlay' },
      h('span', { class: 'sky-pill' }, '✨ Tap the night sky for sleepy chimes'),
      button(state.expanded ? '↙ Exit Nightlight View' : '🌌 Ceiling Projector View', () => {
        state.expanded = !state.expanded;
        sfx('pop');
        render();
      }, { class: 'btn soft', style: 'min-height:38px;padding:.25em .9em;font-size:.86rem;pointer-events:auto;background:#121638dd;color:#ffe6a3' }),
    ),
    h('div', { class: 'sky-bar' },
      h('div', { class: 'scene-row' },
        SCENES.map((sc) => h('button', {
          type: 'button',
          class: 'scene-btn',
          'aria-pressed': String(state.scene === sc.id),
          onclick: () => { state.scene = sc.id; persist(); sfx('twinkle'); render(); },
        }, `${sc.icon} ${sc.name}`)),
      ),
      button(playing ? '⏸ Pause Lullaby' : '▶ Play Starlight Mix', () => {
        if (playing) stopPlayback();
        else startPlayback();
      }, { class: 'btn play-hero' }),
    ),
  );

  if (state.expanded) {
    main.replaceChildren(projector);
    skyStage = stage(stageHost, drawSkyProjector);
    return;
  }

  const topBar = h('div', { class: 'sl-top' },
    h('h1', 'Starlight Lullaby Mixer'),
    h('div', { class: 'row' },
      button('🎒 Save Mix', saveBedtimeMix, { class: 'btn soft' }),
      button('📂 Saved Mixes', openSavedMix, { class: 'btn soft' }),
    ),
  );

  const timerBar = h('div', { class: 'timer-box' },
    h('div', null,
      h('div', { style: 'font-weight:700;font-size:.88rem;opacity:.85' }, '🌙 Gentle Fade-Out Sleep Timer'),
      h('div', { id: 'sleep-read', class: 'timer-read' }, formatCountdown(timerLeftSec)),
    ),
    h('div', { class: 'row' },
      [0, 5, 10, 15, 30].map((m) => button(m === 0 ? 'Off' : `${m} min`, () => {
        startSleepTimer(m);
        sfx('pop');
        if (m > 0) toast(`Sleep timer set for ${m} minutes with gentle fade-out.`);
      }, {
        class: 'btn soft',
        'aria-pressed': String(state.timerMin === m),
        style: 'min-height:40px;padding:.3em .85em;font-size:.9rem',
      })),
    ),
  );

  const presetsPanel = h('div', { class: 'panel' },
    h('div', { class: 'row', style: 'justify-content:space-between' },
      h('h3', '💫 One-Tap Bedtime Presets'),
      h('input', {
        value: state.mixName,
        maxlength: 40,
        placeholder: 'Name your mix...',
        style: 'max-width:240px;min-height:40px;background:#111536;color:#fff;border-color:#8f9eff44',
        oninput: (e) => { state.mixName = e.target.value; persist(); },
      }),
    ),
    h('div', { class: 'preset-row' },
      PRESETS.map((p) => h('button', {
        type: 'button',
        class: 'preset-btn',
        onclick: () => applyPreset(p),
      }, `${p.icon} ${p.name}`)),
    ),
  );

  const instPanel = h('div', { class: 'panel' },
    h('h2', '🎼 Soothing Lullaby Chords'),
    h('div', { class: 'scene-row' },
      CHORD_MODES.map((m) => h('button', {
        type: 'button',
        class: 'scene-btn',
        'aria-pressed': String(state.chordMode === m.id),
        onclick: () => { state.chordMode = m.id; persist(); sfx('chime'); render(); },
      }, m.name)),
    ),
    h('div', { class: 'slider-list' },
      makeFader('🎵 Music Box (crystalline plucks)', state.inst.musicbox, (v) => { state.inst.musicbox = v; persist(); }),
      makeFader('🪕 Warm Harp (soft arpeggios)', state.inst.harp, (v) => { state.inst.harp = v; persist(); }),
      makeFader('🔔 Soft Celesta (dreamy bells)', state.inst.celesta, (v) => { state.inst.celesta = v; persist(); }),
    ),
  );

  const ambPanel = h('div', { class: 'panel' },
    h('h2', '🌿 Cozy Night Ambient Layers'),
    h('div', { class: 'slider-list' },
      makeFader('🌧️ Gentle Rain', state.amb.rain, (v) => { state.amb.rain = v; persist(); syncAmbientLevels(); }),
      makeFader('🔥 Hearth Fire', state.amb.fire, (v) => { state.amb.fire = v; persist(); syncAmbientLevels(); }),
      makeFader('🌊 Ocean Waves', state.amb.waves, (v) => { state.amb.waves = v; persist(); syncAmbientLevels(); }),
      makeFader('🦗 Night Crickets', state.amb.crickets, (v) => { state.amb.crickets = v; persist(); syncAmbientLevels(); }),
      makeFader('🍃 Soft Wind', state.amb.wind, (v) => { state.amb.wind = v; persist(); syncAmbientLevels(); }),
    ),
  );

  main.replaceChildren(h('div', { class: 'sl-wrap' },
    topBar,
    projector,
    timerBar,
    presetsPanel,
    h('div', { class: 'mix-grid' }, instPanel, ambPanel),
  ));

  skyStage = stage(stageHost, drawSkyProjector);
}

addEventListener('pagehide', () => stopPlayback(true));

render();
