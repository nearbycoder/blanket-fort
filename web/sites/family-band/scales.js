// 6 musical keys/scales & 6 preset jams for Living Room Band.

export const SCALES = [
  {
    id: 'c-pent',
    name: 'Sunny C Pentatonic',
    bass: [
      { label: 'C', midi: 36 }, { label: 'D', midi: 38 }, { label: 'E', midi: 40 },
      { label: 'G', midi: 43 }, { label: 'A', midi: 45 },
    ],
    chords: [
      { label: 'C', sub: 'Bright', notes: [60, 64, 67, 72] },
      { label: 'F', sub: 'Warm', notes: [53, 57, 60, 65] },
      { label: 'G', sub: 'Sunny', notes: [55, 59, 62, 67] },
      { label: 'Am', sub: 'Cosy', notes: [57, 60, 64, 69] },
    ],
    melody: [
      { label: 'C', midi: 60 }, { label: 'D', midi: 62 }, { label: 'E', midi: 64 }, { label: 'G', midi: 67 },
      { label: 'A', midi: 69 }, { label: 'C5', midi: 72 }, { label: 'D5', midi: 74 }, { label: 'E5', midi: 76 },
    ],
  },
  {
    id: 'f-maj',
    name: 'Dreamy F Major',
    bass: [
      { label: 'F', midi: 41 }, { label: 'G', midi: 43 }, { label: 'A', midi: 45 },
      { label: 'C', midi: 36 }, { label: 'D', midi: 38 },
    ],
    chords: [
      { label: 'F', sub: 'Home', notes: [53, 57, 60, 65] },
      { label: 'Bb', sub: 'Float', notes: [58, 62, 65, 70] },
      { label: 'C', sub: 'Lift', notes: [60, 64, 67, 72] },
      { label: 'Dm', sub: 'Dream', notes: [50, 53, 57, 62] },
    ],
    melody: [
      { label: 'F', midi: 65 }, { label: 'G', midi: 67 }, { label: 'A', midi: 69 }, { label: 'C', midi: 72 },
      { label: 'D', midi: 74 }, { label: 'F5', midi: 77 }, { label: 'G5', midi: 79 }, { label: 'A5', midi: 81 },
    ],
  },
  {
    id: 'd-min',
    name: 'Starlight D Minor',
    bass: [
      { label: 'D', midi: 38 }, { label: 'F', midi: 41 }, { label: 'G', midi: 43 },
      { label: 'A', midi: 45 }, { label: 'C', midi: 48 },
    ],
    chords: [
      { label: 'Dm', sub: 'Night', notes: [50, 53, 57, 62] },
      { label: 'Gm', sub: 'Glow', notes: [55, 58, 62, 67] },
      { label: 'Bb', sub: 'Drift', notes: [58, 62, 65, 70] },
      { label: 'C', sub: 'Star', notes: [60, 64, 67, 72] },
    ],
    melody: [
      { label: 'D', midi: 62 }, { label: 'F', midi: 65 }, { label: 'G', midi: 67 }, { label: 'A', midi: 69 },
      { label: 'C5', midi: 72 }, { label: 'D5', midi: 74 }, { label: 'F5', midi: 77 }, { label: 'G5', midi: 79 },
    ],
  },
  {
    id: 'g-maj',
    name: 'Island G Major',
    bass: [
      { label: 'G', midi: 43 }, { label: 'A', midi: 45 }, { label: 'B', midi: 47 },
      { label: 'D', midi: 38 }, { label: 'E', midi: 40 },
    ],
    chords: [
      { label: 'G', sub: 'Breeze', notes: [55, 59, 62, 67] },
      { label: 'C', sub: 'Wave', notes: [60, 64, 67, 72] },
      { label: 'D', sub: 'Sun', notes: [50, 54, 57, 62] },
      { label: 'Em', sub: 'Palm', notes: [52, 55, 59, 64] },
    ],
    melody: [
      { label: 'G', midi: 67 }, { label: 'A', midi: 69 }, { label: 'B', midi: 71 }, { label: 'D5', midi: 74 },
      { label: 'E5', midi: 76 }, { label: 'G5', midi: 79 }, { label: 'A5', midi: 81 }, { label: 'B5', midi: 83 },
    ],
  },
  {
    id: 'a-blues',
    name: 'Bluesy A',
    bass: [
      { label: 'A', midi: 33 }, { label: 'C', midi: 36 }, { label: 'D', midi: 38 },
      { label: 'E', midi: 40 }, { label: 'G', midi: 43 },
    ],
    chords: [
      { label: 'A7', sub: 'Groove', notes: [57, 61, 64, 67] },
      { label: 'D7', sub: 'Bounce', notes: [50, 54, 57, 60] },
      { label: 'E7', sub: 'Turn', notes: [52, 56, 59, 62] },
      { label: 'Am7', sub: 'Cool', notes: [57, 60, 64, 67] },
    ],
    melody: [
      { label: 'A', midi: 57 }, { label: 'C', midi: 60 }, { label: 'D', midi: 62 }, { label: 'Eb', midi: 63 },
      { label: 'E', midi: 64 }, { label: 'G', midi: 67 }, { label: 'A5', midi: 69 }, { label: 'C6', midi: 72 },
    ],
  },
  {
    id: 'lullaby',
    name: 'Lullaby Eb',
    bass: [
      { label: 'Eb', midi: 39 }, { label: 'F', midi: 41 }, { label: 'G', midi: 43 },
      { label: 'Bb', midi: 46 }, { label: 'C', midi: 36 },
    ],
    chords: [
      { label: 'Eb', sub: 'Hush', notes: [51, 55, 58, 63] },
      { label: 'Ab', sub: 'Cloud', notes: [56, 60, 63, 68] },
      { label: 'Bb', sub: 'Moon', notes: [58, 62, 65, 70] },
      { label: 'Cm', sub: 'Soft', notes: [48, 51, 55, 60] },
    ],
    melody: [
      { label: 'Eb', midi: 63 }, { label: 'F', midi: 65 }, { label: 'G', midi: 67 }, { label: 'Bb', midi: 70 },
      { label: 'C5', midi: 72 }, { label: 'Eb5', midi: 75 }, { label: 'F5', midi: 77 }, { label: 'G5', midi: 79 },
    ],
  },
];

export const PRESETS = [
  { id: 'sunny', name: 'Sunny Morning Stroll', scaleId: 'c-pent', bpm: 102, drums: [['kick', 'hat'], ['hat'], ['snare', 'hat'], ['hat'], ['kick', 'hat'], ['bongo'], ['snare', 'hat'], ['hat']], chordSeq: [0, 0, 1, 2], bassSeq: [0, 3, 2, 3] },
  { id: 'boogie', name: 'Blanket Fort Boogie', scaleId: 'a-blues', bpm: 108, drums: [['kick', 'hat'], ['hat'], ['snare'], ['kick', 'hat'], ['kick', 'hat'], ['bongo'], ['snare', 'hat'], ['bongo']], chordSeq: [0, 0, 1, 2], bassSeq: [0, 1, 2, 3] },
  { id: 'island', name: 'Island Ukulele Breeze', scaleId: 'g-maj', bpm: 96, drums: [['kick'], ['bongo', 'hat'], ['hat'], ['bongo'], ['kick', 'hat'], ['hat'], ['snare', 'bongo'], ['hat']], chordSeq: [0, 1, 3, 2], bassSeq: [0, 4, 3, 0] },
  { id: 'starlight', name: 'Midnight Firefly Groove', scaleId: 'd-min', bpm: 88, drums: [['kick', 'hat'], [], ['hat', 'bongo'], ['hat'], ['snare'], ['hat'], ['kick', 'bongo'], ['hat']], chordSeq: [0, 1, 2, 3], bassSeq: [0, 2, 1, 4] },
  { id: 'castle', name: 'Cloud Castle Bounce', scaleId: 'f-maj', bpm: 92, drums: [['kick', 'hat'], ['hat'], ['snare', 'hat'], ['bongo'], ['kick'], ['hat'], ['snare', 'hat'], ['hat']], chordSeq: [0, 3, 1, 2], bassSeq: [0, 4, 3, 1] },
  { id: 'lullaby', name: 'Sleepy Stars Lullaby', scaleId: 'lullaby', bpm: 74, drums: [['kick'], [], ['hat'], [], ['bongo'], [], ['hat'], []], chordSeq: [0, 1, 3, 2], bassSeq: [0, 3, 4, 3] },
];
