// Room 7: The Cloud Deck — six sky-high arcade machines.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx, sound } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// ---------- 7. Balloon Drift
export const balloon = {
  id: 'balloon', look: .55, tip: 'Ride the glowing wind ribbons for a gentle boost, and tap softly to float through star hoops!', name: 'Balloon Drift', colour: '#ff7a6b', back: '#5ab4f2', blurb: 'Fire the burner, ride the breeze', pad: [['left', 'right'], ['jump']],
  how: 'Tap or hold Space or the screen to fire the burner and rise! Ride wind currents through golden star hoops and dodge grumpy storm clouds.',
  art: svg('<rect width="80" height="80" rx="16" fill="#70c8ff"/><path d="M40 10c15 0 23 11 23 23 0 12-9 20-16 25H33C26 53 17 45 17 33c0-12 8-23 23-23z" fill="#ff667a"/><path d="M40 10c7 0 11 11 11 23 0 12-4 20-7 25h-8c-3-5-7-13-7-25 0-12 4-23 11-23z" fill="#ffd84a"/><rect x="33" y="63" width="14" height="10" rx="3" fill="#b8763a"/><path d="M35 58v5M45 58v5" stroke="#7a4c20" stroke-width="2"/><path d="M62 14l4 8 8 2-6 5 2 8-8-4-7 4 1-8-6-5 8-2z" fill="#ffe27a"/>'),
  make({ W, H, fx, on, over }) {
    let x = 135, y = 290, vx = 0, vy = 0, held = false, started = false;
    let dist = 0, score = 0, lives = 3, safe = 1.6, streak = 0, flame = 0;
    let hoops = [], storms = [], winds = [], nextX = 360, count = 0;

    const addSky = () => {
      count++;
      const hard = Math.min(1, count / 26);
      const hy = rnd(115, H - 155);
      hoops.push({ x: nextX, y: hy, r: Math.max(40, 52 - hard * 10), passed: false });
      // Storm cloud either above or below the hoop
      const sy = hy > H / 2 ? rnd(75, hy - 105) : rnd(hy + 105, H - 75);
      storms.push({ x: nextX + rnd(55, 130), y: sy, r: 30, vy: rnd(-24, 24), p: rnd(0, 6), zap: 0 });
      if (count % 3 === 0) {
        winds.push({ x: nextX + 40, y: rnd(110, H - 140), w: 130, p: rnd(0, 6) });
      }
      nextX += Math.max(200, 265 - hard * 45);
    };
    while (nextX < W + 400) addSky();
    on.note(hearts(lives));

    const hurt = () => {
      if (safe > 0) return;
      lives--;
      streak = 0;
      on.note(hearts(lives));
      safe = 1.9;
      vy = y > H / 2 ? -150 : 110;
      fx.shake(8);
      sfx('bump');
      fx.burst(x, y, { n: 22, shapes: ['star'], colours: ['#ffe27a', '#b5a2ff', '#fff'] });
      shout(fx, W, x + 20, y - 40, pick(['Zapped!', 'Grumpy cloud!', 'Brrr!']), '#fff', 14);
      if (lives < 1) over(score, count > 14 ? 'Up, up and away! What a grand voyage.' : 'Time to float down for a cup of cocoa.');
      else sound.bad();
    };

    return {
      get state() { return { score, lives, streak }; },
      down() { held = true; started = true; },
      up() { held = false; },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') started = true; },
      auto() {
        started = true;
        const aheadHoop = hoops.find((h) => !h.passed && h.x - dist > x - 16);
        let aimY = aheadHoop ? aheadHoop.y : 290;
        for (const s of storms) {
          const sx = s.x - dist;
          if (sx > x - 40 && sx < x + 150 && Math.abs(s.y - aimY) < 72) {
            aimY = s.y > H / 2 ? s.y - 95 : s.y + 95;
          }
        }
        held = y + vy * .28 > clamp(aimY, 85, H - 95);
      },
      draw(c, dt, t) {
        if (this.dead) { dt = 0; held = false; }
        const burn = held || keys.has('jump') || keys.has('up');
        if (burn) started = true;
        safe = Math.max(0, safe - dt);
        flame += ((burn && started ? 1 : 0) - flame) * Math.min(1, dt * 12);

        if (dt && started) {
          let speed = Math.min(220, 125 + count * 2.5);
          // Check wind current boost
          for (const w of winds) {
            const wx = w.x - dist;
            if (x > wx - 20 && x < wx + w.w && Math.abs(y - w.y) < 34) {
              speed *= 1.45;
              if (Math.random() < dt * 8) fx.burst(x - 24, y, { n: 2, shapes: ['dot'], colours: ['#fff', '#a6f4ff'], speed: 80, gravity: 0 });
            }
          }
          dist += speed * dt;
          const ax = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
          vx += (ax * 150 - vx) * Math.min(1, dt * 6);
          x = clamp(x + vx * dt, 62, 220);

          // Buoyant balloon physics
          vy += (burn ? -480 : 320) * dt;
          vy = clamp(vy, -240, 250);
          y += vy * dt;
          if (y < 48) { y = 48; vy = 40; }
          if (y > H - 58) { y = H - 58; vy = -160; sfx('bounce', { vol: .35 }); }

          while (nextX < dist + W + 320) addSky();

          // Hoops
          for (const h of hoops) {
            const hx = h.x - dist;
            if (!h.passed && hx < x + 12 && hx > x - 20 && Math.abs(y - h.y) < h.r + 8) {
              h.passed = true;
              streak++;
              const pts = 10 + Math.min(20, streak * 2);
              score += pts;
              on.score(score, true);
              sfx('star', { rate: 1 + Math.min(streak, 12) * .04 });
              fx.burst(x, h.y, { n: 18, shapes: ['star'], colours: ['#ffe27a', '#fff', '#ff8fc4'] });
              shout(fx, W, x + 28, h.y - 36, streak > 2 ? `Hoop ×${streak}! +${pts}` : `Hoop! +${pts}`, '#ffe27a', 14);
            } else if (!h.passed && hx < x - 44) {
              h.passed = true;
              streak = 0;
            }
          }
          hoops = hoops.filter((h) => h.x - dist > -80);

          // Storms
          for (const s of storms) {
            s.y = clamp(s.y + Math.sin(t * 1.4 + s.p) * s.vy * dt, 64, H - 76);
            const sx = s.x - dist;
            if (Math.hypot(sx - x, s.y - y) < s.r + 24) hurt();
          }
          storms = storms.filter((s) => s.x - dist > -100);
          winds = winds.filter((w) => w.x - dist > -160);
        } else if (dt) {
          y = 290 + Math.sin(t * 2.5) * 12;
        }

        // Sky backdrop
        const k = (Math.sin(dist / 4200) + 1) / 2;
        sky(c, W, H, k > .5 ? '#4c7be0' : '#58b8f5', k > .5 ? '#ffb8a0' : '#d6f4ff');
        dot(c, 390, 96, 36, '#fff4b0');
        // Soft distant hills
        c.fillStyle = '#8ec8a880';
        c.beginPath(); c.moveTo(0, H);
        for (let sx = 0; sx <= W + 20; sx += 20) c.lineTo(sx, H - 56 + Math.sin((sx + dist * .15) * .014) * 24);
        c.lineTo(W + 20, H); c.fill();

        // Wind ribbons
        for (const w of winds) {
          const wx = w.x - dist;
          c.strokeStyle = '#ffffffaa'; c.lineWidth = 3.5; c.lineCap = 'round';
          for (let j = -1; j <= 1; j++) {
            c.beginPath();
            for (let q = 0; q <= w.w; q += 16) {
              const py = w.y + j * 12 + Math.sin((q + t * 140) * .06) * 4;
              if (q === 0) c.moveTo(wx + q, py); else c.lineTo(wx + q, py);
            }
            c.stroke();
          }
        }

        // Back half of hoops
        for (const h of hoops) {
          const hx = h.x - dist;
          if (hx < -60 || hx > W + 60) continue;
          c.strokeStyle = h.passed ? '#ffffff50' : '#ffd23a'; c.lineWidth = 7;
          c.beginPath(); c.ellipse(hx, h.y, 16, h.r, 0, Math.PI * .5, Math.PI * 1.5); c.stroke();
        }

        // Hot-air balloon
        if (safe <= 0 || Math.sin(t * 26) > -.3) {
          c.save();
          c.translate(x, y);
          c.rotate(clamp(vx / 900, -.12, .12));
          // Ropes & basket
          line(c, [[-7, 14], [-8, 28]], '#7a4c20', 2);
          line(c, [[7, 14], [8, 28]], '#7a4c20', 2);
          box(c, -11, 27, 22, 16, 4, '#c48040');
          box(c, -12, 26, 24, 5, 2, '#e2a25e');
          // Burner flame
          if (flame > .08) {
            oval(c, 0, 17, 6 * flame, 10 * flame, '#ff8a2e');
            oval(c, 0, 18, 3.5 * flame, 6 * flame, '#fff4a0');
          }
          // Patchwork envelope
          c.fillStyle = '#ff667a';
          c.beginPath(); c.arc(0, -14, 27, Math.PI * 1.15, -Math.PI * .15, false);
          c.quadraticCurveTo(18, 10, 9, 16); c.lineTo(-9, 16); c.quadraticCurveTo(-18, 10, -24, -2); c.closePath(); c.fill();
          c.fillStyle = '#ffd84a';
          c.beginPath(); c.ellipse(0, -12, 13, 27, 0, 0, 7); c.fill();
          c.fillStyle = '#58c8ff';
          c.beginPath(); c.ellipse(0, -12, 5, 27, 0, 0, 7); c.fill();
          eyes(c, 0, -16, 7, 3.8, .7, clamp(vy / 250, -1, 1), t);
          smile(c, 0, -9, 4.5);
          c.restore();
        }

        // Front half of hoops
        for (const h of hoops) {
          const hx = h.x - dist;
          if (hx < -60 || hx > W + 60) continue;
          c.strokeStyle = h.passed ? '#ffffff50' : '#ffe878'; c.lineWidth = 7;
          c.beginPath(); c.ellipse(hx, h.y, 16, h.r, 0, -Math.PI * .5, Math.PI * .5); c.stroke();
          if (!h.passed) draw(c, 'star', hx, h.y - h.r, 9, '#fff', t * 2);
        }

        // Grumpy storm clouds
        for (const s of storms) {
          const sx = s.x - dist;
          if (sx < -60 || sx > W + 60) continue;
          c.save(); c.translate(sx, s.y);
          draw(c, 'cloud', 0, 4, 34, '#5a587a');
          draw(c, 'cloud', 0, 0, 30, '#727098');
          eyes(c, -2, -2, 8, 4, -1, 0, t + s.p);
          line(c, [[-14, -10], [-4, -6]], '#221c38', 3);
          line(c, [[10, -10], [0, -6]], '#221c38', 3);
          if (Math.sin(t * 7 + s.p) > .55) {
            line(c, [[0, 20], [-6, 30], [2, 30], [-4, 42]], '#ffe27a', 3.5);
          }
          c.restore();
        }

        if (!started && dt) words(c, 'Hold to fire the burner!', W / 2, 210, 24, '#fff');
      },
    };
  },
};

// ---------- 8. Paper Wing
export const paperplane = {
  id: 'paperplane', look: .55, tip: 'Dip slightly to pick up speed, then pull up through green thermal rings!', name: 'Paper Wing', colour: '#52c2ff', back: '#d9ecff', blurb: 'Glide past ceiling fans', pad: [['up', 'down'], ['jump']],
  how: 'Steer your folded paper aeroplane down a breezy corridor! Catch green thermal rings for speed, ride floor fans up, and dodge spinning ceiling fans. Up/Down or drag; Space for a paper flick.',
  art: svg('<rect width="80" height="80" rx="16" fill="#70c0ff"/><path d="M10 42L68 20 50 62 34 46z" fill="#fff"/><path d="M10 42L68 20 34 46z" fill="#e2f0ff"/><path d="M34 46l16 16-14-4z" fill="#b4d2f2"/><path d="M12 58q14-4 22-12" stroke="#ff7a98" stroke-width="3.5" stroke-dasharray="5 5" fill="none" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    const CEIL = 34, FLOOR = H - 46;
    let y = 260, ang = 0, spd = 240, dist = 0, score = 0, lives = 3, safe = 1.6;
    let fans = [], rings = [], stars = [], updrafts = [], trail = [], nextX = 340, count = 0;
    let aimY = null, flickCool = 0;

    const addCorridor = () => {
      count++;
      const hard = Math.min(1, count / 28);
      const drop = rnd(96, 210 + hard * 45);
      fans.push({ x: nextX, drop, w: 62, spin: rnd(0, 6), passed: false });
      const safeY = clamp(drop + rnd(85, 165), drop + 65, FLOOR - 70);
      rings.push({ x: nextX + 115, y: safeY, r: 34, got: false });
      for (let i = 0; i < 3; i++) {
        stars.push({ x: nextX + 35 + i * 38, y: safeY + Math.sin(i) * 18, got: false });
      }
      if (count % 3 === 0) {
        updrafts.push({ x: nextX + 210, w: 54 });
      }
      nextX += Math.max(230, 305 - hard * 45);
    };
    while (nextX < W + 450) addCorridor();
    on.note(hearts(lives));

    const flick = () => {
      if (flickCool > 0) return;
      flickCool = 1.6;
      spd = Math.min(360, spd + 85);
      ang = Math.min(ang, -.18);
      sfx('page', { vol: .55, rate: 1.2 });
      fx.burst(115, y, { n: 10, shapes: ['dot'], colours: ['#fff', '#7af0ff'], speed: 120, gravity: 0 });
    };

    const hurt = (msg) => {
      if (safe > 0) return;
      lives--;
      on.note(hearts(lives));
      safe = 1.8;
      spd = 210;
      ang = 0;
      y = clamp(y, 140, FLOOR - 120);
      fx.shake(8);
      sfx('bump');
      fx.burst(125, y, { n: 18, shapes: ['square'], colours: ['#fff', '#cfe6ff'] });
      shout(fx, W, 145, y - 30, msg, '#1d2350', 14);
      if (lives < 1) over(score, count > 14 ? 'Best paper fold in the whole fort!' : 'A tiny nose crumple — fold another!');
      else sound.bad();
    };

    return {
      get state() { return { score, lives, spd: Math.round(spd), count }; },
      down(_, py) { aimY = py; },
      move(_, py) { aimY = py; },
      up() { aimY = null; },
      press(k) {
        if (k === 'jump' || k === 'go') flick();
        if (k === 'up' || k === 'down') aimY = null;
      },
      auto() {
        const aheadFan = fans.find((f) => f.x - dist > 75 && f.x - dist < 320);
        const aheadRing = rings.find((r) => !r.got && r.x - dist > 95 && r.x - dist < 290);
        let wantY = 300;
        if (aheadFan && (!aheadRing || aheadFan.x < aheadRing.x)) {
          wantY = clamp(aheadFan.drop + 115, 160, FLOOR - 75);
        } else if (aheadRing) {
          wantY = aheadRing.y;
        }
        aimY = wantY;
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);
        flickCool = Math.max(0, flickCool - dt);

        if (dt) {
          let pitch = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
          if (!pitch && aimY !== null) pitch = clamp((aimY - y) / 70, -1, 1);
          ang += (pitch * .62 - ang) * Math.min(1, dt * 7);
          // Aerodynamic glide: diving speeds up, climbing gently slows
          spd = clamp(spd + Math.sin(ang) * 185 * dt - 10 * dt, 155, 360);
          const vx = Math.cos(ang) * spd;
          let vy = Math.sin(ang) * spd + 18;

          // Floor fan updrafts
          for (const u of updrafts) {
            const ux = u.x - dist;
            if (Math.abs(ux - 125) < u.w * .7) {
              vy -= 175;
              if (Math.random() < dt * 10) fx.burst(125, y + 18, { n: 2, shapes: ['dot'], colours: ['#fff'], speed: 70, gravity: -200 });
            }
          }

          dist += vx * dt;
          y += vy * dt;
          if (y < CEIL + 14) { y = CEIL + 14; ang = .2; hurt('Ceiling bonk!'); }
          if (y > FLOOR - 14) { y = FLOOR - 14; ang = -.25; hurt('Floor scrape!'); }

          trail.unshift([125, y]);
          if (trail.length > 26) trail.pop();
          for (const pt of trail) pt[0] -= vx * dt;

          while (nextX < dist + W + 360) addCorridor();

          // Fans
          for (const f of fans) {
            f.spin += 9 * dt;
            const fx0 = f.x - dist;
            if (!f.passed && fx0 < 95) {
              f.passed = true;
              score += 5;
              on.score(score);
            }
            if (Math.abs(fx0 - 125) < 12 && y < f.drop + 16) hurt('Watch the ceiling fan!');
            if (Math.abs(fx0 - 125) < f.w * .65 && Math.abs(y - f.drop) < 18) hurt('Whoosh! Fan blade!');
          }
          fans = fans.filter((f) => f.x - dist > -90);

          // Thermal rings
          for (const r of rings) {
            const rx = r.x - dist;
            if (!r.got && Math.abs(rx - 125) < 24 && Math.abs(y - r.y) < r.r + 10) {
              r.got = true;
              spd = Math.min(360, spd + 70);
              score += 15;
              on.score(score, true);
              sfx('swoosh-in', { vol: .5 });
              fx.burst(125, r.y, { n: 16, shapes: ['ring', 'star'], colours: ['#62f0a8', '#fff'] });
              shout(fx, W, 145, r.y - 26, 'Thermal! +15', '#2a9c68', 14);
            }
          }
          rings = rings.filter((r) => r.x - dist > -60);

          // Origami stars
          for (const s of stars) {
            const sx = s.x - dist;
            if (!s.got && Math.hypot(sx - 125, s.y - y) < 28) {
              s.got = true;
              score += 5;
              on.score(score);
              sfx('star', { vol: .4 });
              fx.burst(sx, s.y, { n: 10, shapes: ['star'], colours: ['#ffd84a', '#fff'] });
            }
          }
          stars = stars.filter((s) => !s.got && s.x - dist > -40);
          updrafts = updrafts.filter((u) => u.x - dist > -80);
        }

        // Bright corridor background
        sky(c, W, H, '#eaf4ff', '#d2e8ff');
        // Parallax hallway windows
        for (let i = 0; i < 4; i++) {
          const wx = ((i * 190 - dist * .3) % (W + 220) + W + 220) % (W + 220) - 110;
          box(c, wx, 95, 110, 210, 12, '#a8dcff');
          c.fillStyle = '#fff9d650';
          c.beginPath(); c.moveTo(wx, 95); c.lineTo(wx + 110, 95); c.lineTo(wx + 40, FLOOR); c.lineTo(wx - 70, FLOOR); c.fill();
          box(c, wx + 52, 95, 6, 210, 0, '#fff');
          box(c, wx, 196, 110, 6, 0, '#fff');
        }
        // Ceiling & wooden floor
        box(c, 0, 0, W, CEIL, 0, '#c2d8f0');
        box(c, 0, FLOOR, W, H - FLOOR, 0, '#d8a66a');
        box(c, 0, FLOOR, W, 6, 0, '#b57e42');

        // Floor fan updrafts
        for (const u of updrafts) {
          const ux = u.x - dist;
          const g = c.createLinearGradient(0, FLOOR, 0, 140);
          g.addColorStop(0, '#7af0ff50'); g.addColorStop(1, '#7af0ff00');
          c.fillStyle = g;
          c.fillRect(ux - u.w / 2, 140, u.w, FLOOR - 140);
          box(c, ux - 22, FLOOR - 12, 44, 14, 5, '#4c88c4');
          for (let j = 0; j < 3; j++) {
            const ry = FLOOR - 30 - ((t * 150 + j * 90) % 280);
            line(c, [[ux - 10 + j * 10, ry], [ux - 10 + j * 10, ry - 22]], '#ffffffaa', 2.5);
          }
        }

        // Thermal rings
        for (const r of rings) {
          const rx = r.x - dist;
          if (rx < -40 || rx > W + 40) continue;
          c.strokeStyle = r.got ? '#62f0a844' : '#3ad68a'; c.lineWidth = 6;
          c.beginPath(); c.ellipse(rx, r.y, 12, r.r, 0, 0, 7); c.stroke();
        }

        // Stars
        for (const s of stars) {
          const sx = s.x - dist;
          if (sx < -30 || sx > W + 30) continue;
          draw(c, 'star', sx, s.y, 11, '#ffb82e', t * 2);
        }

        // Ceiling fans
        for (const f of fans) {
          const fx0 = f.x - dist;
          if (fx0 < -70 || fx0 > W + 70) continue;
          line(c, [[fx0, CEIL], [fx0, f.drop]], '#6b7a99', 6);
          const bw = Math.cos(f.spin) * f.w;
          box(c, fx0 - Math.abs(bw), f.drop - 5, Math.abs(bw) * 2, 10, 5, '#b8763a');
          dot(c, fx0, f.drop, 9, '#4c5874');
          dot(c, fx0, f.drop + 7, 6, '#fff3b0');
        }

        // Dotted flight trail
        if (trail.length > 2) {
          c.setLineDash([6, 6]);
          line(c, trail, '#ff7a9899', 3);
          c.setLineDash([]);
        }

        // Paper aeroplane
        if (safe <= 0 || Math.sin(t * 26) > -.3) {
          c.save();
          c.translate(125, y);
          c.rotate(ang);
          c.fillStyle = '#fff';
          c.beginPath(); c.moveTo(26, 0); c.lineTo(-22, -13); c.lineTo(-14, 2); c.closePath(); c.fill();
          c.fillStyle = '#cfe4ff';
          c.beginPath(); c.moveTo(26, 0); c.lineTo(-14, 2); c.lineTo(-18, 12); c.closePath(); c.fill();
          line(c, [[-20, -10], [20, 0]], '#ff6688', 3);
          c.restore();
        }
      },
    };
  },
};

// ---------- 9. Prism Catch
export const rainbow = {
  id: 'rainbow', look: .6, tip: 'Left and Right spin the bucket wheel; Space flips it halfway round!', name: 'Prism Catch', colour: '#ff7ad9', back: '#244b8a', blurb: 'Spin the 4-colour wheel', pad: [['left', 'right'], ['jump']],
  how: 'Rotate the 4-colour bucket wheel so each falling raindrop lands in its matching bucket! Press Left/Right (or tap left/right of the wheel) to turn, Space to flip 180°.',
  art: svg('<rect width="80" height="80" rx="16" fill="#2c5ba8"/><circle cx="40" cy="48" r="20" fill="none" stroke="#fff" stroke-width="4"/><circle cx="40" cy="26" r="8" fill="#ff5f7a"/><circle cx="62" cy="48" r="8" fill="#ffd23a"/><circle cx="40" cy="70" r="8" fill="#4fa8ff"/><circle cx="18" cy="48" r="8" fill="#57cf78"/><path d="M40 6q6 9 0 13-6-4 0-13z" fill="#ff5f7a"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H - 156, WR = 78;
    const COLS = ['#ff5f7a', '#ffd23a', '#4fa8ff', '#57cf78'];
    const SHPS = ['heart', 'star', 'dot', 'cloud'];
    let slot = 0, angle = 0, drops = [], score = 0, lives = 4, combo = 0, rainbowArc = 0;
    let spawnT = .7, speed = 155, caught = 0, wob = [0, 0, 0, 0], fill = [0, 0, 0, 0];

    const turn = (d) => {
      slot += d;
      sfx('tick', { vol: .4, rate: d > 0 ? 1.15 : .95 });
    };
    const topBucketIdx = () => ((-slot % 4) + 4) % 4;
    on.note(hearts(lives));

    const spawnDrop = () => {
      const col = Math.random() < .09 ? 9 : Math.floor(rnd(0, 4));
      drops.push({ x: CX, y: 84, col, vy: speed, p: rnd(0, 6) });
    };

    return {
      get state() { return { score, lives, combo, slot }; },
      press(k) {
        if (k === 'left') turn(-1);
        else if (k === 'right') turn(1);
        else if (k === 'jump' || k === 'down' || k === 'up') turn(2);
      },
      down(px) {
        if (Math.abs(px - CX) < 34) turn(2);
        else turn(px < CX ? -1 : 1);
      },
      auto() {
        const d = drops.filter((q) => q.col !== 9).sort((a, b) => b.y - a.y)[0];
        if (!d) return;
        const cur = topBucketIdx();
        const diff = (d.col - cur + 4) % 4;
        if (diff === 1) turn(-1);
        else if (diff === 3) turn(1);
        else if (diff === 2) turn(2);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        const targetAng = slot * Math.PI * .5;
        angle += (targetAng - angle) * Math.min(1, dt * 18);
        for (let i = 0; i < 4; i++) wob[i] *= Math.max(0, 1 - dt * 10);

        if (dt) {
          speed = Math.min(340, 155 + caught * 3.4);
          spawnT -= dt;
          if (spawnT <= 0) {
            spawnDrop();
            spawnT = Math.max(.52, 1.38 - caught * .014);
          }

          const catchY = CY - WR - 8;
          for (const d of [...drops]) {
            d.y += d.vy * dt;
            if (d.y >= catchY) {
              drops.splice(drops.indexOf(d), 1);
              const topIdx = topBucketIdx();
              if (d.col === 9 || d.col === topIdx) {
                caught++;
                combo++;
                wob[topIdx] = 1;
                fill[topIdx] = Math.min(1, fill[topIdx] + .22);
                rainbowArc = Math.min(8, rainbowArc + 1);
                const pts = (d.col === 9 ? 15 : 5) + Math.min(15, combo);
                score += pts;
                on.score(score, d.col === 9 || rainbowArc === 8);
                sound.chime(combo);
                const col = d.col === 9 ? '#fff' : COLS[topIdx];
                fx.burst(CX, catchY, { n: 14, shapes: ['dot', 'star'], colours: [col, '#fff'] });
                if (rainbowArc >= 8) {
                  rainbowArc = 0;
                  score += 25;
                  on.score(score, true);
                  sfx('magic', { vol: .55 });
                  fx.burst(CX, 190, { n: 40, shapes: ['star'], colours: COLS, speed: 300 });
                  shout(fx, W, CX, 180, 'Full Rainbow! +25', '#ffe27a', 18);
                }
              } else {
                lives--;
                combo = 0;
                rainbowArc = Math.max(0, rainbowArc - 2);
                on.note(hearts(lives));
                fx.shake(7);
                sfx('squish');
                fx.burst(CX, catchY, { n: 18, shapes: ['dot'], colours: [COLS[d.col], '#889'] });
                shout(fx, W, CX, catchY - 26, 'Wrong bucket!', '#fff', 14);
                if (lives < 1) {
                  over(score, caught > 25 ? 'What a dazzling sunshower!' : 'The buckets are all mixed up. Try another spin!');
                  break;
                } else sound.bad();
              }
            }
          }
        }

        // Sunshower sky
        sky(c, W, H, '#254a92', '#4c88d4', '#86c6f5');
        // Growing rainbow arch
        if (rainbowArc > 0) {
          c.globalAlpha = .2 + (rainbowArc / 8) * .6;
          for (let i = 0; i < 4; i++) {
            c.strokeStyle = COLS[i]; c.lineWidth = 10;
            c.beginPath(); c.arc(CX, 320, 175 - i * 11, Math.PI, Math.PI + Math.PI * (rainbowArc / 8)); c.stroke();
          }
          c.globalAlpha = 1;
        }

        // Smiling cloud spout at top
        draw(c, 'cloud', CX, 56, 46, '#fff');
        draw(c, 'cloud', CX - 44, 66, 28, '#eaf6ff');
        draw(c, 'cloud', CX + 44, 66, 28, '#eaf6ff');
        eyes(c, CX, 52, 11, 4.5, 0, .8, t);
        smile(c, CX, 60, 7);

        // Falling raindrops
        for (const d of drops) {
          c.save(); c.translate(d.x, d.y);
          const col = d.col === 9 ? COLS[Math.floor(t * 10) % 4] : COLS[d.col];
          c.fillStyle = col;
          c.beginPath(); c.moveTo(0, -18); c.quadraticCurveTo(15, 2, 0, 15); c.quadraticCurveTo(-15, 2, 0, -18); c.fill();
          c.globalAlpha = .5;
          draw(c, d.col === 9 ? 'star' : SHPS[d.col], 0, 2, 5.5, '#fff');
          c.globalAlpha = 1;
          c.restore();
        }

        // Carousel stand & wheel
        line(c, [[CX - 46, H], [CX, CY], [CX + 46, H]], '#ffffff50', 8);
        c.strokeStyle = '#ffffffcc'; c.lineWidth = 5;
        c.beginPath(); c.arc(CX, CY, WR, 0, 7); c.stroke();
        for (let i = 0; i < 4; i++) {
          const a = angle + i * Math.PI * .5 - Math.PI * .5;
          const bx = CX + Math.cos(a) * WR, by = CY + Math.sin(a) * WR;
          line(c, [[CX, CY], [bx, by]], '#ffffffaa', 4);
          c.save();
          c.translate(bx, by);
          const s = 1 + wob[i] * .22;
          c.scale(s, 1 / s);
          // Bucket body (always stays upright like a Ferris wheel!)
          c.fillStyle = COLS[i];
          c.beginPath(); c.moveTo(-22, -16); c.lineTo(22, -16); c.lineTo(17, 18); c.lineTo(-17, 18); c.closePath(); c.fill();
          box(c, -24, -19, 48, 7, 3, '#fff');
          c.globalAlpha = .45;
          draw(c, SHPS[i], 0, 2, 7.5, '#fff');
          c.globalAlpha = 1;
          c.restore();
        }
        dot(c, CX, CY, 16, '#ffe27a');
        dot(c, CX, CY, 8, '#fff');
        // Top catch arrow indicator
        c.fillStyle = '#ffffff99';
        c.beginPath(); c.moveTo(CX, CY - WR - 36); c.lineTo(CX - 8, CY - WR - 48); c.lineTo(CX + 8, CY - WR - 48); c.fill();
      },
    };
  },
};

// ---------- 10. Sky Ribbon
export const kite = {
  id: 'kite', look: .55, tip: 'Every wind chime stretches your ribbon tail and boosts your score multiplier!', name: 'Sky Ribbon', colour: '#ff70a6', back: '#49a6f0', blurb: 'Weave through cloud tunnels', pad: [['up', 'down']],
  how: 'Guide your ribbon kite through winding cloud tunnels! Grab hanging wind chimes to stretch your tail for higher multipliers. Drag or use Up and Down.',
  art: svg('<rect width="80" height="80" rx="16" fill="#52b6ff"/><path d="M52 16l16 20-16 20-16-20z" fill="#ff5f8f"/><path d="M52 16l16 20-16 4z" fill="#ffd84a"/><path d="M36 36q-10 8-14 20t-14 14" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="23" cy="54" r="4" fill="#ffe27a"/><circle cx="13" cy="64" r="4" fill="#7af0ff"/>'),
  make({ W, H, fx, on, over }) {
    const KX = 138, SEG = 18;
    let y = H / 2, vy = 0, dist = 0, score = 0, lives = 3, safe = 1.6;
    let bows = 3, chimes = [], gusts = [], walls = [], nextWX = 0, wallStep = 64, lastMid = H / 2;
    let tail = Array.from({ length: 16 }, (_, i) => [KX - i * 16, H / 2]);
    let aimY = null, distAcc = 0;

    const addWall = () => {
      const hard = Math.min(1, nextWX / 9000);
      const gap = Math.max(170, 265 - hard * 85);
      lastMid = clamp(lastMid + rnd(-72, 72), gap / 2 + 44, H - gap / 2 - 44);
      walls.push({ x: nextWX, mid: lastMid, gap });
      if (nextWX > 280 && Math.floor(nextWX / wallStep) % 4 === 0) {
        chimes.push({ x: nextWX, y: lastMid + rnd(-gap * .26, gap * .26), got: false, p: rnd(0, 6) });
      }
      if (nextWX > 400 && Math.floor(nextWX / wallStep) % 9 === 0) {
        gusts.push({ x: nextWX, y: lastMid, got: false });
      }
      nextWX += wallStep;
    };
    while (nextWX < W + 400) addWall();
    const mult = () => Math.min(5, 1 + Math.floor(bows / 3));
    const note = () => on.note(`${hearts(lives)}  ×${mult()}`);
    note();

    const boundsAt = (wx) => {
      for (let i = 0; i < walls.length - 1; i++) {
        const a = walls[i], b = walls[i + 1];
        if (wx >= a.x && wx <= b.x) {
          const k = (wx - a.x) / (b.x - a.x);
          const mid = a.mid + (b.mid - a.mid) * k;
          const gap = a.gap + (b.gap - a.gap) * k;
          return [mid - gap / 2, mid + gap / 2, mid];
        }
      }
      return [90, H - 90, H / 2];
    };

    const hurt = () => {
      if (safe > 0) return;
      lives--;
      bows = Math.max(1, bows - 3);
      note();
      safe = 1.8;
      fx.shake(8);
      sfx('bump');
      const [, , mid] = boundsAt(dist + KX);
      vy = (mid - y) * 3;
      fx.burst(KX, y, { n: 20, shapes: ['dot', 'star'], colours: ['#fff', '#ff70a6'] });
      shout(fx, W, KX + 26, y - 26, 'Cloud bump!', '#fff', 14);
      if (lives < 1) over(score, bows > 8 ? 'What a magnificent sky ribbon!' : 'Caught in a fluffy cloud bank!');
      else sound.bad();
    };

    return {
      get state() { return { score, lives, bows, mult: mult() }; },
      hover(_, py) { aimY = py; },
      down(_, py) { aimY = py; },
      move(_, py) { aimY = py; },
      up() { aimY = null; },
      press(k) { if (k === 'up' || k === 'down') aimY = null; },
      auto() {
        const [top, bot, mid] = boundsAt(dist + KX + 56);
        const ch = chimes.find((q) => !q.got && q.x - dist > KX && q.x - dist < KX + 180);
        let want = mid;
        if (ch && ch.y > top + 34 && ch.y < bot - 34) want = ch.y;
        aimY = clamp(want, top + 34, bot - 34);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);

        if (dt) {
          const spd = Math.min(270, 155 + dist * .009);
          dist += spd * dt;
          distAcc += spd * dt;
          if (distAcc >= 75) {
            distAcc -= 75;
            score += mult();
            on.score(score);
          }

          let ay = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
          if (ay) aimY = null;
          else if (aimY !== null) ay = clamp((aimY - y) / 42, -1, 1);
          vy += (ay * 330 - vy) * Math.min(1, dt * 9);
          y = clamp(y + vy * dt, 30, H - 30);

          // Update waving ribbon tail
          tail[0] = [KX - 14, y];
          for (let i = 1; i < tail.length; i++) {
            const p = tail[i - 1], q = tail[i];
            q[0] = p[0] - SEG;
            q[1] += (p[1] + Math.sin(t * 7 - i * .6) * 4 - q[1]) * Math.min(1, dt * 16);
          }

          while (nextWX < dist + W + 320) addWall();
          walls = walls.filter((w) => w.x > dist - 140);

          // Tunnel wall collision
          const [top, bot] = boundsAt(dist + KX);
          if (y - 16 < top || y + 16 > bot) hurt();

          // Chimes
          for (const ch of chimes) {
            const cx = ch.x - dist;
            if (!ch.got && Math.hypot(cx - KX, ch.y - y) < 34) {
              ch.got = true;
              bows = Math.min(15, bows + 1);
              const pts = 8 * mult();
              score += pts;
              on.score(score, true);
              note();
              sound.chime(bows);
              fx.burst(cx, ch.y, { n: 16, shapes: ['star'], colours: ['#ffe27a', '#ff70a6', '#7af0ff'] });
              shout(fx, W, cx, ch.y - 26, `Chime! +${pts}`, '#ffe27a', 14);
            }
          }
          chimes = chimes.filter((ch) => !ch.got && ch.x > dist - 40);

          // Breeze gusts
          for (const g of gusts) {
            const gx = g.x - dist;
            if (!g.got && Math.hypot(gx - KX, g.y - y) < 38) {
              g.got = true;
              score += 12 * mult();
              on.score(score, true);
              sfx('whoosh', { vol: .45 });
              fx.burst(gx, g.y, { n: 14, shapes: ['ring'], colours: ['#fff', '#7af0ff'] });
            }
          }
          gusts = gusts.filter((g) => !g.got && g.x > dist - 40);
        }

        // Sky
        sky(c, W, H, '#4ea8f5', '#9cd8ff', '#d6f0ff');

        // Cloud tunnel walls (top and bottom)
        const drawWall = (isTop) => {
          c.fillStyle = '#e6f4ff';
          c.beginPath();
          c.moveTo(-40, isTop ? -20 : H + 20);
          for (const w of walls) {
            const wx = w.x - dist, wy = isTop ? w.mid - w.gap / 2 : w.mid + w.gap / 2;
            c.lineTo(wx, wy);
          }
          c.lineTo(W + 100, isTop ? -20 : H + 20);
          c.fill();
          for (const w of walls) {
            const wx = w.x - dist, wy = isTop ? w.mid - w.gap / 2 : w.mid + w.gap / 2;
            if (wx < -60 || wx > W + 60) continue;
            dot(c, wx, wy + (isTop ? -12 : 12), 28, '#fff');
          }
        };
        drawWall(true);
        drawWall(false);

        // Gust rings
        for (const g of gusts) {
          const gx = g.x - dist;
          c.strokeStyle = '#ffffffaa'; c.lineWidth = 3;
          c.beginPath(); c.arc(gx, g.y, 16 + Math.sin(t * 8) * 3, 0, 7); c.stroke();
        }

        // Wind chimes
        for (const ch of chimes) {
          const cx = ch.x - dist;
          if (cx < -30 || cx > W + 30) continue;
          const sw = Math.sin(t * 4 + ch.p) * 3;
          box(c, cx - 12, ch.y - 14, 24, 5, 2, '#ffd23a');
          for (const s of [-7, 0, 7]) {
            line(c, [[cx + s, ch.y - 9], [cx + s + sw, ch.y + 10 + (s === 0 ? 5 : 0)]], '#ffe88a', 3.5);
          }
          draw(c, 'star', cx, ch.y - 18, 6, '#fff', t * 2);
        }

        // Ribbon tail & bows
        const visBows = Math.min(tail.length - 1, bows);
        const pts = tail.slice(0, visBows + 1);
        c.lineCap = 'round';
        line(c, pts, '#ffffffcc', 3.5);
        for (let i = 1; i <= visBows; i++) {
          const [bx, by] = tail[i];
          const col = ['#ff70a6', '#ffd84a', '#5ce1ff', '#72e88a'][i % 4];
          draw(c, 'star', bx, by, 7, col, t * 2 + i);
        }

        // Diamond kite
        if (safe <= 0 || Math.sin(t * 26) > -.3) {
          c.save();
          c.translate(KX, y);
          c.rotate(clamp(vy / 700, -.38, .38));
          c.fillStyle = '#ff5f8f';
          c.beginPath(); c.moveTo(22, 0); c.lineTo(0, -18); c.lineTo(-22, 0); c.lineTo(0, 18); c.closePath(); c.fill();
          c.fillStyle = '#ffd84a';
          c.beginPath(); c.moveTo(22, 0); c.lineTo(0, -18); c.lineTo(0, 0); c.closePath(); c.fill();
          c.fillStyle = '#5ce1ff';
          c.beginPath(); c.moveTo(0, 0); c.lineTo(-22, 0); c.lineTo(0, 18); c.closePath(); c.fill();
          eyes(c, 3, -2, 5, 3, .8, 0, t);
          smile(c, 3, 4, 3.5);
          c.restore();
        }
      },
    };
  },
};

// ---------- 11. Comet Catcher
export const starfall = {
  id: 'starfall', look: .55, tip: 'Catch stars near the tips of the crescent moon (or press Up/Down to tilt) to aim them right into the jars!', name: 'Comet Catcher', colour: '#ffd65c', back: '#12123d', blurb: 'Bounce stars into jars', pad: [['left', 'right'], ['up', 'down']],
  how: 'Slide your crescent moon basket left and right to bounce falling stars into the 3 glowing constellation jars! Catch near the tips or press Up/Down to tilt. Dodge sleepy grey rocks.',
  art: svg('<rect width="80" height="80" rx="16" fill="#16184c"/><path d="M18 54a24 24 0 0 0 44 0 18 18 0 0 1-44 0z" fill="#ffe27a"/><path d="M40 16l4 9 9 2-7 6 2 9-8-5-8 5 2-9-7-6 9-2z" fill="#7af0ff"/><rect x="8" y="14" width="16" height="22" rx="5" fill="#ffffff30" stroke="#ffd84a" stroke-width="2.5"/><rect x="56" y="14" width="16" height="22" rx="5" fill="#ffffff30" stroke="#ff8fc4" stroke-width="2.5"/>'),
  make({ W, H, fx, on, over }) {
    const PY = H - 64;
    let px = W / 2, tilt = 0, aimX = null, squash = 0;
    let stars = [], jars = [], score = 0, lives = 4, round = 1, spawnT = .7;
    const bgStars = Array.from({ length: 42 }, () => [rnd(10, W - 10), rnd(10, H - 10), rnd(1, 2.5)]);

    const buildJars = () => {
      jars = [
        { x: 66, y: 206, col: '#7af0ff', fill: 0, max: 4, glow: 0 },
        { x: W / 2, y: 112, col: '#ffe27a', fill: 0, max: 4, glow: 0 },
        { x: W - 66, y: 206, col: '#ff8fc4', fill: 0, max: 4, glow: 0 },
      ];
    };
    buildJars();
    on.note(hearts(lives));

    const spawnStar = () => {
      const rock = Math.random() < Math.min(.26, .12 + round * .03);
      const comet = !rock && Math.random() < .2;
      stars.push({
        x: rnd(92, W - 92), y: -18,
        vx: rnd(-38, 38), vy: rnd(80, 120) + round * 10,
        k: rock ? 'rock' : comet ? 'comet' : 'star',
        bounced: 0, col: comet ? '#ff8fc4' : pick(['#ffe27a', '#7af0ff', '#a8ff9e']),
        a: rnd(0, 6),
      });
    };

    return {
      get state() { return { score, lives, round }; },
      hover(x) { aimX = x; },
      down(x, y) { aimX = x; if (y < H - 140) tilt = clamp((x - px) / 140, -.45, .45); },
      move(x) { aimX = x; },
      up() { aimX = null; },
      press(k) {
        if (k === 'left' || k === 'right') aimX = null;
        if (k === 'up' || k === 'jump') squash = 1;
      },
      auto() {
        const s = stars.filter((q) => q.k !== 'rock' && q.vy > 0).sort((a, b) => b.y - a.y)[0];
        if (!s) return;
        const j = jars.find((q) => q.fill < q.max) ?? jars[1];
        // Aim crescent bounce toward the target jar
        const wantAng = clamp(Math.atan2(j.x - s.x, PY - j.y) * .82, -.68, .68);
        const offset = clamp(-wantAng * 44, -36, 36);
        aimX = clamp(s.x + offset, 64, W - 64);
        tilt = clamp(wantAng * .45, -.42, .42);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        squash *= Math.max(0, 1 - dt * 9);

        if (dt) {
          const dx = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
          if (dx) { px += dx * 430 * dt; aimX = null; }
          else if (aimX !== null) px += clamp((aimX - px) * 12, -520, 520) * dt;
          px = clamp(px, 60, W - 60);

          const dtilt = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
          if (dtilt) tilt = clamp(tilt + dtilt * 1.9 * dt, -.48, .48);
          else tilt *= Math.max(0, 1 - dt * 3.5);

          spawnT -= dt;
          if (spawnT <= 0 && stars.length < 5 + round) {
            spawnStar();
            spawnT = Math.max(.75, 1.75 - round * .12);
          }

          for (const j of jars) j.glow = Math.max(0, j.glow - dt * 2.5);

          for (const s of [...stars]) {
            s.vy += (s.bounced ? 420 : 140) * dt;
            s.x += s.vx * dt;
            s.y += s.vy * dt;
            s.a += dt * 3.5;

            if (s.x < 16) { s.x = 16; s.vx = Math.abs(s.vx) * .9; }
            if (s.x > W - 16) { s.x = W - 16; s.vx = -Math.abs(s.vx) * .9; }
            if (s.y < 14 && s.vy < 0) { s.y = 14; s.vy = Math.abs(s.vy) * .7; }

            // Bounce off crescent moon basket
            if (s.vy > 0 && s.y > PY - 22 && s.y < PY + 18 && Math.abs(s.x - px) < 62) {
              if (s.k === 'rock') {
                stars.splice(stars.indexOf(s), 1);
                fx.shake(7);
                sfx('bump');
                fx.burst(s.x, PY, { n: 14, shapes: ['dot'], colours: ['#8c8ea8', '#fff'] });
                shout(fx, W, px, PY - 34, 'Sleepy rock!', '#cfd4f0', 13);
                continue;
              }
              const off = clamp((s.x - px) / 56, -1, 1);
              const launchAng = off * .85 + tilt * .95;
              const speed = 670 + squash * 55;
              s.vx = Math.sin(launchAng) * speed;
              s.vy = -Math.cos(launchAng) * speed;
              s.y = PY - 22;
              s.bounced++;
              squash = 1;
              sfx('boing', { vol: .45, rate: 1.15 });
              fx.burst(s.x, PY - 12, { n: 8, shapes: ['star'], colours: ['#ffe27a', '#fff'], speed: 120 });
            }

            // Check jar capture (once bounced or falling into jar)
            if (s.k !== 'rock' && s.bounced > 0) {
              for (const j of jars) {
                const jd = Math.hypot(s.x - j.x, s.y - j.y);
                if (jd < 95 && jd > 1) {
                  s.vx += (j.x - s.x) / jd * 160 * dt;
                  s.vy += (j.y - s.y) / jd * 160 * dt;
                }
                if (jd < 48) {
                  stars.splice(stars.indexOf(s), 1);
                  j.fill = Math.min(j.max, j.fill + 1);
                  j.glow = 1;
                  const pts = (s.k === 'comet' ? 30 : 15) + (s.bounced > 1 ? 10 : 0);
                  score += pts;
                  on.score(score, true);
                  sfx('twinkle', { rate: 1 + j.fill * .1 });
                  fx.burst(j.x, j.y, { n: 18, shapes: ['star'], colours: [j.col, '#fff'] });
                  shout(fx, W, j.x, j.y - 36, s.k === 'comet' ? `Comet! +${pts}` : `Jarred! +${pts}`, j.col, 14);
                  if (jars.every((q) => q.fill >= q.max)) {
                    round++;
                    score += 80;
                    lives = Math.min(4, lives + 1);
                    on.score(score, true);
                    on.note(hearts(lives));
                    sfx('level-up');
                    sound.good();
                    fx.burst(W / 2, H / 2 - 40, { n: 55, shapes: ['star'], colours: ['#ffe27a', '#7af0ff', '#ff8fc4'], speed: 340 });
                    fx.words(W / 2, H / 2 - 40, `Constellation ${round}! +80`, '#ffe27a', 21);
                    buildJars();
                  }
                  break;
                }
              }
            }

            // Missed star
            if (s.y > H + 24) {
              stars.splice(stars.indexOf(s), 1);
              if (s.k !== 'rock') {
                lives--;
                on.note(hearts(lives));
                fx.shake(6);
                sfx('lose-gently', { vol: .4 });
                if (lives < 1) {
                  over(score, round > 2 ? `You lit up ${round - 1} whole constellations!` : 'The night sky twinkles back at you.');
                  break;
                }
              }
            }
          }
        }

        // Midnight starry sky
        sky(c, W, H, '#0b0e30', '#1d1f5c', '#2c2772');
        for (const [sx, sy, sr] of bgStars) {
          c.globalAlpha = .35 + .55 * Math.sin(t * 2 + sx);
          dot(c, sx, sy, sr, '#fff');
        }
        c.globalAlpha = 1;

        // Constellation lines connecting jars
        c.strokeStyle = '#ffffff22'; c.lineWidth = 2; c.setLineDash([5, 6]);
        line(c, jars.map((j) => [j.x, j.y]), '#ffffff2a', 2);
        c.setLineDash([]);

        // Constellation jars
        for (const j of jars) {
          c.save(); c.translate(j.x, j.y);
          if (j.glow > 0 || j.fill >= j.max) {
            c.globalAlpha = .25 + j.glow * .35;
            dot(c, 0, 0, 44, j.col);
            c.globalAlpha = 1;
          }
          // Glass jar
          box(c, -24, -28, 48, 56, 14, '#ffffff22');
          const fh = (j.fill / j.max) * 46;
          if (fh > 0) box(c, -20, 24 - fh, 40, fh, 10, j.col + 'cc');
          c.strokeStyle = j.fill >= j.max ? '#fff' : j.col; c.lineWidth = 3;
          c.beginPath(); c.roundRect(-24, -28, 48, 56, 14); c.stroke();
          box(c, -16, -34, 32, 8, 3, '#c89258');
          words(c, `${j.fill}/${j.max}`, 0, 40, 12, j.col);
          c.restore();
        }

        // Falling stars, comets, rocks
        for (const s of stars) {
          if (s.k === 'rock') {
            dot(c, s.x, s.y, 15, '#6d708e');
            dot(c, s.x - 4, s.y - 4, 5, '#8c90b2');
            line(c, [[s.x - 6, s.y], [s.x - 2, s.y]], '#1d2350', 2);
            line(c, [[s.x + 2, s.y], [s.x + 6, s.y]], '#1d2350', 2);
          } else {
            if (s.k === 'comet') {
              c.globalAlpha = .35;
              line(c, [[s.x, s.y], [s.x - s.vx * .08, s.y - s.vy * .08]], s.col, 10);
              c.globalAlpha = 1;
            }
            draw(c, 'star', s.x, s.y, s.k === 'comet' ? 16 : 13, s.col, s.a);
            dot(c, s.x, s.y, 4, '#fff');
          }
        }

        // Crescent moon basket
        c.save();
        c.translate(px, PY + squash * 6);
        c.rotate(tilt);
        c.fillStyle = '#ffe27a';
        c.beginPath();
        c.arc(0, -14, 54, .28, Math.PI - .28, false);
        c.arc(0, -34, 50, Math.PI - .42, .42, true);
        c.closePath();
        c.fill();
        eyes(c, 0, 22, 8, 3.2, 0, -.5, t);
        smile(c, 0, 27, 4);
        c.restore();
      },
    };
  },
};

// ---------- 12. Cloud Hopper Jet
export const thunder = {
  id: 'thunder', look: .6, tip: 'You can double-jump in mid-air with your jet-boots! Hold Down to drop fast onto lower clouds.', name: 'Cloud Hopper Jet', colour: '#ffe04a', back: '#24306e', blurb: 'Double-jump thunderheads', pad: [['down'], ['jump']],
  how: 'Run and leap across thunderhead clouds! Tap Space or the screen to jump, and tap again in mid-air to jet-boost over lightning zaps. Grab sunbeams for points!',
  art: svg('<rect width="80" height="80" rx="16" fill="#2a387c"/><g fill="#d6e4ff"><circle cx="22" cy="64" r="14"/><circle cx="42" cy="58" r="17"/><circle cx="62" cy="64" r="14"/></g><path d="M58 24l-8 16h8l-6 14 14-18h-8z" fill="#ffe04a"/><circle cx="28" cy="34" r="11" fill="#ff9ac4"/><path d="M23 24c-2-10 4-11 4-1zM31 23c1-10 7-8 4 1z" fill="#ff9ac4"/><circle cx="31" cy="33" r="2" fill="#1d2350"/><rect x="18" y="42" width="14" height="6" rx="3" fill="#ff6652"/>'),
  make({ W, H, fx, on, over }) {
    const RX = 114, GRAV = 1280;
    let y = 370, vy = 0, jumps = 2, coyote = 0, buf = 0, onGround = false;
    let dist = 0, score = 0, lives = 3, safe = 1.6, sunburst = 0, runPhase = 0;
    let plats = [], beams = [], nextX = 0, platCount = 0;

    const addCloud = (first = false) => {
      platCount++;
      const hard = Math.min(1, platCount / 28);
      const w = first ? 340 : rnd(135, 250 - hard * 35);
      const py = first ? 440 : clamp((plats.at(-1)?.y ?? 420) + rnd(-95, 95), 255, H - 96);
      const zap = !first && w > 155 && Math.random() < .42 + hard * .25 ? { ox: w * rnd(.45, .75), phase: rnd(0, 6), hit: false } : null;
      plats.push({ x: nextX, y: py, w, zap });
      // Sunbeams along an arc above cloud
      for (let i = 0; i < 3; i++) {
        beams.push({ x: nextX + 35 + i * 42, y: py - 46 - (zap && i === 1 ? 46 : 0), got: false, super: false });
      }
      if (!first && platCount % 9 === 0) {
        beams.push({ x: nextX + w / 2, y: py - 108, got: false, super: true });
      }
      nextX += w + (first ? 75 : rnd(68, 128 + hard * 38));
    };
    addCloud(true);
    while (nextX < W + 450) addCloud();
    on.note(hearts(lives));

    const doJump = () => {
      if (coyote > 0 || jumps > 0) {
        const first = coyote > 0 || jumps === 2;
        vy = first ? -525 : -475;
        coyote = 0;
        jumps = first ? 1 : 0;
        onGround = false;
        buf = 0;
        sfx(first ? 'jump' : 'whoosh', { vol: .5, rate: first ? 1.15 : 1.35 });
        fx.burst(RX, y + 18, { n: first ? 8 : 16, shapes: first ? ['dot'] : ['ring', 'star'], colours: first ? ['#fff'] : ['#ffe04a', '#ff8fc4', '#7af0ff'], speed: 140 });
      }
    };

    const hurt = (msg, lift = false) => {
      if (safe > 0) return;
      lives--;
      on.note(hearts(lives));
      safe = 1.9;
      fx.shake(8);
      sfx('bump');
      fx.burst(RX, y, { n: 22, shapes: ['star'], colours: ['#ffe04a', '#fff'] });
      shout(fx, W, RX + 20, y - 34, msg, '#fff', 14);
      if (lift) {
        const nextP = plats.find((p) => p.x + p.w - dist > RX + 10) ?? plats[0];
        y = (nextP?.y ?? 360) - 80;
        vy = -240;
        jumps = 1;
      }
      if (lives < 1) over(score, platCount > 18 ? 'Faster than a flash of lightning!' : 'Soft landing on a fluffy cloud!');
      else sound.bad();
    };

    return {
      get state() { return { score, lives, platCount, jumps }; },
      down() { buf = .12; doJump(); },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') { buf = .12; doJump(); } },
      auto() {
        const cur = plats.find((p) => RX >= p.x - dist - 14 && RX <= p.x + p.w - dist + 14);
        const nextP = plats.find((p) => p.x - dist > RX + 8);
        if (onGround && cur) {
          const edgeDist = cur.x + cur.w - dist - RX;
          const zapDist = cur.zap ? cur.x + cur.zap.ox - dist - RX : 999;
          if (edgeDist < 42 || (zapDist > 0 && zapDist < 68)) doJump();
        } else if (!onGround && jumps > 0 && vy > 40) {
          if (y > (nextP?.y ?? 380) - 18 || y > H - 120) doJump();
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        safe = Math.max(0, safe - dt);
        sunburst = Math.max(0, sunburst - dt);
        coyote = Math.max(0, coyote - dt);
        buf = Math.max(0, buf - dt);

        if (dt) {
          const spd = Math.min(340, 205 + platCount * 3.5) * (sunburst > 0 ? 1.25 : 1);
          dist += spd * dt;
          runPhase += spd * dt * .06;
          if (Math.random() < dt * 3) { score++; on.score(score); }

          const prevY = y;
          const fastDrop = keys.has('down') && !onGround;
          vy += GRAV * (fastDrop ? 2.1 : 1) * dt;
          y += vy * dt;

          onGround = false;
          for (const p of plats) {
            const px = p.x - dist;
            if (RX > px - 12 && RX < px + p.w + 12 && vy >= 0 && prevY + 20 <= p.y + 8 && y + 20 >= p.y) {
              y = p.y - 20;
              vy = 0;
              onGround = true;
              coyote = .11;
              jumps = 2;
              if (buf > 0) doJump();
            }
            // Lightning zap on cloud
            if (p.zap && !p.zap.hit) {
              const zx = px + p.zap.ox;
              if (Math.abs(zx - RX) < 20 && y + 20 > p.y - 44 && y - 16 < p.y) {
                if (sunburst > 0) {
                  p.zap.hit = true;
                  score += 20;
                  on.score(score, true);
                  sfx('sparkle');
                  fx.burst(zx, p.y - 22, { n: 20, shapes: ['star'], colours: ['#ffe04a', '#fff'] });
                  shout(fx, W, zx, p.y - 46, 'Zapped back! +20', '#ffe04a', 14);
                } else {
                  hurt('Zap!');
                }
              }
            }
          }

          if (y > H + 30) hurt('Cloud slip!', true);

          while (nextX < dist + W + 400) addCloud();
          plats = plats.filter((p) => p.x + p.w - dist > -120);

          for (const b of beams) {
            const bx = b.x - dist;
            if (!b.got && Math.hypot(bx - RX, b.y - y) < 34) {
              b.got = true;
              if (b.super) {
                sunburst = 5.5;
                score += 25;
                sfx('power-up');
                shout(fx, W, bx, b.y - 26, 'Sunburst Jet! +25', '#ffe04a', 15);
              } else {
                score += 5;
                sfx('star', { vol: .4 });
              }
              on.score(score, b.super);
              fx.burst(bx, b.y, { n: b.super ? 24 : 10, shapes: ['star'], colours: ['#ffe04a', '#fff'] });
            }
          }
          beams = beams.filter((b) => !b.got && b.x - dist > -40);
        }

        // Dynamic storm-to-sunshine sky
        const sunK = sunburst > 0 ? 1 : (Math.sin(dist / 3600) + 1) * .35;
        sky(c, W, H,
          `rgb(${Math.round(36 + sunK * 80)},${Math.round(48 + sunK * 120)},${Math.round(118 + sunK * 115)})`,
          `rgb(${Math.round(84 + sunK * 150)},${Math.round(98 + sunK * 110)},${Math.round(168 + sunK * 60)})`);
        for (let i = 0; i < 6; i++) {
          draw(c, 'cloud', ((i * 140 - dist * .15) % (W + 140) + W + 140) % (W + 140) - 70, 80 + i * 56, 26 + i % 3 * 8, '#ffffff22');
        }

        // Thunderhead platforms
        for (const p of plats) {
          const px = p.x - dist;
          if (px > W + 60) continue;
          box(c, px, p.y, p.w, 34, 16, '#8c9ec8');
          box(c, px + 6, p.y + 4, p.w - 12, 24, 12, '#d8e6ff');
          for (let q = 14; q < p.w - 10; q += 28) dot(c, px + q, p.y + 2, 16, '#eef6ff');
          if (p.zap && !p.zap.hit) {
            const zx = px + p.zap.ox, jitter = Math.sin(t * 36 + p.zap.phase) * 3;
            c.globalAlpha = .35; dot(c, zx, p.y - 20, 22, '#ffe04a'); c.globalAlpha = 1;
            line(c, [[zx + jitter, p.y - 44], [zx - 7, p.y - 24], [zx + 6, p.y - 22], [zx - jitter, p.y - 2]], '#ffe04a', 5);
            line(c, [[zx + jitter, p.y - 44], [zx - 7, p.y - 24], [zx + 6, p.y - 22], [zx - jitter, p.y - 2]], '#fff', 2);
          }
        }

        // Sunbeams
        for (const b of beams) {
          const bx = b.x - dist;
          if (bx < -30 || bx > W + 30) continue;
          if (b.super) {
            c.globalAlpha = .35; dot(c, bx, b.y, 24 + Math.sin(t * 8) * 3, '#ffe04a'); c.globalAlpha = 1;
            draw(c, 'star', bx, b.y, 16, '#ffe04a', t * 3);
            dot(c, bx, b.y, 6, '#fff');
          } else {
            draw(c, 'star', bx, b.y + Math.sin(t * 5 + b.x) * 4, 10, '#ffe878', t * 2);
          }
        }

        // Jet-boot runner bunny
        if (safe <= 0 || Math.sin(t * 26) > -.3) {
          c.save();
          c.translate(RX, y);
          if (sunburst > 0) {
            c.globalAlpha = .35; dot(c, 0, 0, 32 + Math.sin(t * 14) * 3, '#ffe04a'); c.globalAlpha = 1;
          }
          const stride = onGround ? Math.sin(runPhase) * 8 : 5;
          // Jet boots
          box(c, -10 + stride, 10, 12, 10, 4, '#ff6652');
          box(c, -2 - stride, 10, 12, 10, 4, '#ff8a5c');
          if (!onGround && vy < 0) {
            oval(c, -4, 24, 5, 9, '#ffe04a');
          }
          // Fluttering scarf
          c.strokeStyle = '#5ce1ff'; c.lineWidth = 4.5; c.lineCap = 'round';
          c.beginPath(); c.moveTo(-4, 2); c.quadraticCurveTo(-18, -2 + Math.sin(t * 18) * 4, -28, 4); c.stroke();
          // Body & ears
          oval(c, 0, 0, 15, 14, '#ffb3d6');
          oval(c, -5, -18, 4.5, 11, '#ffb3d6', -.25);
          oval(c, 4, -18, 4.5, 11, '#ffb3d6', .15);
          eyes(c, 6, -3, 4.2, 3, .8, clamp(vy / 400, -1, 1), t);
          smile(c, 7, 3, 3.5);
          c.restore();
        }
      },
    };
  },
};

export const ROOM7 = [balloon, paperplane, rainbow, kite, starfall, thunder];
