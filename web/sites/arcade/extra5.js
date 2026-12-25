// Room 5 — The Treehouse: acorns, fireflies, vine swings, hatchlings, bark beat and an autumn leaf glider.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx, sound } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// ---------- 7. Acorn Avalanche
export const acorn = {
  id: 'acorn', look: .55,
  name: 'Acorn Avalanche',
  colour: '#8bd652',
  back: '#2b4f34',
  blurb: 'Bounce acorns into squirrel baskets!',
  tip: 'Catch acorns near the left or right edge of your leaf umbrella to bounce them right into a basket!',
  how: 'Slide left and right (mouse, finger, or arrow keys) to hold your leaf umbrella under falling acorns and bounce them into the squirrel baskets! Tap or press Space to pop the leaf upward. Dodge spiky pinecones!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<path d="M12 46q28-24 56 0z" fill="#63c453"/><path d="M40 34v34" stroke="#9e6b3a" stroke-width="4" stroke-linecap="round"/><ellipse cx="40" cy="20" rx="10" ry="12" fill="#d48c42"/><path d="M29 15q11-10 22 0z" fill="#7a4822"/><circle cx="36" cy="21" r="1.8" fill="#1d2350"/><circle cx="44" cy="21" r="1.8" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    const FLOOR = 576, UMB_Y = 516, UMB_R = 46;
    const BASKETS = [{ x: 42, y: 405, side: -1, cheer: 0 }, { x: W - 42, y: 405, side: 1, cheer: 0 }];
    let px = W / 2, vx = 0, aim = null, pop = 0, items = [], n = 0, lives = 3, safe = 1.5, combo = 0, spawnT = 0.6, wave = 1, caught = 0;
    on.note(hearts(lives));

    function spawn() {
      const pinecone = Math.random() < Math.min(0.38, 0.2 + wave * 0.02);
      const gold = !pinecone && Math.random() < 0.14;
      items.push({
        kind: pinecone ? 'cone' : 'acorn',
        gold,
        x: rnd(96, W - 96),
        y: -24,
        vx: rnd(-28, 28),
        vy: rnd(55, 95) + wave * 8,
        a: rnd(0, 6.28),
        va: rnd(-2.5, 2.5),
        bounced: 0,
      });
    }

    function boostPop() {
      if (pop <= 0.1) {
        pop = 1;
        sfx('whoosh', { vol: 0.3, rate: 1.35 });
      }
    }

    return {
      get state() { return { n, lives, caught, combo, wave }; },
      down(x) { aim = x; boostPop(); },
      move(x) { aim = x; },
      hover(x) { aim = x; },
      up() { aim = null; },
      press(k) { if (k === 'jump' || k === 'up') boostPop(); if (k === 'left' || k === 'right') aim = null; },
      auto() {
        // Dodge dangerous low pinecones first
        const threat = items.filter((q) => q.kind === 'cone' && q.y > 260 && q.y < UMB_Y + 10 && Math.abs(q.x - px) < 62).sort((a, b) => b.y - a.y)[0];
        if (threat) {
          aim = threat.x < W / 2 ? clamp(threat.x + 92, 90, W - 90) : clamp(threat.x - 92, 90, W - 90);
          return;
        }
        const ac = items.filter((q) => q.kind === 'acorn' && q.vy > 0 && q.y < UMB_Y + 6).sort((a, b) => b.y - a.y)[0];
        if (ac) {
          // Position slightly inside of the acorn so it bounces cleanly outward into the nearest basket!
          const toRight = ac.x >= W / 2;
          aim = clamp(ac.x + (toRight ? -18 : 18), 88, W - 88);
        } else {
          aim = W / 2;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);
        pop = Math.max(0, pop - dt * 4.5);
        for (const b of BASKETS) b.cheer = Math.max(0, b.cheer - dt * 2.5);

        if (dt) {
          const kdir = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
          if (kdir) aim = null;
          const targetV = kdir ? kdir * 390 : aim !== null ? clamp((aim - px) * 14, -460, 460) : 0;
          vx += (targetV - vx) * Math.min(1, dt * 16);
          px = clamp(px + vx * dt, 78, W - 78);

          spawnT -= dt;
          if (spawnT <= 0) {
            spawn();
            spawnT = Math.max(0.55, 1.35 - wave * 0.07) * rnd(0.8, 1.15);
          }

          const uy = UMB_Y - pop * 16;
          for (const q of items) {
            q.vy += (q.kind === 'cone' ? 280 : 320) * dt;
            q.x += q.vx * dt;
            q.y += q.vy * dt;
            q.a += q.va * dt;
            // Bounce off tree trunks gently if high up
            if (q.x < 24 && q.y < 360) { q.x = 24; q.vx = Math.abs(q.vx) * 0.7; }
            if (q.x > W - 24 && q.y < 360) { q.x = W - 24; q.vx = -Math.abs(q.vx) * 0.7; }

            // Check squirrel baskets for bounced acorns!
            if (q.kind === 'acorn') {
              for (const b of BASKETS) {
                if (Math.hypot(q.x - b.x, q.y - b.y) < 42) {
                  q.gone = true;
                  b.cheer = 1;
                  combo++;
                  caught++;
                  const pts = (q.gold ? 25 : 10) + Math.min(15, (combo - 1) * 3);
                  n += pts;
                  on.score(n, q.gold || combo > 2);
                  sfx(q.gold ? 'power-up' : 'coin', { vol: 0.55, rate: 1 + Math.min(combo, 12) * 0.04 });
                  fx.burst(b.x, b.y - 12, { n: q.gold ? 22 : 12, shapes: ['star', 'dot'], colours: ['#ffe27a', '#8bd652', '#fff'], speed: 190 });
                  shout(fx, W, b.x + (b.side < 0 ? 48 : -48), b.y - 34, q.gold ? `Golden Acorn! +${pts}` : combo > 2 ? `Basket ×${combo}! +${pts}` : `+${pts}`, '#ffe27a', 13);
                  wave = 1 + Math.floor(caught / 6);
                  break;
                }
              }
            }
            if (q.gone) continue;

            // Collision with leaf umbrella
            const dx = q.x - px, dy = q.y - uy;
            if (q.vy > 0 && Math.abs(dx) < UMB_R + 12 && dy > -22 && dy < 22) {
              if (q.kind === 'cone') {
                q.gone = true;
                if (safe <= 0) {
                  lives--;
                  combo = 0;
                  on.note(hearts(lives));
                  safe = 1.8;
                  fx.shake(9);
                  sfx('bump', { vol: 0.75 });
                  fx.burst(q.x, uy, { n: 20, shapes: ['star'], colours: ['#d98c4a', '#ffe27a'], speed: 220 });
                  shout(fx, W, px, uy - 34, 'Prickly pinecone!', '#ffaa88', 14);
                  if (lives < 1) over(n, caught > 15 ? 'The squirrels have enough acorns for ten winters!' : 'Bonked by a pinecone! Cozy leaf nap.');
                  else sound.bad();
                }
              } else {
                // Bounce acorn cleanly toward the nearer basket!
                const edge = clamp(dx / UMB_R, -1, 1);
                const dir = Math.abs(edge) > 0.14 ? Math.sign(edge) : px < W / 2 ? -1 : 1;
                const power = 435 + pop * 95;
                q.vy = -power;
                q.vx = dir * (165 + Math.abs(edge) * 145) + vx * 0.28;
                q.y = uy - 22;
                q.bounced++;
                pop = Math.max(pop, 0.5);
                sfx('boing', { vol: 0.5, rate: 1.05 + q.bounced * 0.1 });
                fx.burst(q.x, uy - 10, { n: 7, shapes: ['dot'], colours: ['#a8f070', '#fff'], speed: 120 });
              }
            }
            if (q.y > FLOOR + 18) {
              q.gone = true;
              if (q.kind === 'acorn') combo = 0;
            }
          }
          items = items.filter((q) => !q.gone);
        }

        // Sunlit tree hollow backdrop
        sky(c, W, H, '#4c8e58', '#346942', '#234a31');
        // Dappled sunbeams
        c.fillStyle = '#fff5b818';
        for (let i = 0; i < 4; i++) {
          const sx = 60 + i * 118 + Math.sin(t * 0.5 + i) * 16;
          c.beginPath(); c.moveTo(sx, 0); c.lineTo(sx + 54, 0); c.lineTo(sx - 40, H); c.lineTo(sx - 110, H); c.fill();
        }
        // Left & right oak trunks
        box(c, -16, 0, 56, H, 0, '#6e472c');
        box(c, W - 40, 0, 56, H, 0, '#6e472c');
        box(c, 32, 0, 8, H, 0, '#8a5b3a');
        box(c, W - 40, 0, 8, H, 0, '#8a5b3a');
        // Canopy leaves at top
        for (let i = 0; i < 9; i++) dot(c, i * 62, 8 + Math.sin(t * 1.4 + i) * 3, 36, i % 2 ? '#3f8c4a' : '#52a858');
        // Mossy floor branch
        box(c, 0, FLOOR, W, H - FLOOR, 0, '#5a3a22');
        box(c, 0, FLOOR, W, 14, 4, '#6cc052');

        // Squirrel baskets on left & right
        for (const b of BASKETS) {
          c.save();
          c.translate(b.x, b.y);
          const hop = b.cheer * Math.abs(Math.sin(t * 22)) * 10;
          // Happy little squirrel peeking behind basket
          oval(c, -b.side * 12, -26 - hop, 14, 18, '#c96f3a', b.side * 0.3);
          dot(c, 0, -28 - hop, 14, '#e0864a');
          dot(c, -9, -39 - hop, 5, '#e0864a');
          dot(c, 9, -39 - hop, 5, '#e0864a');
          eyes(c, b.side * 2, -30 - hop, 4.5, 2.8, -b.side, 0, t);
          smile(c, b.side * 2, -23 - hop, 3.5, '#2b1610', 1.8);
          // Wicker basket
          box(c, -30, -14, 60, 42, 10, '#c89246');
          for (let j = 0; j < 3; j++) line(c, [[-26, -4 + j * 12], [26, -4 + j * 12]], '#946224', 3);
          box(c, -34, -18, 68, 10, 5, '#e6b260');
          c.restore();
        }

        // Falling acorns & pinecones
        for (const q of items) {
          c.save();
          c.translate(q.x, q.y);
          c.rotate(q.a * 0.35);
          if (q.kind === 'acorn') {
            if (q.gold) dot(c, 0, 0, 20, '#ffe27a44');
            oval(c, 0, 4, 12, 14, q.gold ? '#ffd23a' : '#d68c40');
            c.fillStyle = q.gold ? '#c98816' : '#7a4722';
            c.beginPath(); c.arc(0, -4, 13, Math.PI, 0); c.fill();
            line(c, [[0, -16], [2, -22]], '#633818', 3);
            eyes(c, 0, 5, 4, 2.4, 0, 0.2, t + q.x);
          } else {
            // Spiky dark pinecone
            dot(c, 0, 0, 16, '#5c3422');
            for (let i = 0; i < 8; i++) {
              const ang = i * 0.785;
              c.fillStyle = '#3e2115';
              c.beginPath();
              c.moveTo(Math.cos(ang - 0.2) * 11, Math.sin(ang - 0.2) * 11);
              c.lineTo(Math.cos(ang) * 21, Math.sin(ang) * 21);
              c.lineTo(Math.cos(ang + 0.2) * 11, Math.sin(ang + 0.2) * 11);
              c.fill();
            }
            dot(c, 0, 0, 12, '#784630');
            eyes(c, 0, -1, 4.5, 2.5, 0, 0.5, t);
            line(c, [[-8, -6], [-2, -4]], '#241008', 2.4);
            line(c, [[8, -6], [2, -4]], '#241008', 2.4);
          }
          c.restore();
        }

        // Player forest chipmunk with big oak-leaf umbrella
        if (safe <= 0 || Math.sin(t * 26) > -0.3) {
          const uy = UMB_Y - pop * 16;
          const tilt = clamp(vx / 1400, -0.22, 0.22);
          c.save();
          c.translate(px, FLOOR - 18);
          // Body
          oval(c, 0, 2, 16, 18, '#d98a4a');
          oval(c, 0, 6, 10, 11, '#ffe4c4');
          dot(c, -11, -15, 6, '#d98a4a');
          dot(c, 11, -15, 6, '#d98a4a');
          eyes(c, 0, -4, 5, 3.2, clamp(vx / 200, -1, 1), -0.6, t);
          smile(c, 0, 3, 4, '#2b1610', 2);
          c.restore();
          // Umbrella handle & big curved leaf
          c.save();
          c.translate(px, uy);
          c.rotate(tilt);
          line(c, [[0, 0], [0, 44]], '#8a5a30', 5);
          c.fillStyle = '#5fc44e';
          c.beginPath();
          c.ellipse(0, 4, UMB_R, 20, 0, Math.PI, 0);
          c.quadraticCurveTo(22, -2, 0, 4);
          c.quadraticCurveTo(-22, -2, -UMB_R, 4);
          c.fill();
          c.strokeStyle = '#9cf27a';
          c.lineWidth = 3;
          c.beginPath(); c.ellipse(0, 3, UMB_R - 6, 13, 0, Math.PI + 0.3, -0.3); c.stroke();
          c.restore();
        }
      },
    };
  },
};

// ---------- 8. Firefly Jar
const BUG_COL = [
  { col: '#ffe26a', glow: '#ffe26a55', name: 'Gold' },
  { col: '#6affd4', glow: '#6affd455', name: 'Mint' },
  { col: '#ff7ac8', glow: '#ff7ac855', name: 'Berry' },
];
export const firefly = {
  id: 'firefly', look: .5,
  name: 'Firefly Jar',
  colour: '#ffe26a',
  back: '#16173e',
  blurb: 'Catch glowing colour chains!',
  tip: 'Catch 5 fireflies of the SAME colour in a row for a Jar Flare that shoos sleepy owls!',
  how: 'Swoop your glass jar around the twilight canopy with your finger, mouse, or arrow keys. Catch fireflies of the SAME colour in a row to grow your chain and trigger a Jar Flare. Dodge sleepy owls!',
  pad: [['left', 'right'], ['up', 'down']],
  art: svg('<rect x="22" y="12" width="36" height="8" rx="3" fill="#c89246"/><rect x="18" y="20" width="44" height="48" rx="12" fill="#8fd8ff44" stroke="#cfeaff" stroke-width="4"/><circle cx="33" cy="40" r="6" fill="#ffe26a"/><circle cx="48" cy="52" r="5" fill="#6affd4"/><circle cx="45" cy="34" r="5" fill="#ff7ac8"/><path d="M26 28v24" stroke="#ffffffaa" stroke-width="3" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    let x = W / 2, y = H / 2 + 60, vx = 0, vy = 0, aim = null;
    let bugs = [], owls = [], n = 0, lives = 3, safe = 1.5, chainCol = -1, chain = 0, flare = 0, owlT = 2.4, caught = 0;
    const stars = Array.from({ length: 34 }, () => [rnd(10, W - 10), rnd(10, 380), rnd(1, 2.4)]);
    on.note(hearts(lives));

    function spawnBug(forceCol = null) {
      const cIdx = forceCol !== null ? forceCol : Math.floor(rnd(0, 3));
      bugs.push({
        c: cIdx,
        x: rnd(36, W - 36),
        y: rnd(62, H - 56),
        vx: rnd(-38, 38),
        vy: rnd(-38, 38),
        ph: rnd(0, 6.28),
        turnT: rnd(1, 3),
      });
    }
    for (let i = 0; i < 11; i++) spawnBug(i % 3);

    function spawnOwl() {
      const fromLeft = Math.random() < 0.5;
      const spd = rnd(72, 118) + Math.min(75, caught * 1.4);
      owls.push({
        x: fromLeft ? -45 : W + 45,
        y: rnd(85, H - 90),
        vx: fromLeft ? spd : -spd,
        baseY: 0,
        amp: rnd(18, 46),
        ph: rnd(0, 6.28),
        shoo: false,
      });
      owls.at(-1).baseY = owls.at(-1).y;
      sfx('owl', { vol: 0.25, rate: rnd(0.92, 1.08) });
    }

    return {
      get state() { return { n, lives, chain, caught, owls: owls.length }; },
      down(a, b) { aim = [a, b]; },
      move(a, b) { aim = [a, b]; },
      hover(a, b) { aim = [a, b]; },
      up() { aim = null; },
      press(k) { if (['left', 'right', 'up', 'down'].includes(k)) aim = null; },
      auto() {
        // Pick closest firefly of current chain colour (or any firefly)
        const pool = chainCol >= 0 ? bugs.filter((b) => b.c === chainCol) : bugs;
        const list = pool.length ? pool : bugs;
        let best = list[0], bestD = 1e9;
        for (const b of list) {
          const danger = owls.some((o) => !o.shoo && Math.hypot(o.x - b.x, o.y - b.y) < 75) ? 260 : 0;
          const d = Math.hypot(b.x - x, b.y - y) + danger;
          if (d < bestD) { bestD = d; best = b; }
        }
        let tx = best ? best.x : W / 2, ty = best ? best.y : H / 2;
        for (const o of owls) {
          if (o.shoo) continue;
          const d = Math.hypot(o.x - x, o.y - y);
          if (d < 115) {
            tx = x + (x - o.x) * 2;
            ty = y + (y - o.y) * 2;
          }
        }
        aim = [clamp(tx, 40, W - 40), clamp(ty, 65, H - 50)];
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);
        flare = Math.max(0, flare - dt * 1.6);

        if (dt) {
          let ax = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
          let ay = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
          if (ax || ay) { aim = null; const l = Math.hypot(ax, ay); ax /= l; ay /= l; }
          else if (aim) { ax = clamp((aim[0] - x) / 48, -1, 1); ay = clamp((aim[1] - y) / 48, -1, 1); }
          vx += (ax * 310 - vx) * Math.min(1, dt * 10);
          vy += (ay * 310 - vy) * Math.min(1, dt * 10);
          x = clamp(x + vx * dt, 30, W - 30);
          y = clamp(y + vy * dt, 58, H - 38);

          // Update fireflies
          for (const b of bugs) {
            b.turnT -= dt;
            if (b.turnT <= 0) {
              b.turnT = rnd(1.2, 2.8);
              const ang = rnd(0, 6.28), spd = rnd(24, 52);
              b.vx = Math.cos(ang) * spd;
              b.vy = Math.sin(ang) * spd;
            }
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            if (b.x < 24 || b.x > W - 24) { b.vx *= -1; b.x = clamp(b.x, 24, W - 24); }
            if (b.y < 54 || b.y > H - 40) { b.vy *= -1; b.y = clamp(b.y, 54, H - 40); }

            if (Math.hypot(b.x - x, b.y - y) < 33) {
              b.got = true;
              caught++;
              if (b.c === chainCol) chain++;
              else { chainCol = b.c; chain = 1; }
              const pts = 2 + chain * 2;
              n += pts;
              on.score(n, chain >= 3);
              sfx('twinkle', { vol: 0.45, rate: 0.95 + Math.min(chain, 10) * 0.06 });
              fx.burst(b.x, b.y, { n: 10, shapes: ['star', 'dot'], colours: [BUG_COL[b.c].col, '#fff'], speed: 150, gravity: 0 });
              if (chain > 1) shout(fx, W, b.x, b.y - 20, `${BUG_COL[b.c].name} ×${chain}! +${pts}`, BUG_COL[b.c].col, 12);

              // Every 5 in a row -> JAR FLARE!
              if (chain % 5 === 0) {
                flare = 1;
                n += 30;
                on.score(n, true);
                sfx('magic', { vol: 0.55 });
                fx.burst(x, y, { n: 36, shapes: ['star', 'ring'], colours: [BUG_COL[b.c].col, '#fff'], speed: 300, gravity: 0 });
                shout(fx, W, x, y - 42, 'JAR FLARE! +30', '#ffe27a', 17);
                for (const o of owls) { o.shoo = true; o.vx = (o.x < x ? -1 : 1) * 320; }
              }
            }
          }
          bugs = bugs.filter((b) => !b.got);
          while (bugs.length < 11) spawnBug();

          // Sleepy owls
          owlT -= dt;
          if (owlT <= 0 && owls.length < Math.min(5, 2 + Math.floor(caught / 10))) {
            spawnOwl();
            owlT = Math.max(1.4, 3.2 - caught * 0.03);
          }
          for (const o of owls) {
            o.x += o.vx * dt;
            o.y = o.baseY + Math.sin(t * 2.2 + o.ph) * o.amp;
            if (!o.shoo && safe <= 0 && Math.hypot(o.x - x, o.y - y) < 38) {
              lives--;
              chain = 0;
              on.note(hearts(lives));
              safe = 2.0;
              o.shoo = true;
              o.vx *= -1.8;
              fx.shake(9);
              sfx('explode-soft', { vol: 0.65 });
              fx.burst(x, y, { n: 22, shapes: ['dot'], colours: ['#d9c4a8', '#fff'], speed: 200 });
              shout(fx, W, clamp(x, 80, W - 80), y - 36, 'Hoo! Sleepy owl bump!', '#fff', 14);
              if (lives < 1) over(n, caught > 25 ? 'The brightest jar in the whole woods!' : 'The owls tucked you into bed.');
              else sound.bad();
            }
          }
          owls = owls.filter((o) => o.x > -90 && o.x < W + 90);
        }

        // Twilight canopy background
        sky(c, W, H, '#0f1030', '#1d1f52', '#2c2762');
        for (const [sx, sy, sr] of stars) {
          c.globalAlpha = 0.4 + 0.55 * Math.sin(t * 2.4 + sx);
          dot(c, sx, sy, sr, '#fff6d0');
        }
        c.globalAlpha = 1;
        // Crescent moon
        dot(c, 398, 84, 32, '#fff4b8');
        dot(c, 412, 78, 28, '#151742');
        // Dark tree bough silhouettes framing the edges
        c.fillStyle = '#0d142a';
        c.beginPath(); c.moveTo(0, 0); c.lineTo(140, 0); c.quadraticCurveTo(60, 64, 0, 110); c.fill();
        c.beginPath(); c.moveTo(W, 0); c.lineTo(W - 120, 0); c.quadraticCurveTo(W - 55, 58, W, 98); c.fill();
        c.fillStyle = '#0c1528';
        c.fillRect(0, H - 24, W, 24);
        for (let i = 0; i < 12; i++) dot(c, i * 44 + 10, H - 20, 26, '#122038');

        // Jar Flare shockwave ring
        if (flare > 0) {
          c.strokeStyle = chainCol >= 0 ? BUG_COL[chainCol].col : '#ffe27a';
          c.lineWidth = 6 * flare;
          c.globalAlpha = flare;
          c.beginPath(); c.arc(x, y, 30 + (1 - flare) * 210, 0, 7); c.stroke();
          c.globalAlpha = 1;
        }

        // Fireflies
        for (const b of bugs) {
          const pal = BUG_COL[b.c];
          const match = b.c === chainCol;
          const pulse = 1 + Math.sin(t * 9 + b.ph) * 0.2;
          dot(c, b.x, b.y, (match ? 18 : 13) * pulse, pal.glow);
          // Tiny flapping wings
          const w = Math.sin(t * 36 + b.ph) * 0.4;
          oval(c, b.x - 5, b.y - 5, 6, 3, '#ffffff99', 0.5 + w);
          oval(c, b.x + 5, b.y - 5, 6, 3, '#ffffff99', -0.5 - w);
          dot(c, b.x, b.y + 1, 6, pal.col);
          dot(c, b.x, b.y + 1, 2.8, '#fff');
        }

        // Sleepy owls
        for (const o of owls) {
          c.save();
          c.translate(o.x, o.y);
          const dir = Math.sign(o.vx || 1);
          const flap = Math.sin(t * 8 + o.ph) * 0.45;
          // Wings
          oval(c, -22, 0, 18, 9, '#7a5c4a', -0.3 + flap);
          oval(c, 22, 0, 18, 9, '#7a5c4a', 0.3 - flap);
          // Plump body
          oval(c, 0, 2, 22, 24, '#9a7860');
          oval(c, 0, 8, 14, 14, '#e0cbb4');
          // Ear tufts
          c.fillStyle = '#7a5c4a';
          c.beginPath(); c.moveTo(-16, -16); c.lineTo(-20, -28); c.lineTo(-7, -20); c.fill();
          c.beginPath(); c.moveTo(16, -16); c.lineTo(20, -28); c.lineTo(7, -20); c.fill();
          // Big sleepy glowing eyes
          dot(c, -8, -5, 7.5, '#fff4b8');
          dot(c, 8, -5, 7.5, '#fff4b8');
          dot(c, -8 + dir * 2, -4, 3.2, '#1d2350');
          dot(c, 8 + dir * 2, -4, 3.2, '#1d2350');
          // Sleepy eyelids
          box(c, -15, -13, 14, 6, 2, '#9a7860');
          box(c, 1, -13, 14, 6, 2, '#9a7860');
          // Tiny beak
          c.fillStyle = '#f2a83b';
          c.beginPath(); c.moveTo(-4, 1); c.lineTo(4, 1); c.lineTo(0, 7); c.fill();
          c.restore();
        }

        // Glass mason jar player
        if (safe <= 0 || Math.sin(t * 26) > -0.3) {
          c.save();
          c.translate(x, y);
          c.rotate(clamp(vx / 1400, -0.25, 0.25));
          const col = chainCol >= 0 ? BUG_COL[chainCol].col : '#a8e6ff';
          dot(c, 0, 2, 28 + Math.min(chain, 6) * 2.5, col + '33');
          // Lid & twine
          box(c, -14, -26, 28, 8, 3, '#c89246');
          // Jar body
          c.fillStyle = '#9fe2ff28';
          c.strokeStyle = '#d8f4ffcc';
          c.lineWidth = 3;
          c.beginPath(); c.roundRect(-20, -18, 40, 44, 11); c.fill(); c.stroke();
          // Captured fireflies bobbing inside jar
          const showDots = Math.min(6, Math.max(1, chain));
          if (chainCol >= 0) {
            for (let i = 0; i < showDots; i++) {
              const bx = Math.sin(t * 4 + i * 2.1) * 10;
              const by = 4 + Math.cos(t * 3.4 + i * 1.7) * 12;
              dot(c, bx, by, 4, col);
              dot(c, bx, by, 1.8, '#fff');
            }
          }
          // Glass highlight
          line(c, [[-13, -11], [-13, 14]], '#ffffffaa', 3);
          c.restore();
        }

        // Chain status pill
        if (chainCol >= 0 && chain > 0) {
          box(c, W / 2 - 72, 16, 144, 26, 13, '#00000055');
          words(c, `${BUG_COL[chainCol].name} Chain ×${chain}`, W / 2, 30, 13, BUG_COL[chainCol].col);
        }
      },
    };
  },
};

// ---------- 9. Vine Swing
export const vine = {
  id: 'vine', look: .45,
  name: 'Vine Swing',
  colour: '#57cc68',
  back: '#5cc2e8',
  blurb: 'Swing from branch to branch!',
  tip: 'Let go near the top of your forward swing to soar through the berry arcs!',
  how: 'Hold the screen, mouse button, or Space to shoot a vine onto the nearest branch ahead and swing! Let go to launch into the sunlit canopy and grab juicy berries.',
  pad: null,
  art: svg('<path d="M40 4Q44 26 28 46" stroke="#3fa84c" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="40" cy="8" r="6" fill="#8a5a30"/><circle cx="26" cy="52" r="13" fill="#d97a3a"/><circle cx="19" cy="43" r="5" fill="#d97a3a"/><circle cx="33" cy="43" r="5" fill="#d97a3a"/><circle cx="29" cy="50" r="2.2" fill="#1d2350"/><path d="M13 52q-10 4-6 14 10 2 14-6" fill="#e6924a"/><circle cx="60" cy="36" r="6" fill="#e83f6f"/><circle cx="68" cy="44" r="6" fill="#e83f6f"/>'),
  make({ W, H, fx, on, over }) {
    let px = 120, py = 260, vx = 180, vy = -40, camX = 0, held = false, anchor = null, ropeLen = 150;
    let hooks = [], berries = [], pads = [], nextX = 140, n = 0, lives = 3, safe = 1.5, streak = 0, distScore = 0, started = false;
    on.note(hearts(lives));

    function addChunk() {
      const hx = nextX;
      const hy = rnd(72, 165);
      hooks.push({ x: hx, y: hy, used: false });
      // Arc of plump berries between hooks
      const midX = hx + 115, midY = rnd(235, 365);
      const goldIdx = Math.random() < 0.35 ? 1 : -1;
      for (let i = -1; i <= 1; i++) {
        berries.push({
          x: midX + i * 32,
          y: midY + Math.abs(i) * 18,
          gold: i === goldIdx,
          got: false,
          col: pick(['#ff4f7a', '#a85cff', '#ff6f5c']),
        });
      }
      // Occasional bouncy mushroom pad below
      if (Math.random() < 0.35) {
        pads.push({ x: hx + 115, y: H - 56, wob: 0 });
      }
      nextX += rnd(205, 255);
    }

    while (nextX < 1400) addChunk();
    // Start swinging on first hook
    anchor = hooks[0];
    ropeLen = 155;
    px = anchor.x - 95;
    py = anchor.y + 120;

    function findHook() {
      return hooks
        .filter((h) => h.x > px - 25 && h.x < px + 260 && h.y < py + 20)
        .sort((a, b) => Math.hypot(a.x - (px + 70), a.y - py) - Math.hypot(b.x - (px + 70), b.y - py))[0] ?? null;
    }

    function grab() {
      started = true;
      held = true;
      if (anchor) return;
      const h = findHook();
      if (h) {
        anchor = h;
        ropeLen = clamp(Math.hypot(px - h.x, py - h.y), 95, 210);
        sfx('whoosh', { vol: 0.4, rate: 1.25 });
        fx.burst(h.x - camX, h.y, { n: 6, shapes: ['dot'], colours: ['#7dff8a', '#fff'], speed: 90 });
        if (!h.used) {
          h.used = true;
          n += 2;
          on.score(n);
        }
      }
    }

    function release() {
      held = false;
      if (!anchor) return;
      anchor = null;
      // Generous forward-upward arc pop when swinging forward
      if (vx > 40) {
        vx = clamp(vx * 1.12, 160, 420);
        vy = Math.min(vy - 55, -80);
      }
      sfx('jump', { vol: 0.38, rate: 1.2 });
    }

    return {
      get state() { return { n, lives, dist: Math.floor(px / 10), swinging: !!anchor }; },
      down: grab,
      up: release,
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') grab(); },
      auto() {
        started = true;
        if (anchor) {
          const ang = Math.atan2(px - anchor.x, py - anchor.y);
          // Release on strong upward-right upswing
          if (ang > 0.42 && vx > 110) release();
        } else {
          // Grab when starting to drop or getting low
          if ((vy > 20 && py > 200) || py > 350) grab();
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);
        // Track keyboard hold & release cleanly
        if (keys.has('jump') || keys.has('up')) {
          if (!this.wasKey) { grab(); this.wasKey = true; }
        } else if (this.wasKey) {
          this.wasKey = false;
          release();
        }

        if (dt) {
          for (const p of pads) p.wob = Math.max(0, p.wob - dt * 4);
          if (anchor) {
            // Pendulum constraint physics with friendly forward swing pump
            vy += 680 * dt;
            px += vx * dt;
            py += vy * dt;
            const dx = px - anchor.x, dy = py - anchor.y;
            const d = Math.hypot(dx, dy) || 1;
            if (d > ropeLen) {
              const nx = dx / d, ny = dy / d;
              px = anchor.x + nx * ropeLen;
              py = anchor.y + ny * ropeLen;
              const radV = vx * nx + vy * ny;
              if (radV > 0) {
                vx -= radV * nx;
                vy -= radV * ny;
              }
              // Gentle swing pump forward along tangent
              const tx = ny, ty = -nx;
              const tangSign = (vx * tx + vy * ty) >= 0 ? 1 : -1;
              vx += tx * tangSign * 240 * dt;
              vy += ty * tangSign * 240 * dt;
            }
            if (!started) {
              // Gentle idle swing before first release
              const a = Math.sin(t * 2.2) * 0.65;
              px = anchor.x + Math.sin(a) * ropeLen;
              py = anchor.y + Math.cos(a) * ropeLen;
              vx = Math.cos(a) * 230;
              vy = -Math.sin(a) * 140;
            }
          } else {
            vy += 580 * dt;
            px += vx * dt;
            py += vy * dt;
            if (py < 24) { py = 24; vy = Math.max(0, vy); }
          }

          // Bouncy mushrooms
          for (const p of pads) {
            if (vy > 0 && Math.abs(px - p.x) < 42 && Math.abs(py - (p.y - 16)) < 26) {
              vy = -440;
              vx = Math.max(vx, 210);
              p.wob = 1;
              sfx('boing', { vol: 0.65 });
              fx.burst(p.x - camX, p.y - 18, { n: 12, shapes: ['dot'], colours: ['#ff7a8f', '#fff'], speed: 150 });
              shout(fx, W, p.x - camX, p.y - 46, 'Mushroom Boing!', '#ffd6e0', 13);
            }
          }

          // Collect berries
          for (const b of berries) {
            if (!b.got && Math.hypot(px - b.x, py - b.y) < 30) {
              b.got = true;
              streak++;
              const pts = (b.gold ? 10 : 3) + Math.min(5, Math.floor(streak / 4));
              n += pts;
              on.score(n, b.gold);
              sfx(b.gold ? 'star' : 'pop', { vol: 0.45, rate: 1 + Math.min(streak, 12) * 0.04 });
              fx.burst(b.x - camX, b.y, { n: b.gold ? 16 : 8, shapes: ['dot', 'star'], colours: [b.gold ? '#ffe27a' : b.col, '#fff'], speed: 150 });
              if (b.gold) shout(fx, W, b.x - camX, b.y - 22, `Golden Berry! +${pts}`, '#ffe27a', 13);
            }
          }

          // Distance score
          const ds = Math.floor(px / 180);
          if (ds > distScore) {
            n += ds - distScore;
            distScore = ds;
            on.score(n);
          }

          // Fell into ferns?
          if (py > H + 18) {
            anchor = null;
            held = false;
            streak = 0;
            lives--;
            on.note(hearts(lives));
            fx.shake(8);
            sfx('squish', { vol: 0.65 });
            shout(fx, W, W / 2, H - 90, 'Tumbled into the ferns!', '#c8ff9a', 15);
            if (lives < 1) {
              over(n, distScore > 20 ? 'Monarch of the sunlit treetops!' : 'A very soft landing in the ferns.');
            } else {
              sound.bad();
              safe = 1.6;
              const rescue = hooks.find((h) => h.x > camX + 120) ?? hooks[0];
              anchor = rescue;
              ropeLen = 145;
              px = rescue.x - 80;
              py = rescue.y + 115;
              vx = 200;
              vy = 20;
            }
          }

          camX += (Math.max(camX, px - 145) - camX) * Math.min(1, dt * 6);
          while (nextX < camX + W + 500) addChunk();
          hooks = hooks.filter((h) => h.x > camX - 240);
          berries = berries.filter((b) => !b.got && b.x > camX - 80);
          pads = pads.filter((p) => p.x > camX - 100);
        }

        // Sunlit forest canopy background
        sky(c, W, H, '#62ccf2', '#b8ecdc', '#e8f7c4');
        dot(c, 390, 92, 42, '#fff7c2');
        // Parallax distant trees
        for (const [sp, h0, col] of [[0.18, 220, '#6bb87e'], [0.4, 130, '#4a9860']]) {
          c.fillStyle = col;
          for (let i = 0; i < 8; i++) {
            const tx = ((i * 120 - camX * sp) % (W + 240) + (W + 240)) % (W + 240) - 80;
            c.fillRect(tx - 14, H - h0, 28, h0);
            dot(c, tx, H - h0, 48, col);
          }
        }
        // Soft fern carpet at bottom
        c.fillStyle = '#2f7a44';
        c.fillRect(0, H - 24, W, 24);
        for (let i = 0; i < 16; i++) {
          const fx2 = ((i * 42 - camX * 0.85) % (W + 84) + (W + 84)) % (W + 84) - 20;
          oval(c, fx2, H - 18, 24, 12, '#3d9954', -0.2);
        }

        // Next target branch highlight
        const target = !anchor ? findHook() : null;

        // Draw canopy branches & hooks
        for (const h of hooks) {
          const sx = h.x - camX;
          if (sx < -60 || sx > W + 60) continue;
          // Branch hanging down from top
          line(c, [[sx, -10], [sx, h.y]], '#7a4d2c', 12);
          dot(c, sx - 16, h.y - 26, 18, '#4cb85a');
          dot(c, sx + 18, h.y - 22, 16, '#62cc68');
          if (h === target) {
            c.strokeStyle = '#ffe27a';
            c.lineWidth = 3.5;
            c.beginPath(); c.arc(sx, h.y, 18 + Math.sin(t * 10) * 3, 0, 7); c.stroke();
          }
          dot(c, sx, h.y, 10, '#c89246');
          dot(c, sx, h.y, 4.5, '#ffe27a');
        }

        // Bouncy mushrooms
        for (const p of pads) {
          const sx = p.x - camX;
          const sc = 1 + p.wob * 0.25;
          c.save(); c.translate(sx, p.y); c.scale(sc, 2 - sc);
          box(c, -10, -8, 20, 32, 6, '#f6e8d2');
          c.fillStyle = '#e84f6a';
          c.beginPath(); c.ellipse(0, -10, 34, 18, 0, Math.PI, 0); c.fill();
          dot(c, -14, -18, 4.5, '#fff');
          dot(c, 4, -22, 5, '#fff');
          dot(c, 18, -16, 4, '#fff');
          c.restore();
        }

        // Berries
        for (const b of berries) {
          const sx = b.x - camX;
          if (sx < -20 || sx > W + 20) continue;
          const by = b.y + Math.sin(t * 4 + b.x * 0.04) * 3;
          if (b.gold) dot(c, sx, by, 18, '#ffe27a55');
          dot(c, sx, by, b.gold ? 11 : 9.5, b.gold ? '#ffd23a' : b.col);
          dot(c, sx - 3, by - 3, 3, '#ffffffaa');
          oval(c, sx + 3, by - 10, 6, 3, '#4cb85a', -0.4);
        }

        // Leafy vine rope
        if (anchor) {
          const ax = anchor.x - camX, sx = px - camX;
          line(c, [[ax, anchor.y], [sx, py]], '#398f42', 6);
          line(c, [[ax, anchor.y], [sx, py]], '#69d46e', 2.5);
          for (let i = 1; i < 5; i++) {
            const k = i / 5;
            oval(c, ax + (sx - ax) * k + (i % 2 ? 6 : -6), anchor.y + (py - anchor.y) * k, 7, 3.5, '#52c258', i % 2 ? 0.5 : -0.5);
          }
        }

        // Swinging squirrel hero
        const sx = px - camX;
        c.save();
        c.translate(sx, py);
        c.rotate(clamp(vx / 900, -0.35, 0.35));
        // Fluffy squirrel tail
        c.fillStyle = '#e08642';
        c.beginPath();
        c.arc(-16, 4, 13, 0, 7);
        c.arc(-22, -6, 10, 0, 7);
        c.fill();
        // Flowing red scarf
        c.strokeStyle = '#ff4f6a';
        c.lineWidth = 6;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(-4, 4);
        c.quadraticCurveTo(-18, 6 + Math.sin(t * 14) * 5, -30, 2 + Math.cos(t * 14) * 6);
        c.stroke();
        // Body & head
        oval(c, 0, 2, 14, 15, '#d67432');
        oval(c, 4, 5, 8, 9, '#ffe2bc');
        dot(c, -6, -13, 5, '#d67432');
        dot(c, 6, -13, 5, '#d67432');
        eyes(c, 4, -3, 4.5, 3, 0.7, clamp(vy / 300, -0.5, 0.5), t);
        smile(c, 5, 3, 3.5, '#2b1610', 1.8);
        c.restore();

        if (!started && dt) words(c, 'Let go to soar! Hold to grab!', W / 2, H - 72, 18, '#1d3b2a');
      },
    };
  },
};

// ---------- 10. Egg Bounce
export const nest = {
  id: 'nest', look: .55,
  name: 'Egg Bounce',
  colour: '#ffd24a',
  back: '#5cb8e6',
  blurb: 'Bounce hatchlings into the nest!',
  tip: 'Each chick needs three crisp bounces across the clearing to reach Mama Bird.',
  how: 'Slide the mossy trampoline left and right (mouse, finger, or arrow keys) to bounce falling eggs and hatchlings across three hops safely into their treetop nest!',
  pad: [['left'], ['right']],
  art: svg('<ellipse cx="40" cy="60" rx="28" ry="8" fill="#5fc452"/><ellipse cx="40" cy="30" rx="14" ry="18" fill="#fff6e0"/><circle cx="35" cy="28" r="2.5" fill="#1d2350"/><circle cx="45" cy="28" r="2.5" fill="#1d2350"/><path d="M37 34l3 4 3-4z" fill="#ff9a2e"/><path d="M27 25l5 3 4-4 4 4 5-3 4 4 4-3" stroke="#e8c890" stroke-width="2" fill="none"/>'),
  make({ W, H, fx, on, over }) {
    const TRAMP_Y = 556, TRAMP_W = 86, NEST_X = 430, NEST_Y = 398;
    const WINDOWS = [155, 245, 335];
    let px = 140, aim = null, chicks = [], n = 0, lives = 3, saved = 0, combo = 0, spawnT = 0.9, trampPop = 0, mamaCheer = 0;
    on.note(hearts(lives));

    function spawnChick() {
      const winY = pick(WINDOWS);
      const roll = Math.random();
      const kind = roll < 0.16 ? 'gold' : roll < 0.34 ? 'chute' : 'blue';
      // Tuned horizontal speed so bounce 1 ≈ 140, bounce 2 ≈ 240, bounce 3 ≈ 340, landing cleanly in nest at 430!
      chicks.push({
        kind,
        x: 52,
        y: winY,
        vx: kind === 'gold' ? 98 : kind === 'chute' ? 76 : 86,
        vy: -70,
        bounces: 0,
        a: 0,
        hatched: false,
      });
      sfx('bird', { vol: 0.3, rate: kind === 'gold' ? 1.45 : 1.15 });
    }
    spawnChick();

    return {
      get state() { return { n, lives, saved, air: chicks.length }; },
      down(x) { aim = x; },
      move(x) { aim = x; },
      hover(x) { aim = x; },
      up() { aim = null; },
      press(k) { if (k === 'left' || k === 'right') aim = null; },
      auto() {
        // Predict which falling chick hits TRAMP_Y soonest and meet its landing X!
        let soonest = null, bestT = 1e9;
        for (const ch of chicks) {
          if (ch.x > 385) continue;
          const g = ch.kind === 'chute' ? 210 : 340;
          const dy = Math.max(0, TRAMP_Y - 16 - ch.y);
          const disc = ch.vy * ch.vy + 2 * g * dy;
          const eta = (-ch.vy + Math.sqrt(Math.max(0, disc))) / g;
          if (eta < bestT) { bestT = eta; soonest = ch; }
        }
        if (soonest) aim = clamp(soonest.x + soonest.vx * bestT, 96, 368);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        trampPop = Math.max(0, trampPop - dt * 5);
        mamaCheer = Math.max(0, mamaCheer - dt * 2.5);

        if (dt) {
          const dir = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
          if (dir) { aim = null; px += dir * 420 * dt; }
          else if (aim !== null) px += clamp((aim - px) * 14, -520, 520) * dt;
          px = clamp(px, 92, 372);

          spawnT -= dt;
          const maxAir = Math.min(4, 1 + Math.floor(saved / 4));
          if (spawnT <= 0 && chicks.length < maxAir) {
            spawnChick();
            spawnT = Math.max(1.25, 2.7 - saved * 0.04) * rnd(0.85, 1.15);
          }

          for (const ch of chicks) {
            const g = ch.kind === 'chute' ? 210 : 340;
            ch.vy += g * dt;
            ch.x += ch.vx * dt;
            ch.y += ch.vy * dt;
            ch.a += dt * 3.5;

            // Check safe landing into treetop nest!
            if (ch.x > NEST_X - 42 && ch.y > NEST_Y - 46 && ch.y < NEST_Y + 46 && ch.vy > -60) {
              ch.gone = true;
              saved++;
              combo++;
              mamaCheer = 1;
              const pts = (ch.kind === 'gold' ? 30 : ch.kind === 'chute' ? 20 : 15) + Math.min(15, (combo - 1) * 3);
              n += pts;
              on.score(n, true);
              sfx('giggle', { vol: 0.5, rate: 1.3 });
              sound.chime(combo);
              fx.burst(NEST_X, NEST_Y - 12, { n: 20, shapes: ['heart', 'star'], colours: ['#ffe27a', '#ff9ec4', '#fff'], speed: 190 });
              shout(fx, W, NEST_X - 40, NEST_Y - 46, ch.kind === 'gold' ? `Golden Chick! +${pts}` : `Safe in nest! +${pts}`, '#ffe27a', 13);
              continue;
            }

            // Trampoline bounce!
            if (ch.vy > 0 && ch.y >= TRAMP_Y - 22 && ch.y <= TRAMP_Y + 14 && Math.abs(ch.x - px) < TRAMP_W / 2 + 16) {
              ch.y = TRAMP_Y - 22;
              ch.bounces++;
              ch.hatched = true;
              trampPop = 1;
              // Calculate clean arc toward the next hop or right into the nest on hop 3+
              const remX = Math.max(70, NEST_X - ch.x);
              const hopsLeft = Math.max(1, 3 - ch.bounces);
              const flightT = ch.kind === 'chute' ? 1.55 : 1.12;
              ch.vx = clamp(remX / (hopsLeft * flightT), 76, 138);
              // On final hop into nest, aim height to land right inside NEST_Y
              if (ch.x > 295 || ch.bounces >= 3) {
                const tNest = (NEST_X - ch.x) / ch.vx;
                ch.vy = (NEST_Y - 18 - ch.y - 0.5 * g * tNest * tNest) / Math.max(0.45, tNest);
                ch.vy = clamp(ch.vy, -460, -290);
              } else {
                ch.vy = -(ch.kind === 'chute' ? 240 : 355);
              }
              n += 2;
              on.score(n);
              sfx('boing', { vol: 0.55, rate: 0.95 + ch.bounces * 0.14 });
              fx.burst(ch.x, TRAMP_Y - 12, { n: 8, shapes: ['dot'], colours: ['#8ff070', '#fff'], speed: 120 });
            }

            // Missed into the grass puddle!
            if (ch.y > H - 24) {
              ch.gone = true;
              combo = 0;
              lives--;
              on.note(hearts(lives));
              fx.shake(8);
              sfx('squish', { vol: 0.65 });
              fx.burst(ch.x, H - 30, { n: 16, shapes: ['dot'], colours: ['#c8ff9a', '#fff'], speed: 160 });
              shout(fx, W, clamp(ch.x, 85, W - 85), H - 72, 'Plop! Soft moss!', '#fff', 14);
              if (lives < 1) over(n, saved > 10 ? `${saved} little hatchlings tucked safely in bed!` : 'Muddy feathers! Time for a warm bath.');
              else sound.bad();
            }
          }
          chicks = chicks.filter((ch) => !ch.gone);
        }

        // Bright woodland clearing sky
        sky(c, W, H, '#62c8f5', '#b8ebff', '#dff7d4');
        dot(c, 260, 84, 34, '#fff7c4');
        for (let i = 0; i < 3; i++) draw(c, 'cloud', ((i * 190 + t * 12) % (W + 140)) - 70, 56 + i * 32, 22, '#ffffffd0');

        // Left oak nursery tree trunk
        box(c, -18, 40, 86, H - 40, 12, '#7d4f2e');
        box(c, 50, 40, 14, H - 40, 6, '#9c683e');
        for (let i = 0; i < 5; i++) dot(c, 28 + i * 28, 36, 44, i % 2 ? '#45a650' : '#58be62');
        for (const wy of WINDOWS) {
          oval(c, 42, wy, 18, 22, '#341e12');
          oval(c, 44, wy + 2, 13, 16, '#52301e');
        }

        // Right treetop nest branch
        box(c, NEST_X - 42, NEST_Y + 12, 110, 22, 10, '#7d4f2e');
        box(c, W - 26, NEST_Y + 12, 40, H - NEST_Y, 0, '#7d4f2e');
        // Mama Bird in nest
        const mh = mamaCheer * Math.abs(Math.sin(t * 20)) * 8;
        oval(c, NEST_X + 6, NEST_Y - 12 - mh, 20, 16, '#ff8a5c');
        dot(c, NEST_X - 8, NEST_Y - 26 - mh, 12, '#ff8a5c');
        c.fillStyle = '#ffd23a';
        c.beginPath(); c.moveTo(NEST_X - 18, NEST_Y - 28 - mh); c.lineTo(NEST_X - 28, NEST_Y - 24 - mh); c.lineTo(NEST_X - 18, NEST_Y - 21 - mh); c.fill();
        eyes(c, NEST_X - 10, NEST_Y - 28 - mh, 3, 2.5, -1, 0, t);
        // Woven nest bowl
        c.fillStyle = '#a86b32';
        c.beginPath(); c.ellipse(NEST_X, NEST_Y + 2, 42, 20, 0, 0, Math.PI); c.fill();
        oval(c, NEST_X, NEST_Y + 2, 42, 8, '#c88c48');
        // Rescued chicks peeking out
        for (let i = 0; i < Math.min(4, saved); i++) {
          dot(c, NEST_X - 22 + i * 14, NEST_Y - 4 - (i % 2) * 3, 6.5, '#ffe24a');
        }

        // Grassy clearing floor
        box(c, 0, H - 36, W, 36, 0, '#6bc452');
        for (let i = 0; i < 24; i++) line(c, [[i * 22, H - 34], [i * 22 + 3 + Math.sin(t * 2 + i) * 2, H - 46]], '#6bc452', 4);

        // Chicks & eggs in flight
        for (const ch of chicks) {
          c.save();
          c.translate(ch.x, ch.y);
          if (ch.kind === 'chute') {
            line(c, [[-12, -26], [-4, -8]], '#fff', 1.8);
            line(c, [[12, -26], [4, -8]], '#fff', 1.8);
            c.fillStyle = '#ffb3d6';
            c.beginPath(); c.arc(0, -24, 18, Math.PI, 0); c.fill();
          }
          c.rotate(Math.sin(ch.a) * 0.25);
          const col = ch.kind === 'gold' ? '#ffd23a' : ch.hatched ? '#ffe86a' : '#d6f2ff';
          if (ch.hatched) {
            // Fluffy chick flapping tiny wings!
            const f = Math.sin(t * 24) * 5;
            oval(c, -13, 0 + f * 0.5, 7, 4, col, -0.4);
            oval(c, 13, 0 - f * 0.5, 7, 4, col, 0.4);
            dot(c, 0, 0, 14, col);
            eyes(c, 2, -2, 4.5, 2.8, 0.6, 0, t);
            c.fillStyle = '#ff8a2e';
            c.beginPath(); c.moveTo(0, 2); c.lineTo(8, 5); c.lineTo(0, 8); c.fill();
          } else {
            oval(c, 0, 0, 12, 16, col);
            dot(c, -4, -5, 3, '#ffffff90');
            eyes(c, 2, 0, 4, 2.4, 0.5, 0.2, t);
          }
          c.restore();
        }

        // Mossy trampoline held by two tiny forest mice
        const dip = trampPop * 10;
        c.save();
        c.translate(px, TRAMP_Y);
        for (const s of [-1, 1]) {
          // Tiny mouse helper on each end
          const mx = s * (TRAMP_W / 2 + 8);
          dot(c, mx, 10, 11, '#c8b8a6');
          dot(c, mx - 6, -1, 5, '#c8b8a6');
          dot(c, mx + 6, -1, 5, '#c8b8a6');
          dot(c, mx - 6, -1, 2.5, '#ffb0c8');
          dot(c, mx + 6, -1, 2.5, '#ffb0c8');
          eyes(c, mx, 8, 3.2, 2.2, 0, -0.5, t);
        }
        // Springy green fern mat
        c.strokeStyle = '#398f42';
        c.lineWidth = 10;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(-TRAMP_W / 2, 0);
        c.quadraticCurveTo(0, dip - 8, TRAMP_W / 2, 0);
        c.stroke();
        c.strokeStyle = '#7dff6a';
        c.lineWidth = 5;
        c.beginPath();
        c.moveTo(-TRAMP_W / 2 + 4, -2);
        c.quadraticCurveTo(0, dip - 10, TRAMP_W / 2 - 4, -2);
        c.stroke();
        c.restore();
      },
    };
  },
};

// ---------- 11. Bark Beat
export const woodpecker = {
  id: 'woodpecker', look: .55,
  name: 'Bark Beat',
  colour: '#ff5f6d',
  back: '#3a7a5c',
  blurb: 'Peck fast, dodge the branches!',
  tip: 'Keep a steady rhythm to keep your sunshine meter full, and watch the branch right above you!',
  how: 'Tap the Left or Right side of the giant oak (or press Left and Right keys) to hop and peck! Dodge overhanging branches as the trunk drops down. Grab juicy beetles for bonus energy!',
  pad: [['left'], ['right']],
  art: svg('<rect x="30" y="6" width="22" height="68" fill="#8f5b38"/><path d="M52 24h22v10H52z" fill="#52b858"/><circle cx="22" cy="48" r="12" fill="#2b3152"/><path d="M16 36q6-12 14-4z" fill="#ff4757"/><path d="M32 45l10 3-10 4z" fill="#ffd23a"/><circle cx="26" cy="45" r="2.5" fill="#fff"/>'),
  make({ W, H, fx, on, over }) {
    const SEG_H = 66, BASE_Y = 548, TRUNK_W = 108;
    let side = -1; // -1 = left, 1 = right
    let segs = [], chips = [], n = 0, lives = 3, energy = 1, pecks = 0, combo = 0, peckAnim = 0, dropOff = 0, stun = 0, started = false;
    on.note(hearts(lives));

    function makeSeg(idx) {
      if (idx < 2) return { branch: 0, bug: 0, knot: idx % 2 };
      const prev = segs[idx - 1]?.branch ?? 0;
      // Never put branches on opposite sides back-to-back without a clear gap, so player is never trapped!
      let branch = 0;
      if (prev === 0) branch = Math.random() < 0.62 ? pick([-1, 1]) : 0;
      else branch = Math.random() < 0.35 ? prev : 0;
      const bug = branch !== 0 && Math.random() < 0.25 ? -branch : 0;
      return { branch, bug, knot: Math.floor(rnd(0, 4)) };
    }
    for (let i = 0; i < 12; i++) segs.push(makeSeg(i));

    function peck(dir) {
      if (stun > 0) return;
      started = true;
      side = dir;
      peckAnim = 1;
      // Check if hopping onto a branch on segs[0]
      if (segs[0].branch === side) {
        bonk('Bonk! Mind the branch!');
        segs[0].branch = 0;
        return;
      }
      // Chop segs[0]!
      const chopped = segs.shift();
      segs.push(makeSeg(segs.length));
      dropOff = SEG_H;
      pecks++;
      combo++;
      const fever = combo >= 12 ? 2 : 1;
      let pts = fever;
      if (chopped.bug === side) {
        pts += 10;
        energy = Math.min(1, energy + 0.24);
        sfx('eat', { vol: 0.55, rate: 1.25 });
        shout(fx, W, W / 2 + side * 74, BASE_Y - 50, 'Yummy beetle! +10', '#c8ff9a', 13);
        fx.burst(W / 2 + side * 66, BASE_Y - 26, { n: 12, shapes: ['star'], colours: ['#ffe27a', '#8dff8a'], speed: 160 });
      } else {
        sfx('knock', { vol: 0.45, rate: 1 + Math.min(combo, 16) * 0.025 });
      }
      n += pts;
      on.score(n, pts > 2);
      energy = Math.min(1, energy + Math.max(0.055, 0.105 - pecks * 0.0003));
      chips.push({ x: W / 2, y: BASE_Y - 24, vx: -side * rnd(240, 340), vy: rnd(-140, -60), a: 0, va: -side * 12, w: TRUNK_W });
      fx.burst(W / 2 + side * 52, BASE_Y - 24, { n: 5, shapes: ['square'], colours: ['#d9a268', '#9c6234'], speed: 130, size: 4 });

      // Check if the NEW segs[0] dropped a branch right onto our head!
      if (segs[0].branch === side) {
        bonk('Watch your crest!');
        segs[0].branch = 0;
      }
    }

    function bonk(msg) {
      lives--;
      combo = 0;
      stun = 0.35;
      on.note(hearts(lives));
      fx.shake(9);
      sfx('bump', { vol: 0.75 });
      fx.burst(W / 2 + side * 72, BASE_Y - 40, { n: 18, shapes: ['star'], colours: ['#ffe27a', '#ff6f7a'], speed: 190 });
      shout(fx, W, W / 2 + side * 72, BASE_Y - 76, msg, '#fff', 14);
      if (lives < 1) over(n, pecks > 60 ? 'Fastest beak in the whole forest!' : 'Time to sharpen that beak!');
      else sound.bad();
    }

    return {
      get state() { return { n, lives, pecks, combo, energy: +energy.toFixed(2) }; },
      press(k) {
        if (k === 'left') peck(-1);
        else if (k === 'right') peck(1);
        else if (k === 'jump' || k === 'up') peck(side);
      },
      down(x) { peck(x < W / 2 ? -1 : 1); },
      auto(t) {
        if ((this.cd ?? 0) > t) return;
        // Look at segs[0] and segs[1] to pick safe side!
        const s0 = segs[0].branch, s1 = segs[1].branch;
        let pickSide = side;
        if (s0 === pickSide) pickSide = -s0;
        else if (s1 === pickSide) pickSide = -s1;
        peck(pickSide);
        this.cd = t + 0.19;
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        peckAnim = Math.max(0, peckAnim - dt * 9);
        dropOff = Math.max(0, dropOff - dt * 560);
        stun = Math.max(0, stun - dt);

        if (dt && started) {
          const drain = Math.min(0.46, 0.14 + pecks * 0.0028);
          energy -= drain * dt;
          if (energy <= 0) {
            energy = 0;
            over(n, pecks > 50 ? 'Out of puff after a mighty chop!' : 'The woodpecker took a cosy nap.');
          }
        }
        if (dt) {
          for (const ch of chips) {
            ch.vy += 680 * dt;
            ch.x += ch.vx * dt;
            ch.y += ch.vy * dt;
            ch.a += ch.va * dt;
          }
          chips = chips.filter((ch) => ch.x > -120 && ch.x < W + 120 && ch.y < H + 80);
        }

        // Bright woodland clearing
        sky(c, W, H, '#62c8f5', '#b0e8d4', '#d8f2be');
        dot(c, 88, 82, 34, '#fff4b8');
        for (let i = 0; i < 3; i++) draw(c, 'cloud', ((i * 185 + t * 9) % (W + 140)) - 70, 62 + i * 36, 22, '#ffffffcc');
        // Rolling woodland hills
        c.fillStyle = '#5eb868';
        c.beginPath(); c.moveTo(0, H); for (let gx = 0; gx <= W; gx += 24) c.lineTo(gx, H - 115 + Math.sin(gx * 0.015) * 18); c.lineTo(W, H); c.fill();
        box(c, 0, BASE_Y + 26, W, H - BASE_Y, 0, '#4ca654');

        // Stump base
        c.fillStyle = '#754628';
        c.beginPath();
        c.moveTo(W / 2 - TRUNK_W / 2 - 22, BASE_Y + 40);
        c.lineTo(W / 2 - TRUNK_W / 2, BASE_Y);
        c.lineTo(W / 2 + TRUNK_W / 2, BASE_Y);
        c.lineTo(W / 2 + TRUNK_W / 2 + 22, BASE_Y + 40);
        c.fill();

        // Giant Oak Trunk segments
        const tx = W / 2 - TRUNK_W / 2;
        for (let i = 0; i < segs.length; i++) {
          const s = segs[i];
          const sy = BASE_Y - (i + 1) * SEG_H - dropOff;
          if (sy < -SEG_H - 20) continue;
          box(c, tx, sy, TRUNK_W, SEG_H + 1, 2, i % 2 ? '#8f5936' : '#9c643e');
          box(c, tx + 10, sy, 14, SEG_H + 1, 0, '#b3784d');
          box(c, tx + TRUNK_W - 18, sy, 18, SEG_H + 1, 0, '#734427');
          if (s.knot === 1) oval(c, W / 2 + 6, sy + SEG_H / 2, 9, 13, '#6e4024');

          // Overhanging leafy branch
          if (s.branch !== 0) {
            const bdir = s.branch;
            const bx = bdir < 0 ? tx - 110 : tx + TRUNK_W;
            box(c, bx, sy + 20, 114, 22, 8, '#7a4a2a');
            dot(c, bdir < 0 ? bx + 16 : bx + 98, sy + 18, 24, '#47ad52');
            dot(c, bdir < 0 ? bx + 48 : bx + 64, sy + 12, 22, '#62c964');
            dot(c, bdir < 0 ? bx + 26 : bx + 84, sy + 32, 16, '#3b9646');
          }
          // Bonus beetle on safe side
          if (s.bug !== 0) {
            const gx = W / 2 + s.bug * (TRUNK_W / 2 + 12);
            const gy = sy + SEG_H / 2;
            oval(c, gx, gy, 10, 8, '#ff5f7a');
            dot(c, gx, gy - 4, 2.2, '#1d2350');
            dot(c, gx + 4, gy + 2, 2.2, '#1d2350');
          }
        }

        // Flying wood chips
        for (const ch of chips) {
          c.save(); c.translate(ch.x, ch.y); c.rotate(ch.a);
          box(c, -28, -14, 56, 28, 5, '#b87a4a');
          box(c, -22, -8, 44, 16, 3, '#f0cb98');
          c.restore();
        }

        // Plucky Woodpecker
        const lunge = Math.sin(peckAnim * Math.PI) * 18;
        const wx = W / 2 + side * (TRUNK_W / 2 + 34 - lunge);
        const wy = BASE_Y - 32;
        c.save();
        c.translate(wx, wy);
        c.scale(-side, 1); // face inward toward the trunk
        if (stun > 0) c.rotate(Math.sin(t * 45) * 0.25);
        // Tail feathers bracing on bark
        c.fillStyle = '#222844';
        c.beginPath(); c.moveTo(-12, 8); c.lineTo(-28, 24); c.lineTo(-10, 22); c.fill();
        // Body
        oval(c, -2, 2, 18, 20, '#2c3458');
        oval(c, 5, 4, 10, 14, '#fff');
        // Red crest
        c.fillStyle = '#ff4757';
        c.beginPath(); c.moveTo(-10, -14); c.quadraticCurveTo(-4, -32, 10, -18); c.closePath(); c.fill();
        // Sharp yellow beak
        c.fillStyle = '#ffd23a';
        c.beginPath(); c.moveTo(14, -7); c.lineTo(34, -2); c.lineTo(14, 4); c.fill();
        dot(c, 9, -7, 4, '#fff');
        dot(c, 10.5, -7, 2.2, '#1d2350');
        c.restore();

        // Sunshine stamina meter at top
        box(c, W / 2 - 110, 18, 220, 22, 11, '#00000055');
        const eCol = combo >= 12 ? '#ff6f91' : energy < 0.3 ? '#ff5f5f' : '#ffe24a';
        box(c, W / 2 - 106, 22, Math.max(8, 212 * clamp(energy, 0, 1)), 14, 7, eCol);
        words(c, combo >= 12 ? 'PECK FEVER ×2!' : 'SUNSHINE', W / 2, 52, 13, '#fff');
        if (!started && dt) words(c, 'Tap LEFT or RIGHT to peck!', W / 2, H - 30, 17, '#fff');
      },
    };
  },
};

// ---------- 12. Leaf Glider
export const glider = {
  id: 'glider', look: .5,
  name: 'Leaf Glider',
  colour: '#ff8a3c',
  back: '#f2a45a',
  blurb: 'Dive fast, ride warm updrafts!',
  tip: 'Hold to dive and build speed, then let go inside golden updrafts to swoop high through rings!',
  how: 'Hold the screen, mouse, Down, or Space to dive on your autumn leaf and build speed. Let go (or hold Up) to flatten out and swoop upward! Ride warm golden updrafts, glide through dandelion rings, and dodge prickly burrs.',
  pad: null,
  art: svg('<path d="M12 48q26-34 56-16-14 34-56 16z" fill="#ff7a36"/><path d="M16 46L62 34" stroke="#ffd26a" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="30" r="9" fill="#c9b49e"/><circle cx="32" cy="23" r="4" fill="#c9b49e"/><circle cx="44" cy="23" r="4" fill="#c9b49e"/><circle cx="41" cy="29" r="2" fill="#1d2350"/><circle cx="62" cy="56" r="10" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 3"/>'),
  make({ W, H, fx, on, over }) {
    const PX = 132;
    let y = 240, vy = 0, spd = 190, diving = false, dist = 0, n = 0, lives = 3, safe = 1.6, chain = 0, passed = 0;
    let updrafts = [], rings = [], burrs = [], nextU = 260, nextR = 320, trail = [];
    on.note(hearts(lives));

    function spawnUpdraft() {
      updrafts.push({ x: nextU, w: rnd(72, 112), ph: rnd(0, 6.28) });
      nextU += rnd(240, 340);
    }
    function spawnRing() {
      const ry = rnd(110, H - 175);
      const gold = Math.random() < 0.25;
      rings.push({ x: nextR, y: ry, r: 38, got: false, gold, bob: rnd(0, 6) });
      if (passed > 2 && Math.random() < 0.55) {
        const by = ry > H / 2 ? rnd(90, ry - 105) : rnd(ry + 105, H - 105);
        burrs.push({ x: nextR + rnd(70, 140), y: by, r: 16, ph: rnd(0, 6) });
      }
      nextR += rnd(210, 275);
    }
    while (nextU < 1200) spawnUpdraft();
    while (nextR < 1200) spawnRing();

    return {
      get state() { return { n, lives, passed, chain, spd: Math.round(spd) }; },
      down() { diving = true; },
      up() { diving = false; },
      press() {},
      auto() {
        const aheadRing = rings.find((r) => !r.got && r.x - dist > PX - 10);
        const aheadBurr = burrs.find((b) => b.x - dist > PX - 10 && b.x - dist < PX + 130 && Math.abs(b.y - y) < 55);
        if (aheadBurr) {
          diving = aheadBurr.y < y;
          return;
        }
        const inUp = updrafts.some((u) => Math.abs((u.x - dist) - PX) < u.w / 2);
        if (y > H - 140) { diving = false; return; }
        if (aheadRing) {
          const targetY = aheadRing.y;
          if (y < targetY - 22 && !inUp) diving = true;
          else if (y > targetY + 18) diving = false;
          else diving = spd < 170 && y < H - 190;
        } else {
          diving = y < 220;
        }
      },
      draw(c, dt, t) {
        if (this.dead) { dt = 0; diving = false; }
        safe = Math.max(0, safe - dt);
        const isDive = diving || keys.has('down') || keys.has('jump');
        const pullUp = keys.has('up');

        if (dt) {
          const inUpdraft = updrafts.some((u) => Math.abs((u.x - dist) - PX) < u.w / 2);
          if (isDive && !pullUp) {
            // Dive: lose altitude quickly to build swooping speed!
            vy += 560 * dt;
            spd = Math.min(370, spd + 145 * dt);
          } else {
            // Glide / Swoop up: speed converts smoothly into upward lift!
            const lift = Math.max(0, (spd - 165) * 2.55) + (inUpdraft ? 370 : 0) + (pullUp ? 85 : 0);
            vy += (220 - lift) * dt;
            spd = Math.max(145, spd - (inUpdraft ? 15 : 52) * dt);
          }
          vy = clamp(vy, -320, 340);
          y += vy * dt;
          dist += spd * dt;
          if (y < 28) { y = 28; vy = Math.max(0, vy); }

          // Check dandelion rings
          for (const r of rings) {
            const rx = r.x - dist;
            const ry = r.y + Math.sin(t * 2.2 + r.bob) * 12;
            if (!r.got && Math.abs(rx - PX) < 28 && Math.abs(ry - y) < r.r + 12) {
              r.got = true;
              passed++;
              chain++;
              const pts = (r.gold ? 20 : 10) + Math.min(15, (chain - 1) * 3);
              n += pts;
              spd = Math.min(360, spd + 45);
              on.score(n, r.gold || chain > 2);
              sfx(r.gold ? 'magic' : 'sparkle', { vol: 0.5, rate: 1 + Math.min(chain, 12) * 0.04 });
              fx.burst(PX + 10, y, { n: r.gold ? 24 : 14, shapes: ['star', 'dot'], colours: [r.gold ? '#ffe27a' : '#fff', '#ffe6b8'], speed: 200, gravity: -30 });
              shout(fx, W, PX + 30, y - 34, r.gold ? `Golden Ring! +${pts}` : chain > 2 ? `Swoop ×${chain}! +${pts}` : `+${pts}`, '#fff', 13);
            } else if (!r.got && !r.missed && rx < PX - 38) {
              r.missed = true;
              chain = 0;
            }
          }

          // Check prickly burrs
          if (safe <= 0) {
            for (const b of burrs) {
              const bx = b.x - dist;
              const by = b.y + Math.sin(t * 3 + b.ph) * 14;
              if (Math.hypot(bx - PX, by - y) < b.r + 16) {
                b.gone = true;
                lives--;
                chain = 0;
                on.note(hearts(lives));
                safe = 1.9;
                vy = -180;
                fx.shake(8);
                sfx('bump', { vol: 0.75 });
                fx.burst(PX, y, { n: 18, shapes: ['star'], colours: ['#ff9d4a', '#fff'], speed: 190 });
                shout(fx, W, PX + 20, y - 32, 'Prickly burr!', '#ffd0a0', 14);
                if (lives < 1) over(n, passed > 12 ? 'Master of the autumn breeze!' : 'Tucked into a crispy leaf pile.');
                else sound.bad();
                break;
              }
            }
          }

          // Dipped into autumn leaf pile floor?
          if (y > H - 44) {
            lives--;
            chain = 0;
            on.note(hearts(lives));
            safe = 1.8;
            y = H - 54;
            vy = -310;
            spd = 220;
            fx.shake(7);
            sfx('whoosh', { vol: 0.55 });
            fx.burst(PX, H - 32, { n: 18, shapes: ['dot'], colours: ['#ff7a36', '#ffd23a'], speed: 180 });
            shout(fx, W, PX + 30, H - 80, 'Updraft rescue!', '#ffe27a', 14);
            if (lives < 1) over(n, passed > 10 ? 'Glided clear across the valley!' : 'Crunched softly into the autumn leaves.');
            else sound.bad();
          }

          while (nextU < dist + W + 400) spawnUpdraft();
          while (nextR < dist + W + 400) spawnRing();
          updrafts = updrafts.filter((u) => u.x - dist > -160);
          rings = rings.filter((r) => r.x - dist > -80);
          burrs = burrs.filter((b) => !b.gone && b.x - dist > -60);

          trail.push({ x: dist + PX, y });
          if (trail.length > 20) trail.shift();
        }

        // Warm golden autumn sky
        sky(c, W, H, '#e07a5f', '#f4a261', '#f7d68c');
        dot(c, 370, 125, 48, '#fff4c8');
        // Parallax misty autumn ridges
        for (const [sp, h0, col] of [[0.14, 185, '#c96f53'], [0.32, 118, '#9e4d3e'], [0.6, 54, '#6e342c']]) {
          c.fillStyle = col;
          c.beginPath();
          c.moveTo(0, H);
          for (let gx = 0; gx <= W + 24; gx += 24) c.lineTo(gx, H - h0 + Math.sin((gx + dist * sp) * 0.012) * 26 + Math.cos((gx + dist * sp) * 0.025) * 10);
          c.lineTo(W + 24, H);
          c.fill();
        }

        // Warm golden updraft columns
        for (const u of updrafts) {
          const ux = u.x - dist;
          const g = c.createLinearGradient(0, H, 0, 80);
          g.addColorStop(0, '#fff4b848');
          g.addColorStop(1, '#fff4b800');
          c.fillStyle = g;
          c.fillRect(ux - u.w / 2, 60, u.w, H - 60);
          // Rising breeze ribbons
          c.strokeStyle = '#ffffff66';
          c.lineWidth = 2.5;
          for (let k = 0; k < 3; k++) {
            const ry = H - (((t * 160 + k * 190 + u.ph * 40) % (H - 40)));
            const rx = ux + (k - 1) * (u.w * 0.28) + Math.sin(t * 4 + k) * 6;
            line(c, [[rx, ry + 32], [rx + 4, ry]], '#ffffff70', 2.5);
          }
        }

        // Dandelion rings (back half & fluff)
        for (const r of rings) {
          const rx = r.x - dist;
          if (rx < -50 || rx > W + 50 || r.got) continue;
          const ry = r.y + Math.sin(t * 2.2 + r.bob) * 12;
          c.strokeStyle = r.gold ? '#ffe24a' : '#ffffffd8';
          c.lineWidth = 4;
          c.setLineDash([6, 6]);
          c.beginPath(); c.ellipse(rx, ry, 16, r.r, 0, 0, 7); c.stroke();
          c.setLineDash([]);
          for (let i = 0; i < 8; i++) {
            const ang = t * 1.4 + i * 0.785;
            dot(c, rx + Math.cos(ang) * 16, ry + Math.sin(ang) * r.r, r.gold ? 4.2 : 3.2, r.gold ? '#fff2a0' : '#fff');
          }
        }

        // Prickly chestnut burrs
        for (const b of burrs) {
          const bx = b.x - dist;
          if (bx < -40 || bx > W + 40) continue;
          const by = b.y + Math.sin(t * 3 + b.ph) * 14;
          dot(c, bx, by, b.r, '#5e3422');
          for (let i = 0; i < 10; i++) {
            const ang = i * 0.628 + t;
            line(c, [[bx + Math.cos(ang) * 12, by + Math.sin(ang) * 12], [bx + Math.cos(ang) * 21, by + Math.sin(ang) * 21]], '#3a1d10', 2.6);
          }
          eyes(c, bx - 2, by - 1, 4, 2.4, -1, 0, t);
        }

        // Wind ribbon trail behind leaf
        if (trail.length > 2) {
          c.strokeStyle = isDive ? '#ffe27a99' : '#ffffff66';
          c.lineWidth = isDive ? 5 : 3;
          c.lineCap = 'round';
          c.beginPath();
          trail.forEach((p, i) => {
            const sx = p.x - dist;
            if (i === 0) c.moveTo(sx, p.y); else c.lineTo(sx, p.y);
          });
          c.stroke();
        }

        // Autumn Maple Leaf & tiny surfer mouse
        if (safe <= 0 || Math.sin(t * 26) > -0.3) {
          c.save();
          c.translate(PX, y);
          c.rotate(clamp(vy / 520, -0.58, 0.65));
          // Leaf body
          c.fillStyle = '#e84a27';
          c.beginPath();
          c.moveTo(-28, 4);
          c.quadraticCurveTo(0, -14, 30, 2);
          c.quadraticCurveTo(2, 18, -28, 4);
          c.fill();
          line(c, [[-34, 6], [24, 2]], '#ffd26a', 2.5);
          // Tiny adventurous mouse riding the leaf
          oval(c, -2, -8, 10, 8, '#d4c0ac');
          dot(c, -9, -15, 4.5, '#d4c0ac');
          dot(c, -1, -16, 4.5, '#d4c0ac');
          dot(c, -9, -15, 2.2, '#ffb0c8');
          // Fluttering scarf
          line(c, [[-8, -8], [-22, -10 + Math.sin(t * 20) * 4]], '#5fc8ff', 4);
          dot(c, 4, -10, 2, '#1d2350');
          c.restore();
        }

        // Speed & dive indicator bar at bottom
        box(c, 16, H - 24, 128, 10, 5, '#00000044');
        box(c, 18, H - 22, 124 * clamp((spd - 140) / 230, 0.06, 1), 6, 3, isDive ? '#ffe24a' : '#8ff0ff');
        words(c, isDive ? 'DIVING!' : 'GLIDING', 80, H - 36, 12, '#fff');
      },
    };
  },
};

export const ROOM5 = [acorn, firefly, vine, nest, woodpecker, glider];
