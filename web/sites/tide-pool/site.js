import { h, $, ready, stage, button, save, sound, modal, sayButton, keep, api, toast, rnd, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { COVERS, CREATURES, drawCreature } from './creatures.js';

await ready;

const fx = sparks();
let found = new Set(await save.get('found', []));
let tideLevel = 0.25; // 0 = Low Tide, 0.5 = Mid Tide, 1 = High Tide
let targetTide = 0.25;
let cardOpen = false;
let W = 900, H = 600, t = 0, flash = 0;
let ripples = [];
let lifted = new Map(COVERS.map((c) => [c.id, { open: false, anim: 0 }]));
let actors = CREATURES.map((cr) => ({
  cr,
  xFrac: cr.x,
  yFrac: cr.y,
  dir: Math.random() < 0.5 ? 1 : -1,
  phase: rnd(0, 6.28),
  react: 0,
}));

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const countPill = h('div', { class: 'pill' });
const tidePill = h('div', { class: 'pill' });
const card = h('div', { class: 'tide-card', hidden: true });

function tideName(v) {
  return v < 0.36 ? 'Low Tide' : v < 0.7 ? 'Mid Tide' : 'High Tide';
}

function updatePills() {
  countPill.textContent = `Checklist: ${found.size}/${CREATURES.length}`;
  tidePill.textContent = `${tideName(targetTide)} (${Math.round(targetTide * 100)}%)`;
}

function isCreatureAvailable(cr) {
  if (cr.tide === 'high') return tideLevel >= 0.52;
  if (cr.cover) return lifted.get(cr.cover)?.open || tideLevel > 0.72;
  return true;
}

function renderPortrait(cr) {
  const cv = h('canvas', { width: 320, height: 220 });
  const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, 220);
  g.addColorStop(0, '#126478');
  g.addColorStop(1, '#229fa8');
  c.fillStyle = g;
  c.fillRect(0, 0, 320, 220);
  // Pebbles
  c.fillStyle = '#476870aa';
  for (let i = 0; i < 8; i++) {
    c.beginPath(); c.ellipse(25 + i * 42, 198 + (i % 2) * 8, 28, 16, 0, 0, Math.PI * 2); c.fill();
  }
  c.save();
  c.translate(160, 112);
  c.scale(2.5, 2.5);
  drawCreature(c, cr, 1.2, { dir: 1, react: 0, water: 0.8 });
  c.restore();
  return cv;
}

function showCard(cr, isNew = false) {
  const cv = renderPortrait(cr);
  const thumb = cv.toDataURL('image/webp', 0.85);
  const bandLabel = cr.tide === 'low' ? 'Low Tide / Under Cover' : cr.tide === 'mid' ? 'Mid-Tide Rock Pool' : 'High Tide Swimmer';
  cardOpen = true;
  card.hidden = false;
  card.replaceChildren(
    h('img', { src: thumb, alt: cr.name }),
    h('h3', isNew ? `Found! ${cr.name}` : cr.name),
    h('div', { class: 'badges' },
      h('span', { class: 'badge' }, bandLabel),
      cr.cover && h('span', { class: 'badge' }, 'Hides under rocks/kelp'),
    ),
    h('p', cr.fact),
    h('div', { class: 'care-box' }, h('strong', 'Tide Pool Care: '), cr.care),
    h('div', { class: 'row', style: 'justify-content:center' },
      sayButton(() => `${cr.name}. ${cr.fact} Tide pool care: ${cr.care}`),
      button('Keep Snap', async () => {
        await keep('tidephoto', {
          title: cr.name,
          thumb,
          data: { id: cr.id, name: cr.name, tide: cr.tide },
        });
      }),
      button('Back to Pool', () => { card.hidden = true; cardOpen = false; sfx('tap'); }, { class: 'btn soft' }),
    ),
  );
}

function openChecklist() {
  sfx('page');
  let filter = 'all';
  const grid = h('div', { class: 'book-grid' });
  const tabs = [['all', `All (${CREATURES.length})`], ['low', 'Low Tide'], ['mid', 'Mid Tide'], ['high', 'High Tide']];
  const tabEls = tabs.map(([id, label]) => h('button', {
    type: 'button',
    'aria-pressed': String(id === filter),
    onclick: () => {
      filter = id;
      tabEls.forEach((b, i) => b.setAttribute('aria-pressed', String(tabs[i][0] === filter)));
      sfx('tap');
      drawGrid();
    },
  }, label));

  const drawGrid = () => {
    const list = filter === 'all' ? CREATURES : CREATURES.filter((c) => c.tide === filter);
    grid.replaceChildren(...list.map((cr) => {
      const seen = found.has(cr.id);
      const cv = renderPortrait(cr);
      if (!seen) cv.style.filter = 'brightness(0.18) contrast(1.1)';
      const hint = cr.cover ? 'Lift rocks/kelp at low tide' : cr.tide === 'high' ? 'Raise tide to High!' : 'Tap in the tide pool';
      return h('button', {
        type: 'button',
        class: `snap-tile ${seen ? 'seen' : ''}`,
        onclick: () => {
          if (!seen) {
            sfx('tap');
            toast(`Hint: ${hint}`);
            return;
          }
          sfx('page');
          modal(cr.name,
            h('img', { src: cv.toDataURL('image/webp', 0.85), alt: cr.name, style: 'width:100%;border-radius:14px;margin-bottom:10px' }),
            h('p', cr.fact),
            h('div', { class: 'care-box' }, h('strong', 'Tide Pool Care: '), cr.care),
            h('div', { class: 'row' }, sayButton(() => `${cr.name}. ${cr.fact}`)),
          );
        },
      }, cv, h('span', seen ? cr.name : '???'), h('small', cr.tide.toUpperCase()));
    }));
  };
  drawGrid();
  modal(`Intertidal Field Checklist (${found.size}/${CREATURES.length})`,
    h('p', 'Slide between Low, Mid, and High tide and gently lift boulders & kelp mats to discover all 20 rocky-shore creatures!'),
    h('div', { class: 'book-tabs' }, tabEls),
    grid,
  );
}

const tideInput = h('input', {
  type: 'range', min: '0', max: '100', value: '25', 'aria-label': 'Tide level',
  oninput: () => {
    targetTide = Number(tideInput.value) / 100;
    syncPresets();
    updatePills();
  },
});

const presets = [['Low', 0.15], ['Mid', 0.50], ['High', 0.90]];
const presetBtns = presets.map(([label, val]) => h('button', {
  type: 'button',
  class: 'preset-btn',
  'aria-pressed': String(label === 'Low'),
  onclick: () => {
    targetTide = val;
    tideInput.value = String(Math.round(val * 100));
    sfx('waves', { vol: 0.6 });
    syncPresets();
    updatePills();
    if (val >= 0.8) toast('High Tide! Swimming fish, pipefish, shrimp, and moon jellies glide in.');
    else if (val <= 0.25) toast('Low Tide! Gently tap rocks and kelp mats to peek underneath.');
  },
}, label));

function syncPresets() {
  presetBtns[0].setAttribute('aria-pressed', String(targetTide < 0.36));
  presetBtns[1].setAttribute('aria-pressed', String(targetTide >= 0.36 && targetTide < 0.7));
  presetBtns[2].setAttribute('aria-pressed', String(targetTide >= 0.7));
}

const hud = h('div', { class: 'tide-hud' },
  h('div', { class: 'hud-group' }, countPill, tidePill),
  h('div', { class: 'hud-group' },
    button('Put Rocks Back', () => {
      for (const st of lifted.values()) st.open = false;
      sfx('splash', { vol: 0.5 });
      toast('All rocks and kelp gently set back in place!');
    }, { class: 'btn soft' }),
    button('Field Checklist', openChecklist, { class: 'btn' }),
  ),
);

const dock = h('div', { class: 'tide-dock' },
  h('div', { class: 'slider-wrap' },
    h('span', { class: 'tide-label' }, 'Tide Level'),
    tideInput,
  ),
  h('div', { class: 'preset-btns' }, presetBtns),
);

view.append(hud, card, dock);

if (location.hash.startsWith('#open/')) {
  const id = location.hash.slice(6);
  api(`made/${id}`).then((m) => {
    const cr = CREATURES.find((c) => c.id === m?.data?.id);
    if (cr) showCard(cr, false);
  }).catch(() => {});
}

// ---------- SCENE DRAWING
function drawPool(c, w, hh) {
  // Coastal granite shore background
  const bg = c.createLinearGradient(0, 0, 0, hh);
  bg.addColorStop(0, '#4f5d66');
  bg.addColorStop(0.28, '#5f6c72');
  bg.addColorStop(1, '#3b4952');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, hh);

  // Upper ocean surf line that rises/falls with tideLevel!
  const surfY = hh * (0.24 - tideLevel * 0.14);
  const og = c.createLinearGradient(0, 0, 0, surfY + 34);
  og.addColorStop(0, '#0c5c7a');
  og.addColorStop(1, '#26a8b8');
  c.fillStyle = og;
  c.beginPath();
  c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, surfY);
  for (let x = w; x >= 0; x -= 28) {
    c.lineTo(x, surfY + Math.sin(x * 0.025 + t * 2.4) * (6 + tideLevel * 7));
  }
  c.closePath(); c.fill();

  // Frothy white wave foam
  c.strokeStyle = '#e8fcffcc'; c.lineWidth = 4;
  c.beginPath();
  for (let x = 0; x <= w; x += 24) {
    const fy = surfY + Math.sin(x * 0.025 + t * 2.4) * (6 + tideLevel * 7);
    if (x === 0) c.moveTo(x, fy); else c.lineTo(x, fy);
  }
  c.stroke();

  // Main sculpted rocky tide-pool basin
  const poolRx = w * (0.43 + tideLevel * 0.06);
  const poolRy = hh * (0.31 + tideLevel * 0.06);
  const poolCx = w * 0.5, poolCy = hh * 0.57;

  // Wet rock rim
  c.fillStyle = '#33424a';
  c.beginPath(); c.ellipse(poolCx, poolCy, poolRx + 24, poolRy + 20, 0, 0, Math.PI * 2); c.fill();

  // Tide pool water basin
  const pg = c.createRadialGradient(poolCx, poolCy - 20, 20, poolCx, poolCy, Math.max(poolRx, poolRy));
  pg.addColorStop(0, tideLevel > 0.6 ? '#2dc4cc' : '#25a3ad');
  pg.addColorStop(0.7, '#157688');
  pg.addColorStop(1, '#0d4e5e');
  c.fillStyle = pg;
  c.beginPath(); c.ellipse(poolCx, poolCy, poolRx, poolRy, 0, 0, Math.PI * 2); c.fill();

  // Decorative smooth underwater pebbles
  for (let i = 0; i < 18; i++) {
    const px = poolCx + Math.cos(i * 1.9) * poolRx * 0.76;
    const py = poolCy + Math.sin(i * 2.3) * poolRy * 0.72;
    c.fillStyle = i % 3 === 0 ? '#5b727a66' : i % 3 === 1 ? '#7d6e6055' : '#3a576366';
    c.beginPath(); c.ellipse(px, py, 16 + (i % 4) * 5, 10 + (i % 3) * 4, i * 0.4, 0, Math.PI * 2); c.fill();
  }

  // Animated water caustic rings
  c.strokeStyle = `rgba(180, 250, 255, ${0.14 + tideLevel * 0.16})`;
  c.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const cx = poolCx + Math.sin(t * 0.6 + i * 1.4) * poolRx * 0.48;
    const cy = poolCy + Math.cos(t * 0.5 + i * 1.7) * poolRy * 0.45;
    c.beginPath(); c.ellipse(cx, cy, 40 + i * 10, 18 + i * 4, 0, 0, Math.PI * 2); c.stroke();
  }
}

function drawCover(c, cov, anim) {
  const cx = cov.x * W;
  const cy = cov.y * H;
  c.save();
  // Gently tilts up & shifts aside when lifted!
  c.translate(cx - anim * 34, cy - anim * 36);
  c.rotate(-anim * 0.42);
  if (cov.kind === 'rock') {
    c.fillStyle = 'rgba(8, 22, 30, 0.35)';
    c.beginPath(); c.ellipse(6, 10, cov.rx, cov.ry * 0.85, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = cov.col;
    c.beginPath(); c.ellipse(0, 0, cov.rx, cov.ry, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff22';
    c.beginPath(); c.ellipse(-cov.rx * 0.25, -cov.ry * 0.32, cov.rx * 0.45, cov.ry * 0.3, -0.2, 0, Math.PI * 2); c.fill();
  } else {
    // Glistening layered kelp fronds
    for (let i = -2; i <= 2; i++) {
      c.save();
      c.rotate(i * 0.22 + Math.sin(t * 2 + i) * 0.06);
      c.fillStyle = i % 2 === 0 ? cov.col : '#639e44';
      c.beginPath(); c.ellipse(i * 6, 0, cov.rx * 0.72, cov.ry * 0.48, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }
  }
  if (anim < 0.2) {
    c.fillStyle = '#e8fcffbb';
    c.font = '700 11px Andika, sans-serif';
    c.textAlign = 'center';
    c.fillText('Tap to lift', 0, 4);
  }
  c.restore();
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.35 : dt;
  tideLevel += (targetTide - tideLevel) * Math.min(1, dt * 2.4);

  // Animate liftable covers
  for (const st of lifted.values()) {
    const goal = st.open ? 1 : 0;
    st.anim += (goal - st.anim) * Math.min(1, dt * 6);
  }

  drawPool(c, w, hh);

  // Move & draw creatures underneath covers first, then open-water creatures
  for (const a of actors) {
    if (a.react > 0) a.react = Math.max(0, a.react - dt * 0.9);
    const avail = isCreatureAvailable(a.cr);
    if (!avail) continue;

    if (a.cr.speed > 0) {
      const boost = 1 + a.react * 2.4;
      a.xFrac += (a.dir * a.cr.speed * boost * (calm ? 0.35 : 1) * dt) / Math.max(460, w);
      const minX = a.cr.cover ? a.cr.x - 0.06 : 0.14;
      const maxX = a.cr.cover ? a.cr.x + 0.06 : 0.86;
      if (a.xFrac < minX) { a.xFrac = minX; a.dir = 1; }
      if (a.xFrac > maxX) { a.xFrac = maxX; a.dir = -1; }
    }

    const ax = a.xFrac * w;
    const ay = a.yFrac * hh + (a.cr.speed > 0 ? Math.sin(t * 2.4 + a.phase) * 5 : 0);
    c.save();
    c.translate(ax, ay);
    drawCreature(c, a.cr, t + a.phase, { dir: a.dir, react: a.react, water: tideLevel });
    if (found.has(a.cr.id)) {
      c.fillStyle = '#ffe56b';
      c.beginPath(); c.arc(0, -24, 3.6, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  // Draw liftable boulders & kelp mats over their hiding spots
  for (const cov of COVERS) {
    drawCover(c, cov, lifted.get(cov.id).anim);
  }

  // High-tide translucent shimmering water wash over the pool!
  if (tideLevel > 0.45) {
    c.fillStyle = `rgba(48, 212, 224, ${(tideLevel - 0.45) * 0.24})`;
    c.fillRect(0, 0, w, hh);
  }

  // Water touch ripples
  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += dt * 75;
    rp.a -= dt * 1.2;
    if (rp.a <= 0) { ripples.splice(i, 1); continue; }
    c.strokeStyle = `rgba(210, 252, 255, ${rp.a})`;
    c.lineWidth = 2.2;
    c.beginPath(); c.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); c.stroke();
  }

  fx.draw(c, dt);
  if (flash > 0) {
    c.fillStyle = `rgba(255,255,255,${flash})`;
    c.fillRect(0, 0, w, hh);
    flash -= dt * 3.5;
  }
}

const S = stage(view, draw);
updatePills();
toast('Tap rocks & kelp to peek underneath, tap creatures to see them react, and slide the Tide Level!');

S.canvas.addEventListener('pointerdown', (e) => {
  if (cardOpen) return;
  const r = S.canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  ripples.push({ x, y, r: 8, a: 0.85 });

  // 1. Check if tapping an available creature (prioritize uncovered creatures!)
  let hitActor = null, bestD = 34;
  for (const a of actors) {
    if (!isCreatureAvailable(a.cr)) continue;
    const ax = a.xFrac * W;
    const ay = a.yFrac * H + (a.cr.speed > 0 ? Math.sin(t * 2.4 + a.phase) * 5 : 0);
    const d = Math.hypot(x - ax, y - ay);
    if (d < bestD) { hitActor = a; bestD = d; }
  }
  if (hitActor) {
    hitActor.react = 1;
    sfx(hitActor.cr.call, { vol: 0.7 });
    const isNew = !found.has(hitActor.cr.id);
    if (isNew) {
      found.add(hitActor.cr.id);
      save.set('found', [...found]);
      sound.win();
      flash = calm ? 0.16 : 0.45;
    } else {
      sound.good();
    }
    const reactionWord = hitActor.cr.react === 'tuck' ? 'Tuck!'
      : hitActor.cr.react === 'duck' ? 'Duck into shell!'
      : hitActor.cr.react === 'ink' ? 'Ink puff!'
      : hitActor.cr.react === 'dart' ? 'Zip!'
      : hitActor.cr.react === 'scuttle' ? 'Scuttle!'
      : 'Grip!';
    fx.words(x, y - 16, reactionWord, '#fff4a3', 14);
    fx.burst(x, y, { n: isNew ? 22 : 10, colours: ['#7ef5eb', '#ffd66b', '#ff98b8'] });
    updatePills();
    // Slight pause so kid sees the touch reaction before card opens
    setTimeout(() => { if (!cardOpen) showCard(hitActor.cr, isNew); }, 420);
    return;
  }

  // 2. Otherwise check if tapping a liftable rock or kelp mat
  for (const cov of COVERS) {
    const st = lifted.get(cov.id);
    const cx = cov.x * W - st.anim * 34;
    const cy = cov.y * H - st.anim * 36;
    if (Math.hypot((x - cx) / cov.rx, (y - cy) / cov.ry) <= 1.05) {
      st.open = !st.open;
      sfx(cov.kind === 'kelp' ? 'squish' : 'splash', { vol: 0.55 });
      if (st.open) {
        const hiddenHere = CREATURES.find((c) => c.cover === cov.id);
        toast(hiddenHere ? `Gently lifted ${cov.label} — look who is hiding underneath!` : `Peeked under ${cov.label}.`);
      } else {
        toast(`Set ${cov.label} back gently.`);
      }
      return;
    }
  }

  sfx('bubble', { vol: 0.45 });
});
