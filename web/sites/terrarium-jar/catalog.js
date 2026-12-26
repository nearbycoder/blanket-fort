// Glass Jar World — 6 glass jar shapes, 24 botanicals, and 24 miniature props & critters!

export const JARS = [
  { id: 'apothecary', name: 'Apothecary Jar', cork: true, base: false },
  { id: 'mason', name: 'Mason Jar', lid: true, base: false },
  { id: 'fishbowl', name: 'Cosy Fishbowl', open: true, base: false },
  { id: 'teardrop', name: 'Teardrop Lantern', hang: true, base: false },
  { id: 'cloche', name: 'Bell Cloche', dome: true, base: true },
  { id: 'hex', name: 'Hex Terrarium', hex: true, base: false },
];

// Trace the interior glass silhouette in normalized local space centered around (0, 0), ~[-135..135] x [-165..155]
export function traceJar(ctx, id, s = 1) {
  ctx.beginPath();
  if (id === 'apothecary') {
    ctx.moveTo(-48 * s, -135 * s);
    ctx.lineTo(48 * s, -135 * s);
    ctx.lineTo(48 * s, -104 * s);
    ctx.bezierCurveTo(118 * s, -94 * s, 134 * s, -34 * s, 130 * s, 68 * s);
    ctx.quadraticCurveTo(126 * s, 148 * s, 66 * s, 152 * s);
    ctx.lineTo(-66 * s, 152 * s);
    ctx.quadraticCurveTo(-126 * s, 148 * s, -130 * s, 68 * s);
    ctx.bezierCurveTo(-134 * s, -34 * s, -118 * s, -94 * s, -48 * s, -104 * s);
    ctx.closePath();
  } else if (id === 'mason') {
    ctx.moveTo(-66 * s, -132 * s);
    ctx.lineTo(66 * s, -132 * s);
    ctx.lineTo(66 * s, -100 * s);
    ctx.quadraticCurveTo(116 * s, -92 * s, 116 * s, -46 * s);
    ctx.lineTo(116 * s, 118 * s);
    ctx.quadraticCurveTo(116 * s, 152 * s, 80 * s, 152 * s);
    ctx.lineTo(-80 * s, 152 * s);
    ctx.quadraticCurveTo(-116 * s, 152 * s, -116 * s, 118 * s);
    ctx.lineTo(-116 * s, -46 * s);
    ctx.quadraticCurveTo(-116 * s, -92 * s, -66 * s, -100 * s);
    ctx.closePath();
  } else if (id === 'fishbowl') {
    ctx.moveTo(-88 * s, -116 * s);
    ctx.lineTo(88 * s, -116 * s);
    ctx.bezierCurveTo(164 * s, -66 * s, 166 * s, 72 * s, 94 * s, 142 * s);
    ctx.quadraticCurveTo(68 * s, 154 * s, 0, 154 * s);
    ctx.quadraticCurveTo(-68 * s, 154 * s, -94 * s, 142 * s);
    ctx.bezierCurveTo(-166 * s, 72 * s, -164 * s, -66 * s, -88 * s, -116 * s);
    ctx.closePath();
  } else if (id === 'teardrop') {
    ctx.moveTo(0, -158 * s);
    ctx.bezierCurveTo(46 * s, -118 * s, 142 * s, -22 * s, 134 * s, 70 * s);
    ctx.quadraticCurveTo(126 * s, 154 * s, 0, 154 * s);
    ctx.quadraticCurveTo(-126 * s, 154 * s, -134 * s, 70 * s);
    ctx.bezierCurveTo(-142 * s, -22 * s, -46 * s, -118 * s, 0, -158 * s);
    ctx.closePath();
  } else if (id === 'cloche') {
    ctx.moveTo(-122 * s, 140 * s);
    ctx.lineTo(-122 * s, -28 * s);
    ctx.arc(0, -28 * s, 122 * s, Math.PI, 0, false);
    ctx.lineTo(122 * s, 140 * s);
    ctx.closePath();
  } else {
    // Hex greenhouse terrarium
    ctx.moveTo(-58 * s, -142 * s);
    ctx.lineTo(58 * s, -142 * s);
    ctx.lineTo(136 * s, -30 * s);
    ctx.lineTo(106 * s, 146 * s);
    ctx.lineTo(-106 * s, 146 * s);
    ctx.lineTo(-136 * s, -30 * s);
    ctx.closePath();
  }
}

// 24 Botanicals
export const BOTANICALS = [
  { id: 'boston-fern', name: 'Boston Fern', cat: 'plant' },
  { id: 'maidenhair', name: 'Maidenhair Fern', cat: 'plant' },
  { id: 'cushion-moss', name: 'Cushion Moss', cat: 'plant' },
  { id: 'velvet-moss', name: 'Velvet Moss', cat: 'plant' },
  { id: 'toadstool', name: 'Mini Toadstool', cat: 'plant' },
  { id: 'chanterelle', name: 'Gold Mushroom', cat: 'plant' },
  { id: 'clover', name: 'Lucky Clover', cat: 'plant' },
  { id: 'air-plant', name: 'Air Plant', cat: 'plant' },
  { id: 'rosette', name: 'Rosette Succulent', cat: 'plant' },
  { id: 'jade', name: 'Jade Plant', cat: 'plant' },
  { id: 'violets', name: 'Tiny Violets', cat: 'plant' },
  { id: 'glow-lichen', name: 'Glowing Lichen', cat: 'plant', glow: '#7effd4' },
  { id: 'thyme', name: 'Creeping Thyme', cat: 'plant' },
  { id: 'baby-tears', name: 'Baby Tears', cat: 'plant' },
  { id: 'mini-ivy', name: 'Mini Ivy Vine', cat: 'plant' },
  { id: 'fittonia', name: 'Silver Fittonia', cat: 'plant' },
  { id: 'polka-plant', name: 'Polka-Dot Plant', cat: 'plant' },
  { id: 'bunny-cactus', name: 'Bunny Cactus', cat: 'plant' },
  { id: 'bluebell', name: 'Bluebell Sprig', cat: 'plant' },
  { id: 'dandelion', name: 'Dandelion Puff', cat: 'plant' },
  { id: 'moss-cup', name: 'Pixie Cup Moss', cat: 'plant' },
  { id: 'sundew', name: 'Dewdrop Sundew', cat: 'plant' },
  { id: 'pine-sapling', name: 'Mini Pine', cat: 'plant' },
  { id: 'star-fern', name: 'Starlight Fern', cat: 'plant', glow: '#b8f7ff' },
];

// 24 Miniature Props & Critters (12 props + 12 critters)
export const PROPS = [
  { id: 'bridge', name: 'Stone Bridge', cat: 'prop' },
  { id: 'fairy-door', name: 'Fairy Door', cat: 'prop', glow: '#ffe285' },
  { id: 'pebble-path', name: 'Pebble Path', cat: 'prop' },
  { id: 'lantern', name: 'Tiny Lantern', cat: 'prop', glow: '#ffdf78' },
  { id: 'crystals', name: 'Crystal Cluster', cat: 'prop', glow: '#b39cff' },
  { id: 'driftwood', name: 'Mossy Log', cat: 'prop' },
  { id: 'bench', name: 'Mini Bench', cat: 'prop' },
  { id: 'well', name: 'Wishing Well', cat: 'prop' },
  { id: 'stepping', name: 'Stepping Stones', cat: 'prop' },
  { id: 'acorn-cup', name: 'Acorn Teacup', cat: 'prop' },
  { id: 'signpost', name: 'Tiny Signpost', cat: 'prop' },
  { id: 'quartz', name: 'Rose Quartz', cat: 'prop', glow: '#ffc2dc' },

  { id: 'ladybug', name: 'Ladybug', cat: 'critter', sfx: 'pop' },
  { id: 'snail', name: 'Friendly Snail', cat: 'critter', sfx: 'pop' },
  { id: 'frog', name: 'Sleepy Frog', cat: 'critter', sfx: 'frog' },
  { id: 'pillbug', name: 'Roly-Poly', cat: 'critter', sfx: 'tick' },
  { id: 'gecko', name: 'Spotted Gecko', cat: 'critter', sfx: 'pop' },
  { id: 'turtle', name: 'Tiny Turtle', cat: 'critter', sfx: 'bubbles' },
  { id: 'beetle', name: 'Emerald Beetle', cat: 'critter', sfx: 'tick' },
  { id: 'fireflies', name: 'Firefly Duo', cat: 'critter', glow: '#ffe975', sfx: 'twinkle' },
  { id: 'bee', name: 'Napping Bee', cat: 'critter', sfx: 'bee' },
  { id: 'inchworm', name: 'Inchworm', cat: 'critter', sfx: 'pop' },
  { id: 'butterfly', name: 'Blue Butterfly', cat: 'critter', sfx: 'sparkle' },
  { id: 'hedgehog', name: 'Mini Hedgehog', cat: 'critter', sfx: 'pop' },
];

export const ALL_ITEMS = [...BOTANICALS, ...PROPS];
export const ITEM_MAP = Object.fromEntries(ALL_ITEMS.map((x) => [x.id, x]));

// Draw any of the 48 botanicals, props, or critters centered at (0, 0), radius ~26px
export function drawItem(ctx, id, t = 0, opts = {}) {
  const { night = false, calm = false } = opts;
  const sway = calm ? 0 : Math.sin(t * 2.2) * 0.05;
  const meta = ITEM_MAP[id];

  ctx.save();
  if (night && meta?.glow) {
    const g = ctx.createRadialGradient(0, -4, 2, 0, -4, 34);
    g.addColorStop(0, meta.glow + 'aa');
    g.addColorStop(1, meta.glow + '00');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, -4, 34, 0, 7); ctx.fill();
  }

  switch (id) {
    case 'boston-fern': {
      ctx.rotate(sway);
      for (const [ang, len, col] of [[-0.7, 34, '#2d8a4e'], [-0.35, 38, '#3ba65e'], [0.05, 40, '#47bd6b'], [0.45, 36, '#369c56'], [0.8, 30, '#297a44']]) {
        ctx.save(); ctx.rotate(ang);
        ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(4, 0, 0, 18 - len); ctx.stroke();
        ctx.fillStyle = col;
        for (let i = 1; i <= 5; i++) {
          const y = 16 - (i * len) / 6;
          ctx.beginPath(); ctx.ellipse(-5, y, 5, 2.2, -0.3, 0, 7); ctx.ellipse(5, y, 5, 2.2, 0.3, 0, 7); ctx.fill();
        }
        ctx.restore();
      }
      break;
    }
    case 'maidenhair': {
      ctx.rotate(sway);
      for (const [dx, dy] of [[-14, -14], [-6, -22], [5, -20], [15, -12], [0, -10]]) {
        ctx.strokeStyle = '#33241d'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(dx * 0.4, 2, dx, dy); ctx.stroke();
        ctx.fillStyle = '#6bd17e';
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath(); ctx.arc(dx + k * 5, dy + Math.abs(k) * 2, 4.4, 0, 7); ctx.fill();
        }
      }
      break;
    }
    case 'cushion-moss': {
      ctx.fillStyle = '#3a944a';
      ctx.beginPath(); ctx.ellipse(0, 10, 26, 12, 0, Math.PI, 0, false); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#58b85c';
      ctx.beginPath(); ctx.ellipse(-7, 8, 14, 9, 0, Math.PI, 0, false); ctx.ellipse(8, 9, 13, 8, 0, Math.PI, 0, false); ctx.fill();
      ctx.fillStyle = '#8de07a';
      for (const [x, y] of [[-10, 4], [0, 2], [9, 5], [-3, 7]]) {
        ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill();
      }
      break;
    }
    case 'velvet-moss': {
      ctx.fillStyle = '#2d7a46';
      ctx.beginPath(); ctx.ellipse(0, 12, 28, 8, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#62c46a';
      for (let i = -20; i <= 20; i += 7) {
        ctx.beginPath(); ctx.arc(i, 9 + (i % 2), 6, 0, 7); ctx.fill();
      }
      break;
    }
    case 'toadstool': {
      for (const [ox, oy, sc] of [[-7, 2, 1], [10, 7, 0.68]]) {
        ctx.save(); ctx.translate(ox, oy); ctx.scale(sc, sc);
        ctx.fillStyle = '#f8ecd4';
        ctx.beginPath(); ctx.roundRect(-4.5, -2, 9, 18, 4); ctx.fill();
        ctx.fillStyle = '#e0463d';
        ctx.beginPath(); ctx.ellipse(0, -3, 15, 11, 0, Math.PI, 0, false); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff9ee';
        for (const [x, y, r] of [[-6, -7, 2.3], [2, -10, 2.5], [7, -6, 2], [-1, -5, 1.7]]) {
          ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
        }
        ctx.restore();
      }
      break;
    }
    case 'chanterelle': {
      for (const [ox, oy, sc] of [[-8, 4, 0.9], [7, 2, 1.05]]) {
        ctx.save(); ctx.translate(ox, oy); ctx.scale(sc, sc);
        ctx.fillStyle = '#f0a629';
        ctx.beginPath(); ctx.moveTo(-4, 14); ctx.lineTo(-3, -2); ctx.quadraticCurveTo(-13, -7, -12, -12); ctx.quadraticCurveTo(0, -8, 12, -12); ctx.quadraticCurveTo(13, -7, 3, -2); ctx.lineTo(4, 14); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffd66b';
        ctx.beginPath(); ctx.ellipse(0, -11, 11, 3.5, 0, 0, 7); ctx.fill();
        ctx.restore();
      }
      break;
    }
    case 'clover': {
      ctx.rotate(sway);
      ctx.strokeStyle = '#2d8848'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(3, 4, 0, -4); ctx.stroke();
      ctx.fillStyle = '#47bd68';
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 8, -4 + Math.sin(a) * 8, 6.5, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#8ef09c';
      ctx.beginPath(); ctx.arc(0, -4, 2.6, 0, 7); ctx.fill();
      break;
    }
    case 'air-plant': {
      ctx.rotate(sway);
      for (let i = -3; i <= 3; i++) {
        ctx.strokeStyle = i % 2 ? '#8ad4b8' : '#5fb59a';
        ctx.lineWidth = 4.2; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, 10);
        ctx.quadraticCurveTo(i * 6, -4, i * 9, -14 + Math.abs(i) * 3);
        ctx.stroke();
      }
      ctx.fillStyle = '#f28bb2';
      ctx.beginPath(); ctx.arc(0, -4, 4, 0, 7); ctx.fill();
      break;
    }
    case 'rosette': {
      for (let ring = 0; ring < 2; ring++) {
        const n = ring === 0 ? 8 : 6, r = ring === 0 ? 12 : 6.5;
        ctx.fillStyle = ring === 0 ? '#54b08e' : '#80d6b2';
        for (let i = 0; i < n; i++) {
          const a = (i * Math.PI * 2) / n + ring * 0.4;
          ctx.save(); ctx.translate(0, 5); ctx.rotate(a);
          ctx.beginPath(); ctx.ellipse(r, 0, 8, 5.2, 0, 0, 7); ctx.fill();
          ctx.restore();
        }
      }
      ctx.fillStyle = '#f4a8be';
      ctx.beginPath(); ctx.arc(0, 5, 3.5, 0, 7); ctx.fill();
      break;
    }
    case 'jade': {
      ctx.strokeStyle = '#6e4c30'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -2); ctx.moveTo(0, 6); ctx.lineTo(-10, -4); ctx.moveTo(0, 4); ctx.lineTo(10, -6); ctx.stroke();
      ctx.fillStyle = '#47a86b';
      for (const [x, y, a] of [[-12, -8, -0.5], [-4, -12, -0.2], [6, -12, 0.2], [13, -8, 0.5], [0, -16, 0]]) {
        ctx.beginPath(); ctx.ellipse(x, y, 7.5, 4.8, a, 0, 7); ctx.fill();
      }
      break;
    }
    case 'violets': {
      ctx.fillStyle = '#388e50';
      for (const [x, y] of [[-11, 10], [11, 10], [0, 12]]) {
        ctx.beginPath(); ctx.ellipse(x, y, 9, 6, 0, 0, 7); ctx.fill();
      }
      for (const [fx, fy] of [[-8, -5], [6, -9], [11, 2]]) {
        ctx.strokeStyle = '#2d8044'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(fx, fy); ctx.stroke();
        ctx.fillStyle = '#8b68e8';
        for (let i = 0; i < 5; i++) {
          const a = (i * Math.PI * 2) / 5;
          ctx.beginPath(); ctx.arc(fx + Math.cos(a) * 4, fy + Math.sin(a) * 4, 3.4, 0, 7); ctx.fill();
        }
        ctx.fillStyle = '#ffd966';
        ctx.beginPath(); ctx.arc(fx, fy, 2.2, 0, 7); ctx.fill();
      }
      break;
    }
    case 'glow-lichen': {
      ctx.fillStyle = night ? '#82ffda' : '#6ed6b5';
      for (const [x, y, r] of [[-10, 6, 7], [0, 2, 9], [11, 7, 7], [-4, -6, 6], [6, -5, 5.5]]) {
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#eafffa';
      for (const [x, y] of [[-8, 4], [2, 0], [9, 5], [-2, -6]]) {
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill();
      }
      break;
    }
    case 'thyme': {
      ctx.strokeStyle = '#4f7a44'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-18, 12); ctx.quadraticCurveTo(0, 2, 18, 10); ctx.stroke();
      for (let i = -14; i <= 14; i += 7) {
        ctx.fillStyle = '#5cb568';
        ctx.beginPath(); ctx.arc(i, 6 + (i % 2) * 2, 4.2, 0, 7); ctx.fill();
        if (i % 14 === 0) {
          ctx.fillStyle = '#f29ad0';
          ctx.beginPath(); ctx.arc(i, 0, 3.2, 0, 7); ctx.fill();
        }
      }
      break;
    }
    case 'baby-tears': {
      for (let i = 0; i < 16; i++) {
        const x = Math.cos(i * 1.9) * (6 + (i % 3) * 6);
        const y = 6 + Math.sin(i * 1.5) * 8;
        ctx.fillStyle = i % 2 ? '#6cd470' : '#4ab058';
        ctx.beginPath(); ctx.arc(x, y, 4.4, 0, 7); ctx.fill();
      }
      break;
    }
    case 'mini-ivy': {
      ctx.strokeStyle = '#2d7a44'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-16, 14); ctx.bezierCurveTo(-6, -4, 6, 6, 16, -16); ctx.stroke();
      ctx.fillStyle = '#48b566';
      for (const [x, y, a] of [[-12, 8, -0.5], [-4, 1, 0.3], [5, -1, -0.4], [12, -9, 0.4], [16, -16, 0]]) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(a);
        ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(6, 2); ctx.lineTo(0, 6); ctx.lineTo(-6, 2); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      break;
    }
    case 'fittonia': {
      for (const [x, y, a] of [[-11, 2, -0.6], [11, 2, 0.6], [0, -8, 0], [-6, -5, -0.3], [6, -5, 0.3]]) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(a);
        ctx.fillStyle = '#2a7852';
        ctx.beginPath(); ctx.ellipse(0, 0, 9, 6, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = '#e8fff5'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.moveTo(-2, -4); ctx.lineTo(0, 0); ctx.lineTo(-2, 4); ctx.moveTo(2, -4); ctx.lineTo(4, 0); ctx.lineTo(2, 4); ctx.stroke();
        ctx.restore();
      }
      break;
    }
    case 'polka-plant': {
      for (const [x, y, a] of [[-10, 4, -0.5], [10, 4, 0.5], [0, -7, 0]]) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(a);
        ctx.fillStyle = '#2e7d4f';
        ctx.beginPath(); ctx.ellipse(0, 0, 9, 6.5, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#ff8eb8';
        for (const [dx, dy] of [[-3, -2], [3, -1], [0, 2], [-4, 2]]) {
          ctx.beginPath(); ctx.arc(dx, dy, 1.8, 0, 7); ctx.fill();
        }
        ctx.restore();
      }
      break;
    }
    case 'bunny-cactus': {
      ctx.fillStyle = '#50a862';
      ctx.beginPath(); ctx.ellipse(0, 6, 10, 13, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-10, -9, 5.5, 9, -0.3, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(10, -9, 5.5, 9, 0.3, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffd966';
      for (const [x, y] of [[-4, 2], [4, 6], [0, 11], [-10, -10], [10, -9]]) {
        ctx.beginPath(); ctx.arc(x, y, 1.3, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#ff7fa8';
      ctx.beginPath(); ctx.arc(9, -17, 3.6, 0, 7); ctx.fill();
      break;
    }
    case 'bluebell': {
      ctx.rotate(sway);
      ctx.strokeStyle = '#3c9958'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-4, 18); ctx.quadraticCurveTo(-4, -8, 10, -14); ctx.stroke();
      ctx.fillStyle = '#5eb6f2';
      for (const [x, y] of [[0, -6], [6, -10], [12, -12]]) {
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 8); ctx.lineTo(x + 4, y + 8); ctx.closePath(); ctx.fill();
      }
      break;
    }
    case 'dandelion': {
      ctx.rotate(sway);
      ctx.strokeStyle = '#5ca354'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -6); ctx.stroke();
      ctx.fillStyle = 'rgba(255, 252, 240, 0.85)';
      ctx.beginPath(); ctx.arc(0, -10, 12, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff';
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 10, -10 + Math.sin(a) * 10, 3, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#8b6e42';
      ctx.beginPath(); ctx.arc(0, -10, 3, 0, 7); ctx.fill();
      break;
    }
    case 'moss-cup': {
      ctx.fillStyle = '#73c978';
      for (const [x, h] of [[-9, 14], [0, 20], [9, 15]]) {
        ctx.fillRect(x - 1.8, 16 - h, 3.6, h);
        ctx.beginPath(); ctx.moveTo(x - 6, 16 - h - 5); ctx.lineTo(x + 6, 16 - h - 5); ctx.lineTo(x + 2, 16 - h + 1); ctx.lineTo(x - 2, 16 - h + 1); ctx.closePath(); ctx.fill();
      }
      break;
    }
    case 'sundew': {
      for (let i = 0; i < 7; i++) {
        const a = -Math.PI + (i / 6) * Math.PI;
        const ex = Math.cos(a) * 18, ey = 12 + Math.sin(a) * 18;
        ctx.strokeStyle = '#c85a6a'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.fillStyle = '#ff7fa0';
        ctx.beginPath(); ctx.arc(ex, ey, 3.8, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(ex - 1, ey - 1, 1.4, 0, 7); ctx.fill();
      }
      break;
    }
    case 'pine-sapling': {
      ctx.fillStyle = '#7a4d2c';
      ctx.fillRect(-3.5, 4, 7, 14);
      ctx.fillStyle = '#256e48';
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(-14, -4); ctx.lineTo(14, -4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#338c5a';
      ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(-17, 7); ctx.lineTo(17, 7); ctx.closePath(); ctx.fill();
      break;
    }
    case 'star-fern': {
      ctx.rotate(sway);
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI * 2) / 6;
        ctx.strokeStyle = night ? '#9af7ff' : '#48b8b0';
        ctx.lineWidth = 3.2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(Math.cos(a) * 18, 2 + Math.sin(a) * 18); ctx.stroke();
      }
      ctx.fillStyle = '#fff9c4';
      ctx.beginPath(); ctx.arc(0, 2, 4.2, 0, 7); ctx.fill();
      break;
    }

    // === PROPS ===
    case 'bridge': {
      ctx.fillStyle = '#a8a29c';
      ctx.beginPath();
      ctx.moveTo(-24, 14); ctx.quadraticCurveTo(0, -10, 24, 14);
      ctx.lineTo(18, 14); ctx.quadraticCurveTo(0, 1, -18, 14); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#78726c'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = '#cfc8c0'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-22, 6); ctx.quadraticCurveTo(0, -12, 22, 6); ctx.stroke();
      break;
    }
    case 'fairy-door': {
      ctx.fillStyle = '#8b522c';
      ctx.beginPath(); ctx.moveTo(-14, 16); ctx.lineTo(-14, -4); ctx.arc(0, -4, 14, Math.PI, 0, false); ctx.lineTo(14, 16); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#5c3218'; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.fillStyle = night ? '#ffe480' : '#a8d8f0';
      ctx.beginPath(); ctx.arc(0, -5, 4.5, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffd24c';
      ctx.beginPath(); ctx.arc(8, 5, 2.2, 0, 7); ctx.fill();
      break;
    }
    case 'pebble-path': {
      const cols = ['#cfc8be', '#a6a098', '#dfd8ce', '#948e88'];
      for (const [x, y, rx, ry, i] of [[-14, 10, 7, 4.5, 0], [-2, 6, 8, 5, 1], [11, 9, 7, 4.5, 2], [4, 14, 6, 3.8, 3], [-10, 15, 5.5, 3.5, 2]]) {
        ctx.fillStyle = cols[i];
        ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill();
      }
      break;
    }
    case 'lantern': {
      ctx.strokeStyle = '#47423e'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -14); ctx.quadraticCurveTo(0, -20, 8, -16); ctx.stroke();
      ctx.fillStyle = '#47423e';
      ctx.fillRect(4, -13, 8, 3);
      ctx.fillStyle = night ? '#fff4a8' : '#ffd870';
      ctx.beginPath(); ctx.roundRect(4, -10, 8, 10, 2); ctx.fill();
      ctx.fillStyle = '#47423e';
      ctx.fillRect(3, 0, 10, 3);
      break;
    }
    case 'crystals': {
      const drawShard = (x, y, w, h, rot, col) => {
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.moveTo(0, -h); ctx.lineTo(w, -h * 0.65); ctx.lineTo(w * 0.8, 0); ctx.lineTo(-w * 0.8, 0); ctx.lineTo(-w, -h * 0.65); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffffff55';
        ctx.beginPath(); ctx.moveTo(0, -h); ctx.lineTo(w, -h * 0.65); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
        ctx.restore();
      };
      drawShard(-8, 14, 5.5, 20, -0.35, '#9d7cf0');
      drawShard(8, 14, 5.5, 18, 0.32, '#7da8f5');
      drawShard(0, 15, 6.5, 28, 0.04, '#c29eff');
      break;
    }
    case 'driftwood': {
      ctx.fillStyle = '#8a6242';
      ctx.beginPath(); ctx.roundRect(-22, 4, 44, 12, 6); ctx.fill();
      ctx.fillStyle = '#6c492e';
      ctx.beginPath(); ctx.arc(19, 10, 5.5, 0, 7); ctx.fill();
      ctx.fillStyle = '#5ab85c';
      ctx.beginPath(); ctx.ellipse(-6, 4, 11, 5, 0, Math.PI, 0, false); ctx.fill();
      break;
    }
    case 'bench': {
      ctx.fillStyle = '#a66b3a';
      ctx.fillRect(-18, -4, 36, 6);
      ctx.fillRect(-20, 4, 40, 5);
      ctx.fillStyle = '#6e4220';
      ctx.fillRect(-15, -4, 4, 20);
      ctx.fillRect(11, -4, 4, 20);
      break;
    }
    case 'well': {
      ctx.fillStyle = '#9e9890';
      ctx.beginPath(); ctx.roundRect(-14, 2, 28, 14, 4); ctx.fill();
      ctx.fillStyle = '#6e4422';
      ctx.fillRect(-11, -12, 3, 15); ctx.fillRect(8, -12, 3, 15);
      ctx.fillStyle = '#c85a46';
      ctx.beginPath(); ctx.moveTo(-18, -10); ctx.lineTo(0, -22); ctx.lineTo(18, -10); ctx.closePath(); ctx.fill();
      break;
    }
    case 'stepping': {
      for (const [x, y, r] of [[-12, 12, 6.5], [1, 7, 6], [13, 13, 5.5]]) {
        ctx.fillStyle = '#c4beb6';
        ctx.beginPath(); ctx.ellipse(x, y, r * 1.2, r * 0.75, 0, 0, 7); ctx.fill();
      }
      break;
    }
    case 'acorn-cup': {
      ctx.fillStyle = '#9e6234';
      ctx.beginPath(); ctx.arc(0, 4, 12, 0, Math.PI, false); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6e401e';
      ctx.beginPath(); ctx.ellipse(0, 4, 12, 3.5, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = '#9e6234'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(12, 8, 4.5, -1.2, 1.2); ctx.stroke();
      break;
    }
    case 'signpost': {
      ctx.fillStyle = '#784a26';
      ctx.fillRect(-2.5, -14, 5, 32);
      ctx.fillStyle = '#d9a466';
      ctx.beginPath(); ctx.moveTo(-14, -12); ctx.lineTo(10, -12); ctx.lineTo(16, -7); ctx.lineTo(10, -2); ctx.lineTo(-14, -2); ctx.closePath(); ctx.fill();
      break;
    }
    case 'quartz': {
      ctx.fillStyle = '#f5a8c4';
      ctx.beginPath(); ctx.moveTo(-14, 14); ctx.lineTo(-10, -4); ctx.lineTo(2, -12); ctx.lineTo(14, -1); ctx.lineTo(15, 14); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd6e688';
      ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(2, -12); ctx.lineTo(4, 14); ctx.lineTo(-14, 14); ctx.closePath(); ctx.fill();
      break;
    }

    // === CRITTERS ===
    case 'ladybug': {
      ctx.fillStyle = '#e03e38';
      ctx.beginPath(); ctx.ellipse(0, 5, 13, 10, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#241e22';
      ctx.beginPath(); ctx.arc(-11, 5, 5.5, 0, 7); ctx.fill();
      ctx.strokeStyle = '#241e22'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-6, 5); ctx.lineTo(12, 5); ctx.stroke();
      for (const [x, y] of [[-1, 0], [5, 1], [1, 9], [7, 8]]) {
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill();
      }
      break;
    }
    case 'snail': {
      ctx.fillStyle = '#e8c496';
      ctx.beginPath(); ctx.ellipse(2, 11, 18, 6.5, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = '#c89e6e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(15, 7); ctx.lineTo(19, -2); ctx.moveTo(12, 7); ctx.lineTo(14, -2); ctx.stroke();
      ctx.fillStyle = '#2a2018';
      ctx.beginPath(); ctx.arc(19, -2, 1.8, 0, 7); ctx.arc(14, -2, 1.8, 0, 7); ctx.fill();
      ctx.fillStyle = '#c87246';
      ctx.beginPath(); ctx.arc(-3, 2, 11, 0, 7); ctx.fill();
      ctx.strokeStyle = '#fff0d0'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-3, 2, 6, 0, 5); ctx.stroke();
      break;
    }
    case 'frog': {
      const hop = calm ? 0 : Math.abs(Math.sin(t * 2)) * 2.5;
      ctx.translate(0, -hop);
      ctx.fillStyle = '#52b862';
      ctx.beginPath(); ctx.ellipse(0, 7, 15, 11, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#b4f09c';
      ctx.beginPath(); ctx.ellipse(0, 10, 9, 6, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#52b862';
      ctx.beginPath(); ctx.arc(-7, -4, 5.2, 0, 7); ctx.arc(7, -4, 5.2, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-7, -4, 3, 0, 7); ctx.arc(7, -4, 3, 0, 7); ctx.fill();
      ctx.fillStyle = '#1b2618';
      ctx.beginPath(); ctx.arc(-7, -4, 1.6, 0, 7); ctx.arc(7, -4, 1.6, 0, 7); ctx.fill();
      break;
    }
    case 'pillbug': {
      ctx.fillStyle = '#7b8794';
      ctx.beginPath(); ctx.ellipse(0, 8, 15, 9, 0, Math.PI, 0, false); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#515b66'; ctx.lineWidth = 2;
      for (const x of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 8); ctx.stroke(); }
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(10, 5, 1.6, 0, 7); ctx.fill();
      break;
    }
    case 'gecko': {
      ctx.strokeStyle = '#6ec47a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-18, 12); ctx.quadraticCurveTo(-4, 10, 6, 4); ctx.lineTo(14, 0); ctx.stroke();
      ctx.fillStyle = '#6ec47a';
      ctx.beginPath(); ctx.ellipse(14, -1, 7, 5, -0.3, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffd24c';
      for (const [x, y] of [[-4, 9], [2, 6], [8, 3]]) { ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#1f2618';
      ctx.beginPath(); ctx.arc(16, -2, 1.6, 0, 7); ctx.fill();
      break;
    }
    case 'turtle': {
      ctx.fillStyle = '#60b56a';
      ctx.beginPath(); ctx.arc(16, 6, 5.5, 0, 7); ctx.fill();
      ctx.fillRect(-10, 10, 5, 6); ctx.fillRect(6, 10, 5, 6);
      ctx.fillStyle = '#387d4c';
      ctx.beginPath(); ctx.ellipse(0, 10, 14, 11, 0, Math.PI, 0, false); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#242b1f';
      ctx.beginPath(); ctx.arc(18, 5, 1.4, 0, 7); ctx.fill();
      break;
    }
    case 'beetle': {
      ctx.fillStyle = '#29a87a';
      ctx.beginPath(); ctx.ellipse(0, 6, 13, 9, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#7bf0c4';
      ctx.beginPath(); ctx.ellipse(-3, 3, 6, 3, -0.3, 0, 7); ctx.fill();
      ctx.fillStyle = '#17543e';
      ctx.beginPath(); ctx.arc(11, 6, 4.5, 0, 7); ctx.fill();
      break;
    }
    case 'fireflies': {
      const f1x = -8 + (calm ? 0 : Math.sin(t * 2.4) * 5);
      const f1y = -6 + (calm ? 0 : Math.cos(t * 3.1) * 4);
      const f2x = 10 + (calm ? 0 : Math.cos(t * 2.1) * 5);
      const f2y = 2 + (calm ? 0 : Math.sin(t * 2.7) * 4);
      for (const [x, y] of [[f1x, f1y], [f2x, f2y]]) {
        ctx.fillStyle = 'rgba(255, 240, 120, 0.45)';
        ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff59c';
        ctx.beginPath(); ctx.arc(x, y, 4.2, 0, 7); ctx.fill();
      }
      break;
    }
    case 'bee': {
      ctx.fillStyle = '#ffffffbb';
      ctx.beginPath(); ctx.ellipse(-3, -6, 6, 4, -0.4, 0, 7); ctx.ellipse(4, -6, 6, 4, 0.4, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffd23f';
      ctx.beginPath(); ctx.ellipse(0, 2, 11, 8, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#2a2018';
      ctx.fillRect(-4, -5, 3, 14); ctx.fillRect(2, -5, 3, 14);
      ctx.beginPath(); ctx.arc(-7, 1, 1.5, 0, 7); ctx.fill();
      break;
    }
    case 'inchworm': {
      ctx.strokeStyle = '#7fd668'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-15, 11); ctx.quadraticCurveTo(-2, -6, 12, 11); ctx.stroke();
      ctx.fillStyle = '#22331c';
      ctx.beginPath(); ctx.arc(13, 9, 1.6, 0, 7); ctx.fill();
      break;
    }
    case 'butterfly': {
      const flap = calm ? 1 : 0.65 + 0.35 * Math.abs(Math.sin(t * 6));
      ctx.save(); ctx.scale(flap, 1);
      ctx.fillStyle = '#5bb8f5';
      ctx.beginPath(); ctx.ellipse(-9, -4, 9, 7, -0.4, 0, 7); ctx.ellipse(9, -4, 9, 7, 0.4, 0, 7); ctx.fill();
      ctx.fillStyle = '#9ad8ff';
      ctx.beginPath(); ctx.ellipse(-7, 5, 6, 5, 0.3, 0, 7); ctx.ellipse(7, 5, 6, 5, -0.3, 0, 7); ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#2b3252';
      ctx.beginPath(); ctx.roundRect(-2, -8, 4, 16, 2); ctx.fill();
      break;
    }
    case 'hedgehog': {
      ctx.fillStyle = '#7a5234';
      ctx.beginPath(); ctx.ellipse(-2, 7, 15, 11, 0, Math.PI, 0, false); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e8c49a';
      ctx.beginPath(); ctx.moveTo(6, -1); ctx.lineTo(19, 7); ctx.lineTo(6, 10); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#241812';
      ctx.beginPath(); ctx.arc(19, 7, 2.2, 0, 7); ctx.arc(12, 4, 1.7, 0, 7); ctx.fill();
      break;
    }
  }
  ctx.restore();
}
