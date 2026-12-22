// Explore & Wonder wing songs: wander, wonder, space, deep, dino.
import { hz, parsePhrase, indexEvents, chord, jitter, velVar } from './helpers.js';

// ============================================================================
// 2. WANDER — Curious strolling maps/globe/zoo (G Major, 112 BPM, 4/4, 36 bars, ~77.1 s)
// ============================================================================
function buildWander() {
  const spb = 8;
  const G    = { r: 'G2', w: 'B2', n: chord('G3', 'B3', 'D4') };
  const D7   = { r: 'D2', w: 'F#2', n: chord('A3', 'C4', 'D4', 'F#4') };
  const Em7  = { r: 'E2', w: 'G2', n: chord('G3', 'B3', 'D4', 'E4') };
  const Cmaj = { r: 'C2', w: 'E2', n: chord('G3', 'B3', 'C4', 'E4') };
  const Am7  = { r: 'A2', w: 'C3', n: chord('G3', 'A3', 'C4', 'E4') };
  const Bm7  = { r: 'B2', w: 'D3', n: chord('A3', 'B3', 'D4', 'F#4') };

  const bars = [
    // A (0-7): curious strolling marimba
    G, D7, Em7, Cmaj,
    G, Em7, Am7, D7,
    // B (8-15): spinning the globe detour
    Cmaj, Bm7, Am7, G,
    Cmaj, Bm7, Am7, D7,
    // A' (16-23): lively reprise with pizzicato answers
    G, D7, Em7, Cmaj,
    G, Em7, Am7, D7,
    // C (24-27): curious little mystery stroll
    Em7, Cmaj, Am7, D7,
    // A'' (28-35): happy wandering back home
    G, D7, Em7, Cmaj,
    Am7, Bm7, Cmaj, D7,
  ];

  const marimbaMel = indexEvents(
    // A (0-7)
    parsePhrase('D4:1 G4:1 B4:2 A4:1 G4:1 B4:2 | A4:2 F#4:2 D4:4 | E4:1 G4:1 B4:2 A4:1 G4:1 E4:2 | G4:2 E4:2 C4:4', 0),
    parsePhrase('D4:1 G4:1 B4:2 D5:2 B4:2 | G4:2 B4:2 E5:4 | C5:2 B4:1 A4:1 G4:2 E4:2 | A4:4 F#4:4', 32),
    // B (8-15)
    parsePhrase('E5:2 D5:1 C5:1 B4:2 G4:2 | D5:2 C5:1 B4:1 A4:4 | C5:2 B4:1 A4:1 G4:2 E4:2 | B4:2 A4:2 G4:4', 64),
    parsePhrase('E5:2 G5:2 E5:2 C5:2 | D5:2 F#5:2 D5:2 B4:2 | C5:2 E5:1 D5:1 C5:2 B4:2 | A4:6 .:2', 96),
    // A' (16-23)
    parsePhrase('D4:1 G4:1 B4:2 A4:1 G4:1 D5:2 | C5:2 A4:2 F#4:4 | G4:1 A4:1 B4:2 D5:1 C5:1 B4:2 | G4:2 E4:2 C4:4', 128),
    parsePhrase('D4:1 G4:1 B4:2 D5:2 G5:2 | E5:2 B4:2 G4:4 | A4:2 C5:1 B4:1 A4:2 G4:2 | F#4:4 D4:4', 160),
    // C (24-27)
    parsePhrase('B4:2 G4:1 E4:1 B4:2 G4:2 | C5:2 G4:1 E4:1 C5:2 G4:2 | E5:2 C5:1 A4:1 E5:2 C5:2 | D5:2 C5:2 A4:4', 192),
    // A'' (28-35)
    parsePhrase('D4:1 G4:1 B4:2 A4:1 G4:1 B4:2 | A4:2 F#4:2 D4:4 | E4:1 G4:1 B4:2 D5:1 C5:1 B4:2 | G4:2 E4:2 C4:4', 224),
    parsePhrase('C5:2 B4:2 A4:2 G4:2 | F#4:2 G4:2 A4:2 B4:2 | C5:2 E5:2 D5:2 C5:2 | A4:4 F#4:4', 256),
  );

  return {
    id: 'wander',
    name: 'Spin & Stroll',
    mood: 'Curious, strolling marimba and pizzicato',
    bpm: 112,
    stepsPerBeat: 2,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.72,
    swing: 0.08,
    reverb: 0.28,
    delay: { time: 0.268, feedback: 0.18, wet: 0.10 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Marimba melody (front-and-center woody lead!)
      const mel = marimbaMel.get(s);
      if (mel) {
        for (const e of mel) {
          const v = velVar(0.30 * e.vel, 0.07, rng);
          inst.marimba(t + jitter(0.004, rng), e.hz, e.dur * sd, v, { pan: -0.14 });
          if (bar >= 16 && bar < 24 && e.dur >= 4 && rng() < 0.6) {
            inst.marimba(t + sd * 1.0, e.hz * 2, sd * 1.2, v * 0.42, { pan: 0.18 });
          }
        }
      }

      // Playful pizzicato accompaniment (strolling offbeats & plucked chord hops)
      if (pos === 2 || pos === 6) {
        const n1 = ch.n[pos === 2 ? 0 : 1];
        const n2 = ch.n[pos === 2 ? 2 : 0];
        inst.pizzicato(t + jitter(0.005, rng), hz(n1), sd * 1.3, velVar(0.15, 0.08, rng), { pan: 0.24 });
        inst.pizzicato(t + 0.012, hz(n2), sd * 1.2, velVar(0.12, 0.08, rng), { pan: -0.22, priority: 0 });
      } else if (pos === 5 && (bar % 2 === 1)) {
        inst.pizzicato(t, hz(ch.n[2]), sd * 0.9, 0.11, { pan: 0.28, priority: 0 });
      }

      // Strolling upright bass
      if (pos === 0) inst.bass(t, hz(ch.r), sd * 2.2, velVar(0.23, 0.05, rng), 'upright');
      else if (pos === 4) inst.bass(t, hz(ch.w), sd * 2.0, velVar(0.19, 0.06, rng), 'upright');
      else if (pos === 6 && bar % 2 === 1 && rng() < 0.7) {
        inst.bass(t, hz(ch.r) * 1.5, sd * 1.2, 0.15, 'upright');
      }

      // Hand-drum bongo, woodblock, & shaker stroll
      if (pos === 0) inst.perc(t, 'bongo', velVar(0.20, 0.07, rng), { freq: 165, pan: -0.15 });
      if (pos === 3) inst.perc(t, 'bongo', velVar(0.14, 0.08, rng), { freq: 240, pan: 0.18 });
      if (pos === 4) inst.perc(t, 'bongo', velVar(0.17, 0.07, rng), { freq: 195, pan: -0.10 });
      if (pos === 6 && rng() < 0.75) inst.perc(t, 'wood', velVar(0.11, 0.10, rng), { freq: 860, pan: 0.22 });
      if (pos % 2 === 1) inst.perc(t, 'shaker', velVar(0.09, 0.12, rng), { pan: pos === 1 || pos === 5 ? 0.2 : -0.2 });
    },
  };
}

// ============================================================================
// 3. WONDER — Science & discovery sparkle waltz (D Major/Lydian, 96 BPM, 3/4, 40 bars, ~75.0 s)
// ============================================================================
function buildWonder() {
  const spb = 6; // 8ths per 3/4 bar
  const Dmaj = { r: 'D2', n: chord('D3', 'F#3', 'A3', 'C#4') };
  const Emaj = { r: 'E2', n: chord('E3', 'G#3', 'B3', 'D4') }; // warm Lydian sparkle!
  const Gmaj = { r: 'G2', n: chord('D3', 'F#3', 'G3', 'B3') };
  const A9   = { r: 'A2', n: chord('E3', 'G3', 'B3', 'C#4') };
  const Bm7  = { r: 'B2', n: chord('D3', 'F#3', 'A3', 'B3') };
  const Fsm7 = { r: 'F#2', n: chord('C#3', 'E3', 'F#3', 'A3') };
  const Em7  = { r: 'E2', n: chord('D3', 'E3', 'G3', 'B3') };

  const bars = [
    // A (0-7): curious sparkling kalimba waltz
    Dmaj, Emaj, Gmaj, A9,
    Dmaj, Bm7, Em7, A9,
    // B (8-15): starry curiosity
    Gmaj, Fsm7, Em7, Dmaj,
    Gmaj, Fsm7, Em7, A9,
    // A' (16-23): soft flute-woodwind joins!
    Dmaj, Emaj, Gmaj, A9,
    Dmaj, Bm7, Em7, A9,
    // C (24-31): Blanket Fort motif quoted softly in D major!
    Dmaj, Bm7, Gmaj, A9,
    Dmaj, Fsm7, Em7, A9,
    // A'' (32-39): sparkling homecoming
    Dmaj, Emaj, Gmaj, A9,
    Bm7, Gmaj, Em7, A9,
  ];

  const kalimbaMel = indexEvents(
    // A (0-7 = steps 0..47)
    parsePhrase('A4:2 F#4:1 D5:2 A4:1 | G#4:2 B4:1 E5:3 | D5:2 B4:1 G4:2 B4:1 | A4:4 .:2', 0),
    parsePhrase('F#4:2 A4:1 D5:2 E5:1 | F#5:2 D5:1 B4:3 | G4:2 A4:1 B4:2 D5:1 | C#5:4 .:2', 24),
    // B (8-15 = steps 48..95)
    parsePhrase('B4:2 D5:1 G5:2 F#5:1 | E5:2 C#5:1 A4:3 | G4:2 B4:1 E5:2 D5:1 | F#4:4 A4:2', 48),
    parsePhrase('B4:2 D5:1 F#5:2 E5:1 | C#5:2 A4:1 F#4:3 | G4:2 B4:1 D5:2 C#5:1 | E5:4 .:2', 72),
    // A' (16-23 = steps 96..143)
    parsePhrase('A4:2 F#4:1 D5:2 A4:1 | G#4:2 B4:1 E5:3 | D5:2 B4:1 G4:2 B4:1 | C#5:4 .:2', 96),
    parsePhrase('F#4:2 A4:1 D5:2 F#5:1 | D5:2 B4:1 F#4:3 | G4:2 B4:1 D5:2 E5:1 | C#5:4 .:2', 120),
    // C (24-31 = steps 144..191): Fort Motif in D! (D - F# - E - A | B - A - F#)
    parsePhrase('D5:2 F#5:1 E5:2 A5:1 | B5:2 A5:1 F#5:3 | E5:2 G5:1 F#5:2 E5:1 | C#5:4 .:2', 144),
    parsePhrase('D5:2 F#5:1 E5:2 A5:1 | C#6:2 B5:1 A5:3 | G5:2 F#5:1 E5:2 D5:1 | E5:4 .:2', 168),
    // A'' (32-39 = steps 192..239)
    parsePhrase('A4:2 F#4:1 D5:2 A4:1 | G#4:2 B4:1 E5:3 | D5:2 B4:1 G4:2 B4:1 | A4:4 C#5:2', 192),
    parsePhrase('D5:2 F#5:1 D5:2 B4:1 | G4:2 B4:1 D5:3 | E5:2 D5:1 C#5:2 B4:1 | A4:4 .:2', 216),
  );

  const windMel = indexEvents(
    // Warm woodwind countermelody during A' & C
    parsePhrase('F#5:4 .:2 | E5:4 .:2 | D5:3 B4:3 | A4:4 .:2', 96),
    parsePhrase('D5:4 .:2 | F#5:4 .:2 | E5:3 D5:3 | E5:4 .:2', 120),
    parsePhrase('.:6 | D5:3 F#5:3 | B4:4 .:2 | A4:4 .:2', 144),
    parsePhrase('.:6 | A5:3 F#5:3 | G5:3 E5:3 | E5:4 .:2', 168),
  );

  return {
    id: 'wonder',
    name: 'Sparkle Lab',
    mood: 'Gently sparkling, thoughtful discovery waltz',
    bpm: 96,
    stepsPerBeat: 2,
    beatsPerBar: 3,
    totalBars: bars.length,
    loop: true,
    gain: 0.54,
    swing: 0,
    reverb: 0.46,
    delay: { time: 0.3125, feedback: 0.25, wet: 0.16 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Sparkling kalimba lead
      const mel = kalimbaMel.get(s);
      if (mel) {
        for (const e of mel) {
          inst.kalimba(t + jitter(0.004, rng), e.hz, e.dur * sd * 1.2, velVar(0.27 * e.vel, 0.06, rng), { pan: -0.10 });
          if (bar >= 24 && bar < 32 && e.dur >= 2) {
            inst.celesta(t + 0.008, e.hz, e.dur * sd * 1.4, 0.13, { pan: 0.16, delay: 0.16 });
          }
        }
      }

      // Soft woodwind countermelody
      const w = windMel.get(s);
      if (w) {
        for (const e of w) {
          inst.woodwind(t, e.hz, e.dur * sd * 1.05, velVar(0.15, 0.06, rng), { pan: 0.22 });
        }
      }

      // Warm Rhodes waltz chords on beats 2 & 3 (pos 2, 4) — lightly arpeggiated for organic feel
      if (pos === 2 || pos === 4) {
        const sub = pos === 2 ? ch.n.slice(0, 3) : [ch.n[1], ch.n[3]];
        sub.forEach((n, i) => {
          inst.rhodes(t + i * 0.016, hz(n), sd * 2.1, velVar(pos === 2 ? 0.095 : 0.075, 0.06, rng), { pan: -0.2 + i * 0.2, priority: 0 });
        });
      }

      // Gentle bass on beat 1
      if (pos === 0) {
        inst.bass(t, hz(ch.r), sd * 5.0, velVar(0.21, 0.05, rng), 'felt');
      }

      // Tiny sparkling chime & soft brush waltz pulse
      if (pos === 0 && bar % 4 === 0 && rng() < 0.85) {
        inst.perc(t, 'chime', 0.10, { freq: 2349.3, pan: 0.28 }); // D6 shimmer
      }
      if (pos === 2 || pos === 4) {
        inst.perc(t, 'shaker', velVar(0.075, 0.10, rng), { pan: pos === 2 ? -0.16 : 0.16 });
      }
    },
  };
}

// ============================================================================
// 8. SPACE — Slow floating night sky & planets (E Lydian, 68 BPM, 4/4, 24 bars, ~84.7 s)
// ============================================================================
function buildSpace() {
  const spb = 8;
  const Emaj9  = { r: 'E1', n: chord('E3', 'G#3', 'B3', 'D#4', 'F#4') };
  const Fs_E   = { r: 'E1', n: chord('F#3', 'A#3', 'C#4', 'E4') };
  const Csm9   = { r: 'C#2', n: chord('E3', 'G#3', 'B3', 'D#4') };
  const Badd9  = { r: 'B1', n: chord('F#3', 'B3', 'C#4', 'D#4') };
  const Amaj11 = { r: 'A1', n: chord('E3', 'G#3', 'A3', 'C#4', 'D#4') };
  const Gsm7   = { r: 'G#1', n: chord('F#3', 'G#3', 'B3', 'D#4') };
  const Fsm9   = { r: 'F#1', n: chord('E3', 'F#3', 'A3', 'C#4') };
  const Bsus4  = { r: 'B1', n: chord('E3', 'F#3', 'B3', 'C#4') };

  const bars = [
    // A (0-7): floating open cosmos
    Emaj9, Emaj9, Fs_E, Fs_E,
    Csm9, Csm9, Badd9, Badd9,
    // B (8-15): glowing rings of Saturn
    Amaj11, Amaj11, Gsm7, Gsm7,
    Fsm9, Fsm9, Bsus4, Badd9,
    // C (16-19): distant Fort motif echo among the stars
    Emaj9, Csm9, Amaj11, Bsus4,
    // A' (20-23): serene wide drift back home
    Emaj9, Fs_E, Csm9, Badd9,
  ];

  // Distant shimmering space bell melody
  const bellMel = indexEvents(
    // A (0-7)
    parsePhrase('B4:4 .:4 | D#5:4 F#5:4 | A#5:4 F#5:4 | .:8', 0),
    parsePhrase('G#5:4 E5:4 | .:4 B4:4 | F#5:6 D#5:2 | .:8', 32),
    // B (8-15)
    parsePhrase('E5:3 G#5:1 C#6:4 | B5:4 .:4 | D#5:4 F#5:4 | B5:6 .:2', 64),
    parsePhrase('A5:4 E5:4 | C#5:4 .:4 | F#5:4 E5:4 | D#5:6 .:2', 96),
    // C (16-19): subtle floating Fort motif in E (E - G# - F# - B | C# - B - G#)
    parsePhrase('E5:3 G#5:1 F#5:2 B5:2 | C#6:2 B5:2 G#5:4 | A5:4 G#5:4 | F#5:6 .:2', 128),
    // A' (20-23)
    parsePhrase('B5:4 G#5:4 | A#5:4 F#5:4 | E5:4 B4:4 | D#5:6 .:2', 160),
  );

  const arpNotes = ['B4', 'D#5', 'E5', 'F#5', 'G#5', 'A#5', 'B5'];

  return {
    id: 'space',
    name: 'Star Drift',
    mood: 'Slow, floating cosmic pads and distant bells',
    bpm: 68,
    stepsPerBeat: 2,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.41,
    swing: 0,
    reverb: 0.72,
    delay: { time: 0.441, feedback: 0.36, wet: 0.28 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Wide floating pads: re-triggered smoothly every 2 bars (or every bar in C/A')
      const padTrigger = (bar < 16 && bar % 2 === 0 && pos === 0) || (bar >= 16 && pos === 0);
      if (padTrigger) {
        const dur = bar < 16 ? sd * 15.5 : sd * 8.2;
        const notes = ch.n.slice(0, 4);
        notes.forEach((n, i) => {
          inst.pad(t + i * 0.06, hz(n), dur, 0.10, {
            cutoff: bar >= 8 && bar < 16 ? 1280 : 960,
            atk: 1.0,
            rel: 1.8,
            detune: 7,
            pan: -0.55 + (i / (notes.length - 1)) * 1.1,
            wet: 0.74,
            delay: 0.18,
          });
        });
      }

      // Deep smooth cosmic sub-bass
      if (padTrigger) {
        const dur = bar < 16 ? sd * 14.5 : sd * 7.5;
        inst.bass(t, hz(ch.r) * 2, dur, 0.18, 'sub'); // octave 2 for speaker clarity
      }

      // Distant shimmering FM space bells
      const bm = bellMel.get(s);
      if (bm) {
        for (const e of bm) {
          inst.spaceBell(t + jitter(0.008, rng), e.hz, e.dur * sd * 1.4, velVar(0.20 * e.vel, 0.08, rng), {
            pan: (rng() - 0.5) * 0.7,
            ratio: bar >= 8 && bar < 16 ? 2.414 : 3.0,
          });
        }
      }

      // Gentle random stardust glints (sparse, magical, never cluttered)
      if ((pos === 2 || pos === 6) && rng() < 0.34) {
        const star = arpNotes[Math.floor(rng() * arpNotes.length)];
        inst.celesta(t + jitter(0.015, rng), hz(star) * (rng() < 0.35 ? 2 : 1), 1.4, velVar(0.075, 0.18, rng), {
          pan: (rng() - 0.5) * 0.9,
          wet: 0.78,
          delay: 0.35,
          priority: 0,
        });
      }
    },
  };
}

// ============================================================================
// 9. DEEP — Underwater submarine ocean (D Dorian, 76 BPM, 4/4, 24 bars, ~75.8 s)
// ============================================================================
function buildDeep() {
  const spb = 8;
  const Dm9   = { r: 'D2', n: chord('D3', 'F3', 'A3', 'C4', 'E4') };
  const G13   = { r: 'G2', n: chord('D3', 'F3', 'B3', 'E4') };
  const Bbmaj = { r: 'Bb2', n: chord('D3', 'F3', 'A3', 'C4') };
  const Am7   = { r: 'A2', n: chord('E3', 'G3', 'A3', 'C4') };
  const Gm9   = { r: 'G2', n: chord('D3', 'F3', 'A3', 'Bb3') };
  const Fmaj  = { r: 'F2', n: chord('C3', 'E3', 'F3', 'A3') };
  const Em7   = { r: 'E2', n: chord('D3', 'E3', 'G3', 'B3') };
  const Asus4 = { r: 'A2', n: chord('D3', 'E3', 'G3', 'A3') };

  const bars = [
    // A (0-7): descending into sunlight-dappled blue
    Dm9, Dm9, G13, G13,
    Bbmaj, Am7, Dm9, Asus4,
    // B (8-15): kelp forest & whale song
    Gm9, Gm9, Fmaj, Fmaj,
    Em7, Am7, Dm9, G13,
    // C (16-19): glowing bioluminescent trench
    Bbmaj, Gm9, Am7, Dm9,
    // A' (20-23): peaceful submarine drift
    Dm9, G13, Am7, Dm9,
  ];

  // In-key sonar pings (D Dorian: D5, A5, E5, F5, C5)
  const sonarMap = indexEvents(
    parsePhrase('D5:4 .:4 | .:4 A5:4 | E5:4 .:4 | .:8', 0),
    parsePhrase('F5:4 .:4 | E5:4 .:4 | D5:4 .:4 | .:4 A4:4', 32),
    parsePhrase('D5:4 .:4 | .:4 G5:4 | C5:4 .:4 | .:4 F5:4', 64),
    parsePhrase('E5:4 .:4 | A5:4 .:4 | D5:4 .:4 | .:8', 96),
    parsePhrase('F5:2 .:2 A5:4 | G5:4 .:4 | E5:4 .:4 | D5:4 .:4', 128),
    parsePhrase('D5:4 .:4 | B4:4 .:4 | A4:4 .:4 | D5:4 .:4', 160),
  );

  // Slow singing whale-like vocal glides: { step, f1, f2, f3?, dur, pan }
  const whales = new Map([
    [10,  { f1: 'F3', f2: 'A3', f3: 'G3', dur: 3.0, pan: -0.35 }],
    [36,  { f1: 'C4', f2: 'A3', f3: 'F3', dur: 3.2, pan: 0.40 }],
    [68,  { f1: 'G3', f2: 'Bb3', f3: 'A3', dur: 3.4, pan: -0.42 }],
    [88,  { f1: 'A3', f2: 'E3', f3: 'D3', dur: 3.1, pan: 0.32 }],
    [114, { f1: 'D3', f2: 'A3', f3: 'G3', dur: 3.4, pan: -0.25 }],
    [138, { f1: 'F3', f2: 'C4', f3: 'A3', dur: 3.3, pan: 0.38 }],
    [172, { f1: 'A3', f2: 'G3', f3: 'D3', dur: 3.2, pan: -0.30 }],
  ]);

  const bubbleScale = ['D4', 'F4', 'G4', 'A4', 'C5', 'D5'];

  return {
    id: 'deep',
    name: 'Submarine Blue',
    mood: 'Submerged ocean pads, sonar pings, bubbles and whale glides',
    bpm: 76,
    stepsPerBeat: 2,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.44,
    swing: 0,
    reverb: 0.76,
    delay: { time: 0.395, feedback: 0.38, wet: 0.30 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Submerged low-passed pads
      if (pos === 0) {
        const notes = ch.n.slice(0, 3);
        notes.forEach((n, i) => {
          inst.pad(t + i * 0.05, hz(n), sd * 8.2, 0.11, {
            cutoff: 640, // deeply underwater!
            atk: 0.85,
            rel: 1.5,
            detune: 8,
            pan: -0.45 + i * 0.45,
            wet: 0.78,
          });
        });
      }

      // Deep undulating bass pulse
      if (pos === 0) inst.bass(t, hz(ch.r), sd * 4.4, 0.22, 'sub');
      else if (pos === 5 && bar % 2 === 0) inst.bass(t, hz(ch.r) * 1.5, sd * 2.4, 0.14, 'sub');

      // In-key sonar pings
      const sn = sonarMap.get(s);
      if (sn) {
        for (const e of sn) {
          inst.sonar(t, e.hz, e.dur * sd * 1.3, velVar(0.18, 0.08, rng), { pan: (bar % 2 ? 0.32 : -0.32) });
        }
      }

      // Slow whale-like glides
      const wh = whales.get(s);
      if (wh) {
        inst.whale(t, hz(wh.f1), hz(wh.f2), wh.dur, velVar(0.23, 0.08, rng), {
          f3: wh.f3 ? hz(wh.f3) : undefined,
          pan: wh.pan,
        });
      }

      // Playful rising underwater bubbles (gentle bursts)
      if ((pos === 3 || pos === 6 || pos === 7) && rng() < 0.28) {
        const bNote = bubbleScale[Math.floor(rng() * bubbleScale.length)];
        const count = rng() < 0.45 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          inst.bubble(t + i * 0.11 + jitter(0.01, rng), hz(bNote) * (0.85 + i * 0.22), velVar(0.13, 0.15, rng), {
            len: 0.09 + rng() * 0.06,
            rise: 1.85 + rng() * 0.45,
            pan: (rng() - 0.5) * 0.8,
          });
        }
      }

      // Gentle harp-like water droplet plucks in B & C
      if (bar >= 8 && bar < 20 && (pos === 2 || pos === 6)) {
        const n = ch.n[(pos === 2 ? 2 : 3) % ch.n.length];
        inst.harp(t, hz(n) * 2, sd * 2.5, 0.085, { wet: 0.65, pan: pos === 2 ? -0.3 : 0.3, priority: 0 });
      }
    },
  };
}

// ============================================================================
// 10. DINO — Stompy prehistoric fun with funny bassoon (G Minor/Dorian, 106 BPM, 4/4, 32 bars, ~72.5 s)
// ============================================================================
function buildDino() {
  const spb = 8;
  const Gm   = { r: 'G1', n: chord('G2', 'Bb2', 'D3') };
  const Cm   = { r: 'C2', n: chord('G2', 'C3', 'Eb3') };
  const D7   = { r: 'D2', n: chord('F#2', 'A2', 'C3', 'D3') };
  const Eb   = { r: 'Eb2', n: chord('G2', 'Bb2', 'Eb3') };
  const F    = { r: 'F1', n: chord('F2', 'A2', 'C3') };
  const C9   = { r: 'C2', n: chord('G2', 'Bb2', 'C3', 'E3') };

  const bars = [
    // A (0-7): heavy-footed comical T-Rex stomp!
    Gm, Gm, Cm, Gm,
    Eb, D7, Gm, D7,
    // B (8-15): sneaky velociraptor tiptoe
    Eb, Cm, D7, Gm,
    Eb, F, C9, D7,
    // A' (16-23): goofy lumbering reprise
    Gm, Gm, Cm, Gm,
    Eb, D7, Gm, Gm,
    // C (24-27): fossil bone-rattle breakdown!
    Cm, Gm, Eb, D7,
    // A'' (28-31): big funny stomp home
    Gm, Cm, D7, Gm,
  ];

  // Funny quirky bassoon-like melody (low-mid register G2..G4!)
  const bassoonMel = indexEvents(
    // A (0-7)
    parsePhrase('G3:2 .:1 Bb3:1 C4:2 Bb3:2 | G3:1 .:1 D3:2 G3:2 .:2 | C4:2 .:1 Eb4:1 D4:2 C4:2 | Bb3:2 G3:2 D3:4', 0),
    parsePhrase('Eb3:2 G3:2 Bb3:2 G3:2 | A3:2 F#3:2 D3:2 F#3:2 | G3:1 A3:1 Bb3:1 C4:1 D4:2 G3:2 | D4:2 .:2 A3:2 D3:2', 32),
    // B (8-15): sneaky tiptoe leaps!
    parsePhrase('G3:1 .:1 Bb3:1 .:1 Eb4:2 Bb3:2 | G3:1 .:1 C4:1 .:1 Eb4:2 C4:2 | D4:1 C4:1 A3:1 F#3:1 D3:2 A3:2 | Bb3:2 G3:2 D3:4', 64),
    parsePhrase('Eb4:2 D4:1 C4:1 Bb3:2 G3:2 | F3:2 A3:2 C4:2 A3:2 | G3:2 Bb3:2 C4:2 E4:2 | D4:2 C4:1 A3:1 F#3:4', 96),
    // A' (16-23): extra cheeky hops
    parsePhrase('G3:2 Bb3:1 D4:1 G4:2 D4:2 | C4:1 Bb3:1 A3:1 G3:1 D3:4 | C4:2 Eb4:1 G4:1 F4:2 Eb4:2 | D4:2 Bb3:2 G3:4', 128),
    parsePhrase('Eb4:2 Bb3:2 G3:2 Eb3:2 | D3:2 F#3:2 A3:2 C4:2 | Bb3:2 G3:2 D3:2 G3:2 | G3:4 .:4', 160),
    // C (24-27): sparse bone chatter + funny bassoon interjections
    parsePhrase('.:4 C4:1 Eb4:1 G4:2 | .:4 D4:1 Bb3:1 G3:2 | .:4 Eb4:1 D4:1 Bb3:2 | A3:2 F#3:2 D3:4', 192),
    // A'' (28-31)
    parsePhrase('G3:2 .:1 Bb3:1 C4:2 D4:2 | Eb4:2 C4:2 G3:4 | D4:2 C4:1 A3:1 F#3:2 A3:2 | G3:4 D3:2 G3:2', 224),
  );

  // Fossil bone marimba/xylophone chatter in B & C
  const bones = indexEvents(
    parsePhrase('G5:1 .:1 Bb5:1 .:1 .:4 | .:8 | F#5:1 .:1 A5:1 .:1 .:4 | .:8', 64),
    parsePhrase('C5:1 Eb5:1 G5:2 .:4 | G5:1 D5:1 Bb4:2 .:4 | Eb5:1 G5:1 Bb5:2 .:4 | D5:1 C5:1 A4:1 F#4:1 .:4', 192),
  );

  return {
    id: 'dino',
    name: 'Fossil Stomp',
    mood: 'Stompy low toms and funny bassoon lead',
    bpm: 106,
    stepsPerBeat: 2,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.60,
    swing: 0.09,
    reverb: 0.28,
    delay: { time: 0.283, feedback: 0.14, wet: 0.06 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;
      const isTiptoe = bar >= 8 && bar < 16;

      // Funny bassoon lead (with occasional comical grace-note scoop!)
      const mel = bassoonMel.get(s);
      if (mel) {
        for (const e of mel) {
          const grace = (e.dur >= 2 && rng() < 0.35) ? e.hz * 0.89 : undefined;
          inst.bassoon(t + jitter(0.005, rng), e.hz, e.dur * sd * (isTiptoe ? 0.62 : 0.86), velVar(0.28 * e.vel, 0.07, rng), {
            grace,
            pan: -0.08,
          });
        }
      }

      // Bone xylophone chatter
      const bn = bones.get(s);
      if (bn) {
        for (const e of bn) {
          inst.marimba(t, e.hz, sd * 0.7, velVar(0.18, 0.10, rng), { pan: 0.26 });
        }
      }

      // Stompy low dinosaur bass (octave 2 for tablet clarity)
      if (pos === 0) {
        inst.bass(t, hz(ch.r) * 2, sd * (isTiptoe ? 1.4 : 2.6), velVar(0.23, 0.05, rng), 'dino');
      } else if (pos === 4) {
        inst.bass(t, hz(ch.r) * 2 * (bar % 2 ? 1.5 : 1.0), sd * (isTiptoe ? 1.4 : 2.2), velVar(0.19, 0.06, rng), 'dino');
      }

      // Pizzicato chord punch on beat 2 & 4
      if (pos === 2 || pos === 6) {
        ch.n.forEach((n, i) => {
          inst.pizzicato(t, hz(n) * 2, sd * 0.9, 0.10, { pan: -0.2 + i * 0.2, priority: 0 });
        });
      }

      // Big stompy low toms & dino kick!
      if (!isTiptoe) {
        if (pos === 0) {
          inst.perc(t, 'kickDino', velVar(0.22, 0.06, rng));
          inst.perc(t, 'tom', velVar(0.21, 0.06, rng), { freq: 86, pan: -0.24 });
        }
        if (pos === 3 && rng() < 0.7) {
          inst.perc(t, 'tom', 0.16, { freq: 118, pan: 0.24 });
        }
        if (pos === 4) {
          inst.perc(t, 'tom', velVar(0.25, 0.06, rng), { freq: 98, pan: 0.18 });
        }
        if (pos === 6) {
          inst.perc(t, 'wood', velVar(0.14, 0.09, rng), { freq: 760, pan: -0.28 });
        }
        // Big tribal tom fill every 8 bars
        if (bar % 8 === 7 && pos >= 4) {
          inst.perc(t, 'tom', 0.20, { freq: 145 - (pos - 4) * 16, pan: (pos % 2 ? 0.28 : -0.28) });
        }
      } else {
        // Sneaky tiptoe bone clicks + quiet tom
        if (pos === 0 || pos === 4) inst.perc(t, 'tom', 0.14, { freq: 112, pan: pos === 0 ? -0.2 : 0.2 });
        if (pos === 2 || pos === 6) inst.perc(t, 'wood', 0.12, { freq: pos === 2 ? 980 : 780, pan: 0.22 });
        if (pos === 7 && rng() < 0.6) inst.perc(t, 'wood', 0.09, { freq: 1140, pan: -0.22 });
      }
    },
  };
}

export const EXPLORE_SONGS = [buildWander(), buildWonder(), buildSpace(), buildDeep(), buildDino()];
