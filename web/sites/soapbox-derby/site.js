import { h, $, ready, save, sound, score, stage, drag, button, keep, open, api, keys, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { BODIES, WHEELS, PAINTS, EXTRAS, defaultCart, cartStats, drawCartSide, drawCartTop, makeCartThumb } from './parts.js';
import { CUPS, HILLS, roadCenterX, buildHillItems } from './hills.js';

await ready;

const main = $('#main');
const view = h('div', { class: 'full' });
main.append(view);

const fx = sparks();

let saved = await save.get('derby', { cart: defaultCart(), best: {} });
let cart = { ...defaultCart(), ...(saved.cart ?? {}) };
let bestHills = saved.best ?? {};
let currentMadeId = null;
let currentMadeTitle = '';

// Check if opened from backpack via #open/<id>
const openMatch = /^#open\/(\d+)$/.exec(location.hash);
if (openMatch) {
  const m = await api(`made/${openMatch[1]}`).catch(() => null);
  if (m?.data) {
    cart = { ...defaultCart(), ...m.data };
    currentMadeId = m.id;
    currentMadeTitle = m.title || '';
  }
}

let mode = 'garage'; // 'garage' | 'hills' | 'race'
let garageCat = 'body';
let selectedCup = 0;
let activeHill = HILLS[0];
let hillData = buildHillItems(activeHill);

// Race state
let race = null;
let pointerSteerX = null;
let time = 0;

// UI Containers
const overlay = h('div', { class: 'overlay' });
const hudLeft = h('div', { class: 'pill' });
const hudRight = h('div', { class: 'pill' });
const btnGarageHud = button('Garage', () => { mode = 'garage'; renderOverlay(); }, { class: 'btn soft' });
const btnHillsHud = button('Hills', () => { mode = 'hills'; renderOverlay(); }, { class: 'btn soft' });
const hud = h('div', { class: 'hud', hidden: true },
  h('div', { class: 'row' }, hudLeft, hudRight),
  h('div', { class: 'row' }, btnHillsHud, btnGarageHud),
);
const jumpBtn = h('button', {
  type: 'button',
  class: 'jumpbtn',
  hidden: true,
  onpointerdown: (e) => { e.preventDefault(); triggerHop(); },
}, 'Hop! ⬆');
const finishBox = h('div', { class: 'finishcard', hidden: true });

view.append(hud, jumpBtn, finishBox, overlay);

function persist() {
  save.set('derby', { cart, best: bestHills });
  let totalPts = 0;
  for (const hl of HILLS) {
    const b = bestHills[hl.id];
    if (b) totalPts += b.stars * 100 + Math.max(0, Math.round((hl.parTime + 8 - b.time) * 12));
  }
  if (totalPts > 0) score('soapbox-derby', totalPts);
}

// Garage preview canvas
const previewCv = h('canvas', { class: 'preview', width: 320, height: 185 });
const pCtx = previewCv.getContext('2d');

function renderGaragePreview() {
  if (mode !== 'garage') return;
  const w = previewCv.width, hh = previewCv.height;
  const g = pCtx.createLinearGradient(0, 0, 0, hh);
  g.addColorStop(0, '#c6ecff');
  g.addColorStop(0.62, '#eef9ff');
  g.addColorStop(0.62, '#6bc45b');
  g.addColorStop(1, '#4ba243');
  pCtx.fillStyle = g;
  pCtx.fillRect(0, 0, w, hh);

  // Rolling clouds
  pCtx.fillStyle = '#ffffffcc';
  const cx = calm ? 70 : ((time * 18) % (w + 90)) - 45;
  pCtx.beginPath(); pCtx.arc(cx, 38, 16, 0, Math.PI * 2); pCtx.arc(cx + 16, 34, 20, 0, Math.PI * 2); pCtx.arc(cx + 34, 40, 14, 0, Math.PI * 2); pCtx.fill();

  // Road strip under cart
  pCtx.fillStyle = '#8b949e';
  pCtx.fillRect(0, 125, w, 34);
  pCtx.strokeStyle = '#ffe27a';
  pCtx.lineWidth = 3;
  pCtx.setLineDash([14, 14]);
  pCtx.lineDashOffset = calm ? 0 : time * 70;
  pCtx.beginPath(); pCtx.moveTo(0, 142); pCtx.lineTo(w, 142); pCtx.stroke();
  pCtx.setLineDash([]);

  const bob = calm ? 0 : Math.sin(time * 8) * 1.4;
  drawCartSide(pCtx, cart, w / 2, 114 + bob, 1.55, calm ? 0 : time);
}

function renderOverlay() {
  hud.hidden = mode !== 'race';
  jumpBtn.hidden = mode !== 'race';
  finishBox.hidden = true;
  if (mode === 'race') {
    overlay.hidden = true;
    return;
  }
  overlay.hidden = false;

  const doneCount = Object.keys(bestHills).length;
  const header = h('div', { class: 'topbar' },
    h('h1', 'Soapbox Derby'),
    h('div', { class: 'tabs' },
      button('Build Cart', () => { mode = 'garage'; sfx('tap'); renderOverlay(); }, { class: 'btn', 'aria-pressed': mode === 'garage' }),
      button(`Race Hills (${doneCount}/18)`, () => { mode = 'hills'; sfx('tap'); renderOverlay(); }, { class: 'btn', 'aria-pressed': mode === 'hills' }),
    ),
  );

  if (mode === 'garage') {
    const st = cartStats(cart);
    const statBox = h('div', { class: 'statrow' },
      h('div', 'Speed', h('div', { class: 'bar' }, h('i', { style: `width:${st.speed * 10}%` }))),
      h('div', 'Steering', h('div', { class: 'bar' }, h('i', { style: `width:${st.grip * 10}%` }))),
      h('div', 'Jump', h('div', { class: 'bar' }, h('i', { style: `width:${st.jump * 10}%` }))),
    );

    const leftCard = h('div', { class: 'card' },
      previewCv,
      statBox,
      h('div', { class: 'row', style: 'justify-content:center' },
        button('Race the Hills! ▶', () => { mode = 'hills'; sfx('go'); renderOverlay(); }, { class: 'btn big', style: 'min-height:54px;font-size:1.25rem;width:100%' }),
      ),
      h('div', { class: 'row', style: 'justify-content:center' },
        button('Keep in Backpack', async () => {
          const thumb = makeCartThumb(cart);
          const r = await keep('soapbox', { data: { ...cart }, thumb, id: currentMadeId, title: currentMadeTitle || `${PAINTS[cart.paint].name} ${BODIES[cart.body].name}` });
          if (r) { currentMadeId = r.id; currentMadeTitle = r.title; }
        }, { class: 'btn soft' }),
        button('Open Saved', async () => {
          const m = await open('soapbox');
          if (m?.data) {
            cart = { ...defaultCart(), ...m.data };
            currentMadeId = m.id;
            currentMadeTitle = m.title || '';
            persist();
            sfx('open');
            renderOverlay();
          }
        }, { class: 'btn soft' }),
        button('Surprise Me!', () => {
          cart = {
            body: Math.floor(Math.random() * BODIES.length),
            wheel: Math.floor(Math.random() * WHEELS.length),
            paint: Math.floor(Math.random() * PAINTS.length),
            extra: Math.floor(Math.random() * EXTRAS.length),
          };
          persist();
          sfx('shuffle');
          renderOverlay();
        }, { class: 'btn soft' }),
      ),
    );

    const cats = [
      ['body', 'Bodies (12)', BODIES],
      ['wheel', 'Wheels (12)', WHEELS],
      ['paint', 'Paints (12)', PAINTS],
      ['extra', 'Extras (12)', EXTRAS],
    ];
    const activeList = cats.find((c) => c[0] === garageCat)[2];
    const rightCard = h('div', { class: 'card' },
      h('div', { class: 'cat-tabs' }, cats.map(([k, label]) =>
        h('button', {
          type: 'button',
          'aria-pressed': garageCat === k,
          onclick: () => { garageCat = k; sfx('tap'); renderOverlay(); },
        }, label),
      )),
      h('div', { class: 'partgrid' }, activeList.map((item, idx) =>
        h('button', {
          type: 'button',
          class: 'part',
          'aria-pressed': cart[garageCat] === idx,
          onclick: () => {
            cart[garageCat] = idx;
            persist();
            sfx('piece-place');
            renderOverlay();
          },
        },
          garageCat === 'paint' ? h('span', { class: 'swatch', style: `background:linear-gradient(90deg,${item.base} 55%,${item.accent} 55%)` }) : null,
          garageCat === 'wheel' ? h('span', { class: 'swatch', style: `background:linear-gradient(90deg,${item.tire} 40%,${item.rim} 40% 75%,${item.hub} 75%)` }) : null,
          h('span', item.name),
        ),
      )),
    );

    overlay.replaceChildren(h('div', { class: 'shell' }, header, h('div', { class: 'garage' }, leftCard, rightCard)));
  } else {
    // Hill selector
    const cupBtns = CUPS.map((c, ci) => {
      const doneInCup = HILLS.filter((hl) => hl.cup === ci && bestHills[hl.id]).length;
      return h('button', {
        type: 'button',
        class: 'ctab',
        'aria-pressed': selectedCup === ci,
        onclick: () => { selectedCup = ci; sfx('tap'); renderOverlay(); },
      }, `${c.name} (${doneInCup}/6)`, h('small', c.desc));
    });

    const hillsInCup = HILLS.filter((hl) => hl.cup === selectedCup);
    const cards = hillsInCup.map((hl) => {
      const b = bestHills[hl.id];
      const starsStr = b ? '★'.repeat(b.stars) + '☆'.repeat(3 - b.stars) : '☆☆☆';
      return h('button', {
        type: 'button',
        class: 'hcard',
        onclick: () => startHill(hl),
      },
        h('span', { class: 'stars' }, starsStr),
        h('b', `${hl.index + 1}. ${hl.name}`),
        h('small', b ? `Best: ${b.time.toFixed(1)}s (Par ${hl.parTime}s)` : `Length ${(hl.length / 100).toFixed(0)}m · Par ${hl.parTime}s`),
      );
    });

    overlay.replaceChildren(h('div', { class: 'shell' },
      header,
      h('div', { class: 'card' },
        h('div', { class: 'cuptabs' }, cupBtns),
        h('div', { class: 'hillgrid' }, cards),
      ),
    ));
  }
}

function startHill(hill) {
  activeHill = hill;
  hillData = buildHillItems(hill);
  const st = cartStats(cart);
  race = {
    z: 0,
    x: 0, // lateral offset from road center (-1..+1+ units, in pixels)
    vx: 0,
    speed: 190,
    baseMax: 340 + st.speed * 13,
    grip: 420 + st.grip * 32,
    jumpPower: 310 + st.jump * 16,
    airH: 0,
    vz: 0,
    boostT: 0,
    bonkT: 0,
    elapsed: 0,
    starsGot: 0,
    jumpsDone: 0,
    done: false,
    tilt: 0,
  };
  pointerSteerX = null;
  mode = 'race';
  renderOverlay();
  sfx('go');
}

function triggerHop() {
  if (!race || race.done || race.airH > 4) return;
  race.vz = race.jumpPower * 0.72;
  race.jumpsDone++;
  sfx('jump');
}

function finishRace() {
  race.done = true;
  const t = race.elapsed;
  let stars = 1;
  if (t <= activeHill.parTime + 3.5 || race.starsGot >= Math.ceil(activeHill.stars * 0.5)) stars = 2;
  if (t <= activeHill.parTime + 0.5 && race.starsGot >= Math.ceil(activeHill.stars * 0.45)) stars = 3;
  const prev = bestHills[activeHill.id];
  if (!prev || stars > prev.stars || (stars === prev.stars && t < prev.time)) {
    bestHills[activeHill.id] = { stars, time: Number(t.toFixed(2)) };
  }
  persist();
  sound.win();

  const nextHill = HILLS[activeHill.index + 1];
  finishBox.replaceChildren(h('div', { class: 'in' },
    h('h2', `${activeHill.name} Finished!`),
    h('div', { style: 'font-size:2.2rem;color:#e69600;letter-spacing:6px' }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
    h('p', `Time: ${t.toFixed(1)}s (Par ${activeHill.parTime}s) · Stars: ${race.starsGot}/${activeHill.stars}`),
    h('div', { class: 'row', style: 'justify-content:center' },
      nextHill && button(`Next: ${nextHill.name} ▶`, () => startHill(nextHill), { class: 'btn big', style: 'min-height:52px;font-size:1.15rem' }),
      button('Race Again', () => startHill(activeHill), { class: 'btn soft' }),
      button('All Hills', () => { mode = 'hills'; renderOverlay(); }, { class: 'btn soft' }),
    ),
  ));
  finishBox.hidden = false;
}

// Main stage loop
const st = stage(view, (ctx, w, hh, dt) => {
  time += dt;
  if (mode === 'garage') renderGaragePreview();
  if (mode !== 'race' || !race) {
    ctx.clearRect(0, 0, w, hh);
    return;
  }

  // Physics update
  if (!race.done) {
    race.elapsed += dt;
    if (race.boostT > 0) race.boostT = Math.max(0, race.boostT - dt);
    if (race.bonkT > 0) race.bonkT = Math.max(0, race.bonkT - dt);

    // Steering input: keyboard or pointer drag
    let steer = 0;
    if (keys.has('left')) steer -= 1;
    if (keys.has('right')) steer += 1;
    if (pointerSteerX !== null) {
      const roadScreenCenter = w / 2;
      const desiredOffset = clamp((pointerSteerX - roadScreenCenter) * 1.15, -activeHill.roadW * 0.56, activeHill.roadW * 0.56);
      const diff = desiredOffset - race.x;
      steer = clamp(diff / 44, -1, 1);
    }

    // Gentle centrifugal pull on curves
    const cNow = roadCenterX(activeHill, race.z);
    const cNext = roadCenterX(activeHill, race.z + 20);
    const curveSlope = (cNext - cNow) / 20;

    race.vx += (steer * race.grip - curveSlope * race.speed * 0.14) * dt;
    race.vx *= Math.exp(-5.5 * dt);
    race.x += race.vx * dt;
    race.tilt = clamp(race.vx / 480, -0.35, 0.35);

    // Off-road grass drag
    const halfR = activeHill.roadW / 2;
    const offRoad = Math.abs(race.x) > halfR - 14;
    race.x = clamp(race.x, -halfR - 28, halfR + 28);

    // Forward speed
    const targetSp = (race.boostT > 0 ? race.baseMax * 1.42 : offRoad && race.airH <= 2 ? race.baseMax * 0.65 : race.baseMax);
    race.speed += (targetSp - race.speed) * Math.min(1, dt * (race.boostT > 0 ? 5.5 : 2.6));
    race.z += race.speed * dt;

    // Vertical jump physics
    if (race.airH > 0 || race.vz > 0) {
      race.airH += race.vz * dt;
      race.vz -= 780 * dt;
      if (race.airH <= 0) {
        race.airH = 0;
        race.vz = 0;
        sfx('land');
        fx.burst(w / 2 + race.x, hh * 0.72, { n: 8, colours: ['#fff', '#f0e2c4'], speed: 120, gravity: 150 });
      }
    }

    // Collisions with hill items
    const cartY = hh * 0.72;
    const cartScreenX = w / 2 + race.x;
    for (const it of hillData.items) {
      if (it.hit) continue;
      if (Math.abs(it.z - race.z) > 26) continue;
      const itemOffset = it.lane * (halfR - 22);
      const dx = Math.abs(race.x - itemOffset);
      if (it.kind === 'star' && dx < 34) {
        it.hit = true;
        race.starsGot++;
        sfx('star');
        fx.burst(cartScreenX, cartY - 12, { n: 12, colours: ['#ffd23a', '#fff4a8'], speed: 170 });
      } else if (it.kind === 'boost' && dx < 36 && race.airH < 12) {
        it.hit = true;
        race.boostT = 1.45;
        sfx('power-up');
        fx.words(cartScreenX, cartY - 36, 'ZOOM!', '#ffd23a', 15);
      } else if (it.kind === 'ramp' && dx < 38 && race.airH < 16) {
        it.hit = true;
        race.vz = race.jumpPower;
        race.boostT = Math.max(race.boostT, 0.75);
        race.jumpsDone++;
        sfx('jump');
        fx.words(cartScreenX, cartY - 40, 'BIG AIR!', '#7af0ff', 15);
      } else if (it.kind === 'puddle' && dx < 34 && race.airH < 10) {
        it.hit = true;
        race.speed *= 0.74;
        sfx('splash');
        fx.burst(cartScreenX, cartY, { n: 16, colours: ['#7af0ff', '#fff', '#45b7ff'], speed: 200 });
      } else if (it.kind === 'bale' && dx < 32 && race.airH < 18) {
        it.hit = true;
        race.speed *= 0.62;
        race.bonkT = 0.35;
        race.vx += (race.x >= itemOffset ? 180 : -180);
        sfx('bump');
        fx.shake(5);
        fx.burst(cartScreenX, cartY, { n: 14, colours: ['#ffd23a', '#e3a73b', '#f5e096'], speed: 180 });
      }
    }

    if (race.z >= activeHill.length) finishRace();
  }

  // Update HUD
  const pct = Math.min(100, Math.round((race.z / activeHill.length) * 100));
  hudLeft.replaceChildren(
    h('b', activeHill.name),
    h('span', `${pct}%`),
  );
  hudRight.replaceChildren(
    h('span', `⏱ ${race.elapsed.toFixed(1)}s`),
    h('b', `★ ${race.starsGot}`),
  );

  // Draw downhill scene
  const cup = activeHill.cupInfo;
  ctx.fillStyle = cup.grass;
  ctx.fillRect(0, 0, w, hh);

  fx.before(ctx);
  const cartY = hh * 0.72;
  const viewTopZ = race.z + cartY + 80;
  const viewBotZ = race.z - (hh - cartY) - 60;
  const camCenter = roadCenterX(activeHill, race.z);
  const roadScale = Math.min(1, (w - 40) / (activeHill.roadW + 90));
  const halfR = (activeHill.roadW / 2) * roadScale;

  const zToY = (z) => cartY - (z - race.z);
  const worldToX = (z, latPx) => w / 2 + (roadCenterX(activeHill, z) - camCenter + latPx) * roadScale;

  // Grass stripes
  const step = 48;
  const z0 = Math.floor(viewBotZ / step) * step;
  for (let z = z0; z < viewTopZ; z += step) {
    if (Math.floor(z / step) % 2 === 0) {
      ctx.fillStyle = cup.grass2;
      ctx.fillRect(0, zToY(z + step), w, step);
    }
  }

  // Draw winding road polygon (verge + asphalt)
  const samples = [];
  for (let z = viewBotZ; z <= viewTopZ; z += 22) {
    samples.push([z, worldToX(z, 0), zToY(z)]);
  }
  const drawStrip = (extraW, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (let i = 0; i < samples.length; i++) {
      const x = samples[i][1] - halfR - extraW;
      const y = samples[i][2];
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    for (let i = samples.length - 1; i >= 0; i--) {
      ctx.lineTo(samples[i][1] + halfR + extraW, samples[i][2]);
    }
    ctx.closePath();
    ctx.fill();
  };
  drawStrip(10 * roadScale, cup.verge);
  drawStrip(0, cup.road);

  // Center dashed line
  ctx.strokeStyle = '#ffe68c88';
  ctx.lineWidth = 4 * roadScale;
  ctx.setLineDash([18, 20]);
  ctx.beginPath();
  samples.forEach((s, i) => { if (i === 0) ctx.moveTo(s[1], s[2]); else ctx.lineTo(s[1], s[2]); });
  ctx.stroke();
  ctx.setLineDash([]);

  // Finish banner
  if (activeHill.length >= viewBotZ && activeHill.length <= viewTopZ) {
    const fy = zToY(activeHill.length);
    const fx0 = worldToX(activeHill.length, 0);
    for (let i = -8; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#fff' : '#1d2350';
      ctx.fillRect(fx0 + i * (halfR / 8), fy - 12, halfR / 8, 12);
      ctx.fillStyle = i % 2 === 0 ? '#1d2350' : '#fff';
      ctx.fillRect(fx0 + i * (halfR / 8), fy, halfR / 8, 12);
    }
  }

  // Roadside props
  for (const pr of hillData.props) {
    if (pr.z < viewBotZ || pr.z > viewTopZ) continue;
    const py = zToY(pr.z);
    const px = worldToX(pr.z, pr.side * (activeHill.roadW / 2 + pr.offset));
    if (pr.kind === 'tree') {
      ctx.fillStyle = '#24663b';
      ctx.beginPath(); ctx.arc(px, py, 22 * roadScale, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3ea156';
      ctx.beginPath(); ctx.arc(px - 4, py - 4, 15 * roadScale, 0, Math.PI * 2); ctx.fill();
    } else if (pr.kind === 'cottage') {
      ctx.fillStyle = '#fff5e0';
      ctx.fillRect(px - 22 * roadScale, py - 16 * roadScale, 44 * roadScale, 32 * roadScale);
      ctx.fillStyle = '#c95240';
      ctx.fillRect(px - 25 * roadScale, py - 19 * roadScale, 50 * roadScale, 15 * roadScale);
    } else {
      ctx.fillStyle = pr.color;
      ctx.beginPath(); ctx.arc(px, py, 6 * roadScale, 0, Math.PI * 2); ctx.arc(px + 9, py + 5, 5 * roadScale, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Road items (boosts, ramps, puddles, hay bales, stars)
  for (const it of hillData.items) {
    if (it.z < viewBotZ || it.z > viewTopZ) continue;
    if (it.hit && (it.kind === 'star' || it.kind === 'bale')) continue;
    const iy = zToY(it.z);
    const ix = worldToX(it.z, it.lane * (activeHill.roadW / 2 - 22));
    if (it.kind === 'boost') {
      ctx.fillStyle = '#ffd23a';
      ctx.beginPath();
      ctx.roundRect(ix - 20 * roadScale, iy - 18 * roadScale, 40 * roadScale, 36 * roadScale, 8);
      ctx.fill();
      ctx.strokeStyle = '#e0562b';
      ctx.lineWidth = 4 * roadScale;
      ctx.beginPath();
      ctx.moveTo(ix - 10 * roadScale, iy + 5); ctx.lineTo(ix, iy - 9); ctx.lineTo(ix + 10 * roadScale, iy + 5);
      ctx.stroke();
    } else if (it.kind === 'ramp') {
      ctx.fillStyle = '#b87635';
      ctx.strokeStyle = '#663c14';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(ix - 24 * roadScale, iy - 16 * roadScale, 48 * roadScale, 32 * roadScale, 5);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd23a';
      ctx.fillRect(ix - 22 * roadScale, iy - 14 * roadScale, 44 * roadScale, 6);
    } else if (it.kind === 'puddle') {
      ctx.fillStyle = '#53c6f2cc';
      ctx.beginPath();
      ctx.ellipse(ix, iy, 28 * roadScale, 16 * roadScale, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d4f6ff';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (it.kind === 'bale') {
      ctx.fillStyle = '#e8b948';
      ctx.strokeStyle = '#9c6e18';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(ix - 22 * roadScale, iy - 14 * roadScale, 44 * roadScale, 28 * roadScale, 7);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#8c5320';
      ctx.beginPath(); ctx.moveTo(ix - 8 * roadScale, iy - 14 * roadScale); ctx.lineTo(ix - 8 * roadScale, iy + 14 * roadScale); ctx.moveTo(ix + 8 * roadScale, iy - 14 * roadScale); ctx.lineTo(ix + 8 * roadScale, iy + 14 * roadScale); ctx.stroke();
    } else if (it.kind === 'star') {
      ctx.save();
      ctx.translate(ix, iy);
      if (!calm) ctx.rotate(time * 2.5);
      ctx.fillStyle = '#ffd23a';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5, rr = (i % 2 ? 7 : 15) * roadScale;
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }

  // Speed wind lines when boosting
  if (race.boostT > 0 && !calm) {
    ctx.strokeStyle = '#ffffff66';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 8; i++) {
      const sx = ((i * 173 + time * 40) % w);
      const sy = ((i * 97 + time * 950) % hh);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy + 36); ctx.stroke();
    }
  }

  // Draw player's custom cart!
  const cartDrawX = worldToX(race.z, race.x);
  drawCartTop(ctx, cart, cartDrawX, cartY, race.tilt, race.airH, time);

  fx.after(ctx);
  fx.draw(ctx, dt);
});

// Touch/mouse steering on canvas
drag(st.canvas, {
  down(x) {
    if (mode !== 'race' || !race || race.done) return false;
    pointerSteerX = x;
  },
  move(x) {
    if (mode === 'race') pointerSteerX = x;
  },
  up() {
    pointerSteerX = null;
  },
});

addEventListener('press', (e) => {
  if (mode === 'race' && (e.detail === 'jump' || e.detail === 'up')) triggerHop();
});

renderOverlay();
