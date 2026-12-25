// 12 more silhouette stages and 10 more stories to read aloud in the dark.
const near = '#1a1238';
const set = (c, col) => { c.fillStyle = c.strokeStyle = col; };
const hills = (c, w, h, y, a, f, p = 0) => {
  c.beginPath(); c.moveTo(-9, h + 9);
  for (let x = -9; x <= w + 30; x += 24) c.lineTo(x, y + Math.sin(x * f + p) * a + Math.sin(x * f * 2.3 + p) * a * .4);
  c.lineTo(w + 30, h + 9); c.fill();
};
const fir = (c, x, y, s) => {
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.moveTo(x, y - (180 - i * 24) * s);
    c.lineTo(x + (24 + i * 15) * s, y - (112 - i * 34) * s);
    c.lineTo(x - (24 + i * 15) * s, y - (112 - i * 34) * s);
    c.fill();
  }
};
const tree = (c, x, y, s, sway = 0) => {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.moveTo(-13, 0); c.quadraticCurveTo(-5, -60, -8, -130); c.lineTo(8, -130); c.quadraticCurveTo(5, -60, 15, 0); c.fill();
  for (const [X, Y, r] of [[-38, -140, 40], [36, -146, 42], [0, -184, 48], [-6, -132, 40]]) {
    c.beginPath(); c.arc(X + sway * (Y / -60), Y, r, 0, 7); c.fill();
  }
  c.restore();
};

export const MORE_PLACES = [
  { id: 'campfire', n: 'Campfire woods', light: ['#fff2cc', '#ffbe6b', '#b84b2c'], air: 'fire',
    d(c, w, h, t) {
      set(c, '#5a222a55'); hills(c, w, h, h * .7, 26, .007, 2);
      for (let i = 0; i < 7; i++) fir(c, w * (i + .35) / 7, h * .8, h / 820 * (1 + i % 3 * .22));
      set(c, near); hills(c, w, h, h * .88, 7, .009, 1);
      fir(c, w * .06, h * .92, h / 430); fir(c, w * .94, h * .91, h / 470);
      // flickering campfire logs & sparks on the right
      const fx = w * .8, fy = h * .89, s = h / 420;
      c.fillStyle = '#ff9838bb';
      for (let i = 0; i < 3; i++) {
        const k = Math.sin(t * (7 + i * 2) + i) * 5 * s;
        c.beginPath(); c.moveTo(fx - (18 - i * 4) * s, fy);
        c.quadraticCurveTo(fx + k, fy - (52 - i * 8) * s, fx + (18 - i * 4) * s, fy); c.fill();
      }
      c.fillStyle = '#fff2a8';
      for (let i = 0; i < 12; i++) {
        const p = (t * .35 + i * .17) % 1;
        c.globalAlpha = 1 - p;
        c.beginPath(); c.arc(fx + Math.sin(t * 2 + i * 3) * 26 * s, fy - 12 * s - p * h * .45, 2.2, 0, 7); c.fill();
      }
      c.globalAlpha = 1;
    } },

  { id: 'reef', n: 'Coral reef', light: ['#d8fff8', '#78d4e0', '#2b6a9a'], air: 'underwater',
    d(c, w, h, t) {
      c.fillStyle = '#ffffff24';
      for (let i = 0; i < 4; i++) {
        const x = w * (.18 + i * .22) + Math.sin(t * .4 + i) * 14;
        c.beginPath(); c.moveTo(x - 20, 0); c.lineTo(x + 24, 0); c.lineTo(x + 80, h); c.lineTo(x - 10, h); c.fill();
      }
      set(c, '#1c4f7366'); hills(c, w, h, h * .76, 18, .011, 3);
      set(c, near); hills(c, w, h, h * .89, 8, .012, 1);
      // swaying kelp fronds
      c.lineWidth = 7; c.lineCap = 'round';
      for (const x of [w * .07, w * .12, w * .88, w * .93]) {
        const H = h * (.36 + (x % 3) * .05);
        c.beginPath(); c.moveTo(x, h * .92);
        c.bezierCurveTo(x + Math.sin(t * 1.4 + x) * 18, h * .92 - H * .4, x - Math.sin(t * 1.4 + x) * 18, h * .92 - H * .75, x + Math.sin(t * 1.6 + x) * 14, h * .92 - H);
        c.stroke();
      }
      // rising bubbles
      c.strokeStyle = '#ffffff88'; c.lineWidth = 2;
      for (let i = 0; i < 16; i++) {
        const p = (t * .22 + i * .13) % 1;
        c.beginPath(); c.arc((i * 89 + Math.sin(t + i) * 12) % w, h * (1 - p * .92), 3 + i % 4 * 1.6, 0, 7); c.stroke();
      }
    } },

  { id: 'farm', n: 'Sleepy farmyard', light: ['#fff4d4', '#ffd07a', '#c96f3a'], air: 'crickets',
    d(c, w, h, t) {
      c.fillStyle = '#ffffffaa'; c.beginPath(); c.arc(w * .2, h * .2, h * .07, 0, 7); c.fill();
      set(c, '#6a384666'); hills(c, w, h, h * .72, 20, .006, 1);
      // barn silhouette on right
      const bx = w * .77, by = h * .86, s = h / 500;
      set(c, '#4b263899');
      c.beginPath(); c.moveTo(bx - 74 * s, by); c.lineTo(bx - 74 * s, by - 78 * s); c.lineTo(bx - 48 * s, by - 122 * s);
      c.lineTo(bx, by - 144 * s); c.lineTo(bx + 48 * s, by - 122 * s); c.lineTo(bx + 74 * s, by - 78 * s); c.lineTo(bx + 74 * s, by); c.fill();
      c.fillStyle = '#ffe99a'; c.fillRect(bx - 12 * s, by - 102 * s, 24 * s, 22 * s);
      // windmill on left
      const wx = w * .15, wy = h * .75;
      set(c, '#4b263888'); c.lineWidth = 6 * s;
      c.beginPath(); c.moveTo(wx - 12 * s, by); c.lineTo(wx, wy - 70 * s); c.lineTo(wx + 12 * s, by); c.stroke();
      c.save(); c.translate(wx, wy - 70 * s); c.rotate(t * .45);
      for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.fillRect(-4 * s, 0, 8 * s, 52 * s); }
      c.restore();
      // split rail fence
      set(c, near); hills(c, w, h, h * .88, 6, .008, 2);
      c.lineWidth = 4; c.beginPath();
      c.moveTo(0, h * .83); c.lineTo(w, h * .83); c.moveTo(0, h * .865); c.lineTo(w, h * .865);
      for (let x = 20; x < w; x += 56) { c.moveTo(x, h * .8); c.lineTo(x, h * .92); }
      c.stroke();
    } },

  { id: 'desert', n: 'Starry dunes', light: ['#fff0d4', '#f4b572', '#a84f5c'], air: 'wind',
    d(c, w, h, t) {
      c.fillStyle = '#fff';
      for (let i = 0; i < 28; i++) {
        c.globalAlpha = .35 + Math.sin(t * 2 + i) * .3;
        c.beginPath(); c.arc((i * 113) % w, (i * 59) % (h * .55), 1.4 + i % 3, 0, 7); c.fill();
      }
      c.globalAlpha = 1;
      // crescent moon
      c.fillStyle = '#ffffffcc'; c.beginPath(); c.arc(w * .78, h * .2, h * .075, .4, 5.6); c.quadraticCurveTo(w * .74, h * .2, w * .84, h * .24); c.fill();
      set(c, '#6a2e4666'); hills(c, w, h, h * .7, 28, .005, .5);
      set(c, near); hills(c, w, h, h * .86, 12, .006, 2.4);
      // saguaro cacti
      const cactus = (x, y, s) => {
        c.lineWidth = 14 * s; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 110 * s);
        c.moveTo(x, y - 54 * s); c.quadraticCurveTo(x - 30 * s, y - 54 * s, x - 30 * s, y - 88 * s);
        c.moveTo(x, y - 68 * s); c.quadraticCurveTo(x + 28 * s, y - 68 * s, x + 28 * s, y - 98 * s);
        c.stroke();
      };
      cactus(w * .1, h * .9, h / 460); cactus(w * .9, h * .89, h / 540);
    } },

  { id: 'canyon', n: 'Dino canyon', light: ['#ffe9cc', '#f29e5a', '#963b36'], air: 'wind',
    d(c, w, h, t) {
      // distant smoking volcano
      const vx = w * .72, vy = h * .76, s = h / 480;
      c.fillStyle = '#ffffff44';
      for (let i = 0; i < 5; i++) {
        const p = (t * .25 + i * .2) % 1;
        c.globalAlpha = (1 - p) * .45;
        c.beginPath(); c.arc(vx + Math.sin(t + i) * 14 + p * 36, vy - 150 * s - p * 120 * s, (14 + p * 26) * s, 0, 7); c.fill();
      }
      c.globalAlpha = 1;
      set(c, '#5a243466');
      c.beginPath(); c.moveTo(vx - 140 * s, h); c.lineTo(vx - 26 * s, vy - 150 * s); c.lineTo(vx + 26 * s, vy - 150 * s); c.lineTo(vx + 150 * s, h); c.fill();
      hills(c, w, h, h * .74, 22, .007, 4);
      set(c, near); hills(c, w, h, h * .87, 9, .01, 1);
      // giant fern fronds on edges
      c.lineWidth = 6; c.lineCap = 'round';
      for (const [x, dir] of [[w * .05, 1], [w * .95, -1]]) {
        for (let i = 0; i < 5; i++) {
          const a = -1.1 + i * .35 + Math.sin(t + i) * .04;
          c.beginPath(); c.moveTo(x, h * .92);
          c.quadraticCurveTo(x + dir * Math.cos(a) * 50, h * .82 + Math.sin(a) * 40, x + dir * Math.cos(a) * 105, h * .84 + Math.sin(a) * 70);
          c.stroke();
        }
      }
    } },

  { id: 'pond', n: 'Lily pond', light: ['#e8f8e0', '#a6d6a8', '#3c6e68'], air: 'crickets',
    d(c, w, h, t) {
      c.fillStyle = '#ffffffaa'; c.beginPath(); c.arc(w * .52, h * .2, h * .075, 0, 7); c.fill();
      set(c, '#24525855'); hills(c, w, h, h * .72, 16, .007, 2);
      // moonlit water shimmer
      c.fillStyle = '#ffffff33';
      for (let i = 0; i < 5; i++) {
        c.beginPath(); c.ellipse(w * .52 + Math.sin(t * 1.3 + i) * 10, h * (.78 + i * .035), (34 - i * 4), 3, 0, 0, 7); c.fill();
      }
      // willow curtain at top-left & cattails on right
      set(c, near); hills(c, w, h, h * .89, 5, .008, 3);
      c.lineWidth = 4; c.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        const x = w * (.04 + i * .045);
        c.beginPath(); c.moveTo(x, 0);
        c.quadraticCurveTo(x + Math.sin(t * 1.2 + i) * 14, h * .2, x + Math.sin(t * 1.2 + i) * 20, h * (.3 + i % 3 * .08)); c.stroke();
      }
      for (let i = 0; i < 4; i++) {
        const x = w * (.84 + i * .04), top = h * (.66 + i % 2 * .06);
        c.lineWidth = 3; c.beginPath(); c.moveTo(x, h * .92); c.lineTo(x + Math.sin(t + i) * 4, top); c.stroke();
        c.beginPath(); c.ellipse(x + Math.sin(t + i) * 4, top + 10, 5, 13, 0, 0, 7); c.fill();
      }
      // lily pads
      for (const [lx, ly, r] of [[.28, .88, 28], [.66, .87, 32], [.44, .9, 22]]) {
        c.beginPath(); c.ellipse(w * lx, h * ly, r, 6, 0, 0, 7); c.fill();
      }
    } },

  { id: 'rooftop', n: 'Rainy rooftops', light: ['#e6e8ff', '#9fa8da', '#454882'], air: 'rain',
    d(c, w, h, t) {
      set(c, '#2d2d6666');
      for (let i = 0; i < 6; i++) {
        const x = w * i / 5, rw = w / 4.4, ry = h * (.68 + i % 2 * .05);
        c.beginPath(); c.moveTo(x - 10, h); c.lineTo(x - 10, ry); c.lineTo(x + rw * .5, ry - 48); c.lineTo(x + rw, ry); c.lineTo(x + rw, h); c.fill();
      }
      set(c, near);
      for (let i = 0; i < 5; i++) {
        const x = w * i / 4.2, rw = w / 3.8, ry = h * (.82 + i % 2 * .03);
        c.beginPath(); c.moveTo(x - 12, h); c.lineTo(x - 12, ry); c.lineTo(x + rw * .5, ry - 44); c.lineTo(x + rw, ry); c.lineTo(x + rw, h); c.fill();
        c.fillRect(x + rw * .7, ry - 52, 16, 36);
        c.fillStyle = '#ffe99a'; c.fillRect(x + rw * .42, ry - 12, 14, 18); set(c, near);
      }
      // gentle slanted rain
      c.strokeStyle = '#ffffff66'; c.lineWidth = 1.6;
      c.beginPath();
      for (let i = 0; i < 42; i++) {
        const x = (i * 83 + t * 55) % (w + 40) - 20;
        const y = (i * 61 + t * 280) % (h * .92);
        c.moveTo(x, y); c.lineTo(x - 6, y + 18);
      }
      c.stroke();
    } },

  { id: 'orchard', n: 'Autumn orchard', light: ['#ffefd2', '#f7b267', '#b55239'], air: 'wind',
    d(c, w, h, t) {
      c.fillStyle = '#ffffffaa'; c.beginPath(); c.arc(w * .32, h * .22, h * .09, 0, 7); c.fill();
      set(c, '#6a2e3855'); hills(c, w, h, h * .72, 22, .006, 1.5);
      tree(c, w * .24, h * .74, h / 820, Math.sin(t) * 1.4);
      set(c, near); hills(c, w, h, h * .87, 7, .009, 2);
      tree(c, w * .08, h * .9, h / 500, Math.sin(t * 1.1) * 1.6);
      tree(c, w * .91, h * .9, h / 540, Math.sin(t * .9 + 1) * 1.6);
      // drifting autumn leaves
      c.fillStyle = '#4e1e2c99';
      for (let i = 0; i < 18; i++) {
        const x = (i * 97 + t * 28 + Math.sin(t * 2 + i) * 26) % (w + 20) - 10;
        const y = (i * 53 + t * (22 + i % 4 * 6)) % (h * .88);
        c.save(); c.translate(x, y); c.rotate(t * 2 + i);
        c.beginPath(); c.ellipse(0, 0, 7, 3.5, 0, 0, 7); c.fill(); c.restore();
      }
    } },

  { id: 'bedroom', n: 'Blanket fort', light: ['#fff6d6', '#ffda8a', '#c87e3c'], air: null,
    d(c, w, h, t) {
      // draped sheet canopy peaks along the top
      set(c, '#6a384644');
      c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, h * .16);
      c.quadraticCurveTo(w * .75, h * .28, w * .5, h * .12);
      c.quadraticCurveTo(w * .25, h * .28, 0, h * .16); c.fill();
      // hanging paper stars
      c.strokeStyle = '#6a384666'; c.lineWidth = 2;
      for (const [fx, fy] of [[.18, .24], [.36, .19], [.66, .21], [.83, .26]]) {
        const sx = w * fx + Math.sin(t * 1.1 + fx * 10) * 6, sy = h * fy;
        c.beginPath(); c.moveTo(w * fx, 0); c.lineTo(sx, sy); c.stroke();
        c.fillStyle = '#fff8cf'; c.beginPath();
        for (let k = 0; k < 10; k++) { const a = k * .628 + Math.sin(t + fx * 6) * .1, r = k % 2 ? 6 : 14; c.lineTo(sx + Math.sin(a) * r, sy - Math.cos(a) * r); }
        c.fill();
      }
      // cosy pillows along the floor
      set(c, near); hills(c, w, h, h * .9, 5, .009);
      for (const [px, rw, rh, rot] of [[.14, 58, 28, -.12], [.84, 62, 30, .14], [.93, 46, 24, -.18]]) {
        c.save(); c.translate(w * px, h * .89); c.rotate(rot);
        c.beginPath(); c.roundRect(-rw, -rh, rw * 2, rh * 2, 16); c.fill(); c.restore();
      }
    } },

  { id: 'clocktower', n: 'Midnight tower', light: ['#ebe6ff', '#b2a6e6', '#4c428c'], air: 'clock',
    d(c, w, h, t) {
      // giant moon-bright clockface behind
      const cx = w * .5, cy = h * .38, r = Math.min(w, h) * .28;
      c.fillStyle = '#ffffff88'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
      c.strokeStyle = '#3a2a6a99'; c.lineWidth = 7; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6;
        c.beginPath(); c.moveTo(cx + Math.cos(a) * r * .8, cy + Math.sin(a) * r * .8);
        c.lineTo(cx + Math.cos(a) * r * .94, cy + Math.sin(a) * r * .94); c.stroke();
      }
      // clock hands ticking slowly
      c.lineCap = 'round';
      for (const [ang, len, lw] of [[t * .12 - 1.57, r * .72, 5], [t * .01 - 1.57, r * .48, 8]]) {
        c.lineWidth = lw; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len); c.stroke();
      }
      set(c, near); hills(c, w, h, h * .88, 6, .009, 2);
      // belfry arches on edges
      c.fillRect(0, 0, w * .08, h); c.fillRect(w * .92, 0, w * .08, h);
    } },

  { id: 'harbour', n: 'Harbour pier', light: ['#ffe8d4', '#f0a682', '#6d4b7a'], air: 'waves',
    d(c, w, h, t) {
      // lighthouse on right with sweeping warm beam
      const lx = w * .86, ly = h * .46, s = h / 460;
      const beam = Math.sin(t * .7) * .35;
      c.fillStyle = '#fff4b844';
      c.beginPath(); c.moveTo(lx, ly); c.lineTo(lx - w * .8, ly - h * (.25 + beam)); c.lineTo(lx - w * .8, ly + h * (.12 - beam)); c.fill();
      set(c, '#4a2e5a77');
      c.beginPath(); c.moveTo(lx - 24 * s, h * .85); c.lineTo(lx - 14 * s, ly); c.lineTo(lx + 14 * s, ly); c.lineTo(lx + 24 * s, h * .85); c.fill();
      c.fillStyle = '#fff5be'; c.beginPath(); c.arc(lx, ly - 4 * s, 9 * s, 0, 7); c.fill();
      // gentle harbour waves
      for (let i = 0; i < 3; i++) {
        set(c, i < 2 ? '#5a366a44' : near);
        c.beginPath(); c.moveTo(0, h);
        for (let x = 0; x <= w + 16; x += 16) c.lineTo(x, h * (.72 + i * .07) + Math.sin(x * .025 + t * (1 + i * .2) + i) * 5);
        c.lineTo(w, h); c.fill();
      }
      // pier posts on left
      set(c, near); c.fillRect(0, h * .83, w * .28, 10);
      for (let x = 18; x < w * .28; x += 48) c.fillRect(x, h * .77, 12, h * .24);
    } },

  { id: 'cavern', n: 'Crystal cave', light: ['#e6f4ff', '#9cc2f4', '#4b4696'], air: 'underwater',
    d(c, w, h, t) {
      // glowing crystal shards
      for (const [cx, cy, ch, ang] of [[.18, .88, 66, -.18], [.23, .88, 46, .14], [.8, .88, 72, .16], [.75, .88, 48, -.2]]) {
        c.save(); c.translate(w * cx, h * cy); c.rotate(ang);
        c.fillStyle = `rgba(255,255,255,${.4 + Math.sin(t * 2 + cx * 10) * .2})`;
        c.beginPath(); c.moveTo(-12, 0); c.lineTo(-9, -ch * .75); c.lineTo(0, -ch); c.lineTo(9, -ch * .75); c.lineTo(12, 0); c.fill();
        c.restore();
      }
      // stalactites along ceiling
      set(c, near);
      c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0);
      for (let x = w; x >= 0; x -= 44) {
        const drop = 24 + ((x * 37) % 52);
        c.lineTo(x, drop); c.lineTo(x - 22, 10);
      }
      c.fill();
      hills(c, w, h, h * .88, 10, .011, 3);
    } },
];

export const MORE_TALES = [
  { n: 'The Owl Who Forgot to Hoot', at: 'campfire', p: [
    ['owl', 'When the stars came out over the campfire woods, Owl opened her beak and went "Squeak!"'],
    ['mouse', '"Excuse me," said Mouse, "that is my noise. You may borrow it, but not after supper."'],
    ['fox', '"Try pointing your nose at the moon," said Fox. "Works wonders for howling."'],
    ['squirrel', 'Squirrel dropped an acorn from a branch. "Maybe you need a warm drink first?"'],
    ['bear', 'Bear let out a low, rumbling grumble. "Start in your tummy," he said, "and work upwards."'],
    ['bat', 'Bat hung upside down and winked. "Perhaps you are only holding your hoot upside down."'],
    ['owl', 'Owl took a deep breath, puffed her feathers, and out came the grandest "WHOOO!" the woods had ever heard. The end.'],
  ] },

  { n: 'The Great Pond Choir', at: 'pond', p: [
    ['frog', 'Frog tapped a reed with his webbed toe. "Quiet, everyone! Tonight the pond is putting on a concert."'],
    ['duck', 'Duck sang "Quack, quack!" right on time, and bowed three times before anyone clapped.'],
    ['goose', 'Goose took a giant breath and went "HONK!" so loudly that two lily pads floated away.'],
    ['tortoise', 'Tortoise poked his head out slowly. "Is it my solo yet? I have been practising humming."'],
    ['fish', 'Fish rose up and sang "Bloop, bloop, bloop," which everybody agreed was very modern.'],
    ['pelican', 'Pelican opened his giant pouch to hit the high note, and three surprised minnows applauded from inside.'],
    ['frog', 'Together they sang until the moon yawned, and the whole pond went to sleep in tune. The end.'],
  ] },

  { n: 'Barnaby Bull\'s Bedtime', at: 'farm', p: [
    ['bull', 'Barnaby Bull was wide awake in the farmyard. "I cannot sleep," he grumbled. "My horns are restless."'],
    ['sheep', '"Count me!" said Sheep, jumping over the fence. "One! Wait — there is only one of me."'],
    ['goat', '"I could eat the fence," offered Goat, "then you would not have to count anything."'],
    ['pig', 'Pig snuffled in the straw. "Have you tried rolling onto your other side and sighing loudly?"'],
    ['horse', '"A gentle trot round the barn always works for me," said Horse, nodding kindly.'],
    ['puppy', 'Puppy bounced up, curled right beside Barnaby\'s nose, and immediately started snoring.'],
    ['bull', 'Barnaby Bull smiled, closed his eyes, and was fast asleep before Cockerel could even think about morning. The end.'],
  ] },

  { n: 'The Whale With a Tickle', at: 'reef', p: [
    ['whale', 'Down in the coral reef, Whale had a terrible tickle right on the tip of her nose.'],
    ['dolphin', '"Hold your breath!" called Dolphin, doing two flips to show how it was done.'],
    ['jellyfish', '"Perhaps it was one of my fringes," drifted Jellyfish. "They do wander about."'],
    ['octopus', 'Octopus checked all eight corners of the reef at once. "Nothing in arms one through seven..."'],
    ['shark', 'Shark swam past very politely. "Do not look at me. I am only here for the kelp salad."'],
    ['crab', 'Then a tiny Crab sidestepped right off Whale\'s nose. "Oh! I thought you were a very large rock."'],
    ['whale', 'Whale laughed a huge bubbly laugh that lifted everybody up to the surface like a fountain. The end.'],
  ] },

  { n: 'The Teapot That Sailed Away', at: 'harbour', p: [
    ['teapot', 'One warm evening, a little Teapot grew tired of the kitchen shelf and decided to see the sea.'],
    ['sailboat', '"Hop aboard!" called Sailboat, dipping her mast by the harbour pier.'],
    ['crab', 'Crab waved from the posts. "Mind the splashes! Salt water spoils a good cup of cocoa."'],
    ['pelican', 'Pelican glided overhead. "Have you room for a saucer? I brought biscuits."'],
    ['dolphin', 'Dolphin raced alongside the bow, leaping over the glowing beam from the lighthouse.'],
    ['whale', 'Out in the bay, Whale rose up like an island, and Teapot tipped her spout to pour everyone a warm mug.'],
    ['teapot', 'Then Sailboat brought Teapot safely home before breakfast, still humming a sea shanty. The end.'],
  ] },

  { n: 'The Dinosaur Picnic', at: 'canyon', p: [
    ['bronto', 'Brontosaurus stretched her long neck into the canyon treetops. "Who wants the crunchy top leaves?"'],
    ['stego', 'Stegosaurus plodded over with her back plates shining. "Yes please! I brought fern sandwiches."'],
    ['ptero', 'Pterodactyl swooped down to set out the blanket, flapping up a small whirlwind of pebbles.'],
    ['beetle', 'A shiny Beetle marched straight up the tablecloth. "I am the official crumb inspector."'],
    ['scorpion', '"Do not forget the lemonade," said Scorpion, carefully holding two cups in her pincers.'],
    ['trex', 'T-Rex arrived last and tried to pass the sandwiches, but his tiny arms could barely reach the plate.'],
    ['bronto', 'So Brontosaurus passed them for him, and everybody roared with laughter until sunset. The end.'],
  ] },

  { n: 'The Witch\'s Missing Crown', at: 'clocktower', p: [
    ['witch', 'At five minutes to midnight, Witch patted her pointy hat. "My spare crown! Where did it go?"'],
    ['cat', 'Cat blinked slowly on the windowsill. "Have you tried looking where you left it?"'],
    ['bat', 'Bat zoomed round the big clockface. "Not on the twelve! Not on the six!"'],
    ['owl', 'Owl peered through the belfry arches. "Something shiny just floated past the stairs."'],
    ['ghost', 'Out drifted Ghost, wearing the crown upside down like a tiny golden teacup. "Booo! Is it straight?"'],
    ['crown', 'The crown gave a bright musical chime and hopped neatly onto Ghost\'s head the right way up.'],
    ['grandpa', 'Grandpa chuckled from the doorway. "Keep it for the night, Ghost — every tower needs a ruler." The end.'],
  ] },

  { n: 'Rocket to the Moon', at: 'space', p: [
    ['rocket', 'Five, four, three, two, one! The cardboard Rocket zoomed straight off the bedroom rug into the stars.'],
    ['dog', '"Are we there yet?" barked Dog, pressing his nose against the porthole.'],
    ['rabbit', '"Almost!" said Rabbit, steering with both ears. "I can see the craters from here."'],
    ['mouse', 'Mouse popped out of a pocket with a tiny fork. "I volunteered to check if the moon is cheese."'],
    ['unicorn', 'A silver Unicorn trotted across a moonbeam to greet them. "Welcome! Mind the stardust."'],
    ['mouse', 'Mouse took one tiny nibble of a moon rock. "Not cheese," she said. "More like shortbread!"'],
    ['heart', 'They waved a glowing heart back toward Earth, and drifted home just in time for bed. The end.'],
  ] },

  { n: 'The Lion Who Lost His Roar', at: 'desert', p: [
    ['lion', 'Under the starry dunes, Lion opened his mouth for a bedtime roar and out came a tiny "meep."'],
    ['monkey', 'Monkey giggled from a cactus. "Oh dear! We had better hold auditions for a spare roar!"'],
    ['parrot', '"Squawk! Squawk!" tried Parrot. "Very loud, very stylish, guaranteed to wake the neighbours."'],
    ['camel', 'Camel chewed thoughtfully. "A proper roar needs no hurry. Try humming first."'],
    ['kangaroo', 'Kangaroo bounced three times. "Maybe your roar got shaken loose! Give a big hop!"'],
    ['rhino', 'Rhino stomped his feet so hard the sand jumped. "There! Nothing wakes a roar like a good stomp."'],
    ['lion', 'Lion gave one mighty stomp, shook his spiky mane, and let out a golden ROAR that echoed across the desert. The end.'],
  ] },

  { n: 'The Blanket Fort Kingdom', at: 'bedroom', p: [
    ['grandpa', 'Under a sheet stretched over two chairs, Grandpa switched on the torch. "Now, who lives in this kingdom?"'],
    ['tree', 'First grew a tall storybook Tree, shading the pillows with ten swaying branches.'],
    ['deer', 'A gentle Deer tiptoed under the boughs, listening to the hush of the bedroom.'],
    ['bee', 'A sleepy Bee hummed once around a hanging paper star, looking for midnight honey.'],
    ['unicorn', 'Unicorn galloped past on the wall, leaving a trail of imaginary sparkles behind her.'],
    ['dragon', 'Dragon stretched his four-handed wings and promised to keep the blanket fort warm all night.'],
    ['phoenix', 'At last the great Phoenix rose above them all, glowing softly until everyone\'s eyes drifted shut. Goodnight.'],
  ] },
];
