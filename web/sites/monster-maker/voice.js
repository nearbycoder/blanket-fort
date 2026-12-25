// What a monster sounds like. Big ones are deep, small ones squeak, and the mouth decides the words.
import { audio } from '/shared/fort.js';
import { level } from '/shared/sounds.js';
import { size, flies, kindOf } from './monster.js';

const V = { a: [820, 1250], o: [460, 850], i: [310, 2250], e: [520, 1800], u: [330, 720] };
export const WORDS = {
  // Original 8 mouths + none
  grin: ['Blabba blip', 'aai', 'Hee hoo ha', 'iua'],
  teeth: ['Nyam nyam', 'aa', 'Chompa chomp', 'oao'],
  fangs: ['Graaawr', 'oa', 'Rrrowf', 'ou'],
  oh: ['Ooo oo ooo', 'uuu', 'Hoo woo', 'uu'],
  beak: ['Quork', 'oe', 'Kwee kwack', 'ia'],
  tongue: ['Thbbbpt', 'ue', 'Blurble blurp', 'uou'],
  wobble: ['Wuh wuh wuh', 'aua', 'Mim mim', 'ii'],
  whisk: ['Hrrm hrrm', 'uu', 'I say, I say', 'aeae'],
  none: ['Mmmf', 'u', 'Mm mmm', 'uu'],
  // 16 new mouth voices
  bigsmile: ['Cheeeese!', 'ie', 'Ta-daaa!', 'aa'],
  bucktooth: ['Nibble nib', 'ii', 'Crunchity!', 'uiu'],
  ziggrin: ['Zzzap zing', 'ai', 'Kzzzt bop', 'io'],
  zipper: ['Zzzip!', 'i', 'Mph-zzzt', 'ui'],
  whistle: ['Fweee-oo!', 'iu', 'Toot-a-loot', 'uau'],
  kissy: ['Mwah mwah', 'aa', 'Smoooch!', 'uu'],
  vamp: ['Bleh bleh!', 'ee', 'I vant custard', 'iaua'],
  shark: ['Chomp chomp', 'oo', 'Snappy snap', 'aia'],
  duckbill: ['Quackity quack', 'aia', 'Waddle quack', 'aoa'],
  snout: ['Oinkity snort', 'oio', 'Snuffle puff', 'uuu'],
  beard: ['Harrumph!', 'au', 'Splendid, eh?', 'eie'],
  lollipop: ['Yum yum slurp', 'uuu', 'Sweetie pop', 'iio'],
  bubblegum: ['Bloop... pop!', 'uo', 'Squishy chew', 'iiu'],
  wow: ['Whoa-oa-oa!', 'ooo', 'Crikey!', 'ai'],
  catsmile: ['Mrrrow purr', 'ou', 'Meow-meow', 'iaia'],
  megachomp: ['NOM NOM NOM', 'ooo', 'RAWR-CHOMP', 'ao'],
  // 4 extra mood voices when mouthless with distinct traits
  tiny: ['Pip pip squeak!', 'iii', 'Eep eep!', 'ii'],
  giant: ['Booooom-ba!', 'ooa', 'Thumpity thump', 'uiu'],
  wing: ['Flitter flutter', 'iuu', 'Wheee-hee!', 'ii'],
  spiky: ['Prickle-pop!', 'io', 'Zing-zang!', 'ia'],
};

// Distinctive synthesis quirks: [wave1, wave2, pitchMul, lfoHz, lfoAmt, detuneMul]
const QUIRKS = {
  grin: ['sawtooth', 'square', 1.0, 6, .03, 1.01],
  teeth: ['sawtooth', 'triangle', .95, 9, .04, 1.02],
  fangs: ['sawtooth', 'sawtooth', .78, 18, .09, 1.03],
  oh: ['triangle', 'sine', 1.08, 5, .04, 1.0],
  beak: ['square', 'triangle', 1.38, 14, .06, 1.01],
  tongue: ['sawtooth', 'square', .92, 28, .18, 1.02],
  wobble: ['triangle', 'sawtooth', 1.0, 12, .12, 1.01],
  whisk: ['sawtooth', 'triangle', .76, 4, .02, 1.01],
  none: ['triangle', 'sine', .88, 3, .02, 1.0],
  bigsmile: ['sawtooth', 'triangle', 1.15, 7, .04, 1.01],
  bucktooth: ['square', 'triangle', 1.24, 10, .05, 1.02],
  ziggrin: ['square', 'sawtooth', 1.1, 32, .14, 1.5],
  zipper: ['square', 'square', 1.32, 36, .12, 1.25],
  whistle: ['sine', 'triangle', 1.65, 8, .05, 1.005],
  kissy: ['sine', 'triangle', 1.28, 6, .06, 1.01],
  vamp: ['sawtooth', 'square', .84, 11, .07, 1.02],
  shark: ['sawtooth', 'sawtooth', .74, 22, .1, 1.04],
  duckbill: ['square', 'sawtooth', 1.3, 19, .08, 1.02],
  snout: ['sawtooth', 'triangle', .82, 24, .14, 1.03],
  beard: ['sawtooth', 'triangle', .7, 5, .03, 1.01],
  lollipop: ['triangle', 'sine', 1.18, 8, .05, 1.01],
  bubblegum: ['sine', 'triangle', 1.12, 15, .11, 1.01],
  wow: ['triangle', 'sawtooth', 1.05, 9, .08, 1.01],
  catsmile: ['triangle', 'sawtooth', 1.26, 26, .09, 1.01],
  megachomp: ['sawtooth', 'square', .68, 20, .12, 1.5],
  tiny: ['sine', 'triangle', 1.55, 12, .05, 1.01],
  giant: ['sawtooth', 'triangle', .65, 4, .03, 1.02],
  wing: ['triangle', 'sine', 1.36, 14, .08, 1.01],
  spiky: ['square', 'sawtooth', 1.22, 30, .13, 1.25],
};

export function speak(m, vol = 1) {
  const mouths = m.parts.filter((p) => kindOf[p.k] === 'mouths');
  const sz = size(m);
  let key = mouths[0]?.k;
  if (!key || !WORDS[key]) {
    key = sz < 86 ? 'tiny' : sz > 122 ? 'giant' : flies(m) ? 'wing' : m.fur === 'spike' || m.fur === 'lightning' ? 'spiky' : 'none';
  }
  const w = WORDS[key] ?? WORDS.none;
  const [w1, w2, pMul, qLfo, qAmt, qDet] = QUIRKS[key] ?? QUIRKS.none;
  const j = Math.random() < .5 ? 0 : 2, vow = w[j + 1];
  const base = (260 / (sz / 100) ** 2.2) * pMul;
  const syl = .19 * (sz / 100) ** .6, len = vow.length * syl + .1;
  const out = { text: w[j] + (m.parts.length > 7 && !w[j].endsWith('!') ? '!' : ''), len, vow, syl };
  if (!level.sfx || navigator.userActivation?.hasBeenActive === false) return out;
  try {
    const a = audio(), t = a.currentTime + .02, g = a.createGain(), o = a.createOscillator(), o2 = a.createOscillator(), f1 = a.createBiquadFilter(), f2 = a.createBiquadFilter(), low = a.createBiquadFilter(), v = level.sfx * vol;
    o.type = w1; o2.type = w2; f1.type = f2.type = 'bandpass'; f1.Q.value = 5; f2.Q.value = 9;
    low.type = 'lowpass'; low.frequency.value = ['shag', 'wool', 'moss', 'pompoms'].includes(m.fur) ? 1500 : 5200;
    const tw = (sz / 100) ** -.4; g.gain.setValueAtTime(.0001, t);
    const secondMul = mouths.length > 1 ? 1.5 : qDet;
    [...vow].forEach((c, i) => {
      const s = t + i * syl, k = [1, 1.22, .92, 1.1][i % 4];
      for (const [q, mul] of [[o, 1], [o2, secondMul]]) {
        q.frequency.setValueAtTime(base * k * mul, s);
        q.frequency.linearRampToValueAtTime(base * k * mul * (i === vow.length - 1 ? .72 : 1.12), s + syl * .9);
      }
      const vc = V[c] ?? V.a;
      f1.frequency.setTargetAtTime(vc[0] * tw, s, .025); f2.frequency.setTargetAtTime(vc[1] * tw, s, .025);
      g.gain.setTargetAtTime(.5 * v, s, .015); g.gain.setTargetAtTime(.04 * v, s + syl * .72, .03);
    });
    g.gain.setTargetAtTime(.0001, t + len - .1, .04);
    const lfo = a.createOscillator(), lg = a.createGain();
    lfo.frequency.value = m.parts.some((p) => p.k === 'horn' || p.k === 'curl') ? Math.max(24, qLfo) : flies(m) ? Math.max(11, qLfo) : qLfo;
    lg.gain.value = base * (m.parts.some((p) => p.k === 'horn' || p.k === 'curl') ? Math.max(.14, qAmt) : qAmt);
    lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
    const g2 = a.createGain(); g2.gain.value = .35; o.connect(f1); o.connect(f2); o2.connect(g2); g2.connect(f1); g2.connect(f2); f1.connect(low); f2.connect(low); low.connect(g).connect(a.destination);
    for (const q of [o, o2, lfo]) { q.start(t); q.stop(t + len + .25); }
  } catch { /* a quiet monster */ }
  return out;
}

export const jaw = (s, at) => {
  const u = at / s.syl;
  return at > s.len ? 0 : Math.max(0, Math.sin((u % 1) * Math.PI)) * ({ a: 1, e: .7, o: .8, u: .5, i: .35 }[s.vow[Math.min(s.vow.length - 1, Math.floor(u))]] ?? .5);
};

// ---------- the marching band: walk + 6 distinct dance grooves
export const TUNES = {
  walk: [[0, 4, 7, 4, 9, 7, 4, null, 2, 5, 9, 5, 7, 4, 2, null, 0, 4, 7, 12, 11, 9, 7, 5, 4, 7, 5, 2, 0, null, 0, null], [0, -5, 0, -5, 2, -3, -5, -1, 0, -5, 5, -3, 0, -5, 0, -5], 112, 'sine'],
  dance: [[7, null, 7, 9, 12, null, 9, 7, 5, null, 5, 7, 9, 7, 5, 4, 7, null, 7, 9, 12, 14, 16, 12, 14, 12, 9, 7, 5, 4, 2, 0], [0, 0, 9, 9, 5, 5, 7, 7, 0, 0, 9, 9, 5, 7, 0, 0], 126, 'sine'],
  twirl: [[12, 11, 9, 7, 9, 12, 14, null, 11, 9, 7, 5, 7, 11, 12, null, 12, 14, 16, 14, 12, 9, 7, null, 9, 7, 5, 4, 2, 4, 0, null], [0, 4, 7, 4, 5, 9, 7, 2, 0, 4, 7, 12, 5, 7, 0, 7], 132, 'triangle'],
  boing: [[0, 12, null, 7, 0, 12, null, 9, 5, 14, null, 9, 7, 16, null, 12, 0, 12, 14, 12, 9, 7, 5, 4, 7, 12, null, 7, 0, null, 12, null], [0, 7, 0, 7, 5, 0, 7, 2, 0, 7, 9, 4, 5, 7, 0, 0], 138, 'sine'],
  robot: [[0, 0, 7, null, 3, 3, 10, null, 5, 5, 12, null, 7, 10, 7, 3, 0, 7, 0, 10, 3, 7, 12, null, 10, 7, 5, 3, 0, null, 0, null], [0, 0, 3, 3, 5, 5, 7, 7, 0, 0, 3, 3, 5, 7, 0, 0], 122, 'square'],
  disco: [[4, null, 7, 9, 12, null, 16, 14, 12, 9, 7, null, 9, 12, 14, null, 16, 14, 12, 9, 12, 9, 7, 4, 5, 7, 9, 12, 7, null, 12, null], [0, 12, 9, 9, 5, 12, 7, 7, 0, 12, 9, 9, 5, 7, 0, 12], 128, 'triangle'],
  shimmy: [[9, 11, 9, 7, 9, 12, 9, 7, 5, 7, 5, 4, 5, 9, 7, 5, 9, 11, 12, 14, 12, 11, 9, 7, 12, 9, 7, 5, 4, 2, 0, null], [0, 5, 0, 7, 5, 0, 7, 2, 0, 5, 9, 7, 5, 7, 0, 0], 144, 'triangle'],
};

export function band() {
  let id = 0, n = 0, at = 0, how = 'walk';
  const tone = (a, f, t, len, v, type) => {
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * level.sfx, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + len + .03); return o;
  };
  let noise;
  const tss = (a, t, len, v, hz) => {
    if (!noise) { noise = a.createBuffer(1, a.sampleRate / 2, a.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = noise; f.type = 'highpass'; f.frequency.value = hz;
    g.gain.setValueAtTime(v * level.sfx, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    s.connect(f).connect(g).connect(a.destination); s.start(t); s.stop(t + len);
  };
  const tick = () => {
    const a = audio(); if (at < a.currentTime - .4) at = a.currentTime + .05;
    const [top, low, bpm, lead] = TUNES[how] ?? TUNES.dance;
    const isDance = how !== 'walk';
    while (at < a.currentTime + .15) {
      const s = n % 32, m = top[s];
      if (m !== null) {
        tone(a, 523.25 * 2 ** (m / 12), at, how === 'robot' ? .18 : .35, how === 'robot' ? .045 : .07, lead);
        tone(a, 1046.5 * 2 ** (m / 12), at, .16, .025, 'triangle');
      }
      if (s % 2 === 0) {
        const q = low[s / 2];
        tone(a, 130.8 / 2 * 2 ** ((q < 0 ? q + 12 : q) / 12), at, .24, .2, how === 'robot' ? 'sawtooth' : 'triangle');
      }
      if (isDance ? s % 2 === 0 : s % 4 === 0) {
        const o = tone(a, how === 'boing' ? 160 : 130, at, .2, .3, 'sine');
        o.frequency.exponentialRampToValueAtTime(how === 'boing' ? 60 : 45, at + .15);
      }
      if (isDance ? s % 4 === 2 : s % 4 === 2 || s % 16 > 13) tss(a, at, .11, .1, how === 'robot' ? 3200 : 1800);
      if (isDance && s % 2) tss(a, at, .04, .06, 7000);
      n++; at += 60 / bpm / 2;
    }
  };
  return {
    play(h) { how = TUNES[h] ? h : 'dance'; if (!id) { n = 0; at = 0; id = setInterval(tick, 40); } else n = Math.ceil(n / 16) * 16; },
    stop() { clearInterval(id); id = 0; },
    get on() { return !!id; },
  };
}
