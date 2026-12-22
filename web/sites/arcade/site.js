import { h, $, ready, stage, drag, pad, sound, calm } from '/shared/fort.js';
import { sparks, titleCard } from '/shared/scenery.js';
import { GAMES, hush } from './games.js';
import { hall } from './hall.js';
const me = await ready;
const main = $('#main'); let gone = false, room = null, last = 2;
const quietly = (fn) => { hush.on = true; try { return fn(); } finally { hush.on = false; } };

function play(g) {
  const view = h('div', { class: 'full', style: 'z-index:2' }), points = h('span', '0'), extra = h('span'); let game = null, demo = null, dfx, S, k = 1, ox = 0, oy = 0, t = 0; gone = false;
  const W = g.w ?? 480, H = g.h ?? 640, fx = sparks(), on = { score(n, big) { points.textContent = n; if (big) { points.classList.remove('bump'); void points.offsetWidth; points.classList.add('bump'); } }, note(s) { extra.textContent = s; } };
  // Until somebody presses Play the machine shows how it is done, without a sound.
  const show = () => { dfx = sparks(); demo = quietly(() => g.make({ W, H, fx: dfx, on: { score() {}, note() {} }, over() { demo.dead = true; setTimeout(() => { if (!gone && !game) show(); }, 1200); } })); }; show();
  main.replaceChildren(view);
  S = stage(view, (c, w, hh, dt) => {
    if (gone) { S.running = false; return; } t += dt; k = Math.min(w / W, (hh - 8) / H); ox = (w - W * k) / 2; oy = (hh - H * k) / 2;
    c.fillStyle = '#0b0525'; c.fillRect(0, 0, w, hh); // a glowing grid runs away behind the screen
    c.strokeStyle = g.colour; c.lineWidth = 2; c.globalAlpha = .35; for (let i = 0; i < 14; i++) { const p = ((i + t * .6) % 14) / 14, y = hh * .35 + p * p * hh * .7; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(w / 2 + i * 16, hh * .35); c.lineTo(w / 2 + i * w * .16, hh); c.stroke(); } c.globalAlpha = 1;
    c.save(); c.translate(ox, oy); c.scale(k, k); c.beginPath(); c.roundRect(0, 0, W, H, 18); c.fillStyle = g.back ?? '#1b0f45'; c.shadowColor = g.colour; c.shadowBlur = 30; c.fill(); c.shadowBlur = 0; c.clip();
    fx.before(c); if (game) game.draw(c, card.el.hidden ? dt : 0, t); else quietly(() => { const d = calm ? 0 : dt; if (d && !demo.dead) demo.auto?.(t); demo.draw(c, d, t); dfx.draw(c, d); }); fx.draw(c, dt); fx.after(c); c.restore();
  });
  // over(points, a funny line) ends a game. A third word is a headline of its own, for games with nothing to write down.
  const card = titleCard(view, { name: g.name, how: g.how, game: g.id, art: g.art, back: () => { location.hash = ''; }, play: () => { game?.stop?.(); on.score(0); extra.textContent = ''; game = g.make({ W, H, fx, on, over: (n, line, head) => { if (game.dead) return; game.dead = true; fx.shake(12); if (head) sound.good(); else sound.bad(); setTimeout(() => { if (gone) return; if (head) { card.show(head, line, 'Play again'); sound.win(); } else card.over(n, line); }, 900); } }); } });
  view.append(h('div', { class: 'hud' }, points, extra)); if (g.pad) pad(view, ...g.pad);
  const at = (x, y) => [(x - ox) / k, (y - oy) / k];
  drag(S.canvas, { down: (x, y) => { if (card.el.hidden) game?.down?.(...at(x, y)); }, move: (x, y) => { if (card.el.hidden) game?.move?.(...at(x, y)); }, up: (x, y) => { if (card.el.hidden) game?.up?.(...at(x, y)); } });
  S.canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && card.el.hidden) game?.hover?.(...at(e.offsetX, e.offsetY)); });
  // Games for more than one finger get every finger, each with its own number.
  for (const [n, kind] of [['pointerdown', 'down'], ['pointermove', 'move'], ['pointerup', 'up'], ['pointercancel', 'up']]) S.canvas.addEventListener(n, (e) => { if (!card.el.hidden || !game?.touch || kind === 'move' && !e.buttons) return; const r = S.canvas.getBoundingClientRect(); if (kind === 'down') try { S.canvas.setPointerCapture(e.pointerId); } catch { /* that finger has already gone */ } game.touch(e.pointerId, ...at(e.clientX - r.left, e.clientY - r.top), kind); });
  play.press = (e) => { if (card.el.hidden && !game?.dead) game?.press?.(e.detail); }; play.quit = () => game?.stop?.();
}
addEventListener('press', (e) => play.press?.(e));
const go = () => {
  gone = true; play.press = null; play.quit?.(); play.quit = null; room?.stop(); room = null; const g = GAMES.find((x) => x.id === location.hash.slice(1));
  setTimeout(() => {
    if (g) { last = GAMES.indexOf(g); play(g); if (!calm) { const f = h('div', { class: 'flash' }); main.append(f); setTimeout(() => f.remove(), 700); } }
    else { room = hall(last, (x) => { location.hash = x.id; }, me?.me.id); main.replaceChildren(room.el); }
  }, 0);
};
addEventListener('hashchange', go); go();
