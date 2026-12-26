// 12 ready-made starter animations for Flipbook. Each generates 640x480 webp frames kids can watch and draw right on top of!
const W = 640, H = 480, BG = '#fffdf6';
function render(n, draw) {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d');
  return Array.from({ length: n }, (_, i) => {
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.fillStyle = BG;
    x.fillRect(0, 0, W, H);
    x.lineCap = x.lineJoin = 'round';
    draw(x, i, n);
    return c.toDataURL('image/webp', .75);
  });
}

const el = (x, cx, cy, rx, ry = rx, rot = 0) => { x.beginPath(); x.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), rot, 0, Math.PI * 2); };

export const STARTERS = [
  {
    id: 'ball',
    name: 'Bouncing Ball',
    rate: 10,
    make: () => render(12, (x, i, n) => {
      const k = Math.abs(Math.sin((i / n) * Math.PI));
      const sq = k < .15 ? .72 : 1;
      x.strokeStyle = '#20223a'; x.lineWidth = 7;
      x.beginPath(); x.moveTo(60, 412); x.lineTo(580, 412); x.stroke();
      x.fillStyle = '#00000018';
      el(x, 320, 412, 46 - k * 20, 10); x.fill();
      x.fillStyle = '#e2332b';
      el(x, 320, 368 - k * 245 + (1 - sq) * 30, 44 / sq, 44 * sq); x.fill(); x.stroke();
      x.fillStyle = '#ffffff88';
      el(x, 305, 352 - k * 245 + (1 - sq) * 26, 12, 8, -.4); x.fill();
    }),
  },
  {
    id: 'bunny',
    name: 'Hopping Bunny',
    rate: 9,
    make: () => render(12, (x, i, n) => {
      const u = i / n, hop = Math.abs(Math.sin(u * Math.PI * 2)), bx = 100 + u * 440, by = 345 - hop * 125;
      x.fillStyle = '#8fd14a'; x.beginPath(); x.moveTo(0, 395); x.quadraticCurveTo(320, 355, 640, 395); x.lineTo(640, 480); x.lineTo(0, 480); x.fill();
      x.strokeStyle = '#20223a'; x.lineWidth = 6;
      const earA = -.25 + hop * .45;
      x.fillStyle = '#ffd6ea';
      x.save(); x.translate(bx, by);
      el(x, -36, 16, 14); x.fill(); x.stroke();
      x.save(); x.translate(-10, -40); x.rotate(earA); el(x, 0, -24, 11, 28); x.fill(); x.stroke(); x.restore();
      x.save(); x.translate(10, -40); x.rotate(earA - .25); el(x, 0, -24, 11, 28); x.fill(); x.stroke(); x.restore();
      el(x, 0, 8, 38, 30); x.fill(); x.stroke();
      el(x, 22, -24, 24, 22); x.fill(); x.stroke();
      x.fillStyle = '#20223a'; el(x, 30, -28, 4); x.fill();
      x.fillStyle = '#ff6a8a'; el(x, 42, -20, 4); x.fill();
      x.restore();
    }),
  },
  {
    id: 'flower',
    name: 'Blooming Flower',
    rate: 7,
    make: () => render(12, (x, i, n) => {
      const u = i / (n - 1);
      x.fillStyle = '#8a5a34'; x.fillRect(0, 395, W, 85);
      x.fillStyle = '#ffd23f'; el(x, 540, 88, 42); x.fill();
      const sh = u * 230, topY = 395 - sh;
      x.strokeStyle = '#1f9e63'; x.lineWidth = 10;
      x.beginPath(); x.moveTo(320, 395); x.quadraticCurveTo(320 + Math.sin(u * 4) * 18, 395 - sh * .5, 320, topY); x.stroke();
      if (u > .25) {
        x.fillStyle = '#5fae5a';
        const ls = Math.min(1, (u - .25) * 2.5);
        el(x, 320 - 30 * ls, 330, 30 * ls, 14 * ls, -.4); x.fill();
        el(x, 320 + 30 * ls, 300, 30 * ls, 14 * ls, .4); x.fill();
      }
      if (u > .4) {
        const b = Math.min(1, (u - .4) / .6);
        x.strokeStyle = '#20223a'; x.lineWidth = 4;
        for (let k = 0; k < 8; k++) {
          const a = k * Math.PI / 4 + b * .4;
          x.fillStyle = k % 2 ? '#ff6b9d' : '#ff9ac4';
          el(x, 320 + Math.cos(a) * 42 * b, topY + Math.sin(a) * 42 * b, 24 * b, 15 * b, a); x.fill(); x.stroke();
        }
        x.fillStyle = '#ffc926'; el(x, 320, topY, 24 * b); x.fill(); x.stroke();
      }
    }),
  },
  {
    id: 'rocket',
    name: 'Rocket Liftoff',
    rate: 10,
    make: () => render(12, (x, i, n) => {
      const u = i / (n - 1);
      x.fillStyle = '#1d2350'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#fff';
      for (let s = 0; s < 26; s++) { el(x, (s * 97) % W, (s * 61) % 390, 2 + (s % 2)); x.fill(); }
      x.fillStyle = '#7a8a9a'; x.fillRect(0, 410, W, 70);
      const y = 335 - (u * u) * 340, shake = i < 3 ? (i % 2 ? -5 : 5) : 0;
      x.save(); x.translate(320 + shake, y);
      x.fillStyle = '#ffb03a'; x.beginPath(); x.moveTo(-22, 62); x.lineTo(0, 105 + (i % 2) * 28); x.lineTo(22, 62); x.fill();
      x.fillStyle = '#e2332b';
      x.beginPath(); x.moveTo(-34, 25); x.lineTo(-58, 72); x.lineTo(-26, 62); x.fill();
      x.beginPath(); x.moveTo(34, 25); x.lineTo(58, 72); x.lineTo(26, 62); x.fill();
      x.fillStyle = '#fff'; x.strokeStyle = '#20223a'; x.lineWidth = 5;
      x.beginPath(); x.moveTo(0, -82); x.quadraticCurveTo(44, -22, 34, 64); x.lineTo(-34, 64); x.quadraticCurveTo(-44, -22, 0, -82); x.fill(); x.stroke();
      x.fillStyle = '#e2332b'; x.beginPath(); x.moveTo(0, -82); x.quadraticCurveTo(22, -52, 24, -34); x.lineTo(-24, -34); x.quadraticCurveTo(-22, -52, 0, -82); x.fill();
      x.fillStyle = '#4fc3e8'; el(x, 0, 2, 18); x.fill(); x.stroke();
      x.restore();
      x.fillStyle = '#ffffff99';
      for (let c = 0; c < i + 2; c++) { el(x, 320 + (c - i / 2) * 28, 405 - (c % 3) * 14, 18 + (c % 4) * 6); x.fill(); }
    }),
  },
  {
    id: 'whale',
    name: 'Swimming Whale',
    rate: 8,
    make: () => render(12, (x, i, n) => {
      const u = i / n, wx = 120 + u * 400, wy = 290 + Math.sin(u * Math.PI * 2) * 32;
      x.fillStyle = '#bfeaff'; x.fillRect(0, 0, W, 310);
      x.save(); x.translate(wx, wy);
      x.fillStyle = '#2f7fe0'; x.strokeStyle = '#1d2350'; x.lineWidth = 5;
      el(x, 0, 0, 82, 48); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(-72, -6); x.lineTo(-116, -34 + Math.sin(u * 12) * 10); x.lineTo(-104, 2); x.lineTo(-116, 26 + Math.sin(u * 12) * 10); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#d8f0ff'; x.beginPath(); x.ellipse(26, 20, 44, 20, 0, 0, Math.PI); x.fill();
      x.fillStyle = '#1d2350'; el(x, 42, -8, 6); x.fill();
      if (i >= 4 && i <= 9) {
        const sp = (i - 3) / 6;
        x.strokeStyle = '#35c2c9'; x.lineWidth = 6;
        x.beginPath(); x.moveTo(20, -48); x.quadraticCurveTo(20 - 35 * sp, -48 - 75 * sp, 20 - 55 * sp, -48 - 35 * sp); x.stroke();
        x.beginPath(); x.moveTo(20, -48); x.quadraticCurveTo(20 + 35 * sp, -48 - 75 * sp, 20 + 55 * sp, -48 - 35 * sp); x.stroke();
      }
      x.restore();
      x.fillStyle = '#3f9ad8';
      x.beginPath(); x.moveTo(0, 320);
      for (let gx = 0; gx <= W; gx += 40) x.quadraticCurveTo(gx + 20, 300 + Math.sin(gx * .04 + u * 6.28) * 14, gx + 40, 320);
      x.lineTo(W, H); x.lineTo(0, H); x.fill();
    }),
  },
  {
    id: 'robot',
    name: 'Waving Robot',
    rate: 8,
    make: () => render(10, (x, i, n) => {
      const wave = Math.sin((i / n) * Math.PI * 2);
      x.strokeStyle = '#20223a'; x.lineWidth = 6;
      x.beginPath(); x.moveTo(320, 128); x.lineTo(320, 88); x.stroke();
      x.fillStyle = i % 2 ? '#ffd23f' : '#ff6b8b'; el(x, 320, 78, 14); x.fill(); x.stroke();
      x.fillStyle = '#8ad8f0'; x.beginPath(); x.roundRect(245, 128, 150, 112, 20); x.fill(); x.stroke();
      x.fillStyle = '#fff'; el(x, 286, 174, 16); x.fill(); x.stroke(); el(x, 354, 174, 16); x.fill(); x.stroke();
      x.fillStyle = '#20223a'; el(x, 288, 174, 6); x.fill(); el(x, 356, 174, 6); x.fill();
      x.beginPath(); x.arc(320, 205, 22, .2, Math.PI - .2); x.stroke();
      x.fillStyle = '#4a86e0'; x.beginPath(); x.roundRect(255, 250, 130, 135, 18); x.fill(); x.stroke();
      x.fillStyle = '#ffd23f'; x.fillRect(285, 285, 70, 44); x.strokeRect(285, 285, 70, 44);
      x.strokeStyle = '#20223a'; x.lineWidth = 14;
      x.beginPath(); x.moveTo(255, 282); x.lineTo(192, 332); x.stroke();
      x.save(); x.translate(385, 282); x.rotate(-.7 + wave * .55);
      x.beginPath(); x.moveTo(0, 0); x.lineTo(76, -34); x.stroke();
      x.fillStyle = '#ff6b8b'; el(x, 86, -38, 16); x.fill();
      x.restore();
      x.lineWidth = 14; x.beginPath(); x.moveTo(290, 386); x.lineTo(290, 438); x.moveTo(350, 386); x.lineTo(350, 438); x.stroke();
    }),
  },
  {
    id: 'bird',
    name: 'Flying Bird',
    rate: 10,
    make: () => render(12, (x, i, n) => {
      const u = i / n, flap = Math.sin(u * Math.PI * 4), bx = 90 + u * 460, by = 220 + Math.sin(u * Math.PI * 2) * 45;
      x.fillStyle = '#c8ecff'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#fff';
      for (const [cx, cy] of [[150, 120], [450, 95], [320, 360]]) {
        el(x, cx - 28, cy + 8, 28); x.fill(); el(x, cx, cy, 36); x.fill(); el(x, cx + 30, cy + 8, 26); x.fill();
      }
      x.save(); x.translate(bx, by);
      x.strokeStyle = '#20223a'; x.lineWidth = 5;
      x.fillStyle = '#ff8a2a';
      x.beginPath(); x.moveTo(-42, 4); x.lineTo(-76, -12); x.lineTo(-70, 16); x.closePath(); x.fill(); x.stroke();
      el(x, 0, 0, 46, 32); x.fill(); x.stroke();
      x.fillStyle = '#ffd23f'; x.beginPath(); x.moveTo(42, -6); x.lineTo(68, 2); x.lineTo(42, 12); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#20223a'; el(x, 22, -8, 5); x.fill();
      x.fillStyle = '#e2332b';
      x.beginPath(); x.moveTo(-12, -2); x.quadraticCurveTo(4, -64 * flap, 24, -12 * flap); x.lineTo(-12, 12); x.closePath(); x.fill(); x.stroke();
      x.restore();
    }),
  },
  {
    id: 'star',
    name: 'Spinning Star',
    rate: 10,
    make: () => render(12, (x, i, n) => {
      const u = i / n, a = u * Math.PI * 2, sc = .85 + Math.sin(u * Math.PI * 2) * .25;
      x.fillStyle = '#1b1f5e'; x.fillRect(0, 0, W, H);
      const cols = ['#ff6b8b', '#ffd23f', '#5fd67a', '#4aa8ff', '#a96bff'];
      for (let k = 0; k < 10; k++) {
        const ka = a + k * .628;
        x.fillStyle = cols[k % cols.length];
        el(x, 320 + Math.cos(ka) * (135 + (k % 2) * 35), 240 + Math.sin(ka) * (115 + (k % 2) * 30), 8 + (k % 3) * 4); x.fill();
      }
      x.save(); x.translate(320, 240); x.rotate(a); x.scale(sc, sc);
      x.fillStyle = '#ffd23f'; x.strokeStyle = '#ff8a2a'; x.lineWidth = 7;
      x.beginPath();
      for (let k = 0; k < 10; k++) {
        const r = k % 2 ? 48 : 108, ang = k * Math.PI / 5 - Math.PI / 2;
        k ? x.lineTo(Math.cos(ang) * r, Math.sin(ang) * r) : x.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
      }
      x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#20223a'; el(x, -18, -8, 6); x.fill(); el(x, 18, -8, 6); x.fill();
      x.strokeStyle = '#20223a'; x.lineWidth = 5; x.beginPath(); x.arc(0, 8, 16, .2, Math.PI - .2); x.stroke();
      x.restore();
    }),
  },
  {
    id: 'snowman',
    name: 'Rolling Snowman',
    rate: 7,
    make: () => render(12, (x, i, n) => {
      x.fillStyle = '#d3ecff'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#fff'; x.fillRect(0, 380, W, 100);
      x.strokeStyle = '#20223a'; x.lineWidth = 5;
      if (i < 5) {
        const u = i / 4, r = 24 + u * 44;
        x.fillStyle = '#fff'; el(x, 110 + u * 210, 385 - r, r); x.fill(); x.stroke();
      } else {
        x.fillStyle = '#fff';
        el(x, 320, 326, 68, 60); x.fill(); x.stroke();
        if (i >= 6) { el(x, 320, 232, 48, 44); x.fill(); x.stroke(); }
        if (i >= 7) { el(x, 320, 158, 34); x.fill(); x.stroke(); }
        if (i >= 8) {
          x.fillStyle = '#e2332b'; x.fillRect(284, 184, 72, 16); x.strokeRect(284, 184, 72, 16);
          x.fillRect(334, 198, 18, 46); x.strokeRect(334, 198, 18, 46);
        }
        if (i >= 9) {
          x.fillStyle = '#20223a'; el(x, 307, 150, 5); x.fill(); el(x, 333, 150, 5); x.fill();
          x.fillStyle = '#ff8a2a'; x.beginPath(); x.moveTo(320, 158); x.lineTo(356, 165); x.lineTo(320, 172); x.closePath(); x.fill(); x.stroke();
        }
        if (i >= 10) {
          x.fillStyle = '#20223a'; x.fillRect(286, 120, 68, 10); x.fillRect(298, 82, 44, 40);
          x.strokeStyle = '#8a5a34'; x.lineWidth = 7;
          x.beginPath(); x.moveTo(272, 232); x.lineTo(212, 194); x.moveTo(368, 232); x.lineTo(428, 194); x.stroke();
        }
      }
    }),
  },
  {
    id: 'owl',
    name: 'Blinking Owl',
    rate: 6,
    make: () => render(10, (x, i) => {
      x.fillStyle = '#1a2050'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#fff3c4'; el(x, 520, 96, 42); x.fill();
      x.fillStyle = '#1a2050'; el(x, 538, 86, 36); x.fill();
      x.strokeStyle = '#8a5a34'; x.lineWidth = 22;
      x.beginPath(); x.moveTo(40, 355); x.quadraticCurveTo(320, 332, 600, 362); x.stroke();
      const blink = i === 3 || i === 4 || i === 8, tilt = i >= 6 ? .12 : i === 2 ? -.1 : 0;
      x.save(); x.translate(320, 260); x.rotate(tilt);
      x.strokeStyle = '#20223a'; x.lineWidth = 5;
      x.fillStyle = '#9a6842'; el(x, 0, 18, 76, 86); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(-60, -40); x.lineTo(-48, -88); x.lineTo(-20, -56); x.moveTo(60, -40); x.lineTo(48, -88); x.lineTo(20, -56); x.fill(); x.stroke();
      x.fillStyle = '#e8cba8'; el(x, 0, 38, 48, 52); x.fill();
      x.fillStyle = '#ffd23f'; el(x, -28, -22, 26); x.fill(); x.stroke(); el(x, 28, -22, 26); x.fill(); x.stroke();
      if (blink) {
        x.lineWidth = 6; x.beginPath(); x.moveTo(-42, -22); x.lineTo(-14, -22); x.moveTo(14, -22); x.lineTo(42, -22); x.stroke();
      } else {
        x.fillStyle = '#20223a'; el(x, -26 + (i % 3) * 3, -22, 11); x.fill(); el(x, 30 + (i % 3) * 3, -22, 11); x.fill();
        x.fillStyle = '#fff'; el(x, -30, -27, 4); x.fill(); el(x, 26, -27, 4); x.fill();
      }
      x.fillStyle = '#ff9a2e'; x.beginPath(); x.moveTo(-12, -2); x.lineTo(12, -2); x.lineTo(0, 22); x.closePath(); x.fill(); x.stroke();
      x.restore();
    }),
  },
  {
    id: 'frog',
    name: 'Jumping Frog',
    rate: 9,
    make: () => render(12, (x, i, n) => {
      const u = i / (n - 1), arc = Math.sin(u * Math.PI), fx = 140 + u * 360, fy = 330 - arc * 195;
      x.fillStyle = '#7ad4f0'; x.fillRect(0, 290, W, 190);
      x.fillStyle = '#3f9b57';
      el(x, 140, 362, 68, 22); x.fill();
      el(x, 500, 362, 68, 22); x.fill();
      if (i === 0 || i === 11) { x.strokeStyle = '#ffffffaa'; x.lineWidth = 4; el(x, i === 0 ? 140 : 500, 366, 84, 28); x.stroke(); }
      x.save(); x.translate(fx, fy); x.rotate((.5 - u) * .5);
      x.strokeStyle = '#20223a'; x.lineWidth = 5; x.fillStyle = '#5fae5a';
      el(x, 0, 8, 42, 30); x.fill(); x.stroke();
      el(x, -18, -22, 16); x.fill(); x.stroke(); el(x, 18, -22, 16); x.fill(); x.stroke();
      x.fillStyle = '#fff'; el(x, -18, -22, 10); x.fill(); el(x, 18, -22, 10); x.fill();
      x.fillStyle = '#20223a'; el(x, -16, -22, 5); x.fill(); el(x, 20, -22, 5); x.fill();
      x.beginPath(); x.arc(0, 6, 18, .15, Math.PI - .15); x.stroke();
      x.restore();
    }),
  },
  {
    id: 'rainbow',
    name: 'Rainbow Arc',
    rate: 8,
    make: () => render(12, (x, i, n) => {
      const u = i / (n - 1);
      x.fillStyle = '#d8f2ff'; x.fillRect(0, 0, W, H);
      const bands = ['#e2332b', '#ff8a2a', '#ffd23f', '#5fae5a', '#2f7fe0', '#8a4fd0'];
      const endA = Math.PI + Math.min(1, u * 1.2) * Math.PI;
      bands.forEach((col, k) => {
        x.strokeStyle = col; x.lineWidth = 18;
        x.beginPath(); x.arc(320, 380, 230 - k * 18, Math.PI, endA); x.stroke();
      });
      if (u > .55) {
        const su = (u - .55) / .45;
        x.fillStyle = '#ffd23f'; el(x, 540, 110, 42 * su); x.fill();
      }
      x.fillStyle = '#fff';
      for (const [cx, cy] of [[110, 380], [530, 380]]) {
        el(x, cx - 35, cy, 34); x.fill(); el(x, cx, cy - 16, 44); x.fill(); el(x, cx + 36, cy, 34); x.fill();
      }
    }),
  },
];
