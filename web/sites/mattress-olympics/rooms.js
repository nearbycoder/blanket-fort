// All 12 event room renderers and 12 animated bedroom preview thumbnails.
import { clamp } from '/shared/fort.js';
import { EDGE, SLIP, TALL, VAULT_BOARD, VAULT_BAR, HURDLE_END, CURL_TARGET, pile } from './sport.js';
import { INK, QUILTS, P, oval, box, poly, stroke, gym, judge, biscuit, bed, pillow, sock, wallpaper, frame, hurdleProp, bolster, lantern, plush } from './art.js';

const TILES = {};
export function paper(c, x0, y0, x1, y1, a, b, kind) {
  const k = a + b + kind;
  if (!TILES[k]) {
    const cv = Object.assign(document.createElement('canvas'), { width: 148, height: 148 });
    const q = cv.getContext('2d');
    wallpaper(q, -74, -74, 222, 222, a, b, kind);
    TILES[k] = c.createPattern(cv, 'repeat');
  }
  c.fillStyle = TILES[k];
  c.fillRect(x0, y0, x1 - x0, y1 - y0);
}

export const view1 = (c, w, hh, z, x, y) => { c.save(); c.translate(w / 2, hh / 2); c.scale(z, z); c.translate(-x, -y); };
export const shade = (c, x, y, r) => oval(c, x, y, r, r * .2, '#2a235026');
export const text = (c, s, x, y, z, col = '#fff') => {
  c.font = `400 ${z}px "Bagel Fat One"`; c.textAlign = 'center'; c.lineJoin = 'round';
  c.strokeStyle = INK; c.lineWidth = z * .18; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y);
};

function quiltCols(set) {
  const q = QUILTS[set.quilt] ?? QUILTS.rose;
  return [q[1], q[2]];
}

function audience(c, ids, xs, y, s, t, joy) {
  xs.forEach((x, i) => {
    c.save(); c.translate(x, y); c.scale(s, s);
    judge(c, ids[i] ?? 'ted', t, joy > 0 ? 1 : 0, i);
    c.restore();
  });
}

function pads(c, w, hh, a, b, on1, on2, press) {
  const d = Math.min(w * .25, 190);
  [[w / 2 - d, a, on1, '#4fb8d8', 'left'], [w / 2 + d, b, on2, '#ff6f91', 'right']].forEach(([x, s, on, col, k]) => {
    const down = [...press.values()].includes(k), y = hh - 74 + (down ? 5 : 0), rw = Math.min(w * .22, 130);
    c.globalAlpha = on ? 1 : .55;
    box(c, x - rw, hh - 108 + 8, rw * 2, 68, 30, '#2a235050');
    box(c, x - rw, y - 34, rw * 2, 68, 30, col);
    c.globalAlpha = 1;
    text(c, s, x, y + 10, Math.min(28, rw * .28));
  });
}

function meter(c, w, hh, v, label = '') {
  const W = Math.min(260, w * .6);
  box(c, w / 2 - W / 2, hh - 148, W, 20, 10, '#2a235060');
  box(c, w / 2 - W / 2 + 3, hh - 145, Math.max(14, (W - 6) * clamp(v, 0, 1)), 14, 7, v > .82 ? '#ffe27a' : '#fff');
  if (label) text(c, label, w / 2, hh - 156, 20, '#fff');
}

// ---------- 12 FULL ROOM RENDERERS
export const ROOMS = {
  // 1. The Big Bounce
  bounce(ctx) {
    const { c, w, hh, dt, t, e, E, set, best, cam, L, joy, fx, pose, person, fluffs } = ctx;
    const z = clamp(Math.min(w / 500, hh / 720), .6, 1.3), H = hh / z, W = w / z, floor = 86;
    const y0 = floor + (w < 600 ? 196 : 168) - H / 2;
    const lift = Math.max(0, e.h - (H * .62 - 160));
    cam.y += (lift - cam.y) * Math.min(1, dt * 8);
    view1(c, w, hh, z, 0, y0 - cam.y);
    const l = -W / 2, r = W / 2, T = y0 - cam.y - H / 2;
    paper(c, l, T - 10, r, floor, '#b79bea', '#c6aef0', 'stars');
    c.fillStyle = '#9b7bd6'; c.fillRect(l, floor - 26, W, 26);
    c.fillStyle = '#e0a878'; c.fillRect(l, floor, W, 400);
    c.fillStyle = '#d09664'; for (let i = 0; i < 5; i++) c.fillRect(l, floor + 26 + i * 42, W, 4);
    oval(c, 0, floor + 32, 290, 34, '#ff9ab8'); oval(c, 0, floor + 32, 250, 26, '#ffc4d6');
    box(c, -118, -560, 236, 210, 18, '#fff'); box(c, -106, -548, 212, 186, 10, '#23306e');
    oval(c, 50, -490, 26, 26, '#ffeaa0'); oval(c, 40, -496, 23, 23, '#23306e');
    for (let i = 0; i < 12; i++) oval(c, -92 + (i * i * 37 + i * 61) % 184, -536 + (i * i * 23 + i * 31) % 150, 1.5 + (i % 3), 1.5 + (i % 3), '#fff');
    c.fillStyle = '#fff'; c.fillRect(-4, -548, 8, 186);
    for (const s of [-1, 1]) {
      c.fillStyle = '#ff7a9a'; c.beginPath(); c.moveTo(s * 70, -572);
      c.quadraticCurveTo(s * 128 + Math.sin(t) * 3, -450, s * 112, -336); c.lineTo(s * 168, -336); c.lineTo(s * 162, -572); c.fill();
    }
    if (W > 760) { frame(c, -330, -330, 0); frame(c, 330, -350, 1); frame(c, 440, -230, 3); }
    for (let i = 1; i < 14; i++) { const y = -i * 45; c.fillStyle = i % 5 ? '#ffffff70' : '#fff'; c.fillRect(-222, y - 1.5, i % 5 ? 14 : 28, 3); }
    const by = -(best.high ?? 0) * 45;
    if (best.high) poly(c, '#ffd23a', -222, by, -196, by - 9, -196, by + 9);
    poly(c, '#ff4f7a', -190, -e.best, -168, -e.best - 8, -168, -e.best + 8);
    if (w >= 600) {
      const js = [Math.min(r - 260, 330), Math.min(r - 170, 420), Math.min(r - 80, 510)];
      box(c, js[0] - 56, floor - 30, 292, 64, 12, '#7a4ab8');
      audience(c, E.judges, js, floor - 38, .72, t, joy);
      box(c, js[0] - 60, floor - 34, 300, 18, 9, '#9468dc');
    }
    shade(c, 0, floor + 12, 210);
    bed(c, 330, e.squash, quiltCols(set));
    const d = e.squash * 34, air = !e.down;
    if (e.done || (e.left <= 0 && e.down)) pose('cheer');
    else if (e.pose) pose(e.pose, .35);
    else if (e.hold && e.h > 30) pose('tuck', .3);
    else if (!air) pose(e.flop === 2 ? 'flat' : e.flop ? 'sit' : 'stand', .4);
    else pose(e.v > 100 ? 'up' : 'fall', .12);
    const tw = e.pose === 'twirl' ? Math.cos(t * 22) : 1, hgt = 50 - L[5] * 8;
    if (!e.down && e.v < 0 && e.h < 420) {
      const T2 = e.h / 420; c.globalAlpha = 1 - T2;
      stroke(c, e.h < 90 ? '#ffe27a' : '#fff', 6, () => c.ellipse(0, 6, 60 + T2 * 150, 15 + T2 * 30, 0, 0, 7));
      c.globalAlpha = 1;
    }
    person(c, 0, -e.h - (e.flop === 2 && e.down ? 24 : hgt) + d, 1.08, {
      rot: e.down && e.flop === 2 ? 1.5 : -e.a,
      sx: tw * (1 + e.squash * .16 - (e.v > 300 ? .06 : 0)),
      sy: 1 - e.squash * .18 + (e.v > 300 ? .07 : 0),
      flap: clamp(-e.v / 700, -.2, 1),
    });
    fluffs(c, dt); fx.draw(c, dt); c.restore();
  },

  // 2. Pillow Long Jump
  longjump(ctx) {
    const { c, w, hh, dt, t, e, best, cam, press, fx, pose, person, fluffs } = ctx;
    const tall = hh > w, z = clamp(Math.min(w / 620, hh / 640), .56, 1.3), H = hh / z, W = w / z;
    const tx = clamp(e.x + W * .16, W / 2 - 170, 1650 - W / 2 + 200);
    const ty = -Math.max(0, e.h - 180) * .6 + (tall ? -70 : -60);
    cam.x += (tx - cam.x) * Math.min(1, dt * (e.mode === 'ready' ? 4 : 9));
    cam.y += (ty - cam.y) * Math.min(1, dt * 5);
    view1(c, w, hh, z, cam.x, cam.y);
    const l = cam.x - W / 2 - 10, r = cam.x + W / 2 + 10, T = cam.y - H / 2, floor = 78;
    paper(c, l, T, r, floor, '#ffd98a', '#ffe3a4', 'dots');
    c.fillStyle = '#f0b860'; c.fillRect(l, floor - 24, W + 20, 24);
    c.fillStyle = '#7ab8c8'; c.fillRect(l, floor, W + 20, 700);
    for (let x = Math.floor(l / 60) * 60; x < r; x += 60) for (let y = 0; y < 5; y++) oval(c, x + (y & 1) * 30, floor + 28 + y * 40, 9, 6, '#8fcad8');
    for (let i = Math.floor(l / 300); i < r / 300 + 1; i++) {
      if (i % 3 === 2) {
        const x = i * 300; box(c, x - 58, -240, 116, 318, [16, 16, 0, 0], '#fff');
        box(c, x - 48, -230, 96, 308, [10, 10, 0, 0], '#c88a5a');
        box(c, x - 34, -212, 68, 100, 6, '#b87848'); box(c, x - 34, -96, 68, 120, 6, '#b87848');
        oval(c, x + 34, -66, 6, 6, '#ffd23a');
      } else frame(c, i * 300, -230 - (i & 1) * 50, ((i % 4) + 4) % 4);
    }
    for (let i = 0; i < 4; i++) {
      const x = 5 + i * 170 - 90;
      box(c, x, 0, 164, 62, 14, ['#fff', '#e8e0fa', '#fff', '#e8e0fa'][i]);
      box(c, x, 30, 164, 34, 12, ['#ff7a9a', '#4fb8d8', '#6cc25a', '#ff9a4a'][i]);
      for (let k = 0; k < 4; k++) oval(c, x + 24 + k * 38, 47, 6, 6, '#ffffff80');
    }
    const q = 1 - clamp(Math.abs(EDGE - e.x) / 190, 0, 1);
    box(c, EDGE - 46, -3, 48, 10, 5, e.mode === 'run' && q > .4 ? '#ffe27a' : '#ff4f7a');
    if (e.mode !== 'air' && e.mode !== 'landed') {
      const y = -62 + Math.sin(t * 6) * 6; poly(c, '#ff4f7a', EDGE - 38, y - 18, EDGE - 6, y - 18, EDGE - 22, y + 8);
    }
    for (let j = 0; j < 3; j++) for (let i = 0; i < 26; i++) {
      const x = EDGE + 78 + i * 40 + (j & 1) * 20, y = -pile(x) + 24 + (2 - j) * -4 + j * 22;
      const dent = e.mode === 'landed' ? Math.max(0, 1 - Math.abs(x - e.x) / 70) * 22 : 0;
      if (x > l - 50 && x < r + 50) pillow(c, x, y + dent, 32, i * 7 + j * 5, Math.sin(i * 3 + j) * .3);
    }
    for (let i = 5; i < 30; i += 5) {
      const x = EDGE + i * SLIP; stroke(c, '#a86c48', 5, () => { c.moveTo(x, 40); c.lineTo(x, -pile(x) - 76); });
      poly(c, ['#4fb8d8', '#6cc25a', '#ff9a4a', '#ff7a9a', '#a77be8'][i / 5 - 1], x, -pile(x) - 78, x + 44, -pile(x) - 62 + Math.sin(t * 4 + i) * 3, x, -pile(x) - 46);
      c.fillStyle = '#fff'; c.font = '400 17px "Bagel Fat One"'; c.textAlign = 'left'; c.fillText(i, x + 5, -pile(x) - 56);
    }
    if (best.jump) { const x = EDGE + best.jump * SLIP; c.save(); c.translate(x, -pile(x) - 34); biscuit(c, 3, 13); c.restore(); }
    const run = e.mode === 'run', k = Math.floor(e.x / 34) % 2;
    if (e.mode === 'ready') pose('stand', .2); else if (run) pose(k ? 'runa' : 'runb', .45);
    else if (e.mode === 'air') pose(e.hold && e.flap > 0 ? 'glide' : e.vy > 0 ? 'up' : 'sit', .2); else pose('sit', .3);
    const y = e.mode === 'landed' ? -pile(e.x) - 16 : -e.h - 52 - (run ? Math.abs(Math.sin(e.x / 34 * 3.14)) * 9 : 0);
    if (e.mode !== 'air') shade(c, e.x, -1, 24);
    person(c, e.x, y, 1, {
      rot: run ? .16 : e.mode === 'air' ? clamp(-e.vy / 1400, -.2, .3) : 0,
      flap: e.hold && e.flap > 0 && e.mode === 'air' ? .5 + Math.sin(t * 40) * .7 : clamp(e.v / 460, 0, 1) * .8,
    });
    if (run && e.v > 330) {
      c.strokeStyle = '#ffffffb0'; c.lineWidth = 4;
      for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(e.x - 46 - i * 12, -30 - i * 22); c.lineTo(e.x - 84 - i * 12, -30 - i * 22); c.stroke(); }
    }
    fluffs(c, dt); fx.draw(c, dt); c.restore();
    pads(c, w, hh, 'Run', 'Jump', run || e.mode === 'ready', run, press);
    if (run || e.mode === 'ready') meter(c, w, hh, e.v / 460);
  },

  // 3. Bunk-Bed Vault
  vault(ctx) {
    const { c, w, hh, dt, t, e, E, set, cam, press, joy, fx, pose, person, fluffs } = ctx;
    const z = clamp(Math.min(w / 620, hh / 660), .56, 1.25), H = hh / z, W = w / z;
    const tx = clamp(e.x + W * .15, W / 2 - 140, 1180 - W / 2 + 120);
    const ty = -Math.max(0, e.h - 140) * .55 - 80;
    cam.x += (tx - cam.x) * Math.min(1, dt * 8);
    cam.y += (ty - cam.y) * Math.min(1, dt * 6);
    view1(c, w, hh, z, cam.x, cam.y);
    const l = cam.x - W / 2 - 20, r = cam.x + W / 2 + 20, T = cam.y - H / 2, floor = 72;
    paper(c, l, T, r, floor, '#9cc8f0', '#aed4f6', 'stripe');
    c.fillStyle = '#7ba8d4'; c.fillRect(l, floor - 22, W + 40, 22);
    c.fillStyle = '#e0a878'; c.fillRect(l, floor, W + 40, 600);
    c.fillStyle = '#d09664'; for (let i = 0; i < 5; i++) c.fillRect(l, floor + 26 + i * 38, W + 40, 4);
    for (let i = 0; i < 4; i++) frame(c, 120 + i * 320, -250, i);
    // rug runway
    box(c, -90, 4, VAULT_BOARD + 110, 44, 14, '#ff9ab8'); box(c, -70, 14, VAULT_BOARD + 70, 24, 10, '#ffc4d6');
    // springboard footstool
    const near = 1 - clamp(Math.abs(VAULT_BOARD - e.x) / 140, 0, 1);
    box(c, VAULT_BOARD - 38, -6, 76, 18, 7, near > .4 && e.mode === 'run' ? '#ffe27a' : '#ff6f91');
    box(c, VAULT_BOARD - 28, 10, 56, 20, 6, '#a86c48');
    if (e.mode === 'run' || e.mode === 'ready') {
      const ay = -54 + Math.sin(t * 7) * 6;
      poly(c, '#ffe27a', VAULT_BOARD - 16, ay - 16, VAULT_BOARD + 16, ay - 16, VAULT_BOARD, ay + 8);
    }
    // Bunk-bed tower at VAULT_BAR!
    const topY = -e.barH;
    box(c, VAULT_BAR - 48, topY - 12, 16, e.barH + 62, 6, '#8a5638');
    box(c, VAULT_BAR + 32, topY - 12, 16, e.barH + 62, 6, '#8a5638');
    const levels = Math.max(2, Math.round(e.barH / 62));
    const qCols = quiltCols(set);
    for (let i = 0; i < levels; i++) {
      const by = 4 - i * 62;
      box(c, VAULT_BAR - 40, by, 80, 34, 8, '#fff');
      box(c, VAULT_BAR - 40, by + 16, 80, 18, 6, i % 2 ? qCols[0] : '#4fb8d8');
    }
    // pillow crossbar on top
    if (!e.barHit) {
      box(c, VAULT_BAR - 56, topY - 12, 112, 14, 7, '#ffe27a');
      pillow(c, VAULT_BAR, topY - 14, 30, e.go, 0);
    } else {
      pillow(c, VAULT_BAR + 40, topY + 26, 28, e.go, .7);
    }
    // crash duvet behind bunk
    const dCols = quiltCols(set);
    box(c, VAULT_BAR + 68, -6, 360, 68, 28, dCols[0]);
    box(c, VAULT_BAR + 88, 6, 320, 38, 18, dCols[1]);
    audience(c, E.judges, [VAULT_BAR + 180, VAULT_BAR + 265, VAULT_BAR + 350], -22, .68, t, joy);
    // broomstick vault pole during early vault
    if (e.mode === 'vault' && e.x < VAULT_BAR + 30) {
      stroke(c, '#c98a4a', 7, () => { c.moveTo(VAULT_BOARD + 12, 0); c.lineTo(e.x, -e.h - 24); });
      poly(c, '#ffd23a', VAULT_BOARD + 4, 2, VAULT_BOARD + 20, 2, VAULT_BOARD + 24, 18, VAULT_BOARD, 18);
    }
    const run = e.mode === 'run', k = Math.floor(e.x / 32) % 2;
    if (e.mode === 'ready') pose('stand', .2);
    else if (run) pose(k ? 'runa' : 'runb', .45);
    else if (e.mode === 'vault') pose(e.hold ? 'tuck' : 'star', .25);
    else pose(e.barHit ? 'sit' : 'cheer', .3);
    if (e.mode !== 'vault') shade(c, e.x, 4, 24);
    person(c, e.x, -e.h - 48, 1, { rot: e.mode === 'vault' ? e.a : run ? .16 : 0, flap: clamp(e.v / 440, 0, 1) });
    fluffs(c, dt); fx.draw(c, dt); c.restore();
    pads(c, w, hh, 'Run', e.mode === 'vault' ? 'Twist!' : 'Vault!', run || e.mode === 'ready' || e.mode === 'vault', run || e.mode === 'vault', press);
    if (run || e.mode === 'ready') meter(c, w, hh, e.v / 460);
  },

  // 4. Duvet Dive
  dive(ctx) {
    const { c, w, hh, dt, t, e, E, set, cam, joy, fx, pose, person, fluffs } = ctx;
    const z = clamp(Math.min(w / 560, hh / 740), .56, 1.25), H = hh / z, W = w / z;
    const ty = -clamp(e.h, 120, e.topH - 40) + (w < 600 ? 60 : 40);
    cam.y += (ty - cam.y) * Math.min(1, dt * 8);
    view1(c, w, hh, z, 0, cam.y);
    const l = -W / 2, r = W / 2, T = cam.y - H / 2, B = cam.y + H / 2;
    paper(c, l, T - 40, r, 120, '#6a68c8', '#7c7ad8', 'stars');
    // tall bookcase tower on left
    box(c, -280, -e.topH - 40, 145, e.topH + 140, 12, '#8a5638');
    for (let y = -e.topH + 20; y < 40; y += 92) {
      box(c, -266, y, 118, 72, 6, '#6e4228');
      for (let i = 0; i < 6; i++) box(c, -258 + i * 18, y + 18 + (i % 2) * 8, 14, 54 - (i % 2) * 8, 3, ['#ff7a9a', '#ffd23a', '#4fb8d8', '#6cc25a', '#c698ff', '#ff9a4a'][i]);
    }
    // diving board plank at -e.topH
    const bend = e.mode === 'board' ? Math.sin(e.meterT) * 10 : 0;
    stroke(c, '#e8b070', 14, () => { c.moveTo(-140, -e.topH); c.quadraticCurveTo(-50, -e.topH + bend, 18, -e.topH + bend * 1.4); });
    // floor & giant puffy duvet pool at h=0
    c.fillStyle = '#d89e6c'; c.fillRect(l, 48, W, 300);
    const qCols = quiltCols(set);
    const dent = e.mode === 'landed' ? 22 : 0;
    oval(c, 16, 48, 220, 48, '#2a235030');
    oval(c, 16, 36 + dent * .3, 210, 56 - dent * .3, qCols[0]);
    oval(c, 16, 26 + dent * .5, 165, 36 - dent * .2, qCols[1]);
    if (w >= 600) audience(c, E.judges, [230, 315, 400], 24, .7, t, joy);
    // bunny
    const bx = e.mode === 'board' ? 12 : 16;
    const by = -e.h - 42 + (e.mode === 'board' ? bend * 1.4 : e.mode === 'landed' ? 24 : 0);
    if (e.mode === 'board') pose('stand', .3);
    else if (e.mode === 'landed') pose(e.lastEntry === 0 ? 'flat' : 'cheer', .3);
    else if (e.pose) pose(e.pose, .35);
    else pose(e.hold ? 'tuck' : 'up', .25);
    person(c, bx, by, 1.05, { rot: e.mode === 'fall' ? -e.a : e.mode === 'landed' && e.lastEntry === 0 ? 1.5 : 0, flap: e.mode === 'fall' ? .8 : .1 });
    fluffs(c, dt); fx.draw(c, dt); c.restore();
    if (e.mode === 'board') {
      meter(c, w, hh, e.meter, 'Spring Power! Tap to Dive');
    }
  },

  // 5. Sock Skating
  skating(ctx) {
    const { c, w, hh, dt, t, e, E, set, hits, joy, fx, pose, person } = ctx;
    const z = clamp(Math.min(w / 520, hh / 760), .6, 1.25), W = w / z, H = hh / z;
    view1(c, w, hh, z, 0, 0);
    const l = -W / 2, T = -H / 2, hz = -H * .12;
    ctx.wiggle += dt * (e.run > 0 ? 190 : 110);
    const laneX = Math.min(W * .34, 215), laneY = H / 2 - 128;
    ctx.laneX = laneX; ctx.laneY = laneY;
    const m = ctx.wiggle % 740;
    c.save(); c.translate(-m, 0); paper(c, l, T, l + W + 750, hz, '#5fb8b0', '#70c6bc', 'stripe'); c.restore();
    for (let i = -1; i < W / 370 + 2; i++) frame(c, l + i * 370 - ctx.wiggle % 370 + 100, hz - 150, Math.abs(Math.floor(ctx.wiggle / 370) + i) % 4);
    c.fillStyle = '#3f948e'; c.fillRect(l, hz - 22, W, 22);
    const G = c.createLinearGradient(0, hz, 0, H / 2); G.addColorStop(0, '#d99a5c'); G.addColorStop(1, '#f2c68c');
    c.fillStyle = G; c.fillRect(l, hz, W, H);
    for (let i = -14; i < 15; i++) stroke(c, '#c4864a80', 3, () => { c.moveTo(i * 40, hz); c.lineTo(i * 110, H / 2); });
    for (let i = 0; i < 6; i++) { const k = ((i / 6 + ctx.wiggle / 1400) % 1) ** 2; c.fillStyle = '#ffffff20'; c.fillRect(l, hz + k * (H / 2 - hz), W, 6 + k * 22); }
    if (w > 760) audience(c, E.judges, [W / 2 - 250, W / 2 - 160, W / 2 - 70], hz + 60, .8, t, joy);
    for (const s of ['l', 'r']) {
      const x = (s === 'l' ? -1 : 1) * laneX, y = laneY, hit = hits[s === 'l' ? 0 : 1];
      const A = c.createLinearGradient(0, T + 90, 0, y); A.addColorStop(0, '#ffffff00'); A.addColorStop(1, '#ffffff50');
      c.fillStyle = A; c.beginPath(); c.roundRect(x - 48, T + 60, 96, y - T, 40); c.fill();
      oval(c, x, y, 48 + hit * 12, 48 + hit * 12, s === 'l' ? '#4fb8d8' : '#ff6f91');
      oval(c, x, y, 38 + hit * 10, 38 + hit * 10, hit ? '#fff6c0' : '#fff');
      c.globalAlpha = .28; c.save(); c.translate(x, y); c.scale(.8, .8); sock(c, s, false); c.restore(); c.globalAlpha = 1;
    }
    const speed = set.easy ? 230 : 330;
    for (const n of e.notes) {
      if (n.got > 0) continue; const d = n.at - e.t; if (d > 4 || d < -.5) continue;
      for (const s of n.side === 'b' ? ['l', 'r'] : [n.side]) {
        const x = (s === 'l' ? -1 : 1) * laneX, Y = laneY - d * speed; if (Y < T + 40) continue;
        c.globalAlpha = n.got < 0 ? .3 : clamp((Y - T - 40) / 80, 0, 1);
        c.save(); c.translate(x, Y); c.rotate(Math.sin(t * 5 + n.at) * .12); c.scale(1.08, 1.08); sock(c, s, n.side === 'b'); c.restore(); c.globalAlpha = 1;
      }
    }
    const sway = e.foot * 34 * (e.run ? 1 : .4); e.x += (sway - e.x) * Math.min(1, dt * 5);
    const y = hz + (H / 2 - hz) * .34;
    pose(e.done ? 'cheer' : e.twirl > 0 ? 'twirl' : e.wob > 0 ? 'fall' : e.foot < 0 ? 'skl' : 'skr', .13);
    const tw = e.twirl > 0 ? Math.cos(e.twirl * 19) : 1;
    c.save(); c.translate(e.x, y + 112); c.scale(1, -.7); c.globalAlpha = .16; person(c, 0, 0, 1.35, { sx: tw }); c.restore(); c.globalAlpha = 1;
    shade(c, e.x, y + 62, 40);
    person(c, e.x, y - Math.abs(Math.sin(t * 3)) * 4, 1.35, { rot: e.wob > 0 ? Math.sin(t * 26) * .2 : e.x / 34 * .16, sx: tw, flap: .3 });
    if (e.run >= 5) text(c, `${e.run} in a row`, 0, y - 128, 26, '#ffe27a');
    fx.draw(c, dt); c.restore();
  },

  // 6. Headboard Tightrope
  balance(ctx) {
    const { c, w, hh, dt, t, e, E, press, joy, fx, pose, person, fluffs } = ctx;
    const z = clamp(Math.min(w / 560, hh / 740), .58, 1.25), W = w / z, H = hh / z;
    view1(c, w, hh, z, 0, 0);
    const l = -W / 2, T = -H / 2, railY = 120;
    paper(c, l, T, W / 2, H / 2, '#9280d8', '#a494e4', 'stars');
    // moon window behind
    box(c, -150, -320, 300, 220, 18, '#fff'); box(c, -138, -308, 276, 196, 12, '#24306e');
    oval(c, 70, -250, 26, 26, '#ffeaa0'); oval(c, 60, -256, 22, 22, '#24306e');
    // progress headboard rail
    const bx = -240 + (e.dist / 100) * 480;
    box(c, -280, railY - 12, 560, 28, 10, '#8a5638');
    box(c, -280, railY - 12, 560, 10, 6, '#b07850');
    for (const px of [-285, 265]) { box(c, px, railY - 56, 24, 180, 10, '#72442a'); oval(c, px + 12, railY - 62, 18, 18, '#ffd23a'); }
    for (let x = -220; x <= 220; x += 44) box(c, x - 6, railY + 14, 12, 120, 4, '#7a4a30');
    if (w > 720) audience(c, E.judges, [-180, 0, 180], railY + 145, .68, t, joy);
    // stars along the headboard
    for (const s of e.stars) {
      if (s.got) continue;
      const sx = -240 + (s.dist / 100) * 480;
      c.globalAlpha = s.missed ? .25 : 1;
      plush(c, sx, railY - 168 - Math.sin(t * 4 + s.dist) * 8, 'star', t);
      c.globalAlpha = 1;
    }
    // balance arc gauge overhead
    const gy = -220;
    stroke(c, '#ffffff50', 14, () => c.arc(0, gy + 70, 95, Math.PI * 1.18, Math.PI * 1.82));
    stroke(c, '#70e090', 14, () => c.arc(0, gy + 70, 95, Math.PI * 1.38, Math.PI * 1.62));
    const na = -Math.PI / 2 + e.tilt * .82;
    stroke(c, Math.abs(e.tilt) > .7 ? '#ff5a7a' : '#ffe27a', 6, () => {
      c.moveTo(0, gy + 70); c.lineTo(Math.cos(na) * 102, gy + 70 + Math.sin(na) * 102);
    });
    oval(c, 0, gy + 70, 10, 10, '#fff');
    // bunny + stacked cushions on head!
    pose(e.mode === 'finish' ? 'cheer' : e.invuln > 0 ? 'fall' : 'glide', .2);
    shade(c, bx, railY - 8, 22);
    c.save(); c.translate(bx, railY - 12); c.rotate(e.tilt * .55);
    person(c, 0, -44, 1.0, { flap: Math.abs(e.tilt) * .9 });
    for (let i = 0; i < e.stack; i++) {
      const swayX = Math.sin(e.tilt * 2.2) * (i + 1) * 4.5 + Math.sin(t * 4 + i) * 1.5;
      pillow(c, swayX, -112 - i * 24, 24 - Math.min(6, i * .4), i + 2, e.tilt * .15 * (i + 1) * .25);
    }
    c.restore();
    fluffs(c, dt); fx.draw(c, dt); c.restore();
    pads(c, w, hh, 'Lean Left', 'Lean Right', true, true, press);
  },

  // 7. Slipper Hurdles
  hurdles(ctx) {
    const { c, w, hh, dt, t, e, E, cam, press, joy, fx, pose, person, fluffs } = ctx;
    const z = clamp(Math.min(w / 620, hh / 640), .56, 1.25), H = hh / z, W = w / z;
    const tx = clamp(e.x + W * .22, W / 2 - 120, HURDLE_END + 140 - W / 2);
    cam.x += (tx - cam.x) * Math.min(1, dt * 10);
    view1(c, w, hh, z, cam.x, -70);
    const l = cam.x - W / 2 - 20, r = cam.x + W / 2 + 20, T = -70 - H / 2, floor = 68;
    paper(c, l, T, r, floor, '#f8c4d8', '#ffd4e4', 'stripe');
    c.fillStyle = '#e098b4'; c.fillRect(l, floor - 22, W + 40, 22);
    c.fillStyle = '#e0a878'; c.fillRect(l, floor, W + 40, 600);
    box(c, l, 4, W + 40, 48, 0, '#78c4d8'); box(c, l, 12, W + 40, 32, 0, '#9cd8e8');
    for (let i = Math.floor(l / 280); i < r / 280 + 1; i++) frame(c, i * 280, -180, ((i % 4) + 4) % 4);
    // hurdles
    for (const o of e.obs) {
      if (o.x < l - 60 || o.x > r + 60) continue;
      if (!o.cleared && !o.hit) oval(c, o.x - 52, 26, 20, 6, '#ffe27a88');
      hurdleProp(c, o.x, 26, o.k, o.hit);
    }
    // finish ribbon
    stroke(c, '#8a5638', 7, () => { c.moveTo(HURDLE_END, 40); c.lineTo(HURDLE_END, -140); });
    if (e.mode !== 'finish') box(c, HURDLE_END - 8, -96, 16, 120, 4, '#ff4f7a');
    else audience(c, E.judges, [HURDLE_END + 70, HURDLE_END + 145, HURDLE_END + 220], 20, .7, t, joy);
    const k = Math.floor(e.x / 32) % 2;
    pose(e.mode === 'finish' ? 'cheer' : e.h > 8 ? 'splits' : k ? 'runa' : 'runb', .4);
    shade(c, e.x, 24, 24);
    person(c, e.x, -e.h - 26 - (e.h === 0 ? Math.abs(Math.sin(e.x / 32 * 3.14)) * 8 : 0), 1, {
      rot: e.h > 8 ? -.12 : .16, flap: clamp(e.v / 340, 0, 1),
    });
    fluffs(c, dt); fx.draw(c, dt); c.restore();
    pads(c, w, hh, 'Sprint!', 'Hop!', e.mode === 'run', e.mode === 'run', press);
  },

  // 8. Cushion Curling
  curling(ctx) {
    const { c, w, hh, dt, t, e, E, cam, press, joy, fx, pose, person, fluffs } = ctx;
    const z = clamp(Math.min(w / 520, hh / 760), .56, 1.15), W = w / z, H = hh / z;
    const focusY = e.cur ? clamp(e.cur.y, 260, CURL_TARGET + 30) : (e.mode === 'power' ? 280 : CURL_TARGET);
    cam.y += (focusY - cam.y) * Math.min(1, dt * 6);
    view1(c, w, hh, z, 0, -cam.y + 420);
    const l = -W / 2, T = -cam.y + 420 - H / 2;
    // polished hallway top-down view (y increases upward on screen!)
    c.fillStyle = '#d89b60'; c.fillRect(l, T, W, H);
    for (let x = -220; x <= 220; x += 44) stroke(c, '#c4864a80', 3, () => { c.moveTo(x, -960); c.lineTo(x, 200); });
    box(c, -220, -940, 24, 1140, 8, '#8a5638'); box(c, 196, -940, 24, 1140, 8, '#8a5638');
    // braided circular rug bullseye at y = -CURL_TARGET
    const ty = -CURL_TARGET;
    oval(c, 0, ty, 165, 165, '#4fb8d8'); oval(c, 0, ty, 115, 115, '#fff');
    oval(c, 0, ty, 68, 68, '#ff7a9a'); oval(c, 0, ty, 24, 24, '#ffe27a');
    // start line
    stroke(c, '#ffffffb0', 5, () => { c.moveTo(-190, -80); c.lineTo(190, -80); });
    if (w > 640) audience(c, E.judges, [-100, 0, 100], ty - 180, .65, t, joy);
    // all cushions
    for (const s of e.stones) {
      shade(c, s.x, -s.y + 18, 30);
      pillow(c, s.x, -s.y, 32, s.col + 1, s.spin);
    }
    // bunny sliding or sweeping
    if (e.mode === 'power') {
      pose('sit', .3);
      person(c, 0, 0, .95, { flap: .2 });
    } else if (e.cur && e.mode === 'slide') {
      const sx = e.cur.x + (e.sweepL > e.sweepR ? -48 : 48);
      pose(e.sweepL > 0 ? 'skl' : 'skr', .3);
      person(c, sx, -e.cur.y - 20, .85, { flap: .5 });
      if (e.sweepL > 0 || e.sweepR > 0) {
        oval(c, e.cur.x, -e.cur.y - 44, 34, 12, '#fff6a090');
      }
    }
    fluffs(c, dt); fx.draw(c, dt); c.restore();
    if (e.mode === 'power') {
      meter(c, w, hh, e.meter, 'Slide Power! Tap to Launch');
    } else if (e.mode === 'slide') {
      pads(c, w, hh, 'Sweep Left', 'Sweep Right', true, true, press);
    }
  },

  // 9. Dressing-gown Glide
  glide(ctx) {
    const { c, w, hh, dt, t, e, cam, fx, pose, person, fluffs } = ctx;
    const z = clamp(Math.min(w / 660, hh / 760), .55, 1.2), W = w / z, H = hh / z;
    const floor = -H / 2 + (w < 600 ? 150 : 96), ty = Math.min(floor, -e.h + H * .16);
    cam.y = cam.z ? cam.y + (ty - cam.y) * Math.min(1, dt * 8) : ty; cam.z = 1;
    view1(c, w, hh, z, 0, cam.y);
    const l = -W / 2, r = W / 2, T = cam.y - H / 2, B = cam.y + H / 2;
    paper(c, l, T, r, 40, '#7fb2ea', '#92c0f0', 'dots');
    c.fillStyle = '#5c93d4'; for (const s of [-1, 1]) c.fillRect(s > 0 ? 350 : l, T, s > 0 ? r - 350 : -350 - l, H);
    for (let i = 0; i < TALL / 350; i++) {
      const y = -i * 350 - 200, s = i & 1 ? 1 : -1;
      if (y > T - 200 && y < B + 200) {
        frame(c, s * 200, y, i % 4);
        c.fillStyle = '#ffffffc0';
        for (let k = 0; k < 7; k++) { const Y = y - k * 50 + 100; c.fillRect(-s * 338 - (s < 0 ? 26 : 0), Y, 26, 4); }
      }
    }
    c.fillStyle = '#e0a878'; c.fillRect(l, 14, W, 600);
    c.fillStyle = '#d09664'; for (let i = 0; i < 4; i++) c.fillRect(l, 44 + i * 40, W, 4);
    c.fillStyle = '#fff'; c.fillRect(l, -8, W, 22);
    box(c, -350, -TALL + 4, 92, TALL + 20, 10, '#a86c48');
    for (let y = -TALL + 24; y < -80; y += 415) {
      if (y < B && y > T - 420) {
        box(c, -342, y, 76, 395, 8, '#c98a5a');
        box(c, -332, y + 14, 56, 170, 6, '#b87a4c'); box(c, -332, y + 204, 56, 170, 6, '#b87a4c');
        oval(c, -276, y + 195, 6, 6, '#ffd23a');
      }
    }
    if (-TALL > T - 60) {
      box(c, -362, -TALL - 8, 440, 22, 10, '#8a5638');
      poly(c, '#8a5638', -260, -TALL + 12, -120, -TALL + 12, -260, -TALL + 90);
    }
    oval(c, e.target, 16, 128, 22, '#ff9ab8'); oval(c, e.target, 14, 84, 15, '#fff');
    oval(c, e.target, 9, 58, 17, '#c8385a'); oval(c, e.target, 3, 58, 17, '#ff6f91'); oval(c, e.target, 2, 11, 4, '#ffd23a');
    if (e.mode !== 'down') {
      const y = -96 + Math.sin(t * 5) * 9; poly(c, '#ffe27a', e.target - 17, y - 18, e.target + 17, y - 18, e.target, y + 8);
    }
    for (const b of e.bar) {
      const x = b.now ?? b.x, y = -b.h; if (y < T - 80 || y > B + 80) continue;
      if (b.k === 0) {
        stroke(c, '#ffffff90', 2, () => { c.moveTo(x, y); c.lineTo(x, y - 240); });
        oval(c, x, y, 26, 26, '#ffb04a'); stroke(c, '#fff0c8', 5, () => c.ellipse(x, y, 42, 11, -.3, 0, 7));
      } else if (b.k === 1) {
        box(c, x - 46, y, 92, 14, 6, '#a86c48'); box(c, x - 32, y - 34, 14, 34, 3, '#ff7a9a');
        box(c, x - 16, y - 40, 14, 40, 3, '#6cc25a'); box(c, x, y - 32, 14, 32, 3, '#ffd23a'); oval(c, x + 28, y - 12, 13, 13, '#8fd8f0');
      } else {
        stroke(c, '#ffffff90', 2, () => { c.moveTo(x, y - 20); c.lineTo(x, y - 240); });
        poly(c, '#ff6a5a', x - 38, y + 16, x - 16, y - 20, x + 16, y - 20, x + 38, y + 16);
        oval(c, x, y + 17, 15, 9, '#fff6c0');
      }
    }
    e.btn.forEach((b, i) => {
      if (b.got || -b.h < T - 40 || -b.h > B + 40) return;
      c.save(); c.translate(b.x, -b.h + Math.sin(t * 2.5 + i) * 6); c.rotate(t + i);
      const col = ['#ff6f91', '#ffd23a', '#6cc25a', '#ff9a4a'][i % 4];
      oval(c, 0, 0, 25, 25, '#ffffff50'); oval(c, 0, 0, 19, 19, col); stroke(c, '#ffffffa0', 3, () => c.arc(0, 0, 14, 0, 7));
      for (let k = 0; k < 4; k++) oval(c, Math.cos(k * 1.57 + .78) * 5.5, Math.sin(k * 1.57 + .78) * 5.5, 2.5, 2.5, INK);
      c.restore();
    });
    const y = -e.h - 50, o = e.mode === 'fall' ? e.open : 0;
    pose(e.mode === 'ready' ? 'stand' : e.mode === 'down' ? 'cheer' : o > .4 ? 'glide' : 'fall', .2);
    if (e.mode === 'down') shade(c, e.x, 0, 30);
    c.save(); c.translate(e.x, y); c.rotate(e.tilt * .28 * o);
    const fl = Math.sin(t * 16) * 3 * o, g = o * 46;
    c.fillStyle = '#d8384a'; c.beginPath(); c.moveTo(-13, -16);
    c.quadraticCurveTo(-22 - g, -16 - g * .5 + fl, -28 - g * 1.1, 12 - g * .2 + fl);
    c.quadraticCurveTo(-18 - g * .5, 22 - g * .1, -15, 44); c.lineTo(15, 44);
    c.quadraticCurveTo(18 + g * .5, 22 - g * .1, 28 + g * 1.1, 12 - g * .2 - fl);
    c.quadraticCurveTo(22 + g, -16 - g * .5 - fl, 13, -16); c.fill();
    for (const s of [-1, 1]) for (let i = 1; i < 4; i++) oval(c, s * (16 + g * .28 * i), 2 - g * .06 * i + (i & 1) * 9, 4, 4, '#ffb0ba');
    c.restore();
    person(c, e.x, y, 1.05, { rot: e.dizzy > 0 ? Math.sin(t * 20) * .5 : e.tilt * .28 * o, flap: clamp(-e.vh / 420, 0, 1) });
    fluffs(c, dt); fx.draw(c, dt); c.restore();
    if (e.mode === 'ready') text(c, 'Tap to step off', w / 2, hh * .74, 30, '#ffe27a');
  },

  // 10. Pillow Toss (Shot Put / Hammer Throw)
  shotput(ctx) {
    const { c, w, hh, dt, t, e, E, cam, press, joy, fx, pose, person, fluffs } = ctx;
    const z = clamp(Math.min(w / 620, hh / 640), .56, 1.25), H = hh / z, W = w / z;
    const tx = e.mode === 'fly' || e.mode === 'landed' ? clamp(e.px, W / 2 - 140, 1400) : W / 2 - 140;
    const ty = -Math.max(0, e.ph - 160) * .55 - 80;
    cam.x += (tx - cam.x) * Math.min(1, dt * 7);
    cam.y += (ty - cam.y) * Math.min(1, dt * 6);
    view1(c, w, hh, z, cam.x, cam.y);
    const l = cam.x - W / 2 - 20, r = cam.x + W / 2 + 20, T = cam.y - H / 2, floor = 72;
    paper(c, l, T, r, floor, '#f8b482', '#ffc69c', 'dots');
    c.fillStyle = '#d8905e'; c.fillRect(l, floor - 22, W + 40, 22);
    c.fillStyle = '#7ec4a8'; c.fillRect(l, floor, W + 40, 600);
    // throwing circle rug
    oval(c, 0, 26, 76, 22, '#ff7a9a'); oval(c, 0, 26, 56, 15, '#ffd6e0');
    // distance markers
    for (let i = 5; i <= 30; i += 5) {
      const mx = i * 44;
      stroke(c, '#a86c48', 5, () => { c.moveTo(mx, 44); c.lineTo(mx, -36); });
      poly(c, '#ffd23a', mx, -38, mx + 36, -24, mx, -10);
      c.fillStyle = INK; c.font = '400 15px "Bagel Fat One"'; c.textAlign = 'left'; c.fillText(i, mx + 4, -19);
    }
    // dream lanterns floating in sky
    for (const ln of e.lanterns) {
      if (ln.hit) continue;
      stroke(c, '#ffffff80', 2, () => { c.moveTo(ln.x, -ln.h - 22); c.lineTo(ln.x, T); });
      lantern(c, ln.x, -ln.h, ln.col, t);
    }
    if (w > 640) audience(c, E.judges, [-180, -100, -20], -120, .66, t, joy);
    // angle arrow during angle phase
    if (e.mode === 'angle') {
      const ax = Math.cos(e.angle) * 120, ay = -Math.sin(e.angle) * 120;
      stroke(c, '#ffe27a', 9, () => { c.moveTo(0, -40); c.lineTo(ax, -40 + ay); });
      oval(c, ax, -40 + ay, 12, 12, '#ff4f7a');
    }
    // bunny in circle
    const spinSx = e.mode === 'spin' ? Math.cos(e.spinA) : 1;
    pose(e.mode === 'fly' || e.mode === 'landed' ? 'cheer' : e.mode === 'spin' ? 'twirl' : 'stand', .25);
    shade(c, 0, 24, 26);
    person(c, 0, -26, 1.05, { sx: Math.abs(spinSx) < .2 ? .2 : spinSx, flap: e.power });
    // bolster pillow
    if (e.mode === 'ready' || e.mode === 'spin' || e.mode === 'angle') {
      const ox = Math.sin(e.spinA) * 56, oy = -48 + Math.cos(e.spinA) * 12;
      bolster(c, ox, oy, e.spinA * .4, .95);
    } else {
      shade(c, e.px, 24, clamp(30 - e.ph * .05, 8, 30));
      bolster(c, e.px, -e.ph, e.pRot, 1.05);
    }
    fluffs(c, dt); fx.draw(c, dt); c.restore();
    if (e.mode === 'ready' || e.mode === 'spin') {
      pads(c, w, hh, 'Spin L', 'Spin R', true, true, press);
      meter(c, w, hh, e.power, e.mode === 'ready' ? 'Tap Left & Right to Spin!' : `Spin Power (${e.spinT.toFixed(1)}s)`);
    } else if (e.mode === 'angle') {
      text(c, 'Tap to Release!', w / 2, hh - 70, 30, '#ffe27a');
    }
  },

  // 11. Pillow Tower
  tower(ctx) {
    const { c, w, hh, dt, t, e, E, set, cam, joy, fx, pose, person, fluffs } = ctx;
    const z = clamp(Math.min(w / 540, hh / 760), .56, 1.25), H = hh / z, W = w / z;
    const topY = e.blocks.length * 44;
    const ty = -Math.max(120, topY + 30);
    cam.y += (ty - cam.y) * Math.min(1, dt * 6);
    view1(c, w, hh, z, 0, cam.y);
    const l = -W / 2, r = W / 2, T = cam.y - H / 2;
    paper(c, l, T - 40, r, 140, '#88b6ea', '#9cc6f2', 'stars');
    c.fillStyle = '#e0a878'; c.fillRect(l, 74, W, 400);
    // bed base
    bed(c, 280, 0, quiltCols(set));
    if (w > 640) audience(c, E.judges, [-240, -165, 240], 40, .65, t, joy);
    // bunny cheering on rising step-stool on left
    const stoolY = -Math.max(0, topY - 120);
    box(c, -210, stoolY + 26, 64, 52, 8, '#c98a4a');
    pose(e.mode === 'finish' ? 'cheer' : e.streak >= 3 ? 'star' : 'stand', .2);
    person(c, -178, stoolY - 20, .86, { flap: e.streak >= 2 ? .5 : .1 });
    // stacked pillow tower
    e.blocks.forEach((b, i) => {
      const sx = b.x + e.sway * i * 2.5;
      const sy = -i * 44 - 18;
      c.save(); c.translate(sx, sy);
      c.scale(1 + b.squash * .14, 1 - b.squash * .18);
      pillow(c, 0, 0, 68, b.col, e.sway * .04 * i);
      c.restore();
    });
    // tumbling missed pillow
    if (e.falling) {
      pillow(c, e.falling.x, -e.falling.y - 18, 66, e.falling.col, e.falling.a);
    }
    // crane cord + active swinging/dropping pillow
    if (e.mode !== 'finish') {
      const py = -e.cur.y - 18;
      if (e.mode === 'swing') {
        stroke(c, '#fff', 4, () => { c.moveTo(0, T); c.lineTo(e.cur.x, py - 24); });
        oval(c, e.cur.x, py - 24, 9, 9, '#ffd23a');
      }
      pillow(c, e.cur.x, py, 68, e.cur.col, e.mode === 'swing' ? Math.cos(e.swingT) * .12 : 0);
    }
    fluffs(c, dt); fx.draw(c, dt); c.restore();
    if (e.mode === 'swing') text(c, 'Tap to Drop Pillow!', w / 2, hh - 46, 26, '#ffe27a');
  },

  // 12. Stuffie Trampoline
  catch(ctx) {
    const { c, w, hh, dt, t, e, E, set, joy, fx, pose, person, fluffs } = ctx;
    const z = clamp(Math.min(w / 620, hh / 760), .56, 1.2), W = w / z, H = hh / z;
    view1(c, w, hh, z, 0, -240);
    const l = -W / 2, r = W / 2, T = -240 - H / 2;
    paper(c, l, T, r, 140, '#5a4ca8', '#6c5eb8', 'stars');
    // twinkling fairy lights at top
    stroke(c, '#ffffff60', 3, () => { c.moveTo(l, -510); c.quadraticCurveTo(0, -470, r, -510); });
    for (let i = -5; i <= 5; i++) {
      const lx = i * 58, ly = -496 + (1 - (i / 5) ** 2) * 20;
      oval(c, lx, ly, 7, 7, ['#ffe27a', '#ff8eb0', '#70e0c0', '#8cc8ff'][Math.abs(i) % 4]);
    }
    // Moon Basket floating overhead!
    const bx = e.basketX, by = -430;
    oval(c, bx, by, 54, 54, '#ffe27a28');
    stroke(c, '#ffd23a', 6, () => c.arc(bx, by, 44, .1, 3.04));
    poly(c, '#c98a4a', bx - 44, by, bx + 44, by, bx + 32, by + 34, bx - 32, by + 34);
    stroke(c, '#ffe27a', 4, () => { c.moveTo(bx - 44, by); c.lineTo(bx + 44, by); });
    // floor
    c.fillStyle = '#e0a878'; c.fillRect(l, 22, W, 300);
    if (w > 640) audience(c, E.judges, [-260, 260, 0], 72, .62, t, joy);
    // falling & bouncing plushies
    for (const it of e.items) {
      c.save(); c.translate(it.x, -it.h); c.rotate(it.rot);
      plush(c, 0, 0, it.kind, t);
      c.restore();
    }
    // bunny holding quilted mini-trampoline!
    const padW = set.easy ? 76 : 62;
    const dip = e.bounceAnim * 16;
    const qCols = quiltCols(set);
    shade(c, e.x, 20, 48);
    pose(e.dizzy > 0 ? 'fall' : 'up', .25);
    person(c, e.x, -26, .95, { rot: e.dizzy > 0 ? Math.sin(t * 24) * .35 : clamp(e.vx / 1400, -.18, .18), flap: .4 });
    // bouncy quilted blanket held overhead
    c.strokeStyle = qCols[0]; c.lineWidth = 14; c.lineCap = 'round';
    c.beginPath(); c.moveTo(e.x - padW, -54); c.quadraticCurveTo(e.x, -54 + dip, e.x + padW, -54); c.stroke();
    c.strokeStyle = qCols[1]; c.lineWidth = 6;
    c.beginPath(); c.moveTo(e.x - padW + 10, -54); c.quadraticCurveTo(e.x, -54 + dip, e.x + padW - 10, -54); c.stroke();
    fluffs(c, dt); fx.draw(c, dt); c.restore();
  },
};

// ---------- 12 ANIMATED BEDROOM PREVIEW THUMBNAILS (600x300)
export const PREVIEWS = {
  bounce(c, t, fluff, set) {
    c.fillStyle = '#b79bea'; c.fillRect(0, 0, 600, 300);
    c.save(); c.translate(300, 236); c.scale(.95, .95);
    const s = Math.abs(Math.sin(t * 2.6)); bed(c, 330, Math.max(0, .3 - s) * 3, quiltCols(set)); c.restore();
    c.save(); c.translate(300, 190 - s * 96); c.rotate(Math.floor(t * 2.6 / 3.14) % 3 === 2 ? t * 5.2 : 0);
    gym(c, P[s > .6 ? 'star' : 'up'], { fluff, wear: set.wear, t, face: 'happy' }); c.restore();
  },
  longjump(c, t, fluff, set) {
    c.fillStyle = '#ffd98a'; c.fillRect(0, 0, 600, 300); c.fillStyle = '#7ab8c8'; c.fillRect(0, 252, 600, 60);
    box(c, -20, 190, 190, 70, 14, '#fff'); box(c, -20, 220, 190, 40, 12, '#ff7a9a');
    for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) pillow(c, 330 + i * 40 + j * 18, 216 + j * 28, 32, i * 7 + j * 5, Math.sin(i * 3) * .3);
    const k = (t * .55) % 1.3, q = Math.min(1, k);
    c.save(); c.translate(130 + q * 300, 150 - Math.sin(q * 3.14) * 80 + q * 14);
    gym(c, P[q < 1 ? 'glide' : 'sit'], { fluff, wear: set.wear, t, face: 'happy', flap: .6 + Math.sin(t * 30) * .4 }); c.restore();
  },
  vault(c, t, fluff, set) {
    c.fillStyle = '#9cc8f0'; c.fillRect(0, 0, 600, 300); c.fillStyle = '#e0a878'; c.fillRect(0, 252, 600, 60);
    box(c, 270, 120, 76, 138, 8, '#8a5638'); box(c, 278, 140, 60, 28, 6, '#fff'); box(c, 278, 192, 60, 28, 6, '#ff7a9a');
    pillow(c, 308, 114, 26, 2, 0);
    const q = (t * .65) % 1.2, u = Math.min(1, q);
    c.save(); c.translate(130 + u * 340, 210 - Math.sin(u * 3.14) * 140); c.rotate(u * 6.28);
    gym(c, P.star, { fluff, wear: set.wear, t, face: 'happy' }); c.restore();
  },
  dive(c, t, fluff, set) {
    c.fillStyle = '#6a68c8'; c.fillRect(0, 0, 600, 300);
    box(c, 20, 40, 110, 260, 10, '#8a5638'); stroke(c, '#e8b070', 12, () => { c.moveTo(120, 70); c.lineTo(250, 70); });
    const qCols = quiltCols(set); oval(c, 330, 265, 160, 44, qCols[0]); oval(c, 330, 255, 115, 26, qCols[1]);
    const q = (t * .5) % 1;
    c.save(); c.translate(260 + q * 70, 60 + q * 180); c.rotate(q * 6.28);
    gym(c, P.tuck, { fluff, wear: set.wear, t, face: 'happy' }); c.restore();
  },
  skating(c, t, fluff, set) {
    c.fillStyle = '#5fb8b0'; c.fillRect(0, 0, 600, 160); c.fillStyle = '#e8b478'; c.fillRect(0, 160, 600, 150);
    const f = Math.floor(t * 1.5) % 2;
    for (const [s, x] of [['l', 110], ['r', 490]]) {
      oval(c, x, 236, 42, 42, s === 'l' ? '#4fb8d8' : '#ff6f91'); oval(c, x, 236, 33, 33, '#fff');
      c.save(); c.translate(x, 236 - (1 - ((t * 1.5 + (s === 'l' ? 0 : 1)) % 2) / 2) * 260); sock(c, s); c.restore();
    }
    shade(c, 300, 262, 40);
    c.save(); c.translate(300 + (f ? 22 : -22), 190); c.scale(1.2, 1.2);
    gym(c, P[f ? 'skr' : 'skl'], { fluff, wear: set.wear, t, face: 'happy', flap: .3 }); c.restore();
  },
  balance(c, t, fluff, set) {
    c.fillStyle = '#9280d8'; c.fillRect(0, 0, 600, 300);
    box(c, 60, 236, 480, 24, 8, '#8a5638');
    const a = Math.sin(t * 2.2) * .22;
    c.save(); c.translate(300, 232); c.rotate(a);
    gym(c, P.glide, { fluff, wear: set.wear, t, face: 'happy' });
    for (let i = 0; i < 4; i++) pillow(c, Math.sin(a) * i * 10, -82 - i * 24, 24, i + 1, a * .3);
    c.restore();
  },
  hurdles(c, t, fluff, set) {
    c.fillStyle = '#f8c4d8'; c.fillRect(0, 0, 600, 300); c.fillStyle = '#78c4d8'; c.fillRect(0, 240, 600, 60);
    const ox = 520 - ((t * 170) % 440);
    hurdleProp(c, ox, 250, 0);
    const j = Math.max(0, Math.sin(Math.max(0, 1 - Math.abs(ox - 240) / 110) * 3.14)) * 75;
    c.save(); c.translate(240, 200 - j);
    gym(c, P[j > 10 ? 'splits' : 'runa'], { fluff, wear: set.wear, t, face: 'happy' }); c.restore();
  },
  curling(c, t, fluff, set) {
    c.fillStyle = '#d89b60'; c.fillRect(0, 0, 600, 300);
    oval(c, 430, 150, 110, 110, '#4fb8d8'); oval(c, 430, 150, 74, 74, '#fff');
    oval(c, 430, 150, 42, 42, '#ff7a9a'); oval(c, 430, 150, 16, 16, '#ffe27a');
    const q = (t * .45) % 1;
    pillow(c, 120 + q * 310, 150, 34, 3, q * 4);
    c.save(); c.translate(90, 165); c.scale(.9, .9);
    gym(c, P.skl, { fluff, wear: set.wear, t, face: 'happy' }); c.restore();
  },
  glide(c, t, fluff, set) {
    c.fillStyle = '#7fb2ea'; c.fillRect(0, 0, 600, 300); c.fillStyle = '#e0a878'; c.fillRect(0, 262, 600, 50);
    oval(c, 420, 262, 90, 16, '#ff9ab8'); oval(c, 420, 254, 48, 14, '#ff6f91');
    const q = (t * .3) % 1, x = 160 + q * 240 + Math.sin(t * 2) * 16, y = 40 + q * 150;
    c.save(); c.translate(x, y); c.scale(.9, .9);
    poly(c, '#d8384a', -12, -16, -74, 4 + Math.sin(t * 14) * 4, -14, 44, 14, 44, 74, 4 - Math.sin(t * 14) * 4, 12, -16);
    gym(c, P.glide, { fluff, wear: set.wear, t, face: 'happy', flap: .8 }); c.restore();
  },
  shotput(c, t, fluff, set) {
    c.fillStyle = '#f8b482'; c.fillRect(0, 0, 600, 300); c.fillStyle = '#7ec4a8'; c.fillRect(0, 250, 600, 50);
    lantern(c, 430, 95, 1, t); lantern(c, 520, 130, 0, t);
    const q = (t * .6) % 1;
    bolster(c, 160 + q * 340, 190 - Math.sin(q * 3.14) * 115, q * 9, .9);
    c.save(); c.translate(120, 210);
    gym(c, P.cheer, { fluff, wear: set.wear, t, face: 'happy' }); c.restore();
  },
  tower(c, t, fluff, set) {
    c.fillStyle = '#88b6ea'; c.fillRect(0, 0, 600, 300);
    for (let i = 0; i < 4; i++) pillow(c, 300 + Math.sin(t * 2 + i) * i * 2, 265 - i * 38, 62, i + 1, 0);
    const sx = 300 + Math.sin(t * 2.5) * 110;
    stroke(c, '#fff', 4, () => { c.moveTo(300, 0); c.lineTo(sx, 78); });
    pillow(c, sx, 94, 58, 5, 0);
  },
  catch(c, t, fluff, set) {
    c.fillStyle = '#5a4ca8'; c.fillRect(0, 0, 600, 300);
    const bx = 300 + Math.sin(t * 1.8) * 110;
    plush(c, 220, 80 + ((t * 90) % 140), 'bear', t);
    plush(c, 390, 60 + (((t + .5) * 90) % 140), 'star', t);
    c.save(); c.translate(bx, 220); c.scale(.95, .95);
    gym(c, P.up, { fluff, wear: set.wear, t, face: 'happy' });
    stroke(c, quiltCols(set)[0], 12, () => { c.moveTo(-64, -36); c.quadraticCurveTo(0, -24, 64, -36); });
    c.restore();
  },
};
