// Shared hand-pose primitives for Shadow Hands.
// Fingers go index, middle, ring, little. H() makes a hand; steps tweak it.
export const up = [0, 0, 0];
export const fist = [0, 1, 0];
export const curl = [82, 98, 55];
export const H = (v, x, y, r, m, f, t, o = {}) => ({ v, x, y, r, m, f, t, a: 0, ...o });
export const open = [[-12, 0, 0], [-3, 0, 0], [5, 0, 0], [15, 0, 0]];
export const flat4 = [up, up, up, up];
export const T = [-48, 12, 8];
export const to = (p, o) => ({ ...p, ...o });
export const fan = (a, h = 0) => [-1, -.33, .33, 1].map((k) => [k * a, 0, h]);
export const wing = (s, r, f, t, o = {}) => H('f', s * -14, 40, s * r, s, f, t, { a: s * (r > 60 ? 44 : 26), A: 40, ...o });
export const say = (s, hands, hot = []) => ({ s, hands, hot });
export const moved = (P, fn) => P.map((p, i) => fn(p, i));
