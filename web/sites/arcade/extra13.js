// Room 13 — The Clocktower: brass pendulum leaps, bronze bell choirs, escapement gear dashes, sand-flip hourglasses, watchmaker jewel snaps, and moonlit owl glides.
import { keys, rnd, pick, clamp } from '/shared/fort.js';
import { sfx, sound } from './hush.js';
import { svg, draw, dot, oval, box, line, words, sky, eyes, smile, hearts, shout } from './bits.js';

// Shared clocktower stone & slow turning silhouette gear backdrop
function drawCog(c, x, y, r, teeth, rot, col) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const rad = i % 2 === 0 ? r : r * 0.8;
    const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
  c.restore();
}

function clocktowerBg(c, W, H, t, offset = 0) {
  // Subtle giant brass clockwork cogs turning in the stonework
  drawCog(c, 58, ((160 + offset * 0.25) % (H + 160)) - 80, 62, 10, t * 0.25, '#ffffff0c');
  drawCog(c, W - 44, ((420 + offset * 0.2) % (H + 160)) - 80, 74, 12, -t * 0.2, '#ffffff0a');
  // Faint moonlit clockface dial high in the belfry
  c.save();
  c.strokeStyle = 'rgba(255, 226, 148, 0.12)';
  c.lineWidth = 4;
  c.beginPath(); c.arc(W / 2, 180, 118, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    c.beginPath();
    c.moveTo(W / 2 + Math.cos(a) * 102, 180 + Math.sin(a) * 102);
    c.lineTo(W / 2 + Math.cos(a) * 114, 180 + Math.sin(a) * 114);
    c.stroke();
  }
  c.restore();
}

// ---------- 7. Swing Leap (pendulum)
export const pendulum = {
  id: 'pendulum', look: .55,
  name: 'Swing Leap',
  colour: '#f5be4f',
  back: '#1a1b38',
  blurb: 'Leap from swinging pendulum to pendulum',
  tip: 'Tap Space or click when your pendulum swings toward the next brass bob above!',
  how: 'Press Space, Up, or tap the screen to leap your tiny clockwork mouse from one swinging brass pendulum bob to the next up the towering belfry! Steer slightly mid-air with Left/Right and grab gleaming wind-up keys.',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#232247"/><path d="M40 6L26 48" stroke="#d9a143" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="52" r="13" fill="#f5c256" stroke="#8a5a18" stroke-width="2.5"/><path d="M54 6L62 28" stroke="#d9a143" stroke-width="3" stroke-linecap="round"/><circle cx="63" cy="32" r="9" fill="#f5c256"/><circle cx="24" cy="37" r="7" fill="#d9dfe8"/><circle cx="19" cy="31" r="3.5" fill="#ffb8c9"/><circle cx="29" cy="31" r="3.5" fill="#ffb8c9"/><circle cx="22" cy="36" r="1.5" fill="#1d2350"/><circle cx="26" cy="36" r="1.5" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    let bobs = [], keysList = [], cam = 0, topIdx = 0, n = 0, lives = 4;
    let mouse = { x: W / 2, y: 470, vx: 0, vy: 0, ride: null, lastRide: null, cool: 0, facing: 1 };
    let simT = 0;

    function bobPos(b, time) {
      const th = Math.sin(time * b.freq + b.phase) * b.amp;
      const dth = Math.cos(time * b.freq + b.phase) * b.amp * b.freq;
      return {
        x: b.px + Math.sin(th) * b.len,
        y: b.py + Math.cos(th) * b.len,
        vx: Math.cos(th) * b.len * dth,
        vy: -Math.sin(th) * b.len * dth,
        th,
      };
    }

    function addBob(idx) {
      const py = 360 - idx * 148;
      const len = 112;
      const px = idx === 0 ? W / 2 : rnd(120, W - 120);
      const amp = idx === 0 ? 0.55 : rnd(0.55, 0.85);
      const freq = idx === 0 ? 1.55 : rnd(1.5, 2.15 + Math.min(0.6, idx * 0.03));
      const b = { idx, px, py, len, amp, freq, phase: idx * 1.4, r: 22, visited: idx === 0 };
      bobs.push(b);
      if (idx > 0) {
        keysList.push({ x: clamp((px + bobs[bobs.length - 2].px) / 2 + rnd(-30, 30), 60, W - 60), y: py + len + 72, got: false, bob: rnd(0, 6) });
      }
      return b;
    }

    function ensureBobs() {
      if (!bobs.length) addBob(0);
      while (bobs.at(-1).py > cam - 360) addBob(bobs.at(-1).idx + 1);
      bobs = bobs.filter((b) => b.py < cam + H + 260);
      keysList = keysList.filter((k) => !k.got && k.y < cam + H + 120);
    }

    function leap() {
      if (!mouse.ride) return;
      const pos = bobPos(mouse.ride, simT);
      mouse.x = pos.x;
      mouse.y = pos.y - 16;
      mouse.vx = clamp(pos.vx * 0.85, -240, 240);
      mouse.vy = -565;
      mouse.lastRide = mouse.ride;
      mouse.ride = null;
      mouse.cool = 0.2;
      sfx('jump', { vol: 0.65, rate: 1.15 });
      fx.burst(mouse.x, mouse.y - cam, { n: 10, colours: ['#ffd466', '#fff', '#a6d8ff'], speed: 120, size: 4 });
    }

    ensureBobs();
    mouse.ride = bobs[0];
    const p0 = bobPos(bobs[0], 0);
    mouse.x = p0.x; mouse.y = p0.y - 16;
    on.note(hearts(lives));

    return {
      down() { leap(); },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') leap(); },
      auto() {
        if (mouse.ride) {
          const next = bobs.find((b) => b.idx === mouse.ride.idx + 1);
          if (!next) return;
          const cur = bobPos(mouse.ride, simT);
          // Predict next bob position ~0.5s later
          const fut = bobPos(next, simT + 0.48);
          const projX = cur.x + clamp(cur.vx * 0.85, -240, 240) * 0.48;
          if (Math.abs(projX - fut.x) < 42) leap();
        } else {
          // Gentle mid-air steer toward the next pendulum bob
          const next = bobs.find((b) => b.idx === (mouse.lastRide?.idx ?? 0) + 1);
          if (next) {
            const np = bobPos(next, simT);
            mouse.vx += clamp((np.x - mouse.x) * 6, -180, 180) * 0.04;
          }
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          simT += dt;
          mouse.cool = Math.max(0, mouse.cool - dt);

          if (mouse.ride) {
            const pos = bobPos(mouse.ride, simT);
            mouse.x = pos.x;
            mouse.y = pos.y - 16;
            if (Math.abs(pos.vx) > 15) mouse.facing = Math.sign(pos.vx);
          } else {
            if (keys.has('left')) mouse.vx -= 380 * dt;
            if (keys.has('right')) mouse.vx += 380 * dt;
            mouse.vx = clamp(mouse.vx, -280, 280);
            mouse.vy += 880 * dt;
            mouse.x = clamp(mouse.x + mouse.vx * dt, 24, W - 24);
            mouse.y += mouse.vy * dt;
            if (Math.abs(mouse.vx) > 15) mouse.facing = Math.sign(mouse.vx);

            // Check landing on any pendulum bob
            for (const b of bobs) {
              if (mouse.cool > 0 && b === mouse.lastRide) continue;
              const pos = bobPos(b, simT);
              if (Math.hypot(mouse.x - pos.x, mouse.y - (pos.y - 8)) < b.r + 22) {
                mouse.ride = b;
                mouse.vx = 0; mouse.vy = 0;
                sfx('clock-tick', { vol: 0.7, rate: 1.15 });
                if (!b.visited) {
                  b.visited = true;
                  const jumpGain = Math.max(1, b.idx - topIdx);
                  if (b.idx > topIdx) {
                    topIdx = b.idx;
                    const pts = jumpGain > 1 ? 75 * jumpGain : 30;
                    n += pts;
                    on.score(n, true);
                    sfx(jumpGain > 1 ? 'level-up' : 'chime', { rate: 1 + Math.min(topIdx, 10) * 0.04 });
                    fx.burst(pos.x, pos.y - cam, { n: jumpGain > 1 ? 24 : 14, colours: ['#ffd466', '#fff', '#a6d8ff'], shapes: ['star'] });
                    shout(fx, W, pos.x, pos.y - cam - 34, jumpGain > 1 ? `SUPER SWING! +${pts}` : `Caught! +${pts}`, '#ffe478', 13);
                  }
                }
                break;
              }
            }

            // Collect wind-up keys
            for (const k of keysList) {
              if (!k.got && Math.hypot(mouse.x - k.x, mouse.y - k.y) < 30) {
                k.got = true;
                n += 25;
                on.score(n, true);
                sfx('coin', { rate: 1.15 });
                fx.burst(k.x, k.y - cam, { n: 12, colours: ['#ffd466', '#fff'], shapes: ['star'] });
                shout(fx, W, k.x, k.y - cam - 18, '+25 Key!', '#ffe478', 12);
              }
            }

            // Fell below camera -> bounce onto velvet cushion & return to last safe bob
            if (mouse.y > cam + H + 30) {
              lives--;
              on.note(hearts(lives));
              fx.shake(8);
              if (lives <= 0) {
                over(n, `Leapt ${topIdx} pendulum${topIdx === 1 ? '' : 's'} up the belfry!`);
              } else {
                sfx('boing', { vol: 0.75 });
                const safe = mouse.lastRide ?? bobs[0];
                mouse.ride = safe;
                mouse.vx = 0; mouse.vy = 0;
                const sp = bobPos(safe, simT);
                mouse.x = sp.x; mouse.y = sp.y - 16;
                shout(fx, W, W / 2, H - 100, 'Velvet Bounce!', '#ffb8d9', 14);
              }
            }
          }

          const targetCam = Math.min(cam, mouse.y - H * 0.56);
          cam += (targetCam - cam) * Math.min(1, dt * 6);
          ensureBobs();
        }

        // Moonlit clocktower shaft
        sky(c, W, H, '#12132e', '#22244d', '#33284a');
        clocktowerBg(c, W, H, t, -cam);

        // Side masonry pillars
        box(c, 0, 0, 20, H, 0, '#181833');
        box(c, W - 20, 0, 20, H, 0, '#181833');

        // Draw swinging brass pendulums
        for (const b of bobs) {
          const pos = bobPos(b, simT);
          const sy = b.py - cam, by = pos.y - cam;
          if (by < -140 || sy > H + 140) continue;
          // Pivot bracket & rod
          dot(c, b.px, sy, 7, '#a8772e');
          line(c, [[b.px, sy], [pos.x, by]], '#d9a44a', 5);
          // Gleaming brass bob
          dot(c, pos.x, by, b.r + 3, '#8a5919');
          dot(c, pos.x, by, b.r, b.visited ? '#ffd978' : '#f0b84c');
          dot(c, pos.x - 6, by - 6, 6, '#fff3c4aa');
          if (!b.visited) {
            c.strokeStyle = 'rgba(255,228,120,0.45)';
            c.lineWidth = 2.5;
            c.beginPath(); c.arc(pos.x, by, b.r + 6 + Math.sin(t * 5 + b.idx) * 3, 0, Math.PI * 2); c.stroke();
          }
        }

        // Launch trajectory preview dots while riding
        if (mouse.ride) {
          const pos = bobPos(mouse.ride, simT);
          const lvx = clamp(pos.vx * 0.85, -240, 240);
          for (let i = 1; i <= 5; i++) {
            const pt = i * 0.085;
            const px = pos.x + lvx * pt;
            const py = (pos.y - 16) - 565 * pt + 0.5 * 880 * pt * pt - cam;
            dot(c, px, py, 3.8 - i * 0.4, 'rgba(255,244,180,0.65)');
          }
        }

        // Floating brass wind-up keys
        for (const k of keysList) {
          if (k.got) continue;
          const ky = k.y - cam + Math.sin(t * 4 + k.bob) * 6;
          if (ky < -30 || ky > H + 30) continue;
          dot(c, k.x, ky, 15, '#ffd46633');
          c.strokeStyle = '#ffd466'; c.lineWidth = 3;
          c.beginPath(); c.arc(k.x - 6, ky, 6, 0, Math.PI * 2); c.arc(k.x + 6, ky, 6, 0, Math.PI * 2); c.stroke();
          line(c, [[k.x, ky], [k.x, ky + 14]], '#ffd466', 3.5);
        }

        // Tiny clockwork mouse
        const my = mouse.y - cam;
        c.save();
        c.translate(mouse.x, my);
        c.scale(mouse.facing, 1);
        // Curled spring tail
        line(c, [[-12, 4], [-20, 0], [-24, 6]], '#d9a44a', 2.5);
        // Round ears
        dot(c, -5, -13, 6.5, '#d5dce8'); dot(c, -5, -13, 3.8, '#ffb3c6');
        dot(c, 6, -13, 6.5, '#d5dce8'); dot(c, 6, -13, 3.8, '#ffb3c6');
        // Body
        oval(c, 0, 0, 14, 12, '#e2e8f2');
        // Tiny brass aviator goggles
        dot(c, 6, -3, 4.5, '#d99a32'); dot(c, 6, -3, 2.6, '#9be8ff');
        dot(c, 13, 1, 2.8, '#ff85a2'); // pink nose
        c.restore();

        words(c, `HEIGHT ${topIdx} · TAP TO LEAP!`, W / 2, 28, 13, '#ffe49e');
      },
    };
  },
};

// ---------- 8. Bell Choir (chimes)
export const chimes = {
  id: 'chimes', look: .55,
  name: 'Bell Choir',
  colour: '#ffca57',
  back: '#1b163b',
  blurb: 'Ring four glowing tower bells in rhythm',
  tip: 'Tap the four glowing bells (or press Left, Down, Up, Right) right when notes cross the golden ring!',
  how: 'Musical sparks glide down four stained-glass ribbons toward the bronze tower bells. Tap any bell column on screen — or press Left (A), Down (S), Up (W), Right (D) — right as a note reaches the golden strike ring to ring out harmonies!',
  pad: [['left', 'down'], ['up', 'right']],
  art: svg('<rect width="80" height="80" rx="14" fill="#231c4f"/><path d="M18 58h14c-1-12-3-20-7-20s-6 8-7 20z" fill="#ff8ab3"/><path d="M34 58h14c-1-14-3-22-7-22s-6 8-7 22z" fill="#ffd452"/><path d="M50 58h14c-1-12-3-20-7-20s-6 8-7 20z" fill="#70e0ff"/><circle cx="25" cy="22" r="5" fill="#ff8ab3"/><circle cx="41" cy="14" r="6" fill="#ffd452"/><circle cx="57" cy="26" r="5" fill="#70e0ff"/>'),
  make({ W, H, fx, on, over }) {
    const HIT_Y = H - 118;
    const LANE_X = [74, 184, 296, 406];
    const LANE_COLS = ['#ff7eb6', '#ffd452', '#70e0ff', '#9dff85'];
    const LANE_LABELS = ['◀', '▼', '▲', '▶'];
    const LANE_RATES = [1.0, 1.122, 1.26, 1.498]; // C - D - E - G warm pentatonic chimes
    const MELODY = [0, 1, 2, 3, 2, 1, 0, 2, 3, 2, 1, 3, 2, 0, 1, 2, 3, 1, 0, 2];

    let notes = [], bells = [0, 0, 0, 0], n = 0, combo = 0, lives = 6;
    let spawnT = 0.25, stepIdx = 0, hits = 0;

    function spawnNote() {
      const lane = MELODY[stepIdx % MELODY.length];
      stepIdx++;
      const spd = 225 + Math.min(130, hits * 2.4);
      notes.push({ lane, y: -26, vy: spd, hit: false });
      // Occasional harmonious two-bell duet once warmed up
      if (hits > 10 && stepIdx % 7 === 0) {
        const lane2 = (lane + 2) % 4;
        notes.push({ lane: lane2, y: -26, vy: spd, hit: false });
      }
    }

    function ringBell(lane) {
      bells[lane] = 1;
      // Find closest unhit note in this lane
      const cand = notes
        .filter((nt) => !nt.hit && nt.lane === lane)
        .sort((a, b) => Math.abs(a.y - HIT_Y) - Math.abs(b.y - HIT_Y))[0];

      const err = cand ? Math.abs(cand.y - HIT_Y) : 999;
      if (cand && err < 64) {
        cand.hit = true;
        hits++;
        combo++;
        const mult = Math.min(4, 1 + Math.floor(combo / 6));
        const perfect = err < 26;
        const pts = (perfect ? 30 : 15) * mult;
        n += pts;
        on.score(n, true);
        if (combo > 0 && combo % 20 === 0 && lives < 6) {
          lives++;
          on.note(hearts(lives));
        }
        sfx('chime', { vol: 0.75, rate: LANE_RATES[lane] });
        fx.burst(LANE_X[lane], HIT_Y, {
          n: perfect ? 20 : 12,
          colours: [LANE_COLS[lane], '#fff', '#ffe078'],
          shapes: ['star', 'dot'],
          gravity: 60,
        });
        shout(fx, W, LANE_X[lane], HIT_Y - 40, perfect ? `PERFECT! +${pts}` : `Good +${pts}`, LANE_COLS[lane], perfect ? 13 : 11);
      } else {
        // Gentle dry clink if tapped with no note nearby
        combo = 0;
        sfx('tick', { vol: 0.35, rate: 0.75 });
      }
    }

    // Seed initial falling notes so action begins immediately
    notes.push({ lane: 0, y: 120, vy: 225, hit: false });
    notes.push({ lane: 1, y: 20, vy: 225, hit: false });
    notes.push({ lane: 2, y: -80, vy: 225, hit: false });
    on.note(hearts(lives));

    return {
      down(x) {
        const lane = clamp(Math.floor((x / W) * 4), 0, 3);
        ringBell(lane);
      },
      press(k) {
        const map = { left: 0, down: 1, up: 2, right: 3 };
        if (k in map) ringBell(map[k]);
      },
      auto() {
        for (let l = 0; l < 4; l++) {
          const near = notes.find((nt) => !nt.hit && nt.lane === l && Math.abs(nt.y - HIT_Y) < 12);
          if (near) ringBell(l);
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          for (let i = 0; i < 4; i++) bells[i] = Math.max(0, bells[i] - dt * 4.5);

          spawnT -= dt;
          if (spawnT <= 0) {
            spawnT = Math.max(0.36, 0.68 - Math.min(0.28, hits * 0.004));
            spawnNote();
          }

          for (const nt of notes) {
            nt.y += nt.vy * dt;
            if (!nt.hit && nt.y > HIT_Y + 62) {
              nt.hit = true;
              lives--;
              combo = 0;
              on.note(hearts(lives));
              sfx('bump', { vol: 0.55, rate: 0.85 });
              fx.shake(6);
              shout(fx, W, LANE_X[nt.lane], HIT_Y - 20, 'Missed', '#ff8a9e', 12);
              if (lives <= 0) over(n, `Rang ${hits} resonant belfry chime${hits === 1 ? '' : 's'}!`);
            }
          }
          notes = notes.filter((nt) => !nt.hit && nt.y < H + 40);
        }

        // Stained-glass belfry backdrop
        sky(c, W, H, '#151238', '#271e59', '#1c1540');
        clocktowerBg(c, W, H, t);

        // 4 stained-glass chime lanes
        for (let i = 0; i < 4; i++) {
          const lx = LANE_X[i];
          box(c, lx - 44, 44, 88, H - 90, 14, i % 2 ? '#ffffff0a' : '#ffffff06');
          line(c, [[lx, 48], [lx, HIT_Y]], LANE_COLS[i] + '44', 4);

          // Golden strike target ring
          const glow = bells[i];
          dot(c, lx, HIT_Y, 34 + glow * 8, LANE_COLS[i] + (glow > 0.1 ? '55' : '1f'));
          c.strokeStyle = glow > 0.1 ? '#fff' : LANE_COLS[i];
          c.lineWidth = 4;
          c.beginPath(); c.arc(lx, HIT_Y, 27, 0, Math.PI * 2); c.stroke();

          // Glowing bronze tower bell below strike line
          c.save();
          c.translate(lx, HIT_Y + 56);
          c.rotate(Math.sin(t * 28) * glow * 0.28);
          c.fillStyle = glow > 0.1 ? '#ffe478' : '#d49b3b';
          c.beginPath();
          c.moveTo(-22, 16);
          c.quadraticCurveTo(-18, -18, 0, -22);
          c.quadraticCurveTo(18, -18, 22, 16);
          c.closePath(); c.fill();
          dot(c, 0, 18, 6, '#9c621d');
          words(c, LANE_LABELS[i], 0, 2, 15, '#2b1b0a');
          c.restore();
        }

        // Falling luminous music notes
        for (const nt of notes) {
          const lx = LANE_X[nt.lane];
          dot(c, lx, nt.y, 23, LANE_COLS[nt.lane] + '44');
          dot(c, lx, nt.y, 16, LANE_COLS[nt.lane]);
          draw(c, 'note', lx, nt.y, 10, '#fff');
        }

        const mult = Math.min(4, 1 + Math.floor(combo / 6));
        words(c, combo > 1 ? `HARMONY ×${mult} · STREAK ${combo}` : 'RING THE BELLS ON THE BEAT!', W / 2, 26, 13, '#ffe49e');
      },
    };
  },
};

// ---------- 9. Tick Tock Trap (escapement)
export const escapement = {
  id: 'escapement', look: .55,
  name: 'Tick Tock Trap',
  colour: '#ff9d47',
  back: '#26182c',
  blurb: 'Dash through ticking gear teeth to the mainspring',
  tip: 'Watch the brass gear jaws tick wide open, then dash up fast — sidestep to grab golden oil drops!',
  how: 'Press Up or Space (or tap above) to dash upward through opening-and-closing brass escapement gear teeth. Use Left/Right (or tap left/right) to align with gaps and collect oil drops on your way to the Golden Mainspring!',
  pad: [['left', 'right'], ['up', 'jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#33203b"/><circle cx="18" cy="40" r="16" fill="#d49535" stroke="#7a4c14" stroke-width="3"/><circle cx="62" cy="40" r="16" fill="#d49535" stroke="#7a4c14" stroke-width="3"/><circle cx="40" cy="18" r="10" fill="none" stroke="#ffe052" stroke-width="3.5"/><circle cx="40" cy="60" r="9" fill="#ff844b"/><circle cx="37" cy="58" r="2" fill="#1d2350"/><circle cx="43" cy="58" r="2" fill="#1d2350"/>'),
  make({ W, H, fx, on, over }) {
    const TIERS_Y = [558, 466, 374, 282, 190, 96]; // 0 = start ledge, 1..4 = gear gates, 5 = Golden Mainspring
    let floor = 1, tier = 0, px = W / 2, py = TIERS_Y[0], inv = 0, n = 0, lives = 4, dashCool = 0;
    let gates = [], oils = [], simT = 0, winFlash = 0;

    function buildFloor() {
      gates = [];
      oils = [];
      for (let i = 1; i <= 4; i++) {
        const centerX = clamp(W / 2 + rnd(-82, 82), 132, W - 132);
        gates.push({
          tier: i,
          y: TIERS_Y[i],
          cx: centerX,
          freq: 1.55 + floor * 0.18 + (i % 2) * 0.3,
          phase: i * 1.35 + rnd(0, 1.5),
          maxGap: Math.max(46, 66 - floor * 2.5),
          open: 1,
        });
        oils.push({
          tier: i,
          x: clamp(centerX + rnd(-34, 34), 90, W - 90),
          y: TIERS_Y[i] - 42,
          got: false,
        });
      }
    }

    function gateOpening(g, time) {
      // Smoothly ticks open (1) and closed (0) on a crisp clockwork pulse
      const s = Math.sin(time * g.freq + g.phase);
      return clamp((s + 0.35) / 1.15, 0, 1);
    }

    function tryDashUp() {
      if (dashCool > 0 || winFlash > 0) return;
      dashCool = 0.22;
      const nextTier = tier + 1;
      if (nextTier <= 4) {
        const g = gates[nextTier - 1];
        const openAmt = gateOpening(g, simT);
        const halfGap = g.maxGap * openAmt;
        const distFromCenter = Math.abs(px - g.cx);
        if (openAmt > 0.34 && distFromCenter < halfGap + 12) {
          tier = nextTier;
          n += 20;
          on.score(n, true);
          sfx('zip', { vol: 0.55, rate: 1.15 + tier * 0.08 });
          fx.burst(px, g.y, { n: 10, colours: ['#ffd466', '#ff9d47', '#fff'], speed: 120, size: 4 });
        } else if (inv <= 0) {
          // Pinched by gear teeth!
          lives--;
          inv = 1.25;
          on.note(hearts(lives));
          sfx('bump', { vol: 0.7 });
          fx.shake(8);
          fx.burst(px, g.y + 18, { n: 16, colours: ['#ff7a5c', '#ffd466'] });
          shout(fx, W, px, g.y + 12, 'Clack!', '#ff96a6', 13);
          if (lives <= 0) over(n, `Conquered ${floor - 1} clockwork floor${floor - 1 === 1 ? '' : 's'}!`);
        }
      } else if (nextTier === 5) {
        // Reached the Golden Mainspring!
        tier = 5;
        winFlash = 0.85;
        const pts = 100 + floor * 25;
        n += pts;
        on.score(n, true);
        sfx('level-up', { rate: 1 + Math.min(floor, 6) * 0.05 });
        fx.burst(W / 2, TIERS_Y[5], { n: 30, colours: ['#ffe052', '#ff9d47', '#fff'], shapes: ['star'] });
        shout(fx, W, W / 2, TIERS_Y[5] + 24, `FLOOR ${floor} WOUND! +${pts}`, '#ffe052', 14);
      }
    }

    buildFloor();
    on.note(hearts(lives));

    return {
      down(x, y) {
        if (y < py - 24) {
          px = clamp(px + clamp(x - px, -55, 55), 56, W - 56);
          tryDashUp();
        } else {
          px = clamp(px + (x < px ? -48 : 48), 56, W - 56);
          sfx('click-switch', { vol: 0.35, rate: 1.2 });
        }
      },
      press(k) {
        if (k === 'up' || k === 'jump' || k === 'go') tryDashUp();
        else if (k === 'down' && tier > 0) { tier--; sfx('click-switch', { vol: 0.35 }); }
      },
      auto() {
        if (winFlash > 0) return;
        const nextTier = tier + 1;
        if (nextTier <= 4) {
          const g = gates[nextTier - 1];
          // Slide horizontally to align with the gear gate opening
          px += clamp((g.cx - px) * 0.18, -8, 8);
          const openAmt = gateOpening(g, simT);
          if (openAmt > 0.65 && Math.abs(px - g.cx) < 18 && dashCool <= 0) {
            tryDashUp();
          }
        } else if (nextTier === 5) {
          px += clamp((W / 2 - px) * 0.18, -8, 8);
          if (Math.abs(px - W / 2) < 28 && dashCool <= 0) tryDashUp();
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          simT += dt;
          inv = Math.max(0, inv - dt);
          dashCool = Math.max(0, dashCool - dt);

          if (winFlash > 0) {
            winFlash -= dt;
            if (winFlash <= 0) {
              floor++;
              tier = 0;
              px = W / 2;
              py = TIERS_Y[0];
              buildFloor();
            }
          } else {
            if (keys.has('left')) px -= 270 * dt;
            if (keys.has('right')) px += 270 * dt;
            px = clamp(px, 52, W - 52);
          }

          py += (TIERS_Y[tier] - py) * Math.min(1, dt * 18);

          for (const g of gates) g.open = gateOpening(g, simT);

          // Collect golden gear-oil drops
          for (const o of oils) {
            if (!o.got && Math.hypot(px - o.x, py - o.y) < 34) {
              o.got = true;
              n += 25;
              on.score(n, true);
              sfx('coin', { rate: 1.2 });
              fx.burst(o.x, o.y, { n: 10, colours: ['#ffe052', '#fff'], shapes: ['star'] });
              shout(fx, W, o.x, o.y - 16, 'Oil +25', '#ffe052', 11);
            }
          }
        }

        // Rich plum-and-brass clockwork interior
        sky(c, W, H, '#1c1229', '#311e42', '#20132b');
        clocktowerBg(c, W, H, t);

        // Safe wooden/brass ledges between tiers
        for (let i = 0; i < TIERS_Y.length; i++) {
          box(c, 28, TIERS_Y[i] + 18, W - 56, 8, 4, '#5e3c2c');
        }

        // Golden Mainspring goal at top
        c.save();
        c.translate(W / 2, TIERS_Y[5]);
        dot(c, 0, 0, 34, winFlash > 0 ? '#ffe05288' : '#ffe05226');
        c.strokeStyle = '#ffe052'; c.lineWidth = 4;
        c.beginPath();
        for (let i = 0; i < 36; i++) {
          const a = i * 0.45 + t * (winFlash > 0 ? 10 : 2.2);
          const r = 4 + i * 0.72;
          const x = Math.cos(a) * r, y = Math.sin(a) * r;
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
        c.restore();

        // Interlocking brass gear gates
        for (const g of gates) {
          const halfGap = g.maxGap * g.open;
          const leftEnd = g.cx - halfGap;
          const rightStart = g.cx + halfGap;
          const warn = g.open < 0.35;
          const jawCol = warn ? '#ff6f52' : '#d99a36';

          // Sliding brass escapement racks
          box(c, 16, g.y - 11, Math.max(0, leftEnd - 16), 22, 6, jawCol);
          box(c, rightStart, g.y - 11, Math.max(0, W - 16 - rightStart), 22, 6, jawCol);
          // Rotating brass cog wheels at jaw tips
          drawCog(c, leftEnd - 10, g.y, 18, 8, simT * g.freq * 2, warn ? '#ff9978' : '#f2c15c');
          drawCog(c, rightStart + 10, g.y, 18, 8, -simT * g.freq * 2, warn ? '#ff9978' : '#f2c15c');
          // Subtle green/gold safe gap indicator
          if (!warn) {
            box(c, leftEnd + 4, g.y - 3, Math.max(0, halfGap * 2 - 8), 6, 3, '#9dff8544');
          }
        }

        // Golden gear-oil droplets
        for (const o of oils) {
          if (o.got) continue;
          const oy = o.y + Math.sin(t * 4 + o.tier) * 4;
          dot(c, o.x, oy, 11, '#ffe05244');
          dot(c, o.x, oy, 7, '#ffd43b');
          dot(c, o.x - 2, oy - 2, 2.5, '#fff');
        }

        // Brass wind-up beetle sprite
        if (inv <= 0 || Math.sin(t * 26) > 0) {
          c.save();
          c.translate(px, py);
          dot(c, 0, 0, 18, '#ff9d4744');
          oval(c, 0, 0, 15, 13, '#ff8547');
          oval(c, 0, -3, 10, 7, '#ffbe7855');
          eyes(c, 0, -4, 5, 3.5, 0, -0.3, t);
          // Tiny wind-up key on its back
          line(c, [[0, 12], [0, 20]], '#ffd466', 3);
          oval(c, -4, 21, 4, 3, '#ffd466');
          oval(c, 4, 21, 4, 3, '#ffd466');
          c.restore();
        }

        words(c, `FLOOR ${floor} · DASH WHEN GEARS OPEN!`, W / 2, 26, 13, '#ffe49e');
      },
    };
  },
};

// ---------- 10. Sand Flip (hourglass)
export const hourglass = {
  id: 'hourglass', look: .55,
  name: 'Sand Flip',
  colour: '#66d9ff',
  back: '#1a2040',
  blurb: 'Sort coloured sand into jars & block pebbles',
  tip: 'Tilt Left, Center, or Right to route coloured sand into matching jars — tap Space to flip stray pebbles away!',
  how: 'Move Left/Right (or slide your mouse/finger) to aim the brass sand-chute into the Gold, Sapphire, or Ruby hourglass jars. Tap Space, Up, or click to snap the brass sifter shield and bounce grumpy grey pebbles aside!',
  pad: [['left', 'right'], ['jump']],
  art: svg('<rect width="80" height="80" rx="14" fill="#212852"/><path d="M24 12h32L42 38l14 28H24l14-28z" fill="#ffffff22" stroke="#e6b355" stroke-width="3" stroke-linejoin="round"/><path d="M30 16h20L40 34z" fill="#ffd452"/><path d="M32 62h16l-8-14z" fill="#66d9ff"/><line x1="40" y1="36" x2="40" y2="48" stroke="#ff7eb6" stroke-width="3" stroke-dasharray="3 3"/>'),
  make({ W, H, fx, on, over }) {
    const CHUTE_Y = 308;
    const JAR_Y = H - 108;
    const JARS = [
      { idx: 0, x: 96, col: '#ffd452', name: 'Amber', fill: 0 },
      { idx: 1, x: W / 2, col: '#5ed4ff', name: 'Sapphire', fill: 0 },
      { idx: 2, x: W - 96, col: '#ff78a8', name: 'Ruby', fill: 0 },
    ];

    let chuteLane = 1, chuteAng = 0, flipT = 0, flipCool = 0;
    let grains = [], n = 0, streak = 0, wrongStreak = 0, lives = 5, flips = 0, spawnT = 0.25;

    function spawnGrain() {
      const pebble = Math.random() < Math.min(0.3, 0.16 + flips * 0.015);
      const kind = pebble ? -1 : Math.floor(rnd(0, 3));
      const spd = 155 + Math.min(95, flips * 8);
      grains.push({
        x: W / 2 + rnd(-10, 10),
        y: 88,
        vx: 0,
        vy: spd,
        kind, // -1 = pebble, 0/1/2 = jar colour
        routed: false,
        deflected: false,
        r: pebble ? 13 : 10,
      });
    }

    function flipShield() {
      if (flipCool > 0) return;
      flipT = 0.26;
      flipCool = 0.34;
      sfx('flip-card', { vol: 0.65, rate: 1.15 });
    }

    // Seed initial grains
    grains.push({ x: W / 2, y: 160, vx: 0, vy: 155, kind: 1, routed: false, deflected: false, r: 10 });
    grains.push({ x: W / 2, y: 80, vx: 0, vy: 155, kind: 0, routed: false, deflected: false, r: 10 });
    on.note(hearts(lives));

    return {
      down(x) {
        const lane = x < W * 0.35 ? 0 : x > W * 0.65 ? 2 : 1;
        if (lane === chuteLane) flipShield();
        else chuteLane = lane;
      },
      move(x) { chuteLane = x < W * 0.35 ? 0 : x > W * 0.65 ? 2 : 1; },
      hover(x) { chuteLane = x < W * 0.35 ? 0 : x > W * 0.65 ? 2 : 1; },
      press(k) {
        if (k === 'left') chuteLane = clamp(chuteLane - 1, 0, 2);
        else if (k === 'right') chuteLane = clamp(chuteLane + 1, 0, 2);
        else if (k === 'jump' || k === 'up' || k === 'go') flipShield();
      },
      auto() {
        const approaching = grains
          .filter((g) => !g.routed && !g.deflected && g.y < CHUTE_Y + 6)
          .sort((a, b) => b.y - a.y)[0];
        if (!approaching) return;
        if (approaching.kind === -1) {
          if (CHUTE_Y - approaching.y < 36 && flipCool <= 0) flipShield();
        } else {
          chuteLane = approaching.kind;
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          flipT = Math.max(0, flipT - dt);
          flipCool = Math.max(0, flipCool - dt);

          const wantAng = (chuteLane - 1) * 0.56;
          chuteAng += (wantAng - chuteAng) * Math.min(1, dt * 16);

          spawnT -= dt;
          if (spawnT <= 0) {
            spawnT = Math.max(0.45, 0.85 - Math.min(0.32, flips * 0.025));
            spawnGrain();
          }

          for (const g of grains) {
            if (g.deflected) {
              g.vy += 420 * dt;
              g.x += g.vx * dt;
              g.y += g.vy * dt;
              continue;
            }
            g.x += g.vx * dt;
            g.y += g.vy * dt;

            // Reach the brass diverter vane
            if (!g.routed && g.y >= CHUTE_Y - 12) {
              if (flipT > 0 && g.kind === -1) {
                // Pebble blocked cleanly!
                g.deflected = true;
                g.vx = (Math.random() < 0.5 ? -1 : 1) * 290;
                g.vy = -190;
                n += 20;
                streak++;
                on.score(n, true);
                sfx('pop', { rate: 1.3 });
                fx.burst(g.x, CHUTE_Y, { n: 12, colours: ['#ffe49e', '#c9d4e8', '#fff'], speed: 140 });
                shout(fx, W, g.x, CHUTE_Y - 26, 'Blocked! +20', '#ffe49e', 12);
                continue;
              }
              g.routed = true;
              const targetJar = JARS[chuteLane];
              const fallTime = Math.max(0.35, (JAR_Y - g.y) / g.vy);
              g.vx = (targetJar.x - g.x) / fallTime;
              g.targetJar = chuteLane;
            }

            // Reach the bottom hourglass jars
            if (g.routed && g.y >= JAR_Y - 18) {
              g.gone = true;
              const jar = JARS[g.targetJar];
              if (g.kind === -1) {
                lives--;
                streak = 0;
                on.note(hearts(lives));
                sfx('bump', { vol: 0.7 });
                fx.shake(8);
                fx.burst(jar.x, JAR_Y - 14, { n: 14, colours: ['#9aa6bd', '#6a748a'] });
                shout(fx, W, jar.x, JAR_Y - 46, 'Pebble Clog!', '#ff96a6', 13);
                if (lives <= 0) over(n, `Flipped ${flips} sparkling hourglass jar${flips === 1 ? '' : 's'}!`);
              } else if (g.kind === jar.idx) {
                wrongStreak = 0;
                streak++;
                jar.fill++;
                const pts = 15 + Math.min(20, streak * 2);
                n += pts;
                on.score(n, true);
                sfx('tick', { vol: 0.55, rate: 0.95 + jar.fill * 0.08 });
                fx.burst(jar.x, JAR_Y - 14, { n: 8, colours: [jar.col, '#fff'], speed: 95, size: 4 });
                if (jar.fill >= 5) {
                  jar.fill = 0;
                  flips++;
                  n += 80;
                  on.score(n, true);
                  sfx('level-up', { rate: 1.05 + (flips % 4) * 0.06 });
                  fx.burst(jar.x, JAR_Y - 10, { n: 26, colours: [jar.col, '#ffe478', '#fff'], shapes: ['star'] });
                  shout(fx, W, jar.x, JAR_Y - 56, `SAND FLIP! +80`, jar.col, 14);
                }
              } else {
                streak = 0;
                wrongStreak++;
                sfx('bad', { vol: 0.45 });
                shout(fx, W, jar.x, JAR_Y - 42, 'Wrong Jar!', '#ffb8c9', 12);
                if (wrongStreak >= 3) {
                  wrongStreak = 0;
                  lives--;
                  on.note(hearts(lives));
                  fx.shake(6);
                  if (lives <= 0) over(n, `Flipped ${flips} sparkling hourglass jar${flips === 1 ? '' : 's'}!`);
                }
              }
            }
          }
          grains = grains.filter((g) => !g.gone && g.y < H + 40 && g.x > -40 && g.x < W + 40);
        }

        // Deep indigo clocktower glasswork
        sky(c, W, H, '#121836', '#1e2752', '#171c3d');
        clocktowerBg(c, W, H, t);

        // Top antique sand hopper funnel
        c.fillStyle = '#c99038';
        c.beginPath();
        c.moveTo(W / 2 - 58, 36); c.lineTo(W / 2 + 58, 36);
        c.lineTo(W / 2 + 16, 94); c.lineTo(W / 2 - 16, 94);
        c.closePath(); c.fill();
        box(c, W / 2 - 64, 30, 128, 10, 4, '#f0be60');

        // Guide tracks from diverter to the 3 jars
        for (const jar of JARS) {
          const active = chuteLane === jar.idx;
          line(c, [[W / 2, CHUTE_Y + 6], [jar.x, JAR_Y - 34]], active ? jar.col + '88' : '#ffffff14', active ? 6 : 3);
        }

        // Pivoting brass sand-chute & sifter flip shield
        c.save();
        c.translate(W / 2, CHUTE_Y);
        if (flipT > 0) {
          // Raised golden sifter shield!
          box(c, -48, -22, 96, 12, 6, '#ffe478');
          dot(c, 0, -16, 26, '#ffe47833');
        }
        c.rotate(chuteAng);
        box(c, -14, -18, 28, 42, 8, '#d99e3c');
        box(c, -9, -14, 18, 34, 5, JARS[chuteLane].col);
        c.restore();
        dot(c, W / 2, CHUTE_Y, 8, '#fff2c4');

        // 3 crystal hourglass jars along bottom
        for (const jar of JARS) {
          const fillH = (jar.fill / 5) * 66;
          // Glass body
          box(c, jar.x - 42, JAR_Y - 26, 84, 80, 16, '#ffffff14');
          if (fillH > 0) {
            box(c, jar.x - 36, JAR_Y + 48 - fillH, 72, fillH, 10, jar.col);
          }
          c.strokeStyle = chuteLane === jar.idx ? jar.col : '#ffffff55';
          c.lineWidth = chuteLane === jar.idx ? 4 : 2.5;
          c.beginPath(); c.roundRect(jar.x - 42, JAR_Y - 26, 84, 80, 16); c.stroke();
          // Brass caps
          box(c, jar.x - 46, JAR_Y - 34, 92, 10, 4, '#d99e3c');
          box(c, jar.x - 46, JAR_Y + 52, 92, 10, 4, '#d99e3c');
          words(c, `${jar.fill}/5`, jar.x, JAR_Y + 74, 12, jar.col);
        }

        // Falling sand grains & stray grey pebbles
        for (const g of grains) {
          if (g.kind === -1) {
            dot(c, g.x, g.y, g.r, '#8c96ab');
            dot(c, g.x - 3, g.y - 3, 4, '#c2cbde');
            eyes(c, g.x, g.y, 4, 2.5, 0, 0.2, t);
          } else {
            const col = JARS[g.kind].col;
            dot(c, g.x, g.y, g.r + 4, col + '44');
            draw(c, 'star', g.x, g.y, g.r, col, t * 3);
          }
        }

        words(c, 'AIM CHUTE FOR COLOUR · SPACE FLIPS PEBBLES', W / 2, 18, 12, '#ffe49e');
      },
    };
  },
};

// ---------- 11. Watchmaker / Jewel Snap (watchmaker)
export const watchmaker = {
  id: 'watchmaker', look: .55,
  name: 'Jewel Snap',
  colour: '#ff6b8b',
  back: '#1c152e',
  blurb: 'Snap the orbiting jewel into the ruby socket',
  tip: 'Tap Space or click the exact instant the golden jewel crosses the glowing ruby bearing!',
  how: 'Watch the golden jewel sweep smoothly around the antique pocket-watch dial. Tap anywhere — or press Space, Up, or Enter — at the exact moment it lines up with the glowing ruby socket to reverse the hand and build streak combos!',
  pad: null,
  art: svg('<rect width="80" height="80" rx="14" fill="#261b3d"/><circle cx="40" cy="42" r="28" fill="#18122b" stroke="#e6b355" stroke-width="4"/><circle cx="40" cy="14" r="7" fill="#ff5478" stroke="#fff" stroke-width="2"/><line x1="40" y1="42" x2="54" y2="24" stroke="#ffd466" stroke-width="4" stroke-linecap="round"/><circle cx="56" cy="22" r="5" fill="#fff29c"/><circle cx="40" cy="42" r="5" fill="#e6b355"/>'),
  make({ W, H, fx, on, over }) {
    const CX = W / 2, CY = H / 2 + 8, DIAL_R = 162;
    const ENAMELS = ['#191438', '#152c3d', '#33172e', '#163329'];

    let angle = -Math.PI / 2, dir = 1, speed = 2.05;
    let targetA = 0.6, bonusA = null;
    let n = 0, streak = 0, snaps = 0, level = 1, lives = 4, flash = 0, snapCool = 0;

    function nextTarget() {
      // Always place the next socket at least 75 degrees away so the player has fair sightline
      const offset = dir * rnd(1.35, 3.6);
      targetA = (angle + offset + Math.PI * 4) % (Math.PI * 2);
      bonusA = Math.random() < 0.35 ? (targetA + dir * 0.42 + Math.PI * 4) % (Math.PI * 2) : null;
    }

    function angDiff(a, b) {
      return Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
    }

    function snap() {
      if (snapCool > 0) return;
      snapCool = 0.14;
      const err = angDiff(angle, targetA);
      const tol = Math.max(0.16, 0.25 - level * 0.008);
      const perfectTol = tol * 0.48;
      const jx = CX + Math.cos(angle) * DIAL_R;
      const jy = CY + Math.sin(angle) * DIAL_R;

      if (err <= tol) {
        snaps++;
        streak++;
        const perfect = err <= perfectTol;
        const pts = (perfect ? 50 : 25) * Math.min(5, 1 + Math.floor(streak / 4));
        n += pts;
        on.score(n, true);
        flash = 1;
        dir *= -1;
        speed = Math.min(4.6, 2.05 + snaps * 0.09);
        sfx(perfect ? 'sparkle' : 'click-switch', { rate: 1 + Math.min(streak, 12) * 0.04 });
        fx.burst(jx, jy, {
          n: perfect ? 26 : 14,
          colours: ['#ff5c8a', '#ffe052', '#fff'],
          shapes: ['star', 'dot'],
          gravity: 0,
        });
        shout(fx, W, jx, jy - 22, perfect ? `PERFECT SNAP! +${pts}` : `Snapped! +${pts}`, perfect ? '#ffe052' : '#ff9ec4', perfect ? 14 : 12);

        if (snaps % 5 === 0) {
          level++;
          n += 100;
          on.score(n, true);
          sfx('level-up', { rate: 1.05 });
          shout(fx, W, CX, CY - 90, `MOVEMENT ${level}! +100`, '#ffe052', 16);
        }
        nextTarget();
      } else {
        lives--;
        streak = 0;
        on.note(hearts(lives));
        sfx('bump', { vol: 0.7 });
        fx.shake(9);
        fx.burst(jx, jy, { n: 12, colours: ['#ff6b8b', '#aaa'], gravity: 0, size: 4 });
        shout(fx, W, jx, jy - 20, 'Slip!', '#ff8a9e', 13);
        if (lives <= 0) over(n, `Set ${snaps} precision watch jewel${snaps === 1 ? '' : 's'}!`);
      }
    }

    on.note(hearts(lives));

    return {
      down() { snap(); },
      press(k) { if (k === 'jump' || k === 'up' || k === 'go') snap(); },
      auto() {
        if (angDiff(angle, targetA) < 0.065 && snapCool <= 0) snap();
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          snapCool = Math.max(0, snapCool - dt);
          flash = Math.max(0, flash - dt * 3.5);
          angle = (angle + dir * speed * dt + Math.PI * 4) % (Math.PI * 2);
        }

        // Velvet watchmaker workbench backdrop
        sky(c, W, H, '#171129', '#291d45', '#171129');
        clocktowerBg(c, W, H, t);

        // Pocket watch crown & bow at top of case
        box(c, CX - 18, CY - DIAL_R - 46, 36, 22, 6, '#d9a143');
        c.strokeStyle = '#f2c566'; c.lineWidth = 6;
        c.beginPath(); c.arc(CX, CY - DIAL_R - 54, 20, 0, Math.PI * 2); c.stroke();

        // Outer gold pocket watch bezel
        dot(c, CX, CY, DIAL_R + 24, '#9c6821');
        dot(c, CX, CY, DIAL_R + 18, '#e8b654');
        dot(c, CX, CY, DIAL_R + 6, ENAMELS[(level - 1) % ENAMELS.length]);

        // Decorative moving internal watch cogs
        drawCog(c, CX - 48, CY - 26, 46, 10, t * dir * 0.9, '#d9a14328');
        drawCog(c, CX + 44, CY + 34, 54, 12, -t * dir * 0.75, '#ffd46622');

        // Dial tick marks
        for (let i = 0; i < 60; i++) {
          const a = (i / 60) * Math.PI * 2;
          const major = i % 5 === 0;
          const r0 = DIAL_R - (major ? 16 : 8), r1 = DIAL_R - 2;
          c.strokeStyle = major ? '#ffe49e' : '#ffffff44';
          c.lineWidth = major ? 3 : 1.5;
          c.beginPath();
          c.moveTo(CX + Math.cos(a) * r0, CY + Math.sin(a) * r0);
          c.lineTo(CX + Math.cos(a) * r1, CY + Math.sin(a) * r1);
          c.stroke();
        }

        // Glowing ruby bearing socket zone
        const tol = Math.max(0.16, 0.25 - level * 0.008);
        c.strokeStyle = 'rgba(255, 107, 139, 0.45)';
        c.lineWidth = 18;
        c.beginPath(); c.arc(CX, CY, DIAL_R, targetA - tol, targetA + tol); c.stroke();
        c.strokeStyle = '#ffe052';
        c.lineWidth = 6;
        c.beginPath(); c.arc(CX, CY, DIAL_R, targetA - tol * 0.42, targetA + tol * 0.42); c.stroke();

        const tx = CX + Math.cos(targetA) * DIAL_R;
        const ty = CY + Math.sin(targetA) * DIAL_R;
        dot(c, tx, ty, 17, '#ff5c8a44');
        dot(c, tx, ty, 11, '#ff4778');
        dot(c, tx - 3, ty - 3, 3.5, '#ffd6e4');

        // Sweep watch hand & orbiting golden jewel
        const jx = CX + Math.cos(angle) * DIAL_R;
        const jy = CY + Math.sin(angle) * DIAL_R;
        line(c, [[CX, CY], [jx, jy]], '#f5c256', 6);
        dot(c, CX, CY, 14, '#e6b14c');
        dot(c, CX, CY, 6, '#fff3b8');

        // Orbiting golden jewel head
        dot(c, jx, jy, 14 + flash * 8, '#ffe47855');
        draw(c, 'star', jx, jy, 12, '#ffe052', angle);
        dot(c, jx, jy, 5, '#fff');

        // Center streak badge
        words(c, streak > 1 ? `×${streak}` : `M${level}`, CX, CY + 54, 24, '#ffe49e');
        words(c, 'TAP WHEN JEWEL HITS RUBY!', W / 2, H - 34, 13, '#ffd6e4');
      },
    };
  },
};

// ---------- 12. Belfry Glide (owlflight)
export const owlflight = {
  id: 'owlflight', look: .55,
  name: 'Belfry Glide',
  colour: '#9ce6ff',
  back: '#121a3b',
  blurb: 'Swoop a snowy owl past chimes & feathers',
  tip: 'Guide your snowy owl smoothly through the moonlit chime openings and scoop up silver feathers!',
  how: 'Steer the snowy tower owl with arrow keys or drag/hover your finger or mouse to glide gracefully between tall bronze tower chimes. Collect floating silver feathers for combo bonuses and listen to the belfry chimes ring as you swoop past!',
  pad: [['left', 'right'], ['up', 'down']],
  art: svg('<rect width="80" height="80" rx="14" fill="#16214a"/><circle cx="62" cy="18" r="10" fill="#fff3c4"/><rect x="14" y="4" width="8" height="26" rx="4" fill="#d9a143"/><rect x="14" y="54" width="8" height="22" rx="4" fill="#d9a143"/><path d="M26 42q16-16 32 0-16 8-32 0z" fill="#eef6ff"/><circle cx="42" cy="40" r="10" fill="#fff"/><circle cx="38" cy="39" r="3" fill="#ffd43b"/><circle cx="46" cy="39" r="3" fill="#ffd43b"/><circle cx="38" cy="39" r="1.4" fill="#1d2350"/><circle cx="46" cy="39" r="1.4" fill="#1d2350"/><path d="M40 42l2 4 2-4z" fill="#ff9d47"/>'),
  make({ W, H, fx, on, over }) {
    const CHIME_RATES = [1.0, 1.122, 1.26, 1.498, 1.68];
    let owl = { x: 126, y: H / 2, vx: 0, vy: 0, wing: 0, inv: 0, shield: 0 };
    let gates = [], feathers = [], ptr = null, n = 0, passed = 0, combo = 0, lives = 4;
    let gateT = 0.2, scrollX = 0;

    function spawnGate(startX = null) {
      const gapH = Math.max(138, 186 - Math.min(44, passed * 1.6));
      const gapY = rnd(130 + gapH / 2, H - 130 - gapH / 2);
      const x = startX ?? W + 56;
      gates.push({
        x, gapY, gapH,
        w: 38,
        scored: false,
        ringGlow: 0,
        rate: CHIME_RATES[gates.length % CHIME_RATES.length],
      });
      // Float 2 luminous owl feathers near/through the opening arc
      feathers.push({ x: x - 88, y: clamp(gapY + rnd(-55, 55), 86, H - 86), got: false, bob: rnd(0, 6) });
      feathers.push({ x: x + 10, y: clamp(gapY + rnd(-34, 34), 86, H - 86), got: false, bob: rnd(0, 6) });
    }

    spawnGate(W * 0.72);
    spawnGate(W * 1.28);
    on.note(hearts(lives));

    return {
      down(x, y) { ptr = [clamp(x, 42, W - 90), clamp(y, 46, H - 46)]; },
      move(x, y) { ptr = [clamp(x, 42, W - 90), clamp(y, 46, H - 46)]; },
      hover(x, y) { ptr = [clamp(x, 42, W - 90), clamp(y, 46, H - 46)]; },
      up() { ptr = null; },
      press(k) {
        if (k === 'left' || k === 'right' || k === 'up' || k === 'down') ptr = null;
        if (k === 'jump') { owl.vy = -210; sfx('whoosh', { vol: 0.35, rate: 1.3 }); }
      },
      auto() {
        const nextGate = gates.find((g) => g.x + g.w / 2 > owl.x - 16);
        const nearFeather = feathers.find((f) => !f.got && f.x > owl.x - 10 && f.x < owl.x + 120);
        if (nextGate && nextGate.x - owl.x < 185) {
          ptr = [132, nextGate.gapY];
        } else if (nearFeather) {
          ptr = [132, nearFeather.y];
        } else if (nextGate) {
          ptr = [132, nextGate.gapY];
        } else {
          ptr = [132, H / 2];
        }
      },
      draw(c, dt, t) {
        if (this.dead) dt = 0;
        if (dt) {
          const spd = 152 + Math.min(95, passed * 3.2);
          scrollX += spd * dt;
          owl.wing += dt * 11;
          owl.inv = Math.max(0, owl.inv - dt);
          owl.shield = Math.max(0, owl.shield - dt);

          // Smooth owl swoop-glide control (both keyboard & pointer!)
          let ax = 0, ay = 0;
          if (keys.has('left')) { ptr = null; ax -= 1; }
          if (keys.has('right')) { ptr = null; ax += 1; }
          if (keys.has('up')) { ptr = null; ay -= 1; }
          if (keys.has('down')) { ptr = null; ay += 1; }
          if (ax || ay) {
            owl.vx += (ax * 260 - owl.vx) * Math.min(1, dt * 8);
            owl.vy += (ay * 310 - owl.vy) * Math.min(1, dt * 8);
          } else if (ptr) {
            owl.vx += (clamp((ptr[0] - owl.x) * 5.2, -260, 260) - owl.vx) * Math.min(1, dt * 9);
            owl.vy += (clamp((ptr[1] - owl.y) * 5.6, -320, 320) - owl.vy) * Math.min(1, dt * 9);
          } else {
            // Gentle moonlight hover-glide
            owl.vx *= Math.pow(0.18, dt);
            owl.vy += (Math.sin(t * 2.5) * 28 - owl.vy) * Math.min(1, dt * 4);
          }

          owl.x = clamp(owl.x + owl.vx * dt, 40, W - 80);
          owl.y = clamp(owl.y + owl.vy * dt, 42, H - 42);

          gateT -= dt;
          if (gateT <= 0 && (!gates.length || gates.at(-1).x < W - 210)) {
            gateT = 0.2;
            spawnGate();
          }

          for (const g of gates) {
            g.x -= spd * dt;
            g.ringGlow = Math.max(0, g.ringGlow - dt * 2.5);

            // Check swooping cleanly through the chime gate
            if (!g.scored && g.x < owl.x) {
              g.scored = true;
              g.ringGlow = 1;
              passed++;
              n += 25;
              on.score(n, true);
              sfx('chime', { vol: 0.55, rate: g.rate });
              fx.burst(g.x, g.gapY - g.gapH / 2, { n: 8, colours: ['#ffe49e', '#9ce6ff'], speed: 95, gravity: 0, size: 4 });
              shout(fx, W, g.x + 12, g.gapY, `Chime! +25`, '#ffe49e', 12);
            }

            // Collision with upper or lower bronze chime tube
            const topEnd = g.gapY - g.gapH / 2;
            const botStart = g.gapY + g.gapH / 2;
            if (Math.abs(owl.x - g.x) < g.w / 2 + 16 && (owl.y - 14 < topEnd || owl.y + 14 > botStart)) {
              if (owl.inv <= 0) {
                if (owl.shield > 0) {
                  owl.shield = 0;
                  owl.inv = 0.9;
                  sfx('sparkle', { rate: 1.2 });
                  shout(fx, W, owl.x, owl.y - 24, 'Moon Shield!', '#9ce6ff', 12);
                } else {
                  lives--;
                  combo = 0;
                  owl.inv = 1.45;
                  owl.y = clamp(g.gapY, 80, H - 80);
                  on.note(hearts(lives));
                  sfx('owl', { vol: 0.7 });
                  fx.shake(8);
                  fx.burst(owl.x, owl.y, { n: 18, colours: ['#fff', '#9ce6ff', '#ffe49e'] });
                  shout(fx, W, owl.x, owl.y - 24, 'Hoo-bonk!', '#ffb8d9', 13);
                  if (lives <= 0) over(n, `Glided past ${passed} moonlit tower chime${passed === 1 ? '' : 's'}!`);
                }
              }
            }
          }
          gates = gates.filter((g) => g.x > -64);

          // Collect floating silver owl feathers
          for (const f of feathers) {
            f.x -= spd * dt;
            f.bob += dt * 3.5;
            const fy = f.y + Math.sin(f.bob) * 9;
            if (!f.got && Math.hypot(owl.x - f.x, owl.y - fy) < 28) {
              f.got = true;
              combo++;
              const pts = 15 + Math.min(25, combo * 3);
              n += pts;
              on.score(n, true);
              sfx('twinkle', { rate: 1 + Math.min(combo, 10) * 0.04 });
              fx.burst(f.x, fy, { n: 10, colours: ['#fff', '#9ce6ff', '#ffe49e'], shapes: ['star'], gravity: 0, size: 4 });
              if (combo % 5 === 0) {
                owl.shield = 4.5;
                shout(fx, W, f.x, fy - 20, `Moon Shield! +${pts}`, '#9ce6ff', 12);
              } else {
                shout(fx, W, f.x, fy - 18, `+${pts}`, '#d9f4ff', 11);
              }
            }
          }
          feathers = feathers.filter((f) => !f.got && f.x > -30);
        }

        // Moonlit midnight clocktower gallery
        sky(c, W, H, '#0b102b', '#172454', '#222b59');
        // Glowing full moon through belfry window
        dot(c, W - 92, 104, 56, '#fff3c422');
        dot(c, W - 92, 104, 34, '#fff7d6');
        // Parallax gothic arch silhouettes
        c.strokeStyle = 'rgba(156, 230, 255, 0.1)';
        c.lineWidth = 4;
        const archOff = -(scrollX * 0.35) % 180;
        for (let x = archOff - 180; x < W + 180; x += 180) {
          c.beginPath();
          c.moveTo(x, H); c.lineTo(x, 180);
          c.quadraticCurveTo(x + 90, 60, x + 180, 180);
          c.lineTo(x + 180, H);
          c.stroke();
        }
        clocktowerBg(c, W, H, t);

        // Tall bronze ringing chimes (top & bottom)
        for (const g of gates) {
          const topH = Math.max(0, g.gapY - g.gapH / 2);
          const botY = g.gapY + g.gapH / 2;
          const col = g.ringGlow > 0.1 ? '#ffe885' : '#cfa048';
          const rim = g.ringGlow > 0.1 ? '#fff' : '#f2ca74';

          // Upper hanging tubular chime
          box(c, g.x - g.w / 2, 0, g.w, topH, 8, col);
          box(c, g.x - g.w / 2 - 4, topH - 12, g.w + 8, 14, 6, rim);
          // Lower standing bronze column chime
          box(c, g.x - g.w / 2, botY, g.w, Math.max(0, H - botY), 8, col);
          box(c, g.x - g.w / 2 - 4, botY - 2, g.w + 8, 14, 6, rim);
          if (g.ringGlow > 0) {
            c.strokeStyle = `rgba(255,232,133,${g.ringGlow.toFixed(2)})`;
            c.lineWidth = 3;
            c.beginPath(); c.arc(g.x, topH, 24 + (1 - g.ringGlow) * 28, 0, Math.PI * 2); c.stroke();
          }
        }

        // Floating luminous owl feathers
        for (const f of feathers) {
          if (f.got) continue;
          const fy = f.y + Math.sin(f.bob) * 9;
          c.save(); c.translate(f.x, fy); c.rotate(Math.sin(f.bob * 0.7) * 0.35 - 0.3);
          oval(c, 0, 0, 14, 5, '#e8f7ff');
          line(c, [[-14, 0], [15, 0]], '#9ce6ff', 1.8);
          c.restore();
        }

        // Snowy tower owl
        if (owl.inv <= 0 || Math.sin(t * 26) > 0) {
          c.save();
          c.translate(owl.x, owl.y);
          c.rotate(clamp(owl.vy * 0.0012, -0.35, 0.35));
          if (owl.shield > 0) {
            c.strokeStyle = 'rgba(156,230,255,0.75)';
            c.lineWidth = 3;
            c.beginPath(); c.arc(0, 0, 29 + Math.sin(t * 8) * 2, 0, Math.PI * 2); c.stroke();
          }
          // Sweeping snowy wings
          const wy = Math.sin(owl.wing) * 10;
          oval(c, -8, -10 + wy * 0.7, 20, 8, '#dceeff', -0.25 + wy * 0.03);
          oval(c, -8, 10 - wy * 0.7, 20, 8, '#dceeff', 0.25 - wy * 0.03);
          // Plump white body & speckled feathers
          oval(c, 0, 0, 19, 15, '#ffffff');
          dot(c, -6, 3, 2.5, '#b8cde0'); dot(c, -2, -5, 2.5, '#b8cde0');
          // Golden owl eyes & beak
          dot(c, 10, -4, 5, '#ffd43b'); dot(c, 11, -4, 2.4, '#1d2350');
          dot(c, 10, 4, 5, '#ffd43b'); dot(c, 11, 4, 2.4, '#1d2350');
          c.fillStyle = '#ff9d47';
          c.beginPath(); c.moveTo(16, -2); c.lineTo(23, 0); c.lineTo(16, 2); c.closePath(); c.fill();
          c.restore();
        }

        words(c, combo > 1 ? `FEATHER STREAK ×${combo}` : 'SWOOP THROUGH CHIME GATES!', W / 2, 26, 13, '#d9f4ff');
      },
    };
  },
};

export const ROOM13 = [pendulum, chimes, escapement, hourglass, watchmaker, owlflight];
