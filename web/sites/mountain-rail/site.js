import { h, $, ready, stage, button, save, sound, modal, sayButton, toast, rnd, calm, clamp, keys } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { STOPS, WEATHERS } from './stops.js';

await ready;

const fx = sparks();
let stamps = new Set(await save.get('stamps', []));
let trackPos = await save.get('pos', 0); // 0 .. 17
let throttle = 0; // -1 .. 1
let speed = 0;
let weatherIdx = 0;
let t = 0;
let wheelAngle = 0;
let steam = [];
let snowflakes = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(1.5, 4.2), vx: rnd(-18, -5), vy: rnd(26, 62) }));
let animalReact = 0;
let animalSound = '';
let lastStationBanner = -1;
let W = 900, H = 600;

// ---------- UI
const view = h('div', { class: 'full' });
$('#main').append(view);

const altGauge = h('div', { class: 'gauge' });
const stampGauge = h('div', { class: 'gauge' });
const banner = h('div', { class: 'stop-banner', hidden: true });

const weatherBtn = button(WEATHERS[0].label, () => {
  weatherIdx = (weatherIdx + 1) % WEATHERS.length;
  weatherBtn.textContent = WEATHERS[weatherIdx].label;
  sfx('click-switch');
}, { class: 'btn soft' });

function updateHud() {
  const idx = clamp(Math.floor(trackPos), 0, STOPS.length - 2);
  const frac = trackPos - idx;
  const alt = Math.round(STOPS[idx].alt + (STOPS[idx + 1].alt - STOPS[idx].alt) * frac);
  const nearest = STOPS[Math.round(clamp(trackPos, 0, STOPS.length - 1))];
  altGauge.replaceChildren(
    `${alt} m`,
    h('small', `Near: ${nearest.name} (${Math.round(Math.abs(speed) * 42)} km/h)`),
  );
  stampGauge.replaceChildren(
    `Stamps: ${stamps.size}/${STOPS.length}`,
    h('small', stamps.size === STOPS.length ? 'Summit Master!' : 'Stop at stations to stamp'),
  );
}

function showStationBanner(stop) {
  const has = stamps.has(stop.id);
  banner.hidden = false;
  banner.replaceChildren(
    h('h3', `${stop.name} · ${stop.alt} m`),
    h('p', stop.fact),
    h('div', { class: 'row', style: 'justify-content:center' },
      sayButton(() => `${stop.name}, elevation ${stop.alt} metres. ${stop.fact}`),
      button(has ? 'Stamped!' : 'Stamp Passport', () => {
        if (!stamps.has(stop.id)) {
          stamps.add(stop.id);
          save.set('stamps', [...stamps]);
          sfx('stamp');
          if (stamps.size === STOPS.length) {
            sound.win();
            toast('All 18 Summit Passport stamps collected! You conquered the Alpine Railway!');
          } else {
            sound.good();
            toast(`Stamped ${stop.name}! (${stamps.size}/${STOPS.length})`);
          }
          fx.burst(W * 0.5, H * 0.35, { n: 24, colours: [stop.color, '#ffd66b', '#fff'] });
          updateHud();
          showStationBanner(stop);
        } else {
          sfx('stamp');
          toast(`Already stamped ${stop.name}! Pull throttle to climb onward.`);
        }
      }, { class: has ? 'btn soft' : 'btn' }),
      button('Close', () => { banner.hidden = true; sfx('tap'); }, { class: 'btn soft' }),
    ),
  );
}

function openPassport() {
  sfx('page');
  const grid = h('div', { class: 'passport-grid' });
  const dlg = modal(`Summit Passport (${stamps.size}/${STOPS.length})`,
    h('p', 'Stop at all 18 alpine stations along the cog-wheel climb to collect every circular passport stamp! Tap any station to jump right there.'),
    grid,
  );
  grid.replaceChildren(...STOPS.map((st, i) => {
    const got = stamps.has(st.id);
    return h('button', {
      type: 'button',
      class: `stamp-card ${got ? 'got' : ''}`,
      style: `--sc:${got ? st.color : '#a69884'}`,
      onclick: () => {
        trackPos = i;
        throttle = 0;
        speed = 0;
        throttleInput.value = '0';
        save.set('pos', trackPos);
        dlg.close();
        sfx('whoosh');
        showStationBanner(st);
        updateHud();
      },
    },
      h('div', { class: 'stamp-ring' }, got ? `${st.emblem}\n${st.alt}m` : '???'),
      h('span', st.name),
      h('small', `${st.alt} m · Stop ${i + 1}`),
    );
  }));
}

function pullWhistle() {
  sfx('train-toot', { vol: 0.85 });
  animalReact = 2.4;
  for (let i = 0; i < (calm ? 3 : 9); i++) {
    steam.push({ x: W * 0.45 + rnd(-6, 6), y: H * 0.52, vx: rnd(-35, -10), vy: rnd(-95, -55), r: rnd(6, 13), life: 1.2 });
  }
  const near = STOPS[Math.round(clamp(trackPos, 0, STOPS.length - 1))];
  if (near.wildlife === 'cow') { sfx('cow', { vol: 0.5, at: 0.35 }); animalSound = 'Mooo!'; }
  else if (near.wildlife === 'marmot') { sfx('squeak', { vol: 0.55, at: 0.3 }); animalSound = 'Whee-eet!'; }
  else if (near.wildlife === 'goat') { sfx('sheep', { vol: 0.5, at: 0.35, rate: 1.15 }); animalSound = 'Baa!'; }
  else { sfx('bird', { vol: 0.55, at: 0.3 }); animalSound = 'Chirp!'; }
  fx.words(W * 0.72, H * 0.48, animalSound, '#fff4a8', 16);
}

function ringBell() {
  sfx('bell-bike', { vol: 0.85 });
  animalReact = 2.0;
  const near = STOPS[Math.round(clamp(trackPos, 0, STOPS.length - 1))];
  animalSound = near.wildlife === 'marmot' ? 'Pop up!' : near.wildlife === 'goat' ? 'Hop!' : 'Hello!';
  fx.words(W * 0.7, H * 0.5, animalSound, '#ffe68a', 15);
}

const hud = h('div', { class: 'rail-hud' },
  h('div', { class: 'hud-group' }, altGauge, stampGauge),
  h('div', { class: 'hud-group' }, weatherBtn, button('Passport', openPassport, { class: 'btn' })),
);

const throttleInput = h('input', {
  type: 'range', min: '-100', max: '100', value: '0', 'aria-label': 'Train throttle',
  oninput: () => { throttle = Number(throttleInput.value) / 100; },
});

const cabDock = h('div', { class: 'cab-dock' },
  h('div', { class: 'throttle-box' },
    h('span', { class: 'cab-label' }, 'Throttle'),
    button('−', () => { throttle = clamp(throttle - 0.35, -1, 1); throttleInput.value = String(Math.round(throttle * 100)); sfx('tick'); }, { class: 'btn soft', style: 'min-height:40px;padding:0 12px' }),
    throttleInput,
    button('+', () => { throttle = clamp(throttle + 0.35, -1, 1); throttleInput.value = String(Math.round(throttle * 100)); sfx('tick'); }, { class: 'btn soft', style: 'min-height:40px;padding:0 12px' }),
  ),
  h('div', { class: 'cab-btns' },
    button('Brake', () => { throttle = 0; throttleInput.value = '0'; sfx('close'); }, { class: 'btn brake' }),
    button('Bell', ringBell, { class: 'btn brass' }),
    button('Whistle', pullWhistle, { class: 'btn brass' }),
    button('Station', () => {
      const nearest = STOPS[Math.round(clamp(trackPos, 0, STOPS.length - 1))];
      showStationBanner(nearest);
    }, { class: 'btn' }),
  ),
);

view.append(hud, banner, cabDock);

// ---------- SCENE RENDERING
function currentSky(altFrac) {
  const mode = WEATHERS[weatherIdx].id;
  if (mode === 'sunset' || (mode === 'auto' && altFrac > 0.62 && altFrac < 0.88)) {
    return { top: '#2b245c', mid: '#c95c68', bot: '#ffb973', snowing: altFrac > 0.72, stars: 0.45, sunY: 0.44 };
  }
  if (mode === 'snow' || (mode === 'auto' && altFrac >= 0.72)) {
    return { top: altFrac > 0.88 ? '#152248' : '#4a7099', mid: altFrac > 0.88 ? '#3d5885' : '#8cb3d4', bot: '#d9ecfa', snowing: true, stars: altFrac > 0.88 ? 0.8 : 0, sunY: 0.24 };
  }
  return { top: '#3c90d6', mid: '#88ccf2', bot: '#def5ff', snowing: false, stars: 0, sunY: 0.18 };
}

function drawWildlife(c, kind, x, y, jump) {
  c.save();
  c.translate(x, y - jump);
  if (kind === 'goat') {
    c.fillStyle = '#8a725c';
    c.beginPath(); c.ellipse(0, -10, 14, 9, 0, 0, Math.PI * 2); c.fill();
    c.fillRect(-10, -4, 3.5, 11); c.fillRect(6, -4, 3.5, 11);
    c.beginPath(); c.arc(13, -16, 6, 0, Math.PI * 2); c.fill();
    // Curved ibex horns
    c.strokeStyle = '#3b2c20'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(10, -20, 9, -1.6, 0.2); c.stroke();
  } else if (kind === 'marmot') {
    c.fillStyle = '#9c7244';
    c.beginPath(); c.ellipse(0, -8, 8, 12, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#d4b383';
    c.beginPath(); c.ellipse(2, -7, 4.5, 7, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#222'; c.beginPath(); c.arc(3, -15, 1.5, 0, Math.PI * 2); c.fill();
  } else if (kind === 'cow') {
    c.fillStyle = '#fff';
    c.beginPath(); c.roundRect(-16, -18, 30, 16, 6); c.fill();
    c.fillStyle = '#5c3c24';
    c.beginPath(); c.arc(-5, -12, 5, 0, Math.PI * 2); c.arc(6, -9, 4, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-13, -4, 3.5, 10); c.fillRect(8, -4, 3.5, 10);
    c.beginPath(); c.arc(16, -15, 6.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffd24d'; c.beginPath(); c.arc(13, -9, 2.8, 0, Math.PI * 2); c.fill();
  } else {
    // Soaring alpine eagle / songbird
    const wing = Math.sin(t * 7) * 7;
    c.strokeStyle = '#3d2818'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-14, -28 + wing); c.quadraticCurveTo(-5, -36, 0, -28); c.quadraticCurveTo(5, -36, 14, -28 + wing); c.stroke();
  }
  c.restore();
}

function drawTrain(c, cx, cy, slopeAng, inTunnel) {
  c.save();
  c.translate(cx, cy);
  c.rotate(slopeAng);

  // Headlight glow inside tunnels or dusk
  if (inTunnel) {
    const hg = c.createRadialGradient(84, -24, 6, 150, -24, 150);
    hg.addColorStop(0, '#fff7c2cc');
    hg.addColorStop(1, 'transparent');
    c.fillStyle = hg;
    c.beginPath(); c.moveTo(78, -28); c.lineTo(240, -76); c.lineTo(240, 26); c.lineTo(78, -14); c.closePath(); c.fill();
  }

  // Panoramic passenger coach (behind locomotive)
  c.fillStyle = '#b83228';
  c.beginPath(); c.roundRect(-124, -44, 96, 34, 7); c.fill();
  c.fillStyle = '#f5ecd8';
  c.fillRect(-124, -44, 96, 9);
  // Warm lit windows
  for (let i = 0; i < 4; i++) {
    c.fillStyle = inTunnel ? '#ffe985' : '#cfefff';
    c.beginPath(); c.roundRect(-117 + i * 22, -33, 16, 14, 3); c.fill();
    c.strokeStyle = '#751c16'; c.lineWidth = 1.5; c.stroke();
  }
  // Coupler
  c.fillStyle = '#222'; c.fillRect(-29, -18, 12, 5);

  // Alpine cog-wheel locomotive!
  c.fillStyle = '#d94436';
  c.beginPath(); c.roundRect(-18, -42, 92, 32, 7); c.fill();
  // Cab
  c.fillStyle = '#c43529';
  c.beginPath(); c.roundRect(-16, -62, 36, 26, 5); c.fill();
  c.fillStyle = '#f5c242';
  c.fillRect(-20, -65, 44, 5);
  c.fillStyle = '#ffe985';
  c.beginPath(); c.roundRect(-9, -56, 22, 14, 3); c.fill();
  // Brass boiler rings + funnel + brass bell
  c.fillStyle = '#222b38';
  c.beginPath(); c.roundRect(46, -64, 14, 24, 3); c.fill();
  c.fillStyle = '#f2be38';
  c.fillRect(44, -66, 18, 4);
  c.fillRect(26, -42, 4, 32);
  c.beginPath(); c.arc(32, -46, 5.5, Math.PI, 0); c.fill();
  // Snowplough cowcatcher
  c.fillStyle = '#2c3545';
  c.beginPath(); c.moveTo(74, -12); c.lineTo(88, -6); c.lineTo(74, -24); c.closePath(); c.fill();
  // Brass headlamp
  c.fillStyle = '#fff4a3';
  c.beginPath(); c.arc(76, -30, 5, 0, Math.PI * 2); c.fill();

  // Turning cog wheels!
  for (const wx of [-106, -48, 2, 32, 58]) {
    c.save();
    c.translate(wx, -8);
    c.rotate(wheelAngle);
    c.fillStyle = '#222a38';
    c.beginPath(); c.arc(0, 0, 9.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#ffd24d'; c.lineWidth = 2.2;
    c.beginPath(); c.arc(0, 0, 6.5, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(-6, 0); c.lineTo(6, 0); c.moveTo(0, -6); c.lineTo(0, 6); c.stroke();
    c.restore();
  }
  c.restore();
}

function draw(c, w, hh, dt) {
  W = w; H = hh;
  t += calm ? dt * 0.35 : dt;
  if (animalReact > 0) animalReact = Math.max(0, animalReact - dt);

  // Keyboard throttle nudges
  if (keys.has('right') || keys.has('up')) { throttle = clamp(throttle + dt * 0.9, -1, 1); throttleInput.value = String(Math.round(throttle * 100)); }
  if (keys.has('left') || keys.has('down')) { throttle = clamp(throttle - dt * 0.9, -1, 1); throttleInput.value = String(Math.round(throttle * 100)); }

  // Train physics along the 0..17 track
  const targetSp = throttle * 0.42;
  speed += (targetSp - speed) * Math.min(1, dt * 2.5);
  if (Math.abs(throttle) < 0.04 && Math.abs(speed) < 0.02) speed = 0;

  const prevStopRound = Math.round(trackPos);
  trackPos = clamp(trackPos + speed * dt, 0, STOPS.length - 1);
  if (trackPos === 0 || trackPos === STOPS.length - 1) speed = 0;
  wheelAngle += speed * dt * 26;

  // Save position periodically & show station banner when slowed down right at a station
  const nearIdx = Math.round(trackPos);
  const distToStop = Math.abs(trackPos - nearIdx);
  if (distToStop < 0.14 && Math.abs(speed) < 0.08 && lastStationBanner !== nearIdx) {
    lastStationBanner = nearIdx;
    save.set('pos', nearIdx);
    showStationBanner(STOPS[nearIdx]);
  } else if (distToStop > 0.28 && lastStationBanner === prevStopRound) {
    lastStationBanner = -1;
  }

  // Puff steam when climbing
  if (!calm && Math.abs(speed) > 0.03 && Math.random() < dt * 11) {
    steam.push({ x: w * 0.46, y: hh * 0.56, vx: -speed * 140 - 24, vy: rnd(-55, -28), r: rnd(5, 11), life: 1.1 });
  }
  for (let i = steam.length - 1; i >= 0; i--) {
    const p = steam[i];
    p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 14; p.life -= dt;
    if (p.life <= 0) steam.splice(i, 1);
  }

  const altFrac = trackPos / (STOPS.length - 1);
  const nearStop = STOPS[nearIdx];
  const inTunnel = nearStop.terrain === 'tunnel' && distToStop < 0.34;
  const onViaduct = nearStop.terrain === 'viaduct' && distToStop < 0.38;
  const sky = currentSky(altFrac);

  // Sky gradient
  const sg = c.createLinearGradient(0, 0, 0, hh * 0.72);
  sg.addColorStop(0, sky.top);
  sg.addColorStop(0.55, sky.mid);
  sg.addColorStop(1, sky.bot);
  c.fillStyle = sg;
  c.fillRect(0, 0, w, hh);

  // Stars at high summit / dusk
  if (sky.stars > 0) {
    c.fillStyle = `rgba(255,250,220,${sky.stars})`;
    for (let i = 0; i < 36; i++) {
      const sx = ((i * 137) % 100) / 100 * w;
      const sy = ((i * 71) % 45) / 100 * hh;
      c.beginPath(); c.arc(sx, sy, 1.2 + (i % 3) * 0.6, 0, Math.PI * 2); c.fill();
    }
  }

  // Sun disc
  c.fillStyle = sky.stars > 0.3 ? '#ffd285' : '#fff7c4';
  c.beginPath(); c.arc(w * 0.78, hh * sky.sunY, 34, 0, Math.PI * 2); c.fill();

  // Parallax Alpine Peaks (far)
  const pxFar = trackPos * 90;
  c.fillStyle = altFrac > 0.65 ? '#5b7699' : '#6c8fb0';
  c.beginPath(); c.moveTo(0, hh);
  for (let i = -1; i <= 7; i++) {
    const mx = ((i * 260 - (pxFar % 260)) + 260) % (w + 320) - 160;
    const peakH = hh * (0.28 + ((i * 37) & 3) * 0.05);
    c.lineTo(mx, hh * 0.62);
    c.lineTo(mx + 130, peakH);
    c.lineTo(mx + 260, hh * 0.62);
  }
  c.lineTo(w, hh); c.closePath(); c.fill();

  // Snow caps on far peaks
  c.fillStyle = '#f5fbff';
  for (let i = -1; i <= 7; i++) {
    const mx = ((i * 260 - (pxFar % 260)) + 260) % (w + 320) - 160;
    const peakH = hh * (0.28 + ((i * 37) & 3) * 0.05);
    c.beginPath(); c.moveTo(mx + 130, peakH); c.lineTo(mx + 92, peakH + 54); c.lineTo(mx + 124, peakH + 40); c.lineTo(mx + 168, peakH + 56); c.closePath(); c.fill();
  }

  // Midground foothills / glacier wall
  const hillCol = altFrac > 0.72 ? '#cde3f5' : altFrac > 0.45 ? '#6d7a82' : '#4a8a52';
  c.fillStyle = hillCol;
  c.beginPath(); c.moveTo(0, hh);
  for (let x = 0; x <= w + 32; x += 32) {
    const worldX = x + trackPos * 240;
    c.lineTo(x, hh * 0.64 - Math.sin(worldX * 0.005) * 38 - Math.cos(worldX * 0.011) * 18);
  }
  c.lineTo(w, hh); c.closePath(); c.fill();

  // Alpine pines below timberline
  if (altFrac < 0.6) {
    for (let i = 0; i < 12; i++) {
      const tx = ((i * 115 - (trackPos * 320) % 115) + w + 120) % (w + 120) - 60;
      const ty = hh * 0.65 - (tx / w) * hh * 0.12;
      c.fillStyle = '#245c3c';
      c.beginPath(); c.moveTo(tx, ty - 42); c.lineTo(tx - 16, ty); c.lineTo(tx + 16, ty); c.closePath(); c.fill();
      if (altFrac > 0.35) {
        c.fillStyle = '#f2f9ff';
        c.beginPath(); c.moveTo(tx, ty - 42); c.lineTo(tx - 8, ty - 22); c.lineTo(tx + 8, ty - 22); c.closePath(); c.fill();
      }
    }
  }

  // Sloping mountain track geometry (climbing left to right!)
  const slopeAng = -0.14;
  const trackYAt = (x) => hh * 0.72 + (x - w * 0.44) * Math.tan(slopeAng);

  // Foreground slope OR stone viaduct arches!
  if (onViaduct) {
    // Tall stone viaduct piers & arches over a gorge
    c.fillStyle = '#757882';
    c.beginPath();
    c.moveTo(0, trackYAt(0) + 4);
    c.lineTo(w, trackYAt(w) + 4);
    c.lineTo(w, trackYAt(w) + 26);
    c.lineTo(0, trackYAt(0) + 26);
    c.closePath(); c.fill();
    for (let x = -40; x < w + 80; x += 96) {
      const ox = x - ((trackPos * 420) % 96);
      const ty = trackYAt(ox) + 22;
      c.fillStyle = '#686b75';
      c.fillRect(ox, ty, 24, hh - ty);
      c.strokeStyle = '#8b8e99'; c.lineWidth = 10;
      c.beginPath(); c.arc(ox + 60, ty + 28, 36, Math.PI, 0); c.stroke();
    }
  } else {
    c.fillStyle = altFrac > 0.66 ? '#e8f4fc' : altFrac > 0.45 ? '#6e6a66' : '#4a7f46';
    c.beginPath();
    c.moveTo(0, trackYAt(0) + 8);
    c.lineTo(w, trackYAt(w) + 8);
    c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();
  }

  // Cog-wheel rack rail + sleepers!
  c.strokeStyle = '#3b2c22'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(0, trackYAt(0) + 3); c.lineTo(w, trackYAt(w) + 3); c.stroke();
  c.strokeStyle = '#ffd24d'; c.lineWidth = 3; c.setLineDash([6, 6]);
  c.beginPath(); c.moveTo(0, trackYAt(0) + 1); c.lineTo(w, trackYAt(w) + 1); c.stroke();
  c.setLineDash([]);

  // Draw Station Chalet & Platform Signpost for nearby stop!
  const stopScreenX = w * 0.48 + (nearIdx - trackPos) * 520;
  if (stopScreenX > -160 && stopScreenX < w + 160) {
    const sy = trackYAt(stopScreenX);
    c.save();
    c.translate(stopScreenX, sy);
    // Wooden chalet shelter
    c.fillStyle = '#8c5a34'; c.fillRect(-38, -56, 76, 46);
    c.fillStyle = '#d94436';
    c.beginPath(); c.moveTo(-48, -54); c.lineTo(0, -82); c.lineTo(48, -54); c.closePath(); c.fill();
    if (altFrac > 0.55) {
      c.fillStyle = '#fff';
      c.beginPath(); c.moveTo(-48, -54); c.lineTo(0, -82); c.lineTo(48, -54); c.lineTo(36, -54); c.lineTo(0, -72); c.lineTo(-36, -54); c.closePath(); c.fill();
    }
    // Station signboard
    c.fillStyle = '#fff9ec'; c.beginPath(); c.roundRect(-58, -104, 116, 22, 6); c.fill();
    c.strokeStyle = nearStop.color; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = '#241811'; c.font = '700 11px Andika, sans-serif'; c.textAlign = 'center';
    c.fillText(nearStop.name, 0, -89);
    // Cute wildlife friend near the station that reacts to whistle/bell!
    const hop = animalReact > 0 ? Math.abs(Math.sin(t * 14)) * 16 : 0;
    drawWildlife(c, nearStop.wildlife, 72, -4, hop);
    c.restore();
  }

  // Steam puffs
  for (const p of steam) {
    c.fillStyle = `rgba(255,255,255,${clamp(p.life * 0.75, 0, 0.8)})`;
    c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill();
  }

  // Draw the cog-wheel train right in the heart of the scene
  drawTrain(c, w * 0.44, trackYAt(w * 0.44), slopeAng, inTunnel);

  // Tunnel archway overlay when passing through a rock tunnel!
  if (inTunnel) {
    c.fillStyle = 'rgba(18, 22, 34, 0.62)';
    c.fillRect(0, 0, w, hh * 0.34);
    c.fillStyle = '#2a3040';
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, hh * 0.32);
    c.quadraticCurveTo(w * 0.5, hh * 0.16, 0, hh * 0.32);
    c.closePath(); c.fill();
    // Glowing tunnel lanterns
    for (let i = 1; i <= 5; i++) {
      const lx = ((i * 210 - (trackPos * 450) % 210) + w) % w;
      c.fillStyle = '#ffd66b';
      c.beginPath(); c.arc(lx, hh * 0.28, 5, 0, Math.PI * 2); c.fill();
    }
  }

  // Falling alpine snow
  if (sky.snowing && !inTunnel) {
    c.fillStyle = '#ffffffdd';
    for (const f of snowflakes) {
      if (!calm) {
        f.x = (f.x + (f.vx * dt) / w + 1) % 1;
        f.y = (f.y + (f.vy * dt) / hh) % 1;
      }
      c.beginPath(); c.arc(f.x * w, f.y * hh, f.r, 0, Math.PI * 2); c.fill();
    }
  }

  fx.draw(c, dt);
  updateHud();
}

stage(view, draw);
updateHud();
toast('Slide the throttle or press ▶ to drive the cog-wheel train up the mountain!');
