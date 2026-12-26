// Treehouse Architect — 36 Architectural & Play Pieces + 12 Forest Animal Friends!

export const PIECES = [
  // Structure (10)
  { id: 'deck', name: 'Wooden Deck', cat: 'struct', sfx: 'piece-place' },
  { id: 'balcony', name: 'Curved Balcony', cat: 'struct', sfx: 'piece-place' },
  { id: 'cabin', name: 'Timber Cabin', cat: 'struct', sfx: 'piece-place' },
  { id: 'rounddoor', name: 'Round Door', cat: 'struct', sfx: 'door' },
  { id: 'window', name: 'Lattice Window', cat: 'struct', sfx: 'tap' },
  { id: 'leafroof', name: 'Leaf Roof', cat: 'struct', sfx: 'whoosh' },
  { id: 'shingleroof', name: 'Shingle Roof', cat: 'struct', sfx: 'piece-place' },
  { id: 'crowsnest', name: "Crow's Nest", cat: 'struct', sfx: 'piece-place' },
  { id: 'bridge', name: 'Rope Bridge', cat: 'struct', sfx: 'piece-place' },
  { id: 'brace', name: 'Branch Brace', cat: 'struct', sfx: 'knock' },

  // Climbing & Play (9)
  { id: 'ladder', name: 'Rope Ladder', cat: 'play', sfx: 'zip' },
  { id: 'steps', name: 'Wooden Steps', cat: 'play', sfx: 'felt-step' },
  { id: 'pulley', name: 'Pulley Bucket', cat: 'play', sfx: 'bell-bike' },
  { id: 'slide', name: 'Curvy Slide', cat: 'play', sfx: 'whoosh' },
  { id: 'tireswing', name: 'Tire Swing', cat: 'play', sfx: 'boing' },
  { id: 'zipline', name: 'Zip Handle', cat: 'play', sfx: 'zip' },
  { id: 'trampoline', name: 'Bounce Net', cat: 'play', sfx: 'bounce' },
  { id: 'firepole', name: 'Slide Pole', cat: 'play', sfx: 'whoosh' },
  { id: 'trapdoor', name: 'Trapdoor', cat: 'play', sfx: 'door' },

  // Cosy & Curious (10)
  { id: 'hammock', name: 'Hammock', cat: 'cosy', sfx: 'pop' },
  { id: 'telescope', name: 'Brass Scope', cat: 'cosy', sfx: 'sparkle' },
  { id: 'fairylights', name: 'Fairy Lights', cat: 'cosy', sfx: 'twinkle' },
  { id: 'mailbox', name: 'Acorn Mailbox', cat: 'cosy', sfx: 'knock' },
  { id: 'bookshelf', name: 'Bookshelf', cat: 'cosy', sfx: 'page' },
  { id: 'beanbag', name: 'Cosy Beanbag', cat: 'cosy', sfx: 'squish' },
  { id: 'teatable', name: 'Tea Table', cat: 'cosy', sfx: 'chime' },
  { id: 'lantern', name: 'Lantern Post', cat: 'cosy', sfx: 'twinkle' },
  { id: 'chalkboard', name: 'Chalkboard', cat: 'cosy', sfx: 'pencil' },
  { id: 'sunflowers', name: 'Sunflowers', cat: 'cosy', sfx: 'pop' },

  // Rooftop & Nature (7) -> 10 + 9 + 10 + 7 = 36 pieces!
  { id: 'birdhouse', name: 'Birdhouse', cat: 'roof', sfx: 'bird' },
  { id: 'weathervane', name: 'Weathervane', cat: 'roof', sfx: 'tick' },
  { id: 'flag', name: 'Flag Pennant', cat: 'roof', sfx: 'whoosh' },
  { id: 'chimney', name: 'Cosy Chimney', cat: 'roof', sfx: 'pop' },
  { id: 'basket', name: 'Flower Basket', cat: 'roof', sfx: 'pop' },
  { id: 'windchime', name: 'Wind Chime', cat: 'roof', sfx: 'chime' },
  { id: 'signboard', name: 'Club Sign', cat: 'roof', sfx: 'knock' },
];

// 12 Forest Animal Friends!
export const FRIENDS = [
  { id: 'squirrel', name: 'Red Squirrel', cat: 'friends', col: '#d46b2c', belly: '#ffe6c7', ear: 'tuft', tail: 'bushy', sfx: 'squeak' },
  { id: 'owl', name: 'Barn Owl', cat: 'friends', col: '#d9c5a3', belly: '#fffaf0', ear: 'owl', tail: 'bird', sfx: 'owl' },
  { id: 'hedgehog', name: 'Hedgehog', cat: 'friends', col: '#805a40', belly: '#f0d6b8', ear: 'round', tail: 'none', sfx: 'squeak' },
  { id: 'fox', name: 'Red Fox', cat: 'friends', col: '#e6672e', belly: '#ffffff', ear: 'pointy', tail: 'fox', sfx: 'giggle' },
  { id: 'raccoon', name: 'Raccoon', cat: 'friends', col: '#7d828c', belly: '#e2e5eb', ear: 'round', tail: 'ring', sfx: 'giggle' },
  { id: 'bluejay', name: 'Bluejay', cat: 'friends', col: '#3d8be8', belly: '#ffffff', ear: 'crest', tail: 'bird', sfx: 'bird' },
  { id: 'frog', name: 'Tree Frog', cat: 'friends', col: '#4ec45a', belly: '#d2f5a6', ear: 'frog', tail: 'none', sfx: 'frog' },
  { id: 'chipmunk', name: 'Chipmunk', cat: 'friends', col: '#b8763e', belly: '#ffe9cc', ear: 'round', tail: 'bushy', sfx: 'squeak' },
  { id: 'dormouse', name: 'Dormouse', cat: 'friends', col: '#d6a26e', belly: '#fff2de', ear: 'biground', tail: 'whip', sfx: 'squeak' },
  { id: 'deer', name: 'Baby Deer', cat: 'friends', col: '#c7884e', belly: '#fff2de', ear: 'pointy', tail: 'stub', sfx: 'giggle' },
  { id: 'badger', name: 'Badger', cat: 'friends', col: '#4f5259', belly: '#ffffff', ear: 'round', tail: 'stub', sfx: 'giggle' },
  { id: 'robin', name: 'Robin', cat: 'friends', col: '#8a5d42', belly: '#e85a3c', ear: 'bird', tail: 'bird', sfx: 'bird' },
];

export const ITEM_MAP = Object.fromEntries([...PIECES, ...FRIENDS].map((x) => [x.id, x]));

export function drawTreeItem(c, id, t = 0, opts = {}) {
  const { night = false, calm = false } = opts;
  const sway = calm ? 0 : Math.sin(t * 2.4) * 0.08;
  const line = '#3d2412';
  c.lineJoin = 'round';
  c.lineCap = 'round';

  // Forest friend?
  const fr = FRIENDS.find((f) => f.id === id);
  if (fr) {
    drawFriend(c, fr, t, calm);
    return;
  }

  switch (id) {
    case 'deck':
      c.fillStyle = '#a86b3a'; c.strokeStyle = line; c.lineWidth = 2;
      c.beginPath(); c.roundRect(-52, -7, 104, 15, 4); c.fill(); c.stroke();
      c.fillStyle = '#c4834b';
      for (let x = -46; x <= 42; x += 22) c.fillRect(x, -19, 6, 14);
      c.fillStyle = '#8f582c'; c.fillRect(-50, -21, 100, 5); c.strokeRect(-50, -21, 100, 5);
      break;
    case 'balcony':
      c.fillStyle = '#b57642'; c.strokeStyle = line; c.lineWidth = 2;
      c.beginPath(); c.arc(0, -4, 42, 0, Math.PI); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = '#ffd25a'; c.lineWidth = 2.4;
      for (let x = -30; x <= 30; x += 15) { c.beginPath(); c.moveTo(x, -16); c.lineTo(x, -4); c.stroke(); }
      c.strokeStyle = '#8f582c'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-40, -16); c.lineTo(40, -16); c.stroke();
      break;
    case 'cabin':
      c.fillStyle = '#c98a50'; c.strokeStyle = line; c.lineWidth = 2.2;
      c.beginPath(); c.roundRect(-42, -32, 84, 62, 5); c.fill(); c.stroke();
      c.strokeStyle = '#9c6230'; c.lineWidth = 2;
      for (let y = -18; y <= 18; y += 12) { c.beginPath(); c.moveTo(-40, y); c.lineTo(40, y); c.stroke(); }
      c.fillStyle = night ? '#ffe585' : '#9ed9ff'; c.strokeStyle = line; c.lineWidth = 2;
      c.beginPath(); c.roundRect(-28, -16, 20, 20, 4); c.fill(); c.stroke();
      c.fillStyle = '#7d4924';
      c.beginPath(); c.roundRect(8, -10, 22, 38, 10); c.fill(); c.stroke();
      c.fillStyle = '#ffd25a'; c.beginPath(); c.arc(24, 10, 2.5, 0, 7); c.fill();
      break;
    case 'rounddoor':
      c.fillStyle = '#479458'; c.strokeStyle = line; c.lineWidth = 2.2;
      c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = '#2d6338'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-8, -19); c.lineTo(-8, 19); c.moveTo(8, -19); c.lineTo(8, 19); c.stroke();
      c.fillStyle = '#ffd25a'; c.beginPath(); c.arc(0, 0, 4, 0, 7); c.fill();
      break;
    case 'window':
      c.fillStyle = night ? '#ffe680' : '#a6e1ff'; c.strokeStyle = '#6e4020'; c.lineWidth = 3;
      c.beginPath(); c.roundRect(-16, -16, 32, 32, 5); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(0, -16); c.lineTo(0, 16); c.moveTo(-16, 0); c.lineTo(16, 0); c.stroke();
      break;
    case 'leafroof':
      c.fillStyle = '#3ea350'; c.strokeStyle = '#1f5e2c'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-54, 14); c.quadraticCurveTo(0, -34, 54, 14); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#5ec468';
      for (const [lx, ly] of [[-24, 2], [0, -8], [24, 2]]) { c.beginPath(); c.ellipse(lx, ly, 16, 8, 0, 0, 7); c.fill(); }
      break;
    case 'shingleroof':
      c.fillStyle = '#c45341'; c.strokeStyle = line; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(-54, 16); c.lineTo(0, -24); c.lineTo(54, 16); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = '#8f3426'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-34, 2); c.lineTo(34, 2); c.moveTo(-18, -10); c.lineTo(18, -10); c.stroke();
      break;
    case 'crowsnest':
      c.fillStyle = '#9e6234'; c.strokeStyle = line; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-26, -10); c.lineTo(26, -10); c.lineTo(20, 14); c.lineTo(-20, 14); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = '#5c361a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-23, 2); c.lineTo(23, 2); c.stroke();
      break;
    case 'bridge':
      c.strokeStyle = '#c4985a'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-52, -16); c.quadraticCurveTo(0, 6, 52, -16); c.stroke();
      for (let i = -4; i <= 4; i++) {
        const bx = i * 11, by = 6 - Math.abs(i) * 1.4;
        c.fillStyle = '#a86b3a'; c.fillRect(bx - 4, by, 8, 6);
      }
      break;
    case 'brace':
      c.strokeStyle = '#7d4d2a'; c.lineWidth = 9;
      c.beginPath(); c.moveTo(-24, 18); c.lineTo(24, -18); c.stroke();
      break;
    case 'ladder':
      c.strokeStyle = '#d4ad6e'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-11, -44); c.lineTo(-11, 44); c.moveTo(11, -44); c.lineTo(11, 44); c.stroke();
      c.strokeStyle = '#8f582c'; c.lineWidth = 4.5;
      for (let y = -34; y <= 36; y += 14) { c.beginPath(); c.moveTo(-13, y); c.lineTo(13, y); c.stroke(); }
      break;
    case 'steps':
      c.fillStyle = '#a86b3a'; c.strokeStyle = line; c.lineWidth = 1.8;
      for (let i = 0; i < 4; i++) { c.fillRect(-24 + i * 11, 14 - i * 11, 18, 8); c.strokeRect(-24 + i * 11, 14 - i * 11, 18, 8); }
      break;
    case 'pulley':
      c.strokeStyle = '#d4ad6e'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(0, -34); c.lineTo(0, 12); c.stroke();
      c.fillStyle = '#5c6670'; c.beginPath(); c.arc(0, -34, 8, 0, 7); c.fill();
      c.fillStyle = '#d98a42'; c.strokeStyle = line; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(-12, 12); c.lineTo(12, 12); c.lineTo(9, 30); c.lineTo(-9, 30); c.closePath(); c.fill(); c.stroke();
      break;
    case 'slide':
      c.strokeStyle = '#ffbe2e'; c.lineWidth = 14;
      c.beginPath(); c.moveTo(-34, -34); c.bezierCurveTo(6, -30, -4, 24, 38, 30); c.stroke();
      c.strokeStyle = '#fff0a6'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-34, -34); c.bezierCurveTo(6, -30, -4, 24, 38, 30); c.stroke();
      break;
    case 'tireswing':
      c.save(); c.rotate(sway);
      c.strokeStyle = '#d4ad6e'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, -40); c.lineTo(0, 8); c.stroke();
      c.strokeStyle = '#333840'; c.lineWidth = 8;
      c.beginPath(); c.arc(0, 22, 14, 0, 7); c.stroke();
      c.restore();
      break;
    case 'zipline':
      c.strokeStyle = '#d4ad6e'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-40, -14); c.lineTo(40, 12); c.stroke();
      c.fillStyle = '#e85d5d'; c.beginPath(); c.arc(0, -1, 6, 0, 7); c.fill();
      c.strokeStyle = '#333'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, 5); c.lineTo(0, 18); c.moveTo(-10, 18); c.lineTo(10, 18); c.stroke();
      break;
    case 'trampoline':
      c.fillStyle = '#4ec4a8'; c.strokeStyle = '#1f5e50'; c.lineWidth = 2.5;
      c.beginPath(); c.ellipse(0, 4, 30, 11, 0, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = '#fff8e0'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(-20, 4); c.lineTo(20, 4); c.moveTo(0, -4); c.lineTo(0, 12); c.stroke();
      break;
    case 'firepole':
      c.strokeStyle = '#e64949'; c.lineWidth = 7;
      c.beginPath(); c.moveTo(0, -44); c.lineTo(0, 44); c.stroke();
      c.fillStyle = '#ffd25a'; c.beginPath(); c.arc(0, -44, 6, 0, 7); c.fill();
      break;
    case 'trapdoor':
      c.fillStyle = '#8f582c'; c.strokeStyle = line; c.lineWidth = 2;
      c.fillRect(-20, -6, 40, 12); c.strokeRect(-20, -6, 40, 12);
      c.strokeStyle = '#ffd25a'; c.lineWidth = 2.5;
      c.beginPath(); c.arc(0, 0, 4, 0, 7); c.stroke();
      break;
    case 'hammock':
      c.save(); c.rotate(sway * 0.6);
      c.strokeStyle = '#d4ad6e'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-42, -14); c.lineTo(-30, -2); c.moveTo(42, -14); c.lineTo(30, -2); c.stroke();
      c.fillStyle = '#ff7b54'; c.strokeStyle = '#ffd25a'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-32, -3); c.quadraticCurveTo(0, 22, 32, -3); c.quadraticCurveTo(0, 8, -32, -3); c.fill(); c.stroke();
      c.restore();
      break;
    case 'telescope':
      c.strokeStyle = '#7d4d2a'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(-10, 22); c.moveTo(0, 0); c.lineTo(10, 22); c.stroke();
      c.strokeStyle = '#e6b84c'; c.lineWidth = 8;
      c.beginPath(); c.moveTo(-14, 4); c.lineTo(20, -14); c.stroke();
      break;
    case 'fairylights':
      c.strokeStyle = '#5c4028'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-48, -10); c.quadraticCurveTo(0, 16, 48, -10); c.stroke();
      for (let i = 0; i < 7; i++) {
        const lx = -40 + i * 13.3;
        const ly = -5 + Math.sin((i / 6) * Math.PI) * 14;
        if (night) {
          c.fillStyle = 'rgba(255, 232, 120, 0.45)';
          c.beginPath(); c.arc(lx, ly, 9, 0, 7); c.fill();
        }
        c.fillStyle = '#fff099'; c.beginPath(); c.arc(lx, ly, 3.8, 0, 7); c.fill();
      }
      break;
    case 'mailbox':
      c.fillStyle = '#7d4d2a'; c.fillRect(-3, 2, 6, 20);
      c.fillStyle = '#d96b38'; c.strokeStyle = line; c.lineWidth = 1.8;
      c.beginPath(); c.roundRect(-14, -12, 28, 16, 8); c.fill(); c.stroke();
      c.fillStyle = '#ff4d6d'; c.fillRect(8, -18, 4, 12);
      break;
    case 'bookshelf':
      c.fillStyle = '#8f582c'; c.strokeStyle = line; c.lineWidth = 2;
      c.fillRect(-18, -22, 36, 44); c.strokeRect(-18, -22, 36, 44);
      const bc = ['#e65353', '#4ea8f5', '#ffd25a', '#52c482'];
      for (let r = 0; r < 2; r++) {
        for (let b = 0; b < 4; b++) {
          c.fillStyle = bc[(r + b) % bc.length];
          c.fillRect(-14 + b * 7, -16 + r * 20, 6, 14);
        }
      }
      break;
    case 'beanbag':
      c.fillStyle = '#9c6ade'; c.strokeStyle = '#4e2c7d'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(0, 6, 20, 14, 0, 0, 7); c.fill(); c.stroke();
      break;
    case 'teatable':
      c.fillStyle = '#b57642'; c.fillRect(-18, 0, 36, 6); c.fillRect(-12, 6, 4, 14); c.fillRect(8, 6, 4, 14);
      c.fillStyle = '#ff85a2'; c.beginPath(); c.arc(-4, -5, 6, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.fillRect(6, -6, 7, 6);
      break;
    case 'lantern':
      c.fillStyle = '#5c4028'; c.fillRect(-2, -14, 4, 34);
      if (night) {
        c.fillStyle = 'rgba(255, 224, 112, 0.45)';
        c.beginPath(); c.arc(0, -18, 22, 0, 7); c.fill();
      }
      c.fillStyle = '#ffe585'; c.strokeStyle = line; c.lineWidth = 1.8;
      c.beginPath(); c.roundRect(-8, -26, 16, 16, 4); c.fill(); c.stroke();
      break;
    case 'chalkboard':
      c.fillStyle = '#2d4a3a'; c.strokeStyle = '#a86b3a'; c.lineWidth = 3.5;
      c.fillRect(-20, -14, 40, 28); c.strokeRect(-20, -14, 40, 28);
      c.strokeStyle = '#fff'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(-12, -4); c.lineTo(10, -4); c.moveTo(-12, 4); c.lineTo(4, 4); c.stroke();
      break;
    case 'sunflowers':
      c.fillStyle = '#c96f42'; c.fillRect(-10, 4, 20, 14);
      for (const [fx, fy] of [[-7, -10], [7, -12], [0, -18]]) {
        c.strokeStyle = '#3b8f48'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(fx, 4); c.lineTo(fx, fy); c.stroke();
        c.fillStyle = '#ffd43b'; c.beginPath(); c.arc(fx, fy, 7, 0, 7); c.fill();
        c.fillStyle = '#6e4020'; c.beginPath(); c.arc(fx, fy, 3, 0, 7); c.fill();
      }
      break;
    case 'birdhouse':
      c.fillStyle = '#52b8e8'; c.strokeStyle = line; c.lineWidth = 1.8;
      c.fillRect(-12, -6, 24, 22); c.strokeRect(-12, -6, 24, 22);
      c.fillStyle = '#e65c5c'; c.beginPath(); c.moveTo(-16, -6); c.lineTo(0, -20); c.lineTo(16, -6); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#2e1d10'; c.beginPath(); c.arc(0, 4, 4.5, 0, 7); c.fill();
      break;
    case 'weathervane':
      c.strokeStyle = '#3d474f'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(0, 18); c.lineTo(0, -18); c.moveTo(-16, -8); c.lineTo(16, -8); c.stroke();
      c.fillStyle = '#ffd25a'; c.beginPath(); c.moveTo(16, -8); c.lineTo(9, -13); c.lineTo(9, -3); c.closePath(); c.fill();
      break;
    case 'flag':
      c.strokeStyle = '#8f582c'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-10, 22); c.lineTo(-10, -24); c.stroke();
      c.fillStyle = '#ff5d73';
      c.beginPath(); c.moveTo(-10, -22); c.lineTo(22, -14 + sway * 16); c.lineTo(-10, -4); c.closePath(); c.fill();
      break;
    case 'chimney':
      c.fillStyle = '#b54d3c'; c.strokeStyle = line; c.lineWidth = 2;
      c.fillRect(-10, -10, 20, 26); c.strokeRect(-10, -10, 20, 26);
      c.fillStyle = 'rgba(255,255,255,0.68)';
      const p = calm ? 0 : (t * 14) % 16;
      c.beginPath(); c.arc(2, -18 - p, 7, 0, 7); c.arc(-4, -28 - p * 0.7, 5, 0, 7); c.fill();
      break;
    case 'basket':
      c.strokeStyle = '#d4ad6e'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(0, -22); c.lineTo(-12, 0); c.moveTo(0, -22); c.lineTo(12, 0); c.stroke();
      c.fillStyle = '#c4834b'; c.beginPath(); c.arc(0, 0, 14, 0, Math.PI); c.fill();
      for (const [fx, col] of [[-8, '#ff7597'], [0, '#ffd43b'], [8, '#a682ff']]) {
        c.fillStyle = col; c.beginPath(); c.arc(fx, -2, 5.5, 0, 7); c.fill();
      }
      break;
    case 'windchime':
      c.save(); c.rotate(sway * 1.4);
      c.fillStyle = '#8f582c'; c.fillRect(-14, -18, 28, 5);
      c.strokeStyle = '#ffd25a'; c.lineWidth = 3;
      for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 5, -13); c.lineTo(i * 5, 10 + Math.abs(i) * 3); c.stroke(); }
      c.restore();
      break;
    case 'signboard':
      c.fillStyle = '#e8c488'; c.strokeStyle = line; c.lineWidth = 2;
      c.beginPath(); c.roundRect(-28, -12, 56, 24, 5); c.fill(); c.stroke();
      c.fillStyle = '#4a2b16'; c.font = '700 10px system-ui,sans-serif'; c.textAlign = 'center';
      c.fillText('TREE FORT', 0, 4);
      break;
  }
}

function drawFriend(c, fr, t, calm) {
  const hop = calm ? 0 : Math.abs(Math.sin(t * 2.5)) * 3;
  c.save();
  c.translate(0, -hop);
  const line = '#331e10';
  // Tail
  if (fr.tail === 'bushy' || fr.tail === 'fox' || fr.tail === 'ring') {
    c.fillStyle = fr.col; c.strokeStyle = line; c.lineWidth = 1.6;
    c.beginPath(); c.ellipse(-14, 2, 10, 14, -0.5, 0, 7); c.fill(); c.stroke();
    if (fr.tail === 'fox') { c.fillStyle = '#fff'; c.beginPath(); c.arc(-18, -8, 5, 0, 7); c.fill(); }
    if (fr.tail === 'ring') { c.strokeStyle = '#2d3138'; c.lineWidth = 3; c.beginPath(); c.moveTo(-18, -2); c.lineTo(-10, 4); c.stroke(); }
  }
  // Body
  c.fillStyle = fr.col; c.strokeStyle = line; c.lineWidth = 1.8;
  c.beginPath(); c.ellipse(0, 6, 13, 14, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = fr.belly;
  c.beginPath(); c.ellipse(2, 8, 8, 9, 0, 0, 7); c.fill();
  // Head
  c.fillStyle = fr.col;
  c.beginPath(); c.arc(2, -10, 11, 0, 7); c.fill(); c.stroke();
  // Ears / Crest
  if (fr.ear === 'pointy' || fr.ear === 'tuft') {
    c.beginPath(); c.moveTo(-6, -18); c.lineTo(-3, -28); c.lineTo(1, -19); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(4, -19); c.lineTo(8, -28); c.lineTo(11, -17); c.closePath(); c.fill(); c.stroke();
  } else if (fr.ear === 'round' || fr.ear === 'biground') {
    const er = fr.ear === 'biground' ? 6.5 : 4.5;
    c.beginPath(); c.arc(-6, -18, er, 0, 7); c.arc(10, -18, er, 0, 7); c.fill(); c.stroke();
  } else if (fr.ear === 'owl' || fr.ear === 'bird' || fr.ear === 'crest') {
    c.fillStyle = '#ffb703';
    c.beginPath(); c.moveTo(10, -10); c.lineTo(17, -8); c.lineTo(10, -5); c.closePath(); c.fill();
  }
  // Eyes
  c.fillStyle = '#22140c';
  c.beginPath(); c.arc(-1, -11, 2, 0, 7); c.arc(7, -11, 2, 0, 7); c.fill();
  c.fillStyle = '#fff';
  c.beginPath(); c.arc(-0.4, -11.6, 0.7, 0, 7); c.arc(7.6, -11.6, 0.7, 0, 7); c.fill();
  c.restore();
}
