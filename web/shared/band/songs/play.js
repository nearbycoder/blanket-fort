// Play, Make, Story & Puzzle wing songs: play, arcade, make, story, puzzle, race.
import { hz, parsePhrase, indexEvents, chord, jitter, velVar } from './helpers.js';

// ============================================================================
// 4. PLAY — Bouncy games: ukulele, claps, cheeky bass (C Major, 124 BPM, 4/4, 40 bars, ~77.4 s)
// ============================================================================
function buildPlay() {
  const spb = 8;
  const C   = { r: 'C2', a: 'G2', n: chord('G3', 'C4', 'E4', 'A4') };
  const G   = { r: 'G2', a: 'D2', n: chord('G3', 'B3', 'D4', 'G4') };
  const Am  = { r: 'A2', a: 'E2', n: chord('A3', 'C4', 'E4', 'G4') };
  const F   = { r: 'F2', a: 'C2', n: chord('A3', 'C4', 'F4', 'A4') };
  const Dm7 = { r: 'D2', a: 'A2', n: chord('A3', 'C4', 'D4', 'F4') };
  const Em7 = { r: 'E2', a: 'B2', n: chord('G3', 'B3', 'D4', 'E4') };

  const bars = [
    // A (0-7): sunny ukulele bounce
    C, G, Am, F,
    C, Am, Dm7, G,
    // A' (8-15): bouncy whistle joins!
    C, G, Am, F,
    C, F, G, C,
    // B (16-23): playful hopscotch chorus
    F, G, Em7, Am,
    Dm7, G, C, C,
    // C (24-31): cheeky bass & handclap jam
    Am, F, C, G,
    Am, F, Dm7, G,
    // A'' (32-39): sunny finale
    C, G, Am, F,
    C, Dm7, G, C,
  ];

  const ukeMel = indexEvents(
    // A (0-7)
    parsePhrase('E4:1 G4:1 C5:2 A4:1 G4:1 E4:2 | D4:1 G4:1 B4:2 A4:2 G4:2 | E4:1 A4:1 C5:2 B4:1 A4:1 G4:2 | F4:2 A4:2 C5:4', 0),
    parsePhrase('E5:2 D5:1 C5:1 G4:2 E4:2 | A4:2 G4:1 E4:1 C4:4 | D4:1 F4:1 A4:2 G4:2 F4:2 | G4:4 B4:4', 32),
    // A' (8-15)
    parsePhrase('E4:1 G4:1 C5:2 D5:1 C5:1 A4:2 | B4:2 G4:2 D4:4 | C5:2 B4:1 A4:1 G4:2 E4:2 | F4:2 A4:2 C5:4', 64),
    parsePhrase('E5:2 C5:2 G4:2 E4:2 | F4:2 A4:2 D5:2 C5:2 | B4:2 A4:1 G4:1 B4:2 D5:2 | C5:6 .:2', 96),
    // B (16-23)
    parsePhrase('A4:2 C5:1 A4:1 F4:2 A4:2 | B4:2 D5:1 B4:1 G4:4 | G4:2 B4:1 G4:1 E4:2 G4:2 | A4:2 C5:1 B4:1 A4:4', 128),
    parsePhrase('F4:2 A4:2 D5:2 C5:2 | B4:2 G4:2 D4:2 G4:2 | E4:1 G4:1 C5:2 E5:2 D5:2 | C5:6 .:2', 160),
    // C (24-31): playful rhythmic syncopation
    parsePhrase('.:2 A4:1 C5:1 E5:2 C5:2 | .:2 F4:1 A4:1 C5:2 A4:2 | .:2 G4:1 C5:1 E5:2 G5:2 | D5:2 B4:2 G4:4', 192),
    parsePhrase('.:2 A4:1 C5:1 E5:2 C5:2 | .:2 A4:1 C5:1 F5:2 C5:2 | D5:2 C5:1 A4:1 F4:2 A4:2 | G4:2 A4:2 B4:4', 224),
    // A'' (32-39)
    parsePhrase('E4:1 G4:1 C5:2 A4:1 G4:1 E4:2 | D4:1 G4:1 B4:2 A4:2 G4:2 | E4:1 A4:1 C5:2 E5:1 D5:1 C5:2 | A4:2 F4:2 C5:4', 256),
    parsePhrase('E5:2 D5:1 C5:1 G4:2 E4:2 | F4:2 A4:2 D5:2 C5:2 | B4:2 D5:2 G4:2 B4:2 | C5:6 .:2', 288),
  );

  const whistleAns = indexEvents(
    parsePhrase('.:8 | .:4 D5:2 B4:2 | .:8 | .:4 C5:2 A4:2', 64),
    parsePhrase('.:8 | .:4 A5:2 F5:2 | .:8 | .:4 G5:2 E5:2', 96),
    parsePhrase('C5:2 .:6 | D5:2 .:6 | B4:2 .:6 | C5:2 E5:2 A4:4', 192),
    parsePhrase('C5:2 .:6 | F5:2 .:6 | D5:2 .:2 A4:2 .:2 | G4:4 B4:4', 224),
  );

  return {
    id: 'play',
    name: 'Bouncy Yard',
    mood: 'Playful ukulele plucks, claps and cheeky bass',
    bpm: 124,
    stepsPerBeat: 2,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.78,
    swing: 0.11,
    reverb: 0.24,
    delay: { time: 0.242, feedback: 0.15, wet: 0.06 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Ukulele melody (+ bright chorus sparkle in B!)
      const mel = ukeMel.get(s);
      if (mel) {
        for (const e of mel) {
          inst.ukulele(t + jitter(0.004, rng), e.hz, e.dur * sd * 1.1, velVar(0.26 * e.vel, 0.07, rng), { pan: -0.14 });
          if (bar >= 16 && bar < 24 && (pos === 0 || pos === 4)) {
            inst.marimba(t, e.hz * 2, sd * 1.0, 0.11, { pan: 0.18, priority: 0 });
          }
        }
      }

      // Playful whistle responses
      const wh = whistleAns.get(s);
      if (wh) {
        for (const e of wh) {
          inst.whistle(t, e.hz, e.dur * sd, velVar(0.15, 0.08, rng), { pan: 0.24 });
        }
      }

      // Sunny ukulele chord strums (island-ish bouncy strum: pos 0, 3, 6)
      if (pos === 0 || pos === 3 || pos === 6) {
        const up = pos === 3;
        const notes = up ? [...ch.n].reverse().slice(0, 3) : ch.n.slice(0, 3);
        notes.forEach((n, i) => {
          inst.ukulele(t + i * 0.011, hz(n), sd * 1.2, velVar(pos === 0 ? 0.088 : 0.076, 0.08, rng), { pan: 0.20, priority: 0 });
        });
      }

      // Cheeky rubbery bass
      if (pos === 0) inst.bass(t, hz(ch.r), sd * 1.9, velVar(0.28, 0.05, rng), 'cheeky');
      else if (pos === 3) inst.bass(t, hz(ch.a), sd * 1.2, velVar(0.22, 0.07, rng), 'cheeky');
      else if (pos === 4) inst.bass(t, hz(ch.r) * 2, sd * 1.4, velVar(0.21, 0.07, rng), 'cheeky');
      else if (pos === 7 && rng() < 0.6) inst.bass(t, hz(ch.a), sd * 0.9, 0.18, 'cheeky');

      // Bouncy kick + crisp handclaps on 2 & 4 + rim/shaker
      if (pos === 0 || pos === 5) inst.perc(t, 'kick', velVar(pos === 0 ? 0.22 : 0.15, 0.06, rng));
      if (pos === 2 || pos === 6) inst.perc(t, 'clap', velVar(0.19, 0.08, rng), { pan: pos === 2 ? -0.14 : 0.14 });
      if (pos === 1 || pos === 3 || pos === 7) inst.perc(t, 'shaker', velVar(0.08, 0.12, rng), { pan: 0.2 });
      if (bar >= 24 && bar < 32 && pos === 4) inst.perc(t, 'rim', 0.12, { pan: -0.22 });
    },
  };
}

// ============================================================================
// 5. ARCADE — Neon chiptune-funk (A Dorian, 122 BPM, 4/4, 16ths, 40 bars, ~78.7 s)
// ============================================================================
function buildArcade() {
  const spb = 16; // 16th notes per bar
  const Am7  = { r: 'A1', n: chord('A3', 'C4', 'E4', 'G4') };
  const D9   = { r: 'D2', n: chord('A3', 'C4', 'E4', 'F#4') };
  const Fmaj = { r: 'F1', n: chord('A3', 'C4', 'E4', 'G4') };
  const G    = { r: 'G1', n: chord('G3', 'B3', 'D4', 'G4') };
  const Em7  = { r: 'E1', n: chord('G3', 'B3', 'D4', 'E4') };
  const Cmaj = { r: 'C2', n: chord('G3', 'B3', 'C4', 'E4') };
  const E7   = { r: 'E1', n: chord('G#3', 'B3', 'D4', 'E4') };

  const bars = [
    // A (0-7): neon funk groove
    Am7, D9, Am7, D9,
    Fmaj, G, Am7, E7,
    // B (8-15): glowing high-score chorus
    Fmaj, G, Em7, Am7,
    Fmaj, G, Cmaj, E7,
    // A' (16-23): funkier lead + bass variations
    Am7, D9, Am7, D9,
    Fmaj, G, Am7, Am7,
    // C (24-31): chiptune arpeggio arcade breakdown!
    Cmaj, G, Am7, Em7,
    Fmaj, Cmaj, D9, E7,
    // A'' (32-39): funky neon finale
    Am7, D9, Am7, D9,
    Fmaj, G, Am7, E7,
  ];

  // 16th-note funky chiptune lead (640 steps total)
  const lead = indexEvents(
    // A (0-7 = steps 0..127)
    parsePhrase('A4:3 C5:3 E5:2 .:2 G5:2 E5:2 C5:2 | D5:3 C5:1 A4:2 F#4:2 A4:4 .:4', 0),
    parsePhrase('A4:3 C5:3 E5:2 .:2 G5:2 A5:2 G5:2 | F#5:3 E5:1 D5:2 C5:2 A4:4 .:4', 32),
    parsePhrase('C5:3 E5:3 A5:2 .:2 G5:2 E5:2 C5:2 | D5:3 B4:3 G4:2 .:2 B4:2 D5:4', 64),
    parsePhrase('E5:2 C5:2 A4:2 G4:2 A4:4 .:4 | B4:2 G#4:2 E4:2 G#4:2 B4:4 E5:4', 96),
    // B (8-15 = steps 128..255)
    parsePhrase('A5:4 G5:2 E5:2 C5:4 .:2 A4:2 | B4:2 D5:2 G5:4 F#5:2 D5:2 B4:4', 128),
    parsePhrase('G5:4 E5:2 B4:2 G4:4 .:2 B4:2 | C5:2 E5:2 A5:4 G5:2 E5:2 C5:4', 160),
    parsePhrase('A5:3 G5:3 E5:2 .:2 C5:2 E5:2 G5:2 | B5:3 A5:1 G5:2 D5:2 G5:4 .:4', 192),
    parsePhrase('E5:3 G5:3 C6:2 .:2 G5:2 E5:2 C5:2 | B4:2 D5:2 G#5:4 E5:4 .:4', 224),
    // A' (16-23 = steps 256..383)
    parsePhrase('A4:2 C5:2 E5:2 G5:2 .:2 A5:2 G5:2 E5:2 | F#5:2 D5:2 A4:2 C5:2 D5:4 .:4', 256),
    parsePhrase('E5:2 G5:2 A5:2 G5:2 .:2 E5:2 D5:2 C5:2 | A4:2 C5:2 D5:2 F#5:2 D5:4 .:4', 288),
    parsePhrase('A5:2 G5:2 E5:2 C5:2 .:2 C5:2 E5:2 G5:2 | B5:2 G5:2 D5:2 B4:2 G4:4 .:4', 320),
    parsePhrase('A4:2 C5:2 E5:2 G5:2 A5:4 .:4 | G5:2 E5:2 C5:2 A4:2 .:4 E4:4', 352),
    // C (24-31 = steps 384..511): playful bouncy synth solo
    parsePhrase('C5:2 E5:2 G5:2 C6:2 .:2 B5:2 G5:2 E5:2 | D5:2 G5:2 B5:2 G5:2 .:4 D5:4', 384),
    parsePhrase('E5:2 A5:2 C6:2 A5:2 .:2 G5:2 E5:2 C5:2 | B4:2 E5:2 G5:2 E5:2 .:4 B4:4', 416),
    parsePhrase('C5:2 F5:2 A5:2 F5:2 .:2 E5:2 C5:2 A4:2 | G4:2 C5:2 E5:2 G5:2 .:4 C5:4', 448),
    parsePhrase('F#5:2 D5:2 A4:2 D5:2 F#5:2 A5:2 F#5:2 D5:2 | E5:2 G#5:2 B5:4 E5:4 .:4', 480),
    // A'' (32-39 = steps 512..639)
    parsePhrase('A4:3 C5:3 E5:2 .:2 G5:2 E5:2 C5:2 | D5:3 C5:1 A4:2 F#4:2 A4:4 .:4', 512),
    parsePhrase('A4:3 C5:3 E5:2 .:2 G5:2 A5:2 C6:2 | B5:2 A5:2 F#5:2 D5:2 A4:4 .:4', 544),
    parsePhrase('C5:3 E5:3 A5:2 .:2 G5:2 E5:2 C5:2 | D5:3 B4:3 G4:2 .:2 B4:2 D5:4', 576),
    parsePhrase('E5:2 G5:2 A5:4 G5:2 E5:2 C5:2 A4:2 | B4:2 G#4:2 E4:2 B4:2 E5:4 .:4', 608),
  );

  // Syncopated funk bass pattern (step within bar -> interval multiplier)
  const funkBass = { 0: 1, 3: 1, 6: 1.5, 8: 2, 10: 1.5, 14: 1.78 };

  return {
    id: 'arcade',
    name: 'Neon Cabinet',
    mood: 'Neon chiptune-funk, energetic and smooth',
    bpm: 122,
    stepsPerBeat: 4,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.94,
    swing: 0.05,
    reverb: 0.22,
    delay: { time: 0.246, feedback: 0.22, wet: 0.12 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Smooth warm chiptune-funk lead
      const mel = lead.get(s);
      if (mel) {
        for (const e of mel) {
          inst.chipLead(t, e.hz, e.dur * sd * 0.92, velVar(0.18 * e.vel, 0.05, rng), {
            pan: -0.10,
            slideFrom: (e.dur >= 3 && rng() < 0.25) ? e.hz * 0.94 : undefined,
          });
        }
      }

      // Soft sparkling retro chord arpeggio (gentle 8th-note shimmer, busier in C)
      if (pos % 2 === 0 && (bar >= 24 && bar < 32 ? true : pos % 4 === 0 || pos === 6 || pos === 14)) {
        const idx = (pos / 2) % ch.n.length;
        inst.chipArp(t, hz(ch.n[idx]), sd * 1.8, velVar(bar >= 24 && bar < 32 ? 0.11 : 0.085, 0.08, rng), {
          pan: pos % 4 === 0 ? 0.25 : -0.25,
        });
      }

      // Slap-funk retro bassline (octave 2 + funky turnaround walkup every 8 bars!)
      if (bar % 8 === 7 && pos >= 12) {
        const walk = [1.0, 1.189, 1.335, 1.498][pos - 12];
        inst.bass(t, hz(ch.r) * 2 * walk, sd * 0.9, 0.24, 'funk');
      } else if (funkBass[pos]) {
        const mult = funkBass[pos];
        const f = hz(ch.r) * 2 * (pos === 14 && bar % 2 === 0 ? 1.5 : mult);
        inst.bass(t, f, sd * (pos === 0 ? 2.4 : 1.5), velVar(pos === 0 ? 0.29 : 0.23, 0.06, rng), 'funk');
      }

      // Crisp funky retro drums
      if (pos === 0 || pos === 10 || (pos === 6 && bar % 2 === 1)) {
        inst.perc(t, 'kickRetro', velVar(pos === 0 ? 0.25 : 0.18, 0.06, rng));
      }
      if (pos === 4 || pos === 12) {
        inst.perc(t, 'snareRetro', velVar(0.20, 0.06, rng));
      }
      if (pos % 2 === 0) {
        inst.perc(t, pos === 14 ? 'hatOpen' : 'hat', velVar(pos % 4 === 2 ? 0.14 : 0.085, 0.10, rng), { pan: 0.18 });
      } else if (pos === 15 && bar % 4 === 3) {
        inst.perc(t, 'snareRetro', 0.13);
      }
    },
  };
}

// ============================================================================
// 6. MAKE — Relaxed creative lo-fi (Eb Major, 84 BPM, 4/4, 28 bars, ~80.0 s)
// ============================================================================
function buildMake() {
  const spb = 8;
  const Eb9 = { r: 'Eb2', n: chord('G3', 'Bb3', 'D4', 'F4') };
  const Cm9 = { r: 'C2',  n: chord('G3', 'Bb3', 'D4', 'Eb4') };
  const Fm9 = { r: 'F2',  n: chord('G3', 'Ab3', 'C4', 'Eb4') };
  const Bb13 = { r: 'Bb2', n: chord('Ab3', 'C4', 'D4', 'G4') };
  const Ab9 = { r: 'Ab2', n: chord('G3', 'Bb3', 'C4', 'Eb4') };
  const Gm7 = { r: 'G2',  n: chord('F3', 'G3', 'Bb3', 'D4') };

  const bars = [
    // A (0-7): cosy lo-fi sketching
    Eb9, Cm9, Fm9, Bb13,
    Eb9, Cm9, Fm9, Bb13,
    // B (8-15): warm afternoon window light
    Ab9, Gm7, Fm9, Eb9,
    Ab9, Gm7, Fm9, Bb13,
    // A' (16-21): soft Rhodes noodle
    Eb9, Cm9, Fm9, Bb13,
    Ab9, Bb13,
    // C (22-27): dreamy cosy wrap-around
    Eb9, Gm7, Ab9, Gm7,
    Fm9, Bb13,
  ];

  const mel = indexEvents(
    // A (0-7)
    parsePhrase('.:2 Bb4:2 G4:2 F4:2 | G4:4 .:4 | .:2 Ab4:2 G4:2 Eb4:2 | F4:4 .:4', 0),
    parsePhrase('.:2 G4:2 Bb4:2 D5:2 | C5:3 Bb4:1 G4:4 | .:2 Ab4:2 G4:2 F4:2 | G4:4 .:4', 32),
    // B (8-15)
    parsePhrase('C5:3 Bb4:1 G4:2 Eb4:2 | D5:3 C5:1 Bb4:4 | C5:2 Bb4:2 Ab4:2 G4:2 | Bb4:6 .:2', 64),
    parsePhrase('C5:3 Eb5:1 D5:2 C5:2 | Bb4:3 G4:1 F4:4 | Ab4:2 G4:2 F4:2 Eb4:2 | F4:4 G4:4', 96),
    // A' (16-21)
    parsePhrase('G4:2 Bb4:1 D5:1 C5:2 Bb4:2 | G4:2 Eb4:2 G4:4 | Ab4:2 C5:1 Bb4:1 Ab4:2 G4:2 | F4:4 D4:4', 128),
    parsePhrase('Eb4:2 G4:2 C5:2 Bb4:2 | G4:4 F4:4', 160),
    // C (22-27)
    parsePhrase('Bb4:4 G4:4 | F4:4 D4:4 | Eb4:3 G4:1 C5:4 | Bb4:4 G4:4', 176),
    parsePhrase('Ab4:2 G4:2 F4:2 Eb4:2 | F4:6 .:2', 208),
  );

  return {
    id: 'make',
    name: 'Crayon Lo-Fi',
    mood: 'Relaxed lo-fi soft keys and brushed drums',
    bpm: 84,
    stepsPerBeat: 2,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.45,
    swing: 0.14, // laid-back lo-fi pocket!
    reverb: 0.36,
    delay: { time: 0.357, feedback: 0.24, wet: 0.14 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Warm lo-fi detuned Rhodes chords
      if (pos === 0 || (pos === 5 && bar % 2 === 1)) {
        const dur = pos === 0 ? sd * 5.2 : sd * 2.8;
        ch.n.forEach((n, i) => {
          inst.rhodes(t + i * 0.018 + jitter(0.005, rng), hz(n), dur, velVar(pos === 0 ? 0.13 : 0.095, 0.07, rng), {
            lofi: true,
            detune: (i % 2 ? 5 : -5) + (rng() - 0.5) * 4,
            pan: -0.28 + i * 0.18,
          });
        });
      }

      // Soft melodic pluck / warm bell keys
      const m = mel.get(s);
      if (m) {
        for (const e of m) {
          const jt = t + jitter(0.008, rng);
          if (bar >= 16 && bar < 22) {
            inst.rhodes(jt, e.hz, e.dur * sd * 1.1, velVar(0.19, 0.06, rng), { lofi: true, pan: 0.12, delay: 0.16 });
          } else {
            inst.pluck(jt, e.hz, e.dur * sd * 1.15, velVar(0.21, 0.07, rng), { pan: 0.10, wet: 0.38, delay: 0.12 });
          }
        }
      }

      // Warm deep lo-fi bass
      if (pos === 0) inst.bass(t, hz(ch.r), sd * 4.5, velVar(0.24, 0.05, rng), 'felt');
      else if (pos === 5) inst.bass(t, hz(ch.r) * 1.5, sd * 2.4, velVar(0.16, 0.07, rng), 'felt');

      // Laid-back brushed lo-fi drums
      if (pos === 0 || (pos === 5 && rng() < 0.78)) {
        inst.perc(t + jitter(0.006, rng), 'kickSoft', velVar(pos === 0 ? 0.24 : 0.15, 0.07, rng));
      }
      if (pos === 2 || pos === 6) {
        inst.perc(t + 0.010 + jitter(0.005, rng), 'snareBrush', velVar(0.18, 0.09, rng), { pan: -0.08 });
      }
      if (pos % 2 === 1) {
        inst.perc(t + jitter(0.006, rng), 'shaker', velVar(0.08, 0.14, rng), { pan: 0.18 });
      }
    },
  };
}

// ============================================================================
// 11. STORY — Quiet reading books: harp & soft woodwind (G Major, 74 BPM, 3/4, 32 bars, ~77.8 s)
// ============================================================================
function buildStory() {
  const spb = 6; // 8th notes per 3/4 bar
  const Gmaj = { r: 'G2', n: chord('G3', 'B3', 'D4', 'F#4', 'A4') };
  const Em7  = { r: 'E2', n: chord('G3', 'B3', 'D4', 'E4', 'G4') };
  const Cmaj = { r: 'C2', n: chord('G3', 'B3', 'C4', 'E4', 'G4') };
  const D6   = { r: 'D2', n: chord('F#3', 'A3', 'B3', 'D4', 'F#4') };
  const Bm7  = { r: 'B2', n: chord('F#3', 'A3', 'B3', 'D4', 'F#4') };
  const Am7  = { r: 'A2', n: chord('G3', 'A3', 'C4', 'E4', 'G4') };

  const bars = [
    // A (0-7): quiet opening page
    Gmaj, Em7, Cmaj, D6,
    Gmaj, Bm7, Am7, D6,
    // B (8-15): gentle Blanket Fort motif quote in G major!
    Gmaj, Em7, Cmaj, D6,
    Gmaj, Bm7, Cmaj, D6,
    // A' (16-23): warm chapter turn
    Cmaj, Bm7, Am7, Gmaj,
    Cmaj, Bm7, Am7, D6,
    // C (24-31): peaceful reading flow back home
    Gmaj, Em7, Cmaj, Gmaj,
    Am7, Bm7, Cmaj, D6,
  ];

  // Very gentle, non-distracting soft woodwind melody with generous rests
  const windMel = indexEvents(
    // A (0-7)
    parsePhrase('B4:4 A4:2 | G4:4 .:2 | E4:3 G4:1 B4:2 | A4:4 .:2', 0),
    parsePhrase('D5:4 B4:2 | F#4:4 .:2 | G4:3 A4:1 B4:2 | A4:4 .:2', 24),
    // B (8-15): gentle Fort motif in G (G - B - A - D | E - D - B)
    parsePhrase('G4:2 B4:1 A4:2 D5:1 | E5:2 D5:1 B4:3 | A4:2 C5:1 B4:2 A4:1 | F#4:4 .:2', 48),
    parsePhrase('G4:2 B4:1 A4:2 D5:1 | F#5:2 E5:1 D5:3 | C5:2 B4:2 A4:2 | A4:4 .:2', 72),
    // A' (16-23)
    parsePhrase('E5:4 C5:2 | D5:4 B4:2 | C5:3 B4:1 A4:2 | B4:4 .:2', 96),
    parsePhrase('G4:3 A4:1 B4:2 | A4:4 F#4:2 | G4:3 A4:1 G4:2 | F#4:4 .:2', 120),
    // C (24-31): extra calm & airy
    parsePhrase('B4:4 .:2 | G4:4 .:2 | E4:3 G4:1 A4:2 | B4:4 .:2', 144),
    parsePhrase('C5:4 .:2 | B4:4 .:2 | A4:3 G4:1 E4:2 | F#4:4 .:2', 168),
  );

  const harpPattern = [0, 1, 2, 3, 2, 1];

  return {
    id: 'story',
    name: 'Quiet Pages',
    mood: 'Very quiet harp and soft woodwind for reading',
    bpm: 74,
    stepsPerBeat: 2,
    beatsPerBar: 3,
    totalBars: bars.length,
    loop: true,
    gain: 0.34, // intentionally gentle & quiet for reading (~-25 LUFS)
    swing: 0,
    reverb: 0.56,
    delay: { time: 0.405, feedback: 0.16, wet: 0.08 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Flowing gentle concert harp arpeggio
      const hIdx = harpPattern[pos];
      if (pos !== 5 || rng() < 0.7) {
        const v = pos === 0 ? 0.14 : 0.10;
        inst.harp(t + jitter(0.008, rng), hz(ch.n[hIdx % ch.n.length]), sd * 3.8, velVar(v, 0.08, rng), {
          pan: -0.28 + (hIdx / 4) * 0.56,
          wet: 0.52,
        });
      }

      // Soft breathy woodwind melody
      const w = windMel.get(s);
      if (w) {
        for (const e of w) {
          inst.woodwind(t + jitter(0.006, rng), e.hz, e.dur * sd * 1.02, velVar(0.18 * e.vel, 0.06, rng), { pan: 0.06, wet: 0.48 });
        }
      }

      // Soft warm cello-like sustained root on beat 1 (every bar, mellow sub-felt)
      if (pos === 0) {
        inst.bass(t, hz(ch.r), sd * 5.2, velVar(0.15, 0.05, rng), 'sub');
      }
    },
  };
}

// ============================================================================
// 12. PUZZLE — Sparse ticking playful thinking music (E Dorian, 104 BPM, 4/4, 32 bars, ~73.8 s)
// ============================================================================
function buildPuzzle() {
  const spb = 8;
  const Em7  = { r: 'E2', a: 'B2', n: chord('G3', 'B3', 'D4', 'E4') };
  const A9   = { r: 'A2', a: 'E2', n: chord('G3', 'B3', 'C#4', 'E4') };
  const Cmaj = { r: 'C2', a: 'G2', n: chord('G3', 'B3', 'C4', 'E4') };
  const B7   = { r: 'B2', a: 'F#2', n: chord('F#3', 'A3', 'B3', 'D#4') };
  const Gmaj = { r: 'G2', a: 'D2', n: chord('G3', 'B3', 'D4', 'F#4') };
  const Fsm7 = { r: 'F#2', a: 'C#2', n: chord('E3', 'F#3', 'A3', 'C#4') };

  const bars = [
    // A (0-7): sparse clever clockwork
    Em7, A9, Em7, A9,
    Cmaj, B7, Em7, Em7,
    // B (8-15): detective "hmmm!" bridge
    Cmaj, Gmaj, Fsm7, B7,
    Cmaj, A9, B7, B7,
    // A' (16-23): pizzicato answers clav!
    Em7, A9, Em7, A9,
    Cmaj, B7, Em7, A9,
    // C (24-31): thoughtful airy resolution
    Gmaj, Fsm7, Em7, A9,
    Cmaj, B7, Em7, B7,
  ];

  // Generous rests keep it thoughtful and never annoying!
  const clavMel = indexEvents(
    // A (0-7)
    parsePhrase('E4:1 .:1 G4:1 .:1 B4:2 .:2 | A4:1 .:1 F#4:1 .:1 E4:2 .:2 | E4:1 .:1 G4:1 B4:1 D5:2 .:2 | C#5:2 A4:2 .:4', 0),
    parsePhrase('G4:1 .:1 B4:1 .:1 E5:2 .:2 | D#5:1 .:1 B4:1 .:1 F#4:2 .:2 | G4:1 F#4:1 E4:2 .:4 | .:8', 32),
    // B (8-15)
    parsePhrase('E5:2 .:2 C5:1 B4:1 G4:2 | D5:2 .:2 B4:1 A4:1 G4:2 | A4:2 .:2 F#4:1 E4:1 C#4:2 | D#4:2 F#4:2 B4:4', 64),
    parsePhrase('G4:1 .:1 C5:1 .:1 E5:2 .:2 | E5:1 .:1 C#5:1 .:1 A4:2 .:2 | B4:2 .:2 F#4:2 .:2 | B4:2 .:6', 96),
    // A' (16-23)
    parsePhrase('E4:1 G4:1 B4:2 .:4 | C#5:1 B4:1 A4:2 .:4 | G4:1 B4:1 D5:2 .:4 | E5:1 C#5:1 A4:2 .:4', 128),
    parsePhrase('C5:2 G4:2 E4:4 | F#4:2 A4:2 D#5:2 .:2 | E5:2 B4:2 G4:4 | A4:2 C#5:2 E5:4', 160),
    // C (24-31)
    parsePhrase('D5:2 .:2 B4:2 .:2 | C#5:2 .:2 A4:2 .:2 | B4:1 A4:1 G4:2 .:4 | E4:2 A4:2 C#5:4', 192),
    parsePhrase('G4:2 B4:2 E5:2 .:2 | D#5:2 B4:2 F#4:2 .:2 | E4:2 G4:2 B4:4 | .:4 B4:2 F#4:2', 224),
  );

  const answerMel = indexEvents(
    parsePhrase('.:4 B5:1 G5:1 .:2 | .:4 A5:1 E5:1 .:2 | .:4 D5:1 B4:1 .:2 | .:4 E5:1 C#5:1 .:2', 128),
    parsePhrase('.:8 | .:8 | .:4 E5:1 G5:1 B5:2 | .:8', 160),
  );

  return {
    id: 'puzzle',
    name: 'Clever Clock',
    mood: 'Sparse, ticking, playful thinking music',
    bpm: 104,
    stepsPerBeat: 2,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.76,
    swing: 0.04,
    reverb: 0.24,
    delay: { time: 0.288, feedback: 0.20, wet: 0.14 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Playful sparse clav/pizzicato melody
      const mel = clavMel.get(s);
      if (mel) {
        for (const e of mel) {
          const usePizz = bar >= 8 && bar < 16;
          if (usePizz) {
            inst.pizzicato(t + jitter(0.004, rng), e.hz, e.dur * sd * 0.9, velVar(0.22 * e.vel, 0.07, rng), { pan: -0.14 });
          } else {
            inst.clav(t + jitter(0.004, rng), e.hz, e.dur * sd * 0.85, velVar(0.21 * e.vel, 0.07, rng), { pan: -0.12 });
          }
        }
      }

      // Little marimba "aha!" answers
      const ans = answerMel.get(s);
      if (ans) {
        for (const e of ans) {
          inst.marimba(t, e.hz, sd * 0.9, velVar(0.16, 0.08, rng), { pan: 0.26 });
        }
      }

      // Subtle warm chord color only on beat 1 of even bars (keeps it sparse & airy!)
      if (pos === 0 && bar % 2 === 0) {
        inst.rhodes(t, hz(ch.n[0]), sd * 3.0, 0.095, { pan: 0.18, priority: 0 });
        inst.rhodes(t + 0.015, hz(ch.n[2]), sd * 3.0, 0.085, { pan: -0.18, priority: 0 });
      }

      // Nimble walking muted upright bass
      if (pos === 0) inst.bass(t, hz(ch.r), sd * 1.8, velVar(0.26, 0.05, rng), 'upright');
      else if (pos === 4) inst.bass(t, hz(ch.a), sd * 1.6, velVar(0.21, 0.06, rng), 'upright');
      else if (pos === 6 && bar % 4 === 3) inst.bass(t, hz(ch.r) * 1.189, sd * 1.0, 0.16, 'upright');

      // Gentle wooden clock tick-tock (soft & warm, alternates L/R, rests occasionally so never annoying!)
      if (bar % 8 !== 7 || pos < 4) {
        if (pos === 0 || pos === 4) {
          inst.perc(t, 'tick', velVar(0.11, 0.08, rng), { freq: 980, pan: -0.18 });
        } else if (pos === 2 || pos === 6) {
          inst.perc(t, 'tock', velVar(0.08, 0.08, rng), { freq: 760, pan: 0.18 });
        }
      }
      if (pos === 4 && bar % 2 === 1) {
        inst.perc(t, 'kickSoft', 0.13);
      }
    },
  };
}

// ============================================================================
// 13. RACE — Fast joyful sledding & sock-jump (D Major, 148 BPM, 4/4, 44 bars, ~71.4 s)
// ============================================================================
function buildRace() {
  const spb = 8;
  const D   = { r: 'D2', n: chord('D3', 'F#3', 'A3', 'D4') };
  const A   = { r: 'A2', n: chord('E3', 'A3', 'C#4', 'E4') };
  const Bm  = { r: 'B2', n: chord('D3', 'F#3', 'B3', 'D4') };
  const G   = { r: 'G2', n: chord('D3', 'G3', 'B3', 'D4') };
  const Fsm = { r: 'F#2', n: chord('C#3', 'F#3', 'A3', 'C#4') };
  const Em  = { r: 'E2', n: chord('E3', 'G3', 'B3', 'E4') };

  const bars = [
    // A (0-7): wheeee downhill dash!
    D, A, Bm, G,
    D, A, G, A,
    // A' (8-15): flying over snow ramps!
    D, A, Bm, G,
    Em, A, D, A,
    // B (16-23): soaring loop-the-loop chorus!
    G, A, Fsm, Bm,
    G, A, D, D,
    // C (24-31): bouncy sock-hop bridge
    Bm, G, D, A,
    Bm, G, Em, A,
    // A'' (32-43): full-speed joyful finale!
    D, A, Bm, G,
    D, A, Bm, G,
    Em, Fsm, G, A,
  ];

  const lead = indexEvents(
    // A (0-7)
    parsePhrase('F#4:1 A4:1 D5:2 A4:2 F#4:2 | E4:1 A4:1 C#5:2 B4:2 A4:2 | B4:2 D5:2 F#5:2 D5:2 | B4:2 G4:2 D5:4', 0),
    parsePhrase('F#4:1 A4:1 D5:2 F#5:2 E5:2 | C#5:2 A4:2 E5:4 | G5:2 F#5:1 E5:1 D5:2 B4:2 | C#5:4 A4:4', 32),
    // A' (8-15)
    parsePhrase('F#4:1 A4:1 D5:2 A4:2 F#4:2 | E4:1 A4:1 C#5:2 E5:2 C#5:2 | D5:2 F#5:2 A5:2 F#5:2 | G5:2 D5:2 B4:4', 64),
    parsePhrase('E5:2 G5:2 F#5:2 E5:2 | C#5:2 E5:2 A5:4 | F#5:2 D5:2 A4:2 D5:2 | E5:4 A4:4', 96),
    // B (16-23): big joyful chorus
    parsePhrase('B5:3 A5:1 G5:2 D5:2 | A5:3 G5:1 E5:2 C#5:2 | A5:3 F#5:1 C#5:2 F#5:2 | B5:2 A5:2 F#5:4', 128),
    parsePhrase('G5:2 B5:2 A5:2 G5:2 | E5:2 A5:2 G5:2 E5:2 | F#5:2 A5:2 D5:2 F#5:2 | A5:4 .:4', 160),
    // C (24-31): playful sock-hop bounce
    parsePhrase('F#5:2 .:2 D5:2 B4:2 | G5:2 .:2 D5:2 B4:2 | F#5:2 E5:1 D5:1 A4:2 D5:2 | E5:2 C#5:2 A4:4', 192),
    parsePhrase('F#5:2 .:2 D5:2 B4:2 | G5:2 .:2 B5:2 G5:2 | E5:2 G5:2 B5:2 G5:2 | A5:2 G5:2 E5:2 C#5:2', 224),
    // A'' (32-43)
    parsePhrase('F#4:1 A4:1 D5:2 A4:2 F#4:2 | E4:1 A4:1 C#5:2 B4:2 A4:2 | B4:2 D5:2 F#5:2 D5:2 | G5:2 D5:2 B4:4', 256),
    parsePhrase('D5:2 F#5:2 A5:2 F#5:2 | E5:2 A5:2 C#6:2 A5:2 | B5:2 A5:1 F#5:1 D5:2 B4:2 | G5:2 F#5:2 D5:4', 288),
    parsePhrase('E5:2 G5:2 B5:2 G5:2 | F#5:2 A5:2 C#6:2 A5:2 | G5:2 B5:2 D6:2 B5:2 | A5:4 E5:4', 320),
  );

  return {
    id: 'race',
    name: 'Sock Sled',
    mood: 'Fast and joyful sledding and platforming dash',
    bpm: 148,
    stepsPerBeat: 2,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.74,
    swing: 0,
    reverb: 0.24,
    delay: { time: 0.203, feedback: 0.16, wet: 0.08 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Bright joyful horn + glockenspiel shimmer in chorus/finale
      const mel = lead.get(s);
      if (mel) {
        for (const e of mel) {
          const v = velVar(0.21 * e.vel, 0.05, rng);
          inst.horn(t, e.hz, e.dur * sd * 0.9, v, { pan: -0.08 });
          if (bar >= 16 && (bar < 24 || bar >= 32)) {
            inst.glockenspiel(t, e.hz, e.dur * sd * 1.1, v * 0.45, { pan: 0.18 });
          }
        }
      }

      // Energetic bright offbeat ukulele/strum chords
      if (pos === 2 || pos === 6 || (pos === 0 && bar >= 16 && bar < 24)) {
        ch.n.slice(0, 3).forEach((n, i) => {
          inst.ukulele(t + i * 0.008, hz(n), sd * 1.1, velVar(0.095, 0.07, rng), { pan: 0.22, priority: 0 });
        });
      }

      // Driving octave gallop bass!
      if (pos % 2 === 0) {
        const oct = (pos === 2 || pos === 6) ? 2 : 1;
        inst.bass(t, hz(ch.r) * oct, sd * 1.4, velVar(pos % 4 === 0 ? 0.27 : 0.21, 0.05, rng), 'drive');
      }

      // Fast joyful drums + exhilarating tom fills every 8 bars
      const isFill = (bar === 7 || bar === 15 || bar === 23 || bar === 31 || bar === 43) && pos >= 4;
      if (isFill) {
        inst.perc(t, 'tom', 0.20, { freq: 185 - (pos - 4) * 20, pan: pos % 2 ? 0.25 : -0.25 });
      } else {
        if (pos === 0 || pos === 4 || pos === 5) {
          inst.perc(t, 'kick', velVar(pos === 5 ? 0.17 : 0.24, 0.05, rng));
        }
        if (pos === 2 || pos === 6) {
          inst.perc(t, 'snareCrisp', velVar(0.20, 0.06, rng));
        }
      }
      if (pos % 2 === 1) {
        inst.perc(t, 'hat', velVar(0.11, 0.09, rng), { pan: 0.20 });
      }
    },
  };
}

export const PLAY_SONGS = [buildPlay(), buildArcade(), buildMake(), buildStory(), buildPuzzle(), buildRace()];
