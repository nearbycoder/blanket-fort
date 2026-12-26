import { h, $, ready, stage, button, save, keep, open as openMade, sound, score, toast, rnd, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { FOODS, STAGE_NAMES, DINOS, drawEgg, drawBabyDino } from './dinos.js';

await ready;

// Declare all state up front (zero TDZ)
const defaultState = () => Object.fromEntries(
  DINOS.map((d) => [d.id, { stage: 0, warmth: 35, cracks: 0, care: 0, muddy: 0 }])
);
let nests = await save.get('nests', null);
if (!nests || typeof nests !== 'object') nests = defaultState();
for (const d of DINOS) {
  if (!nests[d.id]) nests[d.id] = { stage: 0, warmth: 35, cracks: 0, care: 0, muddy: 0 };
}

let activeIdx = await save.get('activeIdx', 0);
if (typeof activeIdx !== 'number' || activeIdx < 0 || activeIdx >= DINOS.length) activeIdx = 0;
let tab = 'care'; // care | nests
let dinoX = 0.5;
let dinoTargetX = 0.5;
let dinoFacing = 1;
let dinoHop = 0;
let eggWobble = 0;
let bubbles = [];
let snack = null;
let pinecone = null;
let t = 0;
let W = 640;
let H = 480;
const fx = sparks();

function curDino() { return DINOS[activeIdx]; }
function curState() { return nests[curDino().id]; }
function persist() {
  save.set('nests', nests);
  save.set('activeIdx', activeIdx);
  const hatchedCount = DINOS.filter((d) => nests[d.id].stage >= 1).length;
  const grownCount = DINOS.filter((d) => nests[d.id].stage >= 3).length;
  score('dino-nursery', hatchedCount * 10 + grownCount * 15).catch(() => null);
}

function addCare(points, msg) {
  const st = curState();
  const d = curDino();
  st.care += points;
  let leveled = false;
  if (st.stage === 1 && st.care >= 40) { st.stage = 2; leveled = true; }
  else if (st.stage === 2 && st.care >= 100) { st.stage = 3; leveled = true; }
  persist();
  if (leveled) {
    sfx('level-up');
    sound.win();
    fx.burst(dinoX * W, H * 0.56, { n: 28, colours: ['#ffd166', '#7ce6a8', '#ff85a2', '#70cfff'], shapes: ['star', 'heart'] });
    toast(`Hooray! ${d.name} grew into a ${STAGE_NAMES[st.stage]}!`, 4200);
  } else if (msg) {
    toast(msg);
  }
  renderTop();
  renderBar();
  renderBody();
}

function warmEgg() {
  const st = curState();
  if (st.stage > 0) return;
  st.warmth = Math.min(100, st.warmth + 24);
  eggWobble = 0.25;
  sfx('sparkle');
  fx.burst(W * 0.5, H * 0.54, { n: 10, colours: ['#ffd166', '#ff9f43'], shapes: ['star'] });
  if (st.warmth >= 100) toast('The fern nest is super toasty! Tap the wobbling egg to help it hatch!');
  persist();
  renderBar();
  renderBody();
}

function tapEgg() {
  const st = curState();
  const d = curDino();
  if (st.stage > 0) return;
  if (st.warmth < 100) {
    st.warmth = Math.min(100, st.warmth + 20);
    eggWobble = 0.22;
    sfx('tap');
    toast('Warming up the fern nest...');
    persist();
    renderBar();
    renderBody();
    return;
  }
  st.cracks += 1;
  eggWobble = 0.42;
  if (st.cracks < 4) {
    sfx('knock');
    fx.burst(W * 0.5, H * 0.55, { n: 10, colours: ['#fff5df', d.spot], shapes: ['dot'] });
    toast(`Tap-tap! The egg wiggles (${st.cracks}/4)...`);
  } else {
    st.stage = 1;
    st.care = 0;
    st.muddy = 25;
    dinoX = 0.5;
    dinoTargetX = 0.5;
    dinoHop = 34;
    sfx('pop');
    setTimeout(() => sfx('giggle'), 180);
    sound.win();
    fx.burst(W * 0.5, H * 0.54, { n: 32, colours: [d.body, d.accent, '#ffd166', '#fff8e6'], shapes: ['star', 'heart'] });
    toast(`Welcome to the nursery, baby ${d.name}!`, 4000);
  }
  persist();
  renderTop();
  renderBar();
  renderBody();
}

function feedDino(foodId) {
  const st = curState();
  const d = curDino();
  if (st.stage === 0) { sfx('tap'); toast('Hatch the egg first before feeding!'); return; }
  const food = FOODS.find((f) => f.id === foodId) ?? FOODS[0];
  const tx = clamp(dinoX + rnd(-0.22, 0.22), 0.2, 0.8);
  snack = { food, x: 0.5, y: 0.2, tx, ty: 0.68, p: 0 };
  dinoTargetX = tx;
  dinoFacing = tx >= dinoX ? 1 : -1;
  sfx('whoosh');
  setTimeout(() => {
    sfx('eat');
    dinoHop = 22;
    const bonus = d.fav === foodId ? 18 : 10;
    st.muddy = Math.min(100, st.muddy + 15);
    fx.burst(tx * W, H * 0.62, { n: 14, colours: [food.color, '#ff85a2', '#ffd166'], shapes: ['heart'] });
    addCare(bonus, d.fav === foodId ? `${d.name} LOVES ${food.name}! (+${bonus} growth)` : `Yum! ${d.name} munched the ${food.name}!`);
    snack = null;
  }, 460);
}

function startBubbleBath() {
  const st = curState();
  if (st.stage === 0) { sfx('tap'); toast('Hatch the egg first for a bubble bath!'); return; }
  sfx('bubbles');
  for (let i = 0; i < 10; i++) {
    bubbles.push({
      x: dinoX * W + rnd(-80, 80),
      y: H * 0.58 + rnd(-55, 35),
      r: rnd(14, 26),
      vy: -rnd(8, 22),
      life: rnd(4, 7),
    });
  }
  if (st.muddy > 0) {
    st.muddy = Math.max(0, st.muddy - 45);
    addCare(14, st.muddy === 0 ? `Squeaky clean! ${curDino().name} sparkles after the bubble bath!` : 'Pop the floating soap bubbles for extra splashes!');
  } else {
    addCare(8, 'Splashy bubble bath time! Tap the bubbles to pop them!');
  }
}

function tossPinecone(targetNormX = null) {
  const st = curState();
  if (st.stage === 0) { sfx('tap'); toast('Hatch the egg first to play pinecone fetch!'); return; }
  const tx = targetNormX !== null ? clamp(targetNormX, 0.14, 0.86) : (dinoX < 0.5 ? rnd(0.62, 0.84) : rnd(0.16, 0.38));
  pinecone = { sx: dinoX, tx, p: 0, returning: false };
  sfx('bounce');
  dinoTargetX = tx;
  dinoFacing = tx >= dinoX ? 1 : -1;
}

async function keepDinoPortrait() {
  const d = curDino();
  const st = curState();
  if (st.stage === 0) {
    sfx('bad');
    toast('Hatch your baby dino first so we can take a portrait in its fern nest!');
    return;
  }
  sfx('camera');
  const cv = h('canvas', { width: 320, height: 320 });
  const c = cv.getContext('2d');
  const bg = c.createLinearGradient(0, 0, 0, 320);
  bg.addColorStop(0, '#9be0b0');
  bg.addColorStop(1, '#4b995e');
  c.fillStyle = bg; c.fillRect(0, 0, 320, 320);
  // Cozy nest in portrait
  c.fillStyle = '#8c5a30'; c.beginPath(); c.ellipse(160, 228, 108, 28, 0, 0, 7); c.fill();
  drawBabyDino(c, d, 160, 168, st.stage, 0, 0, 1, 0.8);
  c.fillStyle = '#fffaf0';
  c.fillRect(20, 266, 280, 38);
  c.fillStyle = '#24472c'; c.font = 'bold 16px sans-serif'; c.textAlign = 'center';
  c.fillText(`${d.name} · ${STAGE_NAMES[st.stage]}`, 160, 290);
  const thumb = cv.toDataURL('image/png');
  await keep('dinonest', {
    title: `${d.name} (${STAGE_NAMES[st.stage]})`,
    thumb,
    data: { dinoId: d.id, stage: st.stage },
  });
}

async function openPortraits() {
  const m = await openMade('dinonest');
  if (!m?.data?.dinoId) return;
  const idx = DINOS.findIndex((d) => d.id === m.data.dinoId);
  if (idx >= 0) {
    activeIdx = idx;
    sfx('page');
    renderTop(); renderBar(); renderBody();
  }
}

// ---------------- Layout ----------------
const topBar = h('div', { class: 'dn-top' });
const barEl = h('div', { class: 'dn-bar' });
const stageEl = h('div', { class: 'dn-stage' }, topBar, barEl);
const tabsEl = h('div', { class: 'dn-tabs' });
const bodyEl = h('div', { class: 'dn-body' });
const footEl = h('div', { class: 'dn-foot' });
const panelEl = h('aside', { class: 'dn-panel' }, tabsEl, bodyEl, footEl);
$('#main').append(h('div', { class: 'dn-shell' }, stageEl, panelEl));

function renderTop() {
  const hatched = DINOS.filter((d) => nests[d.id].stage >= 1).length;
  const grown = DINOS.filter((d) => nests[d.id].stage >= 3).length;
  topBar.replaceChildren(
    h('span', { class: 'dn-pill' }, h('b', `${hatched}/12`), 'Hatched'),
    h('span', { class: 'dn-pill' }, h('b', `${grown}/12`), 'Grown'),
    button('Next Nest ▶', () => { activeIdx = (activeIdx + 1) % DINOS.length; bubbles = []; pinecone = null; sfx('page'); renderTop(); renderBar(); renderBody(); }, { class: 'btn soft', style: 'min-height:34px;font-size:.8rem;padding:.2em .68em' }),
  );
}

function renderBar() {
  const d = curDino();
  const st = curState();
  if (st.stage === 0) {
    barEl.replaceChildren(
      h('span', st.warmth < 100 ? `Warm the ${d.name} egg in its fern nest!` : `Egg is warm! Tap it (${st.cracks}/4) to hatch!`),
      button(st.warmth < 100 ? 'Warm Nest' : 'Tap Egg!', st.warmth < 100 ? warmEgg : tapEgg, { class: 'btn' }),
    );
  } else {
    barEl.replaceChildren(
      h('span', `Tap anywhere in the fern glade to toss a pinecone for ${d.name}!`),
      button('Toss Pinecone', () => tossPinecone(), { class: 'btn' }),
    );
  }
}

function renderTabs() {
  tabsEl.replaceChildren(
    button('Nursery Care', () => { tab = 'care'; sfx('tick'); renderTabs(); renderBody(); }, { 'aria-pressed': String(tab === 'care') }),
    button('12 Dino Nests', () => { tab = 'nests'; sfx('page'); renderTabs(); renderBody(); }, { 'aria-pressed': String(tab === 'nests') }),
  );
}

function renderBody() {
  if (tab === 'nests') {
    bodyEl.replaceChildren(
      h('div', { class: 'nest-grid' },
        ...DINOS.map((d, i) => {
          const st = nests[d.id];
          return h('button', {
            type: 'button',
            class: 'nest-btn' + (st.stage > 0 ? ' hatched' : '') + (i === activeIdx ? ' current' : ''),
            onclick: () => { activeIdx = i; tab = 'care'; bubbles = []; pinecone = null; sfx('tick'); renderTabs(); renderTop(); renderBar(); renderBody(); },
          },
            h('strong', d.name),
            h('small', STAGE_NAMES[st.stage]),
          );
        }),
      ),
    );
    return;
  }

  const d = curDino();
  const st = curState();
  const favFood = FOODS.find((f) => f.id === d.fav);

  if (st.stage === 0) {
    bodyEl.replaceChildren(
      h('div', { class: 'dn-card' },
        h('h2', `${d.name} Egg`),
        h('p', d.fact),
        h('div', { class: 'meter-row' },
          h('div', { class: 'meter-label' }, h('span', 'Nest Warmth'), h('span', `${st.warmth}%`)),
          h('div', { class: 'meter-track' }, h('div', { class: 'meter-fill', style: `width:${st.warmth}%;background:#f0a33c` })),
        ),
        h('div', { class: 'care-grid' },
          button('Warm Fern Nest', warmEgg, { class: 'care-btn warm', style: 'grid-column:span 2' }),
          st.warmth >= 100 && button(`Tap to Hatch (${st.cracks}/4)`, tapEgg, { class: 'care-btn hatch' }),
        ),
      ),
    );
    return;
  }

  const growthPct = st.stage >= 3 ? 100 : st.stage === 2 ? clamp((st.care - 40) / 60 * 100, 0, 100) : clamp(st.care / 40 * 100, 0, 100);
  bodyEl.replaceChildren(
    h('div', { class: 'dn-card' },
      h('h2', `${d.name} · ${STAGE_NAMES[st.stage]}`),
      h('p', `${d.fact} Favourite snack: ${favFood.name}!`),
      h('div', { class: 'meter-row' },
        h('div', { class: 'meter-label' }, h('span', st.stage >= 3 ? 'Fully Grown!' : 'Growth Progress'), h('span', `${Math.round(growthPct)}%`)),
        h('div', { class: 'meter-track' }, h('div', { class: 'meter-fill', style: `width:${growthPct}%;background:#47b368` })),
      ),
      h('div', { class: 'meter-row' },
        h('div', { class: 'meter-label' }, h('span', 'Clean & Sparkly'), h('span', `${100 - st.muddy}%`)),
        h('div', { class: 'meter-track' }, h('div', { class: 'meter-fill', style: `width:${100 - st.muddy}%;background:#4da3e0` })),
      ),
    ),
    h('div', { class: 'care-grid' },
      ...FOODS.map((f) => h('button', {
        type: 'button', class: 'care-btn',
        onclick: () => feedDino(f.id),
      }, `Feed ${f.name}${d.fav === f.id ? ' ★' : ''}`, h('small', f.blurb))),
      h('button', { type: 'button', class: 'care-btn', onclick: startBubbleBath }, 'Bubble Bath', h('small', st.muddy > 0 ? 'Wash muddy spots!' : 'Splashy bubbles!')),
      h('button', { type: 'button', class: 'care-btn', style: 'grid-column:span 2', onclick: () => tossPinecone() }, 'Play Pinecone Fetch', h('small', 'Watch your baby dino chase & return it!')),
    ),
  );
}

function renderFoot() {
  footEl.replaceChildren(
    button('Keep Portrait', keepDinoPortrait, { class: 'btn keep' }),
    button('My Dinos', openPortraits, { class: 'btn soft' }),
  );
}

// ---------------- Live Prehistoric Fern Nursery Canvas ----------------
function drawNursery(c, w, hh, dt) {
  W = w; H = hh;
  t += dt;
  if (eggWobble > 0) eggWobble = Math.max(0, eggWobble - dt * 1.4);
  if (dinoHop > 0) dinoHop = Math.max(0, dinoHop - dt * 75);

  const d = curDino();
  const st = curState();

  // Move baby dino smoothly toward target
  if (st.stage > 0) {
    const dx = dinoTargetX - dinoX;
    if (Math.abs(dx) > 0.01) {
      dinoX += Math.sign(dx) * Math.min(Math.abs(dx), dt * 0.45);
      if (dinoHop < 3 && !calm) dinoHop = 9;
    }
  }

  // Update pinecone fetch arc
  if (pinecone) {
    pinecone.p += dt * 1.5;
    if (!pinecone.returning && pinecone.p >= 1) {
      if (Math.abs(dinoX - pinecone.tx) < 0.07) {
        pinecone.returning = true;
        pinecone.p = 0;
        dinoTargetX = 0.5;
        dinoFacing = 0.5 >= dinoX ? 1 : -1;
        sfx('boing');
        dinoHop = 26;
        st.muddy = Math.min(100, st.muddy + 20);
        fx.burst(dinoX * w, hh * 0.6, { n: 16, colours: ['#ffd166', '#8ef0a8', '#ff85a2'], shapes: ['star'] });
        addCare(14, `${d.name} caught the pinecone and trotted back wagging its tail!`);
      }
    } else if (pinecone.returning && pinecone.p >= 0.9) {
      pinecone = null;
    }
  }

  // Warm prehistoric sky
  const sky = c.createLinearGradient(0, 0, 0, hh * 0.65);
  sky.addColorStop(0, '#78c9c2');
  sky.addColorStop(0.6, '#d9f2cc');
  sky.addColorStop(1, '#fff3cf');
  c.fillStyle = sky; c.fillRect(0, 0, w, hh);

  // Distant gentle volcano & prehistoric ridges
  c.fillStyle = '#5da37b';
  c.beginPath(); c.moveTo(0, hh * 0.6); c.quadraticCurveTo(w * 0.28, hh * 0.36, w * 0.58, hh * 0.56); c.lineTo(w, hh * 0.45); c.lineTo(w, hh); c.lineTo(0, hh); c.closePath(); c.fill();
  c.fillStyle = '#73857a';
  c.beginPath(); c.moveTo(w * 0.68, hh * 0.52); c.lineTo(w * 0.8, hh * 0.26); c.lineTo(w * 0.85, hh * 0.26); c.lineTo(w * 0.96, hh * 0.54); c.closePath(); c.fill();
  // Soft puff of steam from distant peak
  c.fillStyle = 'rgba(255,255,255,0.65)';
  c.beginPath(); c.arc(w * 0.825 + Math.sin(t) * 6, hh * 0.21, 14, 0, 7); c.arc(w * 0.84, hh * 0.17, 11, 0, 7); c.fill();

  // Lush mossy clearing floor
  const grass = c.createLinearGradient(0, hh * 0.52, 0, hh);
  grass.addColorStop(0, '#69ba68');
  grass.addColorStop(1, '#377844');
  c.fillStyle = grass; c.fillRect(0, hh * 0.52, w, hh * 0.48);

  // Giant swaying ferns framing left and right
  for (const side of [-1, 1]) {
    c.save();
    const fx0 = side < 0 ? -10 : w + 10;
    c.translate(fx0, hh * 0.66);
    c.scale(side < 0 ? 1 : -1, 1);
    c.rotate(calm ? 0 : Math.sin(t * 1.4 + side) * 0.04);
    c.fillStyle = '#2d7a42';
    for (let i = 0; i < 6; i++) {
      c.beginPath(); c.ellipse(26 + i * 16, -24 - i * 12, 22, 8, -0.4, 0, 7); c.fill();
    }
    c.restore();
  }

  // Cosy woven fern nest in the clearing
  const nestX = w * 0.5;
  const nestY = hh * 0.65;
  c.fillStyle = '#8c5a30'; c.strokeStyle = '#4a2b12'; c.lineWidth = 3;
  c.beginPath(); c.ellipse(nestX, nestY + 18, 96, 26, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#a87443';
  c.beginPath(); c.ellipse(nestX, nestY + 12, 80, 18, 0, 0, 7); c.fill();

  // Draw egg OR hatched baby dino!
  if (st.stage === 0) {
    const wob = Math.sin(t * 28) * eggWobble + (st.warmth >= 100 && !calm ? Math.sin(t * 6) * 0.06 : 0);
    drawEgg(c, d, nestX, nestY - 22, 48, st.warmth, st.cracks, wob);
  } else {
    drawBabyDino(c, d, dinoX * w, hh * 0.58, st.stage, st.muddy, dinoHop, dinoFacing, t);
  }

  // Flying snack arc
  if (snack) {
    snack.p = Math.min(1, snack.p + dt * 2.2);
    const sx = (snack.x + (snack.tx - snack.x) * snack.p) * w;
    const sy = (snack.y + (snack.ty - snack.y) * snack.p) * hh - Math.sin(snack.p * Math.PI) * 70;
    c.fillStyle = snack.food.color; c.strokeStyle = '#1f3b26'; c.lineWidth = 2;
    c.beginPath(); c.arc(sx, sy, 12, 0, 7); c.fill(); c.stroke();
  }

  // Bouncing pinecone
  if (pinecone && !pinecone.returning) {
    const pp = Math.min(1, pinecone.p);
    const px = (pinecone.sx + (pinecone.tx - pinecone.sx) * pp) * w;
    const py = hh * 0.65 - Math.abs(Math.sin(pp * Math.PI * 2)) * 55 * (1 - pp * 0.4);
    c.fillStyle = '#7d4a21'; c.strokeStyle = '#3b1e0a'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(px, py, 11, 14, 0.3, 0, 7); c.fill(); c.stroke();
  }

  // Floating soap bubbles to pop!
  bubbles = bubbles.filter((b) => (b.life -= dt) > 0);
  for (const b of bubbles) {
    b.y += b.vy * dt;
    b.x += Math.sin(t * 3 + b.r) * 14 * dt;
    c.fillStyle = 'rgba(180, 240, 255, 0.45)';
    c.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    c.lineWidth = 2;
    c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#fff';
    c.beginPath(); c.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, b.r * 0.22, 0, 7); c.fill();
  }

  fx.draw(c, dt);
}

const S = stage(stageEl, drawNursery);
S.canvas.addEventListener('pointerdown', (e) => {
  const r = S.canvas.getBoundingClientRect();
  const px = e.clientX - r.left;
  const py = e.clientY - r.top;
  const st = curState();

  // Pop soap bubbles first!
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    if (Math.hypot(px - b.x, py - b.y) < b.r + 12) {
      bubbles.splice(i, 1);
      sfx('bubble');
      fx.burst(b.x, b.y, { n: 8, colours: ['#b4f0ff', '#fff'], shapes: ['ring', 'dot'] });
      if (st.muddy > 0) {
        st.muddy = Math.max(0, st.muddy - 15);
        persist();
        renderBody();
      }
      return;
    }
  }

  if (st.stage === 0) {
    tapEgg();
  } else if (Math.hypot(px - dinoX * W, py - H * 0.58) < 62) {
    // Pet the baby dino!
    dinoHop = 26;
    sfx('giggle');
    fx.burst(dinoX * W, H * 0.52, { n: 12, colours: ['#ff85a2', '#ffd166'], shapes: ['heart'] });
    addCare(6, `${curDino().name} wags its tail happily at your pats!`);
  } else {
    tossPinecone(px / W);
  }
});

renderTop();
renderBar();
renderTabs();
renderBody();
renderFoot();
