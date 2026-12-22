// Ready-made grooves for "Surprise me". Drums are written as sixteen letters: x is a hit, o is the other sound, . is a rest.
export const blank = () => Array.from({ length: 8 }, () => Array(16).fill(0));
const D = (s) => [...s].map((c) => (c === 'x' ? 1 : c === 'o' ? 2 : c === 'b' ? 3 : 0)), N = (s) => s.split(' ').map((c) => (c === '.' ? 0 : [...c].reduce((a, d) => a | 1 << +d, 0)));
const STYLES = [
  { name: 'Disco', bpm: [112, 122], swing: 0, voices: [0, 0, 0, 0], boom: 'x...x...x...x...', clack: '....x.......x...', tisk: 'x.o.x.o.x.o.x.o.', bop: ['0 . 4 . 0 . 4 . 0 . 4 . 0 . 4 4', '. . 0 . . . 4 . . . 0 . . 2 4 .'] },
  { name: 'Strut', bpm: [92, 102], swing: .5, voices: [0, 1, 0, 1], boom: 'x..x..x...x.....', clack: '....x.......x..x', tisk: 'x.xxx.xxx.xxx.o.', bop: ['0 . . 0 . . 2 . 0 . 4 . . 2 . .', '0 . 0 . . 4 . . 3 . . 2 . . 0 .'] },
  { name: 'Island', bpm: [84, 94], swing: .3, voices: [2, 2, 1, 0], boom: '........x.......', clack: '..x...x...x...x.', tisk: 'x.x.x.x.x.x.x.xx', bop: ['0 . . . 0 . 2 . 4 . . . 2 . . .', '. . 0 . 0 . . . 4 . 2 . 0 . . .'] },
  { name: 'Stomp', bpm: [100, 112], swing: .15, voices: [1, 0, 2, 2], boom: 'x.x.....x.x.....', clack: '....x.......x...', tisk: '..x...x...x...x.', bop: ['0 . . . 2 . . . 0 . . . 4 . . .', '0 . 0 . 4 . . . 0 . 0 . 2 . 4 .'] },
  { name: 'Tiptoe', bpm: [104, 116], swing: .6, voices: [2, 2, 2, 0], boom: 'x.......x.......', clack: '......x.......x.', tisk: 'x...x.x.x...x.x.', bop: ['0 . . . 4 . . . 2 . . . 4 . . .', '0 . . 2 . . 4 . . 2 . . 0 . . .'] },
  { name: 'Gallop', bpm: [124, 134], swing: 0, voices: [0, 1, 1, 0], boom: 'x..xx..xx..xx..x', clack: '....x.......x.x.', tisk: 'x.xxx.xxx.xxx.xx', bop: ['0 . . 0 4 . . 4 0 . . 0 2 . 4 .', '0 0 . 0 2 2 . 2 4 4 . 4 2 . 0 .'] },
];
const OOH = ['1 . . . . . . . . . . . . . . .', '. . . . 1 . . . . . . . 1 . . .', '. . 1 . . . 1 . . . 1 . . . 1 .', '0 . . . . . . . 1 . . . . . . .'], BLAH = ['. . . . . . . 0 . . . . . . . 0', '. . . 3 . . . . . . . 3 . . 2 .', '. . 4 . . . . . . . . . . 1 . .', '. . . . . . 3 0 . . . . . . 3 0'], ZOO = ['. . . . . . . . . . . . 0 . . .', '. . . . 1 . . . . . . . 1 . 1 .', '. . . . . . . . . . 4 . 4 . . .', '. . . . . . . . 3 . . . . . . .', '. . 0 . . . . . . . 2 . . . . .'];
export function groove(rnd, pick) {
  const s = pick(STYLES), int = (a, b) => Math.floor(rnd(a, b + 1)); let r = int(1, 5); const rhythm = pick(['x..x..x.x..x..x.', 'x.x.x...x.x.xx..', 'x...x.x...x.x...', 'x..x..x...x.x.x.', '..x.x.x...x.x.x.']);
  const tune = (busy) => [...rhythm].map((c) => { if (c !== 'x' || Math.random() > busy) return 0; r += pick([-2, -1, -1, 1, 1, 2]) + (r > 4 ? -1 : r < 2 ? 1 : 0); if (r < 0) r = 1; if (r > 6) r = 5; return 1 << r; });
  const A = [D(s.boom), D(s.clack), D(s.tisk), N(s.bop[0]), tune(1), N(pick(OOH)), N(pick(BLAH)), N(pick(ZOO))], B = structuredClone(A); B[3] = N(s.bop[1]); B[4] = tune(.9); B[6] = N(pick(BLAH)); B[7] = N(pick(ZOO)); if (Math.random() < .5) B[4][12] = 1 << 6;
  const C = blank(); C[4] = A[4]; C[5] = N(OOH[0]); C[2] = D('x...x...x...x...'); C[3] = N('0 . . . . . . . . . . . . . . .'); C[6] = N(pick(BLAH)); const E = structuredClone(B); E[0] = D('x..xx.x.x..xx.xx'); E[5] = N(OOH[2]); E[7] = N(pick(ZOO)); E[1] = D('....x..x....x.xx');
  return { name: s.name, bpm: int(...s.bpm), swing: s.swing, voice: [...s.voices, int(0, 2), int(0, 2), int(0, 2), int(0, 2)], mood: int(0, 4), pats: [A, B, C, E] };
}
