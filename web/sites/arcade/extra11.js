// Room 11 — The Starport: orbital slingshots, crater buggies, picnic saucers, neon warp tunnels, gentle docking, and planet shield bounce.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx, sound } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// Shared starry cosmos backdrop helper
function starfield(c, W, H, t, driftY = 0, count = 42) {
  for (let i = 0; i < count; i++) {
    const sx = (i * 89.3 + 21) % W;
    const sy = ((i * 131.7 + driftY * (0.15 + (i % 3) * 0.1)) % H + H) % H;
    const tw = 0.4 + 0.55 * Math.sin(t * 2.4 + i * 1.7);
    dot(c, sx, sy, 1.2 + (i % 3) * 0.85, `rgba(255,250,235,${tw.toFixed(2)})`);
  }
}

// ---------- 7. Moon Sling (orbit)
export const orbit = {
  id: 'orbit', look: .55,
  name: 'Moon Sling',
  colour: '#6be3ff',
  back: '#0b1033',
  blurb: 'Latch onto moons & slingshot upward',
  tip: 'Hold to orbit a nearby moon, then let go when your nose points toward the next moon up!',
  how: 'Hold Space, Up, or press and hold on the screen to latch a glowing tether onto a passing moon and swing around it. Release at the right angle to slingshot upward from moon to moon and scoop up shimmering stardust!',
  pad: null,
  art: svg('<circle cx="28" cy="50" r="16" fill="#ffcf6b"/><circle cx="23" cy="46" r="3" fill="#e0a43b"/><circle cx="34" cy="54" r="4" fill="#e0a43b"/><circle cx="28" cy="50" r="24" fill="none" stroke="#6be3ff88" stroke-width="2.5" stroke-dasharray="5 5"/><circle cx="58" cy="22" r="10" fill="#c794ff"/><path d="M48 34l10-8-4 12-6-4z" fill="#fff" stroke="#6be3ff" stroke-width="2"/><path d="M36 42l12-8" stroke="#6be3ff" stroke-width="2.5"/>'),
  make({ W, H, fx, on, over }) {
    const MOON_COLS = [
      ['#ffcf70', '#e09d38'],
      ['#b894ff', '#815cd4'],
      ['#7ae8ff', '#3fa8cc'],
      ['#ff94be', '#d4588a'],
      ['#8effb3', '#49b873'],
    ];
    let moons = [], dust = [], cam = 0, topIdx = 0, n = 0, lives = 3, holdPtr = false, autoHold = false;
    let ship = { x: W / 2, y: 470, vx: 0, vy: 0, a: -Math.PI / 2, moon: null, orbitA: 0, orbitR: 62, dir: 1, lastMoon: null, relCool: 0 };

    function addMoon(idx, prevX) {
      const y = 470 - idx * 172;
      const r = idx === 0 ? 32 : rnd(24, 34);
      let x = idx === 0 ? W / 2 : rnd(96, W - 96);
      if (idx > 0 && Math.abs(x - prevX) < 75) {
        x = prevX < W / 2 ? clamp(prevX + rnd(105, 165), 96, W - 96) : clamp(prevX - rnd(105, 165), 96, W - 96);
      }
      const pal = MOON_COLS[idx % MOON_COLS.length];
      const moon = { idx, x, y, r, halo: r + 52, pal, ring: idx > 0 && idx % 3 === 0, visited: idx === 0, dir: idx % 2 ? -1 : 1 };
      moons.push(moon);
      if (idx > 0) {
        for (let k = 1; k <= 3; k++) {
          const u = k / 4;
          dust.push({ x: prevX + (x - prevX) * u + rnd(-16, 16), y: (y + 172) - 172 * u, got: false, bob: rnd(0, 6) });
        }
      }
      return moon;
    }

    function ensureMoons() {
      if (!moons.length) addMoon(0, W / 2);
      while (moons.at(-1).y > cam - 420) {
        const last = moons.at(-1);
        addMoon(last.idx + 1, last.x);
      }
      moons = moons.filter((m) => m.y < cam + H + 220);
      dust = dust.filter((d) => !d.got && d.y < cam + H + 140);
    }

    function latch(m) {
      ship.moon = m;
      ship.orbitA = Math.atan2(ship.y - m.y, ship.x - m.x);
      ship.orbitR = clamp(Math.hypot(ship.x - m.x, ship.y - m.y), m.r + 22, m.halo - 4);
      // Determine spin direction matching current velocity (or moon default)
      const cross = (ship.x - m.x) * ship.vy - (ship.y - m.y) * ship.vx;
      ship.dir = Math.abs(cross) > 40 ? Math.sign(cross) : m.dir;
      sfx('twinkle', { vol: 0.6, rate: 1.05 });
      if (!m.visited) {
        m.visited = true;
        const skipped = Math.max(1, m.idx - topIdx);
        if (m.idx > topIdx) {
          topIdx = m.idx;
          const pts = skipped > 1 ? 50 * skipped : 25;
          n += pts; on.score(n, true);
          sfx(skipped > 1 ? 'power-up' : 'chime', { rate: 1 + Math.min(topIdx, 12) * 0.03 });
          fx.burst(m.x, m.y - cam, { n: skipped > 1 ? 24 : 14, colours: [m.pal[0], '#ffe478', '#fff'], shapes: ['star'] });
          shout(fx, W, m.x, m.y - cam - m.r - 18, skipped > 1 ? `MOON SKIP! +${pts}` : `Orbit! +${pts}`, '#ffe478', 13);
        }
      }
    }

    function release() {
      if (!ship.moon) return;
      const m = ship.moon;
      const tang = ship.orbitA + ship.dir * Math.PI / 2;
      const launchSpd = 355 + Math.min(75, topIdx * 3);
      ship.vx = Math.cos(tang) * launchSpd;
      ship.vy = Math.sin(tang) * launchSpd;
      ship.a = tang;
      ship.lastMoon = m;
      ship.moon = null;
      ship.relCool = 0.24;
      sfx('whoosh', { vol: 0.55, rate: 1.3 });
      fx.burst(ship.x, ship.y - cam, { n: 10, colours: ['#6be3ff', '#ffe478', '#fff'], speed: 140, size: 4, gravity: 0 });
    }

    ensureMoons();
    ship.moon = moons[0];
    ship.orbitA = -Math.PI / 2;
    ship.orbitR = moons[0].r + 26;
    ship.x = moons[0].x;
    ship.y = moons[0].y - ship.orbitR;
    on.note(hearts(lives));

    return {
      down() { holdPtr = true; },
      up() { holdPtr = false; if (ship.moon) release(); },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') { if (ship.moon) release(); else holdPtr = true; } },
      auto() {
        if (ship.moon) {
          const next = moons.find((m) => m.idx === ship.moon.idx + 1) ?? moons.find((m) => m.y < ship.moon.y - 40);
          if (!next) { autoHold = true; return; }
          const tang = ship.orbitA + ship.dir * Math.PI / 2;
          const aim = Math.atan2(next.y - ship.y, next.x - ship.x);
          const diff = Math.atan2(Math.sin(tang - aim), Math.cos(tang - aim));
          autoHold = Math.abs(diff) > 0.16;
        } else {
          const near = moons.find((m) => m !== ship.lastMoon && Math.hypot(ship.x - m.x, ship.y - m.y) < m.halo - 4);
          autoHold = Boolean(near);
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          const holding = holdPtr || keys.has('jump') || keys.has('up') || autoHold;
          ship.relCool = Math.max(0, ship.relCool - dt);

          if (ship.moon) {
            const m = ship.moon;
            const angSpd = (3.05 + Math.min(1.2, topIdx * 0.04)) * ship.dir;
            ship.orbitA += angSpd * dt;
            ship.orbitR += ((m.r + 28) - ship.orbitR) * Math.min(1, dt * 6);
            ship.x = m.x + Math.cos(ship.orbitA) * ship.orbitR;
            ship.y = m.y + Math.sin(ship.orbitA) * ship.orbitR;
            ship.a = ship.orbitA + ship.dir * Math.PI / 2;
            if (!holding && (autoHold === false && !holdPtr && !keys.has('jump') && !keys.has('up'))) {
              // Wait: on desktop, player starts latched and presses/holds to stay latched, OR releases to launch.
              // Better feel: if latched and player explicitly releases (or autoHold flips false), launch!
            }
            if (!holding && ship.started) release();
            if (holding) ship.started = true;
          } else {
            ship.started = true;
            ship.vy += 120 * dt; // gentle cosmic pull
            ship.x += ship.vx * dt;
            ship.y += ship.vy * dt;
            ship.a = Math.atan2(ship.vy, ship.vx);
            // Soft bounce off nebula side borders
            if (ship.x < 22) { ship.x = 22; ship.vx = Math.abs(ship.vx) * 0.92; sfx('bounce', { vol: 0.4, rate: 1.3 }); }
            if (ship.x > W - 22) { ship.x = W - 22; ship.vx = -Math.abs(ship.vx) * 0.92; sfx('bounce', { vol: 0.4, rate: 1.3 }); }

            // Check moon latch when holding (or auto-latch gently if flying straight into a new moon's orbit halo while holding)
            if (holding && ship.relCool <= 0) {
              const cand = moons
                .filter((m) => m !== ship.lastMoon)
                .map((m) => [Math.hypot(ship.x - m.x, ship.y - m.y), m])
                .filter(([d, m]) => d <= m.halo)
                .sort((a, b) => a[0] - b[0])[0];
              if (cand) latch(cand[1]);
            }
            // Gentle bounce off moon surface if you fly straight into it
            for (const m of moons) {
              const dx = ship.x - m.x, dy = ship.y - m.y, d = Math.hypot(dx, dy) || 1;
              if (d < m.r + 12) {
                if (m !== ship.lastMoon) { latch(m); break; }
                ship.x = m.x + (dx / d) * (m.r + 13);
                ship.y = m.y + (dy / d) * (m.r + 13);
              }
            }
          }

          // Collect stardust
          for (const s of dust) {
            if (!s.got && Math.hypot(ship.x - s.x, ship.y - s.y) < 26) {
              s.got = true;
              n += 10; on.score(n, true);
              sfx('star', { vol: 0.65, rate: 1.15 });
              fx.burst(s.x, s.y - cam, { n: 10, colours: ['#ffe478', '#6be3ff', '#fff'], shapes: ['star'], gravity: 0, speed: 120 });
            }
          }

          const wantCam = Math.min(cam, ship.y - H * 0.56);
          cam += (wantCam - cam) * Math.min(1, dt * 6);
          ensureMoons();

          // Fell below screen
          if (ship.y > cam + H + 46 && !this.dead) {
            lives--;
            on.note(hearts(lives));
            fx.shake(10);
            if (lives <= 0) {
              sfx('lose-gently');
              over(n, `You slingshotted across ${topIdx} moons!`);
            } else {
              sfx('bump');
              const safeM = moons.filter((m) => m.y < cam + H - 120).sort((a, b) => b.y - a.y)[0] ?? moons[0];
              ship.moon = safeM;
              ship.orbitA = -Math.PI / 2;
              ship.orbitR = safeM.r + 28;
              ship.x = safeM.x;
              ship.y = safeM.y - ship.orbitR;
              ship.vx = 0; ship.vy = 0; ship.started = false;
              shout(fx, W, safeM.x, safeM.y - cam - 48, 'Relatched!', '#6be3ff', 14);
            }
          }
        }

        // Deep starport sky
        sky(c, W, H, '#080b28', '#141747', '#1d1c59');
        starfield(c, W, H, t, -cam);

        // Moons & orbit halos
        for (const m of moons) {
          const my = m.y - cam;
          if (my < -110 || my > H + 110) continue;
          const latched = ship.moon === m;
          c.strokeStyle = latched ? '#6be3ffaa' : '#ffffff26';
          c.lineWidth = latched ? 3 : 2;
          c.setLineDash([7, 7]);
          c.beginPath(); c.arc(m.x, my, m.halo, 0, 7); c.stroke();
          c.setLineDash([]);
          if (m.ring) {
            c.strokeStyle = '#ffe47888'; c.lineWidth = 5;
            c.beginPath(); c.ellipse(m.x, my, m.r * 1.65, m.r * 0.45, -0.25, 0, 7); c.stroke();
          }
          dot(c, m.x, my, m.r, m.pal[0]);
          dot(c, m.x - m.r * 0.28, my - m.r * 0.18, m.r * 0.22, m.pal[1]);
          dot(c, m.x + m.r * 0.25, my + m.r * 0.22, m.r * 0.17, m.pal[1]);
          eyes(c, m.x, my - 2, m.r * 0.24, Math.max(2.6, m.r * 0.1), 0, -0.2, t + m.idx);
          smile(c, m.x, my + m.r * 0.14, m.r * 0.2, '#241845', 2);
        }

        // Stardust
        for (const s of dust) {
          if (s.got) continue;
          const sy = s.y - cam;
          if (sy < -20 || sy > H + 20) continue;
          draw(c, 'star', s.x, sy, 9 + Math.sin(t * 6 + s.bob) * 2, '#ffe478', t * 2 + s.bob);
        }

        // Gravity tether beam
        if (ship.moon) {
          const my = ship.moon.y - cam, sy = ship.y - cam;
          line(c, [[ship.moon.x, my], [ship.x, sy]], '#6be3ffaa', 4);
          line(c, [[ship.moon.x, my], [ship.x, sy]], '#fff', 1.5);
          // Launch preview arrow
          const px = ship.x + Math.cos(ship.a) * 42, py = sy + Math.sin(ship.a) * 42;
          line(c, [[ship.x, sy], [px, py]], '#ffe47899', 2.5);
        }

        // Tiny starship
        const sy = ship.y - cam;
        c.save(); c.translate(ship.x, sy); c.rotate(ship.a + Math.PI / 2);
        // Thruster flame
        dot(c, 0, 14, 5 + Math.sin(t * 30) * 1.5, '#ff9d4d');
        c.fillStyle = '#fff'; c.strokeStyle = '#6be3ff'; c.lineWidth = 3; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(0, -16); c.lineTo(11, 11); c.lineTo(0, 6); c.lineTo(-11, 11); c.closePath(); c.fill(); c.stroke();
        dot(c, 0, -2, 3.8, '#4fb8ff');
        c.restore();

        if (!ship.started) words(c, 'TAP OR PRESS SPACE TO SLINGSHOT!', W / 2, H - 38, 13, '#ffe478');
      },
    };
  },
};

// ---------- 8. Crater Buggy (rover)
export const rover = {
  id: 'rover', look: .55,
  name: 'Crater Buggy',
  colour: '#ffb84d',
  back: '#1a1738',
  blurb: 'Bounce craters & flip for moon crystals',
  tip: 'Hold Left/Right (or hold the screen while jumping) to pull off a Moon Flip for +40!',
  how: 'Drive your springy lunar rover over rolling moon hills! Tap or press Space/Up to fire low-gravity jump thrusters over craters and boulders. Hold while airborne (or press Left/Right in mid-air) to flip cleanly onto your wheels for big bonuses!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<path d="M6 62q20-10 38-4t30 2v16H6z" fill="#8f85b8"/><rect x="18" y="34" width="38" height="16" rx="7" fill="#ffb84d" stroke="#7d4514" stroke-width="2.5"/><path d="M40 34a10 10 0 0 1 14 0z" fill="#7af0ff"/><circle cx="25" cy="54" r="8" fill="#2e2a4a" stroke="#d8d4f0" stroke-width="3"/><circle cx="49" cy="54" r="8" fill="#2e2a4a" stroke="#d8d4f0" stroke-width="3"/><path d="M64 16l4 8-4 8-4-8z" fill="#7af0ff"/>'),
  make({ W, H, fx, on, over }) {
    const ROVER_X = 132;
    let dist = 0, spd = 215, y = 420, vy = 0, rot = 0, airSpin = 0, grounded = true;
    let holdAir = false, safe = 0, n = 0, lives = 3, distPts = 0;
    let hazards = [], crystals = [], nextHaz = 340, nextCry = 240, flips = 0;

    function hillY(d) {
      return 472 + Math.sin(d * 0.0062) * 32 + Math.sin(d * 0.0029 + 1.1) * 24;
    }
    function hillSlope(d) {
      return Math.atan2(hillY(d + 16) - hillY(d - 16), 32);
    }

    function jump() {
      if (!grounded || this.dead) return;
      grounded = false;
      vy = -445;
      airSpin = 0;
      sfx('jump', { vol: 0.7, rate: 0.95 });
      fx.burst(ROVER_X, y + 14, { n: 12, colours: ['#ffb84d', '#d8d2f5', '#fff'], speed: 140, size: 4 });
    }

    function spawnHazard(d) {
      const k = Math.random() < 0.52 ? 'crater' : 'boulder';
      hazards.push({ d, k, w: k === 'crater' ? rnd(54, 72) : rnd(32, 42), cleared: false, hit: false });
      // Reward crystal arc right above the hazard
      for (let i = -1; i <= 1; i++) {
        crystals.push({ d: d + i * 32, h: 96 + (i === 0 ? 22 : 0), col: i === 0 ? '#ffe478' : '#7af0ff', got: false });
      }
    }

    for (let d = 340; d < 1200; d += 275) { spawnHazard(d); nextHaz = d + 275; }
    y = hillY(ROVER_X) - 22;
    on.note(hearts(lives));

    return {
      down() { if (grounded) jump.call(this); else holdAir = true; },
      up() { holdAir = false; },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') jump.call(this); },
      auto() {
        const upcoming = hazards.find((h) => !h.hit && h.d > dist + ROVER_X + 18 && h.d < dist + ROVER_X + 125);
        if (upcoming && grounded) jump.call(this);
        // Flip safely when high enough in mid-air, completing cleanly onto wheels
        const groundY = hillY(dist + ROVER_X) - 22;
        if (!grounded && ((groundY - y > 82 && vy < 40 && airSpin < Math.PI * 1.85) || (airSpin > 0.6 && airSpin < Math.PI * 1.92))) holdAir = true;
        else holdAir = false;
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          const boost = keys.has('right') && grounded ? 65 : keys.has('left') && grounded ? -50 : 0;
          spd = clamp(220 + dist * 0.008 + boost, 165, 340);
          dist += spd * dt;
          safe = Math.max(0, safe - dt);
          const np = Math.floor(dist / 85);
          if (np > distPts) { n += (np - distPts); distPts = np; on.score(n); }

          const groundY = hillY(dist + ROVER_X) - 22;
          const slope = hillSlope(dist + ROVER_X);

          if (grounded) {
            y = groundY;
            rot += (slope - rot) * Math.min(1, dt * 14);
          } else {
            vy += 650 * dt; // Low lunar gravity!
            y += vy * dt;
            const spinning = holdAir || keys.has('left') || keys.has('right');
            if (spinning) {
              const dir = keys.has('left') ? -1 : 1;
              const dr = dir * 6.4 * dt;
              rot += dr;
              airSpin += Math.abs(dr);
            } else {
              // Gentle auto-level toward terrain slope
              const diff = Math.atan2(Math.sin(slope - rot), Math.cos(slope - rot));
              rot += diff * Math.min(1, dt * 4.5);
            }
            if (y >= groundY) {
              y = groundY;
              grounded = true;
              const tiltErr = Math.abs(Math.atan2(Math.sin(rot - slope), Math.cos(rot - slope)));
              if (tiltErr > 1.38 && safe <= 0) {
                // Bonked upside-down!
                safe = 1.6; lives--; on.note(hearts(lives));
                fx.shake(10); rot = slope;
                if (lives <= 0) { sfx('lose-gently'); over(n, `You explored ${Math.round(dist / 25)}m of the Moon!`); }
                else { sfx('bump'); shout(fx, W, ROVER_X, y - 34, 'Bumpy Landing!', '#ff9cb8', 13); }
              } else {
                const countFlips = Math.floor((airSpin + 0.55) / (Math.PI * 2));
                if (countFlips >= 1) {
                  flips += countFlips;
                  const pts = 40 * countFlips;
                  n += pts; on.score(n, true);
                  sfx('power-up', { rate: 1.1 });
                  fx.burst(ROVER_X, y, { n: 22, colours: ['#ffe478', '#7af0ff', '#fff'], shapes: ['star'] });
                  shout(fx, W, ROVER_X + 20, y - 46, `MOON FLIP! +${pts}`, '#ffe478', 14);
                } else {
                  sfx('land', { vol: 0.45, rate: 1.05 });
                }
                rot = slope;
              }
              vy = 0; airSpin = 0;
            }
          }

          while (nextHaz < dist + W + 240) {
            spawnHazard(nextHaz);
            nextHaz += rnd(245, 325);
          }
          while (nextCry < dist + W + 200) {
            crystals.push({ d: nextCry, h: rnd(26, 70), col: '#9ef4ff', got: false });
            nextCry += rnd(115, 165);
          }

          for (const h of hazards) {
            const hx = h.d - dist;
            const hy = hillY(h.d);
            if (!h.cleared && hx < ROVER_X - 28 && !h.hit) {
              h.cleared = true; n += 10; on.score(n);
            }
            if (!h.hit && safe <= 0 && Math.abs(hx - ROVER_X) < h.w * 0.45 + 14) {
              const hitCond = h.k === 'crater' ? grounded : (y > hy - h.w * 0.72);
              if (hitCond) {
                h.hit = true; safe = 1.6; lives--; on.note(hearts(lives));
                fx.shake(10); vy = -260; grounded = false;
                fx.burst(ROVER_X, y, { n: 18, colours: ['#ffb84d', '#c9c2e8', '#fff'], speed: 180 });
                if (lives <= 0) { sfx('lose-gently'); over(n, `Crater Buggy went ${Math.round(dist / 25)}m (${flips} flips)!`); }
                else { sfx('bump'); shout(fx, W, ROVER_X, y - 34, h.k === 'crater' ? 'Crater Dip!' : 'Moon Rock!', '#ff9cb8', 13); }
              }
            }
          }
          hazards = hazards.filter((h) => h.d > dist - 140);

          for (const cr of crystals) {
            if (cr.got) continue;
            const cx = cr.d - dist, cy = hillY(cr.d) - cr.h;
            if (Math.hypot(cx - ROVER_X, cy - y) < 34) {
              cr.got = true;
              n += 20; on.score(n, true);
              sfx('coin', { rate: 1.15 });
              fx.burst(cx, cy, { n: 12, colours: [cr.col, '#fff'], shapes: ['star'], speed: 140 });
              shout(fx, W, cx, cy - 20, '+20', cr.col, 12);
            }
          }
          crystals = crystals.filter((cr) => !cr.got && cr.d > dist - 80);
        }

        // Cosmic moon sky + glowing ringed planet
        sky(c, W, H, '#0c0d2e', '#1c1b4d', '#2b2563');
        starfield(c, W, H, t, 0, 36);
        dot(c, W - 92, 118, 44, '#ff8fc455');
        dot(c, W - 92, 118, 34, '#ff9cc8');
        c.strokeStyle = '#ffe478aa'; c.lineWidth = 5;
        c.beginPath(); c.ellipse(W - 92, 118, 62, 14, -0.25, 0, 7); c.stroke();

        // Distant moon mountains
        c.fillStyle = '#332d69';
        c.beginPath(); c.moveTo(0, H);
        for (let x = 0; x <= W + 20; x += 24) {
          c.lineTo(x, 385 + Math.sin((x + dist * 0.25) * 0.011) * 44 + Math.cos((x + dist * 0.25) * 0.023) * 18);
        }
        c.lineTo(W, H); c.closePath(); c.fill();

        // Foreground lunar hills
        c.fillStyle = '#7e76b0';
        c.beginPath(); c.moveTo(0, H);
        for (let x = 0; x <= W + 16; x += 12) c.lineTo(x, hillY(dist + x));
        c.lineTo(W, H); c.closePath(); c.fill();
        c.strokeStyle = '#c5bee8'; c.lineWidth = 5;
        c.beginPath();
        for (let x = 0; x <= W + 16; x += 12) { const yy = hillY(dist + x); x ? c.lineTo(x, yy) : c.moveTo(x, yy); }
        c.stroke();

        // Craters & boulders
        for (const h of hazards) {
          const hx = h.d - dist, hy = hillY(h.d);
          if (hx < -80 || hx > W + 80) continue;
          if (h.k === 'crater') {
            oval(c, hx, hy + 5, h.w * 0.52, 14, '#241d4a');
            oval(c, hx, hy + 8, h.w * 0.36, 8, '#ff6b9d88');
            c.strokeStyle = '#d9d2f5'; c.lineWidth = 3;
            c.beginPath(); c.ellipse(hx, hy + 4, h.w * 0.54, 13, 0, Math.PI, Math.PI * 2); c.stroke();
          } else {
            dot(c, hx, hy - h.w * 0.35, h.w * 0.52, '#5a528a');
            dot(c, hx - 4, hy - h.w * 0.44, h.w * 0.36, '#8d84bf');
            dot(c, hx + 6, hy - h.w * 0.25, 4, '#474073');
          }
        }

        // Moon crystals
        for (const cr of crystals) {
          const cx = cr.d - dist, cy = hillY(cr.d) - cr.h + Math.sin(t * 5 + cr.d) * 4;
          if (cx < -30 || cx > W + 30) continue;
          c.save(); c.translate(cx, cy);
          c.fillStyle = cr.col;
          c.beginPath(); c.moveTo(0, -14); c.lineTo(10, 0); c.lineTo(0, 14); c.lineTo(-10, 0); c.closePath(); c.fill();
          dot(c, -2, -3, 3, '#fff');
          c.restore();
        }

        // Springy Crater Buggy
        if (safe <= 0 || Math.sin(t * 28) > 0) {
          const bounce = grounded ? Math.sin(dist * 0.14) * 2.5 : -3;
          c.save(); c.translate(ROVER_X, y); c.rotate(rot);
          // Suspension springs
          line(c, [[-14, 4], [-16, 15 - bounce]], '#ffe478', 3.5);
          line(c, [[14, 4], [16, 15 - bounce]], '#ffe478', 3.5);
          // Rover chassis
          box(c, -25, -12 + bounce, 50, 18, 8, '#ffb84d');
          box(c, -21, -8 + bounce, 42, 6, 3, '#ffe299');
          // Glass dome + astronaut bunny eyes
          c.fillStyle = '#7af0ff99';
          c.beginPath(); c.arc(4, -12 + bounce, 14, Math.PI, 0); c.fill();
          dot(c, 4, -15 + bounce, 8, '#fff');
          eyes(c, 6, -15 + bounce, 3.2, 2, 0.5, 0, t);
          // Dish antenna
          line(c, [[-18, -12 + bounce], [-22, -24 + bounce]], '#dfe8ff', 2.5);
          dot(c, -22, -25 + bounce, 4, '#ff6e9c');
          // Two chunky moon wheels
          for (const wx of [-16, 16]) {
            dot(c, wx, 15, 10, '#2a2447');
            dot(c, wx, 15, 5.5, '#ffe478');
            const sp = dist * 0.09;
            line(c, [[wx + Math.cos(sp) * 5, 15 + Math.sin(sp) * 5], [wx - Math.cos(sp) * 5, 15 - Math.sin(sp) * 5]], '#2a2447', 2);
          }
          if (!grounded && vy < -40) dot(c, 0, 16, 8, '#6be3ffaa');
          c.restore();
        }
        words(c, `${Math.round(dist / 25)}m`, W / 2, 28, 15, '#d8d2ff');
      },
    };
  },
};

// ---------- 9. Snack Beam (saucer)
export const saucer = {
  id: 'saucer', look: .55,
  name: 'Snack Beam',
  colour: '#8effb3',
  back: '#1a2e52',
  blurb: 'Tractor-beam picnic pies & dodge beach balls',
  tip: 'Beam up golden star-donuts for bonus points — switch off your beam if a beach ball rolls under!',
  how: 'Move your friendly wobbly UFO with arrow keys or your mouse/finger. Hold Space, Down, or press and hold to shine your rainbow tractor beam down and lift floating pies, sandwiches, and donuts from the picnic meadow while dodging bouncing beach balls!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<polygon points="24,42 56,42 66,74 14,74" fill="#8effb355"/><ellipse cx="40" cy="36" rx="28" ry="11" fill="#b8c6ff" stroke="#5b6ec4" stroke-width="2.5"/><path d="M24 34a16 14 0 0 1 32 0z" fill="#7af0ff"/><circle cx="24" cy="37" r="3" fill="#ffe478"/><circle cx="40" cy="39" r="3" fill="#ff70a6"/><circle cx="56" cy="37" r="3" fill="#8effb3"/><ellipse cx="40" cy="64" rx="11" ry="6" fill="#e89a4c"/>'),
  make({ W, H, fx, on, over }) {
    const GROUND_Y = H - 72;
    let ufo = { x: W / 2, y: 158, vx: 0, beam: false, wob: 0, safe: 0 };
    let snacks = [], balls = [], n = 0, streak = 0, lives = 4, aimX = null, holdBeam = false, autoBeam = false;
    let snackT = 0.2, ballT = 1.6, caught = 0;

    function spawnSnack() {
      const kinds = [
        { k: 'pie', pts: 25, col: '#e8934a', top: '#ff6688' },
        { k: 'sandwich', pts: 20, col: '#ffe299', top: '#66d482' },
        { k: 'cupcake', pts: 30, col: '#ff85c0', top: '#fff2a8' },
        { k: 'donut', pts: 45, col: '#ffe04a', top: '#ff70a6' },
      ];
      const def = Math.random() < 0.18 ? kinds[3] : pick(kinds.slice(0, 3));
      const fromLeft = Math.random() < 0.5;
      snacks.push({
        ...def,
        x: fromLeft ? -20 : W + 20,
        y: GROUND_Y - 14,
        vx: (fromLeft ? 1 : -1) * rnd(46, 84),
        vy: 0,
        beamed: false,
        bob: rnd(0, 6.28),
      });
    }

    function spawnBall() {
      const fromLeft = Math.random() < 0.5;
      balls.push({
        x: fromLeft ? -20 : W + 20,
        y: GROUND_Y - 18,
        vx: (fromLeft ? 1 : -1) * rnd(105, 165 + Math.min(80, caught * 3)),
        vy: -rnd(350, 490),
        r: 20,
        rot: 0,
      });
    }

    spawnSnack(); spawnSnack();
    on.note(hearts(lives));

    return {
      down(x) { aimX = clamp(x, 48, W - 48); holdBeam = true; },
      move(x) { aimX = clamp(x, 48, W - 48); },
      hover(x) { aimX = clamp(x, 48, W - 48); },
      up() { holdBeam = false; },
      press(k) { if (k === 'left' || k === 'right') aimX = null; },
      auto() {
        // Dodge close beach balls first
        const danger = balls.find((b) => Math.hypot(b.x - ufo.x, b.y - ufo.y) < 105 && b.y < ufo.y + 110);
        if (danger) {
          aimX = clamp(ufo.x + (ufo.x >= danger.x ? 120 : -120), 54, W - 54);
          autoBeam = false;
          return;
        }
        const target = [...snacks].sort((a, b) => Math.abs(a.x - ufo.x) - Math.abs(b.x - ufo.x))[0];
        if (target) {
          aimX = clamp(target.x + target.vx * 0.22, 54, W - 54);
          const ballUnder = balls.some((b) => Math.abs(b.x - ufo.x) < 52 && b.y > ufo.y);
          autoBeam = Math.abs(target.x - ufo.x) < 52 && !ballUnder;
        } else {
          autoBeam = false;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          const ax = keys.has('left') ? -1 : keys.has('right') ? 1 : aimX !== null ? clamp((aimX - ufo.x) / 48, -1, 1) : 0;
          ufo.vx += (ax * 360 - ufo.vx) * Math.min(1, dt * 10);
          ufo.x = clamp(ufo.x + ufo.vx * dt, 48, W - 48);
          ufo.y = 152 + Math.sin(t * 3.5) * 10;
          ufo.safe = Math.max(0, ufo.safe - dt);
          ufo.beam = holdBeam || keys.has('jump') || keys.has('down') || autoBeam;

          snackT -= dt;
          if (snackT <= 0 && snacks.length < 4) { spawnSnack(); snackT = rnd(1.0, 1.7); }
          ballT -= dt;
          if (ballT <= 0 && balls.length < 3) { spawnBall(); ballT = Math.max(1.5, 2.8 - caught * 0.04); }

          // Update snacks
          for (const s of snacks) {
            const inBeam = ufo.beam && Math.abs(s.x - ufo.x) < 54 && s.y > ufo.y + 10;
            if (inBeam) {
              s.beamed = true;
              s.x += (ufo.x - s.x) * Math.min(1, dt * 7);
              s.vy = -275;
              s.y += s.vy * dt;
              if (s.y < ufo.y + 24) {
                s.got = true;
                caught++; streak++;
                const pts = s.pts + Math.min(25, (streak - 1) * 5);
                n += pts; on.score(n, true);
                sfx(s.k === 'donut' ? 'star' : 'eat', { rate: 1 + Math.min(streak, 10) * 0.04 });
                fx.burst(ufo.x, ufo.y + 14, { n: 16, colours: [s.col, s.top, '#fff'], shapes: ['star', 'dot'], speed: 160 });
                shout(fx, W, ufo.x, ufo.y - 34, s.k === 'donut' ? `STAR DONUT! +${pts}` : `Yum! +${pts}`, '#ffe478', 13);
              }
            } else {
              s.beamed = false;
              s.x += s.vx * dt;
              if (s.y < GROUND_Y - 14) { s.vy += 640 * dt; s.y = Math.min(GROUND_Y - 14, s.y + s.vy * dt); }
              else s.vy = 0;
            }
          }
          snacks = snacks.filter((s) => !s.got && s.x > -45 && s.x < W + 45);
          if (!snacks.length && !this.dead) spawnSnack();

          // Update bouncing beach balls
          for (const b of balls) {
            b.vy += 580 * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.rot += b.vx * dt * 0.04;
            if (b.y > GROUND_Y - b.r) {
              b.y = GROUND_Y - b.r;
              b.vy = -rnd(420, 520);
              sfx('bounce', { vol: 0.28, rate: 1.2 });
            }
            if (ufo.safe <= 0 && Math.hypot(b.x - ufo.x, b.y - ufo.y) < b.r + 32) {
              b.gone = true;
              ufo.safe = 1.6;
              streak = 0;
              lives--;
              on.note(hearts(lives));
              fx.shake(10);
              fx.burst(ufo.x, ufo.y, { n: 20, colours: ['#ff6688', '#ffe478', '#fff'], speed: 190 });
              if (lives <= 0) { sfx('lose-gently'); over(n, `Your UFO beamed up ${caught} picnic snacks!`); }
              else { sfx('bump'); shout(fx, W, ufo.x, ufo.y - 38, 'Beach Ball Bonk!', '#ff9cb8', 13); }
            }
          }
          balls = balls.filter((b) => !b.gone && b.x > -50 && b.x < W + 50);
        }

        // Twilight starport picnic sky & rolling meadow
        sky(c, W, H, '#1b2b59', '#3f6aa8', '#89d4e8');
        starfield(c, W, H * 0.45, t, 0, 18);
        // Rolling meadow hills
        c.fillStyle = '#4ea86d';
        c.beginPath(); c.moveTo(0, H);
        for (let x = 0; x <= W; x += 24) c.lineTo(x, GROUND_Y - 22 + Math.sin(x * 0.015) * 14);
        c.lineTo(W, H); c.closePath(); c.fill();
        box(c, 0, GROUND_Y - 6, W, H - GROUND_Y + 6, 0, '#5ec47c');
        // Checkered picnic blanket along the meadow
        for (let i = 0; i < 16; i++) {
          box(c, i * 30, GROUND_Y + 8, 30, 18, 0, i % 2 ? '#ff6680' : '#fff5e6');
          box(c, i * 30, GROUND_Y + 26, 30, 18, 0, i % 2 ? '#fff5e6' : '#ff6680');
        }

        // Glowing rainbow tractor beam
        if (ufo.beam) {
          const g = c.createLinearGradient(ufo.x, ufo.y + 14, ufo.x, GROUND_Y);
          g.addColorStop(0, 'rgba(142,255,179,0.58)');
          g.addColorStop(0.5, 'rgba(122,240,255,0.34)');
          g.addColorStop(1, 'rgba(255,228,120,0.22)');
          c.fillStyle = g;
          c.beginPath();
          c.moveTo(ufo.x - 18, ufo.y + 14);
          c.lineTo(ufo.x + 18, ufo.y + 14);
          c.lineTo(ufo.x + 62, GROUND_Y + 6);
          c.lineTo(ufo.x - 62, GROUND_Y + 6);
          c.closePath(); c.fill();
          // Rising beam rings
          for (let i = 0; i < 4; i++) {
            const p = (1 - ((t * 1.6 + i * 0.25) % 1));
            const ry = ufo.y + 20 + p * (GROUND_Y - ufo.y - 24);
            const rw = 20 + p * 38;
            c.strokeStyle = '#ffffff66'; c.lineWidth = 2.5;
            c.beginPath(); c.ellipse(ufo.x, ry, rw, 6, 0, 0, 7); c.stroke();
          }
        }

        // Snacks
        for (const s of snacks) {
          const sy = s.y + (s.beamed ? 0 : Math.sin(t * 5 + s.bob) * 3);
          c.save(); c.translate(s.x, sy);
          if (s.k === 'pie') {
            oval(c, 0, 4, 18, 9, '#d9843b');
            oval(c, 0, 0, 15, 7, s.top);
            line(c, [[-10, 0], [10, 0]], '#ffe0a3', 2.5);
            line(c, [[0, -5], [0, 5]], '#ffe0a3', 2.5);
          } else if (s.k === 'sandwich') {
            box(c, -16, -6, 32, 14, 5, '#ffe299');
            box(c, -17, -1, 34, 4, 2, '#5ed47a');
            box(c, -15, 2, 30, 3, 1, '#ff6e7a');
          } else if (s.k === 'cupcake') {
            box(c, -11, 0, 22, 13, 4, '#d978a6');
            oval(c, 0, -2, 14, 10, '#fff2b8');
            dot(c, 0, -11, 4, '#ff4f7b');
          } else {
            dot(c, 0, 0, 14, '#ffe04a');
            dot(c, 0, 0, 5, '#1a2e52');
            draw(c, 'star', 0, -14, 6, '#fff', t * 3);
          }
          c.restore();
        }

        // Bouncing beach balls
        for (const b of balls) {
          c.save(); c.translate(b.x, b.y); c.rotate(b.rot);
          dot(c, 0, 0, b.r, '#fff');
          const cols = ['#ff5c77', '#4fb8ff', '#ffe04a'];
          for (let i = 0; i < 3; i++) {
            c.fillStyle = cols[i];
            c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, b.r, i * 2.094, i * 2.094 + 1.05); c.closePath(); c.fill();
          }
          dot(c, 0, 0, 5, '#fff');
          c.restore();
        }

        // Friendly wobbly UFO
        if (ufo.safe <= 0 || Math.sin(t * 28) > 0) {
          c.save(); c.translate(ufo.x, ufo.y); c.rotate(clamp(ufo.vx * 0.0007, -0.25, 0.25));
          // Glass dome & cute alien pilot
          c.fillStyle = '#7af0ffaa';
          c.beginPath(); c.arc(0, -4, 22, Math.PI, 0); c.fill();
          dot(c, 0, -9, 10, '#8effb3');
          eyes(c, 0, -10, 4, 2.5, clamp(ufo.vx / 280, -1, 1), 0.2, t);
          smile(c, 0, -5, 3.5, '#1d2350', 1.8);
          // Saucer hull
          oval(c, 0, 4, 42, 14, '#7d8ce0');
          oval(c, 0, 2, 38, 10, '#c2ccff');
          // Rim lights
          for (let i = -2; i <= 2; i++) {
            const lit = Math.floor(t * 6 + i + 10) % 3 === 0;
            dot(c, i * 14, 5, 4, lit ? '#ffe478' : '#ff70a6');
          }
          c.restore();
        }
      },
    };
  },
};

// ---------- 10. Tunnel Warp (warp)
export const warp = {
  id: 'warp', look: .55,
  name: 'Tunnel Warp',
  colour: '#c47aff',
  back: '#09061f',
  blurb: 'Weave through 3D neon warp gates',
  tip: 'Aim for the glowing neon portal rings and scoop up floating plasma stars inside the tunnel!',
  how: 'Steer your star-glider left, right, up, and down with arrow keys or your mouse/finger to weave through rushing 3D neon warp gates and collect bright plasma stars!',
  pad: [['left', 'right'], ['up', 'down']],
  art: svg('<circle cx="40" cy="40" r="32" fill="none" stroke="#c47aff" stroke-width="4"/><circle cx="40" cy="40" r="21" fill="none" stroke="#6be3ff" stroke-width="3.5"/><circle cx="40" cy="40" r="11" fill="none" stroke="#ff70c8" stroke-width="3"/><path d="M40 30l12 22-12-5-12 5z" fill="#fff" stroke="#ffe478" stroke-width="2"/><circle cx="56" cy="22" r="4" fill="#ffe478"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H / 2;
    let px = 0, py = 0.15, vx = 0, vy = 0, aim = null;
    let speed = 0.56, warpLvl = 1, gates = [], pstars = [], bgStars = [];
    let n = 0, streak = 0, lives = 3, safe = 0, passed = 0, nextGate = 0.35;
    for (let i = 0; i < 48; i++) bgStars.push({ a: rnd(0, 6.28), r: rnd(0.45, 1.35), z: rnd(0.05, 1) });

    function tunnelCenter(z, t) {
      return {
        x: CX + Math.sin(t * 0.75 + z * 2.4) * 58 * z,
        y: CY + Math.cos(t * 0.55 + z * 2.1) * 42 * z,
      };
    }

    function project(nx, ny, z, t) {
      const tc = tunnelCenter(z, t);
      const sc = 1 / (0.18 + z * 1.9);
      return { x: tc.x + nx * 175 * sc, y: tc.y + ny * 175 * sc, sc };
    }

    function spawnGate() {
      const gx = rnd(-0.62, 0.62);
      const gy = rnd(-0.56, 0.56);
      const col = pick(['#6be3ff', '#ff70c8', '#8effb3', '#ffe478', '#c47aff']);
      gates.push({ z: 1.0, gx, gy, rad: Math.max(0.32, 0.44 - warpLvl * 0.02), col, done: false });
      pstars.push({ z: 0.85, x: clamp(gx + rnd(-0.22, 0.22), -0.7, 0.7), y: clamp(gy + rnd(-0.22, 0.22), -0.65, 0.65), got: false });
    }

    spawnGate();
    on.note(`${hearts(lives)}  WARP 1`);

    return {
      down(x, y) { aim = [clamp((x - CX) / 165, -0.82, 0.82), clamp((y - CY) / 165, -0.78, 0.78)]; },
      move(x, y) { aim = [clamp((x - CX) / 165, -0.82, 0.82), clamp((y - CY) / 165, -0.78, 0.78)]; },
      hover(x, y) { aim = [clamp((x - CX) / 165, -0.82, 0.82), clamp((y - CY) / 165, -0.78, 0.78)]; },
      up() { aim = null; },
      press(k) { if (k === 'left' || k === 'right' || k === 'up' || k === 'down') aim = null; },
      auto() {
        const next = gates.filter((g) => !g.done && g.z > 0.02).sort((a, b) => a.z - b.z)[0];
        if (next) aim = [next.gx, next.gy];
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          safe = Math.max(0, safe - dt);
          const ax = keys.has('left') ? -1 : keys.has('right') ? 1 : aim ? clamp((aim[0] - px) * 3.5, -1, 1) : 0;
          const ay = keys.has('up') ? -1 : keys.has('down') ? 1 : aim ? clamp((aim[1] - py) * 3.5, -1, 1) : 0;
          vx += (ax * 1.95 - vx) * Math.min(1, dt * 11);
          vy += (ay * 1.95 - vy) * Math.min(1, dt * 11);
          px = clamp(px + vx * dt, -0.85, 0.85);
          py = clamp(py + vy * dt, -0.82, 0.82);

          nextGate -= dt;
          if (nextGate <= 0) {
            spawnGate();
            nextGate = Math.max(0.75, 1.32 - warpLvl * 0.08);
          }

          for (const bs of bgStars) {
            bs.z -= speed * 1.2 * dt;
            if (bs.z <= 0.02) { bs.z = 1.0; bs.a = rnd(0, 6.28); bs.r = rnd(0.55, 1.3); }
          }

          for (const st of pstars) {
            st.z -= speed * dt;
            if (!st.got && st.z < 0.14 && st.z > -0.04) {
              if (Math.hypot(st.x - px, st.y - py) < 0.34) {
                st.got = true;
                n += 15; on.score(n, true);
                sfx('star', { vol: 0.65, rate: 1.2 });
                const sp = project(st.x, st.y, 0.08, t);
                fx.burst(sp.x, sp.y, { n: 12, colours: ['#ffe478', '#fff'], shapes: ['star'], gravity: 0, speed: 150 });
              }
            }
          }
          pstars = pstars.filter((s) => !s.got && s.z > -0.05);

          for (const g of gates) {
            g.z -= speed * dt;
            if (!g.done && g.z <= 0.08) {
              g.done = true;
              const d = Math.hypot(px - g.gx, py - g.gy);
              const gp = project(g.gx, g.gy, 0.08, t);
              if (d <= g.rad + 0.11) {
                passed++; streak++;
                const bull = d < g.rad * 0.45;
                const pts = (bull ? 35 : 25) + Math.min(30, (streak - 1) * 5);
                n += pts; on.score(n, true);
                sfx(bull ? 'chime' : 'twinkle', { rate: 1 + Math.min(streak, 10) * 0.04 });
                fx.burst(gp.x, gp.y, { n: 18, colours: [g.col, '#ffe478', '#fff'], shapes: ['ring', 'star'], gravity: 0, speed: 180 });
                shout(fx, W, gp.x, gp.y - 26, bull ? `CENTER WARP! +${pts}` : `Warp! +${pts}`, g.col, 13);
                const newLvl = 1 + Math.floor(passed / 6);
                if (newLvl > warpLvl) {
                  warpLvl = newLvl;
                  speed = Math.min(1.05, 0.56 + (warpLvl - 1) * 0.08);
                  on.note(`${hearts(lives)}  WARP ${warpLvl}`);
                  sfx('level-up', { vol: 0.65 });
                  shout(fx, W, CX, 120, `WARP ${warpLvl}!`, '#ffe478', 18);
                }
              } else if (safe <= 0) {
                safe = 1.4;
                streak = 0;
                lives--;
                on.note(`${hearts(lives)}  WARP ${warpLvl}`);
                fx.shake(11);
                if (lives <= 0) { sfx('lose-gently'); over(n, `You cleared ${passed} neon warp gates!`); }
                else { sfx('hit'); shout(fx, W, CX, CY - 40, 'Shield Scrape!', '#ff7a9e', 14); }
              }
            }
          }
          gates = gates.filter((g) => g.z > -0.06);
        }

        // Hyperspace void
        sky(c, W, H, '#07041c', '#130b38', '#080520');

        // Perspective neon tunnel rings (back to front)
        for (let i = 11; i >= 0; i--) {
          const z = ((i / 12) + (1 - ((t * speed * 1.4) % (1 / 12)))) % 1;
          const tc = tunnelCenter(z, t);
          const rr = 230 / (0.18 + z * 1.9);
          const alpha = clamp(1 - z, 0.1, 0.75);
          c.strokeStyle = `hsla(${(255 + i * 16 + t * 28) % 360}, 90%, 68%, ${(alpha * 0.55).toFixed(2)})`;
          c.lineWidth = Math.max(1.5, (1 - z) * 4.5);
          c.beginPath();
          for (let s = 0; s <= 6; s++) {
            const a = (s / 6) * Math.PI * 2 + z * 0.4;
            const hx = tc.x + Math.cos(a) * rr, hy = tc.y + Math.sin(a) * rr;
            s ? c.lineTo(hx, hy) : c.moveTo(hx, hy);
          }
          c.stroke();
        }

        // Racing star streaks
        for (const bs of bgStars) {
          const p0 = project(Math.cos(bs.a) * bs.r, Math.sin(bs.a) * bs.r, bs.z, t);
          const p1 = project(Math.cos(bs.a) * bs.r, Math.sin(bs.a) * bs.r, Math.min(1, bs.z + 0.08), t);
          line(c, [[p0.x, p0.y], [p1.x, p1.y]], '#ffffff66', Math.max(1, (1 - bs.z) * 2.5));
        }

        // Draw gates back-to-front
        for (const g of [...gates].sort((a, b) => b.z - a.z)) {
          if (g.z < 0.02) continue;
          const gp = project(g.gx, g.gy, g.z, t);
          const ringR = g.rad * 175 * gp.sc;
          const tc = tunnelCenter(g.z, t);
          const wallR = 230 / (0.18 + g.z * 1.9);
          const alpha = clamp(1.15 - g.z, 0.15, 0.95);
          // Translucent barrier disc with hole punched out
          c.save();
          c.globalAlpha = alpha * 0.34;
          c.fillStyle = g.col;
          c.beginPath();
          c.arc(tc.x, tc.y, wallR, 0, Math.PI * 2);
          c.arc(gp.x, gp.y, ringR, 0, Math.PI * 2, true);
          c.fill('evenodd');
          c.restore();
          // Bright target portal ring
          c.strokeStyle = g.col;
          c.lineWidth = Math.max(2.5, (1 - g.z) * 9);
          c.beginPath(); c.arc(gp.x, gp.y, ringR, 0, 7); c.stroke();
          c.strokeStyle = '#fff';
          c.lineWidth = Math.max(1, (1 - g.z) * 3);
          c.beginPath(); c.arc(gp.x, gp.y, ringR * 0.94, 0, 7); c.stroke();
        }

        // Plasma stars
        for (const st of pstars) {
          if (st.z < 0.02) continue;
          const sp = project(st.x, st.y, st.z, t);
          draw(c, 'star', sp.x, sp.y, Math.max(4, 14 * sp.sc * 0.4), '#ffe478', t * 4 + st.z * 6);
        }

        // Player star-glider (front plane z = 0.08)
        const meP = project(px, py, 0.08, t);
        if (safe <= 0 || Math.sin(t * 28) > 0) {
          c.save(); c.translate(meP.x, meP.y); c.rotate(clamp(vx * 0.28, -0.45, 0.45));
          // Glowing thruster plumes
          dot(c, -9, 14, 5 + Math.sin(t * 32) * 1.5, '#6be3ff');
          dot(c, 9, 14, 5 + Math.cos(t * 32) * 1.5, '#6be3ff');
          // Sleek glider wings
          c.fillStyle = '#fff'; c.strokeStyle = '#c47aff'; c.lineWidth = 3; c.lineJoin = 'round';
          c.beginPath(); c.moveTo(0, -18); c.lineTo(24, 12); c.lineTo(7, 8); c.lineTo(0, 15); c.lineTo(-7, 8); c.lineTo(-24, 12); c.closePath(); c.fill(); c.stroke();
          dot(c, 0, -2, 5, '#7af0ff');
          c.restore();
        }
      },
    };
  },
};

// ---------- 11. Gentle Dock (satdock)
export const satdock = {
  id: 'satdock', look: .55,
  name: 'Gentle Dock',
  colour: '#7af0ff',
  back: '#0c1538',
  blurb: 'Soft thruster puffs into space-station bays',
  tip: 'Use tiny gentle puffs of thrust and glide softly into the glowing emerald docking bay!',
  how: 'Spin your star-pod with Left and Right and puff gentle thrust with Up or Space (Down for soft brakes) — or press and hold anywhere on screen to gently steer toward your finger! Glide softly into the glowing docking bay on the rotating space station.',
  pad: [['left', 'right'], ['up', 'down']],
  art: svg('<circle cx="40" cy="44" r="24" fill="none" stroke="#99b0ff" stroke-width="8"/><circle cx="40" cy="44" r="10" fill="#5e6ec4"/><rect x="34" y="14" width="12" height="12" rx="3" fill="#7dff9e"/><circle cx="20" cy="20" r="9" fill="#fff" stroke="#7af0ff" stroke-width="2.5"/><path d="M12 26l-6 6" stroke="#ffb84d" stroke-width="4" stroke-linecap="round"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H / 2 + 24, ST_R = 76;
    let stA = 0, stSpd = 0.24, bayOff = 0, docks = 0, n = 0, lives = 3;
    let pod = { x: W / 2, y: 112, vx: 0, vy: 0, a: Math.PI / 2, fuel: 100, safe: 0 };
    let buoys = [], ptr = null, thrustOn = false, brakeOn = false, puffCool = 0;

    function bayPos() {
      const a = stA + bayOff;
      return {
        a,
        x: CX + Math.cos(a) * (ST_R + 18),
        y: CY + Math.sin(a) * (ST_R + 18),
        outerX: CX + Math.cos(a) * (ST_R + 72),
        outerY: CY + Math.sin(a) * (ST_R + 72),
      };
    }

    function nextMission() {
      bayOff = rnd(0, Math.PI * 2);
      stSpd = (0.22 + Math.min(0.42, docks * 0.045)) * pick([-1, 1]);
      // Place pod in a welcoming approach quadrant around the station
      const spawnA = stA + bayOff + pick([-1, 1]) * rnd(1.35, 2.05);
      pod.x = clamp(CX + Math.cos(spawnA) * 184, 54, W - 54);
      pod.y = clamp(CY + Math.sin(spawnA) * 184, 74, H - 74);
      pod.vx = 0; pod.vy = 0;
      pod.a = Math.atan2(CY - pod.y, CX - pod.x);
      pod.fuel = 100;
      pod.safe = 1.0;
      buoys = [];
      const bCount = Math.min(4, 1 + Math.floor(docks / 2));
      for (let i = 0; i < bCount; i++) {
        const ba = stA + bayOff + Math.PI + (i - (bCount - 1) / 2) * 0.85;
        buoys.push({ a: ba, r: rnd(150, 178), spd: rnd(0.22, 0.4) * (i % 2 ? 1 : -1) });
      }
      on.note(`${hearts(lives)}  FUEL ${Math.round(pod.fuel)}%`);
    }

    nextMission();

    return {
      down(x, y) { ptr = [x, y]; },
      move(x, y) { ptr = [x, y]; },
      up() { ptr = null; },
      press(k) { if (k === 'left' || k === 'right' || k === 'up' || k === 'down') ptr = null; },
      auto() {
        const bay = bayPos();
        const leadA = bay.a + stSpd * 0.35;
        const bx = CX + Math.cos(leadA) * (ST_R + 18);
        const by = CY + Math.sin(leadA) * (ST_R + 18);
        const dBay = Math.hypot(bx - pod.x, by - pod.y);
        const podA = Math.atan2(pod.y - CY, pod.x - CX);
        let aDiff = (leadA - podA) % (Math.PI * 2);
        if (aDiff > Math.PI) aDiff -= Math.PI * 2;
        if (aDiff < -Math.PI) aDiff += Math.PI * 2;
        let tx = bx, ty = by;
        if (Math.abs(aDiff) > 0.95) {
          const stepA = podA + Math.sign(aDiff || 1) * 0.65;
          tx = CX + Math.cos(stepA) * (ST_R + 96);
          ty = CY + Math.sin(stepA) * (ST_R + 96);
        } else if (dBay > 68) {
          tx = CX + Math.cos(leadA) * (ST_R + 68);
          ty = CY + Math.sin(leadA) * (ST_R + 68);
        }
        const dx = tx - pod.x, dy = ty - pod.y, d = Math.hypot(dx, dy) || 1;
        const wantSpd = dBay < 55 ? Math.min(72, d * 1.8) : Math.min(138, d * 1.35);
        const dvx = (dx / d) * wantSpd - pod.vx;
        const dvy = (dy / d) * wantSpd - pod.vy;
        if (Math.hypot(dvx, dvy) > 10) {
          const wantA = Math.atan2(dvy, dvx);
          const diff = Math.atan2(Math.sin(wantA - pod.a), Math.cos(wantA - pod.a));
          pod.a += clamp(diff, -0.22, 0.22);
          thrustOn = Math.abs(diff) < 0.65;
        } else {
          thrustOn = false;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          stA += stSpd * dt;
          pod.safe = Math.max(0, pod.safe - dt);
          puffCool = Math.max(0, puffCool - dt);

          if (keys.has('left')) pod.a -= 3.4 * dt;
          if (keys.has('right')) pod.a += 3.4 * dt;
          let thrust = keys.has('up') || keys.has('jump') || thrustOn;
          brakeOn = keys.has('down');

          if (ptr) {
            const wantA = Math.atan2(ptr[1] - pod.y, ptr[0] - pod.x);
            const diff = Math.atan2(Math.sin(wantA - pod.a), Math.cos(wantA - pod.a));
            pod.a += clamp(diff, -4.8 * dt, 4.8 * dt);
            thrust = Math.hypot(ptr[0] - pod.x, ptr[1] - pod.y) > 22 && Math.abs(diff) < 0.7;
          }

          if (thrust && pod.fuel > 0) {
            pod.vx += Math.cos(pod.a) * 195 * dt;
            pod.vy += Math.sin(pod.a) * 195 * dt;
            pod.fuel = Math.max(0, pod.fuel - 5.2 * dt);
            if (puffCool <= 0) {
              puffCool = 0.16;
              sfx('whoosh', { vol: 0.18, rate: 1.8 });
              fx.burst(pod.x - Math.cos(pod.a) * 16, pod.y - Math.sin(pod.a) * 16, { n: 2, colours: ['#7af0ff', '#fff'], speed: 45, size: 3.5, gravity: 0, life: 0.35 });
            }
          }
          if (brakeOn && pod.fuel > 0) {
            pod.vx *= Math.pow(0.18, dt);
            pod.vy *= Math.pow(0.18, dt);
            pod.fuel = Math.max(0, pod.fuel - 3 * dt);
          }

          // Gentle zero-G stabilization drag
          pod.vx *= Math.pow(0.76, dt);
          pod.vy *= Math.pow(0.76, dt);
          pod.x += pod.vx * dt;
          pod.y += pod.vy * dt;

          // Keep inside starport perimeter softly
          if (pod.x < 24) { pod.x = 24; pod.vx = Math.abs(pod.vx) * 0.6; }
          if (pod.x > W - 24) { pod.x = W - 24; pod.vx = -Math.abs(pod.vx) * 0.6; }
          if (pod.y < 36) { pod.y = 36; pod.vy = Math.abs(pod.vy) * 0.6; }
          if (pod.y > H - 24) { pod.y = H - 24; pod.vy = -Math.abs(pod.vy) * 0.6; }

          const bay = bayPos();
          const spdNow = Math.hypot(pod.vx, pod.vy);

          // Check docking success!
          if (Math.hypot(pod.x - bay.x, pod.y - bay.y) < 34) {
            if (spdNow < 115) {
              docks++;
              const gentle = spdNow < 58;
              const pts = (gentle ? 60 : 40) + Math.round(pod.fuel * 0.2);
              n += pts; on.score(n, true);
              sfx('unlock', { vol: 0.7 });
              sfx('chime', { rate: 1 + Math.min(docks, 10) * 0.04 });
              fx.burst(bay.x, bay.y, { n: 26, colours: ['#7dff9e', '#ffe478', '#7af0ff', '#fff'], shapes: ['star', 'ring'], gravity: 0, speed: 170 });
              shout(fx, W, bay.x, bay.y - 34, gentle ? `GENTLE DOCK! +${pts}` : `Docked! +${pts}`, '#7dff9e', 14);
              nextMission();
            } else if (pod.safe <= 0) {
              // Came in too fast!
              pod.vx *= -0.6; pod.vy *= -0.6; pod.safe = 1.2;
              sfx('bump'); fx.shake(8);
              shout(fx, W, bay.x, bay.y - 28, 'Too Fast!', '#ff9cb8', 13);
            }
          }

          // Check station hull collision (away from bay)
          const dCenter = Math.hypot(pod.x - CX, pod.y - CY);
          if (dCenter < ST_R + 14 && Math.hypot(pod.x - bay.x, pod.y - bay.y) >= 30) {
            const nx = (pod.x - CX) / (dCenter || 1), ny = (pod.y - CY) / (dCenter || 1);
            pod.x = CX + nx * (ST_R + 16);
            pod.y = CY + ny * (ST_R + 16);
            if (spdNow > 70 && pod.safe <= 0) {
              lives--; pod.safe = 1.5; fx.shake(9);
              if (lives <= 0) { sfx('lose-gently'); over(n, `You completed ${docks} gentle station docks!`); }
              else { sfx('bump'); shout(fx, W, pod.x, pod.y - 26, 'Hull Bump!', '#ff9cb8', 13); }
            } else {
              sfx('click-switch', { vol: 0.35 });
            }
            pod.vx = nx * 45; pod.vy = ny * 45;
          }

          // Orbiting space buoys
          for (const b of buoys) {
            b.a += b.spd * dt;
            const bx = CX + Math.cos(b.a) * b.r, by = CY + Math.sin(b.a) * b.r;
            const db = Math.hypot(pod.x - bx, pod.y - by);
            if (db < 26) {
              const nx = (pod.x - bx) / (db || 1), ny = (pod.y - by) / (db || 1);
              pod.vx = nx * 75; pod.vy = ny * 75;
              pod.x = bx + nx * 27; pod.y = by + ny * 27;
              sfx('bounce', { vol: 0.45, rate: 1.2 });
            }
          }
          on.note(`${hearts(lives)}  FUEL ${Math.round(pod.fuel)}%`);
          thrustOn = false;
        }

        // Starry orbital backdrop
        sky(c, W, H, '#080e29', '#121f4a', '#10183d');
        starfield(c, W, H, t, 0, 46);

        // Space station rotating ring & solar wings
        c.save(); c.translate(CX, CY); c.rotate(stA);
        // Solar panels
        for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
          c.save(); c.rotate(a);
          box(c, ST_R - 8, -10, 34, 20, 4, '#3668b8');
          line(c, [[ST_R + 4, -10], [ST_R + 4, 10]], '#7af0ff55', 2);
          line(c, [[ST_R + 16, -10], [ST_R + 16, 10]], '#7af0ff55', 2);
          c.restore();
        }
        // Main habitat ring
        c.strokeStyle = '#9aaeff'; c.lineWidth = 22;
        c.beginPath(); c.arc(0, 0, ST_R - 12, 0, 7); c.stroke();
        c.strokeStyle = '#dbe4ff'; c.lineWidth = 6;
        c.beginPath(); c.arc(0, 0, ST_R - 12, 0, 7); c.stroke();
        // Spokes & smiling hub
        for (let i = 0; i < 4; i++) {
          const a = i * Math.PI / 2;
          line(c, [[0, 0], [Math.cos(a) * (ST_R - 12), Math.sin(a) * (ST_R - 12)]], '#7c8ed9', 7);
        }
        dot(c, 0, 0, 26, '#5c6bc4');
        dot(c, 0, 0, 20, '#8ea2ff');
        c.restore();

        // Active glowing docking bay & welcome runway
        const bay = bayPos();
        c.save(); c.translate(bay.x, bay.y); c.rotate(bay.a);
        const pulse = 0.65 + Math.sin(t * 7) * 0.35;
        // Welcome guide chevrons
        for (let k = 1; k <= 3; k++) {
          const cx = 18 + k * 20;
          c.strokeStyle = `rgba(125,255,158,${(pulse * (1 - k * 0.22)).toFixed(2)})`;
          c.lineWidth = 3.5; c.lineCap = 'round';
          c.beginPath(); c.moveTo(cx + 8, -12); c.lineTo(cx, 0); c.lineTo(cx + 8, 12); c.stroke();
        }
        box(c, -14, -20, 26, 40, 8, '#286e4c');
        box(c, -8, -14, 18, 28, 5, '#7dff9e');
        dot(c, 10, -14, 4, '#ffe478');
        dot(c, 10, 14, 4, '#ffe478');
        c.restore();

        // Drifting space buoys
        for (const b of buoys) {
          const bx = CX + Math.cos(b.a) * b.r, by = CY + Math.sin(b.a) * b.r;
          dot(c, bx, by, 12, '#ff8fc444');
          dot(c, bx, by, 9, '#ff7aa8');
          dot(c, bx, by, 4, '#ffe478');
        }

        // Player star-pod
        if (pod.safe <= 0 || Math.sin(t * 28) > 0) {
          c.save(); c.translate(pod.x, pod.y); c.rotate(pod.a);
          // Thruster nozzle & flame
          box(c, -18, -6, 8, 12, 3, '#7c8ed9');
          if (keys.has('up') || keys.has('jump') || ptr) {
            dot(c, -22, 0, 6 + Math.sin(t * 36) * 2, '#7af0ff');
          }
          // Round pod hull
          dot(c, 0, 0, 15, '#fff');
          c.strokeStyle = '#7af0ff'; c.lineWidth = 3;
          c.beginPath(); c.arc(0, 0, 15, 0, 7); c.stroke();
          // Front docking ring & cute visor
          box(c, 11, -7, 6, 14, 3, '#ffe478');
          oval(c, 2, 0, 7, 9, '#2e3c78');
          dot(c, 4, -3, 2, '#fff');
          c.restore();
        }

        // Speed indicator bar at bottom
        const spdNow = Math.hypot(pod.vx, pod.vy);
        const gentleOk = spdNow < 110;
        words(c, `DOCKS: ${docks}  •  SPEED: ${gentleOk ? 'GENTLE' : 'FAST!'}`, W / 2, H - 24, 13, gentleOk ? '#7dff9e' : '#ff9cb8');
      },
    };
  },
};

// ---------- 12. Shield Orbit (meteordef)
export const meteordef = {
  id: 'meteordef', look: .55,
  name: 'Shield Orbit',
  colour: '#ffe04a',
  back: '#120d36',
  blurb: 'Bounce space pebbles into cosmic rings',
  tip: 'Aim your curved shield to ricochet pebbles straight through the glowing cosmic rings for +50!',
  how: 'Move your mouse/finger around the smiling planet — or press Left and Right — to spin your curved glowing energy shield. Tap or press Space to pulse your shield on contact and bounce incoming space pebbles right into the orbiting cosmic rings!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<circle cx="40" cy="42" r="16" fill="#7dff9e"/><circle cx="35" cy="40" r="2.2" fill="#1d2350"/><circle cx="45" cy="40" r="2.2" fill="#1d2350"/><path d="M35 46q5 4 10 0" fill="none" stroke="#1d2350" stroke-width="2.2" stroke-linecap="round"/><path d="M18 28a26 26 0 0 1 44 0" fill="none" stroke="#6be3ff" stroke-width="7" stroke-linecap="round"/><circle cx="62" cy="18" r="7" fill="none" stroke="#ffe04a" stroke-width="3"/><circle cx="20" cy="16" r="5" fill="#ff94c2"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H / 2, PLANET_R = 46, SHIELD_R = 76, SHIELD_SPAN = 0.68;
    let shieldA = -Math.PI / 2, pulse = 0, pulseCool = 0, dizzy = 0;
    let pebbles = [], rings = [], n = 0, streak = 0, lives = 4, bounced = 0, spawnT = 0.3;
    const PEB_COLS = ['#ff94c2', '#ffb86b', '#c794ff', '#7ae8ff'];

    for (let i = 0; i < 3; i++) {
      rings.push({ a: (i / 3) * Math.PI * 2, r: 178, spd: 0.35 * (i % 2 ? -1 : 1), col: ['#ffe04a', '#7af0ff', '#ff70c8'][i], flash: 0 });
    }

    function angDiff(a, b) {
      let d = (a - b) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return d;
    }

    function spawnPebble() {
      const a = rnd(0, Math.PI * 2);
      const dist = Math.hypot(W / 2, H / 2) + 26;
      const spd = rnd(84, 118 + Math.min(80, bounced * 2.2));
      const gold = Math.random() < 0.2;
      pebbles.push({
        x: CX + Math.cos(a) * dist,
        y: CY + Math.sin(a) * dist,
        vx: -Math.cos(a) * spd,
        vy: -Math.sin(a) * spd,
        r: gold ? 14 : rnd(11, 15),
        gold,
        col: gold ? '#ffe04a' : pick(PEB_COLS),
        out: false,
        rot: rnd(0, 6.28),
      });
    }

    function doPulse() {
      if (pulseCool > 0 || this.dead) return;
      pulse = 1;
      pulseCool = 0.45;
      sfx('twinkle', { vol: 0.4, rate: 1.4 });
    }

    spawnPebble();
    on.note(hearts(lives));

    return {
      down(x, y) { shieldA = Math.atan2(y - CY, x - CX); doPulse.call(this); },
      move(x, y) { shieldA = Math.atan2(y - CY, x - CX); },
      hover(x, y) { shieldA = Math.atan2(y - CY, x - CX); },
      press(k) { if (k === 'jump' || k === 'go') doPulse.call(this); },
      auto() {
        const incoming = pebbles
          .filter((p) => !p.out)
          .sort((a, b) => Math.hypot(a.x - CX, a.y - CY) - Math.hypot(b.x - CX, b.y - CY))[0];
        if (!incoming) return;
        const pa = Math.atan2(incoming.y - CY, incoming.x - CX);
        // Slightly angle shield toward nearest cosmic ring to bank shots in!
        const nearRing = [...rings].sort((a, b) => Math.abs(angDiff(a.a, pa)) - Math.abs(angDiff(b.a, pa)))[0];
        const aimBias = nearRing ? clamp(angDiff(nearRing.a, pa) * 0.28, -0.22, 0.22) : 0;
        const wantA = pa + aimBias;
        const diff = angDiff(wantA, shieldA);
        shieldA += clamp(diff, -0.18, 0.18);
        if (Math.hypot(incoming.x - CX, incoming.y - CY) < SHIELD_R + 28 && Math.abs(diff) < 0.35) doPulse.call(this);
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          if (keys.has('left')) shieldA -= 4.4 * dt;
          if (keys.has('right')) shieldA += 4.4 * dt;
          pulse = Math.max(0, pulse - dt * 3.2);
          pulseCool = Math.max(0, pulseCool - dt);
          dizzy = Math.max(0, dizzy - dt);

          for (const rg of rings) {
            rg.a += rg.spd * dt;
            rg.flash = Math.max(0, rg.flash - dt * 2.5);
          }

          spawnT -= dt;
          if (spawnT <= 0 && pebbles.filter((p) => !p.out).length < 5) {
            spawnPebble();
            spawnT = Math.max(0.65, 1.45 - bounced * 0.02);
          }

          for (const p of pebbles) {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.rot += dt * 3;
            const d = Math.hypot(p.x - CX, p.y - CY);
            const pa = Math.atan2(p.y - CY, p.x - CX);

            if (!p.out) {
              // Check curved shield bounce
              if (d <= SHIELD_R + p.r + 6 && d >= SHIELD_R - p.r - 12 && Math.abs(angDiff(pa, shieldA)) <= SHIELD_SPAN + 0.14) {
                p.out = true;
                bounced++;
                streak++;
                const superHit = pulse > 0.25;
                // Reflect outward, biased by where on the curved shield it struck!
                const offset = angDiff(pa, shieldA) / SHIELD_SPAN;
                const outA = shieldA + offset * 0.95;
                const outSpd = superHit ? 380 : 285;
                p.vx = Math.cos(outA) * outSpd;
                p.vy = Math.sin(outA) * outSpd;
                const pts = (p.gold ? 30 : 15) + (superHit ? 10 : 0);
                n += pts; on.score(n, true);
                sfx(superHit ? 'bumper' : 'bounce', { rate: 1 + Math.min(streak, 10) * 0.04 });
                fx.burst(p.x, p.y, { n: superHit ? 18 : 10, colours: ['#6be3ff', p.col, '#fff'], shapes: ['star', 'dot'], gravity: 0, speed: 160 });
                if (superHit) shout(fx, W, p.x, p.y - 24, `SUPER BOING! +${pts}`, '#7af0ff', 13);
              } else if (d < PLANET_R + p.r - 4) {
                // Bonked the smiling planet!
                p.gone = true;
                dizzy = 1.2;
                streak = 0;
                lives--;
                on.note(hearts(lives));
                fx.shake(10);
                fx.burst(p.x, p.y, { n: 20, colours: [p.col, '#fff', '#ff6e9c'], gravity: 0, speed: 170 });
                if (lives <= 0) { sfx('lose-gently'); over(n, `You bounced ${bounced} space pebbles away!`); }
                else { sfx('bump'); shout(fx, W, CX, CY - 62, 'Bonk!', '#ff9cb8', 14); }
              }
            } else {
              // Check if deflected pebble flies through an orbiting cosmic ring!
              for (const rg of rings) {
                const rx = CX + Math.cos(rg.a) * rg.r, ry = CY + Math.sin(rg.a) * rg.r;
                if (Math.hypot(p.x - rx, p.y - ry) < 34) {
                  p.gone = true;
                  rg.flash = 1;
                  const pts = (p.gold ? 80 : 50) + Math.min(40, streak * 5);
                  n += pts; on.score(n, true);
                  sfx('star', { vol: 0.75, rate: 1.1 });
                  sfx('chime', { vol: 0.65, rate: 1.15 });
                  fx.burst(rx, ry, { n: 26, colours: [rg.col, '#ffe478', '#fff'], shapes: ['star', 'ring'], gravity: 0, speed: 210 });
                  shout(fx, W, rx, ry - 28, `COSMIC RING! +${pts}`, rg.col, 14);
                  break;
                }
              }
            }
          }
          pebbles = pebbles.filter((p) => !p.gone && p.x > -80 && p.x < W + 80 && p.y > -80 && p.y < H + 80);
          if (!pebbles.length && !this.dead) spawnPebble();
        }

        // Deep indigo cosmos
        sky(c, W, H, '#0c0829', '#191247', '#100c36');
        starfield(c, W, H, t, 0, 48);

        // Orbit guide circle for cosmic rings
        c.strokeStyle = '#ffffff14'; c.lineWidth = 2; c.setLineDash([6, 8]);
        c.beginPath(); c.arc(CX, CY, 178, 0, 7); c.stroke();
        c.setLineDash([]);

        // Orbiting cosmic target rings
        for (const rg of rings) {
          const rx = CX + Math.cos(rg.a) * rg.r, ry = CY + Math.sin(rg.a) * rg.r;
          const rr = 26 + rg.flash * 9 + Math.sin(t * 5 + rg.a) * 2;
          dot(c, rx, ry, rr, rg.col + '28');
          c.strokeStyle = rg.col; c.lineWidth = 5 + rg.flash * 3;
          c.beginPath(); c.arc(rx, ry, rr, 0, 7); c.stroke();
          c.strokeStyle = '#fff'; c.lineWidth = 2;
          c.beginPath(); c.arc(rx, ry, rr - 5, 0, 7); c.stroke();
        }

        // Tiny smiling planet at center
        dot(c, CX, CY, PLANET_R + 10, '#7dff9e1e');
        dot(c, CX, CY, PLANET_R, '#58c785');
        oval(c, CX - 16, CY - 14, 15, 10, '#8effb3', -0.4);
        oval(c, CX + 18, CY + 14, 14, 10, '#8effb3', 0.3);
        oval(c, CX + 14, CY - 18, 9, 7, '#4fa8ff');
        if (dizzy > 0) {
          words(c, '×   ×', CX, CY - 4, 16, '#1d2350');
          dot(c, CX, CY + 14, 5, '#1d2350');
        } else {
          eyes(c, CX, CY - 5, 11, 5.5, Math.cos(shieldA) * 0.5, Math.sin(shieldA) * 0.5, t);
          smile(c, CX, CY + 7, 10, '#1d2350', 3);
          dot(c, CX - 20, CY + 6, 4.5, '#ff8fc477');
          dot(c, CX + 20, CY + 6, 4.5, '#ff8fc477');
        }

        // Curved glowing energy shield arc
        const sr = SHIELD_R + pulse * 10;
        c.strokeStyle = pulse > 0.2 ? '#ffe478' : '#6be3ff';
        c.lineWidth = 12 + pulse * 5;
        c.lineCap = 'round';
        c.beginPath();
        c.arc(CX, CY, sr, shieldA - SHIELD_SPAN, shieldA + SHIELD_SPAN);
        c.stroke();
        c.strokeStyle = '#fff';
        c.lineWidth = 4;
        c.beginPath();
        c.arc(CX, CY, sr, shieldA - SHIELD_SPAN + 0.08, shieldA + SHIELD_SPAN - 0.08);
        c.stroke();

        // Space pebbles
        for (const p of pebbles) {
          c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
          if (p.out) dot(c, -p.vx * 0.03, -p.vy * 0.03, p.r * 0.65, p.col + '55');
          if (p.gold) {
            draw(c, 'star', 0, 0, p.r + 2, '#ffe04a', 0);
          } else {
            dot(c, 0, 0, p.r, p.col);
            dot(c, -p.r * 0.3, -p.r * 0.25, p.r * 0.3, '#ffffff66');
            eyes(c, 0, 0, p.r * 0.3, Math.max(2, p.r * 0.18), 0, 0, t + p.rot);
          }
          c.restore();
        }
        words(c, streak > 1 ? `STREAK ×${streak}` : 'BOUNCE INTO RINGS!', W / 2, H - 26, 14, '#ffe478');
      },
    };
  },
};

export const ROOM11 = [orbit, rover, saucer, warp, satdock, meteordef];
