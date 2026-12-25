// Paper as a pile of flat pieces. Each piece knows its outline and which face is up. Folding cuts the pieces along the
// crease, flips one side over like a page, and puts it on top (or underneath).
const area = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const [x, y] = p[i], [u, v] = p[(i + 1) % p.length]; a += x * v - u * y; } return Math.abs(a / 2); };
const mirrorX = ([x, y, ...more]) => [-x, y, ...more]; // anything after x and y is carried along, so a test can follow each corner back to the flat sheet
const rot = (a) => { const c = Math.cos(a), s = Math.sin(a); return ([x, y, ...more]) => [x * c - y * s, x * s + y * c, ...more]; };
function cut(poly, [x1, y1, x2, y2], sign) { const s = ([x, y]) => ((x2 - x1) * (y - y1) - (y2 - y1) * (x - x1)) * sign, out = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], sa = s(a), sb = s(b); if (sa >= -1e-9) out.push(a); if ((sa > 1e-9 && sb < -1e-9) || (sa < -1e-9 && sb > 1e-9)) { const k = sa / (sa - sb); out.push(a.map((v, j) => v + (b[j] - v) * k)); } } return out.length > 2 && area(out) > 1e-3 ? out : null; }
// where a point goes when the page has turned k of the way over (0 flat, 1 all the way)
const swing = ([x1, y1, x2, y2], k) => { const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, q = Math.cos(k * Math.PI); return ([x, y, ...more]) => { const d = (x - x1) * nx + (y - y1) * ny; return [x + nx * d * (q - 1), y + ny * d * (q - 1), ...more]; }; };
export const sheet = (paper) => ({ pieces: [{ p: paper, up: true }], creases: [] });
const folds = (st) => (st.fold ? [[st.fold, st.side], ...(st.both ? [[[-st.fold[0], st.fold[1], -st.fold[2], st.fold[3]], mirrorX(st.side)]] : [])] : []);
// Splits the pile for one step: what stays still, and what swings (with its crease).
export function split(state, st) {
  let still = state.pieces.map((q) => ({ ...q })); const moving = [];
  for (const [line, side] of folds(st)) {
    const sign = Math.sign((line[2] - line[0]) * (side[1] - line[1]) - (line[3] - line[1]) * (side[0] - line[0])), mine = (q) => !st.own || Math.sign(q.p.reduce((a, b) => a + b[0], 0)) === Math.sign(side[0]), hit = still.map((q, i) => (mine(q) && cut(q.p, line, sign) ? i : -1)).filter((i) => i >= 0);
    const n = hit.length, take = new Set(st.top === undefined ? hit : st.top === 'half' ? hit.slice(Math.ceil(n / 2)) : st.top === 'back' ? hit.slice(0, 1) : hit.slice(Math.max(0, n - st.top))), left = [], mv = [];
    still.forEach((q, i) => { if (!take.has(i)) { left.push(q); return; } const a = cut(q.p, line, sign), b = cut(q.p, line, -sign); if (b) left.push({ ...q, p: b }); if (a) mv.push({ ...q, p: a }); }); still = left; moving.push({ line, pieces: mv });
  } return { still, moving };
}
export function apply(state, st) {
  if (st.turn) return { pieces: state.pieces.map((q) => ({ p: q.p.map(mirrorX), up: !q.up })).reverse(), creases: state.creases.map(([a, b, c, d]) => [-a, b, -c, d]) };
  if (st.spin) { const r = rot(st.spin); return { pieces: state.pieces.map((q) => ({ p: q.p.map(r), up: q.up })), creases: state.creases.map(([a, b, c, d]) => [...r([a, b]), ...r([c, d])]) }; }
  if (!st.fold) return state; if (st.crease) return { ...state, creases: [...state.creases, ...folds(st).map(([l]) => l)] };
  const { still, moving } = split(state, st); let pieces = still; for (const m of moving) { const f = swing(m.line, 1), t = m.pieces.map((q) => ({ p: q.p.map(f), up: !q.up })).reverse(); pieces = st.how === 'behind' ? [...t, ...pieces] : st.how === 'tuck' ? [...pieces.slice(0, st.under), ...t, ...pieces.slice(st.under)] : [...pieces, ...t]; } return { pieces, creases: st.crease ? state.creases : [] };
}
const trace = (c, p) => { c.beginPath(); p.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); };
function piece(c, q, look, shade = 1) { trace(c, q.p); c.fillStyle = q.up ? look.back : look.front; c.fill(); if (!q.up && look.dots) { c.save(); c.clip(); c.fillStyle = look.dots; for (let y = -1.1; y < 1.2; y += .18) for (let x = -1.1; x < 1.2; x += .18) { c.beginPath(); c.arc(x + (Math.round(y / .18) % 2 ? .09 : 0), y, .028, 0, 7); c.fill(); } c.restore(); trace(c, q.p); } if (shade < 1) { c.fillStyle = `rgba(20,16,60,${(1 - shade) * .55})`; c.fill(); } c.strokeStyle = '#1d235038'; c.lineWidth = .012; c.lineJoin = 'round'; c.stroke(); }
// Draws the pile, part way (k, 0 to 1) through a step. c is already scaled so that the paper runs from -1 to 1.
export function draw(c, state, st, k, look) {
  const cast = (list) => { c.save(); c.shadowColor = '#0a083a66'; c.shadowBlur = 14; c.shadowOffsetY = 5; for (const q of list) { trace(c, q.p); c.fillStyle = q.up ? look.back : look.front; c.fill(); } c.restore(); };
  if (st?.turn && k > 0) { const q = Math.cos(k * Math.PI), now = k < .5 ? state : apply(state, st); c.save(); c.scale(k < .5 ? q : -q, 1); cast(now.pieces.slice(0, 1)); for (const p of now.pieces) piece(c, p, look, .75 + .25 * Math.abs(q)); c.restore(); return; }
  if (st?.spin && k > 0) { c.save(); c.rotate(st.spin * k); cast(state.pieces); for (const p of state.pieces) piece(c, p, look); creases(c, state); c.restore(); return; }
  if (!st?.fold || k <= 0) { cast(state.pieces); for (const p of state.pieces) piece(c, p, look); creases(c, state); return; }
  const kk = st.crease ? Math.sin(k * Math.PI) : k, { still, moving } = split(state, st), swung = moving.map((m) => { const f = swing(m.line, kk), over = kk > .5, l = m.pieces.map((q) => ({ p: q.p.map(f), up: over ? !q.up : q.up })); return over ? l.reverse() : l; }), under = st.how === 'behind' && kk > .5, tuck = st.how === 'tuck' && kk > .5 ? st.under : still.length, sh = .72 + .28 * Math.abs(Math.cos(kk * Math.PI));
  if (under) { for (const l of swung) { cast(l); for (const q of l) piece(c, q, look, sh); } } const low = still.slice(0, tuck), high = still.slice(tuck); cast(low); for (const q of low) piece(c, q, look); creases(c, state, low); if (!under) for (const l of swung) { cast(l); for (const q of l) piece(c, q, look, sh); } if (high.length) { cast(high); for (const q of high) piece(c, q, look); }
}
function creases(c, state, pieces = state.pieces) { if (!state.creases.length) return; c.save(); c.beginPath(); for (const q of pieces) q.p.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.clip(); c.strokeStyle = '#1d235040'; c.lineWidth = .014; for (const [a, b, d, e] of state.creases) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); } c.restore(); }
export function guide(c, st, t) { for (const [[x1, y1, x2, y2], side] of folds(st)) { c.save(); c.strokeStyle = '#ff4f7a'; c.lineWidth = .022; c.setLineDash([.06, .045]); c.lineDashOffset = -t * .12; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); const f = swing([x1, y1, x2, y2], 1), [a, b] = side.map((v) => v * .82), [u, v] = f([a, b]), k = .5 + .5 * Math.sin(t * 3); c.globalAlpha = .55 + k * .45; c.strokeStyle = c.fillStyle = '#ff4f7a'; c.lineWidth = .035; c.lineCap = 'round'; const mx = (a + u) / 2 + (v - b) * .3, my = (b + v) / 2 - (u - a) * .3; c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(mx, my, u, v); c.stroke(); const r = Math.atan2(v - my, u - mx); c.translate(u, v); c.rotate(r); c.beginPath(); c.moveTo(.05, 0); c.lineTo(-.06, -.06); c.lineTo(-.06, .06); c.fill(); c.restore(); } }
