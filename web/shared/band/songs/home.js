// Home & Family wing songs: fort, party, goodnight, together.
import { hz, parsePhrase, indexEvents, chord, jitter, velVar } from './helpers.js';

// ============================================================================
// 1. FORT — Warm magical home theme (F Major, 102 BPM, 4/4, 32 bars, ~75.3 s)
// Signature Motif: F4:3 A4:1 G4:2 C5:2 | D5:2 C5:1 A4:5  (1 - 3 - 2 - 5 | 6 - 5 - 3)
// ============================================================================
function buildFort() {
  const spb = 8; // 8th notes per 4/4 bar
  const Fmaj7 = { r: 'F2', n: chord('F3', 'A3', 'C4', 'E4') };
  const Dm7   = { r: 'D2', n: chord('D3', 'F3', 'A3', 'C4') };
  const Bbmaj = { r: 'Bb2', n: chord('D3', 'F3', 'A3', 'Bb3') };
  const C9    = { r: 'C2', n: chord('E3', 'G3', 'Bb3', 'D4') };
  const Am7   = { r: 'A2', n: chord('E3', 'G3', 'A3', 'C4') };
  const Gm7   = { r: 'G2', n: chord('D3', 'F3', 'G3', 'Bb3') };
  const F6    = { r: 'F2', n: chord('F3', 'A3', 'C4', 'D4') };
  const G7    = { r: 'G2', n: chord('F3', 'G3', 'B3', 'D4') };

  const bars = [
    // A (0-7): warm introduction of the Blanket Fort motif
    Fmaj7, Dm7, Bbmaj, C9,
    Fmaj7, Am7, Gm7, F6,
    // A' (8-15): fuller celesta shimmer + playful lift
    Fmaj7, Dm7, Bbmaj, C9,
    Fmaj7, Am7, Gm7, C9,
    // B (16-23): glowing cosy bridge with warm C9 turnaround home
    Bbmaj, Am7, Gm7, Fmaj7,
    Bbmaj, Am7, Gm7, C9,
    // A'' (24-31): warm homecoming reprise with smooth turnaround
    Fmaj7, Dm7, Bbmaj, C9,
    Fmaj7, Am7, Gm7, C9,
  ];

  // 32 bars * 8 = 256 steps
  const lead = indexEvents(
    // A (bars 0-7)
    parsePhrase('F4:3 A4:1 G4:2 C5:2 | D5:2 C5:1 A4:5 | G4:3 Bb4:1 A4:2 G4:2 | F4:2 G4:2 A4:4', 0),
    parsePhrase('F4:3 A4:1 G4:2 C5:2 | E5:2 D5:1 C5:3 A4:2 | Bb4:2 A4:1 G4:2 F4:1 D4:2 | F4:6 .:2', 32),
    // A' (bars 8-15)
    parsePhrase('F4:3 A4:1 G4:2 C5:2 | D5:2 C5:1 A4:3 C5:2 | Bb4:2 A4:1 G4:1 A4:2 Bb4:2 | A4:2 G4:2 C5:4', 64),
    parsePhrase('F4:3 A4:1 G4:2 C5:2 | F5:2 E5:1 D5:2 C5:1 A4:2 | Bb4:2 A4:1 G4:2 F4:1 G4:2 | A4:4 G4:4', 96),
    // B (bars 16-23)
    parsePhrase('D5:3 C5:1 Bb4:2 A4:2 | C5:2 A4:2 E4:4 | G4:3 A4:1 Bb4:2 C5:2 | A4:2 G4:2 F4:2 A4:2', 128),
    parsePhrase('D5:3 F5:1 E5:2 D5:2 | C5:2 A4:2 E4:4 | G4:2 A4:2 Bb4:2 D5:2 | C5:4 G4:2 E4:2', 160),
    // A'' (bars 24-31)
    parsePhrase('F4:3 A4:1 G4:2 C5:2 | D5:2 C5:1 A4:5 | G4:3 Bb4:1 A4:2 G4:2 | F4:2 G4:2 A4:2 C5:2', 192),
    parsePhrase('F4:3 A4:1 G4:2 C5:2 | E5:2 D5:1 C5:3 A4:2 | Bb4:2 A4:1 G4:2 F4:1 D4:2 | F4:4 G4:2 E4:2', 224),
  );

  // Delicate celesta sparkle answers
  const sparkle = indexEvents(
    parsePhrase('.:8 | .:4 C6:2 A5:2 | .:8 | .:4 G5:2 E5:2', 64),
    parsePhrase('.:8 | .:4 A5:2 E5:2 | .:8 | .:4 C6:2 G5:2', 96),
    parsePhrase('.:4 F5:2 D5:2 | .:4 E5:2 C5:2 | .:4 D5:2 Bb5:2 | .:4 C6:2 A5:2', 128),
    parsePhrase('.:4 F5:2 D5:2 | .:4 E5:2 C5:2 | .:4 A5:2 F5:2 | .:4 D5:2 G5:2', 160),
    parsePhrase('.:8 | .:4 F5:2 C6:2 | .:8 | .:4 C6:2 A5:2', 192),
    parsePhrase('.:8 | .:4 E5:2 A5:2 | .:8 | .:4 C5:2 G5:2', 224),
  );

  const arpOrder = [0, 1, 2, 3, 2, 1, 3, 2];

  return {
    id: 'fort',
    name: 'Blanket Fort',
    mood: 'Warm, magical, cosy home theme',
    bpm: 102,
    stepsPerBeat: 2,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.56,
    swing: 0.06,
    reverb: 0.42,
    delay: { time: 0.294, feedback: 0.24, wet: 0.16 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;
      const sec = bar < 8 ? 0 : bar < 16 ? 1 : bar < 24 ? 2 : 3;

      // Melody: music box + soft celesta warmth in A', B, A''
      const mel = lead.get(s);
      if (mel) {
        for (const e of mel) {
          const v = velVar(0.29 * e.vel, 0.06, rng);
          const jt = t + jitter(0.004, rng);
          inst.musicBox(jt, e.hz, e.dur * sd, v, { pan: -0.10 });
          if (sec >= 1) {
            inst.celesta(jt + 0.005, e.hz * (sec === 2 ? 1 : 2), e.dur * sd, v * (sec === 2 ? 0.56 : 0.28), { pan: 0.14 });
          }
        }
      }

      // Celesta sparkle answers
      const sp = sparkle.get(s);
      if (sp && (sec >= 1 || state.loop > 0)) {
        for (const e of sp) {
          if (rng() < 0.88) {
            inst.celesta(t + jitter(0.005, rng), e.hz, e.dur * sd, velVar(0.13, 0.12, rng), { pan: 0.28, delay: 0.18 });
          }
        }
      }

      // Soft nylon pluck arpeggio
      const arpIdx = arpOrder[(pos + (state.loop % 2) * 2) % arpOrder.length];
      if (pos % 2 === 0 || (sec >= 1 && (pos === 3 || pos === 7))) {
        const noteM = ch.n[arpIdx % ch.n.length];
        const v = pos === 0 ? 0.135 : 0.095;
        inst.pluck(t + jitter(0.005, rng), hz(noteM), sd * 2.2, velVar(v, 0.08, rng), { pan: pos % 2 ? 0.22 : -0.22, priority: 0 });
      }

      // Warm felt bass (balanced under the music box!)
      if (pos === 0) {
        inst.bass(t, hz(ch.r), sd * 3.8, velVar(0.22, 0.05, rng), 'felt');
      } else if (pos === 4) {
        const fifth = hz(ch.r) * (bar % 2 === 1 ? 1.5 : 1.0);
        inst.bass(t, fifth, sd * 3.4, velVar(0.16, 0.06, rng), 'felt');
      }

      // Light cosy percussion
      if (sec >= 1) {
        if (pos === 0) inst.perc(t, 'kickSoft', velVar(0.16, 0.06, rng));
        if (pos === 5 && sec >= 2 && rng() < 0.7) inst.perc(t, 'kickSoft', 0.10);
        if (pos === 4) inst.perc(t, 'snareBrush', velVar(0.13, 0.08, rng));
      }
      if (pos === 2 || pos === 6) {
        inst.perc(t, 'shaker', velVar(sec === 0 ? 0.07 : 0.11, 0.12, rng), { pan: pos === 2 ? -0.2 : 0.2 });
      }
      if (bar % 4 === 3 && pos === 6 && rng() < 0.75) {
        inst.perc(t, 'wood', 0.09, { freq: 920, pan: -0.18 });
      }
    },
  };
}

// ============================================================================
// 14. PARTY — Short celebratory win jingle of the Fort motif (~6 s, non-looping)
// ============================================================================
function buildParty() {
  const spb = 16; // 16th notes per 4/4 bar at 124 BPM -> 3 bars = 5.81 s
  const motif = indexEvents(
    // Bar 0: F4 - A4 - G4 - C5 (the Fort motif!)
    parsePhrase('F4:6 A4:2 G4:4 C5:4', 0),
    // Bar 1: D5 - C5 - A4 - C5 - D5 - E5
    parsePhrase('D5:4 C5:2 A4:2 C5:4 D5:2 E5:2', 16),
    // Bar 2: triumphant F5 with smooth warm ring-out!
    parsePhrase('F5:14 .:2', 32),
  );

  const gliss = ['F4', 'A4', 'C5', 'E5', 'F5', 'A5', 'C6', 'F6'];
  const chords = {
    0:  chord('F3', 'A3', 'C4', 'E4'),
    8:  chord('E3', 'G3', 'C4', 'D4'),
    16: chord('F3', 'Bb3', 'D4', 'F4'),
    24: chord('G3', 'Bb3', 'C4', 'E4'),
    32: chord('F3', 'A3', 'C4', 'E4', 'G4'),
  };
  const bassNotes = { 0: 'F2', 8: 'C2', 16: 'Bb2', 24: 'C2', 28: 'C3', 32: 'F2' };

  return {
    id: 'party',
    name: 'Fort Fanfare',
    mood: 'Short joyful win jingle',
    bpm: 124,
    stepsPerBeat: 4,
    beatsPerBar: 4,
    totalBars: 3,
    loop: false,
    gain: 0.56,
    swing: 0,
    reverb: 0.44,
    delay: { time: 0.24, feedback: 0.20, wet: 0.14 },
    step(s, t, sd, inst) {
      // Main fanfare melody: warm horn + glockenspiel + celesta octave
      const m = motif.get(s);
      if (m) {
        for (const e of m) {
          const isFinal = s === 32;
          inst.horn(t, e.hz, e.dur * sd * (isFinal ? 1.05 : 0.95), isFinal ? 0.22 : 0.24, { pan: -0.08 });
          inst.glockenspiel(t, e.hz * 2, e.dur * sd * 1.45, 0.21, { pan: 0.12 });
          inst.celesta(t + 0.006, e.hz, e.dur * sd * 1.4, 0.17, { pan: 0 });
        }
      }

      // Sunny ukulele chord strums
      if (chords[s]) {
        chords[s].forEach((n, i) => {
          inst.ukulele(t + i * 0.014, hz(n), s === 32 ? 1.4 : 0.55, s === 32 ? 0.18 : 0.14, { pan: -0.25 + i * 0.12 });
        });
      }

      // Bass
      if (bassNotes[s]) {
        inst.bass(t, hz(bassNotes[s]), s === 32 ? 1.4 : 0.45, 0.30, 'tuba');
      }

      // Celebratory sparkle glissando on final chord!
      if (s === 33) {
        gliss.forEach((n, i) => {
          inst.celesta(t + i * 0.048, hz(n), 1.1, 0.14 + i * 0.01, { pan: -0.35 + i * 0.1, delay: 0.2 });
        });
      }

      // Percussion: joyful bounce + snare roll into victory hit
      if (s === 0 || s === 8 || s === 16 || s === 24 || s === 32) inst.perc(t, 'kick', 0.26);
      if (s === 4 || s === 12 || s === 20) inst.perc(t, 'clap', 0.20);
      if (s >= 26 && s <= 31) inst.perc(t, 'snareCrisp', 0.10 + (s - 26) * 0.028);
      if (s === 32) {
        inst.perc(t, 'clap', 0.24);
        inst.perc(t, 'chime', 0.22, { freq: 2793.8 }); // F6 sparkle
      }
      if (s === 36) inst.perc(t, 'chime', 0.16, { freq: 3520 }); // A6 sparkle
    },
  };
}

// ============================================================================
// 15. GOODNIGHT — Bedtime lullaby, gradually sparser (Eb Major, 62 BPM, 3/4, 28 bars, ~81.3 s)
// ============================================================================
function buildGoodnight() {
  const spb = 6; // 8th notes per 3/4 bar
  const Eb   = { r: 'Eb2', n: chord('Eb3', 'G3', 'Bb3') };
  const Cm7  = { r: 'C2',  n: chord('Eb3', 'G3', 'Bb3', 'C4') };
  const Ab   = { r: 'Ab2', n: chord('Eb3', 'Ab3', 'C4') };
  const Bb7  = { r: 'Bb2', n: chord('D3', 'F3', 'Ab3', 'Bb3') };
  const Gm7  = { r: 'G2',  n: chord('D3', 'F3', 'G3', 'Bb3') };
  const Fm7  = { r: 'F2',  n: chord('C3', 'Eb3', 'F3', 'Ab3') };

  const bars = [
    // A (0-7): gentle cradling lullaby
    Eb, Cm7, Ab, Bb7,
    Eb, Gm7, Fm7, Eb,
    // B (8-15): warm dreamy drift
    Ab, Eb, Fm7, Bb7,
    Ab, Gm7, Fm7, Eb,
    // C (16-21): tender slow Blanket Fort motif quote in Eb!
    Eb, Cm7, Ab, Bb7,
    Fm7, Eb,
    // D (22-27): gradually sparser starlight wind-down
    Ab, Eb, Fm7, Eb,
    Eb, Eb,
  ];

  const lead = indexEvents(
    // A (bars 0-7 = steps 0..47)
    parsePhrase('G4:3 Bb4:1 G4:2 | Eb4:4 G4:2 | C5:3 Bb4:1 Ab4:2 | F4:4 .:2', 0),
    parsePhrase('G4:3 Bb4:1 C5:2 | Bb4:4 G4:2 | Ab4:2 G4:2 F4:2 | Eb4:6', 24),
    // B (bars 8-15 = steps 48..95)
    parsePhrase('C5:3 Eb5:1 C5:2 | Bb4:4 G4:2 | Ab4:3 C5:1 Bb4:2 | F4:4 G4:2', 48),
    parsePhrase('C5:3 Bb4:1 Ab4:2 | Bb4:4 G4:2 | F4:2 G4:2 Ab4:2 | G4:4 .:2', 72),
    // C (bars 16-21 = steps 96..131): Blanket Fort motif in Eb (Eb - G - F - Bb | C - Bb - G)
    parsePhrase('Eb5:3 G5:1 F5:2 | Bb5:2 C6:1 Bb5:1 G5:2 | F5:3 Ab5:1 G5:2 | F5:4 .:2', 96),
    parsePhrase('Eb5:2 F5:2 G5:2 | Eb5:6', 120),
    // D (bars 22-27 = steps 132..167): progressively sparser!
    parsePhrase('C5:3 .:3 | Bb4:4 .:2 | Ab4:2 .:4 | G4:4 .:2', 132),
    parsePhrase('.:2 Bb4:4 | Eb5:6', 156),
  );

  return {
    id: 'goodnight',
    name: 'Lights Out',
    mood: 'Very slow bedtime lullaby, gradually sparser',
    bpm: 62,
    stepsPerBeat: 2,
    beatsPerBar: 3,
    totalBars: bars.length,
    loop: true,
    gain: 0.37, // quieter bedtime level (~-25 LUFS)
    swing: 0,
    reverb: 0.62,
    delay: { time: 0.484, feedback: 0.24, wet: 0.16 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;
      // Density gradually tapers off after bar 18
      const sparsity = bar < 18 ? 1 : Math.max(0.25, 1 - (bar - 18) * 0.085);

      // Music box melody (clear & delicate over the lullaby pad)
      const mel = lead.get(s);
      if (mel) {
        for (const e of mel) {
          const v = velVar(0.24 * e.vel * (0.74 + 0.26 * sparsity), 0.05, rng);
          inst.musicBox(t + jitter(0.008, rng), e.hz, e.dur * sd * 1.4, v, { wet: 0.56, delay: 0.14, pan: -0.06 });
        }
      }

      // Soft warm lullaby pad on beat 1 (gradually softer & thinner)
      if (pos === 0 && (bar < 24 || bar % 2 === 0)) {
        const padNotes = bar >= 22 ? [ch.n[0], ch.n[2]] : ch.n.slice(0, 3);
        padNotes.forEach((n, i) => {
          inst.pad(t, hz(n), sd * (bar >= 24 ? 11 : 6.2), 0.072 * sparsity, {
            cutoff: 720,
            atk: 0.7,
            rel: 1.3,
            wet: 0.7,
            pan: (i - 1) * 0.35,
          });
        });
      }

      // Gentle cradling harp pluck on beats 2 & 3 (fades away in D section)
      if (bar < 22 && (pos === 2 || pos === 4)) {
        const idx = pos === 2 ? 1 : 2;
        inst.harp(t + jitter(0.008, rng), hz(ch.n[idx % ch.n.length]), sd * 3.0, velVar(0.095 * sparsity, 0.08, rng), { pan: pos === 2 ? -0.22 : 0.22, wet: 0.55 });
      }

      // Soft low humming bass (drops out by bar 23)
      if (pos === 0 && bar < 23) {
        inst.bass(t, hz(ch.r), sd * 5.2, 0.15 * sparsity, 'sub');
      }

      // Occasional distant starlight twinkle
      if (pos === 4 && bar % 4 === 3 && rng() < 0.7) {
        inst.celesta(t, hz('Bb5'), 1.6, 0.075 * sparsity, { wet: 0.7, delay: 0.24, pan: 0.3 });
      }
    },
  };
}

// ============================================================================
// 7. TOGETHER — Friendly family toy band (Bb Major, 116 BPM, 4/4, 36 bars, ~74.5 s)
// ============================================================================
function buildTogether() {
  const spb = 8;
  const Bb  = { r: 'Bb2', a: 'F2',  n: chord('Bb3', 'D4', 'F4') };
  const F7  = { r: 'F2',  a: 'C2',  n: chord('A3', 'C4', 'Eb4', 'F4') };
  const Gm  = { r: 'G2',  a: 'D2',  n: chord('Bb3', 'D4', 'G4') };
  const Eb  = { r: 'Eb2', a: 'Bb2', n: chord('Bb3', 'Eb4', 'G4') };
  const Cm  = { r: 'C2',  a: 'G2',  n: chord('C4', 'Eb4', 'G4') };
  const Dm  = { r: 'D2',  a: 'A2',  n: chord('A3', 'D4', 'F4') };

  const bars = [
    // A (0-7): friendly whistle parade
    Bb, F7, Gm, Eb,
    Bb, Gm, Cm, F7,
    // B (8-15): cheerful glockenspiel & whistle call-response
    Eb, Bb, Cm, F7,
    Eb, Dm, Cm, F7,
    // A' (16-23): everybody plays together!
    Bb, F7, Gm, Eb,
    Bb, Gm, Cm, F7,
    // C (24-29): Fort motif quoted joyfully in Bb!
    Bb, Gm, Eb, F7,
    Cm, F7,
    // A'' (30-35): happy skipping finale
    Bb, Eb, Bb, Gm,
    Cm, F7,
  ];

  const whistleMel = indexEvents(
    // A (bars 0-7)
    parsePhrase('F4:1 G4:1 Bb4:2 D5:2 C5:2 | A4:2 C5:2 F4:4 | G4:1 A4:1 Bb4:2 D5:2 C5:2 | Bb4:2 G4:2 Eb4:4', 0),
    parsePhrase('D4:1 F4:1 Bb4:2 D5:2 F5:2 | D5:2 Bb4:2 G4:4 | C5:2 D5:1 Eb5:1 D5:2 C5:2 | A4:6 .:2', 32),
    // B (bars 8-15): whistles on odd bars, glockenspiel answers on even bars
    parsePhrase('G5:2 F5:1 Eb5:1 G5:2 Eb5:2 | .:8 | Eb5:2 D5:1 C5:1 Eb5:2 C5:2 | .:8', 64),
    parsePhrase('G5:2 F5:1 Eb5:1 G5:2 Bb5:2 | .:8 | C5:2 D5:2 Eb5:2 G5:2 | F5:6 .:2', 96),
    // A' (bars 16-23)
    parsePhrase('F4:1 G4:1 Bb4:2 D5:2 C5:2 | A4:2 C5:2 F4:4 | G4:1 A4:1 Bb4:2 D5:2 C5:2 | Bb4:2 G4:2 Eb4:4', 128),
    parsePhrase('D4:1 F4:1 Bb4:2 D5:2 F5:2 | G5:2 F5:1 D5:1 Bb4:4 | C5:2 Eb5:2 D5:2 C5:2 | Bb4:6 .:2', 160),
    // C (bars 24-29): playful whistle harmonies while glockenspiel plays Fort motif
    parsePhrase('.:8 | .:4 Bb4:2 D5:2 | .:8 | .:4 C5:2 A4:2', 192),
    parsePhrase('Eb5:2 D5:2 C5:2 Bb4:2 | A4:4 C5:4', 224),
    // A'' (bars 30-35)
    parsePhrase('D5:2 F5:2 D5:2 Bb4:2 | G5:2 F5:1 Eb5:1 G5:4 | F5:2 D5:2 Bb4:2 F4:2 | G4:2 Bb4:2 D5:4', 240),
    parsePhrase('Eb5:2 D5:1 C5:1 D5:2 Eb5:2 | F5:4 A4:4', 272),
  );

  const glockMel = indexEvents(
    // A: cheerful little glock accents
    parsePhrase('.:8 | .:4 F5:2 A5:2 | .:8 | .:4 G5:2 Bb5:2', 0),
    parsePhrase('.:8 | .:4 D5:2 G5:2 | .:8 | .:4 F5:2 C5:2', 32),
    // B: glockenspiel leads on bars 9, 11, 13!
    parsePhrase('.:8 | F5:2 D5:1 Bb4:1 F5:2 D5:2 | .:8 | C5:2 A4:1 F4:1 C5:2 A4:2', 64),
    parsePhrase('.:8 | F5:2 D5:1 A4:1 F5:2 D5:2 | .:8 | .:4 A5:2 F5:2', 96),
    // A': glockenspiel sparkles on top
    parsePhrase('Bb5:2 .:2 D6:2 C6:2 | A5:2 .:2 F5:4 | Bb5:2 .:2 D6:2 C6:2 | G5:2 .:2 Eb5:4', 128),
    parsePhrase('Bb5:2 .:2 F5:2 D5:2 | G5:2 .:2 Bb5:4 | C6:2 .:2 Bb5:2 A5:2 | Bb5:4 F5:4', 160),
    // C (bars 24-29): Blanket Fort Motif quoted in Bb major! (Bb - D - C - F | G - F - D)
    parsePhrase('Bb5:3 D6:1 C6:2 F6:2 | G6:2 F6:1 D6:5 | C6:3 Eb6:1 D6:2 C6:2 | A5:2 Bb5:2 C6:4', 192),
    parsePhrase('G5:2 F5:2 Eb5:2 G5:2 | F5:6 .:2', 224),
    // A''
    parsePhrase('Bb5:2 D6:2 F6:2 D6:2 | Eb6:2 .:2 Bb5:4 | D6:2 Bb5:2 F5:2 D5:2 | G5:2 Bb5:2 D6:4', 240),
    parsePhrase('C6:2 Bb5:2 A5:2 G5:2 | F5:6 .:2', 272),
  );

  return {
    id: 'together',
    name: 'Toy Band',
    mood: 'Friendly, cheerful family toy-band parade',
    bpm: 116,
    stepsPerBeat: 2,
    beatsPerBar: 4,
    totalBars: bars.length,
    loop: true,
    gain: 0.72,
    swing: 0.05,
    reverb: 0.30,
    delay: { time: 0.258, feedback: 0.16, wet: 0.08 },
    step(s, t, sd, inst, state) {
      const bar = Math.floor(s / spb);
      const pos = s % spb;
      const ch = bars[bar];
      const rng = state.rng;

      // Whistle lead
      const w = whistleMel.get(s);
      if (w) {
        for (const e of w) {
          inst.whistle(t + jitter(0.004, rng), e.hz, e.dur * sd * 0.95, velVar(0.22 * e.vel, 0.06, rng), { pan: -0.14 });
        }
      }

      // Glockenspiel
      const g = glockMel.get(s);
      if (g) {
        for (const e of g) {
          inst.glockenspiel(t + jitter(0.004, rng), e.hz, e.dur * sd * 1.15, velVar(0.19 * e.vel, 0.07, rng), { pan: 0.22 });
        }
      }

      // Oom-pah accordion chords on beats 2 & 4 (pos 2, 6)
      if (pos === 2 || pos === 6) {
        ch.n.forEach((n, i) => {
          inst.accordion(t, hz(n), sd * 1.3, velVar(0.088, 0.07, rng), { pan: -0.24 + i * 0.14, priority: 0 });
        });
      }

      // Friendly tuba oom-pah bass on beats 1 & 3
      if (pos === 0) {
        inst.bass(t, hz(ch.r), sd * 1.8, velVar(0.24, 0.05, rng), 'tuba');
      } else if (pos === 4) {
        inst.bass(t, hz(ch.a), sd * 1.8, velVar(0.20, 0.05, rng), 'tuba');
      } else if (pos === 7 && bar % 4 === 3 && rng() < 0.75) {
        // Cheeky tuba walking pickup
        inst.bass(t, hz(ch.a) * 1.122, sd * 0.9, 0.17, 'tuba');
      }

      // Cheerful parade percussion
      if (pos === 0 || pos === 4) inst.perc(t, 'kickSoft', velVar(0.18, 0.06, rng));
      if (pos === 2 || pos === 6) inst.perc(t, 'snareBrush', velVar(0.16, 0.08, rng), { pan: -0.1 });
      if (pos % 2 === 1) inst.perc(t, 'shaker', velVar(0.10, 0.12, rng), { pan: 0.22 });
      if (bar % 8 === 7 && pos >= 4 && pos % 2 === 0) {
        inst.perc(t, 'wood', 0.11, { freq: pos === 4 ? 880 : 1060 });
      }
    },
  };
}

export const HOME_SONGS = [buildFort(), buildParty(), buildGoodnight(), buildTogether()];
