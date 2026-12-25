// Shared helpers for all 39 Sofa Olympics micro-games.
import { COL, E, line } from './bunnies.js';

export const R = (a, b) => a + Math.random() * (b - a);
export const I = (n) => Math.floor(Math.random() * n);
export const cl = (v, a, b) => Math.min(b, Math.max(a, v));
export const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const sum = (a) => a.reduce((x, y) => x + y, 0);
export const blip = (s, i, dt, gap, hold = .06) => {
  const b = s.b[i];
  b.w -= dt;
  if (b.w <= -hold) b.w = gap();
  return b.w <= 0;
};
export const brains = (n) => arr(n, () => ({ w: R(.2, .7), z: 0 }));
export const lv = (s) => s.lv ?? 1; // 0 sleepy bunnies, 1 bouncy, 2 speedy
export const clampS = (v) => Math.min(.95, Math.max(.5, v));
export const spread = (n, A, i, k = .8) => (n === 1 ? 0 : (i / (n - 1) - .5) * A.w * k);

const FUR = ['#f4e4d0', '#d8a878', '#b8a8d8', '#f0b8c4', '#a8c8d8', '#e8cc88', '#c8b0a0'];
const heads = {};
function head(f, flop, glad, back) {
  const id = f + flop + glad + back;
  if (heads[id]) return heads[id];
  const v = document.createElement('canvas');
  v.width = 140; v.height = 170;
  const c = v.getContext('2d');
  c.scale(2, 2); c.translate(35, 60);
  if (back) c.scale(.82, .82);
  for (const q of [-1, 1]) {
    const a = q * (.14 + (flop && q > 0 ? .8 : 0));
    E(c, f, q * 9, -30, 6, 19, a);
    E(c, '#ff9aac77', q * 9, -29, 2.6, 13, a);
  }
  E(c, f, 0, 0, 23, 20);
  for (const q of [-1, 1]) {
    if (glad) line(c, '#3a2430', 2.4, [q * 8 - 4, -2], [q * 8, -7, q * 8 + 4, -2]);
    else E(c, '#3a2430', q * 8, -3, 2.8, 3.5);
  }
  E(c, '#e87a92', 0, 3, 2.6, 2);
  if (back) {
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = '#4a3a5055';
    c.fillRect(-60, -90, 120, 160);
  }
  return (heads[id] = v);
}

export function fans(c, A, t, y) {
  if (!globalThis.document) return;
  for (const row of [1, 0]) {
    for (let i = -9; i <= 9; i++) {
      const k = (i + 40) * 5 + row * 3, x = i * 68 + row * 34;
      if (Math.abs(x) > A.w * .5 + 260) continue;
      const hop = Math.max(0, Math.sin(t * (2.2 + k % 5 * .35) + k * 1.7)) * 13;
      const Y = y - 14 - row * 26 - hop;
      c.drawImage(head(FUR[k % 7], k % 3 === 0, hop > 6, row), x - 35, Y - 60, 70, 85);
      if (!row && k % 4 === 0) {
        const a = x + 30 + Math.sin(t * 5 + k) * 5;
        line(c, '#fff', 3, [x + 22, Y + 12], [a, Y - 34]);
        c.fillStyle = COL[(k >> 2) % 4];
        c.beginPath();
        c.moveTo(a, Y - 36); c.lineTo(a + 24, Y - 28); c.lineTo(a - 2, Y - 18);
        c.fill();
      }
    }
  }
}

export const floor = (c, A, t, b, y, crowd = true) => {
  if (crowd) fans(c, A, t, y);
  c.fillStyle = b;
  c.fillRect(-A.w * 1.5, y, A.w * 3, A.h * 2);
  c.fillStyle = '#ffffff1c';
  for (let i = 0; i < 5; i++) c.fillRect(-A.w * 1.5, y + 14 + i * i * 13, A.w * 3, 3);
};
