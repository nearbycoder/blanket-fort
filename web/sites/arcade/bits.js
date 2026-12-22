// Small drawing helpers the newer machines share.
import { bunny } from '/shared/art.js';
import { picture, shape } from '/shared/scenery.js';
export const svg = (s) => `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
export const face = (o) => picture(bunny(o));
export const draw = (c, kind, x, y, r, colour, a = 0) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = colour; shape(c, kind, r); c.restore(); };
export const dot = (c, x, y, r, colour) => { c.fillStyle = colour; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); };
export const oval = (c, x, y, rx, ry, colour, a = 0) => { c.fillStyle = colour; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, 7); c.fill(); };
export const box = (c, x, y, w, h, r, colour) => { c.fillStyle = colour; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
export const line = (c, pts, colour, w) => { c.strokeStyle = colour; c.lineWidth = w; c.beginPath(); for (const p of pts) c.lineTo(p[0], p[1]); c.stroke(); };
export const words = (c, s, x, y, size, colour = '#fff', align = 'center') => { c.fillStyle = colour; c.font = `${size}px "Bagel Fat One"`; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); };
export const sky = (c, w, h, ...stops) => { const g = c.createLinearGradient(0, 0, 0, h); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); c.fillStyle = g; c.fillRect(0, 0, w, h); };
// Two eyes that look somewhere, and blink now and then.
export const eyes = (c, x, y, gap, r, lx = 0, ly = 0, t = 1) => { const shut = Math.sin(t * 1.3 + x * .01) > .985; for (const s of [-1, 1]) { if (shut) { box(c, x + s * gap - r, y - 1, r * 2, 2.5, 1, '#1d2350'); continue; } dot(c, x + s * gap, y, r, '#fff'); dot(c, x + s * gap + lx * r * .4, y + ly * r * .4, r * .58, '#1d2350'); } };
export const smile = (c, x, y, r, colour = '#1d2350', w = 2.5) => { c.strokeStyle = colour; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r, .35, 2.79); c.stroke(); };
// Swipes turn into directions. A press that goes nowhere is a tap.
export const swipe = (turn, tap = null, far = 24) => { let from = null, went = false; return { down(x, y) { from = [x, y]; went = false; }, move(x, y) { if (!from) return; const dx = x - from[0], dy = y - from[1]; if (Math.hypot(dx, dy) > far) { went = true; turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up'); from = [x, y]; } }, up(x, y) { if (from && !went) tap?.(x, y); from = null; } }; };
export const DIR = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
export const BACK = { left: 'right', right: 'left', up: 'down', down: 'up' };
export const hearts = (n) => '♥'.repeat(Math.max(0, n));
// Floating words that never run off the side of the screen.
export const shout = (fx, W, x, y, s, colour = '#fff', size = 13) => { const half = Math.min(W / 2, s.length * size * .56 + 8); fx.words(Math.min(W - half, Math.max(half, x)), Math.max(size + 8, y), s, colour, size); };
