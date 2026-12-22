// How the hat knows. Only rules in here, no pictures, so that every case can be tried by a robot.
import { pick, shuffle } from '/shared/fort.js';
// Twenty-one cards in three rows of seven. The row you point at always goes in the middle.
export const rows = (d) => [0, 1, 2].map((r) => d.filter((_, i) => i % 3 === r)), gather = (d, r) => { const p = rows(d), o = [0, 1, 2].filter((i) => i !== r); return [...p[o[0]], ...p[r], ...p[o[1]]]; };
// The clock: seven taps of any sort, then 12, 11, 10 and so on. Count on from your number, and twenty lands on it.
export const taps = () => [...shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 7), 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1], clock = (list, count) => count < 8 || count > 19 ? null : list[count - 1];
// The rug: nine squares, like a tiny chess board. One step always takes you to a square of the other colour.
export const near = (a, b) => Math.abs(a % 3 - b % 3) + Math.abs((a / 3 | 0) - (b / 3 | 0)) === 1, walk = (on, left, k) => { let s = new Set(on); while (k--) s = new Set([...s].flatMap((a) => left.filter((b) => near(a, b)))); return [...s]; };
export function rug() {
  const all = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  for (;;) {
    const side = pick([0, 1]), num = all.map((i) => pick(i % 2 === side ? [2, 4] : [1, 3, 5])), goes = []; let left = all, on = all.filter((i) => i % 2 === side);
    while (on.length > 1 && goes.length < 6) {
      const off = shuffle(left.filter((i) => !on.includes(i))), take = [], most = pick([1, 2, 2, 3]);
      for (const i of off) { const l = left.filter((x) => x !== i && !take.includes(x)); if (take.length < most && on.every((a) => l.some((b) => near(a, b)))) take.push(i); }
      if (!take.length) break;
      left = left.filter((i) => !take.includes(i)); const k = pick([1, 1, 2, 3, 3]); on = walk(on, left, k); goes.push({ take, k });
    }
    if (on.length === 1 && goes.length >= 3 && goes.length <= 5) return { num, goes, end: on[0] };
  }
}
