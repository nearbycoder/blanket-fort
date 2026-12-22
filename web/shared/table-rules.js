// Rules for the two-player games. Used by the browser (to show moves) and by
// the server (to check them). A state is plain JSON: { board, turn, ... }.
// Every game has: start(), moves(state), play(state, move), result(state), rate(state, me)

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
