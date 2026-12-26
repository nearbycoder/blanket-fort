// Web Audio multi-instrument synthesizer for Living Room Band.
import { audio } from '/shared/fort.js';
export { SCALES, PRESETS } from './scales.js';

const midiHz = (m) => 440 * (2 ** ((m - 69) / 12));

let master = null;
let noiseBuf = null;

function getMaster() {
  const ctx = audio();
  if (!master) {
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.ratio.value = 6;
    comp.attack.value = 0.004;
    comp.release.value = 0.16;
    const gain = ctx.createGain();
    gain.gain.value = 0.82;
    gain.connect(comp).connect(ctx.destination);
    master = { ctx, out: gain };
  }
  return master;
}

function getNoise(ctx) {
  if (noiseBuf && noiseBuf.sampleRate === ctx.sampleRate) return noiseBuf;
  const len = Math.floor(ctx.sampleRate * 0.4);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  noiseBuf = buf;
  return buf;
}

export function playDrum(kind, vol = 0.9) {
  const { ctx, out } = getMaster();
  const t = ctx.currentTime;

  if (kind === 'kick') {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(145, t);
    o.frequency.exponentialRampToValueAtTime(48, t + 0.13);
    g.gain.setValueAtTime(0.68 * vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 0.3);
    return;
  }

  if (kind === 'snare') {
    const n = ctx.createBufferSource();
    n.buffer = getNoise(ctx);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = 1750;
    flt.Q.value = 0.9;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.36 * vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
    n.connect(flt).connect(g).connect(out);
    n.start(t);
    n.stop(t + 0.19);

    const body = ctx.createOscillator();
    const bg = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(215, t);
    body.frequency.exponentialRampToValueAtTime(120, t + 0.09);
    bg.gain.setValueAtTime(0.28 * vol, t);
    bg.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    body.connect(bg).connect(out);
    body.start(t);
    body.stop(t + 0.13);
    return;
  }

  if (kind === 'hat') {
    const n = ctx.createBufferSource();
    n.buffer = getNoise(ctx);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.22 * vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
    n.connect(hp).connect(g).connect(out);
    n.start(t);
    n.stop(t + 0.08);
    return;
  }

  // bongo
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(340, t);
  o.frequency.exponentialRampToValueAtTime(210, t + 0.14);
  g.gain.setValueAtTime(0.42 * vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + 0.19);
}

export function playBass(midi, vol = 0.85) {
  const { ctx, out } = getMaster();
  const t = ctx.currentTime;
  const f = midiHz(midi);

  const o1 = ctx.createOscillator();
  const o2 = ctx.createOscillator();
  const lp = ctx.createBiquadFilter();
  const g = ctx.createGain();

  o1.type = 'triangle';
  o2.type = 'sine';
  o1.frequency.setValueAtTime(f, t);
  o2.frequency.setValueAtTime(f * 0.5, t);
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(920, t);
  lp.frequency.exponentialRampToValueAtTime(240, t + 0.35);

  g.gain.setValueAtTime(0.001, t);
  g.gain.linearRampToValueAtTime(0.45 * vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.52);

  o1.connect(lp);
  o2.connect(lp);
  lp.connect(g).connect(out);
  o1.start(t);
  o2.start(t);
  o1.stop(t + 0.56);
  o2.stop(t + 0.56);
}

export function playChord(notes, vol = 0.72) {
  const { ctx, out } = getMaster();
  const t0 = ctx.currentTime;

  notes.forEach((m, i) => {
    const t = t0 + i * 0.016;
    const f = midiHz(m);
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const g = ctx.createGain();

    o1.type = 'sine';
    o2.type = 'triangle';
    o1.frequency.setValueAtTime(f, t);
    o2.frequency.setValueAtTime(f * 2, t);
    lp.type = 'lowpass';
    lp.frequency.value = 1800;

    const g2 = ctx.createGain();
    g2.gain.value = 0.16;

    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.16 * vol, t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.05);

    o1.connect(lp);
    o2.connect(g2).connect(lp);
    lp.connect(g).connect(out);
    o1.start(t);
    o2.start(t);
    o1.stop(t + 1.1);
    o2.stop(t + 1.1);
  });
}

export function playMelody(midi, vol = 0.85) {
  const { ctx, out } = getMaster();
  const t = ctx.currentTime;
  const f = midiHz(midi);

  // Warm marimba fundamental + bright bell overtone
  const o1 = ctx.createOscillator();
  const o2 = ctx.createOscillator();
  const g1 = ctx.createGain();
  const g2 = ctx.createGain();

  o1.type = 'sine';
  o1.frequency.setValueAtTime(f, t);
  g1.gain.setValueAtTime(0.001, t);
  g1.gain.linearRampToValueAtTime(0.32 * vol, t + 0.006);
  g1.gain.exponentialRampToValueAtTime(0.001, t + 0.55);

  o2.type = 'triangle';
  o2.frequency.setValueAtTime(f * 3, t);
  g2.gain.setValueAtTime(0.001, t);
  g2.gain.linearRampToValueAtTime(0.08 * vol, t + 0.004);
  g2.gain.exponentialRampToValueAtTime(0.001, t + 0.16);

  o1.connect(g1).connect(out);
  o2.connect(g2).connect(out);
  o1.start(t);
  o2.start(t);
  o1.stop(t + 0.6);
  o2.stop(t + 0.2);
}
