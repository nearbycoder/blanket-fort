import { PALETTES, PALETTE_KEYS } from './palettes.js';
import { MORE } from './more.js';
import { EXTRA } from './extra.js';

// Little pictures to copy, 16 by 16. Each letter is a colour from the Classic Brights palette.
export const C = Object.fromEntries(PALETTE_KEYS.map((k, i) => [k, PALETTES[0].colors[i]]));

export const CATEGORIES = [
  ['all', 'All'],
  ['moves', 'Moves'],
  ['animals', 'Animals'],
  ['ocean', 'Ocean'],
  ['food', 'Food'],
  ['nature', 'Nature'],
  ['space', 'Space'],
  ['fantasy', 'Fantasy'],
  ['vehicles', 'Vehicles'],
  ['toys', 'Toys'],
  ['seasonal', 'Seasonal'],
];

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const decode = (rows) => rows.flatMap((r) => [...r.padEnd(16, '.').slice(0, 16)].map((x) => C[x] ?? ''));
const pat = (name, cat, ...rows) => ({ id: slug(name), name, cat, px: decode(rows) });

export const PATTERNS = [
  pat('Heart', 'toys', '', '', '...rrr...rrr', '..rpprr.rrrrr', '..rpprrrrrrrr', '..rprrrrrrrrr', '..rrrrrrrrrrr', '...rrrrrrrrr', '....rrrrrrr', '.....rrrrr', '......rrr', '.......r', '', '', '', ''),
  pat('Ghost', 'fantasy', '', '.....wwwww', '...wwwwwwwww', '..wwwwwwwwwww', '..wwkkwwwkkww', '..wwkkwwwkkww', '..wwkkwwwkkww', '..wpwwwwwwwpw', '..wwwwwkwwwww', '..wwwwkkkwwww', '..wwwwwkwwwww', '..wwwwwwwwwww', '..wwwwwwwwwww', '..ww.www.www', '..w...w...w', ''),
  pat('Toadstool', 'nature', '', '.....rrrrrr', '...rrrwwrrrr', '..rrrrwwrrrrr', '.rrwwrrrrrwwrr', '.rrwwrrrrrwwrr', '.rrrrrrwwrrrrr', '.rrrrrrwwrrrrr', '..rrrrrrrrrrr', '....ssssssss', '....sksssksk', '....skssssks', '....ssspppss', '.....ssssss', '..GG.GGGGG.GG', ''),
  pat('Fish', 'ocean', '', '', '......yyy', '.....yyyyy', 'o...oooooooo', 'oo.ooooooooooo', 'ooooolooooowwo', 'oooolllooooowko', 'ooooolooooowwo', 'oo.ooooooooooo', 'o...oooooooo', '.....yyyyy', '......yyy', '', '', ''),
  pat('Cat', 'animals', '', '..o.......o', '..oo.....oo', '..opo...opo', '..ooooooooo', '..ooooooooo', '..okkoookko', '..okkoookko', '..oooopoooo', '..oowkwkwoo', '...owwwwwo', '....ooooo....o', '...ooooooo..oo', '...owwwwwo.oo', '...ooooooooo', '...oo...oo'),
  pat('Rocket', 'space', '.......w', '......www', '.....wwwww', '.....wbbbw', '.....wbbbw', '.....wwwww', '.....rrrrr', '.....wwwww', '....rwwwwwr', '...rrwwwwwrr', '...rrrrrrrrr', '...r..ggg..r', '......lyl', '......yoy', '.......o', ''),
  pat('Cactus', 'nature', '', '......GGG', '......GLG...p', '......GLG..GGG', '.GG...GLG..GLG', '.GLG..GLG..GLG', '.GLG..GLG..GLG', '.GLGGGGLGGGGLG', '.GLLLLLLLLLLGG', '..GGGGGLGGGGG', '......GLG', '......GLG', '....oooooooo', '.....tttttt', '.....tttttt', '......tttt'),
  pat('Robot', 'toys', '.......y', '.......g', '...ggggggggg', '...gbbbbbbbg', '...gbkbbbkbg', '...gbbbbbbbg', '...gbkkkkkbg', '...ggggggggg', '......ggg', '..grrrrrrrrrg', '..grlrrrrrlrg', '..grrrwwwrrrg', '..grrrrrrrrrg', '....gg...gg', '....gg...gg', '...ggg...ggg'),
  ...[...MORE, ...EXTRA].map(([name, cat, a, b]) => ({ ...pat(name, cat, ...a), ...(b && { then: decode(b) }) })),
];
