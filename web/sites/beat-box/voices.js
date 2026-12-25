// Every sound in all three bands (24 musicians × 3 voices = 72 voices).
// All of it is synthesised here, except the fort animals & woodland critters, which are the fort's own recordings.
import { EFFECTS } from '/shared/band/takes.js';

export const ANIMALS = ['frog', 'duck', 'cat', 'cow', 'squeak'];
export const MOUTHS = ['pop', 'brrr', 'wah', 'tsk', 'blub'];
export const BOT_FX = ['pew', 'coin', 'boop', 'warp', 'power'];
export const ASTRO_FX = ['1-up', 'zap', 'ufo', 'spring', 'bumper'];
export const TOY_FX = ['slide', 'kazoo', 'cuckoo', 'quack', 'honk'];
export const CRITTERS = ['owl', 'bird', 'bee', 'dog', 'sheep'];

export const KITS = [
  {
    id: 'fort', name: 'Fort Band', short: 'Fort', tagline: 'Drums, horns, choir & critters',
    accent: '#ff5f98', sky: ['#150c36', '#4a1f7a', '#2a1a5e'], floor: ['#3d2a80', '#33226e'],
    tracks: [
      { id: 'boom', name: 'Boom', says: 'the big drum', col: '#ff5f7a', rows: 1, voices: ['Thud', 'Boing', 'Heartbeat'] },
      { id: 'clack', name: 'Clack', says: 'claps and snaps', col: '#ffb02e', rows: 1, voices: ['Claps', 'Snare', 'Sticks'] },
      { id: 'tisk', name: 'Tisk', says: 'tss tss', col: '#ffe45c', rows: 2, voices: ['Cymbal', 'Shaker', 'Tin lid'], rowNames: ['short', 'long'] },
      { id: 'bop', name: 'Bop', says: 'the low bit', col: '#7be07a', rows: 5, voices: ['Rubber', 'Wobble', 'Tuba'] },
      { id: 'ting', name: 'Ting', says: 'the tune', col: '#4fe0e6', rows: 7, voices: ['Bells', 'Music box', 'Plinky'] },
      { id: 'oooh', name: 'Oooh', says: 'the choir', col: '#6f9bff', rows: 3, voices: ['Oooh', 'Aaah', 'Strings'] },
      { id: 'blah', name: 'Blah', says: 'mouth noises', col: '#b57bff', rows: 5, voices: ['Blah', 'Tiny Blah', 'Giant Blah'], rowNames: MOUTHS },
      { id: 'zoo', name: 'Zoo', says: 'everybody else', col: '#ff86d0', rows: 5, voices: ['Zoo', 'Tiny zoo', 'Giant zoo'], rowNames: ANIMALS },
    ],
  },
  {
    id: 'arcade', name: 'Arcade Bots', short: 'Arcade', tagline: '8-bit synths, zaps & space beats',
    accent: '#32e2ff', sky: ['#091230', '#16346e', '#0d1e48'], floor: ['#1b3770', '#142a58'],
    tracks: [
      { id: 'subbot', name: 'Sub-Bot', says: '8-bit bass thump', col: '#ff477e', rows: 1, voices: ['8-Bit Kick', 'Laser Drop', 'Mega Stomp'] },
      { id: 'zapper', name: 'Zapper', says: 'pixel snare', col: '#ff9e2c', rows: 1, voices: ['Crunch', 'Zap Snare', 'Chip Clap'] },
      { id: 'static', name: 'Static', says: 'sparkle hiss', col: '#ffe94a', rows: 2, voices: ['Bit Hat', 'Glitch Tick', 'Laser Tss'], rowNames: ['short', 'long'] },
      { id: 'nebula', name: 'Nebula', says: 'synth bass', col: '#39e89b', rows: 5, voices: ['Square Bass', 'Acid Squelch', 'Sub Warp'] },
      { id: 'pixel', name: 'Pixel', says: 'arcade lead', col: '#32e2ff', rows: 7, voices: ['Chiptune', 'Pulse Lead', 'Star Arp'] },
      { id: 'beam', name: 'Beam', says: 'space chords', col: '#7b88ff', rows: 3, voices: ['Neon Pad', 'Chip Chord', 'Organ'] },
      { id: 'bleep', name: 'Bleep', says: 'robot chatter', col: '#c96bff', rows: 5, voices: ['Bot', 'Mini Bot', 'Mega Bot'], rowNames: BOT_FX },
      { id: 'astro', name: 'Astro', says: 'arcade bleeps', col: '#ff75d8', rows: 5, voices: ['Arcade', 'Hyper', 'Slow-Mo'], rowNames: ASTRO_FX },
    ],
  },
  {
    id: 'woodland', name: 'Woodland Folk', short: 'Woodland', tagline: 'Logs, marimba, accordion & birds',
    accent: '#7be07a', sky: ['#0e2420', '#1e5242', '#13342c'], floor: ['#265442', '#1e4435'],
    tracks: [
      { id: 'stump', name: 'Stump', says: 'hollow log drum', col: '#e8634a', rows: 1, voices: ['Hollow Log', 'Bongo Low', 'Acorn Thump'] },
      { id: 'woody', name: 'Woody', says: 'twig & woodblock', col: '#f2a03d', rows: 1, voices: ['Woodblock', 'Brush Swish', 'Rim Knock'] },
      { id: 'pip', name: 'Pip', says: 'seed rattle', col: '#f7d44c', rows: 2, voices: ['Seed Pod', 'Tambourine', 'Leaf Rustle'], rowNames: ['short', 'long'] },
      { id: 'pluck', name: 'Pluck', says: 'upright bass', col: '#6bc95b', rows: 5, voices: ['Wood Bass', 'Jug Blow', 'Washtub'] },
      { id: 'tock', name: 'Tock', says: 'wood marimba', col: '#3ec9b8', rows: 7, voices: ['Marimba', 'Kalimba', 'Pan Flute'] },
      { id: 'bellow', name: 'Bellow', says: 'accordion & harp', col: '#6297ff', rows: 3, voices: ['Accordion', 'Harp Strum', 'Harmonica'] },
      { id: 'toot', name: 'Toot', says: 'toy whistles', col: '#b373f5', rows: 5, voices: ['Toy', 'Squeaky', 'Honky'], rowNames: TOY_FX },
      { id: 'critters', name: 'Critters', says: 'forest friends', col: '#ff82b8', rows: 5, voices: ['Forest', 'Tiny', 'Giant'], rowNames: CRITTERS },
    ],
  },
];

export const TRACKS = KITS[0].tracks;
export const CHARACTERS = KITS.flatMap((k, ki) => k.tracks.map((t, slot) => ({ ...t, kit: ki, kitId: k.id, slot })));
export const trackOf = (crew, slot) => KITS[crew?.[slot] ?? 0]?.tracks[slot] ?? TRACKS[slot];

// A mood is a scale and a chord for each of four bars. Every note comes from the chord or the scale, so nothing can clash.
export const MOODS = [
  { name: 'Sunny', root: 0, scale: [0, 2, 4, 5, 7, 9, 11], penta: [0, 2, 4, 7, 9], bars: [0, 4, 5, 3] },
  { name: 'Moody', root: -3, scale: [0, 2, 3, 5, 7, 8, 10], penta: [0, 3, 5, 7, 10], bars: [0, 5, 2, 6] },
  { name: 'Cheeky', root: 2, scale: [0, 2, 4, 5, 7, 9, 10], penta: [0, 2, 4, 7, 9], bars: [0, 0, 6, 3] },
  { name: 'Dreamy', root: 5, scale: [0, 2, 4, 6, 7, 9, 11], penta: [0, 2, 4, 7, 9], bars: [0, 1, 0, 5] },
  { name: 'Midnight', root: -5, scale: [0, 2, 3, 5, 7, 9, 10], penta: [0, 3, 5, 7, 10], bars: [0, 3, 0, 6] },
  { name: 'Carnival', root: 5, scale: [0, 2, 4, 5, 7, 9, 11], penta: [0, 2, 4, 7, 9], bars: [0, 3, 4, 0] },
  { name: 'Starry', root: 7, scale: [0, 2, 4, 6, 7, 9, 11], penta: [0, 2, 4, 7, 9], bars: [0, 2, 5, 4] },
  { name: 'Spooky', root: -2, scale: [0, 2, 3, 5, 7, 8, 11], penta: [0, 3, 5, 7, 11], bars: [0, 5, 3, 4] },
];

const semi = (m, d) => { const n = m.scale.length; return m.scale[((d % n) + n) % n] + 12 * Math.floor(d / n); };
const C3 = 130.81;
export const note = (mood, tr, row, bar) => {
  const m = MOODS[mood % MOODS.length], ch = m.bars[bar % 4];
  if (tr === 3) {
    const d = [0, 2, 4, 5, 7][row];
    let s = semi(m, ch + d) + m.root;
    while (semi(m, ch) + m.root > 7 && s > 7) s -= 12;
    return C3 / 2 * 2 ** (s / 12);
  }
  if (tr === 4) return C3 * 4 * 2 ** ((m.penta[row % 5] + 12 * Math.floor(row / 5) + m.root) / 12);
  return [0, 2, 4].map((d) => {
    let s = semi(m, ch + d) + m.root;
    while (s > 9) s -= 12;
    while (s < -3) s += 12;
    return C3 * 2 * 2 ** (s / 12) * [.5, 1, 2][row];
  });
};

export function kit(a, dest) {
  const master = a.createGain(), top = a.createDynamicsCompressor(), ear = a.createAnalyser(), room = a.createConvolver(), wet = a.createGain(), echo = a.createDelay(1.5), fb = a.createGain(), echoIn = a.createGain();
  ear.fftSize = 256; ear.smoothingTimeConstant = .72;
  top.threshold.value = -12; top.ratio.value = 5; top.attack.value = .004; top.release.value = .16;
  const ir = a.createBuffer(2, a.sampleRate * 1.3, a.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.2; }
  room.buffer = ir; wet.gain.value = .16; fb.gain.value = .36;
  echoIn.connect(echo); echo.connect(fb); fb.connect(echo); echo.connect(master);
  room.connect(wet).connect(master); master.connect(top).connect(ear).connect(dest);

  const hissB = a.createBuffer(1, a.sampleRate, a.sampleRate);
  { const d = hissB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }

  const chan = TRACKS.map((_, i) => {
    const g = a.createGain(), p = a.createStereoPanner(), e = a.createGain(), r = a.createGain();
    p.pan.value = [0, .12, .3, 0, -.28, 0, -.2, .22][i];
    e.gain.value = 0; r.gain.value = [.05, .5, .2, .02, .9, 1.1, .4, .5][i];
    g.connect(p); p.connect(master); p.connect(e); e.connect(echoIn); p.connect(r); r.connect(room);
    return { g, e };
  });

  const env = (out, t, v, at, len) => {
    const g = a.createGain();
    g.gain.setValueAtTime(.0001, t);
    g.gain.linearRampToValueAtTime(Math.max(.0002, v), t + at);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    g.connect(out);
    return g;
  };
  const osc = (type, f, t, len, to, end = null, glide = len) => {
    const o = a.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(20, f), t);
    if (end) o.frequency.exponentialRampToValueAtTime(Math.max(20, end), t + glide);
    o.connect(to); o.start(t); o.stop(t + len + .04);
    return o;
  };
  const hiss = (t, len, to, type, f, q = 1) => {
    const s = a.createBufferSource(), b = a.createBiquadFilter();
    s.buffer = hissB; b.type = type; b.frequency.setValueAtTime(f, t); b.Q.value = q;
    s.connect(b).connect(to); s.start(t, Math.random() * .5); s.stop(t + len + .02);
    return b;
  };
  const formant = (f, t, len, v, out, from, to, type = 'sawtooth', q = 6, attack = .05) => {
    const g = env(out, t, v, attack, len);
    for (const i of [0, 1]) {
      const b = a.createBiquadFilter();
      b.type = 'bandpass'; b.Q.value = q;
      b.frequency.setValueAtTime(from[i], t);
      b.frequency.linearRampToValueAtTime(to[i], t + len * .6);
      b.connect(g);
      const o = osc(type, f, t, len, b);
      if (len > .4) {
        const l = a.createOscillator(), lg = a.createGain();
        l.frequency.value = 5.2; lg.gain.value = f * .008;
        l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + len);
      }
    }
  };

  // Sample banks for Fort Band (ANIMALS) and Woodland Folk (CRITTERS)
  const banks = { zoo: ANIMALS.map(() => []), critters: CRITTERS.map(() => []) };
  let asked = false;
  const loadBank = (list, target) => list.forEach((n, i) => (EFFECTS[n] ?? []).forEach((f) => fetch(`/shared/band/takes/${f}`)
    .then((r) => r.arrayBuffer())
    .then((b) => a.decodeAudioData(b))
    .then((b) => { const d = b.getChannelData(0); let s = 0; while (s < d.length && Math.abs(d[s]) < .02) s++; target[i].push([b, Math.max(0, s / b.sampleRate - .004)]); })
    .catch(() => {})));
  const fetchZoo = () => { if (asked) return; asked = true; loadBank(ANIMALS, banks.zoo); loadBank(CRITTERS, banks.critters); };

  const playSample = (bank, o, t, v, k, row, fallbackF = 300) => {
    const l = bank[row];
    if (!l?.length) return osc('triangle', fallbackF + row * 90, t, .11, env(o, t, .3 * v, .003, .11), fallbackF * .6, .09);
    const [b, s] = l[Math.floor(Math.random() * l.length)], n = a.createBufferSource(), g = a.createGain(), r = [1, 1.58, .68][k];
    n.buffer = b; n.playbackRate.value = r;
    const len = Math.min((b.duration - s) / r, .85);
    g.gain.setValueAtTime(.95 * v, t);
    g.gain.setValueAtTime(.95 * v, t + len * .7);
    g.gain.linearRampToValueAtTime(0, t + len);
    n.connect(g).connect(o); n.start(t, s); n.stop(t + len + .02);
  };

  // Voice engines indexed by [kitIdx][slot]
  const ENGINE = [
    // ---------- KIT 0: FORT BAND ----------
    [
      (o, t, v, k) => {
        if (k === 0) { osc('sine', 165, t, .34, env(o, t, 1 * v, .002, .34), 44, .11); hiss(t, .02, env(o, t, .25 * v, .001, .02), 'highpass', 2500); }
        else if (k === 1) { const x = osc('triangle', 90, t, .4, env(o, t, .95 * v, .003, .4), 240, .05); x.frequency.exponentialRampToValueAtTime(62, t + .32); }
        else for (const d of [0, .13]) osc('sine', 100, t + d, .2, env(o, t + d, (d ? .6 : .95) * v, .004, .2), 48, .09);
      },
      (o, t, v, k) => {
        if (k === 0) { for (const d of [0, .011, .023]) hiss(t + d, .05, env(o, t + d, .5 * v, .001, .035), 'bandpass', 1500, .9); hiss(t + .03, .2, env(o, t + .03, .45 * v, .001, .16), 'bandpass', 1300, .7); }
        else if (k === 1) { hiss(t, .2, env(o, t, .5 * v, .001, .18), 'highpass', 1700); osc('triangle', 220, t, .12, env(o, t, .5 * v, .001, .12), 150, .08); }
        else { osc('square', 1900, t, .05, env(o, t, .16 * v, .001, .05), 1500, .04); osc('sine', 950, t, .07, env(o, t, .4 * v, .001, .07)); }
      },
      (o, t, v, k, row) => {
        const len = row ? .26 : .05;
        if (k === 0) hiss(t, len, env(o, t, .26 * v, .001, len), 'highpass', 7600);
        else if (k === 1) hiss(t, len + .05, env(o, t, .32 * v, .022, len + .05), 'bandpass', 5200, 1.2);
        else { const g = env(o, t, .1 * v, .001, len * 1.6), b = a.createBiquadFilter(); b.type = 'highpass'; b.frequency.value = 5000; b.connect(g); for (const f of [2093, 3137, 4211, 5333]) osc('square', f, t, len * 1.6, b); }
      },
      (o, t, v, k, row, f) => {
        if (k === 0) { osc('triangle', f, t, .36, env(o, t, .75 * v, .006, .36)); osc('sine', f * 2, t, .12, env(o, t, .22 * v, .003, .12)); }
        else if (k === 1) { const b = a.createBiquadFilter(), g = env(o, t, .5 * v, .008, .4); b.type = 'lowpass'; b.Q.value = 9; b.frequency.setValueAtTime(180, t); b.frequency.linearRampToValueAtTime(1500, t + .09); b.frequency.exponentialRampToValueAtTime(170, t + .34); b.connect(g); osc('sawtooth', f, t, .4, b); osc('square', f * .5, t, .4, b); }
        else { const b = a.createBiquadFilter(); b.type = 'lowpass'; b.frequency.setValueAtTime(260, t); b.frequency.linearRampToValueAtTime(760, t + .05); b.frequency.linearRampToValueAtTime(420, t + .3); b.connect(env(o, t, .8 * v, .03, .4)); osc('sawtooth', f, t, .4, b); }
      },
      (o, t, v, k, row, f) => {
        if (k === 0) { osc('sine', f, t, 1.1, env(o, t, .3 * v, .002, 1.1)); osc('sine', f * 2.756, t, .5, env(o, t, .1 * v, .002, .45)); osc('sine', f * 5.4, t, .2, env(o, t, .05 * v, .001, .16)); }
        else if (k === 1) { osc('sine', f * 2, t, .9, env(o, t, .2 * v, .001, .9)); osc('triangle', f * 4, t, .16, env(o, t, .06 * v, .001, .16)); hiss(t, .01, env(o, t, .08 * v, .001, .01), 'highpass', 4000); }
        else { osc('triangle', f, t, .34, env(o, t, .4 * v, .002, .34)); osc('square', f * 3, t, .05, env(o, t, .05 * v, .001, .05)); }
      },
      (o, t, v, k, row, fs) => {
        for (const f of fs) {
          if (k === 0) { formant(f, t, .95, .16 * v, o, [330, 760], [390, 860], 'sawtooth', 7, .09); osc('sine', f, t, .9, env(o, t, .06 * v, .1, .9)); }
          else if (k === 1) formant(f, t, .95, .17 * v, o, [520, 1000], [860, 1260], 'sawtooth', 5, .07);
          else { const b = a.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = 2300; b.connect(env(o, t, .07 * v, .12, 1.05)); osc('sawtooth', f, t, 1.05, b); osc('sawtooth', f * 1.006, t, 1.05, b); }
        }
      },
      (o, t, v, k, row) => {
        const m = [1, 1.7, .55][k];
        if (row === 0) osc('sine', 420 * m, t, .09, env(o, t, .75 * v, .002, .09), 1500 * m, .07);
        else if (row === 1) { for (let i = 0; i < 7; i++) osc('sawtooth', 150 * m, t + i * .036, .03, env(o, t + i * .036, .3 * v * (1 - i * .08), .003, .032), 100 * m, .03); }
        else if (row === 2) formant(165 * m, t, .36, .75 * v, o, [330 * m ** .5, 720 * m ** .5], [840 * m ** .5, 1350 * m ** .5], 'sawtooth', 5, .03);
        else if (row === 3) { hiss(t, .07, env(o, t, .5 * v, .001, .06), 'bandpass', 3400 * m ** .4, 3); osc('sine', 1100 * m, t, .03, env(o, t, .3 * v, .001, .03)); }
        else { for (const [d, f] of [[0, 260], [.075, 400], [.15, 310]]) osc('sine', f * m, t + d, .07, env(o, t + d, .55 * v, .006, .07), f * 1.9 * m, .06); }
      },
      (o, t, v, k, row) => playSample(banks.zoo, o, t, v, k, row, 300),
    ],

    // ---------- KIT 1: ARCADE BOTS ----------
    [
      // subbot: 8-Bit Kick / Laser Drop / Mega Stomp
      (o, t, v, k) => {
        if (k === 0) {
          osc('triangle', 220, t, .22, env(o, t, .95 * v, .001, .22), 42, .085);
          osc('square', 780, t, .03, env(o, t, .22 * v, .001, .03), 160, .025);
        } else if (k === 1) {
          const b = a.createBiquadFilter(); b.type = 'lowpass'; b.Q.value = 5;
          b.frequency.setValueAtTime(1600, t); b.frequency.exponentialRampToValueAtTime(110, t + .28);
          b.connect(env(o, t, .85 * v, .002, .3));
          osc('sawtooth', 390, t, .3, b, 46, .22);
        } else {
          osc('sine', 135, t, .42, env(o, t, 1.05 * v, .002, .42), 36, .16);
          const b = a.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = 320;
          b.connect(env(o, t, .42 * v, .002, .22));
          osc('square', 96, t, .22, b, 42, .14);
        }
      },
      // zapper: Crunch / Zap Snare / Chip Clap
      (o, t, v, k) => {
        if (k === 0) {
          hiss(t, .16, env(o, t, .55 * v, .001, .15), 'bandpass', 2400, 1.1);
          osc('square', 340, t, .09, env(o, t, .3 * v, .001, .085), 115, .07);
        } else if (k === 1) {
          osc('sawtooth', 1900, t, .11, env(o, t, .34 * v, .001, .11), 210, .09);
          hiss(t, .13, env(o, t, .4 * v, .001, .12), 'highpass', 2600);
        } else {
          for (const d of [0, .014, .028]) hiss(t + d, .045, env(o, t + d, .45 * v, .001, .035), 'bandpass', 2100, 1.4);
          osc('square', 1480, t + .01, .045, env(o, t + .01, .16 * v, .001, .045), 900, .04);
        }
      },
      // static: Bit Hat / Glitch Tick / Laser Tss
      (o, t, v, k, row) => {
        const len = row ? .24 : .045;
        if (k === 0) {
          const g = env(o, t, .14 * v, .001, len), b = a.createBiquadFilter(); b.type = 'highpass'; b.frequency.value = 5800; b.connect(g);
          for (const f of [3410, 4960, 6720]) osc('square', f, t, len, b);
          hiss(t, len * .8, env(o, t, .16 * v, .001, len * .8), 'highpass', 8200);
        } else if (k === 1) {
          const g = env(o, t, .22 * v, .001, len + .02);
          const x = osc('square', row ? 2800 : 4600, t, len + .02, g);
          x.frequency.setValueAtTime(row ? 5200 : 2100, t + .02);
          if (row) x.frequency.setValueAtTime(3400, t + .08);
        } else {
          const b = hiss(t, len + .04, env(o, t, .32 * v, .001, len + .04), 'bandpass', 8800, 2.2);
          b.frequency.exponentialRampToValueAtTime(3200, t + len + .03);
        }
      },
      // nebula: Square Bass / Acid Squelch / Sub Warp
      (o, t, v, k, row, f) => {
        if (k === 0) {
          const b = a.createBiquadFilter(); b.type = 'lowpass'; b.frequency.setValueAtTime(1400, t); b.frequency.exponentialRampToValueAtTime(360, t + .28);
          b.connect(env(o, t, .55 * v, .003, .32));
          osc('square', f, t, .32, b);
          osc('triangle', f * .5, t, .3, env(o, t, .35 * v, .004, .3));
        } else if (k === 1) {
          const b = a.createBiquadFilter(); b.type = 'lowpass'; b.Q.value = 11;
          b.frequency.setValueAtTime(220, t); b.frequency.linearRampToValueAtTime(2300, t + .055); b.frequency.exponentialRampToValueAtTime(240, t + .32);
          b.connect(env(o, t, .46 * v, .004, .35));
          osc('sawtooth', f, t, .35, b);
        } else {
          osc('sine', f * .88, t, .38, env(o, t, .8 * v, .008, .38), f, .07);
          osc('triangle', f * 1.005, t, .34, env(o, t, .35 * v, .01, .34));
        }
      },
      // pixel: Chiptune / Pulse Lead / Star Arp
      (o, t, v, k, row, f) => {
        if (k === 0) {
          const b = a.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = 3400;
          b.connect(env(o, t, .24 * v, .002, .32));
          osc('square', f, t, .32, b);
          osc('square', f * 2, t, .06, env(o, t, .08 * v, .001, .06));
        } else if (k === 1) {
          const b = a.createBiquadFilter(); b.type = 'lowpass'; b.frequency.setValueAtTime(4200, t); b.frequency.exponentialRampToValueAtTime(1400, t + .45);
          b.connect(env(o, t, .22 * v, .004, .48));
          const x = osc('sawtooth', f, t, .48, b); osc('square', f * 1.005, t, .48, b);
          const l = a.createOscillator(), lg = a.createGain(); l.frequency.value = 6.5; lg.gain.value = f * .012;
          l.connect(lg).connect(x.frequency); l.start(t); l.stop(t + .48);
        } else {
          const ratios = [1, 1.25, 1.5, 2];
          ratios.forEach((r, idx) => osc('square', f * r, t + idx * .045, .065, env(o, t + idx * .045, .16 * v * (1 - idx * .14), .002, .065)));
        }
      },
      // beam: Neon Pad / Chip Chord / Organ
      (o, t, v, k, row, fs) => {
        if (k === 0) {
          const b = a.createBiquadFilter(); b.type = 'lowpass'; b.Q.value = 2;
          b.frequency.setValueAtTime(650, t); b.frequency.linearRampToValueAtTime(2400, t + .3); b.frequency.exponentialRampToValueAtTime(900, t + .95);
          b.connect(env(o, t, .11 * v, .09, 1.0));
          for (const f of fs) { osc('sawtooth', f, t, 1.0, b); osc('triangle', f * 1.005, t, 1.0, b); }
        } else if (k === 1) {
          const notes = [...fs, fs[0] * 2];
          notes.forEach((f, idx) => osc('square', f, t + idx * .055, .14, env(o, t + idx * .055, .12 * v, .002, .14)));
        } else {
          for (const f of fs) {
            osc('sine', f, t, .72, env(o, t, .11 * v, .012, .72));
            osc('triangle', f * 2, t, .6, env(o, t, .055 * v, .012, .6));
            osc('sine', f * 3, t, .45, env(o, t, .025 * v, .012, .45));
          }
        }
      },
      // bleep: Bot / Mini Bot / Mega Bot (pew, coin, boop, warp, power)
      (o, t, v, k, row) => {
        const m = [1, 1.55, .62][k];
        if (row === 0) osc('sawtooth', 1400 * m, t, .15, env(o, t, .42 * v, .002, .15), 240 * m, .13);
        else if (row === 1) {
          osc('square', 988 * m, t, .07, env(o, t, .28 * v, .002, .07));
          osc('square', 1319 * m, t + .065, .22, env(o, t + .065, .28 * v, .002, .22));
        } else if (row === 2) {
          osc('triangle', 360 * m, t, .08, env(o, t, .55 * v, .002, .08), 580 * m, .06);
          osc('triangle', 520 * m, t + .085, .1, env(o, t + .085, .45 * v, .002, .1), 420 * m, .09);
        } else if (row === 3) {
          const x = osc('sine', 300 * m, t, .28, env(o, t, .55 * v, .005, .28), 760 * m, .14);
          x.frequency.exponentialRampToValueAtTime(220 * m, t + .27);
        } else {
          [440, 554, 659, 880].forEach((f, i) => osc('square', f * m, t + i * .045, .065, env(o, t + i * .045, .22 * v, .002, .065)));
        }
      },
      // astro: Arcade / Hyper / Slow-Mo (1-up, zap, ufo, spring, bumper)
      (o, t, v, k, row) => {
        const m = [1, 1.45, .65][k];
        if (row === 0) {
          [330, 392, 659, 523, 587, 784].forEach((f, i) => osc('square', f * m, t + i * .05, .07, env(o, t + i * .05, .22 * v, .002, .07)));
        } else if (row === 1) {
          const x = osc('sawtooth', 2100 * m, t, .18, env(o, t, .35 * v, .001, .18), 340 * m, .09);
          x.frequency.exponentialRampToValueAtTime(1500 * m, t + .13);
          x.frequency.exponentialRampToValueAtTime(220 * m, t + .18);
        } else if (row === 2) {
          const x = osc('sine', 540 * m, t, .34, env(o, t, .46 * v, .01, .34));
          const l = a.createOscillator(), lg = a.createGain(); l.frequency.value = 13; lg.gain.value = 140 * m;
          l.connect(lg).connect(x.frequency); l.start(t); l.stop(t + .34);
        } else if (row === 3) {
          const x = osc('triangle', 170 * m, t, .32, env(o, t, .6 * v, .003, .32), 680 * m, .24);
          const l = a.createOscillator(), lg = a.createGain(); l.frequency.value = 20; lg.gain.value = 48 * m;
          l.connect(lg).connect(x.frequency); l.start(t); l.stop(t + .32);
        } else {
          osc('sine', 210 * m, t, .12, env(o, t, .65 * v, .002, .12), 95 * m, .09);
          osc('sine', 1240 * m, t, .22, env(o, t, .32 * v, .001, .22));
          osc('sine', 1860 * m, t, .14, env(o, t, .16 * v, .001, .14));
        }
      },
    ],

    // ---------- KIT 2: WOODLAND FOLK ----------
    [
      // stump: Hollow Log / Bongo Low / Acorn Thump
      (o, t, v, k) => {
        if (k === 0) {
          osc('sine', 150, t, .26, env(o, t, .95 * v, .002, .26), 74, .09);
          osc('triangle', 310, t, .08, env(o, t, .36 * v, .001, .08), 180, .06);
          hiss(t, .025, env(o, t, .2 * v, .001, .025), 'bandpass', 620, 2.2);
        } else if (k === 1) {
          osc('sine', 210, t, .22, env(o, t, .9 * v, .002, .22), 112, .07);
          hiss(t, .018, env(o, t, .3 * v, .001, .018), 'bandpass', 1800, 1.5);
        } else {
          osc('triangle', 118, t, .3, env(o, t, .9 * v, .005, .3), 56, .12);
          hiss(t, .04, env(o, t, .16 * v, .004, .04), 'lowpass', 900);
        }
      },
      // woody: Woodblock / Brush Swish / Rim Knock
      (o, t, v, k) => {
        if (k === 0) {
          osc('sine', 790, t, .065, env(o, t, .6 * v, .001, .065), 750, .05);
          osc('sine', 1180, t, .045, env(o, t, .28 * v, .001, .045));
        } else if (k === 1) {
          hiss(t, .22, env(o, t, .46 * v, .018, .22), 'bandpass', 3000, .9);
          osc('triangle', 190, t, .06, env(o, t, .18 * v, .003, .06), 140, .05);
        } else {
          osc('sine', 1480, t, .042, env(o, t, .5 * v, .001, .042));
          osc('sine', 2210, t, .03, env(o, t, .22 * v, .001, .03));
          hiss(t, .015, env(o, t, .25 * v, .001, .015), 'highpass', 3500);
        }
      },
      // pip: Seed Pod / Tambourine / Leaf Rustle
      (o, t, v, k, row) => {
        const len = row ? .24 : .065;
        if (k === 0) {
          hiss(t, len, env(o, t, .34 * v, .012, len), 'bandpass', 4900, 1.4);
          if (row) hiss(t + .07, .14, env(o, t + .07, .24 * v, .01, .14), 'bandpass', 5600, 1.6);
        } else if (k === 1) {
          hiss(t, len + .05, env(o, t, .26 * v, .002, len + .05), 'highpass', 6400);
          for (const f of [5420, 6810, 8240]) osc('sine', f, t, len + .05, env(o, t, .08 * v, .002, len + .05));
        } else {
          hiss(t, len + .07, env(o, t, .32 * v, .025, len + .07), 'bandpass', 3100, .85);
        }
      },
      // pluck: Wood Bass / Jug Blow / Washtub
      (o, t, v, k, row, f) => {
        if (k === 0) {
          const b = a.createBiquadFilter(); b.type = 'lowpass';
          b.frequency.setValueAtTime(980, t); b.frequency.exponentialRampToValueAtTime(240, t + .36);
          b.connect(env(o, t, .85 * v, .004, .42));
          osc('triangle', f, t, .42, b);
          osc('sine', f * 2, t, .12, env(o, t, .22 * v, .002, .12));
          hiss(t, .016, env(o, t, .18 * v, .001, .016), 'bandpass', 1400, 1.2);
        } else if (k === 1) {
          osc('sine', f * .96, t, .38, env(o, t, .8 * v, .025, .38), f, .05);
          hiss(t, .22, env(o, t, .16 * v, .02, .22), 'bandpass', f * 3, 4);
        } else {
          osc('triangle', f * 1.14, t, .36, env(o, t, .82 * v, .004, .36), f * .96, .16);
          osc('sine', f * 2.2, t, .09, env(o, t, .18 * v, .002, .09), f * 1.9, .08);
        }
      },
      // tock: Marimba / Kalimba / Pan Flute
      (o, t, v, k, row, f) => {
        if (k === 0) {
          osc('sine', f, t, .42, env(o, t, .48 * v, .002, .42));
          osc('sine', f * 4, t, .09, env(o, t, .14 * v, .001, .09));
          osc('triangle', f * .5, t, .05, env(o, t, .15 * v, .001, .05));
        } else if (k === 1) {
          osc('sine', f, t, .72, env(o, t, .36 * v, .001, .72));
          osc('sine', f * 2.92, t, .22, env(o, t, .12 * v, .001, .22));
          hiss(t, .012, env(o, t, .12 * v, .001, .012), 'bandpass', 4200, 2);
        } else {
          const x = osc('triangle', f, t, .55, env(o, t, .34 * v, .035, .55));
          const l = a.createOscillator(), lg = a.createGain(); l.frequency.value = 5.4; lg.gain.value = f * .01;
          l.connect(lg).connect(x.frequency); l.start(t); l.stop(t + .55);
          hiss(t, .22, env(o, t, .1 * v, .03, .22), 'bandpass', f * 2, 3.5);
        }
      },
      // bellow: Accordion / Harp Strum / Harmonica
      (o, t, v, k, row, fs) => {
        if (k === 0) {
          const b = a.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = 2100;
          b.connect(env(o, t, .095 * v, .045, .82));
          for (const f of fs) { osc('sawtooth', f, t, .82, b); osc('sawtooth', f * 1.007, t, .82, b); }
        } else if (k === 1) {
          fs.forEach((f, idx) => {
            const d = idx * .038;
            osc('triangle', f, t + d, .85, env(o, t + d, .2 * v, .003, .85));
            osc('sine', f * 2, t + d, .32, env(o, t + d, .07 * v, .002, .32));
          });
        } else {
          for (const f of fs) formant(f, t, .75, .13 * v, o, [600, 1450], [720, 1650], 'sawtooth', 4.5, .04);
        }
      },
      // toot: Toy / Squeaky / Honky (slide, kazoo, cuckoo, quack, honk)
      (o, t, v, k, row) => {
        const m = [1, 1.48, .68][k];
        if (row === 0) osc('sine', 520 * m, t, .26, env(o, t, .52 * v, .012, .26), 1320 * m, .22);
        else if (row === 1) {
          const b = a.createBiquadFilter(); b.type = 'bandpass'; b.Q.value = 4.5; b.frequency.value = 1150 * m;
          b.connect(env(o, t, .58 * v, .01, .26));
          const x = osc('sawtooth', 330 * m, t, .26, b);
          const l = a.createOscillator(), lg = a.createGain(); l.frequency.value = 9; lg.gain.value = 18 * m;
          l.connect(lg).connect(x.frequency); l.start(t); l.stop(t + .26);
        } else if (row === 2) {
          osc('sine', 740 * m, t, .11, env(o, t, .46 * v, .008, .11));
          osc('sine', 587 * m, t + .125, .16, env(o, t + .125, .48 * v, .008, .16));
        } else if (row === 3) {
          formant(340 * m, t, .18, .65 * v, o, [550 * m ** .5, 1100 * m ** .5], [1150 * m ** .5, 2000 * m ** .5], 'sawtooth', 5, .012);
        } else {
          const b = a.createBiquadFilter(); b.type = 'bandpass'; b.Q.value = 2.5; b.frequency.value = 920 * m;
          b.connect(env(o, t, .55 * v, .008, .22));
          osc('sawtooth', 305 * m, t, .22, b);
          osc('square', 458 * m, t, .22, b);
        }
      },
      // critters: Forest / Tiny / Giant (owl, bird, bee, dog, sheep)
      (o, t, v, k, row) => playSample(banks.critters, o, t, v, k, row, 360),
    ],
  ];

  return {
    ear,
    fetchZoo,
    hit(tr, k, row, t, v, mood, bar, kitIdx = 0) {
      const fn = (ENGINE[kitIdx] ?? ENGINE[0])[tr];
      fn(chan[tr].g, t, v, k % 3, row, tr === 3 || tr === 4 || tr === 5 ? note(mood, tr, row, bar) : null);
    },
    level(tr, v) { chan[tr].g.gain.setTargetAtTime(v, a.currentTime, .02); },
    echoes(tr, on) { chan[tr].e.gain.setTargetAtTime(on ? .45 : 0, a.currentTime, .03); },
    loud(v) { master.gain.setTargetAtTime(v, a.currentTime, .03); },
    beat(sec) { echo.delayTime.setTargetAtTime(Math.min(1.4, sec * .75), a.currentTime, .05); },
  };
}
