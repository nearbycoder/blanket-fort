// Rules for the two-player games. Used by the browser (to show moves) and by
// the server (to check them). A state is plain JSON: { board, turn, ... }.
// Every game has: start(), moves(state), play(state, move), result(state), rate(state, me)
import { MORE_RULES, HEX_NEAR, ALQ_NEAR, SIM_EDGES, SIM_TRIS, LADDERS, SLIDES, HALMA_GOALS, QUARTO_LINES } from '../sites/table-top/rules-more.js';
export { HEX_NEAR, ALQ_NEAR, SIM_EDGES, SIM_TRIS, LADDERS, SLIDES, HALMA_GOALS, QUARTO_LINES };

const clone = (s) => JSON.parse(JSON.stringify(s));
const lines = (w, h, n) => {
  const out = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
    const l = Array.from({ length: n }, (_, i) => [x + dx * i, y + dy * i]);
    if (l.every(([a, b]) => a >= 0 && a < w && b >= 0 && b < h)) out.push(l.map(([a, b]) => b * w + a));
  }
  return out;
};
const inRow = (all) => (s) => {
  for (const l of all) { const v = s.board[l[0]]; if (v !== null && l.every((i) => s.board[i] === v)) return { over: true, winner: v, line: l }; }
  return s.board.includes(null) ? { over: false } : { over: true, winner: null };
};
const LINES3 = lines(3, 3, 3), LINES4 = lines(7, 6, 4);

// Nine Men's Morris: three squares inside each other, 8 points on each, clockwise from the top left. Point = square * 8 + place.
export const NEAR = Array.from({ length: 24 }, (_, i) => { const r = i >> 3, p = i % 8, out = [r * 8 + (p + 1) % 8, r * 8 + (p + 7) % 8]; if (p % 2) for (const q of [r - 1, r + 1]) if (q >= 0 && q < 3) out.push(q * 8 + p); return out; });
export const MILLS = [0, 1, 2].flatMap((r) => [0, 2, 4, 6].map((p) => [p, p + 1, (p + 2) % 8].map((q) => r * 8 + q))).concat([1, 3, 5, 7].map((p) => [p, p + 8, p + 16]));
const milled = (b, i) => MILLS.some((m) => m.includes(i) && m.every((q) => b[q] === b[i]));
// Flapjacks: which pancakes would turn over
const WAYS = [-9, -8, -7, -1, 1, 7, 8, 9];
export const flips = (b, i, me) => {
  const out = []; if (b[i] !== null) return out;
  for (const d of WAYS) { const run = []; let x = i % 8, q = i; for (;;) { const nx = (q + d) % 8, n = q + d; if (n < 0 || n > 63 || Math.abs(nx - x) > 1) break; if (b[n] === null) break; if (b[n] === me) { out.push(...run); break; } run.push(n); q = n; x = nx; } }
  return out;
};
const spread = (s) => s.board.flatMap((v, i) => (flips(s.board, i, s.turn).length ? [i] : []));
const CORNERS = [0, 7, 56, 63];

export const RULES = {
  noughts: {
    name: 'Noughts and Crosses',
    start: () => ({ board: Array(9).fill(null), turn: 0 }),
    moves: (s) => s.board.flatMap((v, i) => (v === null ? [i] : [])),
    play(s, i) { const n = clone(s); n.board[i] = s.turn; n.turn = 1 - s.turn; n.last = i; return n; },
    result: inRow(LINES3),
    rate: () => 0,
    depth: 6,
  },
  four: {
    name: 'Four in a Row',
    start: () => ({ board: Array(42).fill(null), turn: 0 }),
    moves: (s) => [3, 2, 4, 1, 5, 0, 6].filter((x) => s.board[x] === null),
    play(s, x) { const n = clone(s); let y = 5; while (n.board[y * 7 + x] !== null) y--; n.board[y * 7 + x] = s.turn; n.turn = 1 - s.turn; n.last = y * 7 + x; return n; },
    result: inRow(LINES4),
    rate(s, me) {
      let r = 0;
      for (const l of LINES4) { let a = 0, b = 0; for (const i of l) { if (s.board[i] === me) a++; else if (s.board[i] !== null) b++; } if (a && !b) r += a * a; if (b && !a) r -= b * b; }
      return r;
    },
    depth: 4,
  },
  boxes: {
    name: 'Dots and Boxes',
    // 4x4 boxes. Edges: 20 horizontal (y*4+x), then 20 vertical (20 + y*5+x)
    start: () => ({ edges: Array(40).fill(0), board: Array(16).fill(null), turn: 0 }),
    moves: (s) => s.edges.flatMap((v, i) => (v ? [] : [i])),
    around: (b) => { const x = b % 4, y = b >> 2; return [y * 4 + x, (y + 1) * 4 + x, 20 + y * 5 + x, 21 + y * 5 + x]; },
    play(s, i) {
      const n = clone(s); n.edges[i] = 1; n.last = i; let got = false;
      for (let b = 0; b < 16; b++) if (n.board[b] === null && this.around(b).every((e) => n.edges[e])) { n.board[b] = s.turn; got = true; }
      if (!got) n.turn = 1 - s.turn;
      return n;
    },
    result(s) {
      if (s.board.includes(null)) return { over: false };
      const a = s.board.filter((v) => v === 0).length;
      return { over: true, winner: a === 8 ? null : a > 8 ? 0 : 1 };
    },
    rate: (s, me) => s.board.reduce((t, v) => t + (v === me ? 1 : v === null ? 0 : -1), 0),
    depth: 2,
  },
  draughts: {
    name: 'Draughts',
    // 8x8, player 0 moves up. Pieces: 0/1 plain, 2/3 kings. If you can jump, you must.
    start: () => ({ board: Array.from({ length: 64 }, (_, i) => { const x = i % 8, y = i >> 3; return (x + y) % 2 ? (y < 3 ? 1 : y > 4 ? 0 : null) : null; }), turn: 0, chain: null }),
    steps(s, i) {
      const p = s.board[i], x = i % 8, y = i >> 3, hop = [], walk = [];
      for (const dy of p > 1 ? [-1, 1] : p === 0 ? [-1] : [1]) for (const dx of [-1, 1]) {
        const at = (n) => (x + dx * n < 0 || x + dx * n > 7 || y + dy * n < 0 || y + dy * n > 7 ? undefined : s.board[(y + dy * n) * 8 + x + dx * n]);
        if (at(1) === null) walk.push([i, (y + dy) * 8 + x + dx]);
        else if (at(1) !== undefined && at(1) % 2 !== p % 2 && at(2) === null) hop.push([i, (y + dy * 2) * 8 + x + dx * 2]);
      }
      return { hop, walk };
    },
    moves(s) {
      const mine = s.chain != null ? [s.chain] : s.board.flatMap((v, i) => (v !== null && v % 2 === s.turn ? [i] : []));
      const all = mine.map((i) => this.steps(s, i)), hops = all.flatMap((a) => a.hop);
      return hops.length || s.chain != null ? hops : all.flatMap((a) => a.walk);
    },
    play(s, [a, b]) {
      const n = clone(s); let p = n.board[a]; n.board[a] = null; n.last = b;
      const row = b >> 3, crowned = p < 2 && row === (p === 0 ? 0 : 7);
      if (crowned) p += 2;
      n.board[b] = p; n.chain = null;
      if (Math.abs(b - a) > 10) {
        n.board[(a + b) / 2] = null;
        if (!crowned && this.steps(n, b).hop.length) { n.chain = b; return n; }
      }
      n.turn = 1 - s.turn;
      return n;
    },
    result(s) { return this.moves(s).length ? { over: false } : { over: true, winner: 1 - s.turn }; },
    rate: (s, me) => s.board.reduce((t, v) => t + (v === null ? 0 : (v % 2 === me ? 1 : -1) * (v > 1 ? 5 : 3)), 0),
    depth: 4,
  },
  morris: {
    name: "Nine Men's Morris",
    // Put nine down each, then slide them. Three in a row takes one of theirs. Down to three, they may hop anywhere.
    start: () => ({ board: Array(24).fill(null), hand: [9, 9], turn: 0, take: false, quiet: 0 }),
    men: (s, me) => s.hand[me] + s.board.filter((v) => v === me).length,
    moves(s) {
      if (s.take) { const theirs = s.board.flatMap((v, i) => (v === 1 - s.turn ? [i] : [])), loose = theirs.filter((i) => !milled(s.board, i)); return loose.length ? loose : theirs; }
      const empty = s.board.flatMap((v, i) => (v === null ? [i] : []));
      if (s.hand[s.turn]) return empty;
      const hop = this.men(s, s.turn) === 3;
      return s.board.flatMap((v, i) => (v === s.turn ? (hop ? empty : NEAR[i].filter((q) => s.board[q] === null)).map((q) => [i, q]) : []));
    },
    play(s, m) {
      const n = clone(s);
      if (s.take) { n.board[m] = null; n.take = false; n.turn = 1 - s.turn; n.quiet = 0; n.last = m; return n; }
      const to = Array.isArray(m) ? m[1] : m;
      if (Array.isArray(m)) { n.board[m[0]] = null; n.quiet++; } else { n.hand[s.turn]--; n.quiet = 0; }
      n.board[to] = s.turn; n.last = to;
      if (milled(n.board, to)) n.take = true; else n.turn = 1 - s.turn;
      return n;
    },
    result(s) {
      if (s.take) return { over: false };
      if (this.men(s, s.turn) < 3 || !this.moves(s).length) return { over: true, winner: 1 - s.turn };
      return s.quiet >= 50 ? { over: true, winner: null } : { over: false }; // fifty slides and nobody took anything: shake hands
    },
    rate(s, me) {
      let r = (this.men(s, me) - this.men(s, 1 - me)) * 20 + (s.take ? (s.turn === me ? 12 : -12) : 0);
      for (const m of MILLS) { let a = 0, b = 0; for (const i of m) { if (s.board[i] === me) a++; else if (s.board[i] !== null) b++; } if (!b) r += a === 3 ? 4 : a === 2 ? 3 : 0; if (!a) r -= b === 3 ? 4 : b === 2 ? 3 : 0; }
      s.board.forEach((v, i) => { if (v !== null) r += (v === me ? 1 : -1) * NEAR[i].filter((q) => s.board[q] === null).length * .5; });
      return r;
    },
    depth: 2,
  },
  mancala: {
    name: 'Mancala',
    // Cups 0 to 5 and store 6 belong to player 0, cups 7 to 12 and store 13 to player 1. Stones go round one at a time.
    start: () => ({ board: Array.from({ length: 14 }, (_, i) => (i % 7 === 6 ? 0 : 4)), turn: 0 }),
    moves: (s) => [0, 1, 2, 3, 4, 5].map((i) => i + s.turn * 7).filter((i) => s.board[i]),
    play(s, m) {
      const n = clone(s), b = n.board, home = s.turn * 7 + 6, skip = 13 - s.turn * 7; let left = b[m], i = m; b[m] = 0; n.last = m; n.sown = []; n.caught = null; n.swept = false;
      while (left) { i = (i + 1) % 14; if (i === skip) continue; b[i]++; left--; n.sown.push(i); }
      if (i !== home && b[i] === 1 && Math.floor(i / 7) === s.turn && b[12 - i]) { n.caught = [i, 12 - i]; b[home] += 1 + b[12 - i]; b[i] = b[12 - i] = 0; }
      if (i !== home) n.turn = 1 - s.turn;
      if ([0, 7].some((o) => b.slice(o, o + 6).every((v) => !v))) for (const o of [0, 7]) for (let k = o; k < o + 6; k++) if (b[k]) { b[o + 6] += b[k]; b[k] = 0; n.swept = true; }
      return n;
    },
    result(s) { return s.board.some((v, i) => v && i % 7 !== 6) ? { over: false } : { over: true, winner: s.board[6] === s.board[13] ? null : s.board[6] > s.board[13] ? 0 : 1 }; },
    rate: (s, me) => (s.board[6] - s.board[13]) * (me ? -1 : 1),
    depth: 3,
  },
  flapjacks: {
    name: 'Flapjacks',
    // Trap theirs between two of yours and they flip over. If only one of you can go, they go again.
    start: () => ({ board: Array.from({ length: 64 }, (_, i) => (i === 27 || i === 36 ? 1 : i === 28 || i === 35 ? 0 : null)), turn: 0 }),
    moves: spread,
    play(s, i) {
      const n = clone(s), f = flips(s.board, i, s.turn); for (const q of [i, ...f]) n.board[q] = s.turn;
      n.last = i; n.turn = 1 - s.turn; n.passed = false;
      if (!spread(n).length) { n.turn = s.turn; n.passed = spread(n).length > 0; }
      return n;
    },
    result(s) {
      if (spread(s).length || spread({ ...s, turn: 1 - s.turn }).length) return { over: false };
      const a = s.board.filter((v) => v === 0).length, b = s.board.filter((v) => v === 1).length;
      return { over: true, winner: a === b ? null : a > b ? 0 : 1 };
    },
    rate(s, me) {
      let r = 0, full = 0; for (const v of s.board) if (v !== null) full++;
      s.board.forEach((v, i) => { if (v === null) return; const x = i % 8, y = i >> 3, edge = x === 0 || x === 7 || y === 0 || y === 7, near = CORNERS.find((c) => Math.abs(c % 8 - x) < 2 && Math.abs((c >> 3) - y) < 2); r += (v === me ? 1 : -1) * (CORNERS.includes(i) ? 30 : near !== undefined && s.board[near] === null ? -8 : edge ? 4 : full > 48 ? 2 : 0); });
      return r + (spread(s).length - spread({ ...s, turn: 1 - s.turn }).length) * (s.turn === me ? 1.5 : -1.5);
    },
    depth: 2,
  },
  hop: {
    name: 'Hop Home',
    // Three bunnies each, 24 squares round. -1 is still in bed, 24 is home. Player 1 starts half way round. Every sixth square is a cushion.
    start: () => ({ board: [[-1, -1, -1], [-1, -1, -1]], turn: 0, die: null }),
    square: (me, p) => (p + me * 12) % 24,
    moves: (s) => (s.die === null ? ['roll'] : s.board[s.turn].flatMap((p, i) => (p < 24 ? [i] : []))),
    play(s, m) {
      const n = clone(s), me = s.turn; n.bumped = [];
      if (m === 'roll') { n.die = 1 + Math.floor(Math.random() * 6); n.rolls = (s.rolls ?? 0) + 1; return n; }
      const p = Math.min(24, s.board[me][m] + s.die), at = this.square(me, p); n.board[me][m] = p; n.last = m;
      if (p < 24 && at % 6) n.board[1 - me] = n.board[1 - me].map((q, i) => (q >= 0 && q < 24 && this.square(1 - me, q) === at ? (n.bumped.push(i), -1) : q));
      n.die = null; n.again = s.die === 6; if (!n.again) n.turn = 1 - me;
      return n;
    },
    result(s) { const w = s.board.findIndex((b) => b.every((p) => p === 24)); return w < 0 ? { over: false } : { over: true, winner: w }; },
    rate(s, me) {
      const worth = (k) => s.board[k].reduce((t, p) => { if (p < 0) return t; if (p === 24) return t + 24; const at = this.square(k, p), risk = at % 6 ? s.board[1 - k].filter((q) => q < 24 && [1, 2, 3, 4, 5, 6].some((d) => q + d < 24 && this.square(1 - k, q + d) === at)).length : 0; return t + p - risk * p * .16; }, 0);
      return worth(me) - worth(1 - me);
    },
    depth: 1,
  },
  ...MORE_RULES,
};

export const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export const legal = (game, state, move) => !RULES[game].result(state).over && RULES[game].moves(state).some((m) => same(m, move));

// The dust bunny's brain: look a few moves ahead, and sometimes daydream.
export function think(game, state, daydream = 0.15) {
  const g = RULES[game], me = state.turn, moves = g.moves(state);
  if (Math.random() < daydream) return moves[Math.floor(Math.random() * moves.length)];
  const look = (s, d, a, b) => {
    const r = g.result(s);
    if (r.over) return r.winner === null ? 0 : r.winner === me ? 1000 + d : -1000 - d;
    if (!d) return g.rate(s, me);
    const mine = s.turn === me;
    for (const m of g.moves(s)) {
      const v = look(g.play(s, m), d - 1, a, b);
      if (mine) a = Math.max(a, v); else b = Math.min(b, v);
      if (a >= b) break;
    }
    return mine ? a : b;
  };
  const rated = moves.map((m) => [look(g.play(state, m), g.depth - 1, -Infinity, Infinity), m]);
  const best = Math.max(...rated.map((r) => r[0])), top = rated.filter((r) => r[0] === best);
  return top[Math.floor(Math.random() * top.length)][1];
}
