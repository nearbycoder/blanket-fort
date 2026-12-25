// Seventy-eight forts, drawn with letters. Rows go from the top down, and the bottom row stands on the snow.
// #  snow block   I  ice, which shatters   J  jelly, which bounces   |  thin pillar   []  long block   ==  plank   o  big snow boulder
// t  tin          s  snowman               c  scarecrow              k  little snowman
// balls: n ordinary, b whopper, t triple (tap while it flies)
export const LEVELS = [
  // ---- Chapter 1: Morning snow (1-7)
  { name: 'Three tins', balls: 'nnn', map: ['t.t.t', '#####'] },
  { name: 'Good morning, Gerald', balls: 'nnn', map: ['.s.', '###'] },
  { name: 'Tin mountain', balls: 'nnn', map: ['..t..', '.===.', 't#.#t', '=====', '#.#.#'] },
  { name: 'Scarecrows on holiday', balls: 'nnn', map: ['......', 'c..c..', '##.##t'] },
  { name: 'The garden wall', balls: 'nnn', map: ['.#....', '.#....', '.#.s.t', '##.###'] },
  { name: 'Ice lolly shelf', balls: 'nnn', map: ['.t.t.', '=====', 'I...I', 'I.k.I', '#####'] },
  { name: 'Front door', balls: 'nnb', map: ['.===.', '.#.#.', '.#.#.', '.#s#.', '#####'] },

  // ---- Chapter 2: Afternoon sun (8-14)
  { name: 'Upstairs, downstairs', balls: 'nnn', map: ['..k...', '.====.', '.|..|.', '.|k.|.', '======', '#.##.#'] },
  { name: 'Whopper', balls: 'bb', map: ['..t...', '.##...', '.##.s.', '.##.#.', '.##.#t'] },
  { name: 'Two towers', balls: 'nnb', map: ['k....k', '#....#', '#....#', '#.t..#', '======', '#.##.#'] },
  { name: 'Jelly for tea', balls: 'nnn', map: ['..t..t', '..#..#', 'J.#s.#', '#.####'] },
  { name: 'Boulder on a shelf', balls: 'nnn', map: ['o.....', '==....', '||.s.t', '||.###', '##.###'] },
  { name: 'The greenhouse', balls: 'nnb', map: ['.=====', '.I...I', '.I.k.I', '.=====', '.I...I', '.I.k.I'] },
  { name: 'Family photograph', balls: 'ntt', map: ['.......', 's.k.k.c', '#######'] },

  // ---- Chapter 3: Pink o'clock (15-20)
  { name: 'Marching band', balls: 'tnt', map: ['t.t.t.t', '#.#.#.#', '#.#.#.#', '#.#.#.#'] },
  { name: 'Big Barry', balls: 'bbn', map: ['...s...', '..===..', '..#.#..', '.=====.', '.#.#.#.', '.#.#.#.'] },
  { name: 'Treasure cellar', balls: 'nbbb', map: ['..##...', '.=====.', '.#...#.', '.#.k.#.', '.#t#t#.'] },
  { name: 'Domino towers', balls: 'nnb', map: ['|.|.|..', '|.|.|..', '|.|.|.s', '|.|.|.#', '#######'] },
  { name: 'Ice palace', balls: 'nnbb', map: ['..k...', '.====.', '.I..I.', '.I.kI.', '======', 'I.II.I', 'I.kI.I'] },
  { name: 'Swing bridge', balls: 'nnbb', map: ['.k.k.k.', '=======', '#.....#', '#.....#', '#..c..#', '#.###.#'] },

  // ---- Chapter 4: Northern lights (21-26)
  { name: 'The wobbly library', balls: 'nbtb', map: ['.t.t.t.', '.=====.', '.|.|.|.', '.=====.', '.|k|k|.', '.=====.', '.|.|.|.'] },
  { name: 'Jelly castle', balls: 'nnbb', map: ['..k....', '.JJJ...', '.===...', '.#.#..s', '.#k#..J', 'JJJJJ.#'] },
  { name: 'Snow café', balls: 'nbtbb', map: ['.===..c', '.|.|..#', '.|s|.t#', '=======', '|.k.#.#'] },
  { name: 'Skyscraper', balls: 'nbbbb', map: ['..k..', '.===.', '.|.|.', '.|k|.', '=====', '#...#', '#.s.#', '=====', '#.#.#', '#k#.#'] },
  { name: 'Boulder alley', balls: 'nbbbb', map: ['.o.o...', '.====..', '.#..#.k', '.#s.#.#', '====..=', '|.k|.t#'] },
  { name: 'The Grand Snow Fort', balls: 'nbtbbb', map: ['....s.....', '...====...', 'k..|..|..k', '#..|k.|..#', '==========', '#.II..II.#', '#.I..t.I.#'] },

  // ---- Chapter 5: Igloo Village (27-39)
  { name: 'Cosy igloo', balls: 'nnb', map: ['..[]..', '======', 'I....I', 'I.kk.I', '######'] },
  { name: 'Twin igloos', balls: 'ntnb', map: ['.[]...[].', '====.====', 'I..I.I..I', 'I.kItI.kI', '#########'] },
  { name: 'Gingerbread hut', balls: 'nbt', map: ['..J..J..', '.======.', '.#.t..#.', '.#....#.', 'J#.s..#J'] },
  { name: 'Village well', balls: 'nnb', map: ['..t....', '.===...', '.|.|...', '.|t|...', '.===...', '.|.|..c', '.|k|..#', '#######'] },
  { name: 'Snow bakery', balls: 'ntbb', map: ['..t.t..', '.=====.', '.I.t.I.', '.=====.', '.|...|.', '.|k.s|.', '#######'] },
  { name: 'Chimney sweep', balls: 'nnb', map: ['.#.....', '.#.....', '.#..t..', '==.===.', '##.|.|.', '##.|k|t', '#######'] },
  { name: 'Sled shed', balls: 'nbt', map: ['.o......', '===.....', '|.|.....', '===.===.', 'I.I.I.I.', 'I.I.IkIt', '########'] },
  { name: 'Lantern street', balls: 'tntb', map: ['t..t..t.', '|..|..|.', '|..|..|.', '|.k|.k|.', '########'] },
  { name: 'Jelly sweetshop', balls: 'nbtb', map: ['.t...t..', '.=====..', '.J...J..', '=======.', 'I.k.k.I.', 'JJJJJJJ.'] },
  { name: 'Igloo duplex', balls: 'nbnb', map: ['..[]..', '.====.', '.I.kI.', '.====.', '.I..I.', 'IIktII', '######'] },
  { name: 'Snowball market', balls: 'nbtb', map: ['o..o..o', '=======', '|t.|t.|', '=======', 'I.k.k.I', '#######'] },
  { name: 'Post office', balls: 'nbtb', map: ['..[].[]..', '.=======.', '.#..t..#.', '.=======.', '.#.....#.', '.#.....#.', '.#.k..c#.', '#########'] },
  { name: 'Village hall', balls: 'nbtbb', map: ['...t....', '..===...', '..|.|...', '.======.', '.I....I.', '|Ik.ktI|', '========', '|..II..|'] },

  // ---- Chapter 6: Glacier Crossing (40-52)
  { name: 'Ice bridge', balls: 'nnb', map: ['.k.t.t.k.', '====.====', 'I..I.I..I', 'I.kI.Ik.I', '#########'] },
  { name: 'Glacier arch', balls: 'nbt', map: ['..[]..', '.====.', '.I..I.', '##..##', '##.s##', '######'] },
  { name: 'Frozen lighthouse', balls: 'nnb', map: ['..t..', '.===.', '.I.I.', '.===.', '.#.#.', '.I.I.', '.#k#.'] },
  { name: 'Ski lodge', balls: 'ntbb', map: ['.t...t..', '========', '|..k...|', '========', '#.....#.', '#..s..#.', '#######.'] },
  { name: 'Sled ramp', balls: 'ntb', map: ['o.......', '[]......', '##o.....', '####t.k.', '########'] },
  { name: 'Crystal viaduct', balls: 'ntbb', map: ['k..t..k', '=======', 'I..I..I', 'I.kIt.I', '#######'] },
  { name: 'Avalanche shelf', balls: 'nnb', map: ['.o...o.', '.=====.', '.I...I.', '.I...I.', 'IIk.kII', '#######'] },
  { name: 'Ski-jump tower', balls: 'ntbb', map: ['.o......', '===.....', '|.|.....', '===.===.', 'I.I.I.I.', '|k|t|k|.', '########'] },
  { name: 'Frost gatehouse', balls: 'nbtb', map: ['..[]....', '.====...', '.#..#...', '.#..#...', '.#..#..c', '##..##.#'] },
  { name: 'Icicle pier', balls: 'tntb', map: ['.t.k.t.k', '========', '.I.I.I.I', '.I.I.I.I', '.#.#.#.#'] },
  { name: 'Toboggan chute', balls: 'nbtb', map: ['.o......', '===.....', '|.|..o..', '===.===.', '|.|.|.|J', '|k|.|t|J', '########'] },
  { name: 'Twin lighthouses', balls: 'ntbb', map: ['t.....t', '===.===', 'I.I.I.I', '===.===', '|.|.|.|', '|k|t|k|'] },
  { name: 'Glacier canyon', balls: 'nbtbb', map: ['...o....', '.======.', '.I....I.', '.I.k..I.', '========', '.I.t..I.', '########'] },

  // ---- Chapter 7: Snowball Citadel (53-65)
  { name: 'Snowball pyramid', balls: 'nbbb', map: ['...t...', '..===..', '..#.#..', '.=====.', '.#...#.', '##.s.##', '#######'] },
  { name: 'Twin towers', balls: 'ntbb', map: ['.t.....t.', '.===.===.', '.|.|.|.|.', '.|k|.|k|.', '.===.===.', '.I.ItI.I.', '#########'] },
  { name: 'Royal keep', balls: 'nbtbb', map: ['..[]..[]..', '.========.', '.I......I.', '.#......#.', '.#.k..s.#.', '##########'] },
  { name: 'Jelly bastion', balls: 'nbtb', map: ['..k..k..', '.======.', '.#....#.', '.#.t..#.', '========', 'J..JJ..J'] },
  { name: 'Drawbridge gate', balls: 'ntbb', map: ['.t......', '===.....', 'I.I.....', '===.===.', 'I.I.|.|.', 'I.I.|k|t', '########'] },
  { name: 'Catapult parapet', balls: 'tntbb', map: ['o..k..o..', '=========', 'I..I..I..', '|.t|.t|.k', '#########'] },
  { name: 'Domino battlements', balls: 'nbtb', map: ['|.|.|.|...', '|.|.|.|...', '|.|.|.|..t', '|.|.|.|s.#', '##########'] },
  { name: 'Scarecrow barracks', balls: 'tbtb', map: ['........', 'c..c..c.', '========', 'I.kI.kI.', '########'] },
  { name: 'Glass conservatory', balls: 'ntbb', map: ['..k..k..', '.======.', '.I.II.I.', '.======.', '.I....I.', '#I.t..I#', '########'] },
  { name: 'Boulder treasury', balls: 'nbtbb', map: ['.o..o..o.', '.=======.', '.I.....I.', '.#t.k.t#.', '.#######.'] },
  { name: 'Double pyramid', balls: 'nbtbb', map: ['.k.....k.', '=========', 'I.I...I.I', '===...===', '|t|...|t|'] },
  { name: 'Citadel courtyard', balls: 'nbtbbb', map: ['.t......t.', '===....===', '|.|.k..|.|', '===.==.===', 'I.I.JJ.I.I', '|k|.JJ.|k|', '##########'] },
  { name: 'The Snow King\'s Keep', balls: 'nbtbbb', map: ['...[]...', '..====..', 't.|..|.t', '========', 'I.I..I.I', '|k|s.|k|', '########'] },

  // ---- Chapter 8: Aurora Peak (66-78)
  { name: 'Aurora observatory', balls: 'ntbb', map: ['..[]..', '.====.', '.I.kI.', '.====.', '.|..|.', '.|..|.', '##s.##', '######'] },
  { name: 'Avalanche trap', balls: 'ntbb', map: ['.o....o.', '===..===', 'I.I..I.I', '===..===', 'I.I..I.I', '|k|tt|k|'] },
  { name: 'Starlight spire', balls: 'nbtb', map: ['..t..', '.===.', '.|.|.', '.===.', '.IkI.', '.===.', '.|.|.', 'IIkII', '#####'] },
  { name: 'Frost cathedral', balls: 'nbtbb', map: ['...t...', '..===..', 'k.I.I.k', '=======', 'I.....I', 'I.....I', 'I.kck.I', '#######'] },
  { name: 'Comet bounce', balls: 'nbtb', map: ['.o......', '===.....', 'J.J..t..', '===.===.', '#.#.|.|.', 'J.#.|k|.', '########'] },
  { name: 'Glacier fortress', balls: 'ntbbb', map: ['.[]...[]..', '.========.', '.I.k..k.I.', '.========.', '.I......I.', 'II.t.kt.II', '##########'] },
  { name: 'Midnight belfry', balls: 'nbtbb', map: ['.t.t..', '=====.', '|...|.', '=====.', '|t.t|.', '=====.', '|.k.|.', '#####.'] },
  { name: 'Twin observatories', balls: 'nbtbbb', map: ['.[]....[].', '====..====', 'I.kI..I.kI', '==========', '|..|..|..|', '|..|t.|..|', '##########'] },
  { name: 'Snowball vault', balls: 'tbtbb', map: ['..====..', '.II..II.', '.======.', '.I.kk.I.', '.======.', '.|t..t|.', '.######.'] },
  { name: 'Crystal labyrinth', balls: 'nbtbbb', map: ['.k..t..k.', '=========', 'I.I.J.I.I', '=========', 'I.t.k.t.I', 'J.IIIII.J'] },
  { name: 'Aurora bridge', balls: 'nbtbbb', map: ['.o..k..o..', '==========', '.I..I..I..', '==========', '.|k.|t.|k.', '##########'] },
  { name: 'Avalanche citadel', balls: 'nbtbbb', map: ['o..o..o..o', '==========', 'I..I..I..I', '==========', '|.k|t.|k.|', '##########'] },
  { name: 'The Polar Crown', balls: 'nbtbbb', map: ['....[]....', '...====...', 'o..I..I..o', '==========', '|.k|..|k.|', '==========', 'I..I..I..I', 'Jt.|s.|.tJ', '##########'] },
];
export const CHAPTERS = [
  ['Morning snow', 0, 7],
  ['Afternoon sun', 7, 14],
  ['Pink o\'clock', 14, 20],
  ['Northern lights', 20, 26],
  ['Igloo Village', 26, 39],
  ['Glacier Crossing', 39, 52],
  ['Snowball Citadel', 52, 65],
  ['Aurora Peak', 65, 78],
];
