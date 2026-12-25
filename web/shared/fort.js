// The kit every page in the fort uses. A tiny website needs only:
//   import { h, api, save } from '/shared/fort.js';
import { bunny as drawBunny, icon } from './art.js';
import { edition } from './edition.js';

// On the website there is no server: local.js answers instead, and keeps everything in this browser.
export const inBrowser = edition === 'browser';
const here = inBrowser ? import('./local.js') : null;

// ---------- building pages
export function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props && (typeof props !== 'object' || props instanceof Node || Array.isArray(props))) { kids.unshift(props); props = null; }
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style') el.style.cssText = v;
    else if (k === 'svg') el.innerHTML = v; // only ever our own drawings
    else if (k in el && k !== 'list' && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  kids = kids.flat(9).filter((c) => c != null && c !== false);
  if (tag === 'h1' && kids.length && kids.every((k) => typeof k === 'string') && kids.join('').length < 44) { dance(el, kids.join('')); return el; }
  el.append(...kids);
  return el;
}
// Big headings drop in one letter at a time, and hop when you run over them.
function dance(el, text) { let n = 0; el.setAttribute('aria-label', text); el.classList.add('dance'); el.append(...text.split(' ').flatMap((w, i) => [i ? ' ' : '', Object.assign(document.createElement('span'), { className: 'w', ariaHidden: 'true' })].map((s) => { if (s === '' || s === ' ') return s; for (const ch of w) { const b = document.createElement('b'); b.textContent = ch; b.style.setProperty('--i', n++); b.addEventListener('pointerenter', () => { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); }); s.append(b); } return s; }))); }
export const $ = (q, el = document) => el.querySelector(q);
export const $$ = (q, el = document) => [...el.querySelectorAll(q)];
export const button = (label, onclick, props = {}) => h('button', { class: 'btn', type: 'button', onclick, ...props }, label);
export const iconButton = (name, label, onclick, props = {}) => h('button', { class: 'btn round', type: 'button', onclick, 'aria-label': label, title: label, svg: icon[name], ...props });
export const rnd = (a, b) => a + Math.random() * (b - a);
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export function dayNumber() { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }

// ---------- talking to the fort
export async function api(path, body, method = body === undefined ? 'GET' : 'POST') {
  if (here) { try { return await (await here).handle(method, path, body); } catch (e) { if (e.status === 401 && siteId !== null) location.href = '/'; throw e.status ? e : (console.error(e), new Error('Something fell over in the fort. Try again.')); } }
  let r;
  try { r = await fetch('/api/' + path, { method, headers: body === undefined ? {} : { 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) }); }
  catch { throw new Error('The fort is not answering. Is it still plugged in?'); }
  const d = await r.json().catch(() => ({}));
  if (r.ok) return d;
  if (r.status === 401 && siteId !== null) location.href = '/';
  throw Object.assign(new Error(d.error ?? 'That did not work.'), { status: r.status });
}
export const siteId = /^\/sites\/([^/]+)\//.exec(location.pathname)?.[1] ?? (/^\/(home|map|backpack|bunnies|search|tunnel)\//.test(location.pathname) ? 'home' : null);
export const save = {
  get: async (key, otherwise = null) => (await api(`save/${siteId}/${key}`)).value ?? otherwise,
  set: (key, value) => api(`save/${siteId}/${key}`, { value }, 'PUT').catch(oops),
};
const listeners = {}; let stream;
export function live(event, fn) {
  if (here) { here.then((l) => l.on(event, fn)); return; }
  stream ??= new EventSource('/api/live');
  if (!listeners[event]) { listeners[event] = []; stream.addEventListener(event, (e) => listeners[event].forEach((f) => f(JSON.parse(e.data)))); }
  listeners[event].push(fn);
}

// ---------- telling kids things
export function toast(msg, ms = 3200) { $$('.toast').forEach((t) => t.remove()); const t = h('div', { class: 'toast', role: 'status' }, msg); (document.querySelector('dialog[open]') ?? document.body).append(t); clear(t); setTimeout(() => t.remove(), ms); }
// Messages move up out of the way of any buttons they would cover, as long as there is room.
function clear(t) {
  t.style.animation = 'none'; let up = 0;
  for (let i = 0; i < 6; i++) {
    const r = t.getBoundingClientRect(), under = [0, .25, .5, .75, 1].flatMap((x) => [.1, .9].flatMap((y) => document.elementsFromPoint(r.left + r.width * x, r.top + r.height * y))).filter((e) => e.matches('button, a, input, textarea, select') && !e.classList.contains('full'));
    if (!under.length) break; up += r.bottom - Math.min(...under.map((e) => e.getBoundingClientRect().top)) + 12; if (up > innerHeight * .45) { up = 0; t.style.marginBottom = ''; break; } t.style.marginBottom = `${up}px`;
  }
  t.style.animation = '';
}
export const oops = (e) => { toast(e.message ?? String(e), 5000); };
export function modal(title, ...body) {
  heard('open');
  const d = h('dialog', { 'aria-label': title }, h('button', { class: 'btn round soft', style: 'position:absolute;top:14px;right:14px;width:44px;height:44px;min-height:0', 'aria-label': 'Close', svg: icon.close, onclick: () => d.close() }), h('h2', title), ...body);
  d.addEventListener('close', () => d.remove()); d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  document.body.append(d); d.showModal(); return d;
}
export const sure = (title, text, yes, no = 'Go back') => new Promise((ok) => { let a = false; const d = modal(title, h('p', text), h('div', { class: 'row' }, button(yes, () => { a = true; d.close(); }), button(no, () => d.close(), { class: 'btn soft' }))); d.addEventListener('close', () => ok(a)); });

// Reads text out loud using the voice built into the device, if it has one.
export const canSay = 'speechSynthesis' in window;
export function say(text) { if (!canSay) return; const s = speechSynthesis, was = s.speaking; s.cancel(); if (was && say.last === text) { say.last = ''; return; } say.last = text; const u = new SpeechSynthesisUtterance(text); u.rate = .92; const local = s.getVoices().find((v) => v.localService && v.lang.startsWith('en')); if (local) u.voice = local; s.speak(u); }
export const sayButton = (get) => canSay && iconButton('speak', 'Read this to me', () => say(typeof get === 'function' ? get() : get), { class: 'btn round soft' });

// ---------- sound
const hear = import('./sounds.js');
let ac; export const audio = () => { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); return ac; };
export function beep(freq = 440, len = .12, { type = 'triangle', vol = .14, slide = 0, at = 0 } = {}) {
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; // browsers stay silent until the first touch
  try { const a = audio(), t = a.currentTime + at, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(a.destination); o.start(t); o.stop(t + len + .02); } catch { /* no sound, no problem */ }
}
// Ready-made sounds. For everything else: import { sfx, music } from '/shared/sounds.js'
const heard = (name, o) => { hear.then((m) => m.sfx(name, o)); };
export const sound = { good: () => heard('good'), bad: () => heard('bad'), tick: () => heard('tick'), pop: () => heard('pop'), win: () => { heard('win'); party(); }, chime: (n = 0) => heard('chime', { rate: 2 ** ([0, 2, 4, 7, 9, 12][n % 6] / 12) }) };
// Buttons, stars and hearts burst out. Used whenever something good happens.
export function party(x = innerWidth / 2, y = innerHeight * .4, n = 90) {
  if (calm) return; const cv = h('canvas', { style: 'position:fixed;inset:0;z-index:99;pointer-events:none', width: innerWidth, height: innerHeight, popover: 'manual' }), c = cv.getContext('2d'), C = ['#dc3f38', '#f3ae22', '#3f9fdc', '#2fb98a', '#9a6cf0', '#f28bb2']; Object.assign(cv.style, { background: 'none', border: 0, padding: 0, margin: 0, width: '100vw', height: '100vh', maxWidth: 'none' }); document.body.append(cv); cv.showPopover?.();
  const bits = Array.from({ length: n }, (_, i) => { const a = Math.random() * 6.283, v = 180 + Math.random() * 620; return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 320, r: 6 + Math.random() * 9, a, s: (Math.random() - .5) * 12, c: C[i % 6], k: i % 3 }; }); let last = performance.now(), life = 2.6;
  const loop = (t) => { const dt = Math.min(.04, (t - last) / 1000); last = t; life -= dt; c.clearRect(0, 0, cv.width, cv.height); for (const b of bits) { b.vy += 950 * dt; b.vx *= .985; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.s * dt; c.save(); c.translate(b.x, b.y); c.rotate(b.a); c.globalAlpha = Math.min(1, life * 1.6); c.fillStyle = b.c; if (b.k === 0) { c.scale(1, Math.cos(b.a * 2)); c.beginPath(); c.arc(0, 0, b.r, 0, 7); c.fill(); c.fillStyle = '#0005'; for (const [X, Y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.arc(X * b.r * .28, Y * b.r * .28, b.r * .13, 0, 7); c.fill(); } } else if (b.k === 1) { c.beginPath(); for (let i = 0; i < 10; i++) { const q = i * .6283, r = b.r * (i % 2 ? .5 : 1.15); c.lineTo(Math.sin(q) * r, -Math.cos(q) * r); } c.fill(); } else { c.scale(Math.cos(b.a * 1.7), 1); c.fillRect(-b.r * .8, -b.r * .5, b.r * 1.6, b.r); } c.restore(); } if (life > 0) requestAnimationFrame(loop); else cv.remove(); }; requestAnimationFrame(loop);
}

// ---------- drawing
// Fills its parent with a canvas and calls draw(ctx, w, h, seconds since last frame).
export function stage(parent, draw, { resize } = {}) {
  const canvas = h('canvas'), ctx = canvas.getContext('2d'), s = { canvas, ctx, w: 0, h: 0, running: true }; parent.prepend(canvas);
  const fit = () => { const r = parent.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); s.w = r.width; s.h = r.height; canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d); ctx.setTransform(d, 0, 0, d, 0, 0); resize?.(s.w, s.h); };
  new ResizeObserver(fit).observe(parent); fit();
  let last = performance.now();
  const loop = (t) => { const dt = Math.max(0, Math.min(.05, (t - last) / 1000)); last = t; if (s.running && !document.hidden) draw(ctx, s.w, s.h, dt); requestAnimationFrame(loop); };
  requestAnimationFrame(loop); return s;
}
export function drag(el, { down, move, up }) {
  const at = (e) => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, e]; }; let on = null;
  el.addEventListener('pointerdown', (e) => { if (on !== null) return; if (down?.(...at(e)) === false) return; on = e.pointerId; el.setPointerCapture(on); e.preventDefault(); });
  el.addEventListener('pointermove', (e) => { if (e.pointerId === on) for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) move?.(...at(c)); });
  for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, (e) => { if (e.pointerId === on) { on = null; up?.(...at(e)); } });
}
// Held-down keys, plus round thumb buttons on touch screens: pad(el, ['left','right'], ['jump'])
let asked = -1e4, minded = false; // is anything on this page using the keys?
export const keys = new (class extends Set { has(n) { asked = performance.now(); return super.has(n); } })();
const NAMES = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down', ' ': 'jump', Enter: 'go' };
const playing = () => minded || performance.now() - asked < 500, press = (n) => { keys.add(n); const e = new CustomEvent('press'); Object.defineProperty(e, 'detail', { get() { minded = true; return n; } }); dispatchEvent(e); };
// Typing stays typing. A button keeps Enter and the space bar, but the arrows still belong to the game.
const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable || /^(BUTTON|A)$/.test(e.target.tagName) && (e.key === ' ' || e.key === 'Enter' || e.defaultPrevented || !!e.target.closest('dialog'));
addEventListener('keydown', (e) => { const n = NAMES[e.key] ?? NAMES[e.key.toLowerCase()]; if (!n || typing(e) || e.ctrlKey || e.metaKey || e.altKey) return; if (!Set.prototype.has.call(keys, n)) press(n); if (playing() && (e.key.startsWith('Arrow') || e.key === ' ')) e.preventDefault(); });
// In a game, a button you clicked lets go again, or the space bar would press it instead of jumping.
addEventListener('click', (e) => { const el = document.activeElement; if (e.detail && playing() && el?.matches('button, a') && el.contains(e.target) && !el.closest('dialog')) el.blur(); });
addEventListener('keyup', (e) => keys.delete(NAMES[e.key] ?? NAMES[e.key.toLowerCase()])); addEventListener('blur', () => keys.clear());
export function pad(parent, left, right = []) {
  const L = { left: '◀', right: '▶', up: '▲', down: '▼', jump: '⬤' };
  const b = (n) => h('button', { type: 'button', 'aria-label': n, onpointerdown: (e) => { e.preventDefault(); press(n); }, onpointerup: () => keys.delete(n), onpointercancel: () => keys.delete(n), onpointerleave: () => keys.delete(n), oncontextmenu: (e) => e.preventDefault() }, L[n]);
  parent.append(h('div', { class: 'pad' }, h('div', left.map(b)), h('div', right.map(b))));
}

// ---------- scores
export async function score(game, n) { try { const r = await api('scores', { game, score: n }); if (r.best) toast('Your best yet!'); return r; } catch (e) { oops(e); return { best: false, top: [] }; } }
export const topList = (top, fmt = (s) => s) => h('ol', { style: 'padding-left:1.4em;margin:0 0 1em' }, top.map((t) => h('li', `${t.name}: ${fmt(t.score)}`)));

// ---------- keeping things kids made
// keep('drawing', { data, thumb, id, title }) asks for a name and puts it in the backpack.
export function keep(kind, { data, thumb, id = null, title = '', shared = false }) {
  return new Promise((done) => {
    let out = null;
    const name = h('input', { value: title, maxlength: 60, placeholder: 'Give it a name', autocomplete: 'off' }), all = h('input', { type: 'checkbox', checked: !!shared });
    const go = async (asNew) => { try { const body = { kind, title: name.value || 'Untitled', data, thumb, shared: all.checked }; const r = id && !asNew ? await api(`made/${id}`, body, 'PUT') : await api('made', body); out = { id: r.id, title: body.title, shared: body.shared }; sound.good(); d.close(); toast('It is in your backpack.'); } catch (e) { oops(e); } };
    const d = modal('Keep it', thumb && h('img', { src: thumb, alt: '', style: 'max-height:200px;margin:0 auto 16px;border-radius:12px;border:2px solid #1d235022' }), h('label', { class: 'field' }, 'Name', name), h('label', { class: 'check', style: 'margin:12px 0' }, all, 'Let everyone in the fort see it'), h('div', { class: 'row' }, button(id ? 'Keep changes' : 'Keep it', () => go(false)), id && button('Keep as a new one', () => go(true), { class: 'btn soft' })));
    name.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(false); }); name.focus(); d.addEventListener('close', () => done(out));
  });
}
// Lets a kid choose something they made before. Resolves to the whole thing, or null.
export async function open(kind) {
  const { made } = await api(`made?kind=${kind}`);
  return new Promise((done) => {
    let out = null;
    const d = modal('Open one of yours', made.length ? h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:12px' }, made.map((m) => h('button', { type: 'button', style: 'border:2px solid #1d235033;border-radius:14px;background:#fff;padding:8px;cursor:pointer;display:grid;gap:6px;align-content:start', onclick: async () => { out = await api(`made/${m.id}`); d.close(); } }, m.thumb && h('img', { src: m.thumb, alt: '', style: 'border-radius:8px;width:100%' }), h('span', m.title)))) : h('p', 'Nothing here yet. Make one first, then press Keep.'));
    d.addEventListener('close', () => done(out));
  });
}

// ---------- the strip of blanket along the top
export const ready = siteId === null ? Promise.resolve(null) : start();
let onsleep = []; export const beforeSleep = (fn) => onsleep.push(fn);

async function start() {
  const me = await api('me').catch((e) => { oops(e); return null; }); if (!me) return null;
  if (inBrowser) { // the server does these for us in the other editions
    if (me.clock.state === 'asleep') { location.replace('/goodnight/'); return new Promise(() => {}); }
    if (me.blocked.includes(siteId)) { location.replace('/away/'); return new Promise(() => {}); }
    const via = /^\/sites\/([^/]+)\//.exec(document.referrer.startsWith(location.origin) ? new URL(document.referrer).pathname : '')?.[1];
    if (siteId !== 'home' && via !== siteId) await api('visit', { site: siteId, via }).catch(() => {});
  }
  const site = siteId === 'home' ? null : await fetch('site.json').then((r) => r.json()).catch(() => null);
  const host = h('div', { style: 'position:fixed;inset:0 0 auto;z-index:50' }), root = host.attachShadow({ mode: 'open' });
  const lights = h('div', { class: 'lights', role: 'img' }), run = h('div', { class: 'run' });
  root.append(h('link', { rel: 'stylesheet', href: '/shared/fabrics.css' }), h('style', null, BAR), h('nav', { class: `fabric-${me.me.fabric}`, 'aria-label': 'Fort' },
    site ? h('a', { class: 'tag', href: `/home/#${site.wing}`, 'aria-label': 'Back', svg: icon.back }) : null, h('a', { class: `tag ${site ? 'name' : ''}`, href: '/home/' }, h('span', { svg: icon.home }), h('b', { class: 'word' }, site?.name ?? `${me.me.name}'s fort`)), run, lights,
    h('button', { class: 'tag note', type: 'button', hidden: true, 'aria-label': 'Music', svg: icon.note }),
    site && h('button', { class: 'tag', title: 'Put in my backpack', 'aria-label': 'Put in my backpack', svg: icon.pin, onclick: () => api('pins', { url: location.pathname + location.hash, title: document.title }).then(() => toast('In your backpack.'), oops) }),
    h('a', { class: 'tag', href: '/search/', 'aria-label': 'Flashlight search', title: 'Flashlight search', svg: icon.torch }), h('a', { class: 'tag', href: '/backpack/', 'aria-label': 'My backpack', title: 'My backpack', svg: icon.pack })));
  document.body.append(host); if (site) document.title = site.name;
  const song = site ? (site.song === undefined ? site.wing : site.song) : 'fort'; hear.then((m) => {
    const b = $('.note', root), show = () => { b.setAttribute('aria-pressed', String(m.level.music > 0)); b.title = m.level.music > 0 ? 'Turn the music off' : 'Turn the music on'; };
    if (song) { b.hidden = false; b.onclick = () => { m.setLevel('music', m.level.music > 0 ? 0 : .5); show(); }; show(); m.music(song); } if (site?.air) m.ambience(site.air);
  });

  if (me.bunny && site) { const b = h('span', { class: 'pal', title: me.bunny.name, svg: drawBunny(me.bunny) }); run.append(b); let x = 0; const hop = () => { const w = run.clientWidth - 44; if (w < 10) return; const to = rnd(0, w); b.style.setProperty('--f', to < x ? -1 : 1); x = to; b.style.transform = `translateX(${x}px) scaleX(var(--f))`; }; hop(); if (!calm) setInterval(hop, 7000); b.onclick = () => { sound.pop(); b.classList.remove('jump'); void b.offsetWidth; b.classList.add('jump'); }; }

  const shade = h('div', { style: 'position:fixed;inset:0;z-index:45;pointer-events:none;background:#1a1240;opacity:0;transition:opacity 6s' }); document.body.append(shade);
  let warned = false, leaving = false;
  const show = (c) => {
    const lit = c.state === 'asleep' ? 0 : Math.max(1, Math.min(10, Math.ceil(c.left / c.total * 10)));
    const left = c.left >= 1440 ? 'Open all day' : `About ${Math.ceil(c.left)} minutes left`; lights.setAttribute('aria-label', left); lights.title = left;
    lights.replaceChildren(...Array.from({ length: 10 }, (_, i) => h('i', { class: i < lit ? 'on' : '' })));
    shade.style.opacity = c.state === 'dusk' ? .28 * (1 - c.left / 6) : 0;
    if (c.state === 'dusk' && !warned) { warned = true; toast(`Lights out in ${Math.ceil(c.left)} minutes. Time to finish up.`, 9000); beep(392, .5, { vol: .07 }); beep(294, .8, { at: .4, vol: .07 }); }
    if (c.state === 'open') warned = false;
    if (c.state === 'asleep' && !leaving) { leaving = true; shade.style.opacity = .7; Promise.allSettled(onsleep.map((f) => f())).then(() => setTimeout(() => { location.href = '/goodnight/'; }, calm ? 500 : 5000)); }
  };
  show(me.clock);
  const beat = () => { if (!document.hidden) api('beat', { site: siteId }).then((r) => show(r.clock), () => {}); };
  beat(); setInterval(beat, 20_000); live('clock', beat); document.addEventListener('visibilitychange', beat);
  if (siteId !== 'string-phone') live('note', (n) => { if (n.from && n.from.id !== me.me.id && !me.blocked.includes('string-phone')) { toast(`${n.from.name} sent a note on the string phone.`); sound.pop(); } });
  if (site?.bunny) hide();
  return me;
}

// Every site has a dust bunny hiding in it. It peeks out after a while.
async function hide() {
  const { bunny } = await api(`bunnies/hiding/${siteId}`).catch(() => ({})); if (!bunny) return;
  const peek = () => {
    const left = Math.random() < .5, b = h('button', { type: 'button', 'aria-label': 'A dust bunny! Catch it', style: `position:fixed;z-index:40;${left ? 'left' : 'right'}:-26px;top:${rnd(25, 70)}%;width:84px;height:84px;border:0;background:none;padding:0;cursor:pointer;rotate:${left ? 35 : -35}deg;transform:translateX(${left ? -90 : 90}px);transition:transform .8s cubic-bezier(.3,1.6,.6,1)`, svg: drawBunny(bunny) });
    document.body.append(b); requestAnimationFrame(() => requestAnimationFrame(() => { b.style.transform = 'none'; }));
    const away = setTimeout(() => { b.style.transform = `translateX(${left ? -90 : 90}px)`; setTimeout(() => { b.remove(); setTimeout(peek, rnd(25e3, 60e3)); }, 900); }, 14e3);
    b.onclick = async () => { clearTimeout(away); b.remove(); try { await api(`bunnies/${siteId}/catch`, {}); sound.win(); modal(`You found ${bunny.name}!`, h('div', { svg: drawBunny(bunny), style: 'width:160px;margin:0 auto' }), h('p', bunny.about), h('a', { class: 'btn', href: '/bunnies/' }, 'See my dust bunnies')); } catch (e) { oops(e); } };
  };
  setTimeout(peek, rnd(20e3, 45e3));
}
const BAR = `*{box-sizing:border-box}nav::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,#1a0b4640 0,#ffffff30 60px,#1a0b4626 130px,#ffffff22 190px,#1a0b4640 260px),linear-gradient(#ffffff30,transparent 45%,#1a0b4650);pointer-events:none}nav>*{position:relative}nav{box-shadow:0 6px 18px #0a083055;height:58px;display:flex;align-items:center;gap:7px;padding:0 max(10px,env(safe-area-inset-right)) 5px max(10px,env(safe-area-inset-left));font-family:Andika,system-ui,sans-serif;position:relative;border-bottom:5px solid var(--dye-deep)}
.tag{height:42px;min-width:42px;padding:0 9px;border:0;border-radius:12px;background:#fff;color:#1d2350;display:flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;cursor:pointer;flex:none}.tag svg{width:24px;height:24px;display:block}.tag:focus-visible{outline:4px solid #1d2350;outline-offset:2px}.tag{transition:transform .35s cubic-bezier(.3,2.4,.5,1);box-shadow:0 3px 0 #1a0b4640}.tag:hover{transform:translateY(-3px) rotate(-3deg)}.tag:active{transform:scale(.88)}
.word{font:400 1.0625rem/1 'Bagel Fat One',Andika,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:34vw}
.note svg{transition:transform .3s}.note[aria-pressed=true] svg{animation:nod 1s ease-in-out infinite}.note[aria-pressed=false]{opacity:.62}.note[aria-pressed=false]::after{content:'';position:absolute;width:30px;height:4px;border-radius:2px;background:#dc3f38;rotate:-45deg;box-shadow:0 0 0 2px #fff}.note[hidden]{display:none}@keyframes nod{50%{transform:rotate(-10deg) translateY(-2px)}}
.run{flex:1;height:42px;min-width:0;position:relative;overflow:visible}.pal{position:absolute;left:0;bottom:-6px;width:44px;height:44px;cursor:pointer;transition:transform 2.4s ease-in-out}.pal svg{width:100%;display:block;filter:drop-shadow(0 0 1px #1d2350)}.jump svg{animation:j .5s}@keyframes j{40%{transform:translateY(-16px)}}
.lights{height:42px;padding:0 10px;border-radius:12px;background:#1d2350;display:flex;gap:5px;align-items:center;flex:none}.lights i{width:8px;height:12px;border-radius:50% 50% 45% 45%;background:#4a5290}.lights i.on{background:#ffe27a;box-shadow:0 0 8px 1px #ffc23a;animation:tw 2.6s infinite}.lights i:nth-child(3n).on{background:#ff9ec4;box-shadow:0 0 8px 1px #ff6aa6;animation-delay:-.9s}.lights i:nth-child(3n+1).on{background:#9ff0ff;box-shadow:0 0 8px 1px #4cc9f0;animation-delay:-1.7s}@keyframes tw{50%{opacity:.6}}
@media(max-width:560px){.lights{gap:3px;padding:0 7px}.lights i{width:5px;height:10px}nav{gap:5px}.name{display:none}.run{min-width:0}.word{max-width:29vw}}@media(max-width:400px){.lights i:nth-child(even){display:none}}@media(prefers-reduced-motion:reduce){.pal{transition:none}}`;

// The website works without internet after the first visit. See scripts/build-web.mjs for sw.js.
if (inBrowser && 'serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('/sw.js').then((r) => {
  if (!/^\/(home\/)?$/.test(location.pathname)) return; // only change to a new version where nothing can be lost
  const swap = () => { if (r.waiting && navigator.serviceWorker.controller) { navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true }); r.waiting.postMessage('go'); } };
  swap(); setTimeout(() => r.update().catch(() => {}), 4000);
}).catch(() => {});
