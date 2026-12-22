import { h, $, ready, stage, drag, sound, button } from '/shared/fort.js';
import { TOYS } from './toys.js';
await ready; const view = h('div', { class: 'full' }), how = h('div', { class: 'how' }); $('#main').append(view); let toy = null, S;
S = stage(view, (c, w, hh, dt) => toy?.draw(c, w, hh, dt), { resize: (w, hh) => toy?.size?.(w, hh) });
drag(S.canvas, { down: (x, y) => { how.style.opacity = 0; toy.down?.(x, y); }, move: (x, y) => toy.move?.(x, y), up: (x, y) => toy.up?.(x, y) }); S.canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') toy?.hover?.(e.offsetX, e.offsetY); });
const show = () => { const T = TOYS.find((x) => x.id === location.hash.slice(1)) ?? TOYS[0]; S.ctx.setTransform(Math.min(2, devicePixelRatio || 1), 0, 0, Math.min(2, devicePixelRatio || 1), 0, 0); S.ctx.globalAlpha = 1; S.ctx.globalCompositeOperation = 'source-over'; toy = T.make(S.w, S.h, S.ctx); how.textContent = T.how; how.style.cssText = 'transition:opacity 1s'; tiles.forEach((b, i) => b.setAttribute('aria-pressed', String(TOYS[i] === T))); };
const tiles = TOYS.map((x) => h('button', { class: 'toy', type: 'button', svg: x.icon, onclick: () => { sound.pop(); if (location.hash.slice(1) === x.id) show(); else location.hash = x.id; } })); tiles.forEach((b, i) => b.append(TOYS[i].name));
view.append(how, h('div', { class: 'toys' }, tiles), button('Start over', show, { class: 'btn again' })); addEventListener('hashchange', show); show();
