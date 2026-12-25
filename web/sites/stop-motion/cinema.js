// The little cinema: curtains, a countdown, the film, The End, and a row of bunnies who love everything.
import { h, stage, button, sound, calm, rnd, clamp } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { bunny } from '/shared/art.js';
import { picture, stamp } from '/shared/scenery.js';
import { W, H, setScale } from './props.js';
import { photo } from './sets.js';
const crowd = [['#f0b8d8', 'up'], ['#a8c8f0', 'flop'], ['#ffd98a', 'short'], ['#b8e8c0', 'one'], ['#d0b8f0', 'up'], ['#ffc4a0', 'flop'], ['#e8e0f0', 'short']].map(([fluff, ears]) => picture(bunny({ fluff, ears }), 160));
const CARDS = {
  night: ['#1b1548', '#ffd66b', '#fff'],
  paper: ['#fff3dc', '#e0563f', '#3a1a2c'],
  sweet: ['#f07ac0', '#fff', '#5a1a48'],
  forest: ['#1c4636', '#9ff0b0', '#fff6dc'],
  ocean: ['#123c6e', '#7ae4ff', '#ffffff'],
  sunset: ['#6a2248', '#ffb86a', '#fff0d8'],
  cinema: ['#5c1224', '#ffd66b', '#ffe8e0'],
  mint: ['#d8f8ec', '#227a66', '#1c3a3a'],
  retro: ['#3e2c1e', '#f0cf98', '#fff0d4'],
};
export const STYLE_NAMES = { night: 'Night sky', paper: 'Paper', sweet: 'Sweets', forest: 'Mossy wood', ocean: 'Deep sea', sunset: 'Sunset glow', cinema: 'Red velvet', mint: 'Mint cream', retro: 'Old sepia' };
export const STYLES = Object.keys(CARDS);
export function titleCard(c, film, end, t = 0) { const [bg, a, b] = CARDS[film.style] ?? CARDS.night; c.fillStyle = bg; c.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? a : b; c.globalAlpha = .16 + .14 * Math.sin(t * 2 + i); const x = i * 211 % W, y = (i * i * 47 + i * 29 + (calm ? 0 : t * 12)) % H; c.beginPath(); for (let j = 0; j < 10; j++) { const r = (j % 2 ? 4 : 9) + i % 4 * 2; c.lineTo(x + Math.sin(j * .628 + i) * r, y - Math.cos(j * .628 + i) * r); } c.fill(); } c.globalAlpha = 1; c.strokeStyle = a; c.lineWidth = 4; c.setLineDash([14, 10]); c.strokeRect(22, 22, W - 44, H - 44); c.setLineDash([]); c.textAlign = 'center'; c.textBaseline = 'middle'; const text = end ? film.end || 'The End' : film.title || 'My Film'; let s = 66; do { c.font = `${s}px "Bagel Fat One"`; s -= 3; } while (c.measureText(text).width > W - 90 && s > 18); c.fillStyle = a; c.fillText(text, W / 2, H / 2 - (film.by ? 16 : 0)); if (film.by) { c.font = '26px "Bagel Fat One"'; c.fillStyle = b; c.fillText(end ? 'Thank you for watching' : `by ${film.by}`, W / 2, H / 2 + 46); } }
export function show(film, { over = [], leave = over[0]?.[1] } = {}) {
  const frames = film.frames, still = h('canvas', { width: W * 1.75, height: H * 1.75 }), sc = still.getContext('2d'), box = h('div', { class: 'cinema' }), row = h('div', { class: 'row' }); let t = -.9, shown = -9, clapped = false, S = null, joy = 0, gone = false; const corn = [], close = () => { gone = true; S.running = false; S.canvas.width = 1; box.remove(); };
  const again = button('Watch it again', () => { t = -.2; clapped = false; shown = -9; row.hidden = true; }, { class: 'btn' }); row.append(again, ...over.map(([n, f]) => button(n, () => { close(); f?.(); }, { class: 'btn soft', style: 'background:#fff3dc;color:#3a1a2c' }))); const skip = h('div', { class: 'row', style: 'top:14px;bottom:auto;justify-content:flex-end;padding:0 14px' }, button('Leave', () => { close(); leave?.(); }, { class: 'btn', style: 'opacity:.85' })); row.hidden = true; box.append(row, skip); document.body.append(box);
  const COUNT = 2.4, TITLE = 2.6, len = frames.length / film.fps, a = COUNT + TITLE, b = a + len, END = 2.8;
  const draw = (id, fn) => { if (id === shown) return; shown = id; sc.setTransform(1.75, 0, 0, 1.75, 0, 0); setScale(1.75); fn(sc); setScale(1); };
  S = stage(box, (c, w, hh, dt) => {
    if (gone) return; const was = t; t += dt; joy = Math.max(0, joy - dt * 1.4); const tall = hh > w, sw = Math.min(w * (tall ? .94 : .72), (hh - (tall ? 260 : 190)) * 1.6), sh = sw / 1.6, x = (w - sw) / 2, y = tall ? Math.max(70, (hh - sh) * .36) : 34;
    if (t < 0) draw('blank', (q) => { q.fillStyle = '#fff8e8'; q.fillRect(0, 0, W, H); }); else if (t < COUNT) { const n = 3 - Math.floor(t / .8), u = t / .8 % 1; if (Math.floor(was / .8) !== Math.floor(t / .8) || was < 0) sfx('countdown'); shown = -9; draw('count', (q) => { q.fillStyle = '#efe2c8'; q.fillRect(0, 0, W, H); q.fillStyle = '#cdb88f'; q.beginPath(); q.moveTo(W / 2, H / 2); q.arc(W / 2, H / 2, 500, -Math.PI / 2, -Math.PI / 2 + u * 6.283); q.fill(); q.strokeStyle = '#5a3a2a'; q.lineWidth = 5; for (const r of [100, 122]) { q.beginPath(); q.arc(W / 2, H / 2, r, 0, 7); q.stroke(); } q.fillStyle = '#3a1a2c'; q.font = '130px "Bagel Fat One"'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(n, W / 2, H / 2 + 6); }); }
    else if (t < a) { if (was < COUNT) sfx('drum-roll', { vol: .5 }); shown = -9; draw('title', (q) => titleCard(q, film, false, t)); } else if (t < b) { const i = clamp(Math.floor((t - a) * film.fps), 0, frames.length - 1); if (i !== shown) { const z = frames[i].z; draw(i, (q) => photo(q, frames[i], i, !calm)); if (z) { sfx(z); if (/giggle|boing|duck|frog|eat/.test(z)) joy = 1; } } } else if (t < b + END) { if (was < b) sfx('good'); shown = -9; draw('end', (q) => titleCard(q, film, true, t)); } else if (!clapped) { clapped = true; row.hidden = false; sfx('applause'); joy = 2.4; if (!calm) for (let i = 0; i < 40; i++) corn.push({ x: rnd(0, w), y: hh, vx: rnd(-70, 70), vy: rnd(-760, -380), a: rnd(0, 6) }); }
    // the room
    const g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, '#3a1230'); g.addColorStop(1, '#1a0818'); c.fillStyle = g; c.fillRect(0, 0, w, hh); const lit = t > 0 && t < b + END;
    c.fillStyle = '#ffd66b'; for (let i = 0; i < 22; i++) { c.globalAlpha = lit ? .25 : .55 + .45 * Math.sin(t * 6 + i); const u = i / 21, X = x - 18 + u * (sw + 36); c.beginPath(); c.arc(X, y - 17, 4, 0, 7); c.fill(); } c.globalAlpha = 1;
    c.fillStyle = '#5e341c'; c.beginPath(); c.roundRect(x - 11, y - 9, sw + 22, sh + 20, 12); c.fill(); c.drawImage(still, x, y, sw, sh); if (lit) { const r = c.createLinearGradient(0, y + sh, 0, y + sh + 150); r.addColorStop(0, '#fff3c833'); r.addColorStop(1, '#fff3c800'); c.fillStyle = r; c.beginPath(); c.moveTo(x, y + sh + 12); c.lineTo(x + sw, y + sh + 12); c.lineTo(x + sw + 90, hh); c.lineTo(x - 90, hh); c.fill(); }
    const open = clamp(t < 0 ? (t + .7) / .7 : t > b + END ? 1 - (t - b - END) / .9 : 1, 0, 1), ease = open * open * (3 - 2 * open), cw = (sw / 2 + 20) * (1 - ease * .9); for (const s of [0, 1]) for (let i = 0; i < 6; i++) { const fw = cw / 6 + 2, X = s ? x + sw + 14 - (i + 1) * cw / 6 : x - 14 + i * cw / 6; const q = c.createLinearGradient(X, 0, X + fw, 0); q.addColorStop(0, '#7a1230'); q.addColorStop(.5, '#e0405a'); q.addColorStop(1, '#8a1836'); c.fillStyle = q; c.fillRect(X, y - 12, fw, sh + 26 + Math.sin(i * 2 + t) * 2); } c.fillStyle = '#c92f4a'; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(x - 20 + (i + .5) * (sw + 40) / 8, y - 16, (sw + 40) / 15, 22, 0, 0, Math.PI); c.fill(); }
    const n = Math.max(4, Math.min(7, Math.floor(w / 120))), s = Math.min(150, w / n * 1.1), base = hh - (tall ? 120 : 34); for (let i = 0; i < n; i++) { const X = (i + .5) * w / n, up = joy > 0 ? Math.abs(Math.sin(t * 9 + i * 1.7)) * 26 * Math.min(1, joy) : Math.sin(t * 1.6 + i) * 3; c.fillStyle = '#7a1f3a'; c.beginPath(); c.roundRect(X - s * .46, base - s * .02, s * .92, s * 2, 22); c.fill(); stamp(c, crowd[i], X, base - s * .2 - up, s, { rot: Math.sin(t * 1.1 + i * 2) * .06 }); c.fillStyle = '#92294a'; c.beginPath(); c.roundRect(X - s * .48, base + s * .16, s * .96, s * 2, 20); c.fill(); }
    if (lit) { c.fillStyle = '#12071666'; c.fillRect(0, base - s * .7, w, hh); } c.fillStyle = '#fff3c8'; for (let i = corn.length - 1; i >= 0; i--) { const p = corn[i]; p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.y > hh + 30) corn.splice(i, 1); for (const [q, r] of [[-4, 0], [4, -2], [0, 5]]) { c.beginPath(); c.arc(p.x + q, p.y + r, 5, 0, 7); c.fill(); } }
  }); sound.tick(); return { close };
}
