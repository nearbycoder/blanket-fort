// Sand to rake, lanterns to float (18 tints & 18 wish prompts), and 9 sleepy companions to stroke.
import { h, button, rnd, pick, clamp, beep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
const el = (c, x, y, a, b, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, 7); c.fill(); };

export const LANTERN_TINTS = [
  '#ffb15a', '#ff8fa8', '#ffe07a', '#9fe0c8', '#b8a8ff', '#8fd0ff',
  '#ffc48c', '#ff9ec4', '#ffe9a8', '#a8f0b8', '#d4b8ff', '#9ee8ff',
  '#ff9a78', '#f6a8d4', '#f2e098', '#86e0c8', '#a8b4ff', '#ffd6b4',
];

export const LANTERN_WISHES = [
  'Sweet dreams', 'Warm hugs', 'A gentle day', 'Someone I love', 'Safe and cosy', 'Peace and quiet',
  'A good friend', 'Soft pillows', 'Kind words', 'Bright stars', 'Calm thoughts', 'A happy heart',
  'Gentle rain', 'Warm tea', 'Rest well', 'Be kind to me', 'Tomorrow is new', 'My family',
];

export const COMPANIONS = [
  { id: 'toast', name: 'Toast', kind: 'cat', fur: '#e8944a', mark: '#c4702c', belly: '#fff0dc', earIn: '#ffb8b0', eye: '#d8f08a', bed: '#c8506a', bedTop: '#e8708a', hz: [46, 54], note: 'This is Toast. Go slowly, from the ears to the tail.' },
  { id: 'mochi', name: 'Mochi', kind: 'calico', fur: '#fff4e6', mark: '#e88848', mark2: '#5c4038', belly: '#ffffff', earIn: '#ffb8c4', eye: '#b8e08a', bed: '#5a78b8', bedTop: '#7a98d8', hz: [50, 58], note: 'This is Mochi the calico. She loves slow, warm strokes.' },
  { id: 'bramble', name: 'Bramble', kind: 'cat', fur: '#9aa4b8', mark: '#5c6478', belly: '#e4e8f0', earIn: '#f2b8c4', eye: '#a8e8d4', bed: '#4a7a6a', bedTop: '#689e8c', hz: [42, 50], note: 'This is Bramble the silver tabby. Soft strokes help him drift off.' },
  { id: 'sooty', name: 'Sooty', kind: 'cat', fur: '#343046', mark: '#221e32', belly: '#48425e', earIn: '#7a5c72', eye: '#ffe26a', bed: '#8a527a', bedTop: '#ae729c', hz: [40, 48], note: 'This is Sooty, soft as velvet. Stroke gently and listen for the rumble.' },
  { id: 'snowball', name: 'Snowball', kind: 'cat', fur: '#f6f8ff', mark: '#dce2f0', belly: '#ffffff', earIn: '#ffc8d6', eye: '#8ed8ff', bed: '#6476c4', bedTop: '#8698e2', hz: [52, 60], note: 'This is Snowball. Fluffy as a winter cloud and very sleepy.' },
  { id: 'biscuit', name: 'Biscuit', kind: 'puppy', fur: '#d8a268', mark: '#9e6838', belly: '#fff2dc', earIn: '#c48654', eye: '#4a3020', bed: '#4c8478', bedTop: '#6ca89a', hz: [38, 44], note: 'This is Biscuit the sleepy puppy. Gentle pats make his tail thump softly.' },
  { id: 'pip', name: 'Pip', kind: 'fox', fur: '#e06c3c', mark: '#b44824', belly: '#fff4e4', earIn: '#4a2824', eye: '#ffd26a', bed: '#4a5c9a', bedTop: '#6a7ec0', hz: [48, 56], note: 'This is Pip the curled-up fox. Warm and tucked inside his bushy tail.' },
  { id: 'clover', name: 'Clover', kind: 'bunny', fur: '#e6d8c4', mark: '#c4b096', belly: '#fff8ee', earIn: '#ffc2cc', eye: '#5a4438', bed: '#7c64b0', bedTop: '#9c84d0', hz: [56, 64], note: 'This is Clover the lop-eared bunny. Stroke softly behind the long ears.' },
  { id: 'pebble', name: 'Pebble', kind: 'hedgehog', fur: '#8c6a52', mark: '#5c4232', belly: '#f6e4cc', earIn: '#e4b8a4', eye: '#342620', bed: '#528058', bedTop: '#72a478', hz: [54, 62], note: 'This is Pebble the cosy hedgehog. Very gentle strokes keep the quills flat and happy.' },
];

export function rooms({ night, twinkle, hills, say, input }) {
  // ---- a tray of sand and a rake
  let sand = null, sc = null, stones = [], rake = null, held = null, far = 0, trail = 0, last = null, smooth = 0;
  const tray = (w, hh) => { const top = 166, low = w < 620 ? 156 : 152; return [w * .5 - Math.min(w - 28, 940) / 2, top, Math.min(w - 28, 940), Math.max(160, hh - top - low)]; };
  function fresh(w, hh, keep) { const [, , W, H] = tray(w, hh); sand = h('canvas', { width: Math.round(W), height: Math.round(H) }); sc = sand.getContext('2d'); sc.fillStyle = '#ecd9b0'; sc.fillRect(0, 0, W, H); for (let i = 0; i < W * H / 90; i++) { sc.fillStyle = i % 2 ? '#ffffff40' : '#b8945a38'; sc.fillRect(Math.random() * W, Math.random() * H, 2, 2); } if (!keep) stones = [[.22, .34, 46, '#6f7890'], [.29, .5, 27, '#8d96ac'], [.76, .66, 38, '#7f7488']].map(([x, y, r, f]) => ({ x: x * W, y: y * H, r: r * clamp(W / 760, .62, 1), f })); stones.forEach((q) => { q.x = clamp(q.x, q.r, W - q.r); q.y = clamp(q.y, q.r, H - q.r); rings(q); }); }
  const line = (path, x = 0, y = 0) => { for (const [d, f, w] of [[0, '#b8945a90', 3.4], [2.6, '#fff8e4b0', 2]]) { sc.strokeStyle = f; sc.lineWidth = w; sc.lineCap = 'butt'; sc.save(); sc.translate(x + d, y + d); sc.stroke(path); sc.restore(); } };
  const rings = (q) => { for (let i = 1; i < 4; i++) { const p = new Path2D(); p.ellipse(q.x, q.y + q.r * .1, q.r + i * 11, q.r * .8 + i * 11, 0, 0, 7); line(p); } };
  const at = (x, y, w, hh) => { const [X, Y] = tray(w, hh); return [x - X, y - Y]; };
  const garden = {
    name: 'Rake the sand', short: 'Sand', enter: () => { sand = null; rake = null; },
    extra: () => h('div', { class: 'tell mid' }, button('Smooth it over', () => { smooth = 1; sfx('brush', { vol: .4 }); }, { class: 'btn soft', style: '--page:#1c1f5a' })),
    draw(c, w, hh, dt, t) {
      const [X, Y, W, H] = tray(w, hh); if (!sand || Math.abs(sand.width - W) > 1 || Math.abs(sand.height - H) > 1) fresh(w, hh, stones.length > 0 && !!sand); night(c, w, hh, '#3a2f6a', '#c98a9a'); twinkle(c, w, hh, .4); if (smooth > 0) { smooth -= dt * .7; sc.fillStyle = '#ecd9b030'; sc.fillRect(0, 0, W, H); if (smooth <= 0) fresh(w, hh, true); }
      c.fillStyle = '#0003'; c.beginPath(); c.roundRect(X - 6, Y + 2, W + 12, H + 20, 22); c.fill(); c.fillStyle = '#6a4030'; c.beginPath(); c.roundRect(X - 13, Y - 13, W + 26, H + 26, 20); c.fill(); c.save(); c.beginPath(); c.roundRect(X, Y, W, H, 8); c.clip(); c.drawImage(sand, X, Y); for (const q of stones) { c.fillStyle = '#7a5a3055'; el(c, X + q.x + 6, Y + q.y + q.r * .4, q.r * 1.02, q.r * .72); c.fillStyle = q.f; el(c, X + q.x, Y + q.y, q.r, q.r * .76); c.fillStyle = '#ffffff30'; el(c, X + q.x - q.r * .28, Y + q.y - q.r * .28, q.r * .48, q.r * .24, -.3); }
      if (rake) { const a = rake.a; c.translate(X + rake.x, Y + rake.y); c.rotate(a); c.fillStyle = '#8a5a34'; c.beginPath(); c.roundRect(-9, -36, 13, 72, 6); c.fill(); c.fillStyle = '#c98a4b'; c.beginPath(); c.roundRect(2, -5, 150, 10, 5); c.fill(); } c.restore();
      say(trail > 2600 ? 'Look at that' : 'Rake the sand', trail > 2600 ? 'It does not have to be anything. It is just nice to look at.' : 'Slow lines are the best lines. You can move the stones, too.');
    },
    down(x, y, w, hh) { const [a, b] = at(x, y, w, hh); last = [a, b]; held = stones.find((q) => Math.hypot(q.x - a, (q.y - b) * 1.25) < q.r + 8) ?? null; if (held) sfx('felt-step', { vol: .5 }); },
    move(x, y, w, hh) {
      if (!last || !sc) return; const [a, b] = at(x, y, w, hh), [, , W, H] = tray(w, hh); if (held) { held.x = clamp(a, held.r, W - held.r); held.y = clamp(b, held.r, H - held.r); return; } const dx = a - last[0], dy = b - last[1], d = Math.hypot(dx, dy); if (d < 7) return; const want = Math.atan2(dy, dx) + Math.PI, was = rake?.a ?? want, turn = Math.atan2(Math.sin(want - was), Math.cos(want - was)), ang = was + turn * .5, old = rake ?? { x: last[0], y: last[1], a: ang };
      const p = new Path2D(); for (let i = -2; i < 3; i++) { p.moveTo(old.x - Math.sin(old.a) * i * 13, old.y + Math.cos(old.a) * i * 13); p.lineTo(a - Math.sin(ang) * i * 13, b + Math.cos(ang) * i * 13); } sc.fillStyle = '#ecd9b066'; sc.beginPath(); sc.arc((a + old.x) / 2, (b + old.y) / 2, 30, 0, 7); sc.fill(); line(p); rake = { x: a, y: b, a: ang }; trail += d; far += d; if (far > 110) { far = 0; sfx('brush', { vol: .16, rate: rnd(.6, .8) }); } last = [a, b];
    },
    up() { if (held) { rings(held); sfx('felt-step', { vol: .4 }); held = null; } rake = null; last = null; },
  };

  // ---- paper lanterns on a lake (18 tints & 18 wish chips)
  let boats = [], sent = 0;
  const set = (x, text = '') => { if (boats.length > 21) boats.shift(); boats.push({ x, k: 0, a: rnd(0, 6), f: LANTERN_TINTS[sent++ % LANTERN_TINTS.length], text }); sfx('chime', { vol: .25, rate: pick([.5, .6, .67, .75, .9]) }); };
  const lanterns = {
    name: 'Float a lantern', short: 'Lantern', enter: () => { boats = [{ x: .36, k: .3, a: 1, f: LANTERN_TINTS[0], text: '' }, { x: .62, k: .55, a: 3, f: LANTERN_TINTS[1], text: '' }]; }, sound: 'crickets',
    extra: () => h('div', { class: 'stack' },
      h('div', { class: 'chips' }, LANTERN_WISHES.map((w) => h('button', { class: 'chip', type: 'button', onclick: () => set(rnd(.28, .72), w) }, w))),
      input('Somebody you love, or something nice', 'Let it go', (s) => set(rnd(.38, .62), s), 26)),
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#0e1040', '#4a3f8a'); twinkle(c, w, hh * .6); const far2 = hh * .43, near = hh - (w < 620 ? 195 : 175); c.fillStyle = '#1c1c58'; c.beginPath(); c.moveTo(0, far2 + 4); for (let x = 0; x <= w + 24; x += 24) c.lineTo(x, far2 - 34 - Math.sin(x * .008 + 1) * 24 - Math.sin(x * .021) * 9); c.lineTo(w, far2 + 4); c.fill(); const g = c.createLinearGradient(0, far2, 0, hh); g.addColorStop(0, '#3a3a8a'); g.addColorStop(1, '#10103c'); c.fillStyle = g; c.fillRect(0, far2, w, hh - far2); c.fillStyle = '#ffe9a8'; el(c, w * .8, hh * .24, 26, 26); c.fillStyle = '#ffe9a830'; for (let i = 0; i < 9; i++) el(c, w * .8 + Math.sin(t + i) * 7, far2 + 12 + i * i * 4, 26 - i * 1.6, 2.5);
      c.strokeStyle = '#ffffff16'; c.lineWidth = 2; for (let i = 0; i < 16; i++) { const y = far2 + 14 + i * i * 2.1, x = (i * 211 + t * 5 * (i % 2 ? 1 : -1)) % w; c.beginPath(); c.moveTo(x - 26 - i * 3, y); c.lineTo(x + 26 + i * 3, y); c.stroke(); }
      boats = boats.filter((b) => { b.k += dt / 46; const u = 1 - (1 - b.k) ** 1.7, y = near + (far2 + 6 - near) * u, s = (1.25 - u * 1.12) * clamp(w / 800, .74, 1.1), x = w * (.5 + (b.x - .5) * (1 - u * .72)) + Math.sin(t * .4 + b.a) * 24 * s, a = Math.min(1, b.k * 22, (1 - b.k) * 7), bob = Math.sin(t * 1.3 + b.a) * 4 * s; c.save(); c.globalAlpha = Math.max(0, a); c.translate(x, y + bob); c.scale(s, s); const gl = c.createRadialGradient(0, -30, 8, 0, -30, 130); gl.addColorStop(0, b.f + '88'); gl.addColorStop(1, b.f + '00'); c.fillStyle = gl; c.fillRect(-130, -160, 260, 260); c.fillStyle = b.f + '40'; for (let i = 0; i < 5; i++) el(c, Math.sin(t * 2 + i + b.a) * 4, 16 + i * 12, 34 - i * 4, 3.5); c.rotate(Math.sin(t + b.a) * .04); c.fillStyle = '#5a3a4a'; c.beginPath(); c.moveTo(-46, -2); c.lineTo(46, -2); c.lineTo(34, 11); c.lineTo(-34, 11); c.fill(); const p = c.createLinearGradient(0, -78, 0, 0); p.addColorStop(0, b.f); p.addColorStop(1, '#fff6d8'); c.fillStyle = p; c.beginPath(); c.roundRect(-37, -78, 74, 77, 9); c.fill(); c.strokeStyle = '#ffffff70'; c.lineWidth = 2.5; c.strokeRect(-37, -52 + 14, 74, .1); if (b.text) { c.fillStyle = '#4a2440'; c.font = '700 14px Andika'; c.textAlign = 'center'; c.textBaseline = 'middle'; const L = (b.text.match(/.{1,9}(\s|$)|\S{1,9}/g) ?? [b.text]).slice(0, 4); L.forEach((q, i) => c.fillText(q.trim(), 0, -40 + (i - (L.length - 1) / 2) * 16)); } c.restore(); return b.k < 1; }); if (!boats.length) set(rnd(.35, .65));
      say(sent > 3 ? 'There they go' : 'Float a lantern', sent > 3 ? 'Every one is a little light for somebody.' : 'Tap the water, pick a wish, or write your own.');
    },
    down(x, y, w, hh) { if (y > hh * .44) set(clamp(.5 + (x / w - .5) * 1.1, .06, .94)); },
  };

  // ---- 9 sleepy companions who like to be stroked slowly
  let purr = 0, fast = 0, hearts = [], purrAt = 0, wink = 0, stroked = 0, was = null, petIdx = 0;
  const cat = {
    name: 'Stroke the cat', short: 'Cat', enter: () => { purr = 0; hearts = []; stroked = 0; }, sound: 'fire',
    extra: () => {
      const lbl = h('span', `${COMPANIONS[petIdx].name} (${petIdx + 1}/${COMPANIONS.length})`);
      const step = (d) => { petIdx = (petIdx + d + COMPANIONS.length) % COMPANIONS.length; purr = 0; wink = 0; lbl.textContent = `${COMPANIONS[petIdx].name} (${petIdx + 1}/${COMPANIONS.length})`; sfx('pop', { vol: .3 }); };
      return h('div', { class: 'tell mid' },
        button('<', () => step(-1), { class: 'btn soft', style: '--page:#1c1f5a', 'aria-label': 'Previous friend' }),
        button(lbl, () => step(1), { class: 'btn soft', style: '--page:#1c1f5a' }),
        button('>', () => step(1), { class: 'btn soft', style: '--page:#1c1f5a', 'aria-label': 'Next friend' }));
    },
    draw(c, w, hh, dt, t) {
      const pet = COMPANIONS[petIdx];
      const s = Math.min(w / 640, hh / 760, 1.15), x = w / 2, y = hh * .52, br = Math.sin(t * (1.5 - purr * .4));
      purr = Math.max(0, purr - dt * .035); fast = Math.max(0, fast - dt); wink = Math.max(0, wink - dt);
      const g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, '#3a2450'); g.addColorStop(1, '#8a4a5a'); c.fillStyle = g; c.fillRect(0, 0, w, hh);
      const f = c.createRadialGradient(w * .5, hh * .9, 20, w * .5, hh * .9, Math.max(w, hh) * .7); f.addColorStop(0, `rgba(255,176,90,${.42 + Math.sin(t * 9) * .02 + Math.sin(t * 5.3) * .03})`); f.addColorStop(1, 'rgba(255,176,90,0)'); c.fillStyle = f; c.fillRect(0, 0, w, hh);
      c.save(); c.translate(x, y); c.scale(s, s);
      // cushion
      c.fillStyle = '#00000030'; el(c, 0, 132, 270, 42);
      c.fillStyle = pet.bed; el(c, 0, 96, 262, 74);
      c.fillStyle = pet.bedTop; el(c, 0, 78, 244, 60);
      c.strokeStyle = '#ffffff50'; c.lineWidth = 3; c.setLineDash([9, 9]); c.beginPath(); c.ellipse(0, 78, 226, 48, 0, 0, 7); c.stroke(); c.setLineDash([]);

      // body
      const b = 1 + br * .018;
      c.save(); c.translate(22, 84); c.scale(1, b);
      if (pet.kind === 'hedgehog') {
        c.fillStyle = pet.mark;
        for (let i = 0; i < 15; i++) {
          const ang = Math.PI + (i / 14) * Math.PI;
          c.save(); c.rotate(ang); c.beginPath(); c.moveTo(148, -14); c.lineTo(186 - purr * 14, 0); c.lineTo(148, 14); c.fill(); c.restore();
        }
      }
      c.fillStyle = pet.fur;
      c.beginPath(); c.moveTo(-176, 0); c.bezierCurveTo(-178, -118, -84, -170, 22, -166); c.bezierCurveTo(134, -160, 178, -82, 170, 0); c.bezierCurveTo(140, 34, -140, 34, -176, 0); c.fill();
      if (pet.kind === 'cat') {
        c.strokeStyle = pet.mark; c.lineWidth = 13; c.lineCap = 'round';
        for (const [a, q] of [[-6, -160], [48, -156], [98, -134], [136, -98]]) { c.beginPath(); c.moveTo(a, q); c.quadraticCurveTo(a + 10, q + 28, a - 2, q + 52); c.stroke(); }
      } else if (pet.kind === 'calico') {
        c.fillStyle = pet.mark; el(c, -30, -110, 62, 42, -.2); el(c, 96, -78, 52, 40, .4);
        c.fillStyle = pet.mark2; el(c, 42, -124, 48, 34, .2);
      } else if (pet.kind === 'puppy') {
        c.fillStyle = pet.mark; el(c, 74, -104, 54, 38, .3);
      } else if (pet.kind === 'hedgehog') {
        c.fillStyle = pet.belly; el(c, -40, -10, 96, 36);
      }
      c.restore();

      // tail
      const tip = Math.sin(t * (pet.kind === 'puppy' ? 3.2 : .9)) * 9 + purr * Math.sin(t * 2.2) * 6;
      if (pet.kind === 'bunny') {
        c.fillStyle = pet.belly; el(c, 178, 38, 36, 34);
      } else if (pet.kind !== 'hedgehog') {
        c.strokeStyle = pet.fur; c.lineWidth = pet.kind === 'fox' ? 56 : 42; c.lineCap = 'round';
        c.beginPath(); c.moveTo(176, 66); c.bezierCurveTo(168, 118, 60, 122, -34, 108 + tip * .4); c.stroke();
        c.strokeStyle = pet.belly; c.beginPath(); c.moveTo(-26, 109 + tip * .4); c.lineTo(-56, 102 + tip); c.stroke();
        if (pet.kind === 'cat') {
          c.strokeStyle = pet.mark; c.lineWidth = 11; c.lineCap = 'butt';
          for (const a of [54, 102, 142]) { c.beginPath(); c.moveTo(a, 96 - (a - 54) * .12); c.lineTo(a - 5, 126 - (a - 54) * .22); c.stroke(); }
        }
      }

      // head
      c.save(); c.translate(-112, 18 + br * 2.4); c.rotate(-.07 - purr * .07);
      if (pet.kind === 'puppy') {
        for (const k of [-1, 1]) { c.fillStyle = pet.mark; el(c, k * 84, 14, 28, 62, k * -.22); }
      } else if (pet.kind === 'bunny') {
        for (const k of [-1, 1]) { c.fillStyle = pet.fur; el(c, k * 86, 26, 24, 72, k * -.16); c.fillStyle = pet.earIn; el(c, k * 86, 32, 12, 48, k * -.16); }
      } else if (pet.kind === 'hedgehog') {
        for (const k of [-1, 1]) { c.fillStyle = pet.fur; el(c, k * 66, -46, 22, 22); c.fillStyle = pet.earIn; el(c, k * 66, -46, 12, 12); }
      } else {
        for (const k of [-1, 1]) {
          c.fillStyle = pet.kind === 'calico' && k > 0 ? pet.mark2 : pet.fur;
          c.beginPath(); c.moveTo(k * 78, -22); c.quadraticCurveTo(k * 84, -92, k * 66 + (fast ? k * 9 : 0), -104); c.quadraticCurveTo(k * 36, -92, k * 18, -62); c.fill();
          c.fillStyle = pet.earIn;
          c.beginPath(); c.moveTo(k * 68, -40); c.quadraticCurveTo(k * 72, -76, k * 62 + (fast ? k * 7 : 0), -86); c.quadraticCurveTo(k * 44, -76, k * 34, -58); c.fill();
        }
      }
      c.fillStyle = pet.kind === 'hedgehog' ? pet.belly : pet.fur;
      el(c, 0, 0, 90, 74);
      if (pet.kind === 'cat') {
        c.strokeStyle = pet.mark; c.lineWidth = 9;
        for (const k of [-20, 0, 20]) { c.beginPath(); c.moveTo(k, -70 + Math.abs(k) * .2); c.lineTo(k * .8, -46); c.stroke(); }
      } else if (pet.kind === 'calico') {
        c.fillStyle = pet.mark; el(c, -44, -36, 34, 26, -.3);
      } else if (pet.kind === 'fox') {
        c.fillStyle = pet.belly; el(c, -46, 24, 42, 28); el(c, 46, 24, 42, 28);
      }
      c.fillStyle = pet.belly; el(c, -20, 28, 28, 22); el(c, 20, 28, 28, 22);
      c.fillStyle = pet.kind === 'puppy' || pet.kind === 'fox' || pet.kind === 'hedgehog' ? '#3a2824' : '#ff8f98';
      c.beginPath(); c.moveTo(-10, 10); c.lineTo(10, 10); c.lineTo(0, 21); c.fill();
      c.strokeStyle = '#6a3a24'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 20); c.lineTo(0, 27); c.moveTo(-18, 30); c.quadraticCurveTo(-8, 40, 0, 27); c.quadraticCurveTo(8, 40, 18, 30); c.stroke();
      const open = wink > 9.5 && wink < 13.5 ? Math.sin((wink - 9.5) / 4 * Math.PI) : 0;
      for (const k of [-1, 1]) {
        if (open > .15) { c.fillStyle = pet.eye; el(c, k * 42, -10, 17, 15 * open); c.fillStyle = '#2a1a34'; el(c, k * 42, -10, 6, 13 * open); }
        else { c.beginPath(); c.arc(k * 42, -18, 17, .35, 2.79); c.stroke(); }
      }
      if (pet.kind === 'cat' || pet.kind === 'calico' || pet.kind === 'fox' || pet.kind === 'bunny') {
        c.lineWidth = 2.5; c.strokeStyle = '#fff0dcc0';
        for (const k of [-1, 1]) for (const q of [-7, 3, 13]) { c.beginPath(); c.moveTo(k * 48, 24 + q * .5); c.lineTo(k * 104, 18 + q * 1.5 + Math.sin(t * 30) * purr); c.stroke(); }
      }
      c.restore(); c.restore();

      hearts = hearts.filter((q) => { q.l -= dt * .5; q.y -= dt * 46; const X = q.x + Math.sin(q.l * 6) * 12, r = 11 * Math.min(1, q.l * 2); c.fillStyle = `rgba(255,150,176,${Math.max(0, Math.min(1, q.l * 1.5))})`; c.beginPath(); c.moveTo(X, q.y + r); c.bezierCurveTo(X - r * 2, q.y - r * .4, X - r * .8, q.y - r * 1.5, X, q.y - r * .4); c.bezierCurveTo(X + r * .8, q.y - r * 1.5, X + r * 2, q.y - r * .4, X, q.y + r); c.fill(); return q.l > 0; });
      if (purr > .12 && t > purrAt) { purrAt = t + .92; const out = (purrAt / .92 | 0) % 2; for (let i = 0; i < 17; i++) beep(out ? pet.hz[0] : pet.hz[1], .036, { at: i * .049, type: 'triangle', vol: .05 + .16 * purr * Math.sin((i + 1) / 18 * Math.PI) }); }
      if (purr > .96 && !wink) { wink = 14; }
      say(fast > 0 ? 'Slower than that' : purr > .7 ? `${pet.name} is so cosy` : purr > .2 ? 'Oh, that is nice' : `Stroke ${pet.name}`,
        fast > 0 ? 'Sleepy friends like a slow, soft hand. Pretend your finger is asleep.' : purr > .7 ? 'When a sleepy friend blinks slowly at you, it means they feel safe. Try blinking back.' : pet.note);
    },
    down(x, y) { was = [x, y, performance.now()]; },
    move(x, y, w, hh) { if (!was) { was = [x, y, performance.now()]; return; } const now = performance.now(), d = Math.hypot(x - was[0], y - was[1]), ms = now - was[2]; if (ms < 60) return; was = [x, y, now]; const s = Math.min(w / 640, hh / 760, 1.15); if (Math.abs(x - w / 2) > 215 * s || y < hh * .52 - 110 * s || y > hh * .52 + 140 * s) return; const v = d / ms; if (v > 1.7) { fast = 1.6; purr = Math.max(0, purr - .05); return; } if (d < 2) return; purr = Math.min(1, purr + .011); stroked += d; if (stroked > 190) { stroked = 0; if (hearts.length < 12) hearts.push({ x: x + rnd(-20, 20), y: y - 30, l: 1.4 }); } },
    up() { was = null; },
  };
  return { garden, lanterns, cat };
}
