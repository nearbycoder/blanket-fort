// Twenty-six forts, drawn with letters. Rows go from the top down, and the bottom row stands on the snow.
// #  snow block   I  ice, which shatters   J  jelly, which bounces   |  thin pillar   []  long block   ==  plank   o  big snow boulder
// t  tin          s  snowman               c  scarecrow              k  little snowman
// balls: n ordinary, b whopper, t triple (tap while it flies)
export const LEVELS = [
  { name: 'Three tins', balls: 'nnn', map: ['t.t.t', '#####'] },
  { name: 'Good morning, Gerald', balls: 'nnn', map: ['.s.', '###'] },
  { name: 'Tin mountain', balls: 'nnn', map: ['..t..', '.===.', 't#.#t', '=====', '#.#.#'] },
  { name: 'Scarecrows on holiday', balls: 'nnn', map: ['......', 'c..c..', '##.##t'] },
  { name: 'The garden wall', balls: 'nnn', map: ['.#....', '.#....', '.#.s.t', '##.###'] },
  { name: 'Ice lolly shelf', balls: 'nnn', map: ['.t.t.', '=====', 'I...I', 'I.k.I', '#####'] },
  { name: 'Front door', balls: 'nnb', map: ['.===.', '.#.#.', '.#.#.', '.#s#.', '#####'] },
  { name: 'Upstairs, downstairs', balls: 'nnn', map: ['..k...', '.====.', '.|..|.', '.|k.|.', '======', '#.##.#'] },
  { name: 'Whopper', balls: 'bb', map: ['..t...', '.##...', '.##.s.', '.##.#.', '.##.#t'] },
  { name: 'Two towers', balls: 'nnb', map: ['k....k', '#....#', '#....#', '#.t..#', '======', '#.##.#'] },
  { name: 'Jelly for tea', balls: 'nnn', map: ['..t..t', '..#..#', 'J.#s.#', '#.####'] },
  { name: 'Boulder on a shelf', balls: 'nnn', map: ['o.....', '==....', '||.s.t', '||.###', '##.###'] },
  { name: 'The greenhouse', balls: 'nnb', map: ['.=====', '.I...I', '.I.k.I', '.=====', '.I...I', '.I.k.I'] },
  { name: 'Family photograph', balls: 'ntt', map: ['.......', 's.k.k.c', '#######'] },
  { name: 'Marching band', balls: 'tnt', map: ['t.t.t.t', '#.#.#.#', '#.#.#.#', '#.#.#.#'] },
  { name: 'Big Barry', balls: 'bbn', map: ['...s...', '..===..', '..#.#..', '.=====.', '.#.#.#.', '.#.#.#.'] },
  { name: 'Treasure cellar', balls: 'nbbb', map: ['..##...', '.=====.', '.#...#.', '.#.k.#.', '.#t#t#.'] },
  { name: 'Domino towers', balls: 'nnb', map: ['|.|.|..', '|.|.|..', '|.|.|.s', '|.|.|.#', '#######'] },
  { name: 'Ice palace', balls: 'nnbb', map: ['..k...', '.====.', '.I..I.', '.I.kI.', '======', 'I.II.I', 'I.kI.I'] },
  { name: 'Swing bridge', balls: 'nnbb', map: ['.k.k.k.', '=======', '#.....#', '#.....#', '#..c..#', '#.###.#'] },
  { name: 'The wobbly library', balls: 'nbtb', map: ['.t.t.t.', '.=====.', '.|.|.|.', '.=====.', '.|k|k|.', '.=====.', '.|.|.|.'] },
  { name: 'Jelly castle', balls: 'nnbb', map: ['..k....', '.JJJ...', '.===...', '.#.#..s', '.#k#..J', 'JJJJJ.#'] },
  { name: 'Snow café', balls: 'nbtbb', map: ['.===..c', '.|.|..#', '.|s|.t#', '=======', '#.k.#.#'] },
  { name: 'Skyscraper', balls: 'nbbbb', map: ['..k..', '.===.', '.|.|.', '.|k|.', '=====', '#...#', '#.s.#', '=====', '#.#.#', '#k#.#'] },
  { name: 'Boulder alley', balls: 'nbbbb', map: ['.o.o...', '.====..', '.#..#.k', '.#s.#.#', '====..=', '|.k|.t#'] },
  { name: 'The Grand Snow Fort', balls: 'nbtbbb', map: ['....s.....', '...====...', 'k..|..|..k', '#..|k.|..#', '==========', '#.II..II.#', '#.I..t.I.#'] },
];
export const CHAPTERS = [['Morning snow', 0, 7], ['Afternoon sun', 7, 14], ['Pink o\'clock', 14, 20], ['Northern lights', 20, 26]];
