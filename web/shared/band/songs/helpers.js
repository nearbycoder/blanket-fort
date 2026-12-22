// Musical notation helpers and pattern builders for Blanket Fort songs.

const NOTE_SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function midi(name) {
  if (typeof name === 'number') return name;
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(name);
  if (!m) throw new Error(`Bad note: ${name}`);
  let s = NOTE_SEMI[m[1]];
  if (m[2] === '#') s++;
  else if (m[2] === 'b') s--;
  return (Number(m[3]) + 1) * 12 + s;
}

export function hz(note) {
  const n = typeof note === 'number' ? note : midi(note);
  return 440 * Math.pow(2, (n - 69) / 12);
}

// Parse a compact bar/phrase melody string into step events:
//   "F4:3 A4:1 G4:2 C5:2 | D5:2 C5:1 A4:5"
// "." or "-" advances steps as a rest (e.g. ".:2" or "." = 1 step rest).
// Optional "@vel" sets velocity multiplier (e.g. "F4:2@0.8").
// Returns Map<stepOffset, { hz, midi, dur, vel }>
export function parsePhrase(str, startStep = 0) {
  const out = [];
  let step = startStep;
  const tokens = str.replace(/\|/g, ' ').trim().split(/\s+/).filter(Boolean);
  for (const tok of tokens) {
    const [notePart, velPart] = tok.split('@');
    const [pitch, durStr] = notePart.split(':');
    const dur = durStr ? Number(durStr) : 1;
    const vel = velPart ? Number(velPart) : 1;
    if (pitch !== '.' && pitch !== '-' && pitch !== '_') {
      const n = midi(pitch);
      out.push({ step, midi: n, hz: hz(n), dur, vel });
    }
    step += dur;
  }
  return out;
}

// Build a step-indexed map from an array of event arrays (or single array).
export function indexEvents(...lists) {
  const map = new Map();
  for (const list of lists) {
    for (const ev of list) {
      let arr = map.get(ev.step);
      if (!arr) { arr = []; map.set(ev.step, arr); }
      arr.push(ev);
    }
  }
  return map;
}

// Convert chord names/arrays into MIDI arrays: ['F3','A3','C4','E4'] -> [53,57,60,64]
export const chord = (...notes) => notes.map(midi);

// Subtle musical humanization helper (keeps groove alive without losing tightness).
export function jitter(amount = 0.006, rng = Math.random) {
  return (rng() - 0.5) * 2 * amount;
}

export function velVar(base, spread = 0.08, rng = Math.random) {
  return base * (1 + (rng() - 0.5) * 2 * spread);
}

// Build a chord progression map across bars:
// chords = array of { bar, root, notes, name? } where each bar has stepsPerBar steps.
export function expandBars(barChords, stepsPerBar) {
  const byBar = [];
  for (const c of barChords) {
    const repeat = c.bars ?? 1;
    for (let i = 0; i < repeat; i++) byBar.push(c);
  }
  return { byBar, totalBars: byBar.length, totalSteps: byBar.length * stepsPerBar };
}

// Helper to transpose a phrase string's parsed events by semitones.
export function transpose(events, semis) {
  return events.map((e) => ({ ...e, midi: e.midi + semis, hz: hz(e.midi + semis) }));
}
