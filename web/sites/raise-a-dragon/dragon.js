// Forty-five dragons from one set of bones. draw(p, look, t, pose): 0,0 is between the feet, facing right.
const I = '#2a1c3d', W = '#fff';
export const TRAITS = { fire: ['Fire', '#f0604a'], sea: ['Sea', '#3fb4c8'], leaf: ['Leaf', '#6fbf5a'], sky: ['Sky', '#7fa8f8'], moon: ['Moon', '#8f7ae0'], jolly: ['Jolly', '#ff8fc4'] };
const S = (name, body, belly, wing, spike, parts, about, hint = '') => { const [horns, spikes, tail, wings, skin] = parts.split(' '); return { name, body, belly, wing, spike, horns, spikes, tail, wings, skin, about, hint }; };
export const KINDS = {
  // === 18 PURE / EGG-LINEAGE SPECIES (3 per trait) ===
  fire: S('Ember Snout', '#f0604a', '#ffd9a0', '#ffa24d', '#ffc23a', 'point point flame bat plain', 'Warm to sit on. Toasts bread by looking at it.'),
  fire2: S('Cinder Puff', '#e04838', '#ffe4b8', '#ff7840', '#ffd84a', 'crystal flame flame bat spots', 'Sneezes tiny golden sparks whenever it laughs.', 'Raise a fiery egg from page two.'),
  fire3: S('Volcano Rex', '#b83c38', '#ffb86a', '#f06834', '#ff9a2e', 'crown point flame bat scales', 'Tummy rumbles gently like a cosy campfire.', 'Raise a fiery egg from page three.'),
  sea: S('Puddle Wyrm', '#3fb4c8', '#d4f8ee', '#7fe0d8', '#2f8fb0', 'coral fin fin fin spots', 'Never misses a puddle. Never goes round one, either.'),
  sea2: S('Coral Splash', '#2fa4b8', '#ffe8dc', '#ff98a8', '#58dce0', 'coral bubble fin fin scales', 'Collects shiny pebbles and hums sea shanties.', 'Raise a sea egg from page two.'),
  sea3: S('Tide Dancer', '#4888d8', '#d8f4ff', '#7cc8ff', '#ffe27a', 'point fin fin fin stripes', 'Can surf on a single raindrop down a leaf.', 'Raise a sea egg from page three.'),
  leaf: S('Mossback', '#6fbf5a', '#eaf8c4', '#a4dc6a', '#3f9a4c', 'antler leaf leaf leaf spots', 'Naps so well that birds move in.'),
  leaf2: S('Bramble Snout', '#54a458', '#fff0c8', '#8cd468', '#d85878', 'antler flower leaf leaf scales', 'Always has a blackberry tucked behind one ear.', 'Raise a leafy egg from page two.'),
  leaf3: S('Acorn Knight', '#8a9a48', '#f2e8c0', '#6cb858', '#c98842', 'crown leaf leaf leaf plain', 'Guards every oak tree in the valley.', 'Raise a leafy egg from page three.'),
  sky: S('Cloudling', '#a4c4ff', '#ffffff', '#ffffff', '#ffffff', 'nub cloud cloud feather plain', 'Weighs about as much as a good idea.'),
  sky2: S('Zephyr Wing', '#7cb4ff', '#eef8ff', '#cfe6ff', '#ffd84a', 'point cloud bolt feather stripes', 'Races paper aeroplanes and lets them win.', 'Raise a sky egg from page two.'),
  sky3: S('Breeze Plume', '#88d4f8', '#fff8ec', '#ffe8b8', '#88b4ff', 'crystal cloud cloud butterfly spots', 'Smells faintly of fresh washing on a sunny line.', 'Raise a sky egg from page three.'),
  moon: S('Starwhisper', '#6a58c0', '#d8ccff', '#a48cf0', '#ffe27a', 'crescent star star bat stars', 'Knows the name of every star. Made most of them up.'),
  moon2: S('Comet Tail', '#4c4498', '#fff0c4', '#7e74d8', '#ffd85a', 'crystal star star feather stars', 'Leaves a trail of silver dust across the rug.', 'Raise a moon egg from page two.'),
  moon3: S('Velvet Hoot', '#5a4288', '#e8d8ff', '#9278c8', '#b8e0ff', 'crescent cloud star butterfly stars', 'Best friends with every owl in three counties.', 'Raise a moon egg from page three.'),
  jolly: S('Giggle Wyrm', '#ff8fc4', '#fff0b8', '#ffd23a', '#ff6fae', 'curl heart heart feather spots', 'Laughs first, then hears the joke.'),
  jolly2: S('Sprinkle Pop', '#ff7aa8', '#fff8dc', '#88d8ff', '#ffd23a', 'curl music heart butterfly confetti', 'Hops everywhere because walking is too slow.', 'Raise a jolly egg from page two.'),
  jolly3: S('Jammy Dodger', '#f06898', '#ffe4b4', '#ff9ac8', '#ff4868', 'crown heart heart feather spots', 'Somehow always has strawberry jam on its chin.', 'Raise a jolly egg from page three.'),

  // === ALL 15 DUAL-TRAIT PAIRS ===
  'fire+sea': S('Kettle Drake', '#e8806a', '#d8f4f0', '#5fc4d0', '#ffffff', 'coral fin cloud fin stripes', 'Makes excellent tea. Whistles when it is ready.'),
  'fire+leaf': S('Toastback', '#c98a4a', '#ffe8b4', '#e8703a', '#7fae3a', 'antler flame leaf leaf scales', 'Smells of autumn and crumpets.'),
  'fire+moon': S('Lantern Drake', '#8a3f7a', '#ffc86a', '#ff8f4a', '#ffd86a', 'crescent flame flame bat stars', 'Glows gently, so nobody has to get up for the light.'),
  'sky+fire': S('Thunder Tickler', '#5f78d8', '#fff2a0', '#ffd23a', '#ffe45c', 'point bolt bolt bat stripes', 'Its tummy rumbles for miles. That is all thunder is, it says.'),
  'fire+jolly': S('Popcorn Puff', '#ff7854', '#fff4cc', '#ffd23a', '#ff6fa8', 'curl flame heart feather spots', 'Bops up and down when warm. Smells like the fair.'),
  'sea+leaf': S('Lilypad Drake', '#48b88c', '#eaf8c8', '#7cd87a', '#ff9ac4', 'antler flower fin leaf spots', 'Floats in ponds pretending to be a very large frog.'),
  'sky+sea': S('Frostnose', '#b8ecf8', '#ffffff', '#8fc4f4', '#5fa4e8', 'point ice star feather stars', 'A cold nose, a warm heart, and mittens for four.'),
  'sea+moon': S('Pearl Dragon', '#d4dcf4', '#ffffff', '#c4b0f0', '#8fb4f0', 'crescent fin star fin scales', 'Shiny, shy, and extremely good at marbles.'),
  'sea+jolly': S('Bubblefin', '#5fd0c0', '#ffe0f0', '#ff9ed0', '#ff8fc4', 'curl bubble fin fin spots', 'Hiccups bubbles. Pretends it was on purpose.'),
  'leaf+sky': S('Dandelion Drift', '#98d888', '#ffffff', '#dff4c4', '#ffe26a', 'antler cloud leaf butterfly plain', 'Floats wherever the wind blows on sunny afternoons.'),
  'leaf+moon': S('Glowmoss', '#4a9878', '#d8f8d8', '#9a8cf0', '#d8ff7a', 'crescent leaf star leaf stars', 'Lights up forest paths for hedgehogs coming home late.'),
  'leaf+jolly': S('Blossom Drake', '#a8dc7a', '#fff4d4', '#ffb0d4', '#ff8fbc', 'antler flower flower leaf spots', 'Bees think it is a garden. It has not told them.'),
  'sky+moon': S('Nebula Wing', '#7a88e8', '#eef0ff', '#c8a8ff', '#fff0a8', 'crescent star cloud feather stars', 'Twinkles softly whenever someone makes a wish.'),
  'sky+jolly': S('Candyfloss', '#ffb8e4', '#ffffff', '#9ad8ff', '#ffd86a', 'curl cloud heart butterfly spots', 'So fluffy that pillows ask it for advice.'),
  'moon+jolly': S('Lullaby Drake', '#a878e0', '#ffe8f8', '#ff9ed8', '#ffe27a', 'crescent music star butterfly stars', 'Hums cosy tunes until everybody is tucked in.'),

  // === 12 TRIPLE & LEGENDARY SPECIES ===
  rainbow: S('Rainbow Rascal', '#ff9a5a', '#fff8d8', '#7fd0ff', '#b98aff', 'curl rainbow heart feather rainbow', 'A bit of everything, all at the same time, usually on the table.', 'Likes a bit of absolutely everything.'),
  aurora: S('Aurora Shimmer', '#58d4b8', '#e4fff8', '#88a8ff', '#d48cff', 'crystal star star feather stars', 'Paints glowing green and violet ribbons across the night.', 'Likes sky, moon, and sea.'),
  sunset: S('Marmalade Sky', '#ff8c5a', '#ffe8a8', '#ff7aa8', '#ffd23a', 'crown cloud flame butterfly stripes', 'Shows up at teatime wearing the best colours.', 'Likes fire, sky, and jolly.'),
  meadow: S('Sunbeam Sprite', '#94dc68', '#fff8c4', '#ffd85a', '#ff8fc4', 'antler flower heart butterfly spots', 'Chases butterflies and invites them all to lunch.', 'Likes leaf, sky, and jolly.'),
  reef: S('Treasure Fin', '#38c4b8', '#ffe8b8', '#ff88a8', '#ffd23a', 'crown coral fin fin scales', 'Collects bottle tops and thinks they are royal crowns.', 'Likes sea, leaf, and jolly.'),
  comet: S('Firework Fizzy', '#6850c8', '#ffe8a0', '#ff6a4a', '#ffd84a', 'crystal bolt star bat stars', 'Zooms across the sky going wheee-pop-sparkle!', 'Likes fire, moon, and sky.'),
  steam: S('Cloud Kettle', '#88b8e0', '#ffffff', '#ff9a6a', '#dff6ff', 'coral cloud fin feather plain', 'Puffs out neat white clouds shaped like teacups.', 'Likes fire, sea, and sky.'),
  grove: S('Moonfern', '#488878', '#d4f4e4', '#78a8e8', '#b8f098', 'antler crystal leaf fin stars', 'Whispers secrets to willow trees beside midnight rivers.', 'Likes leaf, moon, and sea.'),
  carnival: S('Confetti King', '#ff6a80', '#fff4c8', '#78d86a', '#ffd23a', 'crown music heart feather rainbow', 'Turns every Tuesday into a surprise birthday party.', 'Likes fire, jolly, and leaf.'),
  glacier: S('Crystal Frost', '#a8dcf8', '#ffffff', '#c4b8ff', '#78c4f8', 'crystal ice star feather diamond', 'Builds tiny ice castles on the cave windowsill.', 'Likes sky, sea, and moon.'),
  emberbloom: S('Sunpetal', '#f0785a', '#fff0b8', '#8cd868', '#ff9ac8', 'antler flame flower leaf spots', 'Warm as a greenhouse in May. Sprouts daisies.', 'Likes fire, leaf, and jolly.'),
  starlight: S('Twinkle Melody', '#8c74e8', '#fff4e0', '#ffb0e4', '#ffe27a', 'crown music star butterfly stars', 'Its giggles sound exactly like wind chimes.', 'Likes moon, jolly, and sky.'),
};
const TRIPLES = {
  'moon+sea+sky': 'aurora', 'fire+jolly+sky': 'sunset', 'jolly+leaf+sky': 'meadow', 'jolly+leaf+sea': 'reef',
  'fire+moon+sky': 'comet', 'fire+sea+sky': 'steam', 'leaf+moon+sea': 'grove', 'fire+jolly+leaf': 'carnival',
  'moon+sea+sky2': 'glacier', 'fire+jolly+leaf2': 'emberbloom', 'jolly+moon+sky': 'starlight',
};
const RAIN = ['#ff6f6f', '#ffb03a', '#ffe04a', '#7fdc6a', '#5fc0ff', '#b98aff'];
export function decide(tr, eggIdx = 0) {
  const o = Object.entries(tr).sort((a, b) => b[1] - a[1]), [a, b, c] = o, all = o.reduce((s, q) => s + q[1], 0) || 1;
  if (o[5][1] / all > .09 && a[1] / all < .3) return 'rainbow';
  if (c[1] >= a[1] * .55 && b[1] >= a[1] * .65) {
    const tri = [a[0], b[0], c[0]].sort().join('+');
    if (tri === 'moon+sea+sky') return eggIdx % 2 ? 'glacier' : 'aurora';
    if (tri === 'fire+jolly+leaf') return eggIdx % 2 ? 'emberbloom' : 'carnival';
    if (TRIPLES[tri]) return TRIPLES[tri];
  }
  if (b[1] >= a[1] * .6) {
    const k = KINDS[`${a[0]}+${b[0]}`] ? `${a[0]}+${b[0]}` : `${b[0]}+${a[0]}`;
    if (KINDS[k]) return k;
  }
  const tier = Math.floor((eggIdx ?? 0) / 6);
  if (tier === 1 && KINDS[a[0] + '2']) return a[0] + '2';
  if (tier >= 2 && KINDS[a[0] + '3']) return a[0] + '3';
  return a[0];
}
const top = (tr) => Object.entries(tr).sort((a, b) => b[1] - a[1])[0][0];
export const lookOf = (d) => (d.kind && KINDS[d.kind] ? { ...KINDS[d.kind], s: d.stage } : { ...KINDS[top(d.tr)], ...(d.stage < 1 ? { horns: 'nub', spikes: 'bump', tail: 'round', wings: 'bat', skin: 'plain' } : {}), s: d.stage });
const star = 'M0 -10L3 -3 10 -3 4 2 6 9 0 5 -6 9 -4 2 -10 -3 -3 -3Z', heart = 'M0 8C-14 -2 -8 -12 0 -5C8 -12 14 -2 0 8Z';
function bit(p, kind, col, t, i = 0) {
  if (kind === 'point' || kind === 'ice') p.path(kind === 'ice' ? 'M-6 2L-2 -20L6 2Z' : 'M-8 3Q-4 -8 -2 -17Q6 -8 9 3Z', col);
  if (kind === 'bump') p.ball(0, -1, 6, 6, col);
  if (kind === 'fin') p.path('M-9 3Q-14 -12 -4 -18Q8 -14 10 3Z', col);
  if (kind === 'leaf') { p.path('M0 3Q-13 -8 0 -21Q13 -8 0 3Z', col); p.path('M0 2V-14', null, '#ffffff60', 2); }
  if (kind === 'cloud') { p.ball(-5, -5, 7, 7, col); p.ball(5, -6, 7, 7, col); p.ball(0, -11, 7, 7, col); }
  if (kind === 'star') p.at(0, -9, () => p.path(star, col), { rot: Math.sin(t * 2 + i) * .3 });
  if (kind === 'heart') p.at(0, -7, () => p.path(heart, col), { sx: .95 + Math.sin(t * 4 + i) * .08 });
  if (kind === 'flame') { const f = 1 + Math.sin(t * 11 + i) * .14; p.at(0, 3, () => { p.path('M-8 0Q-12 -12 0 -24Q12 -12 8 0Z', '#ff8f3a'); p.path('M-4 0Q-6 -7 0 -14Q6 -7 4 0Z', '#ffe27a'); }, { sx: 1, sy: f }); }
  if (kind === 'bolt') p.path('M-4 3L-9 -9H-2L-5 -22L9 -5H2L5 3Z', col);
  if (kind === 'bubble') { p.dot(0, -8 - Math.sin(t * 3 + i) * 2, 7, 7, '#ffffff90'); p.dot(-2, -10 - Math.sin(t * 3 + i) * 2, 2, 2, W); }
  if (kind === 'flower') { for (let j = 0; j < 5; j++) p.dot(Math.cos(j * 1.257) * 6, -8 + Math.sin(j * 1.257) * 6, 5, 5, col); p.dot(0, -8, 4, 4, '#ffd23a'); }
  if (kind === 'rainbow') p.path('M-8 3Q-4 -8 -2 -17Q6 -8 9 3Z', RAIN[i % 6]);
  if (kind === 'crystal') { p.path('M-6 2L-5 -14L0 -22L5 -14L6 2Z', col); p.path('M-5 -14L0 -22L0 2L-6 2Z', '#ffffff60'); }
  if (kind === 'music') { p.dot(-3, -4, 5, 4, col); p.line([[1, -4], [1, -18], [9, -15]], col, 3); }
}
export function draw(p, L, t, o = {}) {
  const { c } = p, s = L.s ?? 2, z = [.62, .82, 1][s], hs = [1.42, 1.18, 1][s], ws = [.5, .78, 1][s], fly = o.fly ?? 0, breathe = Math.sin(t * 2.2) * 1.5, wk = Math.sin(t * 10) * 9 * (o.walk ?? 0), flap = fly ? Math.sin(t * (o.flap ?? 9)) : Math.sin(t * 1.4) * .12 + (o.wave ? Math.sin(t * 14) * .5 : 0), dark = '#1a0b4620', eyes = o.eyes ?? 'open';
  const leg = (x, sw, back) => { if (fly) { p.ball(x - 8, -16, 15, 10, L.body, .4); return; } p.ball(x + sw * .5, -19, 15, 19, L.body); if (back) p.ball(x + sw * .5, -19, 15, 19, dark); p.ball(x + sw + 5, -5 - Math.max(0, sw * .5), 16, 8, L.body); for (const q of [0, 7, 14]) p.dot(x + sw + q + 4, -2 - Math.max(0, sw * .5), 2.6, 3, L.belly); };
  const wing = (x, y, far) => p.at(x, y, () => {
    const col = L.wing;
    if (L.wings === 'bat') { p.path('M0 0Q-10 -58 -58 -78Q-96 -74 -112 -48Q-92 -50 -84 -34Q-66 -42 -56 -20Q-36 -28 -26 -6Q-12 -8 0 6Z', col); p.path('M-4 -4Q-20 -46 -56 -74M-6 -4Q-40 -36 -82 -36M-6 -2Q-30 -16 -54 -20', null, dark, 3.5); }
    if (L.wings === 'feather') for (let i = 0; i < 6; i++) p.ball(-22 - i * 13, -14 - i * 11 + i * i * 1.1, 30 - i * 2, 12, i % 2 ? col : L.spike === W ? '#eef4ff' : L.spike, .55 - i * .12);
    if (L.wings === 'fin') { p.path('M0 4Q-16 -62 -60 -82Q-68 -66 -92 -62Q-88 -44 -104 -30Q-80 -26 -72 -10Q-40 -18 0 8Z', col); p.path('M-4 0L-58 -76M-6 0L-90 -58M-6 2L-98 -30', null, '#ffffff80', 4); }
    if (L.wings === 'leaf') for (const [a, q] of [[0, 1], [-.42, .86], [.4, .8]]) p.at(0, 0, () => { p.path('M0 4Q-40 -54 -104 -52Q-80 4 0 4Z', col); p.path('M-6 0Q-50 -28 -94 -47', null, '#3f8a3a70', 3.5); }, { rot: a, sx: q });
    if (L.wings === 'butterfly') { p.ball(-46, -42, 46, 28, col, .4); p.ball(-34, -8, 34, 22, L.spike, -.3); p.dot(-56, -44, 14, 10, '#ffffff60'); }
    if (L.skin === 'stars' && !far) for (const [a, b] of [[-46, -44], [-70, -56], [-30, -24]]) p.at(a, b, () => p.path(star, '#ffffffb0'), { sx: .5 });
  }, { sx: ws, sy: ws * (fly ? .25 + (flap + 1) * .5 : 1), rot: fly ? 0 : flap });
  p.at(0, (o.up ?? 0) * -1, () => {
    const tw = Math.sin(t * 2.4) * 9 * (o.wag ? 2.4 : 1), tx = -122, ty = -58 + tw; c.lineCap = 'round';
    for (const [w, a] of [[30, 0], [22, .34], [14, .66]]) { const q = (u) => [(1 - u) ** 2 * -38 + 2 * u * (1 - u) * -92 + u * u * tx, (1 - u) ** 2 * -40 + 2 * u * (1 - u) * (-6 + tw * .4) + u * u * ty]; c.strokeStyle = L.body; c.lineWidth = w; c.beginPath(); for (let u = a; u <= Math.min(1, a + .42); u += .06) c.lineTo(...q(u)); c.stroke(); }
    p.at(tx, ty, () => { if (L.tail === 'round') p.ball(0, 0, 11, 11, L.body); else bit(p, L.tail === 'fin' ? 'fin' : L.tail, L.spike, t, 3); }, { rot: -1.05, sx: L.tail === 'round' ? 1 : 1.9 });
    wing(6, -84, 1); leg(-22, -wk, 1); leg(38, wk, 1);
    for (let i = 0; i < 5; i++) { const a = 3.5 + i * .33; p.at(-6 + Math.cos(a) * 51, -54 + Math.sin(a) * (39 + breathe), () => bit(p, L.spikes, L.spike, t, i), { rot: a + 1.57, sx: 1 + (i === 2 ? .15 : 0) }); }
    const hx = 54 + (o.hx ?? 0), hy = -128 + (s === 0 ? 26 : s === 1 ? 10 : 0) + (o.hy ?? 0) + breathe * .7;
    c.strokeStyle = L.body; c.lineWidth = 36; c.beginPath(); c.moveTo(22, -74); c.quadraticCurveTo(44, -88, hx - 4, hy + 8); c.stroke();
    for (let i = 0; i < 2; i++) p.at(18 + i * 9 + (hx - 54) * .3 * i, -98 - i * 15 + (s ? 0 : 8), () => bit(p, L.spikes, L.spike, t, i + 5), { rot: -.8, sx: .85 });
    p.ball(-6, -52, 54, 41 + breathe, L.body);
    c.save(); c.beginPath(); c.ellipse(-6, -52, 54, 41 + breathe, 0, 0, 7); c.clip();
    if (L.skin === 'spots') for (const [x, y, r] of [[-34, -70, 9], [-12, -80, 7], [-44, -46, 6], [-22, -56, 5], [6, -84, 5]]) p.dot(x, y, r, r, '#ffffff45');
    if (L.skin === 'confetti') for (const [x, y, col] of [[-34, -70, '#ffd23a'], [-12, -80, '#7fd0ff'], [-44, -46, '#8be07a'], [-20, -56, '#fff'], [4, -80, '#ffd23a']]) p.dot(x, y, 7, 7, col);
    if (L.skin === 'stripes') for (let i = 0; i < 5; i++) p.path(`M${-54 + i * 17} -100Q${-44 + i * 17} -74 ${-52 + i * 17} -52`, null, '#ffffff50', 6);
    if (L.skin === 'scales') for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++) { c.strokeStyle = '#1a0b4622'; c.lineWidth = 2.5; c.beginPath(); c.arc(-56 + x * 16 + y % 2 * 8, -88 + y * 13, 8, 0, 3.14); c.stroke(); }
    if (L.skin === 'stars') for (const [x, y] of [[-34, -68], [-14, -82], [-46, -44], [-18, -52]]) p.at(x, y, () => p.path(star, '#fff2b0'), { sx: .5 });
    if (L.skin === 'diamond') for (const [x, y] of [[-34, -68], [-12, -80], [-44, -46], [-18, -54]]) p.at(x, y, () => p.path('M0 -9L7 0L0 9L-7 0Z', '#ffffff65'));
    if (L.skin === 'rainbow') RAIN.forEach((col, i) => { c.fillStyle = col; c.fillRect(-64 + i * 17, -100, 18, 100); });
    p.ball(14, -38, 36, 34, L.belly); for (let i = 0; i < 4; i++) p.path(`M${-14 + i * 2} ${-58 + i * 13}Q14 ${-50 + i * 13} ${44 - i * 2} ${-58 + i * 13}`, null, '#1a0b4614', 3); c.restore();
    leg(-34, wk); leg(28, -wk); wing(-8, -80, 0);
    p.at(hx, hy, () => {
      const horn = (x, r) => p.at(x, -24, () => {
        if (L.horns === 'nub') p.ball(0, -2, 6, 8, L.belly);
        if (L.horns === 'point') p.path('M-7 4Q-10 -14 -16 -26Q2 -20 8 2Z', L.belly);
        if (L.horns === 'antler') p.path('M0 4Q-4 -14 -10 -24M-4 -10L6 -22M-8 -18L-18 -18', null, '#a87848', 5);
        if (L.horns === 'coral') p.path('M0 4V-18M0 -8L-9 -18M0 -12L8 -22', null, '#ff8f8f', 6);
        if (L.horns === 'crescent') p.path('M-6 4Q-22 -14 -4 -30Q-10 -12 7 0Z', '#ffe27a');
        if (L.horns === 'curl') p.path('M0 2Q-14 -8 -8 -18Q2 -24 4 -14Q2 -8 -3 -12', null, '#ffc23a', 6);
        if (L.horns === 'crystal') { p.path('M-6 4L-6 -16L0 -28L6 -16L6 4Z', L.spike); p.path('M-6 -16L0 -28L0 4Z', '#ffffff70'); }
        if (L.horns === 'crown' && x < 0) p.path('M-10 4L-14 -18L0 -8L10 -22L20 -8L32 -18L28 4Z', '#ffd23a');
      }, { rot: r });
      horn(13, .3); horn(-9, -.1);
      p.at(-26, 0, () => { p.path('M4 -8Q-22 -22 -30 -10Q-20 -4 -24 8Q-8 10 4 6Z', L.wing); }, { rot: Math.sin(t * 2) * .12 - (o.shy ? .5 : 0) });
      const m = o.mouth ?? 0; if (m > .05) { p.ball(24, 16 + m * 9, 21, 9 + m * 9, L.body); p.dot(26, 13 + m * 7, 16, 5 + m * 10, '#8a2a48'); p.dot(26, 17 + m * 12, 9, 3 + m * 4, '#ff8fa4'); }
      p.ball(0, 0, 35, 31, L.body); p.ball(25, 8, 22, 15, L.body); p.dot(36, 2, 2.6, 3.4, '#1a0b4680'); p.dot(26, 0, 2.6, 3.4, '#1a0b4680'); if (L.skin === 'spots') { p.dot(-18, -14, 5, 5, '#ffffff45'); p.dot(-8, -22, 3.5, 3.5, '#ffffff45'); }
      const blink = (t * .31) % 1 > .97, lx = clampr(o.lookx ?? 0) * 3, ly = clampr(o.looky ?? 0) * 3;
      for (const [x, r] of [[-3, 10], [19, 9]]) {
        if (eyes === 'happy') p.curve(x - r * .8, -5, x, -17, x + r * .8, -5, I, 4.5);
        else if (eyes === 'sleep' || blink) p.curve(x - r * .8, -9, x, -1, x + r * .8, -9, I, 4.5);
        else { p.dot(x, -9, r, r * 1.15, W); p.dot(x + 1.5 + lx, -8 + ly, r * .72, r * .86, I); p.dot(x + 3.5 + lx, -12 + ly, r * .28, r * .28, W); p.dot(x - 1 + lx, -4 + ly, r * .14, r * .14, W); if (eyes === 'wide') p.curve(x - r, -26, x, -31, x + r, -26, I, 3); }
      }
      p.dot(-10, 8, 7, 4.5, '#ff5f8f50'); p.dot(22, 7, 5, 3, '#ff5f8f30');
      if (m <= .05) p.curve(12, 15, 24, eyes === 'happy' ? 27 : 23, 38, 13, I, 3.4);
      if (s === 0 && !o.noshell && o.shell) { p.path('M-26 -20L-18 -12L-9 -22L1 -13L11 -23L20 -14L26 -24Q20 -48 0 -48Q-22 -48 -26 -20Z', '#fff4e0'); p.dot(-6, -34, 5, 6, o.shell); p.dot(10, -32, 4, 5, o.shell); }
    }, { sx: hs, rot: o.tilt ?? 0 });
  }, { sx: z });
}
const clampr = (v) => Math.max(-1, Math.min(1, v));
// 18 eggs (3 pages of 6, 3 variants per trait)
export const EGGS = [
  ['fire', '#ffe2c4', '#f0604a', 'fire'], ['sea', '#d4f4f0', '#3fb4c8', 'sea'], ['leaf', '#eaf6cc', '#6fbf5a', 'leaf'], ['sky', '#e8f0ff', '#7fa8f8', 'sky'], ['moon', '#e2dafc', '#8f7ae0', 'moon'], ['jolly', '#ffe8f4', '#ff8fc4', 'jolly'],
  ['fire', '#ffd4b8', '#ff8432', 'swirl'], ['sea', '#c8f0ff', '#ff8aa8', 'dot'], ['leaf', '#dff6c4', '#ff84b0', 'flower'], ['sky', '#dff4ff', '#ffd23a', 'bolt'], ['moon', '#d4d0fc', '#ffd85a', 'comet'], ['jolly', '#fff4c8', '#5fc4ff', 'confetti'],
  ['fire', '#ffc8b8', '#c83434', 'diamond'], ['sea', '#bfe4ff', '#3878d8', 'stripe'], ['leaf', '#f0ebc8', '#8a9a48', 'acorn'], ['sky', '#f0f8ff', '#a890ff', 'arc'], ['moon', '#c8b8f0', '#78e0d8', 'crescent'], ['jolly', '#ffd8ea', '#e84068', 'heart'],
];
export function drawEgg(p, i, t, { crack = 0, glow = 0 } = {}) {
  const [k, a, b, pat = k] = EGGS[i % EGGS.length], { c } = p; if (glow) p.glow(0, -58, 150, b, glow);
  const shell = 'M0 -124Q50 -110 50 -48Q48 0 0 0Q-48 0 -50 -48Q-50 -110 0 -124Z'; p.path(shell, a); c.save(); c.clip(new Path2D(shell));
  const M = {
    fire: (x, y) => p.path(`M${x - 9} ${y + 10}Q${x - 11} ${y - 4} ${x} ${y - 15}Q${x + 11} ${y - 4} ${x + 9} ${y + 10}Z`, b),
    sea: (x, y) => p.path(`M${x - 15} ${y}q7 -9 14 0t14 0`, null, b, 6),
    leaf: (x, y) => p.path(`M${x} ${y + 11}Q${x - 13} ${y} ${x} ${y - 13}Q${x + 13} ${y} ${x} ${y + 11}Z`, b),
    sky: (x, y) => { p.dot(x - 6, y, 8, 7, b); p.dot(x + 6, y, 8, 7, b); p.dot(x, y - 5, 8, 8, b); },
    moon: (x, y) => p.at(x, y, () => p.path(star, b), { sx: 1.15 }),
    jolly: (x, y) => p.at(x, y, () => p.path(heart, b), { sx: 1.2 }),
    swirl: (x, y) => p.curve(x - 12, y + 6, x, y - 14, x + 12, y + 6, b, 5),
    dot: (x, y) => p.ball(x, y, 10, 10, b),
    flower: (x, y) => { for (let j = 0; j < 5; j++) p.dot(x + Math.cos(j * 1.26) * 7, y + Math.sin(j * 1.26) * 7, 5, 5, b); p.dot(x, y, 4, 4, '#ffd23a'); },
    bolt: (x, y) => p.path(`M${x - 4} ${y + 10}L${x - 9} ${y - 2}H${x - 2}L${x - 5} ${y - 14}L${x + 9} ${y + 1}H${x + 2}L${x + 5} ${y + 10}Z`, b),
    comet: (x, y) => { p.line([[x - 12, y + 8], [x, y]], '#ffffff80', 4); p.at(x, y, () => p.path(star, b), { sx: .9 }); },
    confetti: (x, y) => p.box(x - 6, y - 4, 12, 8, 3, RAIN[Math.abs(x + y) % 6]),
    diamond: (x, y) => p.path(`M${x} ${y - 12}L${x + 10} ${y}L${x} ${y + 12}L${x - 10} ${y}Z`, b),
    stripe: (x, y) => p.line([[x - 36, y], [x + 36, y]], b, 6),
    acorn: (x, y) => { p.ball(x, y + 2, 7, 8, b); p.path(`M${x - 9} ${y - 1}Q${x} ${y - 10} ${x + 9} ${y - 1}Z`, '#5a3a24'); },
    arc: (x, y) => { p.c.strokeStyle = b; p.c.lineWidth = 5; p.c.beginPath(); p.c.arc(x, y + 6, 11, 3.14, 6.28); p.c.stroke(); },
    crescent: (x, y) => p.path(`M${x + 4} ${y - 11}A11 11 0 1 0 ${x + 8} ${y + 8}A9 9 0 0 1 ${x + 4} ${y - 11}Z`, b),
    heart: (x, y) => p.at(x, y, () => p.path(heart, b), { sx: 1.2 }),
  }[pat] ?? ((x, y) => p.dot(x, y, 8, 8, b));
  for (const [x, y] of [[-26, -36], [4, -20], [30, -46], [-8, -62], [22, -80], [-24, -88], [0, -106]]) M(x, y);
  p.dot(-18, -84, 15, 26, '#ffffff60', .3); p.dot(26, -18, 34, 26, '#1a0b4616');
  if (crack > 0) p.line([[-48, -62], [-28, -72], [-14, -56], [4, -74], [18, -58], [34, -70], [50, -58]].slice(0, 2 + Math.floor(crack * 5)), I, 4);
  c.restore();
}
