// A string with beads on it, hanging from its pegs. Every bead is a weight; between two beads the thread can bend but not stretch.
import { long } from './beads.js';
export const LENGTH = { necklace: 860, bracelet: 560, dangler: 380 }, GAP = 16;
export function cord() {
  const S = { form: 'necklace', beads: [], n: [], k: 1, pegs: [[-200, 0], [200, 0]], wind: 0 }, node = (x, y, b = -1) => ({ x, y, px: x, py: y, b, m: b < 0 ? .35 : 1 });
  S.used = () => S.beads.reduce((a, b) => a + long(b), 0); S.fits = (b) => S.used() + long(b) <= LENGTH[S.form] - (S.form === 'dangler' ? 20 : 60);
  const half = (i) => (S.n[i].b < 0 ? 0 : long(S.beads[S.n[i].b]) / 2); let rest = [];
  // Thread nodes either side of the beads, so the beads always sit together in the middle (or at the bottom of a dangler)
  S.lace = (fresh = false) => {
    const spare = Math.max(0, LENGTH[S.form] - S.used()), left = S.form === 'dangler' ? spare : spare / 2, nl = Math.max(1, Math.round(left / GAP)), nr = S.form === 'dangler' ? 0 : nl, old = S.n, order = [...Array(nl).fill(-1), ...S.beads.map((_, i) => i), ...Array(nr).fill(-1)], [p, q = p] = S.pegs, was = new Map(old.filter((o) => o.b >= 0).map((o) => [o.b, o]));
    S.n = order.map((b, i) => { const u = i / Math.max(1, order.length - 1), o = !fresh && (b >= 0 ? was.get(b) : old[Math.round(u * (old.length - 1))]), x = p[0] + (q[0] - p[0]) * u, y = p[1] + Math.sin(u * Math.PI) * 220 * S.k + (S.form === 'dangler' ? u * 300 * S.k : 0), nn = o ? node(o.x, o.y, b) : b >= 0 && !fresh ? Object.assign(node(0, 0, b), { isNew: true }) : node(x + Math.sin(i) * 6, y, b); if (o) { nn.px = o.px; nn.py = o.py; } return nn; });
    S.n.forEach((o, i) => { if (!o.isNew) return; const a = S.n[i - 1], b = S.n[i + 1] ?? a; o.x = o.px = (a.x + b.x) / 2; o.y = o.py = (a.y + b.y) / 2; o.fly = 1; }); const thread = nl ? left / nl : 0; rest = S.n.slice(1).map((_, i) => half(i) + half(i + 1) + (S.n[i].b < 0 ? thread / 2 : 0) + (S.n[i + 1].b < 0 ? thread / 2 : 0)); S.tie = thread / 2 + 2;
  };
  S.hold = null;
  S.step = (dt, t) => {
    const N = S.n, k = S.k, sub = 3, d = Math.min(dt, .033) / sub, [p, q = p] = S.pegs; if (!N.length) return;
    for (let s = 0; s < sub; s++) {
      for (let i = 0; i < N.length; i++) { const o = N[i], vx = (o.x - o.px) * .996, vy = (o.y - o.py) * .996, V = Math.hypot(vx, vy), lim = V > 9 ? 9 / V : 1; o.px = o.x; o.py = o.y; o.x += vx * lim + S.wind * Math.sin(t * 1.1 + i * .06) * d * d; o.y += vy * lim + 1500 * k * d * d; }
      for (let r = 0; r < 26; r++) {
        const pull = (o, x, y, l) => { const dx = o.x - x, dy = o.y - y, D = Math.hypot(dx, dy) || 1; if (D > l) { o.x = x + dx / D * l; o.y = y + dy / D * l; } }; pull(N[0], p[0], p[1], S.tie * k); if (S.form !== 'dangler') pull(N[N.length - 1], q[0], q[1], S.tie * k);
        for (let i = 0; i < N.length - 1; i++) { const a = N[i], b = N[i + 1], L = rest[i] * k, dx = b.x - a.x, dy = b.y - a.y, D = Math.hypot(dx, dy) || 1, f = (D - L) / D; if (f < 0 && a.b < 0 && b.b < 0) continue; const w = a.m + b.m, u = b.m / w, v = a.m / w; a.x += dx * f * u; a.y += dy * f * u; b.x -= dx * f * v; b.y -= dy * f * v; }
        if (S.hold) { const o = N[S.hold.i]; if (o) { o.x += (S.hold.x - o.x) * .5; o.y += (S.hold.y - o.y) * .5; } }
        if (S.form === 'bracelet' && r % 3 === 0) for (let i = 0; i < N.length; i += 1) for (let j = i + 4; j < N.length; j += 1) { const a = N[i], b = N[j]; if (a.b < 0 || b.b < 0) continue; const dx = b.x - a.x, dy = b.y - a.y, m = (half(i) + half(j)) * k * .9, D2 = dx * dx + dy * dy; if (D2 < m * m && D2 > .01) { const D = Math.sqrt(D2), f = (m - D) / D / 2; a.x -= dx * f; a.y -= dy * f; b.x += dx * f; b.y += dy * f; } }
      }
    }
  };
  S.angle = (i) => { const a = S.n[Math.max(0, i - 1)], b = S.n[Math.min(S.n.length - 1, i + 1)]; return Math.atan2(b.y - a.y, b.x - a.x); };
  S.speed = (o) => Math.hypot(o.x - o.px, o.y - o.py); S.push = (x) => { for (const o of S.n) o.px -= x * (.5 + Math.random() * .5); }; return S;
}
