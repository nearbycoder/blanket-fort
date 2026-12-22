// The fort without a server. It answers the same questions as server/api.mjs, but everything
// is kept in this browser (IndexedDB) and never leaves the device.
import { status, dayKey, cleanRules } from './clock.js';
import { RULES, legal } from './table-rules.js';

export const FABRICS = ['tomato', 'marigold', 'sky', 'pine', 'grape', 'bubble'];
export const FACES = ['fox', 'owl', 'bear', 'frog', 'cat', 'whale', 'robot', 'moon'];
const OPEN_ALL_DAY = { school: { from: '00:00', to: '23:59', limit: null }, weekend: { from: '00:00', to: '23:59', limit: null } };

class Oops extends Error { constructor(status, msg, more) { super(msg); this.status = status; Object.assign(this, more); } }
const need = (ok, code, msg) => { if (!ok) throw new Oops(code, msg); };
const text = (v, max, what = 'That') => { need(typeof v === 'string', 400, `${what} is missing.`); const s = v.replace(/[\u0000-\u0008\u000b-\u001f\u202a-\u202e\u2066-\u2069]/g, '').trim(); need(s.length <= max, 400, `${what} is too long. Try something shorter.`); return s; };
const picture = (v, max = 600_000) => { if (v == null || v === '') return null; need(typeof v === 'string' && v.length < max && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v), 400, 'That picture is too big to keep.'); return v; };

// ---------- the cupboard: one IndexedDB, one store per kind of thing
const STORES = { settings: 'key', kids: '+id', usage: ['kid', 'day', 'site'], visits: ['kid', 'site'], saves: ['kid', 'site', 'key'], made: '+id', stuff: 'id', pins: '+id', scores: ['kid', 'game'], bunnies: ['kid', 'bunny'], notes: '+id', quilt: ['x', 'y'], tables: 'id' };
let opening;
function cupboard() {
  return opening ??= new Promise((ok, no) => {
    const r = indexedDB.open('blanket-fort', 1);
    r.onupgradeneeded = () => { for (const [n, k] of Object.entries(STORES)) r.result.createObjectStore(n, typeof k === 'string' && k[0] === '+' ? { keyPath: k.slice(1), autoIncrement: true } : { keyPath: k }); };
    r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); opening = null; }; ok(r.result); };
    r.onerror = () => { opening = null; no(new Oops(500, 'This browser will not let the fort keep things. If you are in a private window, try a normal one.')); };
    r.onblocked = () => no(new Oops(500, 'Close the other fort tabs and try again.'));
  });
}
// Runs one request and waits until it is really on disk.
async function ask(store, mode, fn) {
  const db = await cupboard();
  return new Promise((ok, no) => {
    const t = db.transaction(store, mode), r = fn(t.objectStore(store));
    const bad = () => no(t.error?.name === 'QuotaExceededError' ? new Oops(413, 'This device is full. Throw something out of your backpack first.') : new Oops(500, 'The fort could not keep that. Try again.'));
    t.oncomplete = () => ok(r?.result); t.onerror = bad; t.onabort = bad;
  });
}
const get = (s, k) => ask(s, 'readonly', (o) => o.get(k));
const all = (s, range) => ask(s, 'readonly', (o) => o.getAll(range));
const put = (s, v) => ask(s, 'readwrite', (o) => o.put(v));
const del = (s, k) => ask(s, 'readwrite', (o) => o.delete(k));
const putAll = (s, rows) => ask(s, 'readwrite', (o) => { for (const r of rows) o.put(r); });
const ofKid = (id) => IDBKeyRange.bound([id], [id, []]); // every row whose key starts with this child
const setting = async (key, d = null) => (await get('settings', key))?.value ?? d;
const set = (key, value) => put('settings', { key, value });

// ---------- things that never change
const file = (url) => file[url] ??= fetch(url).then((r) => r.json()).catch((e) => { delete file[url]; throw e; });
const sites = () => file('/shared/sites.json');
const site = async (id) => (await sites()).find((s) => s.id === id);

// ---------- people and time
const wall = () => Date.now() - new Date().getTimezoneOffset() * 60_000;
const face = (k) => k && { id: k.id, name: k.name, fabric: k.fabric, face: k.face };
const kids = () => all('kids'), kid = (id) => get('kids', id);
const WHO = 'fort.kid', GROWN = 'fort.grownup';
const me = async () => { const id = +localStorage.getItem(WHO); return id ? await kid(id) : null; };
const allowed = (k, s) => !k.blocked.includes(s);
async function clock(k) {
  const day = dayKey(wall()), used = (await all('usage', IDBKeyRange.bound([k.id, day], [k.id, day, []]))).reduce((n, u) => n + u.seconds, 0);
  return status(k.rules, used, wall(), { ...k.extra, ...(await setting('paused', false) ? { paused: true } : {}) });
}
async function grownupIn() {
  if (!await setting('pin')) return true; // nobody has chosen a PIN yet
  const at = +sessionStorage.getItem(GROWN); if (!at || Date.now() - at > 30 * 60_000) return false;
  sessionStorage.setItem(GROWN, Date.now()); return true;
}
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
async function hashPin(pin, salt = hex(crypto.getRandomValues(new Uint8Array(16)))) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  return `${salt}:${hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 200_000 }, key, 256))}`;
}
const checkPin = async (pin, stored) => !!stored && await hashPin(String(pin), stored.split(':')[0]) === stored;
// Wrong tries make you wait, longer and longer.
const wait = async (key) => { const t = await setting(`tries.${key}`); return t?.until > Date.now() ? Math.ceil((t.until - Date.now()) / 1000) : 0; };
const wrong = async (key, free) => { const t = await setting(`tries.${key}`, { n: 0, until: 0 }); t.n++; if (t.n >= free) t.until = Date.now() + Math.min(900, 30 * 2 ** (t.n - free)) * 1000; await set(`tries.${key}`, t); };
const right = (key) => del('settings', `tries.${key}`);
async function person(b, old = {}) {
  const name = text(b.name, 20, 'The name'); need(name, 400, 'Everyone needs a name.');
  let knock = old.knock ?? null;
  if (b.knock === '' || b.knock === null) knock = null;
  else if (typeof b.knock === 'string') { need(/^[1-9]{4}$/.test(b.knock), 400, 'A secret knock is 4 pictures long.'); knock = await hashPin(b.knock); }
  return { name, fabric: FABRICS.includes(b.fabric) ? b.fabric : 'sky', face: FACES.includes(b.face) ? b.face : 'fox', knock };
}
const newKid = async (b, rules) => put('kids', { ...await person(b), rules, blocked: [], extra: {}, bunny: null });
const names = async () => new Map((await kids()).map((k) => [k.id, k]));

// ---------- telling the other tabs
const wire = 'BroadcastChannel' in window ? new BroadcastChannel('blanket-fort') : null, ears = [];
const hear = async ({ event, data, to }) => { if (to && !to.includes(+localStorage.getItem(WHO))) return; for (const e of ears) if (e.event === event) e.fn(data); };
wire?.addEventListener('message', (e) => hear(e.data));
const tell = (event, data, to = null) => { const m = { event, data, to }; wire?.postMessage(m); setTimeout(() => hear(m)); };
export const on = (event, fn) => ears.push({ event, fn });

// ---------- the routes
const kidOnly = (fn, mode) => async (c) => {
  c.kid = await me(); need(c.kid, 401, 'Come in through the front door first.');
  if (mode !== 'asleep-ok' && (await clock(c.kid)).state === 'asleep') throw new Oops(423, 'The fort is asleep.', { asleep: true });
  return fn(c);
};
const grownup = (fn) => async (c) => { need(await grownupIn(), 401, 'Please enter the grown-up PIN.'); return fn(c); };
const using = (k, s) => need(allowed(k, s), 403, 'A grown-up has put this one away for now.');
const newest = (a, b) => b.updated - a.updated;
const table = async (t) => { const n = await names(); return { id: t.id, game: t.game, state: t.state, seats: t.seats.map((s) => face(n.get(s)) ?? null) }; };

const routes = {
  'GET door': async () => ({ ready: true, open: true, pin: !!await setting('pin'), me: face(await me()) ?? null, fabrics: FABRICS, faces: FACES, kids: (await kids()).map((k) => ({ ...face(k), knock: !!k.knock })) }),
  // Children can make their own room here. Once a grown-up sets a PIN, only grown-ups can.
  async 'POST join'({ body }) {
    need(!await setting('pin'), 403, 'Ask a grown-up to add you.'); need((await kids()).length < 24, 413, 'The fort is full.');
    const id = await newKid(body, OPEN_ALL_DAY); localStorage.setItem(WHO, id);
    navigator.storage?.persist?.().catch(() => {}); // ask the browser never to tidy the fort away
    return { me: face(await kid(id)) };
  },
  async 'POST setup'({ body }) { need(!await setting('pin'), 409, 'There is already a PIN.'); need(/^\d{4,8}$/.test(body.pin ?? ''), 400, 'Pick a PIN with 4 to 8 numbers.'); await set('pin', await hashPin(body.pin)); sessionStorage.setItem(GROWN, Date.now()); return { ok: true }; },
  async 'POST enter'({ body }) {
    const k = await kid(+body.id); need(k, 404, 'We could not find you. Ask a grown-up to add you.');
    if (k.knock) { const key = `knock${k.id}`, w = await wait(key); need(!w, 429, `Too many tries. Wait ${w} seconds, then knock again.`); if (!await checkPin(body.knock ?? '', k.knock)) { await wrong(key, 6); throw new Oops(403, 'That was not the secret knock. Try again.'); } await right(key); }
    localStorage.setItem(WHO, k.id); navigator.storage?.persist?.().catch(() => {}); return { me: face(k) };
  },
  async 'POST leave'() { localStorage.removeItem(WHO); return { ok: true }; },

  'GET me': kidOnly(async ({ kid: k }) => {
    const s = k.bunny && await site(k.bunny), b = s && await get('bunnies', [k.id, k.bunny]);
    return { me: face(k), clock: await clock(k), blocked: k.blocked, contentPort: null, bunny: b ? { id: s.id, ...s.bunny, name: b.name || s.bunny.name } : null, unread: (await all('notes')).filter((n) => n.dest === k.id && !n.read).length };
  }, 'asleep-ok'),
  'POST beat': kidOnly(async ({ kid: k, body }) => {
    const now = Date.now(), last = await setting(`beat.${k.id}`, 0), gap = now - last;
    if (!last || gap >= 5000) {
      await set(`beat.${k.id}`, now);
      if (last && gap <= 90_000 && (await clock(k)).state !== 'asleep') { const key = [k.id, dayKey(wall()), (await site(body.site))?.id ?? 'home'], u = await get('usage', key); await put('usage', { kid: key[0], day: key[1], site: key[2], seconds: (u?.seconds ?? 0) + Math.min(45, gap / 1000) }); }
    }
    return { clock: await clock(k) };
  }, 'asleep-ok'),
  'POST visit': kidOnly(async ({ kid: k, body }) => {
    const s = await site(body.site); need(s, 404, 'No such site.'); const v = await get('visits', [k.id, s.id]);
    await put('visits', v ? { ...v, times: v.times + 1 } : { kid: k.id, site: s.id, via: (await site(body.via))?.id ?? null, first: wall(), times: 1 }); return { ok: true };
  }),
  'GET sites': kidOnly(async ({ kid: k }) => {
    const seen = new Map((await all('visits', ofKid(k.id))).map((v) => [v.site, v])), list = await sites();
    let n = 0; for (const c of dayKey(wall())) n = (n * 31 + c.charCodeAt(0)) >>> 0;
    const pool = [...list], tunnel = [];
    while (pool.length && tunnel.length < 3) { n = (Math.imul(n ^ (n >>> 15), 2246822519) + 40503) >>> 0; const [s] = pool.splice(n % pool.length, 1); if (allowed(k, s.id)) tunnel.push(s.id); }
    return { sites: list.filter((s) => allowed(k, s.id)).map(({ bunny, ...s }) => ({ ...s, visited: seen.get(s.id) ?? null })), tunnel };
  }),
  'GET search': kidOnly(async ({ kid: k, query }) => {
    const w = (query.get('q') ?? '').trim().slice(0, 60).toLowerCase(), out = []; if (!w) return { results: [] };
    const words = w.split(/\s+/), rank = (title, ...rest) => { const t = title.toLowerCase(), a = [t, ...rest].join(' ').toLowerCase(); return t === w ? 0 : t.startsWith(w) ? 1 : words.every((x) => t.includes(x)) ? 2 : words.every((x) => a.includes(x)) ? 4 : 9; }, add = (r, x) => { if (r < 9) out.push({ r, ...x }); }, ok = (s) => allowed(k, s);
    for (const s of await sites()) if (ok(s.id)) add(rank(s.name, s.blurb, ...(s.words ?? [])), { type: 'site', title: s.name, about: s.blurb, url: `/sites/${s.id}/`, site: s.id });
    if (ok('rabbit-hole')) for (const a of await file('/data/articles.json')) add(rank(a.title, a.body), { type: 'article', title: a.title, about: a.body.replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, '$2').slice(0, 110) + '…', url: `/sites/rabbit-hole/#${a.id}` });
    if (ok('story-nook')) for (const b of await file('/data/books/index.json')) add(rank(b.title, b.author), { type: 'book', title: b.title, about: `A book by ${b.author}`, url: `/sites/story-nook/#book/${b.id}` });
    if (ok('my-page')) { const n = await names(); for (const p of await all('made')) if (p.kind === 'page' && p.shared) add(rank(p.title, n.get(p.kid)?.name ?? ''), { type: 'page', title: p.title, about: `A page by ${n.get(p.kid)?.name}`, url: `/sites/my-page/#view/${p.id}` }); }
    out.sort((a, b) => a.r - b.r || a.title.length - b.title.length); return { results: out.slice(0, 30).map(({ r, ...x }) => x) };
  }),

  'GET save/:site/:key': kidOnly(async ({ kid: k, p }) => ({ value: (await get('saves', [k.id, p.site, p.key]))?.value ?? null }), 'asleep-ok'),
  'PUT save/:site/:key': kidOnly(async ({ kid: k, p, body }) => { need(JSON.stringify(body.value ?? null).length < 200_000, 413, 'That is too big to keep.'); await put('saves', { kid: k.id, site: p.site, key: p.key, value: body.value ?? null }); return { ok: true }; }, 'asleep-ok'),

  'GET made': kidOnly(async ({ kid: k, query }) => { const kind = query.get('kind'), every = query.get('from') === 'everyone', n = await names(); return { made: (await all('made')).filter((m) => (every ? m.shared : m.kid === k.id) && (!kind || m.kind === kind)).sort(newest).slice(0, 200).map((m) => ({ ...m, name: n.get(m.kid)?.name })) }; }),
  'GET made/:id': kidOnly(async ({ kid: k, p }) => { const m = await get('made', +p.id); need(m && (m.kid === k.id || m.shared), 404, 'That is not here any more.'); return { ...m, name: (await kid(m.kid))?.name, data: (await get('stuff', m.id))?.data ?? null, mine: m.kid === k.id }; }),
  'POST made': kidOnly(async ({ kid: k, body }) => { need(/^[a-z]{3,12}$/.test(body.kind ?? ''), 400, 'What kind of thing is this?'); const id = await put('made', { kid: k.id, kind: body.kind, title: text(body.title, 60, 'The name') || 'Untitled', thumb: picture(body.thumb), shared: body.shared ? 1 : 0, updated: wall() }); try { await put('stuff', { id, data: body.data ?? null }); } catch (e) { await del('made', id); throw e; } return { id }; }, 'asleep-ok'),
  'PUT made/:id': kidOnly(async ({ kid: k, p, body }) => { const m = await get('made', +p.id); need(m?.kid === k.id, 404, 'That is not here any more.'); if (body.data !== undefined) await put('stuff', { id: m.id, data: body.data }); await put('made', { ...m, title: body.title === undefined ? m.title : text(body.title, 60, 'The name') || 'Untitled', thumb: body.thumb === undefined ? m.thumb : picture(body.thumb), shared: body.shared === undefined ? m.shared : body.shared ? 1 : 0, updated: wall() }); return { id: m.id }; }, 'asleep-ok'),
  'DELETE made/:id': kidOnly(async ({ kid: k, p }) => { const m = await get('made', +p.id); if (m?.kid === k.id) { await del('made', m.id); await del('stuff', m.id); } return { ok: true }; }),

  'GET pins': kidOnly(async ({ kid: k }) => ({ pins: (await all('pins')).filter((p) => p.kid === k.id).reverse() })),
  'POST pins': kidOnly(async ({ kid: k, body }) => { need(/^\/sites\/[a-z0-9-]+\/(#[^\s"<>]{0,300})?$/.test(body.url ?? ''), 400, 'Only places in the fort can go in the backpack.'); const mine = (await all('pins')).filter((p) => p.kid === k.id); need(mine.length < 60, 413, 'Your backpack is full. Take something out first.'); if (!mine.some((p) => p.url === body.url)) await put('pins', { kid: k.id, url: body.url, title: text(body.title, 90, 'The name') }); return { ok: true }; }),
  'DELETE pins/:id': kidOnly(async ({ kid: k, p }) => { if ((await get('pins', +p.id))?.kid === k.id) await del('pins', +p.id); return { ok: true }; }),

  'GET scores': kidOnly(async () => { const n = await names(); return { scores: (await all('scores')).filter((s) => n.has(s.kid)).map((s) => ({ ...s, ...face(n.get(s.kid)), id: undefined })).sort((a, b) => (a.game < b.game ? -1 : a.game > b.game ? 1 : b.score - a.score)) }; }),
  'POST scores': kidOnly(async ({ kid: k, body }) => {
    need(/^[a-z0-9-]{2,30}$/.test(body.game ?? '') && Number.isFinite(body.score) && Math.abs(body.score) < 1e9, 400, 'That score looks wrong.');
    const old = await get('scores', [k.id, body.game]), best = !old || body.score > old.score; if (best) await put('scores', { kid: k.id, game: body.game, score: body.score, at: wall() });
    const n = await names(); return { best, top: (await all('scores')).filter((s) => s.game === body.game && n.has(s.kid)).sort((a, b) => b.score - a.score).slice(0, 5).map((s) => ({ score: s.score, kid: s.kid, name: n.get(s.kid).name })) };
  }),

  'GET bunnies': kidOnly(async ({ kid: k }) => { const got = new Map((await all('bunnies', ofKid(k.id))).map((b) => [b.bunny, b])); return { with: k.bunny, bunnies: (await sites()).filter((s) => s.bunny && allowed(k, s.id)).map((s) => { const b = got.get(s.id); return b ? { id: s.id, found: true, ...s.bunny, name: b.name || s.bunny.name, crumbs: b.crumbs, site: s.name } : { id: s.id, found: false, hint: s.wing }; }) }; }),
  'GET bunnies/hiding/:site': kidOnly(async ({ kid: k, p }) => { const s = await site(p.site); return { bunny: s?.bunny && !await get('bunnies', [k.id, s.id]) ? { id: s.id, ...s.bunny } : null }; }),
  'POST bunnies/:id/catch': kidOnly(async ({ kid: k, p }) => { const s = await site(p.id); need(s?.bunny && await get('visits', [k.id, p.id]), 404, 'No bunny here.'); if (!await get('bunnies', [k.id, p.id])) await put('bunnies', { kid: k.id, bunny: p.id, name: null, crumbs: 0, at: wall() }); if (!k.bunny) await put('kids', { ...k, bunny: p.id }); return { ok: true }; }),
  'PUT bunnies/:id': kidOnly(async ({ kid: k, p, body }) => { const b = await get('bunnies', [k.id, p.id]); need(b, 404, 'You have not found that bunny yet.'); if (body.name !== undefined) b.name = text(body.name, 20, 'The name'); if (body.crumb) b.crumbs++; await put('bunnies', b); if (body.with !== undefined) await put('kids', { ...k, bunny: body.with ? p.id : null }); return { ok: true }; }),

  'GET notes': kidOnly(async ({ kid: k, query }) => {
    using(k, 'string-phone'); const w = query.get('with'), n = await names(), list = await all('notes'), show = (x) => ({ ...x, ...face(n.get(x.kid)), id: x.id });
    if (w === null || w === 'all') return { notes: list.filter((x) => x.dest === null).slice(-80).map(show) };
    const o = +w; await putAll('notes', list.filter((x) => x.dest === k.id && x.kid === o && !x.read).map((x) => ({ ...x, read: 1 })));
    return { notes: list.filter((x) => (x.kid === k.id && x.dest === o) || (x.kid === o && x.dest === k.id)).slice(-80).map(show) };
  }),
  'GET friends': kidOnly(async ({ kid: k }) => { const notes = await all('notes'), out = []; for (const f of await kids()) if (f.id !== k.id) out.push({ ...face(f), here: Date.now() - await setting(`beat.${f.id}`, 0) < 60_000, unread: notes.filter((n) => n.kid === f.id && n.dest === k.id && !n.read).length }); return { friends: out }; }),
  'POST notes': kidOnly(async ({ kid: k, body }) => {
    using(k, 'string-phone'); const t = text(body.text ?? '', 400, 'Your note'), doodle = picture(body.doodle, 300_000); need(t || doodle, 400, 'Write or draw something first.');
    const dest = body.to == null || body.to === 'all' ? null : +body.to; if (dest !== null) { const f = await kid(dest); need(f && f.id !== k.id, 404, 'We could not find that friend.'); need(allowed(f, 'string-phone'), 403, `${f.name} does not have a string phone right now.`); }
    const id = await put('notes', { kid: k.id, dest, text: t, doodle, at: wall(), read: 0 }); tell('note', { id, from: face(k), to: dest }, dest === null ? null : [dest, k.id]); return { ok: true };
  }),
  'DELETE notes/:id': kidOnly(async ({ kid: k, p }) => { if ((await get('notes', +p.id))?.kid === k.id) await del('notes', +p.id); tell('note', { gone: +p.id }); return { ok: true }; }),

  'GET quilt': kidOnly(async () => ({ w: 48, h: 32, patches: (await all('quilt')).map((q) => [q.x, q.y, q.c]) })),
  'POST quilt': kidOnly(async ({ kid: k, body }) => {
    using(k, 'big-quilt'); need(Array.isArray(body.patches) && body.patches.length <= 200, 400, 'Too many patches at once.');
    const done = body.patches.map((q) => q.map(Number)).filter(([x, y, c]) => [x, y, c].every(Number.isInteger) && x >= 0 && y >= 0 && x < 48 && y < 32 && c >= -1 && c < 24);
    await ask('quilt', 'readwrite', (o) => { for (const [x, y, c] of done) if (c < 0) o.delete([x, y]); else o.put({ x, y, c, kid: k.id }); }); tell('quilt', { by: k.id, patches: done }); return { ok: true };
  }),

  'GET tables': kidOnly(async () => { const n = await names(); return { tables: (await all('tables')).filter((t) => Date.now() - t.at < 3 * 3600_000).map((t) => ({ id: t.id, game: t.game, seats: t.seats.map((s) => face(n.get(s)) ?? null) })) }; }),
  'POST tables': kidOnly(async ({ kid: k, body }) => { using(k, 'table-top'); need(Object.hasOwn(RULES, body.game ?? ''), 400, 'We do not have that game.'); for (const t of await all('tables')) if (Date.now() - t.at > 3 * 3600_000 || (t.seats[0] === k.id && t.seats[1] === null)) await del('tables', t.id); const t = { id: hex(crypto.getRandomValues(new Uint8Array(4))), game: body.game, seats: [k.id, null], state: RULES[body.game].start(), at: Date.now() }; await put('tables', t); tell('table', { id: t.id }); return table(t); }),
  'GET tables/:id': kidOnly(async ({ p }) => { const t = await get('tables', p.id); need(t, 404, 'That game was packed away.'); return table(t); }),
  'POST tables/:id/:act': kidOnly(async ({ kid: k, p, body }) => {
    const t = await get('tables', p.id); need(t, 404, 'That game was packed away.'); const at = t.seats.includes(k.id);
    if (p.act === 'sit') { if (!at) { need(t.seats[1] === null, 409, 'Someone is already sitting there.'); t.seats[1] = k.id; } }
    else if (p.act === 'move') { need(t.seats[1] !== null, 409, 'Wait for someone to sit down.'); need(t.seats[t.state.turn] === k.id, 409, 'It is not your turn yet.'); need(legal(t.game, t.state, body.move), 400, 'You cannot move there.'); t.state = RULES[t.game].play(t.state, body.move); }
    else if (p.act === 'again') { need(at, 403, 'You are not at this table.'); t.state = RULES[t.game].start(); t.seats.reverse(); }
    else if (p.act === 'leave') need(at, 403, 'You are not at this table.');
    else throw new Oops(404, 'Nothing here.');
    t.at = Date.now(); if (p.act === 'leave') await del('tables', t.id); else await put('tables', t); tell('table', { id: t.id }); return table(t);
  }),

  'GET shelf': kidOnly(async () => ({ media: [], games: [], library: [] })), // films, games and libraries need the app
  'GET crumb': kidOnly(async () => {
    const n = await names(), here = (x) => n.has(x.kid), by = (x) => n.get(x.kid).name, S = await sites();
    return { today: dayKey(wall()), made: (await all('made')).filter((m) => m.shared && here(m)).sort(newest).slice(0, 6).map((m) => ({ ...m, name: by(m) })), scores: (await all('scores')).filter(here).sort((a, b) => b.at - a.at).slice(0, 5).map((s) => ({ ...s, name: by(s) })), bunnies: (await all('bunnies')).filter(here).sort((a, b) => b.at - a.at).slice(0, 3).map((b) => ({ name: by(b), bunny: b.name || S.find((s) => s.id === b.bunny)?.bunny?.name })), patches: (await all('quilt')).length };
  }),

  // ---------- grown-ups
  async 'POST grownups/in'({ body }) { const w = await wait('pin'); need(!w, 429, `Too many tries. Wait ${w} seconds.`); if (!await checkPin(body.pin ?? '', await setting('pin'))) { await wrong('pin', 5); throw new Oops(403, 'That PIN did not match.'); } await right('pin'); sessionStorage.setItem(GROWN, Date.now()); return { ok: true }; },
  async 'POST grownups/out'() { sessionStorage.removeItem(GROWN); return { ok: true }; },
  'GET grownups/overview': grownup(async () => {
    const w = wall(), days = Array.from({ length: 7 }, (_, i) => dayKey(w - (6 - i) * 864e5)), S = await sites(), usage = await all('usage'), out = [];
    for (const k of await kids()) {
      const mine = usage.filter((u) => u.kid === k.id && u.day >= days[0]), top = {}; for (const u of mine) top[u.site] = (top[u.site] ?? 0) + u.seconds;
      out.push({ ...face(k), knock: !!k.knock, rules: k.rules, blocked: k.blocked, clock: await clock(k), here: Date.now() - await setting(`beat.${k.id}`, 0) < 60_000, days: days.map((d) => Math.round(mine.filter((u) => u.day === d).reduce((n, u) => n + u.seconds, 0) / 60)), top: Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([s, n]) => ({ name: S.find((x) => x.id === s)?.name ?? 'Wandering about', minutes: Math.round(n / 60) })) });
    }
    return { edition: 'browser', pin: !!await setting('pin'), wall: w, days, paused: await setting('paused', false), sites: S.map(({ id, name, wing, blurb }) => ({ id, name, wing, blurb })), fabrics: FABRICS, faces: FACES, kids: out, shelf: null };
  }),
  'POST grownups/kids': grownup(async ({ body }) => ({ id: await newKid(body, cleanRules(body.rules)) })),
  'PUT grownups/kids/:id': grownup(async ({ p, body }) => {
    const k = await kid(+p.id); need(k, 404, 'That child is not in the fort.'); const S = await sites(), next = { ...k, ...await person({ ...face(k), ...body }, k) };
    if (body.rules) next.rules = cleanRules(body.rules); if (Array.isArray(body.blocked)) next.blocked = body.blocked.filter((s) => S.some((x) => x.id === s));
    const x = { ...k.extra }; if (body.more) { const c = await clock({ ...k, extra: { ...x, paused: false } }); x.until = wall() + (c.left + Math.min(240, Math.max(1, +body.more))) * 60_000; x.paused = false; } if (typeof body.paused === 'boolean') { x.paused = body.paused; if (body.paused) x.until = 0; }
    await put('kids', { ...next, extra: x }); tell('clock', {}, [k.id]); return { ok: true };
  }),
  'DELETE grownups/kids/:id': grownup(async ({ p }) => {
    const id = +p.id; for (const s of ['usage', 'visits', 'saves', 'scores', 'bunnies']) await ask(s, 'readwrite', (o) => o.delete(ofKid(id)));
    for (const m of await all('made')) if (m.kid === id) { await del('made', m.id); await del('stuff', m.id); } for (const s of ['pins', 'notes']) for (const r of await all(s)) if (r.kid === id || r.dest === id) await del(s, r.id);
    await del('kids', id); return { ok: true };
  }),
  'PUT grownups/settings': grownup(async ({ body }) => { if (typeof body.paused === 'boolean') { await set('paused', body.paused); tell('clock', {}); } if (body.pin !== undefined) { need(/^\d{4,8}$/.test(body.pin), 400, 'Pick a PIN with 4 to 8 numbers.'); await set('pin', await hashPin(body.pin)); sessionStorage.setItem(GROWN, Date.now()); } return { ok: true }; }),
  'GET grownups/notes': grownup(async () => { const n = await names(); return { notes: (await all('notes')).reverse().slice(0, 200).map((x) => ({ ...x, name: n.get(x.kid)?.name, to: x.dest ? n.get(x.dest)?.name : null })) }; }),
  'DELETE grownups/notes/:id': grownup(async ({ p }) => { await del('notes', +p.id); tell('note', { gone: +p.id }); return { ok: true }; }),
  'DELETE grownups/quilt': grownup(async () => { await ask('quilt', 'readwrite', (o) => o.clear()); tell('quilt', { clear: true }); return { ok: true }; }),

  // A copy of everything, to keep safe or to carry to the app or another computer
  'GET grownups/backup': grownup(async () => { const tables = {}; for (const t of BACKUP) tables[t] = await all(t); const stuff = new Map((await all('stuff')).map((s) => [s.id, s.data])); for (const m of tables.made) m.data = stuff.get(m.id) ?? null; for (const k of tables.kids) delete k.knock; return { fort: 'blanket-fort', version: 1, at: new Date().toISOString(), tables }; }),
  'POST grownups/restore': grownup(async ({ body }) => {
    const T = readBackup(body), who = new Map(), things = new Map(), S = await sites();
    for (const k of T.kids) who.set(k.id, await put('kids', { name: String(k.name ?? '').slice(0, 20) || 'Someone', fabric: FABRICS.includes(k.fabric) ? k.fabric : 'sky', face: FACES.includes(k.face) ? k.face : 'fox', knock: null, rules: cleanRules(k.rules), blocked: (k.blocked ?? []).filter((s) => S.some((x) => x.id === s)), extra: {}, bunny: k.bunny ?? null }));
    const mine = (rows) => rows.filter((r) => who.has(r.kid)).map((r) => ({ ...r, kid: who.get(r.kid) }));
    for (const s of ['usage', 'visits', 'saves', 'scores', 'bunnies']) await putAll(s, mine(T[s]));
    for (const { id, data, ...m } of mine(T.made)) { const n = await put('made', { ...m, thumb: safePic(m.thumb) }); things.set(id, n); await put('stuff', { id: n, data }); }
    for (const { id, ...x } of mine(T.pins)) if (/^\/sites\//.test(x.url)) await put('pins', { ...x, url: movePin(x.url, things) });
    for (const { id, ...x } of mine(T.notes)) if (x.dest == null || who.has(x.dest)) await put('notes', { ...x, doodle: safePic(x.doodle), dest: x.dest == null ? null : who.get(x.dest) });
    if (!(await all('quilt')).length) await putAll('quilt', T.quilt); return { kids: who.size, made: things.size };
  }),
};
export const BACKUP = ['kids', 'usage', 'visits', 'saves', 'made', 'pins', 'scores', 'bunnies', 'notes', 'quilt'];
const safePic = (v) => (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v ?? '') ? v : null);
const movePin = (url, things) => url.replace(/#(view|open)\/(\d+)$/, (a, w, id) => (things.has(+id) ? `#${w}/${things.get(+id)}` : a));
function readBackup(b) { need(b?.fort === 'blanket-fort' && b.version === 1 && b.tables, 400, 'That file is not a Blanket Fort copy.'); return Object.fromEntries(BACKUP.map((t) => [t, Array.isArray(b.tables[t]) ? b.tables[t] : []])); }

const table_ = Object.entries(routes).map(([k, fn]) => { const [method, p] = k.split(' '), names = []; return { method, fn, names, re: new RegExp('^' + p.replace(/:(\w+)/g, (_, n) => (names.push(n), '([^/]+)')) + '$') }; });
/** Answers like the server would. Requests take turns, even between tabs, so nothing is lost. */
export async function handle(method, path, body) {
  const [p, q] = path.split('?');
  for (const r of table_) {
    const m = r.method === method && r.re.exec(p); if (!m) continue;
    const c = { body: body === undefined ? {} : JSON.parse(JSON.stringify(body)), query: new URLSearchParams(q), p: Object.fromEntries(r.names.map((n, i) => [n, decodeURIComponent(m[i + 1])])) };
    return method === 'GET' || !navigator.locks ? r.fn(c) : navigator.locks.request('blanket-fort', () => r.fn(c));
  }
  throw new Oops(404, 'Nothing here.');
}
