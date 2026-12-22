// Everything you can hear in the fort. Pages use:  sfx('pop')   and   music('space')
// Recordings (band/takes) are used where there are some, and the fort's own synthesiser everywhere else.
import { audio } from './fort.js';
import { SONGS, EFFECTS, LOOPS } from './band/takes.js';

const KEY = 'fort.sound', kept = (() => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } })();
export const level = { music: kept.music ?? .5, sfx: kept.sfx ?? .9 };
const can = () => navigator.userActivation?.hasBeenActive !== false;
let out = null;
function desk() { // one mixing desk per page: music and effects each have a fader, and a soft limit on top
  if (out) return out; const a = audio(), top = a.createDynamicsCompressor(); top.threshold.value = -8; top.ratio.value = 8; top.attack.value = .004; top.release.value = .18; top.connect(a.destination);
  const m = a.createGain(), s = a.createGain(); m.gain.value = level.music; s.gain.value = level.sfx; m.connect(top); s.connect(top); return out = { a, m, s };
}
export function setLevel(which, v) { level[which] = v; localStorage.setItem(KEY, JSON.stringify(level)); if (out) out[which === 'music' ? 'm' : 's'].gain.setTargetAtTime(v, out.a.currentTime, .05); if (which === 'music') { if (v) { wake(); breathe(); } else { hush(); breeze?.stop(); breeze = null; } } }

const buffers = new Map();
const load = (f) => { if (!buffers.has(f)) buffers.set(f, fetch(`/shared/band/takes/${f}`).then((r) => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).then((b) => desk().a.decodeAudioData(b)).catch(() => { buffers.delete(f); return null; })); return buffers.get(f); };

// ---------- effects
let synth = null; const synthReady = () => synth ??= import('./band/sfx.js').then((m) => m.effects(desk().a, desk().s)).catch(() => () => ({ stop() {} }));
const recent = new Map();
export function sfx(name, { vol = 1, rate = 1, at = 0, pan = 0, loop = LOOPS.has(name) } = {}) {
  let live = null, dead = false; const handle = { stop() { dead = true; live?.stop(); } };
  if (!can() || !level.sfx) return handle;
  const now = performance.now(); if (now - (recent.get(name) ?? -99) < 35) return handle; recent.set(name, now);
  (async () => {
    const list = EFFECTS[name];
    const b = list?.length ? await load(list[Math.floor(Math.random() * list.length)]) : null; if (dead) return;
    if (!b) { const play = await synthReady(); if (!dead) live = play(name, { vol, rate, at, pan }); return; }
    if (!loop && performance.now() - now > 1200) return; // too late to be any use
    const { a, s } = desk(), n = a.createBufferSource(), g = a.createGain(), p = a.createStereoPanner(), t = a.currentTime + at; n.buffer = b; n.loop = loop; n.playbackRate.value = rate * (loop ? 1 : .95 + Math.random() * .1); p.pan.value = pan;
    g.gain.setValueAtTime(loop ? 0 : vol, t); if (loop) g.gain.linearRampToValueAtTime(vol, t + .6); n.connect(g).connect(p).connect(s); n.start(t); n.onended = () => { g.disconnect(); p.disconnect(); };
    live = { stop() { const e = a.currentTime; g.gain.cancelScheduledValues(e); g.gain.setTargetAtTime(0, e, .12); n.stop(e + .7); } };
  })().catch(() => {});
  return handle;
}

// ---------- the air of a place: crickets, waves, a campfire. Very quiet, and it hushes with the music.
let air = null, breeze = null;
export function ambience(name, vol = .22) { air = name ? { name, vol } : null; breeze?.stop(); breeze = null; breathe(); }
function breathe() { if (!air || breeze || document.hidden || !level.music || !can()) return; breeze = sfx(air.name, { vol: air.vol, loop: true }); }

// ---------- music. The song carries on where it was when you walk to another page.
let want = null, on = null, players = null;
const WHERE = 'fort.song', where = () => { try { return JSON.parse(sessionStorage.getItem(WHERE)) ?? {}; } catch { return {}; } };
export function music(id) { want = id; if (!id) return hush(); wake(); }
function hush() { const o = on; on = null; o?.stop(); }
async function wake() {
  if (!want || !level.music || document.hidden || on?.id === want) return;
  if (audio().state !== 'running' && !can()) return;
  const id = want; hush(); const me = on = { id, stop() { this.dead = true; } }, rec = SONGS[id], { a, m } = desk();
  if (rec) {
    const b = await load(rec.file); if (me.dead) return;
    if (b) {
      const n = a.createBufferSource(), g = a.createGain(), [from, to] = rec.loop ?? [0, b.duration], last = where(), len = to - from; let at = last.id === id ? last.at + (Date.now() - last.when) / 1000 : 0; if (at > to) at = from + ((at - from) % len);
      n.buffer = b; n.loop = true; n.loopStart = from; n.loopEnd = to; n.connect(g).connect(m); g.gain.setValueAtTime(0, a.currentTime); g.gain.linearRampToValueAtTime(1, a.currentTime + (last.id === id ? .35 : 1.4)); n.start(0, at); const t0 = a.currentTime - at;
      me.at = () => { const p = a.currentTime - t0; return p > to ? from + ((p - from) % len) : p; };
      me.stop = () => { if (me.dead) return; me.dead = true; const e = a.currentTime; g.gain.cancelScheduledValues(e); g.gain.setTargetAtTime(0, e, .25); n.stop(e + 1.6); n.onended = () => g.disconnect(); }; return;
    }
  }
  players ??= import('./band/music.js').then((x) => x.band(a, m)).catch(() => null); const p = await players; if (me.dead || !p) return;
  const last = where(), same = last.id === id; p.play(id, { fade: same ? .35 : 1.2, from: same ? last.at + (Date.now() - last.when) / 1000 : 0 }); me.at = () => p.at; me.stop = () => { me.dead = true; p.stop({ fade: .8 }); };
}
addEventListener('pagehide', () => { if (on?.at) sessionStorage.setItem(WHERE, JSON.stringify({ id: on.id, at: on.at(), when: Date.now() })); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); breeze?.stop(); breeze = null; } else { wake(); breathe(); } });
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => setTimeout(() => { wake(); breathe(); }), { capture: true, passive: true });
// Little sounds on everything you can press, without pages having to ask.
addEventListener('pointerdown', (e) => { if (e.target.closest?.('button, a, [role=button], summary, input[type=checkbox]')) sfx('tap', { vol: .5 }); }, { capture: true, passive: true });
