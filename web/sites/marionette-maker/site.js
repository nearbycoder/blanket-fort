import { h, $, ready, stage, button, save, keep, open as openMade, api, toast, oops, sure, sound, audio, calm, pick, clamp, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { HEADS, BODIES, ARMS, LEGS, HATS, PAINTS, PAINT_MAP, GAUGES, GAUGE_MAP, DANCES, SPEECH_CHIPS, paintPattern, drawGauge } from './data.js';

await ready;
const main = $('#main');
const fx = sparks();

// Restore saved robot draft
const saved = await save.get('draft', null);
const bot = {
  head: saved?.head ?? 'box-tv',
  body: saved?.body ?? 'tin-box',
  arms: saved?.arms ?? 'springs',
  legs: saved?.legs ?? 'stompers',
  hat: saved?.hat ?? 'coil',
  paint: saved?.paint && PAINT_MAP[saved.paint] ? saved.paint : 'tin-red',
  accentPaint: saved?.accentPaint && PAINT_MAP[saved.accentPaint] ? saved.accentPaint : 'sunny',
  gauge: saved?.gauge && GAUGE_MAP[saved.gauge] ? saved.gauge : 'dial',
  dance: saved?.dance ?? 'boogie',
  speech: saved?.speech ?? 'BEEP BOOP! HELLO FRIEND!',
  voicePitch: typeof saved?.voicePitch === 'number' ? saved.voicePitch : 54,
  voiceWarble: typeof saved?.voiceWarble === 'number' ? saved.voiceWarble : 42,
  voiceRhythm: typeof saved?.voiceRhythm === 'number' ? saved.voiceRhythm : 58,
};

let stageMode = false; // Workshop vs Lit Factory Stage
let sideTab = 'parts'; // parts | paint | gauge | stage
let partCategory = 'head'; // head | body | arms | legs | hat
let past = [];
let currentId = null;
let currentTitle = '';

let t = 0;
let talkTimer = 0;
let showSpeechTimer = 3.5;
let blinkTimer = 2.6;
let V = null;
let W = 400, H = 400;

// Autosave
let saveTimer = null;
function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 700);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { ...bot });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push({ ...bot });
  if (past.length > 35) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo yet.');
  Object.assign(bot, p);
  sfx('undo');
  renderSide();
  store();
}

// --- Beep-Boop Robot Voice Synthesizer (pure Web Audio!) ---
function speakRobot(text = bot.speech) {
  const clean = (text || 'BEEP BOOP').trim();
  const baseHz = 180 + (bot.voicePitch / 100) * 520;
  const warbleDepth = (bot.voiceWarble / 100) * 95;
  const stepSec = 0.22 - (bot.voiceRhythm / 100) * 0.135; // 0.22s slow -> 0.085s fast
  const syllables = Math.max(4, Math.min(14, Math.ceil(clean.length / 2.2)));

  talkTimer = syllables * stepSec + 0.2;
  showSpeechTimer = Math.max(4.5, talkTimer + 2.5);

  try {
    const ac = audio();
    const now = ac.currentTime + 0.02;
    const pent = [0, 2, 4, 7, 9, 12, 14];
    for (let i = 0; i < syllables; i++) {
      const chCode = clean.charCodeAt(i % clean.length) || 65;
      const semi = pent[chCode % pent.length];
      const f0 = baseHz * Math.pow(2, semi / 12);
      const t0 = now + i * stepSec;
      const dur = stepSec * 0.78;

      const osc = ac.createOscillator();
      const lfo = ac.createOscillator();
      const lfoGain = ac.createGain();
      const flt = ac.createBiquadFilter();
      const g = ac.createGain();

      osc.type = i % 3 === 0 ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(f0, t0);
      if (i % 4 === 3) osc.frequency.exponentialRampToValueAtTime(f0 * 1.18, t0 + dur);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(10 + (bot.voiceWarble / 100) * 18, t0);
      lfoGain.gain.setValueAtTime(warbleDepth, t0);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(1850, t0);

      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(0.14, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

      osc.connect(flt);
      flt.connect(g);
      g.connect(ac.destination);

      osc.start(t0); lfo.start(t0);
      osc.stop(t0 + dur + 0.02); lfo.stop(t0 + dur + 0.02);
    }
  } catch { /* silent fallback */ }

  if (!calm) fx.burst(W * 0.5, H * 0.25, { shapes: ['star'], n: 8 });
}

// Compute dance pose transforms from dance mode & time
function dancePose(dance, time) {
  const m = calm ? 0.22 : 1;
  const s = Math.sin(time * 5.2);
  const c = Math.cos(time * 5.2);
  const s2 = Math.sin(time * 2.6);

  switch (dance) {
    case 'march':
      return { bx: 0, by: -Math.abs(s) * 12 * m, rot: s * 0.06 * m, headRot: -s * 0.1 * m, armL: s * 0.8 * m, armR: -s * 0.8 * m, legL: -s * 0.65 * m, legR: s * 0.65 * m, scaleX: 1 };
    case 'boogie':
      return { bx: s2 * 14 * m, by: -Math.abs(s) * 24 * m, rot: s2 * 0.12 * m, headRot: c * 0.16 * m, armL: -0.9 + s * 0.6 * m, armR: 0.9 - s * 0.6 * m, legL: s * 0.35 * m, legR: -s * 0.35 * m, scaleX: 1 };
    case 'spin':
      return { bx: 0, by: -Math.abs(s2) * 10 * m, rot: 0, headRot: s * 0.12 * m, armL: -1.1 * m, armR: 1.1 * m, legL: 0, legR: 0, scaleX: calm ? 1 : Math.cos(time * 3.8) };
    case 'disco':
      return { bx: s2 * 10 * m, by: -Math.abs(s) * 10 * m, rot: -0.1 * m * s2, headRot: s2 * 0.18 * m, armL: (-2.1 + s * 0.35) * m, armR: (0.45 + c * 0.25) * m, legL: 0.2 * s * m, legR: -0.2 * s * m, scaleX: 1 };
    case 'wiggle':
      return { bx: Math.sin(time * 8) * 12 * m, by: -Math.abs(Math.sin(time * 8)) * 8 * m, rot: Math.sin(time * 8) * 0.16 * m, headRot: -Math.sin(time * 8) * 0.22 * m, armL: -0.4 + Math.sin(time * 8) * 0.5 * m, armR: 0.4 + Math.sin(time * 8) * 0.5 * m, legL: 0.25 * m, legR: -0.25 * m, scaleX: 1 };
    case 'hover':
      return { bx: s2 * 18 * m, by: -32 * m - Math.sin(time * 3.6) * 12 * m, rot: s2 * 0.14 * m, headRot: -s2 * 0.1 * m, armL: -0.55 * m, armR: 0.55 * m, legL: 0.12 * s * m, legR: -0.12 * s * m, scaleX: 1, flame: true };
    case 'flop':
      return { bx: s2 * 22 * m, by: -Math.abs(c) * 18 * m, rot: Math.sin(time * 4) * 0.28 * m, headRot: Math.cos(time * 6) * 0.32 * m, armL: Math.sin(time * 7) * 1.2 * m, armR: Math.cos(time * 7) * 1.2 * m, legL: Math.sin(time * 6) * 0.5 * m, legR: Math.cos(time * 6) * 0.5 * m, scaleX: 1 };
    case 'moonwalk':
      return { bx: Math.sin(time * 2.2) * 56 * m, by: -Math.abs(s) * 6 * m, rot: 0.1 * m, headRot: -0.12 * m, armL: s * 0.5 * m, armR: -s * 0.5 * m, legL: Math.sin(time * 5.2) * 0.55 * m, legR: -Math.sin(time * 5.2) * 0.55 * m, scaleX: 1 };
    default:
      return { bx: 0, by: Math.sin(time * 2.5) * 3 * m, rot: 0, headRot: Math.sin(time * 1.8) * 0.04 * m, armL: Math.sin(time * 2) * 0.08 * m, armR: -Math.sin(time * 2) * 0.08 * m, legL: 0, legR: 0, scaleX: 1 };
  }
}

// Draw our custom articulated toy robot centered at (cx, floorY) with scale sc
function drawRobot(ctx, cx, floorY, sc, time, isTalking, isBlinking) {
  const pose = dancePose(stageMode ? bot.dance : (bot.dance === 'idle' ? 'idle' : bot.dance), time);
  const patMain = paintPattern(ctx, bot.paint);
  const patAcc = paintPattern(ctx, bot.accentPaint);
  const pMain = PAINT_MAP[bot.paint] ?? PAINTS[0];
  const pAcc = PAINT_MAP[bot.accentPaint] ?? PAINTS[3];

  ctx.save();
  // Ground shadow
  ctx.fillStyle = 'rgba(8,14,22,0.38)';
  ctx.beginPath();
  ctx.ellipse(cx + pose.bx * sc, floorY + 6 * sc, 64 * sc, 13 * sc, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(cx + pose.bx * sc, floorY - 122 * sc + pose.by * sc);
  ctx.scale(sc * (Math.abs(pose.scaleX) < 0.12 ? 0.12 : pose.scaleX), sc);
  ctx.rotate(pose.rot);

  ctx.strokeStyle = '#182433';
  ctx.lineWidth = 3.2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // --- LEGS / WHEELS / TREADS ---
  const drawLegs = () => {
    const legY = 48;
    const l = bot.legs;
    if (l === 'treads') {
      ctx.fillStyle = '#333d4d';
      ctx.beginPath(); ctx.roundRect(-52, legY + 18, 104, 48, 24); ctx.fill(); ctx.stroke();
      ctx.fillStyle = patAcc;
      for (const wx of [-30, 0, 30]) {
        ctx.beginPath(); ctx.arc(wx, legY + 42, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      return;
    }
    if (l === 'unicycle') {
      ctx.fillStyle = '#7e8fa6'; ctx.fillRect(-7, legY, 14, 34); ctx.strokeRect(-7, legY, 14, 34);
      ctx.save(); ctx.translate(0, legY + 44); ctx.rotate(time * 4);
      ctx.fillStyle = '#263040'; ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = patAcc; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.moveTo(0, -14); ctx.lineTo(0, 14); ctx.stroke();
      ctx.restore();
      return;
    }
    if (l === 'skateboard') {
      for (const sx of [-22, 22]) {
        ctx.fillStyle = patAcc; ctx.fillRect(sx - 9, legY, 18, 44); ctx.strokeRect(sx - 9, legY, 18, 44);
      }
      ctx.fillStyle = pAcc.c1;
      ctx.beginPath(); ctx.roundRect(-62, legY + 42, 124, 15, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#222';
      ctx.beginPath(); ctx.arc(-38, legY + 62, 9, 0, Math.PI * 2); ctx.arc(38, legY + 62, 9, 0, Math.PI * 2); ctx.fill();
      return;
    }
    if (l === 'triwheels') {
      ctx.fillStyle = patAcc;
      ctx.beginPath(); ctx.roundRect(-48, legY + 12, 96, 26, 10); ctx.fill(); ctx.stroke();
      for (const wx of [-34, 0, 34]) {
        ctx.fillStyle = '#252f3d'; ctx.beginPath(); ctx.arc(wx, legY + 52, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffd259'; ctx.beginPath(); ctx.arc(wx, legY + 52, 6, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

    // Two articulated legs
    const sides = [[-24, pose.legL], [24, pose.legR]];
    for (const [lx, ang] of sides) {
      ctx.save();
      ctx.translate(lx, legY);
      ctx.rotate(ang);
      if (l === 'springs') {
        ctx.strokeStyle = '#c4d4e6'; ctx.lineWidth = 5;
        ctx.beginPath();
        for (let i = 0; i <= 6; i++) {
          const px = (i % 2 === 0 ? -12 : 12);
          const py = i * 9;
          if (i === 0) ctx.moveTo(0, 0); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.strokeStyle = '#182433'; ctx.lineWidth = 3;
        ctx.fillStyle = patAcc;
        ctx.beginPath(); ctx.roundRect(-18, 52, 36, 16, 8); ctx.fill(); ctx.stroke();
      } else if (l === 'thrusters') {
        ctx.fillStyle = '#6f8196';
        ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(18, 42); ctx.lineTo(-18, 42); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Rocket flame!
        const fl = 16 + Math.sin(time * 24 + lx) * 8;
        ctx.fillStyle = '#ff6b35';
        ctx.beginPath(); ctx.moveTo(-12, 42); ctx.lineTo(0, 42 + fl + 12); ctx.lineTo(12, 42); ctx.fill();
        ctx.fillStyle = '#ffe56b';
        ctx.beginPath(); ctx.moveTo(-6, 42); ctx.lineTo(0, 42 + fl); ctx.lineTo(6, 42); ctx.fill();
      } else if (l === 'skates') {
        ctx.fillStyle = patAcc; ctx.beginPath(); ctx.roundRect(-10, 0, 20, 40, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = pMain.c1; ctx.beginPath(); ctx.roundRect(-15, 34, 34, 20, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ff5978';
        ctx.beginPath(); ctx.arc(-8, 59, 7, 0, Math.PI * 2); ctx.arc(10, 59, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (l === 'flippers') {
        ctx.fillStyle = '#f5a623'; ctx.fillRect(-7, 0, 14, 46); ctx.strokeRect(-7, 0, 14, 46);
        ctx.beginPath(); ctx.moveTo(0, 44); ctx.lineTo(-22, 64); ctx.lineTo(22, 64); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (l === 'spider') {
        ctx.strokeStyle = '#7e8fa6'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(lx > 0 ? 28 : -28, 22); ctx.lineTo(lx > 0 ? 18 : -18, 66); ctx.stroke();
        ctx.strokeStyle = '#182433'; ctx.lineWidth = 3;
      } else if (l === 'stilts') {
        ctx.fillStyle = '#d4a16a'; ctx.fillRect(-5, 0, 10, 72); ctx.strokeRect(-5, 0, 10, 72);
        ctx.fillStyle = patAcc; ctx.fillRect(-13, 38, 26, 10); ctx.strokeRect(-13, 38, 26, 10);
      } else {
        // Stompers & Windup feet
        ctx.fillStyle = '#8fa1b5'; ctx.beginPath(); ctx.roundRect(-11, 0, 22, 46, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = patAcc; ctx.beginPath(); ctx.roundRect(-18, 42, 38, 24, 10); ctx.fill(); ctx.stroke();
        if (l === 'windup' && lx > 0) {
          ctx.strokeStyle = '#ffd259'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(24, 52, 8, 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.restore();
    }
  };
  drawLegs();

  // --- ARMS ---
  const drawArm = (sideDir, ang) => {
    ctx.save();
    ctx.translate(sideDir * 56, -24);
    ctx.rotate(ang);
    const a = bot.arms;

    // Shoulder joint bolt
    ctx.fillStyle = patAcc;
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    if (a === 'springs' || a === 'accordion') {
      ctx.strokeStyle = a === 'springs' ? '#c9d7e6' : pAcc.c1;
      ctx.lineWidth = 6;
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const px = sideDir * (10 + i * 8);
        const py = (i % 2 === 0 ? -8 : 8) + i * 3;
        if (i === 0) ctx.moveTo(0, 0); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.strokeStyle = '#182433'; ctx.lineWidth = 3;
    } else {
      ctx.fillStyle = a === 'tubes' ? '#cfa16d' : '#96a8bd';
      ctx.beginPath(); ctx.roundRect(sideDir > 0 ? 4 : -54, -8, 50, 16, 7); ctx.fill(); ctx.stroke();
    }

    // Hand attachment at tip
    ctx.translate(sideDir * 58, a === 'springs' || a === 'accordion' ? 18 : 0);
    if (a === 'magnets') {
      ctx.strokeStyle = '#e63946'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(0, 0, 14, sideDir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, sideDir > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, true); ctx.stroke();
    } else if (a === 'propeller') {
      ctx.save(); ctx.rotate(time * 9);
      ctx.fillStyle = '#ffd23f';
      ctx.beginPath(); ctx.ellipse(0, 0, 22, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, 6, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else if (a === 'brushes') {
      ctx.fillStyle = '#ff6b9d';
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(sideDir * 24, -12); ctx.lineTo(sideDir * 24, 12); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (a === 'plungers') {
      ctx.fillStyle = '#d9483b';
      ctx.beginPath(); ctx.arc(sideDir * 8, 0, 16, sideDir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, sideDir > 0 ? Math.PI * 1.5 : Math.PI * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (a === 'wands') {
      ctx.strokeStyle = '#ff6ba9'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(sideDir * 12, 0, 13, 0, Math.PI * 2); ctx.stroke();
    } else {
      // Classic robot C-claw!
      ctx.fillStyle = patAcc;
      ctx.beginPath();
      ctx.arc(sideDir * 4, 0, 15, sideDir > 0 ? 0.55 : Math.PI + 0.55, sideDir > 0 ? Math.PI * 2 - 0.55 : Math.PI - 0.55);
      ctx.lineTo(sideDir * 4, 0);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  };
  drawArm(-1, pose.armL);
  drawArm(1, pose.armR);

  // --- BODY ---
  ctx.fillStyle = patMain;
  const b = bot.body;
  ctx.beginPath();
  if (b === 'kettle' || b === 'boiler') {
    ctx.arc(0, 4, 54, 0, Math.PI * 2);
  } else if (b === 'barrel') {
    ctx.ellipse(0, 4, 56, 52, 0, 0, Math.PI * 2);
  } else if (b === 'rocket') {
    ctx.moveTo(-42, 52); ctx.quadraticCurveTo(-56, 0, -34, -48); ctx.lineTo(34, -48); ctx.quadraticCurveTo(56, 0, 42, 52); ctx.closePath();
  } else if (b === 'shield') {
    ctx.moveTo(-54, -46); ctx.lineTo(54, -46); ctx.lineTo(48, 16); ctx.lineTo(0, 56); ctx.lineTo(-48, 16); ctx.closePath();
  } else if (b === 'clock') {
    ctx.roundRect(-44, -52, 88, 104, 14);
  } else {
    ctx.roundRect(-54, -46, 108, 98, b === 'parcel' || b === 'chest' ? 8 : 18);
  }
  ctx.fill();
  ctx.stroke();

  // Body surface rivets / tape details
  if (b === 'parcel') {
    ctx.fillStyle = 'rgba(255,236,195,0.55)';
    ctx.fillRect(-10, -46, 20, 98);
  } else if (b === 'ribs') {
    ctx.strokeStyle = 'rgba(20,30,45,0.28)'; ctx.lineWidth = 3;
    for (let y = -28; y <= 34; y += 14) { ctx.beginPath(); ctx.moveTo(-48, y); ctx.lineTo(48, y); ctx.stroke(); }
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    for (const [rx, ry] of [[-42, -34], [42, -34], [-42, 38], [42, 38]]) {
      ctx.beginPath(); ctx.arc(rx, ry, 3.5, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Chest Gauge / Sticker
  drawGauge(ctx, bot.gauge, 27, time);

  // --- NECK & HEAD ---
  ctx.fillStyle = '#7e8fa6';
  ctx.fillRect(-14, -64, 28, 20);
  ctx.strokeRect(-14, -64, 28, 20);

  ctx.save();
  ctx.translate(0, -96);
  ctx.rotate(pose.headRot);

  // --- ANTENNA / HAT ---
  const drawHat = () => {
    const hId = bot.hat;
    ctx.save();
    ctx.translate(0, -34);
    if (hId === 'coil') {
      ctx.strokeStyle = '#d9e6f5'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(-8, -8); ctx.lineTo(8, -18); ctx.lineTo(0, -30); ctx.stroke();
      ctx.fillStyle = isTalking ? '#ffe559' : '#ff595e';
      ctx.beginPath(); ctx.arc(0, -34, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (hId === 'prop-cap') {
      ctx.fillStyle = patAcc;
      ctx.beginPath(); ctx.arc(0, 4, 26, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff595e';
      const spinW = 28 * Math.abs(Math.cos(time * 9)) + 6;
      ctx.beginPath(); ctx.ellipse(0, -24, spinW, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (hId === 'crown') {
      ctx.fillStyle = '#ffd23f';
      ctx.beginPath(); ctx.moveTo(-24, 6); ctx.lineTo(-28, -22); ctx.lineTo(-10, -8); ctx.lineTo(0, -28); ctx.lineTo(10, -8); ctx.lineTo(28, -22); ctx.lineTo(24, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (hId === 'party' || hId === 'wizard') {
      ctx.fillStyle = hId === 'wizard' ? '#5c42a8' : '#ff6ba9';
      ctx.beginPath(); ctx.moveTo(-24, 6); ctx.lineTo(0, -40); ctx.lineTo(24, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(0, -42, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (hId === 'tophat') {
      ctx.fillStyle = '#262d3d';
      ctx.fillRect(-30, -2, 60, 8); ctx.strokeRect(-30, -2, 60, 8);
      ctx.fillRect(-20, -36, 40, 34); ctx.strokeRect(-20, -36, 40, 34);
      ctx.fillStyle = '#e63946'; ctx.fillRect(-20, -10, 40, 8);
    } else if (hId === 'bunny') {
      ctx.fillStyle = patAcc;
      ctx.beginPath(); ctx.ellipse(-14, -22, 9, 24, -0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(14, -22, 9, 24, 0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (hId === 'bulb' || hId === 'beacon') {
      ctx.fillStyle = isTalking || Math.sin(time * 6) > 0 ? '#ffe869' : '#ff9f43';
      ctx.beginPath(); ctx.arc(0, -20, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7e8fa6'; ctx.fillRect(-8, -6, 16, 10); ctx.strokeRect(-8, -6, 16, 10);
    } else if (hId === 'sprout') {
      ctx.strokeStyle = '#3ebd6c'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 4); ctx.quadraticCurveTo(0, -18, 0, -24); ctx.stroke();
      ctx.fillStyle = '#4cd97b';
      ctx.beginPath(); ctx.ellipse(-12, -22, 12, 6, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(12, -22, 12, 6, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (hId === 'dish') {
      ctx.fillStyle = '#d4e2f2';
      ctx.beginPath(); ctx.arc(0, -24, 22, 0.25, Math.PI - 0.25); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, -34); ctx.stroke();
      ctx.fillStyle = '#ff595e'; ctx.beginPath(); ctx.arc(0, -34, 5, 0, Math.PI * 2); ctx.fill();
    } else {
      // Lightning rod
      ctx.fillStyle = '#ffd23f';
      ctx.beginPath(); ctx.moveTo(4, -38); ctx.lineTo(-10, -12); ctx.lineTo(2, -12); ctx.lineTo(-4, 6); ctx.lineTo(12, -18); ctx.lineTo(0, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  };
  drawHat();

  // Head Shape
  ctx.fillStyle = patMain;
  const hd = bot.head;
  if (hd === 'dome') {
    ctx.beginPath(); ctx.arc(0, 4, 42, Math.PI, 0); ctx.lineTo(42, 32); ctx.lineTo(-42, 32); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hd === 'cat-tin') {
    ctx.beginPath(); ctx.moveTo(-40, -14); ctx.lineTo(-36, -46); ctx.lineTo(-14, -28); ctx.lineTo(14, -28); ctx.lineTo(36, -46); ctx.lineTo(40, -14); ctx.lineTo(40, 32); ctx.lineTo(-40, 32); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (hd === 'toaster') {
    ctx.fillStyle = '#e0a96d'; ctx.beginPath(); ctx.roundRect(-22, -46, 44, 22, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = patMain; ctx.beginPath(); ctx.roundRect(-44, -30, 88, 62, 16); ctx.fill(); ctx.stroke();
  } else if (hd === 'cardboard') {
    ctx.beginPath(); ctx.roundRect(-46, -34, 92, 66, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = patAcc;
    ctx.beginPath(); ctx.moveTo(-46, -34); ctx.lineTo(-60, -16); ctx.lineTo(-46, -10); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(46, -34); ctx.lineTo(60, -16); ctx.lineTo(46, -10); ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.roundRect(-44, -34, 88, 66, hd === 'monitor' || hd === 'visor' ? 20 : 12); ctx.fill(); ctx.stroke();
  }

  // Ear bolts
  ctx.fillStyle = patAcc;
  ctx.beginPath(); ctx.roundRect(-53, -10, 10, 22, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(43, -10, 10, 22, 4); ctx.fill(); ctx.stroke();

  // Eyes
  if (hd === 'cyclops' || hd === 'radar') {
    ctx.fillStyle = '#fff9d6';
    ctx.beginPath(); ctx.arc(0, -4, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1d2b3a';
    ctx.beginPath(); ctx.arc(Math.sin(time * 2) * 4, -4, isBlinking ? 2 : 7, 0, Math.PI * 2); ctx.fill();
  } else if (hd === 'visor') {
    ctx.fillStyle = '#1e324a';
    ctx.beginPath(); ctx.roundRect(-34, -18, 68, 22, 11); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#54f0ff';
    const scanX = Math.sin(time * 3.5) * 20;
    ctx.beginPath(); ctx.arc(scanX, -7, 6, 0, Math.PI * 2); ctx.fill();
  } else {
    const eyeR = hd === 'binoc' || hd === 'owl' ? 14 : 11;
    for (const ex of [-18, 18]) {
      ctx.fillStyle = hd === 'monitor' ? '#223347' : '#fffdf0';
      ctx.beginPath(); ctx.arc(ex, -6, eyeR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = hd === 'monitor' ? '#54f0b4' : '#182433';
      if (isBlinking) {
        ctx.fillRect(ex - 7, -7, 14, 3);
      } else {
        ctx.beginPath(); ctx.arc(ex, -6, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex - 2, -8, 2, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // Animated Talking / Smiling Mouth!
  ctx.fillStyle = '#182433';
  const mouthH = isTalking ? 6 + Math.abs(Math.sin(time * 22)) * 10 : 7;
  ctx.beginPath(); ctx.roundRect(-20, 14, 40, mouthH, 4); ctx.fill();
  ctx.fillStyle = isTalking ? '#ffe56b' : '#b8e8ff';
  for (let mx = -14; mx <= 10; mx += 8) {
    ctx.fillRect(mx, 16, 5, Math.max(2, mouthH - 4));
  }

  ctx.restore();
  ctx.restore();
}

// Draw speech bubble above the robot
function drawSpeechBubble(ctx, cx, topY, text) {
  if (!text) return;
  ctx.save();
  ctx.font = '700 16px Andika, sans-serif';
  const padX = 16;
  const tw = Math.min(280, ctx.measureText(text).width + padX * 2);
  const bx = cx - tw / 2;
  const by = Math.max(60, topY - 58);
  const bh = 42;

  ctx.fillStyle = '#fffdf5';
  ctx.strokeStyle = '#1d2b3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(bx, by, tw, bh, 18);
  ctx.fill();
  ctx.stroke();

  // Bubble pointer tail
  ctx.beginPath();
  ctx.moveTo(cx - 8, by + bh - 1);
  ctx.lineTo(cx, by + bh + 12);
  ctx.lineTo(cx + 10, by + bh - 1);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1d2b3a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.slice(0, 32), cx, by + bh / 2);
  ctx.restore();
}

function drawStage(ctx, w, h, dt) {
  W = w; H = h;
  t += dt;
  if (talkTimer > 0) talkTimer = Math.max(0, talkTimer - dt);
  if (showSpeechTimer > 0) showSpeechTimer = Math.max(0, showSpeechTimer - dt);
  blinkTimer -= dt;
  const isBlinking = blinkTimer < 0 && blinkTimer > -0.14;
  if (blinkTimer < -0.14) blinkTimer = 2.5 + Math.random() * 2.8;

  ctx.clearRect(0, 0, w, h);

  // Background: Workshop Blueprint vs Lit Factory Disco Stage!
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.48, Math.max(w, h) * 0.78);
  if (stageMode) {
    bg.addColorStop(0, '#3e2c6b');
    bg.addColorStop(1, '#141129');
  } else {
    bg.addColorStop(0, '#335270');
    bg.addColorStop(1, '#162230');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle blueprint grid or spinning stage spotlights
  if (stageMode) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const colors = ['rgba(255,95,150,0.18)', 'rgba(80,220,255,0.18)', 'rgba(255,220,90,0.16)'];
    for (let i = 0; i < 3; i++) {
      const sway = calm ? 0 : Math.sin(t * (1.2 + i * 0.4) + i * 2) * 90;
      ctx.fillStyle = colors[i];
      ctx.beginPath();
      ctx.moveTo(w * (0.2 + i * 0.3), 0);
      ctx.lineTo(w * (0.35 + i * 0.15) + sway - 70, h);
      ctx.lineTo(w * (0.35 + i * 0.15) + sway + 70, h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  } else {
    ctx.strokeStyle = 'rgba(180,220,255,0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }

  // Factory floor / illuminated dance stage platform
  const floorY = h * 0.80;
  ctx.fillStyle = stageMode ? '#291f4a' : '#223347';
  ctx.fillRect(0, floorY, w, h - floorY);

  if (stageMode) {
    // Glowing disco stage tiles
    const tileCols = ['#ff598f', '#4cc9f0', '#ffd23f', '#54f0b4'];
    const tileW = 64;
    for (let i = -4; i <= 4; i++) {
      const idx = Math.abs(i + (calm ? 0 : Math.floor(t * 3))) % 4;
      ctx.fillStyle = tileCols[idx] + '55';
      ctx.fillRect(w * 0.5 + i * tileW - tileW * 0.5, floorY + 4, tileW - 4, 24);
    }
  } else {
    // Conveyor belt trim
    ctx.fillStyle = '#3b4e63';
    ctx.fillRect(0, floorY - 6, w, 12);
    ctx.fillStyle = '#ffd55c';
    for (let x = 10; x < w; x += 36) ctx.fillRect(x, floorY - 4, 16, 4);
  }

  const sc = Math.min(w / 320, (h - 110) / 310, 1.28);
  drawRobot(ctx, w * 0.5, floorY, sc, t, talkTimer > 0, isBlinking);

  if (showSpeechTimer > 0 || talkTimer > 0) {
    drawSpeechBubble(ctx, w * 0.5, floorY - 260 * sc, bot.speech);
  }

  fx.draw(ctx, dt);
}

// Thumbnail & Keep/Open
function makeThumb() {
  const c = h('canvas', { width: 220, height: 220 });
  const ctx = c.getContext('2d');
  const bg = ctx.createRadialGradient(110, 95, 10, 110, 110, 130);
  bg.addColorStop(0, '#3a5d80');
  bg.addColorStop(1, '#172333');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 220, 220);
  drawRobot(ctx, 110, 198, 0.68, 0.2, false, false);
  return c.toDataURL('image/webp', 0.86);
}

async function keepRobot() {
  const paintName = PAINT_MAP[bot.paint]?.name ?? 'Tin';
  const res = await keep('toybot', {
    id: currentId,
    title: currentTitle || `${paintName} Robot`,
    thumb: makeThumb(),
    data: { ...bot },
  });
  if (res) {
    currentId = res.id;
    currentTitle = res.title;
  }
}

function loadRobot(item) {
  if (!item?.data) return;
  Object.assign(bot, item.data);
  currentId = item.id ?? null;
  currentTitle = item.title ?? '';
  showSpeechTimer = 4;
  sfx('open');
  renderTop();
  renderSide();
  store();
}

async function openSaved() {
  const picked = await openMade('toybot');
  if (picked) loadRobot(picked);
}

// Swatch preview canvases
function paintSwatch(p) {
  const c = h('canvas', { width: 42, height: 42 });
  const ctx = c.getContext('2d');
  ctx.fillStyle = paintPattern(ctx, p.id);
  ctx.fillRect(0, 0, 42, 42);
  return c;
}
function gaugeSwatch(g) {
  const c = h('canvas', { width: 36, height: 36 });
  const ctx = c.getContext('2d');
  ctx.translate(18, 18);
  drawGauge(ctx, g.id, 14, 0.5);
  return c;
}

// Build DOM
const topBar = h('div', { class: 'top-bar' });
const hintPill = h('div', { class: 'hint-pill' }, 'Tap your robot to hear it beep-boop, or test dances on the Factory Stage!');
const view = h('div', { class: 'view' }, topBar, hintPill);
const tabsEl = h('div', { class: 'tabs' });
const wellEl = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, wellEl, footEl);
main.append(h('div', { class: 'studio' }, view, side));

function renderTop() {
  topBar.replaceChildren(
    button(stageMode ? 'Back to Workshop' : 'Factory Stage!', () => {
      stageMode = !stageMode;
      sfx(stageMode ? 'go' : 'tap');
      if (stageMode && bot.dance === 'idle') bot.dance = 'boogie';
      renderTop();
      renderSide();
    }, { class: 'btn soft', 'aria-pressed': String(stageMode) }),
    button('Speak! (Beep-Boop)', () => speakRobot(bot.speech), { class: 'btn soft' }),
  );
}

function renderTabs() {
  tabsEl.replaceChildren(
    ...[
      ['parts', 'Parts'],
      ['paint', '18 Paints'],
      ['gauge', '24 Gauges'],
      ['stage', 'Dance & Voice'],
    ].map(([id, label]) =>
      button(label, () => {
        sideTab = id;
        if (id === 'stage') stageMode = true;
        sfx('tap');
        renderTop();
        renderTabs();
        renderSide();
      }, { class: 'btn', 'aria-pressed': String(sideTab === id) })
    )
  );
}

function renderSide() {
  if (sideTab === 'parts') {
    const cats = [
      ['head', 'Heads (12)', HEADS],
      ['body', 'Bodies (12)', BODIES],
      ['arms', 'Arms (12)', ARMS],
      ['legs', 'Legs (12)', LEGS],
      ['hat', 'Hats (12)', HATS],
    ];
    const activeCat = cats.find((c) => c[0] === partCategory) ?? cats[0];
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Mix & Match Robot Parts'),
        h('div', { class: 'sub-tabs' }, cats.map(([id, label]) =>
          h('button', {
            class: 'sub-tab', type: 'button', 'aria-pressed': String(partCategory === id),
            onclick: () => { partCategory = id; sfx('tick'); renderSide(); },
          }, label)
        )),
        h('div', { class: 'part-row' }, activeCat[2].map((item) =>
          h('button', {
            class: 'part-btn', type: 'button', 'aria-pressed': String(bot[partCategory] === item.id),
            onclick: () => {
              remember();
              bot[partCategory] = item.id;
              sfx('piece-place');
              renderSide();
              store();
            },
          }, item.name)
        ))
      )
    );
  } else if (sideTab === 'paint') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Main Robot Paint (18 Finishes)'),
        h('div', { class: 'paint-grid' }, PAINTS.map((p) =>
          h('button', {
            class: 'paint-btn', type: 'button', title: p.name, 'aria-label': p.name,
            'aria-pressed': String(bot.paint === p.id),
            onclick: () => { remember(); bot.paint = p.id; sfx('brush'); renderSide(); store(); },
          }, paintSwatch(p))
        ))
      ),
      h('div', { class: 'sec' },
        h('h3', 'Trim & Joint Paint'),
        h('div', { class: 'paint-grid' }, PAINTS.map((p) =>
          h('button', {
            class: 'paint-btn', type: 'button', title: `${p.name} trim`, 'aria-label': `${p.name} trim`,
            'aria-pressed': String(bot.accentPaint === p.id),
            onclick: () => { remember(); bot.accentPaint = p.id; sfx('pop'); renderSide(); store(); },
          }, paintSwatch(p))
        ))
      )
    );
  } else if (sideTab === 'gauge') {
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', '24 Chest Gauges & Stickers'),
        h('div', { class: 'gauge-grid' }, GAUGES.map((g) =>
          h('button', {
            class: 'gauge-btn', type: 'button', title: g.name,
            'aria-pressed': String(bot.gauge === g.id),
            onclick: () => { remember(); bot.gauge = g.id; sfx('click-switch'); renderSide(); store(); },
          }, gaugeSwatch(g), h('span', g.name))
        ))
      )
    );
  } else {
    const speechInput = h('input', { maxlength: 40, value: bot.speech, placeholder: 'BEEP BOOP!' });
    speechInput.addEventListener('input', () => {
      bot.speech = speechInput.value;
      showSpeechTimer = 5;
      store();
    });

    const mkSlider = (label, key) => {
      const valSpan = h('span', `${bot[key]}%`);
      const rng = h('input', { type: 'range', min: 0, max: 100, value: bot[key], 'aria-label': label });
      rng.addEventListener('input', () => {
        bot[key] = Number(rng.value);
        valSpan.textContent = `${bot[key]}%`;
        store();
      });
      return h('div', { class: 'slider-row' }, h('span', label), rng, valSpan);
    };

    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', '8 Silly Dance Moves'),
        h('div', { class: 'part-row' }, DANCES.map((d) =>
          h('button', {
            class: 'part-btn', type: 'button', 'aria-pressed': String(bot.dance === d.id),
            onclick: () => {
              bot.dance = d.id;
              stageMode = d.id !== 'idle';
              sfx('boing');
              renderTop();
              renderSide();
              store();
            },
          }, d.name)
        ))
      ),
      h('div', { class: 'sec' },
        h('h3', 'Beep-Boop Voice Synth'),
        mkSlider('Pitch', 'voicePitch'),
        mkSlider('Warble', 'voiceWarble'),
        mkSlider('Rhythm', 'voiceRhythm'),
        h('label', { class: 'fld' }, 'Robot Speech Bubble', speechInput),
        h('div', { class: 'chips' }, SPEECH_CHIPS.map((txt) =>
          h('button', { type: 'button', onclick: () => { bot.speech = txt; speechInput.value = txt; speakRobot(txt); store(); } }, txt)
        )),
        button('Test Robot Voice!', () => speakRobot(bot.speech), { class: 'btn', style: 'background:#ffd55c;color:#1b2430;min-height:42px' })
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Robot', keepRobot, { class: 'btn go' }),
    button('My Robots', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('Random Bot', () => {
      remember();
      bot.head = pick(HEADS).id;
      bot.body = pick(BODIES).id;
      bot.arms = pick(ARMS).id;
      bot.legs = pick(LEGS).id;
      bot.hat = pick(HATS).id;
      bot.paint = pick(PAINTS).id;
      bot.accentPaint = pick(PAINTS).id;
      bot.gauge = pick(GAUGES).id;
      bot.dance = pick(DANCES.slice(1)).id;
      sfx('shuffle');
      speakRobot(bot.speech);
      renderSide();
      store();
    }, { class: 'btn soft' }),
  );
}

// Mount stage & tap robot to speak!
V = stage(view, drawStage);
V.canvas.addEventListener('pointerdown', () => {
  speakRobot(bot.speech);
});

renderTop();
renderTabs();
renderSide();
renderFoot();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadRobot, oops);
