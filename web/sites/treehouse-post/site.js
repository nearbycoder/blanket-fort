import { h, $, ready, stage, drag, button, save, sound, score, toast, keep, open as openMade, api, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { WORLD_W, WORLD_H, LEVELS, CHAPTERS, FREE_LEVEL, CARGO_TYPES, createSim, stepSim } from './levels.js';

await ready;

let solved = await save.get('solved', {}); // { [id]: stars 1..3 }
let view = 'home'; // home | play
let chap = 0;
let level = LEVELS[0];
let rig = { ropes: [], bumpers: [], sails: [] };
let tool = 'rope'; // rope | bumper | sail-right | sail-left | sail-up | erase
let showHint = false;
let sim = null;
let dragFrom = null;
let dragPos = null;
let freeCargo = 'parcel';
let t = 0;
let winModal = null;

// Support opening saved Free Build rig from Backpack
const openMatch = /^#open\/(.+)$/.exec(location.hash);
if (openMatch) {
  try {
    const made = await api('made/' + openMatch[1]);
    if (made?.data?.rig) {
      level = { ...FREE_LEVEL, cargo: made.data.cargo ?? 'parcel' };
      freeCargo = level.cargo;
      rig = made.data.rig;
      view = 'play';
    }
  } catch { /* ignore */ }
}

const fx = sparks();
const root = h('div', { class: 'zp-root' });
$('#main').append(root);

const topBar = h('div', { class: 'zp-top', hidden: true });
const pillsEl = h('div', { class: 'zp-pills' });
const hintBar = h('div', { class: 'zp-hint', hidden: true });
const toolBar = h('div', { class: 'zp-toolbar', hidden: true });
const homeOverlay = h('div', { class: 'zp-overlay' });

root.append(topBar, hintBar, toolBar, homeOverlay);

let S = null;
let scale = 1, offX = 0, offY = 0;

function toWorld(sx, sy) {
  return [(sx - offX) / scale, (sy - offY) / scale];
}

function nearestAnchor(wx, wy, maxD = 34) {
  let best = -1, bd = maxD;
  level.anchors.forEach(([ax, ay], i) => {
    const d = Math.hypot(wx - ax, wy - ay);
    if (d < bd) { bd = d; best = i; }
  });
  return best;
}

function closeWinModal() {
  if (winModal) { winModal.remove(); winModal = null; }
}

function startLevel(lvlObj, keepRig = false) {
  closeWinModal();
  level = lvlObj === FREE_LEVEL ? { ...FREE_LEVEL, cargo: freeCargo } : lvlObj;
  if (!keepRig) rig = { ropes: [], bumpers: [], sails: [] };
  sim = null;
  dragFrom = null;
  showHint = false;
  tool = 'rope';
  view = 'play';
  homeOverlay.hidden = true;
  topBar.hidden = false;
  hintBar.hidden = false;
  toolBar.hidden = false;
  renderHud();
  sfx('open');
}

function goHome() {
  closeWinModal();
  sim = null;
  view = 'home';
  homeOverlay.hidden = false;
  topBar.hidden = true;
  hintBar.hidden = true;
  toolBar.hidden = true;
  renderHome();
}

function launchDelivery() {
  closeWinModal();
  sim = createSim(level, rig);
  sfx('zip');
  renderHud();
}

function stopDelivery() {
  closeWinModal();
  sim = null;
  renderHud();
}

function clearRig() {
  rig = { ropes: [], bumpers: [], sails: [] };
  sim = null;
  sfx('undo');
  renderHud();
}

function countSolved() {
  return Object.keys(solved).length;
}

function totalStars() {
  return Object.values(solved).reduce((a, b) => a + b, 0);
}

function makeThumb() {
  const cv = Object.assign(document.createElement('canvas'), { width: 220, height: 130 });
  const c = cv.getContext('2d');
  c.fillStyle = '#3b7f44'; c.fillRect(0, 0, 220, 130);
  c.strokeStyle = '#f7df9c'; c.lineWidth = 3;
  for (const [a, b] of rig.ropes) {
    const p1 = level.anchors[a], p2 = level.anchors[b];
    if (!p1 || !p2) continue;
    c.beginPath(); c.moveTo(p1[0] * 220 / WORLD_W, p1[1] * 130 / WORLD_H); c.lineTo(p2[0] * 220 / WORLD_W, p2[1] * 130 / WORLD_H); c.stroke();
  }
  return cv.toDataURL('image/webp', 0.85);
}

function renderHud() {
  const isFree = level.id === 0;
  const lim = level.limits;
  const rLeft = lim.ropes - rig.ropes.length;
  const bLeft = lim.bumpers - rig.bumpers.length;
  const sLeft = lim.sails - rig.sails.length;

  pillsEl.replaceChildren(
    h('span', { class: 'zp-pill' }, isFree ? 'Free Build' : `Puzzle ${level.id}/30`, h('b', level.name)),
    h('span', { class: 'zp-pill' }, `Cargo: ${CARGO_TYPES[level.cargo].name}`),
  );

  topBar.replaceChildren(
    pillsEl,
    h('div', { class: 'row', style: 'gap:6px' },
      !sim
        ? button('Send Cargo!', launchDelivery, { class: 'btn' })
        : button('Edit Rig', stopDelivery, { class: 'btn' }),
      !isFree && level.solution && button(showHint ? 'Hide Hint' : 'Hint', () => {
        showHint = !showHint; sfx('twinkle'); renderHud();
      }, { class: 'btn soft' }),
      isFree && button('Save Rig', async () => {
        try {
          await keep('zipline', { data: { rig, cargo: freeCargo }, thumb: makeThumb(), title: 'Canopy Zip-Line' });
          sound.good(); toast('Zip-line rig saved to your backpack!');
        } catch (e) { toast(e.message ?? 'Could not save.'); }
      }, { class: 'btn soft' }),
      button('Clear', clearRig, { class: 'btn soft' }),
      button('Levels', goHome, { class: 'btn soft' }),
    ),
  );

  hintBar.replaceChildren(h('span', sim ? 'Watching delivery... tap Edit Rig anytime to tweak!' : level.hint));

  const tBtn = (id, label, count) => h('button', {
    type: 'button', class: 'tool-btn', 'aria-pressed': String(tool === id),
    onclick: () => { tool = id; sfx('tap'); renderHud(); },
  }, label, count !== null && h('small', String(count)));

  const items = [
    tBtn('rope', 'Rope', rLeft),
    lim.bumpers > 0 && tBtn('bumper', 'Spring Bumper', bLeft),
    lim.sails > 0 && tBtn('sail-right', 'Wind Right', sLeft),
    lim.sails > 0 && tBtn('sail-left', 'Wind Left', sLeft),
    lim.sails > 0 && tBtn('sail-up', 'Wind Up', sLeft),
    tBtn('erase', 'Remove', null),
  ].filter(Boolean);

  if (isFree) {
    items.push(
      button(`Cargo: ${CARGO_TYPES[freeCargo].name}`, () => {
        const keys = Object.keys(CARGO_TYPES);
        freeCargo = keys[(keys.indexOf(freeCargo) + 1) % keys.length];
        level = { ...FREE_LEVEL, cargo: freeCargo };
        sim = null; sfx('pop'); renderHud();
      }, { class: 'tool-btn' }),
    );
  }

  toolBar.replaceChildren(h('div', { class: 'tool-tray' }, ...items));
}

function renderHome() {
  const chLevels = LEVELS.filter((l) => l.chapter === chap);
  homeOverlay.replaceChildren(
    h('div', { class: 'zp-home' },
      h('div', { class: 'zp-head' },
        h('h1', 'Treehouse Zip-Line'),
        h('div', { class: 'row', style: 'gap:8px' },
          h('span', { class: 'zp-pill' }, h('b', `${countSolved()}/30`), 'Delivered'),
          h('span', { class: 'zp-pill' }, h('b', `★ ${totalStars()}`), 'Stars'),
          button('Free Build Playground', () => startLevel(FREE_LEVEL), { class: 'btn' }),
          button('Open Saved Rig', async () => {
            try {
              const p = await openMade('zipline');
              if (p?.data?.rig) {
                freeCargo = p.data.cargo ?? 'parcel';
                rig = p.data.rig;
                startLevel(FREE_LEVEL, true);
              }
            } catch { /* cancelled */ }
          }, { class: 'btn soft' }),
        ),
      ),
      h('div', { class: 'zp-tabs' },
        ...CHAPTERS.map((name, i) => h('button', {
          type: 'button', class: 'zp-tab', 'aria-pressed': String(chap === i),
          onclick: () => { chap = i; sfx('tap'); renderHome(); },
        }, `${i + 1}. ${name}`)),
      ),
      h('div', { class: 'lvl-grid' },
        ...chLevels.map((l) => {
          const st = solved[l.id] ?? 0;
          return h('button', {
            type: 'button', class: 'lvl-card' + (st ? ' done' : ''),
            onclick: () => startLevel(l),
          },
            h('small', `Puzzle ${l.id} · ${CARGO_TYPES[l.cargo].name}`),
            h('b', l.name),
            h('div', { class: 'lvl-stars' }, st ? '★'.repeat(st) + '☆'.repeat(3 - st) : '☆☆☆'),
          );
        }),
      ),
    ),
  );
}

async function onWin() {
  const isFree = level.id === 0;
  const stars = isFree ? 3 : 1 + (sim.conesGot > 0 ? 1 : 0) + (sim.conesGot >= sim.cones.length ? 1 : 0);
  if (!isFree) {
    solved[level.id] = Math.max(solved[level.id] ?? 0, stars);
    save.set('solved', solved);
    await score('treehouse-post', totalStars()).catch(() => null);
  }
  sound.win();
  const next = !isFree ? LEVELS.find((l) => l.id === level.id + 1) : null;
  winModal = h('div', { class: 'win-modal' },
    h('div', { class: 'win-box' },
      h('h2', isFree ? 'Special Delivery!' : 'Parcel Delivered!'),
      h('div', { style: 'font-size:2rem;color:#f0a800;letter-spacing:4px' }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
      h('p', { style: 'margin:0;font-weight:700' }, `${CARGO_TYPES[level.cargo].name} reached the treehouse safely!`),
      h('div', { class: 'row', style: 'justify-content:center' },
        next && button(`Next: ${next.name}`, () => startLevel(next), { class: 'btn big' }),
        button('Tweak Rig', stopDelivery, { class: 'btn soft' }),
        button('All Puzzles', goHome, { class: 'btn soft' }),
      ),
    ),
  );
  root.append(winModal);
}

// ---------------- Canvas Rendering ----------------
function drawTreehouse(c, x, y, isGoal) {
  c.save(); c.translate(x, y);
  // Trunk
  c.fillStyle = '#6f482b'; c.fillRect(-14, 10, 28, WORLD_H - y + 40);
  // Platform
  c.fillStyle = '#99643c'; c.beginPath(); c.roundRect(-38, 4, 76, 14, 5); c.fill();
  // Cabin
  c.fillStyle = isGoal ? '#f2c179' : '#d69c60';
  c.strokeStyle = '#57361d'; c.lineWidth = 2.5;
  c.beginPath(); c.roundRect(-28, -32, 56, 38, 6); c.fill(); c.stroke();
  // Roof
  c.fillStyle = isGoal ? '#d9534f' : '#c96f32';
  c.beginPath(); c.moveTo(-36, -30); c.lineTo(0, -54); c.lineTo(36, -30); c.closePath(); c.fill(); c.stroke();
  // Window or Flag
  c.fillStyle = isGoal ? '#fff4b0' : '#8ed6ff';
  c.beginPath(); c.arc(0, -13, 9, 0, 7); c.fill(); c.stroke();
  if (isGoal) {
    c.fillStyle = '#ffe259';
    c.fillRect(26, -54, 4, 30);
    c.beginPath(); c.moveTo(30, -54); c.lineTo(48, -46); c.lineTo(30, -38); c.closePath(); c.fill();
  }
  c.restore();
}

function drawOwl(c, owl) {
  c.save(); c.translate(owl.x, owl.y);
  // Perch twig
  c.strokeStyle = '#6f482b'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-26, owl.r * 0.72); c.lineTo(26, owl.r * 0.72); c.stroke();
  // Round owl body
  c.fillStyle = '#8b6a54'; c.strokeStyle = '#402c20'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(0, 0, owl.r * 0.85, owl.r * 0.92, 0, 0, 7); c.fill(); c.stroke();
  // Belly
  c.fillStyle = '#e8d7c5';
  c.beginPath(); c.ellipse(0, 6, owl.r * 0.52, owl.r * 0.56, 0, 0, 7); c.fill();
  // Ear tufts
  c.fillStyle = '#735440';
  c.beginPath(); c.moveTo(-14, -14); c.lineTo(-20, -26); c.lineTo(-5, -18); c.fill();
  c.beginPath(); c.moveTo(14, -14); c.lineTo(20, -26); c.lineTo(5, -18); c.fill();
  // Sleepy closed eyes
  c.strokeStyle = '#2d1c12'; c.lineWidth = 2.4;
  for (const s of [-1, 1]) {
    c.beginPath(); c.arc(s * 8, -5, 5, 0.2, Math.PI - 0.2); c.stroke();
  }
  // Beak
  c.fillStyle = '#f5a623';
  c.beginPath(); c.moveTo(-4, 0); c.lineTo(4, 0); c.lineTo(0, 7); c.closePath(); c.fill();
  // Tiny floating Z
  if (!calm) {
    c.fillStyle = '#ffffffcc'; c.font = '700 13px system-ui,sans-serif';
    c.fillText('z', 18, -16 - Math.sin(t * 2 + owl.x) * 4);
  }
  c.restore();
}

function drawCargo(c, x, y, kind, attached) {
  const info = CARGO_TYPES[kind] ?? CARGO_TYPES.parcel;
  c.save(); c.translate(x, y);
  // Pulley hook on top
  c.fillStyle = '#ffd23a'; c.strokeStyle = '#4a3118'; c.lineWidth = 2;
  c.beginPath(); c.arc(0, -16, 6, 0, 7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(0, -10); c.lineTo(0, -2); c.stroke();

  if (kind === 'squirrel') {
    c.fillStyle = '#c46c35'; c.strokeStyle = '#4a2b12'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(-14, -2, 28, 22, 8); c.fill(); c.stroke();
    c.fillStyle = '#f5d2aa'; c.beginPath(); c.arc(0, 9, 8, 0, 7); c.fill();
    c.fillStyle = '#2a180a'; c.beginPath(); c.arc(-4, 7, 1.8, 0, 7); c.arc(4, 7, 1.8, 0, 7); c.fill();
  } else if (kind === 'acorn') {
    c.fillStyle = '#c98842'; c.strokeStyle = '#4a2b12'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(0, 10, 12, 11, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#7c4c24'; c.beginPath(); c.ellipse(0, 1, 14, 6, 0, 0, 7); c.fill(); c.stroke();
  } else if (kind === 'pie') {
    c.fillStyle = '#e8b068'; c.strokeStyle = '#5c3b1e'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(0, 8, 15, 10, 0, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = '#ff6b57'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-9, 6); c.lineTo(9, 10); c.moveTo(-9, 10); c.lineTo(9, 6); c.stroke();
  } else {
    c.fillStyle = info.color; c.strokeStyle = '#4a2b12'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(-14, -2, 28, 22, 4); c.fill(); c.stroke();
    c.fillStyle = info.ribbon; c.fillRect(-3, -2, 6, 22); c.fillRect(-14, 7, 28, 5);
  }
  if (attached) {
    c.strokeStyle = '#ffe259aa'; c.lineWidth = 2;
    c.beginPath(); c.arc(0, -16, 10, 0, 7); c.stroke();
  }
  c.restore();
}

function drawBumper(c, b) {
  c.save(); c.translate(b.x, b.y);
  const sc = 1 + (b.pulse ?? 0) * 0.25;
  c.scale(sc, sc);
  // Stem
  c.fillStyle = '#f5ebd6'; c.strokeStyle = '#4a3520'; c.lineWidth = 2;
  c.beginPath(); c.roundRect(-8, 0, 16, 18, 5); c.fill(); c.stroke();
  // Red spotted mushroom spring cap
  c.fillStyle = '#ff5a5f';
  c.beginPath(); c.ellipse(0, -4, 24, 14, 0, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#fff';
  c.beginPath(); c.arc(-10, -8, 3.5, 0, 7); c.arc(2, -11, 4, 0, 7); c.arc(12, -7, 3, 0, 7); c.fill();
  c.restore();
}

function drawSail(c, s) {
  c.save(); c.translate(s.x, s.y);
  const ang = s.dir === 'right' ? 0 : s.dir === 'left' ? Math.PI : -Math.PI / 2;
  c.rotate(ang);
  // Breeze cone
  const g = c.createLinearGradient(0, 0, 95, 0);
  g.addColorStop(0, '#c8ffea66'); g.addColorStop(1, '#c8ffea00');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(0, -12); c.lineTo(95, -38); c.lineTo(95, 38); c.lineTo(0, 12); c.closePath(); c.fill();
  // Animated breeze streaks
  c.strokeStyle = '#e8fff5cc'; c.lineWidth = 2.2;
  for (let i = -1; i <= 1; i++) {
    const p = ((t * 1.8 + (i + 2) * 0.31) % 1);
    c.beginPath(); c.moveTo(14 + p * 60, i * 12); c.lineTo(32 + p * 60, i * 12); c.stroke();
  }
  // Leaf-fan badge
  c.fillStyle = '#3dc78c'; c.strokeStyle = '#184d35'; c.lineWidth = 2;
  c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#fff';
  c.beginPath(); c.moveTo(-5, -6); c.lineTo(7, 0); c.lineTo(-5, 6); c.closePath(); c.fill();
  c.restore();
}

function drawScene(c, w, hh, dt) {
  t += dt;
  if (view !== 'play') return;

  // Step physics
  if (sim && !sim.done) {
    stepSim(sim, Math.min(dt, 0.025));
    for (const ev of sim.events) {
      if (ev === 'latch') sfx('zip', { rate: 1.25 });
      else if (ev === 'bounce') { sfx('boing'); fx.burst(sim.x, sim.y, { n: 12, colours: ['#ff5a5f', '#fff', '#ffe27a'] }); }
      else if (ev === 'cone') { sfx('coin'); sound.chime(sim.conesGot); fx.burst(sim.x, sim.y, { n: 14, colours: ['#ffe27a', '#fff'] }); }
      else if (ev === 'owl') { sfx('owl'); fx.shake(7); toast('Hoot! Bumped a sleepy owl — tweak your rig and try again!'); }
      else if (ev === 'fall') { sfx('lose-gently'); toast('Fell into the soft moss — adjust your ropes and try again!'); }
      else if (ev === 'win') { fx.burst(sim.x, sim.y, { n: 36, colours: ['#ffe27a', '#8ee3a0', '#fff'] }); onWin(); }
    }
  }

  // Fit 900x520 world neatly with padding for top & bottom bars
  const padTop = 70, padBot = 78;
  const availH = Math.max(200, hh - padTop - padBot);
  scale = Math.min((w - 16) / WORLD_W, availH / WORLD_H);
  offX = (w - WORLD_W * scale) / 2;
  offY = padTop + (availH - WORLD_H * scale) / 2;

  // Canopy background by chapter
  const bgCols = [
    ['#68c6f2', '#b9e8a2'],
    ['#498c7c', '#97cfb8'],
    ['#1f2c5c', '#455b94'],
  ][level.chapter] ?? ['#68c6f2', '#b9e8a2'];
  const bg = c.createLinearGradient(0, 0, 0, hh);
  bg.addColorStop(0, bgCols[0]); bg.addColorStop(1, bgCols[1]);
  c.fillStyle = bg; c.fillRect(0, 0, w, hh);

  c.save();
  fx.before(c);
  c.translate(offX, offY);
  c.scale(scale, scale);

  // Soft background canopy silhouettes
  c.fillStyle = level.chapter === 2 ? '#29396b' : '#3d854455';
  for (let i = 0; i < 6; i++) {
    c.beginPath(); c.arc(90 + i * 155, WORLD_H + 10, 125 + (i % 2) * 30, Math.PI, 0); c.fill();
  }
  if (level.chapter === 2) {
    c.fillStyle = '#fff5b8aa';
    for (let i = 0; i < 26; i++) {
      c.beginPath(); c.arc((i * 89 + 20) % WORLD_W, (i * 53 + 15) % 240, 1.5 + (i % 2), 0, 7); c.fill();
    }
  }

  // Start & Goal treehouses
  drawTreehouse(c, level.start[0], level.start[1], false);
  drawTreehouse(c, level.goal[0], level.goal[1], true);

  // Subtle dotted hint overlay if enabled
  if (showHint && level.solution) {
    c.save();
    c.strokeStyle = '#fff599bb'; c.lineWidth = 4; c.setLineDash([8, 8]);
    for (const [a, b] of level.solution.ropes) {
      const p1 = level.anchors[a], p2 = level.anchors[b];
      c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.stroke();
    }
    c.setLineDash([]);
    for (const b of level.solution.bumpers) {
      c.strokeStyle = '#ff9999cc'; c.lineWidth = 3;
      c.beginPath(); c.arc(b.x, b.y, 24, 0, 7); c.stroke();
    }
    for (const s of level.solution.sails) {
      c.strokeStyle = '#8ef5c8cc'; c.lineWidth = 3;
      c.beginPath(); c.arc(s.x, s.y, 18, 0, 7); c.stroke();
    }
    c.restore();
  }

  // Placed wind sails
  for (const s of rig.sails) drawSail(c, s);

  // Placed ropes
  for (const [a, b] of rig.ropes) {
    const p1 = level.anchors[a], p2 = level.anchors[b];
    if (!p1 || !p2) continue;
    c.strokeStyle = '#5c3b1e'; c.lineWidth = 6.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.stroke();
    c.strokeStyle = '#f5db94'; c.lineWidth = 3.2;
    c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.stroke();
  }

  // Active rope drag line
  if (dragFrom !== null && dragPos) {
    const p1 = level.anchors[dragFrom];
    c.strokeStyle = '#ffe259'; c.lineWidth = 4; c.setLineDash([7, 6]);
    c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(dragPos[0], dragPos[1]); c.stroke();
    c.setLineDash([]);
  }

  // Placed spring bumpers
  for (const b of (sim ? sim.bumpers : rig.bumpers)) drawBumper(c, b);

  // Golden pine cones
  const cones = sim ? sim.cones : level.cones.map(([x, y]) => ({ x, y, got: false }));
  for (const cn of cones) {
    if (cn.got) continue;
    c.save(); c.translate(cn.x, cn.y + Math.sin(t * 3 + cn.x) * 3);
    c.fillStyle = '#ffe25944'; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.fill();
    c.fillStyle = '#e69c24'; c.strokeStyle = '#734500'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(0, 0, 9, 13, 0, 0, 7); c.fill(); c.stroke();
    c.restore();
  }

  // Owls
  for (const owl of level.owls) drawOwl(c, owl);

  // Branch anchors
  level.anchors.forEach(([ax, ay], i) => {
    c.save(); c.translate(ax, ay);
    // Tiny mossy branch stub
    c.fillStyle = '#6f482b'; c.beginPath(); c.roundRect(-16, 4, 32, 8, 4); c.fill();
    c.fillStyle = dragFrom === i ? '#ffe259' : '#fff8e1';
    c.strokeStyle = '#57361d'; c.lineWidth = 3;
    c.beginPath(); c.arc(0, 0, dragFrom === i ? 12 : 9.5, 0, 7); c.fill(); c.stroke();
    c.restore();
  });

  // Cargo basket (either resting at start or running in sim)
  if (sim) drawCargo(c, sim.x, sim.y, level.cargo, Boolean(sim.onRope));
  else drawCargo(c, level.start[0], level.start[1], level.cargo, false);

  fx.draw(c, dt);
  fx.after(c);
  c.restore();
}

S = stage(root, drawScene);

// ---------------- Pointer Rigging Interactions ----------------
drag(S.canvas, {
  down(sx, sy) {
    if (view !== 'play') return false;
    if (sim) { stopDelivery(); return false; }
    const [wx, wy] = toWorld(sx, sy);

    if (tool === 'erase') {
      // Remove bumper or sail or rope near tap
      const bi = rig.bumpers.findIndex((b) => Math.hypot(b.x - wx, b.y - wy) < 34);
      if (bi >= 0) { rig.bumpers.splice(bi, 1); sfx('undo'); renderHud(); return false; }
      const si = rig.sails.findIndex((s) => Math.hypot(s.x - wx, s.y - wy) < 34);
      if (si >= 0) { rig.sails.splice(si, 1); sfx('undo'); renderHud(); return false; }
      const ri = rig.ropes.findIndex(([a, b]) => {
        const p1 = level.anchors[a], p2 = level.anchors[b];
        const dx = p2[0] - p1[0], dy = p2[1] - p1[1], l2 = dx * dx + dy * dy || 1;
        const u = clamp(((wx - p1[0]) * dx + (wy - p1[1]) * dy) / l2, 0, 1);
        return Math.hypot(wx - (p1[0] + u * dx), wy - (p1[1] + u * dy)) < 22;
      });
      if (ri >= 0) { rig.ropes.splice(ri, 1); sfx('undo'); renderHud(); return false; }
      return false;
    }

    if (tool === 'bumper') {
      if (rig.bumpers.length >= level.limits.bumpers) { toast('All spring bumpers placed! Use Remove to move one.'); sfx('bad'); return false; }
      rig.bumpers.push({ x: clamp(wx, 40, WORLD_W - 40), y: clamp(wy, 40, WORLD_H - 30) });
      sfx('boing', { rate: 1.2 }); renderHud(); return false;
    }

    if (tool.startsWith('sail-')) {
      if (rig.sails.length >= level.limits.sails) { toast('All wind sails placed! Use Remove to move one.'); sfx('bad'); return false; }
      const dir = tool.slice(5);
      rig.sails.push({ x: clamp(wx, 40, WORLD_W - 40), y: clamp(wy, 40, WORLD_H - 30), dir });
      sfx('whoosh', { rate: 1.3 }); renderHud(); return false;
    }

    if (tool === 'rope') {
      const idx = nearestAnchor(wx, wy, 40);
      if (idx >= 0) {
        dragFrom = idx;
        dragPos = [wx, wy];
        sfx('tick');
        return true;
      }
    }
    return false;
  },
  move(sx, sy) {
    if (dragFrom !== null) dragPos = toWorld(sx, sy);
  },
  up(sx, sy) {
    if (dragFrom === null) return;
    const [wx, wy] = toWorld(sx, sy);
    const to = nearestAnchor(wx, wy, 42);
    const from = dragFrom;
    dragFrom = null;
    dragPos = null;
    if (to >= 0 && to !== from) {
      const exists = rig.ropes.findIndex(([a, b]) => (a === from && b === to) || (a === to && b === from));
      if (exists >= 0) {
        rig.ropes.splice(exists, 1);
        sfx('undo');
      } else if (rig.ropes.length >= level.limits.ropes) {
        toast('All ropes used! Tap an existing rope with Remove to free one.');
        sfx('bad');
      } else {
        rig.ropes.push([from, to]);
        sfx('stitch');
      }
      renderHud();
    }
  },
});

if (view === 'play') startLevel(level, true);
else renderHome();
