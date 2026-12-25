// Hungry customers, seen over the counter. About 150 wide, middle of the face at 0,0.
const I = '#2a1c3d', W = '#fff';
export const FOLK_COLOURS = {
  bear: '#b98352', cat: '#f0a24a', crab: '#f0604c', rabbit: '#e6dff5', dog: '#e8d6b4', mouse: '#c5bfce', duck: '#ffd93b', sheep: '#fff', owl: '#a5764c', frog: '#6cc24a', snail: '#ffc98a', ghost: '#f4f0ff', robot: '#a9b8d6', knight: '#c9d2e8', dragon: '#ff8f6b', penguin: '#3b4a7a', lizard: '#8fd05a', monkey: '#a86a42', alien: '#8df0a0',
  fox: '#eb7838', panda: '#f8f8fc', koala: '#a8b0be', lion: '#f0b64a', tiger: '#f49038', elephant: '#9cb0cc', giraffe: '#ffd45e', hippo: '#9a84b8', zebra: '#f4f4fa', pig: '#ffb4c8', cow: '#f8f4ee', goat: '#e8dcc8', chicken: '#fff8ea', bee: '#ffd63a', butterfly: '#d89af8', octopus: '#ee72a8', whale: '#5ca4e0', shark: '#7e9cb8', turtle: '#64b868',
  hedgehog: '#b08460', squirrel: '#d87e42', raccoon: '#a4a6b4', otter: '#9c6e4a', badger: '#f0f0f4', walrus: '#8c6858', polarbear: '#f4f9ff', camel: '#e4b872', dino: '#5ec884', unicorn: '#fff0fb', wizard: '#ffe0c4', pirate: '#f0c8a4', astronaut: '#e8eef8', mermaid: '#ffd6be', gnome: '#ffdbb8', monster: '#82d8b8', snowman: '#f6fbff', cactusfolk: '#62b862', cloudling: '#eef6ff',
};
const C = FOLK_COLOURS;
const COAT = ['#e8604c', '#3f9fdc', '#2fb98a', '#9a6cf0', '#ffb02e', '#ff7fae', '#58c4d8', '#e88a3c', '#74c458', '#d45c96', '#5a70d8', '#f0c83a'];
export function drawFolk(p, k, s) {
  const { c } = p, col = C[k] ?? '#f0a24a', t = s.t + s.n * 3, m = s.mood, b = Math.sin(t * 2.6) * 3, blink = (t * .7) % 3.1 < .12, hop = s.hop ? -Math.abs(Math.sin(t * 9)) * 30 : 0;
  c.save(); c.translate(0, b + hop);
  if (k === 'snail' || k === 'turtle') p.at(54, 34, () => { p.ball(0, 0, 52, 50, k === 'turtle' ? '#3f8a4c' : '#9a6cf0'); p.path('M-6 6C-6 -14 24 -14 24 8C24 32 -28 34 -28 0C-28 -30 8 -40 30 -28', null, k === 'turtle' ? '#7fd078' : '#d9c6ff', 7); });
  if (k === 'dragon' || k === 'butterfly' || k === 'bee') for (const q of [-1, 1]) p.at(q * 50, 56, () => {
    if (k === 'dragon') p.path('M0 10C10 -40 50 -66 86 -52C74 -40 78 -26 70 -14C58 -18 50 -8 46 4C34 -4 20 4 0 10Z', '#ffc26b');
    else if (k === 'butterfly') { p.ball(36, -34, 34, 24, '#ff88d0', -.3); p.ball(30, 0, 26, 20, '#ffd23a', .3); p.dot(40, -34, 10, 10, '#fff8'); }
    else { p.ball(32, -26, 28, 16, '#dff6ffbb', -.3); }
  }, { sx: q, sy: 1, rot: q * Math.sin(t * (k === 'bee' ? 18 : 4)) * .14 });
  if (k === 'lion') for (let i = 0; i < 12; i++) { const a = i * .5236; p.ball(Math.cos(a) * 58, Math.sin(a) * 54 - 2, 22, 22, '#c86824'); }
  if (k === 'hedgehog') for (let i = 0; i < 9; i++) p.at(0, 0, () => p.path('M-12 -46L0 -76L12 -46Z', '#785038'), { rot: (i - 4) * .28 });
  if (k === 'octopus') for (const q of [-1, 1]) { p.curve(q * 36, 70, q * 82, 84, q * 92, 54 + Math.sin(t * 4 + q) * 8, col, 16); p.curve(q * 48, 110, q * 88, 128, q * 98, 98 + Math.cos(t * 4 + q) * 8, col, 15); }
  // coat
  const coatCol = COAT[s.n % COAT.length];
  if (k === 'ghost' || k === 'snowman' || k === 'cloudling') { p.path('M-64 0C-64 -84 64 -84 64 0V170H-64Z', col); if (k === 'snowman') for (const y of [76, 108]) p.dot(0, y, 7, 7, I); }
  else if (k === 'astronaut') { p.path('M-40 46Q-82 60 -84 190H84Q82 60 40 46Z', '#ffffff'); p.box(-26, 72, 52, 34, 8, '#cfd8ec'); p.dot(-10, 88, 5, 5, '#e8483a'); p.dot(8, 88, 5, 5, '#58c47a'); }
  else { p.path('M-34 46Q-78 60 -82 190H82Q78 60 34 46Z', k === 'wizard' ? '#4a3a98' : k === 'mermaid' ? '#42c4b4' : coatCol); p.path('M0 56V190', null, '#ffffff60', 4); for (const y of [84, 116]) p.dot(9, y, 5, 5, '#ffffffd0'); if (k === 'wizard') for (const [x, y] of [[-32, 92], [32, 118], [-22, 140]]) p.dot(x, y, 6, 6, '#ffd84a'); }
  const wave = s.wave ? -1.9 + Math.sin(t * 12) * .4 : -.3 - m * .3; p.at(62, 76, () => { p.ball(16, 0, 32, 14, k === 'astronaut' ? '#fff' : coatCol); p.ball(46, 0, 13, 13, k === 'ghost' ? '#f4f0ff' : col); }, { rot: wave });
  const ear = (x, y, rx, ry, f, inn, r = 0) => { p.ball(x, y, rx, ry, f, r); if (inn) p.dot(x, y + 2, rx * .55, ry * .6, inn, r); };
  if (['bear', 'monkey', 'polarbear', 'otter', 'hippo', 'lion', 'tiger'].includes(k)) for (const q of [-1, 1]) k === 'monkey' ? ear(q * 62, -4, 18, 20, col, '#f6d3ac') : ear(q * 42, -44, 19, 19, col, k === 'polarbear' ? '#d8e8f8' : '#f0d9b8');
  if (k === 'panda' || k === 'badger') for (const q of [-1, 1]) ear(q * 44, -44, 20, 20, '#363048', k === 'badger' ? '#fff' : null);
  if (k === 'koala') for (const q of [-1, 1]) ear(q * 54, -22, 26, 26, col, '#f2eef4');
  if (k === 'elephant') for (const q of [-1, 1]) ear(q * 66, 2, 34, 42, col, '#d8c4d8', q * .15);
  if (k === 'mouse' || k === 'squirrel' || k === 'raccoon') for (const q of [-1, 1]) ear(q * 46, -42, k === 'mouse' ? 30 : 20, k === 'mouse' ? 30 : 22, col, '#ffc9d8');
  if (k === 'rabbit') for (const q of [-1, 1]) ear(q * 24, -84, 16, 48, col, '#ffc9d8', q * .16 + Math.sin(t * 2 + q) * .05);
  if (k === 'cat' || k === 'fox' || k === 'pig' || k === 'zebra' || k === 'unicorn') for (const q of [-1, 1]) p.at(q * 34, -40, () => { p.path('M-22 16Q-8 -30 8 -38Q22 -14 24 20Z', col); p.path('M-8 8Q-2 -14 6 -22Q12 -6 13 10Z', '#ffc9b8'); }, { sx: q, sy: 1 });
  if (k === 'owl') for (const q of [-1, 1]) p.at(q * 36, -38, () => p.path('M-14 12L12 -30L20 14Z', '#6f4a2c'), { sx: q, sy: 1 });
  if (k === 'cow' || k === 'goat') for (const q of [-1, 1]) { p.curve(q * 28, -42, q * 40, -68, q * 32, -74, '#e8d8b0', 9); ear(q * 52, -24, 18, 10, col, '#ffc4d0', q * .3); }
  if (k === 'giraffe') for (const q of [-1, 1]) { p.line([[q * 20, -44], [q * 24, -76]], '#c88034', 7); p.ball(q * 24, -80, 9, 9, '#8a5228'); ear(q * 50, -30, 18, 9, col, '#fff2b0', q * .3); }
  if (k === 'unicorn') p.path('M-12 -46L0 -100L12 -46Z', '#ffd84a');
  if (k === 'chicken') p.path('M-18 -48q2 -24 12 -14q6 -22 14 -6q12 -12 8 18z', '#e83a4a');
  if (k === 'shark') p.path('M-14 -46Q0 -88 18 -46Z', '#62809c');
  if (k === 'whale') { p.curve(0, -52, -16, -84, -26, -78, '#7fd8ff', 6); p.curve(0, -52, 16, -84, 26, -78, '#7fd8ff', 6); }
  if (k === 'frog') for (const q of [-1, 1]) p.ball(q * 30, -44, 23, 22, col);
  if (k === 'crab') for (const q of [-1, 1]) { p.line([[q * 22, -40], [q * 26, -66]], col, 8); p.ball(q * 26, -72, 14, 14, W); p.at(q * 92, 20 + Math.sin(t * 5 + q) * 5, () => { p.ball(0, 0, 26, 22, col); p.path('M2 -4L26 -20L20 2Z', '#5a1a20'); }, { sx: q, sy: 1 }); }
  if (k === 'snail') for (const q of [-1, 1]) { p.curve(q * 16, -36, q * 20, -70, q * 32, -84, col, 9); p.ball(q * 32, -88, 13, 13, W); }
  if (k === 'alien' || k === 'bee' || k === 'butterfly') for (const q of [-1, 1]) { p.curve(q * 18, -46, q * 26, -76, q * 40, -80 + b, k === 'alien' ? col : I, 5); p.ball(q * 42, -82 + b, 8, 8, k === 'bee' ? '#ffd23a' : '#ff7fd0'); }
  if (k === 'robot') { p.line([[0, -44], [0, -74]], '#6c7ba6', 6); p.ball(0, -80, 10, 10, Math.sin(t * 5) > 0 ? '#ff6b6b' : '#a93838'); }
  if (k === 'dragon' || k === 'monster') for (const q of [-1, 1]) p.at(q * 32, -44, () => p.path('M-9 6Q-4 -26 14 -34Q14 -10 10 8Z', '#ffe9b8'), { sx: q, sy: 1 });
  if (k === 'lizard' || k === 'dino') for (let i = 0; i < 5; i++) p.at(0, 0, () => p.path('M-10 -48L0 -74L10 -48Z', k === 'dino' ? '#ffd23a' : '#ff9d4a'), { rot: (i - 2) * .32 });
  if (k === 'sheep' || k === 'cloudling') for (let i = 0; i < 11; i++) { const a = 2.6 + i * .42; p.ball(Math.cos(a) * 54, Math.sin(a) * 50 - 4, 22, 22, W); }
  if (k === 'cactusfolk') { p.ball(-12, -56, 12, 12, '#ff6fae'); p.ball(12, -56, 12, 12, '#ff8cc4'); p.ball(0, -64, 12, 12, '#ffd23a'); }
  if (k === 'mermaid') p.path('M-64 4Q-68 -66 0 -66Q68 -66 64 4Q56 46 44 64H-44Q-56 46 -64 4Z', '#ff7098');
  // face
  if (k === 'robot') { p.box(-58, -46, 116, 92, 22, col); p.box(-44, -26, 88, 42, 17, I); }
  else if (k === 'knight') { p.ball(0, 0, 60, 58, col); p.path('M0 -60Q-6 -100 34 -98Q22 -82 40 -76Q14 -78 6 -58Z', '#e8604c'); p.box(-48, -18, 96, 34, 14, I); }
  else if (k === 'astronaut') { p.ball(0, 0, 62, 60, '#ffffff'); p.ball(0, -2, 46, 40, '#3a4a82'); }
  else if (k !== 'ghost' && k !== 'snowman' && k !== 'cloudling') p.ball(0, 0, k === 'crab' || k === 'whale' ? 74 : 60, k === 'sheep' ? 46 : k === 'crab' || k === 'frog' ? 48 : 54, k === 'sheep' ? '#4a4458' : col);
  // face markings & accessories
  if (k === 'dog') { for (const q of [-1, 1]) p.at(q * 50, -30, () => p.ball(q * 8, 26, 18, 36, '#9b6b43', q * -.2), { rot: q * Math.sin(t * 4) * .06 }); p.dot(24, -12, 21, 21, '#9b6b43'); }
  if (k === 'penguin' || k === 'whale' || k === 'shark') for (const q of [-1, 1]) p.dot(q * 20, k === 'penguin' ? 4 : 24, 26, k === 'penguin' ? 32 : 20, W);
  if (k === 'owl') for (const q of [-1, 1]) p.dot(q * 23, -4, 27, 27, '#f3dfc0');
  if (k === 'monkey') { for (const q of [-1, 1]) p.dot(q * 20, -6, 24, 24, '#f6d3ac'); p.dot(0, 20, 35, 25, '#f6d3ac'); }
  if (k === 'bear' || k === 'dog' || k === 'polarbear' || k === 'otter' || k === 'lion' || k === 'tiger') p.dot(0, 20, 28, 20, k === 'polarbear' ? '#d8e8f8' : '#f6e4c8');
  if (k === 'fox' || k === 'squirrel') { p.dot(-32, 20, 28, 22, W); p.dot(32, 20, 28, 22, W); }
  if (k === 'panda') for (const q of [-1, 1]) p.dot(q * 24, -4, 18, 16, '#363048', q * -.3);
  if (k === 'raccoon') p.box(-54, -22, 108, 30, 14, '#464258');
  if (k === 'badger') for (const q of [-1, 1]) p.box(q * 26 - 12, -46, 24, 84, 10, '#363048');
  if (k === 'cow') p.dot(-28, -24, 22, 18, '#4a3a58', .3);
  if (k === 'zebra' || k === 'tiger' || k === 'bee') for (const x of [-20, 0, 20]) p.line([[x, -50], [x * .7, -30]], k === 'tiger' ? '#5a2e16' : I, 7);
  if (k === 'giraffe') for (const [x, y] of [[-28, -24], [24, -28], [-34, 16]]) p.dot(x, y, 9, 8, '#c87e34');
  if (k === 'cat') for (const x of [-16, 0, 16]) p.line([[x, -50], [x * .8, -34]], '#c4702a', 6);
  if (k === 'elephant') p.curve(0, 12, 24, 34, 42, 14 + Math.sin(t * 3) * 6, col, 18);
  if (k === 'walrus') { p.ball(-16, 20, 18, 14, '#b89480'); p.ball(16, 20, 18, 14, '#b89480'); p.path('M-16 28L-12 56L-6 28ZM6 28L12 56L16 28Z', '#fff8e8'); }
  if (k === 'wizard' || k === 'gnome') { p.path('M-46 -42Q0 -54 46 -42L0 -116Z', k === 'wizard' ? '#5844b0' : '#e8483a'); if (k === 'wizard') p.dot(0, -76, 8, 8, '#ffd84a'); if (k === 'gnome') p.path('M-40 18Q0 76 40 18Q0 30 -40 18Z', W); }
  if (k === 'pirate') { p.path('M-56 -36Q0 -84 56 -36Z', '#363048'); p.dot(0, -54, 8, 8, W); p.line([[-50, -24], [50, -10]], I, 4); p.dot(-24, -6, 15, 14, I); }
  if (k === 'snowman') { p.box(-34, -92, 68, 42, 6, '#363048'); p.box(-48, -54, 96, 10, 4, '#363048'); p.box(-34, -60, 68, 8, 2, '#e8483a'); }
  // eyes
  const high = k === 'frog' ? -46 : k === 'crab' ? -72 : k === 'snail' ? -88 : -6, ex = { frog: 30, crab: 26, snail: 32, alien: 0 }[k] ?? 24, eyes = k === 'alien' ? [-1, 0, 1] : [-1, 1];
  for (const q of eyes) {
    if (k === 'pirate' && q === -1) continue;
    const x = k === 'alien' ? q * 30 : q * ex, y = high - (k === 'alien' && !q ? 12 : 0), light = ['robot', 'knight', 'sheep', 'astronaut', 'panda', 'raccoon', 'badger'].includes(k);
    if (k === 'frog' || k === 'alien' || k === 'monster') p.dot(x, y, 15, 15, W);
    if (m > .85 && !['frog', 'crab', 'snail', 'alien'].includes(k)) p.curve(x - 9, y + 4, x, y - 9, x + 9, y + 4, light ? W : I, 5);
    else if (blink) p.line([[x - 8, y], [x + 8, y]], light ? W : I, 5);
    else { p.dot(x + s.look * 3, y, k === 'crab' || k === 'snail' ? 7 : 9.5, k === 'crab' || k === 'snail' ? 7 : 10.5, light ? W : I); p.dot(x + s.look * 3 + 3, y - 4, 3.4, 3.4, light ? I : W); }
  }
  // nose & mouth
  const my = k === 'robot' ? 30 : k === 'knight' ? 32 : 26, open = s.talk ? Math.abs(Math.sin(t * 12)) * 9 + 2 : m > .85 ? 11 : 0, dk = ['sheep', 'astronaut'].includes(k) ? W : I;
  if (['duck', 'penguin', 'owl', 'chicken'].includes(k)) { p.ball(0, 18, k === 'duck' ? 30 : 14, 10 + open * .3, '#ff9d2e'); if (open) p.dot(0, 26, k === 'duck' ? 17 : 7, open * .6, '#a83240'); }
  else if (k === 'pig' || k === 'hippo' || k === 'cow') { p.ball(0, 16, 22, 14, k === 'hippo' ? '#b8a2d4' : '#ff98b6'); p.dot(-7, 15, 3.5, 4.5, '#7a3450'); p.dot(7, 15, 3.5, 4.5, '#7a3450'); if (open) p.dot(0, 34, 10, open * .6, '#8a2438'); }
  else if (k === 'snowman') { p.path('M0 6L30 14L0 20Z', '#ff8c28'); p.curve(-12, 26, 0, 34 + m * 4, 12, 26, I, 4); }
  else {
    if (!['robot', 'knight', 'ghost', 'frog', 'crab', 'snail', 'alien', 'lizard', 'astronaut', 'octopus', 'whale', 'shark', 'turtle', 'cactusfolk', 'cloudling', 'elephant', 'walrus'].includes(k)) p.ball(0, my - 14, k === 'koala' ? 12 : 9, k === 'koala' ? 16 : 6.5, ['cat', 'mouse', 'rabbit', 'unicorn'].includes(k) ? '#f28bb2' : k === 'sheep' ? '#f2a0b8' : I);
    if (open) { p.dot(0, my + 3, 13, open, '#8a2438'); p.dot(0, my + 3 + open * .5, 8, open * .45, '#ff8fa0'); }
    else p.curve(-12, my - 2, 0, my + 6 + m * 5, 12, my - 2, dk, 4);
  }
  for (const q of [-1, 1]) p.dot(q * 42, 14, 10, 6.5, '#ff5f7f66');
  if (s.wet && k !== 'frog' && k !== 'duck' && k !== 'otter') p.at(0, 0, () => { p.line([[70, 100], [70, -110]], '#6f5a48', 5); p.path('M-40 -100Q70 -190 180 -100Q160 -112 142 -100Q124 -112 106 -100Q88 -112 70 -100Q52 -112 34 -100Q16 -112 -2 -100Q-22 -112 -40 -100Z', COAT[(s.n + 2) % COAT.length]); });
  if (s.cold) { p.path('M-46 40Q0 66 46 40L44 60Q0 84 -44 60Z', '#e8404a'); p.box(16, 56, 20, 46, 6, '#e8404a'); }
  c.restore();
}
