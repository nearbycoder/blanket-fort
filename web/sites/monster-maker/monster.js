// One monster, drawn and moved. Everything is measured from the middle of its body, which is about 100 across from there to the edge.
// { name, r: [20 radii], c: colour pair, skin, fur, legs: { k, n }, parts: [{ k, a: angle, f: how far out, s: size, t: turn, two }] }
export const N = 20, TAU = Math.PI * 2;
export const COLOURS = [
  // Original 12 (indices 0..11 preserved)
  ['#7be05a', '#ffe25f'], ['#ff7ab8', '#ffd1e8'], ['#5fc6ff', '#fff2b0'], ['#ffa23a', '#ff5f6e'],
  ['#a978ff', '#7dffd0'], ['#ff6a5f', '#ffd66b'], ['#37cdb6', '#ff9ad0'], ['#ffd83d', '#ff8a2a'],
  ['#6f86ff', '#ffb1e6'], ['#d9a06a', '#fff0c8'], ['#e9eefc', '#9fc0ff'], ['#59607f', '#a5ff5f'],
  // 24 new cheerful colour pairs (indices 12..35)
  ['#ff5ea8', '#ffe85f'], ['#45d9a8', '#fff4a3'], ['#7a9cff', '#a8ffea'], ['#ff8c69', '#ffe1b5'],
  ['#c46eff', '#ffb8e6'], ['#3ac7e8', '#ffd36e'], ['#b4e64c', '#58c9b9'], ['#ff6b8b', '#7ce8ff'],
  ['#f7b844', '#8e62ff'], ['#62c466', '#ffb4c8'], ['#ff94c2', '#8ee6b0'], ['#5b8bf5', '#ffcf5c'],
  ['#e86f51', '#70e0c6'], ['#9b72f2', '#ffe07d'], ['#4dc4ff', '#ff7b89'], ['#ffd166', '#4ecdc4'],
  ['#a3e072', '#ff85b3'], ['#ff7f50', '#b5f2ff'], ['#8093f1', '#f7aef8'], ['#3cb371', '#ffe680'],
  ['#f48fb1', '#90caf9'], ['#d49a6a', '#8de4af'], ['#7986cb', '#ffcc80'], ['#2ec4b6', '#ff9f1c'],
];

export const SHAPES = {
  // Original 8
  blob: [100, 102, 104, 106, 106, 105, 106, 106, 104, 102, 100, 98, 97, 97, 98, 98, 98, 97, 97, 98],
  pear: [88, 104, 122, 132, 126, 118, 126, 132, 122, 104, 88, 78, 74, 76, 84, 88, 84, 76, 74, 78],
  tall: [66, 72, 88, 118, 138, 142, 138, 118, 88, 72, 66, 70, 86, 116, 136, 142, 136, 116, 86, 70],
  wide: [146, 136, 112, 90, 80, 78, 80, 90, 112, 136, 146, 132, 104, 84, 74, 72, 74, 84, 104, 132],
  block: [96, 102, 118, 126, 108, 102, 108, 126, 118, 102, 96, 102, 118, 126, 108, 102, 108, 126, 118, 102],
  bean: [104, 116, 126, 118, 104, 96, 98, 100, 92, 78, 74, 84, 104, 120, 122, 112, 104, 100, 98, 100],
  star: [80, 100, 132, 98, 78, 84, 78, 98, 132, 100, 80, 104, 134, 100, 84, 128, 84, 100, 134, 104],
  heart: [122, 112, 106, 108, 118, 134, 118, 108, 106, 112, 122, 130, 130, 118, 94, 74, 94, 118, 130, 130],
  // 16 new silhouettes
  ghost: [96, 104, 118, 132, 92, 132, 92, 132, 118, 104, 96, 98, 104, 112, 118, 122, 118, 112, 104, 98],
  cloud: [128, 106, 122, 116, 94, 110, 94, 116, 122, 106, 128, 112, 128, 102, 122, 128, 122, 102, 128, 112],
  diamond: [138, 108, 86, 86, 108, 138, 108, 86, 86, 108, 138, 108, 86, 86, 108, 138, 108, 86, 86, 108],
  triangle: [90, 112, 138, 134, 112, 104, 112, 134, 138, 112, 90, 74, 72, 86, 116, 146, 116, 86, 72, 74],
  peanut: [68, 92, 118, 130, 128, 122, 128, 130, 118, 92, 68, 90, 114, 124, 120, 114, 120, 124, 114, 90],
  mushroom: [100, 74, 76, 94, 112, 116, 112, 94, 76, 74, 100, 132, 142, 136, 124, 118, 124, 136, 142, 132],
  egg: [98, 110, 118, 120, 118, 116, 118, 120, 118, 110, 98, 92, 92, 100, 114, 124, 114, 100, 92, 92],
  octobell: [104, 118, 136, 124, 98, 116, 98, 124, 136, 118, 104, 100, 112, 126, 132, 134, 132, 126, 112, 100],
  crescent: [76, 92, 114, 128, 130, 126, 122, 124, 126, 124, 120, 122, 126, 124, 116, 104, 86, 66, 62, 68],
  gourd: [82, 108, 130, 138, 132, 124, 132, 138, 130, 108, 82, 66, 68, 84, 104, 114, 104, 84, 68, 66],
  jelly: [116, 128, 134, 118, 94, 88, 94, 118, 134, 128, 116, 110, 112, 118, 124, 128, 124, 118, 112, 110],
  pillow: [108, 118, 132, 128, 104, 96, 104, 128, 132, 118, 108, 118, 132, 128, 104, 96, 104, 128, 132, 118],
  hexagon: [122, 116, 104, 114, 120, 110, 120, 114, 104, 116, 122, 116, 104, 114, 120, 110, 120, 114, 104, 116],
  teardrop: [96, 112, 126, 130, 124, 120, 124, 130, 126, 112, 96, 84, 78, 88, 118, 150, 118, 88, 78, 84],
  bear: [114, 120, 124, 118, 108, 104, 108, 118, 124, 120, 114, 104, 108, 132, 108, 102, 108, 132, 108, 104],
  spiky: [134, 82, 134, 82, 134, 82, 134, 82, 134, 82, 134, 82, 134, 82, 134, 82, 134, 82, 134, 82],
};
export const SHAPE_NAMES = {
  blob: 'Blob', pear: 'Pear', tall: 'Tall', wide: 'Wide', block: 'Block', bean: 'Bean', star: 'Knobbly', heart: 'Heart',
  ghost: 'Ghost', cloud: 'Cloud', diamond: 'Diamond', triangle: 'Pyramid', peanut: 'Peanut', mushroom: 'Toadstool', egg: 'Egg', octobell: 'Octo-bell',
  crescent: 'Moon', gourd: 'Squash', jelly: 'Jelly', pillow: 'Pillow', hexagon: 'Hexagon', teardrop: 'Raindrop', bear: 'Bear', spiky: 'Spiky star',
};

export const SKINS = {
  // Original 8
  plain: 'Plain', tummy: 'Tummy', spots: 'Spots', stripes: 'Stripes', scales: 'Scales', stars: 'Stars', hearts: 'Hearts', patch: 'Patches',
  // 16 new
  polka: 'Polka dots', zigzags: 'Zigzags', argyle: 'Argyle', swirls: 'Swirls', rainbow: 'Rainbow', clouds: 'Clouds', sparkles: 'Sparkles', freckles: 'Freckles',
  cow: 'Cow splodge', tiger: 'Tiger', leopard: 'Leopard', checker: 'Chequered', plaid: 'Tartan', waves: 'Waves', rings: 'Rings', confetti: 'Confetti',
};

export const FURS = {
  // Original 6
  none: 'Smooth', fuzz: 'Fuzzy', shag: 'Shaggy', wool: 'Woolly', spike: 'Spiky', slime: 'Slimy',
  // 12 new
  curls: 'Curly', feathers: 'Feathery', petals: 'Petals', bubbles: 'Bubbly', moss: 'Mossy', crystals: 'Crystals',
  frills: 'Frilly', pompoms: 'Pom-poms', scalesedge: 'Scallops', icicles: 'Icicles', leaves: 'Leafy', lightning: 'Zappy',
};

export const LEGS = {
  // Original 7
  feet: 'Big feet', boots: 'Boots', bird: 'Bird legs', spring: 'Springs', wheel: 'Wheels', tent: 'Wigglers', none: 'No legs',
  // 14 new
  flippers: 'Flippers', hooves: 'Hooves', skates: 'Skates', stilts: 'Stilts', spider: 'Spider', crab: 'Crab legs', paws: 'Big paws',
  wellies: 'Wellies', slippers: 'Slippers', rockets: 'Rockets', ballet: 'Ballet', dino: 'Dino feet', frog: 'Frog legs', cloud: 'Cloud puff',
};

// where a part likes to go: face parts sit on the front, edge parts stick out of the side
export const PARTS = {
  eyes: {
    // Original 7
    round: 'Goggly', sleepy: 'Sleepy', cat: 'Catty', lash: 'Lashes', stary: 'Starry', stalk: 'On stalks', button: 'Button',
    // 14 new
    spiral: 'Swirly', hearteye: 'Hearty', glasses: 'Specs', monocle: 'Monocle', cyclops: 'Big eye', angry: 'Grumpy', wink: 'Winky',
    rainbow: 'Rainbow', butterfly: 'Flutter', bot: 'Robot', sleepystar: 'Dreamy', tristalk: 'Three stalks', visor: 'Visor', flower: 'Daisy',
  },
  mouths: {
    // Original 8
    grin: 'Grin', teeth: 'Toothy', fangs: 'Fangs', oh: 'Oh', beak: 'Beak', tongue: 'Blurp', wobble: 'Wobbly', whisk: 'Moustache',
    // 16 new
    bigsmile: 'Cheesy', bucktooth: 'Buck tooth', ziggrin: 'Zigzag', zipper: 'Zipper', whistle: 'Whistle', kissy: 'Smooch', vamp: 'Tiny fangs', shark: 'Chompy',
    duckbill: 'Duck bill', snout: 'Snout', beard: 'Beardy', lollipop: 'Lollipop', bubblegum: 'Bubblegum', wow: 'Gasp', catsmile: 'Cat smile', megachomp: 'Mega chomp',
  },
  tops: {
    // Original 11
    horn: 'Horns', curl: 'Curly horns', long: 'Long ears', ear: 'Round ears', feel: 'Feelers', fin: 'Fins', tuft: 'Hair', bow: 'Bow', hat: 'Hat', crown: 'Crown', leaf: 'Sprout',
    // 22 new
    unicorn: 'Unicorn', antlers: 'Antlers', bunny: 'Bunny ears', catears: 'Cat ears', bearears: 'Bear ears', dish: 'Dish', mohawk: 'Mohawk', afro: 'Afro puff',
    wizard: 'Wizard hat', chef: 'Chef hat', pirate: 'Pirate hat', party: 'Party hat', beanie: 'Beanie', propeller: 'Propeller', halo: 'Halo', flowercrown: 'Daisy crown',
    viking: 'Viking helm', shroomcap: 'Toadstool', banana: 'Banana peel', nestbird: 'Bird nest', topbowtie: 'Top bow', volcano: 'Mini volcano',
  },
  arms: {
    // Original 6
    noodle: 'Noodly', furry: 'Furry', claw: 'Snippy', tenta: 'Tentacle', bat: 'Bat wings', feather: 'Feathers',
    // 12 new
    mittens: 'Mittens', pincers: 'Crab claws', clamps: 'Robot arms', fairy: 'Fairy wings', butterflyw: 'Butterfly', dragonw: 'Dragon wings',
    bumble: 'Bumble wings', capew: 'Cape wings', leafarms: 'Leafy', springarms: 'Springy', boxing: 'Boxing', wands: 'Star wands',
  },
  tails: {
    // Original 4
    arrow: 'Pointy', fluff: 'Fluffy', dino: 'Dinosaur', curly: 'Curly',
    // 10 new
    cattail: 'Cat tail', foxtail: 'Fox brush', peacock: 'Peacock fan', mermaid: 'Mermaid fin', devil: 'Heart tip',
    springtail: 'Boing tail', startail: 'Star tip', pomtail: 'Pom-pom', dragonspade: 'Dragon tail', lightningtail: 'Bolt tail',
  },
};

export const DANCES = [
  { id: 'bounce', n: 'Classic Bounce', tune: 'dance' },
  { id: 'twirl', n: 'Spin-Twirl', tune: 'twirl' },
  { id: 'boing', n: 'Boing-Hop', tune: 'boing' },
  { id: 'robot', n: 'Robot-Pop', tune: 'robot' },
  { id: 'disco', n: 'Disco-Wave', tune: 'disco' },
  { id: 'shimmy', n: 'Silly-Shimmy', tune: 'shimmy' },
];

export const kindOf = Object.fromEntries(Object.entries(PARTS).flatMap(([g, o]) => Object.keys(o).map((k) => [k, g])));
const SINGLE_EYES = new Set(['cyclops', 'visor', 'monocle', 'tristalk']);
const MID_TOPS = new Set(['tuft', 'bow', 'hat', 'crown', 'leaf', 'unicorn', 'dish', 'mohawk', 'afro', 'wizard', 'chef', 'pirate', 'party', 'beanie', 'propeller', 'halo', 'flowercrown', 'viking', 'shroomcap', 'banana', 'nestbird', 'topbowtie', 'volcano']);
const WINGS = new Set(['bat', 'feather', 'fairy', 'butterflyw', 'dragonw', 'bumble', 'capew']);
const PAIRS = new Set([
  ...Object.keys(PARTS.eyes).filter((k) => !SINGLE_EYES.has(k)),
  ...Object.keys(PARTS.tops).filter((k) => !MID_TOPS.has(k)),
  ...Object.keys(PARTS.arms),
]);
const HOME = { eyes: [-1.05, .38], mouths: [Math.PI / 2, .3], tops: [-1.05, .97], arms: [.12, .95], tails: [.62, .93] };
export const newPart = (k) => {
  const g = kindOf[k], [a, f] = HOME[g], mid = MID_TOPS.has(k);
  let ang = WINGS.has(k) ? -.35 : (k === 'ear' || k === 'bearears' || k === 'catears') ? -.85 : mid ? -Math.PI / 2 : a;
  if (SINGLE_EYES.has(k)) ang = -Math.PI / 2;
  return { k, a: ang, f: SINGLE_EYES.has(k) ? .24 : f, s: 1, t: 0, two: PAIRS.has(k) };
};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), m = (v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${m(n >> 16)},${m(n >> 8 & 255)},${m(n & 255)})`; };
export const edge = (r, a) => { const q = ((a / TAU * N) % N + N) % N, i = Math.floor(q), u = q - i, s = u * u * (3 - 2 * u); return r[i] * (1 - s) + r[(i + 1) % N] * s; };
const seeded = (n) => () => { n = (n * 16807 + 7) % 2147483647; return n / 2147483647; };
export const bodyPath = (r) => { const p = new Path2D(), P = r.map((v, i) => [Math.cos(i * TAU / N) * v, Math.sin(i * TAU / N) * v]), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; p.moveTo(...mid(P[N - 1], P[0])); P.forEach((q, i) => p.quadraticCurveTo(...q, ...mid(q, P[(i + 1) % N]))); p.closePath(); return p; };
export const seat = (r, a) => edge(r, a) * .97;
export const low = (r) => Math.max(...r.map((v, i) => Math.sin(i * TAU / N) * v)) * .97, high = (r) => Math.min(...r.map((v, i) => Math.sin(i * TAU / N) * v)) * .97;
export const size = (m) => m.r.reduce((a, b) => a + b, 0) / N;
const LEG_LEN = {
  feet: 26, boots: 46, bird: 62, spring: 48, wheel: 30, tent: 40, none: 0,
  flippers: 24, hooves: 50, skates: 44, stilts: 76, spider: 54, crab: 44, paws: 32,
  wellies: 48, slippers: 28, rockets: 46, ballet: 56, dino: 38, frog: 42, cloud: 34,
};
export const legLength = (m) => (LEG_LEN[m.legs.k] ?? 30) * clamp(size(m) / 100, .75, 1.3);
export const tall = (m) => low(m.r) + legLength(m);
export const flies = (m) => m.parts.some((p) => WINGS.has(p.k));
export const gait = (m) => flies(m) ? 'flutters just off the ground' : {
  none: 'oozes along on its tummy', wheel: 'rolls, and cannot always stop', spring: 'boings', tent: 'wiggles sideways like a jelly crab',
  flippers: 'flaps along like a keen penguin', hooves: 'clip-clops briskly everywhere', skates: 'zooms about on roller skates',
  stilts: 'strides above the hedges on tall stilts', spider: 'scuttles sideways in a hurry', crab: 'clicks and sidesteps smartly',
  paws: 'pads softly on giant paws', wellies: 'splashes loudly in bright wellies', slippers: 'shuffles softly in cosy slippers',
  rockets: 'blasts off a few inches above the carpet', ballet: 'tiptoes along with great elegance', dino: 'stomps with dramatic little thuds',
  frog: 'boings cheerfully from puddle to puddle', cloud: 'drifts along on a puff of cloud',
}[m.legs.k] ?? (m.legs.n === 1 ? 'hops on its one good leg' : m.legs.n === 2 ? 'waddles' : m.legs.n > 4 ? 'scuttles very fast' : 'gallops, more or less');

const INK = '#22163f', blob = (c, x, y, rx, ry = rx, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.fill(); };
const poly = (c, ...p) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); };
const starAt = (c, x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10, q = i % 2 ? r * .46 : r; c.lineTo(x + Math.sin(a) * q, y - Math.cos(a) * q); } c.closePath(); c.fill(); };
const heartAt = (c, x, y, r) => { c.beginPath(); c.moveTo(x, y + r); c.bezierCurveTo(x - r * 1.9, y - r * .3, x - r * .8, y - r * 1.3, x, y - r * .45); c.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.9, y - r * .3, x, y + r); c.fill(); };

function skin(c, m, path) {
  const [a, b] = COLOURS[m.c % COLOURS.length], R = Math.max(...m.r), rnd = seeded(m.c * 91 + 13), s = m.skin; c.save(); c.clip(path);
  if (s === 'tummy') { c.fillStyle = b; blob(c, 0, low(m.r) * .72, edge(m.r, 0) * .66, low(m.r) * .82); c.strokeStyle = shade(b, -.12); c.lineWidth = 4; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(0, low(m.r) * (.05 + i * .24) - 30, 60, .9, Math.PI - .9); c.stroke(); } }
  else if (s === 'spots') { c.fillStyle = b; for (let i = 0; i < 26; i++) { const q = rnd() * TAU, d = Math.sqrt(rnd()) * R; blob(c, Math.cos(q) * d, Math.sin(q) * d, 6 + rnd() * 13); } }
  else if (s === 'stripes') { c.strokeStyle = b; c.lineWidth = 15; for (let y = -R; y < R + 40; y += 38) { c.beginPath(); c.moveTo(-R, y); c.quadraticCurveTo(0, y + 34, R, y); c.stroke(); } }
  else if (s === 'scales') { c.strokeStyle = shade(a, -.22); c.fillStyle = b + '66'; c.lineWidth = 3.5; for (let y = -R, j = 0; y < R; y += 19, j++) for (let x = -R - (j % 2) * 15; x < R; x += 30) { c.beginPath(); c.arc(x, y, 15, 0, Math.PI); if ((j + x / 30 | 0) % 3 === 0) c.fill(); c.stroke(); } }
  else if (s === 'stars' || s === 'hearts') { c.fillStyle = b; for (let i = 0; i < 20; i++) { const q = i * 2.4, d = Math.sqrt((i + .5) / 20) * R; (s === 'stars' ? starAt : heartAt)(c, Math.cos(q) * d, Math.sin(q) * d, 8 + rnd() * 7); } }
  else if (s === 'patch') { [[-46, -40, 44, b], [52, 34, 50, shade(a, -.2)], [-30, 66, 34, shade(b, .3)]].forEach(([x, y, r, f]) => { c.fillStyle = f; c.save(); c.translate(x, y); c.rotate(x * .01); c.beginPath(); c.roundRect(-r, -r * .8, r * 2, r * 1.6, 12); c.fill(); c.strokeStyle = INK + '99'; c.lineWidth = 3; c.setLineDash([8, 6]); c.beginPath(); c.roundRect(-r + 6, -r * .8 + 6, r * 2 - 12, r * 1.6 - 12, 8); c.stroke(); c.restore(); }); }
  else if (s === 'polka') { c.fillStyle = b; for (let y = -R, j = 0; y <= R; y += 30, j++) for (let x = -R - (j % 2) * 15; x <= R; x += 30) blob(c, x, y, 9); }
  else if (s === 'zigzags') { c.strokeStyle = b; c.lineWidth = 10; c.lineJoin = 'round'; for (let y = -R; y <= R + 30; y += 36) { c.beginPath(); for (let x = -R - 20, j = 0; x <= R + 20; x += 22, j++) c[j ? 'lineTo' : 'moveTo'](x, y + (j % 2 ? 12 : -12)); c.stroke(); } }
  else if (s === 'argyle') { for (let y = -R - 30, j = 0; y <= R + 30; y += 44, j++) for (let x = -R - 30; x <= R + 30; x += 44) { c.fillStyle = (j + Math.round(x / 44)) % 2 ? b : shade(a, -.16); poly(c, x, y - 22, x + 22, y, x, y + 22, x - 22, y); } c.strokeStyle = '#ffffff55'; c.lineWidth = 2; c.setLineDash([5, 5]); for (let i = -R * 2; i <= R * 2; i += 44) { c.beginPath(); c.moveTo(i, -R); c.lineTo(i + R * 2, R); c.moveTo(i, -R); c.lineTo(i - R * 2, R); c.stroke(); } c.setLineDash([]); }
  else if (s === 'swirls') { c.strokeStyle = b; c.lineWidth = 4.5; c.lineCap = 'round'; for (let i = 0; i < 12; i++) { const q = i * 2.4, d = Math.sqrt((i + .4) / 12) * R * .88, cx = Math.cos(q) * d, cy = Math.sin(q) * d; c.beginPath(); for (let u = 0; u < 16; u++) { const ag = u * .55, rr = u * 1.4; c[u ? 'lineTo' : 'moveTo'](cx + Math.cos(ag) * rr, cy + Math.sin(ag) * rr); } c.stroke(); } }
  else if (s === 'rainbow') { const cols = ['#ff6b7a', '#ffa94d', '#ffe25f', '#7be05a', '#5fc6ff', '#a978ff']; const h = (R * 2) / cols.length; cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(-R - 10, -R + i * h, R * 2 + 20, h + 2); }); }
  else if (s === 'clouds') { c.fillStyle = '#ffffffaa'; for (let i = 0; i < 9; i++) { const q = i * 2.3 + .4, d = Math.sqrt((i + .3) / 9) * R * .85, cx = Math.cos(q) * d, cy = Math.sin(q) * d; blob(c, cx, cy, 18, 12); blob(c, cx - 12, cy + 3, 12, 9); blob(c, cx + 13, cy + 3, 13, 9); } }
  else if (s === 'sparkles') { for (let i = 0; i < 24; i++) { const q = rnd() * TAU, d = Math.sqrt(rnd()) * R * .92, x = Math.cos(q) * d, y = Math.sin(q) * d, rr = 5 + rnd() * 9; c.fillStyle = i % 2 ? '#fff' : b; poly(c, x, y - rr, x + rr * .28, y - rr * .28, x + rr, y, x + rr * .28, y + rr * .28, x, y + rr, x - rr * .28, y + rr * .28, x - rr, y, x - rr * .28, y - rr * .28); } }
  else if (s === 'freckles') { c.fillStyle = shade(a, -.32); for (let i = 0; i < 42; i++) { const x = (rnd() - .5) * R * 1.5, y = (rnd() - .5) * R * 1.1; blob(c, x, y, 2.5 + rnd() * 3.5); } }
  else if (s === 'cow') { c.fillStyle = shade(b, -.35); for (const [x, y, rx, ry, ag] of [[-58, -44, 42, 28, .4], [62, -24, 36, 46, -.3], [-44, 58, 48, 30, -.2], [44, 62, 34, 24, .5], [4, -76, 32, 22, .1]]) blob(c, x, y, rx, ry, ag); }
  else if (s === 'tiger') { c.fillStyle = shade(a, -.45); for (let y = -R + 12; y <= R; y += 34) { poly(c, -R - 10, y - 9, -22, y, -R - 10, y + 9); poly(c, R + 10, y + 8, 22, y + 17, R + 10, y + 26); } }
  else if (s === 'leopard') { for (let i = 0; i < 18; i++) { const q = i * 2.4, d = Math.sqrt((i + .3) / 18) * R * .9, x = Math.cos(q) * d, y = Math.sin(q) * d; c.fillStyle = b; blob(c, x, y, 10, 8, q); c.strokeStyle = shade(a, -.42); c.lineWidth = 4; c.beginPath(); c.arc(x, y, 11, q, q + 4.4); c.stroke(); } }
  else if (s === 'checker') { const sz = 28; c.fillStyle = b; for (let y = -R - sz, j = 0; y <= R + sz; y += sz, j++) for (let x = -R - sz, i = 0; x <= R + sz; x += sz, i++) if ((i + j) % 2) c.fillRect(x, y, sz, sz); }
  else if (s === 'plaid') { c.fillStyle = b + '77'; for (let x = -R; x <= R; x += 44) c.fillRect(x, -R - 10, 16, R * 2 + 20); for (let y = -R; y <= R; y += 44) c.fillRect(-R - 10, y, R * 2 + 20, 16); c.strokeStyle = shade(a, -.32); c.lineWidth = 3; for (let x = -R + 8; x <= R; x += 44) { c.beginPath(); c.moveTo(x, -R); c.lineTo(x, R); c.stroke(); } for (let y = -R + 8; y <= R; y += 44) { c.beginPath(); c.moveTo(-R, y); c.lineTo(R, y); c.stroke(); } }
  else if (s === 'waves') { c.strokeStyle = b; c.lineWidth = 10; c.lineCap = 'round'; for (let y = -R; y <= R + 30; y += 30) { c.beginPath(); for (let x = -R - 20; x <= R + 20; x += 10) c[x === -R - 20 ? 'moveTo' : 'lineTo'](x, y + Math.sin(x * .08 + y) * 9); c.stroke(); } }
  else if (s === 'rings') { c.strokeStyle = b; c.lineWidth = 10; for (let r = 20; r < R + 40; r += 30) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); } }
  else if (s === 'confetti') { const cols = ['#ff5fa8', '#ffe25f', '#5fc6ff', '#7be05a', '#ffffff', b]; for (let i = 0; i < 36; i++) { const q = rnd() * TAU, d = Math.sqrt(rnd()) * R * .95; c.save(); c.translate(Math.cos(q) * d, Math.sin(q) * d); c.rotate(rnd() * TAU); c.fillStyle = cols[i % cols.length]; c.fillRect(-7, -3, 14, 6); c.restore(); } }
  let g = c.createRadialGradient(-R * .35, -R * .5, 8, 0, 0, R * 1.35); g.addColorStop(0, '#ffffff70'); g.addColorStop(.35, '#ffffff14'); g.addColorStop(.62, '#00000000'); g.addColorStop(1, '#1a0b5066'); c.fillStyle = g; c.fillRect(-R * 1.1, -R * 1.1, R * 2.2, R * 2.2); c.restore();
}

function fur(c, m, t) {
  const [a, b] = COLOURS[m.c % COLOURS.length], k = m.fur; if (k === 'none') return; c.fillStyle = a;
  const n = { fuzz: 64, shag: 46, wool: 22, spike: 26, slime: 12, curls: 24, feathers: 28, petals: 18, bubbles: 22, moss: 34, crystals: 18, frills: 26, pompoms: 16, scalesedge: 24, icicles: 16, leaves: 20, lightning: 16 }[k] ?? 24;
  for (let i = 0; i < n; i++) {
    const q = i / n * TAU, R = seat(m.r, q), x = Math.cos(q) * R, y = Math.sin(q) * R, sway = Math.sin(t * 2.4 + i) * .12;
    c.save(); c.translate(x, y); c.rotate(q + sway + (k === 'shag' ? .5 * Math.cos(q) : 0));
    if (k === 'fuzz') poly(c, -8, -6, 11 + i % 3 * 3, 0, -8, 6);
    else if (k === 'shag') { c.beginPath(); c.moveTo(-12, -11); c.quadraticCurveTo(14, -10, 24 + i % 3 * 5, 6); c.quadraticCurveTo(6, 10, -12, 11); c.fill(); }
    else if (k === 'wool') blob(c, 0, 0, R * .19);
    else if (k === 'spike') { c.fillStyle = b; poly(c, -7, -10, 25, 0, -7, 10); }
    else if (k === 'slime') { if (Math.sin(q) > -.3) { c.rotate(-q - sway); const L = (16 + (i * 7 % 5) * 7) * (.8 + .3 * Math.sin(t * 1.5 + i)); c.beginPath(); c.moveTo(-10, -12); c.lineTo(-7, L); c.arc(0, L, 7, Math.PI, 0, true); c.lineTo(10, -12); c.fill(); } }
    else if (k === 'curls') { c.strokeStyle = shade(a, -.12); c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(6, 0, 10, -.5, 4.4); c.stroke(); }
    else if (k === 'feathers') { c.fillStyle = i % 2 ? a : b; blob(c, 9, 0, 16, 6); c.strokeStyle = shade(a, -.25); c.lineWidth = 1.6; c.beginPath(); c.moveTo(-4, 0); c.lineTo(22, 0); c.stroke(); }
    else if (k === 'petals') { c.fillStyle = i % 2 ? b : shade(b, .25); blob(c, 12, 0, 18, 11); c.fillStyle = '#fff5'; blob(c, 8, -2, 8, 4); }
    else if (k === 'bubbles') { c.fillStyle = '#ffffff88'; blob(c, 8, 0, 9 + i % 3 * 4); c.fillStyle = '#fff'; blob(c, 11, -3, 3); }
    else if (k === 'moss') { c.fillStyle = i % 2 ? '#4ca84a' : '#73c95b'; blob(c, 4, 0, 10 + i % 3 * 3, 12); }
    else if (k === 'crystals') { c.fillStyle = i % 2 ? '#9bf0ff' : b; poly(c, -6, -9, 14, -7, 26, 0, 14, 7, -6, 9); c.fillStyle = '#ffffff88'; poly(c, -2, -6, 14, -5, 22, 0, 10, 0); }
    else if (k === 'frills') { c.fillStyle = b; c.beginPath(); c.arc(5, 0, 12, -Math.PI / 2, Math.PI / 2); c.fill(); c.fillStyle = '#fff6'; blob(c, 9, 0, 4); }
    else if (k === 'pompoms') { c.strokeStyle = shade(a, -.25); c.lineWidth = 3; c.beginPath(); c.moveTo(-4, 0); c.lineTo(14, 0); c.stroke(); c.fillStyle = i % 2 ? b : '#fff'; blob(c, 18, 0, 9); }
    else if (k === 'scalesedge') { c.fillStyle = shade(a, -.12); blob(c, 4, 0, 13, 12); c.fillStyle = b; blob(c, 7, 0, 7, 7); }
    else if (k === 'icicles') { if (Math.sin(q) > -.25) { c.rotate(-q - sway); c.fillStyle = '#c4f4ff'; poly(c, -7, -6, 7, -6, 0, 22 + (i * 5 % 4) * 7); c.fillStyle = '#fff9'; poly(c, -3, -6, 2, -6, 0, 18); } }
    else if (k === 'leaves') { c.fillStyle = i % 2 ? '#59c74c' : '#85e060'; c.beginPath(); c.moveTo(-4, 0); c.quadraticCurveTo(10, -14, 24, 0); c.quadraticCurveTo(10, 14, -4, 0); c.fill(); }
    else if (k === 'lightning') { c.fillStyle = '#ffe84f'; poly(c, -4, -6, 12, -8, 8, -1, 24, 0, 8, 9, 10, 2, -4, 6); }
    c.restore();
  }
}

function legs(c, m, p) {
  const { k, n } = m.legs, L = legLength(m), floor = low(m.r) + L, [a, b] = COLOURS[m.c % COLOURS.length], wide = Math.min(edge(m.r, Math.PI / 2 - .7), edge(m.r, Math.PI / 2 + .7)) * .62;
  if (k === 'none') return;
  if (k === 'cloud') {
    const cy = floor - 14 + Math.sin(p.t * 3) * 4;
    c.fillStyle = '#ffffff';
    for (let i = -2; i <= 2; i++) blob(c, i * 28, cy + Math.abs(i) * 3, 26 - Math.abs(i) * 3, 20);
    c.fillStyle = '#dce8ff';
    for (let i = -1; i <= 1; i++) blob(c, i * 24, cy + 8, 22, 11);
    return;
  }
  for (let i = 0; i < n; i++) {
    const x = n === 1 ? 0 : -wide + i * 2 * wide / (n - 1), ang = Math.atan2(low(m.r), x || .01), hy = Math.min(low(m.r) - 8, seat(m.r, ang) * Math.sin(ang) - 12), ph = p.step + (n === 2 ? i * Math.PI : i * TAU / n * 1.5), fx = x + Math.cos(ph) * p.stride * 20, fy = floor - Math.max(0, Math.sin(ph)) * p.stride * 20 + p.air * .3;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'feet') { c.strokeStyle = shade(a, -.18); c.lineWidth = 24; c.beginPath(); c.moveTo(x, hy); c.lineTo(fx, fy - 12); c.stroke(); c.fillStyle = shade(a, -.1); blob(c, fx + 3, fy - 9, 25, 12); c.fillStyle = b; for (const d of [-13, 3, 18]) blob(c, fx + d, fy - 8, 5.5, 7); }
    else if (k === 'boots') { c.strokeStyle = shade(a, -.12); c.lineWidth = 15; c.beginPath(); c.moveTo(x, hy); c.quadraticCurveTo(x + (fx - x) * .3 - 5, (hy + fy) / 2, fx, fy - 22); c.stroke(); c.fillStyle = b; c.beginPath(); c.roundRect(fx - 12, fy - 36, 24, 34, 7); c.roundRect(fx - 12, fy - 18, 40, 18, [6, 12, 4, 4]); c.fill(); c.fillStyle = INK; c.fillRect(fx - 13, fy - 4, 42, 5); c.fillStyle = '#fff9'; c.fillRect(fx - 12, fy - 34, 24, 5); }
    else if (k === 'bird') { c.strokeStyle = '#ff9d2a'; c.lineWidth = 7; const kx = (x + fx) / 2 - 12, ky = (hy + fy) / 2; c.beginPath(); c.moveTo(x, hy); c.lineTo(kx, ky); c.lineTo(fx, fy - 3); for (const d of [-14, 6, 20]) { c.moveTo(fx, fy - 6); c.lineTo(fx + d, fy - 1); } c.stroke(); }
    else if (k === 'spring') { c.strokeStyle = '#c4cbe6'; c.lineWidth = 6; const h0 = hy, h1 = fy - 9; c.beginPath(); for (let j = 0; j <= 9; j++) c.lineTo(x + (j % 2 ? 13 : -13) * (j && j < 9 ? 1 : 0), h0 + (h1 - h0) * j / 9); c.stroke(); c.fillStyle = b; c.beginPath(); c.roundRect(x - 21, fy - 11, 42, 11, 6); c.fill(); }
    else if (k === 'wheel') { c.strokeStyle = shade(a, -.2); c.lineWidth = 12; c.beginPath(); c.moveTo(x, hy); c.lineTo(x, floor - 19); c.stroke(); c.fillStyle = INK; blob(c, x, floor - 19, 20); c.fillStyle = b; blob(c, x, floor - 19, 12); c.strokeStyle = INK; c.lineWidth = 3; for (let j = 0; j < 3; j++) { const q = p.roll + j * TAU / 6; c.beginPath(); c.moveTo(x - Math.cos(q) * 12, floor - 19 - Math.sin(q) * 12); c.lineTo(x + Math.cos(q) * 12, floor - 19 + Math.sin(q) * 12); c.stroke(); } }
    else if (k === 'tent') { c.strokeStyle = shade(a, -.1); for (let j = 0; j < 7; j++) { c.lineWidth = 22 - j * 2.4; const y = (u) => hy + (floor - 4 - hy) * u, xx = (u) => x + Math.sin(ph + u * 4) * 12 * u * (.5 + p.stride) + u * u * (i - (n - 1) / 2) * 9; c.beginPath(); c.moveTo(xx(j / 7), y(j / 7)); c.lineTo(xx((j + 1) / 7), y((j + 1) / 7)); c.stroke(); } }
    else if (k === 'flippers') { c.strokeStyle = shade(a, -.15); c.lineWidth = 14; c.beginPath(); c.moveTo(x, hy); c.lineTo(fx, fy - 10); c.stroke(); c.fillStyle = '#ff9233'; poly(c, fx - 12, fy - 12, fx + 26, fy - 2, fx + 18, fy + 2, fx - 18, fy + 2); }
    else if (k === 'hooves') { c.strokeStyle = shade(a, -.16); c.lineWidth = 13; c.beginPath(); c.moveTo(x, hy); c.lineTo(fx, fy - 16); c.stroke(); c.fillStyle = INK; poly(c, fx - 11, fy - 16, fx + 11, fy - 16, fx + 14, fy, fx - 14, fy); c.fillStyle = '#fff5'; c.fillRect(fx - 4, fy - 15, 4, 10); }
    else if (k === 'skates') { c.strokeStyle = shade(a, -.12); c.lineWidth = 13; c.beginPath(); c.moveTo(x, hy); c.lineTo(fx, fy - 26); c.stroke(); c.fillStyle = b; c.beginPath(); c.roundRect(fx - 12, fy - 34, 24, 24, 6); c.roundRect(fx - 12, fy - 22, 34, 14, [4, 10, 4, 4]); c.fill(); c.fillStyle = '#ff5f8a'; blob(c, fx - 6, fy - 5, 6); blob(c, fx + 14, fy - 5, 6); c.fillStyle = '#fff'; blob(c, fx - 6, fy - 5, 2.5); blob(c, fx + 14, fy - 5, 2.5); }
    else if (k === 'stilts') { c.strokeStyle = '#c88b4b'; c.lineWidth = 9; c.beginPath(); c.moveTo(x, hy - 14); c.lineTo(fx, fy); c.stroke(); c.fillStyle = b; c.beginPath(); c.roundRect(fx - 14, hy + (fy - hy) * .35, 28, 12, 5); c.fill(); c.fillStyle = INK; blob(c, fx, fy - 2, 6, 4); }
    else if (k === 'spider') { const dir = i < n / 2 ? -1 : 1, kx = x + dir * 28, ky = (hy + fy) / 2 - 14; c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(x, hy); c.lineTo(kx, ky); c.lineTo(fx + dir * 16, fy - 2); c.stroke(); c.fillStyle = b; blob(c, kx, ky, 5); }
    else if (k === 'crab') { const dir = i < n / 2 ? -1 : 1, kx = x + dir * 22, ky = (hy + fy) / 2 - 6; c.strokeStyle = '#ff5f4f'; c.lineWidth = 10; c.beginPath(); c.moveTo(x, hy); c.lineTo(kx, ky); c.lineTo(fx + dir * 14, fy - 1); c.stroke(); }
    else if (k === 'paws') { c.strokeStyle = shade(a, -.12); c.lineWidth = 22; c.beginPath(); c.moveTo(x, hy); c.lineTo(fx, fy - 12); c.stroke(); c.fillStyle = shade(a, -.06); blob(c, fx + 2, fy - 10, 22, 13); c.fillStyle = b; blob(c, fx + 2, fy - 8, 9, 6); for (const d of [-10, 2, 13]) blob(c, fx + d, fy - 17, 4.5); }
    else if (k === 'wellies') { c.strokeStyle = shade(a, -.12); c.lineWidth = 14; c.beginPath(); c.moveTo(x, hy); c.lineTo(fx, fy - 30); c.stroke(); c.fillStyle = '#ffe03a'; c.beginPath(); c.roundRect(fx - 12, fy - 38, 24, 36, 7); c.roundRect(fx - 12, fy - 16, 36, 16, [4, 10, 4, 4]); c.fill(); c.fillStyle = '#ff5f7a'; c.fillRect(fx - 12, fy - 35, 24, 6); c.fillRect(fx - 12, fy - 4, 36, 4); }
    else if (k === 'slippers') { c.strokeStyle = shade(a, -.14); c.lineWidth = 16; c.beginPath(); c.moveTo(x, hy); c.lineTo(fx, fy - 10); c.stroke(); c.fillStyle = '#ffb3d9'; blob(c, fx + 6, fy - 9, 24, 11); c.fillStyle = '#fff'; blob(c, fx + 22, fy - 13, 6); blob(c, fx + 15, fy - 18, 4, 8, -.3); blob(c, fx + 22, fy - 18, 4, 8, .3); }
    else if (k === 'rockets') { c.fillStyle = '#d8dff5'; c.beginPath(); c.roundRect(x - 13, hy, 26, L - 14, [6, 6, 10, 10]); c.fill(); c.fillStyle = '#ff5f6e'; c.fillRect(x - 13, hy + 8, 26, 8); const fl = 14 + Math.sin(p.t * 24 + i * 2) * 6; c.fillStyle = '#ff9d2a'; poly(c, x - 9, floor - 14, x + 9, floor - 14, x, floor - 14 + fl); c.fillStyle = '#fff27a'; poly(c, x - 5, floor - 14, x + 5, floor - 14, x, floor - 14 + fl * .6); }
    else if (k === 'ballet') { c.strokeStyle = shade(a, -.1); c.lineWidth = 10; c.beginPath(); c.moveTo(x, hy); c.lineTo(fx, fy - 14); c.stroke(); c.strokeStyle = '#ff85b8'; c.lineWidth = 2.5; for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(fx - 5, fy - 18 - j * 7); c.lineTo(fx + 5, fy - 14 - j * 7); c.stroke(); } c.fillStyle = '#ff85b8'; blob(c, fx + 4, fy - 6, 13, 7, .4); }
    else if (k === 'dino') { c.strokeStyle = shade(a, -.15); c.lineWidth = 24; c.beginPath(); c.moveTo(x, hy); c.lineTo(fx, fy - 12); c.stroke(); c.fillStyle = shade(a, -.08); blob(c, fx + 4, fy - 10, 24, 13); c.fillStyle = '#fff6dc'; for (const d of [-10, 6, 20]) poly(c, fx + d - 5, fy - 4, fx + d + 5, fy - 4, fx + d + 2, fy + 4); }
    else if (k === 'frog') { const dir = i < n / 2 ? -1 : 1, kx = x + dir * 20, ky = (hy + fy) / 2; c.strokeStyle = '#4ec45a'; c.lineWidth = 12; c.beginPath(); c.moveTo(x, hy); c.lineTo(kx, ky); c.lineTo(fx, fy - 4); c.stroke(); c.fillStyle = '#4ec45a'; blob(c, fx + dir * 6, fy - 4, 18, 7); for (const d of [-10, 0, 10]) blob(c, fx + dir * 12 + d, fy - 2, 4); }
  }
}

const eyeball = (c, r, p, i, iris = INK) => {
  const b = p.blink(i); c.fillStyle = '#fff'; blob(c, 0, 0, r, r * Math.max(.08, b));
  if (b > .3) { const x = p.look[0] * r * .38, y = p.look[1] * r * .38; c.fillStyle = iris; blob(c, x, y, r * .55, r * .55 * b); c.fillStyle = INK; blob(c, x, y, r * .36, r * .36 * b); c.fillStyle = '#fff'; blob(c, x + r * .16, y - r * .2, r * .15); }
  else { c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(0, -r * .3, r * .8, .4, Math.PI - .4); c.stroke(); }
};

const DRAW = {
  // === EYES (7 original + 14 new = 21) ===
  round: (c, p, a, b, i) => eyeball(c, 21, p, i),
  button: (c, p, a, b, i) => { c.fillStyle = INK; blob(c, 0, 0, 12, 12 * Math.max(.1, p.blink(i))); c.fillStyle = '#fff'; blob(c, 4, -4, 3.5 * Math.max(0, p.blink(i))); },
  sleepy: (c, p, a, b, i) => { eyeball(c, 20, p, i, '#5f8bff'); c.fillStyle = shade(a, -.16); c.beginPath(); c.arc(0, 0, 21.5, Math.PI * 1.02, TAU * .995); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-21, 0); c.lineTo(21, 0); c.stroke(); },
  cat: (c, p, a, b, i) => { const k = p.blink(i); c.fillStyle = '#e6ff6b'; c.beginPath(); c.moveTo(-23, 2); c.quadraticCurveTo(0, -24 * k, 23, 2); c.quadraticCurveTo(0, 21 * k, -23, 2); c.fill(); c.fillStyle = INK; blob(c, p.look[0] * 6, 0, 4.5, 13 * k); },
  lash: (c, p, a, b, i) => { eyeball(c, 20, p, i, '#38c6a0'); c.strokeStyle = INK; c.lineWidth = 3.5; c.lineCap = 'round'; for (const q of [-2.35, -1.95, -1.57, -1.2, -.8]) { c.beginPath(); c.moveTo(Math.cos(q) * 20, Math.sin(q) * 20); c.lineTo(Math.cos(q) * 31, Math.sin(q) * 31); c.stroke(); } },
  stary: (c, p, a, b, i) => { c.fillStyle = INK; blob(c, 0, 0, 20, 20 * Math.max(.1, p.blink(i))); if (p.blink(i) > .4) { c.fillStyle = '#ffe25f'; c.save(); c.translate(p.look[0] * 5, p.look[1] * 5); c.rotate(p.t * .8); starAt(c, 0, 0, 14); c.restore(); } },
  stalk: (c, p, a, b, i) => { const w = Math.sin(p.t * 2.6 + i * 2) * 8 + p.sway * 9; c.strokeStyle = shade(a, -.1); c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 10); c.quadraticCurveTo(0, -30, w, -54); c.stroke(); c.save(); c.translate(w, -62); c.fillStyle = a; blob(c, 0, 1, 23); eyeball(c, 18, p, i); c.restore(); },
  spiral: (c, p) => { c.fillStyle = '#fff'; blob(c, 0, 0, 20); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); for (let u = 0; u < 24; u++) { const ag = u * .5 + p.t * 4, r = u * .75; c[u ? 'lineTo' : 'moveTo'](Math.cos(ag) * r, Math.sin(ag) * r); } c.stroke(); },
  hearteye: (c, p, a, b, i) => { c.fillStyle = '#fff'; blob(c, 0, 0, 21, 21 * Math.max(.1, p.blink(i))); if (p.blink(i) > .3) { c.fillStyle = '#ff4d88'; heartAt(c, p.look[0] * 4, p.look[1] * 4, 12); c.fillStyle = '#fff'; blob(c, p.look[0] * 4 - 4, p.look[1] * 4 - 4, 3); } },
  glasses: (c, p, a, b, i) => { eyeball(c, 18, p, i, '#4b9cff'); c.strokeStyle = '#ff6b4a'; c.lineWidth = 4.5; c.beginPath(); c.arc(0, 0, 21, 0, TAU); c.stroke(); c.fillStyle = '#ffffff44'; blob(c, -6, -7, 6, 3, -.5); },
  monocle: (c, p, a, b, i) => { eyeball(c, 22, p, i, '#7a5cff'); c.strokeStyle = '#ffd24a'; c.lineWidth = 4.5; c.beginPath(); c.arc(0, 0, 25, 0, TAU); c.stroke(); c.strokeStyle = '#ffd24a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(23, 10); c.quadraticCurveTo(28, 30, 18, 46); c.stroke(); },
  cyclops: (c, p, a, b, i) => { c.fillStyle = shade(a, -.14); blob(c, 0, 0, 36); eyeball(c, 31, p, i, '#39c6a4'); },
  angry: (c, p, a, b, i) => { eyeball(c, 20, p, i, '#ff6b4a'); c.fillStyle = shade(a, -.18); poly(c, -24, -18, 24, -4, 24, -24, -24, -24); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-22, -14); c.lineTo(22, -2); c.stroke(); },
  wink: (c, p, a, b, i) => { if (i % 2 === 0) { eyeball(c, 20, p, i, '#ff6fae'); } else { c.strokeStyle = INK; c.lineWidth = 4.5; c.lineCap = 'round'; c.beginPath(); c.arc(0, 4, 15, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); } },
  rainbow: (c, p, a, b, i) => { const bk = p.blink(i); c.fillStyle = '#fff'; blob(c, 0, 0, 21, 21 * Math.max(.1, bk)); if (bk > .3) { const x = p.look[0] * 6, y = p.look[1] * 6; ['#ff5f7a', '#ffbe3a', '#64dd72', '#4dc4ff', INK].forEach((col, j) => { c.fillStyle = col; blob(c, x, y, (14 - j * 2.4), (14 - j * 2.4) * bk); }); c.fillStyle = '#fff'; blob(c, x + 3, y - 4, 3); } },
  butterfly: (c, p, a, b, i) => { c.fillStyle = '#ff94d2'; blob(c, -16, -6, 13, 10, -.4); blob(c, 16, -6, 13, 10, .4); blob(c, -13, 8, 9, 8, .3); blob(c, 13, 8, 9, 8, -.3); eyeball(c, 15, p, i, '#8c5bff'); },
  bot: (c, p, a, b, i) => { c.fillStyle = '#364266'; c.beginPath(); c.roundRect(-21, -17, 42, 34, 7); c.fill(); c.fillStyle = '#52ffe2'; c.beginPath(); c.roundRect(-16, -12, 32, 24, 4); c.fill(); c.fillStyle = INK; c.fillRect(p.look[0] * 8 - 5, p.look[1] * 5 - 5, 10, 10); void i; },
  sleepystar: (c, p, a, b, i) => { c.fillStyle = '#2d236a'; blob(c, 0, 0, 20); c.fillStyle = '#ffe25f'; c.beginPath(); c.arc(-2, 0, 12, .5, TAU - .5); c.fill(); c.fillStyle = '#2d236a'; blob(c, 4, -2, 9); c.fillStyle = '#fff'; starAt(c, 8, -4, 5); void i; },
  tristalk: (c, p, a, b, i) => { for (const [dx, dy, j] of [[-26, -42, 0], [0, -56, 1], [26, -42, 2]]) { const w = Math.sin(p.t * 2.5 + j * 1.6) * 5; c.strokeStyle = shade(a, -.12); c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 8); c.quadraticCurveTo(dx * .4, dy * .5, dx + w, dy); c.stroke(); c.save(); c.translate(dx + w, dy - 6); c.fillStyle = a; blob(c, 0, 0, 14); eyeball(c, 11, p, i + j); c.restore(); } },
  visor: (c, p) => { c.fillStyle = '#232850'; c.beginPath(); c.roundRect(-44, -15, 88, 30, 14); c.fill(); c.fillStyle = '#47f0ff'; c.beginPath(); c.roundRect(-38, -10, 76, 20, 10); c.fill(); c.fillStyle = '#ff4f7a'; blob(c, Math.sin(p.t * 3.5) * 24, 0, 7); c.fillStyle = '#ffffff88'; c.fillRect(-30, -7, 60, 4); },
  flower: (c, p, a, b, i) => { c.fillStyle = '#ffe059'; for (let j = 0; j < 8; j++) { const q = j * TAU / 8 + p.t * .5; blob(c, Math.cos(q) * 18, Math.sin(q) * 18, 8); } eyeball(c, 15, p, i, '#ff7ab8'); },

  // === MOUTHS (8 original + 16 new = 24) ===
  grin: (c, p) => { const o = p.mouth * 20; c.fillStyle = '#5a1440'; c.beginPath(); c.moveTo(-38, -4); c.quadraticCurveTo(0, 14 - o * .3, 38, -4); c.quadraticCurveTo(28, 34 + o, 0, 34 + o); c.quadraticCurveTo(-28, 34 + o, -38, -4); c.fill(); c.save(); c.clip(); c.fillStyle = '#ff6f91'; blob(c, 0, 37 + o, 21, 14); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-36, -8); c.quadraticCurveTo(0, 12, 36, -8); c.lineTo(32, 6); c.quadraticCurveTo(0, 21, -32, 6); c.fill(); c.restore(); },
  teeth: (c, p) => { const o = p.mouth * 16; c.fillStyle = '#5a1440'; c.beginPath(); c.roundRect(-44, -14, 88, 32 + o, 15); c.fill(); c.save(); c.clip(); c.fillStyle = '#fff'; for (let i = 0; i < 7; i++) { c.beginPath(); c.roundRect(-43 + i * 12.6, -16, 11, 15 + i % 2 * 3, 4); c.roundRect(-43 + i * 12.6, 7 + o, 11, 18, 4); c.fill(); } c.restore(); },
  fangs: (c, p) => { const o = p.mouth * 20; c.strokeStyle = c.fillStyle = '#5a1440'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-34, -2); c.quadraticCurveTo(0, 12, 34, -2); c.quadraticCurveTo(0, 16 + o * 2, -34, -2); c.fill(); c.stroke(); c.fillStyle = '#fff'; poly(c, -23, 2, -10, 6, -16, 25); poly(c, 23, 2, 10, 6, 16, 25); },
  oh: (c, p) => { const o = .7 + p.mouth * .7; c.fillStyle = '#5a1440'; blob(c, 0, 4, 16 * (1.15 - p.mouth * .2), 20 * o); c.fillStyle = '#ff6f91'; blob(c, 0, 4 + 10 * o, 9, 6 * o); },
  beak: (c, p) => { const o = p.mouth * 14; c.fillStyle = '#e8801a'; c.beginPath(); c.moveTo(-24, 2); c.quadraticCurveTo(0, 32 + o, 24, 2 + o * .3); c.fill(); c.fillStyle = '#ffb02e'; c.beginPath(); c.moveTo(-29, 2); c.quadraticCurveTo(0, -30, 29, 2); c.quadraticCurveTo(4, 7, 0, 21 - o * .5); c.quadraticCurveTo(-4, 7, -29, 2); c.fill(); c.fillStyle = INK; blob(c, -7, -5, 2, 3); blob(c, 7, -5, 2, 3); },
  tongue: (c, p) => { c.fillStyle = '#ff5f86'; const L = 28 + p.mouth * 24 + Math.sin(p.t * 5) * 3; c.beginPath(); c.moveTo(-4, 6); c.lineTo(-2, L); c.arc(11, L, 13, Math.PI, 0, true); c.lineTo(26, 5); c.fill(); c.strokeStyle = '#c93a63'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(11, 12); c.lineTo(11, L); c.stroke(); c.strokeStyle = '#5a1440'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-34, -3); c.quadraticCurveTo(0, 18, 34, -3); c.stroke(); },
  wobble: (c, p) => { c.strokeStyle = '#5a1440'; c.lineWidth = 6; c.lineCap = c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= 24; i++) c.lineTo(-36 + i * 3, Math.sin(i * 1.05 + p.t * 3) * (5 + p.mouth * 9) + 4); c.stroke(); },
  whisk: (c, p, a, b) => { const w = Math.sin(p.t * 3) * .08 + p.mouth * .3; c.fillStyle = shade(b, -.45); for (const k of [-1, 1]) { c.save(); c.scale(k, 1); c.rotate(-w); c.beginPath(); c.moveTo(0, -5); c.bezierCurveTo(20, -20, 32, 4, 50, -12); c.bezierCurveTo(46, 16, 14, 18, 0, 5); c.fill(); c.restore(); } c.fillStyle = '#5a1440'; blob(c, 0, 17, 9, 4 + p.mouth * 9); },
  bigsmile: (c, p) => { const o = p.mouth * 16; c.fillStyle = '#fff'; c.strokeStyle = '#5a1440'; c.lineWidth = 4; c.beginPath(); c.moveTo(-44, -6); c.quadraticCurveTo(0, 4, 44, -6); c.quadraticCurveTo(36, 28 + o, 0, 28 + o); c.quadraticCurveTo(-36, 28 + o, -44, -6); c.fill(); c.stroke(); c.beginPath(); for (let x = -28; x <= 28; x += 14) { c.moveTo(x, -2); c.lineTo(x, 22 + o * .6); } c.stroke(); },
  bucktooth: (c, p) => { const o = p.mouth * 14; c.strokeStyle = '#5a1440'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-32, -2); c.quadraticCurveTo(0, 14 + o, 32, -2); c.stroke(); c.fillStyle = '#fff'; c.strokeStyle = '#5a1440'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(-13, 3, 12, 16, 3); c.roundRect(1, 3, 12, 16, 3); c.fill(); c.stroke(); },
  ziggrin: (c, p) => { const o = 4 + p.mouth * 12; c.strokeStyle = '#5a1440'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= 8; i++) c[i ? 'lineTo' : 'moveTo'](-36 + i * 9, i % 2 ? o : -4); c.stroke(); },
  zipper: (c, p) => { c.strokeStyle = '#5a1440'; c.lineWidth = 5; c.beginPath(); c.moveTo(-34, 4); c.lineTo(34, 4); c.stroke(); c.fillStyle = '#d4ddf5'; for (let x = -28; x <= 20; x += 10) { c.fillRect(x, -2, 6, 5); c.fillRect(x + 4, 5, 6, 5); } c.fillStyle = '#ffd24a'; c.beginPath(); c.roundRect(22 + p.mouth * 6, -4, 14, 16, 4); c.fill(); },
  whistle: (c, p) => { c.fillStyle = '#ff6b98'; blob(c, 0, 4, 11 + p.mouth * 4, 11 + p.mouth * 3); c.fillStyle = '#5a1440'; blob(c, 0, 4, 5 + p.mouth * 3); c.fillStyle = '#ffe25f'; const n = Math.sin(p.t * 6) * 4; blob(c, 22, -10 + n, 4.5); c.strokeStyle = '#ffe25f'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(26, -10 + n); c.lineTo(26, -24 + n); c.lineTo(34, -20 + n); c.stroke(); },
  kissy: (c, p) => { const s = 1 + p.mouth * .25; c.save(); c.scale(s, s); c.fillStyle = '#ff4d84'; blob(c, -8, 0, 12, 8, -.2); blob(c, 8, 0, 12, 8, .2); blob(c, 0, 9, 15, 9); c.fillStyle = '#5a1440'; blob(c, 0, 5, 6, 2 + p.mouth * 4); c.restore(); },
  vamp: (c, p) => { const o = p.mouth * 16; c.fillStyle = '#5a1440'; c.beginPath(); c.moveTo(-32, 0); c.quadraticCurveTo(0, 18 + o, 32, 0); c.quadraticCurveTo(0, 6, -32, 0); c.fill(); c.fillStyle = '#fff'; poly(c, -18, 2, -10, 4, -14, 16); poly(c, 18, 2, 10, 4, 14, 16); },
  shark: (c, p) => { const o = p.mouth * 18; c.fillStyle = '#5a1440'; c.beginPath(); c.ellipse(0, 6, 40, 18 + o * .5, 0, 0, TAU); c.fill(); c.fillStyle = '#fff'; for (let x = -30; x <= 24; x += 13) { poly(c, x, -8, x + 11, -8, x + 5.5, 4); poly(c, x + 2, 20 + o * .3, x + 12, 20 + o * .3, x + 7, 10); } },
  duckbill: (c, p) => { const o = p.mouth * 10; c.fillStyle = '#ff9d2a'; blob(c, 0, 8 + o * .4, 30, 12); c.fillStyle = '#ffb838'; blob(c, 0, 0, 34, 13); c.fillStyle = INK; blob(c, -9, -3, 2.5); blob(c, 9, -3, 2.5); },
  snout: (c, p) => { const s = 1 + p.mouth * .18; c.save(); c.scale(s, s); c.fillStyle = '#ff9ec4'; blob(c, 0, 0, 26, 17); c.fillStyle = '#c2487a'; blob(c, -9, 0, 5, 8); blob(c, 9, 0, 5, 8); c.restore(); },
  beard: (c, p, a, b) => { c.fillStyle = shade(b, -.35); c.beginPath(); c.moveTo(-36, -4); c.quadraticCurveTo(-34, 34, 0, 44); c.quadraticCurveTo(34, 34, 36, -4); c.quadraticCurveTo(0, 12, -36, -4); c.fill(); c.fillStyle = '#5a1440'; blob(c, 0, 8, 12, 4 + p.mouth * 9); },
  lollipop: (c, p) => { c.strokeStyle = '#5a1440'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(0, 14, 26, 0); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(14, 6); c.lineTo(36, 20); c.stroke(); c.fillStyle = '#ff5fa8'; blob(c, 42, 24, 14); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.arc(42, 24, 8, 0, 4.5); c.stroke(); void p; },
  bubblegum: (c, p) => { const r = 16 + p.mouth * 14 + Math.sin(p.t * 3) * 3; c.strokeStyle = '#5a1440'; c.lineWidth = 4; c.beginPath(); c.moveTo(-20, 4); c.lineTo(20, 4); c.stroke(); c.fillStyle = '#ff88c8dd'; blob(c, 8, 6, r); c.fillStyle = '#ffffff99'; blob(c, 8 - r * .35, 6 - r * .35, r * .25); },
  wow: (c, p) => { const o = 1 + p.mouth * .5; c.fillStyle = '#5a1440'; blob(c, 0, 6, 22, 24 * o); c.fillStyle = '#ff6f91'; blob(c, 0, 16 * o, 13, 8); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-12, -14 * o, 24, 8, 4); c.fill(); },
  catsmile: (c, p) => { c.strokeStyle = '#5a1440'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(-12, 0, 12, .2, Math.PI - .1); c.stroke(); c.beginPath(); c.arc(12, 0, 12, .1, Math.PI - .2); c.stroke(); c.fillStyle = '#ff7aa8'; poly(c, -6, -8, 6, -8, 0, -1); if (p.mouth > .2) { c.fillStyle = '#ff6f91'; blob(c, 0, 12, 6, 5 * p.mouth); } },
  megachomp: (c, p) => { const o = 14 + p.mouth * 20; c.fillStyle = '#5a1440'; c.beginPath(); c.roundRect(-48, -12, 96, 26 + o, 12); c.fill(); c.fillStyle = '#ff6f91'; blob(c, 0, 12 + o * .7, 26, 10); c.fillStyle = '#fff'; for (let x = -40; x <= 32; x += 16) { poly(c, x, -12, x + 12, -12, x + 6, 4); poly(c, x + 2, 14 + o, x + 14, 14 + o, x + 8, o); } },

  // === TOPS (11 original + 22 new = 33) ===
  horn: (c) => { c.fillStyle = '#fff0cf'; c.beginPath(); c.moveTo(-8, -15); c.quadraticCurveTo(36, -15, 58, -26); c.quadraticCurveTo(44, 12, -8, 15); c.fill(); c.strokeStyle = '#d9b98a'; c.lineWidth = 3; for (const x of [10, 24, 37]) { c.beginPath(); c.moveTo(x, -15 + x * .02); c.quadraticCurveTo(x + 5, 0, x - 3, 12 - x * .12); c.stroke(); } },
  curl: (c) => { c.lineCap = 'round'; for (const [w, col] of [[21, '#c9a26a'], [15, '#f2dcae']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let i = 0; i <= 22; i++) { const q = -1.9 + i * .27, R = 30 - i * 1.05; c.lineTo(26 + Math.cos(q) * R, 22 + Math.sin(q) * R); } c.stroke(); } },
  long: (c, p, a, b, i) => { c.rotate(Math.sin(p.t * 2 + i) * .1 + p.sway * .25); c.fillStyle = a; blob(c, 42, 0, 50, 17); c.fillStyle = b; blob(c, 46, 0, 37, 9); },
  ear: (c, p, a, b, i) => { c.scale(1 + Math.sin(p.t * 3 + i) * .04, 1); c.fillStyle = a; blob(c, 14, 0, 27); c.fillStyle = b; blob(c, 15, 0, 16); },
  feel: (c, p, a, b, i) => { const w = Math.sin(p.t * 3 + i * 1.7) * 9 - p.sway * 10; c.strokeStyle = shade(a, -.25); c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-4, 0); c.quadraticCurveTo(34, 0, 60, w); c.stroke(); c.fillStyle = b; blob(c, 64, w, 12); c.fillStyle = '#fff9'; blob(c, 60, w - 4, 4); },
  fin: (c, p, a, b, i) => { c.rotate(Math.sin(p.t * 4 + i) * .08); c.fillStyle = b; c.beginPath(); c.moveTo(-8, -26); c.quadraticCurveTo(34, -34, 48, -24); c.quadraticCurveTo(38, -8, 50, 2); c.quadraticCurveTo(34, 8, 38, 24); c.quadraticCurveTo(14, 18, -8, 26); c.fill(); c.strokeStyle = shade(b, -.25); c.lineWidth = 3; for (const y of [-14, 0, 13]) { c.beginPath(); c.moveTo(-2, y * .7); c.lineTo(34, y * 1.2); c.stroke(); } },
  tuft: (c, p, a, b) => { c.fillStyle = b; for (let i = -3; i <= 3; i++) { c.save(); c.rotate(i * .3 + Math.sin(p.t * 3 + i) * .07 + p.sway * .2); c.beginPath(); c.moveTo(-8, -9); c.quadraticCurveTo(30, -10, 52 - Math.abs(i) * 6, i * 3); c.quadraticCurveTo(26, 12, -8, 9); c.fill(); c.restore(); } },
  bow: (c) => { c.rotate(Math.PI / 2); c.fillStyle = '#ff5f9e'; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(0, -4); c.quadraticCurveTo(k * 20, -34, k * 42, -22); c.quadraticCurveTo(k * 46, 2, k * 38, 20); c.quadraticCurveTo(k * 18, 24, 0, 4); c.fill(); } c.fillStyle = '#c93a78'; blob(c, 0, 0, 11, 12); },
  hat: (c, p, a, b) => { c.rotate(Math.PI / 2 + p.sway * .1); c.fillStyle = '#31255c'; c.beginPath(); c.roundRect(-46, -8, 92, 13, 6); c.roundRect(-28, -62, 56, 58, [10, 10, 0, 0]); c.fill(); c.fillStyle = b; c.fillRect(-28, -24, 56, 13); c.fillStyle = '#fff3'; c.fillRect(-20, -58, 8, 32); },
  crown: (c, p) => { c.rotate(Math.PI / 2); c.fillStyle = '#ffc93a'; c.beginPath(); c.moveTo(-34, 6); c.lineTo(-40, -36); c.lineTo(-19, -17); c.lineTo(0, -46); c.lineTo(19, -17); c.lineTo(40, -36); c.lineTo(34, 6); c.fill(); c.fillStyle = '#ff5f7a'; blob(c, 0, -10, 7); c.fillStyle = '#5fd0ff'; blob(c, -20, -7, 5); blob(c, 20, -7, 5); c.fillStyle = '#fff'; for (const [x, y] of [[-40, -38], [0, -48], [40, -38]]) blob(c, x, y, 4.5 + Math.sin(p.t * 5 + x) * .8); },
  leaf: (c, p) => { c.rotate(Math.PI / 2 + Math.sin(p.t * 2) * .1 + p.sway * .2); c.strokeStyle = '#4a9a3a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 6); c.quadraticCurveTo(4, -20, 0, -36); c.stroke(); c.fillStyle = '#6fd04a'; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(0, -34); c.quadraticCurveTo(k * 14, -66, k * 42, -54); c.quadraticCurveTo(k * 34, -28, 0, -34); c.fill(); } },
  unicorn: (c) => { c.rotate(Math.PI / 2); c.fillStyle = '#ffe994'; poly(c, -16, 4, 16, 4, 0, -68); c.strokeStyle = '#ff85c8'; c.lineWidth = 4; for (const y of [-12, -28, -44]) { c.beginPath(); c.moveTo(-12 + (-y) * .15, y); c.lineTo(12 - (-y) * .15, y - 6); c.stroke(); } },
  antlers: (c) => { c.strokeStyle = '#b87d4b'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-4, 0); c.lineTo(44, -8); c.moveTo(16, -2); c.lineTo(32, -26); c.moveTo(30, -6); c.lineTo(54, -22); c.moveTo(32, -5); c.lineTo(52, 12); c.stroke(); },
  bunny: (c, p, a, b, i) => { c.rotate(Math.sin(p.t * 2.4 + i) * .08); c.fillStyle = a; blob(c, 36, 0, 44, 14); c.fillStyle = '#ffb3d6'; blob(c, 38, 0, 32, 7); },
  catears: (c, p, a, b) => { c.fillStyle = a; poly(c, -4, -20, 38, 0, -4, 20); c.fillStyle = b; poly(c, 2, -10, 26, 0, 2, 10); void p; },
  bearears: (c, p, a, b) => { c.fillStyle = a; blob(c, 12, 0, 22); c.fillStyle = shade(b, -.15); blob(c, 14, 0, 12); void p; },
  dish: (c, p) => { c.rotate(Math.PI / 2 + Math.sin(p.t * 2) * .12); c.strokeStyle = '#b4c2e6'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 6); c.lineTo(0, -24); c.stroke(); c.fillStyle = '#dce4fa'; c.beginPath(); c.arc(0, -38, 28, .2, Math.PI - .2); c.closePath(); c.fill(); c.strokeStyle = '#ff6b7a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -24); c.lineTo(0, -52); c.stroke(); c.fillStyle = '#ff6b7a'; blob(c, 0, -54, 6); },
  mohawk: (c, p, a, b) => { c.rotate(Math.PI / 2); c.fillStyle = b; for (let i = -3; i <= 3; i++) poly(c, i * 11 - 9, 4, i * 11 + 9, 4, i * 13, -44 + Math.abs(i) * 5); void p; },
  afro: (c, p, a, b) => { c.rotate(Math.PI / 2); c.fillStyle = shade(b, -.2); for (let i = 0; i < 9; i++) { const q = i * TAU / 9; blob(c, Math.cos(q) * 24, -26 + Math.sin(q) * 16, 20); } blob(c, 0, -26, 26); void p; },
  wizard: (c, p) => { c.rotate(Math.PI / 2 + p.sway * .08); c.fillStyle = '#3b248a'; blob(c, 0, 0, 52, 12); poly(c, -30, 0, 30, 0, 8, -74); c.fillStyle = '#ffe25f'; starAt(c, -6, -24, 9); starAt(c, 8, -46, 6); },
  chef: (c) => { c.rotate(Math.PI / 2); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-28, -22, 56, 26, 6); c.fill(); for (const [x, y, r] of [[-24, -34, 18], [0, -42, 22], [24, -34, 18]]) blob(c, x, y, r); c.strokeStyle = '#dce4f5'; c.lineWidth = 3; c.strokeRect(-26, -12, 52, 10); },
  pirate: (c) => { c.rotate(Math.PI / 2); c.fillStyle = '#262040'; c.beginPath(); c.moveTo(-50, 4); c.quadraticCurveTo(0, -56, 50, 4); c.quadraticCurveTo(0, -10, -50, 4); c.fill(); c.strokeStyle = '#ffd24a'; c.lineWidth = 4; c.stroke(); c.fillStyle = '#fff'; blob(c, 0, -18, 9); c.fillRect(-5, -12, 10, 6); c.fillStyle = INK; blob(c, -3, -19, 2); blob(c, 3, -19, 2); },
  party: (c) => { c.rotate(Math.PI / 2); c.fillStyle = '#ff6fae'; poly(c, -26, 4, 26, 4, 0, -64); c.fillStyle = '#ffe25f'; blob(c, -8, -14, 5); blob(c, 7, -28, 5); blob(c, -3, -44, 4); c.fillStyle = '#5fe0ff'; blob(c, 0, -66, 9); },
  beanie: (c, p, a, b) => { c.rotate(Math.PI / 2); c.fillStyle = b; c.beginPath(); c.arc(0, 0, 34, Math.PI, 0); c.fill(); c.fillStyle = shade(b, -.2); c.beginPath(); c.roundRect(-38, -8, 76, 16, 8); c.fill(); c.fillStyle = '#fff'; blob(c, 0, -38, 11); void p; },
  propeller: (c, p) => { c.rotate(Math.PI / 2); c.fillStyle = '#4dc4ff'; c.beginPath(); c.arc(0, 2, 32, Math.PI, 0); c.fill(); c.fillStyle = '#ff5f6e'; c.beginPath(); c.roundRect(-34, -4, 68, 10, 5); c.fill(); c.fillStyle = '#ffe25f'; c.fillRect(-3, -42, 6, 14); const w = Math.cos(p.t * 14) * 32; blob(c, 0, -42, Math.abs(w) + 6, 5); },
  halo: (c, p) => { c.rotate(Math.PI / 2); const y = -34 + Math.sin(p.t * 3) * 4; c.strokeStyle = '#ffe45c'; c.lineWidth = 7; c.beginPath(); c.ellipse(0, y, 36, 11, 0, 0, TAU); c.stroke(); c.strokeStyle = '#fff9'; c.lineWidth = 2.5; c.stroke(); },
  flowercrown: (c) => { c.rotate(Math.PI / 2); c.strokeStyle = '#4ca84a'; c.lineWidth = 8; c.beginPath(); c.ellipse(0, -4, 38, 10, 0, 0, TAU); c.stroke(); for (const [x, y, col] of [[-28, -6, '#ff85c0'], [-10, -12, '#ffe25f'], [10, -12, '#7ce8ff'], [28, -6, '#ffb86e']]) { c.fillStyle = col; for (let j = 0; j < 5; j++) blob(c, x + Math.cos(j * 1.26) * 7, y + Math.sin(j * 1.26) * 7, 5); c.fillStyle = '#fff'; blob(c, x, y, 4); } },
  viking: (c) => { c.rotate(Math.PI / 2); c.fillStyle = '#a9b5d6'; c.beginPath(); c.arc(0, 4, 34, Math.PI, 0); c.fill(); c.fillStyle = '#ffd24a'; c.fillRect(-36, -6, 72, 10); c.fillStyle = '#fff0cf'; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 30, -8); c.quadraticCurveTo(k * 58, -14, k * 54, -44); c.quadraticCurveTo(k * 42, -24, k * 24, -22); c.fill(); } },
  shroomcap: (c) => { c.rotate(Math.PI / 2); c.fillStyle = '#ff5454'; c.beginPath(); c.arc(0, 6, 44, Math.PI, 0); c.quadraticCurveTo(0, 14, -44, 6); c.fill(); c.fillStyle = '#fff'; for (const [x, y, r] of [[-22, -12, 8], [2, -26, 10], [24, -10, 7], [-4, -4, 6]]) blob(c, x, y, r); },
  banana: (c) => { c.rotate(Math.PI / 2); c.fillStyle = '#ffe03a'; for (const k of [-1, 0, 1]) { c.beginPath(); c.moveTo(0, -34); c.quadraticCurveTo(k * 36, -24, k * 42, 6); c.quadraticCurveTo(k * 20, 2, 0, -14); c.fill(); } c.fillStyle = '#6b4728'; c.fillRect(-4, -42, 8, 10); },
  nestbird: (c, p) => { c.rotate(Math.PI / 2); c.fillStyle = '#9e6838'; blob(c, 0, -4, 34, 14); c.fillStyle = '#5fc6ff'; blob(c, 0, -22 + Math.sin(p.t * 4) * 2, 15, 13); c.fillStyle = '#ff9d2a'; poly(c, 12, -24, 24, -20, 12, -17); c.fillStyle = INK; blob(c, 6, -25, 2.5); },
  topbowtie: (c, p, a, b) => { c.rotate(Math.PI / 2); c.fillStyle = b; poly(c, 0, -8, -36, -28, -36, 12); poly(c, 0, -8, 36, -28, 36, 12); c.fillStyle = shade(b, -.25); blob(c, 0, -8, 10); void p; },
  volcano: (c, p) => { c.rotate(Math.PI / 2); c.fillStyle = '#66525c'; poly(c, -34, 6, 34, 6, 16, -34, -16, -34); c.fillStyle = '#ff6b35'; blob(c, 0, -34, 16, 6); for (let i = 0; i < 3; i++) { const y = -42 - ((p.t * 28 + i * 14) % 28); c.fillStyle = i % 2 ? '#ffe25f' : '#ff5f4f'; blob(c, (i - 1) * 10, y, 5); } },

  // === ARMS & WINGS (6 original + 12 new = 18) ===
  arm(c, p, a, b, i, k) {
    const q = .75 - p.arms * 1.55 + Math.sin(p.step + i * Math.PI) * .5 * p.stride + Math.sin(p.t * 1.8 + i) * .08 + (p.arms > .2 ? Math.sin(p.t * 9 + i * 2) * .35 : 0), L = 62, ex = Math.cos(q) * L, ey = Math.sin(q) * L, mx = L * .62, my = -4 + ey * .2;
    c.lineCap = c.lineJoin = 'round';
    if (k === 'tenta') { for (let j = 0; j < 9; j++) { const u = (v) => [v * 84, Math.sin(v * 5 - p.t * 4 - i) * 14 * v + v * v * 60 * Math.sin(q)]; c.strokeStyle = shade(a, -.08); c.lineWidth = 23 - j * 2; c.beginPath(); c.moveTo(...u(j / 9)); c.lineTo(...u((j + 1) / 9)); c.stroke(); } c.fillStyle = b; for (let j = 1; j < 6; j++) blob(c, j * 14, Math.sin(j / 6 * 5 - p.t * 4 - i) * 14 * j / 6 + (j / 6) ** 2 * 60 * Math.sin(q) + 4, 4.5 - j * .4); return; }
    if (k === 'springarms') { c.strokeStyle = '#c4cbe6'; c.lineWidth = 6; c.beginPath(); for (let j = 0; j <= 10; j++) { const u = j / 10; c.lineTo(ex * u + (j % 2 ? -8 : 8) * Math.sin(q), ey * u + (j % 2 ? 8 : -8) * Math.cos(q)); } c.stroke(); c.fillStyle = b; blob(c, ex, ey, 14); return; }
    c.strokeStyle = k === 'clamps' ? '#98a6cc' : k === 'pincers' ? '#ff5f4f' : k === 'leafarms' ? '#4ca84a' : shade(a, k === 'furry' ? -.06 : -.14);
    c.lineWidth = k === 'furry' ? 26 : 13; c.beginPath(); c.moveTo(-10, 0); c.quadraticCurveTo(mx, my, ex, ey); c.stroke();
    c.save(); c.translate(ex, ey); c.rotate(q);
    if (k === 'furry') { c.fillStyle = shade(a, -.06); for (let j = 0; j < 7; j++) { c.save(); c.rotate(j * .9); poly(c, 0, -8, 25, 0, 0, 8); c.restore(); } c.fillStyle = b; blob(c, 2, 0, 9); for (const y of [-11, 0, 11]) blob(c, 15, y * .9, 4.5); }
    else if (k === 'claw' || k === 'pincers') { const o = .25 + .2 * Math.sin(p.t * 5 + i) + p.arms * .2; c.fillStyle = k === 'pincers' ? '#ff5f4f' : b; for (const s of [-1, 1]) { c.save(); c.rotate(s * o); c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(14, s * 28, 44, s * 3); c.quadraticCurveTo(20, s * 5, -6, -s * 5); c.fill(); c.restore(); } }
    else if (k === 'mittens') { c.fillStyle = b; blob(c, 10, 0, 18, 15); blob(c, 4, -14, 9, 6, -.4); c.fillStyle = '#fff'; c.fillRect(-6, -12, 8, 24); }
    else if (k === 'clamps') { c.strokeStyle = '#6f7ea8'; c.lineWidth = 7; c.beginPath(); c.arc(14, 0, 14, .7, TAU - .7); c.stroke(); c.fillStyle = '#ff6b4a'; blob(c, 0, 0, 8); }
    else if (k === 'leafarms') { c.fillStyle = '#6ad454'; for (const s of [-.5, 0, .5]) { c.save(); c.rotate(s); blob(c, 14, 0, 16, 7); c.restore(); } }
    else if (k === 'boxing') { c.fillStyle = '#ff4055'; blob(c, 14, 0, 21, 18); blob(c, 6, -14, 9, 8); c.fillStyle = '#fff'; c.fillRect(-6, -13, 10, 26); }
    else if (k === 'wands') { c.fillStyle = shade(a, -.14); blob(c, 0, 0, 10); c.strokeStyle = '#ffd24a'; c.lineWidth = 5; c.beginPath(); c.moveTo(4, 0); c.lineTo(36, -18); c.stroke(); c.fillStyle = '#ffe85f'; starAt(c, 40, -20, 14); }
    else { c.lineWidth = 8; for (const s of [-.6, 0, .6]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(s) * 20, Math.sin(s) * 20); c.stroke(); } c.fillStyle = shade(a, -.14); blob(c, 0, 0, 10); }
    c.restore();
  },
  bat: (c, p, a) => { const f = Math.sin(p.t * (p.fly ? 13 : 2.5)) * (p.fly ? .5 : .1); c.rotate(-.2 + f); c.fillStyle = shade(a, -.3); c.beginPath(); c.moveTo(-6, 8); c.quadraticCurveTo(26, -46, 104, -44); c.quadraticCurveTo(92, -22, 98, 0); c.quadraticCurveTo(76, -6, 68, 18); c.quadraticCurveTo(48, 4, 38, 28); c.quadraticCurveTo(22, 12, -6, 22); c.fill(); c.strokeStyle = shade(a, -.5); c.lineWidth = 3.5; for (const [x, y] of [[96, -2], [66, 15], [37, 25]]) { c.beginPath(); c.moveTo(4, 6); c.quadraticCurveTo(x * .6, -20, x, y); c.stroke(); } },
  feather: (c, p, a, b) => { const f = Math.sin(p.t * (p.fly ? 12 : 2.5)) * (p.fly ? .45 : .08); c.rotate(-.25 + f); for (let r = 0; r < 2; r++) for (let j = 5; j >= 0; j--) { c.save(); c.translate(j * (15 - r * 4), -j * 2.5); c.rotate(1.2 - j * .16 - r * .1); c.fillStyle = r ? b : shade(b, j % 2 ? .35 : .1); blob(c, 21 - r * 6, 0, 32 - r * 10, 9.5); c.restore(); } },
  fairy: (c, p, a, b) => { const f = Math.sin(p.t * (p.fly ? 18 : 4)) * (p.fly ? .45 : .1); c.rotate(-.2 + f); c.fillStyle = '#c4f8ffbb'; blob(c, 48, -16, 46, 22, -.25); blob(c, 36, 16, 30, 16, .35); c.strokeStyle = b; c.lineWidth = 3; c.beginPath(); c.ellipse(48, -16, 46, 22, -.25, 0, TAU); c.stroke(); },
  butterflyw: (c, p, a, b) => { const f = Math.sin(p.t * (p.fly ? 14 : 3)) * (p.fly ? .48 : .1); c.rotate(-.15 + f); c.fillStyle = b; blob(c, 48, -22, 46, 28, -.2); blob(c, 38, 18, 34, 22, .3); c.fillStyle = a; blob(c, 58, -24, 15, 11); blob(c, 44, 18, 10, 9); c.fillStyle = '#fff'; blob(c, 74, -28, 5); },
  dragonw: (c, p, a, b) => { const f = Math.sin(p.t * (p.fly ? 10 : 2)) * (p.fly ? .42 : .08); c.rotate(-.2 + f); c.fillStyle = shade(a, -.24); c.beginPath(); c.moveTo(-4, 6); c.lineTo(44, -46); c.lineTo(106, -34); c.quadraticCurveTo(80, 0, 86, 22); c.quadraticCurveTo(54, 10, 42, 34); c.quadraticCurveTo(18, 16, -4, 22); c.fill(); c.fillStyle = b; poly(c, 38, -42, 48, -56, 52, -38); },
  bumble: (c, p) => { const f = Math.sin(p.t * (p.fly ? 24 : 7)) * (p.fly ? .5 : .14); c.rotate(-.1 + f); c.fillStyle = '#ffffffcc'; blob(c, 36, -12, 34, 15, -.2); blob(c, 28, 10, 24, 11, .25); c.strokeStyle = '#9ec4ff'; c.lineWidth = 2.5; c.stroke(); },
  capew: (c, p, a, b) => { const f = Math.sin(p.t * (p.fly ? 10 : 2.5)) * (p.fly ? .35 : .1); c.rotate(.15 + f); c.fillStyle = '#d93860'; c.beginPath(); c.moveTo(-4, -14); c.quadraticCurveTo(52, -26, 94, 4); c.quadraticCurveTo(64, 34, 42, 46); c.quadraticCurveTo(14, 24, -4, 20); c.fill(); c.fillStyle = b; starAt(c, 48, 8, 11); },

  // === TAILS (4 original + 10 new = 14) ===
  arrow: (c, p, a) => { const w = Math.sin(p.t * 3) * 12 - p.sway * 10; c.strokeStyle = shade(a, -.12); c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(-14, 0); c.bezierCurveTo(30, 34, 54, 10, 72, -26 + w); c.stroke(); c.save(); c.translate(76, -32 + w); c.rotate(-1.1 + w * .02); c.fillStyle = shade(a, -.3); poly(c, -10, -17, 24, 0, -10, 17, -3, 0); c.restore(); },
  fluff: (c, p, a, b) => { c.fillStyle = b; const w = Math.sin(p.t * 8) * 3; for (let i = 0; i < 7; i++) blob(c, 24 + Math.cos(i * .9) * 17 + w, Math.sin(i * .9) * 17, 14); blob(c, 24 + w, 0, 19); },
  dino: (c, p, a, b) => { c.rotate(Math.sin(p.t * 2.2) * .09 + p.sway * .15); c.fillStyle = b; for (let i = 0; i < 4; i++) poly(c, 8 + i * 21, -20 + i * 4, 22 + i * 20, -42 + i * 9, 32 + i * 20, -14 + i * 5); c.fillStyle = shade(a, -.1); c.beginPath(); c.moveTo(-20, -32); c.quadraticCurveTo(48, -20, 112, 14); c.quadraticCurveTo(50, 30, -20, 30); c.fill(); },
  curly: (c, p, a) => { c.strokeStyle = shade(a, -.15); c.lineWidth = 9; c.lineCap = 'round'; const s = 1 + Math.sin(p.t * 4) * .12; c.beginPath(); for (let i = 0; i <= 30; i++) { const q = i * .42; c.lineTo((-8 + i * 2.2) * s, Math.sin(q) * 13); } c.stroke(); },
  cattail: (c, p, a, b) => { const w = Math.sin(p.t * 3.2) * 14; c.strokeStyle = shade(a, -.1); c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(-10, 0); c.bezierCurveTo(28, 22, 54, -36, 80, -22 + w); c.stroke(); c.fillStyle = b; blob(c, 80, -22 + w, 9); },
  foxtail: (c, p, a, b) => { c.rotate(Math.sin(p.t * 2.6) * .12); c.fillStyle = a; c.beginPath(); c.moveTo(-10, 0); c.quadraticCurveTo(38, -34, 92, -6); c.quadraticCurveTo(42, 34, -10, 0); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(58, -14); c.quadraticCurveTo(78, -14, 92, -6); c.quadraticCurveTo(74, 14, 58, 12); c.fill(); void b; },
  peacock: (c, p, a, b) => { c.rotate(Math.sin(p.t * 2) * .06); for (let i = -2; i <= 2; i++) { c.save(); c.rotate(i * .28); c.strokeStyle = '#3cb371'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(74, 0); c.stroke(); c.fillStyle = '#2ec4b6'; blob(c, 74, 0, 15, 11); c.fillStyle = '#ffe25f'; blob(c, 76, 0, 9, 7); c.fillStyle = '#3b48c4'; blob(c, 77, 0, 5); c.restore(); } void a; void b; },
  mermaid: (c, p, a, b) => { c.rotate(Math.sin(p.t * 3.5) * .12); c.fillStyle = a; c.beginPath(); c.moveTo(-14, -16); c.quadraticCurveTo(36, -12, 66, 0); c.quadraticCurveTo(36, 12, -14, 16); c.fill(); c.fillStyle = b; c.beginPath(); c.moveTo(60, 0); c.quadraticCurveTo(86, -34, 102, -14); c.quadraticCurveTo(84, 0, 102, 14); c.quadraticCurveTo(86, 34, 60, 0); c.fill(); },
  devil: (c, p, a) => { const w = Math.sin(p.t * 3.5) * 12; c.strokeStyle = shade(a, -.18); c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-10, 0); c.bezierCurveTo(26, 26, 50, -18, 74, -12 + w); c.stroke(); c.fillStyle = '#ff4d7a'; heartAt(c, 78, -12 + w, 14); },
  springtail: (c, p, a, b) => { c.strokeStyle = '#c4cbe6'; c.lineWidth = 6; c.beginPath(); for (let i = 0; i <= 10; i++) c.lineTo(i * 7, (i % 2 ? -12 : 12) * (i > 0 && i < 10 ? 1 : 0)); c.stroke(); c.fillStyle = b; blob(c, 74, 0, 12); void a; },
  startail: (c, p, a, b) => { const w = Math.sin(p.t * 3) * 10; c.strokeStyle = shade(a, -.12); c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-10, 0); c.quadraticCurveTo(34, 14, 68, -10 + w); c.stroke(); c.fillStyle = '#ffe25f'; starAt(c, 74, -12 + w, 18); void b; },
  pomtail: (c, p, a, b) => { c.strokeStyle = shade(a, -.18); c.lineWidth = 8; c.beginPath(); c.moveTo(-6, 0); c.lineTo(42, Math.sin(p.t * 4) * 6); c.stroke(); c.fillStyle = b; blob(c, 50, Math.sin(p.t * 4) * 6, 18); c.fillStyle = '#fff5'; blob(c, 45, Math.sin(p.t * 4) * 6 - 5, 6); },
  dragonspade: (c, p, a, b) => { c.rotate(Math.sin(p.t * 2.5) * .1); c.fillStyle = shade(a, -.15); c.beginPath(); c.moveTo(-16, -22); c.quadraticCurveTo(34, -14, 82, 0); c.quadraticCurveTo(34, 14, -16, 22); c.fill(); c.fillStyle = b; poly(c, 70, 0, 92, -16, 108, 0, 92, 16); },
  lightningtail: (c, p) => { c.rotate(Math.sin(p.t * 5) * .1); c.fillStyle = '#ffe03a'; poly(c, -8, -8, 36, -18, 28, -2, 68, -14, 58, 2, 92, -4, 48, 20, 56, 6, 16, 18, 24, 4); },
};
for (const k of ['noodle', 'furry', 'claw', 'tenta', 'mittens', 'pincers', 'clamps', 'leafarms', 'springarms', 'boxing', 'wands']) DRAW[k] = (c, p, a, b, i) => DRAW.arm(c, p, a, b, i, k);

const BACK = new Set([
  ...WINGS, ...Object.keys(PARTS.tails),
  'long', 'ear', 'horn', 'fin', 'curl', 'feel', 'antlers', 'bunny', 'catears', 'bearears', 'halo',
]);
export const spots = (m, q) => (q.two ? [q.a, Math.PI - q.a] : [q.a]).map((a, i) => { const R = seat(m.r, a) * q.f; return { x: Math.cos(a) * R, y: Math.sin(a) * R, a, i }; });
function part(c, m, q, p, n) {
  const [a, b] = COLOURS[m.c % COLOURS.length], out = kindOf[q.k] !== 'eyes' && kindOf[q.k] !== 'mouths';
  const fn = DRAW[q.k]; if (!fn) return;
  for (const s of spots(m, q)) {
    c.save(); c.translate(s.x, s.y);
    if (out) { const left = Math.cos(s.a) < -.02 || (s.i === 1); if (left && kindOf[q.k] !== 'tops') { c.scale(-1, 1); c.rotate(Math.PI - s.a); } else if (left && q.two) { c.scale(-1, 1); c.rotate(Math.PI - s.a); } else c.rotate(s.a); }
    c.rotate(q.t * (s.i ? -1 : 1)); c.scale(q.s, q.s); fn(c, p, a, b, n * 2 + s.i); c.restore();
  }
}
export const still = { t: 0, step: 0, stride: 0, air: 0, roll: 0, sway: 0, arms: 0, mouth: 0, fly: false, look: [0, 0], blink: () => 1, sx: 1, sy: 1, lean: 0 };

export function draw(c, m, p = still, { shadow = true, glow = null } = {}) {
  const path = bodyPath(m.r), floor = tall(m), [a] = COLOURS[m.c % COLOURS.length];
  if (shadow) { c.fillStyle = '#12083a44'; blob(c, 0, 2, Math.max(50, edge(m.r, .9) * .9) * (1 - Math.min(.4, p.air / 200)), 11); }
  c.save(); c.translate(0, -p.air); c.rotate(p.lean); c.scale(p.sx, p.sy); c.translate(0, -floor);
  const behind = m.parts.filter((q) => BACK.has(q.k)), front = m.parts.filter((q) => !BACK.has(q.k));
  behind.forEach((q, i) => part(c, m, q, p, i)); legs(c, m, p); fur(c, m, p.t); c.fillStyle = a; c.fill(path); skin(c, m, path);
  if (glow) { c.lineWidth = 5; c.strokeStyle = glow; c.setLineDash([12, 10]); c.lineDashOffset = -p.t * 20; c.stroke(path); c.setLineDash([]); }
  front.filter((q) => kindOf[q.k] !== 'arms').forEach((q, i) => part(c, m, q, p, i));
  front.filter((q) => kindOf[q.k] === 'arms').forEach((q, i) => part(c, m, q, p, i));
  c.restore();
}

export function pose(m, t, how, { look = [0, 0], mouth = 0, seed = 0, move = 'bounce' } = {}) {
  const k = m.legs.k, fly = flies(m) || k === 'rockets' || k === 'cloud', rolls = k === 'wheel' || k === 'skates';
  const hop = k === 'spring' || k === 'frog' || (m.legs.n === 1 && !['none', 'wheel', 'skates', 'cloud', 'rockets'].includes(k));
  const T = t + seed, beat = T * Math.PI * 2 * (how === 'dance' ? 1.0 : hop ? .95 : .9), big = size(m) / 100;
  const p = { ...still, t: T, look, mouth, fly: fly && how !== 'stand' }, S = Math.sin(beat), up = Math.abs(Math.sin(beat / 2 * (how === 'dance' ? 2 : 1)));
  p.blink = (i) => { const u = (T * .8 + i * (how === 'dance' ? .37 : .03) + seed) % 3.4; return u < .16 ? Math.abs(u - .08) / .08 : 1; };
  let speed = 0;
  if (how === 'stand') { const b = Math.sin(T * 2.1); p.sy = 1 + b * .018; p.sx = 1 - b * .014; p.sway = Math.sin(T * 1.1) * .4; return { p, speed }; }
  p.sway = Math.sin(beat / 2);
  if (fly) { p.air = 26 + Math.sin(T * 3) * 9; p.lean = .06 + Math.sin(T * 2) * .04; p.stride = .25; p.step = T * 3; speed = 64; }
  else if (hop) { p.air = up * 58 / big ** .5; const land = Math.max(0, 1 - up * 3); p.sy = 1 - land * .24 + up * .07; p.sx = 1 + land * .2 - up * .05; speed = 70; }
  else if (k === 'none') { p.sx = 1 + S * .12; p.sy = 1 - S * .1; p.lean = Math.sin(beat / 2) * .03; speed = 34; }
  else if (rolls) { p.roll = T * 4.5; p.air = Math.abs(Math.sin(T * 9)) * 2; p.lean = .05; speed = 92; }
  else {
    const fast = m.legs.n > 4 || k === 'spider' || k === 'crab' ? 1.7 : 1;
    p.step = -beat * fast; p.stride = 1; p.air = Math.abs(Math.sin(beat * fast)) * 5;
    p.lean = m.legs.n === 2 ? Math.sin(beat) * .07 : Math.sin(beat * 2) * .025; p.sy = 1 + Math.sin(beat * 2 * fast) * .025;
    speed = 44 * fast * (k === 'bird' || k === 'boots' || k === 'stilts' || k === 'hooves' ? 1.25 : 1);
  }
  if (how === 'dance') {
    const four = Math.floor(T) % 4; speed = 0; p.look = [Math.sin(beat / 2) * .8, -.3];
    if (move === 'twirl') {
      const spin = Math.cos(beat * .75); p.sx = (spin >= 0 ? 1 : -1) * Math.max(.24, Math.abs(spin)); p.sy = 1 + Math.abs(Math.sin(beat * .75)) * .08; p.air = 12 + Math.abs(Math.sin(beat * .75)) * 18; p.arms = .9; p.lean = Math.sin(beat * .75) * .12;
    } else if (move === 'boing') {
      const u = Math.abs(Math.sin(beat * .85)), land = Math.max(0, 1 - u * 3.2);
      p.air = u * 66; p.sy = 1 - land * .28 + u * .12; p.sx = 1 + land * .24 - u * .08; p.arms = .3 + u * .7; p.lean = Math.sin(beat * .42) * .1;
    } else if (move === 'robot') {
      const q = Math.round(Math.sin(beat) * 2) / 2, step = Math.floor(T * 2) % 4;
      p.lean = q * .16; p.arms = step % 2 ? .95 : .1; p.sx = 1 + (step === 1 ? .08 : -.04); p.sy = 1 + (step === 1 ? -.06 : .05); p.air = step % 2 ? 4 : 0; p.look = [step === 2 ? -.9 : step === 0 ? .9 : 0, 0];
    } else if (move === 'disco') {
      p.lean = Math.sin(beat * .5) * .24; p.arms = .65 + Math.sin(beat) * .45; p.air = Math.max(0, Math.sin(beat)) * 16; p.sy = 1 + Math.cos(beat) * .09; p.sx = 1 - Math.cos(beat) * .07; p.stride = .85; p.look = [Math.sin(beat * .5) * .9, -.45];
    } else if (move === 'shimmy') {
      const sh = Math.sin(beat * 3); p.lean = sh * .11; p.sx = 1 + sh * .1; p.sy = 1 - sh * .08; p.arms = .7 + Math.sin(beat * 2) * .3; p.air = Math.abs(sh) * 8; p.sway = sh * 1.4;
    } else {
      p.arms = four < 2 ? .55 + S * .45 : .5 - S * .5; p.lean = Math.sin(beat / 2) * (rolls ? .22 : .16);
      if (!hop && !fly) { p.sy = 1 - Math.max(0, -Math.cos(beat)) * .13; p.sx = 1 + Math.max(0, -Math.cos(beat)) * .1; p.air = Math.max(0, S) * 13; p.stride = .6; }
    }
  }
  return { p, speed };
}

// ---------- surprise me, and names (tripled!)
const A = [
  'Blob', 'Snor', 'Wib', 'Grum', 'Fluff', 'Squel', 'Bum', 'Noo', 'Zog', 'Pud', 'Glim', 'Mur', 'Tum', 'Flub', 'Kna', 'Oog', 'Dool', 'Spla', 'Wom', 'Yib',
  'Bop', 'Munch', 'Gloop', 'Skib', 'Plop', 'Zib', 'Crum', 'Tiz', 'Wob', 'Smooch', 'Frib', 'Gunk', 'Nub', 'Pib', 'Quib', 'Scruff', 'Bloop', 'Twid', 'Voom', 'Glub',
  'Chom', 'Drib', 'Fuzz', 'Gnar', 'Honk', 'Jib', 'Klip', 'Lump', 'Mop', 'Noodle', 'Puff', 'Rumb', 'Slurp', 'Toot', 'Wig', 'Yum', 'Zonk', 'Brim', 'Clod', 'Snuf',
];
const B = [
  'ble', 'kin', 'bert', 'dle', 'wump', 'sy', 'goo', 'ster', 'lina', 'fuzz', 'ple', 'bob', 'nug', 'ella', 'zle', 'po',
  'muff', 'snout', 'wig', 'flump', 'bop', 'paws', 'bean', 'toes', 'plop', 'cake', 'sprout', 'wink', 'doodle', 'berry', 'puff', 'squish',
  'noodle', 'chomp', 'wobble', 'pickle', 'pip', 'bonk', 'trot', 'crumb', 'spark', 'muffin', 'whisk', 'giggle', 'buns', 'bloop', 'snoot', 'ling',
];
const T1 = [
  '', '', '', '', 'Sir ', 'Little ', 'Big ', 'Professor ', 'Auntie ', 'Captain ', 'Lady ', 'Uncle ',
  '', '', '', '', 'Doctor ', 'Duchess ', 'Baron ', 'Grand ', 'Chief ', 'Admiral ', 'Count ', 'Dame ',
  '', '', '', '', 'Jolly ', 'Tiny ', 'Mighty ', 'Bouncy ', 'Mayor ', 'Squire ', 'Lord ', 'Miss ',
];
const T2 = [
  '', '', '', '', '', ' the Third', ' of the Sofa', ' the Damp', ' the Brave', ' Junior', ' the Hungry', ' Crumbs',
  '', '', '', '', '', ' the Bouncy', ' of Biscuit Lane', ' the Fuzzy', ' the Polite', ' the Magnificent', ' McSquish', ' the Loud',
  '', '', '', '', '', ' of the Cupboard', ' the Sleepy', ' the Ticklish', ' von Wiggle', ' the Second', ' the Sparkly', ' the Round',
];
export const nameOne = (pick) => pick(T1) + pick(A) + pick(B) + pick(T2);

export function surprise(rnd, pick) {
  const base = SHAPES[pick(Object.keys(SHAPES))], k = rnd(.78, 1.12), wob = rnd(0, 6);
  const r = base.map((v, i) => Math.round(clamp(v * k * (1 + Math.sin(i * TAU / N * 2 + wob) * .05), 52, 165)));
  const furKeys = Object.keys(FURS), legKeys = Object.keys(LEGS);
  const m = { name: nameOne(pick), r, c: Math.floor(rnd(0, COLOURS.length)), skin: pick(Object.keys(SKINS)), fur: Math.random() < .25 ? 'none' : pick(furKeys), legs: { k: pick(legKeys), n: pick([1, 2, 2, 2, 3, 4, 6]) }, parts: [] };
  const add = (g, ch = {}) => { const q = { ...newPart(typeof g === 'string' ? g : pick(Object.keys(PARTS[g[0]]))), ...ch }; m.parts.push(q); return q; };
  if (Math.random() < .78) add(['arms']);
  if (Math.random() < .5) add(['tails'], { a: pick([.5, Math.PI - .5]) });
  const top = Math.random() < .9 ? add(['tops']) : null;
  if ((!top || top.two) && Math.random() < .45) add(pick([...MID_TOPS]));
  const e = pick([1, 2, 2, 2, 3, 3, 5]), kind = pick(Object.keys(PARTS.eyes));
  if (SINGLE_EYES.has(kind)) { add(kind, { two: false, a: -Math.PI / 2, f: .24, s: rnd(.95, 1.25) }); }
  else {
    if (e % 2) add(kind, { two: false, a: -Math.PI / 2, f: e === 1 ? .22 : .52, s: e === 1 ? rnd(1.5, 1.9) : rnd(.8, 1.1) });
    if (e > 1) add(kind, { a: e === 3 ? -.5 : -.95, f: e === 3 ? .34 : .4, s: rnd(.85, 1.25) });
    if (e === 5) add(kind, { a: -.35, f: .62, s: .7 });
  }
  add(['mouths'], { f: rnd(.24, .4), s: rnd(.9, 1.25) });
  return m;
}

export function icon(c, m, what, k, S) {
  const [a, b] = COLOURS[m.c % COLOURS.length], g = kindOf[k]; c.clearRect(0, 0, S, S); c.save(); c.translate(S / 2, S / 2); const z = S / 100;
  if (what === 'part') {
    const q = g === 'eyes' ? (k === 'stalk' || k === 'tristalk' ? .85 : k === 'visor' ? .95 : k === 'cyclops' ? 1.05 : 1.5)
      : g === 'mouths' ? .86
      : g === 'arms' ? (WINGS.has(k) ? .7 : .82)
      : g === 'tails' ? .66
      : .88;
    c.scale(z * q, z * q);
    if (g === 'eyes') { if (k === 'stalk' || k === 'tristalk') c.translate(0, 32); }
    else if (g === 'mouths') c.translate(0, -6);
    else if (g === 'arms') c.translate(-46, WINGS.has(k) ? 10 : -16);
    else if (g === 'tails') c.translate(k === 'fluff' ? -24 : -44, 0);
    else { c.rotate(-Math.PI / 2); c.translate(k === 'ear' || k === 'bearears' ? -14 : MID_TOPS.has(k) && k !== 'bow' && k !== 'tuft' ? -28 : k === 'bow' ? 0 : -26, k === 'curl' ? -12 : 0); }
    DRAW[k]?.(c, { ...still, arms: g === 'arms' ? .55 : 0 }, a, b, 0);
  } else {
    const n = { ...m, parts: [], fur: 'none', skin: 'plain', legs: { k: 'none', n: 0 }, r: SHAPES.blob };
    let s = .4;
    if (what === 'shape') n.r = SHAPES[k];
    if (what === 'skin') n.skin = k;
    if (what === 'fur') { n.fur = k; s = .35; }
    if (what === 'legs') { n.legs = { k, n: 2 }; n.r = SHAPES.blob.map((v) => v * .6); s = k === 'stilts' ? .44 : .5; }
    c.scale(z * s, z * s); c.translate(0, (tall(n) - high(n.r)) / 2); draw(c, n, still, { shadow: false });
  }
  c.restore();
}
