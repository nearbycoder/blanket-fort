import { h, $, ready, stage, button, save, sound, modal, sayButton, keep, toast, rnd, pick, shuffle, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { CLOUDS, SHAPES, SKIES, drawShapeCloud } from './clouds.js';

await ready;

const fx = sparks();
let foundClouds = new Set(await save.get('foundClouds', []));
let foundShapes = new Set(await save.get('foundShapes', []));
let quizBest = await save.get('quizBest', 0);
let quizStreak = 0;

let mode = 'spot'; // 'spot' | 'quiz' | 'shapes'
let skyId = 'day';
let t = 0;
let W = 800, H = 600;
let flash = 0;
let pointer = null;
let activeClouds = [];
let quizTarget = null;
let shapeTarget = null;
let photoOpen = false;
let S = null;

const hash = (n) => { const s = Math.sin(n * 127.1 + 31.7) * 43758.5453; return s - Math.floor(s); };
const skyObj = () => SKIES.find((s) => s.id === skyId) ?? SKIES[1];

const view = h('div', { class: 'full' });
$('#main').append(view);

const countPill = h('div', { class: 'pill' });
const updateCount = () => {
  if (mode === 'spot') countPill.textContent = `Clouds: ${foundClouds.size}/${CLOUDS.length}`;
  else if (mode === 'shapes') countPill.textContent = `Shapes: ${foundShapes.size}/${SHAPES.length}`;
  else countPill.textContent = `Streak: ${quizStreak} (Best ${quizBest})`;
};

const promptBox = h('div', { class: 'prompt-card', hidden: true });
const photoCard = h('div', { class: 'photo-card', hidden: true });

function spawnClouds() {
  activeClouds = [];
  if (mode === 'spot') {
    const preferred = CLOUDS.filter((c) => c.skies.includes(skyId));
    const others = CLOUDS.filter((c) => !c.skies.includes(skyId));
    const pool = [...shuffle(preferred).slice(0, 5), ...shuffle(others).slice(0, 2)];
    pool.forEach((def, i) => {
      activeClouds.push({
        kind: 'real',
        def,
        x: (i / pool.length) * (W + 180) - 60,
        yFrac: rnd(def.yRange[0], def.yRange[1]),
        scale: rnd(0.82, 1.08),
        seed: i * 3.1,
        bob: rnd(0, 6.28),
      });
    });
  } else if (mode === 'shapes') {
    const pool = shuffle(SHAPES).slice(0, 4);
    shapeTarget = pick(pool);
    pool.forEach((def, i) => {
      activeClouds.push({
        kind: 'shape',
        def,
        x: W * (0.18 + i * 0.23),
        yFrac: 0.24 + (i % 2) * 0.22 + rnd(-0.04, 0.04),
        scale: rnd(0.92, 1.12),
        seed: i * 4.7,
        bob: rnd(0, 6.28),
      });
    });
    renderShapePrompt();
  } else if (mode === 'quiz') {
    nextQuiz();
  }
}

function renderShapePrompt() {
  if (mode !== 'shapes' || !shapeTarget) { promptBox.hidden = true; return; }
  promptBox.hidden = false;
  promptBox.replaceChildren(
    h('h3', `Can you spot the ${shapeTarget.name}?`),
    h('p', shapeTarget.hint),
    h('div', { class: 'row', style: 'justify-content:center' },
      button('New clouds', () => { sfx('whoosh'); spawnClouds(); }, { class: 'btn soft', style: 'min-height:40px;font-size:.9rem' }),
    ),
  );
}

function nextQuiz() {
  const def = pick(CLOUDS);
  quizTarget = def;
  // Pick a matching sky for this cloud so it looks awesome
  if (!def.skies.includes(skyId)) {
    skyId = def.skies[0];
    refreshSkyButtons();
  }
  activeClouds = [{
    kind: 'real',
    def,
    x: W * 0.5,
    yFrac: 0.44,
    scale: clamp(Math.min(W, H) / 480, 0.82, 1.2),
    seed: 1.3,
    bob: 0,
    centered: true,
  }];
  const choices = shuffle([def, ...shuffle(CLOUDS.filter((c) => c.id !== def.id)).slice(0, 3)]);
  promptBox.hidden = false;
  promptBox.replaceChildren(
    h('h3', 'Which cloud is this?'),
    h('p', def.clue),
    h('div', { class: 'quiz-opts' },
      choices.map((ch) => button(ch.name, () => {
        if (ch.id === def.id) {
          quizStreak++;
          if (quizStreak > quizBest) { quizBest = quizStreak; save.set('quizBest', quizBest); }
          if (!foundClouds.has(def.id)) { foundClouds.add(def.id); save.set('foundClouds', [...foundClouds]); }
          sound.good();
          fx.burst(W * 0.5, H * 0.44, { n: 22 });
          toast(`Yes! ${def.name} — ${def.weather}.`);
          updateCount();
          setTimeout(() => { if (mode === 'quiz') nextQuiz(); }, 950);
        } else {
          quizStreak = 0;
          updateCount();
          sound.bad();
          toast(`Not quite! Look closely at the clue and shape.`);
        }
      }, { class: 'btn soft' })),
    ),
  );
  updateCount();
}

function setMode(next) {
  mode = next;
  photoCard.hidden = true;
  photoOpen = false;
  promptBox.hidden = next === 'spot';
  for (const [id, btn] of Object.entries(modeBtns)) btn.setAttribute('aria-pressed', String(id === mode));
  sfx('tap');
  spawnClouds();
  updateCount();
}

function setSky(id) {
  skyId = id;
  refreshSkyButtons();
  sfx('whoosh');
  if (mode === 'spot') spawnClouds();
}

function renderCloudThumb(kind, def, sky) {
  const cv = h('canvas', { width: 320, height: 240 });
  const c = cv.getContext('2d');
  const sk = SKIES.find((s) => s.id === sky) ?? SKIES[1];
  const g = c.createLinearGradient(0, 0, 0, 240);
  g.addColorStop(0, sk.top);
  g.addColorStop(0.65, sk.mid);
  g.addColorStop(1, sk.bot);
  c.fillStyle = g;
  c.fillRect(0, 0, 320, 240);
  c.save();
  c.translate(160, 122);
  if (kind === 'real') {
    const sc = Math.min(260 / def.w, 175 / def.h, 1.35);
    c.scale(sc, sc);
    def.draw(c, def.w, def.h, 1.2, sk.id);
  } else {
    c.scale(1.8, 1.8);
    drawShapeCloud(c, def, sk.id);
  }
  c.restore();
  return cv;
}

function snapCloud(cloudObj) {
  sfx('camera');
  flash = calm ? 0.25 : 0.78;
  const cv = renderCloudThumb(cloudObj.kind, cloudObj.def, skyId);
  const imgUrl = cv.toDataURL('image/webp', 0.84);

  if (cloudObj.kind === 'real') {
    const def = cloudObj.def;
    const isNew = !foundClouds.has(def.id);
    if (isNew) {
      foundClouds.add(def.id);
      save.set('foundClouds', [...foundClouds]);
      sound.win();
    } else {
      sound.good();
    }
    fx.burst(cloudObj.x, cloudObj.yFrac * H, { n: isNew ? 28 : 14 });
    updateCount();

    photoOpen = true;
    photoCard.hidden = false;
    photoCard.replaceChildren(
      h('img', { src: imgUrl, alt: def.name }),
      h('h3', isNew ? `New cloud! ${def.name}` : def.name),
      h('div', { class: 'meta' },
        h('span', { class: 'tag' }, def.latin),
        h('span', { class: 'tag' }, def.altitude),
        h('span', { class: 'tag' }, def.weather),
      ),
      h('p', def.fact),
      h('div', { class: 'row', style: 'justify-content:center' },
        sayButton(() => `${def.name}. ${def.altitude}. ${def.weather}. ${def.fact}`),
        button('Keep photo', async () => {
          await keep('cloudsnap', {
            title: `${def.name} Cloud`,
            thumb: imgUrl,
            data: { kind: 'real', id: def.id, name: def.name, sky: skyId },
          });
        }),
        button('Keep watching', () => { photoCard.hidden = true; photoOpen = false; sfx('tap'); }, { class: 'btn soft' }),
      ),
    );
  } else {
    const def = cloudObj.def;
    const matched = shapeTarget && def.id === shapeTarget.id;
    const isNew = !foundShapes.has(def.id);
    if (isNew) {
      foundShapes.add(def.id);
      save.set('foundShapes', [...foundShapes]);
    }
    if (matched) { sound.win(); fx.burst(cloudObj.x, cloudObj.yFrac * H, { n: 26 }); }
    else sound.good();
    updateCount();

    photoOpen = true;
    photoCard.hidden = false;
    photoCard.replaceChildren(
      h('img', { src: imgUrl, alt: def.name }),
      h('h3', matched ? `You spotted the ${def.name}!` : `A ${def.name} cloud!`),
      h('p', matched ? 'What sharp sky-watching eyes! Clouds change shape every few seconds as warm air curls inside them.' : `That one looks like a ${def.name}! Keep looking for the ${shapeTarget?.name ?? 'next shape'} too.`),
      h('div', { class: 'row', style: 'justify-content:center' },
        button('Keep photo', async () => {
          await keep('cloudsnap', {
            title: `${def.name} in the Sky`,
            thumb: imgUrl,
            data: { kind: 'shape', id: def.id, name: def.name, sky: skyId },
          });
        }),
        button(matched ? 'Next shape' : 'Keep looking', () => {
          photoCard.hidden = true;
          photoOpen = false;
          sfx('tap');
          if (matched) spawnClouds();
        }, { class: 'btn soft' }),
      ),
    );
  }
}

function openAtlas() {
  sfx('page');
  const realCards = CLOUDS.map((def) => {
    const seen = foundClouds.has(def.id);
    const cv = renderCloudThumb('real', def, def.skies[0]);
    if (!seen) cv.style.filter = 'brightness(.4) contrast(.8)';
    return h('button', {
      type: 'button',
      class: `atlas-item ${seen ? 'seen' : ''}`,
      onclick: () => {
        sfx('pop');
        modal(def.name,
          h('img', { src: cv.toDataURL('image/webp', 0.85), alt: def.name, style: 'width:100%;border-radius:12px;margin-bottom:10px' }),
          h('p', h('strong', `${def.latin} · ${def.altitude}`)),
          h('p', h('strong', 'Weather sign: '), def.weather),
          h('p', def.fact),
          h('div', { class: 'row' },
            sayButton(() => `${def.name}. ${def.fact}`),
            button('Summon in sky', () => {
              skyId = def.skies[0];
              refreshSkyButtons();
              mode = 'spot';
              for (const [id, btn] of Object.entries(modeBtns)) btn.setAttribute('aria-pressed', String(id === 'spot'));
              promptBox.hidden = true;
              activeClouds.push({ kind: 'real', def, x: W * 0.5, yFrac: (def.yRange[0] + def.yRange[1]) / 2, scale: 1, seed: 2, bob: 0 });
              toast(`${def.name} drifted into view!`);
              document.querySelector('dialog[open]')?.close();
            }),
          ),
        );
      },
    }, cv, h('span', seen ? def.name : '???'), h('small', seen ? def.altitude : 'Tap to preview'));
  });

  const shapeCards = SHAPES.map((def) => {
    const seen = foundShapes.has(def.id);
    const cv = renderCloudThumb('shape', def, 'day');
    if (!seen) cv.style.filter = 'brightness(.45)';
    return h('div', { class: `atlas-item ${seen ? 'seen' : ''}` }, cv, h('span', seen ? def.name : 'Unspotted shape'));
  });

  modal(`Cloud Atlas (${foundClouds.size}/${CLOUDS.length})`,
    h('p', 'Tap any cloud in the window to snap its picture and add it to your atlas!'),
    h('h3', 'Real Clouds'),
    h('div', { class: 'atlas-grid' }, realCards),
    h('h3', { style: 'margin-top:18px' }, `Cloud Shapes (${foundShapes.size}/${SHAPES.length})`),
    h('div', { class: 'atlas-grid' }, shapeCards),
  );
}

// Build HUD
const modeBtns = {
  spot: button('Spot the Sky', () => setMode('spot'), { class: 'btn soft', 'aria-pressed': 'true' }),
  quiz: button('Cloud Quiz', () => setMode('quiz'), { class: 'btn soft', 'aria-pressed': 'false' }),
  shapes: button('Shape Finder', () => setMode('shapes'), { class: 'btn soft', 'aria-pressed': 'false' }),
};

const skyButtons = SKIES.map((sk) => h('button', {
  type: 'button',
  'aria-pressed': String(sk.id === skyId),
  onclick: () => setSky(sk.id),
}, sk.label));
const refreshSkyButtons = () => skyButtons.forEach((b, i) => b.setAttribute('aria-pressed', String(SKIES[i].id === skyId)));

const hud = h('div', { class: 'hud' },
  h('div', { class: 'group' }, modeBtns.spot, modeBtns.quiz, modeBtns.shapes),
  h('div', { class: 'group' }, countPill, button('Atlas', openAtlas, { class: 'btn' })),
);
const bottomBar = h('div', { class: 'modebar' }, h('div', { class: 'skybar' }, skyButtons));
view.append(hud, promptBox, photoCard, bottomBar);

function cloudAt(x, y) {
  for (let i = activeClouds.length - 1; i >= 0; i--) {
    const o = activeClouds[i];
    const cy = o.yFrac * H;
    const hw = (o.kind === 'real' ? o.def.w : 120) * o.scale * 0.56;
    const hh = (o.kind === 'real' ? o.def.h : 90) * o.scale * 0.62;
    if (Math.abs(x - o.x) <= Math.max(46, hw) && Math.abs(y - cy) <= Math.max(40, hh)) return o;
  }
  return null;
}

function drawWindowFrame(c, w, hh) {
  const border = clamp(Math.min(w, hh) * 0.032, 10, 24);
  const sillH = clamp(hh * 0.06, 28, 44);
  // Subtle curtains at edges
  c.save();
  const cw = clamp(w * 0.075, 16, 68);
  c.fillStyle = '#f4e6d2';
  c.beginPath();
  c.moveTo(0, 0); c.lineTo(cw, 0);
  c.quadraticCurveTo(cw * 0.72, hh * 0.45, cw * 0.35, hh - sillH);
  c.lineTo(0, hh - sillH); c.closePath(); c.fill();
  c.beginPath();
  c.moveTo(w, 0); c.lineTo(w - cw, 0);
  c.quadraticCurveTo(w - cw * 0.72, hh * 0.45, w - cw * 0.35, hh - sillH);
  c.lineTo(w, hh - sillH); c.closePath(); c.fill();
  // Curtain stitch line
  c.strokeStyle = '#d4b494';
  c.lineWidth = 2;
  c.setLineDash([6, 6]);
  c.beginPath();
  c.moveTo(cw * 0.78, 0); c.quadraticCurveTo(cw * 0.55, hh * 0.45, cw * 0.25, hh - sillH);
  c.moveTo(w - cw * 0.78, 0); c.quadraticCurveTo(w - cw * 0.55, hh * 0.45, w - cw * 0.25, hh - sillH);
  c.stroke();
  c.setLineDash([]);

  // Wooden window frame
  c.fillStyle = '#8b5732';
  c.fillRect(0, 0, w, border);
  c.fillRect(0, 0, border, hh);
  c.fillRect(w - border, 0, border, hh);
  // Faint glass mullion bars
  c.strokeStyle = '#8b573238';
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(w * 0.5, border); c.lineTo(w * 0.5, hh - sillH);
  c.moveTo(border, (hh - sillH) * 0.52); c.lineTo(w - border, (hh - sillH) * 0.52);
  c.stroke();
  // Window sill
  c.fillStyle = '#a46b3f';
  c.fillRect(0, hh - sillH, w, sillH);
  c.fillStyle = '#c28756';
  c.fillRect(0, hh - sillH, w, 7);

  // Cute potted plant on left sill (if wide enough)
  if (w > 420) {
    const px = border + 46, py = hh - sillH + 4;
    c.fillStyle = '#cc6a42';
    c.beginPath();
    c.moveTo(px - 15, py - 24); c.lineTo(px + 15, py - 24);
    c.lineTo(px + 11, py); c.lineTo(px - 11, py); c.closePath(); c.fill();
    c.fillStyle = '#3f8c54';
    for (const [dx, dy, ang] of [[-10, -34, -0.6], [0, -40, 0], [10, -34, 0.6]]) {
      c.save(); c.translate(px + dx, py + dy); c.rotate(ang);
      c.beginPath(); c.ellipse(0, 0, 6, 13, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }
  }
  c.restore();
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.25 : dt;
  const sk = skyObj();

  // Sky gradient
  const g = c.createLinearGradient(0, 0, 0, hh);
  g.addColorStop(0, sk.top);
  g.addColorStop(0.55, sk.mid);
  g.addColorStop(1, sk.bot);
  c.fillStyle = g;
  c.fillRect(0, 0, w, hh);

  // Stars in twilight
  if (sk.moon) {
    for (let i = 0; i < 65; i++) {
      c.globalAlpha = 0.45 + 0.55 * Math.sin(t * 1.5 + i);
      c.fillStyle = '#fff9d8';
      c.beginPath();
      c.arc(hash(i) * w, hash(i + 50) * hh * 0.68, 1 + hash(i + 9) * 1.6, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
  }

  // Sun or Moon
  if (sk.sun) {
    const [sx, sy, col, rad] = sk.sun;
    const x = sx * w, y = sy * hh;
    c.fillStyle = col + '33';
    c.beginPath(); c.arc(x, y, rad * 1.9, 0, Math.PI * 2); c.fill();
    c.fillStyle = col;
    c.beginPath(); c.arc(x, y, rad, 0, Math.PI * 2); c.fill();
    if (sk.moon) {
      c.fillStyle = sk.top;
      c.beginPath(); c.arc(x + rad * 0.38, y - rad * 0.14, rad * 0.82, 0, Math.PI * 2); c.fill();
    }
  }

  // Distant hills at bottom of window
  const hillBase = hh * 0.8;
  sk.hills.forEach((col, i) => {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(0, hh);
    for (let x = 0; x <= w + 24; x += 24) {
      const y = hillBase + i * 28 - Math.sin(x * 0.005 + i * 2.4) * 28 - Math.cos(x * 0.011 + i) * 12;
      c.lineTo(x, y);
    }
    c.lineTo(w, hh);
    c.closePath();
    c.fill();
  });

  // Update & draw clouds
  for (const o of activeClouds) {
    if (!o.centered) {
      const spd = (o.kind === 'real' ? o.def.speed : 14) * (calm ? 0.25 : 1);
      o.x += spd * dt;
      if (o.x > w + 160) {
        o.x = -150;
        if (o.kind === 'real') o.yFrac = rnd(o.def.yRange[0], o.def.yRange[1]);
      }
    } else {
      o.x = w * 0.5;
    }
    const cy = o.yFrac * hh + Math.sin(t * 0.9 + o.bob) * (calm ? 1.5 : 5);
    c.save();
    c.translate(o.x, cy);
    c.scale(o.scale, o.scale);
    if (o.kind === 'real') o.def.draw(c, o.def.w, o.def.h, t + o.seed, skyId);
    else drawShapeCloud(c, o.def, skyId);
    c.restore();

    // Subtle label badge for already-spotted clouds in spot mode
    if (mode === 'spot' && o.kind === 'real' && foundClouds.has(o.def.id)) {
      c.save();
      c.font = '700 13px Andika, sans-serif';
      c.textAlign = 'center';
      c.fillStyle = '#1d2b4acc';
      const label = o.def.name;
      const tw = c.measureText(label).width + 14;
      c.beginPath();
      c.roundRect(o.x - tw / 2, cy + (o.def.h * o.scale) * 0.45, tw, 22, 11);
      c.fill();
      c.fillStyle = '#fff';
      c.fillText(label, o.x, cy + (o.def.h * o.scale) * 0.45 + 15);
      c.restore();
    }
  }

  // Soft rain in stormy sky
  if (skyId === 'storm' && !calm) {
    c.strokeStyle = '#d4e8ff44';
    c.lineWidth = 1.5;
    for (let i = 0; i < 42; i++) {
      const rx = (hash(i + 5) * w + t * 50) % w;
      const ry = (hash(i + 99) * hh + t * 280) % hh;
      c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 4, ry + 14); c.stroke();
    }
  }

  drawWindowFrame(c, w, hh);
  fx.draw(c, dt);

  // Camera viewfinder reticle
  if (pointer && !photoOpen && mode !== 'quiz') {
    const hit = cloudAt(pointer[0], pointer[1]);
    const [X, Y] = hit ? [hit.x, hit.yFrac * hh] : pointer;
    const R = hit ? 54 : 38;
    c.save();
    c.strokeStyle = hit ? '#ffe27a' : '#ffffffaa';
    c.lineWidth = 3.5;
    c.lineCap = 'round';
    c.beginPath();
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      c.moveTo(X + a * R, Y + b * R * 0.72 - b * 14);
      c.lineTo(X + a * R, Y + b * R * 0.72);
      c.lineTo(X + a * R - a * 14, Y + b * R * 0.72);
    }
    c.stroke();
    c.restore();
  }

  if (flash > 0) {
    c.fillStyle = `rgba(255,255,255,${flash})`;
    c.fillRect(0, 0, w, hh);
    flash -= dt * 3.8;
  }
}

S = stage(view, draw, { resize: () => { if (!activeClouds.length) spawnClouds(); } });
spawnClouds();
updateCount();

S.canvas.addEventListener('pointermove', (e) => {
  const r = S.canvas.getBoundingClientRect();
  pointer = [e.clientX - r.left, e.clientY - r.top];
});
S.canvas.addEventListener('pointerleave', () => { pointer = null; });
S.canvas.addEventListener('pointerdown', (e) => {
  if (photoOpen || mode === 'quiz') return;
  const r = S.canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  const hit = cloudAt(x, y);
  if (hit) {
    snapCloud(hit);
  } else {
    sfx('camera');
    flash = calm ? 0.15 : 0.4;
    toast('Just a lovely patch of open sky! Tap a cloud to snap it.');
  }
});
