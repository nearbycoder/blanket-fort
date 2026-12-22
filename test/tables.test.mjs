// The rules of the four newer board games in table-rules.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { RULES, legal, think, NEAR, MILLS, flips } from '../web/shared/table-rules.js';
const { morris, mancala, flapjacks, hop } = RULES, put = (n, at) => { const b = Array(n).fill(null); for (const [who, l] of Object.entries(at)) for (const i of l) b[i] = +who; return b; };

test('every new game can be played to its end, and a move never changes the state it came from', () => {
  for (const id of ['morris', 'mancala', 'flapjacks', 'hop']) for (let g = 0; g < 40; g++) {
    const G = RULES[id]; let s = G.start(), n = 0;
    while (!G.result(s).over) { const moves = G.moves(s); assert.ok(moves.length, `${id} got stuck`); const m = moves[Math.floor(Math.random() * moves.length)], was = JSON.stringify(s); assert.ok(legal(id, s, m)); const next = G.play(s, m); assert.equal(JSON.stringify(s), was); s = JSON.parse(JSON.stringify(next)); assert.ok(++n < 4000, `${id} went on for ever`); }
    assert.ok([0, 1, null].includes(G.result(s).winner));
  }
});
test('the bunny only makes moves that are allowed', () => { for (const id of ['morris', 'mancala', 'flapjacks', 'hop']) { let s = RULES[id].start(); for (let i = 0; i < 14 && !RULES[id].result(s).over; i++) { const m = think(id, s, 0); assert.ok(legal(id, s, m)); s = RULES[id].play(s, m); } } });

test('morris: the board is joined up the right way', () => {
  assert.equal(MILLS.length, 16); assert.ok(NEAR.every((l, i) => l.every((q) => NEAR[q].includes(i)))); assert.equal(NEAR.flat().length, 64);
  assert.ok([...Array(24).keys()].every((i) => MILLS.filter((m) => m.includes(i)).length === 2));
});
test('morris: a mill takes one, but not out of a mill unless there is nothing else', () => {
  let s = { ...morris.start(), board: put(24, { 0: [0, 1], 1: [8, 9, 10, 20] }), hand: [5, 5] }; s = morris.play(s, 2); assert.equal(s.take, true); assert.equal(s.turn, 0); assert.deepEqual(morris.moves(s), [20]);
  s = morris.play(s, 20); assert.equal(s.turn, 1); assert.equal(s.board[20], null);
  assert.deepEqual(morris.moves({ ...s, turn: 0, take: true }), [8, 9, 10]);
});
test('morris: slide next door, hop with three, lose with two or with nowhere to go, and draw when nothing happens', () => {
  const at = { ...morris.start(), hand: [0, 0] };
  assert.deepEqual(morris.moves({ ...at, board: put(24, { 0: [0, 12, 14, 20], 1: [7, 16, 18, 22] }) }).filter((m) => m[0] === 0), [[0, 1]]);
  assert.equal(morris.moves({ ...at, board: put(24, { 0: [0, 12, 14], 1: [7, 16, 18, 22] }) }).length, 3 * 17);
  assert.deepEqual(morris.result({ ...at, board: put(24, { 0: [0, 12], 1: [7, 16, 18] }) }), { over: true, winner: 1 });
  assert.deepEqual(morris.result({ ...at, board: put(24, { 0: [0, 2, 4, 6], 1: [1, 3, 5, 7] }) }), { over: true, winner: 1 });
  assert.deepEqual(morris.result({ ...at, quiet: 50, board: put(24, { 0: [0, 2, 4, 6], 1: [9, 11, 13, 15] }) }), { over: true, winner: null });
});

test('mancala: one stone in each cup, and the last one home means another go', () => {
  const s = mancala.play(mancala.start(), 2); assert.deepEqual(s.board, [4, 4, 0, 5, 5, 5, 1, 4, 4, 4, 4, 4, 4, 0]); assert.equal(s.turn, 0);
  assert.equal(mancala.play(s, 0).turn, 1); assert.ok(!legal('mancala', s, 2)); assert.ok(!legal('mancala', s, 7));
});
test('mancala: walk past their store, catch from an empty cup, and sweep up at the end', () => {
  const far = mancala.play({ board: [0, 0, 0, 0, 1, 9, 0, 1, 1, 1, 1, 1, 1, 0], turn: 0 }, 5); assert.equal(far.board[13], 0); assert.deepEqual(far.sown, [6, 7, 8, 9, 10, 11, 12, 0, 1]); assert.deepEqual(far.caught, [1, 11]); assert.equal(far.board[6], 1 + 1 + 2);
  const none = mancala.play({ board: [1, 0, 0, 0, 0, 2, 0, 1, 1, 1, 1, 0, 1, 0], turn: 0 }, 0); assert.equal(none.caught, null); assert.equal(none.board[1], 1);
  const end = mancala.play({ board: [0, 0, 0, 0, 0, 1, 20, 3, 0, 2, 0, 0, 0, 22], turn: 0 }, 5); assert.deepEqual(mancala.result(end), { over: true, winner: 1 }); assert.equal(end.board[6], 21); assert.equal(end.board[13], 27);
});
test('mancala: no stone is ever lost', () => { let s = mancala.start(); while (!mancala.result(s).over) { const m = mancala.moves(s); s = mancala.play(s, m[Math.floor(Math.random() * m.length)]); assert.equal(s.board.reduce((a, b) => a + b), 48); } });

test('flapjacks: only moves that flip something, every way at once, and never round the edge', () => {
  const s = flapjacks.start(); assert.deepEqual(flapjacks.moves(s), [19, 26, 37, 44]); const n = flapjacks.play(s, 19); assert.equal(n.board[27], 0); assert.equal(n.board.filter((v) => v === 0).length, 4); assert.equal(n.turn, 1);
  assert.deepEqual(flips(put(64, { 0: [9], 1: [7, 8] }), 6, 0), []);
  assert.deepEqual(flips(put(64, { 0: [0, 7, 56, 59], 1: [9, 18, 28, 21, 14, 34, 41, 48, 35, 43, 51] }), 27, 0).sort((a, b) => a - b), [9, 18, 35, 43, 51]);
});
test('flapjacks: if they cannot go, you go again, and when nobody can, the most pancakes win', () => {
  const s = flapjacks.play({ board: put(64, { 0: [0, 16], 1: [1, 17, 18] }), turn: 0 }, 2); assert.equal(s.turn, 0); assert.equal(s.passed, true);
  assert.deepEqual(flapjacks.result({ board: put(64, { 0: [0, 1, 2], 1: [40] }), turn: 1 }), { over: true, winner: 0 });
});

test('hop home: roll first, then hop, and a six goes again', () => {
  let s = hop.start(); assert.deepEqual(hop.moves(s), ['roll']); s = hop.play(s, 'roll'); assert.ok(s.die >= 1 && s.die <= 6); assert.equal(s.turn, 0); assert.deepEqual(hop.moves(s), [0, 1, 2]);
  const six = hop.play({ ...hop.start(), die: 6 }, 1); assert.deepEqual(six.board[0], [-1, 5, -1]); assert.equal(six.turn, 0); assert.equal(six.die, null); assert.equal(hop.play({ ...hop.start(), die: 3 }, 1).turn, 1);
});
test('hop home: bump on a plain square, never on a cushion, and any roll will do to get home', () => {
  const at = (mine, theirs, die) => hop.play({ board: [[mine, -1, -1], [theirs, -1, -1]], turn: 0, die }, 0);
  assert.deepEqual(at(12, 2, 2).bumped, [0]); assert.equal(at(12, 2, 2).board[1][0], -1); assert.equal(at(4, 18, 2).board[1][0], 18); assert.equal(at(12, 3, 2).board[1][0], 3);
  assert.equal(at(22, -1, 5).board[0][0], 24); assert.deepEqual(hop.result({ board: [[24, 24, 24], [3, 24, 24]], turn: 1, die: null }), { over: true, winner: 0 });
});
