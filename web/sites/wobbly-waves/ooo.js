// Madame Ooo sings whatever your finger says. Across is high and low, up and down is loud and quiet.
import { h, button, modal, clamp, sound } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { voice, NOTE } from './voice.js';
import { dot, line, box, TUNES, OOO_TUNES } from './art.js';
export const VOICES = {
  ghost: ['Ghost', 'sine', 5000, .5, 1, .006, ['#e6e2ff', '#b9b0f0']],
  fiddle: ['Fiddle', 'sawtooth', 2400, .2, 1, .006, ['#ffd0b0', '#e89a7a']],
  robot: ['Robot', 'square', 1500, .16, 1, 0, ['#b8e8e0', '#7ac0b8']],
  bee: ['Bee', 'sawtooth', 700, .4, .5, .012, ['#ffe28a', '#e8b83a']],
  owl: ['Owl', 'triangle', 1200, .46, .5, .004, ['#d9c0a8', '#a88464']],
  cat: ['Cat', 'sawtooth', 3200, .2, 1, .01, ['#ffd6e8', '#e89ab8']],
  whale: ['Whale', 'sine', 900, .52, .5, .008, ['#a8dcff', '#5fa8e0']],
  fairy: ['Fairy', 'sine', 6000, .34, 2, .009, ['#ffe8fa', '#f2a6e8']],
  tuba: ['Tuba', 'sawtooth', 620, .32, .5, .002, ['#ffdf98', '#d9a438']],
  kazoo: ['Kazoo', 'square', 2200, .15, 1, .014, ['#c8f59a', '#82c848']],
  flute: ['Flute', 'triangle', 4200, .4, 1.5, .005, ['#d8f6ff', '#8ad2e8']],
  alien: ['Alien', 'square', 2800, .15, 1, .02, ['#b6ff9a', '#6ad85a']],
};
const LO = 146, HI = 700;
export function ooo(app) {
  const { fx, save } = app, v = voice(); let who = 'ghost', W = 1, H = 1, t = 0, p = null, vol = 0, f = 300, trail = [], tune = null, n = 0, on = 0, low = 1e9, high = 0, mouth = 0, tall = .5, lastDir = 0, turns = [], sung = new Set();
  save.get('otunes', []).then((l) => { sung = new Set(l.filter((id) => OOO_TUNES.includes(id))); });
  const G = () => ({ x: W > 700 ? W * .09 : 20, w: W > 700 ? W * .82 : W - 40, y: 80, h: H - app.low() - 110 }), X = (q) => { const g = G(); return g.x + g.w * Math.log(q / LO) / Math.log(HI / LO); }, notes = () => TUNES[tune][1];
  function begin(id) { tune = id; n = 0; on = 0; app.say('Slide to the star and stay on it.'); app.tray(); }
  const pickSong = () => { const d = modal('Singing challenges', h('div', { class: 'levels' }, OOO_TUNES.map((id, i) => h('button', { type: 'button', class: sung.has(id) ? 'done' : '', onclick: () => { d.close(); begin(id); } }, h('b', String(i + 1)), TUNES[id][0])))); };
  const goal = () => NOTE[notes()[n]] * 1;
  function step(dt) {
    t += dt; const g = G(); let q = 0; if (p) { let x = p.x; if (tune) { const s = X(goal()); if (Math.abs(x - s) < 26) x = s + (x - s) * .15; } f = clamp(LO * (HI / LO) ** ((x - g.x) / g.w), 90, 1200); q = clamp(1.05 - (p.y - g.y) / g.h, 0, 1); }
    vol += (q - vol) * Math.min(1, dt * 14); const [, type, cut, loud, mult, vib] = VOICES[who]; v[vol > .003 ? 'set' : 'stop']({ f: f * mult * (1 + Math.sin(t * 34) * vib), v: vol * vol * loud, type, cut }); mouth += (vol - mouth) * Math.min(1, dt * 10); const e = Math.log(f / LO) / Math.log(HI / LO); tall += ((p ? e : .4) - tall) * Math.min(1, dt * 8);
    if (p && q > .1) { trail.push({ x: p.x, y: p.y, l: 1 }); low = Math.min(low, e); high = Math.max(high, e); if (high - low > .85) app.did('swoop', true); if (tune) { if (Math.abs(p.x - X(goal())) < 30) { on += dt; if (on > .28) { on = 0; const s = X(goal()); sound.chime(n % 8); fx.burst(s, g.y + g.h * .3, { n: 16, colours: ['#ffd23a', '#fff'] }); n++; if (n >= notes().length) { const was = tune; sung.add(was); save.set('otunes', [...sung]); tune = null; setTimeout(() => { sound.win(); if (was === 'joy') app.did('joy'); else app.did('star'); if (sung.size >= 5) app.did('diva'); }, 500); } app.tray(); } } else on = Math.max(0, on - dt); } } else { low = 1e9; high = 0; } trail = trail.filter((z) => (z.l -= dt * 1.3) > 0).slice(-90);
  }
  return {
    draw(c, w, hh, dt) {
      W = w; H = hh; step(dt); const g = G(), fl = H - app.low() - 26; let q = c.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#17204f'); q.addColorStop(1, '#3b3f8f'); c.fillStyle = q; c.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) dot(c, (i * 137 % 101) / 101 * W, (i * 71 % 97) / 97 * fl * .8, 1 + i % 3 * .6, `rgba(255,255,255,${.35 + .3 * Math.sin(t * 2 + i)})`); c.fillStyle = '#fff6c018'; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(W / 2 + d * W * .4 - 14, 0); c.lineTo(W / 2 + d * W * .4 + 14, 0); c.lineTo(W / 2 + 130 - d * 30, fl); c.lineTo(W / 2 - 130 - d * 30, fl); c.fill(); }
      box(c, 0, fl, W, H, 0, '#7a3f5a'); box(c, 0, fl, W, 9, 0, '#b5647a'); for (const d of [0, 1]) for (let i = 0; i < 4; i++) { const cw = W > 700 ? 30 : 9, x = d ? W - (i + 1) * cw : i * cw, s = Math.sin(t * .8 + i) * 3; c.fillStyle = i % 2 ? '#c8385a' : '#a82848'; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + cw + 1, 0); c.quadraticCurveTo(x + cw + s, fl * .5, x + cw + (d ? 6 : -6) + s, fl); c.lineTo(x + (d ? 6 : -6) + s, fl); c.quadraticCurveTo(x + s, fl * .5, x, 0); c.fill(); }
      // seven quiet lines to help you find the notes
      for (const [k, z] of Object.entries(NOTE)) { const x = X(z); line(c, 2, tune && notes()[n] === k ? '#ffd23a66' : '#ffffff14', x, g.y, x, fl); }
      const big = Math.min(fl * .5, 300) * (.72 + tall * .55), wd = Math.min(150, W * .32) * (1.18 - tall * .4), cx = W / 2 + Math.sin(t * 1.4) * 5, sway = Math.sin(t * 2.2) * 7 + (p ? (p.x - W / 2) * .05 : 0), top = fl - big, hue = VOICES[who][6];
      if (who === 'fairy') { for (const d of [-1, 1]) { c.fillStyle = '#ffffff66'; c.beginPath(); c.ellipse(cx + d * wd * .66 + sway * .5, top + big * .38, wd * .32, big * .15, d * -.4 + Math.sin(t * 14) * .15, 0, 7); c.fill(); } }
      c.fillStyle = hue[0]; c.beginPath(); c.moveTo(cx - wd * .5, fl + 4); c.bezierCurveTo(cx - wd * .62, fl - big * .5, cx - wd * .48 + sway, top, cx + sway, top); c.bezierCurveTo(cx + wd * .48 + sway, top, cx + wd * .62, fl - big * .5, cx + wd * .5, fl + 4); for (let i = 4; i >= -4; i--) c.lineTo(cx + i * wd * .125, fl + 4 + (i % 2 ? -9 : 3)); c.fill();
      if (who === 'bee') { c.save(); c.clip(); for (let i = 1; i < 5; i++) { c.fillStyle = '#5a3a2a'; c.fillRect(cx - wd, top + big * (.42 + i * .14), wd * 2, big * .06); } c.restore(); }
      if (who === 'kazoo') { c.save(); c.clip(); for (let i = 0; i < 9; i++) dot(c, cx - wd * .4 + (i % 3) * wd * .4, top + big * (.45 + Math.floor(i / 3) * .18), 9, '#ff6a8a88'); c.restore(); }
      const ey = top + big * .27, ex = cx + sway * .8;
      if (who === 'cat' || who === 'owl') { for (const d of [-1, 1]) { c.fillStyle = hue[1]; c.beginPath(); c.moveTo(ex + d * wd * .12, top + 6); c.lineTo(ex + d * wd * .38, top - 24); c.lineTo(ex + d * wd * .42, top + 14); c.closePath(); c.fill(); } }
      if (who === 'alien') { for (const d of [-1, 1]) { line(c, 4, hue[1], ex + d * wd * .16, top, ex + d * wd * .3, top - 26); dot(c, ex + d * wd * .3, top - 28, 7, '#ff7ab0'); } }
      if (who === 'whale') { line(c, 4, '#fff', ex, top, ex - 10, top - 22, ex - 20, top - 18); line(c, 4, '#fff', ex, top, ex + 10, top - 22, ex + 20, top - 18); }
      if (who === 'tuba') { c.fillStyle = '#ffd23a'; c.beginPath(); c.ellipse(ex, top - 14, 24, 9, 0, 0, 7); c.fill(); c.fillRect(ex - 10, top - 14, 20, 14); }
      for (const d of [-1, 1]) { const shut = vol > .55 || (t * .5) % 3 < .08; if (shut) { c.strokeStyle = '#2a1a4a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(ex + d * wd * .2, ey + 3, 9, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else { dot(c, ex + d * wd * .2, ey, 8, '#2a1a4a', 10); dot(c, ex + d * wd * .2 + 2, ey - 4, 3, '#fff'); } dot(c, ex + d * wd * .33, ey + 18, 11, '#ff8ab066', 7); line(c, 4, '#2a1a4a', ex + d * wd * .12, ey - 21 - vol * 12, ex + d * wd * .28, ey - 16 - vol * 7); if (who === 'cat') { line(c, 2, '#5a3a5a', ex + d * wd * .26, ey + 20, ex + d * wd * .5, ey + 16); line(c, 2, '#5a3a5a', ex + d * wd * .26, ey + 26, ex + d * wd * .5, ey + 28); } }
      dot(c, ex, ey + 32 + mouth * 12, 7 + mouth * wd * .13 * (1.25 - tall * .6), '#7a1a3a', 3 + mouth * big * .11); if (mouth > .2) dot(c, ex, ey + 38 + mouth * 20, 5 + mouth * 8, '#ff7a8a', 3 + mouth * 5); for (let i = -3; i <= 3; i++) dot(c, ex + i * wd * .1, top + big * .52 + Math.abs(i) * -3 + 9, 6, i % 2 ? '#ff7a9a' : '#ffd23a'); dot(c, ex + 2, top - 2, 17, hue[1], 12); dot(c, ex + 12, top - 15, 8, '#ff5a7a'); for (const d of [-1, 1]) line(c, 13, hue[1], cx + d * wd * .42 + sway * .5, top + big * .55, cx + d * (wd * .62 + vol * 16), top + big * (.5 - vol * .22) + Math.sin(t * 4) * 4);
      const mx = W > 700 ? g.x + g.w - 40 : W - 46; box(c, mx - 34, fl - 52, 68, 54, 9, '#8a4a2a'); box(c, mx - 28, fl - 46, 56, 24, 6, '#5a2a1a'); dot(c, mx - 14, fl - 13, 5, '#ffd23a'); dot(c, mx + 6, fl - 13, 5, '#ff7a5a'); line(c, 5, '#ffe9b0', mx + 22, fl - 52, mx + 22, fl - 52 - Math.min(170, fl * .3)); c.strokeStyle = '#ffe9b0'; c.lineWidth = 5; c.beginPath(); c.ellipse(mx - 48, fl - 34, 20, 8, 0, 0, 7); c.stroke(); if (p && vol > .02) for (let i = 0; i < 3; i++) { c.strokeStyle = `rgba(255,233,176,${.5 * vol * (1 - ((t * 1.5 + i / 3) % 1))})`; c.lineWidth = 3; c.beginPath(); c.arc(mx + 22, fl - 52 - Math.min(170, fl * .3), 14 + ((t * 1.5 + i / 3) % 1) * 60, 0, 7); c.stroke(); }
      trail.forEach((z, i) => dot(c, z.x, z.y, z.l * 13, `hsla(${40 + i * 3},100%,75%,${z.l * .5})`)); if (p) { dot(c, p.x, p.y, 24, '#ffffff33'); dot(c, p.x, p.y, 11, '#fff'); }
      if (tune) { const x = X(goal()), y = g.y + g.h * .3, s = 21 + Math.sin(t * 5) * 2 + on * 24; c.save(); c.translate(x, y); c.rotate(t * .5); c.fillStyle = '#ffd23a'; c.shadowColor = '#ffd23a'; c.shadowBlur = 24; c.beginPath(); for (let i = 0; i < 10; i++) { const k = i % 2 ? s * .48 : s * 1.1; c.lineTo(Math.sin(i * .628) * k, -Math.cos(i * .628) * k); } c.fill(); c.restore(); if (n + 1 < notes().length) { const x2 = X(NOTE[notes()[n + 1]]); dot(c, x2, y - 46, 7, '#ffd23a77'); } } else if (!p && vol < .02) { c.fillStyle = '#fff'; c.font = `400 ${Math.min(23, W / 17)}px "Bagel Fat One"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Hold your finger anywhere, and move it', W / 2, 108, W - 30); }
    },
    down(x, y) { if (y > H - app.low()) return; p = { x, y }; turns = []; }, move(x, y) { if (!p) return; const d = Math.sign(x - p.x); if (d && d !== lastDir) { lastDir = d; turns.push(t); turns = turns.filter((q) => t - q < 1.4); if (turns.length > 7) app.did('wobble', true); } p.x = x; p.y = y; }, up() { p = null; }, close() { p = null; v.stop(); vol = 0; }, test: { begin, step, X, get goal() { return tune && goal(); }, G, get n() { return n; } },
    tray: () => tune ? [h('p', h('b', TUNES[tune][0]), ` ${n} of ${notes().length}`), button('Stop', () => { tune = null; app.tray(); }, { class: 'btn soft' })] : [h('div', { class: 'strip' }, Object.entries(VOICES).map(([id, [nm]]) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(who === id), onclick: () => { who = id; sfx('pop', { vol: .4 }); app.tray(); } }, nm))), h('div', { class: 'row tight' }, button(`Songs (${sung.size}/${OOO_TUNES.length})`, pickSong), button('Star song', () => begin('twinkle'), { class: 'btn soft' }), button('Joyful song', () => begin('joy'), { class: 'btn soft' }))],
  };
}
