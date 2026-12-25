// Eighteen instruments. play(toy, midi) returns a function that lets go of a sustained note.
import { audio } from '/shared/fort.js';
import { level } from '/shared/sounds.js';

export const TOYS = {
  piano: 'Floor piano',
  xylo: 'Xylophone',
  marimba: 'Marimba',
  celesta: 'Celesta',
  box: 'Music box',
  harp: 'Plucked harp',
  kalimba: 'Kalimba',
  flute: 'Wooden flute',
  organ: 'Organ',
  accordion: 'Toy accordion',
  brass: 'Brass horn',
  banjo: 'Porch banjo',
  steel: 'Steel drum',
  chimes: 'Wind chimes',
  bubbles: 'Bubbles',
  cats: 'Cat choir',
  frogs: 'Pond frogs',
  birds: 'Songbirds',
};

export const VOICE_INFO = {
  piano: 'Big felt hammers in a starry theater.',
  xylo: 'Bright rainbow bars on a sunny hill.',
  marimba: 'Deep warm rosewood bars by the fire.',
  celesta: 'Glassy winter bells inside a tiny piano.',
  box: 'Sparkling plucked pins and a spinning bunny.',
  harp: 'Soft golden strings floating in the clouds.',
  kalimba: 'Gentle wooden thumb-piano plucks at dusk.',
  flute: 'Breathy bamboo notes that hold as long as you do.',
  organ: 'Tall brass pipes and glowing candlelight.',
  accordion: 'Cheerful sidewalk squeezebox with warm reeds.',
  brass: 'Mellow parade horn that blooms as you hold it.',
  banjo: 'Snappy, sunny twang on the barn porch.',
  steel: 'Warm island pan that shimmers like sunlit water.',
  chimes: 'Silver garden tubes ringing in the evening breeze.',
  bubbles: 'Bouncy underwater bloops from the kelp bed.',
  cats: 'Seven rooftops full of earnest singing cats.',
  frogs: 'A chorus of lilypad frogs with big green cheeks.',
  birds: 'Sweet morning whistles perched along the keys.',
};

export const HELD = new Set(['organ', 'cats', 'flute', 'accordion', 'brass']);

let bus = null, noiseBuf = null;
function out() {
  const a = audio();
  if (!bus) {
    const g = a.createGain(), k = a.createDynamicsCompressor(), r = a.createConvolver(), w = a.createGain();
    const ir = a.createBuffer(2, a.sampleRate * 1.6, a.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
    }
    r.buffer = ir; w.gain.value = .22; k.threshold.value = -14; k.ratio.value = 5;
    g.connect(k); g.connect(r); r.connect(w).connect(k); k.connect(a.destination);
    bus = g;
  }
  bus.gain.value = level.sfx * .9;
  return bus;
}
function noise(a) {
  if (!noiseBuf) {
    noiseBuf = a.createBuffer(1, a.sampleRate * .25, a.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}

export const hz = (m) => 440 * 2 ** ((m - 69) / 12);

export function play(toy, m, { at = 0, vol = 1, len = 0 } = {}) {
  if (!level.sfx || navigator.userActivation?.hasBeenActive === false) return () => {};
  const a = audio(), t = a.currentTime + at + .003, f = hz(m), to = out(), all = [];
  const held = HELD.has(toy), g = a.createGain();
  g.connect(to);

  const osc = (type, k, v, life, attack = .004, dest = g) => {
    const o = a.createOscillator(), e = a.createGain();
    o.type = type; o.frequency.value = f * k;
    e.gain.setValueAtTime(.0001, t);
    e.gain.linearRampToValueAtTime(v * vol, t + attack);
    if (life) e.gain.exponentialRampToValueAtTime(.0001, t + life);
    o.connect(e).connect(dest);
    o.start(t);
    if (life) o.stop(t + life + .05);
    all.push(o);
    return o;
  };
  const puff = (freq, q, v, life, attack = .003, dest = g) => {
    const s = a.createBufferSource(), flt = a.createBiquadFilter(), e = a.createGain();
    s.buffer = noise(a);
    flt.type = 'bandpass'; flt.frequency.value = freq; flt.Q.value = q;
    e.gain.setValueAtTime(.0001, t);
    e.gain.linearRampToValueAtTime(v * vol, t + attack);
    e.gain.exponentialRampToValueAtTime(.0001, t + life);
    s.connect(flt).connect(e).connect(dest);
    s.start(t); s.stop(t + life + .03);
    all.push(s);
  };

  const long = Math.min(2.6, 2.4 * (261 / f) ** .45);

  if (toy === 'piano') {
    osc('triangle', 1, .34, long);
    osc('sine', 2, .12, long * .6);
    osc('sine', 3.01, .05, long * .3);
    osc('square', 1, .03, .09);
  } else if (toy === 'xylo') {
    osc('sine', 1, .5, .55, .002);
    osc('sine', 3.93, .16, .16, .001);
    osc('sine', 9.2, .05, .05, .001);
  } else if (toy === 'marimba') {
    const ml = Math.min(1.3, 1.15 * (261 / f) ** .4);
    osc('sine', 1, .46, ml, .003);
    osc('triangle', 4, .11, ml * .22, .002);
    osc('sine', 2, .05, ml * .45, .004);
    puff(Math.min(2600, f * 3), 2.5, .14, .035, .001);
  } else if (toy === 'celesta') {
    const cl = Math.min(2.5, 2.2 * (261 / f) ** .35);
    osc('sine', 1, .32, cl, .002);
    osc('sine', 2.002, .14, cl * .72, .002);
    osc('sine', 3.99, .055, cl * .35, .001);
    osc('triangle', 6, .022, .22, .001);
  } else if (toy === 'box') {
    osc('sine', 2, .26, 1.7, .001);
    osc('sine', 4.02, .09, .8, .001);
    osc('triangle', 8.1, .025, .2, .001);
  } else if (toy === 'harp') {
    const flt = a.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(Math.min(6200, f * 7), t);
    flt.frequency.exponentialRampToValueAtTime(Math.max(480, f * 1.6), t + long * .75);
    flt.connect(g);
    osc('triangle', 1, .34, long * 1.05, .003, flt);
    osc('sawtooth', 1.002, .12, long * .65, .002, flt);
    osc('sine', 2, .08, long * .5, .002, g);
  } else if (toy === 'kalimba') {
    const kl = Math.min(1.5, 1.3 * (261 / f) ** .35);
    const o = osc('sine', 1, .42, kl, .002);
    o.frequency.setValueAtTime(f * 1.025, t);
    o.frequency.exponentialRampToValueAtTime(f, t + .03);
    osc('triangle', 2.92, .12, .24, .001);
    osc('sine', 5.4, .035, .09, .001);
  } else if (toy === 'flute') {
    const o1 = osc('sine', 1, .28, 0, .055);
    const o2 = osc('triangle', 2, .05, 0, .07);
    osc('sine', 3, .016, 0, .09);
    const l = a.createOscillator(), lg = a.createGain();
    l.frequency.value = 5.2;
    lg.gain.setValueAtTime(0, t);
    lg.gain.linearRampToValueAtTime(f * .009, t + .32);
    l.connect(lg); lg.connect(o1.frequency); lg.connect(o2.frequency);
    l.start(t); all.push(l);
    puff(Math.min(4200, f * 2.2), 3.2, .14, .12, .015);
  } else if (toy === 'organ') {
    for (const [k, v] of [[.5, .06], [1, .11], [2, .07], [3, .03], [4, .035], [6, .012]]) osc('sine', k, v * 1.5, 0, .035);
    osc('triangle', 1.003, .05, 0, .05);
  } else if (toy === 'accordion') {
    const flt = a.createBiquadFilter();
    flt.type = 'lowpass'; flt.frequency.value = Math.min(2800, f * 4.5); flt.Q.value = 1.4;
    flt.connect(g);
    osc('sawtooth', .997, .12, 0, .04, flt);
    osc('sawtooth', 1.004, .12, 0, .04, flt);
    osc('triangle', 2, .045, 0, .05, flt);
  } else if (toy === 'brass') {
    const flt = a.createBiquadFilter();
    flt.type = 'lowpass'; flt.Q.value = 1.6;
    flt.frequency.setValueAtTime(Math.max(300, f * 1.2), t);
    flt.frequency.exponentialRampToValueAtTime(Math.min(3400, f * 5.2), t + .09);
    flt.frequency.exponentialRampToValueAtTime(Math.min(2400, f * 3.4), t + .38);
    flt.connect(g);
    osc('sawtooth', 1, .18, 0, .03, flt);
    osc('triangle', 1.002, .14, 0, .04, flt);
    osc('sine', .5, .06, 0, .05, g);
  } else if (toy === 'banjo') {
    const bp = a.createBiquadFilter();
    bp.type = 'bandpass'; bp.Q.value = 1.8;
    bp.frequency.setValueAtTime(Math.min(4600, f * 5.2), t);
    bp.frequency.exponentialRampToValueAtTime(Math.max(600, f * 2), t + .28);
    bp.connect(g);
    osc('sawtooth', 1, .28, .62, .002, bp);
    osc('triangle', 1, .22, .48, .002, g);
    osc('sine', 2, .08, .25, .002, g);
    puff(Math.min(3600, f * 3.5), 2, .1, .025, .001);
  } else if (toy === 'steel') {
    osc('sine', 1, .34, 1.1, .004);
    osc('sine', 2.004, .16, .68, .003);
    osc('triangle', 2.99, .06, .34, .002);
    osc('sine', 4.02, .025, .18, .002);
  } else if (toy === 'chimes') {
    osc('sine', 1, .24, 2.4, .002);
    osc('sine', 2.756, .11, 1.5, .002);
    osc('sine', 5.404, .045, .8, .001);
    osc('sine', 1.004, .12, 2.2, .003);
  } else if (toy === 'bubbles') {
    const o = osc('sine', 1, .5, .3, .006);
    o.frequency.setValueAtTime(f * .7, t);
    o.frequency.exponentialRampToValueAtTime(f, t + .05);
    osc('sine', 2, .1, .12, .004);
  } else if (toy === 'frogs') {
    const bp = a.createBiquadFilter();
    bp.type = 'bandpass'; bp.Q.value = 3.8;
    bp.frequency.setValueAtTime(Math.max(260, f * 1.1), t);
    bp.frequency.exponentialRampToValueAtTime(Math.min(2600, f * 3.1), t + .12);
    bp.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.5), t + .28);
    bp.connect(g);
    const o = osc('sawtooth', .5, .42, .34, .012, bp);
    o.frequency.setValueAtTime(f * .42, t);
    o.frequency.exponentialRampToValueAtTime(f * .52, t + .09);
    o.frequency.exponentialRampToValueAtTime(f * .48, t + .26);
    const o2 = osc('triangle', 1, .22, .3, .01, g);
    o2.frequency.setValueAtTime(f * .84, t);
    o2.frequency.exponentialRampToValueAtTime(f, t + .08);
  } else if (toy === 'birds') {
    const o = osc('sine', 2, .28, .44, .008);
    o.frequency.setValueAtTime(f * 1.55, t);
    o.frequency.exponentialRampToValueAtTime(f * 2.08, t + .055);
    o.frequency.exponentialRampToValueAtTime(f * 2, t + .11);
    const l = a.createOscillator(), lg = a.createGain();
    l.frequency.value = 18;
    lg.gain.setValueAtTime(f * .04, t + .05);
    lg.gain.exponentialRampToValueAtTime(.01, t + .42);
    l.connect(lg).connect(o.frequency);
    l.start(t); l.stop(t + .46);
    all.push(l);
    osc('sine', 1, .12, .34, .01);
  } else {
    // Cat choir
    const b1 = a.createBiquadFilter(), b2 = a.createBiquadFilter(), mix = a.createGain();
    for (const [b, p] of [[b1, [500, 1000, 760]], [b2, [2300, 1500, 1150]]]) {
      b.type = 'bandpass'; b.Q.value = 4.5;
      b.frequency.setValueAtTime(p[0], t);
      b.frequency.linearRampToValueAtTime(p[1], t + .13);
      b.frequency.linearRampToValueAtTime(p[2], t + .45);
      b.connect(mix);
    }
    mix.gain.value = 1.8; mix.connect(g);
    const o = osc('sawtooth', 1, .4, 0, .05, b1), p = osc('sawtooth', 1.004, .4, 0, .05, b2);
    const l = a.createOscillator(), lg = a.createGain();
    for (const q of [o, p]) {
      q.frequency.setValueAtTime(f * .86, t);
      q.frequency.exponentialRampToValueAtTime(f, t + .1);
      lg.connect(q.frequency);
    }
    l.frequency.value = 5.5;
    lg.gain.setValueAtTime(0, t);
    lg.gain.linearRampToValueAtTime(f * .013, t + .4);
    l.connect(lg); l.start(t); all.push(l);
  }

  let off = false;
  const stop = (when = a.currentTime) => {
    if (off || !held) return;
    off = true;
    const w = Math.max(when, t + .12);
    g.gain.setValueAtTime(1, w);
    g.gain.setTargetAtTime(.0001, w, .06);
    for (const o of all) o.stop(w + .45);
  };
  if (len && held) stop(t + len);
  else if (held) setTimeout(() => stop(), 9000);
  return () => stop();
}
