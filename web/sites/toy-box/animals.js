// Sixteen animals with a lot to say. Tap one to hear it, or slide along them all.
import { asURL } from '/shared/scenery.js';
import { sfx } from '/shared/sounds.js';
const I = '#1d2350', e = (x, y, r = 4.5) => [x, 100 - x].map((q) => `<circle cx="${q}" cy="${y}" r="${r}" fill="${I}"/><circle cx="${q + 1.5}" cy="${y - 1.5}" r="${r * .35}" fill="#fff"/>`).join(''), two = (s) => s + `<g transform="translate(100 0) scale(-1 1)">${s}</g>`, el = (x, y, a, b, f, t = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${t}/>`, p = (d, f, t = '') => `<path d="${d}" fill="${f}" ${t}/>`, ln = (d, w = 3, k = I) => p(d, 'none', `stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`), smile = (y) => ln(`M42 ${y}q4 6 8 0q4 6 8 0`), ears = (f, g) => two(p('M18 44L20 10L44 24z', f) + p('M24 34L25 19L36 26z', g));
const HEADS = {
  cat: ears('#f3a04a', '#ffd0a0') + el(50, 54, 36, 33, '#f3a04a') + ln('M50 24v12M40 26l2 9M60 26l-2 9', 4, '#c8701c') + e(36, 50) + p('M46 60h8l-4 5z', '#dc3f38') + smile(66) + two(ln('M12 58l14 3M12 68l14-1', 2)),
  dog: el(50, 54, 34, 34, '#d9a066') + two(p('M22 26q-18 6-12 38 12 6 18-12z', '#8a5a2c')) + el(50, 66, 18, 14, '#fff3dc') + e(37, 48) + el(50, 59, 7, 5, I) + ln('M50 64v6', 3) + p('M44 72h12q0 14-6 14t-6-14z', '#ff7f9a'),
  cow: two(p('M24 24q-12-4-12-18 8 10 20 12z', '#e8d8b0') + el(12, 38, 13, 8, '#fff')) + el(50, 50, 33, 34, '#fff') + p('M22 34q10-20 24-17 2 22-12 32-12 0-12-15z', '#3a2f3f') + el(50, 74, 26, 17, '#ffb3bd') + two(el(41, 73, 3.5, 5, '#c4566a')) + e(36, 48),
  owl: p('M16 20l22 10h24l22-10-4 34q0 38-30 38T20 54z', '#9a6a44') + two(el(34, 48, 17, 17, '#fff')) + e(35, 48, 8) + p('M44 58h12l-6 12z', '#ffb03a') + ln('M40 80l5 4 5-4 5 4 5-4', 3, '#e2bd8a'),
  frog: two(el(28, 26, 15, 15, '#5fc45a') + el(28, 25, 10, 10, '#fff')) + el(50, 58, 40, 30, '#5fc45a') + e(29, 26, 5) + ln('M22 60q28 24 56 0', 4) + two(el(22, 68, 6, 4, '#ff9fb0')),
  bird: el(50, 54, 34, 34, '#5fb0f2') + p('M44 22q-4-16 6-18 0 8 6 6-2 6-4 12z', '#5fb0f2') + el(50, 68, 21, 18, '#e8f6ff') + e(37, 46) + p('M38 56l12-6 12 6-12 12z', '#ffb03a') + ln('M39 56h22', 2, '#c97f12') + two(p('M16 54q-12 8-8 24 12-2 16-12z', '#3f8fd6')),
  elephant: two(el(16, 44, 17, 25, '#9aa8c8') + el(17, 45, 10, 17, '#ffc2d2')) + el(50, 46, 30, 30, '#aab8d8') + p('M40 54h20q2 26 14 30 0 8-10 8-24-2-24-38z', '#aab8d8') + ln('M43 66h16M46 76h15', 2.5, '#7f8db0') + e(37, 44),
  lion: Array.from({ length: 12 }, (_, i) => el(50 + Math.sin(i * .5236) * 32, 50 - Math.cos(i * .5236) * 32, 13, 13, i % 2 ? '#c8641c' : '#e07a2a')).join('') + el(50, 52, 29, 28, '#ffc65a') + e(38, 47) + p('M44 57h12l-6 7z', '#8a3a1c') + smile(66) + two(ln('M22 60l10 1', 2)),
  bee: two(el(24, 24, 20, 14, '#e4f6ffdd', 'transform="rotate(30 24 24)"')) + el(50, 58, 36, 29, '#ffd23a') + p('M34 32q-5 26 0 52M66 32q5 26 0 52', 'none', `stroke="${I}" stroke-width="9"`) + ln('M42 30q-4-14-12-16M58 30q4-14 12-16', 3) + e(43, 54) + ln('M45 64q5 5 10 0'),
  duck: el(50, 50, 32, 33, '#ffe04a') + p('M46 18q-2-14 10-14-4 6 4 8-6 4-8 8z', '#ffe04a') + e(38, 42) + p('M28 58q22-16 44 0 6 10-22 14-28-4-22-14z', '#ff9a2a') + ln('M30 61q20 6 40 0', 2.5, '#c96a10'),
  sheep: Array.from({ length: 11 }, (_, i) => el(50 + Math.sin(i * .571) * 29, 44 - Math.cos(i * .571) * 27, 14, 14, '#fff')).join('') + two(el(18, 52, 11, 6, '#5a4a5a', 'transform="rotate(-20 18 52)"')) + el(50, 58, 22, 27, '#5a4a5a') + el(50, 32, 20, 12, '#fff') + e(41, 54, 5) + two(el(41, 53, 1.6, 1.6, '#fff')) + ln('M45 74q5 5 10 0', 3, '#ffb3bd'),
  horse: two(p('M30 26l-3-20 14 14z', '#a8622e')) + p('M28 26q22-14 44 0l-6 48q-16 18-32 0z', '#b8703a') + el(50, 78, 19, 15, '#e8b88a') + p('M44 6q14 0 12 34-8 2-12-6-4-14 0-28z', '#4a2a18') + e(35, 44) + two(el(43, 78, 3, 4, '#8a4a22')),
  monkey: two(el(14, 50, 13, 14, '#8a5432') + el(15, 50, 7, 8, '#f0c49a')) + el(50, 50, 33, 34, '#8a5432') + p('M50 34q-24-10-24 14 0 8 6 12-6 24 18 24t18-24q6-4 6-12 0-24-24-14z', '#f0c49a') + e(39, 48) + two(el(47, 60, 1.6, 2.4, I)) + ln('M38 68q12 12 24 0'),
  penguin: el(50, 52, 34, 40, '#26305c') + p('M50 34q-24-14-24 18 0 34 24 36 24-2 24-36 0-32-24-18z', '#fff') + e(39, 46) + p('M42 56l8-5 8 5-8 9z', '#ffb03a') + two(el(31, 60, 5, 3.5, '#ffb3c8')),
  whale: p('M8 52q0-30 40-30 34 0 40 24l4-12q-10-4-8-14 8 0 10 8 4-8 12-6-2 12-10 14 0 48-50 48Q8 84 8 52z', '#4a90d9', 'transform="scale(.93) translate(2 6)"') + p('M9 62q30 20 66 4-10 22-34 20Q14 84 9 62z', '#d9efff') + `<circle cx="28" cy="54" r="4.500" fill="${I}"/>` + ln('M14 66q8 5 16 1') + ln('M44 22q0-12-8-14M44 22q0-12 8-14', 4, '#9fe3ff'),
  dolphin: p('M10 60q-10-2-6-8 10 0 16-6 14-22 44-16l12-14q4 10 0 20 16 14 16 44-14-18-30-16-34 14-52-4z', '#7fb8e0') + p('M20 62q20 10 44 0-24 18-42 2z', '#e8f6ff') + `<circle cx="34" cy="48" r="4" fill="${I}"/>` + ln('M8 58q10 4 18 0', 2.5) + p('M50 62l-4 16 14-14z', '#5f9cc8'),
};
const NAMES = Object.keys(HEADS), pics = {};
const load = () => NAMES.forEach((n) => { pics[n] ??= Object.assign(new Image(), { src: asURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${HEADS[n]}</svg>`, 256) }); });
export const noisy = {
  id: 'noisy-animals', name: 'Noisy Animals', how: 'Tap an animal to hear it. Slide along for a proper racket.',
  icon: `<svg viewBox="0 0 100 100">${HEADS.cow}</svg>`,
  make(W, H) {
    load(); let w = W, hh = H, t = 0, last = -1, spots = [], notes = []; const pop = {};
    const lay = () => { const cols = w < 520 ? 4 : w < 900 ? 6 : 8, rows = Math.ceil(16 / cols), top = 74, room = hh - top - 128, cw = w / cols, ch = room / rows, r = Math.min(cw * .46, ch * .48, 92); spots = NAMES.map((n, i) => ({ n, r, x: cw * (i % cols + .5), y: top + ch * (Math.floor(i / cols) + .5) })); };
    const poke = (x, y) => { const i = spots.findIndex((s) => Math.hypot(s.x - x, s.y - y) < s.r); if (i === last) return; last = i; if (i < 0) return; const s = spots[i]; pop[s.n] = 1; sfx({ lion: 'lion-small', monkey: 'giggle', penguin: 'squeak' }[s.n] ?? s.n, { rate: s.n === 'monkey' ? 1.35 : 1, pan: (s.x / w - .5) * 1.2 }); for (let k = 0; k < 6; k++) notes.push({ x: s.x, y: s.y - s.r * .7, vx: (Math.random() - .5) * 190, vy: -110 - Math.random() * 150, a: 1, c: ['#ffd66b', '#ff8fc4', '#8fe8ff', '#fff'][k % 4], g: k % 2 ? '\u266a' : '\u266b' }); };
    lay();
    return { size(a, b) { w = a; hh = b; lay(); }, down(x, y) { last = -1; poke(x, y); }, move: poke, up() { last = -1; },
      draw(c, a, b, dt) {
        t += dt; const g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, '#6fc8f5'); g.addColorStop(.62, '#d8f4ff'); c.fillStyle = g; c.fillRect(0, 0, w, hh);
        c.save(); c.translate(w * .86, 92); c.rotate(t * .12); c.fillStyle = '#fff2a8'; for (let i = 0; i < 12; i++) { c.rotate(.5236); c.beginPath(); c.moveTo(-9, -52); c.lineTo(0, -82 - Math.sin(t * 2 + i) * 7); c.lineTo(9, -52); c.fill(); } c.fillStyle = '#ffe04a'; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); c.restore();
        c.fillStyle = '#ffffffd0'; for (let i = 0; i < 4; i++) { const x = ((i * 331 + t * (9 + i * 3)) % (w + 240)) - 120, y = 60 + i * 34; for (const [q, u, r] of [[-30, 6, 20], [0, -4, 28], [32, 6, 20]]) { c.beginPath(); c.arc(x + q, y + u, r, 0, 7); c.fill(); } }
        [['#9fdc74', .3, 26], ['#7cc95a', .52, 24], ['#5fb347', .76, 20]].forEach(([k, y, m], i) => { c.fillStyle = k; c.beginPath(); c.moveTo(0, hh); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, hh * y + Math.sin(x * .006 + i * 2.2) * m); c.lineTo(w, hh); c.fill(); });
        spots.forEach((s, i) => { const k = pop[s.n] = Math.max(0, (pop[s.n] ?? 0) - dt * 1.5), sq = Math.sin(k * 19) * k * .28, bob = Math.sin(t * 2.1 + i * .9) * 4; c.fillStyle = '#1d235026'; c.beginPath(); c.ellipse(s.x, s.y + s.r * .96, s.r * .7, s.r * .13, 0, 0, 7); c.fill(); c.save(); c.translate(s.x, s.y + bob + s.r * .9 - k * 26); c.rotate(Math.sin(t * 1.3 + i) * .04 + sq * .5); c.scale(1 + sq, 1 - sq); if (pics[s.n].complete) c.drawImage(pics[s.n], -s.r, -s.r * 1.9, s.r * 2, s.r * 2); c.restore(); });
        c.textAlign = 'center'; c.font = '700 30px Andika, sans-serif'; notes = notes.filter((n) => (n.a -= dt * .8) > 0); for (const n of notes) { n.x += n.vx * dt; n.y += n.vy * dt; n.vy += 130 * dt; c.globalAlpha = Math.min(1, n.a * 2); c.lineWidth = 5; c.strokeStyle = I; c.strokeText(n.g, n.x, n.y); c.fillStyle = n.c; c.fillText(n.g, n.x, n.y); } c.globalAlpha = 1;
      } };
  },
};
