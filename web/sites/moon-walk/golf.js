// A golf ball going round a small Moon. Proper falling: the pull gets weaker as you go up, so a fast low shot goes into orbit.
import { R, G, LONG, ground, slope, wrap } from './moon.js';
export const hit = (s, a, v) => { const th = s / R, r = R + ground(s) + 6, vt = Math.cos(a) * v, vr = Math.sin(a) * v; return { s, th, r, vt, vr, h: 6, far: 0, bounces: 0, rest: false, rolling: false }; };
export function roll(b, dt) { // one small step in time; far is how far round it has gone
  if (b.rest) return; if (b.rolling) { b.vt -= slope(b.s) * 210 * dt; b.vt *= Math.exp(-dt * .9); b.th += b.vt / R * dt; b.far = Math.max(b.far, Math.abs(b.th - (b.th0 ?? b.th)) * R); b.s = wrap(b.th * R); b.r = R + ground(b.s); b.h = 0; b.still = Math.abs(b.vt) < 7 && Math.abs(slope(b.s)) < .12 ? (b.still ?? 0) + dt : 0; b.long = (b.long ?? 0) + dt; if (b.still > .3 || b.long > 9) b.rest = true; return; }
  b.th0 ??= b.th; const g = G * (R / b.r) ** 2; b.vr += (b.vt * b.vt / b.r - g) * dt; b.vt -= b.vr * b.vt / b.r * dt; b.r += b.vr * dt; b.th += b.vt / b.r * dt; b.s = wrap(b.th * R); b.far = Math.max(b.far, Math.abs(b.th - b.th0) * R); b.h = b.r - R - ground(b.s);
  if (b.h <= 0) { const m = slope(b.s), q = Math.hypot(1, m), nx = -m / q, ny = 1 / q, vn = b.vt * nx + b.vr * ny, tx = ny, ty = -nx, vv = b.vt * tx + b.vr * ty; b.h = 0; b.r = R + ground(b.s) + .5; const up = vn < 0 ? -vn * .5 : vn; b.bounces++; b.vt = vv * .86 * tx + up * nx; b.vr = vv * .86 * ty + up * ny; if (up < 28) { b.rolling = true; b.vt = vv * .86; } }
}
