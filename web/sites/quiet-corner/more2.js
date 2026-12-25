// Eighteen more gentle, interactive calming rooms for The Quiet Corner.
import { h, button, rnd, pick, clamp, beep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';

const el = (c, x, y, a, b, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, 7); c.fill(); };
const TAU = Math.PI * 2;
const PENTA = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

export function rooms2({ night, twinkle, hills, say }) {
  // 1. Ripple koi pond
  let ripples = [], koi = [];
  const pond = {
    name: 'Ripple pond', short: 'Pond', sound: 'underwater',
    enter: () => {
      ripples = [{ x: .5, y: .55, r: 10, a: .7 }];
      koi = Array.from({ length: 6 }, (_, i) => ({ x: rnd(.18, .82), y: rnd(.28, .76), a: rnd(0, TAU), sp: rnd(.022, .038), col: ['#ff8858', '#ffd26a', '#fff4e4', '#ff6e78', '#ffa86a', '#f6c88a'][i], sz: rnd(15, 23), ph: rnd(0, 6) }));
    },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#10344c', '#205c72');
      for (const [lx, ly, r, ang] of [[.18, .32, 42, .4], [.82, .36, 48, 2.5], [.24, .74, 38, 1.1], [.78, .72, 44, -.6]]) {
        c.save(); c.translate(lx * w, ly * hh); c.rotate(ang + Math.sin(t * .4 + lx * 5) * .04);
        c.fillStyle = '#388e64'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, .22, TAU - .22); c.closePath(); c.fill();
        if (r > 43) { c.fillStyle = '#ff9ec4'; for (let i = 0; i < 6; i++) { const a = i * TAU / 6; el(c, Math.cos(a) * 10, Math.sin(a) * 10, 9, 5, a); } c.fillStyle = '#ffe07a'; el(c, 0, 0, 5, 5); }
        c.restore();
      }
      for (const f of koi) {
        f.a += Math.sin(t * .6 + f.ph) * dt * .45;
        f.x += Math.cos(f.a) * f.sp * dt; f.y += Math.sin(f.a) * f.sp * dt;
        if (f.x < .08 || f.x > .92) f.a = Math.PI - f.a;
        if (f.y < .18 || f.y > .84) f.a = -f.a;
        c.save(); c.translate(f.x * w, f.y * hh); c.rotate(f.a);
        const wag = Math.sin(t * 5 + f.ph) * 5;
        c.fillStyle = '#0a203044'; el(c, -2, 6, f.sz * 1.1, f.sz * .46);
        c.fillStyle = f.col; el(c, 0, 0, f.sz, f.sz * .42);
        c.beginPath(); c.moveTo(-f.sz * .85, 0); c.lineTo(-f.sz * 1.55, -f.sz * .38 + wag); c.lineTo(-f.sz * 1.55, f.sz * .38 + wag); c.closePath(); c.fill();
        c.restore();
      }
      ripples = ripples.filter((r) => {
        r.r += dt * 52; r.a -= dt * .28;
        c.strokeStyle = `rgba(190,240,255,${Math.max(0, r.a)})`; c.lineWidth = 2.2;
        c.beginPath(); c.arc(r.x * w, r.y * hh, r.r, 0, TAU); c.stroke();
        return r.a > 0;
      });
      say('Ripple pond', 'Tap the quiet water to send a slow ring drifting out.');
    },
    down(x, y, w, hh) {
      ripples.push({ x: x / w, y: y / hh, r: 6, a: .85 });
      for (const f of koi) if (Math.hypot(f.x * w - x, f.y * hh - y) < 110) f.a = Math.atan2(f.y * hh - y, f.x * w - x);
      sfx('chime', { vol: .18, rate: rnd(.55, .9) });
    },
    move(x, y, w, hh) { if (Math.random() < .15) ripples.push({ x: x / w, y: y / hh, r: 4, a: .55 }); },
  };

  // 2. Soft clouds
  let clds = [], pushC = null;
  const clouds = {
    name: 'Soft clouds', short: 'Clouds', sound: 'wind',
    enter: () => {
      clds = Array.from({ length: 8 }, (_, i) => ({ x: (i / 8 + rnd(0, .1)) % 1, y: rnd(.24, .74), s: rnd(.7, 1.35), vx: rnd(.008, .018), tint: i % 2 ? '#fff4f8' : '#ffe8e0' }));
    },
    draw(c, w, hh, dt) {
      night(c, w, hh, '#4e68b4', '#f2b8b4'); twinkle(c, w, hh * .5, .45);
      for (const q of clds) {
        q.x += q.vx * dt; if (q.x > 1.2) q.x = -.2; if (q.x < -.2) q.x = 1.2;
        q.vx += (.012 - q.vx) * dt * .6;
        c.save(); c.translate(q.x * w, q.y * hh); c.scale(q.s, q.s);
        c.fillStyle = q.tint + 'cc';
        for (const [dx, dy, r] of [[-42, 8, 28], [42, 10, 26], [-16, -12, 36], [18, -6, 32], [0, 12, 34]]) el(c, dx, dy, r, r * .82);
        c.restore();
      }
      say('Soft clouds', 'Watch them drift, or nudge a cloud gently across the sky.');
    },
    down(x, y, w, hh) {
      pushC = clds.find((q) => Math.hypot(q.x * w - x, q.y * hh - y) < 84 * q.s) ?? null;
      if (pushC) sfx('whoosh', { vol: .16, rate: .7 });
    },
    move(x, y, w, hh) { if (pushC) { pushC.vx = clamp((x / w - pushC.x) * 2.5, -.25, .25); pushC.x = x / w; pushC.y = clamp(y / hh, .18, .8); } },
    up() { pushC = null; },
  };

  // 3. Firefly jar
  let flies = [], inJar = 0;
  const fireflies = {
    name: 'Firefly jar', short: 'Fireflies', sound: 'crickets',
    enter: () => {
      inJar = 0;
      flies = Array.from({ length: 24 }, () => ({ x: rnd(.1, .9), y: rnd(.2, .74), vx: rnd(-.03, .03), vy: rnd(-.02, .02), ph: rnd(0, 6), jar: false }));
    },
    extra: () => h('div', { class: 'tell mid' }, button('Open the jar', () => {
      flies.forEach((f) => { if (f.jar) { f.jar = false; f.vy = rnd(-.18, -.08); f.vx = rnd(-.12, .12); } });
      inJar = 0; sfx('twinkle', { vol: .35 });
    }, { class: 'btn soft', style: '--page:#1c1f5a' })),
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#0d1438', '#2a3c6a'); twinkle(c, w, hh * .6, .6); hills(c, w, hh, ['#1e3848', '#152b38', '#0d1e2a']);
      const jx = w * .5, jy = hh * .64, jw = Math.min(130, w * .26), jh = jw * 1.25;
      c.save(); c.translate(jx, jy);
      c.fillStyle = '#ffffff18'; c.strokeStyle = '#ffffff66'; c.lineWidth = 3;
      c.beginPath(); c.roundRect(-jw / 2, -jh / 2, jw, jh, 24); c.fill(); c.stroke();
      c.fillStyle = '#a87c54'; c.beginPath(); c.roundRect(-jw * .36, -jh / 2 - 14, jw * .72, 16, 6); c.fill();
      c.restore();
      for (const f of flies) {
        if (f.jar) {
          f.x += f.vx * dt; f.y += f.vy * dt;
          const lx = (jx - jw * .36) / w, rx = (jx + jw * .36) / w, ty = (jy - jh * .36) / hh, by = (jy + jh * .36) / hh;
          if (f.x < lx || f.x > rx) { f.vx *= -1; f.x = clamp(f.x, lx, rx); }
          if (f.y < ty || f.y > by) { f.vy *= -1; f.y = clamp(f.y, ty, by); }
        } else {
          f.vx += Math.sin(t + f.ph) * dt * .03; f.vy += Math.cos(t * .8 + f.ph) * dt * .03;
          f.vx *= .98; f.vy *= .98; f.x += f.vx * dt; f.y += f.vy * dt;
          if (f.x < .05 || f.x > .95) f.vx *= -1;
          if (f.y < .16 || f.y > .8) f.vy *= -1;
        }
        const glow = .45 + .55 * Math.sin(t * 2.6 + f.ph) ** 2, X = f.x * w, Y = f.y * hh;
        const g = c.createRadialGradient(X, Y, 1, X, Y, 22); g.addColorStop(0, `rgba(255,240,140,${glow})`); g.addColorStop(1, 'rgba(255,240,140,0)');
        c.fillStyle = g; el(c, X, Y, 22, 22);
        c.fillStyle = '#fff9c4'; el(c, X, Y, 3.5, 3.5);
      }
      say(inJar ? `${inJar} tiny lanterns` : 'Firefly jar', 'Tap a firefly to invite it into the jar, or open the lid to let them dance.');
    },
    down(x, y, w, hh) {
      const f = flies.find((q) => !q.jar && Math.hypot(q.x * w - x, q.y * hh - y) < 42);
      if (f) { f.jar = true; f.x = .5 + rnd(-.04, .04); f.y = .64 + rnd(-.04, .04); f.vx = rnd(-.02, .02); f.vy = rnd(-.02, .02); inJar++; sfx('twinkle', { vol: .25, rate: rnd(.8, 1.3) }); }
    },
  };

  // 4. Bamboo wind chimes
  let tubes = [];
  const chimes = {
    name: 'Wind chimes', short: 'Chimes', sound: 'wind',
    enter: () => {
      tubes = Array.from({ length: 7 }, (_, i) => ({ ang: 0, v: 0, len: 130 + i * 24, col: ['#ffe49a', '#ffd0a8', '#ffb4c4', '#d8b8ff', '#a8d8ff', '#a8f0d8', '#d4f4a8'][i], f: PENTA[i] }));
    },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#1d2254', '#5c669e'); twinkle(c, w, hh * .6, .55);
      const topY = hh * .2, span = Math.min(w * .72, 460), leftX = w / 2 - span / 2;
      c.fillStyle = '#8a5e3c'; c.beginPath(); c.roundRect(leftX - 24, topY - 12, span + 48, 18, 9); c.fill();
      tubes.forEach((tb, i) => {
        const x = leftX + (i / (tubes.length - 1)) * span;
        tb.v += (-tb.ang * 9 + Math.sin(t * .8 + i) * .04) * dt;
        tb.v *= .985; tb.ang += tb.v * dt;
        c.save(); c.translate(x, topY + 6); c.rotate(tb.ang);
        c.strokeStyle = '#ffffff88'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 44); c.stroke();
        c.fillStyle = tb.col; c.beginPath(); c.roundRect(-13, 44, 26, tb.len, 12); c.fill();
        c.fillStyle = '#ffffff55'; c.fillRect(-7, 52, 5, tb.len - 16);
        c.restore();
      });
      say('Wind chimes', 'Swipe gently across the chimes to hear a soft tune.');
    },
    down(x, y, w, hh) { chimes.move(x, y, w, hh); },
    move(x, y, w, hh) {
      const span = Math.min(w * .72, 460), leftX = w / 2 - span / 2;
      tubes.forEach((tb, i) => {
        const tx = leftX + (i / (tubes.length - 1)) * span;
        if (Math.abs(x - tx) < 28 && y > hh * .2 && y < hh * .8 && Math.abs(tb.v) < .8) {
          tb.v = (x < tx ? 1 : -1) * rnd(1.4, 2.2);
          beep(tb.f, .65, { type: 'sine', vol: .12 });
        }
      });
    },
  };

  // 5. Slow soap bubbles
  let bubs = [], popped = 0;
  const addBub = (x, y, r) => { if (bubs.length > 34) bubs.shift(); bubs.push({ x, y, r: r ?? rnd(22, 54), vy: rnd(-28, -14), ph: rnd(0, 6), hue: rnd(180, 340) }); };
  const bubbles = {
    name: 'Slow bubbles', short: 'Bubbles',
    enter: () => { popped = 0; bubs = Array.from({ length: 14 }, () => ({ x: rnd(.1, .9), y: rnd(.2, .85), r: rnd(22, 52), vy: rnd(-26, -12), ph: rnd(0, 6), hue: rnd(180, 340) })); },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#283278', '#7c6fb8'); twinkle(c, w, hh, .4);
      if (bubs.length < 14 && Math.random() < dt * 1.4) addBub(rnd(.1, .9), 1.05);
      bubs = bubs.filter((b) => {
        b.y += b.vy * dt / hh; b.x += Math.sin(t * .9 + b.ph) * dt * .018;
        const X = b.x * w, Y = b.y * hh;
        const g = c.createRadialGradient(X - b.r * .3, Y - b.r * .3, 2, X, Y, b.r);
        g.addColorStop(0, '#ffffff66'); g.addColorStop(.7, `hsla(${b.hue},90%,82%,.18)`); g.addColorStop(1, `hsla(${(b.hue + 60) % 360},90%,85%,.55)`);
        c.fillStyle = g; c.beginPath(); c.arc(X, Y, b.r, 0, TAU); c.fill();
        c.strokeStyle = '#ffffff70'; c.lineWidth = 1.6; c.stroke();
        c.fillStyle = '#ffffffbb'; el(c, X - b.r * .34, Y - b.r * .34, b.r * .18, b.r * .1, -.6);
        return Y > -b.r * 2;
      });
      say(popped > 4 ? 'Pop, pop, float' : 'Slow bubbles', 'Tap a bubble to pop it softly, or drag to blow more.');
    },
    down(x, y, w, hh) {
      const idx = bubs.findIndex((b) => Math.hypot(b.x * w - x, b.y * hh - y) < b.r + 8);
      if (idx >= 0) { bubs.splice(idx, 1); popped++; sfx('pop', { vol: .25, rate: rnd(.8, 1.3) }); }
      else { addBub(x / w, y / hh, rnd(24, 48)); sfx('bubble', { vol: .2 }); }
    },
    move(x, y, w, hh) { if (Math.random() < .18) addBub(x / w, y / hh, rnd(18, 38)); },
  };

  // 6. Cherry blossom drift
  let pets = [];
  const petals = {
    name: 'Blossom drift', short: 'Petals', sound: 'wind',
    enter: () => { pets = Array.from({ length: 42 }, () => ({ x: rnd(0, 1), y: rnd(0, 1), vx: rnd(.01, .03), vy: rnd(.015, .04), a: rnd(0, TAU), va: rnd(-1.4, 1.4), s: rnd(7, 13), col: pick(['#ffc0d8', '#ffd8e8', '#ffa8c8', '#fff0f6']) })); },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#28265c', '#a86c9a'); twinkle(c, w, hh * .5, .4);
      c.strokeStyle = '#4a2c3c'; c.lineWidth = 12; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-10, hh * .24); c.quadraticCurveTo(w * .24, hh * .16, w * .44, hh * .28); c.stroke();
      c.beginPath(); c.moveTo(w + 10, hh * .2); c.quadraticCurveTo(w * .78, hh * .14, w * .62, hh * .25); c.stroke();
      for (const [bx, by] of [[.14, .21], [.28, .2], [.4, .27], [.72, .19], [.86, .18]]) {
        c.fillStyle = '#ffc4dc88'; el(c, bx * w, by * hh, 24, 18); c.fillStyle = '#ffe4f0'; el(c, bx * w + 8, by * hh - 6, 12, 10);
      }
      for (const p of pets) {
        p.vx += (.018 - p.vx) * dt * .8;
        p.x += (p.vx + Math.sin(t + p.a) * .012) * dt; p.y += p.vy * dt; p.a += p.va * dt;
        if (p.y > 1.06) { p.y = -.05; p.x = rnd(0, 1); }
        if (p.x > 1.06) p.x = -.05; if (p.x < -.06) p.x = 1.05;
        c.save(); c.translate(p.x * w, p.y * hh); c.rotate(p.a);
        c.fillStyle = p.col; el(c, 0, 0, p.s, p.s * .55); c.restore();
      }
      say('Blossom drift', 'Sweep across the screen to send a gentle breeze through the petals.');
    },
    move(x, y, w, hh) {
      for (const p of pets) if (Math.hypot(p.x * w - x, p.y * hh - y) < 120) { p.vx += rnd(-.08, .12); p.vy = rnd(-.02, .03); }
    },
    down(x, y, w, hh) {
      for (let i = 0; i < 6; i++) pets.push({ x: x / w + rnd(-.04, .04), y: y / hh + rnd(-.04, .04), vx: rnd(-.05, .07), vy: rnd(.01, .035), a: rnd(0, TAU), va: rnd(-2, 2), s: rnd(8, 13), col: pick(['#ffc0d8', '#ffd8e8', '#ffa8c8']) });
      if (pets.length > 70) pets.splice(0, 6);
      sfx('swoosh-in', { vol: .14, rate: .9 });
    },
  };

  // 7. Cosy campfire
  let embers = [];
  const campfire = {
    name: 'Cosy campfire', short: 'Campfire', sound: 'fire',
    enter: () => { embers = Array.from({ length: 22 }, () => ({ x: .5 + rnd(-.08, .08), y: rnd(.4, .75), vy: rnd(-.12, -.05), l: rnd(.3, 1), r: rnd(2, 4.5) })); },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#0d1030', '#38244a'); twinkle(c, w, hh * .55, .7); hills(c, w, hh, ['#1e1a36', '#16142a']);
      const cx = w / 2, cy = hh * .66;
      const g = c.createRadialGradient(cx, cy - 20, 12, cx, cy - 20, Math.min(w, hh) * .48);
      g.addColorStop(0, `rgba(255,176,72,${.42 + Math.sin(t * 7) * .05})`); g.addColorStop(1, 'rgba(255,130,40,0)');
      c.fillStyle = g; c.fillRect(0, 0, w, hh);
      c.fillStyle = '#5c3624';
      for (const [ang, dx] of [[-.28, -14], [.28, 14], [0, 0]]) { c.save(); c.translate(cx + dx, cy + 20); c.rotate(ang); c.beginPath(); c.roundRect(-64, -10, 128, 22, 10); c.fill(); c.restore(); }
      for (const [col, sc, sp] of [['#ff6830', 1, 5.2], ['#ffa838', .74, 7.1], ['#ffe88a', .48, 9.4]]) {
        const sw = Math.sin(t * sp) * 8 * sc;
        c.fillStyle = col; c.beginPath(); c.moveTo(cx - 46 * sc, cy + 14); c.quadraticCurveTo(cx - 56 * sc, cy - 52 * sc, cx + sw, cy - 118 * sc); c.quadraticCurveTo(cx + 56 * sc, cy - 52 * sc, cx + 46 * sc, cy + 14); c.closePath(); c.fill();
      }
      if (embers.length < 28 && Math.random() < dt * 8) embers.push({ x: .5 + rnd(-.06, .06), y: .64, vy: rnd(-.14, -.06), l: 1, r: rnd(2, 4.5) });
      embers = embers.filter((e) => {
        e.y += e.vy * dt; e.x += Math.sin(t * 3 + e.y * 18) * dt * .018; e.l -= dt * .28;
        c.fillStyle = `rgba(255,220,120,${Math.max(0, e.l)})`; el(c, e.x * w, e.y * hh, e.r, e.r);
        return e.l > 0;
      });
      say('Cosy campfire', 'Tap the fire to send a shower of warm sparks into the night.');
    },
    down(x, y, w, hh) {
      for (let i = 0; i < 10; i++) embers.push({ x: clamp(x / w, .32, .68) + rnd(-.04, .04), y: clamp(y / hh, .45, .7), vy: rnd(-.22, -.09), l: 1.1, r: rnd(2.2, 5) });
      sfx('sparkle', { vol: .2, rate: .75 });
    },
  };

  // 8. Warm teacup
  let puffs = [];
  const tea = {
    name: 'Warm teacup', short: 'Teacup', sound: 'fire',
    enter: () => { puffs = Array.from({ length: 24 }, (_, i) => ({ x: .5 + rnd(-.05, .05), y: .52 - i * .015, vx: 0, r: rnd(14, 28), l: rnd(.2, 1), ph: rnd(0, 6) })); },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#3c2444', '#8e5a64');
      const cx = w / 2, cy = hh * .64, s = clamp(Math.min(w, hh) / 620, .7, 1.15);
      if (puffs.length < 30 && Math.random() < dt * 7) puffs.push({ x: .5 + rnd(-.04, .04), y: .54, vx: 0, r: rnd(14, 22), l: 1, ph: rnd(0, 6) });
      puffs = puffs.filter((p) => {
        p.y -= dt * .065; p.x += (p.vx + Math.sin(t * 1.4 + p.ph) * .012) * dt; p.vx *= .95; p.r += dt * 11; p.l -= dt * .24;
        c.fillStyle = `rgba(255,244,236,${Math.max(0, p.l * .28)})`; el(c, p.x * w, p.y * hh, p.r, p.r * .85);
        return p.l > 0;
      });
      c.save(); c.translate(cx, cy); c.scale(s, s);
      c.fillStyle = '#00000028'; el(c, 0, 88, 138, 22);
      c.fillStyle = '#fff0de'; el(c, 0, 74, 128, 26);
      c.strokeStyle = '#ffd08a'; c.lineWidth = 16; c.beginPath(); c.arc(82, 10, 34, -1.2, 1.2); c.stroke();
      c.fillStyle = '#ffbe78'; c.beginPath(); c.roundRect(-84, -52, 168, 124, [14, 14, 58, 58]); c.fill();
      c.fillStyle = '#a85a38'; el(c, 0, -48, 76, 16);
      c.fillStyle = '#ffe9a8'; for (const dx of [-36, 0, 36]) el(c, dx, 10, 9, 9);
      c.restore();
      say('Warm teacup', 'Swirl your finger through the warm steam. Breathe in the cosy smell.');
    },
    move(x, y, w, hh) {
      for (const p of puffs) if (Math.hypot(p.x * w - x, p.y * hh - y) < 80) p.vx += clamp((x / w - p.x) * 2.5, -.2, .2);
    },
    down() { sfx('whoosh', { vol: .14, rate: .65 }); },
  };

  // 9. Gentle tide
  let shells = [];
  const tide = {
    name: 'Gentle tide', short: 'Tide', sound: 'waves',
    enter: () => { shells = Array.from({ length: 10 }, () => ({ x: rnd(.12, .88), y: rnd(.58, .82), col: pick(['#ffd6dc', '#ffe8b8', '#d8e8ff', '#ffe0c4']), r: rnd(8, 14) })); },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#16285a', '#4876a8'); twinkle(c, w, hh * .4, .6);
      c.fillStyle = '#ffe9a8'; el(c, w * .76, hh * .2, 24, 24);
      c.fillStyle = '#e8cfa0'; c.fillRect(0, hh * .5, w, hh * .5);
      for (const sh of shells) { c.fillStyle = sh.col; el(c, sh.x * w, sh.y * hh, sh.r, sh.r * .72); }
      const wash = hh * (.52 + Math.sin(t * .55) * .12);
      const g = c.createLinearGradient(0, hh * .32, 0, wash + 20); g.addColorStop(0, '#1e5082'); g.addColorStop(1, '#58a8c8cc');
      c.fillStyle = g; c.beginPath(); c.moveTo(0, hh * .32); c.lineTo(w, hh * .32); c.lineTo(w, wash);
      for (let x = w; x >= 0; x -= 24) c.lineTo(x, wash + Math.sin(x * .02 + t) * 8);
      c.closePath(); c.fill();
      c.strokeStyle = '#ffffffaa'; c.lineWidth = 5; c.beginPath();
      for (let x = 0; x <= w; x += 24) c[x ? 'lineTo' : 'moveTo'](x, wash + Math.sin(x * .02 + t) * 8);
      c.stroke();
      say('Gentle tide', 'Listen to the sea roll in and out. Tap the sand to leave a shell.');
    },
    down(x, y, w, hh) {
      if (y > hh * .5) {
        if (shells.length > 26) shells.shift();
        shells.push({ x: x / w, y: y / hh, col: pick(['#ffd6dc', '#ffe8b8', '#d8e8ff', '#ffe0c4', '#c8f4e4']), r: rnd(8, 14) });
        sfx('splash', { vol: .16, rate: 1.2 });
      }
    },
  };

  // 10. Northern lights
  let ribbons = [];
  const aurora = {
    name: 'Northern lights', short: 'Aurora', sound: 'wind',
    enter: () => { ribbons = [[.2, .36, '#68ffd0'], [.5, .3, '#78c8ff'], [.78, .38, '#c88aff']].map(([x, y, col]) => ({ pts: [[x, y]], col, l: 1 })); },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#080e2c', '#182c58'); twinkle(c, w, hh * .75, .85); hills(c, w, hh, ['#162448', '#0e1836']);
      for (let i = 0; i < 3; i++) {
        const g = c.createLinearGradient(0, hh * .12, 0, hh * .58);
        g.addColorStop(0, '#68ffd000'); g.addColorStop(.5, ['#68ffd032', '#78c8ff28', '#c88aff26'][i]); g.addColorStop(1, '#68ffd000');
        c.fillStyle = g; c.beginPath();
        for (let x = 0; x <= w; x += 24) c.lineTo(x, hh * (.18 + i * .07) + Math.sin(x * .007 + t * .45 + i * 2) * 32);
        for (let x = w; x >= 0; x -= 24) c.lineTo(x, hh * (.44 + i * .07) + Math.sin(x * .006 + t * .35 + i) * 28);
        c.fill();
      }
      ribbons = ribbons.filter((r) => {
        r.l -= dt * .06;
        for (const [px, py] of r.pts) {
          const X = px * w + Math.sin(t + py * 10) * 14, Y = py * hh;
          const g = c.createLinearGradient(X, Y - 70, X, Y + 70);
          g.addColorStop(0, r.col + '00'); g.addColorStop(.5, r.col + '55'); g.addColorStop(1, r.col + '00');
          c.fillStyle = g; c.fillRect(X - 18, Y - 70, 36, 140);
        }
        return r.l > 0;
      });
      say('Northern lights', 'Drag across the starry sky to paint slow ribbons of light.');
    },
    down(x, y, w, hh) { ribbons.push({ pts: [[x / w, y / hh]], col: pick(['#68ffd0', '#78c8ff', '#c88aff', '#ff94dc']), l: 1 }); if (ribbons.length > 10) ribbons.shift(); sfx('chime', { vol: .16, rate: rnd(.6, 1) }); },
    move(x, y, w, hh) { const r = ribbons.at(-1); if (r && r.pts.length < 48) r.pts.push([x / w, y / hh]); },
  };

  // 11. Floating autumn leaves
  let lvs = [];
  const leaves = {
    name: 'Floating leaves', short: 'Leaves', sound: 'forest',
    enter: () => { lvs = Array.from({ length: 12 }, () => ({ x: rnd(0, 1), y: rnd(.25, .78), vx: rnd(.02, .04), a: rnd(0, TAU), col: pick(['#e8683a', '#f2a43a', '#d84e42', '#ffd258']), s: rnd(15, 23) })); },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#1e4254', '#2c6c7a');
      c.strokeStyle = '#ffffff18'; c.lineWidth = 3;
      for (let i = 0; i < 12; i++) {
        const y = hh * (.2 + i * .055), ox = (t * 28 + i * 90) % (w + 160) - 80;
        c.beginPath(); c.moveTo(ox, y); c.quadraticCurveTo(ox + 45, y + Math.sin(t + i) * 7, ox + 90, y); c.stroke();
      }
      for (const l of lvs) {
        l.x += l.vx * dt; l.y += Math.sin(t * .8 + l.a) * dt * .01; l.a += dt * .25;
        if (l.x > 1.08) { l.x = -.08; l.y = rnd(.24, .78); }
        c.save(); c.translate(l.x * w, l.y * hh); c.rotate(l.a);
        c.fillStyle = '#0a202840'; el(c, 3, 6, l.s, l.s * .55);
        c.fillStyle = l.col; el(c, 0, 0, l.s, l.s * .55);
        c.strokeStyle = '#ffffff44'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-l.s * .8, 0); c.lineTo(l.s * .8, 0); c.stroke();
        c.restore();
      }
      say('Floating leaves', 'Tap the stream to drop another leaf and watch it sail away.');
    },
    down(x, y, w, hh) {
      if (lvs.length > 26) lvs.shift();
      lvs.push({ x: x / w, y: y / hh, vx: rnd(.022, .045), a: rnd(0, TAU), col: pick(['#e8683a', '#f2a43a', '#d84e42', '#ffd258']), s: rnd(15, 23) });
      sfx('page', { vol: .2, rate: .8 });
    },
  };

  // 12. Pond raindrops
  let rings = [];
  const raindrops = {
    name: 'Pond raindrops', short: 'Raindrops', sound: 'rain',
    enter: () => { rings = []; },
    draw(c, w, hh, dt) {
      night(c, w, hh, '#18244a', '#2e4a76');
      if (Math.random() < dt * 3.5) rings.push({ x: rnd(.08, .92), y: rnd(.2, .82), r: 3, a: .75, col: pick(['#cfe8ff', '#ffe9a8', '#d8d0ff']) });
      rings = rings.filter((r) => {
        r.r += dt * 44; r.a -= dt * .32;
        c.strokeStyle = r.col; c.globalAlpha = Math.max(0, r.a); c.lineWidth = 2;
        c.beginPath(); c.ellipse(r.x * w, r.y * hh, r.r, r.r * .62, 0, 0, TAU); c.stroke();
        if (r.r > 18) { c.globalAlpha = Math.max(0, r.a * .5); c.beginPath(); c.ellipse(r.x * w, r.y * hh, r.r * .58, r.r * .36, 0, 0, TAU); c.stroke(); }
        c.globalAlpha = 1;
        return r.a > 0;
      });
      say('Pond raindrops', 'Every raindrop makes a soft ring. Tap anywhere to add your own.');
    },
    down(x, y, w, hh) { rings.push({ x: x / w, y: y / hh, r: 4, a: .9, col: '#ffe9a8' }); sfx('chime', { vol: .18, rate: rnd(.7, 1.3) }); },
  };

  // 13. Dandelion wishes
  let seeds = [], puffCount = 26;
  const meadow = {
    name: 'Dandelion wishes', short: 'Dandelion', sound: 'wind',
    enter: () => { seeds = []; puffCount = 26; },
    extra: () => h('div', { class: 'tell mid' }, button('Grow a new puffball', () => { puffCount = 26; sfx('magic', { vol: .25 }); }, { class: 'btn soft', style: '--page:#1c1f5a' })),
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#282664', '#c07a94'); twinkle(c, w, hh * .55, .6); hills(c, w, hh, ['#2c4a58', '#1f3644']);
      const cx = w * .45 + Math.sin(t * .9) * 8, cy = hh * .58;
      c.strokeStyle = '#6eb878'; c.lineWidth = 6; c.beginPath(); c.moveTo(w * .45, hh); c.quadraticCurveTo(w * .45 + 6, hh * .78, cx, cy); c.stroke();
      c.fillStyle = '#ffe9a8'; el(c, cx, cy, 10, 10);
      for (let i = 0; i < puffCount; i++) {
        const a = i / 26 * TAU + t * .04;
        c.strokeStyle = '#ffffffaa'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44); c.stroke();
        c.fillStyle = '#fff'; el(c, cx + Math.cos(a) * 46, cy + Math.sin(a) * 46, 5, 5);
      }
      seeds = seeds.filter((s) => {
        s.x += s.vx * dt; s.y += (s.vy + Math.sin(t * 2 + s.ph) * .018) * dt; s.a += dt * .6;
        const X = s.x * w, Y = s.y * hh;
        c.save(); c.translate(X, Y); c.rotate(s.a);
        c.strokeStyle = '#ffffffcc'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -14); c.stroke();
        c.fillStyle = '#fff'; el(c, 0, -16, 6, 3.5); c.restore();
        return s.x < 1.1 && s.y > -.1;
      });
      say(puffCount ? 'Dandelion wishes' : 'All wishes sent', puffCount ? 'Tap or blow across the dandelion to float its seeds away.' : 'Grow a new puffball whenever you like.');
    },
    down(x, y, w, hh) { meadow.move(x, y, w, hh); },
    move(x, y, w, hh) {
      if (puffCount > 0 && Math.hypot(x - w * .45, y - hh * .58) < 110) {
        const n = Math.min(puffCount, 3); puffCount -= n;
        for (let i = 0; i < n; i++) seeds.push({ x: .45, y: .58, vx: rnd(.05, .13), vy: rnd(-.09, -.02), a: rnd(0, 6), ph: rnd(0, 6) });
        sfx('whoosh', { vol: .15, rate: 1.1 });
      }
    },
  };

  // 14. Calm mandala
  let hue = 220, petalsN = 12;
  const kaleido = {
    name: 'Calm mandala', short: 'Mandala',
    enter: () => { hue = 220; petalsN = 12; },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#12103c', '#2a1c5c');
      const cx = w / 2, cy = hh * .5, R = Math.min(w, hh) * .28, br = .82 + .18 * Math.sin(t * .7);
      c.save(); c.translate(cx, cy);
      for (let ring = 3; ring >= 1; ring--) {
        c.save(); c.rotate(t * (ring % 2 ? .12 : -.09));
        for (let i = 0; i < petalsN; i++) {
          c.save(); c.rotate(i * TAU / petalsN);
          c.fillStyle = `hsla(${(hue + ring * 38 + i * 6) % 360},80%,72%,.28)`;
          c.strokeStyle = `hsla(${(hue + ring * 38) % 360},90%,84%,.65)`; c.lineWidth = 2;
          c.beginPath(); c.ellipse(R * ring * .32 * br, 0, R * .28 * br, R * .11 * br, 0, 0, TAU); c.fill(); c.stroke();
          c.restore();
        }
        c.restore();
      }
      c.fillStyle = '#ffe9a8cc'; el(c, 0, 0, 14 * br, 14 * br);
      c.restore();
      say('Calm mandala', 'Watch it open and close slowly. Tap to shift the colours.');
    },
    down() { hue = (hue + 45) % 360; petalsN = pick([8, 10, 12, 16]); sfx('chime', { vol: .2, rate: .75 }); },
  };

  // 15. Deep jellyfish
  let jellies = [];
  const jellyfish = {
    name: 'Deep jellyfish', short: 'Jellyfish', sound: 'underwater',
    enter: () => { jellies = Array.from({ length: 6 }, (_, i) => ({ x: .16 + i * .135, y: rnd(.28, .72), vy: rnd(-.018, -.008), ph: rnd(0, 6), s: rnd(.7, 1.15), col: ['#ff94dc', '#7ce8ff', '#b894ff', '#8cffd4', '#ffd094', '#a8b8ff'][i] })); },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#071638', '#144478');
      for (const j of jellies) {
        const pulse = Math.sin(t * 1.4 + j.ph);
        j.y += (j.vy - Math.max(0, pulse) * .018) * dt;
        j.vy += (-.01 - j.vy) * dt;
        if (j.y < -.12) j.y = 1.12;
        const X = j.x * w + Math.sin(t * .6 + j.ph) * 14, Y = j.y * hh, r = 34 * j.s;
        c.save(); c.translate(X, Y);
        const g = c.createRadialGradient(0, 0, 4, 0, 0, r * 2.2); g.addColorStop(0, j.col + '55'); g.addColorStop(1, j.col + '00');
        c.fillStyle = g; el(c, 0, 0, r * 2.2, r * 2.2);
        c.strokeStyle = j.col + 'aa'; c.lineWidth = 2.6;
        for (let k = -2; k <= 2; k++) {
          c.beginPath(); c.moveTo(k * r * .28, r * .1);
          c.quadraticCurveTo(k * r * .3 + Math.sin(t * 2 + k + j.ph) * 12, r * .9, k * r * .22 + Math.cos(t * 1.8 + k) * 10, r * 1.8);
          c.stroke();
        }
        c.fillStyle = j.col + 'cc'; c.beginPath(); c.arc(0, 0, r * (1 + pulse * .08), Math.PI, 0); c.closePath(); c.fill();
        c.restore();
      }
      say('Deep jellyfish', 'Tap a glowing jellyfish to give it a gentle drift upwards.');
    },
    down(x, y, w, hh) {
      const j = jellies.find((q) => Math.hypot(q.x * w - x, q.y * hh - y) < 60);
      if (j) { j.vy = -.09; sfx('bubble', { vol: .2, rate: .8 }); }
    },
  };

  // 16. Sleepy night train
  let lampOn = true;
  const train = {
    name: 'Night train', short: 'Night train', sound: 'rain',
    enter: () => { lampOn = true; },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#0d103a', '#323a7a'); twinkle(c, w, hh * .55, .7);
      c.fillStyle = '#ffe9a8'; el(c, w * .72, hh * .22, 22, 22);
      for (const [col, y, sp, amp] of [['#262c68', hh * .62, 36, 26], ['#1a2052', hh * .7, 68, 18]]) {
        c.fillStyle = col; c.beginPath(); c.moveTo(0, hh);
        for (let x = 0; x <= w + 24; x += 24) c.lineTo(x, y + Math.sin((x + t * sp) * .007) * amp);
        c.lineTo(w, hh); c.fill();
      }
      for (let i = 0; i < 6; i++) {
        const x = ((w + 220) - ((t * 95 + i * 260) % (w + 260))) - 40;
        c.fillStyle = '#121638'; c.fillRect(x, hh * .66, 26, 28);
        c.fillStyle = '#ffe08a'; c.fillRect(x + 8, hh * .66 + 8, 10, 10);
      }
      c.strokeStyle = '#4a2e2a'; c.lineWidth = Math.max(26, w * .05); c.strokeRect(0, 0, w, hh);
      if (lampOn) {
        const g = c.createRadialGradient(w * .15, hh * .25, 10, w * .15, hh * .25, 220);
        g.addColorStop(0, '#ffcf7a44'); g.addColorStop(1, '#ffcf7a00'); c.fillStyle = g; c.fillRect(0, 0, w, hh);
      }
      say('Night train', 'Watch the sleepy hills glide past. Tap the window to dim the cosy lamp.');
    },
    down() { lampOn = !lampOn; sfx('click-switch', { vol: .25 }); },
  };

  // 17. Calm lighthouse
  let beamFast = false;
  const lighthouse = {
    name: 'Calm lighthouse', short: 'Lighthouse', sound: 'waves',
    enter: () => { beamFast = false; },
    draw(c, w, hh, dt, t) {
      night(c, w, hh, '#0c1640', '#2c487c'); twinkle(c, w, hh * .55, .75);
      const lx = w * .5, ly = hh * .44;
      const sweep = Math.sin(t * (beamFast ? .9 : .45));
      c.save(); c.translate(lx, ly);
      const g = c.createLinearGradient(0, 0, sweep * w * .7, -hh * .06);
      g.addColorStop(0, '#ffe9a878'); g.addColorStop(1, '#ffe9a800');
      c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(sweep * w * .7, -hh * .18); c.lineTo(sweep * w * .7, hh * .12); c.closePath(); c.fill();
      c.fillStyle = '#fff4e6'; c.beginPath(); c.moveTo(-22, 130); c.lineTo(-14, 0); c.lineTo(14, 0); c.lineTo(22, 130); c.fill();
      c.fillStyle = '#d84a4a'; c.fillRect(-16, 26, 32, 22); c.fillRect(-19, 74, 38, 22);
      c.fillStyle = '#ffe9a8'; c.fillRect(-12, -16, 24, 18);
      c.fillStyle = '#d84a4a'; c.beginPath(); c.moveTo(-18, -16); c.lineTo(0, -34); c.lineTo(18, -16); c.fill();
      c.restore();
      c.fillStyle = '#183862'; c.beginPath(); c.moveTo(0, hh);
      for (let x = 0; x <= w + 24; x += 24) c.lineTo(x, hh * .66 + Math.sin(x * .014 + t) * 7);
      c.lineTo(w, hh); c.fill();
      say('Calm lighthouse', 'Follow the gentle beam sweeping across the quiet sea.');
    },
    down() { beamFast = !beamFast; sfx('chime', { vol: .18, rate: beamFast ? .9 : .6 }); },
  };

  // 18. Starry hammock
  let swayA = 0, swayV = .35;
  const hammock = {
    name: 'Starry hammock', short: 'Hammock', sound: 'crickets',
    enter: () => { swayA = 0; swayV = .35; },
    draw(c, w, hh, dt, t) {
      swayV += -swayA * 1.4 * dt; swayV *= .994; swayA += swayV * dt;
      c.save(); c.translate(w / 2, hh * .5); c.rotate(swayA * .22); c.translate(-w / 2, -hh * .5);
      night(c, w, hh, '#0c1038', '#2c3c76'); twinkle(c, w, hh, .9);
      c.fillStyle = '#142a3a';
      for (const [bx, by, r] of [[0, .1, 140], [.14, .05, 110], [1, .12, 150], [.86, .04, 110], [0, .86, 130], [1, .88, 130]]) {
        el(c, bx * w + Math.sin(t * .6 + bx * 4) * 8, by * hh, r, r * .7);
      }
      for (let i = 0; i < 10; i++) {
        const fx = (0.15 + i * .075 + Math.sin(t * .4 + i) * .04) * w, fy = (.25 + (i * 37 % 50) / 100) * hh;
        c.fillStyle = `rgba(255,240,148,${.3 + .6 * Math.sin(t * 2 + i) ** 2})`; el(c, fx, fy, 4, 4);
      }
      c.restore();
      say('Starry hammock', 'Tap or drag gently to rock beneath the starry trees.');
    },
    down(x, y, w) { swayV += (x < w / 2 ? -.55 : .55); sfx('whoosh', { vol: .14, rate: .6 }); },
  };

  return { pond, clouds, fireflies, chimes, bubbles, petals, campfire, tea, tide, aurora, leaves, raindrops, meadow, kaleido, jellyfish, train, lighthouse, hammock };
}
