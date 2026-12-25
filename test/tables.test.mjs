// The rules of the four newer board games in table-rules.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { RULES, legal, think, NEAR, MILLS, flips, HEX_NEAR, ALQ_NEAR, SIM_EDGES, SIM_TRIS, LADDERS, SLIDES, HALMA_GOALS } from '../web/shared/table-rules.js';
import { LESSONS } from '../web/sites/table-top/lessons.js';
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

const EXTRA_IDS = [
  'gomoku', 'hex', 'order', 'tama', 'sim', 'breakthrough', 'konane', 'seega',
  'alquerque', 'halma', 'snakes', 'chomp', 'nim', 'oware', 'kayles', 'isola',
];

test('table-top has all 24 games registered with rules and valid interactive lessons', () => {
  const all = Object.keys(RULES);
  assert.equal(all.length, 24);
  for (const id of all) {
    assert.ok(Array.isArray(LESSONS[id]) && LESSONS[id].length >= 1, `${id} missing lessons`);
    const G = RULES[id];
    for (let idx = 0; idx < LESSONS[id].length; idx++) {
      const l = LESSONS[id][idx];
      const s = { ...G.start(), turn: 0, ...l.s };
      assert.ok(legal(id, s, l.want), `${id} lesson step ${idx} want move ${JSON.stringify(l.want)} is not legal`);
      const was = JSON.stringify(s);
      G.play(s, l.want);
      assert.equal(JSON.stringify(s), was, `${id} lesson step ${idx} mutated state`);
    }
  }
});

test('all 16 new games play randomly to a clean finish from either starting player without mutating state', () => {
  for (const id of EXTRA_IDS) {
    const G = RULES[id];
    for (let g = 0; g < 30; g++) {
      let s = G.start();
      if (g % 2 === 1) s.turn = 1;
      let n = 0;
      while (!G.result(s).over) {
        const moves = G.moves(s);
        assert.ok(moves.length > 0, `${id} got stuck at ply ${n}`);
        const m = moves[Math.floor(Math.random() * moves.length)];
        const was = JSON.stringify(s);
        assert.ok(legal(id, s, m), `${id} produced illegal move`);
        const next = G.play(s, m);
        assert.equal(JSON.stringify(s), was, `${id} mutated prior state`);
        s = JSON.parse(JSON.stringify(next));
        assert.ok(++n < 4000, `${id} looped forever`);
      }
      assert.ok([0, 1, null].includes(G.result(s).winner), `${id} invalid winner`);
    }
  }
});

test('bunny AI always chooses legal moves across all 24 games (clever and sleepy modes)', () => {
  for (const id of Object.keys(RULES)) {
    for (const daydream of [0, 0.5]) {
      let s = RULES[id].start();
      for (let i = 0; i < 12 && !RULES[id].result(s).over; i++) {
        const m = think(id, s, daydream);
        assert.ok(legal(id, s, m), `${id} (daydream=${daydream}) chose illegal move ${JSON.stringify(m)}`);
        s = RULES[id].play(s, m);
      }
    }
  }
});

test('gomoku: five in a row wins in any direction', () => {
  const G = RULES.gomoku;
  let s = { ...G.start(), board: put(81, { 0: [38, 39, 40, 41], 1: [0, 1, 2] }) };
  assert.equal(G.result(s).over, false);
  s = G.play(s, 42);
  assert.equal(G.result(s).over, true);
  assert.equal(G.result(s).winner, 0);
  assert.equal(G.result(s).line.length, 5);
});

test('hex: symmetric 7x7 graph, top-bottom for Red and left-right for Blue', () => {
  assert.ok(HEX_NEAR.every((l, i) => l.every((q) => HEX_NEAR[q].includes(i))));
  const G = RULES.hex;
  const redWin = G.play({ ...G.start(), board: put(49, { 0: [2, 9, 16, 23, 30, 37] }) }, 44);
  assert.equal(G.result(redWin).winner, 0);
  const blueWin = G.play({ ...G.start(), turn: 1, board: put(49, { 1: [14, 15, 16, 17, 18, 19] }) }, 20);
  assert.equal(G.result(blueWin).winner, 1);
});

test('order & chaos: Order wins on 4-in-a-row of either colour; Chaos wins if board fills without one', () => {
  const G = RULES.order;
  const winBlue = G.play({ ...G.start(), board: put(25, { 1: [0, 6, 12] }) }, [18, 1]);
  assert.equal(G.result(winBlue).winner, 0);
  // 5x5 checkerboard with alternating rows shifted so no 4-in-a-row exists
  const noFour = [
    0, 0, 1, 0, 0,
    1, 1, 0, 1, 1,
    0, 0, 1, 0, 0,
    1, 1, 0, 1, 1,
    0, 0, 1, 0, 0,
  ];
  assert.deepEqual(G.result({ board: noFour, turn: 0 }), { over: true, winner: 1 });
});

test('tama (quarto mini): handing pieces and winning by any shared trait', () => {
  const G = RULES.tama;
  let s = G.start();
  assert.equal(G.moves(s).length, 16);
  s = G.play(s, 5);
  assert.equal(s.hand, 5);
  assert.equal(s.turn, 1);
  // Four pieces sharing ONLY bit 3 (all star: 8, 9, 10, 15)
  const near = { board: Object.assign(Array(16).fill(null), { 0: 8, 1: 9, 2: 10 }), hand: 15, turn: 0 };
  const won = G.play(near, 3);
  assert.equal(G.result(won).over, true);
  assert.equal(G.result(won).winner, 0);
});

test('sim: completing your own triangle makes you lose', () => {
  assert.equal(SIM_EDGES.length, 15);
  assert.equal(SIM_TRIS.length, 20);
  const G = RULES.sim;
  // Triangle [0, 1, 5] connects vertices (0,1), (0,2), (1,2)
  const s = G.play({ ...G.start(), board: put(15, { 0: [0, 1], 1: [2, 3] }) }, 5);
  assert.equal(G.result(s).over, true);
  assert.equal(G.result(s).winner, 1);
});

test('breakthrough: diagonal capture and far-edge victory', () => {
  const G = RULES.breakthrough;
  const cap = G.play({ board: put(36, { 0: [14, 24], 1: [7, 1] }), turn: 0 }, [14, 7]);
  assert.equal(cap.board[7], 0);
  assert.equal(cap.took, true);
  const win = G.play({ board: put(36, { 0: [8], 1: [20] }), turn: 0 }, [8, 2]);
  assert.equal(G.result(win).winner, 0);
});

test('konane: opening removals and multi-stone straight-line jump', () => {
  const G = RULES.konane;
  let s = G.start();
  assert.ok(G.moves(s).includes(14));
  s = G.play(s, 14);
  assert.ok(G.moves(s).includes(15));
  s = G.play(s, 15);
  assert.ok(legal('konane', s, [12, 14]));
  // Double jump across row 2: Red at 12, Blue at 13, empty 14, Blue at 15, empty 16
  const dbl = { board: put(36, { 0: [12], 1: [13, 15] }), turn: 0, first: 14 };
  assert.ok(legal('konane', dbl, [12, 16]));
  const after = G.play(dbl, [12, 16]);
  assert.equal(after.board[13], null);
  assert.equal(after.board[15], null);
  assert.equal(after.board[16], 0);
});

test('seega: place two per turn excluding centre, then sandwich capture', () => {
  const G = RULES.seega;
  let s = G.start();
  assert.ok(!legal('seega', s, 12));
  s = G.play(s, 0);
  assert.equal(s.turn, 0);
  assert.equal(s.sub, 1);
  s = G.play(s, 1);
  assert.equal(s.turn, 1);
  assert.equal(s.sub, 0);
  const sand = G.play({ board: put(25, { 0: [6, 13, 24], 1: [12, 20, 21] }), hand: [0, 0], sub: 0, turn: 0, quiet: 0 }, [6, 11]);
  assert.deepEqual(sand.caught, [12]);
  assert.equal(sand.board[12], null);
});

test('alquerque: symmetric star links, mandatory jumps, and multi-jump chain', () => {
  assert.ok(ALQ_NEAR.every((l, i) => l.every((q) => ALQ_NEAR[q].includes(i))));
  const G = RULES.alquerque;
  const s = { board: put(25, { 0: [24], 1: [18, 8] }), turn: 0, chain: null, quiet: 0 };
  // Mandatory diagonal jump 24 -> 12 over 18, then chain jump 12 -> 4? Wait 12=(2,2), 8=(3,1), 4=(4,0)!
  assert.deepEqual(G.moves(s), [[24, 12]]);
  const mid = G.play(s, [24, 12]);
  assert.equal(mid.chain, 12);
  assert.equal(mid.turn, 0);
  assert.deepEqual(G.moves(mid), [[12, 4]]);
  const fin = G.play(mid, [12, 4]);
  assert.equal(G.result(fin).winner, 0);
});

test('halma: chain hop over multiple pieces and opposite camp win', () => {
  const G = RULES.halma;
  const s = { board: put(36, { 0: [30], 1: [24, 12] }), turn: 0, plies: 0 };
  // 30 -> jump over 24 to 18 -> jump over 12 to 6!
  assert.ok(legal('halma', s, [30, 6]));
  const won = G.play({ board: put(36, { 0: [3, 4, 5, 10, 11, 16], 1: [19, 24, 25, 30, 31, 32] }), turn: 0, plies: 10 }, [16, 17]);
  assert.equal(G.result(won).winner, 0);
});

test('snakes: sunny ladders climb up, silly banana slides drop down, both at 35 wins', () => {
  const G = RULES.snakes;
  const climb = G.play({ board: [[-1, -1], [-1, -1]], turn: 0, die: 3 }, 0);
  assert.equal(climb.board[0][0], LADDERS[2]);
  assert.equal(climb.event[0], 'ladder');
  const slip = G.play({ board: [[12, -1], [-1, -1]], turn: 0, die: 3 }, 0);
  assert.equal(slip.board[0][0], SLIDES[15]);
  assert.equal(slip.event[0], 'slide');
  const win = G.play({ board: [[33, 35], [10, 10]], turn: 0, die: 4 }, 0);
  assert.equal(G.result(win).winner, 0);
});

test('chomp: bites bottom-right rectangle and eating spicy pepper loses', () => {
  const G = RULES.chomp;
  const s = G.play(G.start(), 6); // (1,1) removes 4x3 = 12 squares
  assert.equal(s.bit.length, 12);
  assert.equal(s.board.filter(Boolean).length, 8);
  const lose = G.play({ board: Array.from({ length: 20 }, (_, i) => +(i === 0)), turn: 0 }, 0);
  assert.deepEqual(G.result(lose), { over: true, winner: 1 });
});

test('nim: taking pebbles from one pile and winning on last pebble', () => {
  const G = RULES.nim;
  const s = G.play(G.start(), [3, 5]);
  assert.deepEqual(s.board, [1, 3, 5, 2]);
  const win = G.play({ board: [0, 0, 3, 0], turn: 0 }, [2, 3]);
  assert.deepEqual(G.result(win), { over: true, winner: 0 });
});

test('oware: sowing, chained 2-or-3 harvest, grand slam protection, and seed conservation', () => {
  const G = RULES.oware;
  const harv = G.play({ board: [0, 0, 0, 0, 0, 2, 2, 1, 0, 4, 4, 4], store: [0, 0], turn: 0, quiet: 0 }, 5);
  assert.equal(harv.store[0], 5);
  assert.deepEqual(harv.caught.sort((a, b) => a - b), [6, 7]);
  // Grand slam: capturing all opponent seeds yields 0 capture
  const gs = G.play({ board: [1, 0, 0, 0, 0, 2, 2, 1, 0, 0, 0, 0], store: [0, 0], turn: 0, quiet: 0 }, 5);
  assert.equal(gs.store[0], 0);
  assert.equal(gs.board[6] + gs.board[7], 5);
  // Seed conservation over a full random game
  let s = G.start();
  while (!G.result(s).over) {
    const ms = G.moves(s);
    s = G.play(s, ms[Math.floor(Math.random() * ms.length)]);
    assert.equal(s.board.reduce((a, b) => a + b, 0) + s.store[0] + s.store[1], 48);
  }
});

test('kayles: knock 1 or 2 adjacent pins, never non-adjacent, last pin wins', () => {
  const G = RULES.kayles;
  const s = G.play(G.start(), [4, 5]);
  assert.equal(s.board[4], 0);
  assert.equal(s.board[5], 0);
  assert.ok(!legal('kayles', s, [3, 6]));
  const win = G.play({ board: [0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0], turn: 1 }, [2, 3]);
  assert.deepEqual(G.result(win), { over: true, winner: 1 });
});

test('isola: two-step move then melt, and trapping rival wins', () => {
  const G = RULES.isola;
  let s = G.start();
  s = G.play(s, 17);
  assert.equal(s.step, 'melt');
  assert.equal(s.turn, 0);
  assert.ok(!legal('isola', s, 17));
  assert.ok(!legal('isola', s, 2));
  s = G.play(s, 7);
  assert.equal(s.step, 'move');
  assert.equal(s.turn, 1);
  assert.equal(s.board[7], 0);
  // Trap Blue at corner 0: neighbors 1, 5, 6 all melted
  const trap = { board: Array.from({ length: 25 }, (_, i) => ([1, 5, 6].includes(i) ? 0 : 1)), pos: [12, 0], step: 'move', turn: 1 };
  assert.deepEqual(G.result(trap), { over: true, winner: 0 });
});
