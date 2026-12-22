// Soft, round, stuffed-looking drawing on a canvas. const p = ink(ctx); p.ball(0, 0, 40, 30, '#f80');
const T = 6.2832, paths = new Map(), path = (d) => { if (!paths.has(d)) { if (paths.size > 900) paths.clear(); paths.set(d, new Path2D(d)); } return paths.get(d); };
const tuft = new Path2D(); for (let i = 0; i < 58; i++) { const a = i / 58 * T, b = (i + .5) / 58 * T, q = 1.005 + (i * 7 % 5) * .008; tuft.lineTo(Math.cos(a) * .97, Math.sin(a) * .97); tuft.lineTo(Math.cos(b) * q, Math.sin(b) * q); } tuft.closePath();
export function ink(c) {
  const shade = c.createRadialGradient(-.35, -.45, .05, 0, 0, 1.08); shade.addColorStop(0, '#ffffff66'); shade.addColorStop(.45, '#ffffff00'); shade.addColorStop(.72, '#1a0b4600'); shade.addColorStop(1, '#1a0b4640');
  const p = {
    c,
    dot(x, y, rx, ry, f, rot = 0) { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry ?? rx), rot, 0, T); c.fill(); },
    ball(x, y, rx, ry, f, rot = 0, fur = false) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(rx, ry); c.beginPath(); c.arc(0, 0, 1, 0, T); c.fillStyle = f; fur ? c.fill(tuft) : c.fill(); c.fillStyle = shade; fur ? c.fill(tuft) : c.fill(); c.restore(); },
    path(d, f, s, w = 4) { const q = path(d); if (f) { c.fillStyle = f; c.fill(q); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(q); } },
    line(pts, s, w = 4, dash) { c.strokeStyle = s; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); for (const [x, y] of pts) c.lineTo(x, y); c.stroke(); if (dash) c.setLineDash([]); },
    curve(x, y, a, b, X, Y, s, w = 4) { c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(a, b, X, Y); c.stroke(); },
    box(x, y, w, h, r, f, s, lw = 3) { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } },
    at(x, y, fn, { rot = 0, sx = 1, sy = sx } = {}) { c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (sx !== 1 || sy !== 1) c.scale(sx, sy); fn(); c.restore(); },
    glow(x, y, r, f, a = 1) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, f); g.addColorStop(1, f.slice(0, 7) + '00'); c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; },
    text(s, x, y, size, f, align = 'center') { c.fillStyle = f; c.font = `${size}px "Bagel Fat One", sans-serif`; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); },
  };
  return p;
}
