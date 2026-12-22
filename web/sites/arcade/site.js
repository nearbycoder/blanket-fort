import { h, $, ready, stage, drag, pad, sound, calm } from '/shared/fort.js';
import { sparks, titleCard } from '/shared/scenery.js';
import { GAMES, hush } from './games.js';
import { hall } from './hall.js';
await ready;
const main = $('#main'); let gone = false, room = null, last = 4;

function play(g) {
  const view = h('div', { class: 'full', style: 'z-index:2' }), points = h('span', '0'), extra = h('span'); let game = null, S, k = 1, ox = 0, oy = 0, t = 0; gone = false;
  const W = g.w ?? 480, H = g.h ?? 640, fx = sparks(), on = { score(n, big) { points.textContent = n; if (big) { points.classList.remove('bump'); void points.offsetWidth; points.classList.add('bump'); } }, note(s) { extra.textContent = s; } };
  main.replaceChildren(view);
  S = stage(view, (c, w, hh, dt) => {
    if (gone) { S.running = false; return; } t += dt; k = Math.min(w / W, (hh - 8) / H); ox = (w - W * k) / 2; oy = (hh - H * k) / 2;
    c.fillStyle = '#0b0525'; c.fillRect(0, 0, w, hh); // a glowing grid runs away behind the screen
    c.strokeStyle = g.colour; c.lineWidth = 2; c.globalAlpha = .35; for (let i = 0; i < 14; i++) { const p = ((i + t * .6) % 14) / 14, y = hh * .35 + p * p * hh * .7; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(w / 2 + i * 16, hh * .35); c.lineTo(w / 2 + i * w * .16, hh); c.stroke(); } c.globalAlpha = 1;
    c.save(); c.translate(ox, oy); c.scale(k, k); c.beginPath(); c.roundRect(0, 0, W, H, 18); c.fillStyle = g.back ?? '#1b0f45'; c.shadowColor = g.colour; c.shadowBlur = 30; c.fill(); c.shadowBlur = 0; c.clip();
    fx.before(c); if (!game) hush.on = true; try { (game ?? demo).draw(c, card.el.hidden ? dt : 0, t); } finally { hush.on = false; } fx.draw(c, dt); fx.after(c); c.restore();
  });
  const card = titleCard(view, { name: g.name, how: g.how, game: g.id, art: g.art, back: () => { location.hash = ''; }, play: () => { on.score(0); extra.textContent = ''; game = g.make({ W, H, fx, on, over: (n, line) => { if (game.dead) return; game.dead = true; fx.shake(12); sound.bad(); setTimeout(() => !gone && card.over(n, line), 900); } }); } });
  const demo = g.make({ W, H, fx: sparks(), on: { score() {}, note() {} }, over() {} });
  view.append(h('div', { class: 'hud' }, points, extra)); if (g.pad) pad(view, ...g.pad);
  const at = (x, y) => [(x - ox) / k, (y - oy) / k];
  drag(S.canvas, { down: (x, y) => { if (card.el.hidden) game?.down?.(...at(x, y)); }, move: (x, y) => { if (card.el.hidden) game?.move?.(...at(x, y)); }, up: (x, y) => { if (card.el.hidden) game?.up?.(...at(x, y)); } });
  S.canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && card.el.hidden) game?.hover?.(...at(e.offsetX, e.offsetY)); });
  play.press = (e) => { if (card.el.hidden && !game?.dead) game?.press?.(e.detail); };
}
addEventListener('press', (e) => play.press?.(e));
const go = () => {
  gone = true; play.press = null; room?.stop(); room = null; const g = GAMES.find((x) => x.id === location.hash.slice(1));
  setTimeout(() => {
    if (g) { last = GAMES.indexOf(g); play(g); if (!calm) { const f = h('div', { class: 'flash' }); main.append(f); setTimeout(() => f.remove(), 700); } }
    else { room = hall(last, (x) => { location.hash = x.id; }); main.replaceChildren(room.el); }
  }, 0);
};
addEventListener('hashchange', go); go();
