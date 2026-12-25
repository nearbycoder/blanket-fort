// 12 additional animated scenes for Potato Prints (merged into THINGS in things.js).
import { stamp } from '/shared/scenery.js';
import { calm } from '/shared/fort.js';

const TAU = 6.283;
const grad = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([p, q]) => g.addColorStop(p, q)); return g; };
const cover = (c, path, P, shade) => { c.fillStyle = P; c.fill(path); if (shade) { c.fillStyle = shade; c.fill(path); } };
const box = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const disc = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const floor = (c, w, h, wall, ground, y = 130) => { c.fillStyle = grad(c, 0, -h / 2, 0, y, [0, wall[0]], [1, wall[1]]); c.fillRect(-w / 2, -h / 2, w, h / 2 + y); c.fillStyle = grad(c, 0, y, 0, h / 2, [0, ground[0]], [1, ground[1]]); c.fillRect(-w / 2, y, w, h / 2 - y); };
const puff = (c, x, y, s, a = .9) => { c.globalAlpha = a; for (const [i, j, r] of [[-26, 4, 20], [0, -8, 28], [28, 4, 21], [0, 10, 24]]) disc(c, x + i * s, y + j * s, r * s, '#fff'); c.globalAlpha = 1; };

export const MORE_THINGS = {
  backpack: {
    name: 'A backpack', say: 'Tap to unzip it',
    icon: '<path d="M22 14a10 10 0 0 1 20 0" fill="none" stroke="#8a5a30" stroke-width="4"/><rect x="12" y="14" width="40" height="42" rx="14" fill="#e2703a"/><rect x="18" y="34" width="28" height="16" rx="6" fill="#ffd257"/><path d="M20 40h24" stroke="#8a5a30" stroke-width="2.5"/>',
    draw(c, P, w, h, t, z, B) {
      floor(c, w, h, ['#d4f0e8', '#f0fff8'], ['#b87e4c', '#8a5530'], 132);
      c.fillStyle = '#0002'; c.beginPath(); c.ellipse(0, 152, 134, 18, 0, 0, TAU); c.fill();
      const pop = Math.min(1, z * 1.5);
      c.save(); c.translate(0, Math.sin(t * 2.5) * 2);
      c.strokeStyle = '#6d3d1f'; c.lineWidth = 14; c.beginPath(); c.arc(0, -96, 36, Math.PI, 0); c.stroke();
      for (const s of [-1, 1]) { c.strokeStyle = '#8a5530'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(s * 82, -74); c.quadraticCurveTo(s * 138, 10, s * 102, 118); c.stroke(); }
      if (pop > .02) stamp(c, B[0], 0, -54 - pop * 64, 118);
      cover(c, box(-114, -104, 228, 250, 72), P(.4), grad(c, -114, 0, 114, 0, [0, '#00000038'], [.35, '#ffffff28'], [.7, '#0000'], [1, '#00000044']));
      c.strokeStyle = '#ffd257'; c.lineWidth = 5; c.setLineDash([7, 5]); c.beginPath(); c.arc(0, -28, 94, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); c.setLineDash([]);
      c.save(); c.translate(0, pop * 16);
      cover(c, box(-78, 12, 156, 108, 28), P(.36, 30, 30), grad(c, 0, 12, 0, 120, [0, '#ffffff38'], [1, '#00000030']));
      c.fillStyle = '#ffd257'; c.fill(box(-74, 34, 148, 8, 4));
      disc(c, 58 - pop * 90, 38, 9, '#d99a24');
      c.restore(); c.restore();
    }, tap: () => 'zip'
  },

  quilt: {
    name: 'A cosy quilt', say: 'Tap to bounce on the bed',
    icon: '<rect x="6" y="18" width="52" height="36" rx="6" fill="#8a5a30"/><rect x="10" y="22" width="44" height="10" rx="4" fill="#fff"/><rect x="10" y="30" width="44" height="20" rx="4" fill="#4ab8a8"/><path d="M24 30v20M40 30v20M10 40h44" stroke="#fff8" stroke-width="2"/>',
    draw(c, P, w, h, t, z, B) {
      floor(c, w, h, ['#3a3c74', '#6b68a8'], ['#9a6440', '#6d4224'], 128);
      for (let i = 0; i < 18; i++) disc(c, (i * 117) % w - w / 2, -h / 2 + 24 + (i * 43) % 130, 2 + i % 2, '#fff6c8aa');
      c.fillStyle = '#8a522c'; c.fill(box(-190, -86, 380, 130, 24)); c.fillStyle = '#a8683a'; c.fill(box(-176, -74, 352, 106, 18));
      const bnc = Math.sin(z * Math.PI * 3) * z * 18;
      c.fillStyle = '#fffaf0'; c.fill(box(-144, -64 - bnc * .4, 132, 66, 22)); c.fill(box(12, -64 - bnc * .4, 132, 66, 22));
      stamp(c, B[0], -76, -42 - Math.abs(bnc) * 1.4, 96); stamp(c, B[2], 74, -36 - Math.abs(bnc) * 1.1, 88);
      const q = new Path2D(); q.moveTo(-194, -10 - bnc); q.quadraticCurveTo(0, -34 - bnc * 1.6, 194, -10 - bnc); q.lineTo(206, 134); q.quadraticCurveTo(0, 152, -206, 134); q.closePath();
      cover(c, q, P(.4), grad(c, 0, -24, 0, 146, [0, '#ffffff38'], [.4, '#0000'], [1, '#00000044']));
      c.strokeStyle = '#ffffff44'; c.lineWidth = 3; c.setLineDash([8, 6]);
      for (const x of [-96, 0, 96]) { c.beginPath(); c.moveTo(x, -16 - bnc); c.lineTo(x * 1.05, 136); c.stroke(); }
      c.beginPath(); c.moveTo(-196, 62 - bnc * .5); c.quadraticCurveTo(0, 50 - bnc, 196, 62 - bnc * .5); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#7c4622'; c.fill(box(-198, 126, 396, 24, 10)); c.fill(box(-192, 142, 22, 30, 6)); c.fill(box(170, 142, 22, 30, 6));
    }, tap: () => 'bounce'
  },

  rocket: {
    name: 'A rocket', say: 'Tap to blast off',
    icon: '<path d="M32 4c12 10 14 26 11 40H21C18 30 20 14 32 4z" fill="#e8443c"/><path d="M21 32L10 48l12-4zM43 32l11 4-12-4z" fill="#ffd257"/><circle cx="32" cy="24" r="6" fill="#7ce8ff"/><path d="M26 44h12l-6 15z" fill="#ff9a2e"/>',
    draw(c, P, w, h, t, z, B) {
      c.fillStyle = grad(c, 0, -h / 2, 0, h / 2, [0, '#12163a'], [1, '#2f2b68']); c.fillRect(-w / 2, -h / 2, w, h);
      const speed = 40 + z * 340;
      for (let i = 0; i < 42; i++) { const x = (i * 157) % w - w / 2, y = ((i * 89 + t * speed) % h) - h / 2; disc(c, x, y, 1.5 + i % 3, '#fff8d0cc'); }
      disc(c, -w * .32, -h * .25, 36, '#ff9a6a'); c.strokeStyle = '#ffd66b'; c.lineWidth = 6; c.beginPath(); c.ellipse(-w * .32, -h * .25, 60, 14, -.3, 0, TAU); c.stroke();
      c.save(); c.translate(Math.sin(t * 22) * z * 7, Math.sin(t * 2) * 8 - z * 42);
      const fl = 52 + z * 80 + Math.sin(t * 36) * 14;
      c.fillStyle = '#ff6a2e'; c.beginPath(); c.moveTo(-36, 108); c.quadraticCurveTo(0, 118 + fl, 36, 108); c.fill();
      c.fillStyle = '#ffe05a'; c.beginPath(); c.moveTo(-20, 108); c.quadraticCurveTo(0, 104 + fl * .72, 20, 108); c.fill();
      for (const s of [-1, 1]) {
        const fin = new Path2D(`M${s * 62} 28L${s * 124} 116L${s * 54} 96z`);
        cover(c, fin, P(.34, s * 40), '#00000028');
      }
      const hull = new Path2D('M0 -184C72 -118 88 2 68 110L-68 110C-88 2 -72 -118 0 -184z');
      cover(c, hull, P(.42), grad(c, -76, 0, 76, 0, [0, '#00000044'], [.35, '#ffffff38'], [.65, '#0000'], [1, '#00000048']));
      c.fillStyle = '#d93a3f'; c.save(); c.clip(hull); c.fillRect(-80, -190, 160, 68); c.fillRect(-80, 96, 160, 20); c.restore();
      const porthole = new Path2D(); porthole.arc(0, -34, 42, 0, TAU);
      c.save(); c.fillStyle = '#a8ecff'; c.fill(porthole); c.clip(porthole); stamp(c, B[0], 0, -24, 72); c.restore();
      c.strokeStyle = '#ffd257'; c.lineWidth = 10; c.stroke(porthole);
      c.restore();
    }, tap: () => 'rocket'
  },

  umbrella: {
    name: 'An umbrella', say: 'Tap to spin it in the rain',
    icon: '<path d="M6 34a26 24 0 0 1 52 0q-9-6-18 0-8-6-16 0-9-6-18 0z" fill="#2f8fc4"/><path d="M32 34v20a5 5 0 0 1-10 0" fill="none" stroke="#8a5a30" stroke-width="4" stroke-linecap="round"/>',
    draw(c, P, w, h, t, z, B) {
      floor(c, w, h, ['#5e7ea8', '#a8c6e0'], ['#687288', '#464e64'], 134);
      c.fillStyle = '#8ec8f088'; c.beginPath(); c.ellipse(0, 158, 150 + z * 24, 18, 0, 0, TAU); c.fill();
      c.strokeStyle = '#d8f2ffaa'; c.lineWidth = 2.5; c.lineCap = 'round';
      for (let i = 0; i < 36; i++) {
        const rx = ((i * 93 + t * 40) % w) - w / 2, ry = ((i * 71 + t * 340) % (h - 60)) - h / 2;
        c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 5, ry + 18); c.stroke();
      }
      stamp(c, B[1], -12, 66 - Math.abs(Math.sin(t * 3)) * 5, 136);
      c.save(); c.translate(0, -14); c.rotate(Math.sin(t * 2) * .05 + Math.sin(z * 12) * z * .22);
      c.strokeStyle = '#8a522c'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -142); c.lineTo(0, 108); c.arc(-16, 108, 16, 0, Math.PI); c.stroke();
      const dome = new Path2D('M-164 6A164 134 0 0 1 164 6Q110 -22 54 6Q0 -22 -54 6Q-110 -22 -164 6z');
      cover(c, dome, P(.4, z * t * 380 % 400, 0), grad(c, -164, 0, 164, 0, [0, '#00000044'], [.35, '#ffffff38'], [.7, '#0000'], [1, '#00000044']));
      c.strokeStyle = '#0002'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -128); c.quadraticCurveTo(-56, -70, -54, 4); c.moveTo(0, -128); c.quadraticCurveTo(56, -70, 54, 4); c.stroke();
      disc(c, 0, -134, 9, '#ffd257');
      c.restore();
    }, tap: () => 'splash'
  },

  tent: {
    name: 'A camp tent', say: 'Tap to peek inside',
    icon: '<path d="M32 8L6 54h52z" fill="#4fa845"/><path d="M32 24L22 54h20z" fill="#ffd257"/><circle cx="14" cy="14" r="4" fill="#ffe08a"/>',
    draw(c, P, w, h, t, z, B) {
      floor(c, w, h, ['#182856', '#3c548e'], ['#347c44', '#20522c'], 118);
      for (let i = 0; i < 30; i++) disc(c, (i * 139) % w - w / 2, -h / 2 + 20 + (i * 47) % 180, 1.5 + i % 2, '#fff6c8aa');
      disc(c, w * .3, -h * .28, 28, '#ffe696');
      for (const tx of [-195, -145, 165, 210]) { c.fillStyle = '#1e5230'; c.beginPath(); c.moveTo(tx, -30); c.lineTo(tx + 34, 120); c.lineTo(tx - 34, 120); c.fill(); }
      const open = Math.min(1, z * 1.4);
      const tentP = new Path2D('M0 -138L164 128L-164 128z');
      cover(c, tentP, P(.42), grad(c, -164, 0, 164, 0, [0, '#00000038'], [.42, '#ffffff24'], [.55, '#0000'], [1, '#00000044']));
      const door = new Path2D(`M0 -42L${38 + open * 34} 128L${-38 - open * 34} 128z`);
      c.fillStyle = '#ffe08a'; c.fill(door);
      c.save(); c.clip(door); stamp(c, B[0], -18, 76, 76); stamp(c, B[3], 22, 82, 66); c.restore();
      c.fillStyle = '#e8443c'; c.beginPath(); c.moveTo(0, -138); c.lineTo(0, -168); c.lineTo(36, -154 + Math.sin(t * 4) * 4); c.lineTo(0, -142); c.fill();
      // cosy campfire
      c.fillStyle = '#7a4a24'; c.fill(box(-162, 148, 52, 10, 4)); c.fill(box(-156, 144, 42, 10, 4));
      c.fillStyle = '#ff7a28'; c.beginPath(); c.moveTo(-152, 148); c.quadraticCurveTo(-136, 98 + Math.sin(t * 14) * 8 - z * 16, -120, 148); c.fill();
      c.fillStyle = '#ffe05a'; c.beginPath(); c.moveTo(-144, 148); c.quadraticCurveTo(-136, 118 + Math.sin(t * 18) * 6, -128, 148); c.fill();
    }, tap: () => 'fire'
  },

  apron: {
    name: 'A baking apron', say: 'Tap to bake biscuits',
    icon: '<path d="M22 10a10 10 0 0 1 20 0v12h8v34H14V22h8z" fill="#ff7aa8"/><rect x="22" y="36" width="20" height="12" rx="4" fill="#fff"/>',
    draw(c, P, w, h, t, z, B) {
      floor(c, w, h, ['#fff0d8', '#ffe0b8'], ['#d8a06a', '#a86e3c'], 138);
      for (let x = -Math.ceil(w / 64) * 32; x < w / 2; x += 64) { c.fillStyle = '#ffffff44'; c.fillRect(x, -h / 2, 2, h / 2 + 138); }
      const y = -Math.abs(Math.sin(t * 3.2)) * 5 - z * 14;
      c.save(); c.translate(0, y);
      stamp(c, B[2], 0, -108, 144);
      // chef hat
      c.fillStyle = '#fff'; c.fill(box(-38, -198, 76, 30, 8)); disc(c, -26, -206, 20, '#fff'); disc(c, 0, -214, 24, '#fff'); disc(c, 26, -206, 20, '#fff');
      c.fillStyle = '#ffe08a'; c.fill(box(-56, -42, 112, 160, 42));
      c.strokeStyle = '#e8508a'; c.lineWidth = 10; c.beginPath(); c.arc(0, -48, 36, Math.PI, 0); c.stroke();
      const ap = new Path2D('M-46 -42H46L54 14Q96 22 98 134H-98Q-96 22 -54 14z');
      cover(c, ap, P(.38), grad(c, -98, 0, 98, 0, [0, '#00000038'], [.35, '#ffffff28'], [1, '#00000038']));
      cover(c, box(-44, 42, 88, 56, 14), P(.38, 25, 25), '#00000020');
      c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke(box(-44, 42, 88, 56, 14));
      c.restore();
      // baking tray of warm biscuits
      c.fillStyle = '#9aa6b8'; c.fill(box(-140, 146, 280, 18, 6));
      for (const bx of [-86, -28, 28, 86]) { disc(c, bx, 142 - z * 10, 18, '#e09a50'); disc(c, bx - 5, 138 - z * 10, 3, '#5c3218'); disc(c, bx + 5, 143 - z * 10, 3, '#5c3218'); }
    }, tap: (fx, x, y) => { fx.burst(x, y - 40, { n: 24, shapes: ['star', 'dot'], colours: ['#fff', '#ffe08a', '#ff9ec4'] }); return 'toast'; }
  },

  kite: {
    name: 'A kite', say: 'Tap for a breezy swoop',
    icon: '<path d="M32 4l22 22-22 28-22-28z" fill="#ff6f91"/><path d="M32 4v50M10 26h44" stroke="#fff" stroke-width="2.5"/><path d="M32 54q10 6 18 4" stroke="#ffd257" stroke-width="3" fill="none"/>',
    draw(c, P, w, h, t, z, B) {
      c.fillStyle = grad(c, 0, -h / 2, 0, h / 2, [0, '#4fb8f4'], [.7, '#c4eeff'], [1, '#78c858']); c.fillRect(-w / 2, -h / 2, w, h);
      for (let i = 0; i < 4; i++) puff(c, ((i * 220 + t * (22 + i * 6)) % (w + 220)) - w / 2 - 110, -h * .32 + (i % 3) * 52, .85, .85);
      c.fillStyle = '#6ec254'; c.beginPath(); c.moveTo(-w / 2, 148); c.quadraticCurveTo(0, 108, w / 2, 152); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.fill();
      stamp(c, B[4], -126, 128, 92);
      const kx = Math.sin(t * 1.4) * 34 + Math.sin(z * 6.28) * 64, ky = -46 + Math.cos(t * 2.1) * 18 - z * 34;
      c.strokeStyle = '#fffaf0cc'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-104, 126); c.quadraticCurveTo(-40, 60, kx, ky + 10); c.stroke();
      c.save(); c.translate(kx, ky); c.rotate(Math.sin(t * 1.8) * .18 + z * Math.sin(z * 6.28) * .6);
      // tail
      c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 122); c.bezierCurveTo(22, 168, -28, 206, 16 + Math.sin(t * 5) * 14, 246); c.stroke();
      for (const [i, [bx, by]] of [[8, 154], [-10, 188], [4, 222]].entries()) { c.fillStyle = ['#ffd257', '#ff6f91', '#4ab8f0'][i]; c.beginPath(); c.moveTo(bx - 12, by - 7); c.lineTo(bx + 12, by + 7); c.lineTo(bx + 12, by - 7); c.lineTo(bx - 12, by + 7); c.fill(); }
      const kite = new Path2D('M0 -116L94 -18L0 124L-94 -18z');
      cover(c, kite, P(.38), grad(c, -94, 0, 94, 0, [0, '#ffffff34'], [.5, '#0000'], [.51, '#00000028'], [1, '#00000038']));
      c.strokeStyle = '#fff8ea'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -116); c.lineTo(0, 124); c.moveTo(-94, -18); c.lineTo(94, -18); c.stroke();
      c.restore();
    }, tap: () => 'wind'
  },

  sail: {
    name: 'A sailboat', say: 'Tap to catch the breeze',
    icon: '<path d="M8 42h48l-8 14H16z" fill="#c96434"/><path d="M30 8v32H12z" fill="#ffd257"/><path d="M34 14v26h16z" fill="#ff6f91"/>',
    draw(c, P, w, h, t, z, B) {
      c.fillStyle = grad(c, 0, -h / 2, 0, 88, [0, '#5ec4f8'], [1, '#d8f6ff']); c.fillRect(-w / 2, -h / 2, w, h / 2 + 88);
      disc(c, 130, -130, 34, '#ffe26a'); puff(c, -120 + (t * 14) % 280, -135, .8);
      c.save(); c.translate(Math.sin(t * 1.4) * 14, Math.sin(t * 2.2) * 7); c.rotate(Math.sin(t * 1.8) * .05);
      c.fillStyle = '#8a522c'; c.fillRect(-5, -172, 10, 240);
      const puffW = 24 + z * 34;
      const s1 = new Path2D(`M-10 -160Q${-110 - puffW} -60 -126 56L-10 56z`);
      const s2 = new Path2D(`M10 -132Q${96 + puffW} -48 106 56L10 56z`);
      cover(c, s1, P(.38), grad(c, -126, 0, -10, 0, [0, '#00000028'], [.5, '#ffffff30'], [1, '#00000024']));
      cover(c, s2, P(.38, 40, 20), grad(c, 10, 0, 106, 0, [0, '#00000024'], [.5, '#ffffff30'], [1, '#00000028']));
      c.fillStyle = '#ff6f91'; c.beginPath(); c.moveTo(0, -172); c.lineTo(38, -162 + Math.sin(t * 6) * 4); c.lineTo(0, -152); c.fill();
      stamp(c, B[0], -48, 60, 74); stamp(c, B[1], 44, 64, 66);
      c.fillStyle = '#c85c34'; c.beginPath(); c.moveTo(-152, 68); c.lineTo(152, 68); c.lineTo(116, 130); c.lineTo(-116, 130); c.closePath(); c.fill();
      c.fillStyle = '#fff8ea'; c.fillRect(-142, 84, 284, 10);
      c.restore();
      for (let row = 0; row < 3; row++) {
        c.fillStyle = ['#2898d8', '#1f7ec0', '#1864a4'][row];
        c.beginPath(); c.moveTo(-w / 2, 114 + row * 28);
        for (let x = -w / 2; x <= w / 2 + 30; x += 24) c.lineTo(x, 112 + row * 28 + Math.sin(x / 36 + t * (2.5 + row * .5) + row) * 10);
        c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.fill();
      }
    }, tap: () => 'waves'
  },

  cushion: {
    name: 'A cosy sofa', say: 'Tap to plump the cushions',
    icon: '<rect x="6" y="22" width="52" height="28" rx="10" fill="#7a58a8"/><rect x="16" y="26" width="16" height="16" rx="4" fill="#ffd257"/><rect x="34" y="26" width="16" height="16" rx="4" fill="#ff7aa8"/>',
    draw(c, P, w, h, t, z, B) {
      floor(c, w, h, ['#f8e6d2', '#f2d4b8'], ['#b87e4c', '#8a5530'], 136);
      const sq = 1 + Math.sin(z * Math.PI * 3) * z * .14;
      c.fillStyle = '#64428c'; c.fill(box(-196, -42, 392, 152, 34));
      c.fillStyle = '#7c56a8'; c.fill(box(-180, 32, 360, 74, 24));
      for (const s of [-1, 1]) { c.fillStyle = '#56367a'; c.fill(box(s < 0 ? -212 : 162, 6, 50, 104, 20)); }
      c.fillStyle = '#5c3218'; c.fill(box(-184, 106, 20, 36, 6)); c.fill(box(164, 106, 20, 36, 6));
      stamp(c, B[3], 0, -44 - z * 18, 108);
      for (const [cx, cy, ang, dx] of [[-96, 12, -.12, 0], [96, 12, .12, 40], [0, 26, 0, 80]]) {
        c.save(); c.translate(cx, cy - z * 16); c.rotate(ang + Math.sin(t * 2 + cx) * .02); c.scale(sq, 2 - sq);
        const p = new Path2D('M-52 -46Q0 -58 52 -46Q62 0 52 46Q0 58 -52 46Q-62 0 -52 -46z');
        cover(c, p, P(.36, dx, 0), grad(c, -56, -56, 56, 56, [0, '#ffffff38'], [.5, '#0000'], [1, '#00000044']));
        c.restore();
      }
    }, tap: () => 'boing'
  },

  lamp: {
    name: 'A lampshade', say: 'Tap to pull the chain',
    icon: '<path d="M16 10h32l10 26H6z" fill="#ffd257"/><path d="M32 36v18" stroke="#8a5a30" stroke-width="5"/><rect x="18" y="52" width="28" height="7" rx="3" fill="#8a5a30"/><path d="M44 36v10" stroke="#e2703a" stroke-width="2.5"/>',
    draw(c, P, w, h, t, z, B) {
      const lit = !this.off;
      floor(c, w, h, lit ? ['#4a3468', '#7a528a'] : ['#1b1834', '#2e2a54'], ['#8a5834', '#5c361c'], 132);
      if (lit) {
        const g = c.createRadialGradient(0, -18, 20, 0, 20, 290);
        g.addColorStop(0, 'rgba(255,232,140,.46)'); g.addColorStop(1, 'rgba(255,232,140,0)');
        c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h);
      }
      stamp(c, B[0], -134, 86, 94);
      c.fillStyle = '#c8944a'; c.fill(box(-12, 24, 24, 114, 8)); c.fill(box(-74, 128, 148, 24, 12));
      // pull chain
      const pull = z * 22;
      c.strokeStyle = '#ffd257'; c.lineWidth = 3; c.beginPath(); c.moveTo(58, 24); c.lineTo(58, 72 + pull); c.stroke();
      disc(c, 58, 76 + pull, 8, '#ffd257');
      const shade = new Path2D('M-94 -138L94 -138L148 28L-148 28z');
      cover(c, shade, P(.4), grad(c, -148, 0, 148, 0, [0, lit ? '#00000022' : '#00000066'], [.5, lit ? '#fff8c844' : '#00000033'], [1, lit ? '#00000028' : '#00000066']));
      c.fillStyle = '#ffd257'; c.fillRect(-94, -142, 188, 7); c.fillRect(-148, 24, 296, 8);
    }, tap() { this.off = !this.off; return 'click-switch'; }
  },

  wellies: {
    name: 'Rainy wellies', say: 'Tap to jump in the puddle',
    icon: '<path d="M12 10h16v30h6a8 8 0 0 1 0 14H12zM36 14h14v26h6a7 7 0 0 1 0 12H36z" fill="#ffd257"/>',
    draw(c, P, w, h, t, z, B) {
      floor(c, w, h, ['#8ad2f4', '#dcf4ff'], ['#68b854', '#469038'], 110);
      puff(c, -110 + (t * 12) % 240, -130, .75); puff(c, 90 - (t * 8) % 200, -104, .6);
      c.fillStyle = '#6ec8f2'; c.beginPath(); c.ellipse(0, 146, 178 + z * 26, 26, 0, 0, TAU); c.fill();
      c.strokeStyle = '#ffffffaa'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 146, 120 + z * 42, 16 + z * 6, 0, 0, TAU); c.stroke();
      const hop = Math.abs(Math.sin(z * Math.PI * 2)) * 46;
      for (const [i, [bx, by, flip]] of [[-62, 14 - hop, -1], [62, 24 - hop * .8, 1]].entries()) {
        c.save(); c.translate(bx, by); c.scale(flip, 1); c.rotate(Math.sin(z * 6.28 + i) * .12);
        const boot = new Path2D('M-44 -116L34 -116L34 44L76 48Q100 54 96 86Q94 110 62 110L-44 110Q-56 110 -56 96L-56 -104Q-56 -116 -44 -116z');
        cover(c, boot, P(.38, i * 40), grad(c, -56, 0, 96, 0, [0, '#00000038'], [.35, '#ffffff30'], [1, '#00000038']));
        c.fillStyle = '#ffd257'; c.fill(box(-58, -124, 98, 16, 7)); c.fill(box(-58, 100, 156, 18, 8));
        c.restore();
      }
      stamp(c, B[0], -168, 72, 82);
    }, tap: (fx, x, y) => { fx.burst(x, y + 60, { n: 26, shapes: ['drop', 'dot'], colours: ['#8ce0ff', '#fff', '#4ab8f0'], speed: 280 }); return 'splash'; }
  },

  caravan: {
    name: 'A caravan', say: 'Tap to ring the bell',
    icon: '<path d="M8 22q0-12 16-12h20q14 0 14 14v22H8z" fill="#68c4a8"/><rect x="16" y="18" width="16" height="12" rx="3" fill="#fff"/><rect x="38" y="18" width="12" height="28" rx="3" fill="#ffd257"/><circle cx="28" cy="48" r="8" fill="#1d2350"/>',
    draw(c, P, w, h, t, z, B) {
      c.fillStyle = grad(c, 0, -h / 2, 0, 120, [0, '#74ccf8'], [1, '#e8f9ff']); c.fillRect(-w / 2, -h / 2, w, h);
      const go = t * (calm ? 35 : 95);
      for (let i = 0; i < 3; i++) puff(c, ((i * 220 - go * .15) % (w + 220) + w + 220) % (w + 220) - w / 2 - 110, -130 + i * 24, .75);
      c.fillStyle = '#8ad472'; c.beginPath(); c.moveTo(-w / 2, 126); for (let x = -w / 2; x <= w / 2 + 20; x += 20) c.lineTo(x, 62 + Math.sin((x + go * .25) / 130) * 26); c.lineTo(w / 2, 140); c.fill();
      c.fillStyle = '#606880'; c.fillRect(-w / 2, 124, w, h / 2);
      const y = Math.sin(t * 8) * 2 - Math.abs(Math.sin(t * 18)) * z * 10;
      c.save(); c.translate(0, y);
      // chimney + smoke puffs
      c.fillStyle = '#8a5a30'; c.fill(box(-104, -142, 22, 44, 6));
      for (let i = 0; i < 4; i++) { const u = (t * .7 + i / 4) % 1; c.globalAlpha = (1 - u) * .7; disc(c, -93 - u * 64, -150 - u * 44, 10 + u * 16, '#fff'); } c.globalAlpha = 1;
      const body = new Path2D('M-164 114L-164 -26Q-164 -116 -64 -116L84 -116Q172 -116 172 -18L172 114z');
      cover(c, body, P(.42), grad(c, 0, -116, 0, 114, [0, '#ffffff38'], [.4, '#0000'], [1, '#00000038']));
      c.fillStyle = '#fff8ea'; c.fillRect(-164, 18, 336, 12);
      // window with bunny
      const win = box(-128, -76, 126, 76, 18);
      c.save(); c.fillStyle = '#d8f4ff'; c.fill(win); c.clip(win); stamp(c, B[0], -86, -24, 64); stamp(c, B[2], -36, -22, 58); c.restore();
      c.strokeStyle = '#fff'; c.lineWidth = 8; c.stroke(win);
      // door
      c.fillStyle = '#ffd257'; c.fill(box(38, -74, 84, 186, 16)); c.strokeStyle = '#fff'; c.lineWidth = 6; c.stroke(box(38, -74, 84, 186, 16));
      disc(c, 106, 20, 7, '#8a5a30');
      // tow hitch
      c.strokeStyle = '#444c64'; c.lineWidth = 9; c.beginPath(); c.moveTo(172, 92); c.lineTo(220, 92); c.stroke();
      c.restore();
      disc(c, -28, 126, 40, '#1d2350'); disc(c, -28, 126, 21, '#ffd257');
      c.save(); c.translate(-28, 126); c.rotate(go / 40);
      for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); disc(c, 12, 0, 3.5, '#1d2350'); }
      c.restore();
    }, tap: () => 'bell-bike'
  },
};
