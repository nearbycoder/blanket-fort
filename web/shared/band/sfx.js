// Blanket Fort — live-synthesised sound effects (Web Audio, zero dependencies).
// MIT License. Safe for young ears, friendly on a Raspberry Pi 4.

export const SFX = {
  // general
  tap: 'Soft wooden button tap',
  pop: 'Cheery bubble-cheek pop',
  tick: 'Tiny wooden bead tick',
  good: 'Warm rising marimba triad',
  bad: 'Funny, gentle downward rubbery sigh',
  win: 'Joyful two-second toy-brass and sparkle fanfare',
  chime: 'Warm dreamy celesta wind-chime',
  open: 'Welcoming upward felt-and-wood lift',
  close: 'Cosy downward tuck and soft latch',
  page: 'Storybook paper page turning',
  whoosh: 'Silky fabric swoosh through the air',
  'swoosh-in': 'Snappy upward arrival swoosh with soft landing',
  sparkle: 'Delicate fairy-light bell twinkle burst',
  magic: 'Enchanted rising harp and airy shimmer',
  toast: 'Friendly two-note felt-bell notice',
  zip: 'Zipper teeth sliding swiftly shut',
  stitch: 'Needle poke and silk thread pulled through felt',
  boing: 'Playful bouncy toy spring wobble',
  squish: 'Soft plush clay squish',
  knock: 'Warm hollow wooden door knock-knock',
  door: 'Cosy wooden clubhouse door latch and friendly creak',
  star: 'Bright sparkling golden star pickup',
  coin: 'Shiny warm two-note coin chime',
  unlock: 'Wooden padlock click-clack and bright chime',
  countdown: 'Warm marimba-woodblock countdown pip',
  go: 'Bright uplifting chord to start',
  'drum-roll': 'Cosy building toy-snare drum roll',
  applause: 'Small friendly crowd clapping warmly',
  giggle: 'Cute bubbly synthetic giggle',
  bunny: 'Small squeaky dust-bunny hello',
  'bunny-caught': 'Delighted bunny squeak and sparkle triumph',

  // games
  jump: 'Springy upward hop',
  land: 'Cushioned sock-on-rug landing thump',
  bounce: 'Elastic rubbery ball bounce',
  bump: 'Soft padded cushion bonk',
  eat: 'Playful crunchy nom-nom',
  hit: 'Gentle plush impact thwack',
  'shoot-bubble': 'Soft puff and rising bubble bloop',
  'laser-soft': 'Velvety toy sci-fi pew',
  'explode-soft': 'Pillowy poof with fluttering feathers',
  'power-up': 'Rising playful arcade chime cascade',
  'slide-ice': 'Looping smooth icy skate glide',
  flipper: 'Snappy pinball flipper clack',
  bumper: 'Bouncy pinball bumper ding',
  match: 'Satisfying two-note puzzle pair chime',
  'flip-card': 'Crisp playing-card flick',
  shuffle: 'Riffle-shuffling a deck of cards',
  dice: 'Wooden dice clattering to a stop',
  'piece-place': 'Wooden game piece landing on a board',
  'piece-slide': 'Soft game piece sliding across a board',
  'lose-gently': 'Kind, sympathetic descending music-box cadence',
  'type-key': 'Tactile toy typewriter key click',
  'level-up': 'Bright celebratory ascending chime run',

  // making
  pencil: 'Short textured graphite scribble on paper',
  brush: 'Soft bristle brushstroke sweep',
  stamp: 'Rubbery ink-stamp thump and lift',
  fill: 'Bubbly pouring paint glugs',
  undo: 'Quick friendly backward tuck',
  snip: 'Craft scissors snipping cleanly',
  camera: 'Classic mechanical double-click shutter',

  // world
  bubble: 'Single rising underwater bubble bloop',
  bubbles: 'Playful stream of rising bubbles',
  sonar: 'Dreamy deep-sea submarine ping',
  splash: 'Joyful water splash with droplet spray',
  dive: 'Plunging beneath the water surface',
  dig: 'Spade crunching into sandy earth',
  'brush-dust': 'Delicate double brush dusting off a fossil',
  'bone-found': 'Woody xylophone fossil discovery fanfare',
  twinkle: 'Soft shimmering starlight ping',
  rocket: 'Friendly storybook rocket liftoff',
  crickets: 'Looping cosy summer-night crickets',
  waves: 'Looping peaceful ocean surf',
  wind: 'Looping gentle breeze past the fort',
  rain: 'Looping cosy rain and soft droplets',
  fire: 'Looping warm hearth crackle and glow',
  bird: 'Cheerful songbird chirp',
  frog: 'Playful croaky ribbit',
  cat: 'Sweet kitten meow',
  dog: 'Friendly puppy woof-woof',
  cow: 'Warm gentle low moo',
  owl: 'Cosy woodland hoo-hoooo',
  elephant: 'Playful baby-elephant trumpet',
  'lion-small': 'Brave little lion-cub rawr',
  bee: 'Fuzzy bumblebee buzzing past',
  'clock-tick': 'Wooden wall-clock tick-tock',
  'click-switch': 'Chunky mechanical light switch snap',
  gears: 'Looping cosy wooden clockwork gears',
  'water-flush': 'Funny swirling drain flush and gulp',
  'string-phone': 'Twangy plucked string inside a tin can',
  'train-toot': 'Cheerful wooden steam-train whistle toot-toot',
  'bell-bike': 'Bright brass bicycle bell bring-bring',
};

const MAX_VOICES = 20;
const FAST_GAP = new Set(['tap', 'tick', 'type-key', 'clock-tick', 'stitch', 'flip-card', 'piece-place']);
const LOOPING = new Set(['slide-ice', 'crickets', 'waves', 'wind', 'rain', 'fire', 'gears']);

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rnd = (a, b) => a + Math.random() * (b - a);
const noop = { stop() {} };

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeSoftClipCurve() {
  const n = 512;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / (n - 1) - 1;
    curve[i] = Math.tanh(x * 1.8) / Math.tanh(1.8);
  }
  return curve;
}

function crossfadeLoop(arr, fadeSamples) {
  const n = arr.length;
  const f = Math.min(fadeSamples, Math.floor(n / 4));
  for (let i = 0; i < f; i++) {
    const k = i / f;
    const wA = Math.sin(k * Math.PI * 0.5);
    const wB = Math.cos(k * Math.PI * 0.5);
    arr[i] = arr[i] * wA + arr[n - f + i] * wB;
  }
  return arr.subarray(0, n - f);
}

function makeBuffer(ctx, kind) {
  const sr = ctx.sampleRate;
  const rng = mulberry32(
    kind === 'white' ? 101 :
    kind === 'pink' ? 202 :
    kind === 'brown' ? 303 :
    kind === 'rain' ? 404 :
    kind === 'fire' ? 505 :
    kind === 'crickets' ? 606 : 707
  );

  if (kind === 'white' || kind === 'pink' || kind === 'brown') {
    const secs = 2.4;
    const fade = Math.floor(sr * 0.09);
    const rawLen = Math.floor(sr * secs) + fade;
    const outLen = rawLen - fade;
    const buf = ctx.createBuffer(2, outLen, sr);
    for (let ch = 0; ch < 2; ch++) {
      const tmp = new Float32Array(rawLen);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
      for (let i = 0; i < rawLen; i++) {
        const w = rng() * 2 - 1;
        if (kind === 'white') {
          tmp[i] = w * 0.58;
        } else if (kind === 'pink') {
          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.96900 * b2 + w * 0.1538520;
          b3 = 0.86650 * b3 + w * 0.3104856;
          b4 = 0.55000 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.0168980;
          const p = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.13;
          b6 = w * 0.115926;
          tmp[i] = clamp(p, -0.95, 0.95);
        } else {
          last = (last + 0.032 * w) / 1.032;
          tmp[i] = clamp(last * 2.8, -0.95, 0.95);
        }
      }
      buf.getChannelData(ch).set(crossfadeLoop(tmp, fade));
    }
    return buf;
  }

  if (kind === 'rain') {
    const secs = 3.8;
    const fade = Math.floor(sr * 0.12);
    const rawLen = Math.floor(sr * secs) + fade;
    const outLen = rawLen - fade;
    const buf = ctx.createBuffer(2, outLen, sr);
    const L = new Float32Array(rawLen);
    const R = new Float32Array(rawLen);
    for (let d = 0; d < 105; d++) {
      const pos = Math.floor(rng() * (outLen - 1));
      const pan = rng();
      const gL = Math.cos(pan * Math.PI * 0.5);
      const gR = Math.sin(pan * Math.PI * 0.5);
      const f0 = 700 + rng() * 1900;
      const dur = Math.floor(sr * (0.009 + rng() * 0.018));
      const amp = 0.07 + rng() * 0.15;
      const isPlink = rng() < 0.42;
      for (let i = 0; i < dur; i++) {
        const idx = (pos + i) % rawLen;
        const t = i / sr;
        const env = Math.sin(Math.min(1, i / (sr * 0.002)) * Math.PI * 0.5) * Math.exp(-t * (isPlink ? 160 : 280));
        const s = isPlink
          ? Math.sin(2 * Math.PI * (f0 * (1 + t * 14)) * t) * 0.7 + (rng() * 2 - 1) * 0.2
          : (rng() * 2 - 1) * Math.sin(2 * Math.PI * f0 * t);
        L[idx] += s * env * amp * gL;
        R[idx] += s * env * amp * gR;
      }
    }
    buf.getChannelData(0).set(crossfadeLoop(L, fade));
    buf.getChannelData(1).set(crossfadeLoop(R, fade));
    return buf;
  }

  if (kind === 'fire') {
    const secs = 3.8;
    const fade = Math.floor(sr * 0.12);
    const rawLen = Math.floor(sr * secs) + fade;
    const outLen = rawLen - fade;
    const buf = ctx.createBuffer(2, outLen, sr);
    const L = new Float32Array(rawLen);
    const R = new Float32Array(rawLen);
    // Cosy hearth: crisp short wooden snaps, tiny ember crackles, and soft warm flame licks
    for (let c = 0; c < 110; c++) {
      const pos = Math.floor(rng() * (outLen - 1));
      const pan = 0.20 + rng() * 0.60;
      const gL = Math.cos(pan * Math.PI * 0.5);
      const gR = Math.sin(pan * Math.PI * 0.5);
      const roll = rng();
      const isSnap = roll < 0.24;
      const isLick = roll >= 0.24 && roll < 0.44;
      const dur = Math.floor(sr * (isLick ? 0.055 + rng() * 0.065 : isSnap ? 0.005 + rng() * 0.005 : 0.002 + rng() * 0.004));
      const amp = isLick ? 0.08 + rng() * 0.06 : isSnap ? 0.26 + rng() * 0.22 : 0.12 + rng() * 0.16;
      let lp = 0, hp = 0, prev = 0;
      for (let i = 0; i < dur; i++) {
        const idx = (pos + i) % rawLen;
        const t = i / sr;
        const env = isLick
          ? Math.sin((i / dur) * Math.PI)
          : Math.min(1, i / (sr * 0.0004)) * Math.exp(-t * (isSnap ? 520 : 880));
        const raw = rng() * 2 - 1;
        if (isLick) {
          lp = lp * 0.88 + raw * 0.12;
          L[idx] += lp * env * amp * gL;
          R[idx] += lp * env * amp * gR;
        } else {
          // Crisp woody snap (highpass + gentle lowpass = dry crackle, no tonal bleep)
          hp = 0.65 * (hp + raw - prev);
          prev = raw;
          lp = lp * (isSnap ? 0.45 : 0.28) + hp * (isSnap ? 0.55 : 0.72);
          L[idx] += lp * env * amp * gL;
          R[idx] += lp * env * amp * gR;
        }
      }
    }
    buf.getChannelData(0).set(crossfadeLoop(L, fade));
    buf.getChannelData(1).set(crossfadeLoop(R, fade));
    return buf;
  }

  if (kind === 'crickets') {
    const secs = 3.6;
    const fade = Math.floor(sr * 0.12);
    const rawLen = Math.floor(sr * secs) + fade;
    const outLen = rawLen - fade;
    const buf = ctx.createBuffer(2, outLen, sr);
    const L = new Float32Array(rawLen);
    const R = new Float32Array(rawLen);
    const crickets = [
      { freq: 4050, rate: 0.72, offset: 0.10, pulses: 4, pan: 0.24, amp: 0.19 },
      { freq: 4320, rate: 0.90, offset: 0.52, pulses: 3, pan: 0.76, amp: 0.15 },
    ];
    for (const cr of crickets) {
      const gL = Math.cos(cr.pan * Math.PI * 0.5);
      const gR = Math.sin(cr.pan * Math.PI * 0.5);
      for (let start = cr.offset; start < secs - 0.22; start += cr.rate) {
        if (rng() < 0.10) continue;
        for (let p = 0; p < cr.pulses; p++) {
          const pStart = start + p * 0.044;
          const pDur = 0.030;
          const s0 = Math.floor(pStart * sr);
          const n = Math.floor(pDur * sr);
          const f = cr.freq * (0.994 + rng() * 0.012);
          for (let i = 0; i < n; i++) {
            const idx = (s0 + i) % rawLen;
            const u = i / n;
            const env = Math.sin(u * Math.PI);
            const t = i / sr;
            const sig = (Math.sin(2 * Math.PI * f * t) * 0.85 + Math.sin(2 * Math.PI * f * 0.5 * t) * 0.10) * env * env * cr.amp;
            L[idx] += sig * gL;
            R[idx] += sig * gR;
          }
        }
      }
    }
    buf.getChannelData(0).set(crossfadeLoop(L, fade));
    buf.getChannelData(1).set(crossfadeLoop(R, fade));
    return buf;
  }

  // 'gears': warm wooden clockwork ratchet ticks (short, crisp wood teeth, never beepy)
  const secs = 2.0;
  const fade = Math.floor(sr * 0.06);
  const rawLen = Math.floor(sr * secs) + fade;
  const outLen = rawLen - fade;
  const buf = ctx.createBuffer(2, outLen, sr);
  const L = new Float32Array(rawLen);
  const R = new Float32Array(rawLen);
  const steps = 12; // 6 teeth/sec
  for (let s = 0; s < steps; s++) {
    const pos = Math.floor((s / steps) * outLen);
    const accent = s % 3 === 0 ? 1.18 : 0.80;
    const f1 = (s % 2 === 0 ? 540 : 450) * (0.96 + rng() * 0.08);
    const dur = Math.floor(sr * 0.016);
    let lp = 0;
    for (let i = 0; i < dur; i++) {
      const idx = (pos + i) % rawLen;
      const t = i / sr;
      const env = Math.min(1, i / (sr * 0.0012)) * Math.exp(-t * 280);
      const raw = Math.sin(2 * Math.PI * f1 * t * Math.exp(-t * 25)) * 0.45 + (rng() * 2 - 1) * 0.65;
      lp = lp * 0.45 + raw * 0.55;
      const click = lp * env * 0.34 * accent;
      L[idx] += click * 0.80;
      R[idx] += click * 0.72;
    }
  }
  buf.getChannelData(0).set(crossfadeLoop(L, fade));
  buf.getChannelData(1).set(crossfadeLoop(R, fade));
  return buf;
}

export function effects(ctx, destination) {
  const out = destination ?? ctx.destination;
  const buffers = Object.create(null);
  let clipCurve = null;
  const active = new Set();
  const lastAt = new Map();
  let clockSide = 0;

  const getBuf = (kind) => (buffers[kind] ??= makeBuffer(ctx, kind));
  const getClipCurve = () => (clipCurve ??= makeSoftClipCurve());

  function createVoice(t0, vol, pan, looping) {
    const nodes = [];
    const sources = [];
    let remaining = 0;
    let cleaned = false;
    let stopped = false;

    const vGain = ctx.createGain();
    vGain.gain.setValueAtTime(vol, t0);
    nodes.push(vGain);

    if (Math.abs(pan) > 0.001 && ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(clamp(pan, -1, 1), t0);
      vGain.connect(panner);
      panner.connect(out);
      nodes.push(panner);
    } else {
      vGain.connect(out);
    }

    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      active.delete(voice);
      for (const n of nodes) {
        try { n.disconnect(); } catch { /* already disconnected */ }
      }
      nodes.length = 0;
      sources.length = 0;
    };

    const track = (node) => {
      nodes.push(node);
      return node;
    };

    const trackSrc = (src, startAt, stopAt) => {
      nodes.push(src);
      sources.push({ src, startAt, stopAt });
      remaining++;
      src.onended = () => {
        if (--remaining <= 0) cleanup();
      };
      return src;
    };

    const stop = (fast = false) => {
      if (stopped || cleaned) return;
      stopped = true;
      active.delete(voice);
      const now = ctx.currentTime;
      const fade = fast ? 0.012 : 0.03;
      const g = vGain.gain;
      try {
        if (g.cancelAndHoldAtTime) {
          g.cancelAndHoldAtTime(now);
        } else {
          g.cancelScheduledValues(now);
          g.setValueAtTime(g.value, now);
        }
        g.linearRampToValueAtTime(0, now + fade);
      } catch { /* ignore */ }
      for (const item of sources) {
        try {
          const cut = Math.max(now + fade + 0.006, item.startAt + 0.002);
          if (item.stopAt == null || cut < item.stopAt) {
            item.src.stop(cut);
          }
        } catch { /* already stopped */ }
      }
      if (remaining <= 0) cleanup();
    };

    const voice = {
      t0,
      end: looping ? Infinity : t0 + 1,
      looping,
      out: vGain,
      stop,
      track,

      gain(val = 0) {
        const g = track(ctx.createGain());
        g.gain.setValueAtTime(val, t0);
        return g;
      },

      flt(type, freq, Q = 1, gainVal = 0) {
        const f = track(ctx.createBiquadFilter());
        f.type = type;
        f.frequency.setValueAtTime(clamp(freq, 20, ctx.sampleRate * 0.45), t0);
        f.Q.setValueAtTime(Q, t0);
        if (gainVal) f.gain.setValueAtTime(gainVal, t0);
        return f;
      },

      shaper() {
        const ws = track(ctx.createWaveShaper());
        ws.curve = getClipCurve();
        ws.oversample = 'none';
        return ws;
      },

      panner(p) {
        if (!ctx.createStereoPanner) return voice.gain(1);
        const pn = track(ctx.createStereoPanner());
        pn.pan.setValueAtTime(clamp(p, -1, 1), t0);
        return pn;
      },

      osc(type, freq, startAt, stopAt) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.setValueAtTime(clamp(freq, 0.01, ctx.sampleRate * 0.45), startAt);
        o.start(startAt);
        if (stopAt != null) {
          const s = Math.max(stopAt, startAt + 0.005);
          o.stop(s);
          voice.end = Math.max(voice.end, s);
          return trackSrc(o, startAt, s);
        }
        return trackSrc(o, startAt, null);
      },

      noise(kind, startAt, stopAt, { loop = true, offset = -1, playbackRate = 1 } = {}) {
        const b = getBuf(kind);
        const s = ctx.createBufferSource();
        s.buffer = b;
        s.loop = loop;
        s.playbackRate.setValueAtTime(clamp(playbackRate, 0.25, 4), startAt);
        const off = offset >= 0 ? offset % b.duration : rnd(0, b.duration * 0.85);
        s.start(startAt, off);
        if (stopAt != null) {
          const st = Math.max(stopAt, startAt + 0.005);
          s.stop(st);
          voice.end = Math.max(voice.end, st);
          return trackSrc(s, startAt, st);
        }
        return trackSrc(s, startAt, null);
      },

      ad(g, t, a, d, peak, exp = true) {
        const atk = Math.max(0.003, a);
        const dec = Math.max(0.008, d);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(peak, t + atk);
        if (exp) {
          g.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * 0.0015), t + atk + dec - 0.003);
          g.gain.linearRampToValueAtTime(0, t + atk + dec);
        } else {
          g.gain.linearRampToValueAtTime(0, t + atk + dec);
        }
        return t + atk + dec;
      },

      asr(g, t, a, s, r, peak) {
        const atk = Math.max(0.004, a);
        const rel = Math.max(0.008, r);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(peak, t + atk);
        g.gain.setValueAtTime(peak, t + atk + Math.max(0, s));
        g.gain.linearRampToValueAtTime(0, t + atk + Math.max(0, s) + rel);
        return t + atk + Math.max(0, s) + rel;
      },

      tone({
        type = 'sine',
        f0 = 440,
        f1 = null,
        t = t0,
        a = 0.006,
        d = 0.14,
        peak = 0.3,
        lp = 0,
        bp = 0,
        q = 1,
        exp = true,
        panPos = 0,
        dest = vGain,
      }) {
        const end = t + Math.max(0.003, a) + Math.max(0.008, d);
        const o = voice.osc(type, f0, t, end + 0.015);
        if (f1 != null && f1 !== f0) {
          o.frequency.exponentialRampToValueAtTime(clamp(f1, 20, ctx.sampleRate * 0.45), end);
        }
        const g = voice.gain(0);
        voice.ad(g, t, a, d, peak, exp);
        let head = o;
        if (bp > 0) {
          const f = voice.flt('bandpass', bp, q);
          head.connect(f);
          head = f;
        } else if (lp > 0) {
          const f = voice.flt('lowpass', lp, q);
          head.connect(f);
          head = f;
        }
        head.connect(g);
        if (Math.abs(panPos) > 0.01 && ctx.createStereoPanner) {
          const pn = voice.panner(panPos);
          g.connect(pn);
          pn.connect(dest);
        } else {
          g.connect(dest);
        }
        return { o, g, end };
      },

      burst({
        kind = 'pink',
        t = t0,
        a = 0.008,
        d = 0.1,
        peak = 0.25,
        flt = 'bandpass',
        f0 = 1200,
        f1 = null,
        q = 1.5,
        exp = true,
        panPos = 0,
        dest = vGain,
      }) {
        const end = t + Math.max(0.003, a) + Math.max(0.008, d);
        const n = voice.noise(kind, t, end + 0.015);
        const f = voice.flt(flt, f0, q);
        if (f1 != null && f1 !== f0) {
          f.frequency.setValueAtTime(clamp(f0, 20, ctx.sampleRate * 0.45), t);
          f.frequency.exponentialRampToValueAtTime(clamp(f1, 20, ctx.sampleRate * 0.45), end);
        }
        const g = voice.gain(0);
        voice.ad(g, t, a, d, peak, exp);
        n.connect(f);
        f.connect(g);
        if (Math.abs(panPos) > 0.01 && ctx.createStereoPanner) {
          const pn = voice.panner(panPos);
          g.connect(pn);
          pn.connect(dest);
        } else {
          g.connect(dest);
        }
        return { n, f, g, end };
      },

      mallet(freq, t, dur, peak, panPos = 0) {
        voice.tone({ type: 'sine', f0: freq, t, a: 0.004, d: dur, peak, panPos });
        voice.tone({ type: 'triangle', f0: freq * 2, t, a: 0.003, d: dur * 0.28, peak: peak * 0.22, lp: freq * 3.5, panPos });
        voice.burst({ kind: 'pink', t, a: 0.002, d: 0.016, peak: peak * 0.22, f0: clamp(freq * 2.4, 600, 3200), q: 2.2, panPos });
      },

      bell(freq, t, dur, peak, panPos = 0) {
        voice.tone({ type: 'sine', f0: freq, t, a: 0.005, d: dur, peak, panPos });
        voice.tone({ type: 'sine', f0: freq * 2.756, t, a: 0.003, d: dur * 0.26, peak: peak * 0.14, panPos });
      },
    };

    return voice;
  }

  function evictIfFull() {
    const now = ctx.currentTime;
    for (const v of active) {
      if (!v.looping && v.end < now - 0.05) {
        v.stop(true);
      }
    }
    if (active.size < MAX_VOICES) return;
    let victim = null;
    for (const v of active) {
      if (!v.looping) { victim = v; break; }
    }
    if (!victim) victim = active.values().next().value;
    if (victim) victim.stop(true);
  }

  // ---- Sound recipes ----
  const RECIPES = {
    // === GENERAL ===
    tap(v, t, r) {
      v.tone({ type: 'sine', f0: 410 * r, f1: 215 * r, t, a: 0.003, d: 0.042, peak: 0.19 });
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.018, peak: 0.15, f0: 1450 * r, q: 2.0 });
    },

    pop(v, t, r) {
      v.tone({ type: 'sine', f0: 250 * r, f1: 720 * r, t, a: 0.004, d: 0.068, peak: 0.28 });
      v.tone({ type: 'triangle', f0: 500 * r, f1: 980 * r, t, a: 0.004, d: 0.032, peak: 0.08, lp: 1800 });
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.014, peak: 0.15, f0: 1900 * r, q: 2.5 });
    },

    tick(v, t, r) {
      v.tone({ type: 'sine', f0: 1180 * r, f1: 860 * r, t, a: 0.002, d: 0.026, peak: 0.18 });
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.012, peak: 0.14, flt: 'highpass', f0: 2200 * r, q: 1.0 });
    },

    good(v, t, r) {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => {
        v.mallet(f * r, t + i * 0.068 / r, (i === 3 ? 0.34 : 0.18) / r, i === 3 ? 0.30 : 0.25, (i - 1.5) * 0.15);
      });
    },

    bad(v, t, r) {
      // Kind, funny cartoon-trombone "bwomp-womp"
      const segs = [
        { dt: 0, f0: 294 * r, f1: 262 * r, d: 0.18 },
        { dt: 0.20, f0: 247 * r, f1: 185 * r, d: 0.32 },
      ];
      for (const s of segs) {
        const ts = t + s.dt / r;
        const dur = s.d / r;
        const o = v.osc('sawtooth', s.f0, ts, ts + dur + 0.03);
        o.frequency.exponentialRampToValueAtTime(s.f1, ts + dur);
        const o2 = v.osc('triangle', s.f0 * 0.5, ts, ts + dur + 0.03);
        o2.frequency.exponentialRampToValueAtTime(s.f1 * 0.5, ts + dur);
        const flt = v.flt('lowpass', 720 * r, 2.5);
        flt.frequency.setValueAtTime(840 * r, ts);
        flt.frequency.exponentialRampToValueAtTime(380 * r, ts + dur);
        const g = v.gain(0);
        v.ad(g, ts, 0.018, dur, 0.19, false);
        o.connect(flt);
        o2.connect(flt);
        flt.connect(g);
        g.connect(v.out);
      }
    },

    win(v, t, r) {
      // ~2s cheerful toy-brass + marimba + sparkle fanfare (Tier 4 celebratory loudness)
      const mel = [
        [523.25, 0.00, 0.18],
        [659.25, 0.13, 0.18],
        [783.99, 0.26, 0.18],
        [1046.5, 0.40, 0.36],
        [783.99, 0.68, 0.16],
        [1046.5, 0.84, 0.96],
      ];
      for (const [f, dt, d] of mel) {
        const ts = t + dt / r;
        v.mallet(f * r, ts, d / r, 0.31);
        v.tone({ type: 'sawtooth', f0: f * 0.5 * r, t: ts, a: 0.015, d: d * 0.85 / r, peak: 0.13, lp: f * 2.3 * r, q: 1.4 });
      }
      const chord = [523.25, 659.25, 783.99, 1318.5];
      chord.forEach((f, i) => {
        v.bell(f * r, t + (0.86 + i * 0.028) / r, 0.98 / r, 0.16, (i - 1.5) * 0.25);
      });
      const sp = [1568, 2093, 1760, 2349, 2637, 2093];
      sp.forEach((f, i) => {
        v.bell(f * r, t + (1.04 + i * 0.11) / r, 0.34 / r, 0.10, rnd(-0.6, 0.6));
      });
    },

    chime(v, t, r) {
      const notes = [523.25, 659.25, 783.99, 987.77];
      notes.forEach((f, i) => {
        v.bell(f * r, t + i * 0.062 / r, 0.68 / r, 0.21, (i - 1.5) * 0.22);
      });
    },

    open(v, t, r) {
      v.burst({ kind: 'pink', t, a: 0.022, d: 0.14 / r, peak: 0.28, f0: 360 * r, f1: 1280 * r, q: 1.5 });
      v.mallet(392 * r, t + 0.02 / r, 0.16 / r, 0.21);
      v.mallet(587.33 * r, t + 0.085 / r, 0.22 / r, 0.24);
    },

    close(v, t, r) {
      v.burst({ kind: 'pink', t, a: 0.015, d: 0.12 / r, peak: 0.24, f0: 960 * r, f1: 280 * r, q: 1.5 });
      v.mallet(523.25 * r, t, 0.12 / r, 0.18);
      v.mallet(349.23 * r, t + 0.065 / r, 0.15 / r, 0.20);
      v.tone({ type: 'sine', f0: 150 * r, f1: 78 * r, t: t + 0.085 / r, a: 0.004, d: 0.055, peak: 0.18 });
    },

    page(v, t, r) {
      // Three-phase storybook page turn: crisp edge lift -> bending paper arc + edge crinkle -> soft settle
      v.burst({ kind: 'white', t, a: 0.004, d: 0.048 / r, peak: 0.18, f0: 2900 * r, f1: 3800 * r, q: 2.2 });
      const n = v.noise('pink', t + 0.025 / r, t + 0.36 / r);
      const body = v.flt('bandpass', 1200 * r, 1.3);
      body.frequency.setValueAtTime(1100 * r, t + 0.025 / r);
      body.frequency.exponentialRampToValueAtTime(2400 * r, t + 0.15 / r);
      body.frequency.exponentialRampToValueAtTime(920 * r, t + 0.30 / r);
      const edge = v.flt('bandpass', 3400 * r, 1.8);
      edge.frequency.setValueAtTime(3100 * r, t + 0.025 / r);
      edge.frequency.exponentialRampToValueAtTime(4400 * r, t + 0.16 / r);
      edge.frequency.exponentialRampToValueAtTime(2100 * r, t + 0.30 / r);

      const g = v.gain(0);
      g.gain.setValueAtTime(0, t + 0.025 / r);
      g.gain.linearRampToValueAtTime(0.46, t + 0.08 / r);
      g.gain.linearRampToValueAtTime(0.28, t + 0.13 / r);
      g.gain.linearRampToValueAtTime(0.56, t + 0.19 / r);
      g.gain.linearRampToValueAtTime(0.20, t + 0.27 / r);
      g.gain.linearRampToValueAtTime(0, t + 0.33 / r);

      const gEdge = v.gain(0);
      gEdge.gain.setValueAtTime(0, t + 0.025 / r);
      gEdge.gain.linearRampToValueAtTime(0.32, t + 0.09 / r);
      gEdge.gain.linearRampToValueAtTime(0.42, t + 0.18 / r);
      gEdge.gain.linearRampToValueAtTime(0, t + 0.31 / r);

      n.connect(body); body.connect(g); g.connect(v.out);
      n.connect(edge); edge.connect(gEdge); gEdge.connect(v.out);
      // Soft settle onto stack
      v.burst({ kind: 'pink', t: t + 0.25 / r, a: 0.008, d: 0.085 / r, peak: 0.28, flt: 'lowpass', f0: 880 * r, f1: 380 * r, q: 1.0 });
    },

    whoosh(v, t, r) {
      const dur = 0.40 / r;
      const n = v.noise('pink', t, t + dur + 0.03);
      const bp = v.flt('bandpass', 220 * r, 1.7);
      bp.frequency.setValueAtTime(220 * r, t);
      bp.frequency.exponentialRampToValueAtTime(1850 * r, t + dur * 0.42);
      bp.frequency.exponentialRampToValueAtTime(260 * r, t + dur);
      const g = v.gain(0);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.62, t + dur * 0.36);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur - 0.005);
      g.gain.linearRampToValueAtTime(0, t + dur);
      n.connect(bp); bp.connect(g); g.connect(v.out);
      v.burst({ kind: 'brown', t, a: dur * 0.28, d: dur * 0.68, peak: 0.30, flt: 'lowpass', f0: 440 * r, f1: 180 * r, q: 0.8 });
    },

    'swoosh-in'(v, t, r) {
      const dur = 0.23 / r;
      v.burst({ kind: 'pink', t, a: 0.025, d: dur, peak: 0.52, f0: 340 * r, f1: 2350 * r, q: 1.7 });
      v.tone({ type: 'sine', f0: 300 * r, f1: 520 * r, t: t + dur * 0.62, a: 0.006, d: 0.08 / r, peak: 0.20 });
    },

    sparkle(v, t, r) {
      const notes = [1318.5, 1568, 1760, 2093, 2349, 2637];
      notes.forEach((f, i) => {
        const dt = (i * 0.045 + rnd(0, 0.015)) / r;
        v.bell(f * r * rnd(0.98, 1.02), t + dt, 0.25 / r, 0.16, rnd(-0.6, 0.6));
      });
    },

    magic(v, t, r) {
      const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5, 1568, 2093];
      scale.forEach((f, i) => {
        const dt = (i * 0.058) / r;
        v.bell(f * r, t + dt, (0.36 + i * 0.03) / r, 0.15 + i * 0.006, (i / 9 - 0.5) * 0.8);
      });
      v.burst({ kind: 'pink', t: t + 0.04 / r, a: 0.22 / r, d: 0.60 / r, peak: 0.22, f0: 1100 * r, f1: 4200 * r, q: 2.0 });
    },

    toast(v, t, r) {
      v.bell(698.46 * r, t, 0.22 / r, 0.21);
      v.bell(880 * r, t + 0.075 / r, 0.34 / r, 0.23);
    },

    zip(v, t, r) {
      // Crisp 22-tooth zipper sliding smoothly shut + tiny metallic pull ring
      const teeth = 22;
      const total = 0.28 / r;
      const n = v.noise('white', t, t + total + 0.04);
      const bp = v.flt('bandpass', 1500 * r, 3.6);
      bp.frequency.setValueAtTime(1400 * r, t);
      bp.frequency.exponentialRampToValueAtTime(4300 * r, t + total);
      const lp = v.flt('lowpass', 5800 * r, 0.7);
      const g = v.gain(0);
      g.gain.setValueAtTime(0, t);
      for (let i = 0; i < teeth; i++) {
        const u = i / teeth;
        const ct = t + Math.pow(u, 0.90) * total;
        g.gain.setValueAtTime(0.03, ct);
        g.gain.linearRampToValueAtTime(0.46, ct + 0.0025);
        g.gain.linearRampToValueAtTime(0.025, ct + 0.010);
      }
      g.gain.linearRampToValueAtTime(0, t + total + 0.018);
      n.connect(bp); bp.connect(lp); lp.connect(g); g.connect(v.out);
      v.tone({ type: 'triangle', f0: 960 * r, f1: 2450 * r, t, a: 0.01, d: total, peak: 0.08, lp: 3400 });
    },

    stitch(v, t, r) {
      // Crisp needle poke + audible silk thread pulled cleanly through felt + snug tug
      v.burst({ kind: 'white', t, a: 0.002, d: 0.015, peak: 0.24, f0: 3000 * r, q: 2.8 });
      v.burst({ kind: 'pink', t: t + 0.022 / r, a: 0.018, d: 0.145 / r, peak: 0.42, f0: 1850 * r, f1: 3250 * r, q: 2.2 });
      v.tone({ type: 'sine', f0: 420 * r, f1: 260 * r, t: t + 0.155 / r, a: 0.003, d: 0.028, peak: 0.11 });
    },

    boing(v, t, r) {
      const dur = 0.48 / r;
      const o = v.osc('triangle', 170 * r, t, t + dur + 0.03);
      o.frequency.setValueAtTime(165 * r, t);
      o.frequency.exponentialRampToValueAtTime(420 * r, t + 0.07 / r);
      o.frequency.exponentialRampToValueAtTime(245 * r, t + dur);
      const lfo = v.osc('sine', 14.5 * r, t, t + dur + 0.03);
      const lfoG = v.gain(0);
      lfoG.gain.setValueAtTime(75 * r, t + 0.04 / r);
      lfoG.gain.exponentialRampToValueAtTime(4, t + dur);
      lfo.connect(lfoG);
      lfoG.connect(o.frequency);
      const lp = v.flt('lowpass', 1450 * r, 1.2);
      const g = v.gain(0);
      v.ad(g, t, 0.008, dur, 0.33, true);
      o.connect(lp); lp.connect(g); g.connect(v.out);
    },

    squish(v, t, r) {
      v.burst({ kind: 'pink', t, a: 0.014, d: 0.18 / r, peak: 0.46, f0: 980 * r, f1: 320 * r, q: 4.8 });
      v.tone({ type: 'sine', f0: 360 * r, f1: 185 * r, t, a: 0.008, d: 0.095 / r, peak: 0.22 });
      v.tone({ type: 'sine', f0: 210 * r, f1: 420 * r, t: t + 0.07 / r, a: 0.01, d: 0.11 / r, peak: 0.20 });
    },

    knock(v, t, r) {
      for (const dt of [0, 0.155]) {
        const ts = t + dt / r;
        const p = dt === 0 ? 1 : 0.92;
        v.tone({ type: 'sine', f0: 205 * r, f1: 165 * r, t: ts, a: 0.003, d: 0.068, peak: 0.26 * p });
        v.tone({ type: 'sine', f0: 475 * r, f1: 410 * r, t: ts, a: 0.002, d: 0.036, peak: 0.12 * p });
        v.burst({ kind: 'pink', t: ts, a: 0.002, d: 0.022, peak: 0.22 * p, f0: 1150 * r, q: 2.2 });
      }
    },

    door(v, t, r) {
      // Wooden latch click -> cosy wooden hinge creak -> soft cushion settle
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.024, peak: 0.28, f0: 1250 * r, q: 2.2 });
      v.tone({ type: 'sine', f0: 560 * r, f1: 280 * r, t, a: 0.002, d: 0.028, peak: 0.16 });
      const ts = t + 0.065 / r;
      const dur = 0.34 / r;
      const o = v.osc('sawtooth', 330 * r, ts, ts + dur + 0.02);
      o.frequency.setValueAtTime(325 * r, ts);
      o.frequency.exponentialRampToValueAtTime(510 * r, ts + dur * 0.55);
      o.frequency.exponentialRampToValueAtTime(420 * r, ts + dur);
      const lfo = v.osc('sine', 15.5 * r, ts, ts + dur + 0.02);
      const lg = v.gain(0.085);
      const bp = v.flt('bandpass', 680 * r, 3.8);
      const lp = v.flt('lowpass', 1700 * r, 0.8);
      const g = v.gain(0);
      v.ad(g, ts, 0.032, dur, 0.22, false);
      lfo.connect(lg); lg.connect(g.gain);
      o.connect(bp); bp.connect(lp); lp.connect(g); g.connect(v.out);
      v.tone({ type: 'sine', f0: 135 * r, f1: 68 * r, t: ts + dur * 0.90, a: 0.005, d: 0.085, peak: 0.22 });
    },

    star(v, t, r) {
      const notes = [783.99, 1174.66, 1567.98];
      notes.forEach((f, i) => {
        v.bell(f * r, t + i * 0.052 / r, (0.28 + i * 0.08) / r, 0.22, (i - 1) * 0.25);
      });
    },

    coin(v, t, r) {
      v.bell(987.77 * r, t, 0.14 / r, 0.24);
      v.bell(1318.51 * r, t + 0.068 / r, 0.36 / r, 0.26);
      v.tone({ type: 'triangle', f0: 2637 * r, t: t + 0.068 / r, a: 0.003, d: 0.09 / r, peak: 0.06, lp: 4000 });
    },

    unlock(v, t, r) {
      // Chunky padlock tumbler click-clack + cheerful confirmation chime
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.022, peak: 0.32, f0: 1650 * r, q: 2.2 });
      v.tone({ type: 'triangle', f0: 760 * r, f1: 480 * r, t, a: 0.002, d: 0.032, peak: 0.19 });
      v.burst({ kind: 'pink', t: t + 0.075 / r, a: 0.002, d: 0.028, peak: 0.36, f0: 1050 * r, q: 2.0 });
      v.tone({ type: 'sine', f0: 360 * r, f1: 210 * r, t: t + 0.075 / r, a: 0.002, d: 0.036, peak: 0.20 });
      v.bell(659.25 * r, t + 0.14 / r, 0.22 / r, 0.22);
      v.bell(987.77 * r, t + 0.21 / r, 0.34 / r, 0.24);
    },

    countdown(v, t, r) {
      v.mallet(440 * r, t, 0.19 / r, 0.28);
    },

    go(v, t, r) {
      v.mallet(880 * r, t, 0.42 / r, 0.28);
      v.bell(1108.73 * r, t + 0.02 / r, 0.44 / r, 0.19, -0.2);
      v.bell(1318.51 * r, t + 0.04 / r, 0.48 / r, 0.19, 0.2);
    },

    'drum-roll'(v, t, r) {
      const hits = 30;
      const span = 1.32 / r;
      const n = v.noise('pink', t, t + span + 0.30);
      const bp = v.flt('bandpass', 2000 * r, 1.1);
      const ng = v.gain(0);
      ng.gain.setValueAtTime(0, t);
      n.connect(bp); bp.connect(ng); ng.connect(v.out);

      for (let i = 0; i < hits; i++) {
        const u = i / hits;
        const ht = t + Math.pow(u, 0.94) * span;
        const amp = 0.14 + u * 0.40;
        ng.gain.setValueAtTime(0.008, ht);
        ng.gain.linearRampToValueAtTime(amp, ht + 0.004);
        ng.gain.exponentialRampToValueAtTime(0.012, ht + 0.038);
        const fHead = (i % 2 === 0 ? 185 : 198) * r;
        v.tone({ type: 'sine', f0: fHead, f1: fHead * 0.72, t: ht, a: 0.003, d: 0.038, peak: (0.08 + u * 0.18), panPos: i % 2 ? 0.12 : -0.12 });
      }
      const fin = t + span + 0.04 / r;
      ng.gain.setValueAtTime(0.01, fin);
      ng.gain.linearRampToValueAtTime(0.55, fin + 0.004);
      ng.gain.exponentialRampToValueAtTime(0.002, fin + 0.18);
      ng.gain.linearRampToValueAtTime(0, fin + 0.20);
      v.tone({ type: 'sine', f0: 215 * r, f1: 112 * r, t: fin, a: 0.003, d: 0.13, peak: 0.30 });
      v.bell(1046.5 * r, fin, 0.26, 0.12);
    },

    applause(v, t, r) {
      // ~2s small friendly crowd: 6 stereo palm-resonance clappers + warm room clap wash
      const dur = 2.08 / r;
      const lanes = [
        { pan: -0.68, f: 920,  q: 1.6, rate: 0.198, start: 0.00, end: 1.80 },
        { pan: -0.40, f: 1240, q: 1.7, rate: 0.174, start: 0.04, end: 1.92 },
        { pan: -0.12, f: 1540, q: 1.8, rate: 0.214, start: 0.08, end: 1.75 },
        { pan: 0.15,  f: 1120, q: 1.6, rate: 0.186, start: 0.06, end: 1.96 },
        { pan: 0.42,  f: 1820, q: 1.9, rate: 0.205, start: 0.11, end: 1.86 },
        { pan: 0.68,  f: 1380, q: 1.7, rate: 0.168, start: 0.14, end: 1.90 },
      ];
      for (const lane of lanes) {
        const n = v.noise('pink', t, t + dur + 0.12);
        const bp = v.flt('bandpass', lane.f * r, lane.q);
        const lp = v.flt('lowpass', 3600 * r, 0.7);
        const g = v.gain(0);
        const pn = v.panner(lane.pan);
        n.connect(bp); bp.connect(lp); lp.connect(g); g.connect(pn); pn.connect(v.out);

        g.gain.setValueAtTime(0, t);
        for (let ct = lane.start; ct < lane.end; ct += lane.rate * rnd(0.84, 1.16)) {
          const at = t + ct / r;
          const fadeIn = 0.35 + 0.65 * Math.min(1, ct / 0.26);
          const fadeOut = ct > 1.32 ? Math.max(0.20, 1 - (ct - 1.32) / 0.70) : 1;
          const amp = Math.max(0.02, (0.58 + rnd(0, 0.32)) * fadeIn * fadeOut);
          // Cupped palm double-slap transient
          g.gain.setValueAtTime(0.005, at);
          g.gain.linearRampToValueAtTime(amp, at + 0.0025);
          g.gain.exponentialRampToValueAtTime(amp * 0.34, at + 0.011);
          g.gain.linearRampToValueAtTime(amp * 0.74, at + 0.015);
          g.gain.exponentialRampToValueAtTime(0.003, at + 0.044);
          g.gain.linearRampToValueAtTime(0, at + 0.048);
        }
      }
      // Warm room clap fullness underneath the peak
      v.burst({ kind: 'pink', t: t + 0.12 / r, a: 0.32 / r, d: 1.55 / r, peak: 0.34, f0: 1320 * r, q: 0.85 });
    },

    giggle(v, t, r) {
      // Cute bubbly synthetic giggle ("hee-hee-hee-ha-ha!") with soft breathy onsets & warm vowels
      const syls = [
        { dt: 0.000, f0: 560, fp: 680, f1: 590, vf1: 520, vf2: 2250, d: 0.082, amp: 0.26 },
        { dt: 0.102, f0: 615, fp: 745, f1: 640, vf1: 560, vf2: 2350, d: 0.080, amp: 0.29 },
        { dt: 0.204, f0: 585, fp: 705, f1: 590, vf1: 620, vf2: 2100, d: 0.085, amp: 0.29 },
        { dt: 0.308, f0: 520, fp: 615, f1: 510, vf1: 680, vf2: 1850, d: 0.088, amp: 0.26 },
        { dt: 0.415, f0: 470, fp: 540, f1: 445, vf1: 640, vf2: 1700, d: 0.105, amp: 0.21 },
      ];
      for (const s of syls) {
        const ts = t + s.dt / r;
        const dur = s.d / r;
        // Tiny playful "h-" giggle breath right before each vocal chirp
        v.burst({ kind: 'pink', t: ts, a: 0.006, d: 0.028 / r, peak: 0.14, f0: s.vf2 * r, q: 2.2 });

        const vStart = ts + 0.012 / r;
        const o = v.osc('sawtooth', s.f0 * r, vStart, vStart + dur + 0.02);
        o.frequency.exponentialRampToValueAtTime(s.fp * r, vStart + dur * 0.48);
        o.frequency.exponentialRampToValueAtTime(s.f1 * r, vStart + dur);
        // Warm fundamental sine blended in so it feels sweet & plush, never reedy
        const s0 = v.osc('sine', s.f0 * r, vStart, vStart + dur + 0.02);
        s0.frequency.exponentialRampToValueAtTime(s.fp * r, vStart + dur * 0.48);
        s0.frequency.exponentialRampToValueAtTime(s.f1 * r, vStart + dur);

        const f1 = v.flt('bandpass', s.vf1 * r, 3.0);
        const f2 = v.flt('bandpass', s.vf2 * r, 3.6);
        const g1 = v.gain(0);
        const g2 = v.gain(0);
        const gs = v.gain(0);
        v.ad(g1, vStart, 0.014, dur, s.amp * 0.72, false);
        v.ad(g2, vStart, 0.014, dur, s.amp * 0.46, false);
        v.ad(gs, vStart, 0.014, dur, s.amp * 0.58, false);
        o.connect(f1); f1.connect(g1); g1.connect(v.out);
        o.connect(f2); f2.connect(g2); g2.connect(v.out);
        s0.connect(gs); gs.connect(v.out);
      }
    },

    bunny(v, t, r) {
      const pips = [
        { dt: 0, f0: 780, fp: 1260, f1: 1020, d: 0.085, amp: 0.22 },
        { dt: 0.125, f0: 880, fp: 1480, f1: 1160, d: 0.105, amp: 0.24 },
      ];
      for (const p of pips) {
        const ts = t + p.dt / r;
        const dur = p.d / r;
        const o = v.osc('triangle', p.f0 * r, ts, ts + dur + 0.02);
        o.frequency.exponentialRampToValueAtTime(p.fp * r, ts + dur * 0.52);
        o.frequency.exponentialRampToValueAtTime(p.f1 * r, ts + dur);
        const lp = v.flt('lowpass', 2600 * r, 1.6);
        const g = v.gain(0);
        v.ad(g, ts, 0.012, dur, p.amp, false);
        o.connect(lp); lp.connect(g); g.connect(v.out);
      }
    },

    'bunny-caught'(v, t, r) {
      RECIPES.bunny(v, t, r * 1.06);
      const notes = [659.25, 783.99, 1046.5, 1318.5, 1568];
      notes.forEach((f, i) => {
        v.bell(f * r, t + (0.18 + i * 0.068) / r, 0.36 / r, 0.20, (i - 2) * 0.22);
      });
    },

    // === GAMES ===
    jump(v, t, r) {
      v.tone({ type: 'triangle', f0: 215 * r, f1: 590 * r, t, a: 0.008, d: 0.16 / r, peak: 0.29, lp: 1900 * r });
      v.burst({ kind: 'pink', t, a: 0.005, d: 0.055, peak: 0.14, f0: 680 * r, f1: 1300 * r, q: 1.4 });
    },

    land(v, t, r) {
      v.tone({ type: 'sine', f0: 148 * r, f1: 56 * r, t, a: 0.004, d: 0.09, peak: 0.30 });
      v.burst({ kind: 'pink', t, a: 0.004, d: 0.065, peak: 0.20, flt: 'lowpass', f0: 460 * r, f1: 180 * r, q: 0.9 });
    },

    bounce(v, t, r) {
      const dur = 0.15 / r;
      const o = v.osc('sine', 240 * r, t, t + dur + 0.02);
      o.frequency.exponentialRampToValueAtTime(165 * r, t + 0.032 / r);
      o.frequency.exponentialRampToValueAtTime(415 * r, t + dur);
      const g = v.gain(0);
      v.ad(g, t, 0.005, dur, 0.30, true);
      o.connect(g); g.connect(v.out);
    },

    bump(v, t, r) {
      v.tone({ type: 'sine', f0: 190 * r, f1: 88 * r, t, a: 0.004, d: 0.095, peak: 0.29 });
      v.tone({ type: 'triangle', f0: 320 * r, f1: 190 * r, t, a: 0.003, d: 0.05, peak: 0.12, lp: 700 });
      v.burst({ kind: 'pink', t, a: 0.003, d: 0.035, peak: 0.14, flt: 'lowpass', f0: 550 * r });
    },

    eat(v, t, r) {
      // Cute crunchy biscuit "nom-nom!"
      for (const dt of [0, 0.125]) {
        const ts = t + dt / r;
        v.burst({ kind: 'pink', t: ts, a: 0.003, d: 0.062, peak: 0.44, f0: 1600 * r, f1: 820 * r, q: 1.7 });
        v.burst({ kind: 'white', t: ts + 0.012 / r, a: 0.002, d: 0.035, peak: 0.16, f0: 2600 * r, q: 2.2 });
        v.tone({ type: 'sine', f0: 270 * r, f1: 440 * r, t: ts + 0.015 / r, a: 0.005, d: 0.055, peak: 0.21 });
      }
    },

    hit(v, t, r) {
      v.tone({ type: 'sine', f0: 185 * r, f1: 64 * r, t, a: 0.003, d: 0.10, peak: 0.32 });
      v.burst({ kind: 'pink', t, a: 0.003, d: 0.048, peak: 0.26, f0: 980 * r, f1: 420 * r, q: 1.3 });
    },

    'shoot-bubble'(v, t, r) {
      v.burst({ kind: 'pink', t, a: 0.005, d: 0.055, peak: 0.22, f0: 1150 * r, f1: 2200 * r, q: 2.0 });
      v.tone({ type: 'sine', f0: 290 * r, f1: 790 * r, t: t + 0.012 / r, a: 0.005, d: 0.095 / r, peak: 0.28 });
    },

    'laser-soft'(v, t, r) {
      const dur = 0.17 / r;
      v.tone({ type: 'triangle', f0: 1220 * r, f1: 250 * r, t, a: 0.006, d: dur, peak: 0.24, lp: 2200 * r });
      v.tone({ type: 'sine', f0: 1820 * r, f1: 420 * r, t, a: 0.005, d: dur * 0.7, peak: 0.10 });
    },

    'explode-soft'(v, t, r) {
      // Pillowy poof + clearly audible fluttering airy feathers
      v.tone({ type: 'sine', f0: 155 * r, f1: 52 * r, t, a: 0.006, d: 0.16 / r, peak: 0.28 });
      v.burst({ kind: 'brown', t, a: 0.01, d: 0.22 / r, peak: 0.28, flt: 'lowpass', f0: 540 * r, f1: 160 * r, q: 0.9 });
      for (let i = 0; i < 5; i++) {
        v.burst({
          kind: 'pink',
          t: t + (0.04 + i * 0.065) / r,
          a: 0.022,
          d: 0.15 / r,
          peak: 0.28 - i * 0.032,
          f0: (1450 + i * 240) * r,
          f1: (2350 + i * 160) * r,
          q: 1.9,
          panPos: (i % 2 ? 1 : -1) * (0.22 + i * 0.12),
        });
      }
    },

    'power-up'(v, t, r) {
      const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
      notes.forEach((f, i) => {
        v.mallet(f * r, t + i * 0.056 / r, (i === 5 ? 0.34 : 0.14) / r, 0.22 + i * 0.012, (i - 2.5) * 0.12);
      });
      v.bell(1568 * r, t + 0.30 / r, 0.34 / r, 0.14);
    },

    'slide-ice'(v, t, r) {
      // Looping smooth crystalline skate-on-ice glide
      const n = v.noise('pink', t, null);
      const bp1 = v.flt('bandpass', 2400 * r, 2.0);
      const bp2 = v.flt('bandpass', 4200 * r, 2.6);
      const lfo = v.osc('sine', 0.55 * r, t, null);
      const lfoG = v.gain(480 * r);
      lfo.connect(lfoG); lfoG.connect(bp1.frequency);
      const g1 = v.gain(0);
      const g2 = v.gain(0);
      g1.gain.setValueAtTime(0, t); g1.gain.linearRampToValueAtTime(0.32, t + 0.18);
      g2.gain.setValueAtTime(0, t); g2.gain.linearRampToValueAtTime(0.16, t + 0.18);
      n.connect(bp1); bp1.connect(g1); g1.connect(v.out);
      n.connect(bp2); bp2.connect(g2); g2.connect(v.out);
    },

    flipper(v, t, r) {
      v.tone({ type: 'triangle', f0: 175 * r, f1: 350 * r, t, a: 0.003, d: 0.05, peak: 0.26, lp: 1200 });
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.022, peak: 0.28, f0: 1650 * r, q: 2.0 });
    },

    bumper(v, t, r) {
      v.tone({ type: 'sine', f0: 250 * r, f1: 125 * r, t, a: 0.003, d: 0.06, peak: 0.27 });
      v.bell(783.99 * r, t, 0.18 / r, 0.24);
      v.bell(1174.66 * r, t + 0.015 / r, 0.16 / r, 0.14);
    },

    match(v, t, r) {
      v.mallet(659.25 * r, t, 0.16 / r, 0.25, -0.15);
      v.mallet(987.77 * r, t + 0.072 / r, 0.28 / r, 0.27, 0.15);
      v.bell(1975.5 * r, t + 0.075 / r, 0.24 / r, 0.09);
    },

    'flip-card'(v, t, r) {
      // Crisp playing-card snap and swift paper flip
      v.burst({ kind: 'white', t, a: 0.002, d: 0.016, peak: 0.26, f0: 2900 * r, q: 2.2 });
      v.burst({ kind: 'pink', t: t + 0.010 / r, a: 0.008, d: 0.092 / r, peak: 0.62, f0: 1350 * r, f1: 2700 * r, q: 1.5 });
      v.tone({ type: 'sine', f0: 320 * r, f1: 180 * r, t: t + 0.004, a: 0.002, d: 0.018, peak: 0.10 });
    },

    shuffle(v, t, r) {
      const cards = 16;
      const span = 0.34 / r;
      const n = v.noise('pink', t, t + span + 0.09);
      const bp = v.flt('bandpass', 2250 * r, 1.6);
      const g = v.gain(0);
      g.gain.setValueAtTime(0, t);
      for (let i = 0; i < cards; i++) {
        const ct = t + (i / cards) * span + rnd(0, 0.006);
        const amp = 0.36 + rnd(0, 0.18);
        g.gain.setValueAtTime(0.01, ct);
        g.gain.linearRampToValueAtTime(amp, ct + 0.0025);
        g.gain.exponentialRampToValueAtTime(0.008, ct + 0.016);
      }
      g.gain.linearRampToValueAtTime(0, t + span + 0.03);
      n.connect(bp); bp.connect(g); g.connect(v.out);
      v.tone({ type: 'sine', f0: 220 * r, f1: 120 * r, t: t + span + 0.025 / r, a: 0.004, d: 0.045, peak: 0.19 });
    },

    dice(v, t, r) {
      // Pair of wooden dice clattering and settling on a tabletop
      const times = [0, 0.038, 0.078, 0.125, 0.168, 0.206, 0.236, 0.262, 0.284];
      times.forEach((dt, i) => {
        const ts = t + (dt + rnd(0, 0.006)) / r;
        const amp = Math.pow(0.87, i) * (i === 1 ? 0.72 : 1);
        const fBase = (1320 + rnd(-180, 260)) * r;
        v.tone({ type: 'sine', f0: fBase, f1: fBase * 0.88, t: ts, a: 0.002, d: 0.018, peak: 0.26 * amp, panPos: rnd(-0.3, 0.3) });
        v.tone({ type: 'sine', f0: fBase * 1.66, t: ts, a: 0.002, d: 0.012, peak: 0.13 * amp });
        v.burst({ kind: 'pink', t: ts, a: 0.002, d: 0.014, peak: 0.24 * amp, f0: 1950 * r, q: 2.0 });
      });
    },

    'piece-place'(v, t, r) {
      v.tone({ type: 'sine', f0: 270 * r, f1: 150 * r, t, a: 0.003, d: 0.052, peak: 0.26 });
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.018, peak: 0.22, f0: 1650 * r, q: 2.2 });
    },

    'piece-slide'(v, t, r) {
      v.burst({ kind: 'pink', t, a: 0.018, d: 0.15 / r, peak: 0.34, f0: 680 * r, f1: 1120 * r, q: 1.5 });
      v.tone({ type: 'sine', f0: 195 * r, f1: 165 * r, t: t + 0.01, a: 0.02, d: 0.11 / r, peak: 0.10 });
    },

    'lose-gently'(v, t, r) {
      const notes = [
        [392.00, 0.00, 0.22],
        [349.23, 0.17, 0.22],
        [329.63, 0.35, 0.24],
        [293.66, 0.54, 0.26],
        [261.63, 0.74, 0.44],
      ];
      for (const [f, dt, d] of notes) {
        v.mallet(f * r, t + dt / r, d / r, 0.24);
      }
    },

    'type-key'(v, t, r) {
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.015, peak: 0.28, f0: 2150 * r, q: 2.2 });
      v.tone({ type: 'sine', f0: 320 * r, f1: 180 * r, t: t + 0.004, a: 0.002, d: 0.024, peak: 0.19 });
    },

    'level-up'(v, t, r) {
      // Bright Tier 4 celebration
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1568];
      notes.forEach((f, i) => {
        v.mallet(f * r, t + i * 0.065 / r, (i === 6 ? 0.56 : 0.18) / r, 0.30, (i - 3) * 0.12);
      });
      [523.25, 783.99, 1046.5, 1568].forEach((f, i) => {
        v.bell(f * r, t + (0.44 + i * 0.02) / r, 0.60 / r, 0.19, (i - 1.5) * 0.25);
      });
      v.bell(2093 * r, t + 0.58 / r, 0.42 / r, 0.11, 0.3);
    },

    // === MAKING ===
    pencil(v, t, r) {
      // Crisp 3-stroke graphite scribble with paper-tooth texture
      const n = v.noise('white', t, t + 0.34 / r);
      const bp1 = v.flt('bandpass', 2200 * r, 2.0);
      const bp2 = v.flt('bandpass', 3900 * r, 2.5);
      const g = v.gain(0);
      const lfo = v.osc('sine', 44 * r, t, t + 0.34 / r);
      const lg = v.gain(0.08);
      lfo.connect(lg); lg.connect(g.gain);
      g.gain.setValueAtTime(0, t);
      const strokes = [
        [0.00, 0.088, 0.30, 2000],
        [0.098, 0.184, 0.34, 2750],
        [0.194, 0.292, 0.26, 2200],
      ];
      for (const [s0, s1, amp, freq] of strokes) {
        bp1.frequency.setValueAtTime(freq * r, t + s0 / r);
        g.gain.setValueAtTime(0.02, t + s0 / r);
        g.gain.linearRampToValueAtTime(amp, t + (s0 + 0.018) / r);
        g.gain.linearRampToValueAtTime(0.02, t + s1 / r);
      }
      g.gain.linearRampToValueAtTime(0, t + 0.31 / r);
      n.connect(bp1); bp1.connect(g);
      n.connect(bp2); bp2.connect(g);
      g.connect(v.out);
    },

    brush(v, t, r) {
      // Warm silky bristle brushstroke sweep
      const dur = 0.26 / r;
      const n = v.noise('pink', t, t + dur + 0.03);
      const bp = v.flt('bandpass', 950 * r, 1.2);
      bp.frequency.setValueAtTime(900 * r, t);
      bp.frequency.exponentialRampToValueAtTime(2050 * r, t + dur * 0.45);
      bp.frequency.exponentialRampToValueAtTime(1020 * r, t + dur);
      const g = v.gain(0);
      v.ad(g, t, dur * 0.26, dur * 0.74, 0.52, false);
      n.connect(bp); bp.connect(g); g.connect(v.out);
    },

    stamp(v, t, r) {
      v.tone({ type: 'sine', f0: 175 * r, f1: 78 * r, t, a: 0.005, d: 0.08, peak: 0.30 });
      v.burst({ kind: 'pink', t, a: 0.004, d: 0.06, peak: 0.22, flt: 'lowpass', f0: 680 * r, f1: 240 * r });
      v.tone({ type: 'sine', f0: 230 * r, f1: 390 * r, t: t + 0.088 / r, a: 0.004, d: 0.042, peak: 0.18 });
    },

    fill(v, t, r) {
      // Cozy pouring paint stream + rising bubbly glugs
      v.burst({ kind: 'pink', t, a: 0.04, d: 0.46 / r, peak: 0.34, f0: 540 * r, f1: 1020 * r, q: 1.5 });
      const glugs = [275, 335, 405, 485, 585, 700];
      glugs.forEach((f, i) => {
        const dt = (0.02 + i * 0.068 + rnd(0, 0.012)) / r;
        v.tone({ type: 'sine', f0: f * r, f1: f * 1.64 * r, t: t + dt, a: 0.006, d: 0.068 / r, peak: 0.26, panPos: rnd(-0.2, 0.2) });
      });
    },

    undo(v, t, r) {
      v.burst({ kind: 'pink', t, a: 0.012, d: 0.13 / r, peak: 0.28, f0: 1700 * r, f1: 520 * r, q: 1.7 });
      v.mallet(659.25 * r, t, 0.09 / r, 0.21);
      v.mallet(440 * r, t + 0.062 / r, 0.14 / r, 0.23);
    },

    snip(v, t, r) {
      v.burst({ kind: 'white', t, a: 0.005, d: 0.056 / r, peak: 0.26, f0: 3200 * r, f1: 4900 * r, q: 2.6 });
      const ct = t + 0.048 / r;
      v.tone({ type: 'sine', f0: 3850 * r, f1: 3200 * r, t: ct, a: 0.002, d: 0.032, peak: 0.15 });
      v.tone({ type: 'sine', f0: 2450 * r, t: ct, a: 0.002, d: 0.024, peak: 0.12 });
      v.burst({ kind: 'white', t: ct, a: 0.002, d: 0.015, peak: 0.18, flt: 'highpass', f0: 3400 * r });
    },

    camera(v, t, r) {
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.024, peak: 0.34, f0: 2400 * r, q: 1.9 });
      v.tone({ type: 'sine', f0: 1550 * r, f1: 980 * r, t, a: 0.002, d: 0.018, peak: 0.13 });
      const t2 = t + 0.062 / r;
      v.burst({ kind: 'pink', t: t2, a: 0.002, d: 0.032, peak: 0.36, f0: 1850 * r, q: 1.8 });
      v.tone({ type: 'sine', f0: 230 * r, f1: 110 * r, t: t2, a: 0.003, d: 0.038, peak: 0.20 });
    },

    // === WORLD ===
    bubble(v, t, r) {
      v.tone({ type: 'sine', f0: 310 * r, f1: 890 * r, t, a: 0.006, d: 0.095 / r, peak: 0.29 });
    },

    bubbles(v, t, r) {
      v.burst({ kind: 'pink', t, a: 0.05, d: 0.48 / r, peak: 0.16, f0: 620 * r, f1: 920 * r, q: 1.5 });
      const count = 6;
      for (let i = 0; i < count; i++) {
        const dt = (i * 0.075 + rnd(0, 0.028)) / r;
        const f0 = rnd(260, 480) * r;
        v.tone({ type: 'sine', f0, f1: f0 * rnd(2.2, 2.9), t: t + dt, a: 0.005, d: rnd(0.065, 0.105) / r, peak: rnd(0.20, 0.28), panPos: rnd(-0.45, 0.45) });
      }
    },

    sonar(v, t, r) {
      v.tone({ type: 'sine', f0: 1318.5 * r, t, a: 0.008, d: 0.85 / r, peak: 0.27 });
      v.tone({ type: 'sine', f0: 2637 * r, t, a: 0.006, d: 0.22 / r, peak: 0.05 });
      v.tone({ type: 'sine', f0: 1318.5 * r, t: t + 0.34 / r, a: 0.015, d: 0.58 / r, peak: 0.09 });
    },

    splash(v, t, r) {
      // Plunge body + fuller juicy mid-water wave + frothy spray + sparkling droplets
      v.tone({ type: 'sine', f0: 210 * r, f1: 76 * r, t, a: 0.005, d: 0.11, peak: 0.28 });
      v.burst({ kind: 'pink', t, a: 0.008, d: 0.20 / r, peak: 0.46, f0: 1100 * r, f1: 480 * r, q: 1.0 });
      v.burst({ kind: 'pink', t: t + 0.02 / r, a: 0.024, d: 0.48 / r, peak: 0.38, f0: 2350 * r, f1: 740 * r, q: 0.85 });
      for (let i = 0; i < 6; i++) {
        const dt = (0.055 + i * 0.068 + rnd(0, 0.022)) / r;
        const f0 = rnd(520, 980) * r;
        v.tone({ type: 'sine', f0, f1: f0 * 1.9, t: t + dt, a: 0.004, d: 0.06 / r, peak: rnd(0.11, 0.17), panPos: rnd(-0.55, 0.55) });
      }
    },

    dive(v, t, r) {
      v.tone({ type: 'sine', f0: 195 * r, f1: 68 * r, t, a: 0.008, d: 0.15, peak: 0.28 });
      v.burst({ kind: 'pink', t, a: 0.02, d: 0.44 / r, peak: 0.36, flt: 'lowpass', f0: 2300 * r, f1: 240 * r, q: 1.4 });
      for (let i = 0; i < 4; i++) {
        const dt = (0.14 + i * 0.075) / r;
        const f0 = (220 + i * 55) * r;
        v.tone({ type: 'sine', f0, f1: f0 * 2.1, t: t + dt, a: 0.008, d: 0.085 / r, peak: 0.17, lp: 900 * r });
      }
    },

    dig(v, t, r) {
      v.tone({ type: 'sine', f0: 155 * r, f1: 72 * r, t, a: 0.005, d: 0.095, peak: 0.26 });
      const n = v.noise('pink', t, t + 0.25 / r);
      const bp = v.flt('bandpass', 950 * r, 1.4);
      bp.frequency.setValueAtTime(780 * r, t);
      bp.frequency.exponentialRampToValueAtTime(1450 * r, t + 0.09 / r);
      bp.frequency.exponentialRampToValueAtTime(620 * r, t + 0.22 / r);
      const g = v.gain(0);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.40, t + 0.02 / r);
      g.gain.linearRampToValueAtTime(0.20, t + 0.06 / r);
      g.gain.linearRampToValueAtTime(0.36, t + 0.11 / r);
      g.gain.linearRampToValueAtTime(0, t + 0.23 / r);
      n.connect(bp); bp.connect(g); g.connect(v.out);
    },

    'brush-dust'(v, t, r) {
      // Delicate double archaeologist brush sweep (audible, airy & gentle)
      for (const dt of [0, 0.135]) {
        const ts = t + dt / r;
        v.burst({ kind: 'pink', t: ts, a: 0.016, d: 0.105 / r, peak: 0.56, f0: 1850 * r, f1: 3150 * r, q: 1.5 });
      }
    },

    'bone-found'(v, t, r) {
      v.mallet(392 * r, t, 0.11 / r, 0.24);
      v.mallet(493.88 * r, t + 0.075 / r, 0.12 / r, 0.26);
      const fanfare = [587.33, 739.99, 880, 1174.66];
      fanfare.forEach((f, i) => {
        v.bell(f * r, t + (0.17 + i * 0.068) / r, (i === 3 ? 0.52 : 0.24) / r, 0.22, (i - 1.5) * 0.22);
      });
    },

    twinkle(v, t, r) {
      const f = 1760 * r;
      v.tone({ type: 'sine', f0: f, t, a: 0.035, d: 0.52 / r, peak: 0.16 });
      v.tone({ type: 'sine', f0: f + 5.5, t, a: 0.04, d: 0.48 / r, peak: 0.13 });
    },

    rocket(v, t, r) {
      // ~2s friendly storybook rocket launch: warm ignition + soaring exhaust sweep
      const dur = 1.98 / r;
      v.tone({ type: 'sine', f0: 175 * r, f1: 660 * r, t, a: 0.05, d: 0.48 / r, peak: 0.14 });
      const br = v.noise('brown', t, t + dur + 0.05);
      const lp = v.flt('lowpass', 240 * r, 0.9);
      lp.frequency.setValueAtTime(190 * r, t);
      lp.frequency.exponentialRampToValueAtTime(620 * r, t + dur * 0.45);
      lp.frequency.exponentialRampToValueAtTime(220 * r, t + dur);
      const bg = v.gain(0);
      bg.gain.setValueAtTime(0, t);
      bg.gain.linearRampToValueAtTime(0.40, t + 0.24 / r);
      bg.gain.setValueAtTime(0.36, t + 0.96 / r);
      bg.gain.exponentialRampToValueAtTime(0.001, t + dur - 0.01);
      bg.gain.linearRampToValueAtTime(0, t + dur);
      br.connect(lp); lp.connect(bg); bg.connect(v.out);

      const pk = v.noise('pink', t + 0.06 / r, t + dur + 0.05);
      const bp = v.flt('bandpass', 480 * r, 1.0);
      bp.frequency.setValueAtTime(380 * r, t + 0.06 / r);
      bp.frequency.exponentialRampToValueAtTime(1850 * r, t + dur * 0.58);
      bp.frequency.exponentialRampToValueAtTime(2800 * r, t + dur);
      const pg = v.gain(0);
      pg.gain.setValueAtTime(0, t + 0.06 / r);
      pg.gain.linearRampToValueAtTime(0.46, t + 0.36 / r);
      pg.gain.exponentialRampToValueAtTime(0.001, t + dur - 0.01);
      pg.gain.linearRampToValueAtTime(0, t + dur);
      pk.connect(bp); bp.connect(pg); pg.connect(v.out);
    },

    crickets(v, t, r) {
      const s = v.noise('crickets', t, null, { playbackRate: r });
      const lp = v.flt('lowpass', 4900 * r, 0.7);
      const g = v.gain(0);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.72, t + 0.25);
      s.connect(lp); lp.connect(g); g.connect(v.out);
      // Whisper-quiet warm night air bed
      const air = v.noise('pink', t, null);
      const af = v.flt('lowpass', 480 * r, 0.7);
      const ag = v.gain(0);
      ag.gain.setValueAtTime(0, t);
      ag.gain.linearRampToValueAtTime(0.04, t + 0.35);
      air.connect(af); af.connect(ag); ag.connect(v.out);
    },

    waves(v, t, r) {
      // Peaceful ocean surf rolling in and receding on a sandy shore
      const n1 = v.noise('pink', t, null, { offset: 0.1 });
      const n2 = v.noise('pink', t, null, { offset: 1.1 });
      const lp = v.flt('lowpass', 520 * r, 0.7);
      const foam = v.flt('bandpass', 1500 * r, 0.85);
      const swell = v.osc('sine', 0.22 * r, t, null);
      const fMod = v.gain(300 * r);
      swell.connect(fMod); fMod.connect(lp.frequency);

      const gBody = v.gain(0);
      gBody.gain.setValueAtTime(0, t);
      gBody.gain.linearRampToValueAtTime(0.24, t + 0.45);
      const gMod = v.gain(0.10);
      swell.connect(gMod); gMod.connect(gBody.gain);

      const foamLfo = v.osc('sine', 0.22 * r, t + 0.55, null);
      const gFoam = v.gain(0);
      gFoam.gain.setValueAtTime(0, t);
      gFoam.gain.linearRampToValueAtTime(0.14, t + 0.45);
      const fgMod = v.gain(0.09);
      foamLfo.connect(fgMod); fgMod.connect(gFoam.gain);

      n1.connect(lp); lp.connect(gBody); gBody.connect(v.out);
      n2.connect(foam); foam.connect(gFoam); gFoam.connect(v.out);
    },

    wind(v, t, r) {
      // Open, breathy gentle breeze past the fort
      const n = v.noise('pink', t, null);
      const bp1 = v.flt('bandpass', 360 * r, 1.7);
      const bp2 = v.flt('bandpass', 720 * r, 3.0);
      const lfo1 = v.osc('sine', 0.19 * r, t, null);
      const lfo2 = v.osc('sine', 0.31 * r, t, null);
      const m1 = v.gain(110 * r);
      const m2 = v.gain(210 * r);
      lfo1.connect(m1); m1.connect(bp1.frequency);
      lfo2.connect(m2); m2.connect(bp2.frequency);
      const g1 = v.gain(0);
      const g2 = v.gain(0);
      g1.gain.setValueAtTime(0, t); g1.gain.linearRampToValueAtTime(0.46, t + 0.4);
      g2.gain.setValueAtTime(0, t); g2.gain.linearRampToValueAtTime(0.24, t + 0.4);
      n.connect(bp1); bp1.connect(g1); g1.connect(v.out);
      n.connect(bp2); bp2.connect(g2); g2.connect(v.out);
    },

    rain(v, t, r) {
      const bed = v.noise('pink', t, null);
      const hp = v.flt('highpass', 550 * r, 0.7);
      const lp = v.flt('lowpass', 3200 * r, 0.7);
      const gb = v.gain(0);
      gb.gain.setValueAtTime(0, t);
      gb.gain.linearRampToValueAtTime(0.20, t + 0.35);
      bed.connect(hp); hp.connect(lp); lp.connect(gb); gb.connect(v.out);

      const drops = v.noise('rain', t, null, { playbackRate: r });
      const gd = v.gain(0);
      gd.gain.setValueAtTime(0, t);
      gd.gain.linearRampToValueAtTime(0.72, t + 0.35);
      drops.connect(gd); gd.connect(v.out);
    },

    fire(v, t, r) {
      // Smooth warm hearth glow + cosy crackling twigs and flames
      const br = v.noise('brown', t, null);
      const lp = v.flt('lowpass', 135 * r, 0.8);
      const lfo = v.osc('sine', 1.2 * r, t, null);
      const lm = v.gain(0.025);
      const gb = v.gain(0);
      gb.gain.setValueAtTime(0, t);
      gb.gain.linearRampToValueAtTime(0.16, t + 0.35);
      lfo.connect(lm); lm.connect(gb.gain);
      br.connect(lp); lp.connect(gb); gb.connect(v.out);

      const cr = v.noise('fire', t, null, { playbackRate: r });
      const clp = v.flt('lowpass', 3800 * r, 0.7);
      const gc = v.gain(0);
      gc.gain.setValueAtTime(0, t);
      gc.gain.linearRampToValueAtTime(0.78, t + 0.3);
      cr.connect(clp); clp.connect(gc); gc.connect(v.out);
    },

    bird(v, t, r) {
      const phrases = [
        { dt: 0, pts: [[0, 2150], [0.032, 3300], [0.078, 2550]], amp: 0.21 },
        { dt: 0.145, pts: [[0, 2350], [0.035, 3650], [0.075, 2700], [0.115, 3450], [0.155, 2650]], amp: 0.23 },
      ];
      for (const ph of phrases) {
        const ts = t + ph.dt / r;
        const dur = ph.pts[ph.pts.length - 1][0] / r;
        const o = v.osc('sine', ph.pts[0][1] * r, ts, ts + dur + 0.02);
        for (const [pt, pf] of ph.pts.slice(1)) {
          o.frequency.exponentialRampToValueAtTime(pf * r, ts + pt / r);
        }
        const g = v.gain(0);
        v.ad(g, ts, 0.012, dur, ph.amp, false);
        o.connect(g); g.connect(v.out);
      }
    },

    frog(v, t, r) {
      const parts = [
        { dt: 0, f0: 112, f1: 178, bf0: 540, bf1: 1200, d: 0.120, rate: 38, amp: 0.46 },
        { dt: 0.158, f0: 148, f1: 248, bf0: 760, bf1: 1640, d: 0.130, rate: 44, amp: 0.44 },
      ];
      for (const p of parts) {
        const ts = t + p.dt / r;
        const dur = p.d / r;
        const o = v.osc('sawtooth', p.f0 * r, ts, ts + dur + 0.02);
        o.frequency.exponentialRampToValueAtTime(p.f1 * r, ts + dur);
        const bp = v.flt('bandpass', p.bf0 * r, 3.8);
        bp.frequency.exponentialRampToValueAtTime(p.bf1 * r, ts + dur);
        const bp2 = v.flt('bandpass', p.bf0 * 1.85 * r, 3.2);
        bp2.frequency.exponentialRampToValueAtTime(p.bf1 * 1.55 * r, ts + dur);
        const am = v.osc('sine', p.rate * r, ts, ts + dur + 0.02);
        const amG = v.gain(0.45);
        const modGain = v.gain(0.55);
        am.connect(amG); amG.connect(modGain.gain);
        const env = v.gain(0);
        v.ad(env, ts, 0.014, dur, p.amp, false);
        o.connect(bp); bp.connect(modGain);
        o.connect(bp2); bp2.connect(modGain);
        modGain.connect(env); env.connect(v.out);
      }
    },

    cat(v, t, r) {
      // Sweet kitten "mmm-ee-aa-oww!" with gentle nasal 'm' onset into moving vowel formants
      const dur = 0.60 / r;
      const o = v.osc('sawtooth', 425 * r, t, t + dur + 0.03);
      o.frequency.setValueAtTime(425 * r, t);
      o.frequency.exponentialRampToValueAtTime(660 * r, t + dur * 0.34);
      o.frequency.exponentialRampToValueAtTime(380 * r, t + dur);
      const vib = v.osc('sine', 5.6 * r, t, t + dur + 0.03);
      const vg = v.gain(8 * r);
      vib.connect(vg); vg.connect(o.frequency);

      const f1 = v.flt('bandpass', 360 * r, 3.8);
      f1.frequency.setValueAtTime(350 * r, t);
      f1.frequency.exponentialRampToValueAtTime(520 * r, t + dur * 0.14);
      f1.frequency.exponentialRampToValueAtTime(940 * r, t + dur * 0.44);
      f1.frequency.exponentialRampToValueAtTime(460 * r, t + dur);

      const f2 = v.flt('bandpass', 1800 * r, 4.4);
      f2.frequency.setValueAtTime(1600 * r, t);
      f2.frequency.exponentialRampToValueAtTime(2350 * r, t + dur * 0.16);
      f2.frequency.exponentialRampToValueAtTime(1420 * r, t + dur * 0.52);
      f2.frequency.exponentialRampToValueAtTime(880 * r, t + dur);

      const lp = v.flt('lowpass', 2700 * r, 0.8);
      const g1 = v.gain(0);
      const g2 = v.gain(0);
      v.asr(g1, t, 0.065 / r, dur * 0.44, dur * 0.44, 0.32);
      v.asr(g2, t + 0.04 / r, 0.055 / r, dur * 0.36, dur * 0.44, 0.20);
      o.connect(f1); f1.connect(g1); g1.connect(lp);
      o.connect(f2); f2.connect(g2); g2.connect(lp);
      lp.connect(v.out);
      v.burst({ kind: 'pink', t: t + 0.03 / r, a: 0.04, d: dur * 0.6, peak: 0.06, f0: 2100 * r, q: 2.0 });
    },

    dog(v, t, r) {
      // Warm, fluffy friendly puppy "woof! woof!"
      const barks = [
        { dt: 0, f0: 185, fp: 325, f1: 138, d: 0.145, amp: 0.32 },
        { dt: 0.205, f0: 205, fp: 355, f1: 148, d: 0.155, amp: 0.34 },
      ];
      for (const b of barks) {
        const ts = t + b.dt / r;
        const dur = b.d / r;
        const o = v.osc('sawtooth', b.f0 * r, ts, ts + dur + 0.02);
        o.frequency.exponentialRampToValueAtTime(b.fp * r, ts + dur * 0.30);
        o.frequency.exponentialRampToValueAtTime(b.f1 * r, ts + dur);
        const f1 = v.flt('bandpass', 460 * r, 2.3);
        f1.frequency.exponentialRampToValueAtTime(310 * r, ts + dur);
        const f2 = v.flt('bandpass', 960 * r, 2.5);
        f2.frequency.exponentialRampToValueAtTime(620 * r, ts + dur);
        const lp = v.flt('lowpass', 1800 * r, 0.8);
        const ws = v.shaper();
        const g = v.gain(0);
        v.ad(g, ts, 0.015, dur, b.amp, false);
        o.connect(f1); f1.connect(ws);
        o.connect(f2); f2.connect(ws);
        ws.connect(lp); lp.connect(g); g.connect(v.out);
        v.burst({ kind: 'pink', t: ts, a: 0.01, d: dur * 0.65, peak: 0.18, f0: 660 * r, f1: 380 * r, q: 1.3 });
      }
    },

    cow(v, t, r) {
      // Warm gentle "mmmoooooo!" with rich chest fundamental
      const dur = 0.86 / r;
      const o = v.osc('sawtooth', 124 * r, t, t + dur + 0.04);
      o.frequency.setValueAtTime(124 * r, t);
      o.frequency.exponentialRampToValueAtTime(150 * r, t + dur * 0.38);
      o.frequency.exponentialRampToValueAtTime(116 * r, t + dur);
      const sub = v.osc('sine', 124 * r, t, t + dur + 0.04);
      sub.frequency.setValueAtTime(124 * r, t);
      sub.frequency.exponentialRampToValueAtTime(150 * r, t + dur * 0.38);
      sub.frequency.exponentialRampToValueAtTime(116 * r, t + dur);
      const vib = v.osc('sine', 4.6 * r, t, t + dur + 0.04);
      const vg = v.gain(3.5 * r);
      vib.connect(vg); vg.connect(o.frequency); vg.connect(sub.frequency);

      const f1 = v.flt('bandpass', 240 * r, 3.4);
      f1.frequency.setValueAtTime(230 * r, t);
      f1.frequency.exponentialRampToValueAtTime(465 * r, t + dur * 0.25);
      f1.frequency.exponentialRampToValueAtTime(355 * r, t + dur);

      const f2 = v.flt('bandpass', 520 * r, 3.8);
      f2.frequency.setValueAtTime(510 * r, t);
      f2.frequency.exponentialRampToValueAtTime(920 * r, t + dur * 0.28);
      f2.frequency.exponentialRampToValueAtTime(700 * r, t + dur);

      const lp = v.flt('lowpass', 1500 * r, 0.8);
      const g = v.gain(0);
      const gs = v.gain(0);
      v.asr(g, t, 0.09 / r, dur * 0.50, dur * 0.38, 0.34);
      v.asr(gs, t, 0.08 / r, dur * 0.50, dur * 0.38, 0.14);
      o.connect(f1); f1.connect(lp);
      o.connect(f2); f2.connect(lp);
      lp.connect(g); g.connect(v.out);
      sub.connect(gs); gs.connect(v.out);
    },

    owl(v, t, r) {
      const hoots = [
        { dt: 0, f0: 425, fp: 465, f1: 420, d: 0.155, amp: 0.22 },
        { dt: 0.265, f0: 445, fp: 472, f1: 392, d: 0.48, amp: 0.26 },
      ];
      for (const h of hoots) {
        const ts = t + h.dt / r;
        const dur = h.d / r;
        const o = v.osc('sine', h.f0 * r, ts, ts + dur + 0.03);
        o.frequency.exponentialRampToValueAtTime(h.fp * r, ts + dur * 0.32);
        o.frequency.exponentialRampToValueAtTime(h.f1 * r, ts + dur);
        const vib = v.osc('sine', 5.2 * r, ts, ts + dur + 0.03);
        const vg = v.gain(5 * r);
        vib.connect(vg); vg.connect(o.frequency);
        const g = v.gain(0);
        v.asr(g, ts, 0.035, dur * 0.42, dur * 0.48, h.amp);
        o.connect(g); g.connect(v.out);
        v.burst({ kind: 'pink', t: ts, a: 0.03, d: dur, peak: 0.10, f0: h.fp * r, q: 5.5 });
      }
    },

    elephant(v, t, r) {
      // Joyful brassy baby-elephant trumpet
      const dur = 0.74 / r;
      const o = v.osc('sawtooth', 275 * r, t, t + dur + 0.03);
      o.frequency.setValueAtTime(275 * r, t);
      o.frequency.exponentialRampToValueAtTime(665 * r, t + dur * 0.40);
      o.frequency.exponentialRampToValueAtTime(495 * r, t + dur);
      const o2 = v.osc('triangle', 275 * r, t, t + dur + 0.03);
      o2.frequency.setValueAtTime(275 * r, t);
      o2.frequency.exponentialRampToValueAtTime(665 * r, t + dur * 0.40);
      o2.frequency.exponentialRampToValueAtTime(495 * r, t + dur);
      const vib = v.osc('sine', 9.2 * r, t, t + dur + 0.03);
      const vg = v.gain(20 * r);
      vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);

      const f1 = v.flt('bandpass', 780 * r, 2.2);
      f1.frequency.exponentialRampToValueAtTime(1280 * r, t + dur * 0.44);
      f1.frequency.exponentialRampToValueAtTime(880 * r, t + dur);
      const f2 = v.flt('bandpass', 1720 * r, 2.5);
      f2.frequency.exponentialRampToValueAtTime(2350 * r, t + dur * 0.44);
      f2.frequency.exponentialRampToValueAtTime(1700 * r, t + dur);
      const lp = v.flt('lowpass', 2750 * r, 0.8);
      const ws = v.shaper();
      const g = v.gain(0);
      v.asr(g, t, 0.045 / r, dur * 0.44, dur * 0.46, 0.28);
      o.connect(f1); f1.connect(ws);
      o.connect(f2); f2.connect(ws);
      o2.connect(f1);
      ws.connect(lp); lp.connect(g); g.connect(v.out);
      v.burst({ kind: 'pink', t, a: 0.04, d: dur * 0.85, peak: 0.14, f0: 1900 * r, q: 1.6 });
    },

    'lion-small'(v, t, r) {
      // Cute brave little lion cub "r-a-w-r!" with jaw-opening formant arc & warm purr-growl
      const dur = 0.60 / r;
      const o = v.osc('sawtooth', 165 * r, t, t + dur + 0.03);
      o.frequency.setValueAtTime(165 * r, t);
      o.frequency.exponentialRampToValueAtTime(218 * r, t + dur * 0.30);
      o.frequency.exponentialRampToValueAtTime(118 * r, t + dur);
      const sub = v.osc('triangle', 82.5 * r, t, t + dur + 0.03);
      sub.frequency.exponentialRampToValueAtTime(109 * r, t + dur * 0.30);
      sub.frequency.exponentialRampToValueAtTime(64 * r, t + dur);

      const am = v.osc('sine', 24 * r, t, t + dur + 0.03);
      const amG = v.gain(0.32);
      const mod = v.gain(0.68);
      am.connect(amG); amG.connect(mod.gain);

      const f1 = v.flt('bandpass', 450 * r, 2.2);
      f1.frequency.setValueAtTime(450 * r, t);
      f1.frequency.exponentialRampToValueAtTime(840 * r, t + dur * 0.34);
      f1.frequency.exponentialRampToValueAtTime(410 * r, t + dur);
      const f2 = v.flt('bandpass', 1200 * r, 2.6);
      f2.frequency.exponentialRampToValueAtTime(860 * r, t + dur);
      const lp = v.flt('lowpass', 1750 * r, 0.85);
      const subG = v.gain(0.35);
      const g = v.gain(0);
      v.asr(g, t, 0.042 / r, dur * 0.42, dur * 0.48, 0.26);
      o.connect(f1); f1.connect(mod);
      o.connect(f2); f2.connect(mod);
      sub.connect(subG); subG.connect(mod);
      mod.connect(lp); lp.connect(g); g.connect(v.out);
      v.burst({ kind: 'pink', t, a: 0.04, d: dur * 0.85, peak: 0.16, f0: 700 * r, f1: 380 * r, q: 1.3 });
    },

    bee(v, t, r) {
      const dur = 0.70 / r;
      const o = v.osc('sawtooth', 186 * r, t, t + dur + 0.03);
      o.frequency.setValueAtTime(182 * r, t);
      o.frequency.exponentialRampToValueAtTime(220 * r, t + dur * 0.48);
      o.frequency.exponentialRampToValueAtTime(176 * r, t + dur);
      const wob = v.osc('sine', 12 * r, t, t + dur + 0.03);
      const wg = v.gain(7 * r);
      wob.connect(wg); wg.connect(o.frequency);

      const f1 = v.flt('bandpass', 560 * r, 2.3);
      const f2 = v.flt('bandpass', 1280 * r, 2.6);
      const f3 = v.flt('bandpass', 1850 * r, 3.0);
      const lp = v.flt('lowpass', 2400 * r, 0.8);
      const g = v.gain(0);
      v.asr(g, t, dur * 0.34, dur * 0.24, dur * 0.42, 0.34);
      const pn = v.panner(-0.48);
      if (pn.pan) pn.pan.linearRampToValueAtTime(0.48, t + dur);
      o.connect(f1); f1.connect(lp);
      o.connect(f2); f2.connect(lp);
      o.connect(f3); f3.connect(lp);
      lp.connect(g); g.connect(pn); pn.connect(v.out);
    },

    'clock-tick'(v, t, r) {
      clockSide = 1 - clockSide;
      const mult = clockSide ? 1.12 : 0.92;
      v.tone({ type: 'sine', f0: 1420 * mult * r, f1: 980 * mult * r, t, a: 0.002, d: 0.022, peak: 0.16 });
      v.tone({ type: 'sine', f0: 780 * mult * r, t, a: 0.002, d: 0.028, peak: 0.11 });
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.012, peak: 0.14, f0: 2100 * mult * r, q: 2.5 });
    },

    'click-switch'(v, t, r) {
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.014, peak: 0.24, f0: 2500 * r, q: 2.4 });
      v.tone({ type: 'sine', f0: 440 * r, f1: 185 * r, t: t + 0.006, a: 0.002, d: 0.028, peak: 0.20 });
    },

    gears(v, t, r) {
      const ticks = v.noise('gears', t, null, { playbackRate: r });
      const lp = v.flt('lowpass', 2400 * r, 0.8);
      const gt = v.gain(0);
      gt.gain.setValueAtTime(0, t);
      gt.gain.linearRampToValueAtTime(0.95, t + 0.2);
      ticks.connect(lp); lp.connect(gt); gt.connect(v.out);

      // Gentle wooden gear whir pulsing in time with the teeth
      const whir = v.noise('pink', t, null);
      const wbp = v.flt('bandpass', 420 * r, 2.0);
      const wlfo = v.osc('sine', 6 * r, t, null);
      const wm = v.gain(0.06);
      const gw = v.gain(0);
      gw.gain.setValueAtTime(0, t);
      gw.gain.linearRampToValueAtTime(0.22, t + 0.2);
      wlfo.connect(wm); wm.connect(gw.gain);
      whir.connect(wbp); wbp.connect(gw); gw.connect(v.out);
    },

    'water-flush'(v, t, r) {
      // ~2.5s funny swirling drain flush with comical wet glug-glug-SHLURP!
      const dur = 2.45 / r;
      v.tone({ type: 'sine', f0: 320 * r, f1: 140 * r, t, a: 0.004, d: 0.065, peak: 0.22 });
      v.burst({ kind: 'pink', t: t + 0.02, a: 0.006, d: 0.08, peak: 0.28, f0: 1200 * r, q: 1.5 });
      const pk = v.noise('pink', t + 0.06 / r, t + dur + 0.04);
      const bp = v.flt('bandpass', 540 * r, 1.9);
      bp.frequency.setValueAtTime(520 * r, t + 0.06 / r);
      bp.frequency.exponentialRampToValueAtTime(1450 * r, t + 0.72 / r);
      bp.frequency.exponentialRampToValueAtTime(380 * r, t + 1.95 / r);
      const swirl = v.osc('sine', 4.2 * r, t + 0.06 / r, t + dur + 0.04);
      swirl.frequency.exponentialRampToValueAtTime(7.5 * r, t + 1.85 / r);
      const swG = v.gain(160 * r);
      swirl.connect(swG); swG.connect(bp.frequency);
      const pg = v.gain(0);
      pg.gain.setValueAtTime(0, t + 0.06 / r);
      pg.gain.linearRampToValueAtTime(0.42, t + 0.35 / r);
      pg.gain.setValueAtTime(0.36, t + 1.38 / r);
      pg.gain.exponentialRampToValueAtTime(0.001, t + 2.38 / r);
      pg.gain.linearRampToValueAtTime(0, t + dur);
      pk.connect(bp); bp.connect(pg); pg.connect(v.out);

      v.burst({ kind: 'brown', t: t + 0.08 / r, a: 0.25 / r, d: 1.75 / r, peak: 0.28, flt: 'lowpass', f0: 420 * r, f1: 160 * r });

      // Comical wet drain glugs blended with bubbly water flutter
      const glugs = [
        [1.42, 480, 210, 0.11],
        [1.58, 430, 185, 0.10],
        [1.72, 390, 165, 0.095],
        [1.85, 340, 150, 0.09],
        [1.97, 290, 145, 0.085],
      ];
      for (const [dt, f0, f1, d] of glugs) {
        const gt = t + dt / r;
        v.tone({ type: 'sine', f0: f0 * r, f1: f1 * r, t: gt, a: 0.008, d: d / r, peak: 0.23 });
        v.burst({ kind: 'pink', t: gt, a: 0.006, d: d * 0.9 / r, peak: 0.18, f0: f0 * 1.4 * r, f1: f1 * 1.6 * r, q: 2.5 });
      }
      const ft = t + 2.09 / r;
      const fo = v.osc('sine', 210 * r, ft, ft + 0.28 / r);
      fo.frequency.exponentialRampToValueAtTime(590 * r, ft + 0.13 / r);
      fo.frequency.exponentialRampToValueAtTime(165 * r, ft + 0.25 / r);
      const fg = v.gain(0);
      v.ad(fg, ft, 0.015, 0.24 / r, 0.27, false);
      fo.connect(fg); fg.connect(v.out);
      v.burst({ kind: 'pink', t: ft, a: 0.012, d: 0.22 / r, peak: 0.22, f0: 360 * r, f1: 1150 * r, q: 2.0 });
    },

    'string-phone'(v, t, r) {
      // Plucked taut string twang ringing inside a tin can
      const dur = 0.62 / r;
      const o = v.osc('sawtooth', 235 * r, t, t + dur + 0.03);
      o.frequency.setValueAtTime(218 * r, t);
      o.frequency.exponentialRampToValueAtTime(298 * r, t + 0.045 / r);
      o.frequency.exponentialRampToValueAtTime(246 * r, t + dur);
      const wob = v.osc('sine', 16 * r, t, t + dur + 0.03);
      const wg = v.gain(15 * r);
      wg.gain.exponentialRampToValueAtTime(1.5, t + dur);
      wob.connect(wg); wg.connect(o.frequency);

      const strLp = v.flt('lowpass', 2600 * r, 1.2);
      strLp.frequency.exponentialRampToValueAtTime(520 * r, t + dur);
      const strG = v.gain(0);
      v.ad(strG, t, 0.004, dur, 0.25, true);
      o.connect(strLp); strLp.connect(strG); strG.connect(v.out);

      for (const [mf, mq, ma] of [[720, 12, 0.22], [1390, 14, 0.16], [2240, 15, 0.10]]) {
        const res = v.flt('bandpass', mf * r, mq);
        const rg = v.gain(0);
        v.ad(rg, t, 0.004, dur * 0.94, ma, true);
        o.connect(res); res.connect(rg); rg.connect(v.out);
      }
      v.burst({ kind: 'pink', t, a: 0.002, d: 0.025, peak: 0.20, f0: 1550 * r, q: 3.5 });
    },

    'train-toot'(v, t, r) {
      const blasts = [
        { dt: 0, d: 0.20 },
        { dt: 0.27, d: 0.44 },
      ];
      const chord = [523.25, 659.25, 783.99, 880.0];
      for (const bl of blasts) {
        const ts = t + bl.dt / r;
        const dur = bl.d / r;
        chord.forEach((f, i) => {
          const o = v.osc('triangle', f * 0.97 * r, ts, ts + dur + 0.03);
          o.frequency.exponentialRampToValueAtTime(f * r, ts + 0.035 / r);
          o.frequency.setValueAtTime(f * r, ts + dur * 0.78);
          o.frequency.exponentialRampToValueAtTime(f * 0.96 * r, ts + dur);
          const lp = v.flt('lowpass', f * 2.4 * r, 0.9);
          const g = v.gain(0);
          v.asr(g, ts, 0.028, dur * 0.60, dur * 0.32, i === 0 ? 0.10 : 0.078);
          o.connect(lp); lp.connect(g); g.connect(v.out);
        });
        v.burst({ kind: 'pink', t: ts, a: 0.015, d: dur * 0.85, peak: 0.11, f0: 1200 * r, q: 1.5 });
      }
    },

    'bell-bike'(v, t, r) {
      const flicks = [0, 0.175];
      for (const fl of flicks) {
        const tf = t + fl / r;
        v.burst({ kind: 'pink', t: tf, a: 0.002, d: 0.014, peak: 0.18, f0: 2600 * r, q: 2.5 });
        for (let k = 0; k < 3; k++) {
          const ts = tf + k * 0.036 / r;
          const tail = k === 2 ? 0.42 : 0.14;
          const amp = k === 2 ? 1 : 0.72;
          v.tone({ type: 'sine', f0: 1568 * r, t: ts, a: 0.002, d: tail / r, peak: 0.19 * amp });
          v.tone({ type: 'sine', f0: 2510 * r, t: ts, a: 0.002, d: tail * 0.65 / r, peak: 0.11 * amp });
          v.tone({ type: 'sine', f0: 3890 * r, t: ts, a: 0.002, d: tail * 0.32 / r, peak: 0.055 * amp });
        }
      }
    },
  };

  return function play(name, { vol = 1, rate = 1, at = 0, pan = 0 } = {}) {
    const recipe = RECIPES[name];
    if (!recipe) return noop;
    const vScale = Number(vol);
    if (!(vScale > 0)) return noop;

    const t0 = ctx.currentTime + Math.max(0, Number(at) || 0);
    const minGap = FAST_GAP.has(name) ? 0.022 : 0.035;
    const prev = lastAt.get(name);
    if (prev !== undefined && Math.abs(t0 - prev) < minGap) {
      return noop;
    }
    lastAt.set(name, t0);

    evictIfFull();

    const baseRate = clamp(Number(rate) || 1, 0.25, 4);
    const isLoop = LOOPING.has(name);
    const jitterRate = isLoop ? rnd(0.985, 1.015) : rnd(0.965, 1.035);
    const jitterVol = isLoop ? 1 : rnd(0.94, 1.04);
    const r = clamp(baseRate * jitterRate, 0.25, 4);

    const voice = createVoice(t0, clamp(vScale * jitterVol, 0, 2.5), clamp(Number(pan) || 0, -1, 1), isLoop);
    active.add(voice);
    recipe(voice, t0, r);

    return { stop: () => voice.stop(false) };
  };
}
