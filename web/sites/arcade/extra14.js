// Room 14 — Submarine Bay: bubble periscopes, kelp slaloms, pearl diving, crab stacks, whale spouts, and deep-sea sonar pings.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// Shared Submarine Bay underwater shafts, drifting micro-bubbles & distant reef backdrop
function bayBackdrop(c, W, H, t, topCol = '#0d4e78', midCol = '#0a3357', botCol = '#061c36', scroll = 0) {
  sky(c, W, H, topCol, midCol, botCol);
  c.save();
  // Shimmering ocean sunbeams from the surface
  c.fillStyle = 'rgba(130, 236, 255, 0.07)';
  for (let i = 0; i < 4; i++) {
    const sx = 45 + i * 130 + Math.sin(t * 0.45 + i * 1.4) * 18;
    c.beginPath();
    c.moveTo(sx, 0);
    c.lineTo(sx + 54, 0);
    c.lineTo(sx - 42, H);
    c.lineTo(sx - 96, H);
    c.closePath();
    c.fill();
  }
  // Ambient rising underwater bubbles
  c.strokeStyle = 'rgba(180, 245, 255, 0.22)';
  c.lineWidth = 1.5;
  for (let i = 0; i < 14; i++) {
    const bx = ((i * 73 + 29) % W) + Math.sin(t * 1.1 + i) * 10;
    const by = H - (((t * (18 + (i % 4) * 7) + scroll * 0.3 + i * 67) % (H + 40)) - 20);
    const br = 3 + (i % 4) * 1.6;
    c.beginPath();
    c.arc(bx, by, br, 0, Math.PI * 2);
    c.stroke();
  }
  c.restore();
}

// ---------- 1. Bubble Periscope (torpedo-bubbles)
export const torpedoBubbles = {
  id: 'torpedo-bubbles', look: .55,
  name: 'Bubble Periscope',
  colour: '#5ce6ff',
  back: '#0a3357',
  blurb: 'Pop glowing jellyfish bubbles & rescue chests',
  tip: 'Aim at trapped treasure chests for big gold bursts, and pop spiky urchins before they bonk the sub!',
  how: 'Aim the brass periscope with your mouse or finger and click/tap to fire bubble torpedoes — or rotate with Left/Right and press Space. Pop glowing jellyfish bubbles for combos, rescue bubble-trapped treasure chests, and fend off purple sea urchins!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#0d3d66"/><circle cx="24" cy="24" r="11" fill="#ff8ad455" stroke="#ff9ee0" stroke-width="2.5"/><circle cx="56" cy="28" r="12" fill="#ffe06644" stroke="#ffe066" stroke-width="2.5"/><rect x="49" y="23" width="14" height="10" rx="2.5" fill="#d98c2b"/><rect x="49" y="26" width="14" height="2.5" fill="#ffe066"/><path d="M40 72V50l10-10" fill="none" stroke="#e6b045" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="51" cy="39" r="5" fill="#7cf0ff"/><circle cx="40" cy="40" r="4" fill="#fff8"/>'),
  make({ W, H, fx, on, over }) {
    const BASE_X = W / 2, BASE_Y = H - 54;
    const JELLY_COLS = ['#ff85c8', '#7cf0ff', '#a8ff8a', '#ffd466', '#c594ff'];

    let aimA = -Math.PI / 2;
    let shots = [], targets = [], n = 0, combo = 0, lives = 4;
    let fireCool = 0, spawnT = 0.25, holding = false, recoil = 0;

    function spawnTarget() {
      const roll = Math.random();
      if (roll < 0.22) {
        // Bubble-trapped sunken treasure chest drifting across
        const fromL = Math.random() < 0.5;
        targets.push({
          kind: 'chest',
          x: fromL ? -26 : W + 26,
          y: rnd(96, 290),
          vx: (fromL ? 1 : -1) * rnd(58, 95),
          vy: rnd(-8, 8),
          r: 24,
          hp: 1,
          col: '#ffd447',
          bob: rnd(0, 6.28),
        });
      } else if (roll < 0.44) {
        // Grumpy purple sea urchin drifting down toward the submarine hull
        const x = rnd(44, W - 44);
        const ang = Math.atan2(BASE_Y - 10 - (-20), BASE_X - x);
        const spd = rnd(48, 78) + Math.min(35, n * 0.02);
        targets.push({
          kind: 'urchin',
          x, y: -22,
          vx: Math.cos(ang) * spd * 0.65,
          vy: Math.sin(ang) * spd,
          r: 20,
          hp: 2,
          col: '#9b5de5',
          bob: rnd(0, 6.28),
        });
      } else {
        // Glowing jellyfish bubble
        const fromL = Math.random() < 0.5;
        targets.push({
          kind: 'jelly',
          x: fromL ? -24 : W + 24,
          y: rnd(78, 360),
          vx: (fromL ? 1 : -1) * rnd(52, 105),
          vy: rnd(-12, 12),
          r: rnd(19, 25),
          hp: 1,
          col: pick(JELLY_COLS),
          bob: rnd(0, 6.28),
        });
      }
    }

    function fire() {
      if (fireCool > 0) return;
      fireCool = 0.2;
      recoil = 1;
      const spd = 560;
      const mx = BASE_X + Math.cos(aimA) * 44;
      const my = BASE_Y + Math.sin(aimA) * 44;
      shots.push({ x: mx, y: my, vx: Math.cos(aimA) * spd, vy: Math.sin(aimA) * spd, r: 9, life: 1.6 });
      sfx('shoot-bubble', { vol: 0.55, rate: rnd(0.95, 1.15) });
      fx.burst(mx, my, { n: 5, colours: ['#aef6ff', '#fff'], speed: 95, gravity: -30, size: 3.5, life: 0.35 });
    }

    function aimToward(x, y) {
      const a = Math.atan2(y - BASE_Y, x - BASE_X);
      aimA = clamp(a, -Math.PI + 0.22, -0.22);
    }

    for (let i = 0; i < 4; i++) {
      spawnTarget();
      targets[i].x = rnd(70, W - 70);
      targets[i].y = rnd(95, 310);
    }
    on.note(hearts(lives));

    return {
      down(x, y) { holding = true; aimToward(x, y); fire(); },
      move(x, y) { aimToward(x, y); },
      hover(x, y) { aimToward(x, y); },
      up() { holding = false; },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') fire(); },
      auto() {
        if (!targets.length) return;
        // Prioritize urgent urchins, then treasure chests, then jellyfish
        const prio = [...targets].sort((a, b) => {
          const sa = a.kind === 'urchin' ? a.y * 2 + 220 : a.kind === 'chest' ? 350 : 100;
          const sb = b.kind === 'urchin' ? b.y * 2 + 220 : b.kind === 'chest' ? 350 : 100;
          return sb - sa;
        })[0];
        const lead = 0.24;
        const tx = prio.x + prio.vx * lead;
        const ty = prio.y + prio.vy * lead;
        const want = clamp(Math.atan2(ty - BASE_Y, tx - BASE_X), -Math.PI + 0.22, -0.22);
        aimA += clamp(want - aimA, -0.14, 0.14);
        if (Math.abs(want - aimA) < 0.14 && fireCool <= 0) fire();
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          fireCool = Math.max(0, fireCool - dt);
          recoil = Math.max(0, recoil - dt * 6);
          if (keys.has('left')) aimA = clamp(aimA - 2.6 * dt, -Math.PI + 0.22, -0.22);
          if (keys.has('right')) aimA = clamp(aimA + 2.6 * dt, -Math.PI + 0.22, -0.22);
          if (holding || keys.has('jump')) fire();

          spawnT -= dt;
          if (spawnT <= 0 && targets.length < 9) {
            spawnT = Math.max(0.55, 1.15 - Math.min(0.45, n * 0.0005));
            spawnTarget();
          }

          for (const s of shots) {
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            s.life -= dt;
            if (s.x < 10 || s.x > W - 10) s.vx = -s.vx;
          }

          for (const tg of targets) {
            tg.bob += dt * 3.2;
            tg.x += tg.vx * dt;
            tg.y += tg.vy * dt + (tg.kind === 'jelly' ? Math.sin(tg.bob) * 24 * dt : 0);
            if (tg.kind === 'urchin' && tg.y > BASE_Y - 22) {
              tg.gone = true;
              lives--;
              combo = 0;
              on.note(hearts(lives));
              sfx('bump', { vol: 0.75 });
              fx.shake(9);
              fx.burst(tg.x, BASE_Y - 16, { n: 18, colours: ['#c77dff', '#ff85a2', '#fff'] });
              shout(fx, W, tg.x, BASE_Y - 46, 'Bonk!', '#ff96b0', 14);
              if (lives <= 0) over(n, 'The periscope hull needs a quick patch!');
            }
          }

          // Shot vs target hits
          for (const s of shots) {
            if (s.gone) continue;
            for (const tg of targets) {
              if (tg.gone) continue;
              if (Math.hypot(s.x - tg.x, s.y - tg.y) < s.r + tg.r) {
                s.gone = true;
                tg.hp--;
                if (tg.hp <= 0) {
                  tg.gone = true;
                  combo = Math.min(8, combo + 1);
                  const base = tg.kind === 'chest' ? 50 : tg.kind === 'urchin' ? 30 : 15;
                  const pts = base + (combo > 1 ? combo * 5 : 0);
                  n += pts;
                  on.score(n, true);
                  if (tg.kind === 'chest') {
                    sfx('coin', { rate: 1.05 + combo * 0.04 });
                    fx.burst(tg.x, tg.y, { n: 24, colours: ['#ffd447', '#fff5b8', '#7cf0ff'], shapes: ['star', 'dot'] });
                    shout(fx, W, tg.x, tg.y - 22, `TREASURE! +${pts}`, '#ffe878', 14);
                  } else if (tg.kind === 'urchin') {
                    sfx('pop', { rate: 0.9 });
                    fx.burst(tg.x, tg.y, { n: 18, colours: ['#c77dff', '#9be6ff', '#fff'] });
                    shout(fx, W, tg.x, tg.y - 18, `Popped! +${pts}`, '#e3b5ff', 13);
                  } else {
                    sfx('bubble', { rate: 1 + combo * 0.06 });
                    fx.burst(tg.x, tg.y, { n: 14, colours: [tg.col, '#fff'], gravity: -40 });
                    shout(fx, W, tg.x, tg.y - 16, combo >= 3 ? `×${combo} +${pts}` : `+${pts}`, tg.col, 12);
                  }
                } else {
                  sfx('tap', { rate: 1.3 });
                  tg.r *= 0.88;
                  fx.burst(s.x, s.y, { n: 6, colours: ['#c77dff', '#fff'], speed: 90 });
                }
                break;
              }
            }
          }

          shots = shots.filter((s) => !s.gone && s.life > 0 && s.y > -20);
          targets = targets.filter((tg) => !tg.gone && tg.x > -60 && tg.x < W + 60 && tg.y < H + 40);
        }

        bayBackdrop(c, W, H, t, '#0e5b8c', '#093860', '#061f3d');

        // Subtle brass periscope reticle arcs
        c.strokeStyle = 'rgba(130, 236, 255, 0.12)';
        c.lineWidth = 2;
        c.beginPath(); c.arc(BASE_X, BASE_Y, 175, Math.PI, Math.PI * 2); c.stroke();
        c.beginPath(); c.arc(BASE_X, BASE_Y, 315, Math.PI, Math.PI * 2); c.stroke();

        // Targets: jellyfish bubbles, treasure chests, sea urchins
        for (const tg of targets) {
          c.save();
          c.translate(tg.x, tg.y);
          if (tg.kind === 'jelly') {
            // Luminous jellyfish inside translucent bubble
            dot(c, 0, 0, tg.r + 5, tg.col + '33');
            // Cute wavy tentacles
            c.strokeStyle = tg.col; c.lineWidth = 2.5; c.lineCap = 'round';
            for (let k = -1; k <= 1; k++) {
              c.beginPath();
              c.moveTo(k * 6, 4);
              c.quadraticCurveTo(k * 8 + Math.sin(tg.bob + k) * 4, 12, k * 5, 19);
              c.stroke();
            }
            // Bell dome
            c.fillStyle = tg.col;
            c.beginPath(); c.arc(0, 2, tg.r * 0.62, Math.PI, 0); c.closePath(); c.fill();
            eyes(c, 0, -2, 4, 2.4, 0, 0, t);
            // Outer shimmering bubble
            c.strokeStyle = '#d8fbffaa'; c.lineWidth = 2.5;
            c.beginPath(); c.arc(0, 0, tg.r, 0, Math.PI * 2); c.stroke();
            dot(c, -tg.r * 0.35, -tg.r * 0.35, 4, '#ffffffaa');
          } else if (tg.kind === 'chest') {
            // Golden sunken treasure chest inside rescue bubble
            dot(c, 0, 0, tg.r + 7, '#ffe06633');
            box(c, -14, -9, 28, 19, 4, '#b8681f');
            box(c, -14, -10, 28, 7, 3, '#d9832b');
            box(c, -14, -3, 28, 3, 1, '#ffe066');
            box(c, -3, -5, 6, 7, 2, '#ffe066');
            c.strokeStyle = '#fff5b8cc'; c.lineWidth = 3;
            c.beginPath(); c.arc(0, 0, tg.r, 0, Math.PI * 2); c.stroke();
            dot(c, -8, -9, 4.5, '#fff');
          } else {
            // Spiky purple sea urchin
            c.strokeStyle = '#c77dff'; c.lineWidth = 3; c.lineCap = 'round';
            for (let k = 0; k < 10; k++) {
              const a = (k / 10) * Math.PI * 2 + tg.bob * 0.35;
              c.beginPath();
              c.moveTo(Math.cos(a) * (tg.r * 0.5), Math.sin(a) * (tg.r * 0.5));
              c.lineTo(Math.cos(a) * (tg.r + 6), Math.sin(a) * (tg.r + 6));
              c.stroke();
            }
            dot(c, 0, 0, tg.r * 0.72, tg.hp === 1 ? '#ff70a6' : '#7b2cbf');
            eyes(c, 0, -1, 4.5, 3, 0, 0.3, t);
          }
          c.restore();
        }

        // Bubble torpedoes
        for (const s of shots) {
          dot(c, s.x, s.y, s.r + 3, '#7cf0ff44');
          dot(c, s.x, s.y, s.r, '#aef6ff');
          c.strokeStyle = '#fff'; c.lineWidth = 2;
          c.beginPath(); c.arc(s.x, s.y, s.r, 0, Math.PI * 2); c.stroke();
          dot(c, s.x - 3, s.y - 3, 3, '#fff');
        }

        // Aiming dashed bubble sightline
        c.strokeStyle = 'rgba(180, 248, 255, 0.38)';
        c.lineWidth = 2.5;
        c.setLineDash([7, 9]);
        c.beginPath();
        c.moveTo(BASE_X + Math.cos(aimA) * 44, BASE_Y + Math.sin(aimA) * 44);
        c.lineTo(BASE_X + Math.cos(aimA) * 195, BASE_Y + Math.sin(aimA) * 195);
        c.stroke();
        c.setLineDash([]);

        // Brass submarine dome & rotating periscope launcher
        oval(c, BASE_X, H - 10, 118, 42, '#d49a2a');
        oval(c, BASE_X, H - 14, 102, 30, '#f2c14e');
        for (let i = -2; i <= 2; i++) dot(c, BASE_X + i * 32, H - 16, 4, '#9c6814');

        c.save();
        c.translate(BASE_X, BASE_Y);
        c.rotate(aimA + Math.PI / 2);
        const kick = recoil * 8;
        box(c, -11, -46 + kick, 22, 46, 8, '#c78c24');
        box(c, -8, -44 + kick, 16, 40, 6, '#f2c14e');
        // Glowing glass lens
        oval(c, 0, -44 + kick, 11, 6, '#7cf0ff');
        oval(c, -3, -45 + kick, 4, 2.5, '#fff');
        c.restore();
        dot(c, BASE_X, BASE_Y, 18, '#b87c1e');
        dot(c, BASE_X, BASE_Y, 13, '#ffe078');

        words(c, combo > 1 ? `BUBBLE STREAK ×${combo}` : 'AIM & POP JELLIES + CHESTS!', W / 2, 26, 13, '#ccf7ff');
      },
    };
  },
};

// ---------- 2. Kelp Slalom (kelp-slalom)
export const kelpSlalom = {
  id: 'kelp-slalom', look: .55,
  name: 'Kelp Slalom',
  colour: '#ffd43b',
  back: '#0b4752',
  blurb: 'Weave a yellow mini-sub through swaying kelp',
  tip: 'Ride sparkling turquoise current ribbons for speed boosts and snag golden pearls inside the kelp gates!',
  how: 'Steer your sleek yellow mini-sub with Left/Right (or slide your mouse/finger) between swaying emerald kelp pillars. Press Space or click for a bubbly hydro-boost, collect glowing pearls, and keep your slalom streak going!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#0d4f5c"/><path d="M12 80Q18 52 10 26Q6 14 14 4" fill="none" stroke="#39b87a" stroke-width="10" stroke-linecap="round"/><path d="M68 80Q62 52 70 26Q74 14 66 4" fill="none" stroke="#39b87a" stroke-width="10" stroke-linecap="round"/><ellipse cx="40" cy="46" rx="14" ry="18" fill="#ffd43b" stroke="#b87b14" stroke-width="2.5"/><circle cx="40" cy="40" r="6" fill="#7cf0ff"/><circle cx="38" cy="38" r="2" fill="#fff"/><rect x="35" y="64" width="10" height="5" rx="2" fill="#ff785a"/>'),
  make({ W, H, fx, on, over }) {
    const SUB_Y = H - 148;
    let sub = { x: W / 2, vx: 0, tilt: 0, boost: 0, boostCool: 0, inv: 0, prop: 0 };
    let gates = [], pearls = [], currents = [], bubbles = [];
    let aimX = null, n = 0, streak = 0, lives = 4, dist = 0, nextGateY = 180, lastGapX = W / 2;

    function spawnGate(y) {
      const gapW = clamp(154 - dist * 0.008, 108, 154);
      const minX = gapW / 2 + 34, maxX = W - gapW / 2 - 34;
      const gapX = clamp(lastGapX + rnd(-135, 135), minX, maxX);
      lastGapX = gapX;
      gates.push({
        y,
        baseGapX: gapX,
        gapX,
        gapW,
        phase: rnd(0, 6.28),
        sway: rnd(14, 26),
        passed: false,
      });
      if (Math.random() < 0.75) {
        pearls.push({
          x: clamp(gapX + rnd(-28, 28), 44, W - 44),
          y: y - 55,
          gold: Math.random() < 0.25,
          got: false,
          bob: rnd(0, 6.28),
        });
      }
      if (Math.random() < 0.4) {
        currents.push({ x: gapX, y: y - 92, w: 42, h: 78, hit: false });
      }
    }

    function hydroBoost() {
      if (sub.boostCool > 0) return;
      sub.boost = 0.55;
      sub.boostCool = 1.4;
      sfx('bubbles', { vol: 0.6, rate: 1.2 });
      fx.burst(sub.x, SUB_Y + 26, { n: 14, colours: ['#aef6ff', '#fff', '#ffd43b'], speed: 150, gravity: 40, size: 4 });
    }

    for (let i = 0; i < 4; i++) {
      spawnGate(240 - i * 195);
    }
    nextGateY = 240 - 4 * 195;
    on.note(hearts(lives));

    return {
      down(x) { aimX = clamp(x, 34, W - 34); hydroBoost(); },
      move(x) { aimX = clamp(x, 34, W - 34); },
      hover(x) { aimX = clamp(x, 34, W - 34); },
      up() { aimX = null; },
      press(k) {
        if (k === 'left' || k === 'right') aimX = null;
        if (k === 'jump' || k === 'up' || k === 'go') hydroBoost();
      },
      auto() {
        const ahead = gates.filter((g) => !g.passed && g.y < SUB_Y + 18).sort((a, b) => b.y - a.y)[0];
        if (ahead) {
          aimX = ahead.gapX;
        } else {
          aimX = W / 2;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          sub.prop += dt * (sub.boost > 0 ? 34 : 18);
          sub.boost = Math.max(0, sub.boost - dt);
          sub.boostCool = Math.max(0, sub.boostCool - dt);
          sub.inv = Math.max(0, sub.inv - dt);

          const baseSpeed = 165 + Math.min(130, dist * 0.015) + (sub.boost > 0 ? 115 : 0);
          dist += baseSpeed * dt;

          // Horizontal steering
          let dir = 0;
          if (keys.has('left')) { aimX = null; dir -= 1; }
          if (keys.has('right')) { aimX = null; dir += 1; }
          if (dir !== 0) {
            sub.vx += (dir * 340 - sub.vx) * Math.min(1, dt * 10);
          } else if (aimX !== null) {
            const want = clamp((aimX - sub.x) * 7.5, -350, 350);
            sub.vx += (want - sub.vx) * Math.min(1, dt * 12);
          } else {
            sub.vx *= Math.pow(0.06, dt);
          }
          sub.x = clamp(sub.x + sub.vx * dt, 30, W - 30);
          sub.tilt = clamp(sub.vx * 0.0012, -0.35, 0.35);

          // Propeller bubbles
          if (Math.random() < (sub.boost > 0 ? 0.8 : 0.35)) {
            bubbles.push({ x: sub.x + rnd(-5, 5), y: SUB_Y + 26, r: rnd(2.5, 5.5), vy: baseSpeed * 0.6 + 40, l: 0.7 });
          }
          for (const b of bubbles) { b.y += b.vy * dt; b.l -= dt; }
          bubbles = bubbles.filter((b) => b.l > 0);

          // Scroll & sway kelp gates
          nextGateY += baseSpeed * dt;
          while (nextGateY > -120) {
            spawnGate(nextGateY);
            nextGateY -= rnd(185, 215);
          }

          for (const g of gates) {
            g.y += baseSpeed * dt;
            g.gapX = clamp(g.baseGapX + Math.sin(t * 1.9 + g.phase) * g.sway, g.gapW / 2 + 26, W - g.gapW / 2 - 26);

            // Check gate collision with swaying kelp walls
            if (Math.abs(g.y - SUB_Y) < 26) {
              const leftWall = g.gapX - g.gapW / 2;
              const rightWall = g.gapX + g.gapW / 2;
              if (sub.x - 16 < leftWall || sub.x + 16 > rightWall) {
                if (sub.inv <= 0) {
                  lives--;
                  streak = 0;
                  sub.inv = 1.35;
                  sub.vx = (sub.x < g.gapX ? 1 : -1) * 240;
                  on.note(hearts(lives));
                  sfx('squish', { vol: 0.7 });
                  fx.shake(7);
                  fx.burst(sub.x, SUB_Y, { n: 16, colours: ['#39b87a', '#7cf0ff', '#ffd43b'] });
                  shout(fx, W, sub.x, SUB_Y - 28, 'Kelp Tangled!', '#98f5b8', 13);
                  if (lives <= 0) over(n, 'Time to untangle the mini-sub propeller!');
                }
              }
            }

            if (!g.passed && g.y > SUB_Y + 24) {
              g.passed = true;
              streak = Math.min(10, streak + 1);
              const pts = 15 + streak * 3 + (sub.boost > 0 ? 10 : 0);
              n += pts;
              on.score(n, true);
              sfx('bubble', { vol: 0.45, rate: 0.95 + streak * 0.05 });
              if (streak % 5 === 0) {
                sfx('level-up', { vol: 0.55 });
                shout(fx, W, sub.x, SUB_Y - 38, `SLALOM ×${streak}!`, '#ffe066', 14);
              }
            }
          }

          // Current boost ribbons
          for (const cu of currents) {
            cu.y += baseSpeed * dt;
            if (!cu.hit && Math.abs(sub.x - cu.x) < cu.w * 0.65 && Math.abs(SUB_Y - cu.y) < cu.h * 0.5) {
              cu.hit = true;
              sub.boost = Math.max(sub.boost, 0.7);
              n += 20;
              on.score(n, true);
              sfx('whoosh', { vol: 0.55, rate: 1.25 });
              fx.burst(sub.x, SUB_Y, { n: 12, colours: ['#7cf0ff', '#fff'], speed: 140 });
              shout(fx, W, cu.x, cu.y - 16, 'Current Boost! +20', '#9ef7ff', 12);
            }
          }

          // Pearls
          for (const p of pearls) {
            p.y += baseSpeed * dt;
            p.bob += dt * 4;
            if (!p.got && Math.hypot(sub.x - p.x, SUB_Y - p.y) < 28) {
              p.got = true;
              const pts = p.gold ? 45 : 20;
              n += pts;
              on.score(n, true);
              sfx(p.gold ? 'sparkle' : 'coin', { rate: 1.1 });
              fx.burst(p.x, p.y, { n: p.gold ? 18 : 11, colours: [p.gold ? '#ffe066' : '#fff5f8', '#7cf0ff'], shapes: ['star', 'dot'] });
              shout(fx, W, p.x, p.y - 16, p.gold ? `Gold Pearl +${pts}` : `+${pts}`, '#fff3b0', 12);
            }
          }

          gates = gates.filter((g) => g.y < H + 80);
          pearls = pearls.filter((p) => !p.got && p.y < H + 40);
          currents = currents.filter((cu) => cu.y < H + 90);
        }

        bayBackdrop(c, W, H, t, '#0c5c6b', '#083f52', '#052336', dist);

        // Sparkling ocean current ribbons
        for (const cu of currents) {
          c.save();
          c.strokeStyle = cu.hit ? '#ffffff33' : '#7cf0ff88';
          c.lineWidth = 4;
          for (let k = -1; k <= 1; k++) {
            c.beginPath();
            for (let dy = -34; dy <= 34; dy += 12) {
              const px = cu.x + k * 12 + Math.sin(t * 7 + dy * 0.1 + k) * 5;
              const py = cu.y + dy;
              if (dy === -34) c.moveTo(px, py); else c.lineTo(px, py);
            }
            c.stroke();
          }
          c.restore();
        }

        // Swaying emerald kelp pillar gates
        for (const g of gates) {
          const leftEnd = g.gapX - g.gapW / 2;
          const rightStart = g.gapX + g.gapW / 2;
          // Left kelp cluster
          box(c, -10, g.y - 18, Math.max(10, leftEnd + 10), 36, 16, '#1f8a5b');
          box(c, -10, g.y - 12, Math.max(6, leftEnd + 4), 24, 12, '#34b878');
          // Right kelp cluster
          box(c, rightStart, g.y - 18, Math.max(10, W - rightStart + 10), 36, 16, '#1f8a5b');
          box(c, rightStart + 6, g.y - 12, Math.max(6, W - rightStart + 4), 24, 12, '#34b878');
          // Leafy kelp fronds at tips
          for (const tipX of [leftEnd, rightStart]) {
            const dir = tipX === leftEnd ? -1 : 1;
            oval(c, tipX + dir * 4, g.y - 14, 14, 7, '#5be097', Math.sin(t * 4 + g.phase) * 0.35);
            oval(c, tipX + dir * 4, g.y + 14, 14, 7, '#5be097', -Math.sin(t * 4 + g.phase) * 0.35);
            dot(c, tipX, g.y, 7, g.passed ? '#ffe066' : '#7cf0ff');
          }
        }

        // Floating pearls
        for (const p of pearls) {
          if (p.got) continue;
          const py = p.y + Math.sin(p.bob) * 4;
          dot(c, p.x, py, 16, p.gold ? '#ffe06644' : '#ffffff33');
          dot(c, p.x, py, 10, p.gold ? '#ffd43b' : '#ffeef6');
          dot(c, p.x - 3, py - 3, 3.5, '#fff');
        }

        // Wake bubbles
        for (const b of bubbles) {
          c.strokeStyle = `rgba(195,248,255,${(b.l * 1.1).toFixed(2)})`;
          c.lineWidth = 1.8;
          c.beginPath(); c.arc(b.x, b.y, b.r, 0, Math.PI * 2); c.stroke();
        }

        // Sleek yellow mini-sub
        if (sub.inv <= 0 || Math.sin(t * 26) > 0) {
          c.save();
          c.translate(sub.x, SUB_Y);
          c.rotate(sub.tilt);
          // Hydro-boost aura
          if (sub.boost > 0) {
            oval(c, 0, 26, 12, 16 + Math.sin(t * 35) * 4, '#7cf0ff88');
          }
          // Twin dive fins
          oval(c, -18, 4, 8, 5, '#e89b1e', -0.4);
          oval(c, 18, 4, 8, 5, '#e89b1e', 0.4);
          // Spinning rear propeller
          const pw = 4 + Math.abs(Math.sin(sub.prop)) * 10;
          box(c, -pw, 22, pw * 2, 5, 2.5, '#ff785a');
          // Yellow submarine hull
          oval(c, 0, 0, 17, 25, '#ffd43b');
          oval(c, -4, -5, 6, 14, '#fff29e88');
          // Glass cockpit dome
          dot(c, 0, -6, 9, '#2b6b8f');
          dot(c, 0, -6, 7, '#7cf0ff');
          dot(c, -2.5, -8.5, 2.5, '#fff');
          // Little red conning stripe
          box(c, -13, 8, 26, 4, 2, '#ff6b57');
          c.restore();
        }

        words(c, streak > 1 ? `KELP STREAK ×${streak}` : 'WEAVE BETWEEN THE KELP!', W / 2, 26, 13, '#d6fbff');
      },
    };
  },
};

// ---------- 3. Pearl Diver (pearl-diver)
export const pearlDiver = {
  id: 'pearl-diver', look: .55,
  name: 'Pearl Diver',
  colour: '#ff9ee0',
  back: '#0c3b66',
  blurb: 'Scoop pearls from giant clams before they snap',
  tip: 'Watch for clams wiggling before they snap shut — and swim back to the sunlit surface to breathe and bank your haul!',
  how: 'Swim with arrow keys (or move your mouse/finger) down to the sandy seabed. Scoop shimmering pearls out of open giant clams before they snap, grab rising air bubbles, and return to the wavy surface to refill oxygen and cash in big haul bonuses!',
  pad: [['left', 'right'], ['up', 'down']],
  art: svg('<rect width="80" height="80" rx="14" fill="#124e80"/><path d="M0 16q20-6 40 0t40 0V0H0z" fill="#7cf0ff88"/><path d="M16 64c4-18 44-18 48 0z" fill="#c77dff"/><path d="M16 64c6 8 42 8 48 0z" fill="#9b4dca"/><circle cx="40" cy="57" r="7" fill="#fff5fa"/><circle cx="38" cy="55" r="2.2" fill="#fff"/><circle cx="40" cy="30" r="11" fill="#f2b84b"/><circle cx="40" cy="30" r="7" fill="#9bf2ff"/><rect x="35" y="40" width="10" height="9" rx="4" fill="#ff785a"/>'),
  make({ W, H, fx, on, over }) {
    const SURF_Y = 74;
    const BED_Y = H - 64;
    const CLAM_COLS = ['#c77dff', '#ff7eb6', '#56cfe1', '#ff9f54'];

    let diver = { x: W / 2, y: SURF_Y + 26, vx: 0, vy: 0, facing: 1, o2: 100, bag: 0, inv: 0, kick: 0 };
    let clams = Array.from({ length: 4 }, (_, i) => ({
      x: 78 + i * 108,
      y: BED_Y,
      col: CLAM_COLS[i],
      state: i % 2 === 0 ? 'open' : 'closed',
      timer: i % 2 === 0 ? rnd(2.2, 4.2) : rnd(0.8, 2.2),
      openAmt: i % 2 === 0 ? 1 : 0,
      hasPearl: true,
      pink: i === 2,
      wiggle: 0,
    }));
    let airBubbles = [], ptr = null, n = 0, lives = 4, airT = 0.7, dashCool = 0;

    function swimKick() {
      if (dashCool > 0) return;
      dashCool = 0.45;
      diver.kick = 0.35;
      sfx('bubble', { vol: 0.45, rate: 1.25 });
      fx.burst(diver.x, diver.y, { n: 6, colours: ['#aef6ff', '#fff'], speed: 80, gravity: -60, size: 3.5 });
    }

    on.note(hearts(lives));

    return {
      down(x, y) { ptr = [clamp(x, 24, W - 24), clamp(y, SURF_Y - 10, BED_Y - 8)]; swimKick(); },
      move(x, y) { ptr = [clamp(x, 24, W - 24), clamp(y, SURF_Y - 10, BED_Y - 8)]; },
      hover(x, y) { ptr = [clamp(x, 24, W - 24), clamp(y, SURF_Y - 10, BED_Y - 8)]; },
      up() { ptr = null; },
      press(k) {
        if (k === 'left' || k === 'right' || k === 'up' || k === 'down') ptr = null;
        if (k === 'jump' || k === 'go') swimKick();
      },
      auto() {
        // Surface when oxygen gets low or carrying 3+ pearls
        if (diver.o2 < 42 || diver.bag >= 3) {
          ptr = [diver.x, SURF_Y - 4];
          return;
        }
        const safeOpen = clams
          .filter((cl) => cl.state === 'open' && cl.hasPearl && cl.timer > 0.75)
          .sort((a, b) => Math.hypot(a.x - diver.x, a.y - diver.y) - Math.hypot(b.x - diver.x, b.y - diver.y))[0];
        if (safeOpen) {
          ptr = [safeOpen.x, safeOpen.y - 18];
        } else {
          // Hover safely mid-water or grab an air bubble
          const ab = airBubbles[0];
          ptr = ab ? [ab.x, ab.y] : [W / 2, H * 0.45];
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          diver.inv = Math.max(0, diver.inv - dt);
          diver.kick = Math.max(0, diver.kick - dt);
          dashCool = Math.max(0, dashCool - dt);

          // Diver 2D swimming movement
          let dx = 0, dy = 0;
          if (keys.has('left')) { ptr = null; dx -= 1; }
          if (keys.has('right')) { ptr = null; dx += 1; }
          if (keys.has('up')) { ptr = null; dy -= 1; }
          if (keys.has('down')) { ptr = null; dy += 1; }

          const maxSpd = diver.kick > 0 ? 310 : 225;
          if (dx !== 0 || dy !== 0) {
            const m = Math.hypot(dx, dy) || 1;
            diver.vx += ((dx / m) * maxSpd - diver.vx) * Math.min(1, dt * 8);
            diver.vy += ((dy / m) * maxSpd - diver.vy) * Math.min(1, dt * 8);
          } else if (ptr) {
            const px = ptr[0] - diver.x, py = ptr[1] - diver.y;
            const d = Math.hypot(px, py);
            if (d > 6) {
              const spd = Math.min(maxSpd, d * 5.2);
              diver.vx += ((px / d) * spd - diver.vx) * Math.min(1, dt * 9);
              diver.vy += ((py / d) * spd - diver.vy) * Math.min(1, dt * 9);
            } else {
              diver.vx *= Math.pow(0.08, dt);
              diver.vy *= Math.pow(0.08, dt);
            }
          } else {
            diver.vx *= Math.pow(0.15, dt);
            diver.vy *= Math.pow(0.15, dt);
            // Gentle natural buoyancy
            diver.vy -= 18 * dt;
          }

          if (Math.abs(diver.vx) > 15) diver.facing = Math.sign(diver.vx);
          const wasUnder = diver.y > SURF_Y + 12;
          diver.x = clamp(diver.x + diver.vx * dt, 26, W - 26);
          diver.y = clamp(diver.y + diver.vy * dt, SURF_Y - 6, BED_Y - 12);

          // Oxygen management & surfacing haul bonus
          if (diver.y <= SURF_Y + 14) {
            diver.o2 = Math.min(100, diver.o2 + 95 * dt);
            if (wasUnder) {
              sfx('splash', { vol: 0.55 });
              if (diver.bag > 0) {
                const bonus = diver.bag * 25 + (diver.bag >= 3 ? 40 : 0);
                n += bonus;
                on.score(n, true);
                sfx('good', { vol: 0.7 });
                fx.burst(diver.x, SURF_Y, { n: 22, colours: ['#fff0f8', '#ffe066', '#7cf0ff'], shapes: ['star', 'dot'] });
                shout(fx, W, diver.x, SURF_Y + 26, `Haul ×${diver.bag}! +${bonus}`, '#ffe878', 14);
                diver.bag = 0;
              }
            }
          } else {
            diver.o2 -= 9.5 * dt;
            if (diver.o2 <= 0) {
              lives--;
              diver.o2 = 100;
              diver.bag = 0;
              diver.y = SURF_Y + 10;
              diver.vy = 0;
              diver.inv = 1.5;
              on.note(hearts(lives));
              sfx('splash', { vol: 0.7 });
              fx.shake(7);
              shout(fx, W, diver.x, SURF_Y + 34, 'Out of Air!', '#9ef7ff', 14);
              if (lives <= 0) over(n, 'Time to warm up on the dive boat!');
            }
          }

          // Rising air bubbles
          airT -= dt;
          if (airT <= 0 && airBubbles.length < 5) {
            airT = rnd(1.4, 2.3);
            airBubbles.push({ x: rnd(48, W - 48), y: BED_Y - 14, r: rnd(10, 14), vy: rnd(56, 84), wob: rnd(0, 6.28) });
          }
          for (const ab of airBubbles) {
            ab.y -= ab.vy * dt;
            ab.wob += dt * 3;
            ab.x += Math.sin(ab.wob) * 18 * dt;
            if (Math.hypot(diver.x - ab.x, diver.y - ab.y) < ab.r + 18) {
              ab.got = true;
              diver.o2 = Math.min(100, diver.o2 + 28);
              n += 5;
              on.score(n);
              sfx('bubble', { rate: 1.3 });
              fx.burst(ab.x, ab.y, { n: 8, colours: ['#aef6ff', '#fff'], gravity: -50, size: 3.5 });
              shout(fx, W, ab.x, ab.y - 14, '+Air!', '#aef6ff', 11);
            }
          }
          airBubbles = airBubbles.filter((ab) => !ab.got && ab.y > SURF_Y);

          // Giant clams cycle: closed -> open -> warn -> snap
          for (const cl of clams) {
            cl.timer -= dt;
            if (cl.state === 'closed') {
              cl.openAmt += (0 - cl.openAmt) * Math.min(1, dt * 10);
              if (cl.timer <= 0) {
                cl.state = 'open';
                cl.timer = rnd(3.0, 4.8);
                cl.hasPearl = true;
                cl.pink = Math.random() < 0.25;
              }
            } else if (cl.state === 'open') {
              cl.openAmt += (1 - cl.openAmt) * Math.min(1, dt * 7);
              if (cl.timer <= 0) {
                cl.state = 'warn';
                cl.timer = 0.85;
              }
            } else if (cl.state === 'warn') {
              cl.wiggle += dt * 32;
              cl.openAmt = 0.85 + Math.sin(cl.wiggle) * 0.12;
              if (cl.timer <= 0) {
                cl.state = 'closed';
                cl.timer = rnd(1.5, 2.7);
                sfx('tap', { vol: 0.45, rate: 0.75 });
                // Snap pinch check if diver is sitting right inside the clam!
                if (diver.inv <= 0 && Math.hypot(diver.x - cl.x, diver.y - (cl.y - 16)) < 36) {
                  lives--;
                  diver.inv = 1.5;
                  diver.vy = -290;
                  on.note(hearts(lives));
                  sfx('bump', { vol: 0.8 });
                  fx.shake(8);
                  fx.burst(cl.x, cl.y - 18, { n: 16, colours: [cl.col, '#fff'] });
                  shout(fx, W, cl.x, cl.y - 46, 'Snap!', '#ff96b0', 14);
                  if (lives <= 0) over(n, 'Watch out for those snappy giant clams!');
                }
              }
            }

            // Scoop pearl while clam is open or warning
            if ((cl.state === 'open' || cl.state === 'warn') && cl.hasPearl && Math.hypot(diver.x - cl.x, diver.y - (cl.y - 18)) < 34) {
              cl.hasPearl = false;
              diver.bag++;
              const pts = cl.pink ? 60 : 30;
              n += pts;
              on.score(n, true);
              sfx(cl.pink ? 'sparkle' : 'coin', { rate: 1 + diver.bag * 0.08 });
              fx.burst(cl.x, cl.y - 18, { n: 18, colours: [cl.pink ? '#ff9ee0' : '#fff5fa', '#ffe066', '#7cf0ff'], shapes: ['star', 'dot'] });
              shout(fx, W, cl.x, cl.y - 40, cl.pink ? `Pink Pearl +${pts}` : `Pearl +${pts}`, '#fff0fa', 13);
            }
          }
        }

        // Sunlit sky strip above waves + underwater bay
        bayBackdrop(c, W, H, t, '#1888b8', '#0c4f80', '#07274d');
        sky(c, W, SURF_Y, '#8ee8ff', '#ccf7ff');
        // Shimmering wave crest
        c.fillStyle = '#249ad1';
        c.beginPath();
        c.moveTo(0, SURF_Y + 8);
        for (let x = 0; x <= W; x += 24) {
          c.lineTo(x, SURF_Y + Math.sin(x * 0.03 + t * 3.2) * 5);
        }
        c.lineTo(W, SURF_Y + 28);
        c.lineTo(0, SURF_Y + 28);
        c.closePath();
        c.fill();

        // Warm sandy ocean floor
        c.fillStyle = '#e6c47e';
        c.beginPath();
        c.moveTo(0, BED_Y + 14);
        for (let x = 0; x <= W; x += 32) {
          c.lineTo(x, BED_Y + 10 + Math.sin(x * 0.025) * 6);
        }
        c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
        box(c, 0, BED_Y + 28, W, H - BED_Y, 0, '#d4ad63');

        // Giant seabed clams
        for (const cl of clams) {
          c.save();
          const shake = cl.state === 'warn' ? Math.sin(cl.wiggle) * 3 : 0;
          c.translate(cl.x + shake, cl.y);
          // Bottom shell
          oval(c, 0, 10, 34, 14, cl.col);
          oval(c, 0, 8, 28, 9, '#3d1d4d88');
          // Shimmering pearl inside
          if (cl.hasPearl && cl.openAmt > 0.2) {
            const glow = cl.pink ? '#ff85d4' : '#ffffff';
            dot(c, 0, 2, 13 * cl.openAmt, glow + '55');
            dot(c, 0, 2, 8.5 * cl.openAmt, cl.pink ? '#ffb3e6' : '#fff7fc');
            dot(c, -2.5, -0.5, 2.8 * cl.openAmt, '#fff');
          }
          // Upper hinged shell lifting open
          c.save();
          c.translate(0, 6);
          c.scale(1, 1 - cl.openAmt * 0.15);
          c.rotate(-cl.openAmt * 0.55);
          c.fillStyle = cl.state === 'warn' ? '#ff6f7d' : cl.col;
          c.beginPath();
          c.ellipse(0, -10 * cl.openAmt - 4, 34, 15, 0, Math.PI, 0);
          c.closePath();
          c.fill();
          // Scallop ridges
          c.strokeStyle = '#ffffff44'; c.lineWidth = 2;
          for (let r = -18; r <= 18; r += 9) {
            c.beginPath(); c.moveTo(r * 0.4, -2); c.lineTo(r, -14 - cl.openAmt * 8); c.stroke();
          }
          c.restore();
          c.restore();
        }

        // Rising air bubbles
        for (const ab of airBubbles) {
          dot(c, ab.x, ab.y, ab.r, '#aef6ff44');
          c.strokeStyle = '#e0fcff'; c.lineWidth = 2.2;
          c.beginPath(); c.arc(ab.x, ab.y, ab.r, 0, Math.PI * 2); c.stroke();
          dot(c, ab.x - ab.r * 0.3, ab.y - ab.r * 0.3, ab.r * 0.28, '#fff');
        }

        // Brass-helmet Pearl Diver
        if (diver.inv <= 0 || Math.sin(t * 26) > 0) {
          c.save();
          c.translate(diver.x, diver.y);
          c.scale(diver.facing, 1);
          c.rotate(clamp(diver.vy * 0.001, -0.35, 0.35));
          // Swimming flippers kicking
          const kf = Math.sin(t * (diver.kick > 0 ? 28 : 11)) * 6;
          oval(c, -22, 6 + kf, 10, 4.5, '#ffd43b', -0.2);
          oval(c, -20, 12 - kf, 10, 4.5, '#ffd43b', 0.2);
          // Cozy coral wetsuit body
          oval(c, -4, 6, 14, 10, '#ff785a');
          // Pearl pouch showing carried pearls
          if (diver.bag > 0) {
            dot(c, -6, 15, 6, '#ffe066');
            words(c, `${diver.bag}`, -6, 15, 9, '#2b1b0a');
          }
          // Brass vintage diving helmet
          dot(c, 8, -4, 14, '#e6aa3e');
          dot(c, 11, -4, 8.5, '#9bf2ff');
          dot(c, 9, -7, 3, '#fff');
          c.restore();
        }

        // Oxygen meter bar at top
        box(c, 22, 16, 162, 16, 8, '#0b2540aa');
        const o2Col = diver.o2 < 30 ? '#ff6b78' : '#7cf0ff';
        box(c, 25, 19, Math.max(0, (diver.o2 / 100) * 156), 10, 5, o2Col);
        words(c, 'AIR', 103, 24, 10, '#07223d');
        words(c, diver.bag > 0 ? `SURFACE TO BANK ×${diver.bag}!` : 'DIVE FOR PEARLS!', W - 122, 24, 12, '#0c3b66');
      },
    };
  },
};

// ---------- 4. Crab Stack (crab-stack)
export const crabStack = {
  id: 'crab-stack', look: .55,
  name: 'Crab Stack',
  colour: '#ff7052',
  back: '#1a5a7a',
  blurb: 'Drop balancing beach crabs onto a swaying pier',
  tip: 'Drop crabs dead-center for a Perfect Claw-Click bonus and a steadier sandcastle tower!',
  how: 'Tap anywhere or press Space/Down to release the swinging beach crab onto the swaying pier stack! Gently nudge Left/Right mid-air to stick the landing. Stack as high as you can without tumbling into the waves!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#3da5d9"/><rect x="0" y="62" width="80" height="18" fill="#1b6b99"/><rect x="20" y="54" width="40" height="12" rx="4" fill="#d99b52"/><ellipse cx="40" cy="44" rx="16" ry="10" fill="#ff6b4a"/><circle cx="34" cy="34" r="3" fill="#fff"/><circle cx="34" cy="34" r="1.5" fill="#1d2350"/><circle cx="46" cy="34" r="3" fill="#fff"/><circle cx="46" cy="34" r="1.5" fill="#1d2350"/><ellipse cx="40" cy="22" rx="14" ry="9" fill="#ff944d"/><circle cx="23" cy="17" r="4" fill="#ff944d"/><circle cx="57" cy="17" r="4" fill="#ff944d"/>'),
  make({ W, H, fx, on, over }) {
    const CRAB_H = 32;
    const CRAB_W = 72;
    const PIER_Y = H - 84;
    const CRAB_COLS = ['#ff6b4a', '#ff8f47', '#ff5c7c', '#ffa63b', '#3ec6b8'];

    let stack = [{ x: W / 2, y: PIER_Y, w: 96, col: '#d49a54', isPier: true, cheer: 0 }];
    let crab = null, cam = 0, n = 0, streak = 0, lives = 4, swingT = 0, swayT = 0, ropeY = 92;

    function spawnCrab() {
      const level = stack.length - 1;
      crab = {
        state: 'swing',
        x: W / 2,
        y: cam + ropeY,
        vx: 0,
        vy: 0,
        w: Math.max(54, CRAB_W - Math.min(14, level * 0.6)),
        col: CRAB_COLS[level % CRAB_COLS.length],
        speed: 1.85 + Math.min(1.6, level * 0.08),
        amp: Math.min(155, 110 + level * 4),
      };
    }

    function dropCrab() {
      if (!crab || crab.state !== 'swing') return;
      crab.state = 'fall';
      crab.vy = 60;
      sfx('whoosh', { vol: 0.45, rate: 1.25 });
    }

    function stackOffset(idx, time) {
      if (idx === 0) return Math.sin(time * 1.2) * 8;
      const heightFactor = Math.min(26, idx * 2.1);
      return Math.sin(time * 1.2) * (8 + heightFactor * 0.85);
    }

    spawnCrab();
    on.note(hearts(lives));

    return {
      down() { dropCrab(); },
      press(k) {
        if (k === 'jump' || k === 'down' || k === 'go') dropCrab();
      },
      auto() {
        if (!crab) return;
        const top = stack.at(-1);
        const topX = top.x + stackOffset(stack.length - 1, swayT);
        if (crab.state === 'swing') {
          if (Math.abs(crab.x - topX) < 10) dropCrab();
        } else if (crab.state === 'fall') {
          crab.x += clamp((topX - crab.x) * 0.14, -4, 4);
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          swingT += dt;
          swayT += dt;

          const top = stack.at(-1);
          const wantCam = Math.min(0, top.y - (H - 185));
          cam += (wantCam - cam) * Math.min(1, dt * 5);

          for (const s of stack) s.cheer = Math.max(0, s.cheer - dt * 2.5);

          if (crab) {
            if (crab.state === 'swing') {
              crab.x = W / 2 + Math.sin(swingT * crab.speed) * crab.amp;
              crab.y = cam + ropeY + Math.abs(Math.cos(swingT * crab.speed)) * 14;
            } else if (crab.state === 'fall') {
              if (keys.has('left')) crab.vx = clamp(crab.vx - 460 * dt, -150, 150);
              else if (keys.has('right')) crab.vx = clamp(crab.vx + 460 * dt, -150, 150);
              else crab.vx *= Math.pow(0.2, dt);

              crab.vy += 980 * dt;
              crab.x = clamp(crab.x + crab.vx * dt, 38, W - 38);
              crab.y += crab.vy * dt;

              const topX = top.x + stackOffset(stack.length - 1, swayT);
              const landY = top.y - CRAB_H;

              if (crab.y >= landY && crab.y <= landY + 26) {
                const dx = crab.x - topX;
                const maxOff = (top.w + crab.w) * 0.44;
                if (Math.abs(dx) <= maxOff) {
                  const perfect = Math.abs(dx) < 12;
                  const placedX = top.x + (perfect ? 0 : dx * 0.72);
                  stack.push({
                    x: placedX,
                    y: landY,
                    w: crab.w,
                    col: crab.col,
                    isPier: false,
                    cheer: 1,
                  });
                  if (perfect) {
                    streak++;
                    const pts = 40 + streak * 10;
                    n += pts;
                    sfx('sparkle', { rate: 1 + Math.min(streak, 6) * 0.06 });
                    fx.burst(topX, landY - cam, { n: 22, colours: ['#ffe066', crab.col, '#fff'], shapes: ['star', 'dot'] });
                    shout(fx, W, topX, landY - cam - 28, `PERFECT! +${pts}`, '#ffe878', 14);
                  } else {
                    streak = 0;
                    n += 20;
                    sfx('piece-place', { rate: 1.05 });
                    fx.burst(crab.x, landY - cam, { n: 10, colours: [crab.col, '#fff'], size: 4 });
                    shout(fx, W, crab.x, landY - cam - 22, 'Balanced! +20', '#fff', 12);
                  }
                  if ((stack.length - 1) % 5 === 0) {
                    n += 50;
                    sfx('level-up');
                    shout(fx, W, W / 2, 145, `${stack.length - 1} CRABS HIGH! +50`, '#98ffd0', 14);
                  }
                  on.score(n, true);
                  spawnCrab();
                }
              }

              // Missed and splashed into the bay!
              if (crab && crab.y > cam + H + 30) {
                lives--;
                streak = 0;
                on.note(hearts(lives));
                sfx('splash', { vol: 0.75 });
                fx.shake(8);
                fx.burst(crab.x, H - 34, { n: 20, colours: ['#7cf0ff', '#fff', crab.col], speed: 190 });
                shout(fx, W, crab.x, H - 70, 'Splash!', '#9ef7ff', 14);
                if (lives <= 0) over(n, `Stacked ${stack.length - 1} balancing beach crab${stack.length - 1 === 1 ? '' : 's'}!`);
                else spawnCrab();
              }
            }
          }
        }

        // Sunny beach-bay sky fading to starry dusk as tower climbs
        const climb = clamp(-cam / 900, 0, 1);
        sky(c, W, H, climb > 0.5 ? '#2c4c8c' : '#5bc8ff', '#a8ecff', '#52b8d8');

        // Soft drifting beach clouds
        for (let i = 0; i < 4; i++) {
          const cx = ((i * 150 + t * 14) % (W + 120)) - 60;
          const cy = 95 + i * 78 - (cam * 0.25) % 240;
          draw(c, 'cloud', cx, cy, 24 + (i % 2) * 8, '#ffffff99');
        }

        // Ocean waves at bottom (scrolls down as stack rises)
        const seaY = H - 56 - cam;
        if (seaY < H + 40) {
          c.fillStyle = '#1b78ab';
          c.fillRect(0, seaY, W, H - seaY + 40);
          c.fillStyle = '#38a6d9';
          c.beginPath();
          c.moveTo(0, seaY);
          for (let x = 0; x <= W; x += 24) c.lineTo(x, seaY + Math.sin(x * 0.04 + t * 3) * 6);
          c.lineTo(W, seaY + 24); c.lineTo(0, seaY + 24); c.closePath(); c.fill();
        }

        // Helper to draw a cheerful beach crab
        const drawCrab = (x, y, w, col, cheer = 0) => {
          const hw = w / 2;
          c.save();
          c.translate(x, y);
          // Little legs
          c.strokeStyle = col; c.lineWidth = 3.5; c.lineCap = 'round';
          for (const s of [-1, 1]) {
            for (let k = 0; k < 2; k++) {
              c.beginPath();
              c.moveTo(s * (hw * 0.55), 4 + k * 4);
              c.lineTo(s * (hw + 7), 12 + k * 4);
              c.stroke();
            }
          }
          // Raised cheerful claws
          const lift = cheer * 8 + Math.sin(t * 5 + x * 0.05) * 2;
          for (const s of [-1, 1]) {
            line(c, [[s * (hw * 0.65), -2], [s * (hw + 4), -12 - lift]], col, 4);
            dot(c, s * (hw + 5), -15 - lift, 7, col);
          }
          // Rounded carapace
          oval(c, 0, 0, hw * 0.86, 15, col);
          oval(c, 0, -4, hw * 0.55, 7, '#ffffff33');
          // Periscope eye stalks
          line(c, [[-10, -11], [-12, -19]], col, 3);
          line(c, [[10, -11], [12, -19]], col, 3);
          dot(c, -12, -20, 4.5, '#fff'); dot(c, -12, -20, 2.2, '#1d2350');
          dot(c, 12, -20, 4.5, '#fff'); dot(c, 12, -20, 2.2, '#1d2350');
          smile(c, 0, 2, 7, '#4a1b12', 2.2);
          c.restore();
        };

        // Draw pier & stacked crabs
        stack.forEach((s, idx) => {
          const sx = s.x + stackOffset(idx, swayT);
          const sy = s.y - cam;
          if (sy > H + 60 || sy < -60) return;
          if (s.isPier) {
            // Wooden sandcastle pier planks & pilings
            box(c, sx - 38, sy + 12, 12, 90, 4, '#8c5a2b');
            box(c, sx + 26, sy + 12, 12, 90, 4, '#8c5a2b');
            box(c, sx - s.w / 2, sy - 6, s.w, 22, 7, '#d99b52');
            box(c, sx - s.w / 2 + 4, sy - 4, s.w - 8, 7, 3, '#f2bf7c');
          } else {
            drawCrab(sx, sy, s.w, s.col, s.cheer);
          }
        });

        // Swinging crane rope & active crab
        if (crab) {
          const cy = crab.y - cam;
          if (crab.state === 'swing') {
            line(c, [[W / 2, 0], [crab.x, cy - 12]], '#fff5d6', 3);
            dot(c, W / 2, 8, 7, '#d99b52');
          }
          drawCrab(crab.x, cy, crab.w, crab.col, crab.state === 'swing' ? 0.4 : 0);
        }

        words(c, `STACK: ${stack.length - 1} · TAP OR SPACE TO DROP!`, W / 2, 26, 13, '#113c59');
      },
    };
  },
};

// ---------- 5. Whale Spout (whale-hop)
export const whaleHop = {
  id: 'whale-hop', look: .55,
  name: 'Whale Spout',
  colour: '#66d9ff',
  back: '#0f3d73',
  blurb: 'Bounce a sea otter across whale spouts',
  tip: 'Tap Space or click mid-air for an otter tail-flip boost, and hop between different whales for big combos!',
  how: 'Steer the happy sea otter left and right with arrow keys or your mouse/finger. Bounce from whale water-spout to whale water-spout collecting twinkling starfish, and dodge puffy floating pufferfish!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#17599c"/><path d="M16 68c4-14 22-16 32-8 6 4 14 2 18-4-2 10-8 16-20 16H16z" fill="#3a86ff"/><path d="M32 54V28m0 0c-6-6-12-2-10 4m10-4c6-6 12-2 10 4" fill="none" stroke="#aef6ff" stroke-width="4" stroke-linecap="round"/><ellipse cx="32" cy="20" rx="10" ry="8" fill="#c78a52"/><circle cx="29" cy="18" r="1.8" fill="#1d2350"/><circle cx="35" cy="18" r="1.8" fill="#1d2350"/><circle cx="32" cy="21" r="2.2" fill="#4a2810"/><polygon points="60,16 62,21 68,21 63,25 65,30 60,27 55,30 57,25 52,21 58,21" fill="#ffe04a"/>'),
  make({ W, H, fx, on, over }) {
    const SEA_Y = H - 86;
    const WHALE_COLS = ['#3b82f6', '#5b7cfa', '#4cc9f0', '#7b6cf6'];

    let whales = Array.from({ length: 4 }, (_, i) => ({
      id: i,
      x: 68 + i * 114,
      y: SEA_Y + 14 + (i % 2) * 8,
      vx: (i % 2 === 0 ? 1 : -1) * rnd(36, 56),
      col: WHALE_COLS[i],
      spoutH: 105 + (i % 2) * 20,
      phase: i * 1.5,
      squash: 0,
    }));

    let otter = { x: W / 2, y: 240, vx: 0, vy: -120, facing: 1, flips: 1, inv: 0, spin: 0 };
    let stars = [], puffers = [], aimX = null, n = 0, chain = 0, lastWhale = -1, lives = 4, starT = 0.2, puffT = 2.6;

    function spawnStar() {
      const rainbow = Math.random() < 0.2;
      stars.push({
        x: rnd(42, W - 42),
        y: rnd(96, 330),
        r: rainbow ? 16 : 12,
        rainbow,
        bob: rnd(0, 6.28),
        life: 14,
      });
    }

    function tailFlip() {
      if (otter.flips <= 0) return;
      otter.flips--;
      otter.vy = Math.min(otter.vy, -370);
      otter.spin = 1;
      sfx('boing', { vol: 0.5, rate: 1.3 });
      fx.burst(otter.x, otter.y + 12, { n: 9, colours: ['#aef6ff', '#fff', '#ffe066'], speed: 120, size: 4 });
    }

    for (let i = 0; i < 6; i++) spawnStar();
    on.note(hearts(lives));

    return {
      down(x) { aimX = clamp(x, 28, W - 28); tailFlip(); },
      move(x) { aimX = clamp(x, 28, W - 28); },
      hover(x) { aimX = clamp(x, 28, W - 28); },
      up() { aimX = null; },
      press(k) {
        if (k === 'left' || k === 'right') aimX = null;
        if (k === 'jump' || k === 'up' || k === 'go') tailFlip();
      },
      auto() {
        const threat = puffers.find((p) => Math.hypot(p.x - otter.x, p.y - otter.y) < 68);
        if (threat) {
          aimX = clamp(otter.x + (otter.x >= threat.x ? 95 : -95), 40, W - 40);
          return;
        }
        if (otter.vy > 60 && otter.y > 280) {
          const w = [...whales].sort((a, b) => Math.abs(a.x - otter.x) - Math.abs(b.x - otter.x))[0];
          if (w) aimX = w.x;
          if (otter.y > SEA_Y - 12 && otter.flips > 0) tailFlip();
        } else if (stars.length) {
          const s = [...stars].sort((a, b) => Math.hypot(a.x - otter.x, a.y - otter.y) - Math.hypot(b.x - otter.x, b.y - otter.y))[0];
          aimX = s.x;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          otter.inv = Math.max(0, otter.inv - dt);
          otter.spin = Math.max(0, otter.spin - dt * 2.6);

          // Cruise whales back & forth along the waves
          for (const w of whales) {
            w.x += w.vx * dt;
            if (w.x < 56) { w.x = 56; w.vx = Math.abs(w.vx); }
            if (w.x > W - 56) { w.x = W - 56; w.vx = -Math.abs(w.vx); }
            w.spoutH = 92 + Math.sin(t * 2.1 + w.phase) * 28;
            w.squash = Math.max(0, w.squash - dt * 3.5);
          }

          // Otter horizontal control
          let dir = 0;
          if (keys.has('left')) { aimX = null; dir -= 1; }
          if (keys.has('right')) { aimX = null; dir += 1; }
          if (dir !== 0) {
            otter.vx += (dir * 340 - otter.vx) * Math.min(1, dt * 10);
          } else if (aimX !== null) {
            const want = clamp((aimX - otter.x) * 6.8, -350, 350);
            otter.vx += (want - otter.vx) * Math.min(1, dt * 11);
          } else {
            otter.vx *= Math.pow(0.08, dt);
          }
          if (Math.abs(otter.vx) > 18) otter.facing = Math.sign(otter.vx);

          const prevY = otter.y;
          otter.vy += 840 * dt;
          otter.vy = clamp(otter.vy, -650, 560);
          otter.x = clamp(otter.x + otter.vx * dt, 24, W - 24);
          otter.y += otter.vy * dt;

          if (otter.y < 36) { otter.y = 36; otter.vy = Math.abs(otter.vy) * 0.35; }

          // Bounce off whale spouts or whale backs!
          if (otter.vy > 0) {
            for (const w of whales) {
              const spoutTop = w.y - 22 - w.spoutH;
              const hitSpout = Math.abs(otter.x - w.x) < 34 && prevY <= spoutTop + 30 && otter.y >= spoutTop - 10;
              const hitBack = Math.abs(otter.x - w.x) < 46 && prevY <= w.y - 6 && otter.y >= w.y - 24;
              if (hitSpout || hitBack) {
                otter.y = hitSpout ? spoutTop - 8 : w.y - 22;
                otter.vy = hitSpout ? -585 : -495;
                otter.flips = 1;
                w.squash = 1;
                if (w.id !== lastWhale) {
                  chain = Math.min(8, chain + 1);
                  lastWhale = w.id;
                }
                const pts = (hitSpout ? 15 : 10) + chain * 4;
                n += pts;
                on.score(n, true);
                sfx(hitSpout ? 'splash' : 'boing', { vol: 0.65, rate: 0.95 + chain * 0.05 });
                fx.burst(w.x, otter.y + 10, { n: 16, colours: ['#aef6ff', '#fff', '#7cf0ff'], speed: 185, gravity: 240, size: 4.5 });
                if (chain >= 3) shout(fx, W, w.x, otter.y - 28, `SPOUT ×${chain}! +${pts}`, '#ffe878', 13);
                break;
              }
            }
          }

          // Splash into waves between whales
          if (otter.y > SEA_Y + 26) {
            otter.y = SEA_Y + 18;
            otter.vy = -510;
            otter.flips = 1;
            chain = 0;
            lastWhale = -1;
            if (otter.inv <= 0) {
              lives--;
              otter.inv = 1.4;
              on.note(hearts(lives));
              sfx('splash', { vol: 0.8 });
              fx.shake(7);
              fx.burst(otter.x, SEA_Y + 12, { n: 22, colours: ['#7cf0ff', '#fff', '#3b82f6'], speed: 200 });
              shout(fx, W, otter.x, SEA_Y - 26, 'Big Splash!', '#9ef7ff', 14);
              if (lives <= 0) over(n, 'The sea otter is ready for a cozy float!');
            }
          }

          // Starfish collection
          starT -= dt;
          if (starT <= 0 && stars.length < 7) {
            starT = 1.35;
            spawnStar();
          }
          for (const s of stars) {
            s.bob += dt * 3.4;
            s.life -= dt;
            const sy = s.y + Math.sin(s.bob) * 7;
            if (Math.hypot(otter.x - s.x, otter.y - sy) < s.r + 20) {
              s.got = true;
              const mult = Math.max(1, Math.min(4, chain));
              const pts = (s.rainbow ? 40 : 15) * mult;
              n += pts;
              on.score(n, true);
              sfx(s.rainbow ? 'sparkle' : 'star', { rate: 1 + mult * 0.06 });
              fx.burst(s.x, sy, { n: s.rainbow ? 22 : 12, colours: ['#ffe04a', '#ff8ad4', '#7cf0ff'], shapes: ['star', 'dot'] });
              shout(fx, W, s.x, sy - 16, s.rainbow ? `Rainbow Star +${pts}` : `+${pts}`, '#ffe878', 12);
            }
          }
          stars = stars.filter((s) => !s.got && s.life > 0);

          // Drifting pufferfish
          puffT -= dt;
          if (puffT <= 0 && puffers.length < 2) {
            puffT = rnd(3.2, 4.8);
            const fromL = Math.random() < 0.5;
            puffers.push({ x: fromL ? -24 : W + 24, y: rnd(125, 310), vx: (fromL ? 1 : -1) * rnd(70, 110), bob: rnd(0, 6.28), r: 17 });
          }
          for (const p of puffers) {
            p.x += p.vx * dt;
            p.bob += dt * 4;
            const py = p.y + Math.sin(p.bob) * 14;
            if (otter.inv <= 0 && Math.hypot(otter.x - p.x, otter.y - py) < p.r + 15) {
              p.gone = true;
              lives--;
              chain = 0;
              otter.inv = 1.4;
              otter.vy = -340;
              on.note(hearts(lives));
              sfx('bump', { vol: 0.75 });
              fx.shake(7);
              fx.burst(p.x, py, { n: 16, colours: ['#ffd466', '#ff8a5c', '#fff'] });
              shout(fx, W, p.x, py - 20, 'Puff Bonk!', '#ffd466', 13);
              if (lives <= 0) over(n, 'Watch out for those bouncy pufferfish!');
            }
          }
          puffers = puffers.filter((p) => !p.gone && p.x > -40 && p.x < W + 40);
        }

        // Bright ocean sky & sunset horizon
        sky(c, W, H, '#48b8f0', '#96e8ff', '#ffe2b8');
        for (let i = 0; i < 3; i++) {
          draw(c, 'cloud', ((i * 185 + t * 12) % (W + 100)) - 50, 76 + i * 38, 22, '#ffffffbb');
        }

        // Back ocean swell
        c.fillStyle = '#1b6db0';
        c.fillRect(0, SEA_Y, W, H - SEA_Y);

        // Friendly whales & sparkling water spouts
        for (const w of whales) {
          const spoutTop = w.y - 22 - w.spoutH;
          // Sparkling water column
          const g = c.createLinearGradient(w.x, spoutTop, w.x, w.y - 16);
          g.addColorStop(0, '#e8fdff');
          g.addColorStop(1, '#5ce6ffaa');
          c.fillStyle = g;
          c.beginPath();
          c.moveTo(w.x - 10, w.y - 18);
          c.lineTo(w.x - 18, spoutTop + 8);
          c.quadraticCurveTo(w.x, spoutTop - 14, w.x + 18, spoutTop + 8);
          c.lineTo(w.x + 10, w.y - 18);
          c.closePath();
          c.fill();
          // Splash crown arcs
          dot(c, w.x - 14, spoutTop + 4, 8, '#d6fcff');
          dot(c, w.x + 14, spoutTop + 4, 8, '#d6fcff');
          dot(c, w.x, spoutTop, 10, '#fff');

          // Cheerful whale silhouette
          c.save();
          c.translate(w.x, w.y + w.squash * 8);
          c.scale(Math.sign(w.vx) * (1 + w.squash * 0.14), 1 - w.squash * 0.16);
          oval(c, 0, 0, 42, 22, w.col);
          oval(c, 8, 9, 26, 10, '#d8f3ff');
          // Tail fluke
          oval(c, -42, -8, 12, 6, w.col, -0.5);
          oval(c, -42, 4, 12, 6, w.col, 0.5);
          dot(c, 22, -4, 3.2, '#1d2350');
          dot(c, 21, -5, 1.2, '#fff');
          smile(c, 26, 4, 7, '#1d2350', 2);
          c.restore();
        }

        // Front wave rim
        c.fillStyle = '#2886ccaa';
        c.beginPath();
        c.moveTo(0, SEA_Y + 26);
        for (let x = 0; x <= W; x += 24) c.lineTo(x, SEA_Y + 26 + Math.sin(x * 0.04 + t * 3.5) * 6);
        c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();

        // Twinkling starfish
        for (const s of stars) {
          const sy = s.y + Math.sin(s.bob) * 7;
          const col = s.rainbow ? `hsl(${(t * 140 + s.x) % 360}, 95%, 68%)` : '#ffd43b';
          dot(c, s.x, sy, s.r + 6, col + '33');
          draw(c, 'star', s.x, sy, s.r, col, Math.sin(s.bob * 0.6) * 0.4);
          dot(c, s.x - 2, sy - 2, 2.5, '#fff');
        }

        // Pufferfish hazards
        for (const p of puffers) {
          const py = p.y + Math.sin(p.bob) * 14;
          c.save(); c.translate(p.x, py);
          c.strokeStyle = '#ff944d'; c.lineWidth = 2.5;
          for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + t;
            c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * (p.r + 5), Math.sin(a) * (p.r + 5)); c.stroke();
          }
          dot(c, 0, 0, p.r, '#ffbe55');
          oval(c, 0, 6, 11, 7, '#fff2c2');
          eyes(c, 0, -3, 5, 3, 0, 0, t);
          c.restore();
        }

        // Joyful sea otter
        if (otter.inv <= 0 || Math.sin(t * 26) > 0) {
          c.save();
          c.translate(otter.x, otter.y);
          c.rotate(otter.spin * Math.PI * 2 * otter.facing + clamp(otter.vx * 0.0008, -0.3, 0.3));
          c.scale(otter.facing, 1);
          // Otter tail & body
          oval(c, -18, 6, 12, 5, '#8c582b', 0.2);
          oval(c, 0, 2, 18, 13, '#b8763e');
          oval(c, 2, 5, 11, 8, '#edd2ab');
          // Cute round ears & face
          dot(c, 8, -11, 4.5, '#8c582b');
          dot(c, 16, -9, 4.5, '#8c582b');
          dot(c, 12, -3, 10, '#c78a52');
          dot(c, 15, -1, 6, '#f5dfc0');
          dot(c, 18, -2, 2.5, '#3b2210');
          eyes(c, 13, -6, 3.2, 2.3, 0.3, 0, t);
          c.restore();
        }

        words(c, chain > 1 ? `WHALE CHAIN ×${chain}` : 'BOUNCE FROM SPOUT TO SPOUT!', W / 2, 26, 13, '#10406e');
      },
    };
  },
};

// ---------- 6. Sonar Ping (sonar-sweep)
export const sonarSweep = {
  id: 'sonar-sweep', look: .55,
  name: 'Sonar Ping',
  colour: '#52ffa8',
  back: '#051a24',
  blurb: 'Pulse sonar rings to reveal & catch glowing fish',
  tip: 'Pulse sonar rings to light up hidden deep-sea fish, then tap them fast for Echo Combos — avoid electric eels!',
  how: 'Tap empty water or press Space to send out a glowing green sonar pulse! When invisible deep-sea fish light up, tap directly on them (or steer the reticle with arrow keys + Space) before the sonar glow fades. Watch out for glowing yellow electric eels!',
  pad: [['left', 'right'], ['up', 'down', 'jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#06212b"/><circle cx="40" cy="40" r="28" fill="none" stroke="#52ffa844" stroke-width="2.5"/><circle cx="40" cy="40" r="17" fill="none" stroke="#52ffa888" stroke-width="2.5"/><circle cx="40" cy="40" r="5" fill="#52ffa8"/><ellipse cx="56" cy="24" rx="9" ry="5.5" fill="#ff7ee0"/><polygon points="46,24 41,19 41,29" fill="#ff7ee0"/><circle cx="60" cy="23" r="1.5" fill="#fff"/><ellipse cx="22" cy="54" rx="8" ry="5" fill="#7cf0ff"/><polygon points="30,54 35,49 35,59" fill="#7cf0ff"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H / 2 + 12;
    const FISH_COLS = ['#ff7ee0', '#7cf0ff', '#a8ff78', '#ffd452', '#c594ff'];

    let reticle = { x: CX, y: CY - 80 };
    let pings = [], critters = [], n = 0, combo = 0, lives = 4, timeLeft = 58;
    let pingCool = 0, sweepA = 0, caught = 0;

    function spawnCritter(kind = null) {
      const k = kind ?? (Math.random() < 0.2 ? 'eel' : Math.random() < 0.2 ? 'gold' : 'fish');
      const ang = rnd(0, Math.PI * 2);
      const dist = rnd(70, Math.min(W, H) * 0.42);
      const spd = k === 'gold' ? rnd(68, 95) : rnd(34, 62);
      const moveA = rnd(0, Math.PI * 2);
      critters.push({
        kind: k,
        x: clamp(CX + Math.cos(ang) * dist, 42, W - 42),
        y: clamp(CY + Math.sin(ang) * dist, 78, H - 46),
        vx: Math.cos(moveA) * spd,
        vy: Math.sin(moveA) * spd,
        r: k === 'eel' ? 18 : k === 'gold' ? 17 : 19,
        col: k === 'gold' ? '#ffe04a' : k === 'eel' ? '#ffea54' : pick(FISH_COLS),
        vis: 0,
        wob: rnd(0, 6.28),
      });
    }

    function sendPing(ox = CX, oy = CY) {
      if (pingCool > 0) return;
      pingCool = 0.55;
      pings.push({ x: ox, y: oy, r: 10, maxR: 370, speed: 340, hitSet: new Set() });
      sfx('sonar', { vol: 0.6, rate: rnd(0.96, 1.06) });
    }

    function tryCollect(tx, ty) {
      // Find closest visible critter near (tx, ty)
      const hit = critters
        .filter((cr) => cr.vis > 0.12 && Math.hypot(cr.x - tx, cr.y - ty) < cr.r + 28)
        .sort((a, b) => Math.hypot(a.x - tx, a.y - ty) - Math.hypot(b.x - tx, b.y - ty))[0];

      if (!hit) {
        sendPing(CX, CY);
        return;
      }

      if (hit.kind === 'eel') {
        hit.gone = true;
        lives--;
        combo = 0;
        on.note(`${Math.ceil(timeLeft)}s ${hearts(lives)}`);
        sfx('bump', { vol: 0.8, rate: 0.85 });
        fx.shake(8);
        fx.burst(hit.x, hit.y, { n: 20, colours: ['#ffea54', '#7cf0ff', '#fff'] });
        shout(fx, W, hit.x, hit.y - 20, 'Zappy Eel!', '#ffea54', 14);
        if (lives <= 0) over(n, `Spotted ${caught} glowing deep-sea friend${caught === 1 ? '' : 's'}!`);
      } else {
        hit.gone = true;
        caught++;
        combo = Math.min(8, combo + 1);
        const pts = (hit.kind === 'gold' ? 50 : 20) + (combo > 1 ? combo * 5 : 0);
        n += pts;
        if (hit.kind === 'gold') timeLeft = Math.min(68, timeLeft + 4);
        on.score(n, true);
        sfx(hit.kind === 'gold' ? 'sparkle' : 'pop', { rate: 1 + combo * 0.06 });
        fx.burst(hit.x, hit.y, { n: hit.kind === 'gold' ? 24 : 15, colours: [hit.col, '#52ffa8', '#fff'], shapes: ['star', 'dot'] });
        shout(fx, W, hit.x, hit.y - 18, hit.kind === 'gold' ? `Golden Fish +${pts} & +4s` : combo >= 3 ? `ECHO ×${combo}! +${pts}` : `+${pts}`, hit.col, 13);
      }
    }

    for (let i = 0; i < 6; i++) spawnCritter(i === 5 ? 'eel' : 'fish');
    sendPing(CX, CY);
    on.note(`${Math.ceil(timeLeft)}s ${hearts(lives)}`);

    return {
      down(x, y) {
        reticle.x = clamp(x, 26, W - 26);
        reticle.y = clamp(y, 56, H - 26);
        tryCollect(reticle.x, reticle.y);
      },
      move(x, y) { reticle.x = clamp(x, 26, W - 26); reticle.y = clamp(y, 56, H - 26); },
      hover(x, y) { reticle.x = clamp(x, 26, W - 26); reticle.y = clamp(y, 56, H - 26); },
      press(k) {
        if (k === 'jump' || k === 'go') tryCollect(reticle.x, reticle.y);
      },
      auto() {
        const visibleSafe = critters.filter((cr) => cr.kind !== 'eel' && cr.vis > 0.25);
        if (visibleSafe.length === 0) {
          if (pingCool <= 0 && pings.length === 0) sendPing(CX, CY);
          return;
        }
        const target = visibleSafe.sort((a, b) => Math.hypot(a.x - reticle.x, a.y - reticle.y) - Math.hypot(b.x - reticle.x, b.y - reticle.y))[0];
        const dx = target.x - reticle.x, dy = target.y - reticle.y;
        const d = Math.hypot(dx, dy);
        if (d > 14) {
          reticle.x += (dx / d) * Math.min(d, 7.5);
          reticle.y += (dy / d) * Math.min(d, 7.5);
        } else {
          tryCollect(reticle.x, reticle.y);
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          timeLeft -= dt;
          pingCool = Math.max(0, pingCool - dt);
          sweepA += dt * 1.3;
          on.note(`${Math.max(0, Math.ceil(timeLeft))}s ${hearts(lives)}`);
          if (timeLeft <= 0) over(n, `Revealed & caught ${caught} deep-sea fish!`);

          if (keys.has('left')) reticle.x -= 300 * dt;
          if (keys.has('right')) reticle.x += 300 * dt;
          if (keys.has('up')) reticle.y -= 300 * dt;
          if (keys.has('down')) reticle.y += 300 * dt;
          reticle.x = clamp(reticle.x, 26, W - 26);
          reticle.y = clamp(reticle.y, 56, H - 26);

          // Ensure lively ocean population
          while (critters.length < 7) spawnCritter();

          // Expand sonar rings and illuminate critters they pass over
          for (const p of pings) {
            p.r += p.speed * dt;
            for (const cr of critters) {
              if (p.hitSet.has(cr)) continue;
              const d = Math.hypot(cr.x - p.x, cr.y - p.y);
              if (Math.abs(d - p.r) < 22) {
                p.hitSet.add(cr);
                cr.vis = 1;
                sfx('twinkle', { vol: 0.25, rate: cr.kind === 'gold' ? 1.45 : 1.1 });
              }
            }
          }
          pings = pings.filter((p) => p.r < p.maxR);

          // Swim critters & fade their sonar illumination
          for (const cr of critters) {
            cr.wob += dt * 5;
            cr.x += cr.vx * dt;
            cr.y += cr.vy * dt;
            if (cr.x < 34 || cr.x > W - 34) cr.vx = -cr.vx;
            if (cr.y < 68 || cr.y > H - 36) cr.vy = -cr.vy;
            cr.x = clamp(cr.x, 34, W - 34);
            cr.y = clamp(cr.y, 68, H - 36);
            cr.vis = Math.max(0, cr.vis - dt * 0.28);
          }
          critters = critters.filter((cr) => !cr.gone);
        }

        // Midnight abyssal sonar console
        sky(c, W, H, '#03131c', '#062430', '#03111a');

        // Radar concentric rings & faint sweep wedge
        c.strokeStyle = 'rgba(82, 255, 168, 0.14)';
        c.lineWidth = 1.5;
        for (const r of [75, 145, 215, 285]) {
          c.beginPath(); c.arc(CX, CY, r, 0, Math.PI * 2); c.stroke();
        }
        line(c, [[CX - 220, CY], [CX + 220, CY]], 'rgba(82,255,168,0.1)', 1.5);
        line(c, [[CX, CY - 240], [CX, CY + 240]], 'rgba(82,255,168,0.1)', 1.5);

        // Soft passive sweep beam
        c.save();
        c.translate(CX, CY);
        c.rotate(sweepA);
        const sg = c.createRadialGradient(0, 0, 8, 0, 0, 260);
        sg.addColorStop(0, 'rgba(82,255,168,0.22)');
        sg.addColorStop(1, 'rgba(82,255,168,0)');
        c.fillStyle = sg;
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 260, -0.35, 0); c.closePath(); c.fill();
        c.restore();

        // Active sonar pulse rings
        for (const p of pings) {
          const alpha = clamp(1 - p.r / p.maxR, 0, 1);
          c.strokeStyle = `rgba(82, 255, 168, ${(alpha * 0.9).toFixed(2)})`;
          c.lineWidth = 5 * alpha + 1.5;
          c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.stroke();
        }

        // Center submarine sonar emitter
        dot(c, CX, CY, 14, '#52ffa833');
        dot(c, CX, CY, 7, '#52ffa8');

        // Bioluminescent deep-sea fish (visible only when lit by sonar!)
        for (const cr of critters) {
          if (cr.vis <= 0.04) continue;
          c.save();
          c.globalAlpha = clamp(cr.vis, 0, 1);
          c.translate(cr.x, cr.y);
          const flip = cr.vx < 0 ? -1 : 1;
          c.scale(flip, 1);

          if (cr.kind === 'eel') {
            // Zigzag glowing electric eel
            c.strokeStyle = '#ffea54'; c.lineWidth = 7; c.lineCap = 'round';
            c.beginPath();
            for (let i = -2; i <= 2; i++) {
              const ex = i * 9;
              const ey = Math.sin(cr.wob + i * 1.1) * 6;
              if (i === -2) c.moveTo(ex, ey); else c.lineTo(ex, ey);
            }
            c.stroke();
            dot(c, 18, 0, 7, '#ffea54');
            dot(c, 20, -2, 2.2, '#1d2350');
            // Tiny electric sparks
            c.strokeStyle = '#7cf0ff'; c.lineWidth = 2;
            c.beginPath(); c.arc(0, 0, 22 + Math.sin(t * 18) * 3, 0, Math.PI * 2); c.stroke();
          } else {
            // Glowing deep-sea fish
            dot(c, 0, 0, cr.r + 7, cr.col + '33');
            // Fluttering tail fin
            c.fillStyle = cr.col;
            c.beginPath();
            c.moveTo(-12, 0);
            c.lineTo(-24, -9 + Math.sin(cr.wob) * 3);
            c.lineTo(-24, 9 + Math.sin(cr.wob) * 3);
            c.closePath(); c.fill();
            // Rounded body
            oval(c, 0, 0, 16, 11, cr.col);
            oval(c, 0, -3, 9, 4, '#ffffff55');
            if (cr.kind === 'gold') draw(c, 'star', 0, 0, 7, '#fff', t * 2);
            dot(c, 9, -2, 3, '#fff');
            dot(c, 10, -2, 1.5, '#072230');
          }
          c.restore();
        }

        // Targeting sonar reticle
        c.save();
        c.translate(reticle.x, reticle.y);
        c.strokeStyle = '#8affc4'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.stroke();
        line(c, [[-24, 0], [-12, 0]], '#8affc4', 2.5);
        line(c, [[12, 0], [24, 0]], '#8affc4', 2.5);
        line(c, [[0, -24], [0, -12]], '#8affc4', 2.5);
        line(c, [[0, 12], [0, 24]], '#8affc4', 2.5);
        c.restore();

        words(c, combo > 1 ? `SONAR ECHO ×${combo}` : 'PING SONAR & TAP GLOWING FISH!', W / 2, 26, 13, '#8affc4');
      },
    };
  },
};

export const ROOM14 = [torpedoBubbles, kelpSlalom, pearlDiver, crabStack, whaleHop, sonarSweep];
