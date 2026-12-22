import { MORE } from './more.js';
// Little pictures to copy, 16 by 16. Each letter is a colour.
const C = { k: '#1d2350', w: '#ffffff', g: '#9aa3b8', n: '#6b4a2e', t: '#c98a4b', r: '#dc3f38', o: '#ff7f5c', y: '#f3ae22', l: '#ffe45c', G: '#2f9e5a', L: '#8bd450', b: '#3f9fdc', B: '#2b4fc4', p: '#f28bb2', v: '#7a4ad0', s: '#ffd7b0' };
const pat = (name, ...rows) => ({ name, px: rows.flatMap((r) => [...r.padEnd(16, '.').slice(0, 16)].map((x) => C[x] ?? '')) });
export const PATTERNS = [
  pat('Heart', '', '', '...rrr...rrr', '..rpprr.rrrrr', '..rpprrrrrrrr', '..rprrrrrrrrr', '..rrrrrrrrrrr', '...rrrrrrrrr', '....rrrrrrr', '.....rrrrr', '......rrr', '.......r', '', '', '', ''),
  pat('Ghost', '', '.....wwwww', '...wwwwwwwww', '..wwwwwwwwwww', '..wwkkwwwkkww', '..wwkkwwwkkww', '..wwkkwwwkkww', '..wpwwwwwwwpw', '..wwwwwkwwwww', '..wwwwkkkwwww', '..wwwwwkwwwww', '..wwwwwwwwwww', '..wwwwwwwwwww', '..ww.www.www', '..w...w...w', ''),
  pat('Toadstool', '', '.....rrrrrr', '...rrrwwrrrr', '..rrrrwwrrrrr', '.rrwwrrrrrwwrr', '.rrwwrrrrrwwrr', '.rrrrrrwwrrrrr', '.rrrrrrwwrrrrr', '..rrrrrrrrrrr', '....ssssssss', '....sksssksk', '....skssssks', '....ssspppss', '.....ssssss', '..GG.GGGGG.GG', ''),
  pat('Fish', '', '', '......yyy', '.....yyyyy', 'o...oooooooo', 'oo.ooooooooooo', 'ooooolooooowwo', 'oooolllooooowko', 'ooooolooooowwo', 'oo.ooooooooooo', 'o...oooooooo', '.....yyyyy', '......yyy', '', '', ''),
  pat('Cat', '', '..o.......o', '..oo.....oo', '..opo...opo', '..ooooooooo', '..ooooooooo', '..okkoookko', '..okkoookko', '..oooopoooo', '..oowkwkwoo', '...owwwwwo', '....ooooo....o', '...ooooooo..oo', '...owwwwwo.oo', '...ooooooooo', '...oo...oo'),
  pat('Rocket', '.......w', '......www', '.....wwwww', '.....wbbbw', '.....wbbbw', '.....wwwww', '.....rrrrr', '.....wwwww', '....rwwwwwr', '...rrwwwwwrr', '...rrrrrrrrr', '...r..ggg..r', '......lyl', '......yoy', '.......o', ''),
  pat('Cactus', '', '......GGG', '......GLG...p', '......GLG..GGG', '.GG...GLG..GLG', '.GLG..GLG..GLG', '.GLG..GLG..GLG', '.GLGGGGLGGGGLG', '.GLLLLLLLLLLGG', '..GGGGGLGGGGG', '......GLG', '......GLG', '....oooooooo', '.....tttttt', '.....tttttt', '......tttt'),
  pat('Robot', '.......y', '.......g', '...ggggggggg', '...gbbbbbbbg', '...gbkbbbkbg', '...gbbbbbbbg', '...gbkkkkkbg', '...ggggggggg', '......ggg', '..grrrrrrrrrg', '..grlrrrrrlrg', '..grrrwwwrrrg', '..grrrrrrrrrg', '....gg...gg', '....gg...gg', '...ggg...ggg'),
  ...MORE.map(([name, a, b]) => ({ ...pat(name, ...a), ...(b && { then: pat(name, ...b).px }) })),
];
