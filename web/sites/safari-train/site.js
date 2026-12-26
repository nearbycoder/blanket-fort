import { h, $, ready, stage, button, save, sound, modal, sayButton, keep, api, toast, rnd, calm, clamp, keys } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { ZONES, ANIMALS, drawAnimal } from './animals.js';

await ready;

const fx = sparks();
let spotted = new Set(await save.get('spotted', []));
let trainPos = await save.get('pos', 0.12); // 0..6 continuous looping track
let lever = 0.25; // 0..1 forward speed
let speed = 0.14;
let binoOn = false;
let cardOpen = false;
let W = 900, H = 600, t = 0, flash = 0, wheelAngle = 0;
let pointer = [450, 270];
let steam = [];
let animalReact = 0;
let currentZoneIdx = 0;

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const zonePill = h('div', { class: 'pill' });
const countPill = h('div', { class: 'pill' });
const card = h('div', { class: 'post-card', hidden: true });

function updateHud() {
  const zIdx = Math.floor(((trainPos % ZONES.length) + ZONES.length) % ZONES.length);
  currentZoneIdx = zIdx;
  const z = ZONES[zIdx];
  zonePill.replaceChildren(
    z.name,
    h('small', `${Math.round(speed * 210)} km/h · Zone ${zIdx + 1}/6`),
  );
  countPill.replaceChildren(
    `Wildlife Journal: ${spotted.size}/${ANIMALS.length}`,
    h('small', binoOn ? 'Binoculars zoomed — tap animal!' : 'Tap animals or use Binoculars'),
  );
  zoneChips.forEach((b, i) => b.setAttribute('aria-pressed', String(i === zIdx)));
}

function renderPostcard(a) {
  const z = ZONES[a.zone];
  const cv = h('canvas', { width: 380, height: 240 });
  const c = cv.getContext('2d');
  // Vintage cream postcard border
  c.fillStyle = '#fff9ec';
  c.fillRect(0, 0, 380, 240);
  // Scenic savanna frame
  const sg = c.createLinearGradient(0, 12, 0, 185);
  sg.addColorStop(0, z.skyTop);
  sg.addColorStop(0.55, z.skyMid);
  sg.addColorStop(1, z.skyBot);
  c.fillStyle = sg;
  c.fillRect(12, 12, 356, 176);
  c.fillStyle = z.sunCol;
  c.beginPath(); c.arc(310, 56, 20, 0, Math.PI * 2); c.fill();
  c.fillStyle = z.ground;
  c.fillRect(12, 134, 356, 54);
  // Animal portrait centered
  c.save();
  c.translate(184, 134);
  c.scale(2.15, 2.15);
  drawAnimal(c, a, 0.8, 0);
  c.restore();
  // Postcard caption & brass stamp
  c.fillStyle = '#3b2414';
  c.font = '700 16px Andika, sans-serif';
  c.fillText(`SAVANNA EXPRESS · ${a.name}`, 18, 212);
  c.font = '400 12px Andika, sans-serif';
  c.fillStyle = '#7a4d26';
  c.fillText(`Spotted in ${z.name}`, 18, 229);
  c.strokeStyle = '#c9493b'; c.lineWidth = 2;
  c.beginPath(); c.arc(340, 213, 18, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#c9493b'; c.font = '700 8px Andika, sans-serif'; c.textAlign = 'center';
  c.fillText('SAFARI', 340, 211); c.fillText('POST', 340, 221);
  return cv;
}

function showCard(a, isNew = false) {
  const z = ZONES[a.zone];
  const cv = renderPostcard(a);
  const thumb = cv.toDataURL('image/webp', 0.85);
  cardOpen = true;
  card.hidden = false;
  card.replaceChildren(
    h('img', { src: thumb, alt: a.name }),
    h('h3', isNew ? `New Sighting! ${a.name}` : a.name),
    h('div', { class: 'badges' },
      h('span', { class: 'badge' }, z.name),
      h('span', { class: 'badge' }, `Zone ${a.zone + 1}`),
    ),
    h('p', a.fact),
    h('div', { class: 'row', style: 'justify-content:center' },
      sayButton(() => `${a.name}, spotted in ${z.name}. ${a.fact}`),
      button('Keep Postcard', async () => {
        await keep('safarisnap', {
          title: `${a.name} — ${z.short}`,
          thumb,
          data: { id: a.id, name: a.name, zone: a.zone },
        });
      }),
      button('Back to Train', () => { card.hidden = true; cardOpen = false; sfx('tap'); }, { class: 'btn soft' }),
    ),
  );
}

function spotAnimal(a, sx, sy) {
  sfx('camera');
  sfx(a.call, { vol: 0.7 });
  flash = calm ? 0.16 : 0.65;
  const isNew = !spotted.has(a.id);
  if (isNew) {
    spotted.add(a.id);
    save.set('spotted', [...spotted]);
    sound.win();
  } else {
    sound.good();
  }
  fx.burst(sx, sy, { n: isNew ? 24 : 12, colours: ['#ffd66b', '#ff944d', '#fff5d1'] });
  updateHud();
  showCard(a, isNew);
}

function openJournal() {
  sfx('page');
  let filter = 'all';
  const grid = h('div', { class: 'book-grid' });
  const tabs = [['all', `All (${ANIMALS.length})`], ...ZONES.map((z, i) => [String(i), z.short])];
  const tabEls = tabs.map(([id, label]) => h('button', {
    type: 'button',
    'aria-pressed': String(id === filter),
    onclick: () => {
      filter = id;
      tabEls.forEach((b, j) => b.setAttribute('aria-pressed', String(tabs[j][0] === filter)));
      sfx('tap');
      drawGrid();
    },
  }, label));

  const drawGrid = () => {
    const list = filter === 'all' ? ANIMALS : ANIMALS.filter((a) => String(a.zone) === filter);
    grid.replaceChildren(...list.map((a) => {
      const seen = spotted.has(a.id);
      const cv = renderPostcard(a);
      if (!seen) cv.style.filter = 'brightness(0.18) contrast(1.1)';
      const z = ZONES[a.zone];
      return h('button', {
        type: 'button',
        class: `snap-tile ${seen ? 'seen' : ''}`,
        onclick: () => {
          if (!seen) {
            sfx('tap');
            toast(`Ride to ${z.name} and look closely to spot this animal!`);
            return;
          }
          sfx('page');
          modal(a.name,
            h('img', { src: cv.toDataURL('image/webp', 0.85), alt: a.name, style: 'width:100%;border-radius:14px;margin-bottom:10px' }),
            h('p', h('strong', z.name)),
            h('p', a.fact),
            h('div', { class: 'row' }, sayButton(() => `${a.name}. ${a.fact}`)),
          );
        },
      }, cv, h('span', seen ? a.name : '???'), h('small', z.short));
    }));
  };
  drawGrid();
  modal(`Savanna Wildlife Journal (${spotted.size}/${ANIMALS.length})`,
    h('p', 'Journey through all six savanna zones and use your Binoculars to spot 18 iconic animals and collect Safari Postcards!'),
    h('div', { class: 'book-tabs' }, tabEls),
    grid,
  );
}

function blowWhistle() {
  sfx('train-toot', { vol: 0.85 });
  animalReact = 2.4;
  for (let i = 0; i < (calm ? 4 : 11); i++) {
    steam.push({ x: W * 0.56 + rnd(-6, 6), y: H * 0.65, vx: rnd(-45, -15), vy: rnd(-95, -55), r: rnd(6, 14), life: 1.25 });
  }
  const nearby = ANIMALS.find((a) => Math.abs(wrapDist(a.pos, trainPos)) < 0.35);
  if (nearby) {
    sfx(nearby.call, { vol: 0.6, at: 0.32 });
    fx.words(W * 0.5, H * 0.44, `${nearby.name} looks up!`, '#ffe994', 15);
  }
}

const binoBtn = button('Binoculars: Off', () => {
  binoOn = !binoOn;
  binoBtn.textContent = `Binoculars: ${binoOn ? 'On' : 'Off'}`;
  binoBtn.setAttribute('aria-pressed', String(binoOn));
  sfx('click-switch');
}, { class: 'btn soft zoom', 'aria-pressed': 'false' });

const hud = h('div', { class: 'train-hud' },
  h('div', { class: 'hud-group' }, zonePill, countPill),
  h('div', { class: 'hud-group' }, button('Wildlife Journal', openJournal, { class: 'btn' })),
);

const leverInput = h('input', {
  type: 'range', min: '0', max: '100', value: '25', 'aria-label': 'Train speed lever',
  oninput: () => { lever = Number(leverInput.value) / 100; },
});

const zoneChips = ZONES.map((z, i) => h('button', {
  type: 'button',
  class: 'zone-chip',
  'aria-pressed': String(i === 0),
  onclick: () => {
    trainPos = i + 0.14;
    save.set('pos', trainPos);
    sfx('whoosh');
    toast(`${z.name} — ${z.blurb}`);
    updateHud();
  },
}, `${i + 1}. ${z.short}`));

const cabDock = h('div', { class: 'cab-dock' },
  h('div', { class: 'lever-box' },
    h('span', { class: 'cab-label' }, 'Speed'),
    leverInput,
  ),
  h('div', { class: 'cab-btns' },
    button('Stop', () => { lever = 0; leverInput.value = '0'; sfx('close'); }, { class: 'btn soft' }),
    button('Whistle', blowWhistle, { class: 'btn brass' }),
    binoBtn,
  ),
  h('div', { class: 'zone-strip' }, zoneChips),
);

view.append(hud, card, cabDock);

if (location.hash.startsWith('#open/')) {
  const id = location.hash.slice(6);
  api(`made/${id}`).then((m) => {
    const a = ANIMALS.find((x) => x.id === m?.data?.id);
    if (a) showCard(a, false);
  }).catch(() => {});
}

// ---------- SCENE HELPERS
function wrapDist(a, b) {
  let d = a - b;
  const n = ZONES.length;
  while (d > n / 2) d -= n;
  while (d < -n / 2) d += n;
  return d;
}

function animalScreenPos(a, w, hh) {
  const d = wrapDist(a.pos, trainPos);
  return [w * 0.5 + d * 1150, hh * a.y];
}

function drawLandscape(c, w, hh, z) {
  // Sky
  const sg = c.createLinearGradient(0, 0, 0, hh * 0.72);
  sg.addColorStop(0, z.skyTop);
  sg.addColorStop(0.55, z.skyMid);
  sg.addColorStop(1, z.skyBot);
  c.fillStyle = sg;
  c.fillRect(0, 0, w, hh);

  // Stars at dusk / Starry Kopjes
  if (z.stars > 0) {
    c.fillStyle = `rgba(255,250,230,${z.stars})`;
    for (let i = 0; i < 54; i++) {
      const sx = ((i * 157) % 100) / 100 * w;
      const sy = ((i * 83) % 44) / 100 * hh;
      c.beginPath(); c.arc(sx, sy, 1 + (i % 3) * 0.6, 0, Math.PI * 2); c.fill();
    }
  }

  // Sun or Moon
  c.fillStyle = z.sunCol;
  c.beginPath(); c.arc(w * 0.76, hh * z.sunY, z.id === 'kopjes' ? 22 : 34, 0, Math.PI * 2); c.fill();

  // Morning mist hot-air balloon!
  if (z.id === 'mist') {
    const bx = w * 0.28 + Math.sin(t * 0.4) * 28;
    const by = hh * 0.24 + Math.cos(t * 0.7) * 10;
    c.fillStyle = '#e86858';
    c.beginPath(); c.arc(bx, by, 18, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffd25c';
    c.beginPath(); c.ellipse(bx, by, 8, 18, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#6e4728'; c.fillRect(bx - 4, by + 20, 8, 6);
  }

  // Distant savanna hills / mesas
  c.fillStyle = z.hill;
  c.beginPath(); c.moveTo(0, hh * 0.64);
  for (let x = 0; x <= w + 40; x += 40) {
    const wx = x + trainPos * 220;
    c.lineTo(x, hh * 0.56 - Math.sin(wx * 0.004) * 22 - Math.cos(wx * 0.009) * 12);
  }
  c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();

  // Midground plains
  c.fillStyle = z.ground;
  c.fillRect(0, hh * 0.55, w, hh * 0.45);

  // Zone-specific trees & water features
  const scroll = trainPos * 620;
  if (z.id === 'river') {
    const rg = c.createLinearGradient(0, hh * 0.58, 0, hh * 0.76);
    rg.addColorStop(0, '#3098bf'); rg.addColorStop(1, '#1b6485');
    c.fillStyle = rg; c.fillRect(0, hh * 0.58, w, hh * 0.18);
  } else if (z.id === 'sunset') {
    c.fillStyle = '#d47452aa';
    c.beginPath(); c.ellipse(w * 0.52, hh * 0.64, w * 0.34, hh * 0.06, 0, 0, Math.PI * 2); c.fill();
  } else if (z.id === 'kopjes') {
    // Smooth granite boulders
    for (let i = 0; i < 5; i++) {
      const kx = ((i * 250 - (scroll % 250)) + w + 260) % (w + 260) - 100;
      c.fillStyle = '#5c5873';
      c.beginPath(); c.ellipse(kx, hh * 0.56, 54, 28, 0, Math.PI, 0); c.fill();
      c.beginPath(); c.ellipse(kx + 28, hh * 0.56, 36, 20, 0, Math.PI, 0); c.fill();
    }
  } else {
    // Iconic Baobab or Umbrella Acacia trees scrolling by
    for (let i = 0; i < 6; i++) {
      const tx = ((i * 210 - (scroll % 210)) + w + 220) % (w + 220) - 100;
      const ty = hh * 0.57;
      if (z.id === 'baobab') {
        c.fillStyle = '#6e4930';
        c.beginPath(); c.roundRect(tx - 14, ty - 64, 28, 66, 8); c.fill();
        c.fillStyle = '#5a7a38';
        c.beginPath(); c.ellipse(tx, ty - 70, 42, 16, 0, 0, Math.PI * 2); c.fill();
      } else {
        c.fillStyle = '#4f3520'; c.fillRect(tx - 4, ty - 54, 8, 56);
        c.fillStyle = z.id === 'mist' ? '#4f664b' : '#4a6e34';
        c.beginPath(); c.ellipse(tx, ty - 58, 48, 12, 0, 0, Math.PI * 2); c.fill();
      }
    }
  }

  // Morning mist ribbon
  if (z.id === 'mist') {
    c.fillStyle = 'rgba(255, 240, 224, 0.34)';
    c.fillRect(0, hh * 0.52, w, hh * 0.14);
  }
}

function drawAnimalsInScene(c, w, hh) {
  for (const a of ANIMALS) {
    const [ax, ay] = animalScreenPos(a, w, hh);
    if (ax < -80 || ax > w + 80) continue;
    c.save();
    c.translate(ax, ay);
    drawAnimal(c, a, t, animalReact > 0 ? Math.min(1, animalReact) : 0);
    if (spotted.has(a.id)) {
      c.fillStyle = '#ffe56b';
      c.beginPath(); c.arc(0, -34, 3.8, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }
}

function drawSafariTrain(c, w, hh) {
  const railY = hh * 0.74;
  // Wooden track bed & sleepers
  c.fillStyle = '#4a3322';
  c.fillRect(0, railY + 2, w, 10);
  c.strokeStyle = '#ffd24d'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, railY + 2); c.lineTo(w, railY + 2); c.stroke();

  c.save();
  c.translate(w * 0.48, railY);
  // Panoramic observation car (with brass railing & canopy)
  c.fillStyle = '#6e3b1f';
  c.beginPath(); c.roundRect(-162, -44, 126, 34, 6); c.fill();
  c.fillStyle = '#f2d9a8';
  c.fillRect(-166, -54, 134, 7);
  for (let i = 0; i < 4; i++) {
    c.fillStyle = '#fff1c4';
    c.beginPath(); c.roundRect(-152 + i * 28, -40, 20, 18, 3); c.fill();
  }
  c.fillStyle = '#241b16'; c.fillRect(-37, -18, 16, 5);

  // Brass-and-crimson Safari Steam Locomotive
  c.fillStyle = '#a83328';
  c.beginPath(); c.roundRect(-22, -44, 106, 34, 7); c.fill();
  c.fillStyle = '#8c2820';
  c.beginPath(); c.roundRect(-20, -64, 38, 24, 5); c.fill();
  c.fillStyle = '#f2b838';
  c.fillRect(-24, -67, 46, 5);
  c.fillRect(28, -44, 4, 34);
  c.fillRect(54, -44, 4, 34);
  c.fillStyle = '#fff0b3';
  c.beginPath(); c.roundRect(-12, -57, 22, 13, 3); c.fill();
  // Tall brass-rimmed funnel
  c.fillStyle = '#241e1c';
  c.beginPath(); c.roundRect(56, -68, 15, 26, 3); c.fill();
  c.fillStyle = '#f2b838'; c.fillRect(53, -71, 21, 5);
  // Cowcatcher & headlamp
  c.fillStyle = '#2b2421';
  c.beginPath(); c.moveTo(84, -10); c.lineTo(100, -4); c.lineTo(84, -24); c.closePath(); c.fill();
  c.fillStyle = '#fff5b0'; c.beginPath(); c.arc(86, -32, 5.5, 0, Math.PI * 2); c.fill();

  // Spinning spoked wheels
  for (const wx of [-140, -62, 0, 34, 64]) {
    c.save();
    c.translate(wx, -8);
    c.rotate(wheelAngle);
    c.fillStyle = '#241c19';
    c.beginPath(); c.arc(0, 0, 9.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#ffd24d'; c.lineWidth = 2.2;
    c.beginPath(); c.arc(0, 0, 6.2, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(-6, 0); c.lineTo(6, 0); c.moveTo(0, -6); c.lineTo(0, 6); c.stroke();
    c.restore();
  }
  c.restore();
}

function animalAt(x, y) {
  let best = null, bestD = binoOn ? 74 : 52;
  for (const a of ANIMALS) {
    const [ax, ay] = animalScreenPos(a, W, H);
    const d = Math.hypot(x - ax, y - ay);
    if (d < bestD) { best = { a, ax, ay }; bestD = d; }
  }
  return best;
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.35 : dt;
  if (animalReact > 0) animalReact = Math.max(0, animalReact - dt);

  if (keys.has('right')) { lever = clamp(lever + dt * 0.6, 0, 1); leverInput.value = String(Math.round(lever * 100)); }
  if (keys.has('left')) { lever = clamp(lever - dt * 0.6, 0, 1); leverInput.value = String(Math.round(lever * 100)); }

  const targetSpeed = lever * 0.24;
  speed += (targetSpeed - speed) * Math.min(1, dt * 2.5);
  if (!cardOpen) {
    trainPos = (trainPos + speed * dt + ZONES.length) % ZONES.length;
    wheelAngle += speed * dt * 36;
  }

  // Puff gentle steam while moving
  if (!calm && speed > 0.02 && Math.random() < dt * 9) {
    steam.push({ x: w * 0.48 + 62, y: hh * 0.74 - 72, vx: -speed * 420 - 30, vy: rnd(-50, -25), r: rnd(5, 11), life: 1.1 });
  }
  for (let i = steam.length - 1; i >= 0; i--) {
    const p = steam[i];
    p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 13; p.life -= dt;
    if (p.life <= 0) steam.splice(i, 1);
  }

  const z = ZONES[Math.floor(trainPos) % ZONES.length];
  drawLandscape(c, w, hh, z);
  drawAnimalsInScene(c, w, hh);

  // Steam clouds
  for (const p of steam) {
    c.fillStyle = `rgba(255,250,240,${clamp(p.life * 0.72, 0, 0.78)})`;
    c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill();
  }

  drawSafariTrain(c, w, hh);

  // Binocular Zoom Overlay (1.75x magnified dual-lens view!)
  if (binoOn && !cardOpen) {
    const [px, py] = pointer;
    const rad = clamp(Math.min(w, hh) * 0.17, 68, 110);
    const sep = rad * 0.78;
    // Dim outside lenses
    c.save();
    c.fillStyle = 'rgba(18, 11, 7, 0.62)';
    c.fillRect(0, 0, w, hh);
    // Clip to dual binocular circles and render zoomed wildlife!
    c.beginPath();
    c.arc(px - sep, py, rad, 0, Math.PI * 2);
    c.arc(px + sep, py, rad, 0, Math.PI * 2);
    c.clip();
    c.translate(px, py);
    c.scale(1.75, 1.75);
    c.translate(-px, -py);
    drawLandscape(c, w, hh, z);
    drawAnimalsInScene(c, w, hh);
    c.restore();

    // Brass binocular rims & crosshairs
    c.save();
    c.strokeStyle = '#d9a441'; c.lineWidth = 6;
    c.beginPath(); c.arc(px - sep, py, rad, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(px + sep, py, rad, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(255, 240, 180, 0.55)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(px - 22, py); c.lineTo(px + 22, py); c.moveTo(px, py - 22); c.lineTo(px, py + 22); c.stroke();

    const hit = animalAt(px, py);
    if (hit) {
      const label = `${hit.a.name} — tap to photograph!`;
      c.font = '700 14px Andika, sans-serif';
      const tw = c.measureText(label).width + 22;
      c.fillStyle = '#2c180eef';
      c.beginPath(); c.roundRect(px - tw / 2, py + rad + 12, tw, 28, 12); c.fill();
      c.fillStyle = '#ffe57a'; c.textAlign = 'center';
      c.fillText(label, px, py + rad + 31);
    }
    c.restore();
  }

  fx.draw(c, dt);
  if (flash > 0) {
    c.fillStyle = `rgba(255,255,255,${flash})`;
    c.fillRect(0, 0, w, hh);
    flash -= dt * 3.5;
  }
  updateHud();
}

const S = stage(view, draw);
updateHud();
toast('All aboard the Savanna Express! Tap passing wildlife or switch on Binoculars to zoom in.');

S.canvas.addEventListener('pointermove', (e) => {
  const r = S.canvas.getBoundingClientRect();
  pointer = [e.clientX - r.left, e.clientY - r.top];
});

S.canvas.addEventListener('pointerdown', (e) => {
  if (cardOpen) return;
  const r = S.canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  pointer = [x, y];
  const hit = animalAt(x, y);
  if (hit) {
    spotAnimal(hit.a, hit.ax, hit.ay);
  } else {
    sfx('tap', { vol: 0.4 });
  }
});
