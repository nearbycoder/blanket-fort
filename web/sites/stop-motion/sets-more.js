// Twenty more cardboard sets and twelve more lamps, all drawn 640 by 400.
export function makeMoreSets({ W, H, shade, sky, hill, spot, box, pine }) {
  const cloud = (c, x, y, s = 1, col = '#ffffffdd') => {
    for (const [dx, dy, r] of [[-26, 4, 16], [26, 4, 16], [-8, -6, 22], [12, -4, 18]]) spot(c, col, x + dx * s, y + dy * s, r * s);
  };
  const arch = (c, col, x, y, w, h) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); c.fill();
  };
  return {
    castle: ['Castle', (c) => {
      sky(c, '#6a9ce8', '#b8d8ff', '#ffe9c8');
      cloud(c, 110, 74, .9); cloud(c, 520, 62, 1.1);
      hill(c, '#62b86a', 268, 16, .011, 1);
      shade(c, 8);
      for (const [x, y, w, h] of [[156, 128, 70, 174], [414, 128, 70, 174], [220, 164, 200, 140], [278, 92, 84, 100]]) {
        box(c, '#d8d0e4', x, y, w, h, 3);
        for (let i = 0; i < w - 10; i += 20) box(c, '#c4b8d8', x + i, y - 12, 12, 14, 2);
      }
      for (const [x, y] of [[191, 116], [449, 116], [320, 80]]) {
        c.fillStyle = '#d84a62'; c.beginPath(); c.moveTo(x - 42, y + 6); c.lineTo(x, y - 48); c.lineTo(x + 42, y + 6); c.fill();
        c.strokeStyle = '#ffd66b'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y - 48); c.lineTo(x, y - 66); c.stroke();
        c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(x, y - 66); c.lineTo(x + 22, y - 59); c.lineTo(x, y - 52); c.fill();
      }
      shade(c, 0);
      arch(c, '#5a3a2c', 284, 212, 72, 92);
      for (const [x, y] of [[182, 174], [440, 174], [311, 120]]) arch(c, '#4a3868', x, y, 18, 28);
      hill(c, '#4fa25c', 298, 8, .015, 3);
      c.fillStyle = '#c8b698'; c.beginPath(); c.moveTo(286, 304); c.lineTo(354, 304); c.lineTo(410, H); c.lineTo(230, H); c.fill();
    }],
    beach: ['Sunny beach', (c) => {
      sky(c, '#42b8f5', '#9ee6ff', '#fff2c8');
      spot(c, '#fff4a8', 540, 68, 44); spot(c, '#ffd84a', 540, 68, 34);
      cloud(c, 150, 72, 1); cloud(c, 340, 90, .8);
      c.fillStyle = '#2a9fd8'; c.fillRect(0, 214, W, 94);
      for (let i = 0; i < 4; i++) {
        c.strokeStyle = '#ffffff66'; c.lineWidth = 4; c.beginPath();
        for (let x = 0; x <= W; x += 24) c.lineTo(x, 232 + i * 18 + Math.sin(x * .05 + i) * 4);
        c.stroke();
      }
      hill(c, '#f6d88a', 286, 12, .01, 0); hill(c, '#ffe6a4', 326, 8, .014, 2);
      c.strokeStyle = '#9a623a'; c.lineWidth = 10; c.lineCap = 'round';
      c.beginPath(); c.moveTo(76, 336); c.quadraticCurveTo(56, 224, 96, 148); c.stroke();
      for (const a of [-2.4, -1.6, -.9, -.2, .5]) {
        c.save(); c.translate(96, 148); c.rotate(a);
        c.fillStyle = '#3ca862'; c.beginPath(); c.ellipse(38, 0, 42, 12, 0, 0, 7); c.fill(); c.restore();
      }
      for (const [x, y, col] of [[490, 344, '#ff7a98'], [530, 360, '#ffd23f'], [200, 356, '#fff6e4']]) spot(c, col, x, y, 7, 5);
    }],
    jungle: ['Jungle', (c) => {
      sky(c, '#7ae0a8', '#c6f4b4', '#eef8c2');
      for (const [x, w, col] of [[42, 24, '#6a442c'], [152, 20, '#7c5236'], [488, 22, '#6a442c'], [586, 26, '#5c3a24']]) {
        box(c, col, x, 0, w, 330, 4);
      }
      c.strokeStyle = '#3c8a48'; c.lineWidth = 5;
      for (const [x1, x2, y] of [[60, 260, 120], [220, 500, 96], [420, 620, 140]]) {
        c.beginPath(); c.moveTo(x1, 0); c.quadraticCurveTo((x1 + x2) / 2, y, x2, 0); c.stroke();
      }
      hill(c, '#2d8246', 252, 20, .014, 0); hill(c, '#3ea258', 298, 12, .018, 2);
      for (const [x, y, s, col] of [[30, 320, 1.1, '#246e3c'], [600, 310, 1.2, '#246e3c'], [110, 340, .9, '#4ec068'], [520, 350, .95, '#4ec068']]) {
        for (let i = -2; i <= 2; i++) {
          c.save(); c.translate(x, y); c.rotate(i * .42 - Math.PI / 2);
          c.fillStyle = col; c.beginPath(); c.ellipse(34 * s, 0, 38 * s, 12 * s, 0, 0, 7); c.fill(); c.restore();
        }
      }
      for (const [x, y, col] of [[180, 344, '#ff6b5e'], [440, 336, '#ffd23f'], [320, 360, '#f07ac0']]) spot(c, col, x, y, 7);
    }],
    circus: ['Circus tent', (c) => {
      sky(c, '#24184a', '#4a2a76');
      for (let i = 0; i < 16; i++) {
        c.fillStyle = i % 2 ? '#fff4de' : '#e0424a';
        c.beginPath(); c.moveTo(320, -20); c.lineTo(i * 46 - 40, 290); c.lineTo((i + 1) * 46 - 40, 290); c.fill();
      }
      c.strokeStyle = '#ffd66b'; c.lineWidth = 3;
      for (const y of [44, 96]) {
        c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(320, y + 48, W, y); c.stroke();
        for (let i = 0; i < 11; i++) {
          const u = (i + .5) / 11, x = u * W, by = y + Math.sin(u * Math.PI) * 24;
          c.fillStyle = ['#ffd23f', '#4aa8f0', '#6fd06a', '#f07ac0'][i % 4];
          c.beginPath(); c.moveTo(x - 14, by); c.lineTo(x + 14, by); c.lineTo(x, by + 22); c.fill();
        }
      }
      hill(c, '#d88c48', 284, 0, 0, 0);
      shade(c, 8); spot(c, '#f2c478', 320, 348, 270, 56); shade(c, 0);
      c.strokeStyle = '#e0424a'; c.lineWidth = 10; c.beginPath(); c.ellipse(320, 348, 250, 48, 0, 0, 7); c.stroke();
    }],
    cabin: ['Spaceship cabin', (c) => {
      sky(c, '#3a4268', '#56608c');
      shade(c, 10); box(c, '#7884b0', 96, 36, 448, 178, 34); shade(c, 0);
      box(c, '#0e1034', 112, 50, 416, 150, 24);
      for (let i = 0; i < 42; i++) spot(c, i % 4 ? '#fff' : '#ffd66b', 124 + i * 97 % 392, 62 + i * 43 % 126, i % 5 ? 1.4 : 2.5);
      spot(c, '#ff9268', 444, 118, 28);
      c.strokeStyle = '#ffe09a'; c.lineWidth = 5; c.beginPath(); c.ellipse(444, 118, 48, 12, -.25, 0, 7); c.stroke();
      box(c, '#46507a', 0, 244, W, 156, 0);
      box(c, '#6a76a4', 24, 258, W - 48, 56, 12);
      for (let i = 0; i < 9; i++) spot(c, ['#ff6b5e', '#ffd23f', '#6fd06a', '#4aa8f0'][i % 4], 66 + i * 62, 286, 11);
      box(c, '#2d3456', 0, 322, W, 78, 0);
    }],
    clouds: ['Cloud sky', (c) => {
      sky(c, '#5ab6f8', '#a8e2ff', '#ffe8f4');
      for (const [col, r] of [['#ff7a7a44', 270], ['#ffd24a44', 252], ['#7ae08a44', 234], ['#6ec2ff44', 216], ['#b486ff44', 198]]) {
        c.strokeStyle = col; c.lineWidth = 18; c.beginPath(); c.arc(320, 320, r, Math.PI, 0); c.stroke();
      }
      cloud(c, 120, 96, 1.3, '#fff'); cloud(c, 500, 88, 1.2, '#fff'); cloud(c, 320, 146, 1.0, '#fff9');
      hill(c, '#f4f8ff', 286, 22, .024, 0); hill(c, '#ffffff', 322, 16, .028, 2);
      for (let i = 0; i < 16; i++) spot(c, '#ffd66b', 30 + i * 40, 40 + (i * 53 % 180), 2.5);
    }],
    volcano: ['Volcano island', (c) => {
      sky(c, '#ff7b54', '#ffb86c', '#ffe8a8');
      spot(c, '#fff2b0', 120, 92, 38);
      c.fillStyle = '#2d8ac0'; c.fillRect(0, 260, W, 140);
      shade(c, 10);
      c.fillStyle = '#5a4458'; c.beginPath(); c.moveTo(210, 282); c.lineTo(316, 86); c.lineTo(374, 86); c.lineTo(486, 282); c.fill();
      shade(c, 0);
      c.fillStyle = '#ff6036'; c.beginPath(); c.moveTo(318, 86); c.lineTo(372, 86); c.lineTo(364, 152); c.lineTo(346, 120); c.lineTo(332, 168); c.fill();
      cloud(c, 345, 58, 1.1, '#ffffffcc'); cloud(c, 388, 36, .8, '#ffe0a8bb');
      hill(c, '#4da65a', 292, 16, .012, 1); hill(c, '#e8c47a', 332, 10, .015, 3);
    }],
    bakery: ['Bakery', (c) => {
      sky(c, '#ffe4ec', '#fff4df');
      for (let x = 0; x < W; x += 36) { c.fillStyle = '#ff9ec424'; c.fillRect(x, 0, 18, 260); }
      for (let i = 0; i < 12; i++) {
        shade(c, 4); spot(c, i % 2 ? '#ff7aa8' : '#fff', 28 + i * 54, 14, 34, 28); shade(c, 0);
      }
      for (const y of [118, 188]) {
        box(c, '#c98a5a', 52, y, 536, 12, 4);
        for (let i = 0; i < 6; i++) {
          const x = 94 + i * 88;
          spot(c, ['#f0a868', '#ff9ec4', '#ffe07a', '#a8704a', '#9fe0c8', '#ffc29a'][i], x, y - 14, 22, 14);
          spot(c, '#fff', x, y - 24, 6);
        }
      }
      box(c, '#fff6e8', 0, 260, W, 140, 0);
      box(c, '#e8a878', 0, 260, W, 16, 0);
      for (let x = 0; x < W; x += 48) { c.fillStyle = '#f2c8d844'; c.fillRect(x, 276, 24, 124); }
    }],
    library: ['Cosy library', (c) => {
      sky(c, '#6a3f34', '#4d2b24');
      for (const y of [76, 152, 228]) {
        box(c, '#8c5538', 24, y, W - 48, 12, 3);
        let x = 36;
        for (let i = 0; i < 24 && x < W - 54; i++) {
          const bw = 16 + (i * 7 % 12), bh = 44 + (i * 11 % 22);
          box(c, ['#e0564a', '#4a8ae0', '#58b06a', '#ffd23f', '#a668d8', '#f08a4a'][i % 6], x, y - bh, bw, bh, 2);
          x += bw + 3;
        }
      }
      box(c, '#8a5234', 0, 258, W, 142, 0);
      shade(c, 6); spot(c, '#3f7a68', 320, 336, 256, 52); shade(c, 0);
      c.strokeStyle = '#ffd66b'; c.lineWidth = 4; c.beginPath(); c.ellipse(320, 336, 232, 42, 0, 0, 7); c.stroke();
    }],
    cave: ['Cosy cave', (c) => {
      sky(c, '#1c1836', '#3a2c5a');
      c.fillStyle = '#4e3c72';
      for (let i = 0; i < 8; i++) {
        c.beginPath(); c.moveTo(i * 90 - 20, 0); c.lineTo(i * 90 + 24, 72 + i % 3 * 24); c.lineTo(i * 90 + 68, 0); c.fill();
      }
      for (const [x, y, col] of [[120, 250, '#7affd4'], [148, 260, '#58c8ff'], [500, 240, '#ff86d8'], [530, 254, '#c08aff']]) {
        c.fillStyle = col; c.beginPath(); c.moveTo(x - 14, y + 30); c.lineTo(x, y - 34); c.lineTo(x + 14, y + 30); c.fill();
      }
      for (let i = 0; i < 28; i++) spot(c, '#ffe9a8aa', (i * 137) % W, 60 + (i * 83) % 210, 2 + i % 2);
      hill(c, '#58446c', 284, 14, .016, 1); hill(c, '#6e5884', 324, 10, .013, 3);
    }],
    farm: ['Farmyard', (c) => {
      sky(c, '#6ec8f8', '#c6ecff', '#fff4d4');
      spot(c, '#ffe46a', 92, 66, 34); cloud(c, 260, 68, 1);
      hill(c, '#8cd66a', 238, 18, .01, 0);
      shade(c, 8);
      box(c, '#d8423a', 392, 134, 174, 140, 4);
      c.fillStyle = '#8c2824'; c.beginPath(); c.moveTo(378, 138); c.lineTo(426, 86); c.lineTo(532, 86); c.lineTo(580, 138); c.fill();
      shade(c, 0);
      box(c, '#fff6e4', 446, 198, 66, 76, 4);
      c.strokeStyle = '#d8423a'; c.lineWidth = 4; c.beginPath(); c.moveTo(448, 200); c.lineTo(510, 272); c.moveTo(510, 200); c.lineTo(448, 272); c.stroke();
      for (let x = 16; x < 370; x += 44) box(c, '#c98a5a', x, 240, 12, 46, 3);
      box(c, '#d89c6a', 0, 250, 380, 9, 2); box(c, '#d89c6a', 0, 270, 380, 9, 2);
      hill(c, '#64b856', 286, 10, .014, 2); hill(c, '#d8b46e', 344, 6, .018, 4);
    }],
    harbour: ['Harbour', (c) => {
      sky(c, '#6ab8f0', '#b8e0ff', '#ffe4c4');
      cloud(c, 160, 66, .9); cloud(c, 480, 74, 1.1);
      for (const [x, w, h, col] of [[30, 76, 98, '#ff867a'], [104, 68, 122, '#ffd23f'], [170, 82, 92, '#78c8f0'], [490, 84, 114, '#8cd688']]) {
        box(c, col, x, 224 - h, w, h, 3);
        c.fillStyle = '#7a3c44'; c.beginPath(); c.moveTo(x - 6, 226 - h); c.lineTo(x + w / 2, 194 - h); c.lineTo(x + w + 6, 226 - h); c.fill();
      }
      c.fillStyle = '#2d8cc8'; c.fillRect(0, 220, W, 180);
      for (let i = 0; i < 5; i++) {
        c.strokeStyle = '#ffffff44'; c.lineWidth = 3; c.beginPath();
        for (let x = 0; x <= W; x += 26) c.lineTo(x, 242 + i * 26 + Math.sin(x * .04 + i) * 4);
        c.stroke();
      }
      shade(c, 8); box(c, '#9a6440', 0, 318, W, 82, 0); shade(c, 0);
      for (let x = 44; x < W; x += 130) box(c, '#6e442a', x, 286, 22, 46, 6);
    }],
    treehouse: ['Treehouse', (c) => {
      sky(c, '#6ec8f0', '#bceeff', '#e6f8d4');
      cloud(c, 500, 64, 1);
      box(c, '#7c4c30', 220, 40, 200, 360, 12);
      for (const [x, y, r] of [[70, 60, 88], [180, 42, 94], [330, 34, 98], [480, 48, 92], [590, 70, 86]]) spot(c, '#48ad5c', x, y, r, r * .72);
      shade(c, 8);
      box(c, '#c4864a', 148, 124, 344, 178, 8);
      box(c, '#fff6e4', 256, 158, 128, 86, 8);
      box(c, '#8ed8ff', 266, 168, 108, 66, 4);
      shade(c, 0);
      box(c, '#9a5e34', 0, 286, W, 114, 0);
      c.strokeStyle = '#704222'; c.lineWidth = 3;
      for (let y = 308; y < H; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    }],
    autumn: ['Autumn woods', (c) => {
      sky(c, '#ffad6a', '#ffd898', '#fff0c8');
      spot(c, '#fff6c8', 512, 86, 36);
      for (const [x, s, col] of [[86, 1.1, '#e8683a'], [200, .9, '#f29c3a'], [440, 1.0, '#d84e3c'], [560, 1.15, '#f0b83a']]) {
        box(c, '#6e442c', x - 9 * s, 160, 18 * s, 150, 4);
        spot(c, col, x, 134, 62 * s, 54 * s); spot(c, '#ffd24a66', x - 14 * s, 124, 34 * s);
      }
      hill(c, '#c86a38', 274, 16, .013, 0); hill(c, '#e48d44', 320, 10, .016, 2);
      for (let i = 0; i < 34; i++) spot(c, ['#e85a3a', '#ffd23f', '#f08a3a'][i % 3], i * 97 % W, 120 + i * 67 % 260, 4.5, 2.8);
    }],
    reef: ['Coral reef', (c) => {
      sky(c, '#28d0dc', '#1888c4', '#0e4c8a');
      for (let i = 0; i < 18; i++) spot(c, '#ffffff38', (i * 113) % W, 40 + (i * 67) % 280, 3 + i % 5);
      hill(c, '#126498', 278, 22, .012, 1);
      for (const [x, y, col] of [[78, 300, '#ff6b8a'], [148, 316, '#ff9d3c'], [492, 310, '#c068f0'], [568, 294, '#ffd23f']]) {
        c.strokeStyle = col; c.lineWidth = 14; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x, 360); c.lineTo(x, y); c.moveTo(x, y + 26); c.lineTo(x - 24, y - 6); c.moveTo(x, y + 18); c.lineTo(x + 26, y - 10); c.stroke();
      }
      hill(c, '#f2d99a', 332, 10, .016, 2);
    }],
    train: ['Train carriage', (c) => {
      sky(c, '#8a4c38', '#6e3a2c');
      for (const x of [48, 344]) {
        box(c, '#562a1e', x - 8, 38, 256, 174, 16);
        box(c, '#88d4ff', x, 46, 240, 158, 12);
        c.save(); c.beginPath(); c.roundRect(x, 46, 240, 158, 12); c.clip();
        cloud(c, x + 70, 86, .7); hill(c, '#6ac468', 160, 12, .02, x); c.restore();
      }
      box(c, '#d8564a', 20, 266, 156, 114, 18); box(c, '#d8564a', 464, 266, 156, 114, 18);
      shade(c, 8); box(c, '#e8c48a', 194, 272, 252, 24, 8); shade(c, 0);
      box(c, '#70442a', 308, 296, 24, 104, 4);
      box(c, '#4c2c26', 0, 354, W, 46, 0);
    }],
    village: ['Winter village', (c) => {
      sky(c, '#202c6a', '#5a6cb8', '#c8d6ff');
      spot(c, '#fff2b0', 540, 68, 28);
      hill(c, '#b8ccf0', 230, 22, .01, 1);
      for (const x of [42, 110, 540, 602]) pine(c, x, 268, .95, '#2c6e68', '#428e84');
      for (const [x, w, h, col] of [[186, 86, 76, '#e07a68'], [290, 96, 92, '#ffd27a'], [404, 84, 72, '#8cb8f0']]) {
        box(c, col, x, 276 - h, w, h, 4);
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - 10, 278 - h); c.lineTo(x + w / 2, 238 - h); c.lineTo(x + w + 10, 278 - h); c.fill();
        box(c, '#ffe88a', x + 16, 296 - h, 20, 22, 3); box(c, '#ffe88a', x + w - 36, 296 - h, 20, 22, 3);
      }
      hill(c, '#eaf2ff', 284, 10, .015, 0); hill(c, '#ffffff', 330, 8, .014, 2);
      for (let i = 0; i < 40; i++) spot(c, '#fff', i * 119 % W, i * 67 % 310, 1.8);
    }],
    candy: ['Candy land', (c) => {
      sky(c, '#ff9ed4', '#ffd4ec', '#fff4d4');
      cloud(c, 130, 74, 1.1, '#fff6fb'); cloud(c, 490, 82, 1, '#fff6fb');
      for (const [x, y, col] of [[96, 174, '#ff6b98'], [534, 166, '#6ad8ff'], [178, 206, '#ffd23f']]) {
        box(c, '#fff', x - 4, y, 8, 120, 4);
        spot(c, col, x, y, 32); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 18, 0, 5); c.stroke();
      }
      hill(c, '#ffa8c8', 268, 18, .014, 0); hill(c, '#a8f0d4', 316, 12, .016, 2);
      for (let i = 0; i < 24; i++) box(c, ['#ff6b5e', '#ffd23f', '#4aa8f0', '#a870ff'][i % 4], (i * 89) % W, 314 + (i * 37) % 74, 10, 4, 2);
    }],
    rooftop: ['Rooftop night', (c) => {
      sky(c, '#0e1038', '#28266c', '#584492');
      for (let i = 0; i < 55; i++) spot(c, i % 6 ? '#fff' : '#ffd66b', i * 131 % W, i * 73 % 220, i % 7 ? 1.3 : 2.4);
      spot(c, '#fff0b0', 536, 76, 30);
      for (const [x, w, h] of [[10, 86, 150], [108, 72, 190], [190, 96, 134], [340, 88, 176], [442, 92, 146], [546, 94, 186]]) {
        box(c, '#1c1846', x, 290 - h, w, h, 3);
        for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) if ((x + r + k) % 3) box(c, '#ffe07a99', x + 14 + k * 28, 304 - h + r * 30, 14, 18, 2);
      }
      shade(c, 8); box(c, '#6a4654', 0, 290, W, 110, 0); shade(c, 0);
      box(c, '#8c5e6c', 0, 286, W, 16, 2);
    }],
    pond: ['Lily pond', (c) => {
      sky(c, '#78d4f4', '#c8f0ff', '#e4f8d8');
      hill(c, '#78c870', 228, 16, .012, 1);
      for (const x of [36, 56, 78, 562, 586, 608]) {
        c.strokeStyle = '#3d8e4e'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, 288); c.quadraticCurveTo(x + 8, 224, x - 4, 184); c.stroke();
        box(c, '#6e422a', x - 8, 176, 8, 22, 4);
      }
      c.fillStyle = '#3fa8c8'; c.fillRect(0, 260, W, 140);
      for (const [x, y, rx, ry] of [[140, 326, 54, 18], [340, 354, 68, 22], [516, 318, 52, 17]]) {
        spot(c, '#4cb866', x, y, rx, ry);
        c.fillStyle = '#3fa8c8'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + rx, y - 6); c.lineTo(x + rx, y + 6); c.fill();
      }
      spot(c, '#ff9ec4', 516, 310, 14, 10); spot(c, '#ffd23f', 516, 310, 5);
    }],
  };
}

export function makeMoreLights({ W, H, wash, glow }) {
  return {
    dawn: ['Early dawn', '#ff9ec4', (c) => { wash(c, 'multiply', '#ffd0d8'); wash(c, 'screen', glow(c, 120, 80, 440, '#ff9ec466', '#0000')); }],
    moonlight: ['Moonlight', '#9fc8ff', (c) => { wash(c, 'multiply', '#6e84cc'); wash(c, 'screen', glow(c, 500, 60, 360, '#d0e8ff66', '#0000')); }],
    candle: ['Warm candle', '#ffb84a', (c, n) => { wash(c, 'multiply', glow(c, 320, 290, 290 + Math.sin(n * 2.3) * 18, '#fff2c4', '#2c1824')); wash(c, 'screen', glow(c, 320, 280, 220, '#ff9d3c44', '#0000')); }],
    undersea: ['Undersea blue', '#38c6e8', (c, n) => { wash(c, 'multiply', '#68b8e0'); wash(c, 'screen', glow(c, 200 + Math.sin(n * .7) * 80, 0, 420, '#7afff055', '#0000')); }],
    rainbow: ['Rainbow beams', '#ffd23f', (c, n) => { ['#ff5f8a66', '#ffd23f55', '#68f09855', '#58b8ff66'].forEach((q, i) => wash(c, 'screen', glow(c, (i * 180 + n * 16) % W, 120 + (i % 2) * 140, 240, q, '#0000'))); }],
    starlight: ['Starlight', '#c4b0ff', (c, n) => { wash(c, 'multiply', '#6660b8'); c.fillStyle = '#fff'; for (let i = 0; i < 24; i++) { c.globalAlpha = .3 + .5 * Math.sin(n * 1.4 + i) ** 2; c.beginPath(); c.arc((i * 173 + 31) % W, (i * 97 + 19) % H, 2 + i % 2, 0, 7); c.fill(); } c.globalAlpha = 1; }],
    sepia: ['Old film', '#d8b27c', (c) => { wash(c, 'color', '#b08652'); wash(c, 'multiply', glow(c, 320, 200, 420, '#fff2d8', '#7a5a38')); }],
    neon: ['Neon pink', '#ff5fb0', (c) => { wash(c, 'multiply', '#8a58b8'); wash(c, 'screen', glow(c, 160, 120, 320, '#ff5fb066', '#0000')); wash(c, 'screen', glow(c, 480, 260, 320, '#48e0ff55', '#0000')); }],
    golden: ['Golden hour', '#ffbe4a', (c) => { wash(c, 'multiply', '#ffe0a4'); wash(c, 'screen', glow(c, 80, 100, 480, '#ffaa3a66', '#0000')); }],
    mist: ['Misty fog', '#d8e8f2', (c) => { wash(c, 'screen', '#cfe0ee66'); wash(c, 'soft-light', '#e8f4ff88'); }],
    storm: ['Thunder flash', '#7898ff', (c, n) => { wash(c, 'multiply', n % 5 === 0 ? '#d8e4ff' : '#4a5896'); if (n % 5 === 0) wash(c, 'screen', '#ffffff55'); }],
    rosy: ['Rosy dream', '#ffa8d8', (c) => { wash(c, 'multiply', '#ffd6ea'); wash(c, 'screen', glow(c, 320, 160, 420, '#ff9ed455', '#0000')); }],
  };
}
