import { h, $, ready, stage, drag, sound, button, api, oops } from '/shared/fort.js';
import { TOYS } from './toys.js';
import { swirls } from './swirl.js';
const me = (await ready).me, view = h('div', { class: 'full' }), how = h('div', { class: 'how' }), tools = h('div', { class: 'tools' }); $('#main').append(view); let toy = null, S, turn = 0;
S = stage(view, (c, w, hh, dt) => toy?.draw(c, w, hh, dt), { resize: (w, hh) => toy?.size?.(w, hh) });
drag(S.canvas, { down: (x, y) => { how.style.opacity = 0; toy.down?.(x, y); }, move: (x, y) => toy.move?.(x, y), up: (x, y) => toy.up?.(x, y) }); S.canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') toy?.hover?.(e.offsetX, e.offsetY); });
const tiles = TOYS.map((x) => h('button', { class: 'toy', type: 'button', title: x.name, 'aria-label': x.name, svg: x.icon, onclick: () => { sound.pop(); if (location.hash.slice(1) === x.id) show(); else location.hash = x.id; } })); tiles.forEach((b, i) => b.append(h('span', TOYS[i].name)));
async function show() {
  const my = ++turn, open = /^#open\/(\d+)/.exec(location.hash)?.[1], T = open ? swirls : TOYS.find((x) => x.id === location.hash.slice(1)) ?? TOYS[0]; let saved = null; if (open) { try { saved = await api('made/' + open); saved.mine = saved.kid === me.id; } catch (e) { oops(e); } if (my !== turn) return; }
  toy?.end?.(); const d = Math.min(2, devicePixelRatio || 1); S.ctx.setTransform(d, 0, 0, d, 0, 0); S.ctx.globalAlpha = 1; S.ctx.globalCompositeOperation = 'source-over'; S.ctx.setLineDash([]); toy = T.make(S.w, S.h, S.ctx, saved); how.replaceChildren(h('b', T.name), h('span', T.how)); how.style.cssText = 'transition:opacity 1s';
  tools.replaceChildren(button('Start over', () => { if (open) location.hash = T.id; else show(); }), ...(toy.tools ?? []).map(([label, fn]) => button(label, fn))); tiles.forEach((b, i) => b.setAttribute('aria-pressed', String(TOYS[i] === T))); tiles[TOYS.indexOf(T)].scrollIntoView({ block: 'nearest', inline: 'center' });
}
view.append(how, h('div', { class: 'toys' }, tiles), tools); addEventListener('hashchange', show); show();
