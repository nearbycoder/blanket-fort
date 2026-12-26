import { h, $, ready, stage, button, save, sound, modal, sayButton, keep, api, toast, rnd, calm, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { STATIONS, SCIENCE_NOTES } from './stations.js';

await ready;

const fx = sparks();
let snappedStations = new Set(await save.get('stations', []));
let stationIdx = 0;
let windSpeed = 540;   // 300..900 km/s
let bzTilt = -8;       // -15 (Southward storm) .. +10 (Northward quiet)
let altitude = 150;    // 90..300 km
let flareBoost = 0;    // temporary CME wave
let exposing = 0;      // >0 while long-exposure shutter is capturing
let cardOpen = false;
let W = 900, H = 600, t = 0;
let stirX = 0.5, stirStrength = 0;
let stars = Array.from({ length: 145 }, () => ({
  x: Math.random(),
  y: rnd(0.02, 0.68),
  r: rnd(0.7, 2.2),
  p: rnd(0, 6.28),
  col: Math.random() < 0.2 ? '#bfe4ff' : Math.random() < 0.15 ? '#ffe6b8' : '#ffffff',
}));
let meteor = { x: 0, y: 0, vx: 0, vy: 0, life: 0 };

// ---------- PHYSICS HELPERS
function computeKp() {
  const windTerm = (windSpeed - 300) / 110;
  const bzTerm = bzTilt < 0 ? Math.abs(bzTilt) * 0.28 : -bzTilt * 0.12;
  return clamp(Math.round(1.5 + windTerm + bzTerm + flareBoost * 3.2), 1, 9);
}

function gasBlend(alt) {
  // Smooth real-physics spectral blend by emission altitude (90..300 km)
  const nitro = clamp(1 - (alt - 90) / 70, 0.12, 1);           // 90-130 km: Nitrogen violet/blue
  const oxyGreen = clamp(1 - Math.abs(alt - 155) / 110, 0.2, 1); // 100-220 km: Oxygen 557.7nm green
  const oxyRed = clamp((alt - 170) / 110, 0.08, 1);           // 200-300 km: Oxygen 630.0nm crimson
  return { nitro, oxyGreen, oxyRed };
}

function dominantGasLabel(alt) {
  if (alt < 118) return 'Nitrogen Violet/Blue (95 km)';
  if (alt > 225) return 'High Oxygen Crimson (260 km)';
  return 'Oxygen Emerald Green (140 km)';
}

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const stationPill = h('div', { class: 'pill' });
const kpPill = h('div', { class: 'pill' });
const photoCard = h('div', { class: 'photo-card', hidden: true });

function updatePills() {
  const st = STATIONS[stationIdx];
  const kp = computeKp();
  const storm = kp >= 7 ? 'Geomagnetic Storm!' : kp >= 4 ? 'Active Curtains' : 'Gentle Glow';
  stationPill.replaceChildren(
    `${st.name} (${st.lat})`,
    h('small', `${st.kind} · Captured ${snappedStations.size}/${STATIONS.length} stations`),
  );
  kpPill.replaceChildren(
    `Kp ${kp} · ${storm}`,
    h('small', dominantGasLabel(altitude)),
  );
}

const windVal = h('span', `${windSpeed} km/s`);
const bzVal = h('span', `${bzTilt > 0 ? '+' : ''}${bzTilt} nT`);
const altVal = h('span', `${altitude} km`);

const windSlider = h('input', {
  type: 'range', min: '300', max: '900', step: '10', value: String(windSpeed), 'aria-label': 'Solar wind speed',
  oninput: () => { windSpeed = Number(windSlider.value); windVal.textContent = `${windSpeed} km/s`; updatePills(); },
});
const bzSlider = h('input', {
  type: 'range', min: '-15', max: '10', step: '1', value: String(bzTilt), 'aria-label': 'Geomagnetic tilt Bz',
  oninput: () => { bzTilt = Number(bzSlider.value); bzVal.textContent = `${bzTilt > 0 ? '+' : ''}${bzTilt} nT`; updatePills(); },
});
const altSlider = h('input', {
  type: 'range', min: '90', max: '300', step: '5', value: String(altitude), 'aria-label': 'Emission altitude',
  oninput: () => { altitude = Number(altSlider.value); altVal.textContent = `${altitude} km`; updatePills(); },
});

const stationBtns = STATIONS.map((st, i) => h('button', {
  type: 'button',
  class: 'st-chip',
  'aria-pressed': String(i === 0),
  onclick: () => {
    stationIdx = i;
    stationBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    sfx('whoosh', { vol: 0.55 });
    updatePills();
    toast(`${st.name} (${st.lat}) — ${st.note}`);
  },
}, st.short));

function triggerSolarFlare() {
  flareBoost = 1.0;
  sfx('magic');
  sfx('sparkle', { vol: 0.7, at: 0.15 });
  fx.burst(W * 0.5, H * 0.25, { n: 28, colours: ['#45f7b5', '#b97aff', '#ff6b91', '#fff3a8'], speed: 240, gravity: 40 });
  toast('Solar Flare CME incoming! Watch the aurora surge across the polar sky!');
  updatePills();
}

function captureLongExposure() {
  if (exposing > 0 || cardOpen) return;
  sfx('camera');
  sfx('chime', { vol: 0.65, at: 0.2 });
  exposing = 1.0;
  toast('Opening observatory shutter — 1.2s long exposure...');
  setTimeout(() => {
    const st = STATIONS[stationIdx];
    const kp = computeKp();
    const cv = h('canvas', { width: 480, height: 300 });
    const c = cv.getContext('2d');
    renderSkyScene(c, 480, 300, 1.35);
    // Crisp observatory exposure metadata strip
    c.fillStyle = 'rgba(5, 11, 28, 0.78)';
    c.fillRect(0, 262, 480, 38);
    c.fillStyle = '#8ef7d4';
    c.font = '700 13px Andika, sans-serif';
    c.fillText(`${st.name} (${st.lat}) · ${st.kind}`, 14, 285);
    c.fillStyle = '#d4e8ff';
    c.textAlign = 'right';
    c.fillText(`Kp ${kp} · ${windSpeed} km/s · ${altitude} km`, 466, 285);

    const thumb = cv.toDataURL('image/webp', 0.88);
    const isNew = !snappedStations.has(st.id);
    if (isNew) {
      snappedStations.add(st.id);
      save.set('stations', [...snappedStations]);
      sound.win();
    } else {
      sound.good();
    }
    updatePills();

    cardOpen = true;
    photoCard.hidden = false;
    photoCard.replaceChildren(
      h('img', { src: thumb, alt: `${st.kind} from ${st.name}` }),
      h('h3', isNew ? `New Polar Station! ${st.name}` : `${st.kind} · ${st.name}`),
      h('p', `${st.note} Captured at Kp ${kp}, solar wind ${windSpeed} km/s, Bz ${bzTilt} nT, altitude ${altitude} km.`),
      h('div', { class: 'row', style: 'justify-content:center' },
        sayButton(() => `${st.kind} photographed from ${st.name}. ${st.note}`),
        button('Keep Aurora Photo', async () => {
          await keep('auroraphoto', {
            title: `${st.short} ${st.kind} (Kp ${kp})`,
            thumb,
            data: { station: st.id, kp, windSpeed, bzTilt, altitude },
          });
        }),
        button('Back to Dome', () => { photoCard.hidden = true; cardOpen = false; sfx('tap'); }, { class: 'btn soft' }),
      ),
    );
  }, 950);
}

function openScienceNotes() {
  sfx('page');
  modal('Aurora Science Notes',
    h('p', `Explore real space-weather physics! Captured photos from ${snappedStations.size}/${STATIONS.length} polar stations.`),
    h('div', { class: 'sci-grid' },
      ...SCIENCE_NOTES.map((n) => h('div', { class: 'sci-item', style: `--sc:${n.color}` },
        h('h4', n.title),
        h('p', n.body),
      )),
    ),
    h('div', { class: 'row', style: 'margin-top:12px' },
      sayButton(() => SCIENCE_NOTES.map((n) => `${n.title}. ${n.body}`).join(' ')),
    ),
  );
}

const hud = h('div', { class: 'obs-hud' },
  h('div', { class: 'hud-group' }, stationPill, kpPill),
  h('div', { class: 'hud-group' },
    button('Science Notes', openScienceNotes, { class: 'btn soft' }),
    button('Long Exposure', captureLongExposure, { class: 'btn' }),
  ),
);

const dock = h('div', { class: 'obs-dock' },
  h('div', { class: 'dials' },
    h('div', { class: 'dial' }, h('label', 'Solar Wind', windVal), windSlider),
    h('div', { class: 'dial' }, h('label', 'Magnetic Tilt (Bz)', bzVal), bzSlider),
    h('div', { class: 'dial' }, h('label', 'Altitude (Gas Color)', altVal), altSlider),
  ),
  h('div', { class: 'station-bar' },
    h('div', { class: 'station-chips' }, stationBtns),
    h('div', { class: 'action-btns' },
      button('Solar Flare!', triggerSolarFlare, { class: 'btn flare' }),
    ),
  ),
);

view.append(hud, photoCard, dock);

if (location.hash.startsWith('#open/')) {
  const id = location.hash.slice(6);
  api(`made/${id}`).then((m) => {
    if (m?.thumb) {
      modal(m.title || 'Saved Aurora Photo', h('img', { src: m.thumb, alt: m.title, style: 'width:100%;border-radius:14px' }));
    }
  }).catch(() => {});
}

// ---------- AURORA & OBSERVATORY RENDERER
function drawAuroraRibbons(c, w, hh, boost = 1) {
  const kp = computeKp();
  const energy = clamp((kp / 9) * 0.9 + flareBoost * 0.5, 0.18, 1.35) * boost;
  const speed = (windSpeed / 520) * (calm ? 0.3 : 1);
  const { nitro, oxyGreen, oxyRed } = gasBlend(altitude);

  c.save();
  c.globalCompositeOperation = 'lighter';

  const ribbons = 4;
  for (let r = 0; r < ribbons; r++) {
    const baseY = hh * (0.2 + r * 0.085);
    const height = hh * (0.24 + energy * 0.16);
    const cols = 44;

    for (let i = 0; i <= cols; i++) {
      const u = i / cols;
      const x = u * w;
      const stir = Math.exp(-Math.pow((u - stirX) * 5, 2)) * stirStrength * 34;
      const wave =
        Math.sin(u * 5.2 + t * 0.75 * speed + r * 1.9) * (24 + energy * 18) +
        Math.sin(u * 12.0 - t * 1.3 * speed + r) * (9 + energy * 10) +
        stir;
      const yBot = baseY + wave;
      const rayH = height * (0.65 + 0.35 * Math.sin(u * 18 + t * 2.1 * speed + r));
      const yTop = yBot - rayH;

      const grad = c.createLinearGradient(x, yBot, x, yTop);
      grad.addColorStop(0, `rgba(145, 75, 255, ${(0.08 + nitro * 0.24) * energy})`);
      grad.addColorStop(0.24, `rgba(48, 245, 165, ${(0.12 + oxyGreen * 0.32) * energy})`);
      grad.addColorStop(0.65, `rgba(54, 215, 196, ${(0.07 + oxyGreen * 0.18) * energy})`);
      grad.addColorStop(0.9, `rgba(242, 74, 118, ${(0.05 + oxyRed * 0.28) * energy})`);
      grad.addColorStop(1, 'rgba(242, 74, 118, 0)');

      c.fillStyle = grad;
      const colW = (w / cols) * 1.7;
      c.fillRect(x - colW * 0.5, yTop, colW, rayH);
    }
  }
  c.restore();
}

function drawHorizonAndDome(c, w, hh, st) {
  const base = hh * 0.74;

  // Water reflection for fjord/lake/coastal stations!
  if (st.reflect) {
    c.save();
    c.fillStyle = '#061229';
    c.fillRect(0, base, w, hh - base);
    c.globalAlpha = 0.28;
    c.translate(0, base * 2);
    c.scale(1, -0.5);
    drawAuroraRibbons(c, w, hh, 0.8);
    c.restore();
  }

  // Distinct polar terrain silhouette per viewing station!
  c.fillStyle = st.style === 'ice' ? '#1e3554' : '#0b182e';
  c.beginPath();
  c.moveTo(0, hh);
  c.lineTo(0, base - 22);
  if (st.style === 'volcano') {
    c.lineTo(w * 0.2, base - 38); c.lineTo(w * 0.45, base - 95); c.lineTo(w * 0.55, base - 92); c.lineTo(w * 0.8, base - 26); c.lineTo(w, base - 44);
  } else if (st.style === 'andes') {
    for (let i = 0; i <= 8; i++) {
      c.lineTo((i / 8) * w, base - (i % 2 === 0 ? 30 : 88 + (i % 3) * 18));
    }
  } else if (st.style === 'ice') {
    c.lineTo(w * 0.22, base - 20); c.lineTo(w * 0.52, base - 82); c.lineTo(w * 0.78, base - 24); c.lineTo(w, base - 24);
  } else {
    for (let x = 0; x <= w + 40; x += 40) {
      c.lineTo(x, base - 24 - Math.abs(Math.sin(x * 0.008 + stationIdx)) * 52);
    }
  }
  c.lineTo(w, hh); c.closePath(); c.fill();

  // Snow ridge highlights
  c.strokeStyle = '#6ba3cc44'; c.lineWidth = 2; c.stroke();

  // Boreal spruce silhouettes for Fairbanks
  if (st.style === 'spruce') {
    c.fillStyle = '#071224';
    for (let i = 0; i < 16; i++) {
      const tx = (i / 15) * w;
      const th = 28 + (i % 3) * 14;
      c.beginPath(); c.moveTo(tx, base - th); c.lineTo(tx - 10, base + 8); c.lineTo(tx + 10, base + 8); c.closePath(); c.fill();
    }
  }

  // Mountaintop Observatory Dome!
  const dx = w * st.domeX;
  const dy = base - 22;
  c.save();
  c.translate(dx, dy);
  // Warm yellow window inside observatory base
  c.fillStyle = '#203759';
  c.beginPath(); c.roundRect(-34, -8, 68, 22, 5); c.fill();
  c.fillStyle = '#ffe58a';
  c.fillRect(-16, -2, 10, 9); c.fillRect(6, -2, 10, 9);
  // White astronomical dome + telescope slit
  c.fillStyle = '#d4ecfa';
  c.beginPath(); c.arc(0, -8, 26, Math.PI, 0); c.closePath(); c.fill();
  c.fillStyle = '#142642';
  c.beginPath(); c.moveTo(-4, -34); c.lineTo(6, -34); c.lineTo(8, -8); c.lineTo(-2, -8); c.closePath(); c.fill();
  // Pointing telescope barrel
  c.strokeStyle = '#ffd66b'; c.lineWidth = 3.5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(2, -20); c.lineTo(14, -40); c.stroke();
  c.restore();
}

function renderSkyScene(c, w, hh, boost = 1) {
  const sg = c.createLinearGradient(0, 0, 0, hh);
  sg.addColorStop(0, '#030817');
  sg.addColorStop(0.55, '#091836');
  sg.addColorStop(1, '#10294a');
  c.fillStyle = sg;
  c.fillRect(0, 0, w, hh);

  // Twinkling polar starfield
  for (const s of stars) {
    const tw = 0.5 + 0.5 * Math.sin(t * 2.2 + s.p);
    c.fillStyle = s.col;
    c.globalAlpha = tw * (boost > 1 ? 1 : 0.88);
    c.beginPath(); c.arc(s.x * w, s.y * hh, s.r, 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = 1;

  // Shooting star
  if (meteor.life > 0) {
    c.strokeStyle = `rgba(255, 250, 220, ${meteor.life})`; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(meteor.x, meteor.y); c.lineTo(meteor.x - meteor.vx * 0.12, meteor.y - meteor.vy * 0.12); c.stroke();
  }

  drawAuroraRibbons(c, w, hh, boost);
  drawHorizonAndDome(c, w, hh, STATIONS[stationIdx]);
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.35 : dt;
  if (flareBoost > 0) flareBoost = Math.max(0, flareBoost - dt * 0.22);
  if (stirStrength > 0) stirStrength = Math.max(0, stirStrength - dt * 1.4);
  if (exposing > 0) exposing = Math.max(0, exposing - dt * 0.9);

  if (!calm && meteor.life <= 0 && Math.random() < dt * 0.22) {
    meteor = { x: rnd(w * 0.15, w * 0.85), y: rnd(hh * 0.05, hh * 0.25), vx: rnd(-240, -140), vy: rnd(70, 120), life: 0.75 };
  }
  if (meteor.life > 0) {
    meteor.x += meteor.vx * dt; meteor.y += meteor.vy * dt; meteor.life -= dt;
  }

  renderSkyScene(c, w, hh, 1 + exposing * 0.45);
  fx.draw(c, dt);

  if (exposing > 0) {
    c.strokeStyle = `rgba(122, 247, 204, ${exposing * 0.85})`;
    c.lineWidth = 6;
    c.strokeRect(10, 10, w - 20, hh - 20);
  }
}

const S = stage(view, draw);
updatePills();
toast('Slide Solar Wind, Magnetic Tilt, and Altitude — or swipe across the starry sky to stir the aurora!');

S.canvas.addEventListener('pointermove', (e) => {
  if (cardOpen) return;
  const r = S.canvas.getBoundingClientRect();
  stirX = clamp((e.clientX - r.left) / Math.max(1, W), 0, 1);
  stirStrength = Math.min(1, stirStrength + 0.16);
});

S.canvas.addEventListener('pointerdown', (e) => {
  if (cardOpen) return;
  const r = S.canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  stirX = clamp(x / Math.max(1, W), 0, 1);
  stirStrength = 1;
  sfx('twinkle', { vol: 0.55 });
  fx.burst(x, y, { n: 12, colours: ['#54f7be', '#b87eff', '#ff7da4', '#fff5b8'], speed: 120, gravity: 15 });
});
