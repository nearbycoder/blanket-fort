// Moving scenery, sparks and title cards for tiny websites.
import { h, calm, rnd, pick, button, score, topList, sound, api } from './fort.js';

// One shape, about r big, drawn at 0,0. Anything else is drawn as text.
export function shape(c, kind, r) {
  c.beginPath();
  if (kind === 'dot') c.arc(0, 0, r, 0, 7);
  else if (kind === 'ring') { c.arc(0, 0, r, 0, 7); c.lineWidth = r * .35; c.strokeStyle = c.fillStyle; c.stroke(); return; }
  else if (kind === 'star') for (let i = 0; i < 10; i++) { const a = i * .6283, q = i % 2 ? r * .48 : r * 1.1; c.lineTo(Math.sin(a) * q, -Math.cos(a) * q); }
  else if (kind === 'heart') { c.moveTo(0, r); c.bezierCurveTo(-r * 1.9, -r * .3, -r * .8, -r * 1.3, 0, -r * .45); c.bezierCurveTo(r * .8, -r * 1.3, r * 1.9, -r * .3, 0, r); }
  else if (kind === 'square') c.roundRect(-r, -r, r * 2, r * 2, r * .35);
  else if (kind === 'button') { c.arc(0, 0, r, 0, 7); for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.moveTo(x * r * .3 + r * .15, y * r * .3); c.arc(x * r * .3, y * r * .3, r * .15, 0, 7, true); } }
  else if (kind === 'cell') { c.ellipse(0, 0, r, r * .82, 0, 0, 7); c.fill(); c.beginPath(); c.fillStyle = '#5a0a2a55'; c.ellipse(0, 0, r * .5, r * .36, 0, 0, 7); }
  else if (kind === 'cloud') { for (const [x, y, q] of [[-.9, .2, .6], [0, -.15, .85], [.9, .2, .6]]) { c.moveTo(x * r + q * r, y * r); c.arc(x * r, y * r, q * r, 0, 7); } }
  else if (kind === 'note') { c.ellipse(-r * .3, r * .6, r * .45, r * .34, -.4, 0, 7); c.rect(r * .02, -r, r * .16, r * 1.6); c.moveTo(r * .1, -r); c.quadraticCurveTo(r * .9, -r * .7, r * .7, 0); c.quadraticCurveTo(r * .6, -r * .4, r * .1, -r * .45); }
  else if (kind === 'pencil') { c.rect(-r * .25, -r, r * .5, r * 1.5); c.moveTo(-r * .25, r * .5); c.lineTo(0, r * 1.1); c.lineTo(r * .25, r * .5); }
  else { c.font = `${r * 2}px "Bagel Fat One"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(kind, 0, 0); return; }
  c.fill();
}

// A living background that sits behind an ordinary page. Shapes drift, spin, and
// swim out of the way of your finger or mouse.
export function backdrop({ from = '#3b2a86', to = '#e58ab0', shapes = ['star', 'dot'], colours = ['#ffffff'], n = 36, drift = [6, -16], size = [6, 22], alpha = .35, hills = null } = {}) {
  const canvas = h('canvas', { 'aria-hidden': 'true', style: 'position:fixed;inset:0;width:100%;height:100%;max-width:none;z-index:-1' }), c = canvas.getContext('2d');
  document.documentElement.style.background = from; document.body.style.background = 'none'; document.body.prepend(canvas);
  let w, hh, mx = -999, my = -999, t = 0, last = performance.now();
  const bits = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), r: rnd(...size), k: pick(shapes), c: pick(colours), a: rnd(0, 6), s: rnd(-.5, .5), v: rnd(.5, 1.5), ox: 0, oy: 0 }));
  const fit = () => { const d = Math.min(1.5, devicePixelRatio); w = innerWidth; hh = innerHeight; canvas.width = w * d; canvas.height = hh * d; c.setTransform(d, 0, 0, d, 0, 0); if (calm) paint(0); };
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  function paint(dt) {
    t += dt; const g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, from); g.addColorStop(1, to); c.fillStyle = g; c.fillRect(0, 0, w, hh);
    for (const b of bits) {
      b.x += drift[0] * b.v * dt / w; b.y += drift[1] * b.v * dt / hh; b.a += b.s * dt; b.x = (b.x + 1.1) % 1.1; b.y = (b.y + 1.1) % 1.1;
      const x = b.x * (w + 80) - 40 + Math.sin(t * .6 + b.a) * 12, y = b.y * (hh + 80) - 40, dx = x + b.ox - mx, dy = y + b.oy - my, d = Math.hypot(dx, dy) || 1;
      if (d < 130) { b.ox += dx / d * (130 - d) * dt * 5; b.oy += dy / d * (130 - d) * dt * 5; } b.ox *= .97; b.oy *= .97;
      c.save(); c.translate(x + b.ox, y + b.oy); if (b.k !== 'cloud') c.rotate(b.a); c.globalAlpha = alpha * (.75 + .25 * Math.sin(t * 2 + b.a * 3)); c.fillStyle = b.c; shape(c, b.k, b.r); c.restore();
    }
    if (hills) hills.forEach((col, i) => { const y0 = hh - (hills.length - i) * 46; c.fillStyle = col; c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, y0 + Math.sin(x * .006 + i * 2 + t * .12 * (i + 1)) * 22); c.lineTo(w, hh); c.fill(); c.strokeStyle = '#ffffff55'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, y0 + 12 + Math.sin(x * .006 + i * 2 + t * .12 * (i + 1)) * 22); c.stroke(); c.setLineDash([]); });
  }
  let dead = false; const it = { stop() { dead = true; canvas.remove(); } }; fit(); addEventListener('resize', fit); if (calm) return it;
  const loop = (now) => { if (dead) return; const dt = Math.min(.05, (now - last) / 1000); last = now; if (!document.hidden) paint(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop); return it;
}

// Sparks and shake for canvas games:  const fx = sparks(); fx.burst(x, y); fx.draw(ctx, dt)
export function sparks() {
  let bits = [], shake = 0;
  return {
    burst(x, y, { n = 16, colours = ['#ffd66b', '#ff8fc4', '#7af0ff'], speed = 220, shapes = ['star', 'dot'], size = 5, gravity = 300, life = .8 } = {}) { if (calm) n = Math.min(n, 4); if (bits.length < 500) for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), v = rnd(.2, 1) * speed; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(.5, 1.3) * size, c: pick(colours), k: pick(shapes), g: gravity, l: life * rnd(.6, 1), L: life, a }); } },
    words(x, y, text, colour = '#fff', size = 13) { bits.push({ x, y, vx: 0, vy: -70, r: size, c: colour, k: text, g: 0, l: 1, L: 1, a: 0, still: true }); },
    shake(n = 8) { if (!calm) shake = Math.max(shake, n); },
    before(c) { c.save(); if (shake > .3) { c.translate(rnd(-shake, shake), rnd(-shake, shake)); shake *= .88; } else shake = 0; },
    after(c) { c.restore(); },
    draw(c, dt) { bits = bits.filter((b) => (b.l -= dt) > 0); for (const b of bits) { b.vy += b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (!b.still) b.a += dt * 6; c.save(); c.translate(b.x, b.y); c.rotate(b.a); c.globalAlpha = Math.min(1, b.l / b.L * 1.8); c.fillStyle = b.c; shape(c, b.k, b.r); c.restore(); } },
  };
}

// A title card over a game: what to do, a big Play button, and the family's best.
// const card = titleCard(view, { name, how, game: 'snake', play }); card.over(score)
export function titleCard(view, { name, how, game, play, fmt, art = '', back = null }) {
  const best = h('div', { class: 'best' }), title = h('div'), text = h('p'), go = button('Play', () => { card.hidden = true; sound.good(); play(); }, { class: 'btn big' });
  const card = h('div', { class: 'titlecard' }, h('div', { class: 'in' }, art && h('div', { class: 'art', svg: art }), title, text, h('div', { class: 'row', style: 'justify-content:center' }, go, back && button('Other games', back, { class: 'btn soft' })), best)); view.append(card);
  const tops = (top) => { best.replaceChildren(...(top.length ? [h('h3', 'Best in the fort'), topList(top.slice(0, 5), fmt)] : [])); };
  const show = (head, line, label) => { title.replaceChildren(h('h1', head)); text.textContent = line; go.textContent = label; card.hidden = false; setTimeout(() => go.focus({ preventScroll: true }), 350); };
  show(name, how, 'Play'); if (game) api('scores').then((r) => tops(r.scores.filter((s) => s.game === game)), () => {});
  return { el: card, show, async over(n, line) { show(fmt ? fmt(n) : String(n), line ?? 'Good game!', 'Play again'); if (!game || !(n > 0)) return; const r = await score(game, n); if (r.best) { sound.win(); title.replaceChildren(h('h1', `${fmt ? fmt(n) : n}, a new best!`)); } tops(r.top); } };
}

// Turns one of our SVG drawings into something a canvas can draw.
export function picture(svg, size = 160) { const i = new Image(); i.src = asURL(svg, size); return i; }
export const asURL = (svg, size = 160) => 'data:image/svg+xml,' + encodeURIComponent(svg.replace('<svg ', `<svg width="${size}" height="${size}" ${svg.includes('xmlns=') ? '' : 'xmlns="http://www.w3.org/2000/svg" '}`)).replace(/'/g, '%27');
export const stamp = (c, img, x, y, s, { rot = 0, sx = 1, sy = 1 } = {}) => { if (!img.complete || !img.naturalWidth) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); c.drawImage(img, -s / 2, -s / 2, s, s); c.restore(); };
