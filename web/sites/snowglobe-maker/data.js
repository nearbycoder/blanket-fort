// Miniatures, skies, bases, swirls and presets for Snowglobe Maker.

export const MINI_GROUPS = [
  { id: 'all', name: 'All (28)' },
  { id: 'buildings', name: 'Places' },
  { id: 'nature', name: 'Nature' },
  { id: 'friends', name: 'Friends' },
  { id: 'magic', name: 'Wonder' },
];

export const BASES = [
  { id: 'walnut', name: 'Carved Walnut', top: '#a86432', mid: '#7d441d', dark: '#4d270e', rim: '#f4cc72' },
  { id: 'brass', name: 'Antique Brass', top: '#f0c96e', mid: '#c49131', dark: '#7c5512', rim: '#fff0b8' },
  { id: 'velvet', name: 'Starry Velvet', top: '#584499', mid: '#38286b', dark: '#211645', rim: '#ffd86b' },
  { id: 'ceramic', name: 'Porcelain Blue', top: '#eef6ff', mid: '#b7d4f2', dark: '#6d95c2', rim: '#6ca8e6' },
];

export const SKIES = [
  { id: 'winter', name: 'Alpine Dusk', top: '#173466', mid: '#3b6ea8', bot: '#9cc4e8', ground: '#eef7ff', stars: 0.7 },
  { id: 'midnight', name: 'Starry Night', top: '#080e26', mid: '#182654', bot: '#31477a', ground: '#e2eeff', stars: 1.0 },
  { id: 'aurora', name: 'Northern Lights', top: '#091a33', mid: '#174d59', bot: '#3e8580', ground: '#e6faf8', stars: 0.9, aurora: true },
  { id: 'blossom', name: 'Spring Dawn', top: '#596bb5', mid: '#cf8db4', bot: '#ffd4c7', ground: '#b6e09e', stars: 0.25 },
  { id: 'autumn', name: 'Golden Sunset', top: '#3c2559', mid: '#b85a48', bot: '#f7b267', ground: '#e6c28a', stars: 0.4 },
];

export const SWIRLS = [
  { id: 'snow', name: 'Fluffy Snow', kind: 'snow', colours: ['#ffffff', '#e6f4ff', '#d4ebff'], grav: 28, drag: 0.985, count: 95 },
  { id: 'stars', name: 'Gold Stars', kind: 'star', colours: ['#ffe478', '#fff4b8', '#ffc64a'], grav: 22, drag: 0.986, count: 72 },
  { id: 'petals', name: 'Cherry Blossoms', kind: 'petal', colours: ['#ffb8d4', '#ffd9e8', '#ff94bd'], grav: 20, drag: 0.982, count: 70 },
  { id: 'leaves', name: 'Autumn Leaves', kind: 'leaf', colours: ['#f27d38', '#f5b83d', '#d9483b'], grav: 26, drag: 0.982, count: 65 },
  { id: 'fireflies', name: 'Fireflies', kind: 'glow', colours: ['#d9ff78', '#fff08a', '#9dffb8'], grav: -4, drag: 0.975, count: 55 },
  { id: 'confetti', name: 'Party Sparkles', kind: 'dot', colours: ['#ff7eb8', '#6fe3ff', '#ffe066', '#9dff9b', '#c49bff'], grav: 24, drag: 0.984, count: 85 },
];

export const MINIATURES = [
  // Places (7)
  { id: 'cabin', name: 'Cosy Cabin', group: 'buildings' },
  { id: 'castle', name: 'Fairytale Castle', group: 'buildings' },
  { id: 'lighthouse', name: 'Lighthouse', group: 'buildings' },
  { id: 'windmill', name: 'Windmill', group: 'buildings' },
  { id: 'igloo', name: 'Snow Igloo', group: 'buildings' },
  { id: 'gazebo', name: 'Garden Gazebo', group: 'buildings' },
  { id: 'bridge', name: 'Stone Bridge', group: 'buildings' },
  // Nature (7)
  { id: 'pine', name: 'Snowy Pine', group: 'nature' },
  { id: 'sakura', name: 'Blossom Tree', group: 'nature' },
  { id: 'oak', name: 'Autumn Oak', group: 'nature' },
  { id: 'mushroom', name: 'Toadstool', group: 'nature' },
  { id: 'mountain', name: 'Snow Peak', group: 'nature' },
  { id: 'campfire', name: 'Campfire', group: 'nature' },
  { id: 'pond', name: 'Frozen Pond', group: 'nature' },
  // Friends (7)
  { id: 'snowman', name: 'Snowman', group: 'friends' },
  { id: 'penguin', name: 'Penguin', group: 'friends' },
  { id: 'fox', name: 'Red Fox', group: 'friends' },
  { id: 'reindeer', name: 'Reindeer', group: 'friends' },
  { id: 'owl', name: 'Snowy Owl', group: 'friends' },
  { id: 'bear', name: 'Polar Bear', group: 'friends' },
  { id: 'cat', name: 'Scarf Cat', group: 'friends' },
  // Wonder (7)
  { id: 'train', name: 'Tiny Train', group: 'magic' },
  { id: 'dragon', name: 'Pocket Dragon', group: 'magic' },
  { id: 'balloon', name: 'Hot Air Balloon', group: 'magic' },
  { id: 'rocket', name: 'Tin Rocket', group: 'magic' },
  { id: 'carousel', name: 'Carousel', group: 'magic' },
  { id: 'lamp', name: 'Street Lamp', group: 'magic' },
  { id: 'moon', name: 'Crescent Moon', group: 'magic' },
];

export const MINI_MAP = Object.fromEntries(MINIATURES.map((m) => [m.id, m]));
export const BASE_MAP = Object.fromEntries(BASES.map((b) => [b.id, b]));
export const SKY_MAP = Object.fromEntries(SKIES.map((s) => [s.id, s]));
export const SWIRL_MAP = Object.fromEntries(SWIRLS.map((s) => [s.id, s]));

export const PRESETS = [
  {
    id: 'alpine', name: 'Alpine Cabin', sky: 'winter', base: 'walnut', swirl: 'snow', plaque: 'Winter Wishes',
    items: [
      { id: 'mountain', x: -0.32, y: 0.12, s: 1.15 },
      { id: 'cabin', x: 0.02, y: 0.24, s: 1.05 },
      { id: 'pine', x: -0.44, y: 0.28, s: 0.95 },
      { id: 'pine', x: 0.42, y: 0.27, s: 0.9 },
      { id: 'snowman', x: -0.22, y: 0.34, s: 0.85 },
      { id: 'lamp', x: 0.25, y: 0.31, s: 0.85 },
    ],
  },
  {
    id: 'dragon-keep', name: 'Dragon Castle', sky: 'midnight', base: 'velvet', swirl: 'stars', plaque: 'Starlight Keep',
    items: [
      { id: 'castle', x: -0.04, y: 0.22, s: 1.1 },
      { id: 'dragon', x: 0.34, y: 0.02, s: 0.95 },
      { id: 'moon', x: -0.42, y: -0.35, s: 0.95 },
      { id: 'pine', x: -0.45, y: 0.31, s: 0.85 },
      { id: 'campfire', x: 0.26, y: 0.35, s: 0.8 },
    ],
  },
  {
    id: 'polar', name: 'Aurora Cove', sky: 'aurora', base: 'ceramic', swirl: 'snow', plaque: 'North Star',
    items: [
      { id: 'igloo', x: -0.18, y: 0.28, s: 1.05 },
      { id: 'bear', x: 0.24, y: 0.31, s: 0.95 },
      { id: 'penguin', x: 0.44, y: 0.34, s: 0.8 },
      { id: 'owl', x: -0.44, y: 0.04, s: 0.85 },
      { id: 'pond', x: 0.04, y: 0.42, s: 0.95 },
    ],
  },
  {
    id: 'blossom-park', name: 'Blossom Meadow', sky: 'blossom', base: 'brass', swirl: 'petals', plaque: 'Spring Breeze',
    items: [
      { id: 'sakura', x: -0.32, y: 0.24, s: 1.1 },
      { id: 'gazebo', x: 0.14, y: 0.27, s: 0.95 },
      { id: 'bridge', x: -0.12, y: 0.39, s: 0.9 },
      { id: 'cat', x: 0.38, y: 0.34, s: 0.85 },
      { id: 'balloon', x: 0.36, y: -0.28, s: 0.9 },
    ],
  },
  {
    id: 'harbour', name: 'Harbour Express', sky: 'autumn', base: 'walnut', swirl: 'leaves', plaque: 'Cosy Coast',
    items: [
      { id: 'lighthouse', x: 0.32, y: 0.22, s: 1.05 },
      { id: 'train', x: -0.18, y: 0.34, s: 0.98 },
      { id: 'oak', x: -0.44, y: 0.25, s: 0.95 },
      { id: 'fox', x: 0.12, y: 0.37, s: 0.82 },
    ],
  },
  {
    id: 'woodland', name: 'Firefly Glade', sky: 'midnight', base: 'velvet', swirl: 'fireflies', plaque: 'Midnight Glade',
    items: [
      { id: 'mushroom', x: -0.28, y: 0.31, s: 1.05 },
      { id: 'reindeer', x: 0.12, y: 0.29, s: 1.0 },
      { id: 'campfire', x: -0.06, y: 0.39, s: 0.85 },
      { id: 'pine', x: 0.42, y: 0.28, s: 0.9 },
      { id: 'owl', x: -0.38, y: -0.18, s: 0.85 },
    ],
  },
];

export const PRESET_MAP = Object.fromEntries(PRESETS.map((p) => [p.id, p]));

// Draw any miniature centered around (0, 0) with baseline roughly at y = +22 and height ~46
export function drawMiniature(ctx, id, t = 0) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  switch (id) {
    case 'cabin': {
      // Chimney smoke
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath();
      ctx.arc(14, -24 - (Math.sin(t * 2) * 2), 4, 0, Math.PI * 2);
      ctx.arc(17, -30 - (Math.cos(t * 2) * 2), 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8b4a33';
      ctx.fillRect(10, -20, 7, 13);
      ctx.fillStyle = '#b56738';
      ctx.fillRect(-19, -2, 38, 24);
      ctx.strokeStyle = '#753d1c';
      ctx.lineWidth = 1.6;
      for (let y = 3; y <= 18; y += 5) { ctx.beginPath(); ctx.moveTo(-19, y); ctx.lineTo(19, y); ctx.stroke(); }
      ctx.fillStyle = '#c94b3b';
      ctx.beginPath(); ctx.moveTo(-24, -1); ctx.lineTo(0, -22); ctx.lineTo(24, -1); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-22, -2); ctx.lineTo(0, -21); ctx.lineTo(22, -2); ctx.stroke();
      ctx.fillStyle = '#5c2d16'; ctx.fillRect(-5, 8, 10, 14);
      ctx.fillStyle = '#ffe17a'; ctx.fillRect(-15, 4, 7, 7); ctx.fillRect(8, 4, 7, 7);
      break;
    }
    case 'castle': {
      ctx.fillStyle = '#c8cfe0';
      ctx.fillRect(-18, -6, 36, 28);
      ctx.fillRect(-23, -15, 11, 37);
      ctx.fillRect(12, -15, 11, 37);
      ctx.fillRect(-7, -22, 14, 44);
      ctx.fillStyle = '#5a78d6';
      for (const [tx, ty, tw] of [[-17.5, -15, 7], [17.5, -15, 7], [0, -22, 9]]) {
        ctx.beginPath(); ctx.moveTo(tx - tw, ty); ctx.lineTo(tx, ty - 13); ctx.lineTo(tx + tw, ty); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#ff6b98';
      ctx.beginPath(); ctx.moveTo(0, -35); ctx.lineTo(8, -32); ctx.lineTo(0, -29); ctx.fill();
      ctx.fillStyle = '#473452';
      ctx.beginPath(); ctx.arc(0, 22, 7, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#ffe680';
      ctx.fillRect(-19, -8, 3, 5); ctx.fillRect(16, -8, 3, 5); ctx.fillRect(-2, -14, 4, 6);
      break;
    }
    case 'lighthouse': {
      // Sweeping warm beam
      ctx.fillStyle = `rgba(255,240,150,${0.25 + 0.14 * Math.sin(t * 2.5)})`;
      ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(36, -28); ctx.lineTo(36, -12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(-10, 22); ctx.lineTo(-6, -15); ctx.lineTo(6, -15); ctx.lineTo(10, 22); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e04848';
      ctx.fillRect(-8.5, 4, 17, 7);
      ctx.fillRect(-7, -9, 14, 6);
      ctx.fillStyle = '#ffe680'; ctx.fillRect(-5, -22, 10, 7);
      ctx.fillStyle = '#253552';
      ctx.beginPath(); ctx.moveTo(-8, -22); ctx.lineTo(0, -30); ctx.lineTo(8, -22); ctx.closePath(); ctx.fill();
      break;
    }
    case 'windmill': {
      ctx.fillStyle = '#d9b991';
      ctx.beginPath(); ctx.moveTo(-12, 22); ctx.lineTo(-7, -14); ctx.lineTo(7, -14); ctx.lineTo(12, 22); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a84732';
      ctx.beginPath(); ctx.arc(0, -14, 8, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#5c361e'; ctx.fillRect(-4, 11, 8, 11);
      ctx.save();
      ctx.translate(0, -12);
      ctx.rotate(t * 1.1);
      ctx.strokeStyle = '#6e4223'; ctx.lineWidth = 2.4;
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -20); ctx.stroke();
        ctx.fillStyle = '#fff3d6';
        ctx.fillRect(1, -19, 6, 13);
      }
      ctx.restore();
      break;
    }
    case 'igloo': {
      ctx.fillStyle = '#dceeff';
      ctx.beginPath(); ctx.arc(0, 22, 21, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#9ec2e6'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 22, 21, Math.PI, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-19, 13); ctx.lineTo(19, 13); ctx.moveTo(-14, 5); ctx.lineTo(14, 5); ctx.stroke();
      ctx.fillStyle = '#cbe2fa';
      ctx.beginPath(); ctx.arc(9, 22, 9, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#2d4b75';
      ctx.beginPath(); ctx.arc(9, 22, 5.5, Math.PI, 0); ctx.fill();
      break;
    }
    case 'gazebo': {
      ctx.fillStyle = '#f2f0e6';
      ctx.fillRect(-17, 16, 34, 6);
      ctx.fillRect(-14, -4, 3, 20); ctx.fillRect(11, -4, 3, 20); ctx.fillRect(-1.5, -4, 3, 20);
      ctx.fillStyle = '#4c947d';
      ctx.beginPath(); ctx.moveTo(-21, -4); ctx.quadraticCurveTo(0, -24, 21, -4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd966'; ctx.beginPath(); ctx.arc(0, -17, 2.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'bridge': {
      ctx.fillStyle = '#82c8f0';
      ctx.fillRect(-24, 15, 48, 7);
      ctx.fillStyle = '#a89f96';
      ctx.beginPath();
      ctx.moveTo(-24, 22); ctx.lineTo(-24, 6); ctx.quadraticCurveTo(0, -6, 24, 6); ctx.lineTo(24, 22);
      ctx.lineTo(13, 22); ctx.arc(0, 22, 13, 0, Math.PI, true); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#6e655e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-24, 4); ctx.quadraticCurveTo(0, -9, 24, 4); ctx.stroke();
      break;
    }
    case 'pine': {
      ctx.fillStyle = '#6b4226'; ctx.fillRect(-4, 12, 8, 10);
      for (const [y, w] of [[14, 18], [3, 15], [-7, 11]]) {
        ctx.fillStyle = '#26734d';
        ctx.beginPath(); ctx.moveTo(-w, y); ctx.lineTo(0, y - 16); ctx.lineTo(w, y); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f2f9ff';
        ctx.beginPath(); ctx.moveTo(-w * 0.55, y - 8); ctx.lineTo(0, y - 16); ctx.lineTo(w * 0.55, y - 8); ctx.closePath(); ctx.fill();
      }
      break;
    }
    case 'sakura': {
      ctx.fillStyle = '#6e4532';
      ctx.fillRect(-4, 2, 8, 20);
      ctx.fillStyle = '#ff9ec4';
      for (const [cx, cy, r] of [[0, -10, 14], [-11, -3, 11], [11, -4, 11], [-6, -15, 9], [7, -14, 9]]) {
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#ffd9ea';
      for (const [cx, cy] of [[-8, -7], [6, -11], [1, -2], [11, -2]]) {
        ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'oak': {
      ctx.fillStyle = '#6b4226'; ctx.fillRect(-5, 2, 10, 20);
      const cols = ['#e66d2e', '#f5a631', '#c9402e', '#f28c28'];
      [[0, -11, 14], [-12, -3, 11], [12, -3, 11], [-5, -16, 10], [7, -14, 10]].forEach(([cx, cy, r], i) => {
        ctx.fillStyle = cols[i % cols.length];
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      });
      break;
    }
    case 'mushroom': {
      ctx.fillStyle = '#f5ebd6';
      ctx.beginPath(); ctx.roundRect(-7, 2, 14, 20, 5); ctx.fill();
      ctx.fillStyle = '#df3f44';
      ctx.beginPath(); ctx.arc(0, 4, 20, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff';
      for (const [cx, cy, r] of [[-8, -5, 3.5], [7, -6, 3], [0, -11, 3.2], [12, 0, 2.3], [-12, 0, 2.3]]) {
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }
    case 'mountain': {
      ctx.fillStyle = '#6c7fa3';
      ctx.beginPath(); ctx.moveTo(-26, 22); ctx.lineTo(-4, -22); ctx.lineTo(18, 22); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#53658a';
      ctx.beginPath(); ctx.moveTo(-6, 22); ctx.lineTo(12, -13); ctx.lineTo(28, 22); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(-11, -8); ctx.lineTo(-4, -22); ctx.lineTo(3, -8); ctx.lineTo(-1, -11); ctx.lineTo(-4, -7); ctx.lineTo(-7, -11); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(6, -1); ctx.lineTo(12, -13); ctx.lineTo(18, -1); ctx.closePath(); ctx.fill();
      break;
    }
    case 'campfire': {
      ctx.fillStyle = '#7a4928';
      ctx.fillRect(-15, 15, 30, 6);
      ctx.fillStyle = '#593319';
      ctx.fillRect(-12, 12, 24, 5);
      const flick = Math.sin(t * 9) * 2;
      ctx.fillStyle = '#ff6b2b';
      ctx.beginPath(); ctx.moveTo(-11, 14); ctx.quadraticCurveTo(-8, -6, 0 + flick * 0.5, -14); ctx.quadraticCurveTo(10, -4, 11, 14); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffe052';
      ctx.beginPath(); ctx.moveTo(-6, 14); ctx.quadraticCurveTo(-4, 0, 0 - flick * 0.4, -6); ctx.quadraticCurveTo(5, 1, 6, 14); ctx.closePath(); ctx.fill();
      break;
    }
    case 'pond': {
      ctx.fillStyle = '#7ad4f5';
      ctx.beginPath(); ctx.ellipse(0, 14, 24, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffffcc'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, 14, 24, 9, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-11, 12); ctx.lineTo(-3, 10); ctx.moveTo(4, 16); ctx.lineTo(13, 14); ctx.stroke();
      break;
    }
    case 'snowman': {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 12, 12, 0, Math.PI * 2); ctx.arc(0, -3, 9, 0, Math.PI * 2); ctx.arc(0, -15, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e04848'; ctx.fillRect(-8, -10, 16, 4); ctx.fillRect(4, -10, 4, 10);
      ctx.fillStyle = '#20263b'; ctx.fillRect(-9, -22, 18, 3); ctx.fillRect(-6, -30, 12, 9);
      ctx.fillStyle = '#ff8c2e'; ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(9, -13); ctx.lineTo(0, -12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#20263b';
      ctx.beginPath(); ctx.arc(-2.5, -16.5, 1.2, 0, Math.PI * 2); ctx.arc(2.5, -16.5, 1.2, 0, Math.PI * 2); ctx.arc(0, -3, 1.4, 0, Math.PI * 2); ctx.arc(0, 3, 1.4, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'penguin': {
      ctx.fillStyle = '#f59c2f';
      ctx.beginPath(); ctx.ellipse(-5, 21, 5, 2.5, 0, 0, Math.PI * 2); ctx.ellipse(5, 21, 5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#24304a';
      ctx.beginPath(); ctx.ellipse(0, 6, 12, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -10, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.ellipse(0, 8, 8, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f59c2f';
      ctx.beginPath(); ctx.moveTo(-3, -9); ctx.lineTo(3, -9); ctx.lineTo(0, -4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-3.5, -12, 2, 0, Math.PI * 2); ctx.arc(3.5, -12, 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-3.5, -12, 1, 0, Math.PI * 2); ctx.arc(3.5, -12, 1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4ad2c5'; ctx.fillRect(-8, -3, 16, 4);
      break;
    }
    case 'fox': {
      ctx.fillStyle = '#e66a2e';
      ctx.beginPath(); ctx.ellipse(12, 14, 11, 5, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(20, 10, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e66a2e';
      ctx.beginPath(); ctx.ellipse(-2, 12, 12, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-4, -3, 9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-12, -8); ctx.lineTo(-10, -19); ctx.lineTo(-4, -10); ctx.moveTo(4, -8); ctx.lineTo(3, -19); ctx.lineTo(-2, -10); ctx.fill();
      ctx.fillStyle = '#fff5e6';
      ctx.beginPath(); ctx.ellipse(-2, 14, 6, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b1d2b';
      ctx.beginPath(); ctx.arc(-7, -4, 1.4, 0, Math.PI * 2); ctx.arc(-1, -4, 1.4, 0, Math.PI * 2); ctx.arc(-4, 0, 1.8, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'reindeer': {
      ctx.strokeStyle = '#633c1e'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-9, 10); ctx.lineTo(-9, 22); ctx.moveTo(9, 10); ctx.lineTo(9, 22); ctx.moveTo(-4, 10); ctx.lineTo(-4, 22); ctx.moveTo(4, 10); ctx.lineTo(4, 22); ctx.stroke();
      ctx.fillStyle = '#a86b3a';
      ctx.beginPath(); ctx.ellipse(0, 6, 15, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-11, -7, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5c3416'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(-18, -24); ctx.moveTo(-16, -19); ctx.lineTo(-21, -19); ctx.moveTo(-8, -14); ctx.lineTo(-4, -24); ctx.moveTo(-6, -19); ctx.lineTo(-1, -19); ctx.stroke();
      ctx.fillStyle = '#e63e49'; ctx.beginPath(); ctx.arc(-18, -6, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b1d2b'; ctx.beginPath(); ctx.arc(-12, -9, 1.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'owl': {
      ctx.fillStyle = '#f5f8fc';
      ctx.beginPath(); ctx.ellipse(0, 6, 13, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -10, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#cad6e6';
      ctx.beginPath(); ctx.ellipse(-11, 7, 4, 10, 0.2, 0, Math.PI * 2); ctx.ellipse(11, 7, 4, 10, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd54a'; ctx.beginPath(); ctx.arc(-4, -11, 3, 0, Math.PI * 2); ctx.arc(4, -11, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#141926'; ctx.beginPath(); ctx.arc(-4, -11, 1.5, 0, Math.PI * 2); ctx.arc(4, -11, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f29f2e'; ctx.beginPath(); ctx.moveTo(-2.5, -8); ctx.lineTo(2.5, -8); ctx.lineTo(0, -4); ctx.closePath(); ctx.fill();
      break;
    }
    case 'bear': {
      ctx.fillStyle = '#f2f7ff';
      ctx.fillRect(-13, 11, 6, 11); ctx.fillRect(7, 11, 6, 11);
      ctx.beginPath(); ctx.ellipse(0, 7, 16, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-13, -3, 8.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-17, -10, 3, 0, Math.PI * 2); ctx.arc(-9, -10, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b2436'; ctx.beginPath(); ctx.arc(-16, -4, 1.4, 0, Math.PI * 2); ctx.arc(-20, -2, 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d94862'; ctx.fillRect(-14, 3, 12, 4);
      break;
    }
    case 'cat': {
      ctx.fillStyle = '#f2b866';
      ctx.beginPath(); ctx.ellipse(0, 10, 11, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -6, 9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-8, -11); ctx.lineTo(-7, -20); ctx.lineTo(-1, -13); ctx.moveTo(8, -11); ctx.lineTo(7, -20); ctx.lineTo(1, -13); ctx.fill();
      ctx.fillStyle = '#53b88b'; ctx.fillRect(-8, 0, 16, 4);
      ctx.fillStyle = '#1a1e2e'; ctx.beginPath(); ctx.arc(-3.5, -7, 1.4, 0, Math.PI * 2); ctx.arc(3.5, -7, 1.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff7fa8'; ctx.beginPath(); ctx.arc(0, -4, 1.6, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'train': {
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath(); ctx.arc(-14, -18 - Math.sin(t * 3) * 2, 4, 0, Math.PI * 2); ctx.arc(-9, -24, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d94141';
      ctx.fillRect(-18, 2, 22, 13);
      ctx.fillRect(2, -7, 16, 22);
      ctx.fillStyle = '#253552'; ctx.fillRect(-16, -10, 6, 12); ctx.fillRect(0, -10, 20, 4);
      ctx.fillStyle = '#ffe278'; ctx.fillRect(6, -3, 8, 7);
      ctx.fillStyle = '#ffd152';
      for (const wx of [-12, -2, 10]) { ctx.beginPath(); ctx.arc(wx, 18, 4.5, 0, Math.PI * 2); ctx.fill(); }
      break;
    }
    case 'dragon': {
      const flap = Math.sin(t * 5) * 4;
      ctx.fillStyle = '#4ad192';
      ctx.beginPath(); ctx.moveTo(-2, -2); ctx.lineTo(-20, -14 + flap); ctx.lineTo(-10, 4); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(4, -2); ctx.lineTo(20, -14 - flap); ctx.lineTo(10, 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#33b579';
      ctx.beginPath(); ctx.ellipse(0, 8, 12, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-6, -8, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe278';
      ctx.beginPath(); ctx.ellipse(0, 10, 7, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b2436'; ctx.beginPath(); ctx.arc(-9, -9, 1.6, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'balloon': {
      const bob = Math.sin(t * 2) * 2.5;
      ctx.translate(0, bob);
      ctx.strokeStyle = '#e0d2b8'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-6, 5); ctx.lineTo(-4, 15); ctx.moveTo(6, 5); ctx.lineTo(4, 15); ctx.stroke();
      ctx.fillStyle = '#a36434'; ctx.fillRect(-6, 15, 12, 8);
      ctx.fillStyle = '#ff6b8b';
      ctx.beginPath(); ctx.arc(0, -8, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd859';
      ctx.beginPath(); ctx.ellipse(0, -8, 7, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5ac8fa';
      ctx.beginPath(); ctx.rect(-14, -10, 28, 4); ctx.fill();
      break;
    }
    case 'rocket': {
      ctx.fillStyle = '#ff9838';
      ctx.beginPath(); ctx.moveTo(-5, 16); ctx.lineTo(0, 24 + Math.sin(t * 14) * 2); ctx.lineTo(5, 16); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e04848';
      ctx.beginPath(); ctx.moveTo(-10, 14); ctx.lineTo(-17, 20); ctx.lineTo(-8, 4); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(10, 14); ctx.lineTo(17, 20); ctx.lineTo(8, 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#eef4ff';
      ctx.beginPath(); ctx.ellipse(0, 0, 10, 18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e04848';
      ctx.beginPath(); ctx.moveTo(-7, -11); ctx.lineTo(0, -24); ctx.lineTo(7, -11); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#57c2ff'; ctx.beginPath(); ctx.arc(0, -2, 4.5, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'carousel': {
      ctx.fillStyle = '#f4cc72'; ctx.fillRect(-18, 16, 36, 6);
      ctx.strokeStyle = '#ffd966'; ctx.lineWidth = 2;
      for (const x of [-11, 0, 11]) { ctx.beginPath(); ctx.moveTo(x, -6); ctx.lineTo(x, 16); ctx.stroke(); }
      ctx.fillStyle = '#ff6b98';
      ctx.beginPath(); ctx.moveTo(-21, -6); ctx.lineTo(0, -22); ctx.lineTo(21, -6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(-8, -6); ctx.lineTo(0, -22); ctx.lineTo(8, -6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffe9b8';
      ctx.beginPath(); ctx.arc(-11, 8, 4, 0, Math.PI * 2); ctx.arc(0, 6, 4, 0, Math.PI * 2); ctx.arc(11, 9, 4, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'lamp': {
      ctx.fillStyle = '#253147';
      ctx.fillRect(-2.5, -14, 5, 36);
      ctx.fillRect(-7, 19, 14, 3);
      ctx.fillStyle = 'rgba(255,235,140,0.32)';
      ctx.beginPath(); ctx.arc(0, -17, 14 + Math.sin(t * 3) * 1.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe87a';
      ctx.beginPath(); ctx.roundRect(-6, -23, 12, 11, 3); ctx.fill();
      ctx.fillStyle = '#253147';
      ctx.beginPath(); ctx.moveTo(-8, -23); ctx.lineTo(0, -29); ctx.lineTo(8, -23); ctx.closePath(); ctx.fill();
      break;
    }
    case 'moon': {
      ctx.fillStyle = '#ffe680';
      ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath(); ctx.arc(7, -3, 13, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      // Re-draw crescent cleanly without destination-out punching background
      break;
    }
  }
  ctx.restore();
}

// Clean crescent helper (avoids destination-out erasing sky behind globe!)
export function drawMiniatureSafe(ctx, id, t = 0) {
  if (id === 'moon') {
    ctx.save();
    ctx.fillStyle = 'rgba(255,236,145,0.24)';
    ctx.beginPath(); ctx.arc(-2, 0, 21, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe882';
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0.55, Math.PI * 2 - 0.55);
    ctx.quadraticCurveTo(-4, 0, Math.cos(-0.55) * 15, Math.sin(-0.55) * 15);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }
  drawMiniature(ctx, id, t);
}
