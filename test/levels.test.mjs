// A little robot plays every Sock Jump level, and every pair of chunks, to prove they can be finished.
import test from 'node:test'; import assert from 'node:assert/strict'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { LEVELS, CHUNKS, join, start, tick, surprise } from '../web/sites/sock-jump/world.js';
const MOVES = [{ right: true }, { right: true, jump: true }, { jump: true }, {}, { left: true }, { left: true, jump: true }];
function solve(rows, limit = 60000, done = (c) => c.out === 'home') {
  const first = start(rows.map((r) => r.replaceAll('o', ' '))), heap = Array.from({ length: first.W * 2 + 2 }, () => []), seen = new Set(); let top = 0, n = 0; const push = (s) => { const k = Math.max(0, Math.floor(s.x * 2)); heap[k].push(s); top = Math.max(top, k); }; push(first);
  while (n++ < limit) {
    while (top > 0 && !heap[top].length) top--; const s = heap[top].pop(); if (!s) return null;
    for (const m of MOVES) {
      const c = { ...s, g: s.g, moths: s.moths.map((q) => ({ ...q })), got: [], events: [] }; c.g = s.g.map((r) => r.slice()); for (let i = 0; i < 7 && !c.out; i++) tick(c, m); if (done(c)) return n; if (c.out) continue;
      const key = [Math.round(c.x * 3), Math.round(c.y * 3), Math.round(c.vy / 3), Math.round(c.vx / 3), c.held ? 1 : 0, c.moths.filter((q) => !q.gone && Math.abs(q.x - c.x) < 7).map((q) => Math.round(q.x)).join()].join('|'); if (seen.has(key)) continue; seen.add(key); push(c);
    }
  } return null;
}
if (isMainThread) {
LEVELS.forEach((l, i) => test(`Sock Jump level ${i + 1} can be finished`, () => assert.ok(solve(l), 'the robot got stuck')));
LEVELS.forEach((l, i) => test(`Sock Jump level ${i + 1} hides a lost sock that can be reached`, () => { assert.equal(l.join('').split('L').length, 2); assert.ok(solve(l, 60000, (c) => c.lost), 'out of reach'); }));
test('any chunk can follow any other, so surprise levels can be finished', async () => { // nearly a thousand pairs, so four robots share them
  const stuck = await Promise.all([0, 1, 2, 3].map((part) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: part }); w.once('message', ok); w.once('error', no); }))); assert.deepEqual(stuck.flat(), []);
});
test('a surprise level is seven chunks long', () => assert.equal(surprise()[0].length, 6 + 7 * 12 + 8));
} else { const K = Object.keys(CHUNKS), stuck = []; K.forEach((a, i) => K.forEach((b, j) => { if ((i + j) % 4 === workerData && !solve(join([a, b]), 20000)) stuck.push(`${a} then ${b}`); })); parentPort.postMessage(stuck); }
