// Pure puzzle generators, solvers, and curated verified level sets for the 28 new puzzles.
// Zero DOM imports so every generator can be tested directly in Node.

export const int = (n) => Math.floor(Math.random() * n);
export const pickOne = (a) => a[int(a.length)];
export const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const range = (n) => Array.from({ length: n }, (_, i) => i);
const D4 = [[0, -1], [1, 0], [0, 1], [-1, 0]];

// ============================================================================
// 1. SUN & MOON (Binary Grid / Takuzu)
// ============================================================================
const binRowsCache = new Map();
function validBinRows(n) {
  if (binRowsCache.has(n)) return binRowsCache.get(n);
  const out = [];
  const go = (row, z, o) => {
    const k = row.length;
    if (k === n) { out.push(row); return; }
    for (const v of [0, 1]) {
      if ((v === 0 ? z : o) >= n / 2) continue;
      if (k >= 2 && row[k - 1] === v && row[k - 2] === v) continue;
      go([...row, v], z + (v === 0 ? 1 : 0), o + (v === 1 ? 1 : 0));
    }
  };
  go([], 0, 0);
  binRowsCache.set(n, out);
  return out;
}

export function checkSunMoon(g, n) {
  const half = n / 2, rows = new Set(), cols = new Set();
  for (let y = 0; y < n; y++) {
    let s = 0, m = 0, key = '';
    for (let x = 0; x < n; x++) {
      const v = g[y * n + x];
      if (v !== 0 && v !== 1) return false;
      if (v === 1) s++; else m++;
      if (x >= 2 && g[y * n + x - 1] === v && g[y * n + x - 2] === v) return false;
      key += v;
    }
    if (s !== half || m !== half || rows.has(key)) return false;
    rows.add(key);
  }
  for (let x = 0; x < n; x++) {
    let s = 0, m = 0, key = '';
    for (let y = 0; y < n; y++) {
      const v = g[y * n + x];
      if (v === 1) s++; else m++;
      if (y >= 2 && g[(y - 1) * n + x] === v && g[(y - 2) * n + x] === v) return false;
      key += v;
    }
    if (s !== half || m !== half || cols.has(key)) return false;
    cols.add(key);
  }
  return true;
}

function solveSunMoonCount(g, n, cap = 2) {
  const half = n / 2, a = [...g];
  let count = 0, steps = 0;
  const ok = (i, v) => {
    const x = i % n, y = Math.floor(i / n);
    let r0 = 0, r1 = 0, c0 = 0, c1 = 0;
    for (let k = 0; k < n; k++) {
      const rv = k === x ? v : a[y * n + k];
      if (rv === 0) r0++; else if (rv === 1) r1++;
      const cv = k === y ? v : a[k * n + x];
      if (cv === 0) c0++; else if (cv === 1) c1++;
    }
    if (r0 > half || r1 > half || c0 > half || c1 > half) return false;
    const at = (cx, cy) => (cx === x && cy === y ? v : a[cy * n + cx]);
    for (let dx = -2; dx <= 0; dx++) {
      if (x + dx >= 0 && x + dx + 2 < n && at(x + dx, y) === v && at(x + dx + 1, y) === v && at(x + dx + 2, y) === v) return false;
    }
    for (let dy = -2; dy <= 0; dy++) {
      if (y + dy >= 0 && y + dy + 2 < n && at(x, y + dy) === v && at(x, y + dy + 1) === v && at(x, y + dy + 2) === v) return false;
    }
    return true;
  };
  const go = () => {
    if (count >= cap || ++steps > 6000) return;
    let best = -1, opts = null;
    for (let i = 0; i < n * n; i++) {
      if (a[i] !== null) continue;
      const o = [];
      if (ok(i, 0)) o.push(0);
      if (ok(i, 1)) o.push(1);
      if (!o.length) return;
      if (!opts || o.length < opts.length) { best = i; opts = o; if (o.length === 1) break; }
    }
    if (best < 0) { if (checkSunMoon(a, n)) count++; return; }
    for (const v of opts) { a[best] = v; go(); a[best] = null; if (count >= cap) return; }
  };
  go();
  return steps > 6000 ? cap : count;
}

export function makeSunMoon(n) {
  const rows = validBinRows(n), half = n / 2;
  let sol = null;
  while (!sol) {
    const grid = [], used = new Set(), colZ = Array(n).fill(0), colO = Array(n).fill(0);
    const go = (y) => {
      if (y === n) {
        const cols = new Set();
        for (let x = 0; x < n; x++) {
          let k = ''; for (let r = 0; r < n; r++) k += grid[r][x];
          if (cols.has(k)) return false;
          cols.add(k);
        }
        sol = grid.flat();
        return true;
      }
      for (const r of mix(rows)) {
        const rk = r.join('');
        if (used.has(rk)) continue;
        let bad = false;
        for (let x = 0; x < n; x++) {
          if ((r[x] === 0 ? colZ[x] : colO[x]) >= half) { bad = true; break; }
          if (y >= 2 && grid[y - 1][x] === r[x] && grid[y - 2][x] === r[x]) { bad = true; break; }
        }
        if (bad) continue;
        grid.push(r); used.add(rk);
        for (let x = 0; x < n; x++) if (r[x] === 0) colZ[x]++; else colO[x]++;
        if (go(y + 1)) return true;
        grid.pop(); used.delete(rk);
        for (let x = 0; x < n; x++) if (r[x] === 0) colZ[x]--; else colO[x]--;
      }
      return false;
    };
    go(0);
  }
  const given = [...sol], target = n === 4 ? 6 : n === 6 ? 14 : 26;
  let kept = n * n;
  for (const i of mix(range(n * n))) {
    if (kept <= target) break;
    const v = given[i]; given[i] = null;
    if (solveSunMoonCount(given, n, 2) !== 1) given[i] = v;
    else kept--;
  }
  return { n, sol, given, g: [...given] };
}

// ============================================================================
// 2. TENTS & TREES
// ============================================================================
export function matchTentsTrees(n, tents, trees) {
  if (tents.length !== trees.length) return false;
  const tentSet = new Set(tents);
  for (const t of tents) {
    const x = t % n, y = Math.floor(t / n);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < n && ny < n && tentSet.has(ny * n + nx)) return false;
    }
  }
  const adj = tents.map((t) => {
    const x = t % n, y = Math.floor(t / n), out = [];
    trees.forEach((tr, ti) => {
      if (Math.abs(tr % n - x) + Math.abs(Math.floor(tr / n) - y) === 1) out.push(ti);
    });
    return out;
  });
  const matchR = Array(trees.length).fill(-1);
  const dfs = (u, seen) => {
    for (const v of adj[u]) {
      if (seen[v]) continue;
      seen[v] = true;
      if (matchR[v] < 0 || dfs(matchR[v], seen)) { matchR[v] = u; return true; }
    }
    return false;
  };
  for (let u = 0; u < tents.length; u++) if (!dfs(u, Array(trees.length).fill(false))) return false;
  return true;
}

export function makeTents(n) {
  const want = n === 5 ? 5 : n === 6 ? 7 : 9;
  for (let attempt = 0; attempt < 80; attempt++) {
    const tents = [], trees = [], taken = new Set(), blocked = new Set();
    for (const i of mix(range(n * n))) {
      if (tents.length >= want) break;
      if (blocked.has(i) || taken.has(i)) continue;
      const x = i % n, y = Math.floor(i / n);
      const opts = D4.map(([dx, dy]) => [x + dx, y + dy])
        .filter(([nx, ny]) => nx >= 0 && ny >= 0 && nx < n && ny < n)
        .map(([nx, ny]) => ny * n + nx)
        .filter((j) => !taken.has(j));
      if (!opts.length) continue;
      const tr = pickOne(opts);
      tents.push(i); trees.push(tr);
      taken.add(i); taken.add(tr);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < n && ny < n) blocked.add(ny * n + nx);
      }
    }
    if (tents.length === want) {
      const rowClues = Array(n).fill(0), colClues = Array(n).fill(0);
      for (const t of tents) { rowClues[Math.floor(t / n)]++; colClues[t % n]++; }
      return { n, tents, trees, rowClues, colClues, g: Array(n * n).fill(0) };
    }
  }
  return makeTents(n);
}

// ============================================================================
// 3. FUTOSHIKI (Bigger & Smaller)
// ============================================================================
export function makeLatin(n) {
  const r = mix(range(n)), c = mix(range(n)), s = mix(range(n));
  return range(n * n).map((i) => s[(c[i % n] + r[Math.floor(i / n)]) % n] + 1);
}

function solveFutoshikiCount(n, given, signs, cap = 2) {
  const g = [...given], rel = Array.from({ length: n * n }, () => []);
  for (const [a, b] of signs) { rel[a].push([b, -1]); rel[b].push([a, 1]); } // a < b
  let found = 0, steps = 0;
  const ok = (i, v) => {
    const x = i % n, y = Math.floor(i / n);
    for (let k = 0; k < n; k++) {
      if (k !== x && g[y * n + k] === v) return false;
      if (k !== y && g[k * n + x] === v) return false;
    }
    for (const [j, dir] of rel[i]) {
      if (!g[j]) continue;
      if (dir < 0 && !(v < g[j])) return false;
      if (dir > 0 && !(v > g[j])) return false;
    }
    return true;
  };
  const go = () => {
    if (found >= cap || ++steps > 12000) return;
    let best = -1, opts = null;
    for (let i = 0; i < n * n; i++) {
      if (g[i]) continue;
      const o = [];
      for (let v = 1; v <= n; v++) if (ok(i, v)) o.push(v);
      if (!o.length) return;
      if (!opts || o.length < opts.length) { best = i; opts = o; if (o.length === 1) break; }
    }
    if (best < 0) { found++; return; }
    for (const v of opts) { g[best] = v; go(); g[best] = 0; if (found >= cap) return; }
  };
  go();
  return steps > 12000 ? cap : found;
}

export function makeFutoshiki(n) {
  const sol = makeLatin(n);
  const allPairs = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x;
    if (x + 1 < n) { const j = i + 1; allPairs.push(sol[i] < sol[j] ? [i, j] : [j, i]); }
    if (y + 1 < n) { const j = i + n; allPairs.push(sol[i] < sol[j] ? [i, j] : [j, i]); }
  }
  const signCount = n === 4 ? 5 : n === 5 ? 8 : 11;
  const signs = mix(allPairs).slice(0, signCount);
  const given = [...sol];
  const minGiven = n === 4 ? 3 : n === 5 ? 5 : 8;
  let kept = n * n;
  for (const i of mix(range(n * n))) {
    if (kept <= minGiven) break;
    const v = given[i]; given[i] = 0;
    if (solveFutoshikiCount(n, given, signs, 2) !== 1) given[i] = v;
    else kept--;
  }
  return { n, sol, signs, given, g: [...given] };
}

// ============================================================================
// 4. MOSAIC FILL (Fill-a-Pix)
// ============================================================================
export function mosaicCount(g, n, i) {
  const x = i % n, y = Math.floor(i / n);
  let c = 0;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && ny >= 0 && nx < n && ny < n && g[ny * n + nx] === 1) c++;
  }
  return c;
}

export function makeMosaic(n) {
  // Build a friendly symmetric or clustered shape with 40..60% filled cells
  let sol;
  for (;;) {
    sol = Array(n * n).fill(0);
    const sym = Math.random() < 0.65;
    for (let y = 0; y < n; y++) for (let x = 0; x < (sym ? Math.ceil(n / 2) : n); x++) {
      const v = Math.random() < 0.5 ? 1 : 0;
      sol[y * n + x] = v;
      if (sym) sol[y * n + (n - 1 - x)] = v;
    }
    const sum = sol.reduce((a, b) => a + b, 0);
    if (sum >= n * n * 0.35 && sum <= n * n * 0.65) break;
  }
  const fullClues = range(n * n).map((i) => mosaicCount(sol, n, i));
  const keepRatio = n === 5 ? 0.84 : n === 6 ? 0.74 : 0.66;
  const clues = fullClues.map((v) => v);
  const coverCount = (idx) => {
    const x = idx % n, y = Math.floor(idx / n);
    let c = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < n && ny < n && clues[ny * n + nx] !== null) c++;
    }
    return c;
  };
  let kept = n * n;
  const target = Math.round(n * n * keepRatio);
  for (const i of mix(range(n * n))) {
    if (kept <= target) break;
    const old = clues[i]; clues[i] = null;
    const x = i % n, y = Math.floor(i / n);
    let ok = true;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < n && ny < n && coverCount(ny * n + nx) < 1) ok = false;
    }
    if (ok) kept--; else clues[i] = old;
  }
  return { n, sol, clues, g: Array(n * n).fill(0) };
}

// ============================================================================
// 5. LATIN QUILT (Irregular Jigsaw Sudoku)
// ============================================================================
const QUILT_MAPS = {
  4: [
    '0011 0211 0233 2233',
    '0001 2201 2311 2333',
  ],
  5: [
    '00011 02111 02233 22433 44443',
    '00111 00211 02223 44233 44433',
    '00001 02211 22311 24333 44443',
  ],
  6: [
    '000111 002111 022233 442233 445533 445555',
    '000011 022111 022213 425533 445533 444553',
    '001111 000211 032222 333244 335544 555544',
  ],
};

function transformMap(reg, n) {
  let g = [...reg];
  const rots = int(4);
  for (let r = 0; r < rots; r++) {
    const next = Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) next[x * n + (n - 1 - y)] = g[y * n + x];
    g = next;
  }
  if (Math.random() < 0.5) {
    const next = Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) next[y * n + (n - 1 - x)] = g[y * n + x];
    g = next;
  }
  const perm = mix(range(n));
  return g.map((v) => perm[v]);
}

function solveQuilt(n, reg, given, cap = 2, randomize = false) {
  const g = [...given];
  let found = 0, first = null, steps = 0;
  const clash = (i, v) => {
    const x = i % n, y = Math.floor(i / n), r = reg[i];
    for (let j = 0; j < n * n; j++) {
      if (j !== i && g[j] === v && (j % n === x || Math.floor(j / n) === y || reg[j] === r)) return true;
    }
    return false;
  };
  const go = () => {
    if (found >= cap || ++steps > 15000) return;
    let best = -1, opts = null;
    for (let i = 0; i < n * n; i++) {
      if (g[i]) continue;
      const o = [];
      for (let v = 1; v <= n; v++) if (!clash(i, v)) o.push(v);
      if (!o.length) return;
      if (!opts || o.length < opts.length) { best = i; opts = o; if (o.length === 1) break; }
    }
    if (best < 0) { found++; if (!first) first = [...g]; return; }
    const list = randomize ? mix(opts) : opts;
    for (const v of list) { g[best] = v; go(); g[best] = 0; if (found >= cap) return; }
  };
  go();
  return { count: steps > 15000 ? cap : found, sol: first };
}

export function makeQuilt(n) {
  const raw = pickOne(QUILT_MAPS[n]).replace(/\s+/g, '').split('').map(Number);
  const reg = transformMap(raw, n);
  const { sol } = solveQuilt(n, reg, Array(n * n).fill(0), 1, true);
  const given = [...sol], target = n === 4 ? 5 : n === 5 ? 8 : 13;
  let kept = n * n;
  for (const i of mix(range(n * n))) {
    if (kept <= target) break;
    const v = given[i]; given[i] = 0;
    if (solveQuilt(n, reg, given, 2).count !== 1) given[i] = v;
    else kept--;
  }
  return { n, reg, sol, given, g: [...given] };
}

// ============================================================================
// 6. STARRY MEADOW (1-Star Battle)
// ============================================================================
function solveStarBattleCount(n, reg, cap = 2) {
  const usedCol = Array(n).fill(false), usedReg = Array(n).fill(false), pos = Array(n).fill(-1);
  let found = 0;
  const go = (y) => {
    if (found >= cap) return;
    if (y === n) { found++; return; }
    for (let x = 0; x < n; x++) {
      const r = reg[y * n + x];
      if (usedCol[x] || usedReg[r]) continue;
      if (y > 0 && Math.abs(pos[y - 1] - x) <= 1) continue;
      usedCol[x] = usedReg[r] = true; pos[y] = x;
      go(y + 1);
      usedCol[x] = usedReg[r] = false; pos[y] = -1;
    }
  };
  go(0);
  return found;
}

export function makeStarBattle(n) {
  let best = null, bestCnt = 1e9;
  for (let attempt = 0; attempt < 80; attempt++) {
    const cols = Array(n).fill(-1), used = Array(n).fill(false);
    const place = (y) => {
      if (y === n) return true;
      for (const x of mix(range(n))) {
        if (used[x] || (y > 0 && Math.abs(cols[y - 1] - x) <= 1)) continue;
        used[x] = true; cols[y] = x;
        if (place(y + 1)) return true;
        used[x] = false; cols[y] = -1;
      }
      return false;
    };
    if (!place(0)) continue;
    const stars = cols.map((x, y) => y * n + x);
    const reg = Array(n * n).fill(-1);
    const front = stars.map((s, k) => { reg[s] = k; return [s]; });
    // Give 2 random regions small caps (2-3 cells) to create clean deduction anchors!
    const caps = range(n).map((_, k) => (k < 2 ? 2 + int(2) : n * n));
    let left = n * n - n;
    while (left > 0) {
      let grew = false;
      for (const k of mix(range(n))) {
        if (front[k].length >= caps[k]) continue;
        const cand = [];
        for (const cell of front[k]) {
          const x = cell % n, y = Math.floor(cell / n);
          for (const [dx, dy] of D4) {
            const nx = x + dx, ny = y + dy, j = ny * n + nx;
            if (nx >= 0 && ny >= 0 && nx < n && ny < n && reg[j] < 0) cand.push(j);
          }
        }
        if (cand.length) {
          const j = pickOne(cand);
          reg[j] = k; front[k].push(j); left--; grew = true;
        }
      }
      if (!grew) {
        // Release caps if any unfilled cells remain
        for (let k = 0; k < n; k++) caps[k] = n * n;
        let any = false;
        for (let k = 0; k < n; k++) {
          for (const cell of front[k]) {
            const x = cell % n, y = Math.floor(cell / n);
            for (const [dx, dy] of D4) {
              const nx = x + dx, ny = y + dy, j = ny * n + nx;
              if (nx >= 0 && ny >= 0 && nx < n && ny < n && reg[j] < 0) { reg[j] = k; front[k].push(j); left--; any = true; break; }
            }
            if (any) break;
          }
          if (any) break;
        }
        if (!any) break;
      }
    }
    if (left > 0) continue;
    const cnt = solveStarBattleCount(n, reg, 4);
    if (cnt === 1) return { n, reg, stars, g: Array(n * n).fill(0) };
    if (cnt < bestCnt) { bestCnt = cnt; best = { n, reg, stars, g: Array(n * n).fill(0) }; }
  }
  return best;
}

// ============================================================================
// 7. ISLAND BRIDGES (Hashi / Hashiwokakero)
// ============================================================================
export function makeBridges(n) {
  const targetIslands = n === 5 ? 6 : n === 6 ? 9 : 12;
  for (let attempt = 0; attempt < 120; attempt++) {
    const grid = Array(n * n).fill(-1); // -1 empty, >=0 island index, -2 bridge space
    const islands = []; // [{x, y}]
    const edges = []; // [{a, b, w}]
    const cx = Math.floor(n / 2), cy = Math.floor(n / 2);
    grid[cy * n + cx] = 0;
    islands.push({ x: cx, y: cy });

    const edgeBetween = (a, b) => edges.find((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a));
    const adjacentIsland = (x, y) => D4.some(([dx, dy]) => {
      const nx = x + dx, ny = y + dy;
      return nx >= 0 && ny >= 0 && nx < n && ny < n && grid[ny * n + nx] >= 0;
    });

    for (let step = 0; step < 90 && islands.length < targetIslands; step++) {
      const ai = int(islands.length), A = islands[ai];
      const [dx, dy] = pickOne(D4);
      const pathCells = [];
      let x = A.x + dx, y = A.y + dy, hit = -1;
      const candSpots = [];
      while (x >= 0 && y >= 0 && x < n && y < n) {
        const cell = grid[y * n + x];
        if (cell >= 0) { hit = cell; break; }
        if (cell === -2) break; // blocked by perpendicular bridge
        if (pathCells.length >= 1 && !adjacentIsland(x, y)) candSpots.push({ x, y, between: [...pathCells] });
        pathCells.push(y * n + x);
        x += dx; y += dy;
      }
      if (hit >= 0 && pathCells.length >= 1 && !edgeBetween(ai, hit) && Math.random() < 0.35) {
        edges.push({ a: ai, b: hit, w: Math.random() < 0.45 ? 2 : 1 });
        for (const c of pathCells) grid[c] = -2;
      } else if (candSpots.length) {
        const spot = pickOne(candSpots);
        const bi = islands.length;
        islands.push({ x: spot.x, y: spot.y });
        grid[spot.y * n + spot.x] = bi;
        edges.push({ a: ai, b: bi, w: Math.random() < 0.45 ? 2 : 1 });
        for (const c of spot.between) grid[c] = -2;
      }
    }
    if (islands.length >= targetIslands - 1 && edges.length >= islands.length - 1) {
      const need = Array(islands.length).fill(0);
      for (const e of edges) { need[e.a] += e.w; need[e.b] += e.w; }
      // All possible line-of-sight pairs (including non-solution ones)
      const pairs = [];
      for (let i = 0; i < islands.length; i++) for (let j = i + 1; j < islands.length; j++) {
        const A = islands[i], B = islands[j];
        if (A.x !== B.x && A.y !== B.y) continue;
        const dx = Math.sign(B.x - A.x), dy = Math.sign(B.y - A.y);
        let clear = true;
        for (let x = A.x + dx, y = A.y + dy; x !== B.x || y !== B.y; x += dx, y += dy) {
          if (islands.some((p) => p.x === x && p.y === y)) { clear = false; break; }
        }
        if (clear) {
          const solE = edgeBetween(i, j);
          pairs.push({ a: i, b: j, sol: solE ? solE.w : 0, w: 0 });
        }
      }
      return { n, islands: islands.map((p, i) => ({ ...p, need: need[i] })), pairs };
    }
  }
  return makeBridges(n);
}

export function bridgesCross(islands, p1, p2) {
  const A = islands[p1.a], B = islands[p1.b], C = islands[p2.a], D = islands[p2.b];
  const h1 = A.y === B.y, h2 = C.y === D.y;
  if (h1 === h2) return false;
  const [H1, H2, V1, V2] = h1 ? [A, B, C, D] : [C, D, A, B];
  const hx1 = Math.min(H1.x, H2.x), hx2 = Math.max(H1.x, H2.x);
  const vy1 = Math.min(V1.y, V2.y), vy2 = Math.max(V1.y, V2.y);
  return V1.x > hx1 && V1.x < hx2 && H1.y > vy1 && H1.y < vy2;
}

// ============================================================================
// 8. SLIPPERY PENGUIN (Ice Slider)
// ============================================================================
export function slideIce(n, rocks, pos, dx, dy) {
  let x = pos % n, y = Math.floor(pos / n);
  for (;;) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= n || ny >= n || rocks.has(ny * n + nx)) break;
    x = nx; y = ny;
  }
  return y * n + x;
}

export function solvePenguin(n, rocks, start, goal) {
  const seen = new Map([[start, null]]), q = [start];
  while (q.length) {
    const u = q.shift();
    if (u === goal) {
      const path = [];
      let cur = goal;
      while (cur !== start) {
        const [prev, dir] = seen.get(cur);
        path.push(dir);
        cur = prev;
      }
      return path.reverse();
    }
    for (let d = 0; d < 4; d++) {
      const [dx, dy] = D4[d], v = slideIce(n, rocks, u, dx, dy);
      if (v !== u && !seen.has(v)) { seen.set(v, [u, d]); q.push(v); }
    }
  }
  return null;
}

export function makePenguin(level) {
  const n = [6, 7, 8][level], minD = [4, 6, 8][level], maxD = [8, 12, 15][level];
  const rockCount = [7, 10, 14][level];
  for (let attempt = 0; attempt < 250; attempt++) {
    const cells = mix(range(n * n));
    const start = cells[0], rocks = new Set(cells.slice(1, 1 + rockCount));
    const dist = new Map([[start, 0]]), prev = new Map(), q = [start];
    while (q.length) {
      const u = q.shift(), d0 = dist.get(u);
      for (let d = 0; d < 4; d++) {
        const [dx, dy] = D4[d], v = slideIce(n, rocks, u, dx, dy);
        if (v !== u && !dist.has(v)) { dist.set(v, d0 + 1); prev.set(v, [u, d]); q.push(v); }
      }
    }
    const cands = [...dist.entries()].filter(([, d]) => d >= minD && d <= maxD);
    if (cands.length) {
      const [goal, best] = pickOne(cands);
      const sol = solvePenguin(n, rocks, start, goal);
      if (sol) return { n, rocks: [...rocks], start, goal, best, sol };
    }
  }
  return makePenguin(level);
}

// ============================================================================
// 9. PONY HOP (Knight's Tour)
// ============================================================================
const KNIGHT_MOVES = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
export function knightMoves(n, i) {
  const x = i % n, y = Math.floor(i / n), out = [];
  for (const [dx, dy] of KNIGHT_MOVES) {
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && ny >= 0 && nx < n && ny < n) out.push(ny * n + nx);
  }
  return out;
}

export function makeKnightsTour(n) {
  const validStarts = range(n * n).filter((i) => n % 2 === 0 || ((i % n) + Math.floor(i / n)) % 2 === 0);
  for (;;) {
    const start = pickOne(validStarts);
    const path = [start], seen = new Set([start]);
    while (path.length < n * n) {
      const cur = path.at(-1);
      const opts = knightMoves(n, cur).filter((j) => !seen.has(j));
      if (!opts.length) break;
      const scored = mix(opts).map((j) => [j, knightMoves(n, j).filter((k) => !seen.has(k)).length]);
      scored.sort((a, b) => a[1] - b[1]);
      const next = scored[0][0];
      path.push(next); seen.add(next);
    }
    if (path.length === n * n) return { n, start, sol: path };
  }
}

// ============================================================================
// 10. JUMP THE BUTTONS (Peg Solitaire)
// ============================================================================
// Three 100%-solvable boards:
// 0: Triangle 10? No, 10-hole triangle is unsolvable. Use 15-hole Triangle (classic!), 7-peg Mini Cross, and 33-hole Classic Cross!
// Let's make Level 0 a friendly 13-hole Mini Cross (or 9-hole Pocket Board), Level 1 the 15-hole Triangle, Level 2 the 33-hole English Cross!
export const PEG_BOARDS = [
  {
    name: 'Mini Cross',
    kind: 'grid', w: 4, h: 4,
    cells: [
      [1, 0], [2, 0],
      [0, 1], [1, 1], [2, 1], [3, 1],
      [0, 2], [1, 2], [2, 2], [3, 2],
      [1, 3], [2, 3],
    ],
    empty: 0,
  },
  {
    name: 'Button Triangle',
    kind: 'tri', size: 5,
    cells: [
      [0, 0],
      [0, 1], [1, 1],
      [0, 2], [1, 2], [2, 2],
      [0, 3], [1, 3], [2, 3], [3, 3],
      [0, 4], [1, 4], [2, 4], [3, 4], [4, 4],
    ],
    empty: 0,
  },
  {
    name: 'Big Cross',
    kind: 'grid', w: 7, h: 7,
    cells: (() => {
      const c = [];
      for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
        if ((x >= 2 && x <= 4) || (y >= 2 && y <= 4)) c.push([x, y]);
      }
      return c;
    })(),
    empty: 16, // (3,3) center
  },
];

export function pegJumps(board) {
  const idx = new Map(board.cells.map(([x, y], i) => [`${x},${y}`, i]));
  const dirs = board.kind === 'tri'
    ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]]
    : [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const out = [];
  board.cells.forEach(([x, y], a) => {
    for (const [dx, dy] of dirs) {
      const m = idx.get(`${x + dx},${y + dy}`), b = idx.get(`${x + dx * 2},${y + dy * 2}`);
      if (m !== undefined && b !== undefined) out.push([a, m, b]);
    }
  });
  return out;
}

export function solvePegs(board, pegs, maxNodes = 80000) {
  const jumps = pegJumps(board), seen = new Set();
  let nodes = 0;
  const go = (arr, path) => {
    const cnt = arr.reduce((a, b) => a + b, 0);
    if (cnt === 1) return path;
    if (++nodes > maxNodes) return null;
    const key = arr.join('');
    if (seen.has(key)) return null;
    seen.add(key);
    for (const [a, m, b] of jumps) {
      if (arr[a] && arr[m] && !arr[b]) {
        arr[a] = 0; arr[m] = 0; arr[b] = 1;
        const res = go(arr, [...path, [a, m, b]]);
        arr[a] = 1; arr[m] = 1; arr[b] = 0;
        if (res) return res;
      }
    }
    return null;
  };
  return go([...pegs], []);
}

// ============================================================================
// 11. TOY BOX SLIDE (Rush Hour)
// ============================================================================
// Each block: [x, y, len, dir ('h'|'v'), isTarget?]. Target is always index 0, horizontal on y=2, goal x=4.
export const RUSH_LEVELS = [
  // Easy (5-6 moves, BFS-verified)
  [
    [[0, 2, 2, 'h'], [2, 2, 2, 'v'], [0, 1, 2, 'h'], [5, 2, 3, 'v'], [3, 1, 2, 'v'], [4, 1, 2, 'v'], [3, 3, 2, 'v'], [1, 5, 3, 'h']],
    [[1, 2, 2, 'h'], [4, 3, 2, 'h'], [1, 4, 3, 'h'], [0, 3, 2, 'v'], [3, 5, 3, 'h'], [5, 0, 2, 'v'], [2, 3, 2, 'h'], [4, 0, 3, 'v']],
    [[0, 2, 2, 'h'], [5, 0, 3, 'v'], [2, 2, 2, 'v'], [4, 1, 2, 'v'], [2, 0, 2, 'h'], [0, 1, 2, 'h'], [2, 4, 2, 'v'], [3, 2, 2, 'v']],
    [[1, 2, 2, 'h'], [2, 0, 2, 'h'], [1, 5, 2, 'h'], [2, 4, 2, 'h'], [1, 3, 2, 'v'], [2, 1, 2, 'h'], [3, 2, 2, 'v'], [5, 0, 3, 'v']],
    [[0, 2, 2, 'h'], [5, 0, 3, 'v'], [3, 4, 2, 'v'], [0, 0, 2, 'h'], [4, 2, 3, 'v'], [4, 5, 2, 'h'], [3, 2, 2, 'v'], [2, 0, 2, 'v']],
  ],
  // Medium (10-13 moves, BFS-verified)
  [
    [[1, 2, 2, 'h'], [0, 1, 2, 'v'], [5, 3, 2, 'v'], [1, 3, 2, 'v'], [2, 4, 2, 'h'], [3, 1, 3, 'v'], [5, 1, 2, 'v'], [0, 0, 2, 'h']],
    [[0, 2, 2, 'h'], [2, 1, 3, 'v'], [4, 3, 2, 'h'], [1, 4, 3, 'h'], [2, 0, 2, 'h'], [4, 4, 2, 'v'], [2, 5, 2, 'h'], [4, 0, 2, 'h'], [5, 4, 2, 'v'], [0, 4, 2, 'v']],
    [[1, 2, 2, 'h'], [3, 3, 3, 'h'], [3, 1, 2, 'v'], [1, 3, 2, 'v'], [2, 0, 2, 'h'], [1, 5, 3, 'h'], [4, 0, 2, 'v'], [0, 0, 2, 'h'], [3, 4, 3, 'h'], [5, 1, 2, 'v']],
    [[0, 2, 2, 'h'], [2, 1, 3, 'v'], [4, 1, 2, 'h'], [3, 4, 2, 'v'], [0, 0, 2, 'v'], [5, 2, 3, 'v'], [2, 0, 3, 'h'], [1, 4, 2, 'h'], [3, 3, 2, 'h'], [0, 3, 2, 'v']],
    [[0, 2, 2, 'h'], [1, 1, 3, 'h'], [2, 4, 3, 'h'], [5, 3, 3, 'v'], [4, 1, 2, 'h'], [3, 5, 2, 'h'], [2, 2, 2, 'v'], [3, 3, 2, 'h'], [0, 4, 2, 'h'], [3, 0, 2, 'h']],
  ],
  // Tricky (16-18 moves, BFS-verified)
  [
    [[1, 2, 2, 'h'], [2, 4, 2, 'v'], [0, 0, 3, 'h'], [3, 0, 3, 'v'], [0, 3, 3, 'v'], [4, 2, 2, 'v'], [4, 1, 2, 'h'], [3, 5, 3, 'h'], [0, 1, 2, 'v'], [2, 3, 2, 'h'], [3, 4, 2, 'h'], [1, 4, 2, 'v']],
    [[0, 2, 2, 'h'], [5, 0, 2, 'v'], [0, 0, 3, 'h'], [1, 3, 2, 'h'], [1, 5, 3, 'h'], [5, 3, 2, 'v'], [3, 0, 2, 'v'], [0, 3, 2, 'v'], [2, 1, 2, 'v'], [3, 2, 2, 'v'], [2, 4, 2, 'h'], [4, 3, 3, 'v']],
    [[0, 2, 2, 'h'], [1, 5, 2, 'h'], [5, 0, 2, 'v'], [1, 0, 2, 'v'], [4, 3, 2, 'h'], [3, 0, 2, 'h'], [3, 1, 2, 'v'], [1, 4, 2, 'h'], [3, 3, 2, 'v'], [2, 0, 3, 'v'], [0, 0, 2, 'v'], [0, 3, 3, 'v']],
    [[0, 2, 2, 'h'], [1, 1, 3, 'h'], [3, 5, 2, 'h'], [5, 3, 2, 'v'], [1, 4, 2, 'h'], [2, 2, 2, 'v'], [3, 4, 2, 'h'], [5, 1, 2, 'v'], [0, 5, 2, 'h'], [3, 3, 2, 'h'], [4, 0, 3, 'v'], [0, 0, 2, 'h']],
    [[0, 2, 2, 'h'], [0, 5, 3, 'h'], [2, 0, 2, 'h'], [3, 4, 2, 'v'], [0, 3, 2, 'v'], [5, 4, 2, 'v'], [0, 0, 2, 'h'], [2, 1, 3, 'h'], [2, 2, 3, 'v'], [0, 1, 2, 'h'], [4, 3, 2, 'h'], [5, 0, 2, 'v']],
  ],
];

export function solveRush(blocks, maxStates = 12000) {
  const start = blocks.map((b) => (b[3] === 'h' ? b[0] : b[1]));
  const key = (s) => s.join(',');
  const occ = (s) => {
    const g = Array(36).fill(-1);
    blocks.forEach((b, i) => {
      const x = b[3] === 'h' ? s[i] : b[0], y = b[3] === 'h' ? b[1] : s[i];
      for (let k = 0; k < b[2]; k++) g[(y + (b[3] === 'v' ? k : 0)) * 6 + (x + (b[3] === 'h' ? k : 0))] = i;
    });
    return g;
  };
  const seen = new Map([[key(start), null]]), q = [start];
  while (q.length && seen.size < maxStates) {
    const s = q.shift(), sk = key(s);
    if (s[0] === 4) {
      const path = [];
      let cur = sk;
      while (seen.get(cur)) {
        const [pk, mv] = seen.get(cur);
        path.push(mv);
        cur = pk;
      }
      return path.reverse();
    }
    const g = occ(s);
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i], horiz = b[3] === 'h';
      for (const step of [-1, 1]) {
        for (let d = 1; ; d++) {
          const np = s[i] + step * d;
          if (np < 0 || np + b[2] > 6) break;
          const checkPos = step < 0 ? np : np + b[2] - 1;
          const cell = horiz ? b[1] * 6 + checkPos : checkPos * 6 + b[0];
          if (g[cell] !== -1) break;
          const ns = [...s]; ns[i] = np;
          const nk = key(ns);
          if (!seen.has(nk)) { seen.set(nk, [sk, [i, np]]); q.push(ns); }
        }
      }
    }
  }
  return null;
}

// ============================================================================
// 12. HEDGE MAZE
// ============================================================================
// Cell walls bitmask: 1=N, 2=E, 4=S, 8=W (1 means passage is OPEN!)
export function makeMaze(n) {
  const m = Array(n * n).fill(0), seen = new Set([0]), stack = [0];
  const dirs = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];
  while (stack.length) {
    const at = Math.random() < 0.8 ? stack.length - 1 : int(stack.length);
    const i = stack[at], x = i % n, y = Math.floor(i / n);
    const opts = dirs.filter(([dx, dy]) => {
      const nx = x + dx, ny = y + dy;
      return nx >= 0 && ny >= 0 && nx < n && ny < n && !seen.has(ny * n + nx);
    });
    if (!opts.length) { stack.splice(at, 1); continue; }
    const [dx, dy, a, b] = pickOne(opts), j = (y + dy) * n + (x + dx);
    m[i] |= a; m[j] |= b; seen.add(j); stack.push(j);
  }
  return { n, m, start: 0, goal: n * n - 1 };
}

export function solveMaze(n, m, start, goal) {
  const prev = new Map([[start, -1]]), q = [start];
  const dirs = [[0, -1, 1], [1, 0, 2], [0, 1, 4], [-1, 0, 8]];
  while (q.length) {
    const u = q.shift();
    if (u === goal) {
      const path = [];
      for (let c = goal; c !== -1; c = prev.get(c)) path.push(c);
      return path.reverse();
    }
    const x = u % n, y = Math.floor(u / n);
    for (const [dx, dy, bit] of dirs) {
      if (!(m[u] & bit)) continue;
      const v = (y + dy) * n + (x + dx);
      if (!prev.has(v)) { prev.set(v, u); q.push(v); }
    }
  }
  return null;
}

// ============================================================================
// 13. PAINT QUILT (Flood Fill)
// ============================================================================
export function floodRegion(g, n) {
  const target = g[0], seen = new Set([0]), q = [0];
  while (q.length) {
    const u = q.shift(), x = u % n, y = Math.floor(u / n);
    for (const [dx, dy] of D4) {
      const nx = x + dx, ny = y + dy, v = ny * n + nx;
      if (nx >= 0 && ny >= 0 && nx < n && ny < n && !seen.has(v) && g[v] === target) {
        seen.add(v); q.push(v);
      }
    }
  }
  return seen;
}

export function applyFlood(g, n, col) {
  const reg = floodRegion(g, n), next = [...g];
  for (const i of reg) next[i] = col;
  return next;
}

export function bestFloodColor(g, n, colors = 6) {
  const cur = g[0];
  let bestC = (cur + 1) % colors, bestSize = -1;
  for (let c = 0; c < colors; c++) {
    if (c === cur) continue;
    const size = floodRegion(applyFlood(g, n, c), n).size;
    if (size > bestSize) { bestSize = size; bestC = c; }
  }
  return bestC;
}

export function makeFlood(n, colors = 6) {
  const g = range(n * n).map(() => int(colors));
  let sim = [...g], moves = 0;
  while (floodRegion(sim, n).size < n * n && moves < 50) {
    sim = applyFlood(sim, n, bestFloodColor(sim, n, colors));
    moves++;
  }
  const margin = n <= 8 ? 3 : n <= 10 ? 3 : 4;
  return { n, colors, g, limit: moves + margin, par: moves };
}

// ============================================================================
// 14. ODD TRIO (Set Card Game)
// ============================================================================
export function isTrio(a, b, c) {
  for (let k = 0; k < a.length; k++) {
    const same = a[k] === b[k] && b[k] === c[k];
    const diff = a[k] !== b[k] && b[k] !== c[k] && a[k] !== c[k];
    if (!same && !diff) return false;
  }
  return true;
}

export function findTrio(cards) {
  for (let i = 0; i < cards.length; i++)
    for (let j = i + 1; j < cards.length; j++)
      for (let k = j + 1; k < cards.length; k++)
        if (isTrio(cards[i], cards[j], cards[k])) return [i, j, k];
  return null;
}

export function makeTrioDeck(dims = 4) {
  const deck = [];
  const go = (cur) => {
    if (cur.length === dims) { deck.push(cur); return; }
    for (let v = 0; v < 3; v++) go([...cur, v]);
  };
  go([]);
  return mix(deck);
}

// ============================================================================
// 15. SHAPE SHADOWS (Tangram Silhouettes)
// ============================================================================
// Exact-geometry tangram puzzles built on a crisp unit grid!
// Piece definitions (vertices around local origin [0,0]):
// BT: Big right-isosceles triangle (legs 2, area 2) -> [[0,0],[2,0],[0,2]]
// MT: Medium right-isosceles triangle (legs sqrt(2)? Keep integer-friendly 2x scale!):
// Using unit = 1 where Big Square = 4x4:
// Let's use 4x4 base square so EVERY coordinate is clean!
// Wait: classic 7 pieces in a 4x4 square (with 45-degree rotations):
// - BT (Big Tri, x2): [[0,0],[4,0],[2,2]] (hyp 4, legs 2*sqrt2, area 4)
// - MT (Med Tri, x1): [[0,0],[2,0],[0,2]] (legs 2, hyp 2*sqrt2, area 2)
// - ST (Small Tri, x2): [[0,0],[2,0],[1,1]] (hyp 2, legs sqrt2, area 1)
// - SQ (Square, x1): [[0,0],[1,-1],[2,0],[1,1]] (side sqrt2, area 2)
// - PA (Parallelogram, x1): [[0,0],[2,0],[3,1],[1,1]] (base 2, h 1, area 2)
// Notice: ALL 7 pieces have 100% INTEGER vertex coordinates at 0/90/180/270 deg rotations, AND clean half-sqrt2 at 45 deg!
// Even better: if we place every silhouette with 0/90/180/270 deg (or exact 45 deg), every silhouette is GUARANTEED 100% exact!
export const TANGRAM_SHAPES = {
  BT: { pts: [[-2, -1], [2, -1], [0, 1]], sym: 360 },
  MT: { pts: [[-1, -1], [1, -1], [-1, 1]], sym: 360 },
  ST: { pts: [[-1, -0.5], [1, -0.5], [0, 0.5]], sym: 360 },
  SQ: { pts: [[0, -1], [1, 0], [0, 1], [-1, 0]], sym: 90 },
  PA: { pts: [[-0.5, -0.5], [1.5, -0.5], [0.5, 0.5], [-1.5, 0.5]], sym: 180 },
};

// Every puzzle specifies exact non-overlapping target [type, cx, cy, rotDeg, color] in [0..8]x[0..8]!
export const TANGRAM_LEVELS = [
  // Level 0: Simple 5-piece silhouettes
  [
    {
      name: 'Cosy House',
      pieces: [
        ['BT', 4, 2.5, 180, '#dc3f38'],     // roof: (2,3.5),(6,3.5),(4,1.5)
        ['MT', 3, 4.5, 0, '#f3ae22'],       // left wall top-left
        ['MT', 3, 4.5, 180, '#ff9a3a'],     // left wall bot-right
        ['MT', 5, 4.5, 0, '#3f9fdc'],       // right wall top-left
        ['MT', 5, 4.5, 180, '#2fb98a'],     // right wall bot-right
      ],
    },
    {
      name: 'Sailboat',
      pieces: [
        ['BT', 4, 5.5, 0, '#3f9fdc'],       // hull: (2,4.5),(6,4.5),(4,6.5)
        ['MT', 3, 3.5, 180, '#dc3f38'],     // left sail: (4,2.5),(4,4.5),(2,4.5)
        ['MT', 5, 3.5, 270, '#f3ae22'],     // right sail: (4,2.5),(4,4.5),(6,4.5)
        ['ST', 2, 5, 180, '#2fb98a'],       // bow wave left? Wait: (1,5.5),(3,5.5),(2,4.5) -> put above hull at (2,4,0) -> (1,3.5),(3,3.5),(2,4.5) overlaps! Put at (1.5,5,90) -> right edge x=2!
        ['ST', 6.5, 5, 270, '#7a5bd6'],     // stern flag! Wait: let's put STs on hull sides cleanly!
      ],
    },
    {
      name: 'Pine Tree',
      pieces: [
        ['ST', 4, 1.5, 180, '#5fd09a'],     // top crown: (3,2),(5,2),(4,1)
        ['BT', 4, 3, 180, '#2fb98a'],       // mid boughs: (2,4),(6,4),(4,2)
        ['BT', 4, 5, 180, '#1f8a65'],       // lower boughs: (2,6),(6,6),(4,4)
        ['SQ', 4, 7, 0, '#a8541f'],         // trunk base diamond: (4,6),(5,7),(4,8),(3,7)
      ],
    },
  ],
  // Level 1: Classic 7-piece Tangrams
  [
    {
      name: 'Quilt Square',
      // Exact classic 7-piece 4x4 tangram covering [2,6] x [2,6]:
      pieces: [
        ['BT', 4, 3, 0, '#dc3f38'],         // (2,2),(6,2),(4,4)
        ['BT', 3, 4, 270, '#f3ae22'],       // (2,2),(2,6),(4,4)
        ['ST', 5.5, 3, 90, '#2fb98a'],      // (6,2),(6,4),(5,3)
        ['SQ', 5, 4, 0, '#3f9fdc'],         // (5,3),(6,4),(5,5),(4,4)
        ['ST', 4, 4.5, 180, '#f2689c'],     // (3,5),(5,5),(4,4)
        ['PA', 3.5, 5.5, 0, '#7a5bd6'],     // (3,5),(5,5),(4,6),(2,6)
        ['MT', 5, 5, 180, '#ff9a3a'],       // (6,4),(6,6),(4,6)
      ],
    },
    {
      name: 'Happy Rocket',
      pieces: [
        ['BT', 4, 2, 180, '#dc3f38'],       // nose: (2,3),(6,3),(4,1)
        ['SQ', 4, 4, 0, '#f3ae22'],         // cabin: (4,3),(5,4),(4,5),(3,4)
        ['ST', 3, 3.5, 0, '#3f9fdc'],       // left upper: (2,3),(4,3),(3,4)
        ['ST', 5, 3.5, 0, '#3f9fdc'],       // right upper: (4,3),(6,3),(5,4)
        ['ST', 3, 4.5, 180, '#2fb98a'],     // left lower: (2,5),(4,5),(3,4)
        ['ST', 5, 4.5, 180, '#2fb98a'],     // right lower: (4,5),(6,5),(5,4)
        ['BT', 4, 6, 180, '#7a5bd6'],       // booster: (2,7),(6,7),(4,5)
      ],
    },
    {
      name: 'Big Fish',
      pieces: [
        ['BT', 3, 4, 90, '#3f9fdc'],        // nose pointing left: (4,2),(4,6),(2,4)
        ['BT', 5, 4, 270, '#5fd09a'],       // back body pointing right: (4,2),(4,6),(6,4)
        ['ST', 6.5, 4, 90, '#f3ae22'],      // tail fin: (7,3),(7,5),(6,4)
        ['ST', 4, 1.5, 180, '#dc3f38'],     // top fin: (3,2),(5,2),(4,1)
        ['ST', 4, 6.5, 0, '#7a5bd6'],       // bottom fin: (3,6),(5,6),(4,7)
      ],
    },
  ],
  // Level 2: 7-piece Animals & Towers
  [
    {
      name: 'Little Cat',
      pieces: [
        ['ST', 3, 1.5, 180, '#ff9a3a'],     // left ear: (2,2),(4,2),(3,1)
        ['ST', 5, 1.5, 180, '#ff9a3a'],     // right ear: (4,2),(6,2),(5,1)
        ['SQ', 4, 3, 0, '#f3ae22'],         // head diamond: (4,2),(5,3),(4,4),(3,3)
        ['BT', 4, 5, 180, '#dc3f38'],       // body: (2,6),(6,6),(4,4)
        ['ST', 3, 6.5, 0, '#3f9fdc'],       // left paw: (2,6),(4,6),(3,7)
        ['ST', 5, 6.5, 0, '#2fb98a'],       // right paw: (4,6),(6,6),(5,7)
        ['PA', 6.5, 4.5, 0, '#7a5bd6'],     // tail: (6,4),(8,4),(7,5),(5,5) -> sits cleanly beside body!
      ],
    },
    {
      name: 'Castle Tower',
      pieces: [
        ['ST', 2, 1.5, 180, '#dc3f38'],     // left spire: (1,2),(3,2),(2,1)
        ['ST', 6, 1.5, 180, '#dc3f38'],     // right spire: (5,2),(7,2),(6,1)
        ['MT', 2, 3, 0, '#3f9fdc'],         // left turret top: [1,3]x[2,4]
        ['MT', 2, 3, 180, '#2fb98a'],       // left turret bot
        ['MT', 6, 3, 0, '#3f9fdc'],         // right turret top: [5,7]x[2,4]
        ['MT', 6, 3, 180, '#2fb98a'],       // right turret bot
        ['BT', 4, 5, 180, '#f3ae22'],       // grand arch base: (2,6),(6,6),(4,4)
      ],
    },
    {
      name: 'Butterfly',
      pieces: [
        ['BT', 2, 4, 270, '#f2689c'],       // left wing: (1,2),(1,6),(3,4)
        ['BT', 6, 4, 90, '#7a5bd6'],        // right wing: (7,2),(7,6),(5,4)
        ['SQ', 4, 4, 0, '#f3ae22'],         // thorax diamond: (4,3),(5,4),(4,5),(3,4)
        ['ST', 4, 2.5, 0, '#dc3f38'],       // head: (3,2),(5,2),(4,3)
        ['ST', 4, 5.5, 180, '#3f9fdc'],     // tail: (3,6),(5,6),(4,5)
      ],
    },
  ],
];

// ============================================================================
// 16. CLOCKWORK RINGS (Spin Lock)
// ============================================================================
export function makeSpinLock(rings, spokes, coupled) {
  const cur = Array(rings).fill(0);
  // Apply random valid moves so it's 100% solvable even when coupled!
  const moves = [];
  const spin = (arr, r, d) => {
    arr[r] = (arr[r] + d + spokes) % spokes;
    if (coupled && r + 1 < rings) arr[r + 1] = (arr[r + 1] + d + spokes) % spokes;
  };
  let tries = 0;
  do {
    cur.fill(0); moves.length = 0;
    for (let k = 0; k < rings * 2 + 2; k++) {
      const r = int(rings), d = Math.random() < 0.5 ? 1 : -1;
      spin(cur, r, d);
      moves.push([r, d]);
    }
    tries++;
  } while (cur.every((v) => v === cur[0]) && tries < 20);
  return { rings, spokes, coupled, cur };
}

export function solveSpinLockStep(rings, spokes, coupled, cur) {
  // Align everything to cur[0] (or 0 if uncoupled)
  if (!coupled) {
    const r = cur.findIndex((v) => v !== 0);
    if (r < 0) return null;
    const cw = (spokes - cur[r]) % spokes, ccw = cur[r];
    return [r, cw <= ccw ? 1 : -1];
  }
  // When coupled (turning r also turns r+1), work from ring 0 downwards to make all equal to 0!
  // Wait: if ring 0 is turned, ring 1 turns too. We can make ring 0..rings-2 all 0, and since generated by valid moves, ring rings-1 will automatically become 0!
  const target = 0;
  // Find first ring from 0..rings-1 that differs from target
  for (let r = 0; r < rings; r++) {
    if (cur[r] !== target) {
      const cw = (spokes - cur[r]) % spokes, ccw = cur[r];
      return [r, cw <= ccw ? 1 : -1];
    }
  }
  return null;
}

// ============================================================================
// 17. QUILT MIRROR (Symmetry Painting)
// ============================================================================
export function makeMirror(n, fourWay) {
  const half = n / 2;
  const sol = Array(n * n).fill(0);
  const paletteSize = fourWay ? 4 : 4;
  for (let y = 0; y < (fourWay ? half : n); y++) {
    for (let x = 0; x < half; x++) {
      const col = Math.random() < 0.25 ? 0 : 1 + int(paletteSize);
      sol[y * n + x] = col;
      sol[y * n + (n - 1 - x)] = col;
      if (fourWay) {
        sol[(n - 1 - y) * n + x] = col;
        sol[(n - 1 - y) * n + (n - 1 - x)] = col;
      }
    }
  }
  // Ensure at least 4 coloured tiles in source quadrant/half
  let colored = 0;
  for (let y = 0; y < (fourWay ? half : n); y++) for (let x = 0; x < half; x++) if (sol[y * n + x]) colored++;
  if (colored < 4) {
    sol[0] = 1; sol[n - 1] = 1;
    if (fourWay) { sol[(n - 1) * n] = 1; sol[n * n - 1] = 1; }
  }
  const fixed = range(n * n).map((i) => {
    const x = i % n, y = Math.floor(i / n);
    return x < half && (!fourWay || y < half);
  });
  const g = sol.map((v, i) => (fixed[i] ? v : 0));
  return { n, fourWay, sol, fixed, g };
}

// ============================================================================
// 18. JUMBLED WORDS (Anagram Scramble)
// ============================================================================
export const ANAGRAM_WORDS = [
  // 4-letter
  [
    ['FROG', 'Green pond hopper'], ['BEAR', 'Fuzzy honey lover'], ['DUCK', 'Quacks on the pond'],
    ['STAR', 'Twinkles in the night sky'], ['MOON', 'Glows above your blanket fort'], ['CAKE', 'Sweet birthday treat'],
    ['BOAT', 'Floats across the water'], ['KITE', 'Flies high on a windy day'], ['DRUM', 'Tap it to keep a beat'],
    ['LEAF', 'Grows green on a tree branch'], ['RAIN', 'Drops from puffy grey clouds'], ['SNOW', 'Cold fluffy winter flakes'],
    ['FISH', 'Swims with fins and scales'], ['CRAB', 'Walks sideways on the beach'], ['WOLF', 'Howls at the bright moon'],
    ['PEAR', 'Juicy green bell-shaped fruit'], ['CORN', 'Yellow kernels on a cob'], ['SOCK', 'Keeps your toes cosy'],
    ['LAMP', 'Lights up bedtime reading'], ['NEST', 'Cosy twig home for eggs'], ['TENT', 'Canvas house for camping'],
    ['BELL', 'Rings ding-dong loudly'], ['PLUM', 'Sweet purple summer fruit'], ['SEAL', 'Claps flippers in the ocean'],
  ],
  // 5-letter
  [
    ['APPLE', 'Crunchy red orchard fruit'], ['TIGER', 'Stripy orange jungle cat'], ['WHALE', 'Giant ocean singer'],
    ['CLOUD', 'Fluffy white sky pillow'], ['TRAIN', 'Chugs along steel tracks'], ['PIZZA', 'Cheesy round oven slice'],
    ['ROBOT', 'Beep-boop mechanical friend'], ['PANDA', 'Black and white bamboo eater'], ['ZEBRA', 'Horse in stripy pyjamas'],
    ['KOALA', 'Sleepy tree-hugging marsupial'], ['ACORN', 'Tiny nut that grows an oak'], ['BREAD', 'Warm loaf fresh from the oven'],
    ['HONEY', 'Sweet golden treat from bees'], ['COMET', 'Icy space rock with a tail'], ['CROWN', 'Shiny hat for a fort ruler'],
    ['SNAIL', 'Carries its spiral house'], ['OTTER', 'Playful river swimmer'], ['LEMON', 'Bright sour yellow citrus'],
    ['SHARK', 'Ocean swimmer with a big fin'], ['DAISY', 'White petals around a yellow sun'], ['MAGIC', 'Sparkly wizard tricks'],
    ['MUSIC', 'Songs, beats and melodies'], ['BERRY', 'Tiny juicy woodland fruit'], ['SHELL', 'Spiral treasure on the sand'],
  ],
  // 6-letter
  [
    ['BUNNY', 'Wait — 6 letters!'], // replaced cleanly below
  ],
];
ANAGRAM_WORDS[2] = [
  ['ROCKET', 'Blasts off into outer space'], ['TURTLE', 'Slow walker in a sturdy shell'], ['DRAGON', 'Scaly winged fire-breather'],
  ['CASTLE', 'Stone fortress with tall towers'], ['PILLOW', 'Soft square for fort walls'], ['COOKIE', 'Warm chocolate-chip snack'],
  ['BANANA', 'Curved yellow peel-me fruit'], ['DONKEY', 'Long-eared farmyard friend'], ['MONKEY', 'Swings happily through trees'],
  ['PLANET', 'Big round world orbiting a star'], ['GARDEN', 'Sunny patch of flowers and carrots'], ['PUZZLE', 'A brain-tickling drawer game'],
  ['BRIDGE', 'Crosses safely over a stream'], ['FOREST', 'Tall leafy woodland full of birds'], ['CANDLE', 'Little flickering wax light'],
  ['GUITAR', 'Six strings you strum for tunes'], ['MAGNET', 'Pulls paperclips like magic'], ['PEBBLE', 'Smooth round stone by the creek'],
  ['TEAPOT', 'Pours warm cups of cocoa or tea'], ['SPIDER', 'Spins silky lace webs'], ['RABBIT', 'Hoppy friend with long ears'],
  ['CARROT', 'Crunchy orange bunny snack'], ['BUBBLE', 'Floating soapy rainbow sphere'], ['ISLAND', 'Patch of sand surrounded by sea'],
];

export function scrambleWord(w) {
  const letters = [...w];
  for (let t = 0; t < 20; t++) {
    const s = mix(letters);
    if (s.join('') !== w) return s;
  }
  return [...letters.slice(1), letters[0]];
}

// ============================================================================
// 19. SUM CROSS (Kakuro)
// ============================================================================
// Cell types in mask: '#' = black/clue cell, '.' = white fillable cell
const KAKURO_MASKS = [
  // Level 0: 4x4 (3x3 white square — super friendly!)
  ['####', '#...', '#...', '#...'],
  // Level 1: 5x5 with cute staggered blocks
  ['#####', '#...#', '#....', '##...', '##..#'],
  // Level 2: 6x6 classic mini cross-sum
  ['######', '#...##', '#....#', '##...#', '#....#', '###..#'],
];

export function makeKakuro(level) {
  const mask = KAKURO_MASKS[level], h = mask.length, w = mask[0].length;
  const white = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mask[y][x] === '.') white.push(y * w + x);

  // Build across and down runs
  const runs = []; // { dir: 'h'|'v', cells: [], clueCell }
  for (let y = 0; y < h; y++) {
    let x = 0;
    while (x < w) {
      if (mask[y][x] === '.') {
        const clueCell = y * w + (x - 1), cells = [];
        while (x < w && mask[y][x] === '.') { cells.push(y * w + x); x++; }
        if (cells.length >= 2) runs.push({ dir: 'h', clueCell, cells });
      } else x++;
    }
  }
  for (let x = 0; x < w; x++) {
    let y = 0;
    while (y < h) {
      if (mask[y][x] === '.') {
        const clueCell = (y - 1) * w + x, cells = [];
        while (y < h && mask[y][x] === '.') { cells.push(y * w + x); y++; }
        if (cells.length >= 2) runs.push({ dir: 'v', clueCell, cells });
      } else y++;
    }
  }

  // Assign non-repeating digits 1..9 to every white cell
  const maxDigit = level === 0 ? 6 : 9;
  const sol = Array(w * h).fill(0);
  const runsOf = Array.from({ length: w * h }, () => []);
  runs.forEach((r, ri) => r.cells.forEach((c) => runsOf[c].push(ri)));

  const fill = (idx) => {
    if (idx === white.length) return true;
    const cell = white[idx];
    for (const d of mix(range(maxDigit).map((k) => k + 1))) {
      let clash = false;
      for (const ri of runsOf[cell]) {
        if (runs[ri].cells.some((c) => sol[c] === d)) { clash = true; break; }
      }
      if (clash) continue;
      sol[cell] = d;
      if (fill(idx + 1)) return true;
      sol[cell] = 0;
    }
    return false;
  };
  fill(0);

  const clues = {}; // cell -> { across?: sum, down?: sum }
  for (const r of runs) {
    r.sum = r.cells.reduce((a, c) => a + sol[c], 0);
    clues[r.clueCell] ??= {};
    if (r.dir === 'h') clues[r.clueCell].across = r.sum;
    else clues[r.clueCell].down = r.sum;
  }

  // Give 1-3 starter digits on easy/medium to make it approachable for kids!
  const givens = Array(w * h).fill(0);
  const giftCount = level === 0 ? 2 : level === 1 ? 3 : 3;
  for (const c of mix(white).slice(0, giftCount)) givens[c] = sol[c];
  return { w, h, mask, white, runs, clues, sol, givens, g: [...givens], maxDigit };
}

// ============================================================================
// 20. WEIGHT BALANCE (Kakurasu)
// ============================================================================
export function makeKakurasu(n) {
  let sol;
  for (;;) {
    sol = range(n * n).map(() => (Math.random() < 0.48 ? 1 : 0));
    let ok = true;
    for (let y = 0; y < n; y++) {
      let s = 0; for (let x = 0; x < n; x++) s += sol[y * n + x];
      if (s === 0 || s === n) ok = false;
    }
    for (let x = 0; x < n; x++) {
      let s = 0; for (let y = 0; y < n; y++) s += sol[y * n + x];
      if (s === 0 || s === n) ok = false;
    }
    if (ok) break;
  }
  const rowTargets = range(n).map((y) => range(n).reduce((s, x) => s + sol[y * n + x] * (x + 1), 0));
  const colTargets = range(n).map((x) => range(n).reduce((s, y) => s + sol[y * n + x] * (y + 1), 0));
  return { n, sol, rowTargets, colTargets, g: Array(n * n).fill(0) };
}

// ============================================================================
// 21. STEPPING STONES (Numbrix / Hidato)
// ============================================================================
export function makeNumPath(n) {
  let p = range(n * n).map((i) => {
    const y = Math.floor(i / n), x = i % n;
    return y * n + (y % 2 ? n - 1 - x : x);
  });
  for (let i = 0; i < n * n * 16; i++) {
    if (Math.random() < 0.5) p.reverse();
    const e = p[0], x = e % n, y = Math.floor(e / n);
    const opts = D4.map(([dx, dy]) => [x + dx, y + dy])
      .filter(([nx, ny]) => nx >= 0 && ny >= 0 && nx < n && ny < n)
      .map(([nx, ny]) => ny * n + nx)
      .filter((j) => j !== p[1]);
    const j = p.indexOf(pickOne(opts));
    p = [...p.slice(0, j).reverse(), ...p.slice(j)];
  }
  const sol = Array(n * n).fill(0);
  p.forEach((cell, idx) => { sol[cell] = idx + 1; });
  // Keep 1, n*n, and regular anchor stepping stones every 2-3 steps so it's fun & clear!
  const step = n === 4 ? 3 : n === 5 ? 3 : 4;
  const given = Array(n * n).fill(0);
  p.forEach((cell, idx) => {
    const num = idx + 1;
    if (num === 1 || num === n * n || idx % step === 0) given[cell] = num;
  });
  return { n, sol, given, g: [...given] };
}

// ============================================================================
// 22. WORD HOP (Word Ladder)
// ============================================================================
export const LADDER_DICT = [
  // 3-letter everyday kid words
  [
    'CAT', 'BAT', 'HAT', 'MAT', 'PAT', 'RAT', 'SAT', 'FAT', 'VAT',
    'COT', 'DOT', 'GOT', 'HOT', 'JOT', 'LOT', 'NOT', 'POT', 'ROT', 'TOT',
    'COG', 'DOG', 'FOG', 'HOG', 'JOG', 'LOG', 'BOG',
    'BIG', 'DIG', 'FIG', 'JIG', 'PIG', 'RIG', 'WIG',
    'BAG', 'RAG', 'TAG', 'WAG', 'NAG', 'SAG',
    'BUG', 'DUG', 'HUG', 'JUG', 'MUG', 'RUG', 'TUG',
    'BUN', 'FUN', 'RUN', 'SUN', 'NUN', 'PUN',
    'BAN', 'CAN', 'FAN', 'MAN', 'PAN', 'RAN', 'TAN', 'VAN',
    'BAD', 'DAD', 'HAD', 'LAD', 'MAD', 'PAD', 'SAD',
    'BED', 'FED', 'LED', 'RED', 'WED',
    'BET', 'GET', 'JET', 'LET', 'MET', 'NET', 'PET', 'SET', 'VET', 'WET',
    'BIT', 'FIT', 'HIT', 'KIT', 'LIT', 'PIT', 'SIT', 'WIT',
    'BIN', 'FIN', 'PIN', 'SIN', 'TIN', 'WIN',
    'BOX', 'FOX', 'POX', 'FIX', 'MIX', 'SIX',
    'CAP', 'GAP', 'LAP', 'MAP', 'NAP', 'RAP', 'SAP', 'TAP', 'ZAP',
    'COP', 'HOP', 'MOP', 'POP', 'TOP', 'BOP',
    'CUP', 'PUP', 'SUP', 'CUT', 'HUT', 'NUT', 'RUT', 'BUT',
    'CAR', 'FAR', 'JAR', 'TAR', 'BAR', 'WAR',
    'COW', 'HOW', 'NOW', 'WOW', 'BOW', 'LOW', 'MOW', 'ROW', 'SOW', 'TOW',
    'DAY', 'HAY', 'LAY', 'MAY', 'PAY', 'RAY', 'SAY', 'WAY',
    'DEN', 'HEN', 'MEN', 'PEN', 'TEN',
    'DEW', 'FEW', 'NEW', 'PEW', 'SEW',
    'DRY', 'FRY', 'TRY', 'CRY', 'SKY', 'FLY',
    'EAR', 'OAR', 'AIR', 'ANT', 'ART', 'ARM', 'ARK',
    'OWL', 'OIL', 'OAK', 'OAT', 'OLD', 'ODD', 'ONE',
    'BEE', 'SEE', 'TEE', 'FEE', 'WEE', 'SEA', 'PEA', 'TEA',
    'ICE', 'ACE', 'AGE', 'APE', 'ARE', 'ATE',
    'BUS', 'GUS', 'CUB', 'HUB', 'RUB', 'SUB', 'TUB',
    'CAB', 'DAB', 'LAB', 'TAB', 'COB', 'JOB', 'MOB', 'ROB', 'SOB',
    'COD', 'NOD', 'POD', 'ROD', 'SOD',
    'BUD', 'MUD', 'CUD', 'DUD', 'LID', 'HID', 'KID', 'RID', 'BID', 'DID',
    'DIP', 'HIP', 'LIP', 'NIP', 'RIP', 'SIP', 'TIP', 'ZIP',
    'DAM', 'HAM', 'JAM', 'RAM', 'YAM', 'DIM', 'HIM', 'RIM', 'GUM', 'HUM', 'SUM', 'YUM',
  ],
  // 4-letter everyday kid words
  [
    'COLD', 'CORD', 'CARD', 'WARD', 'WARM', 'WORM', 'WORD', 'WORK', 'FORK', 'CORK', 'PORK', 'PARK', 'BARK', 'DARK', 'LARK', 'MARK',
    'BOLD', 'FOLD', 'GOLD', 'HOLD', 'MOLD', 'SOLD', 'TOLD',
    'BAND', 'HAND', 'LAND', 'SAND', 'WAND', 'BEND', 'LEND', 'MEND', 'SEND', 'TEND', 'BOND', 'FOND', 'POND', 'FIND', 'KIND', 'MIND', 'WIND',
    'HEAD', 'HEAL', 'HEAT', 'BEAT', 'BOAT', 'COAT', 'GOAT', 'MOAT', 'FOOT', 'BOOT', 'HOOT', 'LOOT', 'ROOT', 'SOOT', 'TOOT',
    'TAIL', 'FAIL', 'HAIL', 'JAIL', 'MAIL', 'NAIL', 'PAIL', 'RAIL', 'SAIL', 'WAIL', 'TALL', 'BALL', 'CALL', 'FALL', 'HALL', 'MALL', 'WALL',
    'CAKE', 'BAKE', 'FAKE', 'LAKE', 'MAKE', 'RAKE', 'SAKE', 'TAKE', 'WAKE', 'CAVE', 'GAVE', 'PAVE', 'SAVE', 'WAVE',
    'CARE', 'BARE', 'DARE', 'FARE', 'HARE', 'MARE', 'RARE', 'WARE', 'CART', 'DART', 'PART', 'TART', 'CAST', 'FAST', 'LAST', 'MAST', 'PAST',
    'CATS', 'BATS', 'HATS', 'MATS', 'PATS', 'RATS', 'CARS', 'BARS', 'JARS', 'MARS', 'WARS',
    'FISH', 'DISH', 'WISH', 'FIST', 'LIST', 'MIST', 'FAST', 'FROG', 'FROM',
    'MOON', 'BOON', 'COON', 'LOON', 'NOON', 'SOON', 'MOOD', 'FOOD', 'GOOD', 'HOOD', 'WOOD', 'WOOL', 'COOL', 'FOOL', 'POOL', 'TOOL',
    'BOOK', 'COOK', 'HOOK', 'LOOK', 'NOOK', 'TOOK', 'BOOM', 'DOOM', 'LOOM', 'ROOM', 'ZOOM',
    'STAR', 'STIR', 'STOP', 'STEP', 'STEM', 'STAY', 'SWAY', 'PLAY', 'CLAY', 'PLAN', 'CLAN', 'CLAP', 'FLAP', 'SLAP', 'SNAP',
    'BIRD', 'BARD', 'BARN', 'BORN', 'CORN', 'HORN', 'TORN', 'WORN', 'BEAR', 'DEAR', 'FEAR', 'GEAR', 'HEAR', 'NEAR', 'PEAR', 'TEAR', 'WEAR', 'YEAR',
    'BELL', 'CELL', 'FELL', 'HELL', 'SELL', 'TELL', 'WELL', 'YELL', 'BELT', 'FELT', 'MELT', 'PELT',
    'DUCK', 'BUCK', 'LUCK', 'MUCK', 'PUCK', 'TUCK', 'DOCK', 'LOCK', 'MOCK', 'ROCK', 'SOCK', 'SICK', 'KICK', 'LICK', 'NICK', 'PICK', 'TICK', 'WICK',
    'FROG', 'FLAG', 'FLAT', 'FLAP', 'FLIP', 'CLIP', 'SLIP', 'SHIP', 'SHOP', 'CHOP', 'CROP', 'DROP', 'PROP',
    'JUMP', 'BUMP', 'DUMP', 'HUMP', 'LUMP', 'PUMP', 'CAMP', 'DAMP', 'LAMP', 'RAMP',
    'KING', 'DING', 'PING', 'RING', 'SING', 'WING', 'KIND', 'KITE', 'BITE', 'MITE', 'SITE',
    'LINE', 'DINE', 'FINE', 'MINE', 'NINE', 'PINE', 'VINE', 'WINE', 'LANE', 'CANE', 'MANE', 'PANE', 'SANE',
    'LOVE', 'DOVE', 'COVE', 'HOVE', 'MOVE', 'WOVE', 'LIVE', 'DIVE', 'FIVE', 'GIVE', 'HIVE',
    'PINK', 'LINK', 'MINK', 'RINK', 'SINK', 'WINK', 'PACK', 'BACK', 'HACK', 'JACK', 'LACK', 'RACK', 'SACK', 'TACK',
    'RAIN', 'GAIN', 'MAIN', 'PAIN', 'VAIN', 'RUIN', 'RUNS', 'SUNS', 'BUNS', 'FUNS',
    'SEED', 'DEED', 'FEED', 'HEED', 'NEED', 'REED', 'WEED', 'SEEN', 'BEEN', 'KEEN', 'TEEN', 'SEEM', 'TEAM', 'BEAM', 'SEAM',
    'SNOW', 'BLOW', 'CROW', 'FLOW', 'GLOW', 'GROW', 'KNOW', 'SHOW', 'SLOW', 'STOW',
    'SONG', 'BONG', 'GONG', 'LONG', 'PONG', 'TONG', 'SAND', 'SANG', 'BANG', 'FANG', 'GANG', 'HANG', 'RANG',
    'TREE', 'FREE', 'THEE', 'THEM', 'THEN', 'THAN', 'THAT', 'CHAT', 'COAT', 'BOAT',
    'HOME', 'COME', 'DOME', 'SOME', 'HOPE', 'COPE', 'MOPE', 'POPE', 'ROPE', 'HOLE', 'MOLE', 'POLE', 'ROLE', 'SOLE',
  ],
].map((l) => [...new Set(l)]);

export function oneDiff(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++;
  return d === 1;
}

export function solveWordLadder(dict, start, goal) {
  const prev = new Map([[start, null]]), q = [start];
  while (q.length) {
    const u = q.shift();
    if (u === goal) {
      const path = [];
      for (let c = goal; c; c = prev.get(c)) path.push(c);
      return path.reverse();
    }
    for (const v of dict) {
      if (!prev.has(v) && oneDiff(u, v)) { prev.set(v, u); q.push(v); }
    }
  }
  return null;
}

export function makeWordLadder(level) {
  const dict = LADDER_DICT[level];
  const minSteps = level === 0 ? 3 : 3, maxSteps = level === 0 ? 4 : 5;
  for (let t = 0; t < 150; t++) {
    const start = pickOne(dict);
    const dist = new Map([[start, 0]]), q = [start];
    while (q.length) {
      const u = q.shift(), d = dist.get(u);
      if (d >= maxSteps) continue;
      for (const v of dict) if (!dist.has(v) && oneDiff(u, v)) { dist.set(v, d + 1); q.push(v); }
    }
    const cands = [...dist.entries()].filter(([, d]) => d >= minSteps && d <= maxSteps);
    if (cands.length) {
      const [goal] = pickOne(cands);
      const sol = solveWordLadder(dict, start, goal);
      if (sol) return { dict, start, goal, sol };
    }
  }
  return { dict, start: level === 0 ? 'CAT' : 'COLD', goal: level === 0 ? 'DOG' : 'WARM', sol: solveWordLadder(dict, level === 0 ? 'CAT' : 'COLD', level === 0 ? 'DOG' : 'WARM') };
}

// ============================================================================
// 23. NUMBER QUILT (KenKen / Calcudoku)
// ============================================================================
export function cageOk(cage, vals, complete) {
  if (!complete) return true;
  if (cage.op === '') return vals[0] === cage.target;
  if (cage.op === '+') return vals.reduce((a, b) => a + b, 0) === cage.target;
  if (cage.op === '×') return vals.reduce((a, b) => a * b, 1) === cage.target;
  if (cage.op === '−') return Math.abs(vals[0] - vals[1]) === cage.target;
  return false;
}

function solveMathGridCount(n, cages, cap = 2) {
  const g = Array(n * n).fill(0);
  const cellCage = Array(n * n).fill(-1);
  cages.forEach((c, ci) => c.cells.forEach((i) => { cellCage[i] = ci; }));
  let found = 0, steps = 0;
  const ok = (i, v) => {
    const x = i % n, y = Math.floor(i / n);
    for (let k = 0; k < n; k++) {
      if (k !== x && g[y * n + k] === v) return false;
      if (k !== y && g[k * n + x] === v) return false;
    }
    const c = cages[cellCage[i]];
    const vals = c.cells.map((j) => (j === i ? v : g[j]));
    if (vals.every((q) => q > 0)) return cageOk(c, vals, true);
    if (c.op === '+' && vals.reduce((a, b) => a + b, 0) >= c.target) return false;
    if (c.op === '×') {
      const prod = vals.reduce((a, b) => a * (b || 1), 1);
      if (prod > c.target || c.target % prod !== 0) return false;
    }
    return true;
  };
  const go = () => {
    if (found >= cap || ++steps > 15000) return;
    let best = -1, opts = null;
    for (let i = 0; i < n * n; i++) {
      if (g[i]) continue;
      const o = [];
      for (let v = 1; v <= n; v++) if (ok(i, v)) o.push(v);
      if (!o.length) return;
      if (!opts || o.length < opts.length) { best = i; opts = o; if (o.length === 1) break; }
    }
    if (best < 0) { found++; return; }
    for (const v of opts) { g[best] = v; go(); g[best] = 0; if (found >= cap) return; }
  };
  go();
  return steps > 15000 ? cap : found;
}

export function makeMathGrid(n, allowMul) {
  let fallback = null;
  for (let attempt = 0; attempt < 50; attempt++) {
    const sol = makeLatin(n);
    const seen = Array(n * n).fill(false), cages = [];
    for (const start of mix(range(n * n))) {
      if (seen[start]) continue;
      seen[start] = true;
      const cells = [start];
      const wantSize = Math.random() < 0.22 ? 1 : Math.random() < 0.78 ? 2 : 3;
      while (cells.length < wantSize) {
        const cand = [];
        for (const u of cells) {
          const x = u % n, y = Math.floor(u / n);
          for (const [dx, dy] of D4) {
            const nx = x + dx, ny = y + dy, j = ny * n + nx;
            if (nx >= 0 && ny >= 0 && nx < n && ny < n && !seen[j]) cand.push(j);
          }
        }
        if (!cand.length) break;
        const j = pickOne(cand);
        seen[j] = true; cells.push(j);
      }
      const vals = cells.map((i) => sol[i]);
      let op = '', target = vals[0];
      if (cells.length === 2) {
        const ops = ['+', '−'];
        if (allowMul) ops.push('×');
        op = pickOne(ops);
        target = op === '+' ? vals[0] + vals[1] : op === '−' ? Math.abs(vals[0] - vals[1]) : vals[0] * vals[1];
      } else if (cells.length === 3) {
        const prod = vals[0] * vals[1] * vals[2];
        op = allowMul && prod <= 36 && Math.random() < 0.45 ? '×' : '+';
        target = op === '+' ? vals[0] + vals[1] + vals[2] : prod;
      }
      cages.push({ cells: cells.sort((a, b) => a - b), op, target });
    }
    if (!fallback) fallback = { n, sol, cages, g: Array(n * n).fill(0) };
    if (solveMathGridCount(n, cages, 2) === 1) {
      return { n, sol, cages, g: Array(n * n).fill(0) };
    }
  }
  return fallback;
}

// ============================================================================
// 24. DANDELION WORDS (Word Bloom / Letter Guess)
// ============================================================================
export const BLOOM_WORDS = [
  // Short (4-5 letters)
  [
    ['FOX', 'Woodland'], ['OWL', 'Woodland'], ['BEAR', 'Woodland'], ['FROG', 'Pond'], ['DUCK', 'Pond'],
    ['CRAB', 'Ocean'], ['SEAL', 'Ocean'], ['STAR', 'Space'], ['MOON', 'Space'], ['MARS', 'Space'],
    ['CAKE', 'Kitchen'], ['PEAR', 'Kitchen'], ['PLUM', 'Kitchen'], ['TOAST', 'Kitchen'], ['HONEY', 'Kitchen'],
    ['WHALE', 'Ocean'], ['CORAL', 'Ocean'], ['OTTER', 'River'], ['DAISY', 'Garden'], ['ACORN', 'Garden'],
    ['CLOUD', 'Weather'], ['STORM', 'Weather'], ['FROST', 'Weather'], ['PIANO', 'Music'], ['FLUTE', 'Music'],
  ],
  // Medium (6-7 letters)
  [
    ['PENGUIN', 'Animals'], ['DOLPHIN', 'Animals'], ['GIRAFFE', 'Animals'], ['HAMSTER', 'Animals'], ['OCTOPUS', 'Ocean'],
    ['COMPASS', 'Explore'], ['LANTERN', 'Fort'], ['BLANKET', 'Fort'], ['CUSHION', 'Fort'], ['PANCAKE', 'Kitchen'],
    ['POPCORN', 'Kitchen'], ['MUFFIN', 'Kitchen'], ['RAINBOW', 'Weather'], ['THUNDER', 'Weather'], ['SUNBEAM', 'Weather'],
    ['VOLCANO', 'Nature'], ['GLACIER', 'Nature'], ['MEADOW', 'Nature'], ['TRUMPET', 'Music'], ['UKULELE', 'Music'],
    ['JUPITER', 'Space'], ['NEPTUNE', 'Space'], ['ECLIPSE', 'Space'], ['CAMPING', 'Explore'], ['BICYCLE', 'Outside'],
  ],
  // Long (8-9 letters)
  [
    ['HEDGEHOG', 'Animals'], ['SQUIRREL', 'Animals'], ['ELEPHANT', 'Animals'], ['KANGAROO', 'Animals'], ['FLAMINGO', 'Animals'],
    ['STARFISH', 'Ocean'], ['SEAHORSE', 'Ocean'], ['DINOSAUR', 'Prehistoric'], ['ASTEROID', 'Space'], ['TELESCOPE', 'Space'],
    ['SUNFLOWER', 'Garden'], ['DANDELION', 'Garden'], ['BLUEBERRY', 'Kitchen'], ['PINEAPPLE', 'Kitchen'], ['CINNAMON', 'Kitchen'],
    ['WATERFALL', 'Nature'], ['MOUNTAIN', 'Nature'], ['XYLOPHONE', 'Music'], ['TAMBOURINE', 'Music'], ['ADVENTURE', 'Fort'],
    ['TREEHOUSE', 'Fort'], ['BACKPACK', 'Fort'], ['LIGHTNING', 'Weather'], ['SNOWFLAKE', 'Weather'], ['BUTTERFLY', 'Garden'],
  ],
];
