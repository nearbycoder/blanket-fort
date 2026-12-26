import { h, $, ready, stage, button, save, keep, open as openMade, api, toast, oops, sure, sound, calm, pick, clamp, beforeSleep } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { LAYOUTS, LAYOUT_MAP, CHARACTERS, CHAR_MAP, MOODS, POSES, BACKDROPS, BACKDROP_MAP, STAMPS, STAMP_MAP, BUBBLE_KINDS } from './data.js';

await ready;
const main = $('#main');
const fx = sparks();

// Declare timer BEFORE any init/store calls
let saveTimer = null;

function emptyPanel(bg = 'park') {
  return { bg, items: [] }; // items: {id, type: 'char'|'bubble'|'stamp', x, y, ...}
}

function starterComic() {
  return {
    title: 'THE GREAT COOKIE CAPER',
    layoutId: '3-strip',
    panels: [
      {
        bg: 'park',
        items: [
          { id: 'i1', type: 'char', charId: 'fox', mood: 'happy', pose: 'wave', x: .34, y: .72, scale: 1, flip: 1 },
          { id: 'i2', type: 'bubble', kind: 'speech', text: 'Who baked giant cookies?!', x: .58, y: .25, tail: 'left' },
        ],
      },
      {
        bg: 'burst-gold',
        items: [
          { id: 'i3', type: 'char', charId: 'bear', mood: 'surprised', pose: 'jump', x: .46, y: .7, scale: 1.05, flip: -1 },
          { id: 'i4', type: 'stamp', stampId: 'boing', x: .72, y: .32, scale: 1 },
        ],
      },
      {
        bg: 'kitchen',
        items: [
          { id: 'i5', type: 'char', charId: 'fox', mood: 'silly', pose: 'stand', x: .3, y: .74, scale: .95, flip: 1 },
          { id: 'i6', type: 'char', charId: 'bear', mood: 'happy', pose: 'wave', x: .7, y: .74, scale: .95, flip: -1 },
          { id: 'i7', type: 'bubble', kind: 'shout', text: 'SNACK TIME!', x: .5, y: .24, tail: 'right' },
        ],
      },
    ],
  };
}

const saved = await save.get('draft', null);
const initial = saved?.panels?.length ? saved : starterComic();
let stripTitle = typeof initial.title === 'string' ? initial.title : 'THE SUNDAY FUNNIES';
let layoutId = initial.layoutId && LAYOUT_MAP[initial.layoutId] ? initial.layoutId : '3-strip';
let panels = Array.isArray(initial.panels) ? initial.panels : starterComic().panels;

function ensurePanelCount() {
  const count = LAYOUT_MAP[layoutId].count;
  const bgs = ['park', 'city', 'kitchen', 'beach', 'space', 'forest'];
  while (panels.length < count) panels.push(emptyPanel(bgs[panels.length % bgs.length]));
}
ensurePanelCount();

let activePanel = 0;
let selectedItemId = null;
let sideTab = 'cast'; // cast | bg | words | layout
let bubbleDraft = 'Look out below!';
let bubbleKind = 'speech';
let past = [];
let currentId = null;
let currentTitle = '';

// Interaction state
let V = null;
let dragging = null; // {panelIdx, item, ox, oy, moved}
let pressFlash = 0;

function store() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 650);
}
function flush() {
  clearTimeout(saveTimer);
  return save.set('draft', { title: stripTitle, layoutId, panels });
}
beforeSleep(flush);
addEventListener('pagehide', flush);

function remember() {
  past.push(JSON.parse(JSON.stringify({ stripTitle, layoutId, panels, activePanel })));
  if (past.length > 30) past.shift();
}
function undo() {
  const p = past.pop();
  if (!p) return toast('Nothing to undo yet.');
  stripTitle = p.stripTitle; layoutId = p.layoutId; panels = p.panels;
  activePanel = clamp(p.activePanel, 0, LAYOUT_MAP[layoutId].count - 1);
  selectedItemId = null;
  sfx('undo');
  syncAll();
  store();
}

function getSelectedItem() {
  const p = panels[activePanel];
  if (!p || !selectedItemId) return null;
  return p.items.find((i) => i.id === selectedItemId) ?? null;
}

// ---------- Build layout
const view = h('div', { class: 'view' });
const topBar = h('div', { class: 'top-bar' });
const hintPill = h('div', { class: 'hint-pill' }, 'Tap a panel to select it · Drag characters, bubbles & POW! stamps anywhere');
view.append(topBar, hintPill);

const tabsEl = h('div', { class: 'tabs' });
const wellEl = h('div', { class: 'well' });
const footEl = h('div', { class: 'foot' });
const side = h('aside', { class: 'side' }, tabsEl, wellEl, footEl);
main.append(h('div', { class: 'studio' }, view, side));

// ---------- Halftone pattern helper
const halftoneCv = document.createElement('canvas');
halftoneCv.width = 10; halftoneCv.height = 10;
const hctx = halftoneCv.getContext('2d');
hctx.fillStyle = 'rgba(40, 26, 20, 0.08)';
hctx.beginPath(); hctx.arc(2.5, 2.5, 1.3, 0, Math.PI * 2); hctx.fill();
hctx.beginPath(); hctx.arc(7.5, 7.5, 1.3, 0, Math.PI * 2); hctx.fill();

// ---------- Draw scenic backdrop inside panel rect
function drawBackdrop(ctx, x, y, w, h, bgId) {
  const b = BACKDROP_MAP[bgId] ?? BACKDROPS[0];
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();

  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, b.sky1);
  grad.addColorStop(1, b.sky2);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  if (b.kind === 'burst') {
    const cx = x + w * .5, cy = y + h * .5, r = Math.hypot(w, h);
    ctx.fillStyle = '#ffffff2a';
    for (let i = 0; i < 16; i += 2) {
      const a1 = (i / 16) * Math.PI * 2, a2 = ((i + 1) / 16) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
      ctx.lineTo(cx + Math.cos(a2) * r, cy + Math.sin(a2) * r); ctx.closePath(); ctx.fill();
    }
  } else if (b.kind === 'circus') {
    ctx.fillStyle = '#ffffff36';
    for (let i = 0; i < 8; i += 2) {
      ctx.fillRect(x + (i / 8) * w, y, w / 8, h);
    }
  } else if (b.kind === 'space' || b.kind === 'night') {
    ctx.fillStyle = '#fff5b8';
    for (let i = 0; i < 18; i++) {
      const sx = x + ((i * 53 + 17) % 100) / 100 * w;
      const sy = y + ((i * 37 + 11) % 68) / 100 * h;
      ctx.beginPath(); ctx.arc(sx, sy, 1.3 + (i % 3) * .8, 0, Math.PI * 2); ctx.fill();
    }
    if (b.kind === 'space') {
      ctx.fillStyle = '#f28b50';
      ctx.beginPath(); ctx.arc(x + w * .78, y + h * .24, Math.min(w, h) * .12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffd369'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(x + w * .78, y + h * .24, Math.min(w, h) * .2, Math.min(w, h) * .05, -.3, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath(); ctx.arc(x + w * .82, y + h * .2, Math.min(w, h) * .09, 0, Math.PI * 2); ctx.fill();
    }
  } else if (b.kind === 'city') {
    ctx.fillStyle = '#4c5270';
    const bld = [[.05, .32, .18], [.24, .22, .2], [.46, .38, .17], [.64, .25, .18], [.82, .35, .16]];
    for (const [bx, by, bw] of bld) {
      ctx.fillRect(x + bx * w, y + by * h, bw * w, h * .55);
      ctx.fillStyle = '#ffe588';
      for (let wy = by + .06; wy < .7; wy += .1) {
        ctx.fillRect(x + (bx + .03) * w, y + wy * h, bw * w * .28, h * .05);
        ctx.fillRect(x + (bx + bw * .55) * w, y + wy * h, bw * w * .28, h * .05);
      }
      ctx.fillStyle = '#4c5270';
    }
  } else if (b.kind === 'park' || b.kind === 'forest') {
    ctx.fillStyle = '#ffffffaa';
    for (const [cx, cy] of [[.22, .2], [.74, .26]]) {
      ctx.beginPath();
      ctx.arc(x + cx * w - 12, y + cy * h, 10, 0, Math.PI * 2);
      ctx.arc(x + cx * w, y + cy * h - 4, 14, 0, Math.PI * 2);
      ctx.arc(x + cx * w + 14, y + cy * h, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    if (b.kind === 'forest') {
      for (let i = 0; i < 4; i++) {
        const tx = x + (.12 + i * .26) * w;
        ctx.fillStyle = '#2d6342';
        ctx.beginPath(); ctx.moveTo(tx, y + h * .28); ctx.lineTo(tx - w * .12, y + h * .76); ctx.lineTo(tx + w * .12, y + h * .76); ctx.closePath(); ctx.fill();
      }
    }
  } else if (b.kind === 'snow') {
    ctx.fillStyle = '#a3c8eb';
    ctx.beginPath(); ctx.moveTo(x, y + h * .75); ctx.lineTo(x + w * .35, y + h * .28); ctx.lineTo(x + w * .7, y + h * .75); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(x + w * .35, y + h * .28); ctx.lineTo(x + w * .24, y + h * .45); ctx.lineTo(x + w * .46, y + h * .45); ctx.closePath(); ctx.fill();
  } else if (b.kind === 'beach') {
    ctx.fillStyle = '#2b95d6';
    ctx.fillRect(x, y + h * .55, w, h * .2);
    ctx.fillStyle = '#ffe169';
    ctx.beginPath(); ctx.arc(x + w * .82, y + h * .2, Math.min(w, h) * .1, 0, Math.PI * 2); ctx.fill();
  } else if (b.kind === 'rain') {
    ctx.strokeStyle = '#ffffff66'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 22; i++) {
      const rx = x + ((i * 31 + 10) % 100) / 100 * w;
      const ry = y + ((i * 47 + 5) % 80) / 100 * h;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 14); ctx.stroke();
    }
  } else if (b.kind === 'kitchen' || b.kind === 'school') {
    ctx.strokeStyle = '#00000018'; ctx.lineWidth = 1.5;
    ctx.strokeRect(x + w * .14, y + h * .14, w * .28, h * .28);
    ctx.fillStyle = b.kind === 'school' ? '#2c5e42' : '#9ed9f7';
    ctx.fillRect(x + w * .14, y + h * .14, w * .28, h * .28);
  } else if (b.kind === 'castle') {
    ctx.fillStyle = '#5c556e';
    ctx.fillRect(x + w * .15, y + h * .34, w * .7, h * .44);
    for (let i = 0; i < 5; i++) ctx.fillRect(x + (.15 + i * .15) * w, y + h * .26, w * .09, h * .1);
    ctx.fillStyle = '#2e2538';
    ctx.beginPath(); ctx.arc(x + w * .5, y + h * .76, w * .14, Math.PI, 0); ctx.fill();
  }

  // Ground plane
  if (b.ground) {
    ctx.fillStyle = b.ground;
    ctx.fillRect(x, y + h * .72, w, h * .28);
    ctx.strokeStyle = '#221e28';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y + h * .72); ctx.lineTo(x + w, y + h * .72); ctx.stroke();
  }

  // Vintage Ben-Day halftone overlay
  const pat = ctx.createPattern(halftoneCv, 'repeat');
  ctx.fillStyle = pat;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

// ---------- Draw expressive inked cartoon character
function drawCharacter(ctx, item, cx, cy, S) {
  const ch = CHAR_MAP[item.charId] ?? CHARACTERS[0];
  const pose = item.pose ?? 'stand';
  const mood = item.mood ?? 'happy';
  const flip = item.flip ?? 1;

  ctx.save();
  ctx.translate(cx, cy + (pose === 'jump' ? -S * .16 : 0));
  ctx.scale(flip, 1);
  if (pose === 'run') ctx.rotate(.14);

  const ink = '#201b26';
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(2, S * .055);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Ground shadow
  ctx.fillStyle = '#00000028';
  ctx.beginPath();
  ctx.ellipse(0, S * (pose === 'jump' ? .64 : .5), S * .36, S * .09, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(3, S * .09);
  if (pose === 'jump') {
    ctx.beginPath(); ctx.moveTo(-S * .12, S * .26); ctx.lineTo(-S * .26, S * .42); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(S * .12, S * .26); ctx.lineTo(S * .26, S * .42); ctx.stroke();
  } else if (pose === 'run') {
    ctx.beginPath(); ctx.moveTo(-S * .1, S * .26); ctx.lineTo(-S * .3, S * .46); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(S * .1, S * .26); ctx.lineTo(S * .32, S * .4); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-S * .11, S * .26); ctx.lineTo(-S * .13, S * .48); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(S * .11, S * .26); ctx.lineTo(S * .13, S * .48); ctx.stroke();
  }

  // Body / outfit
  ctx.lineWidth = Math.max(2, S * .055);
  ctx.fillStyle = ch.outfit;
  ctx.beginPath();
  ctx.roundRect(-S * .22, -S * .04, S * .44, S * .34, S * .12);
  ctx.fill(); ctx.stroke();

  // Arms
  ctx.beginPath();
  if (pose === 'wave') {
    ctx.moveTo(-S * .22, S * .05); ctx.lineTo(-S * .38, S * .18);
    ctx.moveTo(S * .22, S * .05); ctx.lineTo(S * .42, -S * .18);
  } else if (pose === 'jump') {
    ctx.moveTo(-S * .22, S * .04); ctx.lineTo(-S * .42, -S * .14);
    ctx.moveTo(S * .22, S * .04); ctx.lineTo(S * .42, -S * .14);
  } else {
    ctx.moveTo(-S * .22, S * .06); ctx.lineTo(-S * .36, S * .22);
    ctx.moveTo(S * .22, S * .06); ctx.lineTo(S * .36, S * .22);
  }
  ctx.stroke();

  // Head & species ears
  const hy = -S * .28;
  const hr = S * .27;
  if (ch.kind === 'bear' || ch.kind === 'mouse' || ch.kind === 'monkey' || ch.kind === 'hippo') {
    ctx.fillStyle = ch.color;
    for (const sx of [-1, 1]) {
      ctx.beginPath(); ctx.arc(sx * hr * .82, hy - hr * .65, hr * .36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (ch.kind === 'fox' || ch.kind === 'cat' || ch.kind === 'owl' || ch.kind === 'dragon') {
    ctx.fillStyle = ch.color;
    for (const sx of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sx * hr * .3, hy - hr * .7);
      ctx.lineTo(sx * hr * .92, hy - hr * 1.25);
      ctx.lineTo(sx * hr * .88, hy - hr * .25);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (ch.kind === 'bunny') {
    ctx.fillStyle = ch.color;
    for (const sx of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(sx * hr * .42, hy - hr * 1.15, hr * .22, hr * .56, sx * .15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (ch.kind === 'pup') {
    ctx.fillStyle = ch.hair;
    for (const sx of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(sx * hr * .95, hy + hr * .1, hr * .26, hr * .5, sx * .2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (ch.kind === 'lion') {
    ctx.fillStyle = ch.hair;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(Math.cos(a) * hr * .88, hy + Math.sin(a) * hr * .88, hr * .36, 0, Math.PI * 2); ctx.fill();
    }
  } else if (ch.kind === 'alien') {
    ctx.strokeStyle = ink;
    for (const sx of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sx * hr * .4, hy - hr * .85); ctx.lineTo(sx * hr * .7, hy - hr * 1.32); ctx.stroke();
      ctx.fillStyle = ch.hair;
      ctx.beginPath(); ctx.arc(sx * hr * .7, hy - hr * 1.32, hr * .18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else if (ch.kind === 'robot') {
    ctx.beginPath(); ctx.moveTo(0, hy - hr); ctx.lineTo(0, hy - hr * 1.45); ctx.stroke();
    ctx.fillStyle = ch.hair;
    ctx.beginPath(); ctx.arc(0, hy - hr * 1.45, hr * .18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Head circle / square
  ctx.fillStyle = ch.color;
  ctx.beginPath();
  if (ch.kind === 'robot') ctx.roundRect(-hr, hy - hr * .9, hr * 2, hr * 1.8, hr * .3);
  else ctx.arc(0, hy, hr, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  // Kid hair cap
  if (ch.kind === 'kid') {
    ctx.fillStyle = ch.hair;
    ctx.beginPath();
    ctx.arc(0, hy - hr * .12, hr * 1.02, Math.PI * 1.05, Math.PI * 1.95);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Eyes by mood
  const ex = hr * .36, ey = hy - hr * .06;
  if (mood === 'sleepy') {
    ctx.beginPath();
    ctx.arc(-ex, ey, hr * .16, .1 * Math.PI, .9 * Math.PI);
    ctx.moveTo(ex - hr * .16, ey);
    ctx.arc(ex, ey, hr * .16, .1 * Math.PI, .9 * Math.PI);
    ctx.stroke();
  } else {
    const er = mood === 'surprised' ? hr * .24 : hr * .19;
    for (const sx of [-1, 1]) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(sx * ex, ey, er, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath(); ctx.arc(sx * ex + hr * .04, ey, er * .5, 0, Math.PI * 2); ctx.fill();
    }
    if (mood === 'grumpy') {
      ctx.beginPath();
      ctx.moveTo(-ex - hr * .2, ey - hr * .28); ctx.lineTo(-ex + hr * .18, ey - hr * .14);
      ctx.moveTo(ex + hr * .2, ey - hr * .28); ctx.lineTo(ex - hr * .18, ey - hr * .14);
      ctx.stroke();
    } else if (mood === 'heroic') {
      ctx.fillStyle = '#ffd354';
      ctx.beginPath(); ctx.roundRect(-hr * .78, ey - hr * .2, hr * 1.56, hr * .4, 4); ctx.fill(); ctx.stroke();
    }
  }

  // Mouth / beak by mood
  const my = hy + hr * .36;
  if (ch.kind === 'duck' || ch.kind === 'owl' || ch.kind === 'penguin') {
    ctx.fillStyle = '#f28c28';
    ctx.beginPath(); ctx.moveTo(-hr * .24, my - hr * .08); ctx.lineTo(hr * .24, my - hr * .08); ctx.lineTo(0, my + hr * .22); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (mood === 'surprised') {
    ctx.fillStyle = '#e04f5f';
    ctx.beginPath(); ctx.arc(0, my, hr * .18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (mood === 'silly') {
    ctx.beginPath(); ctx.arc(0, my - hr * .05, hr * .28, 0, Math.PI); ctx.stroke();
    ctx.fillStyle = '#ff6b8b';
    ctx.beginPath(); ctx.ellipse(hr * .08, my + hr * .2, hr * .14, hr * .16, .2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (mood === 'grumpy') {
    ctx.beginPath(); ctx.arc(0, my + hr * .22, hr * .24, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(0, my - hr * .08, hr * .26, .15 * Math.PI, .85 * Math.PI); ctx.stroke();
  }

  ctx.restore();
}

// ---------- Draw Speech / Thought / Shout Bubbles & Sound Stamps
function drawBubble(ctx, item, cx, cy, pw) {
  const text = (item.text || 'Hello!').trim();
  const kind = item.kind ?? 'speech';
  const fontSize = Math.max(11, Math.min(16, pw * .068));
  ctx.save();
  ctx.font = `700 ${fontSize}px Andika, system-ui, sans-serif`;

  // Simple 2-line wrap
  const maxW = Math.max(76, pw * .68);
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line); line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  const clipped = lines.slice(0, 3);
  const textW = Math.max(46, ...clipped.map((l) => ctx.measureText(l).width));
  const bw = textW + 22;
  const bh = clipped.length * (fontSize * 1.25) + 16;

  ctx.translate(cx, cy);
  ctx.strokeStyle = '#201b26';
  ctx.lineWidth = 2.4;

  if (kind === 'caption') {
    ctx.fillStyle = '#ffe97d';
    ctx.beginPath(); ctx.rect(-bw * .5, -bh * .5, bw, bh); ctx.fill(); ctx.stroke();
  } else if (kind === 'shout') {
    ctx.fillStyle = '#fff9d6';
    const spikes = 14;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i / (spikes * 2)) * Math.PI * 2;
      const rx = (i % 2 ? bw * .64 : bw * .48);
      const ry = (i % 2 ? bh * .72 : bh * .5);
      if (i === 0) ctx.moveTo(Math.cos(a) * rx, Math.sin(a) * ry);
      else ctx.lineTo(Math.cos(a) * rx, Math.sin(a) * ry);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'thought') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.roundRect(-bw * .5, -bh * .5, bw, bh, bh * .45); ctx.fill(); ctx.stroke();
    const dir = item.tail === 'right' ? 1 : -1;
    ctx.beginPath(); ctx.arc(dir * bw * .18, bh * .62, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(dir * bw * .28, bh * .82, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.roundRect(-bw * .5, -bh * .5, bw, bh, 14); ctx.fill(); ctx.stroke();
    const dir = item.tail === 'right' ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(dir * bw * .12, bh * .48);
    ctx.lineTo(dir * bw * .24, bh * .78);
    ctx.lineTo(dir * bw * .28, bh * .48);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(dir * bw * .12 - 2, bh * .42, Math.abs(bw * .16) + 4, 6);
  }

  ctx.fillStyle = '#201b26';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  clipped.forEach((l, i) => {
    const ly = (i - (clipped.length - 1) / 2) * (fontSize * 1.25);
    ctx.fillText(l, 0, ly);
  });
  ctx.restore();
}

function drawStamp(ctx, item, cx, cy, pw) {
  const st = STAMP_MAP[item.stampId] ?? STAMPS[0];
  const r = Math.max(26, pw * .18) * (item.scale ?? 1);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-.12);
  ctx.fillStyle = st.bg;
  ctx.strokeStyle = '#201b26';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const rad = i % 2 ? r * .68 : r * 1.12;
    const x = Math.cos(a) * rad * 1.28, y = Math.sin(a) * rad * .82;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.font = `400 ${Math.round(r * .56)}px "Bagel Fat One", Andika, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.strokeStyle = '#201b26';
  ctx.lineWidth = 4;
  ctx.strokeText(st.text, 0, 1);
  ctx.fillStyle = st.fg;
  ctx.fillText(st.text, 0, 1);
  ctx.restore();
}

// ---------- Page geometry & rendering
function pageRect(w, h) {
  const padTop = 58, padBot = 46, padX = 18;
  const maxW = w - padX * 2, maxH = h - padTop - padBot;
  const ratio = layoutId === '3-strip' ? 1.85 : 1.38;
  let pw = maxW, ph = pw / ratio;
  if (ph > maxH) { ph = maxH; pw = ph * ratio; }
  return { x: (w - pw) * .5, y: padTop + (maxH - ph) * .5, w: pw, h: ph };
}

function panelRects(page) {
  const lay = LAYOUT_MAP[layoutId] ?? LAYOUTS[0];
  const headH = Math.max(32, page.h * .14);
  const pad = 12, gap = 10;
  const ax = page.x + pad, ay = page.y + headH + 4;
  const aw = page.w - pad * 2, ah = page.h - headH - pad - 4;
  return lay.rects.map((r) => ({
    x: ax + r.x * aw + gap * .5,
    y: ay + r.y * ah + gap * .5,
    w: r.w * aw - gap,
    h: r.h * ah - gap,
  }));
}

function drawComicPage(ctx, page, { showSelection = true } = {}) {
  // Cream vintage newsprint sheet
  ctx.save();
  ctx.shadowColor = '#09060d77';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#fbf3de';
  ctx.beginPath(); ctx.roundRect(page.x, page.y, page.w, page.h, 8); ctx.fill();
  ctx.restore();

  ctx.strokeStyle = '#201b26';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(page.x, page.y, page.w, page.h, 8); ctx.stroke();

  // Masthead banner
  const headH = Math.max(32, page.h * .14);
  ctx.fillStyle = '#d94e4e';
  ctx.fillRect(page.x + 12, page.y + 8, page.w - 24, headH - 12);
  ctx.strokeStyle = '#201b26';
  ctx.lineWidth = 2;
  ctx.strokeRect(page.x + 12, page.y + 8, page.w - 24, headH - 12);

  ctx.fillStyle = '#fff9e6';
  ctx.font = `400 ${Math.max(13, Math.round(headH * .48))}px "Bagel Fat One", Andika, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText((stripTitle || 'SUNDAY FUNNIES').toUpperCase(), page.x + page.w * .5, page.y + 8 + (headH - 12) * .52);

  // Panels
  const rects = panelRects(page);
  rects.forEach((pr, idx) => {
    const p = panels[idx] ?? emptyPanel();
    drawBackdrop(ctx, pr.x, pr.y, pr.w, pr.h, p.bg);

    // Clip items inside panel
    ctx.save();
    ctx.beginPath(); ctx.rect(pr.x, pr.y, pr.w, pr.h); ctx.clip();
    const charSize = Math.min(pr.w, pr.h) * .42;
    for (const item of p.items) {
      const ix = pr.x + item.x * pr.w;
      const iy = pr.y + item.y * pr.h;
      if (item.type === 'char') drawCharacter(ctx, item, ix, iy, charSize * (item.scale ?? 1));
      else if (item.type === 'bubble') drawBubble(ctx, item, ix, iy, pr.w);
      else if (item.type === 'stamp') drawStamp(ctx, item, ix, iy, pr.w);

      if (showSelection && idx === activePanel && item.id === selectedItemId) {
        ctx.save();
        ctx.strokeStyle = '#ffd369';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([5, 4]);
        ctx.strokeRect(ix - 34, iy - 34, 68, 68);
        ctx.restore();
      }
    }
    ctx.restore();

    // Panel ink border
    ctx.strokeStyle = showSelection && idx === activePanel ? '#e63946' : '#201b26';
    ctx.lineWidth = showSelection && idx === activePanel ? 4 : 2.8;
    ctx.strokeRect(pr.x, pr.y, pr.w, pr.h);

    // Panel number badge
    if (showSelection) {
      ctx.fillStyle = idx === activePanel ? '#e63946' : '#201b26';
      ctx.fillRect(pr.x, pr.y, 22, 20);
      ctx.fillStyle = '#fff';
      ctx.font = '700 12px Andika, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(idx + 1), pr.x + 11, pr.y + 10.5);
    }
  });
}

function drawStage(ctx, w, h, dt) {
  if (pressFlash > 0) pressFlash = Math.max(0, pressFlash - dt * 2.5);
  fx.before(ctx);
  ctx.clearRect(0, 0, w, h);
  drawComicPage(ctx, pageRect(w, h), { showSelection: true });
  if (pressFlash > 0) {
    ctx.fillStyle = `rgba(255,250,235,${(pressFlash * .55).toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
  }
  fx.draw(ctx, dt);
  fx.after(ctx);
}

// ---------- Editing operations
function addChar(charId) {
  remember();
  const p = panels[activePanel];
  const item = {
    id: 'c' + Date.now() + Math.random().toString(36).slice(2, 5),
    type: 'char', charId, mood: 'happy', pose: 'stand',
    x: clamp(.28 + (p.items.length % 3) * .22, .2, .8),
    y: .72, scale: 1, flip: 1,
  };
  p.items.push(item);
  selectedItemId = item.id;
  sfx('pop');
  syncAll();
  store();
}

function addBubble() {
  remember();
  const p = panels[activePanel];
  const item = {
    id: 'b' + Date.now() + Math.random().toString(36).slice(2, 5),
    type: 'bubble', kind: bubbleKind, text: bubbleDraft.trim() || 'Hello!',
    x: .5, y: .24, tail: 'left',
  };
  p.items.push(item);
  selectedItemId = item.id;
  sfx('bubble');
  syncAll();
  store();
}

function addStamp(stampId) {
  remember();
  const p = panels[activePanel];
  const item = {
    id: 's' + Date.now() + Math.random().toString(36).slice(2, 5),
    type: 'stamp', stampId,
    x: clamp(.35 + Math.random() * .3, .22, .78),
    y: clamp(.28 + Math.random() * .28, .22, .62),
    scale: 1,
  };
  p.items.push(item);
  selectedItemId = item.id;
  sfx('stamp');
  syncAll();
  store();
}

function deleteSelected() {
  const p = panels[activePanel];
  if (!p || !selectedItemId) return;
  remember();
  p.items = p.items.filter((i) => i.id !== selectedItemId);
  selectedItemId = null;
  sfx('snip');
  syncAll();
  store();
}

function makeThumbnail(width = 420) {
  const ratio = layoutId === '3-strip' ? 1.85 : 1.38;
  const height = Math.round(width / ratio);
  const cv = document.createElement('canvas');
  cv.width = width; cv.height = height;
  const c = cv.getContext('2d');
  drawComicPage(c, { x: 4, y: 4, w: width - 8, h: height - 8 }, { showSelection: false });
  return cv.toDataURL('image/png');
}

function printPress() {
  pressFlash = 1;
  sfx('camera');
  if (V) fx.burst(V.w * .5, V.h * .5, { n: 32, colours: ['#ffd369', '#ef473a', '#3f9fdc', '#ffffff'] });
  const a = document.createElement('a');
  a.href = makeThumbnail(1100);
  a.download = `${(stripTitle || 'sunday-funny').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
  a.click();
  toast('Hot off the press! Newspaper comic PNG saved.');
}

async function keepComic() {
  const r = await keep('comicstrip', {
    id: currentId,
    title: currentTitle || stripTitle || 'My Sunday Funny',
    thumb: makeThumbnail(360),
    data: { title: stripTitle, layoutId, panels },
  });
  if (r) { currentId = r.id; currentTitle = r.title; }
}

function loadComic(item) {
  if (!item?.data) return;
  const d = item.data;
  stripTitle = d.title ?? 'SUNDAY FUNNIES';
  layoutId = d.layoutId && LAYOUT_MAP[d.layoutId] ? d.layoutId : '3-strip';
  panels = Array.isArray(d.panels) ? d.panels : starterComic().panels;
  ensurePanelCount();
  activePanel = 0;
  selectedItemId = null;
  currentId = item.id ?? null;
  currentTitle = item.title ?? '';
  syncAll();
  store();
}

async function openSaved() {
  const item = await openMade('comicstrip');
  if (item) { loadComic(item); sfx('open'); }
}

// ---------- UI Rendering
function renderTop() {
  const count = LAYOUT_MAP[layoutId].count;
  topBar.replaceChildren(
    ...Array.from({ length: count }, (_, i) =>
      button(`Panel ${i + 1}`, () => { activePanel = i; selectedItemId = null; sfx('tap'); syncAll(); }, {
        class: 'btn soft', 'aria-pressed': String(activePanel === i),
      })
    ),
    button('🗞️ Print Press', printPress, { class: 'btn soft' }),
    h('div', { class: 'panel-pill' }, `Editing Panel ${activePanel + 1}`),
  );
}

function renderTabs() {
  const items = [['cast', 'Cast (24)'], ['bg', 'Scenes (18)'], ['words', 'Bubbles/SFX'], ['layout', 'Press']];
  tabsEl.replaceChildren(...items.map(([id, label]) =>
    button(label, () => { sideTab = id; renderTabs(); renderSide(); }, { class: 'btn', 'aria-pressed': String(sideTab === id) })
  ));
}

function renderSelectedControls() {
  const sel = getSelectedItem();
  if (!sel) return null;
  if (sel.type === 'char') {
    const ch = CHAR_MAP[sel.charId];
    return h('div', { class: 'sec' },
      h('h3', `Selected: ${ch?.name ?? 'Character'}`),
      h('div', { class: 'opt-row' },
        MOODS.map((m) => button(m.name, () => { remember(); sel.mood = m.id; sfx('pop'); renderSide(); store(); }, { class: 'btn', 'aria-pressed': String(sel.mood === m.id) }))
      ),
      h('div', { class: 'opt-row' },
        POSES.map((p) => button(p.name, () => { remember(); sel.pose = p.id; sfx('boing'); renderSide(); store(); }, { class: 'btn', 'aria-pressed': String(sel.pose === p.id) }))
      ),
      h('div', { class: 'opt-row' },
        button('↔ Flip', () => { remember(); sel.flip = -(sel.flip ?? 1); sfx('flip-card'); store(); }, { class: 'btn' }),
        button('Bigger', () => { remember(); sel.scale = clamp((sel.scale ?? 1) + .15, .6, 1.6); store(); }, { class: 'btn' }),
        button('Smaller', () => { remember(); sel.scale = clamp((sel.scale ?? 1) - .15, .6, 1.6); store(); }, { class: 'btn' }),
        button('🗑 Remove', deleteSelected, { class: 'btn' }),
      )
    );
  }
  if (sel.type === 'bubble') {
    const inp = h('input', {
      class: 'text-in', value: sel.text, maxlength: 64, 'aria-label': 'Bubble text',
      oninput: () => { sel.text = inp.value; store(); },
    });
    return h('div', { class: 'sec' },
      h('h3', 'Selected Bubble'),
      inp,
      h('div', { class: 'opt-row' },
        BUBBLE_KINDS.map((k) => button(k.name, () => { remember(); sel.kind = k.id; renderSide(); store(); }, { class: 'btn', 'aria-pressed': String(sel.kind === k.id) })),
        button('Flip Tail', () => { remember(); sel.tail = sel.tail === 'right' ? 'left' : 'right'; store(); }, { class: 'btn' }),
        button('🗑 Remove', deleteSelected, { class: 'btn' }),
      )
    );
  }
  return h('div', { class: 'sec' },
    h('h3', `Selected Stamp: ${STAMP_MAP[sel.stampId]?.text ?? ''}`),
    h('div', { class: 'opt-row' },
      button('Bigger', () => { remember(); sel.scale = clamp((sel.scale ?? 1) + .18, .6, 1.7); store(); }, { class: 'btn' }),
      button('Smaller', () => { remember(); sel.scale = clamp((sel.scale ?? 1) - .18, .6, 1.7); store(); }, { class: 'btn' }),
      button('🗑 Remove', deleteSelected, { class: 'btn' }),
    )
  );
}

function renderSide() {
  const selCard = renderSelectedControls();
  if (sideTab === 'cast') {
    wellEl.replaceChildren(
      ...(selCard ? [selCard] : []),
      h('div', { class: 'sec' },
        h('h3', `Add Characters to Panel ${activePanel + 1} (24)`),
        h('p', 'Tap a character to drop them in, then change their mood, pose, or drag them around.'),
        h('div', { class: 'cast-grid' },
          CHARACTERS.map((c) => h('button', {
            type: 'button', class: 'cast-btn', onclick: () => addChar(c.id),
          }, h('span', { class: 'dot', style: `background:${c.color}` }, c.badge), h('span', c.name)))
        )
      )
    );
  } else if (sideTab === 'bg') {
    const curBg = panels[activePanel]?.bg ?? 'park';
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', `Panel ${activePanel + 1} Halftone Backdrop (18)`),
        h('div', { class: 'bg-grid' },
          BACKDROPS.map((b) => h('button', {
            type: 'button',
            class: 'bg-btn',
            'aria-pressed': String(curBg === b.id),
            style: `background:linear-gradient(180deg,${b.sky1},${b.sky2})`,
            onclick: () => { remember(); panels[activePanel].bg = b.id; sfx('swoosh-in'); renderSide(); store(); },
          }, b.name))
        )
      )
    );
  } else if (sideTab === 'words') {
    const inp = h('input', {
      class: 'text-in', value: bubbleDraft, maxlength: 64, placeholder: 'Type dialogue here...',
      oninput: () => { bubbleDraft = inp.value; },
    });
    wellEl.replaceChildren(
      ...(selCard ? [selCard] : []),
      h('div', { class: 'sec' },
        h('h3', 'Speech, Thought & Shout Bubbles'),
        inp,
        h('div', { class: 'opt-row' },
          BUBBLE_KINDS.map((k) => button(k.name, () => { bubbleKind = k.id; renderSide(); }, { class: 'btn', 'aria-pressed': String(bubbleKind === k.id) })),
          button('+ Drop Bubble', addBubble, { class: 'btn' }),
        )
      ),
      h('div', { class: 'sec' },
        h('h3', 'Comic Sound-Effect Stamps'),
        h('div', { class: 'stamp-grid' },
          STAMPS.map((s) => h('button', {
            type: 'button', class: 'stamp-btn',
            style: `background:${s.bg};color:${s.fg}`,
            onclick: () => addStamp(s.id),
          }, s.text))
        )
      )
    );
  } else {
    const titleIn = h('input', {
      class: 'text-in', value: stripTitle, maxlength: 40, placeholder: 'Strip headline...',
      oninput: () => { stripTitle = titleIn.value; store(); },
    });
    wellEl.replaceChildren(
      h('div', { class: 'sec' },
        h('h3', 'Newspaper Masthead Title'),
        titleIn
      ),
      h('div', { class: 'sec' },
        h('h3', 'Panel Layout (3, 4, or 6 Panels)'),
        h('div', { class: 'opt-row' },
          LAYOUTS.map((l) => button(l.name, () => {
            remember(); layoutId = l.id; ensurePanelCount();
            activePanel = clamp(activePanel, 0, l.count - 1);
            selectedItemId = null;
            sfx('page'); syncAll(); store();
          }, { class: 'btn', 'aria-pressed': String(layoutId === l.id) }))
        )
      ),
      h('div', { class: 'sec' },
        h('h3', `Clear Panel ${activePanel + 1}`),
        h('div', { class: 'opt-row' },
          button('Clear This Panel', () => {
            remember(); panels[activePanel].items = []; selectedItemId = null; sfx('whoosh'); syncAll(); store();
          }, { class: 'btn' }),
          button('🎲 Random Joke Setup', () => {
            remember();
            const p = panels[activePanel];
            p.bg = pick(BACKDROPS).id;
            p.items = [
              { id: 'r1' + Date.now(), type: 'char', charId: pick(CHARACTERS).id, mood: pick(MOODS).id, pose: pick(POSES).id, x: .32, y: .72, scale: 1, flip: 1 },
              { id: 'r2' + Date.now(), type: 'char', charId: pick(CHARACTERS).id, mood: pick(MOODS).id, pose: pick(POSES).id, x: .68, y: .72, scale: 1, flip: -1 },
              { id: 'r3' + Date.now(), type: 'stamp', stampId: pick(STAMPS).id, x: .5, y: .26, scale: 1 },
            ];
            sfx('dice'); syncAll(); store();
          }, { class: 'btn' }),
        )
      )
    );
  }
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Comic', keepComic, { class: 'btn go' }),
    button('My Comics', openSaved, { class: 'btn soft' }),
    button('Undo', undo, { class: 'btn soft' }),
    button('New Strip', async () => {
      if (await sure('Start a blank comic strip?', 'Clear all panels to draw a brand new funny?', 'Blank strip')) {
        remember();
        const count = LAYOUT_MAP[layoutId].count;
        panels = Array.from({ length: count }, () => emptyPanel('paper'));
        selectedItemId = null;
        sfx('page'); syncAll(); store();
      }
    }, { class: 'btn soft' }),
  );
}

function syncAll() {
  renderTop();
  renderTabs();
  renderSide();
}

// ---------- Canvas pointer interaction
V = stage(view, drawStage);
const cv = V.canvas;
const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

cv.addEventListener('pointerdown', (e) => {
  const [x, y] = pt(e);
  const rects = panelRects(pageRect(V.w, V.h));
  const hitIdx = rects.findIndex((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
  if (hitIdx < 0) return;

  activePanel = hitIdx;
  const pr = rects[hitIdx];
  const p = panels[hitIdx];
  let hitItem = null;
  for (let i = p.items.length - 1; i >= 0; i--) {
    const it = p.items[i];
    const ix = pr.x + it.x * pr.w, iy = pr.y + it.y * pr.h;
    if (Math.hypot(x - ix, y - iy) < Math.min(pr.w, pr.h) * .24) {
      hitItem = it;
      break;
    }
  }
  selectedItemId = hitItem ? hitItem.id : null;
  if (hitItem) {
    cv.setPointerCapture(e.pointerId);
    dragging = {
      panelIdx: hitIdx, rect: pr, item: hitItem,
      ox: x - (pr.x + hitItem.x * pr.w), oy: y - (pr.y + hitItem.y * pr.h), moved: false,
    };
    sfx('tap', { vol: .6 });
  }
  syncAll();
});

cv.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const [x, y] = pt(e);
  const { rect, item, ox, oy } = dragging;
  item.x = clamp((x - ox - rect.x) / rect.w, .08, .92);
  item.y = clamp((y - oy - rect.y) / rect.h, .1, .9);
  dragging.moved = true;
});

for (const ev of ['pointerup', 'pointercancel']) {
  cv.addEventListener(ev, () => {
    if (dragging) {
      if (dragging.moved) store();
      dragging = null;
    }
  });
}

syncAll();
renderFoot();

const link = /^#open\/(\d+)/.exec(location.hash);
if (link) api(`made/${link[1]}`).then(loadComic, oops);
