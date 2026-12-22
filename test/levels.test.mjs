// A little robot plays every level of our games, to prove they can be finished.
import test from 'node:test'; import assert from 'node:assert/strict'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { COURSES, tee, roll, rolling, hit } from '../web/sites/pillow-golf/course.js';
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
// The same robot, playing golf: it tries lots of putts from wherever the ball stops, until one goes in.
// WAYS are the putts it found before ([direction out of 40, power]). They are checked first, because looking takes a while.
const WAYS = { 'Breakfast in Bed': [[0,520]], 'Three Naps': [[2,1150]], 'Slippery Sheet': [[2,1150]], 'Under the Duvet': [[4,1150]], 'The Long Lump': [[35,1150], [1,1150]], 'Dropped the Soap': [[2,1150]], 'Sock Windmill': [[13,1150], [2,520]], 'Mind the Tea': [[23,1150]], 'One Duck': [[0,520]], 'Hot Tap, Cold Tap': [[0,800]], 'The Big Yawn': [[3,1150]], 'Down the Plughole': [[2,260], [1,800]], 'The Whole Tub': [[12,1150], [0,1150]], 'Snore Lane': [[18,260], [1,1150], [3,1150]], 'The Sponge Gates': [[0,1150], [24,1150], [6,1150]], 'Bubble Trouble': [[38,800], [35,800]], 'Duck Parade': [[16,1150]], 'Toothpaste Twist': [[9,800], [3,1150], [15,1150]] };
const replay = (hole, way) => { const s = tee(hole); for (const [a, power] of way) { hit(s, a / 40 * Math.PI * 2, power); let n = 0; do roll(s, 1 / 60); while (rolling(s) && !s.sunk && ++n < 900); } return s.sunk > 0; };
function putts(hole, most = 9) {
  let now = [Object.assign(tee(hole), { way: [] })]; const seen = new Set(); for (let shots = 1; shots <= most; shots++) { const next = [];
    for (const from of now) for (let a = 0; a < 40; a++) for (const power of [260, 520, 800, 1150]) { const s = { ...from, events: [], way: [...from.way, [a, power]] }; hit(s, a / 40 * Math.PI * 2, power); let n = 0; do roll(s, 1 / 60); while (rolling(s) && !s.sunk && ++n < 900); if (s.sunk) return s.way; if (n >= 900) continue; const key = `${Math.round(s.x / 45)},${Math.round(s.y / 45)}`; if (!seen.has(key)) { seen.add(key); next.push(s); } }
    now = next.sort((p, q) => Math.hypot(p.x - hole.cup[0], p.y - hole.cup[1]) - Math.hypot(q.x - hole.cup[0], q.y - hole.cup[1])).slice(0, 14); } return null;
}
if (isMainThread) {
COURSES.forEach((c) => c.holes.forEach((l) => test(`Pillow Golf, ${c.name}: ${l.name} can be holed`, () => { const known = WAYS[l.name] ?? [], way = replay(l, known) ? known : putts(l); assert.ok(way, 'never went in'); assert.ok(way.length <= l.par, `the robot needed ${way.length}, par is ${l.par}: ${JSON.stringify(way)}`); })));
LEVELS.forEach((l, i) => test(`Sock Jump level ${i + 1} can be finished`, () => assert.ok(solve(l), 'the robot got stuck')));
LEVELS.forEach((l, i) => test(`Sock Jump level ${i + 1} hides a lost sock that can be reached`, () => { assert.equal(l.join('').split('L').length, 2); assert.ok(solve(l, 60000, (c) => c.lost), 'out of reach'); }));
test('any chunk can follow any other, so surprise levels can be finished', async () => { // nearly a thousand pairs, so four robots share them
  const stuck = await Promise.all([0, 1, 2, 3].map((part) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: part }); w.once('message', ok); w.once('error', no); }))); assert.deepEqual(stuck.flat(), []);
});
test('a surprise level is seven chunks long', () => assert.equal(surprise()[0].length, 6 + 7 * 12 + 8));
} else { const K = Object.keys(CHUNKS), stuck = []; K.forEach((a, i) => K.forEach((b, j) => { if ((i + j) % 4 === workerData && !solve(join([a, b]), 20000)) stuck.push(`${a} then ${b}`); })); parentPort.postMessage(stuck); }
