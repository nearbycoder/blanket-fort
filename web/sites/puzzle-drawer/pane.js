// A square of canvas to put a puzzle on. draw(c, w, h, dt) runs until stop(), and points come in as canvas pixels.
import { h, drag } from '/shared/fort.js';
export function pane(area, ratio, draw, hands, style = '') {
  const cv = h('canvas'), el = h('div', { class: 'board pane', style: `aspect-ratio:${ratio};${style}` }, cv), c = cv.getContext('2d'), P = { el, w: 0, h: 0 }; area.append(el); let dead = false, last = performance.now();
  const fit = () => { const d = Math.min(2, devicePixelRatio || 1); P.w = el.clientWidth; P.h = el.clientHeight; cv.width = Math.round(P.w * d); cv.height = Math.round(P.h * d); c.setTransform(d, 0, 0, d, 0, 0); P.resize?.(P.w, P.h); }, eye = new ResizeObserver(fit); eye.observe(el); fit();
  const loop = (t) => { if (dead) return; const dt = Math.min(.05, (t - last) / 1000); last = t; if (!document.hidden && P.w) draw(c, P.w, P.h, dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop); drag(cv, hands); P.stop = () => { dead = true; eye.disconnect(); }; return P;
}
export const TAU = Math.PI * 2, blob = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
export const path = (c, pts, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
