// Extra shapes, door signs, emblems, metals, colours, finishes, weaves, and edges for The Badge Workshop.
const star = (n, R, q, o = -90) => {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (i / n * 180 + o) * Math.PI / 180, r = i % 2 ? q : R;
    d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }
  return d + 'z';
};
const poly = (n, R, o = -90) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n * 360 + o) * Math.PI / 180;
    d += `${i ? 'L' : 'M'}${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`;
  }
  return d + 'z';
};
const scallop = (n, R, b) => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = i / n * 6.283, x = (Math.cos(a) * R).toFixed(1), y = (Math.sin(a) * R).toFixed(1);
    d += i ? `A${b} ${b} 0 0 1 ${x} ${y}` : `M${x} ${y}`;
  }
  return d + 'z';
};
const gear = (n, R, q) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 6.283, a1 = ((i + .32) / n) * 6.283, a2 = ((i + .5) / n) * 6.283, a3 = ((i + .82) / n) * 6.283;
    const pt = (a, r) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
    d += `${i ? 'L' : 'M'}${pt(a0, q)}L${pt(a1, R)}L${pt(a2, R)}L${pt(a3, q)}`;
  }
  return d + 'z';
};
const stampEdge = () => {
  let d = 'M-120 -120';
  for (let i = 0; i < 6; i++) d += `a12 12 0 0 0 40 0`;
  for (let i = 0; i < 6; i++) d += `a12 12 0 0 0 0 40`;
  for (let i = 0; i < 6; i++) d += `a12 12 0 0 0 -40 0`;
  for (let i = 0; i < 6; i++) d += `a12 12 0 0 0 0 -40`;
  return d + 'z';
};

export const MORE_METALS = {
  brass: ['Brass', '#fff5b8', '#e2b842', '#9e7418', '#543b08'],
  platinum: ['Platinum', '#ffffff', '#e6edf5', '#a6b2c4', '#5c667a'],
  pewter: ['Pewter', '#e0e4ec', '#9aa2b2', '#646c7c', '#343a48'],
  emerald: ['Emerald', '#d8ffe6', '#4cc97a', '#1e7e4a', '#0c4428'],
  ruby: ['Ruby', '#ffd8e2', '#e8486a', '#9c1c3c', '#540c20'],
  sapphire: ['Sapphire', '#d8ecff', '#4a98f0', '#1e4ea8', '#0e2860'],
  amethyst: ['Amethyst', '#f0dcff', '#b274f0', '#6a34a8', '#3a1664'],
  peachgold: ['Peach gold', '#fff2e4', '#ffb88c', '#c87248', '#783c20'],
  mintmetal: ['Mint chrome', '#ecfff8', '#8ce8cc', '#389e86', '#185448'],
  sunset: ['Sunset', '#ffe8a8', '#ff8c6a', '#d84a8a', '#642468'],
  aurora: ['Aurora', '#d8fff4', '#6ee8c8', '#5a8ef0', '#6a3ec8'],
  obsidian: ['Obsidian', '#a8b0c8', '#525870', '#2a2e42', '#121420'],
  pearl: ['Mother of pearl', '#ffffff', '#f8eef4', '#d6c8dc', '#8a7a98'],
  champagne: ['Champagne', '#fffcf0', '#f0dca8', '#b89a64', '#6c5630'],
  cobalt: ['Cobalt', '#d0e4ff', '#3c6ef0', '#1c389a', '#0e1a54'],
  berry: ['Berry glaze', '#ffe0f2', '#e05ca8', '#96246a', '#4e0e38'],
};

export const MORE_COLOURS = [
  '#b82238', '#ff6454', '#ffa470', '#ff981a', '#f7e04a', '#8ec838',
  '#6ea868', '#1e663c', '#68d4aa', '#38c8d8', '#74c2f8', '#1f50a8',
  '#6c78d8', '#a888e8', '#5a2e98', '#6e2462', '#c82e86', '#f282b4',
  '#f8bfd2', '#9e2648', '#c8803a', '#e4c290', '#64768c', '#44485a',
];

export const MORE_FINISH = {
  stripes: 'Candy stripes',
  checks: 'Picnic checks',
  stars: 'Starry',
  hearts: 'Hearts',
  rings: 'Bullseye',
  grid: 'Waffle grid',
  zig: 'Zigzags',
  diamonds: 'Harlequin',
  scales: 'Mermaid scales',
  waves: 'Sea waves',
  confetti: 'Confetti',
  mosaic: 'Stained glass',
};

export const MORE_WEAVE = {
  edges: 'Trimmed edges',
  pinstripe: 'Pinstripes',
  diag: 'Diagonal',
  check: 'Chequered',
  plaid: 'Tartan',
  stars: 'Starry',
  hearts: 'Hearts',
  diamonds: 'Diamonds',
  waves: 'Wavy',
  arrows: 'Chevrons',
};

export const MORE_EDGE = {
  stitch: 'Stitched',
  double: 'Double rim',
  stars: 'Starry rim',
  diamonds: 'Cut facets',
  scallop: 'Lace pearls',
  rainbow: 'Rainbow gems',
  golddots: 'Rivets',
  braid: 'Braided',
  petals: 'Floral rim',
  sparkle: 'Twinkle rim',
};

export const MORE_SHAPES = {
  octagon: ['Octagon', poly(8, 148, 22.5), 0, .94],
  pentagon: ['Pentagon', poly(5, 152, -90), 8, .86],
  star6: ['Six-star', star(6, 166, 108), 0, .78],
  star8: ['Eight-star', star(8, 162, 114), 0, .82],
  star12: ['Twelve-star', star(12, 158, 122), 0, .88],
  crest: ['Royal crest', 'M0 -150Q68 -136 128 -118L116 -24Q138 66 0 152Q-138 66 -116 -24L-128 -118Q-68 -136 0 -150z', -6, .88],
  oval: ['Tall oval', 'M-118 0a118 152 0 1 0 236 0a118 152 0 1 0 -236 0z', 0, .88],
  ovalwide: ['Wide oval', 'M-156 0a156 122 0 1 0 312 0a156 122 0 1 0 -312 0z', 0, .88],
  clover: ['Clover', 'M0 -116A62 62 0 1 1 116 0A62 62 0 1 1 0 116A62 62 0 1 1 -116 0A62 62 0 1 1 0 -116z', 0, .82],
  crownshape: ['Crown', 'M-126 112L-146 -86L-64 -18L0 -132L64 -18L146 -86L126 112Q0 138 -126 112z', 20, .78],
  ticket: ['Ticket', 'M-126 -116L126 -116L126 -40A38 38 0 0 0 126 40L126 116L-126 116L-126 40A38 38 0 0 0 -126 -40z', 0, .84],
  stamp: ['Postage stamp', stampEdge(), 0, .92],
  gear: ['Cogwheel', gear(12, 152, 126), 0, .9],
  acorn: ['Acorn', 'M-120 -36Q-114 -144 0 -144Q114 -144 120 -36Q136 68 0 154Q-136 68 -120 -36z', 4, .88],
  pawshape: ['Paw', 'M-124 38Q-132 -66 -74 -110Q-26 -144 0 -116Q26 -144 74 -110Q132 -66 124 38Q114 134 0 144Q-114 134 -124 38z', 8, .9],
  butterfly: ['Butterfly', 'M0 -84C60 -158 164 -124 152 -24C144 26 96 42 74 44C126 68 118 148 48 144C18 142 6 106 0 88C-6 106 -18 142 -48 144C-118 148 -126 68 -74 44C-96 42 -144 26 -152 -24C-164 -124 -60 -158 0 -84z', 0, .74],
  leafshape: ['Leaf', 'M0 -154C108 -100 144 16 74 110Q0 156 -74 110C-144 16 -108 -100 0 -154z', 10, .84],
  drop: ['Teardrop', 'M0 -158C56 -84 128 -6 128 52A128 102 0 1 1 -128 52C-128 -6 -56 -84 0 -158z', 24, .84],
  diamondstar: ['Sparkle', 'M0 -164Q26 -42 164 0Q26 42 0 164Q-26 42 -164 0Q-26 -42 0 -164z', 0, .68],
  banner: ['Pennant', 'M-128 -134L128 -134L128 74L0 154L-128 74z', -8, .9],
  cushion: ['Cushion', 'M-112 -118Q0 -144 112 -118Q144 0 112 118Q0 144 -112 118Q-144 0 -112 -118z', 0, .96],
  sunfine: ['Fine sunburst', star(24, 152, 134), 0, .94],
  scallop6: ['Six-petal', scallop(6, 114, 62), 0, .86],
  arch: ['Archway', 'M-122 132L-122 -24A122 122 0 0 1 122 -24L122 132z', 12, .9],
};

export const MORE_SIGNS = {
  scroll: ['Scroll', 'M-190 -96Q-218 -96 -218 -64Q-218 -36 -196 -34L-196 34Q-218 36 -218 64Q-218 96 -190 96L190 96Q218 96 218 64Q218 36 196 34L196 -34Q218 -36 218 -64Q218 -96 190 -96z'],
  pennant: ['Pennant', 'M-208 -96L212 -22L212 22L-208 96z'],
  house: ['Little house', 'M0 -118L212 -26L182 -26L182 98L-182 98L-182 -26L-212 -26z'],
  castle: ['Castle gate', 'M-204 -96h52v32h34v-32h56v32h34v-32h56v32h34v-32h52L204 96L-204 96z'],
  leaf: ['Big leaf', 'M-214 6Q-112 -118 44 -96Q166 -78 214 4Q144 108 16 102Q-124 96 -214 6z'],
  whale: ['Whale', 'M-212 -64L-164 -16Q-98 -108 42 -102Q188 -96 212 10Q196 96 64 98Q-90 100 -164 26L-212 68Q-190 2 -212 -64z'],
  train: ['Nameplate', 'M-182 -96L182 -96Q182 -68 212 -68L212 68Q182 68 182 96L-182 96Q-182 68 -212 68L-212 -68Q-182 -68 -182 -96z'],
  book: ['Open book', 'M-208 -86Q-104 -114 0 -76Q104 -114 208 -86L208 86Q104 60 0 96Q-104 60 -208 86z'],
  ticket: ['Cinema ticket', 'M-208 -94L208 -94L208 -34A34 34 0 0 0 208 34L208 94L-208 94L-208 34A34 34 0 0 0 -208 -34z'],
  oval: ['Oval plaque', 'M-214 0a214 102 0 1 0 428 0a214 102 0 1 0 -428 0z'],
  shield: ['Wide shield', 'M-206 -94Q0 -116 206 -94L194 20Q160 96 0 112Q-160 96 -194 20z'],
  starbar: ['Starry plaque', 'M-186 -94L-96 -78L0 -110L96 -78L186 -94L214 0L186 94L96 78L0 110L-96 78L-186 94L-214 0z'],
};

const W = '#fff', K = '#1d2350';
const dot = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const ell = (x, y, rx, ry, f, tr = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${tr}/>`;
const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const l = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// 69 new crisp 64x64 SVG emblems (total PICS = 33 + 69 = 102, plus 'me' = 103)
export const MORE_PICS = {
  // Animals (14)
  dog: ell(14, 34, 9, 17, '#a86434', 'transform="rotate(14 14 34)"') + ell(50, 34, 9, 17, '#a86434', 'transform="rotate(-14 50 34)"') + dot(32, 33, 20, '#e0a262') + ell(40, 29, 8, 7, '#fff3dc') + dot(24, 29, 3, K) + dot(40, 29, 3, K) + ell(32, 38, 5, 3.6, K) + ell(32, 46, 4, 6, '#ff6f91') + l('M26 42q6 5 12 0', K, 2.6),
  duck: ell(28, 42, 22, 14, '#ffd23a') + dot(40, 22, 13, '#ffd23a') + p('M51 18l11 4-11 4z', '#ff8a2a') + ell(24, 42, 12, 7, '#e8b41c') + dot(42, 19, 2.8, K),
  penguin: ell(32, 34, 21, 24, '#242c4a') + ell(32, 38, 15, 18, W) + p('M16 14h32L32 30z', '#242c4a') + dot(24, 27, 2.8, K) + dot(40, 27, 2.8, K) + p('M27 33h10l-5 7z', '#ff982e') + ell(22, 56, 7, 3.5, '#ff982e') + ell(42, 56, 7, 3.5, '#ff982e'),
  panda: dot(16, 16, 9, K) + dot(48, 16, 9, K) + dot(32, 34, 22, W) + ell(22, 31, 6, 8, K, 'transform="rotate(-18 22 31)"') + ell(42, 31, 6, 8, K, 'transform="rotate(18 42 31)"') + dot(23, 29, 2.2, W) + dot(41, 29, 2.2, W) + ell(32, 40, 4, 2.8, K) + l('M27 44q5 4 10 0', K, 2.4),
  butterfly: ell(18, 25, 14, 12, '#c868e8', 'transform="rotate(-20 18 25)"') + ell(46, 25, 14, 12, '#c868e8', 'transform="rotate(20 46 25)"') + ell(21, 44, 11, 9, '#ff8ac8', 'transform="rotate(20 21 44)"') + ell(43, 44, 11, 9, '#ff8ac8', 'transform="rotate(-20 43 44)"') + dot(18, 24, 5, '#ffd45a') + dot(46, 24, 5, '#ffd45a') + ell(32, 34, 4, 18, K) + l('M30 17l-7-10M34 17l7-10', K, 2.5),
  ladybird: dot(32, 16, 10, K) + dot(32, 38, 20, '#e8443c') + l('M32 18v40', K, 3) + dot(22, 31, 4, K) + dot(42, 31, 4, K) + dot(24, 45, 3.5, K) + dot(40, 45, 3.5, K) + dot(28, 13, 2.4, W) + dot(36, 13, 2.4, W),
  turtle: dot(53, 30, 8, '#6cc858') + dot(55, 28, 2.2, K) + ell(18, 48, 7, 4.5, '#6cc858') + ell(40, 48, 7, 4.5, '#6cc858') + ell(28, 34, 21, 16, '#2f8244') + ell(28, 33, 15, 11, '#58b862') + l('M16 33h24M28 22v22', '#2f8244', 2.4),
  octopus: p('M16 42q-6 12-10 14M25 46q-2 10-4 14M39 46q2 10 4 14M48 42q6 12 10 14', '#d84880', 'stroke="#d84880" stroke-width="6" stroke-linecap="round" fill="none"') + dot(32, 28, 19, '#ff6ea8') + dot(24, 28, 3.2, K) + dot(40, 28, 3.2, K) + dot(25, 27, 1.2, W) + dot(41, 27, 1.2, W) + l('M27 35q5 5 10 0', K, 2.6),
  hedgehog: p(star(14, 28, 21), '#7c4e2c', 'transform="translate(28 34)"') + ell(39, 38, 17, 14, '#f4d4a8') + dot(43, 34, 2.6, K) + dot(55, 37, 3.5, K) + l('M42 42q5 4 9 0', K, 2.2),
  unicorn: p('M27 18L33 2l6 16z', '#ffd23a') + ell(18, 24, 9, 12, '#ff7ec4') + ell(15, 36, 8, 10, '#6ed8ff') + ell(34, 36, 18, 17, W) + ell(46, 40, 10, 8, '#ffd4e8') + dot(38, 31, 3, K) + dot(39, 30, 1, W) + l('M45 43q4 3 8 0', K, 2.4),
  dragon: p('M16 14l10 8-12 6zM26 8l8 10-12 2z', '#ffd23a') + ell(28, 40, 18, 15, '#46b868') + ell(40, 24, 14, 12, '#46b868') + p('M18 32L4 22l6 20z', '#2e8a4e') + dot(44, 21, 3, W) + dot(45, 21, 1.8, K) + p('M52 24q8-2 10 4-6 3-10 0z', '#ff8a2a'),
  chick: ell(32, 12, 5, 7, '#ffe04a') + dot(32, 35, 21, '#ffe04a') + ell(13, 38, 6, 10, '#f2c420', 'transform="rotate(-18 13 38)"') + ell(51, 38, 6, 10, '#f2c420', 'transform="rotate(18 51 38)"') + dot(24, 31, 3, K) + dot(40, 31, 3, K) + p('M27 36h10l-5 8z', '#ff8a2a'),
  elephant: ell(14, 32, 11, 16, '#7ea8d8') + ell(50, 32, 11, 16, '#7ea8d8') + ell(14, 33, 6, 10, '#ffc4d8') + ell(50, 33, 6, 10, '#ffc4d8') + dot(32, 30, 18, '#96c0ec') + dot(25, 26, 2.8, K) + dot(39, 26, 2.8, K) + l('M32 34v16q0 6 8 6', '#96c0ec', 8),
  mouse: dot(16, 18, 11, '#b8c4d8') + dot(48, 18, 11, '#b8c4d8') + dot(16, 18, 6.5, '#ffb8cf') + dot(48, 18, 6.5, '#ffb8cf') + dot(32, 36, 19, '#b8c4d8') + dot(25, 33, 2.8, K) + dot(39, 33, 2.8, K) + ell(32, 42, 4, 3, '#ff6f91') + l('M12 42h12M40 42h12', K, 2),

  // Food & treats (12)
  apple: ell(26, 37, 16, 19, '#e8443c') + ell(38, 37, 16, 19, '#e8443c') + l('M32 20q1-10 4-14', '#7a4a24', 4.5) + ell(42, 14, 9, 4.5, '#58b848', 'transform="rotate(-24 42 14)"') + ell(21, 31, 4, 8, '#ffffff88', 'transform="rotate(14 21 31)"'),
  strawberry: p('M14 24q18-10 36 0 4 24-18 36-22-12-18-36z', '#e83c4c') + p('M18 18l14 8 14-8-6-8-8 6-8-6z', '#48a848') + dot(24, 32, 2, '#ffe066') + dot(38, 32, 2, '#ffe066') + dot(32, 40, 2, '#ffe066') + dot(26, 46, 2, '#ffe066') + dot(38, 46, 2, '#ffe066'),
  cherry: l('M22 36Q32 14 42 8M44 38Q40 18 42 8', '#4fa845', 3.6) + ell(49, 13, 8, 4, '#5cc04a', 'transform="rotate(24 49 13)"') + dot(21, 44, 13, '#d9283c') + dot(43, 46, 13, '#e83c4c') + dot(17, 40, 3.2, '#ffffffaa') + dot(39, 42, 3.2, '#ffffffaa'),
  cupcake: p('M14 34h36l-5 24H19z', '#e8a858') + l('M24 36l2 20M32 36v20M40 36l-2 20', '#c47c2e', 2.4) + ell(32, 30, 20, 12, '#ff8ac0') + ell(32, 22, 14, 9, '#ffb4d8') + dot(32, 11, 6, '#e83c4c') + dot(30, 9, 1.8, W),
  icecream: p('M20 30h24L32 60z', '#e8a858') + dot(24, 26, 11, '#fff6e0') + dot(40, 26, 11, '#7ce8c8') + dot(32, 16, 11, '#ff7cb4') + dot(32, 6, 3.5, '#e83c4c'),
  biscuit: dot(32, 32, 25, '#d89a54') + dot(32, 32, 21, '#e6ae68') + dot(22, 24, 4, '#5c3218') + dot(39, 22, 3.5, '#5c3218') + dot(32, 35, 4.2, '#5c3218') + dot(22, 42, 3.5, '#5c3218') + dot(42, 40, 4, '#5c3218'),
  pizza: p('M10 14q22-10 44 0L32 58z', '#ffd24a') + p('M8 12q24-10 48 0l-3 8q-21-8-42 0z', '#d88a38') + dot(28, 28, 5, '#e23c34') + dot(39, 25, 4.5, '#e23c34') + dot(32, 41, 4.5, '#e23c34'),
  carrot: p('M22 18h20L32 60z', '#ff8224') + l('M25 28h10M28 38h9M29 48h6', '#d85c10', 2.6) + p('M32 18L20 6l8 2 4-6 4 6 8-2z', '#4fa845'),
  donut: dot(32, 32, 25, '#e8a858') + dot(32, 32, 21, '#ff7ab8') + dot(32, 32, 9, '#fff8ec') + l('M20 22l4 2M40 20l3 3M44 36l-3 3M22 44l4-2', '#ffd45a', 3.4) + l('M30 16l4 1M18 33l2 4', '#6ee8ff', 3.4),
  lollipop: l('M32 38v22', W, 5) + dot(32, 23, 18, '#ff5c98') + l('M32 23q5-5 8 1 2 9-9 10-12-2-10-13 5-12 18-9', W, 3.6),
  teapot: l('M46 28q12-2 10 9t-12 10', '#2fb0a8', 5) + l('M18 38L7 24', '#2fb0a8', 6) + ell(32, 38, 18, 15, '#38c4bc') + dot(32, 18, 5, '#ffd45a') + dot(26, 36, 4.5, '#fff3dc') + dot(26, 36, 2.2, '#ff6f91'),
  melon: p('M6 26a26 26 0 0 0 52 0z', '#389644') + p('M11 26a21 21 0 0 0 42 0z', W) + p('M14 26a18 18 0 0 0 36 0z', '#ff5468') + dot(24, 34, 2.4, K) + dot(32, 39, 2.4, K) + dot(40, 34, 2.4, K),

  // Space & weather (9)
  moon: p('M40 8a24 24 0 1 0 14 42 18 18 0 1 1-14-42z', '#ffe05a') + dot(24, 31, 2.5, K) + l('M23 38q4 4 8 0', K, 2.4),
  planet: dot(32, 32, 17, '#ff8e64') + ell(32, 32, 29, 8, 'none', 'stroke="#ffd66b" stroke-width="5" transform="rotate(-18 32 32)"') + dot(26, 25, 4, '#ffd0a8'),
  comet: l('M8 46L34 26M12 34L36 22M18 52L38 32', '#7ce8ff', 4) + p(star(5, 16, 7), '#ffd23a', 'transform="translate(42 22)"') + p(star(5, 8, 3.5), W, 'transform="translate(42 22)"'),
  ufo: ell(32, 26, 14, 13, '#8cf0ff') + ell(32, 36, 27, 10, '#a8b4d0') + dot(17, 36, 3.5, '#ffd23a') + dot(32, 38, 3.5, '#ff6f91') + dot(47, 36, 3.5, '#6fe89a'),
  cloud: dot(20, 38, 13, W) + dot(44, 38, 13, W) + dot(32, 28, 16, W) + p('M20 36h24v15H20z', W) + dot(26, 35, 2.4, K) + dot(38, 35, 2.4, K) + l('M28 41q4 4 8 0', K, 2.2),
  umbrella: p('M8 34a24 22 0 0 1 48 0q-8-5-16 0-8-5-16 0-8-5-16 0z', '#e84c7a') + p('M24 34q8-22 16 0q-8-5-16 0z', '#ffd45a') + l('M32 34v19a5 5 0 0 1-10 0', '#8a5a30', 4),
  drop: p('M32 6C44 24 52 34 52 44a20 20 0 1 1-40 0C12 34 20 24 32 6z', '#4ac0f8') + ell(24, 42, 4, 8, '#ffffff99', 'transform="rotate(14 24 42)"'),
  telescope: l('M32 36L20 58M32 36L44 58M32 36v20', '#8a5a30', 4) + p('M12 30l38-18 6 12-38 18z', '#ffd23a') + p('M44 14l8-4 6 12-8 4z', '#2f8fc4'),
  starcluster: p(star(5, 14, 6), '#ffd23a', 'transform="translate(22 22)"') + p(star(5, 11, 5), '#ff8ac8', 'transform="translate(46 28)"') + p(star(5, 12, 5.5), '#7ce8ff', 'transform="translate(30 46)"'),

  // Nature & garden (8)
  mushroom: p('M23 34h18v22H23z', '#fff3dc') + p('M8 36a24 24 0 0 1 48 0z', '#e8443c') + dot(21, 25, 4.5, W) + dot(35, 20, 5, W) + dot(45, 29, 3.8, W) + dot(28, 44, 2, K) + dot(36, 44, 2, K),
  tree: p('M27 46h10v14H27z', '#8a5a30') + p('M32 6l18 20H39l15 16H40l14 10H10l14-10H10l15-16H14z', '#3f9f4b'),
  cactus: p('M25 14a7 7 0 0 1 14 0v42H25z', '#4fa845') + l('M25 38h-9v-12M39 32h9v-12', '#4fa845', 8) + dot(32, 9, 5, '#ff6fa0'),
  tulip: l('M32 34v24', '#48a845', 4.5) + ell(22, 48, 9, 4, '#58b848', 'transform="rotate(28 22 48)"') + ell(42, 48, 9, 4, '#58b848', 'transform="rotate(-28 42 48)"') + p('M16 14l8 10 8-14 8 14 8-10q2 24-16 24T16 14z', '#ff5488'),
  acorn: p('M16 28h32q2 26-16 32-18-6-16-32z', '#d89a54') + p('M12 28a20 18 0 0 1 40 0z', '#7a4a24') + l('M32 10V4', '#7a4a24', 5),
  shell: p('M32 54L8 28a26 26 0 0 1 48 0z', '#ffb8a4') + l('M32 52L16 22M32 52L24 16M32 52V14M32 52L40 16M32 52L48 22', '#e07a64', 2.4),
  clover: dot(22, 22, 12, '#48b854') + dot(42, 22, 12, '#48b854') + dot(22, 40, 12, '#48b854') + dot(42, 40, 12, '#48b854') + l('M32 42q2 12 8 18', '#2e8a3c', 4.5),
  sunflower: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `<ellipse cx="32" cy="11" rx="5.5" ry="10" fill="#ffd23a" transform="rotate(${a} 32 32)"/>`).join('') + dot(32, 32, 13, '#6e3f1c') + dot(28, 29, 2, '#a86a34') + dot(36, 35, 2, '#a86a34'),

  // Sports & games (8)
  medal: p('M18 4h11l6 24H24z', '#e8443c') + p('M35 4h11l-6 24H29z', '#2f8fc4') + dot(32, 42, 17, '#ffd23a') + p(star(5, 11, 5), '#fff3a8', 'transform="translate(32 42)"'),
  bike: `<circle cx="16" cy="44" r="11" fill="none" stroke="${K}" stroke-width="4"/><circle cx="48" cy="44" r="11" fill="none" stroke="${K}" stroke-width="4"/>` + l('M16 44L28 24h14l6 20M28 24l4 20h16M24 20h8M40 18h8', '#e8443c', 3.6),
  kite: p('M32 6l20 20-20 26-20-26z', '#ff6f91') + p('M32 6l20 20H32zM32 52L12 26h20z', '#ffd45a') + l('M32 52q8 6 16 4', K, 2.5),
  skateboard: p('M6 34h52a6 6 0 0 1 0 10H6a6 6 0 0 1 0-10z', '#2f8fc4') + p('M14 34h36v10H14z', '#ffd23a') + dot(18, 48, 6, '#e8443c') + dot(46, 48, 6, '#e8443c'),
  chess: p('M16 56h32v-8H16zM22 48l4-22h12l4 22z', '#fff3dc') + dot(32, 20, 10, '#fff3dc') + l('M32 4v8M28 8h8', '#ffd23a', 3.6),
  dice: p('M10 10h44v44H10z', W, 'rx="10" stroke="#242c4a" stroke-width="3"') + dot(22, 22, 4.2, K) + dot(42, 22, 4.2, K) + dot(32, 32, 4.2, K) + dot(22, 42, 4.2, K) + dot(42, 42, 4.2, K),
  ribbon: p('M10 16l22 14-22 14zM54 16L32 30l22 14z', '#ff5c98') + dot(32, 30, 8, '#ff8ac0') + p('M26 36l-8 22 10-6 4 6zM38 36l8 22-10-6-4 6z', '#e03c78'),
  whistle: p('M10 24h28a14 14 0 1 1-14 22H10z', '#c9d6e8') + dot(36, 38, 7, '#64768c') + p('M14 24h10v6H14z', '#e8443c'),

  // Music, arts & crafts (8)
  guitar: ell(24, 44, 15, 13, '#e08a34') + ell(33, 35, 10, 9, '#e08a34') + l('M36 30L54 10', '#7a4a24', 6) + dot(26, 42, 5, '#5c3218') + dot(55, 9, 4, '#ffd23a'),
  drum: ell(32, 48, 22, 8, '#e8443c') + p('M10 24h44v24H10z', '#e8443c') + ell(32, 24, 22, 8, '#fff6e0') + l('M12 28l10 18 10-18 10 18 10-18', '#ffd45a', 3) + l('M16 10l14 12M48 10L34 22', '#c47c3a', 3.4),
  pencil: p('M16 48L44 10l12 9-28 38z', '#ffd23a') + p('M44 10l6-7 12 9-6 7z', '#ff8ac0') + p('M16 48l12 9-16 4z', '#ffe8c4') + p('M12 61l3-6 4 3z', K),
  scissors: `<circle cx="18" cy="48" r="9" fill="none" stroke="#e8443c" stroke-width="5"/><circle cx="46" cy="48" r="9" fill="none" stroke="#e8443c" stroke-width="5"/>` + l('M22 40L44 8M42 40L20 8', '#c9d6e8', 5) + dot(32, 26, 3, K),
  yarn: dot(32, 34, 21, '#a868e8') + l('M15 26q18-10 34 4M13 38q18-10 36 4M22 16q12 18 0 36M38 14q12 18 0 38', '#e0c4ff', 3) + l('M14 10l38 42', '#ffd23a', 4),
  camera: p('M22 14h20l4 8H18z', '#4a5470') + p('M8 20h48v34H8z', '#4a5470', 'rx="8"') + dot(32, 37, 12, '#c9d6e8') + dot(32, 37, 8, '#2f8fc4') + dot(29, 34, 2.5, W) + dot(47, 27, 3, '#ffd23a'),
  palette: p('M32 10c16 0 26 10 26 22 0 12-9 22-22 22-6 0-8-4-6-8 2-4-2-7-6-7-10 0-18-6-18-15C6 16 17 10 32 10z', '#f2cf9a') + dot(20, 22, 4.5, '#e8443c') + dot(32, 18, 4.5, '#ffd23a') + dot(44, 23, 4.5, '#4fa845') + dot(46, 35, 4.5, '#2f8fc4') + dot(36, 44, 4.5, '#a868e8'),
  bell: dot(32, 52, 6, '#c98a1c') + p('M12 48q2-34 20-36 18 2 20 36z', '#ffd23a') + dot(32, 10, 4.5, '#e09a1c') + ell(24, 28, 3.5, 8, '#fff6c8', 'transform="rotate(14 24 28)"'),

  // Magic, transport & cosy (10)
  wand: l('M10 54L36 28', '#ffd23a', 5.5) + p(star(5, 16, 7), '#ff7ac4', 'transform="translate(42 22)"') + p(star(5, 7, 3), '#fff6c8', 'transform="translate(42 22)"') + dot(18, 22, 3, '#7ce8ff') + dot(52, 44, 3, '#ffd23a'),
  gem: p('M18 12h28l12 16L32 56 6 28z', '#4ad8f8') + p('M18 12h28l-6 16H24z', '#b8f4ff') + p('M24 28h16L32 56z', '#2898d8'),
  castle: p('M10 26h44v30H10zM8 14h14v42H8zM42 14h14v42H42z', '#e8d8ff') + p('M6 14l9-12 9 12zM40 14l9-12 9 12zM24 26l8-16 8 16z', '#ff6f91') + p('M25 56V42a7 7 0 0 1 14 0v14z', '#5c3c8a'),
  anchor: l('M32 14v40M20 26h24', '#2f68b8', 6) + `<circle cx="32" cy="12" r="6" fill="none" stroke="#ffd23a" stroke-width="4"/>` + l('M12 40a20 18 0 0 0 40 0', '#2f68b8', 6),
  ship: p('M8 42h48l-8 14H16z', '#a85a30') + p('M30 8v34H12z', W) + p('M34 14v28h16z', '#ff6f91') + l('M32 6v36', '#7a4a24', 3.5),
  train: p('M12 22h34v24H12z', '#e8443c') + p('M34 12h16v34H34z', '#2f8fc4') + p('M16 12h8v12h-8z', '#ffd23a') + p('M38 18h8v10h-8z', '#dff4ff') + dot(20, 49, 7, K) + dot(40, 49, 7, K),
  balloon: ell(32, 24, 19, 20, '#ff6e4a') + ell(32, 24, 10, 20, '#ffd23a') + l('M24 42l2 10M40 42l-2 10', '#8a5a30', 2.4) + p('M24 50h16v9H24z', '#c47c3a', 'rx="3"'),
  glasses: `<circle cx="19" cy="34" r="12" fill="#dff4ff" stroke="${K}" stroke-width="4.5"/><circle cx="45" cy="34" r="12" fill="#dff4ff" stroke="${K}" stroke-width="4.5"/>` + l('M31 34h2M7 32l-4-2M57 32l4-2', K, 4.5),
  mug: l('M46 28q12 0 10 11t-10 11', '#ff7aa8', 5) + p('M14 22h32v32a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z', '#ff7aa8') + l('M24 14q-2-5 2-8M34 14q-2-5 2-8', W, 3) + p('M26 36l6 6 6-6', W),
  lamp: p('M18 12h28l8 22H10z', '#ffd45a') + l('M32 34v18', '#c98a1c', 5) + p('M20 50h24v7H20z', '#c98a1c', 'rx="3"') + l('M40 34v10', '#c98a1c', 2.4) + dot(40, 45, 3, '#e8443c'),
};

export function finishExtra(b, R, seeded, dotFn, pFn, lFn) {
  let s = '';
  const r = seeded(133);
  if (b.finish === 'stripes') {
    for (let x = -R * 2; x <= R * 2; x += 34) s += pFn(`M${x} ${-R}h14L${x - 80} ${R}h-14z`, '#fff', 'opacity=".2"');
  } else if (b.finish === 'checks') {
    for (let y = -200; y <= 200; y += 34) for (let x = -220; x <= 220; x += 34) if (((x + 220) / 34 + (y + 200) / 34) % 2 === 0) s += `<rect x="${x}" y="${y}" width="34" height="34" fill="#fff" opacity=".16"/>`;
  } else if (b.finish === 'stars') {
    for (let i = 0; i < 42; i++) {
      const x = ((r() - .5) * 380).toFixed(1), y = ((r() - .5) * 300).toFixed(1), q = (5 + r() * 8).toFixed(1);
      s += pFn(star(5, +q, +q * .45), '#fff', `opacity="${(.18 + r() * .25).toFixed(2)}" transform="translate(${x} ${y}) rotate(${(r() * 72).toFixed(0)})"`);
    }
  } else if (b.finish === 'hearts') {
    for (let y = -160; y <= 160; y += 44) for (let x = -200; x <= 200; x += 48) {
      const ox = x + (Math.round(y / 44) & 1) * 24;
      s += pFn('M0 8C-12 0 -10 -10 -4 -10Q0 -10 0 -5Q0 -10 4 -10C10 -10 12 0 0 8z', '#fff', `opacity=".22" transform="translate(${ox} ${y})"`);
    }
  } else if (b.finish === 'rings') {
    for (let rad = 24; rad <= R + 30; rad += 24) s += `<circle cx="0" cy="0" r="${rad}" fill="none" stroke="#fff" stroke-width="7" opacity=".16"/>`;
  } else if (b.finish === 'grid') {
    for (let i = -220; i <= 220; i += 24) s += `<path d="M${i} -200V200M-220 ${i}H220" stroke="#fff" stroke-width="2" opacity=".2"/>`;
  } else if (b.finish === 'zig') {
    for (let y = -180; y <= 180; y += 34) {
      let d = `M-240 ${y}`;
      for (let x = -220; x <= 240; x += 40) d += `L${x} ${y - 14}L${x + 20} ${y}`;
      s += lFn(d, '#ffffff38', 6);
    }
  } else if (b.finish === 'diamonds') {
    for (let y = -180; y <= 180; y += 44) for (let x = -220; x <= 220; x += 44) {
      s += pFn(`M${x} ${y - 20}L${x + 18} ${y}L${x} ${y + 20}L${x - 18} ${y}z`, '#fff', 'opacity=".16"');
    }
  } else if (b.finish === 'scales') {
    for (let y = -180; y <= 200; y += 26) for (let x = -220; x <= 220; x += 36) {
      const ox = x + (Math.round(y / 26) & 1) * 18;
      s += `<path d="M${ox - 18} ${y}A18 18 0 0 0 ${ox + 18} ${y}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".24"/>`;
    }
  } else if (b.finish === 'waves') {
    for (let y = -170; y <= 180; y += 30) {
      let d = `M-240 ${y}`;
      for (let x = -240; x <= 240; x += 48) d += `q12 -12 24 0t24 0`;
      s += lFn(d, '#ffffff36', 4.5);
    }
  } else if (b.finish === 'confetti') {
    const cs = ['#fff', '#ffd45a', '#ff7ab8', '#7ce8ff', '#a8f07a'];
    for (let i = 0; i < 95; i++) {
      const x = ((r() - .5) * 400).toFixed(1), y = ((r() - .5) * 320).toFixed(1);
      s += `<rect x="-5" y="-2.2" width="10" height="4.4" rx="2" fill="${cs[i % 5]}" opacity=".42" transform="translate(${x} ${y}) rotate(${(r() * 180).toFixed(0)})"/>`;
    }
  } else if (b.finish === 'mosaic') {
    for (let y = -180; y <= 180; y += 42) for (let x = -220; x <= 220; x += 42) {
      s += pFn(`M${x} ${y}L${x + 42} ${y}L${x + 21} ${y + 42}z`, '#fff', `opacity="${(.08 + ((Math.abs(x + y) % 3) * .07)).toFixed(2)}"`);
    }
  }
  return s;
}

export function weaveOverlay(weave, r2, sz = 40) {
  const k = sz / 40, sc = (n) => +(n * k).toFixed(2);
  return {
    plain: '',
    stripe: `<path d="M${sc(15)} 0h${sc(10)}v${sz}H${sc(15)}z" fill="${r2}"/>`,
    thirds: `<path d="M${sc(4)} 0h${sc(7)}v${sz}H${sc(4)}zM${sc(16.5)} 0h${sc(7)}v${sz}h-${sc(7)}zM${sc(29)} 0h${sc(7)}v${sz}h-${sc(7)}z" fill="${r2}"/>`,
    dots: `<circle cx="${sc(10)}" cy="${sc(10)}" r="${sc(5.5)}" fill="${r2}"/><circle cx="${sc(30)}" cy="${sc(30)}" r="${sc(5.5)}" fill="${r2}"/>`,
    zig: `<path d="M0 ${sc(26)}L${sc(10)} ${sc(12)} ${sc(20)} ${sc(26)} ${sc(30)} ${sc(12)} ${sz} ${sc(26)}V${sc(36)}L${sc(30)} ${sc(22)} ${sc(20)} ${sc(36)} ${sc(10)} ${sc(22)} 0 ${sc(36)}z" fill="${r2}"/>`,
    edges: `<path d="M${sc(2)} 0h${sc(6)}v${sz}H${sc(2)}zM${sc(32)} 0h${sc(6)}v${sz}H${sc(32)}z" fill="${r2}"/>`,
    pinstripe: `<path d="M${sc(4)} 0h${sc(3)}v${sz}H${sc(4)}zM${sc(12)} 0h${sc(3)}v${sz}H${sc(12)}zM${sc(20)} 0h${sc(3)}v${sz}H${sc(20)}zM${sc(28)} 0h${sc(3)}v${sz}H${sc(28)}zM${sc(36)} 0h${sc(3)}v${sz}H${sc(36)}z" fill="${r2}"/>`,
    diag: `<path d="M-${sc(10)} ${sz}L${sc(30)} 0h${sc(12)}L${sc(2)} ${sz}zM${sc(30)} ${sz}L${sc(70)} 0h${sc(12)}L${sc(42)} ${sz}zM-${sc(50)} ${sz}L-${sc(10)} 0h${sc(12)}L-${sc(38)} ${sz}z" fill="${r2}"/>`,
    check: `<path d="M0 0h${sc(20)}v${sc(20)}H0zM${sc(20)} ${sc(20)}h${sc(20)}v${sc(20)}H${sc(20)}z" fill="${r2}"/>`,
    plaid: `<path d="M${sc(14)} 0h${sc(12)}v${sz}H${sc(14)}zM0 ${sc(14)}h${sz}v${sc(12)}H0z" fill="${r2}" opacity=".75"/><path d="M${sc(18)} 0h${sc(4)}v${sz}H${sc(18)}zM0 ${sc(18)}h${sz}v${sc(4)}H0z" fill="#fff" opacity=".45"/>`,
    stars: `<path d="${star(5, sc(8), sc(3.5))}" fill="${r2}" transform="translate(${sc(20)} ${sc(20)})"/>`,
    hearts: `<path d="M0 ${sc(7)}C-${sc(11)} 0 -${sc(9)} -${sc(9)} -${sc(4)} -${sc(9)}Q0 -${sc(9)} 0 -${sc(4)}Q0 -${sc(9)} ${sc(4)} -${sc(9)}C${sc(9)} -${sc(9)} ${sc(11)} 0 0 ${sc(7)}z" fill="${r2}" transform="translate(${sc(20)} ${sc(21)})"/>`,
    diamonds: `<path d="M${sc(20)} ${sc(4)}L${sc(34)} ${sc(20)}L${sc(20)} ${sc(36)}L${sc(6)} ${sc(20)}z" fill="${r2}"/>`,
    waves: `<path d="M0 ${sc(14)}Q${sc(10)} ${sc(4)} ${sc(20)} ${sc(14)}T${sz} ${sc(14)}V${sc(24)}Q${sc(30)} ${sc(14)} ${sc(20)} ${sc(24)}T0 ${sc(24)}z" fill="${r2}"/>`,
    arrows: `<path d="M0 ${sc(28)}L${sc(20)} ${sc(10)}L${sz} ${sc(28)}V${sc(38)}L${sc(20)} ${sc(20)}L0 ${sc(38)}z" fill="${r2}"/>`,
  }[weave] ?? '';
}

export function edgeExtra(b, d, METALS) {
  const m = METALS[b.metal];
  return {
    stitch: `<path d="${d}" fill="none" stroke="${m[4]}" stroke-width="5" stroke-dasharray="10 7" stroke-linecap="round" transform="translate(1 1.5) scale(.94)" opacity=".55"/><path d="${d}" fill="none" stroke="${m[1]}" stroke-width="4.5" stroke-dasharray="10 7" stroke-linecap="round" transform="scale(.94)"/>`,
    double: `<path d="${d}" fill="none" stroke="${m[4]}" stroke-width="11" transform="scale(.94)" opacity=".65"/><path d="${d}" fill="none" stroke="${m[1]}" stroke-width="7" transform="scale(.94)"/><path d="${d}" fill="none" stroke="${m[4]}" stroke-width="2.6" transform="scale(.94)"/>`,
    stars: `<path d="${d}" fill="none" stroke="${m[4]}" stroke-width="13" stroke-dasharray=".1 28" stroke-linecap="round" transform="translate(1 1.5) scale(.945)" opacity=".5"/><path d="${d}" fill="none" stroke="#fff8c8" stroke-width="10" stroke-dasharray=".1 28" stroke-linecap="round" transform="scale(.945)"/><path d="${d}" fill="none" stroke="${m[1]}" stroke-width="5" stroke-dasharray=".1 28" stroke-dashoffset="14" stroke-linecap="round" transform="scale(.945)"/>`,
    diamonds: `<path d="${d}" fill="none" stroke="${m[4]}" stroke-width="11" stroke-dasharray="6 10" transform="scale(.945)" opacity=".7"/><path d="${d}" fill="none" stroke="${m[1]}" stroke-width="9" stroke-dasharray="6 10" stroke-dashoffset="8" transform="scale(.945)"/>`,
    scallop: `<path d="${d}" fill="none" stroke="${m[1]}" stroke-width="14" stroke-dasharray=".1 14" stroke-linecap="round" transform="scale(.955)"/><path d="${d}" fill="none" stroke="${m[2]}" stroke-width="8" stroke-dasharray=".1 14" stroke-linecap="round" transform="scale(.955)"/>`,
    rainbow: ['#ff4f78', '#ff9a2e', '#ffe05a', '#58c868', '#4fd0ff', '#a874f0'].map((c, i) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="12" stroke-dasharray=".1 120" stroke-dashoffset="${-i * 20}" stroke-linecap="round" transform="scale(.945)"/>`).join(''),
    golddots: `<path d="${d}" fill="none" stroke="${m[4]}" stroke-width="13" stroke-dasharray=".1 32" stroke-linecap="round" transform="translate(1.5 2) scale(.94)" opacity=".55"/><path d="${d}" fill="none" stroke="${m[2]}" stroke-width="11" stroke-dasharray=".1 32" stroke-linecap="round" transform="scale(.94)"/><path d="${d}" fill="none" stroke="${m[1]}" stroke-width="4" stroke-dasharray=".1 32" stroke-linecap="round" transform="translate(-1.5 -1.5) scale(.94)"/>`,
    braid: `<path d="${d}" fill="none" stroke="${m[4]}" stroke-width="12" transform="scale(.945)" opacity=".55"/><path d="${d}" fill="none" stroke="${m[2]}" stroke-width="9" stroke-dasharray="10 6" stroke-linecap="round" transform="scale(.945)"/><path d="${d}" fill="none" stroke="${m[1]}" stroke-width="5" stroke-dasharray="10 6" stroke-dashoffset="8" stroke-linecap="round" transform="scale(.945)"/>`,
    petals: Array.from({ length: 24 }, (_, i) => { const a = i * 15 * Math.PI / 180, x = Math.sin(a) * 116, y = Math.cos(a) * 116; return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5.5" ry="12" fill="${m[i % 2 ? 1 : 2]}" transform="rotate(${(-i * 15).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join(''),
    sparkle: `<path d="${d}" fill="none" stroke="${m[1]}" stroke-width="12" stroke-dasharray=".1 30" stroke-linecap="round" transform="scale(.945)"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray=".1 30" stroke-dashoffset="15" stroke-linecap="round" transform="scale(.945)"/>`,
  }[b.edge] ?? '';
}
