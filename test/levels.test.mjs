// A little robot plays every level of our games, to prove they can be finished.
import test from 'node:test'; import assert from 'node:assert/strict'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { COURSES, tee, roll, rolling, hit } from '../web/sites/pillow-golf/course.js';
import { LEVELS, CHUNKS, join, start, tick, surprise } from '../web/sites/sock-jump/world.js';
import { area, lay, push as nudge, step as topple } from '../web/sites/domino-day/run.js'; import { IDEAS as TABLES, CHALLENGES } from '../web/sites/domino-day/plans.js';
import { begin, step as slide } from '../web/sites/doodle-sled/ride.js'; import { HILLS, JOBS } from '../web/sites/doodle-sled/hills.js';
import { board, step as tumble, solved } from '../web/sites/marble-run/board.js'; import { LEVELS as MARBLES, IDEAS as BOARDS } from '../web/sites/marble-run/plans.js';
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
const WAYS = {
  'Breakfast in Bed': [[0,520]], 'Three Naps': [[2,1150]], 'Slippery Sheet': [[2,1150]], 'Under the Duvet': [[4,1150]], 'The Long Lump': [[35,1150], [1,1150]], 'Dropped the Soap': [[2,1150]], 'Sock Windmill': [[13,1150], [2,520]], 'Mind the Tea': [[23,1150]], 'One Duck': [[0,520]], 'Hot Tap, Cold Tap': [[0,800]], 'The Big Yawn': [[3,1150]], 'Down the Plughole': [[2,260], [1,800]], 'The Whole Tub': [[12,1150], [0,1150]], 'Snore Lane': [[18,260], [1,1150], [3,1150]], 'The Sponge Gates': [[0,1150], [24,1150], [6,1150]], 'Bubble Trouble': [[38,800], [35,800]], 'Duck Parade': [[16,1150]], 'Toothpaste Twist': [[9,800], [3,1150], [15,1150]],
  'Butter Pat': [[0,520]], 'Biscuit Maze': [[7,1150],[3,800]], 'Spilled Jam': [[23,1150]], 'Teapot Slope': [[5,800]], 'Cereal Bowl': [[2,260],[2,1150]], 'Egg Timer': [[21,520],[3,1150]], 'Toast Rack': [[35,800],[4,1150],[8,800]], 'Sugar Spin': [[4,800],[0,260]], 'Grand Breakfast': [[15,800]],
  'Bouncy Balls': [[1,1150]], 'Wooden Blocks': [[4,1150]], 'Train Track': [[2,1150]], 'Toy Tunnel': [[4,1150]], 'Pop Goes the Bubble': [[2,1150],[32,1150]], 'Clockwork Parade': [[0,800]], 'Domino Alley': [[17,1150],[6,520]], 'Spinning Tops': [[39,1150]], 'Playroom Fortress': [[28,1150],[17,1150]],
  'Clover Patch': [[0,800]], 'Garden Hose': [[7,1150]], 'Muddy Puddles': [[0,800]], 'Flowerpot Wall': [[37,800],[3,260]], 'Rabbit Burrow': [[1,1150]], 'Sprinkler Spin': [[0,800]], 'Pond and Frogs': [[3,800]], 'Hedge Maze': [[8,1150],[23,800]], 'Secret Garden': [[0,800],[7,520]],
  'Torch Beam': [[0,260]], 'Fairy Light Alley': [[3,1150],[22,520],[1,520]], 'Hanging Socks': [[6,1150],[0,260]], 'Pillow Fort': [[17,520],[36,1150]], 'Cocoa Spill': [[7,1150]], 'Secret Passage': [[3,1150]], 'Cushion Pinball': [[1,800]], 'Midnight Tunnel': [[3,520],[8,800]], 'Grand Quilt Finale': [[17,1150],[33,800]],
};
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
// Dominoes: one push has to reach every domino and every toy, on a big table and on a small one.
const tables = [[1280, 744], [390, 788], [820, 1124]], shove = (T) => { nudge(T, T.doms[0], 1); let n = 0; while (topple(T, 1 / 120) && n++ < 20000); return T.things.every((g) => g.on); };
for (const [name, f] of Object.entries(TABLES)) test(`Domino Day: ${name} falls all the way`, () => { for (const [w, h] of tables) { const A = area(w, h), T = lay(f(A.h > A.w), w, h); assert.ok(shove(T) && T.doms.every((d) => d.go), `${w} wide`); } });
CHALLENGES.forEach((c, i) => test(`Domino Day challenge ${i + 1} can be done, and not by doing nothing`, () => { for (const [w, h] of tables) { const A = area(w, h), o = { flip: A.h > A.w, fixed: c.s.length }, set = (more) => lay({ strokes: [...c.s, ...more], extras: c.x, ponds: c.p, tidy: true }, w, h, o); assert.ok(shove(set(c.sol)), `${w} wide`); assert.ok(!shove(set([]))); } }));
// Sleds: every ready hill gets the bunny to the flag past every star, and every puzzle needs its missing bit.
const sled = (lines, things) => { const s = begin(); for (let i = 0; i < 1500 && !s.won && !s.out && s.p[0].y < 5000; i++) slide(s, lines, things); return !!s.won && things.every((g, i) => g[0] !== 'star' || s.got.has(i)); };
for (const q of HILLS) test(`Doodle Sled: ${q.name} gets to the flag`, () => assert.ok(sled(q.lines, q.things)));
for (const q of JOBS) test(`Doodle Sled puzzle: ${q.name} can be finished, and not by doing nothing`, () => { assert.ok(sled([...q.lines, ...q.sol], [...q.things, ...q.add ?? []])); assert.ok(!sled(q.lines, q.things)); });
// Marbles: each puzzle's answer works whatever way the marbles wobble, and the ready boards use every bit and never jam.
const pourOut = (l, parts, secs, seed) => { let z = seed; const s = board({ ...l, set: l.set?.map((p) => ({ ...p })) }, parts.map((p) => ({ ...p })), () => (z = (z * 1664525 + 1013904223) >>> 0) / 4294967296); s.pour = true; for (let i = 0; i < secs * 60; i++) { tumble(s); if (l.outs.length && solved(s)) return true; } return l.outs.length ? false : s; };
MARBLES.forEach((l, i) => test(`Marble Run puzzle ${i + 1} can be done, and not by doing nothing`, () => { for (const seed of [5, 96, 187]) assert.ok(pourOut(l, l.sol, 30, seed), `marbles ${seed}`); assert.ok(!pourOut(l, [], 20, 8)); }));
for (const q of BOARDS) test(`Marble Run: ${q.name} runs to the end`, () => { const s = pourOut({ in: q.in, outs: [], walls: [] }, q.parts, 40, 3); assert.deepEqual(s.parts.filter((p) => !s.used.has(p)).map((p) => p.t), []); assert.ok(s.stuck <= s.poured * .05); });
test('a surprise level is seven chunks long', () => assert.equal(surprise()[0].length, 6 + 7 * 12 + 8));
} else { const K = Object.keys(CHUNKS), stuck = []; K.forEach((a, i) => K.forEach((b, j) => { if ((i + j) % 4 === workerData && !solve(join([a, b]), 20000)) stuck.push(`${a} then ${b}`); })); parentPort.postMessage(stuck); }
