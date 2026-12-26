import { h, $, ready, save, sound, score, stage, drag, button, keys, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { sparks } from '/shared/scenery.js';
import { W, H, DISTRICTS, ROUTES, buildRouteState } from './routes.js';

await ready;

const main = $('#main');
const view = h('div', { class: 'full' });
main.append(view);

const fx = sparks();
let progress = await save.get('routes', { best: {} });
progress.best ??= {};

let selectedDistrict = 0;
let activeRoute = ROUTES[0];
let state = null;
let boardBox = { x: 0, y: 0, s: 1 };
let pointerTarget = null;
let time = 0;

// HUD & controls
const hudRoute = h('div', { class: 'pill' });
const hudTask = h('div', { class: 'pill' });
const btnMenu = button('Routes', () => openMenu(), { class: 'btn soft' });
const btnRetry = button('Restart', () => startRoute(activeRoute), { class: 'btn soft' });
const hud = h('div', { class: 'hud' },
  h('div', { class: 'row' }, hudRoute, hudTask),
  h('div', { class: 'row' }, btnRetry, btnMenu),
);
const banner = h('div', { class: 'banner' }, 'Arrows or drag to ride · Space or Bell to ask ducks & cats aside!');
const bellBtn = h('button', {
  type: 'button',
  class: 'bellbtn',
  onpointerdown: (e) => { e.preventDefault(); ringBell(); },
}, '🔔 Bell!');
const overlay = h('div', { class: 'titlecard' });
view.append(hud, banner, bellBtn, overlay);

function persistScore() {
  save.set('routes', progress);
  let total = 0;
  for (const r of ROUTES) {
    const b = progress.best[r.id];
    if (b) total += b.stars * 120 + b.polite * 15;
  }
  if (total > 0) score('pizza-delivery', total);
}

function updateHud() {
  if (!state) return;
  const doneCount = state.targets.filter((t) => t.done).length;
  hudRoute.replaceChildren(
    h('b', activeRoute.name),
    h('span', `${doneCount}/${state.targets.length} delivered`),
  );
  const nextHouse = state.targets[state.currentTarget];
  const prompt = !state.carrying
    ? `Pick up ${activeRoute.item} at ${activeRoute.map.shop.label}`
    : `Deliver to ${nextHouse?.name ?? 'Doorstep'}!`;
  hudTask.replaceChildren(
    h('b', state.carrying ? '📦 Carrying' : '🏪 Pick Up'),
    h('span', prompt),
  );
}

function startRoute(route) {
  activeRoute = route;
  document.body.className = route.district.theme === 'morning' ? '' : route.district.theme;
  state = buildRouteState(route);
  pointerTarget = null;
  overlay.hidden = true;
  updateHud();
  sfx('go');
}

function ringBell() {
  if (!overlay.hidden || !state || state.done || state.bellCd > 0) return;
  state.bellCd = 0.45;
  sfx('bell-bike');
  const sc = state.scooter;
  state.bellRings.push({ x: sc.x, y: sc.y, r: 16, maxR: 175, alpha: 1 });

  let movedAny = false;
  for (const cr of state.critters) {
    const d = Math.hypot(cr.x - sc.x, cr.y - sc.y);
    if (d < 185 && cr.aside <= 0) {
      cr.aside = 5.5;
      movedAny = true;
      if (!cr.thanked) {
        cr.thanked = true;
        state.politeCount++;
        const sx = boardBox.x + cr.x * boardBox.s;
        const sy = boardBox.y + cr.y * boardBox.s;
        fx.words(sx, sy - 16, cr.kind === 'duck' ? 'Quack! ♪' : 'Purr! ♪', '#ffd23a', 14);
      }
      sfx(cr.kind === 'duck' ? 'duck' : 'cat', { vol: 0.75 });
    }
  }
  if (movedAny) {
    const sx = boardBox.x + sc.x * boardBox.s;
    const sy = boardBox.y + sc.y * boardBox.s;
    fx.burst(sx, sy, { n: 10, colours: ['#ffd23a', '#fff'], speed: 120, gravity: 40 });
  }
}

function finishRoute() {
  state.done = true;
  let stars = 1;
  if (state.elapsed <= activeRoute.par + 12) stars = 2;
  if (state.elapsed <= activeRoute.par + 3 && state.splashCount <= 2) stars = 3;
  const prev = progress.best[activeRoute.id];
  if (!prev || stars > prev.stars || (stars === prev.stars && state.elapsed < prev.time)) {
    progress.best[activeRoute.id] = { stars, time: Number(state.elapsed.toFixed(1)), polite: state.politeCount };
  }
  persistScore();
  sound.win();

  const nextRoute = ROUTES[activeRoute.index + 1];
  overlay.replaceChildren(h('div', { class: 'in' },
    h('h1', `${activeRoute.name} Complete!`),
    h('div', { style: 'font-size:2.2rem;color:#e69600;letter-spacing:6px;margin-bottom:6px' }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
    h('p', `All ${state.targets.length} deliveries dropped off in ${state.elapsed.toFixed(1)}s! Polite bells: ${state.politeCount} · Puddle splashes: ${state.splashCount}`),
    h('div', { class: 'row', style: 'justify-content:center' },
      nextRoute && button(`Next: ${nextRoute.name} ▶`, () => startRoute(nextRoute), { class: 'btn big' }),
      button('Play Again', () => startRoute(activeRoute), { class: 'btn soft' }),
      button('All Routes', () => openMenu(), { class: 'btn soft' }),
    ),
  ));
  overlay.hidden = false;
}

function openMenu() {
  const doneCount = Object.keys(progress.best).length;
  const dTabs = DISTRICTS.map((d, di) => {
    const c = ROUTES.filter((r) => r.d === di && progress.best[r.id]).length;
    return h('button', {
      type: 'button',
      class: 'dtab',
      'aria-pressed': selectedDistrict === di,
      onclick: () => { selectedDistrict = di; sfx('tap'); openMenu(); },
    }, `${d.name} (${c}/6)`, h('small', d.desc));
  });

  const list = ROUTES.filter((r) => r.d === selectedDistrict).map((r) => {
    const b = progress.best[r.id];
    const stars = b ? '★'.repeat(b.stars) + '☆'.repeat(3 - b.stars) : '☆☆☆';
    return h('button', {
      type: 'button',
      class: 'rcard',
      onclick: () => startRoute(r),
    },
      h('span', { class: 'stars' }, stars),
      h('b', `${r.index + 1}. ${r.name}`),
      h('small', b ? `Best: ${b.time}s · ${r.deliveries} stops` : `${r.deliveries} ${r.item}s · Par ${r.par}s`),
    );
  });

  overlay.replaceChildren(h('div', { class: 'in' },
    h('h1', 'Scooter Post'),
    h('p', `18 cosy village routes (${doneCount}/18 complete). Pick up warm pies & parcels, ring your bicycle bell so ducks & sleepy cats politely step aside, and deliver to glowing doorsteps!`),
    h('div', { class: 'dtabs' }, dTabs),
    h('div', { class: 'rgrid' }, list),
  ));
  overlay.hidden = false;
}

function inRect(x, y, r, pad = 0) {
  return x >= r.x - pad && x <= r.x + r.w + pad && y >= r.y - pad && y <= r.y + r.h + pad;
}

function collideHouse(sc, box) {
  const rad = 14;
  const cx = clamp(sc.x, box.x, box.x + box.w);
  const cy = clamp(sc.y, box.y, box.y + box.h);
  const dx = sc.x - cx, dy = sc.y - cy;
  const d = Math.hypot(dx, dy);
  if (d < rad && d > 1e-4) {
    sc.x = cx + (dx / d) * rad;
    sc.y = cy + (dy / d) * rad;
  }
}

const st = stage(view, (ctx, w, hh, dt) => {
  time += dt;
  const padTop = 64, padBot = 58, padSide = 12;
  const availW = Math.max(100, w - padSide * 2);
  const availH = Math.max(100, hh - padTop - padBot);
  const s = Math.min(availW / W, availH / H);
  boardBox = { x: (w - W * s) / 2, y: padTop + (availH - H * s) / 2, s };

  if (overlay.hidden && state && !state.done) {
    state.elapsed += dt;
    if (state.bellCd > 0) state.bellCd = Math.max(0, state.bellCd - dt);

    const sc = state.scooter;
    let ix = 0, iy = 0;
    if (keys.has('left')) ix -= 1;
    if (keys.has('right')) ix += 1;
    if (keys.has('up')) iy -= 1;
    if (keys.has('down')) iy += 1;

    if (ix === 0 && iy === 0 && pointerTarget) {
      const dx = pointerTarget[0] - sc.x;
      const dy = pointerTarget[1] - sc.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 14) {
        ix = dx / dist;
        iy = dy / dist;
      }
    } else if (ix !== 0 || iy !== 0) {
      const m = Math.hypot(ix, iy);
      ix /= m; iy /= m;
    }

    const onRoad = activeRoute.map.roads.some((r) => inRect(sc.x, sc.y, r, 4));
    let maxSp = onRoad ? 235 : 155;

    // Puddle check
    for (const p of state.puddles) {
      if (p.cd > 0) p.cd = Math.max(0, p.cd - dt);
      if (Math.hypot(sc.x - p.x, sc.y - p.y) < p.r + 8) {
        maxSp *= 0.56;
        if (p.cd <= 0 && Math.hypot(sc.vx, sc.vy) > 55) {
          p.cd = 0.85;
          state.splashCount++;
          sfx('splash', { vol: 0.7 });
          fx.burst(boardBox.x + sc.x * s, boardBox.y + sc.y * s, { n: 12, colours: ['#7af0ff', '#fff'], speed: 150 });
        }
      }
    }

    sc.vx += (ix * maxSp - sc.vx) * Math.min(1, dt * 8);
    sc.vy += (iy * maxSp - sc.vy) * Math.min(1, dt * 8);
    sc.x = clamp(sc.x + sc.vx * dt, 24, W - 24);
    sc.y = clamp(sc.y + sc.vy * dt, 24, H - 24);
    if (Math.hypot(sc.vx, sc.vy) > 15) {
      sc.angle = Math.atan2(sc.vy, sc.vx);
    }

    // Collide with cottage boxes
    collideHouse(sc, activeRoute.map.shop);
    for (const hs of activeRoute.map.houses) collideHouse(sc, hs);

    // Update critters (ducks & sleepy cats)
    for (const cr of state.critters) {
      if (cr.aside > 0) {
        cr.aside = Math.max(0, cr.aside - dt);
        const tx = cr.baseX + (cr.axis === 'x' ? cr.asideDir * 44 : 0);
        const ty = cr.baseY + (cr.axis === 'y' ? cr.asideDir * 44 : 0);
        cr.x += (tx - cr.x) * Math.min(1, dt * 6);
        cr.y += (ty - cr.y) * Math.min(1, dt * 6);
      } else {
        const waddle = cr.kind === 'duck' ? Math.sin(time * 2.2 + cr.phase) * 18 : 0;
        const tx = cr.baseX + (cr.axis === 'x' ? waddle : 0);
        const ty = cr.baseY + (cr.axis === 'y' ? waddle : 0);
        cr.x += (tx - cr.x) * Math.min(1, dt * 4);
        cr.y += (ty - cr.y) * Math.min(1, dt * 4);
      }
      // Gentle bump if still in lane
      const dx = sc.x - cr.x, dy = sc.y - cr.y;
      const d = Math.hypot(dx, dy);
      if (d < 24 && d > 0.1) {
        sc.x = cr.x + (dx / d) * 24;
        sc.y = cr.y + (dy / d) * 24;
        sc.vx *= 0.4; sc.vy *= 0.4;
      }
    }

    // Update bell rings
    for (const br of state.bellRings) {
      br.r += 340 * dt;
      br.alpha = Math.max(0, 1 - br.r / br.maxR);
    }
    state.bellRings = state.bellRings.filter((br) => br.alpha > 0.02);

    // Pickup at shop
    const shopDoor = activeRoute.map.shop.door;
    if (!state.carrying && Math.hypot(sc.x - shopDoor[0], sc.y - shopDoor[1]) < 42) {
      state.carrying = true;
      sfx('pop');
      sfx('good');
      const sx = boardBox.x + shopDoor[0] * s, sy = boardBox.y + shopDoor[1] * s;
      fx.words(sx, sy - 18, `Hot ${activeRoute.item}!`, '#ffd23a', 14);
      fx.burst(sx, sy, { n: 14, colours: ['#ffd23a', '#ff8e72'], speed: 150 });
      updateHud();
    }

    // Deliver at glowing doorstep
    if (state.carrying) {
      const target = state.targets[state.currentTarget];
      if (target && Math.hypot(sc.x - target.door[0], sc.y - target.door[1]) < 42) {
        target.done = true;
        state.carrying = false;
        state.currentTarget++;
        sfx('knock');
        sfx('door');
        sfx('star');
        const sx = boardBox.x + target.door[0] * s, sy = boardBox.y + target.door[1] * s;
        fx.words(sx, sy - 20, 'Delivered! ★', '#7af0ff', 15);
        fx.burst(sx, sy, { n: 20, colours: ['#ffd23a', '#7af0ff', '#ff8fc4'], speed: 190 });
        updateHud();
        if (state.currentTarget >= state.targets.length) {
          finishRoute();
        }
      }
    }
  }

  // Render village
  ctx.clearRect(0, 0, w, hh);
  if (!state) return;

  ctx.save();
  ctx.translate(boardBox.x, boardBox.y);
  ctx.scale(s, s);
  drawVillage(ctx);
  ctx.restore();
  fx.draw(ctx, dt);
});

function drawVillage(ctx) {
  const D = activeRoute.district;
  const M = activeRoute.map;

  // Village lawn card
  ctx.fillStyle = D.grass;
  ctx.beginPath();
  ctx.roundRect(0, 0, W, H, 24);
  ctx.fill();
  ctx.strokeStyle = '#ffffff44';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Village lanes
  ctx.fillStyle = D.road;
  for (const r of M.roads) {
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 18);
    ctx.fill();
  }
  ctx.strokeStyle = '#ffffff40';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([12, 14]);
  for (const r of M.roads) {
    ctx.beginPath();
    if (r.w > r.h) {
      ctx.moveTo(r.x + 20, r.y + r.h / 2); ctx.lineTo(r.x + r.w - 20, r.y + r.h / 2);
    } else {
      ctx.moveTo(r.x + r.w / 2, r.y + 20); ctx.lineTo(r.x + r.w / 2, r.y + r.h - 20);
    }
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Puddles
  for (const p of state.puddles) {
    ctx.fillStyle = '#58c7f2bb';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.r * 1.15, p.r * 0.78, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d8f8ff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Shop (Bakery / Post)
  const sh = M.shop;
  drawCottage(ctx, sh, '#e85a4f', sh.label, !state.carrying);

  // Houses
  const activeTarget = state.carrying ? state.targets[state.currentTarget] : null;
  M.houses.forEach((hs, idx) => {
    const isTarget = activeTarget && activeTarget.name === hs.name;
    drawCottage(ctx, hs, D.roof[idx % D.roof.length], hs.name, isTarget);
  });

  // Glowing objective beacon ring
  const goalPos = !state.carrying ? M.shop.door : activeTarget?.door;
  if (goalPos) {
    const pulse = calm ? 22 : 18 + Math.sin(time * 5) * 6;
    ctx.strokeStyle = !state.carrying ? '#ffd23a' : '#57f2a8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(goalPos[0], goalPos[1], pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = !state.carrying ? '#ffd23a44' : '#57f2a844';
    ctx.fill();
  }

  // Ducks & Sleepy Cats
  for (const cr of state.critters) {
    ctx.save();
    ctx.translate(cr.x, cr.y);
    if (cr.kind === 'duck') {
      // Cute yellow-white village duck
      ctx.fillStyle = '#fff5d1';
      ctx.beginPath(); ctx.ellipse(0, 2, 13, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd23a';
      ctx.beginPath(); ctx.arc(9, -3, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff7b29';
      ctx.beginPath(); ctx.moveTo(14, -4); ctx.lineTo(20, -2); ctx.lineTo(14, 0); ctx.fill();
      ctx.fillStyle = '#1d2350';
      ctx.beginPath(); ctx.arc(10, -5, 1.5, 0, Math.PI * 2); ctx.fill();
    } else {
      // Cozy curled-up ginger cat
      ctx.fillStyle = '#f29c4b';
      ctx.beginPath(); ctx.ellipse(0, 2, 13, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(9, -2, 7, 0, Math.PI * 2); ctx.fill();
      // Ears
      ctx.beginPath(); ctx.moveTo(5, -7); ctx.lineTo(7, -14); ctx.lineTo(10, -8); ctx.fill();
      ctx.beginPath(); ctx.moveTo(10, -8); ctx.lineTo(13, -14); ctx.lineTo(15, -6); ctx.fill();
      // Sleepy eyes or awake eyes
      ctx.strokeStyle = '#1d2350'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(7, -2); ctx.lineTo(10, -2); ctx.moveTo(11, -2); ctx.lineTo(13, -2); ctx.stroke();
      if (cr.aside <= 0 && !calm) {
        ctx.fillStyle = '#fff';
        ctx.font = '700 10px Andika, sans-serif';
        ctx.fillText('z', 14, -12 - (time * 8) % 8);
      }
    }
    ctx.restore();
  }

  // Expanding brass bell sound waves
  for (const br of state.bellRings) {
    ctx.strokeStyle = `rgba(255,214,74,${br.alpha.toFixed(2)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(br.x, br.y, br.r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Player Scooter + Pedal Bunny!
  const sc = state.scooter;
  ctx.save();
  ctx.translate(sc.x, sc.y);
  ctx.rotate(sc.angle);
  // Shadow
  ctx.fillStyle = '#00000033';
  ctx.beginPath(); ctx.ellipse(0, 4, 20, 11, 0, 0, Math.PI * 2); ctx.fill();
  // Wheels
  ctx.fillStyle = '#242b3d';
  ctx.fillRect(-19, -4, 9, 8);
  ctx.fillRect(11, -4, 9, 8);
  // Scooter deck & body
  ctx.fillStyle = '#e85a4f';
  ctx.strokeStyle = '#1d2350';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.roundRect(-16, -9, 32, 18, 8); ctx.fill(); ctx.stroke();
  // Handlebars
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(10, -13); ctx.lineTo(10, 13); ctx.stroke();
  // Delivery box on back (glows warm when carrying!)
  ctx.fillStyle = state.carrying ? '#ffd23a' : '#d6b48a';
  ctx.beginPath(); ctx.roundRect(-16, -8, 12, 16, 3); ctx.fill(); ctx.stroke();
  // Pedal bunny head
  ctx.fillStyle = '#ffd7b5';
  ctx.beginPath(); ctx.arc(2, 0, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3f9fdc';
  ctx.fillRect(-3, -6, 3, 12); // cozy scarf
  ctx.restore();

  // Gentle helper pointer arrow around scooter toward goal
  if (goalPos) {
    const ang = Math.atan2(goalPos[1] - sc.y, goalPos[0] - sc.x);
    const d = Math.hypot(goalPos[0] - sc.x, goalPos[1] - sc.y);
    if (d > 65) {
      ctx.save();
      ctx.translate(sc.x + Math.cos(ang) * 32, sc.y + Math.sin(ang) * 32);
      ctx.rotate(ang);
      ctx.fillStyle = !state.carrying ? '#ffd23a' : '#57f2a8';
      ctx.strokeStyle = '#1d2350';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-5, -7); ctx.lineTo(-5, 7); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }
}

function drawCottage(ctx, box, roofCol, label, highlight) {
  ctx.fillStyle = '#00000028';
  ctx.beginPath(); ctx.roundRect(box.x + 3, box.y + 5, box.w, box.h, 10); ctx.fill();
  ctx.fillStyle = '#fff7e8';
  ctx.beginPath(); ctx.roundRect(box.x, box.y, box.w, box.h, 10); ctx.fill();
  ctx.fillStyle = roofCol;
  ctx.beginPath(); ctx.roundRect(box.x + 4, box.y + 4, box.w - 8, box.h - 10, 8); ctx.fill();
  ctx.strokeStyle = highlight ? '#ffd23a' : '#1d235044';
  ctx.lineWidth = highlight ? 4 : 2;
  ctx.beginPath(); ctx.roundRect(box.x, box.y, box.w, box.h, 10); ctx.stroke();

  ctx.fillStyle = '#fff';
  ctx.font = '700 12px Andika, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, box.x + box.w / 2, box.y + box.h / 2);
}

// Drag / tap steering on canvas
drag(st.canvas, {
  down(x, y) {
    if (!overlay.hidden || !state || state.done) return false;
    pointerTarget = [(x - boardBox.x) / boardBox.s, (y - boardBox.y) / boardBox.s];
  },
  move(x, y) {
    if (pointerTarget) {
      pointerTarget = [(x - boardBox.x) / boardBox.s, (y - boardBox.y) / boardBox.s];
    }
  },
  up() {
    pointerTarget = null;
  },
});

addEventListener('press', (e) => {
  if (overlay.hidden && (e.detail === 'jump' || e.detail === 'go')) ringBell();
});

openMenu();
