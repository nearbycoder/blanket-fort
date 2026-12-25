// Ready-made grooves for the groove picker and "Surprise me".
// Drums are 16 letters (x = hit, o = open/long, b = both, . = rest).
// Melodic/FX rows are 16 space-separated tokens (. = rest, digits = row indices).
export const blank = () => Array.from({ length: 8 }, () => Array(16).fill(0));
const D = (s) => [...s].map((c) => (c === 'x' ? 1 : c === 'o' ? 2 : c === 'b' ? 3 : 0));
const N = (s) => s.split(' ').map((c) => (c === '.' ? 0 : [...c].reduce((a, d) => a | 1 << +d, 0)));

export const CATEGORIES = [
  { id: 'dance', name: 'Dance' },
  { id: 'world', name: 'World' },
  { id: 'playful', name: 'Playful' },
];

export const GROOVES = [
  // ---------- DANCE & BOUNCE (6) ----------
  {
    id: 'disco', name: 'Disco', cat: 'dance', kit: 0, mood: 0, bpm: [112, 122], swing: 0,
    voices: [0, 0, 0, 0, 0, 0, 0, 0],
    boom: 'x...x...x...x...', clack: '....x.......x...', tisk: 'x.o.x.o.x.o.x.o.',
    bop: ['0 . 4 . 0 . 4 . 0 . 4 . 0 . 4 4', '. . 0 . . . 4 . . . 0 . . 2 4 .'],
    oooh: '1 . . . . . . . 1 . . . . . . .', blah: '. . . . . . . 0 . . . . . . . 0', zoo: '. . . . . . . . . . . . 0 . . .',
  },
  {
    id: 'strut', name: 'Strut', cat: 'dance', kit: 0, mood: 2, bpm: [92, 102], swing: .5,
    voices: [0, 1, 0, 1, 2, 1, 0, 0],
    boom: 'x..x..x...x.....', clack: '....x.......x..x', tisk: 'x.xxx.xxx.xxx.o.',
    bop: ['0 . . 0 . . 2 . 0 . 4 . . 2 . .', '0 . 0 . . 4 . . 3 . . 2 . . 0 .'],
    oooh: '. . . . 1 . . . . . . . 1 . . .', blah: '. . . 3 . . . . . . . 3 . . 2 .', zoo: '. . . . 1 . . . . . . . 1 . 1 .',
  },
  {
    id: 'hiphop', name: 'Hip-Hop', cat: 'dance', kit: 0, mood: 4, bpm: [86, 96], swing: .35,
    voices: [0, 1, 0, 0, 1, 2, 2, 0],
    boom: 'x......xx.x.....', clack: '....x.......x...', tisk: 'x.x.x.x.x.x.x.o.',
    bop: ['0 . . . . . 0 2 0 . 3 . . . 2 .', '0 . . 0 . . . 2 4 . . . 3 . 2 .'],
    oooh: '0 . . . . . . . . . . . 0 . . .', blah: '. . . . . . 3 0 . . . . . . 3 0', zoo: '. . . . . . . . 3 . . . . . . .',
  },
  {
    id: 'arcade', name: '8-Bit Run', cat: 'dance', kit: 1, mood: 0, bpm: [128, 138], swing: 0,
    voices: [0, 0, 0, 0, 0, 1, 0, 0],
    boom: 'x...x..xx...x...', clack: '....x.......x...', tisk: 'x.x.x.x.x.x.x.ox',
    bop: ['0 . 0 . 2 . 2 . 4 . 4 . 2 . 3 .', '0 0 . 2 2 . 4 4 . 2 3 . 4 . 2 .'],
    oooh: '1 . . . . . . . 2 . . . . . . .', blah: '. . . . . . 1 . . . . . . . 1 .', zoo: '. . . . . . . . . . . . 0 . . .',
  },
  {
    id: 'electro', name: 'Space Funk', cat: 'dance', kit: 1, mood: 2, bpm: [110, 120], swing: .1,
    voices: [1, 1, 2, 1, 1, 0, 0, 1],
    boom: 'x..x..x...x..x..', clack: '....x.......x...', tisk: 'xxxx.xx.xxxx.xo.',
    bop: ['0 . . 0 . . 3 . . . 0 . 4 . 2 .', '0 . 2 . . 0 3 . 4 . . 2 . 0 . .'],
    oooh: '0 . . . . . . . 1 . . . . . . .', blah: '. . 0 . . . . . . . 3 . . . 2 .', zoo: '. . . . . . . . 1 . . . . . . .',
  },
  {
    id: 'jungle', name: 'Jungle Dash', cat: 'dance', kit: 1, mood: 6, bpm: [146, 158], swing: 0,
    voices: [2, 0, 1, 2, 2, 0, 1, 0],
    boom: 'x.........x.....', clack: '....x..x.x..x...', tisk: 'x.xxx.xxx.xxx.xx',
    bop: ['0 . . . . . 0 . . . 2 . . . 4 .', '0 . . . 2 . . . 4 . 2 . . . 0 .'],
    oooh: '1 . . . . . . . . . . . . . . .', blah: '. . . . . . . 4 . . . . . . . .', zoo: '. . . . . . . . . . 2 . . . . .',
  },

  // ---------- WORLD & RHYTHM (6) ----------
  {
    id: 'island', name: 'Island', cat: 'world', kit: 0, mood: 0, bpm: [84, 94], swing: .3,
    voices: [2, 2, 1, 0, 0, 1, 0, 0],
    boom: '........x.......', clack: '..x...x...x...x.', tisk: 'x.x.x.x.x.x.x.xx',
    bop: ['0 . . . 0 . 2 . 4 . . . 2 . . .', '. . 0 . 0 . . . 4 . 2 . 0 . . .'],
    oooh: '. . 1 . . . 1 . . . 1 . . . 1 .', blah: '. . 4 . . . . . . . . . . 1 . .', zoo: '. . . . . . . . . . 4 . 4 . . .',
  },
  {
    id: 'samba', name: 'Samba', cat: 'world', kit: 2, mood: 5, bpm: [108, 118], swing: .15,
    voices: [1, 0, 0, 0, 0, 1, 0, 0],
    boom: 'x..xx..xx..xx..x', clack: '..x..x..x..x..x.', tisk: 'xxxoxxxoxxxoxxxo',
    bop: ['0 . . 2 0 . . 4 0 . . 2 4 . 2 .', '0 . . 0 2 . . 2 4 . . 4 2 . 0 .'],
    oooh: '1 . . . . . 1 . . . . . 1 . . .', blah: '. . . . . . . 0 . . . . . . . .', zoo: '. . . . . . . . . . 1 . . . . .',
  },
  {
    id: 'bossa', name: 'Bossa', cat: 'world', kit: 2, mood: 3, bpm: [104, 114], swing: .05,
    voices: [0, 2, 0, 0, 1, 1, 0, 0],
    boom: 'x..xx...x..xx...', clack: 'x..x..x...x..x..', tisk: 'x.x.x.x.x.x.x.x.',
    bop: ['0 . . 0 . . 2 . 4 . . 4 . . 2 .', '0 . . 2 . . 4 . 3 . . 2 . . 0 .'],
    oooh: '0 . . 1 . . . . . . 1 . . . . .', blah: '. . . . . . . . . . . . 2 . . .', zoo: '. . . . . . . . . . . . . 1 . .',
  },
  {
    id: 'polka', name: 'Polka', cat: 'world', kit: 2, mood: 5, bpm: [116, 126], swing: 0,
    voices: [0, 0, 1, 2, 0, 0, 0, 0],
    boom: 'x...x...x...x...', clack: '..x...x...x...x.', tisk: 'x.o.x.o.x.o.x.o.',
    bop: ['0 . . . 4 . . . 0 . . . 2 . 4 .', '0 . 2 . 4 . 2 . 0 . 2 . 4 . . .'],
    oooh: '. . 1 . . . 1 . . . 1 . . . 1 .', blah: '. . . . . . . . . . . . . . 4 .', zoo: '. . . . . . . . . . . . 3 . . .',
  },
  {
    id: 'shanty', name: 'Sea Shanty', cat: 'world', kit: 2, mood: 2, bpm: [102, 112], swing: .45,
    voices: [2, 1, 1, 1, 2, 0, 2, 0],
    boom: 'x...x...x..xx...', clack: '....x.......x...', tisk: 'x.x.x...x.x.x.o.',
    bop: ['0 . . 0 2 . 4 . 0 . . 2 4 . 2 .', '0 . 2 . 4 . 3 . 2 . 0 . 4 . . .'],
    oooh: '0 . . . . . . . 1 . . . . . . .', blah: '. . . . . . . 1 . . . . . . . 1', zoo: '. . . . . . . . . . . . 0 . . .',
  },
  {
    id: 'jazz', name: 'Swing Jazz', cat: 'world', kit: 2, mood: 4, bpm: [114, 124], swing: .65,
    voices: [2, 1, 2, 0, 0, 2, 0, 0],
    boom: 'x.......x.......', clack: '....x.......x...', tisk: 'x...x.o.x...x.o.',
    bop: ['0 . . . 2 . . . 3 . . . 4 . . .', '0 . . . 4 . . . 3 . . . 2 . . .'],
    oooh: '0 . . . . . 1 . . . . . . . . .', blah: '. . . . . . . . . . 1 . . . . .', zoo: '. . . . . . . . . . . . 0 . . .',
  },

  // ---------- PLAYFUL & SILLY (6) ----------
  {
    id: 'stomp', name: 'Stomp', cat: 'playful', kit: 0, mood: 0, bpm: [100, 112], swing: .15,
    voices: [1, 0, 2, 2, 0, 1, 2, 0],
    boom: 'x.x.....x.x.....', clack: '....x.......x...', tisk: '..x...x...x...x.',
    bop: ['0 . . . 2 . . . 0 . . . 4 . . .', '0 . 0 . 4 . . . 0 . 0 . 2 . 4 .'],
    oooh: '0 . . . . . . . 1 . . . . . . .', blah: '. . . . . . . 0 . . . . . . . 0', zoo: '. . 0 . . . . . . . 2 . . . . .',
  },
  {
    id: 'tiptoe', name: 'Tiptoe', cat: 'playful', kit: 0, mood: 7, bpm: [104, 116], swing: .6,
    voices: [2, 2, 2, 0, 1, 0, 1, 1],
    boom: 'x.......x.......', clack: '......x.......x.', tisk: 'x...x.x.x...x.x.',
    bop: ['0 . . . 4 . . . 2 . . . 4 . . .', '0 . . 2 . . 4 . . 2 . . 0 . . .'],
    oooh: '. . . . 0 . . . . . . . 0 . . .', blah: '. . . 3 . . . . . . . 3 . . 2 .', zoo: '. . . . . . . . . . . . 0 . . .',
  },
  {
    id: 'gallop', name: 'Gallop', cat: 'playful', kit: 1, mood: 1, bpm: [124, 134], swing: 0,
    voices: [0, 1, 1, 0, 1, 2, 0, 0],
    boom: 'x..xx..xx..xx..x', clack: '....x.......x.x.', tisk: 'x.xxx.xxx.xxx.xx',
    bop: ['0 . . 0 4 . . 4 0 . . 0 2 . 4 .', '0 0 . 0 2 2 . 2 4 4 . 4 2 . 0 .'],
    oooh: '0 . . . . . . . 1 . . . 2 . . .', blah: '. . . . . . 0 . . . . . . . 4 .', zoo: '. . . . . . . . 4 . . . . . . .',
  },
  {
    id: 'march', name: 'Toy March', cat: 'playful', kit: 2, mood: 0, bpm: [106, 116], swing: 0,
    voices: [0, 0, 1, 0, 0, 0, 0, 0],
    boom: 'x...x...x...x...', clack: '..x.x.xx..x.x.x.', tisk: 'x...x...x...x.o.',
    bop: ['0 . . . 2 . . . 4 . . . 2 . 0 .', '0 . 2 . 4 . . . 2 . 4 . 0 . . .'],
    oooh: '1 . . . . . . . 1 . . . . . . .', blah: '. . . . . . . . . . . . 2 . . .', zoo: '. . . . . . . . . . 4 . . . . .',
  },
  {
    id: 'circus', name: 'Circus', cat: 'playful', kit: 1, mood: 5, bpm: [126, 136], swing: .2,
    voices: [1, 2, 0, 1, 2, 1, 1, 0],
    boom: 'x...x...x..x..x.', clack: '..x...x...x..xx.', tisk: 'x.o.x.o.x.o.x.ox',
    bop: ['0 . 4 . 2 . 4 . 0 . 3 . 4 . 2 .', '0 . 2 . 4 . 3 . 2 . 4 . 0 . 4 .'],
    oooh: '. . 2 . . . 2 . . . 2 . . . 2 .', blah: '. . . . 0 . . . . . . . 4 . . .', zoo: '. . . . . . . . 3 . . . . . 4 .',
  },
  {
    id: 'lullaby', name: 'Starlight', cat: 'playful', kit: 1, mood: 6, bpm: [74, 84], swing: .25,
    voices: [2, 2, 2, 2, 0, 0, 1, 2],
    boom: 'x.......x.....x.', clack: '........x.......', tisk: 'x...x...x...x.o.',
    bop: ['0 . . . . . 2 . 4 . . . . . 2 .', '0 . . . 4 . . . 2 . . . 0 . . .'],
    oooh: '2 . . . . . . . 1 . . . . . . .', blah: '. . . . . . . . . . . . . . 1 .', zoo: '. . . . . . . . . . . . 0 . . .',
  },
];

const OOH = [
  '1 . . . . . . . . . . . . . . .',
  '. . . . 1 . . . . . . . 1 . . .',
  '. . 1 . . . 1 . . . 1 . . . 1 .',
  '0 . . . . . . . 1 . . . . . . .',
];
const BLAH = [
  '. . . . . . . 0 . . . . . . . 0',
  '. . . 3 . . . . . . . 3 . . 2 .',
  '. . 4 . . . . . . . . . . 1 . .',
  '. . . . . . 3 0 . . . . . . 3 0',
];
const ZOO = [
  '. . . . . . . . . . . . 0 . . .',
  '. . . . 1 . . . . . . . 1 . 1 .',
  '. . . . . . . . . . 4 . 4 . . .',
  '. . . . . . . . 3 . . . . . . .',
  '. . 0 . . . . . . . 2 . . . . .',
];
const RHYTHMS = [
  'x..x..x.x..x..x.',
  'x.x.x...x.x.xx..',
  'x...x.x...x.x...',
  'x..x..x...x.x.x.',
  '..x.x.x...x.x.x.',
];

export function makeGroove(s, rnd, pick) {
  const int = (a, b) => Math.floor(rnd(a, b + 1));
  let r = int(1, 5);
  const rhythm = pick(RHYTHMS);
  const tune = (busy) => [...rhythm].map((c) => {
    if (c !== 'x' || rnd(0, 1) > busy) return 0;
    r += pick([-2, -1, -1, 1, 1, 2]) + (r > 4 ? -1 : r < 2 ? 1 : 0);
    if (r < 0) r = 1;
    if (r > 6) r = 5;
    return 1 << r;
  });

  const A = [
    D(s.boom), D(s.clack), D(s.tisk), N(s.bop[0]), tune(1),
    N(s.oooh ?? pick(OOH)), N(s.blah ?? pick(BLAH)), N(s.zoo ?? pick(ZOO)),
  ];
  const B = structuredClone(A);
  B[3] = N(s.bop[1]);
  B[4] = tune(.9);
  B[6] = N(pick(BLAH));
  B[7] = N(pick(ZOO));
  if (rnd(0, 1) < .5) B[4][12] = 1 << 6;

  const C = blank();
  C[4] = A[4];
  C[5] = N(OOH[0]);
  C[2] = D('x...x...x...x...');
  C[3] = N('0 . . . . . . . . . . . . . . .');
  C[6] = N(pick(BLAH));

  const E = structuredClone(B);
  E[0] = D('x..xx.x.x..xx.xx');
  E[5] = N(OOH[2]);
  E[7] = N(pick(ZOO));
  E[1] = D('....x..x....x.xx');

  return {
    id: s.id,
    name: s.name,
    cat: s.cat,
    kit: s.kit,
    bpm: int(...s.bpm),
    swing: s.swing,
    voice: [...s.voices],
    mood: s.mood,
    pats: [A, B, C, E],
  };
}

export function groove(rnd, pick, id = null) {
  const s = (id && GROOVES.find((g) => g.id === id)) || pick(GROOVES);
  return makeGroove(s, rnd, pick);
}
