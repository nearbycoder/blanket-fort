// How light behaves in the Rainbow Room. Colours are bits: red 1, green 2, blue 4, so red and green together (3) is yellow.
// Directions are eighths of a turn, clockwise from pointing right. A mirror's lean is in sixteenths.
export const COLS = 7, ROWS = 10, DX = [1, 1, 0, -1, -1, -1, 0, 1], DY = [0, 1, 1, 1, 0, -1, -1, -1];
export const HUE = [null, ['red', '#ff4242'], ['green', '#3dff62'], ['yellow', '#ffe83d'], ['blue', '#4a78ff'], ['pink', '#ff5cf2'], ['sky blue', '#45efff'], ['white', '#ffffff']];
export const TURNS = { mirror: 8, split: 8, prism: 2, mix: 8, lamp: 8 };

// pieces: [{ k, x, y, a, c }]. Returns every stretch of beam, and what colour reaches each flower.
export function trace(pieces) {
  const at = new Map(pieces.map((p) => [p.y * COLS + p.x, p])), fed = new Map(); let out;
  for (let round = 0; round < 12; round++) {
    out = { beams: [], got: new Map(), touched: new Set() }; const seen = new Set(), todo = [], now = new Map();
    for (const p of pieces) { if (p.k === 'lamp') todo.push([p.x, p.y, p.a, p.c, 1]); if (p.k === 'mix' && fed.get(p)) todo.push([p.x, p.y, p.a, fed.get(p), 1]); }
    while (todo.length) {
      const [x0, y0, d, c, i] = todo.pop(), key = `${x0},${y0},${d},${c}`; if (!c || seen.has(key)) continue; seen.add(key);
      let x = x0, y = y0, hit = null; do { x += DX[d]; y += DY[d]; hit = at.get(y * COLS + x); } while (x >= 0 && y >= 0 && x < COLS && y < ROWS && !hit);
      const inside = x >= 0 && y >= 0 && x < COLS && y < ROWS; out.beams.push({ x0, y0, x1: inside ? x : x - DX[d] * .5, y1: inside ? y : y - DY[d] * .5, d, c, i, end: !inside }); if (!inside) continue; out.touched.add(hit);
      if (hit.k === 'flower') out.got.set(hit, (out.got.get(hit) ?? 0) | c);
      else if (hit.k === 'glass') todo.push([x, y, d, c & hit.c, i]);
      else if (hit.k === 'mirror' || hit.k === 'split') { const e = (hit.a - d + 16) & 7; if (hit.k === 'split') { todo.push([x, y, d, c, i * .6]); if (e !== d) todo.push([x, y, e, c, i * .6]); } else if (e !== d) todo.push([x, y, e, c, i]); }
      else if (hit.k === 'prism') { const s = hit.a ? -1 : 1; for (const [bit, n] of [[1, 0], [2, 1], [4, 2]]) if (c & bit) todo.push([x, y, (d + s * n + 8) & 7, bit, i]); }
      else if (hit.k === 'mix' && d !== ((hit.a + 4) & 7)) now.set(hit, (now.get(hit) ?? 0) | c);
    }
    let same = true; for (const p of pieces) if (p.k === 'mix') { const v = (fed.get(p) ?? 0) | (now.get(p) ?? 0); if (v !== (fed.get(p) ?? 0)) { same = false; fed.set(p, v); } } if (same) break;
  }
  out.happy = pieces.filter((p) => p.k === 'flower' && out.got.get(p) === p.c).length; out.flowers = pieces.filter((p) => p.k === 'flower').length; out.won = out.flowers > 0 && out.happy === out.flowers; return out;
}
