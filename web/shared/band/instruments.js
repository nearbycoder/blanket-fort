// Synthesised instruments, shared buffers, and master bus for Blanket Fort.
// Pure Web Audio API, zero external assets, zero top-level AudioContext work.

const CACHE = new WeakMap();
const MAX_VOICES = 24;

// Deterministic PRNG for building repeatable reverb impulses & noise buffers.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getResources(ctx) {
  let res = CACHE.get(ctx);
  if (res) return res;

  const sr = ctx.sampleRate;
  const rand = mulberry32(0x464f5254); // 'FORT'

  // 1. White noise buffer (2 s)
  const noiseLen = Math.floor(sr * 2);
  const whiteNoise = ctx.createBuffer(1, noiseLen, sr);
  const wn = whiteNoise.getChannelData(0);
  for (let i = 0; i < noiseLen; i++) wn[i] = rand() * 2 - 1;

  // 2. Warm pink-ish noise buffer (2 s) for brushes, breath, soft shakers
  const pinkNoise = ctx.createBuffer(1, noiseLen, sr);
  const pn = pinkNoise.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < noiseLen; i++) {
    const w = rand() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.96900 * b2 + w * 0.1538520;
    b3 = 0.86650 * b3 + w * 0.3104856;
    b4 = 0.55000 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.0168980;
    pn[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
    b6 = w * 0.115926;
  }

  // 3. Warm cosy blanket-fort stereo reverb impulse (1.45 s, low-pass damped)
  const irLen = Math.floor(sr * 1.45);
  const reverbIR = ctx.createBuffer(2, irLen, sr);
  const preDelay = Math.floor(sr * 0.014);
  for (let ch = 0; ch < 2; ch++) {
    const data = reverbIR.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < irLen; i++) {
      if (i < preDelay) { data[i] = 0; continue; }
      const t = (i - preDelay) / (irLen - preDelay);
      // Smooth early-reflection bloom + gentle exponential tail
      const env = Math.pow(1 - t, 2.7) * Math.min(1, (i - preDelay) / (sr * 0.025));
      const raw = (rand() * 2 - 1) * env;
      // Progressive lowpass damping so tail stays warm & never metallic
      const alpha = 0.24 * (1 - t * 0.65);
      lp += alpha * (raw - lp);
      data[i] = lp * 1.55;
    }
  }

  // 4. Soft limiter waveshaper curve: linear up to ~0.58, gently saturates toward 0.84 (-1.5 dBFS ceiling)
  const curveLen = 1024;
  const limiterCurve = new Float32Array(curveLen);
  const ceiling = 0.84;
  for (let i = 0; i < curveLen; i++) {
    const x = (i / (curveLen - 1)) * 2 - 1;
    limiterCurve[i] = ceiling * Math.tanh(x / ceiling);
  }

  // 5. Custom PeriodicWaves (cached once per ctx; CPU-light and rich!)
  const makeWave = (harmonics) => {
    const real = new Float32Array(harmonics.length + 1);
    const imag = new Float32Array(harmonics.length + 1);
    for (let i = 0; i < harmonics.length; i++) imag[i + 1] = harmonics[i];
    return ctx.createPeriodicWave(real, imag, { disableNormalization: false });
  };

  // 25% duty pulse (band-limited to 11 harmonics for smooth non-fatiguing chiptune)
  const pulse25H = [];
  for (let n = 1; n <= 11; n++) pulse25H.push((Math.sin(n * Math.PI * 0.25) / n) * (1 - n * 0.04));
  const waves = {
    pulse25: makeWave(pulse25H),
    rhodes: makeWave([1.0, 0.28, 0.14, 0.05, 0.03, 0.02]),
    harp: makeWave([1.0, 0.52, 0.28, 0.15, 0.08, 0.04, 0.02]),
    ukulele: makeWave([1.0, 0.62, 0.34, 0.18, 0.10, 0.05]),
    accordion: makeWave([1.0, 0.45, 0.55, 0.22, 0.28, 0.12, 0.10, 0.04]),
    bassoon: makeWave([0.45, 1.0, 0.72, 0.42, 0.24, 0.14, 0.08, 0.05]),
    horn: makeWave([1.0, 0.75, 0.52, 0.36, 0.24, 0.14, 0.08]),
    clav: makeWave([0.7, 0.9, 0.65, 0.48, 0.32, 0.20, 0.12, 0.07]),
    woodwind: makeWave([1.0, 0.22, 0.15, 0.05, 0.03]),
    bassWarm: makeWave([1.0, 0.42, 0.15, 0.06]),
  };

  res = { whiteNoise, pinkNoise, reverbIR, limiterCurve, waves };
  CACHE.set(ctx, res);
  return res;
}

// Create the shared master processing bus with reverb, gentle delay, EQ warmth,
// glue compressor, and soft-clipping ceiling limiter.
export function createMasterBus(ctx, destination, initialVolume = 1) {
  const res = getResources(ctx);

  const dryIn = ctx.createGain();
  const wetIn = ctx.createGain();
  const delayIn = ctx.createGain();

  // Warm reverb return
  const convolver = ctx.createConvolver();
  convolver.buffer = res.reverbIR;
  const revFilter = ctx.createBiquadFilter();
  revFilter.type = 'lowpass';
  revFilter.frequency.value = 3200;
  const revGain = ctx.createGain();
  revGain.gain.value = 0.9;
  wetIn.connect(convolver).connect(revFilter).connect(revGain);

  // Gentle warm filtered echo return (for space, deep, sparkles)
  const delayNode = ctx.createDelay(1.0);
  delayNode.delayTime.value = 0.34;
  const delayFb = ctx.createGain();
  delayFb.gain.value = 0.32;
  const delayLP = ctx.createBiquadFilter();
  delayLP.type = 'lowpass';
  delayLP.frequency.value = 2000;
  const delayOut = ctx.createGain();
  delayOut.gain.value = 0.75;
  delayIn.connect(delayNode);
  delayNode.connect(delayLP);
  delayLP.connect(delayFb);
  delayFb.connect(delayNode);
  delayLP.connect(delayOut);

  // Summing -> Sub cleanup -> Gentle warm high-shelf -> Compressor -> Soft Limiter -> Master
  const sum = ctx.createGain();
  dryIn.connect(sum);
  revGain.connect(sum);
  delayOut.connect(sum);

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 30;
  hp.Q.value = 0.7;

  const warmth = ctx.createBiquadFilter();
  warmth.type = 'highshelf';
  warmth.frequency.value = 6200;
  warmth.gain.value = -2.8;

  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.knee.value = 18;
  comp.ratio.value = 3.2;
  comp.attack.value = 0.012;
  comp.release.value = 0.18;

  const limiter = ctx.createWaveShaper();
  limiter.curve = res.limiterCurve;
  limiter.oversample = 'none'; // CPU-friendly on Raspberry Pi 4

  const master = ctx.createGain();
  master.gain.value = Math.max(0, initialVolume);

  sum.connect(hp).connect(warmth).connect(comp).connect(limiter).connect(master).connect(destination);

  let destroyed = false;
  return {
    dryIn,
    wetIn,
    delayIn,
    delayNode,
    delayFb,
    master,
    setVolume(v, now = ctx.currentTime) {
      if (destroyed) return;
      const clamped = Math.max(0, Math.min(2, v));
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(clamped, now, 0.03);
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      for (const n of [dryIn, wetIn, delayIn, convolver, revFilter, revGain, delayNode, delayFb, delayLP, delayOut, sum, hp, warmth, comp, limiter, master]) {
        try { n.disconnect(); } catch { /* already disconnected */ }
      }
    },
  };
}

// Create a per-song voice engine routed through the song's own dry/wet/delay outputs.
// Tracks simultaneous voices accurately in both live and offline contexts.
export function createInstruments(ctx, outDry, outWet, outDelay) {
  const res = getResources(ctx);
  const activeEnds = [];

  // Shared 5-position pan bank so notes never allocate per-note StereoPannerNodes (Pi 4 friendly!)
  const panPositions = [-0.45, -0.22, 0, 0.22, 0.45];
  const hasPanner = typeof ctx.createStereoPanner === 'function';
  const panBuses = panPositions.map((pos) => {
    if (!hasPanner || pos === 0) return outDry;
    const p = ctx.createStereoPanner();
    p.pan.value = pos;
    p.connect(outDry);
    return p;
  });

  function pickPanBus(pan) {
    if (!hasPanner || Math.abs(pan) < 0.08) return panBuses[2];
    if (pan <= -0.34) return panBuses[0];
    if (pan < 0) return panBuses[1];
    if (pan >= 0.34) return panBuses[4];
    return panBuses[3];
  }

  function claimVoice(t, endTime, priority = 1) {
    // Prune finished voices
    for (let i = activeEnds.length - 1; i >= 0; i--) {
      if (activeEnds[i] <= t) activeEnds.splice(i, 1);
    }
    if (activeEnds.length >= MAX_VOICES) return false;
    if (priority === 0 && activeEnds.length >= MAX_VOICES - 4) return false;
    activeEnds.push(endTime);
    return true;
  }

  function route(node, dryAmt = 1, wetAmt = 0.22, delayAmt = 0, pan = 0) {
    const dryTarget = pickPanBus(pan);
    if (dryAmt > 0) {
      if (dryAmt >= 0.95) node.connect(dryTarget);
      else { const g = ctx.createGain(); g.gain.value = dryAmt; node.connect(g).connect(dryTarget); }
    }
    if (wetAmt > 0 && outWet) {
      const g = ctx.createGain(); g.gain.value = wetAmt; node.connect(g).connect(outWet);
    }
    if (delayAmt > 0 && outDelay) {
      const g = ctx.createGain(); g.gain.value = delayAmt; node.connect(g).connect(outDelay);
    }
  }

  function safeEnv(gainParam, t, peak, atk, hold, rel) {
    const p = Math.max(0.0002, peak);
    const a = Math.max(0.003, atk);
    const h = Math.max(0, hold);
    const r = Math.max(0.015, rel);
    gainParam.setValueAtTime(0.0001, t);
    gainParam.linearRampToValueAtTime(p, t + a);
    if (h > 0.001) gainParam.setValueAtTime(p, t + a + h);
    gainParam.exponentialRampToValueAtTime(0.0001, t + a + h + r);
    gainParam.linearRampToValueAtTime(0, t + a + h + r + 0.008);
    return t + a + h + r + 0.015;
  }

  const inst = {
    // 1. Warm wooden music box (Fort theme, Goodnight lullaby)
    musicBox(t, freq, dur = 0.8, vel = 0.25, opts = {}) {
      const rel = Math.max(0.45, Math.min(1.8, dur * 1.4));
      const end = t + rel + 0.05;
      if (!claimVoice(t, end, 1)) return;
      const g = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(5400, freq * 5.5), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(900, freq * 2.1), t + rel * 0.7);

      const o1 = ctx.createOscillator();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(freq, t);

      const o2 = ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.setValueAtTime(freq * 2.756, t);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(vel * 0.22, t);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(0.22, rel * 0.35));

      const stopAt = safeEnv(g.gain, t, vel * 0.72, 0.004, 0.01, rel);
      o1.connect(g);
      o2.connect(g2).connect(lp);
      g.connect(lp);
      route(lp, 0.85, opts.wet ?? 0.38, opts.delay ?? 0.08, opts.pan ?? 0);
      o1.start(t); o1.stop(stopAt);
      o2.start(t); o2.stop(t + Math.min(0.28, rel * 0.45));
    },

    // 2. Soft magical celesta
    celesta(t, freq, dur = 0.9, vel = 0.22, opts = {}) {
      const rel = Math.max(0.5, Math.min(2.0, dur * 1.35));
      if (!claimVoice(t, t + rel + 0.05, 1)) return;
      const g = ctx.createGain();
      const o1 = ctx.createOscillator();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(freq, t);

      const o2 = ctx.createOscillator();
      o2.type = 'triangle';
      o2.frequency.setValueAtTime(freq * 2, t);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(vel * 0.14, t);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(0.28, rel * 0.4));

      const stopAt = safeEnv(g.gain, t, vel * 0.68, 0.010, 0.02, rel);
      o1.connect(g);
      o2.connect(g2).connect(outDry);
      route(g, 0.8, opts.wet ?? 0.45, opts.delay ?? 0.06, opts.pan ?? 0);
      o1.start(t); o1.stop(stopAt);
      o2.start(t); o2.stop(t + Math.min(0.32, rel * 0.45));
    },

    // 3. Soft nylon pluck / acoustic string
    pluck(t, freq, dur = 0.55, vel = 0.22, opts = {}) {
      const rel = Math.max(0.22, Math.min(1.4, dur * 1.1));
      if (!claimVoice(t, t + rel + 0.05, opts.priority ?? 1)) return;
      const o = ctx.createOscillator();
      o.setPeriodicWave(res.waves.harp);
      o.frequency.setValueAtTime(freq, t);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(4200, freq * 6), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.6), t + rel * 0.8);
      lp.Q.value = 0.9;

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.72, 0.005, 0.01, rel);
      o.connect(lp).connect(g);
      route(g, 0.9, opts.wet ?? 0.28, opts.delay ?? 0, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 4. Warm wooden marimba (Wander)
    marimba(t, freq, dur = 0.4, vel = 0.26, opts = {}) {
      const rel = Math.max(0.20, Math.min(0.65, dur * 0.95));
      if (!claimVoice(t, t + rel + 0.04, 1)) return;
      const o1 = ctx.createOscillator();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(freq, t);

      const o2 = ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.setValueAtTime(freq * 4, t);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(vel * 0.22, t);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.85, 0.004, 0.008, rel);
      o1.connect(g);
      o2.connect(g2).connect(g);
      route(g, 0.95, opts.wet ?? 0.22, 0, opts.pan ?? 0);
      o1.start(t); o1.stop(stopAt);
      o2.start(t); o2.stop(t + 0.06);
    },

    // 5. Pizzicato strings (Wander, Puzzle)
    pizzicato(t, freq, dur = 0.28, vel = 0.22, opts = {}) {
      const rel = Math.max(0.14, Math.min(0.45, dur * 0.85));
      if (!claimVoice(t, t + rel + 0.04, 1)) return;
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(freq * 1.006, t);
      o.frequency.exponentialRampToValueAtTime(freq, t + 0.025);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(2800, freq * 5.2), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.4), t + rel * 0.75);
      lp.Q.value = 1.4;

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.52, 0.004, 0.005, rel);
      o.connect(lp).connect(g);
      route(g, 0.92, opts.wet ?? 0.26, 0, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 6. Sparkling kalimba / glass tine (Wonder)
    kalimba(t, freq, dur = 0.65, vel = 0.22, opts = {}) {
      const rel = Math.max(0.35, Math.min(1.3, dur * 1.2));
      if (!claimVoice(t, t + rel + 0.04, 1)) return;
      const o1 = ctx.createOscillator();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(freq, t);

      const o2 = ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.setValueAtTime(freq * 2.92, t);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(vel * 0.16, t);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.76, 0.004, 0.01, rel);
      o1.connect(g);
      o2.connect(g2).connect(g);
      route(g, 0.85, opts.wet ?? 0.36, opts.delay ?? 0.10, opts.pan ?? 0);
      o1.start(t); o1.stop(stopAt);
      o2.start(t); o2.stop(t + 0.10);
    },

    // 7. Warm lo-fi / electric piano keys (Make, Wonder)
    rhodes(t, freq, dur = 0.9, vel = 0.18, opts = {}) {
      const hold = Math.max(0.08, dur * 0.65);
      const rel = Math.max(0.28, dur * 0.55);
      if (!claimVoice(t, t + hold + rel + 0.05, opts.priority ?? 1)) return;
      const o1 = ctx.createOscillator();
      o1.setPeriodicWave(res.waves.rhodes);
      o1.frequency.setValueAtTime(freq, t);
      o1.detune.setValueAtTime(opts.detune ?? -3, t);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(opts.lofi ? 1650 : 2500, t);
      lp.frequency.exponentialRampToValueAtTime(opts.lofi ? 780 : 1200, t + hold + rel);

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.62, 0.012, hold, rel);
      o1.connect(lp).connect(g);
      route(g, 0.88, opts.wet ?? 0.30, opts.delay ?? 0.04, opts.pan ?? 0);
      o1.start(t); o1.stop(stopAt);
    },

    // 8. Cheerful ukulele pluck / strum (Play)
    ukulele(t, freq, dur = 0.35, vel = 0.20, opts = {}) {
      const rel = Math.max(0.18, Math.min(0.65, dur * 1.1));
      if (!claimVoice(t, t + rel + 0.04, opts.priority ?? 1)) return;
      const o = ctx.createOscillator();
      o.setPeriodicWave(res.waves.ukulele);
      o.frequency.setValueAtTime(freq, t);

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 240;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(4800, freq * 7), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(850, freq * 2.1), t + rel * 0.7);

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.64, 0.004, 0.005, rel);
      o.connect(hp).connect(lp).connect(g);
      route(g, 0.94, opts.wet ?? 0.18, 0, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 9. Warm neon chiptune-funk lead (Arcade)
    chipLead(t, freq, dur = 0.3, vel = 0.18, opts = {}) {
      const hold = Math.max(0.04, dur * 0.68);
      const rel = Math.max(0.06, dur * 0.32);
      if (!claimVoice(t, t + hold + rel + 0.04, 1)) return;
      const o = ctx.createOscillator();
      o.setPeriodicWave(res.waves.pulse25);
      if (opts.slideFrom) {
        o.frequency.setValueAtTime(opts.slideFrom, t);
        o.frequency.exponentialRampToValueAtTime(freq, t + 0.035);
      } else {
        o.frequency.setValueAtTime(freq, t);
      }

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(3400, freq * 4.5), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(1100, freq * 2.2), t + hold + rel);
      lp.Q.value = 1.6;

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.56, 0.006, hold, rel);
      o.connect(lp).connect(g);
      route(g, 0.92, opts.wet ?? 0.18, opts.delay ?? 0.09, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 10. Soft retro chip chord sparkle (Arcade)
    chipArp(t, freq, dur = 0.14, vel = 0.11, opts = {}) {
      const rel = Math.max(0.06, Math.min(0.24, dur));
      if (!claimVoice(t, t + rel + 0.03, 0)) return;
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, t);
      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.65, 0.004, 0.01, rel);
      o.connect(g);
      route(g, 0.85, opts.wet ?? 0.20, opts.delay ?? 0.06, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 11. Bright joyful glockenspiel (Together, Party)
    glockenspiel(t, freq, dur = 0.65, vel = 0.20, opts = {}) {
      const rel = Math.max(0.35, Math.min(1.4, dur * 1.25));
      if (!claimVoice(t, t + rel + 0.04, 1)) return;
      const o1 = ctx.createOscillator();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(freq, t);

      const o2 = ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.setValueAtTime(freq * 2.756, t);
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(vel * 0.16, t);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(0.26, rel * 0.4));

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 5200;

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.64, 0.003, 0.01, rel);
      o1.connect(g).connect(lp);
      o2.connect(g2).connect(lp);
      route(lp, 0.86, opts.wet ?? 0.34, opts.delay ?? 0, opts.pan ?? 0);
      o1.start(t); o1.stop(stopAt);
      o2.start(t); o2.stop(t + Math.min(0.30, rel * 0.45));
    },

    // 12. Friendly whistly lead (Together, Play)
    whistle(t, freq, dur = 0.45, vel = 0.18, opts = {}) {
      const hold = Math.max(0.06, dur * 0.72);
      const rel = Math.max(0.08, dur * 0.28);
      if (!claimVoice(t, t + hold + rel + 0.05, 1)) return;
      const o = ctx.createOscillator();
      o.type = 'sine';
      // Cheerful little pitch scoop into the note (tight & in-tune)
      o.frequency.setValueAtTime(freq * 0.978, t);
      o.frequency.exponentialRampToValueAtTime(freq, t + Math.min(0.025, dur * 0.16));

      // Gentle vibrato for longer notes
      let lfo;
      if (dur > 0.32) {
        lfo = ctx.createOscillator();
        const lg = ctx.createGain();
        lfo.frequency.value = 5.4;
        lg.gain.setValueAtTime(0.0001, t);
        lg.gain.linearRampToValueAtTime(freq * 0.009, t + 0.18);
        lfo.connect(lg).connect(o.frequency);
      }

      // Soft airy breath
      const n = ctx.createBufferSource();
      n.buffer = res.pinkNoise;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = Math.min(3600, freq * 1.6);
      bp.Q.value = 3.5;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(vel * 0.09, t + 0.03);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + hold + rel);

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.62, 0.025, hold, rel);
      o.connect(g);
      n.connect(bp).connect(ng).connect(g);
      route(g, 0.85, opts.wet ?? 0.32, 0, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
      n.start(t, (t * 0.37) % 1.2); n.stop(stopAt);
      if (lfo) { lfo.start(t); lfo.stop(stopAt); }
    },

    // 13. Warm toy-band accordion / reed chords (Together)
    accordion(t, freq, dur = 0.5, vel = 0.14, opts = {}) {
      const hold = Math.max(0.06, dur * 0.72);
      const rel = Math.max(0.10, dur * 0.28);
      if (!claimVoice(t, t + hold + rel + 0.04, opts.priority ?? 1)) return;
      const o = ctx.createOscillator();
      o.setPeriodicWave(res.waves.accordion);
      o.frequency.setValueAtTime(freq, t);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2100;

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.52, 0.022, hold, rel);
      o.connect(lp).connect(g);
      route(g, 0.9, opts.wet ?? 0.24, 0, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 14. Wide floating pad (Space, Deep, Goodnight)
    pad(t, freq, dur = 2.6, vel = 0.14, opts = {}) {
      const atk = opts.atk ?? Math.min(0.85, dur * 0.34);
      const rel = opts.rel ?? Math.min(1.4, dur * 0.52);
      const hold = Math.max(0.1, dur - atk * 0.5);
      const total = t + atk + hold + rel + 0.05;
      if (!claimVoice(t, total, 1)) return;

      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      o1.type = opts.type ?? 'triangle';
      o2.type = opts.type2 ?? 'sine';
      o1.frequency.setValueAtTime(freq, t);
      o2.frequency.setValueAtTime(freq, t);
      o1.detune.setValueAtTime(-(opts.detune ?? 6), t);
      o2.detune.setValueAtTime(opts.detune ?? 6, t);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      const cut = opts.cutoff ?? 1150;
      lp.frequency.setValueAtTime(cut * 0.65, t);
      lp.frequency.linearRampToValueAtTime(cut, t + atk + hold * 0.5);
      lp.frequency.exponentialRampToValueAtTime(Math.max(260, cut * 0.55), t + atk + hold + rel);

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.52, atk, hold, rel);
      o1.connect(lp);
      o2.connect(lp);
      lp.connect(g);
      route(g, 0.65, opts.wet ?? 0.62, opts.delay ?? 0.14, opts.pan ?? 0);
      o1.start(t); o1.stop(stopAt);
      o2.start(t); o2.stop(stopAt);
    },

    // 15. Distant shimmering space bell (Space, Wonder)
    spaceBell(t, freq, dur = 1.8, vel = 0.16, opts = {}) {
      const rel = Math.max(0.9, Math.min(2.8, dur * 1.3));
      if (!claimVoice(t, t + rel + 0.05, opts.priority ?? 1)) return;
      const car = ctx.createOscillator();
      const mod = ctx.createOscillator();
      const modG = ctx.createGain();
      car.type = 'sine';
      mod.type = 'sine';
      car.frequency.setValueAtTime(freq, t);
      mod.frequency.setValueAtTime(freq * (opts.ratio ?? 2.414), t);
      modG.gain.setValueAtTime(freq * 0.75, t);
      modG.gain.exponentialRampToValueAtTime(0.5, t + Math.min(0.6, rel * 0.45));
      mod.connect(modG).connect(car.frequency);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 4600;

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.58, 0.008, 0.02, rel);
      car.connect(lp).connect(g);
      route(g, 0.55, opts.wet ?? 0.72, opts.delay ?? 0.30, opts.pan ?? 0);
      car.start(t); car.stop(stopAt);
      mod.start(t); mod.stop(t + Math.min(0.7, rel * 0.55));
    },

    // 16. Deep-ocean sonar ping in key (Deep)
    sonar(t, freq, dur = 1.6, vel = 0.16, opts = {}) {
      const rel = Math.max(0.8, Math.min(2.2, dur * 1.2));
      if (!claimVoice(t, t + rel + 0.05, 1)) return;
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t);

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.55, 0.006, 0.03, rel);
      o.connect(g);
      route(g, 0.48, opts.wet ?? 0.75, opts.delay ?? 0.42, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 17. Slow whale-like ocean vocal glide (Deep)
    whale(t, f1, f2, dur = 2.4, vel = 0.18, opts = {}) {
      const atk = dur * 0.30;
      const hold = dur * 0.35;
      const rel = dur * 0.55;
      if (!claimVoice(t, t + atk + hold + rel + 0.05, 1)) return;
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f1, t);
      o.frequency.exponentialRampToValueAtTime(f2, t + dur * 0.78);
      if (opts.f3) o.frequency.exponentialRampToValueAtTime(opts.f3, t + dur);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(520, t);
      lp.frequency.linearRampToValueAtTime(920, t + atk + hold * 0.5);
      lp.frequency.exponentialRampToValueAtTime(340, t + atk + hold + rel);
      lp.Q.value = 2.4;

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.72, atk, hold, rel);
      o.connect(lp).connect(g);
      route(g, 0.45, opts.wet ?? 0.80, opts.delay ?? 0.28, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 18. Underwater bubble pop (Deep)
    bubble(t, freq = 340, vel = 0.12, opts = {}) {
      const len = opts.len ?? 0.12;
      if (!claimVoice(t, t + len + 0.03, 0)) return;
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * (opts.rise ?? 2.05), t + len);
      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.52, 0.008, 0.01, len * 0.85);
      o.connect(g);
      route(g, 0.7, opts.wet ?? 0.55, opts.delay ?? 0.15, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 19. Funny quirky bassoon-like double-reed lead (Dino)
    bassoon(t, freq, dur = 0.4, vel = 0.24, opts = {}) {
      const hold = Math.max(0.04, dur * 0.65);
      const rel = Math.max(0.06, dur * 0.28);
      if (!claimVoice(t, t + hold + rel + 0.04, 1)) return;
      const o = ctx.createOscillator();
      o.setPeriodicWave(res.waves.bassoon);
      if (opts.grace) {
        o.frequency.setValueAtTime(opts.grace, t);
        o.frequency.exponentialRampToValueAtTime(freq, t + 0.04);
      } else {
        o.frequency.setValueAtTime(freq, t);
      }

      // Nasal woody formant peak around 620 Hz + warm top rolloff
      const formant = ctx.createBiquadFilter();
      formant.type = 'peaking';
      formant.frequency.value = 640;
      formant.Q.value = 2.2;
      formant.gain.value = 7;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(1850, freq * 6.5), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(700, freq * 3.0), t + hold + rel);

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.72, 0.014, hold, rel);
      o.connect(formant).connect(lp).connect(g);
      route(g, 0.92, opts.wet ?? 0.24, 0, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 20. Gentle concert harp (Story, Fort)
    harp(t, freq, dur = 1.1, vel = 0.18, opts = {}) {
      const rel = Math.max(0.55, Math.min(2.1, dur * 1.45));
      if (!claimVoice(t, t + rel + 0.05, opts.priority ?? 1)) return;
      const o = ctx.createOscillator();
      o.setPeriodicWave(res.waves.harp);
      o.frequency.setValueAtTime(freq, t);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(3400, freq * 4.8), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.45), t + rel * 0.75);

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.64, 0.008, 0.015, rel);
      o.connect(lp).connect(g);
      route(g, 0.78, opts.wet ?? 0.44, 0, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 21. Very soft breathy woodwind / flute (Story, Wonder)
    woodwind(t, freq, dur = 0.8, vel = 0.16, opts = {}) {
      const atk = Math.min(0.095, dur * 0.25);
      const hold = Math.max(0.06, dur * 0.58);
      const rel = Math.max(0.18, dur * 0.42);
      if (!claimVoice(t, t + atk + hold + rel + 0.05, 1)) return;
      const o = ctx.createOscillator();
      o.setPeriodicWave(res.waves.woodwind);
      o.frequency.setValueAtTime(freq * 0.992, t);
      o.frequency.exponentialRampToValueAtTime(freq, t + Math.min(0.05, atk));

      // Gentle expressive flute vibrato on longer notes
      let lfo;
      if (dur > 0.42) {
        lfo = ctx.createOscillator();
        const lg = ctx.createGain();
        lfo.frequency.value = 4.6;
        lg.gain.setValueAtTime(0.0001, t);
        lg.gain.linearRampToValueAtTime(freq * 0.007, t + 0.24);
        lfo.connect(lg).connect(o.frequency);
      }

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(2000, freq * 2.8), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(680, freq * 1.9), t + atk + hold + rel);

      // Soft airy breath
      const n = ctx.createBufferSource();
      n.buffer = res.pinkNoise;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = Math.min(2600, freq * 1.85);
      bp.Q.value = 3.2;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(vel * 0.08, t + atk * 0.9);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + atk + hold + rel);

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.54, atk, hold, rel);
      o.connect(lp).connect(g);
      n.connect(bp).connect(ng).connect(g);
      route(g, 0.74, opts.wet ?? 0.46, 0, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
      n.start(t, (t * 0.53) % 1.2); n.stop(stopAt);
      if (lfo) { lfo.start(t); lfo.stop(stopAt); }
    },

    // 22. Nimble thinking-music clav / pluck (Puzzle)
    clav(t, freq, dur = 0.25, vel = 0.20, opts = {}) {
      const rel = Math.max(0.10, Math.min(0.38, dur * 0.85));
      if (!claimVoice(t, t + rel + 0.04, 1)) return;
      const o = ctx.createOscillator();
      o.setPeriodicWave(res.waves.clav);
      o.frequency.setValueAtTime(freq, t);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(3200, freq * 5.2), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.6), t + rel * 0.7);
      lp.Q.value = 1.8;

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.56, 0.003, 0.006, rel);
      o.connect(lp).connect(g);
      route(g, 0.94, opts.wet ?? 0.16, opts.delay ?? 0.08, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 23. Joyful bright race synth-horn/lead (Race, Party)
    horn(t, freq, dur = 0.35, vel = 0.20, opts = {}) {
      const hold = Math.max(0.04, dur * 0.70);
      const rel = Math.max(0.08, dur * 0.32);
      if (!claimVoice(t, t + hold + rel + 0.04, 1)) return;
      const o = ctx.createOscillator();
      o.setPeriodicWave(res.waves.horn);
      o.frequency.setValueAtTime(freq, t);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      const hiTame = freq > 700 ? 0.86 : 1.0;
      lp.frequency.setValueAtTime(Math.max(600, freq * 1.8), t);
      lp.frequency.linearRampToValueAtTime(Math.min(3100, freq * 4.2), t + 0.032);
      lp.frequency.exponentialRampToValueAtTime(Math.max(850, freq * 2.1), t + hold + rel);
      lp.Q.value = 1.0;

      const g = ctx.createGain();
      const stopAt = safeEnv(g.gain, t, vel * 0.56 * hiTame, 0.012, hold, rel);
      o.connect(lp).connect(g);
      route(g, 0.92, opts.wet ?? 0.26, opts.delay ?? 0, opts.pan ?? 0);
      o.start(t); o.stop(stopAt);
    },

    // 24. Multi-style Bass
    bass(t, freq, dur = 0.5, vel = 0.28, style = 'felt') {
      const hold = style === 'upright' || style === 'cheeky' || style === 'funk'
        ? Math.max(0.04, dur * 0.42)
        : Math.max(0.08, dur * 0.72);
      const rel = style === 'sub' ? Math.max(0.35, dur * 0.5) : Math.max(0.08, dur * 0.35);
      if (!claimVoice(t, t + hold + rel + 0.04, 1)) return;

      const o = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';

      if (style === 'sub') {
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, t);
        lp.frequency.value = 260;
      } else if (style === 'funk') {
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq, t);
        lp.frequency.setValueAtTime(Math.min(1400, freq * 8), t);
        lp.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 2.2), t + 0.14);
        lp.Q.value = 2.6;
      } else if (style === 'cheeky') {
        o.setPeriodicWave(res.waves.bassWarm);
        o.frequency.setValueAtTime(freq * 1.04, t);
        o.frequency.exponentialRampToValueAtTime(freq, t + 0.032);
        lp.frequency.setValueAtTime(950, t);
        lp.frequency.exponentialRampToValueAtTime(340, t + hold + rel);
        lp.Q.value = 1.6;
      } else if (style === 'upright') {
        o.setPeriodicWave(res.waves.bassWarm);
        o.frequency.setValueAtTime(freq, t);
        lp.frequency.setValueAtTime(680, t);
        lp.frequency.exponentialRampToValueAtTime(260, t + Math.min(0.22, hold + rel));
      } else if (style === 'tuba' || style === 'dino') {
        o.setPeriodicWave(res.waves.horn);
        o.frequency.setValueAtTime(freq * (style === 'dino' ? 0.96 : 1), t);
        if (style === 'dino') o.frequency.exponentialRampToValueAtTime(freq, t + 0.04);
        lp.frequency.setValueAtTime(style === 'dino' ? 480 : 540, t);
        lp.Q.value = 1.2;
      } else if (style === 'drive') {
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq, t);
        lp.frequency.setValueAtTime(900, t);
        lp.frequency.exponentialRampToValueAtTime(360, t + hold + rel);
      } else {
        // 'felt' — warm cosy home bass
        o.setPeriodicWave(res.waves.bassWarm);
        o.frequency.setValueAtTime(freq, t);
        lp.frequency.value = 370;
      }

      const g = ctx.createGain();
      const atk = style === 'sub' ? 0.04 : style === 'tuba' ? 0.02 : 0.008;
      const scale = style === 'funk' || style === 'drive' ? 0.56 : style === 'felt' ? 0.64 : 0.76;
      const stopAt = safeEnv(g.gain, t, vel * scale, atk, hold, rel);
      o.connect(lp).connect(g);
      route(g, 0.96, style === 'sub' ? 0.14 : 0.06, 0, 0);
      o.start(t); o.stop(stopAt);
    },

    // 25. Percussion suite
    perc(t, kind, vel = 0.24, opts = {}) {
      if (kind === 'kick' || kind === 'kickSoft' || kind === 'kickRetro' || kind === 'kickDino') {
        const len = kind === 'kickDino' ? 0.32 : kind === 'kickSoft' ? 0.18 : 0.22;
        if (!claimVoice(t, t + len + 0.03, 1)) return;
        const o = ctx.createOscillator();
        o.type = 'sine';
        const fHi = kind === 'kickRetro' ? 175 : kind === 'kickDino' ? 110 : 138;
        const fLo = kind === 'kickDino' ? 38 : kind === 'kickSoft' ? 52 : 46;
        o.frequency.setValueAtTime(fHi, t);
        o.frequency.exponentialRampToValueAtTime(fLo, t + (kind === 'kickRetro' ? 0.075 : 0.11));
        const g = ctx.createGain();
        const stopAt = safeEnv(g.gain, t, vel * 0.95, 0.003, 0.01, len);
        o.connect(g);
        route(g, 1.0, kind === 'kickDino' ? 0.16 : 0.04, 0, 0);
        o.start(t); o.stop(stopAt);
        return;
      }

      if (kind === 'snareBrush' || kind === 'snareRetro' || kind === 'snareCrisp') {
        const len = kind === 'snareBrush' ? 0.14 : kind === 'snareRetro' ? 0.13 : 0.16;
        if (!claimVoice(t, t + len + 0.03, 1)) return;
        const src = ctx.createBufferSource();
        src.buffer = kind === 'snareBrush' ? res.pinkNoise : res.whiteNoise;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = kind === 'snareBrush' ? 1700 : kind === 'snareRetro' ? 2200 : 2500;
        bp.Q.value = kind === 'snareBrush' ? 0.9 : 1.1;

        const g = ctx.createGain();
        const stopAt = safeEnv(g.gain, t, vel * (kind === 'snareBrush' ? 0.55 : 0.65), 0.004, 0.008, len);
        src.connect(bp).connect(g);
        route(g, 0.9, opts.wet ?? 0.16, 0, opts.pan ?? 0);
        src.start(t, (t * 0.73) % 1.4); src.stop(stopAt);

        if (kind !== 'snareBrush') {
          const body = ctx.createOscillator();
          body.type = 'triangle';
          body.frequency.setValueAtTime(205, t);
          body.frequency.exponentialRampToValueAtTime(120, t + 0.06);
          const bg = ctx.createGain();
          const bStop = safeEnv(bg.gain, t, vel * 0.34, 0.003, 0.005, 0.075);
          body.connect(bg);
          route(bg, 0.9, 0.08, 0, 0);
          body.start(t); body.stop(bStop);
        }
        return;
      }

      if (kind === 'clap') {
        if (!claimVoice(t, t + 0.16, 1)) return;
        // Soft kid-friendly handclap (double-micro-burst filtered noise)
        for (const offset of [0, 0.013, 0.025]) {
          const src = ctx.createBufferSource();
          src.buffer = res.pinkNoise;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.value = 1450;
          bp.Q.value = 1.6;
          const g = ctx.createGain();
          const rel = offset === 0.025 ? 0.11 : 0.024;
          const stopAt = safeEnv(g.gain, t + offset, vel * (offset === 0.025 ? 0.72 : 0.45), 0.003, 0.003, rel);
          src.connect(bp).connect(g);
          route(g, 0.9, 0.20, 0, opts.pan ?? 0.08);
          src.start(t + offset, ((t + offset) * 0.91) % 1.4);
          src.stop(stopAt);
        }
        return;
      }

      if (kind === 'hat' || kind === 'hatOpen' || kind === 'shaker') {
        const len = kind === 'hatOpen' ? 0.18 : kind === 'shaker' ? 0.075 : 0.045;
        if (!claimVoice(t, t + len + 0.02, 0)) return;
        const src = ctx.createBufferSource();
        src.buffer = kind === 'shaker' ? res.pinkNoise : res.whiteNoise;
        const hp = ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.value = kind === 'shaker' ? 4200 : 5400;
        hp.Q.value = kind === 'shaker' ? 1.5 : 1.8;
        const g = ctx.createGain();
        const stopAt = safeEnv(g.gain, t, vel * (kind === 'shaker' ? 0.42 : 0.34), kind === 'shaker' ? 0.012 : 0.003, 0.004, len);
        src.connect(hp).connect(g);
        route(g, 0.9, 0.10, 0, opts.pan ?? 0.15);
        src.start(t, (t * 1.17) % 1.4); src.stop(stopAt);
        return;
      }

      if (kind === 'wood' || kind === 'tick' || kind === 'tock' || kind === 'rim') {
        const len = 0.065;
        if (!claimVoice(t, t + len + 0.02, 0)) return;
        const o = ctx.createOscillator();
        o.type = 'sine';
        const f = opts.freq ?? (kind === 'tick' ? 1120 : kind === 'tock' ? 840 : kind === 'rim' ? 680 : 940);
        o.frequency.setValueAtTime(f * 1.08, t);
        o.frequency.exponentialRampToValueAtTime(f, t + 0.018);
        const g = ctx.createGain();
        const stopAt = safeEnv(g.gain, t, vel * 0.56, 0.002, 0.003, len);
        o.connect(g);
        route(g, 0.92, 0.16, 0, opts.pan ?? -0.15);
        o.start(t); o.stop(stopAt);
        return;
      }

      if (kind === 'tom' || kind === 'bongo') {
        const len = kind === 'bongo' ? 0.16 : 0.28;
        if (!claimVoice(t, t + len + 0.03, 1)) return;
        const o = ctx.createOscillator();
        o.type = 'sine';
        const f = opts.freq ?? (kind === 'bongo' ? 240 : 108);
        o.frequency.setValueAtTime(f * 1.42, t);
        o.frequency.exponentialRampToValueAtTime(f, t + (kind === 'bongo' ? 0.05 : 0.11));
        const g = ctx.createGain();
        const stopAt = safeEnv(g.gain, t, vel * 0.85, 0.004, 0.008, len);
        o.connect(g);
        route(g, 0.92, 0.22, 0, opts.pan ?? 0);
        o.start(t); o.stop(stopAt);
        return;
      }

      if (kind === 'chime') {
        const len = 0.55;
        if (!claimVoice(t, t + len + 0.03, 0)) return;
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(opts.freq ?? 2637, t);
        const g = ctx.createGain();
        const stopAt = safeEnv(g.gain, t, vel * 0.28, 0.003, 0.005, len);
        o.connect(g);
        route(g, 0.65, 0.55, 0.12, opts.pan ?? 0.2);
        o.start(t); o.stop(stopAt);
      }
    },
  };

  inst.destroy = () => {
    for (const p of panBuses) {
      if (p !== outDry) {
        try { p.disconnect(); } catch { /* already disconnected */ }
      }
    }
  };

  return inst;
}
