// Seventy-six more toys, clay shapes, paper cut-outs and bits of scenery.
export function makeMoreProps({ lump, ball, slab, poly, line, dot, face, dark, light, INK, TAU }) {
  const starPts = (n, r1, r2) => Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? r2 : r1, a = i * Math.PI / n;
    return [Math.sin(a) * r, -Math.cos(a) * r];
  });
  const LOOKS = {
    bunny: {
      w: 11, hand: '#fff6e4', shoe: '#fff6e4',
      body: (c, col) => { ball(c, col, 0, 6, 22, 26); ball(c, light(col, .55), 0, 10, 12, 16); },
      head: (c, col, e) => {
        for (const s of [-1, 1]) {
          lump(c, col, () => c.ellipse(s * 12, -52, 8, 22, s * .14, 0, TAU), [s * 12 - 12, -74, 24, 44]);
          lump(c, '#ffb4c8', () => c.ellipse(s * 12, -51, 4.2, 14, s * .14, 0, TAU), [s * 12 - 6, -66, 12, 30]);
        }
        ball(c, col, 0, -20, 24, 21); face(c, 0, -22, 9, e, 4.4); dot(c, '#ff8fa8', 0, -14, 3);
      },
    },
    cat: {
      w: 10, hand: '#fff6e4', shoe: '#fff6e4',
      back: (c, col) => { line(c, col, 9, [14, 22], [38, 12], [44, -8]); },
      body: (c, col) => { ball(c, col, 0, 6, 20, 26); ball(c, light(col, .5), 0, 10, 11, 16); },
      head: (c, col, e) => {
        for (const s of [-1, 1]) {
          poly(c, col, [[s * 6, -36], [s * 22, -52], [s * 22, -26]]);
          poly(c, '#ffb4c8', [[s * 10, -35], [s * 19, -45], [s * 19, -30]]);
        }
        ball(c, col, 0, -20, 24, 20); face(c, 0, -22, 9, e, 4.2);
        dot(c, '#ff8fa8', 0, -14, 2.8);
        for (const s of [-1, 1]) { line(c, INK, 1.4, [s * 16, -15], [s * 30, -18]); line(c, INK, 1.4, [s * 16, -11], [s * 30, -10]); }
      },
    },
    astro: {
      w: 12, shoe: '#5b5f7d', hand: '#ffd23f',
      back: (c) => { slab(c, '#d8dce8', -24, -18, 48, 42, 10); },
      body: (c, col) => { slab(c, col, -22, -20, 44, 48, 12); slab(c, '#4aa8f0', -12, -8, 24, 16, 4); dot(c, '#ff6b5e', -5, 0, 3); dot(c, '#6fd06a', 5, 0, 3); },
      head: (c, col, e) => { ball(c, col, 0, -22, 27, 25); ball(c, '#2d3566', 0, -22, 20, 16); face(c, 0, -24, 8, e, 4); c.strokeStyle = '#ffffff80'; c.lineWidth = 3; c.beginPath(); c.arc(0, -22, 15, 3.6, 4.5); c.stroke(); },
    },
    wizard: {
      w: 10, shoe: '#4a3568', hand: '#ffe2bd',
      body: (c, col) => {
        lump(c, col, () => { c.moveTo(-16, -22); c.lineTo(16, -22); c.lineTo(26, 32); c.quadraticCurveTo(0, 38, -26, 32); c.closePath(); }, [-26, -22, 52, 60]);
        dot(c, '#ffd23f', -8, 4, 3); dot(c, '#ffd23f', 10, 14, 3); dot(c, '#ffd23f', 0, -6, 3.5);
      },
      head: (c, col, e) => {
        ball(c, '#ffe2bd', 0, -18, 21, 20);
        ball(c, '#fff6e4', 0, -2, 15, 11);
        face(c, 0, -22, 8, e, 4);
        ball(c, dark(col, .1), 0, -34, 32, 7);
        poly(c, col, [[-20, -35], [4, -74], [20, -35]]);
        dot(c, '#ffd23f', 0, -52, 4);
      },
    },
    knight: {
      w: 11, shoe: '#4b5068', hand: '#8f95b3',
      back: (c) => { poly(c, '#e04a5a', [[-14, -18], [14, -18], [24, 34], [-24, 34]]); },
      body: (c, col) => { slab(c, col, -21, -20, 42, 46, 9); slab(c, '#ffd23f', -6, -12, 12, 26, 3); slab(c, '#ffd23f', -13, -4, 26, 10, 3); },
      head: (c, col, e) => {
        poly(c, '#ff5f6a', [[-4, -44], [0, -66], [14, -50]]);
        slab(c, col, -22, -42, 44, 38, 12);
        slab(c, '#2d2848', -16, -30, 32, 15, 5);
        face(c, 0, -24, 8, e, 3.8);
      },
    },
    dinopal: {
      w: 12, shoe: '#4a7a4a', hand: '#6fd06a',
      back: (c, col) => { poly(c, col, [[10, 16], [42, 28], [14, 34]]); },
      body: (c, col) => { ball(c, col, 0, 6, 23, 27); ball(c, light(col, .5), 0, 10, 13, 17); },
      head: (c, col, e) => {
        for (const [x, y] of [[-12, -40], [0, -45], [12, -40]]) poly(c, '#ff9d3c', [[x - 5, y + 6], [x, y - 9], [x + 5, y + 6]]);
        ball(c, col, 0, -20, 25, 21); face(c, 0, -22, 9, e, 4.4);
      },
    },
    panda: {
      w: 13, shoe: '#2b2840', hand: '#2b2840',
      body: (c, col) => { ball(c, col, 0, 6, 24, 27); slab(c, '#2b2840', -22, -16, 44, 14, 6); },
      head: (c, col, e) => {
        for (const s of [-1, 1]) ball(c, '#2b2840', s * 18, -38, 9);
        ball(c, col, 0, -20, 25, 22);
        for (const s of [-1, 1]) ball(c, '#2b2840', s * 10, -22, 8.5, 7);
        face(c, 0, -22, 10, e, 3.9); dot(c, INK, 0, -14, 3);
      },
    },
    alien: {
      w: 9, shoe: '#7a6cf0', hand: '#7a6cf0',
      body: (c, col) => { ball(c, col, 0, 6, 19, 25); slab(c, '#ffd23f', -16, 0, 32, 8, 4); },
      head: (c, col, e) => {
        for (const s of [-1, 1]) { line(c, col, 3.5, [s * 10, -38], [s * 18, -54]); ball(c, '#ffd23f', s * 18, -56, 5); }
        ball(c, col, 0, -20, 26, 20); face(c, 0, -22, 10, e, 4.6);
      },
    },
  };

  const KIT = {
    // 8 new bendable toys
    bunny: { n: 'Bunny', g: 'toys', c: 9, e: 0, r: 56, bend: true },
    cat: { n: 'Whiskers', g: 'toys', c: 1, e: 0, r: 56, bend: true },
    astro: { n: 'Astronaut', g: 'toys', c: 9, e: 0, r: 56, bend: true },
    wizard: { n: 'Wizard', g: 'toys', c: 6, e: 0, r: 56, bend: true },
    knight: { n: 'Knight', g: 'toys', c: 14, e: 0, r: 56, bend: true },
    dinopal: { n: 'Dino Pal', g: 'toys', c: 3, e: 0, r: 56, bend: true },
    panda: { n: 'Panda', g: 'toys', c: 9, e: 0, r: 56, bend: true },
    alien: { n: 'Zog', g: 'toys', c: 12, e: 0, r: 56, bend: true },

    // 14 new toy vehicles & animals (total toys: 11 + 22 = 33)
    train: { n: 'Train', g: 'toys', c: 0, e: 0, r: 50, d: (c, o, k) => {
      slab(c, '#39335c', 22, -38, 14, 24, 4); slab(c, k, -46, -26, 36, 48, 8); slab(c, '#cfefff', -40, -20, 24, 18, 5);
      slab(c, dark(k, .1), -14, -12, 60, 34, 8); face(c, 18, 2, 10, o.e, 3.6);
      for (const x of [-30, 4, 32]) { ball(c, '#332b4d', x, 24, 12); ball(c, '#ffd23f', x, 24, 5); }
    } },
    plane: { n: 'Plane', g: 'toys', c: 5, e: 0, r: 50, d: (c, o, k) => {
      poly(c, dark(k, .16), [[-44, -2], [-56, -26], [-30, -8]]);
      ball(c, k, 0, 2, 46, 18); slab(c, '#cfefff', 2, -12, 22, 12, 6);
      poly(c, light(k, .2), [[-10, 6], [12, 6], [2, 30], [-18, 26]]);
      slab(c, '#ffd23f', 44, -14, 6, 32, 3); face(c, 22, 0, 6, o.e, 3.2);
    } },
    bus: { n: 'Bus', g: 'toys', c: 2, e: 0, r: 50, d: (c, o, k) => {
      slab(c, k, -50, -24, 100, 48, 12);
      for (const x of [-40, -14, 12]) slab(c, '#cfefff', x, -16, 20, 18, 4);
      face(c, 36, -4, 6, o.e, 3.2);
      for (const x of [-28, 28]) { ball(c, '#332b4d', x, 24, 12); ball(c, '#fff6e4', x, 24, 5); }
    } },
    sub: { n: 'Submarine', g: 'toys', c: 2, e: 0, r: 48, d: (c, o, k) => {
      slab(c, dark(k, .15), -6, -38, 16, 24, 6); slab(c, '#ff6b5e', -48, -10, 10, 24, 4);
      ball(c, k, 2, 6, 44, 24);
      for (const x of [-14, 14]) ball(c, '#aee6ff', x, 6, 9);
      face(c, 22, 4, 6, o.e, 3);
    } },
    ufo: { n: 'Saucer', g: 'toys', c: 6, e: 0, r: 48, d: (c, o, k) => {
      ball(c, '#aee6ff', 0, -10, 26, 20); ball(c, k, 0, 6, 48, 16);
      for (const x of [-28, 0, 28]) dot(c, '#ffd23f', x, 8, 5);
      face(c, 0, -12, 8, o.e, 3.5);
    } },
    bike: { n: 'Bicycle', g: 'toys', c: 0, r: 46, d: (c, o, k) => {
      for (const x of [-28, 28]) { c.strokeStyle = '#332b4d'; c.lineWidth = 6; c.beginPath(); c.arc(x, 16, 18, 0, TAU); c.stroke(); dot(c, '#ffd23f', x, 16, 4); }
      line(c, k, 6, [-28, 16], [-6, -12], [22, -12], [28, 16]); line(c, k, 6, [-6, -12], [4, 16], [-28, 16]);
      slab(c, '#5a3a2c', -16, -18, 18, 7, 3); line(c, '#5a3a2c', 5, [18, -22], [28, -22]);
    } },
    owl: { n: 'Owl', g: 'toys', c: 8, e: 0, r: 42, d: (c, o, k) => {
      for (const s of [-1, 1]) poly(c, dark(k, .14), [[s * 10, -28], [s * 24, -44], [s * 24, -20]]);
      ball(c, k, 0, 4, 30, 34); ball(c, light(k, .45), 0, 14, 18, 20);
      poly(c, '#ffb03a', [[-6, -4], [6, -4], [0, 6]]); face(c, 0, -12, 11, o.e, 4.6);
    } },
    whale: { n: 'Whale', g: 'toys', c: 5, e: 0, r: 50, d: (c, o, k) => {
      poly(c, dark(k, .1), [[-34, 4], [-58, -14], [-48, 4], [-58, 22]]);
      ball(c, k, 4, 4, 42, 26); ball(c, '#fff6e4', 10, 20, 32, 10);
      line(c, '#aee6ff', 4, [6, -22], [0, -38]); line(c, '#aee6ff', 4, [6, -22], [14, -38]);
      face(c, 22, -2, 8, o.e, 3.6);
    } },
    octo: { n: 'Octopus', g: 'toys', c: 7, e: 0, r: 46, d: (c, o, k) => {
      for (let i = 0; i < 5; i++) line(c, dark(k, .1), 9, [-24 + i * 12, 14], [-32 + i * 16, 36]);
      ball(c, k, 0, -6, 32, 28); face(c, 0, -8, 11, o.e, 4.2);
    } },
    fox: { n: 'Fox', g: 'toys', c: 1, e: 0, r: 44, d: (c, o, k) => {
      ball(c, k, -28, 12, 22, 12); ball(c, '#fff6e4', -44, 12, 8, 7);
      ball(c, k, 0, 14, 24, 20);
      for (const s of [-1, 1]) poly(c, k, [[s * 6, -24], [s * 22, -44], [s * 22, -16]]);
      ball(c, k, 8, -12, 24, 19); ball(c, '#fff6e4', 12, -4, 16, 10);
      face(c, 10, -15, 8, o.e, 3.6); dot(c, INK, 16, -6, 3);
    } },
    snail: { n: 'Snail', g: 'toys', c: 7, e: 0, r: 44, d: (c, o, k) => {
      ball(c, '#ffe0a8', 4, 18, 40, 12);
      ball(c, k, -10, -2, 24, 24); c.strokeStyle = '#fff8'; c.lineWidth = 3; c.beginPath(); c.arc(-10, -2, 13, 0, 5); c.stroke();
      for (const x of [24, 34]) { line(c, '#ffe0a8', 3, [x, 10], [x + 4, -8]); dot(c, '#ffe0a8', x + 4, -10, 4); }
      face(c, 28, 14, 5, o.e, 2.8);
    } },
    penguin: { n: 'Penguin', g: 'toys', c: 10, e: 0, r: 42, d: (c, o, k) => {
      ball(c, '#ffb03a', -12, 34, 10, 5); ball(c, '#ffb03a', 12, 34, 10, 5);
      ball(c, k, 0, 0, 28, 36); ball(c, '#fff6e4', 0, 8, 19, 24);
      poly(c, '#ff9d3c', [[-7, -10], [7, -10], [0, -1]]); face(c, 0, -18, 9, o.e, 3.8);
    } },
    dragon: { n: 'Dragon', g: 'toys', c: 3, e: 0, r: 52, d: (c, o, k) => {
      poly(c, '#ff6b5e', [[-12, -6], [-42, -32], [-18, 8]]); poly(c, '#ff6b5e', [[2, -8], [32, -34], [12, 6]]);
      ball(c, k, -4, 10, 32, 24); ball(c, k, 22, -16, 22, 18);
      for (const s of [-1, 1]) poly(c, '#ffd23f', [[22 + s * 6, -32], [22 + s * 14, -46], [22 + s * 14, -28]]);
      face(c, 24, -18, 7, o.e, 3.6);
    } },
    sheep: { n: 'Sheep', g: 'toys', c: 9, e: 0, r: 44, d: (c, o, k) => {
      for (const x of [-18, 14]) slab(c, '#39335c', x, 14, 9, 22, 4);
      for (const [x, y, r] of [[-20, 0, 17], [0, -12, 20], [18, 0, 17], [-6, 12, 18], [10, 12, 17]]) ball(c, k, x, y, r);
      ball(c, '#39335c', 26, -6, 14, 12); face(c, 28, -8, 5, o.e, 2.8);
    } },

    // 22 new scenery bits (total bits: 11 + 22 = 33)
    sun: { n: 'Sun', g: 'bits', c: 2, e: 2, r: 44, d: (c, o, k) => {
      for (let i = 0; i < 12; i++) { const a = i * TAU / 12; line(c, '#ff9d3c', 5, [Math.cos(a) * 30, Math.sin(a) * 30], [Math.cos(a) * 42, Math.sin(a) * 42]); }
      ball(c, k, 0, 0, 28); face(c, 0, -2, 9, o.e, 3.8);
    } },
    rainbow: { n: 'Rainbow', g: 'bits', c: 0, r: 52, d: (c) => {
      for (const [col, r] of [['#ff6b5e', 46], ['#ff9d3c', 39], ['#ffd23f', 32], ['#6fd06a', 25], ['#4aa8f0', 18]]) {
        c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(0, 20, r, Math.PI, 0); c.stroke();
      }
    } },
    castle: { n: 'Castle', g: 'bits', c: 9, r: 54, d: (c, o, k) => {
      slab(c, k, -38, -14, 24, 62, 4); slab(c, k, 14, -14, 24, 62, 4); slab(c, dark(k, .08), -20, 2, 40, 46, 4);
      poly(c, '#e0566a', [[-42, -12], [-26, -42], [-10, -12]]); poly(c, '#e0566a', [[10, -12], [26, -42], [42, -12]]);
      slab(c, '#6e422a', -10, 22, 20, 26, 8);
    } },
    tent: { n: 'Tent', g: 'bits', c: 0, r: 48, d: (c, o, k) => {
      poly(c, k, [[0, -36], [46, 34], [-46, 34]]);
      poly(c, '#39335c', [[0, -2], [16, 34], [-16, 34]]);
      line(c, '#ffd23f', 4, [0, -36], [0, -48]);
    } },
    lamp: { n: 'Lamp', g: 'bits', c: 2, r: 44, d: (c, o, k) => {
      slab(c, '#8a5a34', -5, -6, 10, 46, 4); slab(c, '#8a5a34', -20, 34, 40, 10, 5);
      poly(c, k, [[-18, -36], [18, -36], [30, -4], [-30, -4]]);
    } },
    chest: { n: 'Treasure', g: 'bits', c: 8, r: 42, d: (c, o, k) => {
      slab(c, k, -34, -20, 68, 46, 10); slab(c, '#ffd23f', -34, -2, 68, 8, 2); slab(c, '#ffd23f', -8, -8, 16, 18, 4);
    } },
    cup: { n: 'Teacup', g: 'bits', c: 5, e: 2, r: 36, d: (c, o, k) => {
      c.strokeStyle = k; c.lineWidth = 7; c.beginPath(); c.arc(24, 4, 12, -1.4, 1.4); c.stroke();
      slab(c, k, -26, -16, 52, 42, 12); slab(c, '#fff6e4', -32, 24, 64, 8, 4);
      face(c, 0, 2, 8, o.e, 3.2);
    } },
    pizza: { n: 'Pizza', g: 'bits', c: 2, r: 38, d: (c, o, k) => {
      poly(c, '#e89a54', [[-32, -24], [32, -24], [0, 36]]);
      poly(c, k, [[-24, -14], [24, -14], [0, 30]]);
      for (const [x, y] of [[-8, -6], [10, -4], [0, 12]]) dot(c, '#e0423a', x, y, 5.5);
    } },
    icecream: { n: 'Ice cream', g: 'bits', c: 7, r: 42, d: (c, o, k) => {
      poly(c, '#e8a858', [[-18, 2], [18, 2], [0, 44]]);
      ball(c, k, 0, -8, 22); ball(c, '#fff6e4', 0, -24, 14); dot(c, '#e0424a', 0, -38, 6);
    } },
    apple: { n: 'Apple', g: 'bits', c: 0, e: 0, r: 34, d: (c, o, k) => {
      line(c, '#8a5a34', 5, [0, -20], [3, -34]);
      lump(c, '#58b86a', () => c.ellipse(12, -28, 10, 5, -.4, 0, TAU), [2, -34, 20, 12]);
      ball(c, k, 0, 2, 28, 26); face(c, 0, 0, 8, o.e, 3.2);
    } },
    book: { n: 'Book', g: 'bits', c: 6, r: 38, d: (c, o, k) => {
      slab(c, k, -30, -24, 60, 48, 6); slab(c, '#fff6e4', -22, -18, 48, 36, 3); slab(c, dark(k, .2), -30, -24, 12, 48, 4);
      slab(c, '#ffd23f', -4, -8, 22, 12, 3);
    } },
    gift: { n: 'Present', g: 'bits', c: 5, r: 38, d: (c, o, k) => {
      slab(c, k, -28, -18, 56, 46, 6); slab(c, '#ff6b5e', -6, -18, 12, 46, 2); slab(c, '#ff6b5e', -28, -2, 56, 12, 2);
      ball(c, '#ff6b5e', -10, -24, 10, 7); ball(c, '#ff6b5e', 10, -24, 10, 7);
    } },
    balloon: { n: 'Balloon', g: 'bits', c: 0, e: 2, r: 40, d: (c, o, k) => {
      line(c, '#fff6e4', 2.5, [0, 16], [4, 34], [-4, 50]);
      ball(c, k, 0, -10, 26, 30); poly(c, k, [[-5, 20], [5, 20], [0, 14]]);
      face(c, 0, -12, 8, o.e, 3.4);
    } },
    crown: { n: 'Crown', g: 'bits', c: 2, r: 36, d: (c, o, k) => {
      poly(c, k, [[-32, 18], [-36, -18], [-16, 0], [0, -24], [16, 0], [36, -18], [32, 18]]);
      dot(c, '#ff5f8a', 0, 4, 5); dot(c, '#4aa8f0', -18, 6, 4); dot(c, '#6fd06a', 18, 6, 4);
    } },
    hat: { n: 'Wizard hat', g: 'bits', c: 6, r: 42, d: (c, o, k) => {
      ball(c, dark(k, .15), 0, 22, 40, 10); poly(c, k, [[-26, 20], [4, -40], [26, 20]]);
      dot(c, '#ffd23f', 0, -6, 5); dot(c, '#ffd23f', -10, 8, 3.5);
    } },
    guitar: { n: 'Guitar', g: 'bits', c: 1, r: 46, d: (c, o, k) => {
      slab(c, '#8a5a34', -5, -46, 10, 42, 3); slab(c, '#5a3a24', -8, -50, 16, 12, 3);
      ball(c, k, 0, 18, 26, 22); ball(c, k, 0, 0, 18, 16); dot(c, '#39335c', 0, 8, 7);
    } },
    drum: { n: 'Drum', g: 'bits', c: 0, r: 38, d: (c, o, k) => {
      slab(c, k, -30, -14, 60, 38, 8); ball(c, '#fff6e4', 0, -14, 30, 10);
      line(c, '#ffd23f', 3, [-24, -6], [-12, 20], [0, -6], [12, 20], [24, -6]);
    } },
    flag: { n: 'Flag', g: 'bits', c: 0, r: 44, d: (c, o, k) => {
      slab(c, '#a8704a', -24, -40, 7, 84, 3); poly(c, k, [[-17, -38], [36, -22], [-17, -4]]);
    } },
    bridge: { n: 'Bridge', g: 'bits', c: 8, r: 54, d: (c, o, k) => {
      lump(c, k, () => { c.moveTo(-58, 24); c.quadraticCurveTo(0, -34, 58, 24); c.lineTo(42, 24); c.quadraticCurveTo(0, -8, -42, 24); c.closePath(); }, [-58, -14, 116, 38]);
    } },
    fence: { n: 'Fence', g: 'bits', c: 9, r: 48, d: (c, o, k) => {
      for (const x of [-38, -14, 10, 34]) slab(c, k, x - 6, -22, 12, 48, 5);
      slab(c, dark(k, .08), -46, -8, 92, 9, 3); slab(c, dark(k, .08), -46, 10, 92, 9, 3);
    } },
    sign: { n: 'Signpost', g: 'bits', c: 8, r: 44, words: 'Here', d: (c, o, k) => {
      slab(c, dark(k, .2), -5, -10, 10, 52, 3);
      const t = o.t || 'Here'; c.font = '20px "Bagel Fat One"'; const w = Math.max(66, c.measureText(t).width + 26);
      slab(c, k, -w / 2, -32, w, 34, 8);
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.scale(o.f ?? 1, 1); c.fillText(t, 0, -14);
    } },
    thought: { n: 'Thought', g: 'bits', c: 9, r: 46, words: 'Hmm...', d: (c, o, k) => {
      const t = o.t || 'Hmm...'; c.font = '20px "Bagel Fat One"'; const w = Math.max(64, c.measureText(t).width + 32);
      ball(c, k, -18, 30, 5); ball(c, k, -10, 20, 8);
      for (const [x, y, rx, ry] of [[-w * .3, 0, 20, 18], [w * .3, 0, 20, 18], [0, -8, w * .38, 22], [0, 6, w * .34, 18]]) ball(c, k, x, y, rx, ry);
      c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.scale(o.f ?? 1, 1); c.fillText(t, 0, -1);
    } },

    // 12 new clay shapes (total clay: 6 + 12 = 18)
    claycat: { n: 'Clay cat', g: 'clay', c: 1, e: 0, r: 38, d: (c, o, k) => {
      poly(c, k, [[-26, -12], [-22, -36], [-6, -22]]); poly(c, k, [[26, -12], [22, -36], [6, -22]]);
      ball(c, k, 0, 4, 32, 26); face(c, 0, -2, 10, o.e, 4.2);
    } },
    claydog: { n: 'Clay dog', g: 'clay', c: 8, e: 0, r: 38, d: (c, o, k) => {
      ball(c, dark(k, .18), -30, 4, 11, 22); ball(c, dark(k, .18), 30, 4, 11, 22);
      ball(c, k, 0, 2, 30, 26); face(c, 0, -4, 10, o.e, 4.2); dot(c, INK, 0, 6, 4);
    } },
    claystar: { n: 'Clay star', g: 'clay', c: 2, e: 2, r: 36, d: (c, o, k) => {
      poly(c, k, starPts(5, 36, 18)); face(c, 0, 0, 8, o.e, 3.6);
    } },
    clayheart: { n: 'Clay heart', g: 'clay', c: 0, e: 2, r: 36, d: (c, o, k) => {
      lump(c, k, () => { c.moveTo(0, 32); c.bezierCurveTo(-56, -8, -24, -40, 0, -14); c.bezierCurveTo(24, -40, 56, -8, 0, 32); }, [-38, -32, 76, 64]);
      face(c, 0, -2, 9, o.e, 3.6);
    } },
    claysnail: { n: 'Clay swirl', g: 'clay', c: 6, r: 34, d: (c, o, k) => {
      ball(c, k, 0, 0, 30); c.strokeStyle = light(k, .45); c.lineWidth = 6; c.lineCap = 'round'; c.beginPath();
      for (let i = 0; i < 24; i++) { const a = i * .45, r = i * 1.05; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.stroke();
    } },
    clayblob: { n: 'Blobby', g: 'clay', c: 4, e: 0, r: 38, d: (c, o, k) => {
      lump(c, k, () => { c.moveTo(-36, 26); c.quadraticCurveTo(-40, -18, 0, -34); c.quadraticCurveTo(40, -18, 36, 26); c.quadraticCurveTo(0, 34, -36, 26); }, [-38, -34, 76, 68]);
      face(c, 0, -4, 11, o.e, 4.6);
    } },
    claycone: { n: 'Clay cone', g: 'clay', c: 1, r: 34, d: (c, o, k) => { poly(c, k, [[0, -36], [30, 28], [-30, 28]]); } },
    clayring: { n: 'Clay ring', g: 'clay', c: 7, r: 34, d: (c, o, k) => {
      c.strokeStyle = k; c.lineWidth = 18; c.beginPath(); c.arc(0, 0, 22, 0, TAU); c.stroke();
      c.strokeStyle = '#ffffff44'; c.lineWidth = 4; c.beginPath(); c.arc(-2, -2, 22, 3.4, 5.2); c.stroke();
    } },
    claycube: { n: 'Clay cube', g: 'clay', c: 5, r: 32, d: (c, o, k) => { slab(c, k, -26, -26, 52, 52, 12); } },
    claytwist: { n: 'Clay twist', g: 'clay', c: 3, r: 36, d: (c, o, k) => {
      for (let i = 0; i < 4; i++) ball(c, i % 2 ? light(k, .25) : k, -24 + i * 16, Math.sin(i * 1.5) * 10, 14);
    } },
    clayhat: { n: 'Clay beanie', g: 'clay', c: 0, r: 34, d: (c, o, k) => {
      ball(c, light(k, .4), 0, -26, 10); lump(c, k, () => { c.arc(0, 10, 30, Math.PI, 0); c.closePath(); }, [-30, -20, 60, 30]); slab(c, dark(k, .15), -34, 6, 68, 12, 6);
    } },
    clayfoot: { n: 'Clay boot', g: 'clay', c: 2, r: 34, d: (c, o, k) => {
      slab(c, k, -18, -30, 24, 46, 8); ball(c, k, 6, 16, 26, 14);
    } },

    // 20 new paper cut-outs (total paper: 10 + 20 = 30)
    diamond: { n: 'Diamond', g: 'paper', c: 5, r: 34, d: (c, o, k) => poly(c, k, [[0, -36], [28, 0], [0, 36], [-28, 0]], true) },
    oval: { n: 'Oval', g: 'paper', c: 7, r: 34, d: (c, o, k) => lump(c, k, () => c.ellipse(0, 0, 38, 24, 0, 0, TAU), [-38, -24, 76, 48], true) },
    arch: { n: 'Arch', g: 'paper', c: 1, r: 36, d: (c, o, k) => lump(c, k, () => { c.moveTo(-32, 30); c.lineTo(-32, -2); c.arc(0, -2, 32, Math.PI, 0); c.lineTo(32, 30); c.closePath(); }, [-32, -34, 64, 64], true) },
    crescent: { n: 'Crescent', g: 'paper', c: 2, r: 34, d: (c, o, k) => lump(c, k, () => { c.arc(0, 0, 32, .5, TAU - .5); c.arc(12, 0, 26, TAU - .7, .7, true); c.closePath(); }, [-32, -32, 64, 64], true) },
    drop: { n: 'Raindrop', g: 'paper', c: 5, r: 34, d: (c, o, k) => lump(c, k, () => { c.moveTo(0, -36); c.bezierCurveTo(28, -4, 30, 34, 0, 34); c.bezierCurveTo(-30, 34, -28, -4, 0, -36); }, [-26, -36, 52, 70], true) },
    petal: { n: 'Petal', g: 'paper', c: 7, r: 34, d: (c, o, k) => lump(c, k, () => { c.moveTo(0, -34); c.quadraticCurveTo(28, -4, 0, 34); c.quadraticCurveTo(-28, -4, 0, -34); }, [-24, -34, 48, 68], true) },
    arrow: { n: 'Arrow', g: 'paper', c: 0, r: 36, d: (c, o, k) => poly(c, k, [[-36, -10], [4, -10], [4, -26], [38, 0], [4, 26], [4, 10], [-36, 10]], true) },
    hex: { n: 'Hexagon', g: 'paper', c: 4, r: 34, d: (c, o, k) => poly(c, k, Array.from({ length: 6 }, (_, i) => [Math.cos(i * TAU / 6) * 34, Math.sin(i * TAU / 6) * 34]), true) },
    cross: { n: 'Plus', g: 'paper', c: 3, r: 34, d: (c, o, k) => poly(c, k, [[-11, -32], [11, -32], [11, -11], [32, -11], [32, 11], [11, 11], [11, 32], [-11, 32], [-11, 11], [-32, 11], [-32, -11], [-11, -11]], true) },
    ring: { n: 'Paper ring', g: 'paper', c: 6, r: 34, d: (c, o, k) => { c.strokeStyle = k; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, 26, 0, TAU); c.stroke(); } },
    spiral: { n: 'Swirl', g: 'paper', c: 7, r: 34, d: (c, o, k) => { c.strokeStyle = k; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < 34; i++) { const a = i * .42, r = i * 1.0; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.stroke(); } },
    burst: { n: 'Starburst', g: 'paper', c: 2, r: 36, d: (c, o, k) => poly(c, k, starPts(8, 38, 20), true) },
    banner: { n: 'Bunting', g: 'paper', c: 0, r: 48, d: (c, o, k) => { line(c, '#fff6e4', 3, [-54, -18], [0, -6], [54, -18]); for (let i = -2; i <= 2; i++) poly(c, i % 2 ? '#ffd23f' : k, [[i * 22 - 9, -14 + Math.abs(i) * -1], [i * 22 + 9, -14 + Math.abs(i) * -1], [i * 22, 14]], true); } },
    crownp: { n: 'Paper crown', g: 'paper', c: 2, r: 34, d: (c, o, k) => poly(c, k, [[-34, 20], [-34, -18], [-16, 2], [0, -22], [16, 2], [34, -18], [34, 20]], true) },
    cloudp: { n: 'Paper cloud', g: 'paper', c: 9, r: 40, d: (c, o, k) => lump(c, k, () => { c.arc(-20, 6, 16, 0, TAU); c.arc(0, -4, 20, 0, TAU); c.arc(22, 6, 16, 0, TAU); c.rect(-22, 4, 44, 18); }, [-38, -24, 76, 46], true) },
    housep: { n: 'Paper house', g: 'paper', c: 1, r: 38, d: (c, o, k) => poly(c, k, [[-28, 30], [-28, -4], [-36, -4], [0, -34], [36, -4], [28, -4], [28, 30]], true) },
    treep: { n: 'Paper tree', g: 'paper', c: 3, r: 40, d: (c, o, k) => { poly(c, '#8a5a34', [[-7, 16], [7, 16], [7, 38], [-7, 38]], true); poly(c, k, [[0, -40], [32, 18], [-32, 18]], true); } },
    birdp: { n: 'Paper bird', g: 'paper', c: 5, r: 36, d: (c, o, k) => poly(c, k, [[-34, -6], [-10, -20], [10, -10], [34, -22], [20, 12], [-8, 20], [-26, 10]], true) },
    fishp: { n: 'Paper fish', g: 'paper', c: 1, r: 38, d: (c, o, k) => poly(c, k, [[-40, -18], [-18, 0], [-40, 18], [-22, 4], [10, 22], [38, 0], [10, -22], [-22, -4]], true) },
    splatp: { n: 'Paper splat', g: 'paper', c: 7, r: 36, d: (c, o, k) => poly(c, k, Array.from({ length: 16 }, (_, i) => { const a = i * TAU / 16, r = i % 2 ? 20 : 34 + (i % 4) * 2; return [Math.cos(a) * r, Math.sin(a) * r]; }), true) },
  };

  return { LOOKS, KIT };
}
