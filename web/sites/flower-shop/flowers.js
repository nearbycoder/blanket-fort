// The Flower Shop — 30 real flowers & greenery, 12 wraps/vases & ribbons, 30 village customers.

export const FLOWERS = [
  // 26 real flowers
  { id: 'sunflower', name: 'Sunflower', kind: 'sunflower', c1: '#ffd43b', c2: '#6b3e17', colors: ['yellow'], tags: ['sunny', 'bright'], green: false },
  { id: 'red-tulip', name: 'Red Tulip', kind: 'tulip', c1: '#e6495c', c2: '#ff8a98', colors: ['red'], tags: ['spring', 'bright'], green: false },
  { id: 'yellow-tulip', name: 'Gold Tulip', kind: 'tulip', c1: '#ffc933', c2: '#fff099', colors: ['yellow'], tags: ['sunny', 'spring'], green: false },
  { id: 'rose', name: 'Garden Rose', kind: 'rose', c1: '#e63962', c2: '#ff8fa8', colors: ['red', 'pink'], tags: ['sweet', 'cozy'], green: false },
  { id: 'peony', name: 'Pink Peony', kind: 'peony', c1: '#ff85b3', c2: '#ffd4e6', colors: ['pink'], tags: ['sweet', 'cozy'], green: false },
  { id: 'daisy', name: 'Oxeye Daisy', kind: 'daisy', c1: '#ffffff', c2: '#ffd43b', colors: ['white', 'yellow'], tags: ['sunny', 'wild'], green: false },
  { id: 'lavender', name: 'Lavender', kind: 'spike', c1: '#9b72e6', c2: '#c5a8ff', colors: ['purple'], tags: ['sleepy', 'sweet'], green: false },
  { id: 'bluebell', name: 'Bluebell', kind: 'bell', c1: '#5b8ef5', c2: '#9ec0ff', colors: ['blue'], tags: ['wild', 'sleepy'], green: false },
  { id: 'poppy', name: 'Red Poppy', kind: 'poppy', c1: '#f04438', c2: '#2e2226', colors: ['red'], tags: ['bright', 'wild'], green: false },
  { id: 'cherry', name: 'Cherry Blossom', kind: 'blossom', c1: '#ffb8d1', c2: '#ff70a0', colors: ['pink'], tags: ['spring', 'sweet'], green: false },
  { id: 'forget', name: 'Forget-Me-Not', kind: 'cluster', c1: '#6bc4ff', c2: '#ffe066', colors: ['blue'], tags: ['sweet', 'wild'], green: false },
  { id: 'dahlia', name: 'Sunset Dahlia', kind: 'dahlia', c1: '#ff7b47', c2: '#ffd166', colors: ['orange'], tags: ['bright', 'cozy'], green: false },
  { id: 'orchid', name: 'Moth Orchid', kind: 'orchid', c1: '#f7d6ff', c2: '#c752d9', colors: ['purple', 'white'], tags: ['sweet', 'cozy'], green: false },
  { id: 'daffodil', name: 'Daffodil', kind: 'daffodil', c1: '#ffe14d', c2: '#ff9b26', colors: ['yellow'], tags: ['sunny', 'spring'], green: false },
  { id: 'marigold', name: 'Marigold', kind: 'peony', c1: '#ff922b', c2: '#ffd43b', colors: ['orange', 'yellow'], tags: ['sunny', 'cozy'], green: false },
  { id: 'hydrangea', name: 'Hydrangea', kind: 'hydrangea', c1: '#7eb6ff', c2: '#b8d7ff', colors: ['blue'], tags: ['cozy', 'sleepy'], green: false },
  { id: 'buttercup', name: 'Buttercup', kind: 'daisy', c1: '#ffdf38', c2: '#f5a623', colors: ['yellow'], tags: ['sunny', 'wild'], green: false },
  { id: 'iris', name: 'Velvet Iris', kind: 'orchid', c1: '#6f52d9', c2: '#ffd43b', colors: ['purple'], tags: ['spring', 'sleepy'], green: false },
  { id: 'cosmos', name: 'Pink Cosmos', kind: 'daisy', c1: '#ff78a8', c2: '#ffe066', colors: ['pink'], tags: ['wild', 'bright'], green: false },
  { id: 'hibiscus', name: 'Hibiscus', kind: 'poppy', c1: '#ff5c77', c2: '#ffd43b', colors: ['red', 'pink'], tags: ['bright', 'sunny'], green: false },
  { id: 'camellia', name: 'White Camellia', kind: 'rose', c1: '#fff9f5', c2: '#f5dce4', colors: ['white'], tags: ['sleepy', 'cozy'], green: false },
  { id: 'sweetpea', name: 'Sweet Pea', kind: 'bell', c1: '#d982f0', c2: '#ffb8e0', colors: ['purple', 'pink'], tags: ['sweet', 'spring'], green: false },
  { id: 'crocus', name: 'Spring Crocus', kind: 'tulip', c1: '#9d6bff', c2: '#ffb703', colors: ['purple'], tags: ['spring', 'sleepy'], green: false },
  { id: 'lilyvalley', name: 'Lily of Valley', kind: 'bell', c1: '#ffffff', c2: '#e4f7ea', colors: ['white'], tags: ['sweet', 'sleepy'], green: false },
  { id: 'zinnia', name: 'Coral Zinnia', kind: 'dahlia', c1: '#ff6b6b', c2: '#ffe066', colors: ['red', 'orange'], tags: ['bright', 'sunny'], green: false },
  { id: 'carnation', name: 'Peach Carnation', kind: 'peony', c1: '#ffad85', c2: '#ffd9c2', colors: ['orange', 'pink'], tags: ['cozy', 'sweet'], green: false },
  // 4 lush greenery stems (total = 30!)
  { id: 'eucalyptus', name: 'Eucalyptus', kind: 'eucalyptus', c1: '#5fa88d', c2: '#89ccb3', colors: ['green'], tags: ['fresh', 'sleepy'], green: true },
  { id: 'fern', name: 'Maiden Fern', kind: 'fern', c1: '#3fa35d', c2: '#6fcf85', colors: ['green'], tags: ['fresh', 'wild'], green: true },
  { id: 'babysbreath', name: "Baby's Breath", kind: 'babysbreath', c1: '#ffffff', c2: '#a6e0b8', colors: ['white', 'green'], tags: ['fresh', 'sweet'], green: true },
  { id: 'olive', name: 'Olive Branch', kind: 'eucalyptus', c1: '#7c9c62', c2: '#a6c48a', colors: ['green'], tags: ['fresh', 'cozy'], green: true },
];

export const FLOWER_MAP = Object.fromEntries(FLOWERS.map((f) => [f.id, f]));

// 12 Paper Wraps, Vases & Ribbons (6 vessels/wraps + 6 ribbons = 12!)
export const WRAPS = [
  { id: 'kraft', name: 'Kraft Paper', kind: 'wrap', col: '#d9b082', accent: '#b88b58' },
  { id: 'polka', name: 'Polka Wrap', kind: 'wrap', col: '#ffd6e6', accent: '#ff85b3' },
  { id: 'gingham', name: 'Sky Gingham', kind: 'wrap', col: '#d4ecff', accent: '#80beff' },
  { id: 'hatbox', name: 'Striped Hatbox', kind: 'vase', col: '#fff5e6', accent: '#e85d8a' },
  { id: 'pitcher', name: 'Cream Pitcher', kind: 'vase', col: '#f7f3eb', accent: '#9bb8d4' },
  { id: 'terracotta', name: 'Clay Vase', kind: 'vase', col: '#d97a54', accent: '#a85334' },
];

export const RIBBONS = [
  { id: 'rose', name: 'Rose Satin', col: '#e84a7c' },
  { id: 'gold', name: 'Sunny Gold', col: '#f5b82e' },
  { id: 'sky', name: 'Sky Blue', col: '#4ea8f5' },
  { id: 'mint', name: 'Mint Silk', col: '#4cc994' },
  { id: 'berry', name: 'Berry Velvet', col: '#9b4278' },
  { id: 'lavender', name: 'Lavender Twine', col: '#9c78e8' },
];

// 30 whimsical village customers!
export const CUSTOMERS = [
  { id: 'granny', name: 'Granny Pip', hat: '#ffd43b', face: '#f5c7a9', line: 'Something sunny and yellow for my kitchen windowsill!', reqs: [{ type: 'color', val: 'yellow', n: 3, label: '3+ Yellow' }, { type: 'total', n: 4, label: '4+ Stems' }] },
  { id: 'badger', name: 'Sleepy Badger', hat: '#9b72e6', face: '#e8e4e1', line: 'Purple flowers that smell sleepy for bedtime!', reqs: [{ type: 'color', val: 'purple', n: 2, label: '2+ Purple' }, { type: 'tag', val: 'sleepy', n: 2, label: '2+ Sleepy' }] },
  { id: 'baker', name: 'Baker Barnaby', hat: '#ffffff', face: '#f2c19c', line: 'A cheerful red and pink bunch for the pastry counter!', reqs: [{ type: 'color', val: 'red', n: 2, label: '2+ Red' }, { type: 'color', val: 'pink', n: 2, label: '2+ Pink' }] },
  { id: 'wren', name: 'Postman Wren', hat: '#4ea8f5', face: '#d99e78', line: 'Sky-blue blooms with a leafy green sprig, please!', reqs: [{ type: 'color', val: 'blue', n: 2, label: '2+ Blue' }, { type: 'green', n: 1, label: '1+ Greenery' }] },
  { id: 'mayor', name: 'Mayor Acorn', hat: '#4a6b48', face: '#e5b28c', line: 'A grand bouquet with Sunflowers and fresh Fern!', reqs: [{ type: 'flower', val: 'sunflower', n: 1, label: 'Sunflower' }, { type: 'flower', val: 'fern', n: 1, label: 'Maiden Fern' }, { type: 'total', n: 5, label: '5+ Stems' }] },
  { id: 'captain', name: 'Captain Pebble', hat: '#2c5e8a', face: '#c98e68', line: 'Wildflowers that remind me of breezy cliff paths!', reqs: [{ type: 'tag', val: 'wild', n: 3, label: '3+ Wildflowers' }] },
  { id: 'clover', name: 'Little Clover', hat: '#ff85b3', face: '#f7d0b5', line: 'All pink and fluffy like cotton candy!', reqs: [{ type: 'color', val: 'pink', n: 3, label: '3+ Pink' }] },
  { id: 'hoot', name: 'Professor Hoot', hat: '#7a5230', face: '#d9b89c', line: 'Snowy white blossoms with sweet eucalyptus!', reqs: [{ type: 'color', val: 'white', n: 2, label: '2+ White' }, { type: 'flower', val: 'eucalyptus', n: 1, label: 'Eucalyptus' }] },
  { id: 'tilda', name: 'Painter Tilda', hat: '#ff7b47', face: '#e6aa82', line: 'Warm orange and yellow petals like a sunset!', reqs: [{ type: 'color', val: 'orange', n: 2, label: '2+ Orange' }, { type: 'color', val: 'yellow', n: 2, label: '2+ Yellow' }] },
  { id: 'milo', name: 'Musician Milo', hat: '#6f52d9', face: '#c48660', line: 'Spring blossoms in a ceramic pitcher or clay vase!', reqs: [{ type: 'tag', val: 'spring', n: 3, label: '3+ Spring' }, { type: 'vase', n: 1, label: 'In a Vase' }] },
  { id: 'bramble', name: 'Gardener Bramble', hat: '#5fa85a', face: '#e8b996', line: 'Lots of lush greenery with two bright blooms!', reqs: [{ type: 'green', n: 2, label: '2+ Greenery' }, { type: 'tag', val: 'bright', n: 2, label: '2+ Bright' }] },
  { id: 'dot', name: 'Librarian Dot', hat: '#a8536f', face: '#f5ccb0', line: 'Cosy, gentle flowers wrapped with a Lavender ribbon!', reqs: [{ type: 'tag', val: 'cozy', n: 3, label: '3+ Cosy' }, { type: 'ribbon', val: 'lavender', n: 1, label: 'Lavender Twine' }] },
  { id: 'finn', name: 'Sailor Finn', hat: '#3b82c4', face: '#d69772', line: 'Bluebells and daisies to brighten my little boat!', reqs: [{ type: 'flower', val: 'bluebell', n: 1, label: 'Bluebell' }, { type: 'flower', val: 'daisy', n: 1, label: 'Oxeye Daisy' }] },
  { id: 'posie', name: 'Aunt Posie', hat: '#ff9eb5', face: '#f2c6a6', line: 'A sweet-smelling rose and peony bouquet!', reqs: [{ type: 'flower', val: 'rose', n: 1, label: 'Garden Rose' }, { type: 'flower', val: 'peony', n: 1, label: 'Pink Peony' }, { type: 'total', n: 4, label: '4+ Stems' }] },
  { id: 'otto', name: 'Clockmaker Otto', hat: '#c98a3b', face: '#c98e68', line: 'Bright red poppies and crisp white blooms!', reqs: [{ type: 'flower', val: 'poppy', n: 1, label: 'Red Poppy' }, { type: 'color', val: 'white', n: 2, label: '2+ White' }] },
  { id: 'nell', name: 'Astronomer Nell', hat: '#3d3478', face: '#e0a984', line: 'Deep purple and blue like a starry twilight sky!', reqs: [{ type: 'color', val: 'purple', n: 2, label: '2+ Purple' }, { type: 'color', val: 'blue', n: 2, label: '2+ Blue' }] },
  { id: 'gus', name: 'Beekeeper Gus', hat: '#f5c23b', face: '#d69870', line: 'Sunny golden flowers my honeybees adore!', reqs: [{ type: 'tag', val: 'sunny', n: 4, label: '4+ Sunny' }] },
  { id: 'ruby', name: 'Dancer Ruby', hat: '#e63962', face: '#b87654', line: 'Fiery red blooms tied with a Sunny Gold ribbon!', reqs: [{ type: 'color', val: 'red', n: 3, label: '3+ Red' }, { type: 'ribbon', val: 'gold', n: 1, label: 'Sunny Gold Ribbon' }] },
  { id: 'fergus', name: 'Farmer Fergus', hat: '#8c6239', face: '#e8b692', line: 'Daffodils and tulips to celebrate spring!', reqs: [{ type: 'flower', val: 'daffodil', n: 1, label: 'Daffodil' }, { type: 'tag', val: 'spring', n: 3, label: '3+ Spring' }] },
  { id: 'lulu', name: 'Teacup Lulu', hat: '#7fd4b8', face: '#f7d2b8', line: 'Cherry blossoms and Baby’s Breath for tea time!', reqs: [{ type: 'flower', val: 'cherry', n: 1, label: 'Cherry Blossom' }, { type: 'flower', val: 'babysbreath', n: 1, label: "Baby's Breath" }] },
  { id: 'jasper', name: 'Poet Jasper', hat: '#5c4d7d', face: '#c98a66', line: 'Forget-Me-Nots and Lavender for my writing desk!', reqs: [{ type: 'flower', val: 'forget', n: 1, label: 'Forget-Me-Not' }, { type: 'flower', val: 'lavender', n: 1, label: 'Lavender' }] },
  { id: 'maple', name: 'Chef Maple', hat: '#d96b38', face: '#e0a882', line: 'Zesty orange flowers with an Olive Branch!', reqs: [{ type: 'color', val: 'orange', n: 2, label: '2+ Orange' }, { type: 'flower', val: 'olive', n: 1, label: 'Olive Branch' }] },
  { id: 'peggy', name: 'Knitter Peggy', hat: '#ff85a2', face: '#f2c5a6', line: 'A plump bouquet of 6 colourful stems in Polka Wrap!', reqs: [{ type: 'total', n: 6, label: '6+ Stems' }, { type: 'wrap', val: 'polka', n: 1, label: 'Polka Wrap' }] },
  { id: 'theo', name: 'Train Driver Theo', hat: '#2b4c7e', face: '#b57856', line: 'Hydrangeas and fresh greenery for the station!', reqs: [{ type: 'flower', val: 'hydrangea', n: 1, label: 'Hydrangea' }, { type: 'green', n: 2, label: '2+ Greenery' }] },
  { id: 'saffron', name: 'Violinist Saffron', hat: '#e6a82e', face: '#d99a74', line: 'Dahlias and Marigolds for tonight’s concert!', reqs: [{ type: 'flower', val: 'dahlia', n: 1, label: 'Sunset Dahlia' }, { type: 'flower', val: 'marigold', n: 1, label: 'Marigold' }] },
  { id: 'betsy', name: 'Potter Betsy', hat: '#c9714b', face: '#ebbc98', line: 'Wildflowers arranged in a Clay Vase, please!', reqs: [{ type: 'tag', val: 'wild', n: 3, label: '3+ Wildflowers' }, { type: 'wrap', val: 'terracotta', n: 1, label: 'Clay Vase' }] },
  { id: 'oliver', name: 'Kite Maker Oliver', hat: '#52b7ff', face: '#f5ccb0', line: 'Bright flowers in every colour—red, yellow and blue!', reqs: [{ type: 'color', val: 'red', n: 1, label: '1+ Red' }, { type: 'color', val: 'yellow', n: 1, label: '1+ Yellow' }, { type: 'color', val: 'blue', n: 1, label: '1+ Blue' }] },
  { id: 'iris_c', name: 'Stargazer Iris', hat: '#8a5cd9', face: '#c48660', line: 'Velvet Irises and Orchids tied with Mint Silk!', reqs: [{ type: 'flower', val: 'iris', n: 1, label: 'Velvet Iris' }, { type: 'flower', val: 'orchid', n: 1, label: 'Moth Orchid' }, { type: 'ribbon', val: 'mint', n: 1, label: 'Mint Silk' }] },
  { id: 'harold', name: 'Mayor’s Dog Harold', hat: '#ff6b6b', face: '#e3a86b', line: 'Woof! Sweet yellow buttercups and white daisies!', reqs: [{ type: 'flower', val: 'buttercup', n: 1, label: 'Buttercup' }, { type: 'flower', val: 'daisy', n: 1, label: 'Oxeye Daisy' }] },
  { id: 'celeste', name: 'Festival Queen Celeste', hat: '#ff8ec7', face: '#f5ccb0', line: 'A grand 7-stem festival bouquet with greenery and Rose Satin!', reqs: [{ type: 'total', n: 7, label: '7+ Stems' }, { type: 'green', n: 2, label: '2+ Greenery' }, { type: 'ribbon', val: 'rose', n: 1, label: 'Rose Satin' }] },
];

export function drawFlowerHead(c, fl, r = 20) {
  c.save();
  const k = fl.kind;
  if (k === 'sunflower') {
    c.fillStyle = fl.c1;
    for (let i = 0; i < 14; i++) {
      c.save(); c.rotate((i / 14) * Math.PI * 2);
      c.beginPath(); c.ellipse(0, -r * 0.72, r * 0.24, r * 0.45, 0, 0, 7); c.fill();
      c.restore();
    }
    c.fillStyle = fl.c2; c.beginPath(); c.arc(0, 0, r * 0.48, 0, 7); c.fill();
    c.fillStyle = '#99602c';
    for (let i = 0; i < 6; i++) { const a = i * 1.05; c.beginPath(); c.arc(Math.cos(a) * r * 0.22, Math.sin(a) * r * 0.22, 1.5, 0, 7); c.fill(); }
  } else if (k === 'tulip') {
    c.fillStyle = fl.c2;
    c.beginPath(); c.ellipse(0, -r * 0.1, r * 0.52, r * 0.72, 0, 0, 7); c.fill();
    c.fillStyle = fl.c1;
    c.beginPath(); c.moveTo(-r * 0.62, -r * 0.55); c.quadraticCurveTo(-r * 0.7, r * 0.65, 0, r * 0.55); c.quadraticCurveTo(r * 0.7, r * 0.65, r * 0.62, -r * 0.55); c.lineTo(r * 0.22, -r * 0.1); c.lineTo(0, -r * 0.62); c.lineTo(-r * 0.22, -r * 0.1); c.closePath(); c.fill();
  } else if (k === 'rose') {
    c.fillStyle = fl.c1;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      c.beginPath(); c.arc(Math.cos(a) * r * 0.34, Math.sin(a) * r * 0.34, r * 0.46, 0, 7); c.fill();
    }
    c.fillStyle = fl.c2;
    c.beginPath(); c.arc(0, 0, r * 0.48, 0, 7); c.fill();
    c.strokeStyle = fl.c1; c.lineWidth = 2.2;
    c.beginPath(); c.arc(0, 0, r * 0.28, 0, Math.PI * 1.6); c.stroke();
    c.beginPath(); c.arc(0, 0, r * 0.12, Math.PI * 0.5, Math.PI * 2.1); c.stroke();
  } else if (k === 'peony') {
    c.fillStyle = fl.c1;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      c.beginPath(); c.arc(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42, r * 0.42, 0, 7); c.fill();
    }
    c.fillStyle = fl.c2;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      c.beginPath(); c.arc(Math.cos(a) * r * 0.22, Math.sin(a) * r * 0.22, r * 0.32, 0, 7); c.fill();
    }
    c.fillStyle = '#ffe066'; c.beginPath(); c.arc(0, 0, r * 0.15, 0, 7); c.fill();
  } else if (k === 'daisy' || k === 'blossom') {
    const n = k === 'blossom' ? 5 : 10;
    c.fillStyle = fl.c1; c.strokeStyle = '#3b223026'; c.lineWidth = 1;
    for (let i = 0; i < n; i++) {
      c.save(); c.rotate((i / n) * Math.PI * 2);
      c.beginPath(); c.ellipse(0, -r * 0.58, r * (k === 'blossom' ? 0.38 : 0.22), r * 0.46, 0, 0, 7); c.fill(); c.stroke();
      c.restore();
    }
    c.fillStyle = fl.c2; c.beginPath(); c.arc(0, 0, r * 0.3, 0, 7); c.fill();
  } else if (k === 'spike') {
    for (let i = 0; i < 7; i++) {
      const py = r * 0.65 - i * r * 0.26;
      const spread = (1 - i / 9) * r * 0.28;
      c.fillStyle = i % 2 ? fl.c1 : fl.c2;
      c.beginPath(); c.ellipse(-spread, py, r * 0.24, r * 0.18, -0.4, 0, 7); c.fill();
      c.beginPath(); c.ellipse(spread, py, r * 0.24, r * 0.18, 0.4, 0, 7); c.fill();
    }
    c.fillStyle = fl.c1; c.beginPath(); c.ellipse(0, -r * 1.05, r * 0.18, r * 0.26, 0, 0, 7); c.fill();
  } else if (k === 'bell') {
    c.strokeStyle = '#3c8f52'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(0, r * 0.8); c.quadraticCurveTo(-r * 0.2, -r * 0.5, r * 0.45, -r * 0.7); c.stroke();
    for (const [bx, by] of [[-r * 0.1, -r * 0.1], [r * 0.12, -r * 0.42], [r * 0.42, -r * 0.55]]) {
      c.fillStyle = fl.c1; c.strokeStyle = '#3b223026'; c.lineWidth = 1;
      c.beginPath(); c.arc(bx, by, r * 0.28, Math.PI, 0); c.lineTo(bx + r * 0.32, by + r * 0.28); c.lineTo(bx - r * 0.32, by + r * 0.28); c.closePath(); c.fill(); c.stroke();
    }
  } else if (k === 'poppy') {
    c.fillStyle = fl.c1;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      c.beginPath(); c.arc(Math.cos(a) * r * 0.44, Math.sin(a) * r * 0.44, r * 0.48, 0, 7); c.fill();
    }
    c.fillStyle = fl.c2; c.beginPath(); c.arc(0, 0, r * 0.28, 0, 7); c.fill();
  } else if (k === 'cluster' || k === 'hydrangea') {
    const pts = k === 'hydrangea' ? [[-0.45, -0.3], [0.45, -0.3], [-0.45, 0.32], [0.45, 0.32], [0, -0.52], [0, 0.45], [0, 0]] : [[-0.4, -0.25], [0.42, -0.15], [0, 0.35], [0.05, -0.48]];
    for (const [px, py] of pts) {
      c.fillStyle = fl.c1;
      c.beginPath(); c.arc(px * r, py * r, r * (k === 'hydrangea' ? 0.36 : 0.34), 0, 7); c.fill();
      c.fillStyle = fl.c2;
      c.beginPath(); c.arc(px * r, py * r, r * 0.12, 0, 7); c.fill();
    }
  } else if (k === 'dahlia') {
    for (let ring = 0; ring < 2; ring++) {
      const cnt = ring === 0 ? 12 : 8;
      const rad = ring === 0 ? r * 0.65 : r * 0.38;
      c.fillStyle = ring === 0 ? fl.c1 : fl.c2;
      for (let i = 0; i < cnt; i++) {
        c.save(); c.rotate((i / cnt) * Math.PI * 2 + ring * 0.25);
        c.beginPath(); c.ellipse(0, -rad, r * 0.22, r * 0.38, 0, 0, 7); c.fill();
        c.restore();
      }
    }
    c.fillStyle = '#ffe066'; c.beginPath(); c.arc(0, 0, r * 0.2, 0, 7); c.fill();
  } else if (k === 'orchid') {
    c.fillStyle = fl.c1;
    c.beginPath(); c.ellipse(-r * 0.45, -r * 0.1, r * 0.48, r * 0.34, -0.3, 0, 7); c.fill();
    c.beginPath(); c.ellipse(r * 0.45, -r * 0.1, r * 0.48, r * 0.34, 0.3, 0, 7); c.fill();
    c.beginPath(); c.ellipse(0, -r * 0.5, r * 0.32, r * 0.42, 0, 0, 7); c.fill();
    c.fillStyle = fl.c2;
    c.beginPath(); c.ellipse(0, r * 0.25, r * 0.3, r * 0.4, 0, 0, 7); c.fill();
  } else if (k === 'daffodil') {
    c.fillStyle = fl.c1;
    for (let i = 0; i < 6; i++) {
      c.save(); c.rotate((i / 6) * Math.PI * 2);
      c.beginPath(); c.ellipse(0, -r * 0.55, r * 0.26, r * 0.42, 0, 0, 7); c.fill();
      c.restore();
    }
    c.fillStyle = fl.c2; c.beginPath(); c.arc(0, 0, r * 0.36, 0, 7); c.fill();
    c.strokeStyle = '#ff6d00'; c.lineWidth = 2; c.stroke();
  } else if (k === 'eucalyptus') {
    c.strokeStyle = '#4c7a62'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(0, r * 0.9); c.lineTo(0, -r * 0.95); c.stroke();
    for (let i = 0; i < 5; i++) {
      const ly = r * 0.55 - i * r * 0.34;
      c.fillStyle = i % 2 ? fl.c1 : fl.c2;
      c.beginPath(); c.ellipse(-r * 0.38, ly, r * 0.32, r * 0.22, -0.45, 0, 7); c.fill();
      c.beginPath(); c.ellipse(r * 0.38, ly - r * 0.08, r * 0.32, r * 0.22, 0.45, 0, 7); c.fill();
    }
  } else if (k === 'fern') {
    c.strokeStyle = '#2d7a45'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(0, r * 0.95); c.quadraticCurveTo(-r * 0.1, 0, r * 0.15, -r * 0.95); c.stroke();
    c.fillStyle = fl.c1;
    for (let i = 0; i < 7; i++) {
      const t = i / 6;
      const ly = r * 0.7 - t * r * 1.45;
      const w = (1 - t * 0.65) * r * 0.48;
      c.beginPath(); c.ellipse(-w * 0.7, ly, w, r * 0.11, -0.3, 0, 7); c.fill();
      c.beginPath(); c.ellipse(w * 0.7, ly, w, r * 0.11, 0.3, 0, 7); c.fill();
    }
  } else if (k === 'babysbreath') {
    c.strokeStyle = '#6db385'; c.lineWidth = 1.6;
    for (const [bx, by] of [[-0.55, -0.55], [0.55, -0.45], [-0.35, 0.1], [0.42, 0.15], [0, -0.82], [-0.1, -0.2]]) {
      c.beginPath(); c.moveTo(0, r * 0.8); c.lineTo(bx * r, by * r); c.stroke();
      c.fillStyle = '#ffffff'; c.strokeStyle = '#d4e8da'; c.lineWidth = 1;
      c.beginPath(); c.arc(bx * r, by * r, r * 0.18, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = '#6db385'; c.lineWidth = 1.6;
    }
  }
  c.restore();
}

export function drawCustomerAvatar(c, cust, size = 48) {
  c.clearRect(0, 0, size, size);
  const cx = size / 2, cy = size * 0.56;
  // Shoulders
  c.fillStyle = cust.hat;
  c.beginPath(); c.arc(cx, size + 2, size * 0.38, Math.PI, 0); c.fill();
  // Head
  c.fillStyle = cust.face;
  c.beginPath(); c.arc(cx, cy, size * 0.27, 0, 7); c.fill();
  // Hat / Hair
  c.fillStyle = cust.hat;
  c.beginPath(); c.arc(cx, cy - size * 0.08, size * 0.28, Math.PI, 0); c.fill();
  c.fillRect(cx - size * 0.33, cy - size * 0.11, size * 0.66, size * 0.09);
  // Rosy cheeks & happy eyes
  c.fillStyle = '#ff8fa866';
  c.beginPath(); c.arc(cx - 6, cy + 4, 3, 0, 7); c.arc(cx + 6, cy + 4, 3, 0, 7); c.fill();
  c.fillStyle = '#3b2230';
  c.beginPath(); c.arc(cx - 4.5, cy - 1, 1.8, 0, 7); c.arc(cx + 4.5, cy - 1, 1.8, 0, 7); c.fill();
  c.strokeStyle = '#3b2230'; c.lineWidth = 1.6; c.lineCap = 'round';
  c.beginPath(); c.arc(cx, cy + 2.5, 4, 0.2, Math.PI - 0.2); c.stroke();
}
