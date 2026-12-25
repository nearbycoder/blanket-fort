// Additional bead kinds for The Bead Shop (glass, wood, shapes, animals, treasure).
export function moreKinds({ INK, mix, dk, lt, ell, poly, ln, glow, shine, face, smile, star }) {
  return {
    // --- 10 more GLASS beads (total glass = 15) ---
    oval: {
      n: 'Oval glass', g: 'glass', h: 15,
      d: (c, k) => { ell(c, glow(c, 0, 0, 15, lt(k, .75), k, dk(k)), 0, 0, 15, 10); ell(c, '#ffffffcc', -5, -4, 4.5, 1.8, -.3); ell(c, '#ffffff44', 5, 4, 3.5, 1.4, -.3); }
    },
    swirl: {
      n: 'Swirl marble', g: 'glass', h: 14,
      d: (c, k) => {
        c.save(); c.beginPath(); c.arc(0, 0, 14, 0, 7); c.clip();
        ell(c, glow(c, 0, 0, 14, lt(k, .65), k, dk(k)), 0, 0, 14);
        c.strokeStyle = '#ffffffcc'; c.lineWidth = 3.2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-14, -4); c.bezierCurveTo(-5, -13, 5, 13, 14, 4); c.stroke();
        c.strokeStyle = lt(k, .8); c.lineWidth = 2.4;
        c.beginPath(); c.moveTo(-14, 6); c.bezierCurveTo(-4, -6, 6, 6, 14, -6); c.stroke();
        c.restore(); shine(c, 14);
      }
    },
    bicone: {
      n: 'Diamond glass', g: 'glass', h: 13,
      d: (c, k) => {
        poly(c, dk(k, .25), [-13, 0], [0, -13], [13, 0], [0, 13]);
        poly(c, lt(k, .45), [-13, 0], [0, -13], [0, 0]);
        poly(c, lt(k, .15), [0, -13], [13, 0], [0, 0]);
        poly(c, k, [-13, 0], [0, 0], [0, 13]);
        poly(c, '#ffffff99', [-7, -2], [-1, -8], [-1, -2]);
      }
    },
    lantern: {
      n: 'Melon glass', g: 'glass', h: 14,
      d: (c, k) => {
        ell(c, glow(c, 0, 0, 14, lt(k, .65), k, dk(k)), 0, 0, 14, 13);
        c.strokeStyle = dk(k, .45) + '88'; c.lineWidth = 1.6;
        for (const r of [4.5, 9.5]) { c.beginPath(); c.ellipse(0, 0, r, 13, 0, 0, 7); c.stroke(); }
        ell(c, '#ffffffaa', -5, -6, 3.2, 1.8, -.6);
      }
    },
    spotted: {
      n: 'Spotty glass', g: 'glass', h: 13,
      d: (c, k) => {
        ell(c, glow(c, 0, 0, 13, lt(k, .6), k, dk(k)), 0, 0, 13);
        for (const [x, y, r] of [[-6, -4, 2.4], [4, -6, 2], [6, 3, 2.5], [-3, 6, 2.2], [0, 0, 2.3]]) ell(c, '#fffaf0dd', x, y, r);
        shine(c, 13);
      }
    },
    crackle: {
      n: 'Crackle glass', g: 'glass', h: 13,
      d: (c, k) => {
        ell(c, glow(c, 0, 0, 13, lt(k, .8), lt(k, .2), dk(k, .25)), 0, 0, 13);
        ln(c, '#ffffffaa', 1.2, [-9, -3], [-2, -1], [3, -8], [8, -2]);
        ln(c, '#ffffff99', 1.1, [-6, 6], [0, 2], [7, 5]);
        ln(c, '#ffffff88', 1, [-2, -1], [0, 2], [-3, 9]);
        shine(c, 13);
      }
    },
    donut: {
      n: 'Glass ring', g: 'glass', h: 13,
      d: (c, k) => {
        c.save(); c.beginPath(); c.arc(0, 0, 13, 0, 7); c.arc(0, 0, 5.2, 0, 7, true); c.clip('evenodd');
        ell(c, glow(c, 0, 0, 13, lt(k, .72), k, dk(k)), 0, 0, 13);
        ell(c, '#ffffffaa', -5, -7, 3.6, 1.7, -.5);
        c.restore();
        c.strokeStyle = dk(k, .4) + '66'; c.lineWidth = 1.4; c.beginPath(); c.arc(0, 0, 5.2, 0, 7); c.stroke();
      }
    },
    pill: {
      n: 'Banded tube', g: 'glass', h: 16,
      d: (c, k) => {
        c.save(); c.beginPath(); c.roundRect(-16, -9, 32, 18, 9); c.clip();
        const g = c.createLinearGradient(0, -9, 0, 9);
        g.addColorStop(0, lt(k, .65)); g.addColorStop(.5, k); g.addColorStop(1, dk(k));
        c.fillStyle = g; c.fillRect(-16, -9, 32, 18);
        c.fillStyle = '#fff8eacc'; c.fillRect(-4, -9, 8, 18);
        c.fillStyle = '#ffffff99'; c.beginPath(); c.roundRect(-12, -6, 24, 3, 2); c.fill();
        c.restore();
      }
    },
    pillow: {
      n: 'Glass cushion', g: 'glass', h: 13,
      d: (c, k) => {
        c.fillStyle = glow(c, 0, 0, 15, lt(k, .7), k, dk(k));
        c.beginPath(); c.roundRect(-13, -12, 26, 24, 7); c.fill();
        ell(c, '#ffffffcc', -5, -5, 4, 2, -.5);
        ell(c, '#ffffff44', 5, 5, 3, 1.5, -.5);
      }
    },
    bubble: {
      n: 'Bubble glass', g: 'glass', h: 14,
      d: (c, k) => {
        ell(c, glow(c, 0, 0, 14, '#ffffff', lt(k, .45), k), 0, 0, 14);
        for (const [x, y, r] of [[-5, 3, 3.2], [4, -4, 2.8], [5, 5, 2], [-2, -6, 1.8]]) {
          ell(c, '#ffffff66', x, y, r); ell(c, '#ffffffdd', x - r * .3, y - r * .3, r * .35);
        }
        shine(c, 14);
      }
    },

    // --- 8 more WOOD beads (total wood = 12) ---
    barrel: {
      n: 'Wood barrel', g: 'wood', h: 14, wood: 1,
      d: (c, k) => {
        c.save(); c.beginPath(); c.roundRect(-14, -11, 28, 22, 8); c.clip();
        const g = c.createLinearGradient(0, -11, 0, 11);
        g.addColorStop(0, lt(k, .38)); g.addColorStop(.5, k); g.addColorStop(1, dk(k, .42));
        c.fillStyle = g; c.fillRect(-14, -11, 28, 22);
        ln(c, dk(k, .45), 2, [-7, -11], [-7, 11]); ln(c, dk(k, .45), 2, [7, -11], [7, 11]);
        c.restore(); ell(c, '#ffffff55', -4, -6, 5, 1.8);
      }
    },
    acorn: {
      n: 'Acorn wood', g: 'wood', h: 14, wood: 1,
      d: (c, k) => {
        ell(c, glow(c, 0, 3, 13, lt(k, .35), k, dk(k, .4)), 0, 3, 12, 12);
        c.fillStyle = dk(k, .45); c.beginPath(); c.arc(0, -2, 13.5, Math.PI, 0); c.closePath(); c.fill();
        ln(c, lt(k, .2), 1.2, [-8, -6], [-2, -13]); ln(c, lt(k, .2), 1.2, [0, -3], [6, -11]); ln(c, lt(k, .2), 1.2, [8, -6], [2, -13]);
        ln(c, dk(k, .5), 2.6, [0, -14], [1, -18]);
      }
    },
    spool: {
      n: 'Cotton reel', g: 'wood', h: 13, wood: 1,
      d: (c, k) => {
        c.fillStyle = dk(k, .28); c.beginPath(); c.roundRect(-10, -10, 20, 20, 3); c.fill();
        c.fillStyle = k; c.beginPath(); c.roundRect(-13, -14, 26, 7, 3); c.fill();
        c.fillStyle = dk(k, .18); c.beginPath(); c.roundRect(-13, 7, 26, 7, 3); c.fill();
        ln(c, '#fff8eacc', 2.2, [-8, -4], [8, -4]); ln(c, '#fff8eacc', 2.2, [-8, 0], [8, 0]); ln(c, '#fff8eacc', 2.2, [-8, 4], [8, 4]);
      }
    },
    checker: {
      n: 'Checked wood', g: 'wood', h: 13, wood: 1,
      d: (c, k) => {
        c.save(); c.beginPath(); c.roundRect(-13, -13, 26, 26, 5); c.clip();
        c.fillStyle = '#fff8ea'; c.fillRect(-13, -13, 26, 26);
        c.fillStyle = k;
        for (let y = -13; y < 13; y += 8.7) for (let x = -13; x < 13; x += 8.7)
          if ((Math.round((x + 13) / 8.7) + Math.round((y + 13) / 8.7)) % 2 === 0) c.fillRect(x, y, 8.7, 8.7);
        c.fillStyle = '#1a0a3a28'; c.fillRect(-13, 7, 26, 7);
        c.restore();
      }
    },
    zigzag: {
      n: 'Zigzag wood', g: 'wood', h: 15, wood: 1,
      d: (c, k) => {
        c.save(); c.beginPath(); c.ellipse(0, 0, 15, 13, 0, 0, 7); c.clip();
        ell(c, glow(c, 0, 0, 15, lt(k, .35), k, dk(k, .35)), 0, 0, 15, 13);
        ln(c, '#fff8eaee', 3, [-16, -4], [-8, 4], [0, -4], [8, 4], [16, -4]);
        ln(c, '#fff8eaaa', 2.4, [-16, 4], [-8, 12], [0, 4], [8, 12], [16, 4]);
        c.restore(); ell(c, '#ffffff55', -5, -6, 3.5, 1.8, -.4);
      }
    },
    hexwood: {
      n: 'Six-side wood', g: 'wood', h: 13, wood: 1,
      d: (c, k) => {
        const p = Array.from({ length: 6 }, (_, i) => [Math.cos(i * 1.0472) * 14, Math.sin(i * 1.0472) * 14]);
        poly(c, dk(k, .3), ...p.map(([x, y]) => [x, y + 1.5]));
        poly(c, k, ...p);
        poly(c, lt(k, .28), p[3], p[4], p[5], [0, 0]);
        ln(c, dk(k, .35), 1.3, [-9, -1], [9, -1]); ln(c, dk(k, .35), 1.3, [-7, 5], [7, 5]);
      }
    },
    dotswood: {
      n: 'Polka wood', g: 'wood', h: 14, wood: 1,
      d: (c, k) => {
        ell(c, glow(c, 0, 0, 14, lt(k, .3), k, dk(k, .38)), 0, 0, 14);
        for (const [x, y] of [[-6, -5], [5, -6], [7, 3], [-1, 1], [-6, 6], [3, 8]]) ell(c, '#fff8eadd', x, y, 2.3);
        ell(c, '#ffffff44', -5, -7, 3, 1.8, -.5);
      }
    },
    button: {
      n: 'Wood button', g: 'wood', h: 13, wood: 1,
      d: (c, k) => {
        ell(c, dk(k, .35), 0, 1.5, 13.5);
        ell(c, k, 0, 0, 13.5);
        c.strokeStyle = lt(k, .3); c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.stroke();
        for (const [x, y] of [[-3.5, -3.5], [3.5, -3.5], [-3.5, 3.5], [3.5, 3.5]]) ell(c, dk(k, .6), x, y, 1.9);
        ln(c, '#fff8ea', 1.6, [-3.5, -3.5], [3.5, 3.5]); ln(c, '#fff8ea', 1.6, [3.5, -3.5], [-3.5, 3.5]);
      }
    },

    // --- 13 more SHAPES beads (total shapes = 18) ---
    clover: {
      n: 'Clover', g: 'shapes', h: 15,
      d: (c, k) => {
        for (const [x, y] of [[-6, -6], [6, -6], [-6, 6], [6, 6]]) { ell(c, dk(k, .25), x, y + 1.5, 7); ell(c, k, x, y, 6.8); }
        ell(c, lt(k, .45), 0, 0, 4); ln(c, dk(k, .35), 2.4, [0, 5], [2, 16]);
      }
    },
    cloud: {
      n: 'Cloud', g: 'shapes', h: 16,
      d: (c, k) => {
        for (const [f, dy] of [[dk(k, .28), 2], [k, 0]]) {
          ell(c, f, -9, 3 + dy, 8, 7); ell(c, f, 9, 3 + dy, 8, 7); ell(c, f, 0, -3 + dy, 10, 9); ell(c, f, 0, 5 + dy, 12, 6);
        }
        ell(c, '#ffffff99', -4, -6, 4.5, 2.2, -.4);
      }
    },
    sun: {
      n: 'Sunshine', g: 'shapes', h: 15,
      d: (c, k) => {
        star(c, dk(k, .25), 16, .68);
        ell(c, k, 0, 0, 10.5); ell(c, lt(k, .5), -2, -2, 6);
        face(c, 0, -1, 3.8, 1.7); smile(c, 0, 2, 2.6);
      }
    },
    bolt: {
      n: 'Lightning', g: 'shapes', h: 13,
      d: (c, k) => {
        poly(c, dk(k, .3), [4, -15], [-10, 2], [0, 2], [-5, 17], [11, -2], [1, -2]);
        poly(c, k, [3, -16], [-11, 1], [-1, 1], [-6, 16], [10, -3], [0, -3]);
        poly(c, lt(k, .55), [2, -13], [-7, 0], [-1, 0]);
      }
    },
    leaf: {
      n: 'Leaf', g: 'shapes', h: 15,
      d: (c, k) => {
        c.fillStyle = dk(k, .28); c.beginPath(); c.moveTo(-14, 10); c.quadraticCurveTo(-8, -14, 15, -12); c.quadraticCurveTo(10, 14, -14, 10); c.fill();
        c.fillStyle = k; c.beginPath(); c.moveTo(-14, 8); c.quadraticCurveTo(-8, -15, 15, -13); c.quadraticCurveTo(10, 12, -14, 8); c.fill();
        ln(c, lt(k, .55), 1.8, [-13, 8], [10, -9]); ln(c, lt(k, .55), 1.3, [-3, 1], [-4, -6]); ln(c, lt(k, .55), 1.3, [3, -3], [9, -1]);
      }
    },
    bow: {
      n: 'Bow', g: 'shapes', h: 16,
      d: (c, k) => {
        poly(c, dk(k, .28), [0, 2], [-16, -9], [-16, 11]); poly(c, dk(k, .28), [0, 2], [16, -9], [16, 11]);
        poly(c, k, [0, 0], [-16, -11], [-16, 9]); poly(c, k, [0, 0], [16, -11], [16, 9]);
        ell(c, lt(k, .35), -9, -3, 3.2, 2, .3); ell(c, lt(k, .35), 9, -3, 3.2, 2, -.3);
        ell(c, dk(k, .15), 0, 0, 5.5, 6); ell(c, lt(k, .4), -1.5, -2, 2);
      }
    },
    bell: {
      n: 'Bell', g: 'shapes', h: 14,
      d: (c, k) => {
        ell(c, dk(k, .35), 0, 12, 4.5);
        c.fillStyle = dk(k, .28); c.beginPath(); c.moveTo(-14, 11); c.quadraticCurveTo(-11, -13, 0, -14); c.quadraticCurveTo(11, -13, 14, 11); c.closePath(); c.fill();
        c.fillStyle = k; c.beginPath(); c.moveTo(-13, 9); c.quadraticCurveTo(-10, -14, 0, -15); c.quadraticCurveTo(10, -14, 13, 9); c.closePath(); c.fill();
        ell(c, lt(k, .6), -4, -5, 2.5, 5, .25); ell(c, dk(k, .2), 0, -15, 3);
      }
    },
    music: {
      n: 'Music note', g: 'shapes', h: 14,
      d: (c, k) => {
        ln(c, dk(k, .28), 3.4, [-6, 10], [-6, -11], [10, -14], [10, 6]);
        ln(c, k, 3.2, [-6, 9], [-6, -12], [10, -15], [10, 5]);
        ell(c, k, -10, 10, 5.8, 4.5, -.3); ell(c, k, 6, 6, 5.8, 4.5, -.3);
        ell(c, lt(k, .6), -11, 8.5, 2, 1.2); ell(c, lt(k, .6), 5, 4.5, 2, 1.2);
      }
    },
    spiral: {
      n: 'Swirl disc', g: 'shapes', h: 14,
      d: (c, k) => {
        ell(c, dk(k, .28), 0, 1.5, 14); ell(c, k, 0, 0, 14);
        c.strokeStyle = '#fff8eaee'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath();
        for (let i = 0; i < 42; i++) { const a = i * .36, r = i * .26; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
        c.stroke();
      }
    },
    anchor: {
      n: 'Anchor', g: 'shapes', h: 15,
      d: (c, k) => {
        ln(c, k, 3.6, [0, -12], [0, 13]); ln(c, k, 3.2, [-8, -5], [8, -5]);
        c.strokeStyle = k; c.lineWidth = 3.6; c.lineCap = 'round'; c.beginPath(); c.arc(0, 2, 12, .25, Math.PI - .25); c.stroke();
        c.strokeStyle = lt(k, .45); c.lineWidth = 2.4; c.beginPath(); c.arc(0, -12, 4, 0, 7); c.stroke();
        poly(c, k, [-14, 5], [-9, 1], [-10, 9]); poly(c, k, [14, 5], [9, 1], [10, 9]);
      }
    },
    key: {
      n: 'Little key', g: 'shapes', h: 16,
      d: (c, k) => {
        c.strokeStyle = dk(k, .25); c.lineWidth = 4.5; c.beginPath(); c.arc(-9, 1, 7, 0, 7); c.stroke();
        c.strokeStyle = k; c.lineWidth = 4; c.beginPath(); c.arc(-9, 0, 7, 0, 7); c.stroke();
        ln(c, k, 4, [-2, 0], [16, 0]); ln(c, k, 3.4, [9, 0], [9, 7]); ln(c, k, 3.4, [14, 0], [14, 6]);
        ell(c, lt(k, .6), -11, -4, 2, 1.3);
      }
    },
    apple: {
      n: 'Apple', g: 'shapes', h: 14,
      d: (c, k) => {
        ell(c, dk(k, .25), -4, 3, 9.5, 11); ell(c, dk(k, .25), 4, 3, 9.5, 11);
        ell(c, k, -4, 1.5, 9.5, 11); ell(c, k, 4, 1.5, 9.5, 11);
        ln(c, '#7a4a24', 2.6, [0, -8], [2, -16]); ell(c, '#5cc04a', 6, -12, 5, 2.8, -.5);
        ell(c, '#ffffff99', -7, -2, 2.5, 4.5, .25);
      }
    },
    cherry: {
      n: 'Cherries', g: 'shapes', h: 15,
      d: (c, k) => {
        ln(c, '#5cc04a', 2.4, [-6, 3], [0, -14], [7, 4]); ell(c, '#5cc04a', 6, -12, 5, 2.6, .4);
        ell(c, glow(c, -7, 7, 8, lt(k, .55), k, dk(k)), -7, 7, 7.8);
        ell(c, glow(c, 7, 8, 8, lt(k, .55), k, dk(k)), 7, 8, 7.8);
        ell(c, '#ffffffaa', -9, 4, 2.2, 1.4, -.5); ell(c, '#ffffffaa', 5, 5, 2.2, 1.4, -.5);
      }
    },

    // --- 18 more ANIMALS beads (total animals = 27) ---
    bear: {
      n: 'Bear', g: 'animals', h: 16, own: '#b47442',
      d: (c, k) => {
        for (const s of [-1, 1]) { ell(c, k, s * 11, -11, 6.2); ell(c, '#f2c89c', s * 11, -11, 3.4); }
        ell(c, k, 0, 1, 16, 14); ell(c, '#f2c89c', 0, 5, 7, 5.5); face(c, 0, -2, 6); ell(c, INK, 0, 3, 2.8, 2.1); smile(c, 0, 5.5, 2.8);
      }
    },
    panda: {
      n: 'Panda', g: 'animals', h: 16, own: '#fff8ea',
      d: (c, k) => {
        for (const s of [-1, 1]) ell(c, INK, s * 11, -11, 6);
        ell(c, k, 0, 1, 16, 14);
        for (const s of [-1, 1]) { ell(c, INK, s * 6.5, -1, 4.6, 5.4, s * -.25); ell(c, '#fff', s * 6, -2, 1.8); }
        ell(c, INK, 0, 4, 2.6, 1.9); smile(c, 0, 6, 2.6);
      }
    },
    dog: {
      n: 'Puppy', g: 'animals', h: 17, own: '#d89a5a',
      d: (c, k) => {
        for (const s of [-1, 1]) ell(c, dk(k, .38), s * 14, 1, 5.5, 11, s * .22);
        ell(c, k, 0, 0, 15, 14); ell(c, '#fff3dc', 5, -2, 6, 5); face(c, 0, -2, 6); ell(c, INK, 0, 4, 3, 2.2);
        ell(c, '#ff7a9a', 0, 9, 2.6, 3.2); smile(c, 0, 5.5, 3);
      }
    },
    mouse: {
      n: 'Mouse', g: 'animals', h: 16, own: '#b8c0d4',
      d: (c, k) => {
        for (const s of [-1, 1]) { ell(c, k, s * 11, -11, 7.6); ell(c, '#ffb3cc', s * 11, -11, 4.6); }
        ell(c, k, 0, 2, 15, 13); face(c, 0, 0, 5.5, 2.2); ell(c, '#ff7a9a', 0, 5.5, 2.6, 2);
        ln(c, INK, 1.2, [-14, 5], [-8, 5.5]); ln(c, INK, 1.2, [14, 5], [8, 5.5]);
      }
    },
    pig: {
      n: 'Piggy', g: 'animals', h: 16, own: '#ffa8c4',
      d: (c, k) => {
        for (const s of [-1, 1]) poly(c, dk(k, .15), [s * 14, -15], [s * 5, -11], [s * 14, -3]);
        ell(c, k, 0, 1, 16, 14); ell(c, '#ff7aa8', 0, 4.5, 6.8, 4.8);
        ell(c, dk(k, .5), -2.5, 4.5, 1.3, 1.8); ell(c, dk(k, .5), 2.5, 4.5, 1.3, 1.8);
        face(c, 0, -3, 6.2, 2.1);
      }
    },
    chick: {
      n: 'Chick', g: 'animals', h: 15, own: '#ffe04a',
      d: (c, k) => {
        ell(c, k, 0, -14, 3.5, 5, .2); ell(c, k, 3, -13, 3, 4.5, -.3);
        ell(c, k, 0, 1, 15, 14); ell(c, dk(k, .1), -12, 3, 4, 6, -.3); ell(c, dk(k, .1), 12, 3, 4, 6, .3);
        face(c, 0, -2, 5.6, 2.2); poly(c, '#ff8a2a', [-3, 2], [3, 2], [0, 7]);
      }
    },
    penguin: {
      n: 'Penguin', g: 'animals', h: 15, own: '#2c3658',
      d: (c, k) => {
        ell(c, k, 0, 0, 15, 16); ell(c, '#fffaf0', 0, 3, 11, 12);
        poly(c, k, [-10, -14], [10, -14], [0, -3]);
        face(c, 0, -3, 5.4, 2.1); poly(c, '#ff982e', [-3.5, 1], [3.5, 1], [0, 6]);
      }
    },
    whale: {
      n: 'Whale', g: 'animals', h: 18, own: '#3c98e8',
      d: (c, k) => {
        poly(c, dk(k, .2), [-11, 0], [-20, -10], [-16, 0], [-20, 10]);
        ell(c, k, 2, 1, 16, 12); ell(c, '#fff8ea', 5, 7, 11, 5);
        ell(c, INK, 11, -1, 2.2); ell(c, '#fff', 11.7, -1.7, .8);
        ln(c, '#9ce8ff', 2.2, [2, -11], [2, -18]); ln(c, '#9ce8ff', 2, [2, -17], [-3, -20]); ln(c, '#9ce8ff', 2, [2, -17], [7, -20]);
      }
    },
    turtle: {
      n: 'Turtle', g: 'animals', h: 17, own: '#48a85a',
      d: (c, k) => {
        ell(c, lt(k, .25), 14, -1, 6.2, 5.2); ell(c, INK, 16, -2.5, 1.6);
        ell(c, lt(k, .25), -8, 10, 4.5, 3); ell(c, lt(k, .25), 6, 10, 4.5, 3);
        ell(c, dk(k, .25), -1, 0, 13, 11); ell(c, k, -1, -1, 10, 8.5);
        ln(c, dk(k, .4), 1.6, [-7, -2], [5, -2]); ln(c, dk(k, .4), 1.6, [-1, -9], [-1, 7]);
      }
    },
    snail: {
      n: 'Snail', g: 'animals', h: 17, own: '#e88a5a',
      d: (c, k) => {
        ell(c, '#f4d4a4', 2, 8, 16, 5.5); ell(c, '#f4d4a4', 14, 1, 5.2, 8);
        ln(c, '#f4d4a4', 2.2, [13, -5], [11, -13]); ln(c, '#f4d4a4', 2.2, [16, -5], [18, -13]);
        ell(c, INK, 11, -13, 1.6); ell(c, INK, 18, -13, 1.6);
        ell(c, k, -3, -1, 11.5); c.strokeStyle = '#fff3d8cc'; c.lineWidth = 2; c.beginPath(); c.arc(-3, -1, 6.5, .4, 5.5); c.stroke();
      }
    },
    butterfly: {
      n: 'Butterfly', g: 'animals', h: 17, own: '#c868e8',
      d: (c, k) => {
        for (const s of [-1, 1]) {
          ell(c, k, s * 10, -5, 9, 8, s * -.3); ell(c, lt(k, .35), s * 8, 7, 7, 6, s * .3);
          ell(c, '#ffd66b', s * 10, -5, 3.2);
        }
        ell(c, INK, 0, 1, 3, 12); ln(c, INK, 1.6, [-1, -10], [-5, -16]); ln(c, INK, 1.6, [1, -10], [5, -16]);
      }
    },
    octopus: {
      n: 'Octopus', g: 'animals', h: 16, own: '#e85a8a',
      d: (c, k) => {
        for (const x of [-11, -4, 4, 11]) ell(c, dk(k, .15), x, 10, 3.6, 6.5, x * .03);
        ell(c, k, 0, -2, 14, 13); ell(c, lt(k, .45), -5, -7, 3.5, 2, -.5);
        face(c, 0, -1, 5.5, 2.3); smile(c, 0, 3, 2.8);
      }
    },
    hedgehog: {
      n: 'Hedgehog', g: 'animals', h: 17, own: '#8a5a38',
      d: (c, k) => {
        star(c, dk(k, .3), 16, .74);
        ell(c, '#f2d4a8', 4, 2, 12, 10);
        face(c, 5, -1, 4.5, 2); ell(c, INK, 14, 2, 2.4);
      }
    },
    koala: {
      n: 'Koala', g: 'animals', h: 17, own: '#98a6b8',
      d: (c, k) => {
        for (const s of [-1, 1]) { ell(c, k, s * 13, -7, 7.2); ell(c, '#fff8ea', s * 13, -7, 4); }
        ell(c, k, 0, 1, 14, 13); face(c, 0, -1, 6, 2.1); ell(c, INK, 0, 3, 3.4, 5.2);
      }
    },
    sheep: {
      n: 'Sheep', g: 'animals', h: 16, own: '#fff8ea',
      d: (c, k) => {
        for (let i = 0; i < 8; i++) ell(c, k, Math.cos(i * .785) * 11, Math.sin(i * .785) * 10, 6.5);
        ell(c, '#443a54', 0, 2, 10, 9); ell(c, '#443a54', -11, -1, 4.5, 3, -.4); ell(c, '#443a54', 11, -1, 4.5, 3, .4);
        ell(c, '#fff', -4, 0, 2.2); ell(c, '#fff', 4, 0, 2.2); ell(c, INK, -4, 0, 1.1); ell(c, INK, 4, 0, 1.1);
        ell(c, k, 0, -7, 7, 4.5);
      }
    },
    lion: {
      n: 'Lion', g: 'animals', h: 17, own: '#f5b832',
      d: (c, k) => {
        star(c, '#c46224', 17, .76);
        ell(c, k, 0, 1, 12, 11); face(c, 0, -1, 5, 2); poly(c, '#8a3e1a', [-2.5, 2], [2.5, 2], [0, 5.5]); smile(c, 0, 5, 2.8);
      }
    },
    elephant: {
      n: 'Elephant', g: 'animals', h: 18, own: '#88b4dc',
      d: (c, k) => {
        for (const s of [-1, 1]) { ell(c, dk(k, .15), s * 13, 0, 7.5, 11); ell(c, '#ffc4d8', s * 13, 1, 4.2, 7); }
        ell(c, k, 0, 0, 13, 12); face(c, 0, -2, 5.2, 2);
        ln(c, k, 5.5, [0, 3], [0, 12], [5, 13]);
      }
    },
    dino: {
      n: 'Dinosaur', g: 'animals', h: 17, own: '#58b862',
      d: (c, k) => {
        for (const [x, y] of [[-11, -9], [-5, -13], [2, -13]]) poly(c, '#ffd02e', [x - 3, y + 4], [x, y - 3], [x + 3, y + 4]);
        ell(c, k, -2, 3, 14, 11); ell(c, k, 8, -5, 9, 8); ell(c, lt(k, .5), -2, 8, 9, 4.5);
        ell(c, '#fff', 10, -7, 3); ell(c, INK, 11, -7, 1.7); smile(c, 12, -2, 3);
      }
    },

    // --- 16 more TREASURE beads (total treasure = 24) ---
    unicorn: {
      n: 'Unicorn', g: 'treasure', h: 17, own: '#fff8fc',
      d: (c, k) => {
        poly(c, '#ffd02e', [-3, -10], [0, -22], [3, -10]);
        ell(c, '#ff8ac8', -9, -7, 5, 7, -.4); ell(c, '#8ad8ff', -11, 1, 4.5, 6, -.2);
        ell(c, k, 0, 1, 14, 13); ell(c, '#ffd8ea', 7, 4, 7, 5);
        ell(c, INK, 4, -2, 2.2); ell(c, '#fff', 4.6, -2.6, .8); smile(c, 8, 5, 2.6);
      }
    },
    crystal: {
      n: 'Magic crystal', g: 'treasure', h: 14, own: '#a868ff',
      d: (c, k) => {
        poly(c, dk(k, .3), [0, -17], [11, -5], [9, 13], [0, 17], [-9, 13], [-11, -5]);
        poly(c, k, [0, -17], [11, -5], [0, 17], [-11, -5]);
        poly(c, lt(k, .55), [0, -17], [-11, -5], [-2, 0]);
        poly(c, '#ffffffaa', [0, -14], [4, -5], [0, -2]);
      }
    },
    mermaid: {
      n: 'Mermaid tail', g: 'treasure', h: 17, own: '#28c4b8',
      d: (c, k) => {
        poly(c, '#ff7ab8', [-16, -2], [-2, -10], [-2, 10]);
        c.fillStyle = k; c.beginPath(); c.moveTo(-4, -8); c.quadraticCurveTo(10, -10, 18, 0); c.quadraticCurveTo(10, 10, -4, 8); c.closePath(); c.fill();
        poly(c, '#7ce8e0', [-16, -12], [-6, -4], [-14, 0]); poly(c, '#7ce8e0', [-16, 12], [-6, 4], [-14, 0]);
        c.strokeStyle = '#ffffff88'; c.lineWidth = 1.6; for (const x of [0, 6]) { c.beginPath(); c.arc(x, 0, 4.5, -1.2, 1.2); c.stroke(); }
      }
    },
    castle: {
      n: 'Little castle', g: 'treasure', h: 16, own: '#e8d8ff',
      d: (c, k) => {
        c.fillStyle = k; c.fillRect(-14, -4, 28, 17); c.fillRect(-15, -11, 8, 24); c.fillRect(7, -11, 8, 24);
        poly(c, '#ff6f91', [-16, -11], [-11, -19], [-6, -11]); poly(c, '#ff6f91', [6, -11], [11, -19], [16, -11]);
        poly(c, '#ffd02e', [-5, -4], [0, -15], [5, -4]);
        c.fillStyle = '#5c3c8a'; c.beginPath(); c.arc(0, 13, 5, Math.PI, 0); c.fill();
      }
    },
    ufo: {
      n: 'Flying saucer', g: 'treasure', h: 18, own: '#98a8c8',
      d: (c, k) => {
        ell(c, '#88f0ff', 0, -5, 9, 9); ell(c, '#ffffffaa', -3, -9, 3, 2, -.4);
        ell(c, dk(k, .3), 0, 3, 18, 6.5); ell(c, k, 0, 1, 18, 5.5);
        for (const [x, q] of [[-11, '#ffd02e'], [0, '#ff6f91'], [11, '#7cf08a']]) ell(c, q, x, 2, 2.4);
      }
    },
    compass: {
      n: 'Compass', g: 'treasure', h: 15, own: '#ffd02e',
      d: (c, k) => {
        ell(c, dk(k, .35), 0, 1.5, 15); ell(c, k, 0, 0, 15); ell(c, '#fffaf0', 0, 0, 11.5);
        poly(c, '#e8443c', [0, -10], [3.5, 0], [-3.5, 0]); poly(c, '#2f8ff0', [0, 10], [3.5, 0], [-3.5, 0]);
        ell(c, k, 0, 0, 2.5);
      }
    },
    teapot: {
      n: 'Teapot', g: 'treasure', h: 17, own: '#48b8c8',
      d: (c, k) => {
        c.strokeStyle = k; c.lineWidth = 3.2; c.beginPath(); c.arc(11, 1, 6, -1.3, 1.3); c.stroke();
        ln(c, k, 4.2, [-10, 3], [-17, -5]);
        ell(c, glow(c, 0, 2, 13, lt(k, .5), k, dk(k)), 0, 2, 12.5, 11);
        ell(c, '#ffd02e', 0, -10, 4, 3); ell(c, '#fff8ea', -4, 0, 3); ell(c, '#ff6f91', -4, 0, 1.6);
      }
    },
    cupcake: {
      n: 'Cupcake', g: 'treasure', h: 15, own: '#ff88b8',
      d: (c, k) => {
        poly(c, '#e8a858', [-11, 1], [11, 1], [8, 14], [-8, 14]);
        ln(c, '#c47c2e', 1.5, [-5, 2], [-4, 13]); ln(c, '#c47c2e', 1.5, [0, 2], [0, 13]); ln(c, '#c47c2e', 1.5, [5, 2], [4, 13]);
        ell(c, k, 0, -2, 13, 8); ell(c, lt(k, .3), 0, -7, 9, 6);
        ell(c, '#e8443c', 0, -13, 3.6); ell(c, '#fff', -1, -14, 1.1);
      }
    },
    comet: {
      n: 'Shooting star', g: 'treasure', h: 17, own: '#ffd02e',
      d: (c, k) => {
        ln(c, '#7ce8ff', 4, [-16, 4], [2, -2]); ln(c, '#ff88c0', 3, [-15, -3], [1, -4]); ln(c, '#fff8aa', 2.4, [-13, 9], [3, 2]);
        c.save(); c.translate(6, -1); star(c, k, 11); star(c, '#fff', 4.5); c.restore();
      }
    },
    lanternT: {
      n: 'Paper lantern', g: 'treasure', h: 15, own: '#ff5a48',
      d: (c, k) => {
        c.fillStyle = '#ffd02e'; c.fillRect(-5, -15, 10, 4); c.fillRect(-5, 11, 10, 4);
        ell(c, glow(c, 0, 0, 14, '#ffe888', k, dk(k, .3)), 0, 0, 13, 12);
        c.strokeStyle = '#ffd02eaa'; c.lineWidth = 1.6;
        for (const r of [4.5, 9]) { c.beginPath(); c.ellipse(0, 0, r, 12, 0, 0, 7); c.stroke(); }
        ln(c, '#ffd02e', 2.2, [0, 14], [0, 18]);
      }
    },
    chest: {
      n: 'Treasure chest', g: 'treasure', h: 16, own: '#b4642e',
      d: (c, k) => {
        c.fillStyle = k; c.beginPath(); c.roundRect(-15, -11, 30, 23, 5); c.fill();
        c.fillStyle = dk(k, .25); c.fillRect(-15, -1, 30, 3);
        c.fillStyle = '#ffd02e'; c.fillRect(-15, -11, 4, 23); c.fillRect(11, -11, 4, 23);
        c.fillStyle = '#ffd02e'; c.beginPath(); c.roundRect(-4, -4, 8, 8, 2); c.fill();
        ell(c, INK, 0, 0, 1.5);
      }
    },
    wand: {
      n: 'Fairy wand', g: 'treasure', h: 17, own: '#ff7ac4',
      d: (c, k) => {
        ln(c, '#ffd02e', 3.4, [-16, 12], [4, -4]);
        c.save(); c.translate(6, -5); star(c, k, 11); star(c, '#fff6c8', 5); c.restore();
        ell(c, '#7ce8ff', -10, -6, 2); ell(c, '#ffd02e', 14, 7, 2);
      }
    },
    globe: {
      n: 'Snow globe', g: 'treasure', h: 15, own: '#7cd8ff',
      d: (c, k) => {
        ell(c, glow(c, 0, -2, 13, '#fff', k, '#2a68a8'), 0, -2, 13);
        poly(c, '#3f9f4b', [0, -10], [6, 4], [-6, 4]);
        for (const [x, y] of [[-7, -6], [6, -7], [-5, 1], [7, -1], [0, -12]]) ell(c, '#fff', x, y, 1.4);
        c.fillStyle = '#a85a32'; c.beginPath(); c.roundRect(-10, 7, 20, 8, 3); c.fill();
      }
    },
    icecream: {
      n: 'Ice cream', g: 'treasure', h: 15, own: '#ff9ec8',
      d: (c, k) => {
        poly(c, '#e8a858', [-9, -1], [9, -1], [0, 16]);
        ell(c, '#fff8ea', -5, -4, 6.5); ell(c, '#7ce8c8', 5, -4, 6.5); ell(c, k, 0, -10, 7);
        ell(c, '#e8443c', 0, -16, 2.5);
      }
    },
    balloon: {
      n: 'Hot balloon', g: 'treasure', h: 15, own: '#ff6e4a',
      d: (c, k) => {
        ell(c, k, 0, -4, 13, 12);
        c.save(); c.beginPath(); c.ellipse(0, -4, 13, 12, 0, 0, 7); c.clip();
        ell(c, '#ffd02e', 0, -4, 7, 13); ell(c, '#2f8ff0', 0, -4, 2.5, 13);
        c.restore();
        ln(c, '#8a5a30', 1.6, [-5, 7], [-4, 12]); ln(c, '#8a5a30', 1.6, [5, 7], [4, 12]);
        c.fillStyle = '#c47c3a'; c.beginPath(); c.roundRect(-5, 11, 10, 6, 2); c.fill();
      }
    },
    potion: {
      n: 'Star bottle', g: 'treasure', h: 15, own: '#64d8ff',
      d: (c, k) => {
        c.fillStyle = '#c47c3a'; c.fillRect(-3.5, -17, 7, 5);
        c.fillStyle = '#dff6ff'; c.fillRect(-5, -13, 10, 5);
        ell(c, glow(c, 0, 3, 12, '#fff', k, '#5842c8'), 0, 3, 12, 11);
        c.save(); c.translate(0, 3); star(c, '#ffd66b', 6); c.restore();
        ell(c, '#ffffffaa', -5, -1, 2.5, 4, .3);
      }
    },
  };
}
