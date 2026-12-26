import { h, $, ready, stage, button, save, sound, modal, sayButton, keep, api, toast, rnd, calm, clamp, keys, pad } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { STOPS, CRYSTALS, SPECIES, drawSpecies } from './desert.js';

await ready;

const fx = sparks();
let foundSpecies = new Set(await save.get('species', []));
let foundCrystals = new Set(await save.get('crystals', []));
let stopIdx = 0;
let isNight = false;
let nightMix = 0;
let cardOpen = false;
let W = 900, H = 600, t = 0;
let traveler = { x: 220, y: 400, dir: 1 };
let stars = Array.from({ length: 70 }, () => ({ x: Math.random(), y: rnd(0.04, 0.44), r: rnd(1, 2.4), p: rnd(0, 6.28) }));
let shooting = { x: 0, y: 0, vx: 0, vy: 0, life: 0 };

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const countPill = h('div', { class: 'pill' });
const card = h('div', { class: 'info-card', hidden: true });

function updateCount() {
  countPill.textContent = `Desert Log: ${foundSpecies.size}/${SPECIES.length} · Crystals: ${foundCrystals.size}/${CRYSTALS.length}`;
}

const nightBtn = button('Time: Day', () => {
  isNight = !isNight;
  nightBtn.textContent = `Time: ${isNight ? 'Night' : 'Day'}`;
  nightBtn.setAttribute('aria-pressed', String(isNight));
  sfx(isNight ? 'crickets' : 'bird', { vol: 0.6 });
  toast(isNight ? 'Desert stars appear! Nocturnal fennec foxes, jerboas & glowing scorpions emerge.' : 'Golden sunrise! Daytime camels, roadrunners & desert tortoises greet the warmth.');
}, { class: 'btn soft night', 'aria-pressed': 'false' });

function renderSpeciesCardCanvas(sp) {
  const cv = h('canvas', { width: 320, height: 210 });
  const c = cv.getContext('2d');
  const dark = sp.active === 'night';
  const sg = c.createLinearGradient(0, 0, 0, 210);
  sg.addColorStop(0, dark ? '#0d1538' : '#3d8bc9');
  sg.addColorStop(0.6, dark ? '#24356e' : '#f2b86d');
  sg.addColorStop(1, dark ? '#3c3f6e' : '#fae09e');
  c.fillStyle = sg; c.fillRect(0, 0, 320, 210);
  c.fillStyle = dark ? '#594b45' : '#e0a452';
  c.fillRect(0, 145, 320, 65);
  c.save(); c.translate(160, 118); c.scale(2.15, 2.15);
  drawSpecies(c, sp, 1.0, dark);
  c.restore();
  return cv;
}

function showSpeciesCard(sp, isNew = false) {
  const st = STOPS.find((x) => x.id === sp.stop) ?? STOPS[0];
  const cv = renderSpeciesCardCanvas(sp);
  const thumb = cv.toDataURL('image/webp', 0.85);
  cardOpen = true;
  card.hidden = false;
  card.replaceChildren(
    h('img', { src: thumb, alt: sp.name }),
    h('h3', isNew ? `Discovered! ${sp.name}` : sp.name),
    h('div', { class: 'badges' },
      h('span', { class: 'badge' }, st.name),
      h('span', { class: `badge ${sp.active === 'night' ? 'night' : ''}` }, sp.active === 'night' ? 'Nocturnal' : 'Daytime'),
    ),
    h('p', sp.fact),
    h('div', { class: 'row', style: 'justify-content:center' },
      sayButton(() => `${sp.name}. ${sp.fact}`),
      button('Keep Oasis Map', () => { card.hidden = true; cardOpen = false; saveOasisMap(); }),
      button('Keep Exploring', () => { card.hidden = true; cardOpen = false; sfx('tap'); }, { class: 'btn soft' }),
    ),
  );
}

function renderOasisMapCanvas() {
  const cv = h('canvas', { width: 480, height: 320 });
  const c = cv.getContext('2d');
  // Warm illustrated parchment map
  c.fillStyle = '#f7ebd2';
  c.fillRect(0, 0, 480, 320);
  c.strokeStyle = '#a87842'; c.lineWidth = 6;
  c.strokeRect(10, 10, 460, 300);
  c.strokeStyle = '#c99b63'; c.lineWidth = 1.5;
  c.strokeRect(18, 18, 444, 284);

  // Title banner
  c.fillStyle = '#4a2b13';
  c.font = '700 20px Andika, sans-serif';
  c.textAlign = 'center';
  c.fillText('DESERT OASIS CARAVAN MAP', 240, 46);

  // Winding dashed caravan trail connecting all 4 stops
  const pts = [[86, 118], [190, 210], [306, 134], [392, 216]];
  c.strokeStyle = '#b85c28'; c.lineWidth = 3.5; c.setLineDash([7, 6]);
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  c.quadraticCurveTo(130, 195, pts[1][0], pts[1][1]);
  c.quadraticCurveTo(250, 215, pts[2][0], pts[2][1]);
  c.quadraticCurveTo(355, 130, pts[3][0], pts[3][1]);
  c.stroke(); c.setLineDash([]);

  // Draw stop emblems
  STOPS.forEach((st, i) => {
    const [x, y] = pts[i];
    c.fillStyle = st.id === 'oasis' ? '#27a8b0' : st.id === 'arches' ? '#c95c38' : st.id === 'camp' ? '#4954a6' : '#e09e3e';
    c.beginPath(); c.arc(x, y, 22, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#fff8e8'; c.lineWidth = 3; c.stroke();
    c.fillStyle = '#4a2b13'; c.font = '700 12px Andika, sans-serif'; c.textAlign = 'center';
    c.fillText(st.short, x, y + 36);
  });

  // Compass rose in top-right
  c.save(); c.translate(422, 76);
  c.strokeStyle = '#7a4b24'; c.lineWidth = 2;
  c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#c9493b'; c.beginPath(); c.moveTo(0, -16); c.lineTo(5, 0); c.lineTo(-5, 0); c.closePath(); c.fill();
  c.fillStyle = '#4a2b13'; c.font = '700 10px Andika, sans-serif'; c.fillText('N', 0, -21);
  c.restore();

  // Footer discovery ledger
  c.fillStyle = '#5c381b'; c.font = '700 13px Andika, sans-serif'; c.textAlign = 'center';
  c.fillText(`Wildlife Spotted: ${foundSpecies.size}/${SPECIES.length}   ·   Desert Rose Crystals: ${foundCrystals.size}/${CRYSTALS.length}`, 240, 286);
  return cv;
}

async function saveOasisMap() {
  sfx('stamp');
  const cv = renderOasisMapCanvas();
  const thumb = cv.toDataURL('image/webp', 0.86);
  await keep('oasismap', {
    title: `Caravan Map (${foundSpecies.size} species, ${foundCrystals.size} crystals)`,
    thumb,
    data: { species: [...foundSpecies], crystals: [...foundCrystals], stop: STOPS[stopIdx].id },
  });
}

function openFieldGuide() {
  sfx('page');
  let tab = 'species';
  const grid = h('div', { class: 'book-grid' });
  const tabs = [['species', `Wildlife (${foundSpecies.size}/${SPECIES.length})`], ['crystals', `Crystals (${foundCrystals.size}/${CRYSTALS.length})`]];
  const tabEls = tabs.map(([id, label]) => h('button', {
    type: 'button',
    'aria-pressed': String(id === tab),
    onclick: () => {
      tab = id;
      tabEls.forEach((b, i) => b.setAttribute('aria-pressed', String(tabs[i][0] === tab)));
      sfx('tap');
      drawGrid();
    },
  }, label));

  const drawGrid = () => {
    if (tab === 'species') {
      grid.replaceChildren(...SPECIES.map((sp) => {
        const seen = foundSpecies.has(sp.id);
        const cv = renderSpeciesCardCanvas(sp);
        if (!seen) cv.style.filter = 'brightness(0.18) contrast(1.1)';
        const st = STOPS.find((x) => x.id === sp.stop);
        return h('button', {
          type: 'button',
          class: `snap-tile ${seen ? 'seen' : ''}`,
          onclick: () => {
            if (!seen) {
              sfx('tap');
              toast(`Visit ${st.name} during ${sp.active === 'night' ? 'Night' : 'Day'} to spot this species!`);
              return;
            }
            sfx('page');
            modal(sp.name,
              h('img', { src: cv.toDataURL('image/webp', 0.85), alt: sp.name, style: 'width:100%;border-radius:14px;margin-bottom:10px' }),
              h('p', h('strong', `${st.name} · ${sp.active === 'night' ? 'Nocturnal' : 'Daytime'}`)),
              h('p', sp.fact),
              h('div', { class: 'row' }, sayButton(() => `${sp.name}. ${sp.fact}`)),
            );
          },
        }, cv, h('span', seen ? sp.name : '???'), h('small', `${st.short} · ${sp.active}`));
      }));
    } else {
      grid.replaceChildren(...CRYSTALS.map((cr) => {
        const got = foundCrystals.has(cr.id);
        const cv = h('canvas', { width: 160, height: 110 });
        const c = cv.getContext('2d');
        c.fillStyle = '#3b2416'; c.fillRect(0, 0, 160, 110);
        c.fillStyle = got ? cr.color : '#695547';
        for (let i = 0; i < 7; i++) {
          const a = (i / 7) * Math.PI * 2;
          c.save(); c.translate(80, 56); c.rotate(a);
          c.beginPath(); c.ellipse(14, 0, 16, 7, 0, 0, Math.PI * 2); c.fill();
          c.restore();
        }
        const st = STOPS.find((x) => x.id === cr.stop);
        return h('button', {
          type: 'button',
          class: `snap-tile ${got ? 'seen' : ''}`,
          onclick: () => {
            if (!got) {
              sfx('dig');
              toast(`Tap sparkling sand mounds at ${st.name} to dig up this crystal!`);
              return;
            }
            sfx('sparkle');
            modal(cr.name, h('p', cr.fact), h('div', { class: 'row' }, sayButton(() => `${cr.name}. ${cr.fact}`)));
          },
        }, cv, h('span', got ? cr.name : 'Buried Crystal'), h('small', st.short));
      }));
    }
  };
  drawGrid();
  modal('Caravan Field Guide',
    h('p', 'Toggle between Day and Night across all four caravan stops to spot 16 desert plants & animals, and tap shimmering sand mounds to unearth 6 crystals!'),
    h('div', { class: 'book-tabs' }, tabEls),
    grid,
  );
}

const hud = h('div', { class: 'oasis-hud' },
  h('div', { class: 'hud-group' }, countPill, nightBtn),
  h('div', { class: 'hud-group' },
    button('Save Map', saveOasisMap, { class: 'btn soft' }),
    button('Field Guide', openFieldGuide, { class: 'btn' }),
  ),
);

const stopBtns = STOPS.map((st, i) => h('button', {
  type: 'button',
  class: 'stop-btn',
  'aria-pressed': String(i === 0),
  onclick: () => {
    stopIdx = i;
    stopBtns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
    sfx('whoosh');
    toast(`${st.name} — ${st.blurb}`);
  },
}, st.short));

const dock = h('div', { class: 'stop-dock' }, stopBtns);
view.append(hud, card, dock);
pad(view, ['left', 'right'], ['up', 'down']);

if (location.hash.startsWith('#open/')) {
  const id = location.hash.slice(6);
  api(`made/${id}`).then((m) => {
    if (m?.thumb) {
      modal(m.title || 'Saved Oasis Map', h('img', { src: m.thumb, alt: m.title, style: 'width:100%;border-radius:14px' }));
    }
  }).catch(() => {});
}

// ---------- SCENE DRAWING
function lerpCol(a, b, f) {
  const pa = [parseInt(a.slice(1, 3), 16), parseInt(a.slice(3, 5), 16), parseInt(a.slice(5, 7), 16)];
  const pb = [parseInt(b.slice(1, 3), 16), parseInt(b.slice(3, 5), 16), parseInt(b.slice(5, 7), 16)];
  return `rgb(${Math.round(pa[0] + (pb[0] - pa[0]) * f)},${Math.round(pa[1] + (pb[1] - pa[1]) * f)},${Math.round(pa[2] + (pb[2] - pa[2]) * f)})`;
}

function drawDesertScene(c, w, hh, st) {
  const sg = c.createLinearGradient(0, 0, 0, hh * 0.64);
  sg.addColorStop(0, lerpCol('#2f82c4', '#080e29', nightMix));
  sg.addColorStop(0.55, lerpCol('#f0a95b', '#1b2754', nightMix));
  sg.addColorStop(1, lerpCol('#fce2a4', '#383d6e', nightMix));
  c.fillStyle = sg;
  c.fillRect(0, 0, w, hh);

  // Twinkling desert stars & occasional shooting star at night
  if (nightMix > 0.15) {
    for (const s of stars) {
      const tw = 0.55 + 0.45 * Math.sin(t * 2.5 + s.p);
      c.fillStyle = `rgba(255, 248, 220, ${nightMix * tw})`;
      c.beginPath(); c.arc(s.x * w, s.y * hh, s.r, 0, Math.PI * 2); c.fill();
    }
    if (shooting.life > 0) {
      c.strokeStyle = `rgba(255, 250, 215, ${shooting.life})`; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(shooting.x, shooting.y); c.lineTo(shooting.x - shooting.vx * 0.12, shooting.y - shooting.vy * 0.12); c.stroke();
    }
  }

  // Sun or Crescent Moon
  if (nightMix < 0.55) {
    c.fillStyle = '#fff4b8';
    c.beginPath(); c.arc(w * 0.78, hh * 0.2, 32, 0, Math.PI * 2); c.fill();
  } else {
    c.fillStyle = '#fff5cc';
    c.beginPath(); c.arc(w * 0.78, hh * 0.19, 22, 0, Math.PI * 2); c.fill();
    c.fillStyle = lerpCol('#2f82c4', '#080e29', nightMix);
    c.beginPath(); c.arc(w * 0.78 + 9, hh * 0.17, 19, 0, Math.PI * 2); c.fill();
  }

  // Far dunes / mesas
  c.fillStyle = lerpCol('#c97a3a', '#2b243b', nightMix);
  c.beginPath(); c.moveTo(0, hh * 0.6);
  for (let x = 0; x <= w + 40; x += 40) {
    c.lineTo(x, hh * 0.52 - Math.sin(x * 0.008 + stopIdx * 2) * 24);
  }
  c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();

  // Foreground warm sand dunes
  c.fillStyle = lerpCol('#e8ab58', '#423347', nightMix);
  c.beginPath(); c.moveTo(0, hh * 0.58);
  c.quadraticCurveTo(w * 0.28, hh * 0.5, w * 0.54, hh * 0.6);
  c.quadraticCurveTo(w * 0.8, hh * 0.66, w, hh * 0.56);
  c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();

  // Stop-specific landmark scenery!
  if (st.id === 'arches') {
    // Sculpted Red Sandstone Arch!
    c.fillStyle = lerpCol('#b84d2e', '#4a2530', nightMix);
    c.beginPath();
    c.moveTo(w * 0.26, hh * 0.62);
    c.quadraticCurveTo(w * 0.5, hh * 0.18, w * 0.76, hh * 0.62);
    c.lineTo(w * 0.66, hh * 0.62);
    c.quadraticCurveTo(w * 0.5, hh * 0.34, w * 0.36, hh * 0.62);
    c.closePath(); c.fill();
  } else if (st.id === 'oasis') {
    // Shimmering turquoise oasis pool!
    const pg = c.createRadialGradient(w * 0.5, hh * 0.68, 12, w * 0.5, hh * 0.68, w * 0.26);
    pg.addColorStop(0, lerpCol('#45dce0', '#1e788a', nightMix));
    pg.addColorStop(1, lerpCol('#198799', '#103e52', nightMix));
    c.fillStyle = pg;
    c.beginPath(); c.ellipse(w * 0.5, hh * 0.68, w * 0.26, hh * 0.1, 0, 0, Math.PI * 2); c.fill();
    // Lush green reed fringe
    c.fillStyle = lerpCol('#3c9448', '#1c4d35', nightMix);
    c.beginPath(); c.ellipse(w * 0.5, hh * 0.62, w * 0.16, hh * 0.03, 0, 0, Math.PI * 2); c.fill();
  } else if (st.id === 'camp') {
    // Woven caravan tents + glowing brass lanterns & campfire!
    for (const [tx, col] of [[w * 0.24, '#b83c32'], [w * 0.76, '#3b5fa3']]) {
      c.fillStyle = lerpCol(col, '#28264a', nightMix * 0.55);
      c.beginPath(); c.moveTo(tx - 52, hh * 0.62); c.lineTo(tx, hh * 0.42); c.lineTo(tx + 52, hh * 0.62); c.closePath(); c.fill();
      c.fillStyle = '#ffd670aa';
      c.beginPath(); c.moveTo(tx - 14, hh * 0.62); c.lineTo(tx, hh * 0.5); c.lineTo(tx + 14, hh * 0.62); c.closePath(); c.fill();
    }
    // Campfire glow
    const fg = c.createRadialGradient(w * 0.5, hh * 0.62, 4, w * 0.5, hh * 0.62, 65 + nightMix * 55);
    fg.addColorStop(0, '#ffcf54cc'); fg.addColorStop(1, 'transparent');
    c.fillStyle = fg; c.beginPath(); c.arc(w * 0.5, hh * 0.62, 120, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ff7b24';
    c.beginPath(); c.moveTo(w * 0.5 - 10, hh * 0.64); c.lineTo(w * 0.5, hh * 0.57 - Math.sin(t * 9) * 4); c.lineTo(w * 0.5 + 10, hh * 0.64); c.fill();
  }
}

function drawCrystalMounds(c, w, hh, st) {
  const list = CRYSTALS.filter((x) => x.stop === st.id);
  for (const cr of list) {
    const cx = cr.x * w, cy = cr.y * hh;
    const got = foundCrystals.has(cr.id);
    c.save();
    c.translate(cx, cy);
    // Small sculpted sand mound
    c.fillStyle = lerpCol('#c7833c', '#544157', nightMix);
    c.beginPath(); c.ellipse(0, 6, 26, 11, 0, Math.PI, 0); c.fill();
    if (got) {
      // Unearthed gleaming desert rose crystal!
      c.fillStyle = cr.color;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        c.save(); c.rotate(a); c.beginPath(); c.ellipse(7, 0, 8, 3.6, 0, 0, Math.PI * 2); c.fill(); c.restore();
      }
    } else {
      // Twinkling hint inviting kid to dig!
      const gl = 0.55 + 0.45 * Math.sin(t * 5 + cr.x * 12);
      c.fillStyle = `rgba(255, 245, 175, ${gl})`;
      c.beginPath(); c.arc(0, -4, 4.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff7d6dd'; c.font = '700 11px Andika, sans-serif'; c.textAlign = 'center';
      c.fillText('Dig crystal!', 0, 20);
    }
    c.restore();
  }
}

function drawTraveler(c) {
  c.save();
  c.translate(traveler.x, traveler.y);
  c.scale(traveler.dir, 1);
  // Desert explorer with sun hat & glowing lantern at night
  c.fillStyle = '#4a3525'; c.fillRect(-6, 7, 4.5, 11); c.fillRect(2, 7, 4.5, 11);
  c.fillStyle = '#f2e2c4'; c.beginPath(); c.roundRect(-10, -11, 20, 20, 7); c.fill();
  c.fillStyle = '#c9493b'; c.fillRect(-10, -10, 20, 5); // scarf
  c.fillStyle = '#d99e73'; c.beginPath(); c.arc(0, -17, 7, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#c98e46'; c.beginPath(); c.ellipse(0, -23, 13, 3.5, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(0, -24, 6.5, Math.PI, 0); c.fill();
  if (nightMix > 0.35) {
    const lg = c.createRadialGradient(13, -4, 2, 13, -4, 48);
    lg.addColorStop(0, `rgba(255, 224, 115, ${nightMix * 0.75})`); lg.addColorStop(1, 'transparent');
    c.fillStyle = lg; c.beginPath(); c.arc(13, -4, 48, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffe57a'; c.beginPath(); c.arc(13, -4, 4, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}

function activeSpeciesHere() {
  const st = STOPS[stopIdx];
  const want = isNight ? 'night' : 'day';
  return SPECIES.filter((s) => s.stop === st.id && s.active === want);
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.35 : dt;
  nightMix += ((isNight ? 1 : 0) - nightMix) * Math.min(1, dt * 3);

  // Occasional shooting star at night
  if (isNight && !calm && shooting.life <= 0 && Math.random() < dt * 0.25) {
    shooting = { x: rnd(w * 0.2, w * 0.85), y: rnd(hh * 0.06, hh * 0.22), vx: rnd(-240, -140), vy: rnd(70, 120), life: 0.75 };
  }
  if (shooting.life > 0) {
    shooting.x += shooting.vx * dt; shooting.y += shooting.vy * dt; shooting.life -= dt;
  }

  // Move caravan explorer
  const sp = 180;
  const kx = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
  const ky = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
  if (kx || ky) {
    traveler.x = clamp(traveler.x + kx * sp * dt, 36, w - 36);
    traveler.y = clamp(traveler.y + ky * sp * dt, hh * 0.56, hh - 88);
    if (kx) traveler.dir = kx > 0 ? 1 : -1;
  }

  const st = STOPS[stopIdx];
  drawDesertScene(c, w, hh, st);
  drawCrystalMounds(c, w, hh, st);

  // Draw active species for current stop & Day/Night cycle
  for (const s of activeSpeciesHere()) {
    const sx = s.x * w, sy = s.y * hh;
    c.save();
    c.translate(sx, sy);
    drawSpecies(c, s, t, isNight);
    if (foundSpecies.has(s.id)) {
      c.fillStyle = '#ffe56b'; c.beginPath(); c.arc(0, -32, 3.8, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  drawTraveler(c);
  fx.draw(c, dt);
}

const S = stage(view, draw);
updateCount();
toast('Explore the caravan stops! Toggle Day/Night to see nocturnal creatures emerge, and tap sparkling mounds to dig crystals.');

S.canvas.addEventListener('pointerdown', (e) => {
  if (cardOpen) return;
  const r = S.canvas.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;

  // 1. Check species tap
  for (const s of activeSpeciesHere()) {
    const sx = s.x * W, sy = s.y * H;
    if (Math.hypot(x - sx, y - sy) < 48) {
      sfx(s.call, { vol: 0.7 });
      const isNew = !foundSpecies.has(s.id);
      if (isNew) {
        foundSpecies.add(s.id);
        save.set('species', [...foundSpecies]);
        sound.win();
      } else {
        sound.good();
      }
      fx.burst(sx, sy, { n: isNew ? 22 : 10, colours: ['#ffd66b', '#ff9e4a', '#7cf5e6'] });
      updateCount();
      showSpeciesCard(s, isNew);
      return;
    }
  }

  // 2. Check crystal digging mound tap
  const st = STOPS[stopIdx];
  for (const cr of CRYSTALS.filter((c) => c.stop === st.id)) {
    const cx = cr.x * W, cy = cr.y * H;
    if (Math.hypot(x - cx, y - cy) < 42) {
      sfx('dig');
      sfx('brush-dust', { vol: 0.6, at: 0.12 });
      const isNew = !foundCrystals.has(cr.id);
      if (isNew) {
        foundCrystals.add(cr.id);
        save.set('crystals', [...foundCrystals]);
        sfx('bone-found', { at: 0.2 });
        sound.win();
      } else {
        sfx('sparkle');
      }
      fx.burst(cx, cy, { n: 26, colours: [cr.color, '#fff5b8', '#ffffff'] });
      fx.words(cx, cy - 18, isNew ? `Found ${cr.name}!` : cr.name, '#fff5b8', 15);
      updateCount();
      modal(isNew ? `Unearthed! ${cr.name}` : cr.name,
        h('p', cr.fact),
        h('div', { class: 'row' }, sayButton(() => `${cr.name}. ${cr.fact}`)),
      );
      return;
    }
  }

  traveler.dir = x >= traveler.x ? 1 : -1;
  traveler.x = clamp(x, 36, W - 36);
  traveler.y = clamp(y, H * 0.56, H - 88);
  sfx('tap', { vol: 0.35 });
  fx.burst(x, y, { n: 6, colours: ['#f2c27a', '#ffe8a8'], speed: 80 });
});
