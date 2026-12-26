// Number Patterns — Fibonacci, Pascal's Triangle, Prime Sieve & 30 Solvable Visual Math Puzzles

export const GOLDEN_ANGLE = 137.508;
export const FIB_SEQ = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];

export function buildPascal(rows = 12) {
  const tri = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c <= r; c++) {
      row.push(c === 0 || c === r ? 1 : tri[r - 1][c - 1] + tri[r - 1][c]);
    }
    tri.push(row);
  }
  return tri;
}

export function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}

export const PRIMES_100 = Array.from({ length: 100 }, (_, i) => i + 1).filter(isPrime);

export const SYM_PALETTE = [
  { id: 0, name: 'Empty', hex: '#e2e8f0' },
  { id: 1, name: 'Emerald', hex: '#10b981' },
  { id: 2, name: 'Marigold', hex: '#f59e0b' },
  { id: 3, name: 'Berry', hex: '#ec4899' },
  { id: 4, name: 'Sky', hex: '#38bdf8' },
];

// Build a valid 3x3 magic square from standard Lo Shu multiplied by k and shifted by off
function makeMagic(k, off) {
  const base = [8, 1, 6, 3, 5, 7, 4, 9, 2];
  return base.map((v) => v * k + off);
}

// 30 Solvable Visual Pattern Puzzles:
//   1..10: Number Sequences
//  11..20: 3x3 Magic Squares
//  21..30: 4x4 Symmetry Quilt Tiling
export const PUZZLES = [
  // ============== 1-10: NUMBER SEQUENCES ==============
  { id: 'seq1', kind: 'sequence', title: 'Skip-by-3 Stones', seq: [3, 6, 9, 12, null, 18], answer: 15, choices: [14, 15, 16, 17], hint: 'Add 3 each step: 12 + 3 = ?' },
  { id: 'seq2', kind: 'sequence', title: 'Double Up!', seq: [2, 4, 8, 16, null, 64], answer: 32, choices: [24, 30, 32, 40], hint: 'Every stone is DOUBLE the one before it!' },
  { id: 'seq3', kind: 'sequence', title: 'Fibonacci Petals', seq: [1, 1, 2, 3, 5, 8, null], answer: 13, choices: [11, 12, 13, 15], hint: 'Add the last two numbers together: 5 + 8 = ?' },
  { id: 'seq4', kind: 'sequence', title: 'Square Garden', seq: [1, 4, 9, 16, null, 36], answer: 25, choices: [20, 24, 25, 28], hint: 'These are squares: 1×1, 2×2, 3×3, 4×4, 5×5!' },
  { id: 'seq5', kind: 'sequence', title: 'Triangle Bowling', seq: [1, 3, 6, 10, 15, null], answer: 21, choices: [18, 20, 21, 24], hint: 'The jumps grow by 1 each time: +2, +3, +4, +5, +6!' },
  { id: 'seq6', kind: 'sequence', title: 'Hopping Backwards', seq: [50, 43, 36, 29, null, 15], answer: 22, choices: [20, 21, 22, 23], hint: 'Subtract 7 at every stepping stone!' },
  { id: 'seq7', kind: 'sequence', title: 'Prime Gems', seq: [2, 3, 5, 7, 11, null, 17], answer: 13, choices: [12, 13, 14, 15], hint: 'Prime numbers can only be divided evenly by 1 and themselves!' },
  { id: 'seq8', kind: 'sequence', title: 'Triple Jumps', seq: [1, 3, 9, 27, null], answer: 81, choices: [54, 72, 81, 90], hint: 'Multiply each number by 3: 27 × 3 = ?' },
  { id: 'seq9', kind: 'sequence', title: 'Up-and-Down', seq: [4, 9, 7, 12, 10, null], answer: 15, choices: [13, 14, 15, 16], hint: 'Alternating rule: +5, then -2, then +5, then -2!' },
  { id: 'seq10', kind: 'sequence', title: 'Cube Blocks', seq: [1, 8, 27, null, 125], answer: 64, choices: [48, 56, 64, 81], hint: 'Multiply each counting number three times: 4 × 4 × 4 = ?' },

  // ============== 11-20: 3x3 MAGIC SQUARES ==============
  { id: 'mag1', kind: 'magic', title: 'Classic Magic 15', targetSum: 15, solution: makeMagic(1, 0), blanks: [1, 7], hint: 'Every row, column, and diagonal adds up to 15!' },
  { id: 'mag2', kind: 'magic', title: 'Missing Corners', targetSum: 15, solution: makeMagic(1, 0), blanks: [0, 8], hint: 'The centre is 5, so opposite corners add up to 10!' },
  { id: 'mag3', kind: 'magic', title: 'Cross of 15', targetSum: 15, solution: makeMagic(1, 0), blanks: [1, 3, 5, 7], hint: 'Fill the four edge middles so every row and column equals 15!' },
  { id: 'mag4', kind: 'magic', title: 'Sunny Magic 18', targetSum: 18, solution: makeMagic(1, 1), blanks: [0, 4, 8], hint: 'This square adds 1 to every classic tile — each line totals 18!' },
  { id: 'mag5', kind: 'magic', title: 'Meadow Magic 21', targetSum: 21, solution: makeMagic(1, 2), blanks: [2, 4, 6], hint: 'Check the diagonal! Every line adds up to 21.' },
  { id: 'mag6', kind: 'magic', title: 'Even Magic 30', targetSum: 30, solution: makeMagic(2, 0), blanks: [0, 2, 7], hint: 'All tiles are even numbers — every row, column, and diagonal sums to 30!' },
  { id: 'mag7', kind: 'magic', title: 'Garden Magic 24', targetSum: 24, solution: makeMagic(1, 3), blanks: [1, 4, 5, 8], hint: 'Start with a row that only has ONE blank tile!' },
  { id: 'mag8', kind: 'magic', title: 'Tiny Magic 12', targetSum: 12, solution: makeMagic(1, -1), blanks: [0, 3, 6], hint: 'Look! 0 is allowed here — every line adds up to 12!' },
  { id: 'mag9', kind: 'magic', title: 'Triple Magic 45', targetSum: 45, solution: makeMagic(3, 0), blanks: [2, 3, 5, 6], hint: 'Multiples of 3! Every row, column, and diagonal equals 45.' },
  { id: 'mag10', kind: 'magic', title: 'Master Magic 27', targetSum: 27, solution: makeMagic(1, 4), blanks: [0, 2, 4, 6, 8], hint: 'Find the centre tile first (27 ÷ 3 = 9), then match opposite corners!' },

  // ============== 21-30: 4x4 SYMMETRY TILING ==============
  {
    id: 'sym1', kind: 'symmetry', title: 'Butterfly Wings', axis: 'vertical', size: 4,
    given: [
      1, 0, 0, 0,
      2, 1, 0, 0,
      2, 1, 0, 0,
      1, 0, 0, 0,
    ],
    hint: 'Mirror the left half across the golden centre line like butterfly wings!',
  },
  {
    id: 'sym2', kind: 'symmetry', title: 'Twin Flowers', axis: 'vertical', size: 4,
    given: [
      0, 3, 0, 0,
      3, 2, 0, 0,
      0, 3, 0, 0,
      0, 1, 0, 0,
    ],
    hint: 'Copy each coloured petal to its matching mirror square on the right!',
  },
  {
    id: 'sym3', kind: 'symmetry', title: 'Lake Reflection', axis: 'horizontal', size: 4,
    given: [
      4, 2, 2, 4,
      1, 4, 4, 1,
      0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    hint: 'Reflect the top rows downward across the water line!',
  },
  {
    id: 'sym4', kind: 'symmetry', title: 'Mirror Bridge', axis: 'horizontal', size: 4,
    given: [
      3, 0, 0, 3,
      2, 3, 3, 2,
      0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    hint: 'Row 3 mirrors Row 2, and Row 4 mirrors Row 1!',
  },
  {
    id: 'sym5', kind: 'symmetry', title: 'Quilt Star', axis: 'both', size: 4,
    given: [
      2, 1, 0, 0,
      1, 3, 0, 0,
      0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    hint: '4-way kaleidoscope! Mirror the top-left corner left-right AND top-bottom!',
  },
  {
    id: 'sym6', kind: 'symmetry', title: 'Emerald Diamond', axis: 'both', size: 4,
    given: [
      0, 1, 0, 0,
      1, 4, 0, 0,
      0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    hint: 'Copy the top-left quadrant into all four corners like a folded paper snowflake!',
  },
  {
    id: 'sym7', kind: 'symmetry', title: 'Berry Stripes', axis: 'vertical', size: 4,
    given: [
      3, 4, 0, 0,
      4, 2, 0, 0,
      2, 3, 0, 0,
      1, 1, 0, 0,
    ],
    hint: 'Watch carefully: column 4 mirrors column 1, and column 3 mirrors column 2!',
  },
  {
    id: 'sym8', kind: 'symmetry', title: 'Sunset Pond', axis: 'horizontal', size: 4,
    given: [
      2, 3, 3, 2,
      4, 2, 1, 4,
      0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    hint: 'Flip the colourful sunset upside down into the pond below!',
  },
  {
    id: 'sym9', kind: 'symmetry', title: 'Four-Leaf Clover', axis: 'both', size: 4,
    given: [
      1, 2, 0, 0,
      2, 1, 0, 0,
      0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    hint: 'Every corner reflects the top-left 2×2 patch across both mirror lines!',
  },
  {
    id: 'sym10', kind: 'symmetry', title: 'Grand Kaleidoscope', axis: 'both', size: 4,
    given: [
      3, 4, 0, 0,
      4, 2, 0, 0,
      0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    hint: 'Match all four quadrants to finish the grand mosaic!',
  },
];

export function symmetrySolution(p) {
  const n = p.size;
  const out = [...p.given];
  const half = n / 2;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      let sr = r, sc = c;
      if (p.axis === 'vertical' && c >= half) sc = n - 1 - c;
      else if (p.axis === 'horizontal' && r >= half) sr = n - 1 - r;
      else if (p.axis === 'both') {
        if (r >= half) sr = n - 1 - r;
        if (c >= half) sc = n - 1 - c;
      }
      out[r * n + c] = p.given[sr * n + sc];
    }
  }
  return out;
}

export function isEditableSymCell(p, idx) {
  const n = p.size, half = n / 2;
  const r = Math.floor(idx / n), c = idx % n;
  if (p.axis === 'vertical') return c >= half;
  if (p.axis === 'horizontal') return r >= half;
  return r >= half || c >= half;
}

export function checkMagicSquare(grid, targetSum) {
  if (grid.some((v) => v == null)) return false;
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  return lines.every(([a, b, c]) => grid[a] + grid[b] + grid[c] === targetSum);
}

export function checkSymmetry(p, grid) {
  const sol = symmetrySolution(p);
  return sol.length === grid.length && sol.every((v, i) => v === grid[i]);
}
