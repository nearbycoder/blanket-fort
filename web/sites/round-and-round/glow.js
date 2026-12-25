// The glowing brushes. A picture is a list of strokes: { b: brush, c: colours, w: width, n: copies, m: mirrored?, p: [x, y, x, y...] }
// Everything is measured from the middle, from -1000 to 1000, and drawn the same way every time, so it opens again exactly.
export const PALETTES = [
  ['Fireflies', ['#ffe25f', '#ff9d3a', '#ff5f7a', '#c65bff', '#5fb0ff', '#8dffb0']],
  ['Coral reef', ['#ff6f91', '#ffb36b', '#ffe98a', '#4ff0d0', '#3aa8ff', '#a77bff']],
  ['Northern lights', ['#7dffb2', '#3df0c8', '#38c6ff', '#6f8bff', '#b06bff', '#ff7ad9']],
  ['Berry jam', ['#ff4f8b', '#ff86b8', '#ffc2dc', '#c04bff', '#7d5bff', '#ffd36b']],
  ['Peacock', ['#19e0c0', '#1fa2ff', '#3557ff', '#a5ff5f', '#ffd23a', '#c77bff']],
  ['Bonfire', ['#fff1a8', '#ffc83a', '#ff8a2a', '#ff4a3a', '#d42a7a', '#7a4bff']],
  ['Starlight', ['#fff6c4', '#dbe8ff', '#9ec4ff', '#7a94ff', '#b88cff', '#ffe0f4']],
  ['Sunset Peach', ['#ffcf86', '#ffa06a', '#ff6e78', '#e65a9c', '#9c64e8', '#ffe9b8']],
  ['Ocean Deep', ['#9ef6ff', '#48d6f0', '#2498f0', '#3466f0', '#6a5cff', '#7effd4']],
  ['Meadow Spring', ['#b6ff6e', '#6ef08c', '#42d4a8', '#ffe45e', '#ff9ec8', '#8ad6ff']],
  ['Galaxy Neon', ['#ff38b8', '#b84aff', '#4c7cff', '#2cf0ff', '#68ff9e', '#ffe94a']],
  ['Cotton Candy', ['#ffb4dc', '#ffd8ee', '#b8e8ff', '#d8c4ff', '#fff0a8', '#9cf8e0']],
  ['Autumn Ember', ['#ffe066', '#ffa638', '#f26430', '#d83848', '#a84a8a', '#ffd29a']],
  ['Ice Crystal', ['#ffffff', '#d6f4ff', '#98dcff', '#6cb2ff', '#b8c4ff', '#a8ffe8']],
  ['Tropical Lime', ['#d8ff4a', '#74f564', '#26e0a8', '#34c4ff', '#ffb838', '#ff6288']],
  ['Velvet Plum', ['#ff8cd4', '#dc54b8', '#9c3ce8', '#684aff', '#ffbd68', '#7cd8ff']],
  ['Sunrise Gold', ['#fff8b8', '#ffe05a', '#ffb03a', '#ff7a4a', '#ff688c', '#ffbcda']],
  ['Mint Sorbet', ['#d8fff0', '#8cf8cc', '#52e4c4', '#72d0ff', '#ffbcd8', '#fff09c']],
];

export const BRUSHES = {
  glow: 'Glow', petals: 'Petals', beads: 'Beads', ribbon: 'Ribbon', stars: 'Stars', lace: 'Lace', rainbow: 'Rainbow', rub: 'Rubber',
  hearts: 'Hearts', diamonds: 'Diamonds', leaves: 'Leaves', confetti: 'Confetti', rings: 'Rings', spirals: 'Spirals',
  bubbles: 'Bubbles', crystals: 'Crystals', feathers: 'Feathers', flames: 'Flames', aurora: 'Aurora', dots: 'Dots',
  moons: 'Moons', vines: 'Vines', sparks: 'Sparks', braid: 'Braid',
};

const TAU = Math.PI * 2;
export const copies = (n, m) => { const out = [], k = m ? n / 2 : n; for (let i = 0; i < k; i++) { out.push(new DOMMatrix().rotate(i * 360 / k)); if (m) out.push(new DOMMatrix().rotate(i * 360 / k).scale(1, -1)); } return out; };
const all = (path, ms) => { const p = new Path2D(); for (const m of ms) p.addPath(path, m); return p; };
const line = (p, from = 0, to = p.length) => { const q = new Path2D(); q.moveTo(p[from], p[from + 1]); if (to - from <= 2) { q.lineTo(p[from] + .1, p[from + 1]); return q; } for (let i = from + 2; i < to - 2; i += 2) q.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2); q.lineTo(p[to - 2], p[to - 1]); return q; };

// Walks along a line in even steps, calling fn(x, y, angle, count)
function walk(p, gap, fn) { let left = 0, n = 0, a = 0; if (p.length < 4) return fn(p[0], p[1], Math.atan2(p[1], p[0]), 0); for (let i = 2; i < p.length; i += 2) { const dx = p[i] - p[i - 2], dy = p[i + 1] - p[i - 1], d = Math.hypot(dx, dy); if (!d) continue; a = Math.atan2(dy, dx); while (left <= d) { fn(p[i - 2] + dx * left / d, p[i - 1] + dy * left / d, a, n++); left += gap; } left -= d; } }
const blend = (c, a, b) => { const g = c.createRadialGradient(0, 0, 40, 0, 0, 1000); g.addColorStop(0, b); g.addColorStop(.42, a); g.addColorStop(.75, b); g.addColorStop(1, a); return g; };

const petal = (w) => { const p = new Path2D(); p.moveTo(-w * 1.5, 0); p.bezierCurveTo(-w * .6, -w * 1.05, w * .9, -w * .9, w * 1.7, 0); p.bezierCurveTo(w * .9, w * .9, -w * .6, w * 1.05, -w * 1.5, 0); return p; };
const star = (r) => { const p = new Path2D(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10, q = i % 2 ? r * .45 : r; p.lineTo(Math.sin(a) * q, -Math.cos(a) * q); } p.closePath(); return p; };
const heart = (r) => { const p = new Path2D(); p.moveTo(0, r * 1.1); p.bezierCurveTo(-r * 1.8, -r * .2, -r * .85, -r * 1.3, 0, -r * .4); p.bezierCurveTo(r * .85, -r * 1.3, r * 1.8, -r * .2, 0, r * 1.1); return p; };
const diamond = (r) => { const p = new Path2D(); p.moveTo(0, -r * 1.35); p.lineTo(r * .82, 0); p.lineTo(0, r * 1.35); p.lineTo(-r * .82, 0); p.closePath(); return p; };
const leafShape = (w) => { const p = new Path2D(); p.moveTo(-w * 1.5, 0); p.quadraticCurveTo(0, -w * 1.2, w * 1.6, 0); p.quadraticCurveTo(0, w * 1.2, -w * 1.5, 0); return p; };
const crystal = (r) => { const p = new Path2D(); for (let i = 0; i < 6; i++) { const a = i * TAU / 6, q = i % 2 ? r * .72 : r * 1.2; p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } p.closePath(); return p; };
const moonShape = (r) => { const p = new Path2D(); p.arc(0, 0, r * 1.1, .5, TAU - .5); p.arc(r * .45, 0, r * .88, TAU - .7, .7, true); p.closePath(); return p; };
const flameShape = (r) => { const p = new Path2D(); p.moveTo(0, -r * 1.55); p.bezierCurveTo(r * 1.05, -r * .2, r * .95, r * 1.1, 0, r * 1.1); p.bezierCurveTo(-r * .95, r * 1.1, -r * 1.05, -r * .2, 0, -r * 1.55); return p; };
const spiralShape = (r) => { const p = new Path2D(); for (let i = 0; i <= 18; i++) { const a = i * .58, q = i / 18 * r * 1.25; p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } return p; };
const sparkShape = (r) => { const p = new Path2D(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8, q = i % 2 ? r * .22 : r * 1.35; p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } p.closePath(); return p; };

export function paint(c, s) {
  const ms = copies(s.n, s.m), { p, w } = s, [a, b] = s.c, col = blend(c, a, b);
  c.save(); c.lineCap = c.lineJoin = 'round'; c.globalCompositeOperation = 'lighter';
  const pass = (path, list) => { for (const [k, al, st] of list) { c.lineWidth = w * k; c.globalAlpha = al; c.strokeStyle = st ?? col; c.stroke(path); } };

  if (s.b === 'rub') { c.globalCompositeOperation = 'destination-out'; c.lineWidth = w * 2.2; c.stroke(all(line(p), ms)); }
  else if (s.b === 'glow') pass(all(line(p), ms), [[4.2, .07], [2.5, .13], [1.4, .35], [.75, .9], [.26, .85, '#fff']]);
  else if (s.b === 'rainbow') { const n = Math.max(1, Math.ceil(p.length / 12)); for (let i = 0; i < n; i++) { const from = i * 12, q = all(line(p, from, Math.min(p.length, from + 16)), ms), h = `hsl(${(i * 17 + 330) % 360} 100% 62%)`; pass(q, [[2.6, .1, h], [1, .85, h], [.22, .6, '#fff']]); } }
  else if (s.b === 'aurora') {
    const q1 = new Path2D(), q2 = new Path2D(), base = line(p);
    walk(p, Math.max(12, w * .9), (x, y, an, i) => {
      const nx = -Math.sin(an), ny = Math.cos(an), len = w * (1.8 + Math.sin(i * .7) * .9);
      const t = i % 2 ? q1 : q2;
      t.moveTo(x - nx * len * .35, y - ny * len * .35);
      t.lineTo(x + nx * len, y + ny * len);
    });
    pass(all(q1, ms), [[1.3, .16, a], [.45, .42, a]]);
    pass(all(q2, ms), [[1.3, .16, b], [.45, .42, b]]);
    pass(all(base, ms), [[2.2, .12], [.55, .7, '#fff']]);
  }
  else if (s.b === 'ribbon') { const v = w * 1.15, q = new Path2D(), P = [...p]; if (P.length < 4) P.push(P[0] + 20, P[1] + 1); q.moveTo(P[0] + v, P[1] - v); for (let i = 2; i < P.length; i += 2) q.lineTo(P[i] + v, P[i + 1] - v); for (let i = P.length - 2; i >= 0; i -= 2) q.lineTo(P[i] - v, P[i + 1] + v); q.closePath(); const A = all(q, ms); c.fillStyle = col; c.globalAlpha = .4; c.fill(A); c.lineWidth = 5; c.globalAlpha = .9; c.strokeStyle = col; c.stroke(A); c.globalAlpha = .55; c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(all(line(P), ms)); }
  else if (s.b === 'lace') { const q = new Path2D(), d = 9; let far = []; walk(p, 13, (x, y) => far.push([x, y])); far.forEach(([x, y], i) => { for (const k of [d, d * 2, d * 3 + 1]) if (far[i - k]) { q.moveTo(x, y); q.lineTo(...far[i - k]); } }); const A = all(q, ms); c.lineWidth = 2.6; c.globalAlpha = .55; c.strokeStyle = col; c.stroke(A); pass(all(line(p), ms), [[.9, .25], [.22, .95, '#fff']]); }
  else if (s.b === 'braid') {
    const s1 = new Path2D(), s2 = new Path2D(), s3 = new Path2D();
    let first = true;
    walk(p, Math.max(8, w * .55), (x, y, an, i) => {
      const nx = -Math.sin(an), ny = Math.cos(an), o1 = Math.sin(i * .7) * w * .9, o2 = Math.sin(i * .7 + 2.09) * w * .9, o3 = Math.sin(i * .7 + 4.18) * w * .9;
      s1[first ? 'moveTo' : 'lineTo'](x + nx * o1, y + ny * o1);
      s2[first ? 'moveTo' : 'lineTo'](x + nx * o2, y + ny * o2);
      s3[first ? 'moveTo' : 'lineTo'](x + nx * o3, y + ny * o3);
      first = false;
    });
    pass(all(s1, ms), [[1.3, .16, a], [.45, .85, a]]);
    pass(all(s2, ms), [[1.3, .16, b], [.45, .85, b]]);
    pass(all(s3, ms), [[.9, .14, '#fff'], [.26, .75, '#fff']]);
  }
  else if (s.b === 'vines') {
    pass(all(line(p), ms), [[1.5, .15, a], [.42, .85, a]]);
    const l1 = new Path2D(), l2 = new Path2D(), shp = leafShape(w * .78);
    walk(p, w * 2.4, (x, y, an, i) => {
      const side = i % 2 ? 1 : -1, nx = -Math.sin(an) * w * .7 * side, ny = Math.cos(an) * w * .7 * side;
      (i % 2 ? l2 : l1).addPath(shp, new DOMMatrix().translate(x + nx, y + ny).rotate(an * 57.3 + side * 46));
    });
    [[l1, a], [l2, b]].forEach(([q, cc]) => { const A = all(q, ms); c.fillStyle = cc; c.globalAlpha = .72; c.fill(A); c.strokeStyle = '#fff'; c.globalAlpha = .3; c.lineWidth = 2; c.stroke(A); });
  }
  else if (s.b === 'feathers') {
    pass(all(line(p), ms), [[1.1, .2, '#fff'], [.28, .9, '#fff']]);
    const q1 = new Path2D(), q2 = new Path2D();
    walk(p, Math.max(9, w * .55), (x, y, an, i) => {
      for (const side of [-1, 1]) {
        const ang = an + side * 1.05, len = w * (1.8 + (i % 3) * .35);
        (side > 0 ? q1 : q2).moveTo(x, y);
        (side > 0 ? q1 : q2).lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      }
    });
    pass(all(q1, ms), [[.85, .18, a], [.24, .75, a]]);
    pass(all(q2, ms), [[.85, .18, b], [.24, .75, b]]);
  }
  else if (s.b === 'rings' || s.b === 'bubbles' || s.b === 'spirals') {
    const one = new Path2D(), two = new Path2D(), lite = new Path2D();
    const gap = s.b === 'spirals' ? w * 3.2 : w * 2.5;
    walk(p, gap, (x, y, an, i) => {
      const r = w * (s.b === 'bubbles' ? [1.3, .75, 1.05][i % 3] : [1.25, .85][i % 2]);
      const to = i % 2 ? two : one;
      if (s.b === 'spirals') to.addPath(spiralShape(r), new DOMMatrix().translate(x, y).rotate(an * 57.3 + i * 35));
      else {
        to.moveTo(x + r, y); to.arc(x, y, r, 0, TAU);
        if (s.b === 'bubbles') { lite.moveTo(x - r * .2 + r * .24, y - r * .3); lite.arc(x - r * .2, y - r * .3, r * .24, 0, TAU); }
      }
    });
    [[one, a], [two, b]].forEach(([q, cc]) => {
      const A = all(q, ms);
      if (s.b === 'bubbles') { c.fillStyle = cc; c.globalAlpha = .18; c.fill(A); }
      c.strokeStyle = cc; c.globalAlpha = .16; c.lineWidth = w * .75; c.stroke(A);
      c.globalAlpha = .88; c.lineWidth = Math.max(3, w * .22); c.stroke(A);
    });
    if (s.b === 'bubbles') { c.fillStyle = '#fff'; c.globalAlpha = .85; c.fill(all(lite, ms)); }
  }
  else if (s.b === 'confetti' || s.b === 'dots') {
    const one = new Path2D(), two = new Path2D(), three = new Path2D();
    walk(p, s.b === 'dots' ? w * 1.4 : w * 1.9, (x, y, an, i) => {
      const jx = Math.sin(i * 4.7) * w * (s.b === 'confetti' ? 1.5 : 1.1), jy = Math.cos(i * 3.1) * w * (s.b === 'confetti' ? 1.5 : 1.1);
      const to = i % 3 === 0 ? one : i % 3 === 1 ? two : three;
      if (s.b === 'dots') {
        const r = w * [.55, .32, .45, .24][i % 4];
        to.moveTo(x + jx + r, y + jy); to.arc(x + jx, y + jy, r, 0, TAU);
      } else {
        const shp = new Path2D(); shp.rect(-w * .65, -w * .32, w * 1.3, w * .64);
        to.addPath(shp, new DOMMatrix().translate(x + jx, y + jy).rotate(an * 57.3 + i * 53));
      }
    });
    [[one, a], [two, b], [three, '#fff']].forEach(([q, cc]) => {
      const A = all(q, ms); c.fillStyle = cc; c.globalAlpha = cc === '#fff' ? .75 : .85; c.fill(A);
      c.strokeStyle = cc; c.globalAlpha = .15; c.lineWidth = w * .8; c.stroke(A);
    });
  }
  else {
    const one = new Path2D(), two = new Path2D(), lite = new Path2D();
    const size = s.b === 'stars' || s.b === 'sparks' ? w * 1.65 : w * 1.15;
    const shp = s.b === 'petals' ? petal(w)
      : s.b === 'stars' ? star(size)
      : s.b === 'hearts' ? heart(size)
      : s.b === 'diamonds' ? diamond(size)
      : s.b === 'leaves' ? leafShape(w)
      : s.b === 'crystals' ? crystal(size)
      : s.b === 'flames' ? flameShape(size)
      : s.b === 'moons' ? moonShape(size)
      : s.b === 'sparks' ? sparkShape(size)
      : null;
    const gap = s.b === 'stars' || s.b === 'sparks' ? w * 3.3 : s.b === 'hearts' || s.b === 'moons' ? w * 2.9 : w * 2.5;
    walk(p, gap, (x, y, an, i) => {
      const k = s.b === 'stars' || s.b === 'sparks' ? [1, .55, .8][i % 3] : s.b === 'beads' ? [1, .62][i % 2] : [1, .84][i % 2];
      const to = i % 2 ? two : one;
      const rot = s.b === 'petals' || s.b === 'leaves' ? an * 57.3 + [38, -38][i % 2]
        : s.b === 'flames' ? an * 57.3 - 90
        : s.b === 'diamonds' ? an * 57.3 + 90
        : an * 57.3 + i * 25;
      if (shp) to.addPath(shp, new DOMMatrix().translate(x, y).rotate(rot).scale(k));
      else { to.moveTo(x + size * k, y); to.arc(x, y, size * k, 0, TAU); }
      const g = size * k * .26; lite.moveTo(x - g + g, y - g); lite.arc(x - g, y - g, g, 0, TAU);
    });
    [[one, a], [two, b]].forEach(([q, cc]) => { const A = all(q, ms); c.strokeStyle = c.fillStyle = cc; c.globalAlpha = .12; c.lineWidth = w * 1.5; c.stroke(A); c.globalAlpha = .82; c.fill(A); });
    c.fillStyle = '#fff'; c.globalAlpha = .72;
    if (s.b === 'beads' || s.b === 'stars' || s.b === 'hearts' || s.b === 'sparks') c.fill(all(lite, ms));
    else { c.globalAlpha = .35; c.lineWidth = 2.5; c.strokeStyle = '#fff'; c.stroke(all(one, ms)); c.stroke(all(two, ms)); }
  }
  c.restore();
}

export const sheet = (size) => { const cv = document.createElement('canvas'); cv.width = cv.height = size; const c = cv.getContext('2d'); c.setTransform(size / 2100, 0, 0, size / 2100, size / 2, size / 2); return { cv, c, size, wipe() { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, size, size); c.restore(); } }; };

// ---------- 18 Symmetry Presets / Starter Patterns
function buildPreset(n, m, pal, fn) {
  const C = PALETTES[pal % PALETTES.length][1], wedge = TAU / n, out = [];
  const col = (i, j = (i + 1) % 6) => [C[i % 6], C[j % 6]];
  const add = (b, w, c1, c2, f, k = 36) => {
    const p = [];
    for (let i = 0; i <= k; i++) { const [r, a] = f(i / k); p.push(Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r)); }
    out.push({ b, c: col(c1, c2), w, n, m: m && n % 2 === 0, p });
  };
  const arc = (b, w, c1, c2, r0, r1, wide, k = 34) => add(b, w, c1, c2, (u) => [r0 + (r1 - r0) * u, Math.sin(u * Math.PI) * wedge * wide], k);
  const ring = (b, w, c1, c2, r, wob = 0, k = 18) => add(b, w, c1, c2, (u) => [r + Math.cos(u * Math.PI) * wob, u * wedge], k);
  fn({ add, arc, ring, wedge, n });
  return { strokes: out, n, m: m && n % 2 === 0, pal: pal % PALETTES.length };
}

export const PRESETS = [
  ['Rose Window', () => buildPreset(12, true, 0, ({ arc, ring }) => {
    arc('glow', 20, 0, 2, 40, 420, .85); ring('beads', 16, 1, 3, 430, 0);
    arc('lace', 16, 2, 4, 420, 820, .95); ring('diamonds', 18, 4, 5, 840, 40);
    arc('petals', 18, 3, 0, 120, 620, -.6); ring('stars', 20, 0, 1, 930, 0);
  })],
  ['Peacock Tail', () => buildPreset(16, true, 4, ({ arc, ring }) => {
    arc('feathers', 20, 0, 1, 100, 880, .5); arc('petals', 20, 1, 2, 320, 760, .8);
    ring('rings', 22, 3, 4, 780, -30); ring('dots', 18, 4, 5, 900, 25);
    arc('glow', 16, 0, 3, 50, 460, -.7);
  })],
  ['Rangoli Blossom', () => buildPreset(8, true, 1, ({ arc, ring }) => {
    arc('petals', 24, 0, 1, 60, 420, .95); arc('hearts', 20, 2, 3, 360, 740, .85);
    ring('dots', 18, 1, 2, 440, 40); ring('lace', 16, 3, 4, 680, -55);
    ring('beads', 18, 4, 5, 900, 30); arc('glow', 18, 0, 2, 40, 920, .35);
  })],
  ['Spirograph', () => buildPreset(18, false, 10, ({ add, ring }) => {
    add('glow', 14, 0, 2, (u) => [180 + Math.sin(u * Math.PI * 3) * 320, u * TAU / 6], 64);
    add('ribbon', 14, 2, 4, (u) => [480 + Math.cos(u * Math.PI * 2) * 360, u * TAU / 9], 56);
    ring('sparks', 16, 4, 5, 910, 0);
  })],
  ['Starburst', () => buildPreset(12, true, 6, ({ arc, ring }) => {
    arc('sparks', 20, 0, 1, 60, 920, .18); arc('glow', 18, 1, 2, 80, 760, .65);
    ring('stars', 22, 0, 3, 520, 60); ring('crystals', 18, 2, 4, 860, -40);
  })],
  ['Butterfly Mirror', () => buildPreset(2, true, 11, ({ add }) => {
    add('aurora', 24, 0, 1, (u) => [120 + Math.sin(u * Math.PI) * 760, -.15 - u * 1.15], 44);
    add('lace', 18, 2, 3, (u) => [100 + Math.sin(u * Math.PI) * 620, .15 + u * .9], 40);
    add('hearts', 20, 0, 4, (u) => [220 + u * 540, -.4 - Math.sin(u * Math.PI) * .6], 28);
    add('beads', 18, 4, 5, (u) => [80 + u * 520, .4 + Math.sin(u * Math.PI) * .4], 24);
    add('glow', 16, 1, 5, (u) => [u * 380, -1.42], 16);
  })],
  ['Pinwheel Vortex', () => buildPreset(10, false, 14, ({ add, ring }) => {
    add('ribbon', 22, 0, 2, (u) => [60 + u * 860, u * 1.15], 44);
    add('confetti', 18, 1, 4, (u) => [140 + u * 780, u * 1.15 + .22], 36);
    ring('bubbles', 18, 3, 5, 890, 0);
  })],
  ['Lotus Garden', () => buildPreset(12, true, 3, ({ arc, ring }) => {
    arc('petals', 24, 0, 1, 50, 360, .85); arc('petals', 22, 1, 2, 260, 640, -.85);
    arc('leaves', 22, 3, 4, 520, 910, .75); ring('rings', 16, 2, 5, 650, 30);
    ring('dots', 14, 0, 5, 920, 0);
  })],
  ['Kaleidoscope', () => buildPreset(16, true, 15, ({ arc, ring }) => {
    arc('crystals', 18, 0, 1, 80, 520, .7); arc('diamonds', 20, 2, 3, 400, 860, -.75);
    ring('braid', 16, 1, 4, 520, 65); ring('stars', 18, 4, 5, 890, -35);
  })],
  ['Honeycomb', () => buildPreset(6, true, 16, ({ arc, ring }) => {
    ring('braid', 20, 0, 1, 240, 0); ring('crystals', 20, 1, 2, 480, 0);
    ring('braid', 20, 2, 3, 720, 0); arc('glow', 18, 0, 4, 80, 920, .95);
    ring('dots', 16, 4, 5, 910, 45);
  })],
  ['Cosmic Web', () => buildPreset(14, true, 2, ({ arc, ring }) => {
    arc('lace', 18, 0, 2, 60, 920, .8); ring('moons', 20, 2, 4, 520, 35);
    ring('stars', 18, 3, 5, 820, -40); arc('aurora', 20, 1, 3, 200, 740, -.6);
  })],
  ['Jellyfish Glow', () => buildPreset(8, true, 8, ({ add, ring }) => {
    ring('aurora', 24, 0, 1, 340, 45);
    add('bubbles', 18, 1, 2, (u) => [340 + u * 560, Math.sin(u * Math.PI * 2) * .25], 36);
    add('braid', 16, 2, 4, (u) => [360 + u * 540, .28 + Math.cos(u * Math.PI * 2) * .12], 36);
    ring('dots', 16, 3, 5, 220, 0);
  })],
  ['Sunburst Wheel', () => buildPreset(20, true, 5, ({ arc, ring }) => {
    arc('flames', 20, 0, 2, 160, 880, .35); ring('glow', 20, 1, 3, 360, 25);
    ring('sparks', 18, 0, 4, 660, -30); ring('beads', 14, 2, 5, 930, 0);
  })],
  ['Diamond Crown', () => buildPreset(12, true, 13, ({ arc, ring }) => {
    arc('diamonds', 20, 0, 2, 100, 620, .75); ring('crystals', 20, 1, 3, 620, 50);
    arc('glow', 16, 2, 4, 580, 940, -.6); ring('stars', 18, 0, 5, 920, 0);
  })],
  ['Lantern Ring', () => buildPreset(10, true, 12, ({ arc, ring }) => {
    ring('rings', 22, 0, 1, 320, 0); arc('flames', 20, 1, 2, 340, 680, .65);
    ring('hearts', 20, 2, 3, 700, 40); ring('sparks', 18, 4, 5, 900, 0);
  })],
  ['Spiral Galaxy', () => buildPreset(6, false, 10, ({ add }) => {
    add('aurora', 26, 0, 2, (u) => [60 + u * 880, u * 2.1], 56);
    add('stars', 20, 1, 4, (u) => [100 + u * 820, u * 2.1 + .18], 42);
    add('dots', 18, 3, 5, (u) => [140 + u * 780, u * 2.1 - .18], 42);
    add('spirals', 18, 2, 5, (u) => [180 + u * 660, u * 2.1], 24);
  })],
  ['Fern Wreath', () => buildPreset(12, true, 9, ({ arc, ring }) => {
    arc('vines', 18, 0, 1, 140, 860, .85); ring('leaves', 20, 1, 2, 540, 35);
    ring('petals', 18, 3, 4, 780, -30); ring('dots', 16, 4, 5, 920, 0);
  })],
  ['Fireworks', () => buildPreset(16, true, 17, ({ arc, ring }) => {
    arc('rainbow', 18, 0, 2, 80, 900, .45); ring('confetti', 20, 1, 3, 480, 60);
    ring('sparks', 22, 2, 4, 780, -45); ring('stars', 18, 0, 5, 930, 0);
  })],
];

// ---------- surprise me: either a fresh preset twist or a brand new multi-ring mandala
const NICE_BRUSHES = Object.keys(BRUSHES).filter((b) => b !== 'rub');
export function surprise(rnd, pick) {
  if (Math.random() < .42) {
    const p = pick(PRESETS)[1]();
    p.pal = Math.floor(rnd(0, PALETTES.length));
    const C = PALETTES[p.pal][1];
    p.strokes.forEach((s, i) => { s.c = [C[i % 6], C[(i + 2) % 6]]; });
    return p;
  }
  const n = pick([8, 10, 12, 12, 16, 16, 20, 24]), pal = Math.floor(rnd(0, PALETTES.length)), C = PALETTES[pal][1], out = [], wedge = TAU / n, col = () => { const i = Math.floor(rnd(0, 6)); return [C[i], C[(i + 1 + Math.floor(rnd(0, 3))) % 6]]; };
  const add = (b, w, f, k = 40) => { const p = []; for (let i = 0; i <= k; i++) { const [r, a] = f(i / k); p.push(Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r)); } out.push({ b, c: col(), w: Math.round(w), n, m: true, p }); };
  const leaf = (b, w, r0, r1, wide) => add(b, w, (u) => [r0 + (r1 - r0) * u, Math.sin(u * Math.PI) * wedge * wide]), ring = (b, w, r, wob = 0) => add(b, w, (u) => [r + Math.cos(u * Math.PI) * wob, u * wedge], 14);
  const r = [rnd(90, 150), rnd(300, 380), rnd(520, 600), rnd(720, 800), rnd(900, 950)];
  leaf(pick(['glow', 'aurora', 'braid', 'ribbon']), rnd(16, 24), 20, r[1], rnd(.5, .95));
  ring(pick(['beads', 'stars', 'diamonds', 'hearts', 'rings']), rnd(13, 20), r[1] + 30, 0);
  leaf(pick(['lace', 'ribbon', 'glow', 'vines', 'feathers']), rnd(14, 22), r[1], r[3], rnd(.6, 1.2));
  ring(pick(['glow', 'petals', 'lace', 'bubbles', 'crystals', 'flames']), rnd(16, 24), r[2], rnd(-90, 90));
  leaf(pick(['petals', 'glow', 'lace', 'leaves', 'sparks', 'rainbow']), rnd(15, 22), r[2] - 60, r[4], rnd(-.9, -.4));
  if (n < 20) add(pick(['glow', 'dots', 'confetti', 'spirals']), 11, (u) => { const a = u * TAU * 1.6; return [r[3] - 20 + Math.sin(a) * 70 * (1 - u), wedge * .5 + Math.cos(a) * .1 * (1 - u)]; }, 54);
  ring(pick(NICE_BRUSHES), rnd(14, 22), r[4], rnd(-40, 40));
  add(pick(['stars', 'sparks', 'moons']), 24, () => [r[0] * .4, wedge * .5], 1);
  return { strokes: out, n, m: true, pal };
}

// ---------- the picture as a music box: sixteen steps across one slice, how far out decides how high
export function tune(strokes) {
  const s = strokes.filter((x) => x.b !== 'rub'); if (!s.length) return null; const n = s.at(-1).n, wedge = TAU / n, grid = Array.from({ length: 16 }, () => Array(10).fill(0));
  for (const q of s) walk(q.p, 24, (x, y) => { const r = Math.hypot(x, y); if (r < 40 || r > 1050) return; let a = ((Math.atan2(y, x) % (wedge * 2)) + wedge * 2) % (wedge * 2); if (a > wedge) a = 2 * wedge - a; const st = Math.min(15, Math.floor(a / wedge * 16)), h = Math.min(9, Math.floor(r / 105)); grid[st][h] += q.b === 'beads' || q.b === 'stars' || q.b === 'sparks' ? 2 : 1; });
  return { n, mirrored: s.at(-1).m, steps: grid.map((g) => g.map((v, i) => [v, i]).filter(([v]) => v > 0).sort((a, b) => b[0] - a[0]).slice(0, 2).map(([, i]) => i)), brush: s.map((q) => q.b).sort((a, b) => s.filter((q) => q.b === b).length - s.filter((q) => q.b === a).length)[0] };
}
