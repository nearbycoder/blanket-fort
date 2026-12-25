// One wave. Bend it with a finger and that is what comes out of the speaker.
import { h, button, clamp, keep, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { voice, shape } from './voice.js';
import { dot, line, box } from './art.js';
const N = 128, TAU = Math.PI * 2, make = (f) => Float32Array.from({ length: N }, (_, i) => f(i / N));
export const SHAPES = {
  smooth: ['Smooth', (u) => Math.sin(u * TAU) * .75],
  square: ['Square', (u) => (u < .5 ? .5 : -.5)],
  saw: ['Pointy', (u) => .65 - 1.3 * u],
  hum: ['Lumpy', (u) => Math.sin(u * TAU) * .5 + Math.sin(u * TAU * 3) * .25 + Math.sin(u * TAU * 5) * .12],
  tri: ['Triangle', (u) => (u < .25 ? u * 4 : u < .75 ? 2 - u * 4 : u * 4 - 4) * .75],
  pulse: ['Reedy', (u) => (u < .2 ? .72 : -.24)],
  stairs: ['Steps', (u) => Math.round(Math.sin(u * TAU) * 3) / 4],
  bell: ['Bell', (u) => Math.sin(u * TAU) * .48 + Math.sin(u * TAU * 2) * .26 + Math.sin(u * TAU * 4) * .16],
  organ: ['Organ', (u) => Math.sin(u * TAU) * .42 + Math.sin(u * TAU * 2) * .3 + Math.sin(u * TAU * 3) * .18],
  buzz: ['Buzzy', (u) => Math.sin(u * TAU) * .35 + Math.sin(u * TAU * 2) * .25 + Math.sin(u * TAU * 3) * .2 + Math.sin(u * TAU * 5) * .15],
  ripple: ['Ripple', (u) => Math.sin(u * TAU) * .6 + Math.sin(u * TAU * 6) * .22],
  fin: ['Sharkfin', (u) => (u < .3 ? Math.sin(u / .3 * Math.PI * .5) : 1 - (u - .3) / .7 * 2) * .72],
};
export const DEMOS = {
  twin: ['Flipped twin', 'One pushes while the other pulls, so the wave flattens out.'],
  near: ['Wobbly twin', 'Two waves nearly the same pitch drift in and out of step.'],
  oct: ['Octave twin', 'Double the wobbles a second makes the same note one octave higher.'],
  fifth: ['Fifth twin', 'Three wobbles for every two makes a warm musical fifth.'],
  wob: ['Vibrato', 'Gently wobbling the pitch up and down makes the sound shimmer.'],
  trio: ['Chime trio', 'Root, fifth and octave add up into a rich bell-like chord.'],
};
export function wave(app) {
  const a = voice(), b = voice(), c3 = voice(); let T = make(SHAPES.smooth[1]), u = .35, pal = 'none', on = false, touch = null, t = 0, ph = 0, W = 1, H = 1, vol = 0, bent = false, tab = null, dirty = true, slide = false, still = 0, beat = 0, name = 'smooth', made = { id: null, title: '', shared: false }, wait = 0;
  const freq = () => 90 * 2 ** (u * 3.6), cycles = () => 1.2 + u * 7, rms = () => { const m = T.reduce((n, x) => n + x, 0) / N; return Math.sqrt(T.reduce((n, x) => n + (x - m) ** 2, 0) / N); }, G = () => ({ x: W / 2, w: Math.min(W - 40, 900), y: 86 + (H - app.low() - 210) / 2, h: Math.min(170, (H - app.low() - 230) / 2) });
  const bar = () => { const g = G(), y = H - app.low() - 46; return { x: g.x - g.w / 2 + 44, w: g.w - 88, y }; };
  function bend(x, y) { const g = G(), c = cycles(), at = (((x - (g.x - g.w / 2)) / g.w * c - ph) % 1 + 1) % 1 * N, want = clamp((g.y - y) / g.h, -1, 1), wide = clamp(46 / (g.w / c) * N, 5, 26); for (let i = 0; i < N; i++) { let d = Math.abs(i - at); d = Math.min(d, N - d); T[i] += (want - T[i]) * Math.exp(-((d / wide) ** 2)) * .8; } dirty = true; bent = true; name = ''; }
  const sing = () => touch || on || slide;
  function step(dt) {
    t += dt; if (!touch && !calm) ph = (ph + dt * .35) % 1; const go = sing(), r = rms(); vol += ((go ? 1 : 0) - vol) * Math.min(1, dt * 14); wait -= dt;
    const f0 = freq() * (pal === 'wob' ? 1 + Math.sin(t * 28) * .04 : 1);
    if (dirty && go && wait < 0) { tab = shape(T); dirty = false; wait = .04; a.set({ f: f0, v: vol * .5, table: tab }); if (pal === 'near') b.set({ f: f0 + 3, v: vol * .34, table: tab }); else if (pal === 'oct') b.set({ f: f0 * 2, v: vol * .3, table: tab }); else if (pal === 'fifth') b.set({ f: f0 * 1.5, v: vol * .32, table: tab }); else if (pal === 'trio') { b.set({ f: f0 * 1.5, v: vol * .25, table: tab }); c3.set({ f: f0 * 2, v: vol * .22, table: tab }); } }
    if (vol > .01 && tab) {
      const v = pal === 'twin' ? 0 : vol * (pal === 'trio' ? .26 : pal === 'near' || pal === 'oct' || pal === 'fifth' ? .32 : .5);
      a.set({ f: f0, v });
      if (pal === 'near') { b.set({ f: f0 + 3, v, table: undefined }); c3.stop(); }
      else if (pal === 'oct') { b.set({ f: f0 * 2, v: v * .85, table: undefined }); c3.stop(); }
      else if (pal === 'fifth') { b.set({ f: f0 * 1.5, v: v * .9, table: undefined }); c3.stop(); }
      else if (pal === 'trio') { b.set({ f: f0 * 1.5, v: v * .85, table: undefined }); c3.set({ f: f0 * 2, v: v * .75, table: undefined }); }
      else { b.stop(); c3.stop(); }
    } else { a.stop(); b.stop(); c3.stop(); if (!go) dirty = true; }
    if (go) { if (bent && touch) app.did('bend', true); if (r < .05) { still += dt; if (still > .5) app.did('flat'); } else still = 0; if (r > .6) app.did('loud'); if (u > .97) app.did('high'); if (u < .03) app.did('low'); if (pal === 'twin' && (beat += dt) > .8) app.did('twin'); if (pal === 'near' && (beat += dt) > 1.5) app.did('beat'); if ((pal === 'oct' || pal === 'fifth' || pal === 'wob' || pal === 'trio') && (beat += dt) > 1.4) app.did('harmony'); }
  }
  const look = (q) => T[((Math.floor(q * N) % N) + N) % N];
  const sampleAt = (q) => {
    if (pal === 'oct') return (look(q) + look(q * 2) * .7) * .62;
    if (pal === 'fifth') return (look(q) + look(q * 1.5) * .75) * .6;
    if (pal === 'trio') return (look(q) + look(q * 1.5) * .65 + look(q * 2) * .55) * .52;
    return look(q);
  };
  function set(p) { pal = p; beat = 0; b.stop(); c3.stop(); dirty = true; if (!on && p !== 'none') on = true; sfx('pop', { vol: .4 }); if (DEMOS[p]) app.say(DEMOS[p][1]); app.tray(); }
  return {
    draw(c, w, hh, dt) {
      W = w; H = hh; step(dt); const g = G(), L = g.x - g.w / 2, cy = cycles() * (pal === 'wob' ? 1 + Math.sin(t * 28) * .06 : 1), q = c.createRadialGradient(W / 2, g.y, 20, W / 2, g.y, Math.max(W, H) * .7); q.addColorStop(0, '#5a2a78'); q.addColorStop(1, '#1f0f3a'); c.fillStyle = q; c.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) { c.strokeStyle = `rgba(255,150,110,${.05 + i * .008})`; c.lineWidth = 16; c.beginPath(); c.arc(W / 2, H + 60, 130 + i * 74 + Math.sin(t * 2 + i) * vol * 9, Math.PI, 0); c.stroke(); }
      c.strokeStyle = '#ffffff30'; c.lineWidth = 2; c.setLineDash([3, 10]); c.beginPath(); c.moveTo(L, g.y); c.lineTo(L + g.w, g.y); c.stroke(); c.setLineDash([]); const env = pal === 'near' ? Math.abs(Math.cos(t * Math.PI * 1.5)) : 1;
      const trace = (k, col, lw, glow, mul = 1, mix = false) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.shadowColor = glow; c.shadowBlur = glow ? 22 : 0; c.beginPath(); for (let x = 0; x <= g.w; x += 3) { const pos = x / g.w * cy - ph + 40, z = (mix ? sampleAt(pos) : look(pos * mul)) * k; c.lineTo(L + x, g.y - z * g.h + (vol > .1 ? Math.sin(x * .3 + t * 60) * vol * 1.2 : 0)); } c.stroke(); c.shadowBlur = 0; };
      if (pal === 'twin') { trace(1, '#ff8a6a77', 6); trace(-1, '#5fd8ff77', 6); trace(0, '#fff', 8, '#fff'); }
      else if (pal === 'oct' || pal === 'fifth' || pal === 'trio') { trace(.65, '#ff8a6a55', 5, '', 1); trace(.55, '#5fd8ff66', 5, '', pal === 'oct' ? 2 : 1.5); if (pal === 'trio') trace(.45, '#9affb855', 4, '', 2); trace(1, '#ff6a8a', 12, vol > .1 ? '#ff6a8a' : '', 1, true); trace(1, '#ffd23a', 5.5, '', 1, true); }
      else { trace(env, '#ff6a8a', 13, vol > .1 ? '#ff6a8a' : ''); trace(env, '#ffd23a', 6); }
      if (touch) { dot(c, touch.x, touch.y, 19, '#ffffff33'); dot(c, touch.x, touch.y, 9, '#fff'); }
      // the air: specks squash together and spread apart, but nobody goes anywhere
      const ay = g.y + g.h + 34, amp = pal === 'twin' ? 0 : env * vol, S = g.w - 60; for (let i = 0; i < S / 2.4; i++) { const x = i * 2.4, z = sampleAt(x / S * cy - (vol > .05 ? t * 1.6 : 0) + 40), y = ay - 14 + Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1) * 46; dot(c, L + 60 + x + z * amp * 17, y, 1.9, '#ffe9c8'); } const push = amp * sampleAt(-t * 1.6 + 40) * 6; box(c, L - 8, ay - 22, 38, 62, 9, '#ff8a4a'); c.fillStyle = '#3a1a52'; c.beginPath(); c.moveTo(L + 24, ay - 6); c.lineTo(L + 44 + push, ay - 20); c.lineTo(L + 44 + push, ay + 38); c.lineTo(L + 24, ay + 24); c.fill(); dot(c, L + 8, ay + 1, 3, '#3a1a52'); dot(c, L + 18, ay + 1, 3, '#3a1a52'); line(c, 2.5, '#3a1a52', L + 7, ay + 14, L + 13, ay + 18, L + 19, ay + 14);
      const s = bar(), X = s.x + s.w * u; line(c, 12, '#ffffff22', s.x, s.y, s.x + s.w, s.y); line(c, 12, '#ff8a4a', s.x, s.y, X, s.y); dot(c, X, s.y, 23, '#ffd23a'); dot(c, X, s.y, 17, '#fff3c8'); line(c, 3, '#c0702a', X - 5, s.y - 6, X - 5, s.y + 6, X - 5, s.y + 6); line(c, 3, '#c0702a', X + 5, s.y - 6, X + 5, s.y + 6); c.fillStyle = '#ffe9c8'; c.font = '700 17px Andika, sans-serif'; c.textBaseline = 'middle'; c.textAlign = 'right'; c.fillText('Low', s.x - 12, s.y); c.textAlign = 'left'; c.fillText('High', s.x + s.w + 10, s.y); c.textAlign = 'center'; c.fillText(`${Math.round(freq())} wobbles a second`, W / 2, s.y - 34);
    },
    down(x, y) { const s = bar(); if (Math.abs(y - s.y) < 30) { slide = true; u = clamp((x - s.x) / s.w, 0, 1); return; } if (y > G().y + G().h + 80) return; touch = { x, y, px: x, py: y }; bend(x, y); }, move(x, y) { if (slide) { u = clamp((x - bar().x) / bar().w, 0, 1); return; } if (!touch) return; const n = Math.ceil(Math.hypot(x - touch.x, y - touch.y) / 14); for (let i = 1; i <= n; i++) bend(touch.x + (x - touch.x) * i / n, touch.y + (y - touch.y) * i / n); touch.x = x; touch.y = y; }, up() { touch = null; slide = false; if (!name) app.tray(); },
    key(e) { const d = { ArrowLeft: -.03, ArrowRight: .03 }[e.key]; if (d) { u = clamp(u + d, 0, 1); on = true; app.tray(); } }, close() { on = false; a.stop(); b.stop(); c3.stop(); vol = 0; }, load(d) { T = Float32Array.from(d.t); u = d.u; name = ''; dirty = true; }, test: { get T() { return T; }, set(o) { if ('u' in o) u = o.u; if ('on' in o) on = o.on; if (o.T) { T.set(o.T); dirty = true; } }, pal: set },
    tray: () => [
      h('div', { class: 'strip' }, Object.entries(SHAPES).map(([id, [n, f]]) => { const cv = h('canvas', { width: 80, height: 40 }), c = cv.getContext('2d'); c.strokeStyle = '#d8405a'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= 72; i++) c.lineTo(i + 4, 20 - f((i / 48) % 1) * 20); c.stroke(); return h('button', { type: 'button', class: 'bit', 'aria-pressed': String(name === id), onclick: () => { T = make(f); name = id; dirty = true; sfx('pop', { vol: .3 }); app.tray(); } }, cv, n); })),
      h('div', { class: 'strip' }, button(on ? 'Hush' : 'Sing', () => { on = !on; app.tray(); }), Object.entries(DEMOS).map(([id, [label]]) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(pal === id), onclick: () => set(pal === id ? 'none' : id) }, label)), button('Keep', async () => { const cv = h('canvas', { width: 200, height: 120 }), c = cv.getContext('2d'); c.fillStyle = '#3a1a5a'; c.fillRect(0, 0, 200, 120); c.lineJoin = 'round'; for (const [q, z] of [['#ff6a8a', 11], ['#ffd23a', 5]]) { c.strokeStyle = q; c.lineWidth = z; c.beginPath(); for (let x = 0; x <= 200; x += 2) c.lineTo(x, 60 - sampleAt(x / 200 * (1 + u * 3)) * 48); c.stroke(); } const r = await keep('wave', { data: { t: [...T].map((x) => +x.toFixed(3)), u: +u.toFixed(3) }, thumb: cv.toDataURL('image/webp', .85), ...made }); if (r) made = r; }, { class: 'btn soft' })),
    ],
  };
}
