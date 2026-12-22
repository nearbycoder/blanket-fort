// The hole. The walls and everything floating in it slide past while you fall.
import { h, calm, rnd, pick } from '/shared/fort.js';
const SOIL = [['#7a4d2b', '#5a3419', '#2b160a'], ['#8a4630', '#612a1d', '#2c0f0c'], ['#6a3f7a', '#44245a', '#1c0e30'], ['#2f5f8a', '#1b3c63', '#0a1a34'], ['#1f7a74', '#0f4f52', '#052527']];
const mix = (a, b, t) => { const p = (s, i) => parseInt(s.slice(i, i + 2), 16); return `rgb(${[1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * t))})`; };
const THINGS = {
  cup(c) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-20, -10); c.lineTo(20, -10); c.quadraticCurveTo(18, 18, 0, 18); c.quadraticCurveTo(-18, 18, -20, -10); c.fill(); c.lineWidth = 5; c.strokeStyle = '#fff'; c.beginPath(); c.arc(22, 1, 8, -1.6, 1.8); c.stroke(); c.fillStyle = '#ff8fb0'; c.fillRect(-19, -6, 38, 5); },
  clock(c, t) { c.fillStyle = '#ffd66b'; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill(); c.fillRect(-5, -31, 10, 10); c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fill(); c.strokeStyle = '#2a1740'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(t * 5) * 12, -Math.cos(t * 5) * 12); c.moveTo(0, 0); c.lineTo(Math.sin(t) * 8, -Math.cos(t) * 8); c.stroke(); },
  key(c) { c.strokeStyle = '#ffd66b'; c.lineWidth = 6; c.beginPath(); c.arc(-14, 0, 9, 0, 7); c.moveTo(-5, 0); c.lineTo(24, 0); c.moveTo(16, 0); c.lineTo(16, 9); c.moveTo(23, 0); c.lineTo(23, 9); c.stroke(); },
  carrot(c) { c.fillStyle = '#ff9a3c'; c.beginPath(); c.moveTo(-9, -12); c.quadraticCurveTo(12, -14, 9, -8); c.lineTo(0, 26); c.closePath(); c.fill(); c.strokeStyle = '#7fd06a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -12); c.lineTo(-8, -26); c.moveTo(0, -12); c.lineTo(3, -29); c.moveTo(0, -12); c.lineTo(12, -23); c.stroke(); },
  card(c) { c.fillStyle = '#fffaf0'; c.beginPath(); c.roundRect(-14, -20, 28, 40, 5); c.fill(); c.fillStyle = '#dc3f38'; c.beginPath(); c.moveTo(0, 9); c.bezierCurveTo(-20, -5, -8, -16, 0, -5); c.bezierCurveTo(8, -16, 20, -5, 0, 9); c.fill(); },
  lamp(c) { const g = c.createRadialGradient(0, 0, 3, 0, 0, 70); g.addColorStop(0, '#ffe9a0cc'); g.addColorStop(1, '#ffe9a000'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.fill(); c.fillStyle = '#5a3a1a'; c.fillRect(-9, -20, 18, 6); c.fillRect(-9, 14, 18, 6); c.fillStyle = '#ffe27a'; c.beginPath(); c.roundRect(-8, -14, 16, 28, 5); c.fill(); },
};
export function hole() {
  const cv = h('canvas', { 'aria-hidden': 'true', style: 'position:fixed;inset:0;width:100%;height:100%;max-width:none;z-index:-1' }), c = cv.getContext('2d'); document.body.prepend(cv); document.body.style.background = 'none';
  let w, H, deep = 0, at = 0, y = 0, v = 26, t = 0, last = performance.now();
  const bits = Array.from({ length: 13 }, (_, i) => ({ k: Object.keys(THINGS)[i % 6], x: Math.random(), y: Math.random(), a: rnd(0, 6), s: rnd(-.5, .5), z: rnd(.6, 1.25) })), stones = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(5, 22), side: pick([0, 1]) }));
  const fit = () => { const d = Math.min(1.5, devicePixelRatio); w = innerWidth; H = innerHeight; cv.width = w * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); if (calm) paint(0); };
  const wall = (k) => Math.max(26, w * .09) + k * 34 + Math.sin((k * 9)) * 8;
  function paint(dt) {
    t += dt; at += (deep - at) * Math.min(1, dt * 2.2 + (calm ? 1 : 0)); v += (26 - v) * Math.min(1, dt * 1.7); y += v * dt;
    const i = Math.min(SOIL.length - 1.001, at), a = SOIL[Math.floor(i)], b = SOIL[Math.floor(i) + 1], f = i % 1, col = [0, 1, 2].map((n) => mix(a[n], b[n], f));
    const g = c.createRadialGradient(w / 2, H * .5, 40, w / 2, H * .5, Math.max(w, H) * .62); g.addColorStop(0, col[1]); g.addColorStop(1, col[2]); c.fillStyle = g; c.fillRect(0, 0, w, H);
    for (const k of [2, 1, 0]) for (const s of [0, 1]) { // three rings of wall, the near one fastest
      const m = 1 - k * .28; c.fillStyle = k === 0 ? col[0] : k === 1 ? mix(a[0], a[1], .5) : col[1]; c.globalAlpha = k === 0 ? 1 : .55; c.beginPath(); c.moveTo(s ? w : 0, -20); for (let q = -20; q <= H + 24; q += 24) { const u = (q + y * m) * .012, e = wall(k) + Math.sin(u + s * 2 + k) * 15 + Math.sin(u * 2.7 + k * 3) * 7; c.lineTo(s ? w - e : e, q); } c.lineTo(s ? w : 0, H + 24); c.fill(); c.globalAlpha = 1;
    }
    for (const s of stones) { const q = (((s.y * 1.2 * H - y) % (H * 1.2)) + H * 1.2) % (H * 1.2) - H * .1, e = (.15 + s.x * .6) * wall(0); c.fillStyle = '#ffffff1c'; c.beginPath(); c.ellipse(s.side ? w - e : e, q, s.r, s.r * .7, s.x * 3, 0, 7); c.fill(); }
    for (const o of bits) { o.a += o.s * dt * (1 + v / 200); const q = (((o.y * 1.3 * H - y * o.z * .8) % (H * 1.3)) + H * 1.3) % (H * 1.3) - H * .15, x = o.x < .5 ? wall(1) + o.x * w * .32 : w - wall(1) - (1 - o.x) * w * .32; c.save(); c.translate(x + Math.sin(t + o.a) * 9, q); if (v > 200) { c.globalAlpha = .6; c.scale(1, 1 + v / 1600); } c.rotate(o.a); c.scale(o.z, o.z); THINGS[o.k](c, t + o.x * 9); c.restore(); }
    if (v > 160) { c.strokeStyle = `rgba(255,255,255,${Math.min(.4, v / 3500)})`; c.lineWidth = 3; for (let n = 0; n < 16; n++) { const x = (n * 97.3 + 40) % w, q = ((n * 211 - y * 1.6) % (H + 200) + H + 200) % (H + 200) - 100; c.beginPath(); c.moveTo(x, q); c.lineTo(x, q + v * .09); c.stroke(); } }
  }
  fit(); addEventListener('resize', fit); if (!calm) { const loop = (n) => { const dt = Math.min(.05, (n - last) / 1000); last = n; if (!document.hidden) paint(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  return { to(d) { const down = d > deep; deep = Math.min(4, d * .5); if (calm) paint(0); else v = down ? 1500 : d === 0 ? -1300 : -700; } };
}
export const bunny = '<svg viewBox="0 0 220 150" aria-hidden="true"><ellipse cx="110" cy="128" rx="104" ry="20" fill="#1c0d05"/><g class="peek"><g class="ear"><path d="M84 70Q66 6 84 4t18 60z" fill="#fff"/><path d="M86 60Q76 18 85 16t10 42z" fill="#ffb3c8"/></g><g class="ear two"><path d="M136 70q18-64 0-66t-18 60z" fill="#fff"/><path d="M134 60q10-42 1-44t-10 42z" fill="#ffb3c8"/></g><ellipse cx="110" cy="96" rx="42" ry="40" fill="#fff"/><g class="eyes"><circle cx="95" cy="90" r="5.5" fill="#2a1740"/><circle cx="125" cy="90" r="5.5" fill="#2a1740"/></g><path d="M104 101h12l-6 7z" fill="#ff8fb0"/><circle cx="84" cy="104" r="7" fill="#ffd0dc"/><circle cx="136" cy="104" r="7" fill="#ffd0dc"/></g><path d="M4 128q106 34 212 0l-6 20H10z" fill="#5a3419"/><path d="M2 130l8-20 8 20 10-26 10 28 14-22 8 26 16-20 8 22 18-20 10 20 16-22 8 22 16-24 10 24 14-26 8 26 12-22 8 20 10-24 8 18v12H2z" fill="#7fc95a"/></svg>';
