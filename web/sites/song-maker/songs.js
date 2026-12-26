// Starter songs, scales, and drum grooves for Song Maker.
export const SCALES = {
  pentatonic: {
    label: 'Pentatonic',
    notes: [1046.5, 880, 783.99, 659.25, 587.33, 523.25, 440, 392, 329.63, 293.66, 261.63],
    names: ['C6', 'A5', 'G5', 'E5', 'D5', 'C5', 'A4', 'G4', 'E4', 'D4', 'C4'],
    short: ['C', 'A', 'G', 'E', 'D', 'C', 'A', 'G', 'E', 'D', 'C'],
  },
  major: {
    label: 'C Major',
    notes: [698.46, 659.25, 587.33, 523.25, 493.88, 440, 392, 349.23, 329.63, 293.66, 261.63],
    names: ['F5', 'E5', 'D5', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4'],
    short: ['F', 'E', 'D', 'C', 'B', 'A', 'G', 'F', 'E', 'D', 'C'],
  },
  minor: {
    label: 'Cozy Minor',
    notes: [587.33, 523.25, 493.88, 440, 392, 349.23, 329.63, 293.66, 261.63, 246.94, 220],
    names: ['D5', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4', 'B3', 'A3'],
    short: ['D', 'C', 'B', 'A', 'G', 'F', 'E', 'D', 'C', 'B', 'A'],
  },
  blues: {
    label: 'Blues',
    notes: [783.99, 698.46, 622.25, 587.33, 523.25, 466.16, 392, 369.99, 349.23, 311.13, 261.63],
    names: ['G5', 'F5', 'Eb5', 'D5', 'C5', 'Bb4', 'G4', 'Gb4', 'F4', 'Eb4', 'C4'],
    short: ['G', 'F', 'Eb', 'D', 'C', 'Bb', 'G', 'Gb', 'F', 'Eb', 'C'],
  },
};

export function groove(kind, steps) {
  const out = [];
  for (let s = 0; s < steps; s++) {
    if (kind === 'basic') {
      if (s % 4 === 0) out.push(`0.${s}`);
      if (s % 4 === 2) out.push(`1.${s}`);
      if (s % 2 === 1) out.push(`2.${s}`);
    } else if (kind === 'march') {
      if (s % 4 === 0) out.push(`0.${s}`);
      if (s % 4 === 2) out.push(`1.${s}`);
      if (s % 8 === 7) out.push(`1.${s}`);
      if (s % 2 === 0) out.push(`2.${s}`);
    } else if (kind === 'bouncy') {
      if (s % 8 === 0 || s % 8 === 3 || s % 8 === 6) out.push(`0.${s}`);
      if (s % 8 === 2 || s % 8 === 6) out.push(`1.${s}`);
      if (s % 2 === 1) out.push(`2.${s}`);
      if (s % 16 === 15) out.push(`3.${s}`);
    } else if (kind === 'chill') {
      if (s % 8 === 0 || s % 8 === 5) out.push(`0.${s}`);
      if (s % 8 === 4) out.push(`1.${s}`);
      if (s % 4 === 2) out.push(`2.${s}`);
    }
  }
  return out;
}

// Helper: pairs of [row, step] -> "row.step"
const seq = (...pairs) => pairs.map(([r, s]) => `${r}.${s}`);

export const SONGS = [
  {
    id: 'twinkle',
    title: 'Twinkle Twinkle',
    tag: 'Classic',
    scale: 'major',
    voice: 'bell',
    bpm: 116,
    steps: 32,
    on: seq(
      [10, 0], [10, 2], [6, 4], [6, 6], [5, 8], [5, 10], [6, 12],
      [7, 16], [7, 18], [8, 20], [8, 22], [9, 24], [9, 26], [10, 28], [6, 28]
    ),
    drum: groove('chill', 32),
  },
  {
    id: 'frere',
    title: 'Frère Jacques',
    tag: 'Classic',
    scale: 'major',
    voice: 'marimba',
    bpm: 112,
    steps: 32,
    on: seq(
      [10, 0], [9, 2], [8, 4], [10, 6],
      [10, 8], [9, 10], [8, 12], [10, 14],
      [8, 16], [7, 18], [6, 20],
      [8, 24], [7, 26], [6, 28]
    ),
    drum: groove('basic', 32),
  },
  {
    id: 'ode',
    title: 'Ode to Joy',
    tag: 'Classic',
    scale: 'major',
    voice: 'brass',
    bpm: 118,
    steps: 32,
    on: seq(
      [8, 0], [8, 2], [7, 4], [6, 6],
      [6, 8], [7, 10], [8, 12], [9, 14],
      [10, 16], [10, 18], [9, 20], [8, 22],
      [8, 24], [9, 27], [9, 28]
    ),
    drum: groove('march', 32),
  },
  {
    id: 'fort-march',
    title: 'Blanket Fort March',
    tag: 'Upbeat',
    scale: 'major',
    voice: 'brass',
    bpm: 128,
    steps: 32,
    on: seq(
      [10, 0], [8, 2], [6, 4], [6, 6], [5, 8], [6, 10], [8, 12],
      [9, 16], [7, 18], [6, 20], [5, 22], [6, 24], [8, 26], [10, 28], [3, 28],
      [10, 4], [10, 12], [9, 20], [10, 28]
    ),
    drum: groove('march', 32),
  },
  {
    id: 'rainy-blues',
    title: 'Rainy Day Blues',
    tag: 'Blues',
    scale: 'blues',
    voice: 'guitar',
    bpm: 94,
    steps: 32,
    on: seq(
      [10, 0], [9, 3], [8, 4], [7, 6], [6, 8], [8, 11], [9, 12], [10, 14],
      [10, 16], [6, 18], [5, 20], [4, 22], [5, 24], [6, 26], [9, 28], [10, 30]
    ),
    drum: groove('chill', 32),
  },
  {
    id: 'space-bounce',
    title: 'Space Bounce',
    tag: 'Sci-Fi',
    scale: 'pentatonic',
    voice: 'chiptune',
    bpm: 138,
    steps: 16,
    on: seq(
      [10, 0], [7, 1], [5, 2], [3, 3], [2, 4], [5, 6], [7, 7],
      [8, 8], [5, 9], [3, 10], [1, 11], [0, 12], [2, 13], [5, 14], [7, 15]
    ),
    drum: groove('bouncy', 16),
  },
  {
    id: 'mary-lamb',
    title: "Mary's Little Lamb",
    tag: 'Classic',
    scale: 'major',
    voice: 'piano',
    bpm: 114,
    steps: 32,
    on: seq(
      [8, 0], [9, 2], [10, 4], [9, 6], [8, 8], [8, 10], [8, 12],
      [9, 16], [9, 18], [9, 20], [8, 24], [6, 26], [6, 28]
    ),
    drum: groove('basic', 32),
  },
  {
    id: 'row-boat',
    title: 'Row Your Boat',
    tag: 'Classic',
    scale: 'major',
    voice: 'flute',
    bpm: 116,
    steps: 32,
    on: seq(
      [10, 0], [10, 4], [10, 8], [9, 10], [8, 12],
      [8, 16], [9, 18], [8, 20], [7, 22], [6, 24],
      [3, 28], [6, 29], [8, 30], [10, 31]
    ),
    drum: groove('chill', 32),
  },
  {
    id: 'midnight-castle',
    title: 'Midnight Castle',
    tag: 'Mysterious',
    scale: 'minor',
    voice: 'chimes',
    bpm: 98,
    steps: 32,
    on: seq(
      [10, 0], [6, 2], [8, 4], [7, 6], [6, 8], [5, 10], [6, 12],
      [10, 16], [8, 18], [6, 20], [3, 22], [4, 24], [6, 26], [8, 28], [10, 30],
      [10, 8], [10, 24]
    ),
    drum: groove('chill', 32),
  },
  {
    id: 'bunny-boogie',
    title: 'Bunny Hop Boogie',
    tag: 'Blues',
    scale: 'blues',
    voice: 'choir',
    bpm: 126,
    steps: 16,
    on: seq(
      [10, 0], [9, 2], [8, 3], [6, 4], [4, 6], [6, 7],
      [8, 8], [9, 10], [10, 11], [6, 12], [5, 13], [4, 14], [10, 15]
    ),
    drum: groove('bouncy', 16),
  },
  {
    id: 'sunny-meadow',
    title: 'Sunny Meadow',
    tag: 'Cheerful',
    scale: 'pentatonic',
    voice: 'flute',
    bpm: 112,
    steps: 32,
    on: seq(
      [8, 0], [7, 2], [5, 4], [3, 6], [2, 8], [3, 10], [5, 12],
      [7, 16], [8, 18], [9, 20], [7, 22], [5, 24], [7, 26], [8, 28], [10, 30]
    ),
    drum: groove('basic', 32),
  },
  {
    id: 'clockwork',
    title: 'Clockwork Toybox',
    tag: 'Playful',
    scale: 'major',
    voice: 'piano',
    bpm: 132,
    steps: 16,
    on: seq(
      [3, 0], [6, 1], [8, 2], [6, 3], [2, 4], [6, 5], [9, 6], [6, 7],
      [1, 8], [5, 9], [8, 10], [5, 11], [3, 12], [6, 13], [8, 14], [10, 15]
    ),
    drum: ['2.0', '2.2', '2.4', '2.6', '2.8', '2.10', '2.12', '2.14', '3.7', '3.15'],
  },
  {
    id: 'lullaby-moon',
    title: 'Lullaby Moon',
    tag: 'Calm',
    scale: 'pentatonic',
    voice: 'bell',
    bpm: 78,
    steps: 32,
    on: seq(
      [5, 0], [7, 4], [8, 8], [7, 12],
      [6, 16], [7, 20], [8, 24], [10, 28],
      [10, 0], [10, 16], [5, 28]
    ),
    drum: [],
  },
  {
    id: 'dragon-dance',
    title: 'Dragon Dance',
    tag: 'Adventure',
    scale: 'minor',
    voice: 'marimba',
    bpm: 136,
    steps: 16,
    on: seq(
      [10, 0], [10, 1], [6, 2], [5, 3], [6, 4], [8, 6], [7, 7],
      [6, 8], [4, 9], [3, 10], [4, 11], [6, 12], [8, 14], [10, 15]
    ),
    drum: groove('march', 16),
  },
  {
    id: 'pirate-jig',
    title: 'Pirate Jig',
    tag: 'Adventure',
    scale: 'major',
    voice: 'guitar',
    bpm: 142,
    steps: 32,
    on: seq(
      [10, 0], [8, 2], [6, 3], [5, 4], [6, 6], [8, 7],
      [9, 8], [7, 10], [6, 11], [8, 12], [10, 14],
      [6, 16], [5, 18], [4, 19], [3, 20], [4, 22], [5, 23],
      [6, 24], [8, 26], [9, 27], [10, 28], [6, 28]
    ),
    drum: groove('bouncy', 32),
  },
  {
    id: 'cloud-parade',
    title: 'Cloud Parade',
    tag: 'Dreamy',
    scale: 'pentatonic',
    voice: 'choir',
    bpm: 104,
    steps: 32,
    on: seq(
      [5, 0], [3, 2], [2, 4], [0, 8], [2, 10], [3, 12],
      [5, 16], [7, 18], [6, 20], [5, 24], [7, 26], [8, 28], [10, 30],
      [10, 0], [7, 8], [8, 16], [10, 24]
    ),
    drum: groove('chill', 32),
  },
  {
    id: 'fireflies',
    title: 'Fireflies at Dusk',
    tag: 'Calm',
    scale: 'minor',
    voice: 'bell',
    bpm: 92,
    steps: 32,
    on: seq(
      [3, 0], [6, 3], [8, 6], [6, 8], [4, 11], [3, 14],
      [1, 16], [3, 19], [4, 22], [6, 24], [8, 27], [10, 30]
    ),
    drum: ['2.4', '2.12', '2.20', '2.28', '3.15', '3.31'],
  },
  {
    id: 'pancake-party',
    title: 'Pancake Party',
    tag: 'Funky',
    scale: 'blues',
    voice: 'chiptune',
    bpm: 130,
    steps: 16,
    on: seq(
      [4, 0], [4, 2], [2, 3], [4, 4], [5, 6], [6, 7],
      [8, 8], [6, 9], [5, 10], [4, 11], [2, 12], [0, 14], [4, 15],
      [10, 0], [10, 4], [10, 8], [10, 12]
    ),
    drum: groove('bouncy', 16),
  },
];
