// More to copy. half() is one side of a picture that is the same on both sides. The ones with a second picture move when both are done.
export const half = (...rows) => rows.map((r) => { const a = r.padEnd(8, '.').slice(0, 8); return a + [...a].reverse().join(''); });
export const swap = (rows, at, ...others) => rows.map((r, i) => others[i - at] ?? r);

const FLY = half('', '.....k', '......k', '.vvv...k', 'vpppv..k', 'vppwpv.k', 'vpwwpvvk', 'vppwppvk', '.vppppvk', '..vvvvvk', '.voooovk', '.vollovk', '.vollovk', '..vvvv.k', '', '');
const FROG = half('', '', '..LLL', '.LwwwL', '.LwkwLLL', '.LwwwLLL', '.LLLLLLL', 'LLLLLLLL', 'LpkLLLLL', 'LLLkkkkk', '.LLLLLLL', '..Glllll', '.LGlllll', 'LLGLllll', 'LLLGLLLL', 'GG.GG');
const OCTO = half('', '....vvvv', '..vvvvvv', '.vvvvvvv', '.vvvvvvv', '.vvwwvvv', '.vvwkvvv', '.vvwkvvv', '.vvvvvvv', '.vpvvvkv', '.vvvvvvk', '..vvvvvv', '.vv.vv.v', 'vv.vv.vv', 'v..v..v', 'vv.vv.vv');
const CRAB = half('', '', '', 'rr', 'r.r..w', 'rrr..k', '.r...r', '.rr.rrrr', '..rrrrrr', '..rrkrrr', '..rrrkkk', '..rrrrrr', '.r.rrrrr', 'r.r.r', '..r.r', '');
const DINO = ['', '........GGGGG', '........GkGGGG', '........GGGGGG', '........GGGGww', 'L.......GGG', 'GL.....GGGGG', 'GGL...GGGGGG.G', 'GGGGGGGGGGGGGG', '.GGGGGGGLLL', '..GGGGGLLLG', '...GGGGLLGG', '....GGGGGG', '....GG..GG', '....G....G', '....GG...GG'];
const DUCK = ['', '......llll', '.....llllll', '.....lllklloo', '.....lllllloooo', '.....llllllo', 'l.....llll', 'll...llllll', 'llllllllllll', 'lllyyyylllll', '.lllyyylllll', '..lllllllll', 'bbbbbbbbbbbbbbbb', 'bwwbbbbwwbbbbwwb', 'bbbbbbbbbbbbbbbb', ''];

export const MORE = [
  ['Butterfly', 'nature', FLY, half('', '.....k', '......k', '....vv.k', '...vpv.k', '...vppvk', '...vwpvk', '...vwpvk', '...vppvk', '....vvvk', '...voovk', '...vlovk', '...vlovk', '....vv.k', '', '')],
  ['Frog', 'animals', FROG, half('..LLL', '.LwwwL', '.LwkwLLL', '.LwwwLLL', '.LLLLLLL', 'LLLLLLLL', 'LpkLLLLL', 'LLLkkkkk', '.LLLLLLL', '..Glllll', '..Glllll', '..GLllll', '.LL.LLLL', 'LL', 'L', 'GG')],
  ['Octopus', 'ocean', OCTO, swap(OCTO, 12, ...half('..vv.vv', '.vv.vv.v', 'vv.vv.vv', ''))],
  ['Crab', 'ocean', CRAB, half('', 'rr', 'r.r', 'rrr..w', '.r...k', '.r...r', '.r...r', '..r.rrrr', '..rrrrrr', '..rrkrrr', '..rrrkkk', '..rrrrrr', '.r.rrrrr', '.r.r.r', '.r.r.r', '')],
  ['Dinosaur', 'fantasy', DINO, swap(DINO, 13, '....GGGG', '...GG..G', '..GG...GG')],
  ['Duck', 'animals', DUCK, ['', '', ...DUCK.slice(1, 11), 'bbbbbbbbbbbbbbbb', 'bbbwwbbbbwwbbbbb', 'bbbbbbbbbbbbbbbb', '']],
  ['Snail', 'nature', ['', '....ooooo', '...oyyyyyo...k.k', '..oyoooooyo..k.k', '..oyoyyyoyo..s.s', '..oyoyoyoyo..sss', '..oyoyooyyo..sks', '..oyoyyyyoo..sss', '..oyooooooo.ssss', '...oyyyyyo..ssp', 'ss..oooooo.sss', '.sssssssssssss', '..ssssssssssss', '...sssssssss', '', '']],
  ['Owl', 'animals', half('..n', '..nn...n', '..nnnnnn', '.nnwwwnn', '.nwwwwwn', '.nwwkkwn', '.nwwkkwy', '.nwwwwwy', '.nnwwwnn', '.ntnnnnn', 'nntsssss', 'nntstsst', 'nntsssss', '.nntstst', '..nnnnnn', '....yy')],
  ['Ladybird', 'nature', half('', '....k', '.....k', '.....kkk', '....kwkk', '...rkkkk', '..rrrrrk', '.krrkrrk', '..rkkkrk', '.krrkrrk', '..rrrrrk', '.krkkrrk', '..rkkrrk', '...rrrrk', '....rrrk', '')],
  ['Snowman', 'seasonal', half('....kkkk', '....kkkk', '....rrrr', '..kkkkkk', '....wwww', '...wwkww', '...wwwwo', '...wpwww', '....wkkk', '..rrrrrr', '..wwwrww', 'n.wwwwwk', '.nwwwwww', '..wwwwwk', '..wwwwww', '...wwwww')],
  ['Sunflower', 'nature', half('....yy', '.yy.yyyy', '.yyyynnn', '..yynnnn', 'yyynnknn', 'yyynnknn', '..yynnnn', '.yyynnkk', '.yy.ynnn', '....yyyy', '.....y.G', '.GG....G', '.GLGG..G', '..GLLG.G', '...GGGGG', '.......G')],
  ['Cupcake', 'food', half('.......r', '......rr', '.....ppp', '....pppp', '...pplpp', '..pppppp', '..pwpppb', '.ppppppp', '.pppGppp', 'pppppppl', 'pppppppp', '.ytytyty', '.ytytyty', '..tytyty', '..tytyty', '..tttttt')],
  ['Ice cream', 'food', half('.......r', '....pppp', '...ppwpp', '...ppppp', '..pppppp', '..ssspsp', '..ssssss', '..tttttt', '...ytyty', '...tytyt', '....ytyt', '....tyty', '.....tyt', '.....yty', '......ty', '.......t')],
  ['Sailing boat', 'vehicles', ['........n', '........nrr', '.......wn', '......wwnw', '.....wwwnww', '....wwwwnwww', '...wwwwwnwwww', '..wwwwwwnwwwww', '........n', '.oooooooooooooo', '..ooowoowoowoo', '...ooooooooooo', 'bb.bbb..bbb..bb', 'bbbbbbbbbbbbbbbb', 'bbbwwbbbbwwbbbbb', 'bbbbbbbbbbbbbbbb']],
];
