// Origami Zoo Studio — 18 patterned washi papers, 14 step-by-step animals, eyes, accessories & dioramas

export const PAPERS = [
  { id: 'sakura', name: 'Sakura Pink', base: '#f7b2c4', back: '#fff5f7', pat: 'blossom', accent: '#e05780', accent2: '#ffe4ec' },
  { id: 'indigo-wave', name: 'Indigo Waves', base: '#2c4a8a', back: '#eef3ff', pat: 'waves', accent: '#7da6f0', accent2: '#dbe8ff' },
  { id: 'sunset-gold', name: 'Sunset Gold', base: '#f2a43b', back: '#fff7e0', pat: 'dots', accent: '#fff0a6', accent2: '#d96b27' },
  { id: 'mint-bamboo', name: 'Mint Bamboo', base: '#5dc29c', back: '#edfff7', pat: 'leaves', accent: '#2c8264', accent2: '#b8f5dc' },
  { id: 'crimson-star', name: 'Crimson Star', base: '#d94545', back: '#fff0ee', pat: 'stars', accent: '#ffd36b', accent2: '#992222' },
  { id: 'sky-cloud', name: 'Sky Clouds', base: '#6db9eb', back: '#f0faff', pat: 'clouds', accent: '#ffffff', accent2: '#3f88bf' },
  { id: 'lemon-gingham', name: 'Lemon Plaid', base: '#fae06b', back: '#fffdf0', pat: 'plaid', accent: '#e8b638', accent2: '#ffffff' },
  { id: 'lavender-dot', name: 'Lilac Polka', base: '#a68ae8', back: '#f7f2ff', pat: 'dots', accent: '#f3e8ff', accent2: '#6f4ec2' },
  { id: 'forest-plaid', name: 'Forest Plaid', base: '#3d8259', back: '#effaf2', pat: 'plaid', accent: '#235739', accent2: '#9fe0b4' },
  { id: 'tangerine-stripe', name: 'Tangerine', base: '#f27c38', back: '#fff3e8', pat: 'stripes', accent: '#ffd17a', accent2: '#c94c1a' },
  { id: 'ocean-scale', name: 'Ocean Scales', base: '#2a9cb5', back: '#ebfbff', pat: 'waves', accent: '#8ee7f5', accent2: '#1a687a' },
  { id: 'berry-heart', name: 'Berry Hearts', base: '#db5c94', back: '#fff0f6', pat: 'hearts', accent: '#ffd4e6', accent2: '#9c2d5d' },
  { id: 'starry-night', name: 'Starry Night', base: '#222b59', back: '#eef1ff', pat: 'stars', accent: '#ffe175', accent2: '#5a6ec4' },
  { id: 'terracotta', name: 'Clay Sun', base: '#d66d4b', back: '#fff2ec', pat: 'triangles', accent: '#ffd08a', accent2: '#8c3b20' },
  { id: 'confetti', name: 'Confetti', base: '#f7f2e8', back: '#ffffff', pat: 'confetti', accent: '#f05d5e', accent2: '#3f9fdc' },
  { id: 'parchment', name: 'Cream Floral', base: '#f2e4c9', back: '#fffdf7', pat: 'blossom', accent: '#d97855', accent2: '#7aa874' },
  { id: 'teal-geo', name: 'Teal Mosaic', base: '#2a9d8f', back: '#edfffd', pat: 'triangles', accent: '#a8f0e6', accent2: '#1a665d' },
  { id: 'matcha-check', name: 'Matcha Check', base: '#8fbf56', back: '#f6ffeb', pat: 'checks', accent: '#689635', accent2: '#d5f2aa' },
];

export const PAPER_MAP = Object.fromEntries(PAPERS.map((p) => [p.id, p]));

const patternCache = new Map();
export function paperCanvas(paperId, size = 128) {
  const key = `${paperId}:${size}`;
  if (patternCache.has(key)) return patternCache.get(key);
  const p = PAPER_MAP[paperId] ?? PAPERS[0];
  const cv = document.createElement('canvas');
  cv.width = size; cv.height = size;
  const c = cv.getContext('2d');
  c.fillStyle = p.base;
  c.fillRect(0, 0, size, size);

  // Subtle washi fiber texture
  c.save();
  c.strokeStyle = '#ffffff22';
  c.lineWidth = 1;
  for (let i = 0; i < 24; i++) {
    const x = ((i * 37) % size), y = ((i * 53) % size);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y + ((i % 3) - 1) * 5); c.stroke();
  }
  c.restore();

  const step = size / 4;
  c.save();
  if (p.pat === 'dots') {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      c.fillStyle = (x + y) % 2 ? p.accent : p.accent2;
      c.beginPath();
      c.arc(x * step + step * .5, y * step + step * .5, step * .18, 0, Math.PI * 2);
      c.fill();
    }
  } else if (p.pat === 'stripes') {
    c.strokeStyle = p.accent; c.lineWidth = step * .28;
    for (let i = -size; i < size * 2; i += step * .85) {
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i + size, size); c.stroke();
    }
  } else if (p.pat === 'plaid') {
    c.fillStyle = p.accent + '66';
    for (let i = 0; i < 4; i += 2) {
      c.fillRect(i * step, 0, step * .55, size);
      c.fillRect(0, i * step, size, step * .55);
    }
    c.strokeStyle = p.accent2 + '99'; c.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      c.beginPath(); c.moveTo(i * step + 6, 0); c.lineTo(i * step + 6, size); c.stroke();
      c.beginPath(); c.moveTo(0, i * step + 6); c.lineTo(size, i * step + 6); c.stroke();
    }
  } else if (p.pat === 'checks') {
    c.fillStyle = p.accent + '88';
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      if ((x + y) % 2 === 0) c.fillRect(x * step, y * step, step, step);
    }
  } else if (p.pat === 'waves') {
    for (let row = 0; row <= 5; row++) {
      for (let col = -1; col <= 5; col++) {
        const cx = col * step + (row % 2 ? step * .5 : 0);
        const cy = row * (step * .55);
        for (let r = step * .48; r >= step * .16; r -= step * .14) {
          c.beginPath();
          c.arc(cx, cy, r, Math.PI, 0);
          c.strokeStyle = r > step * .3 ? p.accent : p.accent2;
          c.lineWidth = 2.2;
          c.stroke();
        }
      }
    }
  } else if (p.pat === 'blossom') {
    for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
      const cx = (x + (y % 2 ? .72 : .28)) * (size / 3);
      const cy = (y + .5) * (size / 3);
      c.fillStyle = p.accent2;
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        c.beginPath();
        c.ellipse(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6, 5.2, 3.6, a, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = p.accent;
      c.beginPath(); c.arc(cx, cy, 3.2, 0, Math.PI * 2); c.fill();
    }
  } else if (p.pat === 'stars') {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const cx = (x + .5) * step + (y % 2 ? 6 : -4);
      const cy = (y + .5) * step;
      const r = (x + y) % 2 ? 7 : 4.5;
      c.fillStyle = (x + y) % 2 ? p.accent : p.accent2;
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5 - Math.PI / 2;
        const rr = i % 2 ? r * .45 : r;
        c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      }
      c.closePath(); c.fill();
    }
  } else if (p.pat === 'leaves') {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const cx = (x + .5) * step, cy = (y + .5) * step;
      c.save(); c.translate(cx, cy); c.rotate((x + y) % 2 ? .5 : -.5);
      c.fillStyle = (x + y) % 2 ? p.accent : p.accent2;
      c.beginPath(); c.ellipse(0, 0, 10, 4.5, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }
  } else if (p.pat === 'clouds') {
    c.fillStyle = p.accent + 'cc';
    for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
      const cx = (x + (y % 2 ? .65 : .3)) * (size / 3), cy = (y + .5) * (size / 3);
      c.beginPath();
      c.arc(cx - 7, cy + 2, 6, 0, Math.PI * 2);
      c.arc(cx, cy - 2, 8, 0, Math.PI * 2);
      c.arc(cx + 8, cy + 2, 6, 0, Math.PI * 2);
      c.fill();
    }
  } else if (p.pat === 'hearts') {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const cx = (x + .5) * step, cy = (y + .5) * step;
      c.fillStyle = (x + y) % 2 ? p.accent : p.accent2;
      c.beginPath();
      c.moveTo(cx, cy + 6);
      c.bezierCurveTo(cx - 10, cy - 1, cx - 5, cy - 8, cx, cy - 2);
      c.bezierCurveTo(cx + 5, cy - 8, cx + 10, cy - 1, cx, cy + 6);
      c.fill();
    }
  } else if (p.pat === 'triangles') {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const x0 = x * step, y0 = y * step;
      c.fillStyle = (x + y) % 2 ? p.accent + '99' : p.accent2 + '88';
      c.beginPath(); c.moveTo(x0, y0 + step); c.lineTo(x0 + step * .5, y0); c.lineTo(x0 + step, y0 + step); c.closePath(); c.fill();
    }
  } else if (p.pat === 'confetti') {
    const cols = ['#f05d5e', '#f4a236', '#3f9fdc', '#2fb98a', '#9a6cf0', '#f28bb2'];
    for (let i = 0; i < 28; i++) {
      c.save();
      c.translate(((i * 43 + 11) % size), ((i * 61 + 7) % size));
      c.rotate(i * .7);
      c.fillStyle = cols[i % cols.length];
      c.fillRect(-5, -2.5, 10, 5);
      c.restore();
    }
  }
  c.restore();
  patternCache.set(key, cv);
  return cv;
}

// Helper: common early origami base folds (coordinates in -1..1 space centered at 0,0)
const SQUARE = [{ pts: [[-.82, -.82], [.82, -.82], [.82, .82], [-.82, .82]], side: 'front', shade: 0 }];
const TRI_DIAG = [
  { pts: [[-.82, .82], [.82, .82], [0, -.82]], side: 'front', shade: 0 },
  { pts: [[-.82, .82], [0, -.82], [-.25, .25]], side: 'front', shade: -0.06 },
];
const KITE = [
  { pts: [[0, -.88], [.55, -.05], [0, .86], [-.55, -.05]], side: 'front', shade: 0 },
  { pts: [[0, -.88], [.55, -.05], [0, -.05]], side: 'back', shade: 0.05 },
  { pts: [[0, -.88], [-.55, -.05], [0, -.05]], side: 'front', shade: -0.08 },
];
const DIAMOND = [
  { pts: [[0, -.88], [.62, 0], [0, .88], [-.62, 0]], side: 'front', shade: 0 },
  { pts: [[0, -.88], [.62, 0], [0, 0]], side: 'front', shade: -0.09 },
  { pts: [[0, .88], [-.62, 0], [0, 0]], side: 'back', shade: 0.04 },
];

// 14 Origami Animals with multi-step geometric folds + final art polygons + eye anchor + sound
export const ANIMALS = [
  {
    id: 'crane', name: 'Paper Crane', emoji: '🦢', sfx: 'bird', defaultPaper: 'sakura',
    eye: { x: -.63, y: -.42, r: .048 }, acc: { x: -.56, y: -.56, s: .7 },
    steps: [
      { label: 'Fold square diagonally into a triangle', crease: [-.82, .82, .82, -.82], arrow: [-.5, -.5, .25, .25], polys: SQUARE },
      { label: 'Fold corners inward to form a kite', crease: [0, -.82, 0, .82], arrow: [.55, .5, .05, .15], polys: TRI_DIAG },
      { label: 'Lift the diamond wings upward', crease: [-.55, -.05, .55, -.05], arrow: [0, .55, 0, -.3], polys: DIAMOND },
      { label: 'Fold neck & tail tips up diagonally', crease: [-.35, .1, -.55, -.45], arrow: [-.25, .2, -.6, -.45], polys: [
        { pts: [[-.28, .28], [.28, .28], [0, -.22]], side: 'front', shade: -.06 },
        { pts: [[0, -.22], [.78, -.48], [.28, .28]], side: 'front', shade: .06 },
        { pts: [[0, -.22], [-.75, -.42], [-.28, .28]], side: 'front', shade: -.03 },
        { pts: [[-.28, .28], [-.55, -.48], [-.1, .1]], side: 'back', shade: .02 },
      ]},
      { label: 'Tuck the beak & spread both wings!', crease: [-.62, -.48, -.78, -.35], arrow: [-.55, -.5, -.82, -.32], polys: [
        { pts: [[.2, .18], [.86, -.54], [.36, .12]], side: 'back', shade: -.08 },
        { pts: [[-.22, .22], [.34, .22], [.08, -.16]], side: 'front', shade: -.12 },
        { pts: [[.05, -.08], [.84, -.16], [.26, .28]], side: 'front', shade: .05 },
        { pts: [[-.05, -.08], [-.12, -.82], [.24, .06]], side: 'front', shade: .09 },
        { pts: [[-.22, .22], [-.58, -.46], [-.38, -.38], [-.06, .18]], side: 'front', shade: -.04 },
        { pts: [[-.58, -.46], [-.82, -.36], [-.52, -.34]], side: 'back', shade: .06 },
      ]},
    ],
  },
  {
    id: 'frog', name: 'Jumping Frog', emoji: '🐸', sfx: 'frog', defaultPaper: 'mint-bamboo',
    eye: { x: -.24, y: -.38, r: .055, pair: { x: .24, y: -.38 } }, acc: { x: 0, y: -.62, s: .75 },
    steps: [
      { label: 'Fold square in half to make a rectangle', crease: [-.82, 0, .82, 0], arrow: [0, -.55, 0, .45], polys: SQUARE },
      { label: 'Fold top corners into a pointed roof', crease: [0, -.82, .65, .1], arrow: [.62, -.55, 0, -.2], polys: [
        { pts: [[-.68, -.68], [.68, -.68], [.68, .68], [-.68, .68]], side: 'front', shade: 0 },
        { pts: [[-.68, 0], [.68, 0], [.68, .68], [-.68, .68]], side: 'front', shade: -.08 },
      ]},
      { label: 'Narrow the sides for slim frog body', crease: [-.42, -.2, -.42, .7], arrow: [-.65, .3, -.25, .3], polys: KITE },
      { label: 'Pleat-fold the back legs like a spring', crease: [-.55, .35, .55, .35], arrow: [0, .75, 0, .2], polys: [
        { pts: [[0, -.76], [.44, -.1], [.36, .66], [-.36, .66], [-.44, -.1]], side: 'front', shade: 0 },
        { pts: [[0, -.76], [.44, -.1], [0, .1]], side: 'front', shade: -.08 },
        { pts: [[-.36, .66], [.36, .66], [.54, .34], [-.54, .34]], side: 'back', shade: .05 },
      ]},
      { label: 'Splay front & hind legs — ready to hop!', crease: [-.6, .15, .6, .15], arrow: [0, .42, 0, .18], polys: [
        { pts: [[-.32, -.12], [-.76, -.36], [-.68, -.06], [-.28, .08]], side: 'back', shade: -.06 },
        { pts: [[.32, -.12], [.76, -.36], [.68, -.06], [.28, .08]], side: 'back', shade: -.06 },
        { pts: [[-.28, .34], [-.78, .58], [-.62, .76], [-.18, .52]], side: 'front', shade: -.1 },
        { pts: [[.28, .34], [.78, .58], [.62, .76], [.18, .52]], side: 'front', shade: -.1 },
        { pts: [[0, -.68], [.42, -.14], [.34, .48], [0, .6], [-.34, .48], [-.42, -.14]], side: 'front', shade: .03 },
        { pts: [[0, -.68], [.42, -.14], [0, -.02]], side: 'front', shade: -.07 },
        { pts: [[-.34, .48], [0, .6], [.34, .48], [0, .28]], side: 'back', shade: .04 },
      ]},
    ],
  },
  {
    id: 'fox', name: 'Clever Fox', emoji: '🦊', sfx: 'giggle', defaultPaper: 'tangerine-stripe',
    eye: { x: -.24, y: -.18, r: .052, pair: { x: .24, y: -.18 } }, acc: { x: 0, y: -.52, s: .75 },
    steps: [
      { label: 'Fold square diagonally into a big triangle', crease: [-.82, -.82, .82, .82], arrow: [.45, -.45, -.25, .25], polys: SQUARE },
      { label: 'Fold left & right corners up to make tall ears', crease: [-.35, .25, -.58, -.45], arrow: [-.65, .45, -.48, -.55], polys: TRI_DIAG },
      { label: 'Tuck the chin point inward to shape the snout', crease: [-.24, .42, .24, .42], arrow: [0, .68, 0, .35], polys: [
        { pts: [[-.56, -.74], [-.12, -.22], [-.56, .22]], side: 'front', shade: -.08 },
        { pts: [[.56, -.74], [.12, -.22], [.56, .22]], side: 'front', shade: -.08 },
        { pts: [[-.56, .22], [0, -.26], [.56, .22], [0, .74]], side: 'front', shade: .02 },
      ]},
      { label: 'Fold the fluffy tail tip out to the side!', crease: [.28, .35, .68, .12], arrow: [.35, .58, .76, .22], polys: [
        { pts: [[-.56, -.76], [-.14, -.28], [-.52, .12]], side: 'front', shade: -.06 },
        { pts: [[-.48, -.62], [-.24, -.3], [-.46, -.12]], side: 'back', shade: .04 },
        { pts: [[.56, -.76], [.14, -.28], [.52, .12]], side: 'front', shade: -.06 },
        { pts: [[.48, -.62], [.24, -.3], [.46, -.12]], side: 'back', shade: .04 },
        { pts: [[-.52, .12], [0, -.32], [.52, .12], [0, .62]], side: 'front', shade: .03 },
        { pts: [[-.52, .12], [0, .62], [-.18, .28]], side: 'back', shade: .05 },
        { pts: [[.52, .12], [0, .62], [.18, .28]], side: 'back', shade: .05 },
        { pts: [[.2, .48], [.82, .28], [.68, .66], [.1, .68]], side: 'front', shade: -.05 },
        { pts: [[.62, .35], [.82, .28], [.68, .66]], side: 'back', shade: .08 },
        { pts: [[-.07, .48], [.07, .48], [0, .6]], side: 'dark', shade: 0 },
      ]},
    ],
  },
  {
    id: 'whale', name: 'Splash Whale', emoji: '🐳', sfx: 'splash', defaultPaper: 'indigo-wave',
    eye: { x: -.42, y: .04, r: .052 }, acc: { x: -.28, y: -.38, s: .75 },
    steps: [
      { label: 'Fold square diagonally into a kite crease', crease: [-.82, -.82, .82, .82], arrow: [-.5, .5, .15, -.15], polys: SQUARE },
      { label: 'Fold upper and lower edges to center line', crease: [-.7, 0, .7, 0], arrow: [0, -.55, 0, -.05], polys: KITE },
      { label: 'Tuck the round nose back neatly', crease: [-.56, -.32, -.56, .32], arrow: [-.78, 0, -.46, 0], polys: [
        { pts: [[-.82, 0], [.1, -.46], [.82, 0], [.1, .46]], side: 'front', shade: 0 },
        { pts: [[-.82, 0], [.1, .46], [.1, .16]], side: 'back', shade: .06 },
      ]},
      { label: 'Flip the tail fin upward for a big splash!', crease: [.48, -.2, .58, .3], arrow: [.78, .12, .72, -.52], polys: [
        { pts: [[-.72, -.16], [-.44, -.4], [.22, -.32], [.52, .08], [.22, .38], [-.56, .34], [-.74, .12]], side: 'front', shade: .02 },
        { pts: [[-.72, .12], [-.56, .34], [.22, .38], [.44, .16], [-.25, .18]], side: 'back', shade: .06 },
        { pts: [[.44, .12], [.76, -.44], [.86, -.28], [.58, .18]], side: 'front', shade: -.08 },
        { pts: [[.68, -.32], [.88, -.46], [.82, -.16]], side: 'front', shade: .05 },
        { pts: [[-.08, .22], [.18, .48], [-.18, .42]], side: 'front', shade: -.12 },
      ]},
    ],
  },
  {
    id: 'butterfly', name: 'Butterfly', emoji: '🦋', sfx: 'twinkle', defaultPaper: 'lavender-dot',
    eye: { x: 0, y: -.34, r: .04 }, acc: { x: 0, y: -.52, s: .7 },
    steps: [
      { label: 'Fold square into a crisp triangle', crease: [-.82, .82, .82, -.82], arrow: [-.45, -.45, .25, .25], polys: SQUARE },
      { label: 'Collapse into a double waterbomb triangle', crease: [0, -.75, 0, .75], arrow: [.55, .4, .1, .2], polys: TRI_DIAG },
      { label: 'Fold both bottom wing tips up to the center peak', crease: [-.45, .1, .45, .1], arrow: [.48, .52, .12, -.45], polys: DIAMOND },
      { label: 'Fold back peak over to lock the wings!', crease: [-.3, -.18, .3, -.18], arrow: [0, -.68, 0, .05], polys: [
        { pts: [[0, -.12], [-.78, -.64], [-.82, -.02], [-.14, .16]], side: 'front', shade: .05 },
        { pts: [[0, -.12], [.78, -.64], [.82, -.02], [.14, .16]], side: 'front', shade: .05 },
        { pts: [[-.12, .12], [-.66, .22], [-.5, .66], [-.06, .38]], side: 'front', shade: -.07 },
        { pts: [[.12, .12], [.66, .22], [.5, .66], [.06, .38]], side: 'front', shade: -.07 },
        { pts: [[-.08, -.38], [.08, -.38], [.06, .42], [-.06, .42]], side: 'back', shade: -.1 },
        { pts: [[-.52, -.42], [-.28, -.28], [-.52, -.12]], side: 'back', shade: .08 },
        { pts: [[.52, -.42], [.28, -.28], [.52, -.12]], side: 'back', shade: .08 },
      ]},
    ],
  },
  {
    id: 'penguin', name: 'Chilly Penguin', emoji: '🐧', sfx: 'slide-ice', defaultPaper: 'starry-night',
    eye: { x: -.12, y: -.42, r: .048 }, acc: { x: 0, y: -.74, s: .72 },
    steps: [
      { label: 'Turn square on point like a diamond', crease: [-.8, 0, .8, 0], arrow: [0, .55, 0, -.2], polys: SQUARE },
      { label: 'Fold left & right flaps inward to show snowy tummy', crease: [-.35, -.6, -.35, .6], arrow: [-.65, 0, -.25, 0], polys: DIAMOND },
      { label: 'Fold top corner forward for the beak', crease: [-.22, -.42, .22, -.42], arrow: [0, -.76, -.12, -.38], polys: [
        { pts: [[0, -.78], [.48, .12], [.34, .68], [-.34, .68], [-.48, .12]], side: 'front', shade: 0 },
        { pts: [[0, -.44], [.28, .2], [0, .66], [-.28, .2]], side: 'back', shade: .06 },
      ]},
      { label: 'Pop out the flippers & little webbed feet!', crease: [-.4, .2, .4, .2], arrow: [.42, .25, .68, .35], polys: [
        { pts: [[-.32, -.16], [-.66, .28], [-.44, .34], [-.24, .18]], side: 'front', shade: -.12 },
        { pts: [[.32, -.16], [.66, .28], [.44, .34], [.24, .18]], side: 'front', shade: -.12 },
        { pts: [[0, -.72], [.34, -.32], [.38, .48], [.2, .68], [-.2, .68], [-.38, .48], [-.34, -.32]], side: 'front', shade: .02 },
        { pts: [[0, -.34], [.24, .14], [.18, .62], [-.18, .62], [-.24, .14]], side: 'back', shade: .08 },
        { pts: [[-.14, -.46], [-.44, -.36], [-.12, -.32]], side: 'accent', shade: 0 },
        { pts: [[-.28, .68], [-.06, .68], [-.22, .78]], side: 'accent', shade: 0 },
        { pts: [[.06, .68], [.28, .68], [.22, .78]], side: 'accent', shade: 0 },
      ]},
    ],
  },
  {
    id: 'elephant', name: 'Gentle Elephant', emoji: '🐘', sfx: 'elephant', defaultPaper: 'sky-cloud',
    eye: { x: -.22, y: -.22, r: .048, pair: { x: .22, y: -.22 } }, acc: { x: 0, y: -.62, s: .8 },
    steps: [
      { label: 'Fold square into a kite shape', crease: [0, -.82, 0, .82], arrow: [-.55, -.2, -.08, -.2], polys: SQUARE },
      { label: 'Fold wide flapping ears outward', crease: [-.32, -.48, -.32, .28], arrow: [-.15, -.1, -.68, -.1], polys: KITE },
      { label: 'Pleat-fold the long trunk upward with a curl', crease: [-.22, .32, .22, .32], arrow: [0, .74, .22, .42], polys: [
        { pts: [[-.32, -.52], [-.82, -.22], [-.74, .28], [-.3, .22]], side: 'front', shade: -.08 },
        { pts: [[.32, -.52], [.82, -.22], [.74, .28], [.3, .22]], side: 'front', shade: -.08 },
        { pts: [[0, -.64], [.36, -.44], [.34, .22], [0, .76], [-.34, .22], [-.36, -.44]], side: 'front', shade: .04 },
      ]},
      { label: 'Curl the trunk tip — trumpet hello!', crease: [-.14, .48, .28, .48], arrow: [0, .72, .36, .34], polys: [
        { pts: [[-.32, -.5], [-.84, -.24], [-.76, .32], [-.28, .22]], side: 'front', shade: -.09 },
        { pts: [[.32, -.5], [.84, -.24], [.76, .32], [.28, .22]], side: 'front', shade: -.09 },
        { pts: [[-.34, -.46], [-.7, -.2], [-.62, .2], [-.32, .12]], side: 'back', shade: .05 },
        { pts: [[.34, -.46], [.7, -.2], [.62, .2], [.32, .12]], side: 'back', shade: .05 },
        { pts: [[-.34, -.52], [0, -.64], [.34, -.52], [.36, .14], [.14, .34], [-.14, .34], [-.36, .14]], side: 'front', shade: .04 },
        { pts: [[-.14, .24], [.14, .24], [.12, .68], [-.08, .66]], side: 'front', shade: -.04 },
        { pts: [[-.08, .66], [.12, .68], [.34, .48], [.22, .38], [.04, .54]], side: 'front', shade: .07 },
      ]},
    ],
  },
  {
    id: 'rabbit', name: 'Floppy Rabbit', emoji: '🐰', sfx: 'bunny', defaultPaper: 'parchment',
    eye: { x: -.2, y: .04, r: .048, pair: { x: .2, y: .04 } }, acc: { x: 0, y: -.28, s: .72 },
    steps: [
      { label: 'Fold square into a triangle', crease: [-.82, .82, .82, -.82], arrow: [-.5, -.5, .2, .2], polys: SQUARE },
      { label: 'Roll bottom edge up to make a neat band', crease: [-.75, .52, .75, .52], arrow: [0, .78, 0, .42], polys: TRI_DIAG },
      { label: 'Fold both side tips straight up into tall bunny ears!', crease: [-.22, .45, -.22, -.55], arrow: [-.62, .42, -.26, -.65], polys: [
        { pts: [[-.76, .52], [.76, .52], [0, -.36]], side: 'front', shade: 0 },
        { pts: [[-.76, .52], [.76, .52], [.64, .34], [-.64, .34]], side: 'back', shade: .06 },
      ]},
      { label: 'Tuck the chin & perk up those ears!', crease: [-.22, .56, .22, .56], arrow: [0, .74, 0, .48], polys: [
        { pts: [[-.28, -.1], [-.44, -.84], [-.16, -.78], [-.06, -.12]], side: 'front', shade: -.06 },
        { pts: [[.28, -.1], [.44, -.84], [.16, -.78], [.06, -.12]], side: 'front', shade: -.06 },
        { pts: [[-.24, -.22], [-.34, -.72], [-.2, -.68], [-.12, -.22]], side: 'back', shade: .06 },
        { pts: [[.24, -.22], [.34, -.72], [.2, -.68], [.12, -.22]], side: 'back', shade: .06 },
        { pts: [[-.44, .18], [-.32, -.16], [.32, -.16], [.44, .18], [.22, .54], [-.22, .54]], side: 'front', shade: .04 },
        { pts: [[-.08, .22], [.08, .22], [0, .32]], side: 'accent', shade: 0 },
      ]},
    ],
  },
  {
    id: 'swan', name: 'Graceful Swan', emoji: '🦢', sfx: 'water-flush', defaultPaper: 'confetti',
    eye: { x: -.48, y: -.46, r: .044 }, acc: { x: -.38, y: -.66, s: .66 },
    steps: [
      { label: 'Fold square diagonally and unfold', crease: [-.82, -.82, .82, .82], arrow: [-.45, .45, .25, -.25], polys: SQUARE },
      { label: 'Fold both edges into a slender kite', crease: [0, -.82, 0, .82], arrow: [.55, -.1, .08, -.1], polys: KITE },
      { label: 'Fold the slim point upward for the graceful neck', crease: [-.25, .22, .25, .22], arrow: [-.6, .4, -.44, -.5], polys: [
        { pts: [[-.78, .22], [.72, .22], [.28, -.28], [-.22, -.28]], side: 'front', shade: 0 },
        { pts: [[-.78, .22], [-.34, -.64], [-.18, .22]], side: 'back', shade: .05 },
      ]},
      { label: 'Bend the head forward & fan out tail feathers!', crease: [-.56, -.52, -.34, -.36], arrow: [-.42, -.66, -.66, -.44], polys: [
        { pts: [[-.32, .48], [.48, .48], [.82, -.18], [.34, -.04], [-.14, .12]], side: 'front', shade: .04 },
        { pts: [[.18, .46], [.76, .08], [.42, .48]], side: 'front', shade: -.08 },
        { pts: [[-.32, .48], [-.44, -.54], [-.24, -.42], [-.1, .36]], side: 'front', shade: .07 },
        { pts: [[-.44, -.54], [-.72, -.38], [-.42, -.34]], side: 'accent', shade: 0 },
        { pts: [[-.08, .12], [.54, -.26], [.32, .28]], side: 'back', shade: .05 },
      ]},
    ],
  },
  {
    id: 'turtle', name: 'Pocket Turtle', emoji: '🐢', sfx: 'bubbles', defaultPaper: 'forest-plaid',
    eye: { x: -.58, y: -.14, r: .044 }, acc: { x: 0, y: -.42, s: .78 },
    steps: [
      { label: 'Fold square into a neat hexagon base', crease: [-.82, 0, .82, 0], arrow: [0, -.58, 0, -.12], polys: SQUARE },
      { label: 'Fold four corners inward to round the shell', crease: [-.45, -.45, .45, -.45], arrow: [0, -.72, 0, -.36], polys: DIAMOND },
      { label: 'Pull out the head & four little flippers', crease: [-.48, -.2, -.48, .35], arrow: [-.3, .05, -.74, -.1], polys: [
        { pts: [[-.46, -.28], [0, -.5], [.46, -.28], [.48, .28], [0, .48], [-.48, .28]], side: 'front', shade: 0 },
        { pts: [[-.46, -.28], [-.72, -.06], [-.48, .12]], side: 'back', shade: .05 },
      ]},
      { label: 'Crease the dome shell pattern — slow & steady!', crease: [-.32, -.15, .32, -.15], arrow: [0, -.38, 0, .05], polys: [
        { pts: [[-.42, -.08], [-.78, -.24], [-.76, .02], [-.44, .14]], side: 'back', shade: -.02 },
        { pts: [[-.34, .32], [-.56, .62], [-.24, .56], [-.14, .34]], side: 'back', shade: -.08 },
        { pts: [[.18, .32], [.34, .62], [.58, .54], [.38, .28]], side: 'back', shade: -.08 },
        { pts: [[.44, .12], [.76, .24], [.5, .28]], side: 'back', shade: -.06 },
        { pts: [[-.46, .22], [-.38, -.26], [0, -.46], [.38, -.26], [.48, .22], [0, .34]], side: 'front', shade: .04 },
        { pts: [[-.22, -.22], [.22, -.22], [.28, .08], [0, .2], [-.28, .08]], side: 'front', shade: -.09 },
      ]},
    ],
  },
  {
    id: 'cat', name: 'Cozy Cat', emoji: '🐱', sfx: 'cat', defaultPaper: 'sunset-gold',
    eye: { x: -.24, y: -.02, r: .052, pair: { x: .24, y: -.02 } }, acc: { x: 0, y: -.44, s: .74 },
    steps: [
      { label: 'Fold square diagonally into a triangle', crease: [-.82, -.82, .82, .82], arrow: [.48, -.48, -.2, .2], polys: SQUARE },
      { label: 'Fold top tip down to form the flat forehead', crease: [-.4, -.35, .4, -.35], arrow: [0, -.76, 0, -.25], polys: TRI_DIAG },
      { label: 'Fold both side corners up for pointy kitty ears!', crease: [-.38, .24, -.54, -.44], arrow: [-.68, .35, -.48, -.58], polys: [
        { pts: [[-.72, .34], [-.36, -.36], [.36, -.36], [.72, .34], [0, .64]], side: 'front', shade: 0 },
        { pts: [[-.36, -.36], [.36, -.36], [0, -.04]], side: 'back', shade: .05 },
      ]},
      { label: 'Tuck the chin point & draw sweet whiskers!', crease: [-.22, .48, .22, .48], arrow: [0, .66, 0, .42], polys: [
        { pts: [[-.56, -.74], [-.18, -.32], [-.56, -.02]], side: 'front', shade: -.08 },
        { pts: [[.56, -.74], [.18, -.32], [.56, -.02]], side: 'front', shade: -.08 },
        { pts: [[-.48, -.6], [-.26, -.34], [-.48, -.14]], side: 'back', shade: .06 },
        { pts: [[.48, -.6], [.26, -.34], [.48, -.14]], side: 'back', shade: .06 },
        { pts: [[-.56, -.02], [-.24, -.34], [.24, -.34], [.56, -.02], [.42, .44], [0, .56], [-.42, .44]], side: 'front', shade: .04 },
        { pts: [[-.08, .18], [.08, .18], [0, .28]], side: 'accent', shade: 0 },
      ]},
    ],
  },
  {
    id: 'owl', name: 'Wise Owl', emoji: '🦉', sfx: 'owl', defaultPaper: 'terracotta',
    eye: { x: -.2, y: -.28, r: .062, pair: { x: .2, y: -.28 } }, acc: { x: 0, y: -.64, s: .74 },
    steps: [
      { label: 'Fold square into a kite base', crease: [0, -.82, 0, .82], arrow: [.58, -.15, .08, -.15], polys: SQUARE },
      { label: 'Fold top triangle down to form feathered brow', crease: [-.42, -.38, .42, -.38], arrow: [0, -.82, 0, -.25], polys: KITE },
      { label: 'Fold wings softly against the round belly', crease: [-.38, -.15, -.38, .55], arrow: [-.58, .22, -.28, .22], polys: [
        { pts: [[0, -.62], [.48, -.12], [.38, .66], [-.38, .66], [-.48, -.12]], side: 'front', shade: 0 },
        { pts: [[-.32, -.42], [.32, -.42], [0, -.06]], side: 'back', shade: .05 },
      ]},
      { label: 'Pinch ear tufts & perch on a branch!', crease: [-.4, -.52, .4, -.52], arrow: [-.28, -.48, -.46, -.68], polys: [
        { pts: [[-.44, -.64], [-.18, -.46], [-.42, -.28]], side: 'front', shade: -.1 },
        { pts: [[.44, -.64], [.18, -.46], [.42, -.28]], side: 'front', shade: -.1 },
        { pts: [[-.42, -.44], [.42, -.44], [.54, .18], [.32, .68], [-.32, .68], [-.54, .18]], side: 'front', shade: .02 },
        { pts: [[-.44, -.08], [-.58, .36], [-.34, .54], [-.24, .06]], side: 'front', shade: -.12 },
        { pts: [[.44, -.08], [.58, .36], [.34, .54], [.24, .06]], side: 'front', shade: -.12 },
        { pts: [[-.26, .04], [.26, .04], [.22, .58], [-.22, .58]], side: 'back', shade: .06 },
        { pts: [[-.09, -.16], [.09, -.16], [0, -.02]], side: 'accent', shade: 0 },
      ]},
    ],
  },
  {
    id: 'fish', name: 'Koi Fish', emoji: '🐠', sfx: 'bubble', defaultPaper: 'ocean-scale',
    eye: { x: -.42, y: -.08, r: .05 }, acc: { x: -.18, y: -.42, s: .72 },
    steps: [
      { label: 'Fold square into a triangle base', crease: [-.82, .82, .82, -.82], arrow: [-.45, -.45, .2, .2], polys: SQUARE },
      { label: 'Fold corners in to make a sleek diamond', crease: [-.6, 0, .6, 0], arrow: [0, .55, 0, .05], polys: DIAMOND },
      { label: 'Cross the right flaps over each other for the tail', crease: [.28, -.35, .28, .35], arrow: [.55, -.35, .68, .28], polys: [
        { pts: [[-.76, 0], [-.06, -.44], [.44, 0], [-.06, .44]], side: 'front', shade: 0 },
        { pts: [[.32, 0], [.78, -.42], [.62, 0], [.78, .42]], side: 'back', shade: .06 },
      ]},
      { label: 'Fan out the dorsal fin & shimmering tail!', crease: [-.2, -.34, .24, -.34], arrow: [-.05, -.25, .12, -.62], polys: [
        { pts: [[.24, -.06], [.84, -.52], [.64, 0], [.84, .52], [.24, .06]], side: 'front', shade: -.08 },
        { pts: [[-.18, -.34], [.14, -.64], [.24, -.24]], side: 'back', shade: .06 },
        { pts: [[-.14, .32], [.12, .58], [.2, .22]], side: 'back', shade: .06 },
        { pts: [[-.78, 0], [-.14, -.4], [.4, 0], [-.14, .4]], side: 'front', shade: .04 },
        { pts: [[-.78, 0], [-.24, -.26], [-.24, .26]], side: 'front', shade: -.06 },
      ]},
    ],
  },
  {
    id: 'dino', name: 'Bronto Dino', emoji: '🦕', sfx: 'boing', defaultPaper: 'matcha-check',
    eye: { x: -.56, y: -.58, r: .044 }, acc: { x: -.46, y: -.74, s: .66 },
    steps: [
      { label: 'Fold square diagonally into a crisp kite', crease: [-.82, -.82, .82, .82], arrow: [-.45, .45, .2, -.2], polys: SQUARE },
      { label: 'Fold edges to center for long neck & tail', crease: [-.7, .1, .7, .1], arrow: [0, -.52, 0, -.05], polys: KITE },
      { label: 'Reverse-fold the long neck straight up!', crease: [-.32, .28, -.16, -.32], arrow: [-.64, .18, -.48, -.58], polys: [
        { pts: [[-.32, .24], [.32, .24], [.78, .44], [.2, -.24], [-.24, -.16]], side: 'front', shade: 0 },
        { pts: [[-.32, .24], [-.52, -.62], [-.32, -.56], [-.14, .18]], side: 'front', shade: -.06 },
      ]},
      { label: 'Bend the friendly head & sturdy legs!', crease: [-.54, -.58, -.36, -.44], arrow: [-.46, -.68, -.74, -.5], polys: [
        { pts: [[-.26, .28], [-.34, .66], [-.14, .66], [-.08, .28]], side: 'front', shade: -.12 },
        { pts: [[.14, .28], [.12, .66], [.32, .66], [.32, .28]], side: 'front', shade: -.12 },
        { pts: [[-.3, .28], [-.14, -.18], [.26, -.12], [.44, .28], [.86, .46], [.34, .36], [-.28, .34]], side: 'front', shade: .04 },
        { pts: [[-.3, .28], [-.5, -.64], [-.3, -.56], [-.1, .16]], side: 'front', shade: .07 },
        { pts: [[-.5, -.64], [-.74, -.54], [-.66, -.42], [-.38, -.48]], side: 'back', shade: .05 },
        { pts: [[-.02, -.14], [.14, -.26], [.24, -.08]], side: 'accent', shade: 0 },
      ]},
    ],
  },
];

export const ANIMAL_MAP = Object.fromEntries(ANIMALS.map((a) => [a.id, a]));

export const EYE_STYLES = [
  { id: 'kawaii', name: 'Sparkly' },
  { id: 'googly', name: 'Googly' },
  { id: 'happy', name: 'Happy Arc' },
  { id: 'sleepy', name: 'Sleepy' },
  { id: 'star', name: 'Starry' },
  { id: 'none', name: 'No Eyes' },
];

export const ACCESSORIES = [
  { id: 'none', name: 'None' },
  { id: 'crown', name: 'Paper Crown' },
  { id: 'bow', name: 'Ribbon Bow' },
  { id: 'shades', name: 'Cool Shades' },
  { id: 'blush', name: 'Rosy Cheeks' },
  { id: 'flower', name: 'Sakura Pin' },
];

export const DIORAMAS = [
  { id: 'desk', name: 'Craft Mat', sky1: '#6e493d', sky2: '#422821', hill1: '#7d5646', hill2: '#59392c', accent: '#ffd369', kind: 'mat' },
  { id: 'bamboo', name: 'Bamboo Garden', sky1: '#bfe8d5', sky2: '#eaf7e4', hill1: '#76b87b', hill2: '#4a8c5b', accent: '#2f6e49', kind: 'bamboo' },
  { id: 'pond', name: 'Lily Pond', sky1: '#b8e0ff', sky2: '#e4f5ff', hill1: '#59a9c9', hill2: '#367ea1', accent: '#f78fb3', kind: 'pond' },
  { id: 'sakura', name: 'Cherry Hill', sky1: '#ffd6e5', sky2: '#fff2e8', hill1: '#f09bb8', hill2: '#89b879', accent: '#ff7aa8', kind: 'sakura' },
  { id: 'snow', name: 'Snowy Peaks', sky1: '#354f85', sky2: '#8eb6e6', hill1: '#dceeff', hill2: '#b6d5f2', accent: '#fff4a3', kind: 'snow' },
  { id: 'jungle', name: 'Paper Jungle', sky1: '#ffd285', sky2: '#ffeec2', hill1: '#6ba84f', hill2: '#3f7836', accent: '#f2784b', kind: 'jungle' },
];

export const DIORAMA_MAP = Object.fromEntries(DIORAMAS.map((d) => [d.id, d]));
