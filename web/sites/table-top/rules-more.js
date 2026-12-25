// Sixteen additional two-player board games for Table Top.
// Pure JSON state: start(), moves(s), play(s, m), result(s), rate(s, me), depth.

const clone = (s) => JSON.parse(JSON.stringify(s));
const lines = (w, h, n) => {
  const out = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
    const l = Array.from({ length: n }, (_, i) => [x + dx * i, y + dy * i]);
    if (l.every(([a, b]) => a >= 0 && a < w && b >= 0 && b < h)) out.push(l.map(([a, b]) => b * w + a));
  }
  return out;
};

// Precomputed geometries exported for boards & tests
const LINES5_9 = lines(9, 9, 5);
const LINES4_5 = lines(5, 5, 4);
export const QUARTO_LINES = lines(4, 4, 4);

// Honeycomb Hex (7x7)
export const HEX_NEAR = Array.from({ length: 49 }, (_, i) => {
  const x = i % 7, y = Math.floor(i / 7), out = [];
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, -1], [-1, 1]]) {
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && nx < 7 && ny >= 0 && ny < 7) out.push(ny * 7 + nx);
  }
  return out;
});
function hexWin(b, who) {
  const start = who === 0 ? [0, 1, 2, 3, 4, 5, 6] : [0, 7, 14, 21, 28, 35, 42];
  const isEnd = (i) => (who === 0 ? i >= 42 : i % 7 === 6);
  const prev = Array(49).fill(-2), q = [];
  for (const s of start) if (b[s] === who) { prev[s] = -1; q.push(s); }
  while (q.length) {
    const cur = q.shift();
    if (isEnd(cur)) {
      const path = [];
      for (let p = cur; p !== -1; p = prev[p]) path.push(p);
      return path;
    }
    for (const n of HEX_NEAR[cur]) if (b[n] === who && prev[n] === -2) { prev[n] = cur; q.push(n); }
  }
  return null;
}
function hexDist(b, who) {
  const dist = Array(49).fill(99), dq = [];
  const start = who === 0 ? [0, 1, 2, 3, 4, 5, 6] : [0, 7, 14, 21, 28, 35, 42];
  const isEnd = (i) => (who === 0 ? i >= 42 : i % 7 === 6);
  for (const s of start) {
    if (b[s] === 1 - who) continue;
    const c = b[s] === who ? 0 : 1;
    dist[s] = c;
    if (c === 0) dq.unshift(s); else dq.push(s);
  }
  while (dq.length) {
    const u = dq.shift();
    if (isEnd(u)) return dist[u];
    for (const v of HEX_NEAR[u]) {
      if (b[v] === 1 - who) continue;
      const w = b[v] === who ? 0 : 1, nd = dist[u] + w;
      if (nd < dist[v]) { dist[v] = nd; if (w === 0) dq.unshift(v); else dq.push(v); }
    }
  }
  return 20;
}

// Triangle Dodge (K6: 6 dots, 15 edges, 20 triangles)
export const SIM_EDGES = [];
for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) SIM_EDGES.push([a, b]);
const simEdgeIndex = (a, b) => SIM_EDGES.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));
export const SIM_TRIS = [];
for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) for (let c = b + 1; c < 6; c++) {
  SIM_TRIS.push([simEdgeIndex(a, b), simEdgeIndex(b, c), simEdgeIndex(a, c)]);
}

// Star Draughts / Alquerque (5x5)
export const ALQ_NEAR = Array.from({ length: 25 }, (_, i) => {
  const x = i % 5, y = Math.floor(i / 5), out = [];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  if ((x + y) % 2 === 0) dirs.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
  for (const [dx, dy] of dirs) {
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && nx < 5 && ny >= 0 && ny < 5) out.push(ny * 5 + nx);
  }
  return out;
});
function alqSteps(s, i) {
  const p = s.board[i], x = i % 5, y = Math.floor(i / 5), hop = [], walk = [];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  if ((x + y) % 2 === 0) dirs.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
  for (const [dx, dy] of dirs) {
    const x1 = x + dx, y1 = y + dy, x2 = x + dx * 2, y2 = y + dy * 2;
    if (x1 < 0 || x1 > 4 || y1 < 0 || y1 > 4) continue;
    const i1 = y1 * 5 + x1;
    if (s.board[i1] === null) walk.push([i, i1]);
    else if (s.board[i1] === 1 - p && x2 >= 0 && x2 < 5 && y2 >= 0 && y2 < 5 && s.board[y2 * 5 + x2] === null) {
      hop.push([i, y2 * 5 + x2]);
    }
  }
  return { hop, walk };
}

// Corner Hop / Halma (6x6)
export const HALMA_GOALS = [
  [3, 4, 5, 10, 11, 17],       // Player 0 target (top-right camp)
  [18, 24, 25, 30, 31, 32],    // Player 1 target (bottom-left camp)
];
function halmaReach(b, from) {
  const out = new Set();
  const fx = from % 6, fy = Math.floor(from / 6);
  // Single steps in 8 directions
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    if (!dx && !dy) continue;
    const nx = fx + dx, ny = fy + dy;
    if (nx >= 0 && nx < 6 && ny >= 0 && ny < 6 && b[ny * 6 + nx] === null) out.add(ny * 6 + nx);
  }
  // Chain hops over any occupied square
  const seen = new Set([from]), q = [from];
  while (q.length) {
    const cur = q.shift(), cx = cur % 6, cy = Math.floor(cur / 6);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const mx = cx + dx, my = cy + dy, lx = cx + dx * 2, ly = cy + dy * 2;
      if (lx < 0 || lx > 5 || ly < 0 || ly > 5) continue;
      const mid = my * 6 + mx, land = ly * 6 + lx;
      if (b[mid] !== null && b[land] === null && !seen.has(land)) {
        seen.add(land); out.add(land); q.push(land);
      }
    }
  }
  return [...out];
}
function halmaProgress(b, who) {
  let score = 0;
  const goal = HALMA_GOALS[who];
  for (let i = 0; i < 36; i++) {
    if (b[i] !== who) continue;
    const x = i % 6, y = Math.floor(i / 6);
    const prog = who === 0 ? x + (5 - y) : (5 - x) + y;
    score += prog + (goal.includes(i) ? 5 : 0);
  }
  return score;
}

// Ladders & Slides (6x6 = squares 0..35)
export const LADDERS = { 2: 14, 7: 20, 12: 24, 18: 29, 25: 33 };
export const SLIDES = { 15: 5, 22: 11, 27: 16, 32: 21 };

// Kayles Grundy numbers for contiguous pin runs of length 0..11
const KAYLES_G = [0, 1, 2, 3, 1, 4, 3, 2, 1, 4, 2, 6];
function kaylesNim(b) {
  let xor = 0, run = 0;
  for (let i = 0; i <= b.length; i++) {
    if (i < b.length && b[i]) run++;
    else if (run) { xor ^= KAYLES_G[run]; run = 0; }
  }
  return xor;
}

// Quarto shared-trait check on 4 pieces
function quartoMatch(a, b, c, d) {
  if (a === null || b === null || c === null || d === null) return false;
  return ((a & b & c & d) !== 0) || (((~a & ~b & ~c & ~d) & 15) !== 0);
}

// Oware sowing helper (returns { board, captured, oppHasSeeds })
function owareSow(board, turn, pit) {
  const b = [...board];
  let seeds = b[pit], i = pit;
  b[pit] = 0;
  const sown = [];
  while (seeds > 0) {
    i = (i + 1) % 12;
    if (i === pit) continue; // skip origin on full lap
    b[i]++; seeds--; sown.push(i);
  }
  const oppStart = (1 - turn) * 6, oppEnd = oppStart + 5;
  const test = [...b];
  let taken = 0;
  const caught = [];
  let cur = i;
  while (cur >= oppStart && cur <= oppEnd && (test[cur] === 2 || test[cur] === 3)) {
    taken += test[cur];
    caught.push(cur);
    test[cur] = 0;
    cur--;
  }
  // Grand slam check: never capture all opponent seeds
  const oppLeft = test.slice(oppStart, oppStart + 6).reduce((a, v) => a + v, 0);
  if (taken > 0 && oppLeft > 0) return { board: test, captured: taken, caught, sown };
  return { board: b, captured: 0, caught: [], sown };
}

// Seega orthogonal neighbors
const ORTHO5 = Array.from({ length: 25 }, (_, i) => {
  const x = i % 5, y = Math.floor(i / 5), out = [];
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && nx < 5 && ny >= 0 && ny < 5) out.push(ny * 5 + nx);
  }
  return out;
});
function seegaSlides(b, who) {
  const out = [];
  for (let i = 0; i < 25; i++) if (b[i] === who) {
    for (const q of ORTHO5[i]) if (b[q] === null) out.push([i, q]);
  }
  return out;
}

// Konane opening valid squares (4 center + 4 corners, matching player's colour)
const KONANE_OPEN = [0, 5, 14, 15, 20, 21, 30, 35];
function konaneJumps(b, who) {
  const out = [];
  for (let i = 0; i < 36; i++) {
    if (b[i] !== who) continue;
    const x = i % 6, y = Math.floor(i / 6);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      for (let k = 1; ; k++) {
        const mx = x + dx * (2 * k - 1), my = y + dy * (2 * k - 1);
        const lx = x + dx * (2 * k), ly = y + dy * (2 * k);
        if (lx < 0 || lx > 5 || ly < 0 || ly > 5) break;
        if (b[my * 6 + mx] !== 1 - who || b[ly * 6 + lx] !== null) break;
        out.push([i, ly * 6 + lx]);
      }
    }
  }
  return out;
}

// Isola 8-neighbors
const KING5 = Array.from({ length: 25 }, (_, i) => {
  const x = i % 5, y = Math.floor(i / 5), out = [];
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    if (!dx && !dy) continue;
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && nx < 5 && ny >= 0 && ny < 5) out.push(ny * 5 + nx);
  }
  return out;
});

export const MORE_RULES = {
  // 1. Five in a Row (9x9 Gomoku)
  gomoku: {
    name: 'Five in a Row',
    start: () => ({ board: Array(81).fill(null), turn: 0 }),
    moves: (s) => s.board.flatMap((v, i) => (v === null ? [i] : [])),
    play(s, i) { const n = clone(s); n.board[i] = s.turn; n.turn = 1 - s.turn; n.last = i; return n; },
    result(s) {
      for (const l of LINES5_9) {
        const v = s.board[l[0]];
        if (v !== null && l.every((i) => s.board[i] === v)) return { over: true, winner: v, line: l };
      }
      return s.board.includes(null) ? { over: false } : { over: true, winner: null };
    },
    rate(s, me) {
      let r = 0;
      const oppTurn = s.turn !== me;
      for (const l of LINES5_9) {
        let a = 0, b = 0;
        for (const i of l) { if (s.board[i] === me) a++; else if (s.board[i] !== null) b++; }
        if (a && !b) r += a === 4 ? (oppTurn ? 60 : 250) : a === 3 ? 16 : a === 2 ? 3 : 1;
        if (b && !a) r -= b === 4 ? (oppTurn ? 500 : 120) : b === 3 ? (oppTurn ? 45 : 18) : b === 2 ? 3 : 1;
      }
      // Subtle center preference
      for (let i = 0; i < 81; i++) if (s.board[i] !== null) {
        const d = Math.abs(i % 9 - 4) + Math.abs(Math.floor(i / 9) - 4);
        r += (s.board[i] === me ? 1 : -1) * (8 - d) * 0.15;
      }
      return r;
    },
    depth: 1,
  },

  // 2. Honeycomb Hex (7x7)
  hex: {
    name: 'Honeycomb Hex',
    start: () => ({ board: Array(49).fill(null), turn: 0 }),
    moves: (s) => s.board.flatMap((v, i) => (v === null ? [i] : [])),
    play(s, i) { const n = clone(s); n.board[i] = s.turn; n.turn = 1 - s.turn; n.last = i; return n; },
    result(s) {
      for (const who of [0, 1]) {
        const line = hexWin(s.board, who);
        if (line) return { over: true, winner: who, line };
      }
      return s.board.includes(null) ? { over: false } : { over: true, winner: null };
    },
    rate(s, me) {
      return (hexDist(s.board, 1 - me) - hexDist(s.board, me)) * 15;
    },
    depth: 1,
  },

  // 3. Order & Chaos (5x5)
  order: {
    name: 'Order & Chaos',
    start: () => ({ board: Array(25).fill(null), turn: 0 }),
    moves: (s) => s.board.flatMap((v, i) => (v === null ? [[i, 0], [i, 1]] : [])),
    play(s, [i, c]) { const n = clone(s); n.board[i] = c; n.turn = 1 - s.turn; n.last = i; n.lastColor = c; return n; },
    result(s) {
      for (const l of LINES4_5) {
        const v = s.board[l[0]];
        if (v !== null && l.every((i) => s.board[i] === v)) return { over: true, winner: 0, line: l };
      }
      return s.board.includes(null) ? { over: false } : { over: true, winner: 1 };
    },
    rate(s, me) {
      let orderScore = 0;
      for (const l of LINES4_5) {
        let c0 = 0, c1 = 0;
        for (const i of l) { if (s.board[i] === 0) c0++; else if (s.board[i] === 1) c1++; }
        if (c0 && !c1) orderScore += c0 === 3 ? (s.turn === 0 ? 120 : 25) : c0 === 2 ? 5 : 1;
        else if (c1 && !c0) orderScore += c1 === 3 ? (s.turn === 0 ? 120 : 25) : c1 === 2 ? 5 : 1;
        else if (c0 && c1) orderScore -= 4; // dead line favours Chaos
      }
      return me === 0 ? orderScore : -orderScore;
    },
    depth: 1,
  },

  // 4. Quarto Mini (4x4, 16 pieces with 4 binary traits)
  tama: {
    name: 'Quarto Mini',
    // hand: null means pick a piece for opponent; 0..15 means place that piece on an empty square
    start: () => ({ board: Array(16).fill(null), hand: null, turn: 0 }),
    moves(s) {
      if (s.hand === null) {
        const used = new Set(s.board.filter((v) => v !== null));
        return Array.from({ length: 16 }, (_, p) => p).filter((p) => !used.has(p));
      }
      return s.board.flatMap((v, i) => (v === null ? [i] : []));
    },
    play(s, m) {
      const n = clone(s);
      if (s.hand === null) {
        n.hand = m;
        n.turn = 1 - s.turn;
        n.lastPick = m;
      } else {
        n.board[m] = s.hand;
        n.hand = null;
        n.last = m;
        // Same player now picks the next piece for the opponent
      }
      return n;
    },
    result(s) {
      for (const l of QUARTO_LINES) {
        if (quartoMatch(s.board[l[0]], s.board[l[1]], s.board[l[2]], s.board[l[3]])) {
          // Whoever just placed won (hand was reset to null without changing turn)
          return { over: true, winner: s.turn, line: l };
        }
      }
      return s.board.includes(null) ? { over: false } : { over: true, winner: null };
    },
    rate(s, me) {
      // If opponent currently holds a piece that can win immediately, terrible for me!
      if (s.hand !== null) {
        for (const l of QUARTO_LINES) {
          const vals = l.map((i) => s.board[i]);
          if (vals.filter((v) => v === null).length === 1) {
            const filled = vals.map((v) => (v === null ? s.hand : v));
            if (quartoMatch(filled[0], filled[1], filled[2], filled[3])) {
              return s.turn === me ? 500 : -500;
            }
          }
        }
      }
      return 0;
    },
    depth: 2,
  },

  // 5. Triangle Dodge (Sim on K6)
  sim: {
    name: 'Triangle Dodge',
    start: () => ({ board: Array(15).fill(null), turn: 0 }),
    moves: (s) => s.board.flatMap((v, i) => (v === null ? [i] : [])),
    play(s, i) { const n = clone(s); n.board[i] = s.turn; n.turn = 1 - s.turn; n.last = i; return n; },
    result(s) {
      for (const t of SIM_TRIS) {
        const v = s.board[t[0]];
        if (v !== null && s.board[t[1]] === v && s.board[t[2]] === v) {
          return { over: true, winner: 1 - v, line: t };
        }
      }
      return s.board.includes(null) ? { over: false } : { over: true, winner: null };
    },
    rate(s, me) {
      let r = 0;
      for (const t of SIM_TRIS) {
        let a = 0, b = 0;
        for (const e of t) { if (s.board[e] === me) a++; else if (s.board[e] !== null) b++; }
        if (a === 2 && b === 0) r -= 12;
        if (b === 2 && a === 0) r += 12;
        if (a === 1 && b === 0) r -= 2;
        if (b === 1 && a === 0) r += 2;
      }
      return r;
    },
    depth: 2,
  },

  // 6. Garden March (6x6 Breakthrough)
  breakthrough: {
    name: 'Garden March',
    start: () => ({
      board: Array.from({ length: 36 }, (_, i) => (i < 12 ? 1 : i >= 24 ? 0 : null)),
      turn: 0,
    }),
    moves(s) {
      const dy = s.turn === 0 ? -1 : 1, out = [];
      for (let i = 0; i < 36; i++) {
        if (s.board[i] !== s.turn) continue;
        const x = i % 6, y = Math.floor(i / 6), ny = y + dy;
        if (ny < 0 || ny > 5) continue;
        // Forward straight (empty only)
        if (s.board[ny * 6 + x] === null) out.push([i, ny * 6 + x]);
        // Forward diagonals (empty or capture)
        for (const dx of [-1, 1]) {
          const nx = x + dx;
          if (nx >= 0 && nx < 6 && s.board[ny * 6 + nx] !== s.turn) out.push([i, ny * 6 + nx]);
        }
      }
      return out;
    },
    play(s, [a, b]) {
      const n = clone(s);
      n.took = n.board[b] !== null;
      n.board[b] = s.turn;
      n.board[a] = null;
      n.last = [a, b];
      n.turn = 1 - s.turn;
      return n;
    },
    result(s) {
      for (let x = 0; x < 6; x++) if (s.board[x] === 0) return { over: true, winner: 0, line: [x] };
      for (let x = 30; x < 36; x++) if (s.board[x] === 1) return { over: true, winner: 1, line: [x] };
      return this.moves(s).length ? { over: false } : { over: true, winner: 1 - s.turn };
    },
    rate(s, me) {
      const bonus = [0, 2, 5, 11, 28, 100];
      let r = 0;
      for (let i = 0; i < 36; i++) {
        const v = s.board[i];
        if (v === null) continue;
        const y = Math.floor(i / 6), prog = v === 0 ? 5 - y : y;
        r += (v === me ? 1 : -1) * (15 + bonus[prog]);
      }
      return r;
    },
    depth: 2,
  },

  // 7. Hawaiian Checkers (6x6 Konane)
  konane: {
    name: 'Hawaiian Checkers',
    start: () => ({
      board: Array.from({ length: 36 }, (_, i) => ((i % 6) + Math.floor(i / 6)) % 2),
      turn: 0,
      first: null,
    }),
    moves(s) {
      const empty = s.board.filter((v) => v === null).length;
      if (empty === 0) return KONANE_OPEN.filter((i) => s.board[i] === s.turn);
      if (empty === 1 && s.first !== null) {
        const x = s.first % 6, y = Math.floor(s.first / 6), out = [];
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && nx < 6 && ny >= 0 && ny < 6 && s.board[ny * 6 + nx] === s.turn) out.push(ny * 6 + nx);
        }
        return out;
      }
      return konaneJumps(s.board, s.turn);
    },
    play(s, m) {
      const n = clone(s);
      if (!Array.isArray(m)) {
        n.board[m] = null;
        if (s.first === null) n.first = m;
        n.last = m;
        n.jumped = [];
        n.turn = 1 - s.turn;
        return n;
      }
      const [a, b] = m;
      const ax = a % 6, ay = Math.floor(a / 6), bx = b % 6, by = Math.floor(b / 6);
      const dx = Math.sign(bx - ax), dy = Math.sign(by - ay);
      n.board[a] = null;
      n.jumped = [];
      for (let x = ax + dx, y = ay + dy; x !== bx || y !== by; x += dx, y += dy) {
        const idx = y * 6 + x;
        if (n.board[idx] !== null) { n.board[idx] = null; n.jumped.push(idx); }
      }
      n.board[b] = s.turn;
      n.last = [a, b];
      n.turn = 1 - s.turn;
      return n;
    },
    result(s) {
      return this.moves(s).length ? { over: false } : { over: true, winner: 1 - s.turn };
    },
    rate(s, me) {
      return (konaneJumps(s.board, me).length - konaneJumps(s.board, 1 - me).length) * 10;
    },
    depth: 2,
  },

  // 8. Custodian Seega (5x5)
  seega: {
    name: 'Custodian Seega',
    start: () => ({ board: Array(25).fill(null), hand: [12, 12], sub: 0, turn: 0, quiet: 0 }),
    moves(s) {
      if (s.hand[0] + s.hand[1] > 0) {
        return s.board.flatMap((v, i) => (v === null && i !== 12 ? [i] : []));
      }
      return seegaSlides(s.board, s.turn);
    },
    play(s, m) {
      const n = clone(s);
      n.caught = [];
      n.passed = false;
      if (s.hand[0] + s.hand[1] > 0) {
        n.board[m] = s.turn;
        n.hand[s.turn]--;
        n.last = m;
        if (s.sub === 0 && n.hand[s.turn] > 0 && n.hand[0] + n.hand[1] > 0) {
          n.sub = 1;
        } else {
          n.sub = 0;
          n.turn = 1 - s.turn;
        }
        // When placement finishes, make sure the player to move has a slide
        if (n.hand[0] + n.hand[1] === 0 && !seegaSlides(n.board, n.turn).length) {
          n.turn = 1 - n.turn;
          n.passed = seegaSlides(n.board, n.turn).length > 0;
        }
        return n;
      }
      const [a, b] = m;
      n.board[a] = null;
      n.board[b] = s.turn;
      n.last = [a, b];
      const bx = b % 5, by = Math.floor(b / 5);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const mx = bx + dx, my = by + dy, fx = bx + dx * 2, fy = by + dy * 2;
        if (fx >= 0 && fx < 5 && fy >= 0 && fy < 5) {
          const mid = my * 5 + mx, far = fy * 5 + fx;
          if (n.board[mid] === 1 - s.turn && n.board[far] === s.turn) {
            n.board[mid] = null;
            n.caught.push(mid);
          }
        }
      }
      n.quiet = n.caught.length ? 0 : s.quiet + 1;
      n.turn = 1 - s.turn;
      if (!seegaSlides(n.board, n.turn).length && seegaSlides(n.board, s.turn).length) {
        n.turn = s.turn;
        n.passed = true;
      }
      return n;
    },
    result(s) {
      if (s.hand[0] + s.hand[1] > 0) return { over: false };
      const c0 = s.board.filter((v) => v === 0).length;
      const c1 = s.board.filter((v) => v === 1).length;
      if (c0 < 2 && c1 < 2) return { over: true, winner: c0 === c1 ? null : c0 > c1 ? 0 : 1 };
      if (c0 < 2) return { over: true, winner: 1 };
      if (c1 < 2) return { over: true, winner: 0 };
      if (!seegaSlides(s.board, s.turn).length || s.quiet >= 40) {
        return { over: true, winner: c0 === c1 ? null : c0 > c1 ? 0 : 1 };
      }
      return { over: false };
    },
    rate(s, me) {
      const mine = s.board.filter((v) => v === me).length;
      const theirs = s.board.filter((v) => v === 1 - me).length;
      const centerBonus = [7, 11, 12, 13, 17].reduce((t, i) => t + (s.board[i] === me ? 2 : s.board[i] === 1 - me ? -2 : 0), 0);
      return (mine - theirs) * 20 + centerBonus + (seegaSlides(s.board, me).length - seegaSlides(s.board, 1 - me).length);
    },
    depth: 2,
  },

  // 9. Star Draughts (5x5 Alquerque)
  alquerque: {
    name: 'Star Draughts',
    start: () => ({
      board: Array.from({ length: 25 }, (_, i) => (i < 12 ? 1 : i === 12 ? null : 0)),
      turn: 0,
      chain: null,
      quiet: 0,
    }),
    moves(s) {
      const mine = s.chain !== null ? [s.chain] : s.board.flatMap((v, i) => (v === s.turn ? [i] : []));
      const all = mine.map((i) => alqSteps(s, i));
      const hops = all.flatMap((a) => a.hop);
      return hops.length || s.chain !== null ? hops : all.flatMap((a) => a.walk);
    },
    play(s, [a, b]) {
      const n = clone(s);
      n.board[a] = null;
      n.board[b] = s.turn;
      n.last = [a, b];
      n.chain = null;
      n.jumped = null;
      const ax = a % 5, ay = Math.floor(a / 5), bx = b % 5, by = Math.floor(b / 5);
      if (Math.abs(bx - ax) === 2 || Math.abs(by - ay) === 2) {
        const mid = ((ay + by) / 2) * 5 + (ax + bx) / 2;
        n.board[mid] = null;
        n.jumped = mid;
        n.quiet = 0;
        if (alqSteps(n, b).hop.length) { n.chain = b; return n; }
      } else {
        n.quiet = s.quiet + 1;
      }
      n.turn = 1 - s.turn;
      return n;
    },
    result(s) {
      const c0 = s.board.filter((v) => v === 0).length;
      const c1 = s.board.filter((v) => v === 1).length;
      if (c0 === 0) return { over: true, winner: 1 };
      if (c1 === 0) return { over: true, winner: 0 };
      if (!this.moves(s).length) return { over: true, winner: 1 - s.turn };
      if (s.quiet >= 40) return { over: true, winner: c0 === c1 ? null : c0 > c1 ? 0 : 1 };
      return { over: false };
    },
    rate(s, me) {
      const mine = s.board.filter((v) => v === me).length;
      const theirs = s.board.filter((v) => v === 1 - me).length;
      return (mine - theirs) * 18 + (s.board[12] === me ? 3 : s.board[12] === 1 - me ? -3 : 0);
    },
    depth: 2,
  },

  // 10. Corner Hop (6x6 Halma)
  halma: {
    name: 'Corner Hop',
    start: () => {
      const b = Array(36).fill(null);
      for (const i of HALMA_GOALS[1]) b[i] = 0; // Player 0 starts bottom-left
      for (const i of HALMA_GOALS[0]) b[i] = 1; // Player 1 starts top-right
      return { board: b, turn: 0, plies: 0 };
    },
    moves(s) {
      const out = [];
      for (let i = 0; i < 36; i++) if (s.board[i] === s.turn) {
        for (const to of halmaReach(s.board, i)) out.push([i, to]);
      }
      return out;
    },
    play(s, [a, b]) {
      const n = clone(s);
      n.board[a] = null;
      n.board[b] = s.turn;
      n.last = [a, b];
      n.plies = (s.plies ?? 0) + 1;
      n.turn = 1 - s.turn;
      return n;
    },
    result(s) {
      if (HALMA_GOALS[0].every((i) => s.board[i] === 0)) return { over: true, winner: 0, line: HALMA_GOALS[0] };
      if (HALMA_GOALS[1].every((i) => s.board[i] === 1)) return { over: true, winner: 1, line: HALMA_GOALS[1] };
      if ((s.plies ?? 0) >= 120) {
        const p0 = halmaProgress(s.board, 0), p1 = halmaProgress(s.board, 1);
        return { over: true, winner: p0 === p1 ? null : p0 > p1 ? 0 : 1 };
      }
      return { over: false };
    },
    rate(s, me) {
      return (halmaProgress(s.board, me) - halmaProgress(s.board, 1 - me)) * 4;
    },
    depth: 1,
  },

  // 11. Ladders & Slides (6x6 Snakes & Ladders with 2 pawns each)
  snakes: {
    name: 'Ladders & Slides',
    start: () => ({ board: [[-1, -1], [-1, -1]], turn: 0, die: null }),
    moves: (s) => (s.die === null ? ['roll'] : s.board[s.turn].flatMap((p, i) => (p < 35 ? [i] : []))),
    play(s, m) {
      const n = clone(s), me = s.turn;
      n.event = null;
      if (m === 'roll') {
        n.die = 1 + Math.floor(Math.random() * 6);
        n.rolls = (s.rolls ?? 0) + 1;
        return n;
      }
      const land = Math.min(35, s.board[me][m] + s.die);
      let dest = land;
      if (LADDERS[land] !== undefined) { dest = LADDERS[land]; n.event = ['ladder', land, dest]; }
      else if (SLIDES[land] !== undefined) { dest = SLIDES[land]; n.event = ['slide', land, dest]; }
      n.board[me][m] = dest;
      n.last = m;
      n.land = land;
      n.die = null;
      n.again = s.die === 6;
      if (!n.again) n.turn = 1 - me;
      return n;
    },
    result(s) {
      const w = s.board.findIndex((b) => b.every((p) => p === 35));
      return w < 0 ? { over: false } : { over: true, winner: w };
    },
    rate(s, me) {
      const worth = (k) => s.board[k].reduce((t, p) => t + p + (p === 35 ? 18 : 0), 0);
      return worth(me) - worth(1 - me);
    },
    depth: 1,
  },

  // 12. Chocolate Chomp (5x4)
  chomp: {
    name: 'Chocolate Chomp',
    start: () => ({ board: Array(20).fill(1), turn: 0 }),
    moves: (s) => s.board.flatMap((v, i) => (v ? [i] : [])),
    play(s, i) {
      const n = clone(s), cx = i % 5, cy = Math.floor(i / 5);
      n.bit = [];
      for (let y = cy; y < 4; y++) for (let x = cx; x < 5; x++) {
        const k = y * 5 + x;
        if (n.board[k]) { n.board[k] = 0; n.bit.push(k); }
      }
      n.last = i;
      n.turn = 1 - s.turn;
      return n;
    },
    result(s) {
      return s.board[0] === 0 ? { over: true, winner: s.turn } : { over: false };
    },
    rate(s, me) {
      // Leaving an equal L-shape (only row 0 and col 0 with equal length) is a winning trap!
      const b = s.board;
      const body = b.some((v, i) => v && (i % 5) > 0 && Math.floor(i / 5) > 0);
      if (!body) {
        const top = [1, 2, 3, 4].filter((i) => b[i]).length;
        const side = [5, 10, 15].filter((i) => b[i]).length;
        if (top === side) return s.turn === me ? -40 : 40;
      }
      return 0;
    },
    depth: 3,
  },

  // 13. Pebble Piles (Nim [1, 3, 5, 7])
  nim: {
    name: 'Pebble Piles',
    start: () => ({ board: [1, 3, 5, 7], turn: 0 }),
    moves(s) {
      const out = [];
      for (let r = 0; r < 4; r++) for (let take = 1; take <= s.board[r]; take++) out.push([r, take]);
      return out;
    },
    play(s, [r, take]) {
      const n = clone(s);
      n.board[r] -= take;
      n.last = [r, take];
      n.turn = 1 - s.turn;
      return n;
    },
    result(s) {
      return s.board.every((v) => v === 0) ? { over: true, winner: 1 - s.turn } : { over: false };
    },
    rate(s, me) {
      const xor = s.board.reduce((a, b) => a ^ b, 0);
      if (xor === 0) return s.turn === me ? -60 : 60;
      return 0;
    },
    depth: 2,
  },

  // 14. Seed Harvest (Oware)
  oware: {
    name: 'Seed Harvest',
    start: () => ({ board: Array(12).fill(4), store: [0, 0], turn: 0, quiet: 0 }),
    moves(s) {
      const base = s.turn * 6, oppBase = (1 - s.turn) * 6;
      const mine = [0, 1, 2, 3, 4, 5].map((i) => base + i).filter((i) => s.board[i] > 0);
      const oppEmpty = s.board.slice(oppBase, oppBase + 6).every((v) => v === 0);
      if (!oppEmpty) return mine;
      // Must feed opponent if possible
      const feeding = mine.filter((pit) => {
        const { board } = owareSow(s.board, s.turn, pit);
        return board.slice(oppBase, oppBase + 6).some((v) => v > 0);
      });
      return feeding;
    },
    play(s, pit) {
      const n = clone(s);
      const { board, captured, caught, sown } = owareSow(s.board, s.turn, pit);
      n.board = board;
      n.store[s.turn] += captured;
      n.last = pit;
      n.sown = sown;
      n.caught = caught;
      n.quiet = captured > 0 ? 0 : (s.quiet ?? 0) + 1;
      n.turn = 1 - s.turn;
      n.swept = false;
      // If next player cannot move (or stalemate cap reached), sweep remaining seeds to their owners
      if (n.store[0] < 25 && n.store[1] < 25 && (n.quiet >= 60 || !this.moves(n).length)) {
        for (let i = 0; i < 6; i++) { n.store[0] += n.board[i]; n.board[i] = 0; }
        for (let i = 6; i < 12; i++) { n.store[1] += n.board[i]; n.board[i] = 0; }
        n.swept = true;
      }
      return n;
    },
    result(s) {
      if (s.store[0] >= 25) return { over: true, winner: 0 };
      if (s.store[1] >= 25) return { over: true, winner: 1 };
      if (s.board.every((v) => v === 0) || !this.moves(s).length) {
        return { over: true, winner: s.store[0] === s.store[1] ? null : s.store[0] > s.store[1] ? 0 : 1 };
      }
      return { over: false };
    },
    rate(s, me) {
      const opp = 1 - me;
      let r = (s.store[me] - s.store[opp]) * 8;
      for (let i = 0; i < 6; i++) {
        if (s.board[me * 6 + i] === 1 || s.board[me * 6 + i] === 2) r -= 1.5;
        if (s.board[opp * 6 + i] === 1 || s.board[opp * 6 + i] === 2) r += 1.5;
      }
      return r;
    },
    depth: 3,
  },

  // 15. Bowling Pins (Kayles, 11 skittles)
  kayles: {
    name: 'Bowling Pins',
    start: () => ({ board: Array(11).fill(1), turn: 0 }),
    moves(s) {
      const out = [];
      for (let i = 0; i < 11; i++) {
        if (s.board[i]) {
          out.push([i]);
          if (i < 10 && s.board[i + 1]) out.push([i, i + 1]);
        }
      }
      return out;
    },
    play(s, m) {
      const n = clone(s);
      for (const i of m) n.board[i] = 0;
      n.last = m;
      n.turn = 1 - s.turn;
      return n;
    },
    result(s) {
      return s.board.every((v) => v === 0) ? { over: true, winner: 1 - s.turn } : { over: false };
    },
    rate(s, me) {
      return kaylesNim(s.board) === 0 ? (s.turn === me ? -60 : 60) : 0;
    },
    depth: 2,
  },

  // 16. Melting Ice (5x5 Isola)
  isola: {
    name: 'Melting Ice',
    start: () => ({ board: Array(25).fill(1), pos: [22, 2], step: 'move', turn: 0 }),
    moves(s) {
      if (s.step === 'move') {
        const at = s.pos[s.turn], other = s.pos[1 - s.turn];
        return KING5[at].filter((q) => s.board[q] === 1 && q !== other);
      }
      return s.board.flatMap((v, i) => (v === 1 && i !== s.pos[0] && i !== s.pos[1] ? [i] : []));
    },
    play(s, i) {
      const n = clone(s);
      if (s.step === 'move') {
        n.from = s.pos[s.turn];
        n.pos[s.turn] = i;
        n.step = 'melt';
        n.last = i;
        // If no tile left to melt (edge case), end turn
        if (!n.board.some((v, k) => v === 1 && k !== n.pos[0] && k !== n.pos[1])) {
          n.step = 'move';
          n.turn = 1 - s.turn;
        }
      } else {
        n.board[i] = 0;
        n.step = 'move';
        n.last = i;
        n.turn = 1 - s.turn;
      }
      return n;
    },
    result(s) {
      if (s.step === 'move' && !this.moves(s).length) return { over: true, winner: 1 - s.turn };
      return { over: false };
    },
    rate(s, me) {
      const exits = (who) => KING5[s.pos[who]].filter((q) => s.board[q] === 1 && q !== s.pos[1 - who]).length;
      const a = exits(me), b = exits(1 - me);
      const center = (who) => 4 - (Math.abs(s.pos[who] % 5 - 2) + Math.abs(Math.floor(s.pos[who] / 5) - 2));
      return (a - b) * 14 + (b === 0 ? 80 : b === 1 ? 20 : 0) - (a === 1 ? 20 : 0) + (center(me) - center(1 - me)) * 2;
    },
    depth: 2,
  },
};
