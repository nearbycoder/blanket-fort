import fs from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { hashPin, checkPin, token } from './db.mjs';
import { cleanRules, defaultRules, dayKey } from './clock.mjs';
import { FABRICS, FACES } from './fort.mjs';
import { RULES, legal } from '../web/shared/table-rules.js';

export class Oops extends Error { constructor(code, msg, more) { super(msg); this.code = code; this.more = more; } }
const need = (ok, code, msg) => { if (!ok) throw new Oops(code, msg); };
const text = (v, max, what = 'That') => { need(typeof v === 'string', 400, `${what} is missing.`); const s = v.replace(/[\u0000-\u0008\u000b-\u001f\u202a-\u202e\u2066-\u2069]/g, '').trim(); need(s.length <= max, 400, `${what} is too long. Try something shorter.`); return s; };
const int = (v) => { const n = Number(v); need(Number.isSafeInteger(n), 400, 'That number looks wrong.'); return n; };
const picture = (v, max = 600_000) => { if (v == null || v === '') return null; need(typeof v === 'string' && v.length < max && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v), 400, 'That picture is too big to keep.'); return v; };
const cookie = (name, v, age) => `${name}=${v}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}`;
const YEAR = 31536000;
const OPEN_ALL_DAY = { school: { from: '00:00', to: '23:59', limit: null }, weekend: { from: '00:00', to: '23:59', limit: null } };

/** Every route: 'METHOD /path/:param' -> (ctx) => reply. ctx = { fort, db, kid, req, res, body, p, query } */
export const routes = {
  // ---------- at the door (nobody is signed in yet)
  'GET /api/door': ({ fort, db, kid }) => ({
    ready: fort.open || !!db.setting('pin'), open: fort.open, pin: !!db.setting('pin'), me: fort.face(kid), fabrics: FABRICS, faces: FACES,
    kids: fort.kids().map((k) => ({ ...fort.face(k), knock: !!k.knock })),
  }),
  'POST /api/setup'({ fort, db, body, res }) {
    need(!db.setting('pin'), 409, 'This fort is already set up.');
    need(/^\d{4,8}$/.test(body.pin ?? ''), 400, 'Pick a PIN with 4 to 8 numbers.');
    db.set('pin', hashPin(body.pin));
    if (Number.isFinite(body.wall)) fort.setClock(body.wall);
    res.setHeader('Set-Cookie', cookie('fort_grownup', fort.grownupIn(), 1800));
    return { ok: true };
  },
  // In the desktop app children can make their own room. Once a grown-up sets a PIN, only grown-ups can.
  'POST /api/join'({ fort, db, body, res }) {
    need(fort.open && !db.setting('pin'), 403, 'Ask a grown-up to add you.'); need(fort.kids().length < 24, 413, 'The fort is full.');
    const r = db.run('INSERT INTO kids (name,fabric,face,knock,rules) VALUES (?,?,?,?,?)', ...person(body, {}), JSON.stringify(OPEN_ALL_DAY)), k = fort.kid(Number(r.lastInsertRowid));
    res.setHeader('Set-Cookie', cookie('fort', fort.enter(k.id), YEAR)); return { me: fort.face(k) };
  },
  'POST /api/enter'({ fort, body, res }) {
    const k = fort.kid(int(body.id)); need(k, 404, 'We could not find you. Ask a grown-up to add you.');
    if (k.knock) {
      const key = `knock${k.id}`, w = fort.wait(key); need(!w, 429, `Too many tries. Wait ${w} seconds, then knock again.`);
      if (!checkPin(String(body.knock ?? ''), k.knock)) { fort.wrong(key, 6); throw new Oops(403, 'That was not the secret knock. Try again.'); }
      fort.right(key);
    }
    res.setHeader('Set-Cookie', cookie('fort', fort.enter(k.id), YEAR));
    return { me: fort.face(k) };
  },
  'POST /api/leave'({ fort, cookies, res }) { fort.leave(cookies.fort); res.setHeader('Set-Cookie', cookie('fort', '', 0)); return { ok: true }; },

  // ---------- kids
  'GET /api/me': kidOnly(({ fort, db, kid }) => ({
    me: fort.face(kid), clock: fort.clock(kid), bunny: companion(fort, db, kid), blocked: kid.blocked, contentPort: fort.contentPort,
    unread: db.one('SELECT COUNT(*) n FROM notes WHERE dest=? AND read=0', kid.id).n,
  }), 'asleep-ok'),
  'POST /api/beat': kidOnly(({ fort, kid, body }) => { fort.beat(kid, fort.site(body.site)?.id); return { clock: fort.clock(kid) }; }, 'asleep-ok'),
  'GET /api/sites': kidOnly(({ fort, db, kid }) => {
    const seen = new Map(db.all('SELECT site, via, times, first FROM visits WHERE kid=? ORDER BY first', kid.id).map((v) => [v.site, v]));
    return { sites: fort.sites.filter((s) => fort.allowed(kid, s.id)).map(({ bunny, ...s }) => ({ ...s, visited: seen.get(s.id) ?? null })), tunnel: fort.tunnel(kid) };
  }),
  'GET /api/search': kidOnly(({ fort, db, kid, query }) => {
    const q = (query.get('q') ?? '').trim().slice(0, 60), w = q.toLowerCase(), out = [];
    if (!w) return { results: [] };
    const words = w.split(/\s+/);
    const rank = (title, ...rest) => { const t = title.toLowerCase(), all = [t, ...rest].join(' ').toLowerCase(); return t === w ? 0 : t.startsWith(w) ? 1 : words.every((x) => t.includes(x)) ? 2 : words.every((x) => all.includes(x)) ? 4 : 9; };
    const add = (r, x) => { if (r < 9) out.push({ r, ...x }); };
    const ok = (s) => fort.allowed(kid, s);
    for (const s of fort.sites) if (ok(s.id)) add(rank(s.name, s.blurb, ...(s.words ?? [])), { type: 'site', title: s.name, about: s.blurb, url: `/sites/${s.id}/`, site: s.id });
    if (ok('rabbit-hole')) for (const a of fort.articles) add(rank(a.title, a.body), { type: 'article', title: a.title, about: a.body.replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, '$2').slice(0, 110) + '…', url: `/sites/rabbit-hole/#${a.id}` });
    if (ok('story-nook')) for (const b of fort.books) add(rank(b.title, b.author), { type: 'book', title: b.title, about: `A book by ${b.author}`, url: `/sites/story-nook/#book/${b.id}` });
    if (ok('my-page')) for (const p of db.all("SELECT made.id, title, name FROM made JOIN kids ON kids.id=kid WHERE kind='page' AND shared=1")) add(rank(p.title, p.name), { type: 'page', title: p.title, about: `A page by ${p.name}`, url: `/sites/my-page/#view/${p.id}` });
    fort.shelves.scan();
    if (ok('home-movies')) for (const m of fort.shelves.media.values()) add(rank(m.title, m.album), { type: m.kind, title: m.title, about: m.album || 'From the family shelf', url: `/sites/home-movies/#${m.id}` });
    if (ok('game-box')) for (const g of fort.shelves.games.values()) add(rank(g.title, g.about), { type: 'game', title: g.title, about: g.about || 'From the family shelf', url: `/sites/game-box/#${g.id}` });
    out.sort((a, b) => a.r - b.r || a.title.length - b.title.length);
    const big = ok('big-shelf') ? fort.shelves.library().flatMap((z) => z.search(q, 10).map((h) => ({ type: 'library', title: h.title, about: z.title, url: `/sites/big-shelf/#${z.slug}/${encodeURIComponent(h.url)}` }))) : [];
    return { results: [...out.slice(0, 30), ...big].map(({ r, ...x }) => x) };
  }),

  // Little things a site wants to remember for one kid
  'GET /api/save/:site/:key': kidOnly(({ db, kid, p }) => { const r = db.one('SELECT value FROM saves WHERE kid=? AND site=? AND key=?', kid.id, p.site, p.key); return { value: r ? JSON.parse(r.value) : null }; }, 'asleep-ok'),
  'PUT /api/save/:site/:key': kidOnly(({ fort, db, kid, p, body }) => {
    need(fort.site(p.site) || p.site === 'home', 404, 'No such site.'); need(p.key.length < 60, 400, 'That name is too long.');
    const v = JSON.stringify(body.value ?? null); need(v.length < 200_000, 413, 'That is too big to keep.');
    need(db.one('SELECT COUNT(*) n FROM saves WHERE kid=?', kid.id).n < 2000, 413, 'Your fort pockets are full.');
    db.run('INSERT INTO saves VALUES (?,?,?,?) ON CONFLICT DO UPDATE SET value=excluded.value', kid.id, p.site, p.key, v); return { ok: true };
  }, 'asleep-ok'),

  // Things kids make
  'GET /api/made': kidOnly(({ db, kid, query }) => {
    const kind = query.get('kind'), all = query.get('from') === 'everyone';
    return { made: db.all(`SELECT made.id, kind, title, thumb, shared, updated, kid, name FROM made JOIN kids ON kids.id=kid WHERE ${all ? 'shared=1' : 'kid=?1'} ${kind ? 'AND kind=?2' : ''} ORDER BY updated DESC LIMIT 200`, ...(all ? (kind ? [null, kind] : []) : kind ? [kid.id, kind] : [kid.id])) };
  }),
  'GET /api/made/:id': kidOnly(({ db, kid, p }) => {
    const m = db.one('SELECT made.*, name FROM made JOIN kids ON kids.id=kid WHERE made.id=?', int(p.id)); need(m && (m.kid === kid.id || m.shared), 404, 'That is not here any more.');
    return { ...m, data: JSON.parse(m.data), mine: m.kid === kid.id };
  }),
  'POST /api/made': kidOnly(({ fort, db, kid, body }) => {
    need(/^[a-z]{3,12}$/.test(body.kind ?? ''), 400, 'What kind of thing is this?');
    need(db.one('SELECT COUNT(*) n FROM made WHERE kid=?', kid.id).n < 500, 413, 'Your backpack is full. Take something out first.');
    const r = db.run('INSERT INTO made (kid,kind,title,data,thumb,shared,updated) VALUES (?,?,?,?,?,?,?)', kid.id, body.kind, text(body.title, 60, 'The name') || 'Untitled', data(body.data), picture(body.thumb), body.shared ? 1 : 0, fort.wall());
    return { id: Number(r.lastInsertRowid) };
  }, 'asleep-ok'),
  'PUT /api/made/:id': kidOnly(({ fort, db, kid, p, body }) => {
    const m = db.one('SELECT * FROM made WHERE id=? AND kid=?', int(p.id), kid.id); need(m, 404, 'That is not here any more.');
    db.run('UPDATE made SET title=?, data=?, thumb=?, shared=?, updated=? WHERE id=?', body.title === undefined ? m.title : text(body.title, 60, 'The name') || 'Untitled', body.data === undefined ? m.data : data(body.data), body.thumb === undefined ? m.thumb : picture(body.thumb), body.shared === undefined ? m.shared : body.shared ? 1 : 0, fort.wall(), m.id);
    return { id: m.id };
  }, 'asleep-ok'),
  'DELETE /api/made/:id': kidOnly(({ db, kid, p }) => { db.run('DELETE FROM made WHERE id=? AND kid=?', int(p.id), kid.id); return { ok: true }; }),

  // Backpack
  'GET /api/pins': kidOnly(({ db, kid }) => ({ pins: db.all('SELECT id, url, title FROM pins WHERE kid=? ORDER BY id DESC', kid.id) })),
  'POST /api/pins': kidOnly(({ db, kid, body }) => {
    need(/^\/sites\/[a-z0-9-]+\/(#[^\s"<>]{0,300})?$/.test(body.url ?? ''), 400, 'Only places in the fort can go in the backpack.');
    need(db.one('SELECT COUNT(*) n FROM pins WHERE kid=?', kid.id).n < 60, 413, 'Your backpack is full. Take something out first.');
    db.run('INSERT INTO pins (kid,url,title) VALUES (?,?,?) ON CONFLICT DO NOTHING', kid.id, body.url, text(body.title, 90, 'The name')); return { ok: true };
  }),
  'DELETE /api/pins/:id': kidOnly(({ db, kid, p }) => { db.run('DELETE FROM pins WHERE id=? AND kid=?', int(p.id), kid.id); return { ok: true }; }),

  // High scores: your best, and the family's
  'GET /api/scores': kidOnly(({ db }) => ({ scores: db.all('SELECT game, score, kid, name, fabric, face FROM scores JOIN kids ON kids.id=kid ORDER BY game, score DESC') })),
  'POST /api/scores': kidOnly(({ fort, db, kid, body }) => {
    need(/^[a-z0-9-]{2,30}$/.test(body.game ?? '') && Number.isFinite(body.score) && Math.abs(body.score) < 1e9, 400, 'That score looks wrong.');
    const old = db.one('SELECT score FROM scores WHERE kid=? AND game=?', kid.id, body.game)?.score;
    const best = old === undefined || body.score > old;
    if (best) db.run('INSERT INTO scores VALUES (?,?,?,?) ON CONFLICT DO UPDATE SET score=excluded.score, at=excluded.at', kid.id, body.game, body.score, fort.wall());
    return { best, top: db.all('SELECT score, kid, name FROM scores JOIN kids ON kids.id=kid WHERE game=? ORDER BY score DESC LIMIT 5', body.game) };
  }),

  // Dust bunnies: one hides on every site
  'GET /api/bunnies': kidOnly(({ fort, db, kid }) => {
    const got = new Map(db.all('SELECT * FROM bunnies WHERE kid=?', kid.id).map((b) => [b.bunny, b]));
    return { with: kid.bunny, bunnies: fort.sites.filter((s) => s.bunny && fort.allowed(kid, s.id)).map((s) => { const b = got.get(s.id); return b ? { id: s.id, found: true, ...s.bunny, name: b.name || s.bunny.name, crumbs: b.crumbs, site: s.name } : { id: s.id, found: false, hint: s.wing }; }) };
  }),
  'GET /api/bunnies/hiding/:site': kidOnly(({ fort, db, kid, p }) => {
    const s = fort.site(p.site); if (!s?.bunny || db.one('SELECT 1 x FROM bunnies WHERE kid=? AND bunny=?', kid.id, p.site)) return { bunny: null };
    return { bunny: { id: s.id, ...s.bunny } };
  }),
  'POST /api/bunnies/:id/catch': kidOnly(({ fort, db, kid, p }) => {
    const s = fort.site(p.id); need(s?.bunny && db.one('SELECT 1 x FROM visits WHERE kid=? AND site=?', kid.id, p.id), 404, 'No bunny here.');
    db.run('INSERT INTO bunnies (kid,bunny,at) VALUES (?,?,?) ON CONFLICT DO NOTHING', kid.id, p.id, fort.wall());
    if (!kid.bunny) db.run('UPDATE kids SET bunny=? WHERE id=?', p.id, kid.id);
    return { ok: true };
  }),
  'PUT /api/bunnies/:id': kidOnly(({ db, kid, p, body }) => {
    need(db.one('SELECT 1 x FROM bunnies WHERE kid=? AND bunny=?', kid.id, p.id), 404, 'You have not found that bunny yet.');
    if (body.name !== undefined) db.run('UPDATE bunnies SET name=? WHERE kid=? AND bunny=?', text(body.name, 20, 'The name'), kid.id, p.id);
    if (body.crumb) db.run('UPDATE bunnies SET crumbs=crumbs+1 WHERE kid=? AND bunny=?', kid.id, p.id);
    if (body.with !== undefined) db.run('UPDATE kids SET bunny=? WHERE id=?', body.with ? p.id : null, kid.id);
    return { ok: true };
  }),

  // String phone
  'GET /api/notes': kidOnly(({ fort, db, kid, query }) => {
    using(fort, kid, 'string-phone');
    const w = query.get('with');
    const cols = 'notes.id, kid, dest, text, doodle, at, name, fabric, face';
    if (w === null || w === 'all') return { notes: db.all(`SELECT ${cols} FROM notes JOIN kids ON kids.id=kid WHERE dest IS NULL ORDER BY notes.id DESC LIMIT 80`).reverse() };
    const other = int(w);
    db.run('UPDATE notes SET read=1 WHERE dest=? AND kid=?', kid.id, other);
    return { notes: db.all(`SELECT ${cols} FROM notes JOIN kids ON kids.id=kid WHERE (kid=?1 AND dest=?2) OR (kid=?2 AND dest=?1) ORDER BY notes.id DESC LIMIT 80`, kid.id, other).reverse() };
  }),
  'GET /api/friends': kidOnly(({ fort, db, kid }) => ({
    friends: fort.kids().filter((k) => k.id !== kid.id).map((k) => ({ ...fort.face(k), here: [...fort.live].some((c) => c.kid === k.id), unread: db.one('SELECT COUNT(*) n FROM notes WHERE kid=? AND dest=? AND read=0', k.id, kid.id).n })),
  })),
  'POST /api/notes': kidOnly(({ fort, db, kid, body }) => {
    using(fort, kid, 'string-phone');
    const t = text(body.text ?? '', 400, 'Your note'), doodle = picture(body.doodle, 300_000); need(t || doodle, 400, 'Write or draw something first.');
    const dest = body.to == null || body.to === 'all' ? null : int(body.to);
    if (dest !== null) { const k = fort.kid(dest); need(k && k.id !== kid.id, 404, 'We could not find that friend.'); need(fort.allowed(k, 'string-phone'), 403, `${k.name} does not have a string phone right now.`); }
    const r = db.run('INSERT INTO notes (kid,dest,text,doodle,at) VALUES (?,?,?,?,?)', kid.id, dest, t, doodle, fort.wall());
    fort.tell('note', { id: Number(r.lastInsertRowid), from: fort.face(kid), to: dest }, dest === null ? null : [dest, kid.id]);
    return { ok: true };
  }),
  'DELETE /api/notes/:id': kidOnly(({ fort, db, kid, p }) => { db.run('DELETE FROM notes WHERE id=? AND kid=?', int(p.id), kid.id); fort.tell('note', { gone: int(p.id) }); return { ok: true }; }),

  // The Big Quilt: one picture everyone colours together
  'GET /api/quilt': kidOnly(({ db }) => ({ w: 48, h: 32, patches: db.all('SELECT x, y, c FROM quilt').map((q) => [q.x, q.y, q.c]) })),
  'POST /api/quilt': kidOnly(({ fort, db, kid, body }) => {
    using(fort, kid, 'big-quilt');
    need(Array.isArray(body.patches) && body.patches.length <= 200, 400, 'Too many patches at once.');
    const done = body.patches.map(([x, y, c]) => [int(x), int(y), int(c)]).filter(([x, y, c]) => x >= 0 && y >= 0 && x < 48 && y < 32 && c >= -1 && c < 24);
    for (const [x, y, c] of done) { if (c < 0) db.run('DELETE FROM quilt WHERE x=? AND y=?', x, y); else db.run('INSERT INTO quilt VALUES (?,?,?,?) ON CONFLICT DO UPDATE SET c=excluded.c, kid=excluded.kid', x, y, c, kid.id); }
    fort.tell('quilt', { by: kid.id, patches: done }); return { ok: true };
  }),

  // Table Top: two-player games between devices
  'GET /api/tables': kidOnly(({ fort }) => ({ tables: [...fort.tables.values()].map((t) => ({ id: t.id, game: t.game, seats: t.seats.map((s) => fort.face(fort.kid(s ?? -1)) ?? null) })) })),
  'POST /api/tables': kidOnly(({ fort, kid, body }) => {
    using(fort, kid, 'table-top'); need(Object.hasOwn(RULES, body.game ?? ''), 400, 'We do not have that game.');
    for (const [id, t] of fort.tables) if (fort.now() - t.at > 3 * 3600_000 || (t.seats[0] === kid.id && t.seats[1] === null)) fort.tables.delete(id);
    need(fort.tables.size < 50, 429, 'All the tables are busy.');
    const t = { id: token().slice(0, 8), game: body.game, seats: [kid.id, null], state: RULES[body.game].start(), at: fort.now() };
    fort.tables.set(t.id, t); fort.tell('table', { id: t.id }); return table(fort, t);
  }),
  'GET /api/tables/:id': kidOnly(({ fort, p }) => { const t = fort.tables.get(p.id); need(t, 404, 'That game was packed away.'); return table(fort, t); }),
  'POST /api/tables/:id/:act': kidOnly(({ fort, kid, p, body }) => {
    const t = fort.tables.get(p.id); need(t, 404, 'That game was packed away.');
    if (p.act === 'sit') { if (!t.seats.includes(kid.id)) { need(t.seats[1] === null, 409, 'Someone is already sitting there.'); t.seats[1] = kid.id; } }
    else if (p.act === 'move') {
      need(t.seats[1] !== null, 409, 'Wait for someone to sit down.'); need(t.seats[t.state.turn] === kid.id, 409, 'It is not your turn yet.');
      need(legal(t.game, t.state, body.move), 400, 'You cannot move there.'); t.state = RULES[t.game].play(t.state, body.move);
    } else if (p.act === 'again') { need(t.seats.includes(kid.id), 403, 'You are not at this table.'); t.state = RULES[t.game].start(); t.seats.reverse(); }
    else if (p.act === 'leave') { need(t.seats.includes(kid.id), 403, 'You are not at this table.'); fort.tables.delete(t.id); }
    else throw new Oops(404, 'Nothing here.');
    t.at = fort.now(); fort.tell('table', { id: t.id }); return table(fort, t);
  }),

  // Family shelf
  'GET /api/shelf': kidOnly(({ fort }) => {
    const s = fort.shelves.scan();
    return { media: [...s.media.values()].map(({ path: _, ...m }) => m), games: [...s.games.values()].map(({ path: _, ...g }) => g), library: s.library().map((z) => ({ slug: z.slug, title: z.title, about: z.about, count: z.count, main: z.main() })) };
  }),
  'GET /api/shelf/:slug/find': kidOnly(({ fort, kid, p, query }) => { using(fort, kid, 'big-shelf'); const z = fort.shelves.scan().zim(p.slug); need(z, 404, 'That is not on the shelf any more.'); return { results: z.search(query.get('q') ?? '', 30) }; }),
  'GET /api/shelf/:slug/random': kidOnly(({ fort, kid, p }) => { using(fort, kid, 'big-shelf'); const z = fort.shelves.scan().zim(p.slug); need(z, 404, 'That is not on the shelf any more.'); return { url: z.random() }; }),

  // What happened in the fort lately, for The Morning Crumb
  'GET /api/crumb': kidOnly(({ fort, db }) => ({
    today: dayKey(fort.wall()),
    made: db.all('SELECT made.id, kind, title, thumb, name, updated FROM made JOIN kids ON kids.id=kid WHERE shared=1 ORDER BY updated DESC LIMIT 6'),
    scores: db.all('SELECT game, score, name, at FROM scores JOIN kids ON kids.id=kid ORDER BY at DESC LIMIT 5'),
    bunnies: db.all('SELECT bunnies.bunny, bunnies.name bname, kids.name FROM bunnies JOIN kids ON kids.id=kid ORDER BY at DESC LIMIT 3').map((b) => ({ name: b.name, bunny: b.bname || fort.site(b.bunny)?.bunny?.name })),
    patches: db.one('SELECT COUNT(*) n FROM quilt').n,
  })),

  // ---------- grown-ups
  'POST /api/grownups/in'({ fort, db, body, res }) {
    const w = fort.wait('pin'); need(!w, 429, `Too many tries. Wait ${w} seconds.`);
    if (!checkPin(String(body.pin ?? ''), db.setting('pin'))) { fort.wrong('pin', 5); throw new Oops(403, 'That PIN did not match.'); }
    fort.right('pin'); res.setHeader('Set-Cookie', cookie('fort_grownup', fort.grownupIn(), 86400)); return { ok: true };
  },
  'POST /api/grownups/out': ({ fort, cookies, res }) => { fort.grownups.delete(cookies.fort_grownup); res.setHeader('Set-Cookie', cookie('fort_grownup', '', 0)); return { ok: true }; },
  'GET /api/grownups/overview': grownup(({ fort, db }) => {
    const wall = fort.wall(), days = Array.from({ length: 7 }, (_, i) => dayKey(wall - (6 - i) * 86400_000)), s = fort.shelves.scan(true);
    return {
      edition: 'box', pin: !!db.setting('pin'), wall, days, paused: db.setting('paused', false), sites: fort.sites.map(({ id, name, wing, blurb }) => ({ id, name, wing, blurb })), fabrics: FABRICS, faces: FACES,
      kids: fort.kids().map((k) => ({
        ...fort.face(k), knock: !!k.knock, rules: k.rules, blocked: k.blocked, clock: fort.clock(k), here: fort.now() - (fort.beats.get(k.id) ?? 0) < 60_000,
        days: days.map((d) => Math.round((db.one('SELECT SUM(seconds) s FROM usage WHERE kid=? AND day=?', k.id, d)?.s ?? 0) / 60)),
        top: db.all('SELECT site, SUM(seconds) s FROM usage WHERE kid=? AND day>=? GROUP BY site ORDER BY s DESC LIMIT 5', k.id, days[0]).map((t) => ({ name: fort.site(t.site)?.name ?? 'Wandering about', minutes: Math.round(t.s / 60) })),
      })),
      shelf: { folder: s.home, photos: count(s.media, 'photo'), videos: count(s.media, 'video'), music: count(s.media, 'music'), games: [...s.games.values()].map((g) => g.title), library: [...s.zims.values()].map((z) => ({ title: z.title, broken: z.broken ?? null, count: z.count ?? 0 })) },
    };
  }),
  'POST /api/grownups/kids': grownup(({ db, body }) => { const r = db.run('INSERT INTO kids (name,fabric,face,knock,rules) VALUES (?,?,?,?,?)', ...person(body, {}), JSON.stringify(cleanRules(body.rules ?? defaultRules()))); return { id: Number(r.lastInsertRowid) }; }),
  'PUT /api/grownups/kids/:id': grownup(({ fort, db, p, body }) => {
    const k = fort.kid(int(p.id)); need(k, 404, 'That child is not in the fort.');
    db.run('UPDATE kids SET name=?, fabric=?, face=?, knock=? WHERE id=?', ...person({ ...fort.face(k), ...body }, k), k.id);
    if (body.rules) db.run('UPDATE kids SET rules=? WHERE id=?', JSON.stringify(cleanRules(body.rules)), k.id);
    if (Array.isArray(body.blocked)) db.run('UPDATE kids SET blocked=? WHERE id=?', JSON.stringify(body.blocked.filter((s) => fort.site(s))), k.id);
    const x = { ...k.extra };
    if (body.more) { const c = fort.clock({ ...k, extra: { ...x, paused: false } }); x.until = fort.wall() + (c.left + Math.min(240, Math.max(1, int(body.more)))) * 60_000; x.paused = false; }
    if (typeof body.paused === 'boolean') { x.paused = body.paused; if (body.paused) x.until = 0; }
    db.run('UPDATE kids SET extra=? WHERE id=?', JSON.stringify(x), k.id);
    fort.tell('clock', {}, [k.id]); return { ok: true };
  }),
  'DELETE /api/grownups/kids/:id': grownup(({ db, p }) => { db.run('DELETE FROM kids WHERE id=?', int(p.id)); return { ok: true }; }),
  'PUT /api/grownups/settings': grownup(({ fort, db, body }) => {
    if (typeof body.paused === 'boolean') { db.set('paused', body.paused); fort.tell('clock', {}); }
    if (Number.isFinite(body.wall)) fort.setClock(body.wall);
    if (body.pin !== undefined) { need(/^\d{4,8}$/.test(body.pin), 400, 'Pick a PIN with 4 to 8 numbers.'); db.set('pin', hashPin(body.pin)); }
    return { ok: true };
  }),
  'GET /api/grownups/notes': grownup(({ fort, db }) => ({ notes: db.all('SELECT notes.id, text, doodle, at, dest, name FROM notes JOIN kids ON kids.id=kid ORDER BY notes.id DESC LIMIT 200').map((n) => ({ ...n, to: n.dest ? fort.kid(n.dest)?.name : null })) })),
  'DELETE /api/grownups/notes/:id': grownup(({ fort, db, p }) => { db.run('DELETE FROM notes WHERE id=?', int(p.id)); fort.tell('note', { gone: int(p.id) }); return { ok: true }; }),
  'DELETE /api/grownups/quilt': grownup(({ fort, db }) => { db.run('DELETE FROM quilt'); fort.tell('quilt', { clear: true }); return { ok: true }; }),

  // A copy of everything, in the same shape the browser edition uses, so it can move between them
  'GET /api/grownups/backup': grownup(({ db }) => {
    const t = Object.fromEntries(BACKUP.map((n) => [n, db.all(`SELECT * FROM ${n}`)]));
    t.kids = t.kids.map(({ knock, extra, ...k }) => ({ ...k, rules: JSON.parse(k.rules), blocked: JSON.parse(k.blocked) })); t.saves = t.saves.map((s) => ({ ...s, value: JSON.parse(s.value) })); t.made = t.made.map((m) => ({ ...m, data: JSON.parse(m.data) }));
    return { fort: 'blanket-fort', version: 1, at: new Date().toISOString(), tables: t };
  }),
  'POST /api/grownups/restore': grownup(({ fort, db, body }) => {
    need(body?.fort === 'blanket-fort' && body.version === 1 && body.tables, 400, 'That file is not a Blanket Fort copy.');
    const T = Object.fromEntries(BACKUP.map((n) => [n, Array.isArray(body.tables[n]) ? body.tables[n] : []])), who = new Map(), things = new Map(), pic = (v) => (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v ?? '') ? v : null), n = (v) => Number(v) || 0, s = (v, max) => String(v ?? '').slice(0, max);
    db.raw.exec('BEGIN');
    try {
      for (const k of T.kids) who.set(k.id, Number(db.run('INSERT INTO kids (name,fabric,face,knock,rules,blocked,bunny) VALUES (?,?,?,NULL,?,?,?)', s(k.name, 20) || 'Someone', FABRICS.includes(k.fabric) ? k.fabric : 'sky', FACES.includes(k.face) ? k.face : 'fox', JSON.stringify(cleanRules(k.rules)), JSON.stringify((k.blocked ?? []).filter((x) => fort.site(x))), k.bunny ? s(k.bunny, 60) : null).lastInsertRowid));
      const mine = (t) => T[t].filter((r) => who.has(r.kid)).map((r) => ({ ...r, kid: who.get(r.kid) }));
      for (const r of mine('usage')) db.run('INSERT OR IGNORE INTO usage VALUES (?,?,?,?)', r.kid, s(r.day, 10), s(r.site, 60), n(r.seconds));
      for (const r of mine('visits')) db.run('INSERT OR IGNORE INTO visits VALUES (?,?,?,?,?)', r.kid, s(r.site, 60), r.via ? s(r.via, 60) : null, n(r.first), n(r.times));
      for (const r of mine('saves')) db.run('INSERT OR IGNORE INTO saves VALUES (?,?,?,?)', r.kid, s(r.site, 60), s(r.key, 60), JSON.stringify(r.value ?? null));
      for (const r of mine('made')) things.set(r.id, Number(db.run('INSERT INTO made (kid,kind,title,data,thumb,shared,updated) VALUES (?,?,?,?,?,?,?)', r.kid, s(r.kind, 12), s(r.title, 60) || 'Untitled', data(r.data), pic(r.thumb), r.shared ? 1 : 0, n(r.updated)).lastInsertRowid));
      for (const r of mine('pins')) if (/^\/sites\/[a-z0-9-]+\/(#[^\s"<>]{0,300})?$/.test(r.url)) db.run('INSERT OR IGNORE INTO pins (kid,url,title) VALUES (?,?,?)', r.kid, r.url.replace(/#(view|open)\/(\d+)$/, (a, w, id) => (things.has(+id) ? `#${w}/${things.get(+id)}` : a)), s(r.title, 90));
      for (const r of mine('scores')) db.run('INSERT OR IGNORE INTO scores VALUES (?,?,?,?)', r.kid, s(r.game, 30), n(r.score), n(r.at));
      for (const r of mine('bunnies')) db.run('INSERT OR IGNORE INTO bunnies VALUES (?,?,?,?,?)', r.kid, s(r.bunny, 60), r.name ? s(r.name, 20) : null, n(r.crumbs), n(r.at));
      for (const r of mine('notes')) if (r.dest == null || who.has(r.dest)) db.run('INSERT INTO notes (kid,dest,text,doodle,at,read) VALUES (?,?,?,?,?,?)', r.kid, r.dest == null ? null : who.get(r.dest), s(r.text, 400), pic(r.doodle), n(r.at), r.read ? 1 : 0);
      if (!db.one('SELECT 1 x FROM quilt')) for (const q of T.quilt) if ([q.x, q.y, q.c].every(Number.isInteger) && q.x >= 0 && q.x < 48 && q.y >= 0 && q.y < 32 && q.c >= 0 && q.c < 24) db.run('INSERT OR IGNORE INTO quilt VALUES (?,?,?,?)', q.x, q.y, q.c, who.get(q.kid) ?? null);
      db.raw.exec('COMMIT');
    } catch (e) { db.raw.exec('ROLLBACK'); throw e; }
    return { kids: who.size, made: things.size };
  }),
};
const BACKUP = ['kids', 'usage', 'visits', 'saves', 'made', 'pins', 'scores', 'bunnies', 'notes', 'quilt'];

// Uploads stream straight to disk, so films do not have to fit in memory.
export async function upload({ fort, req, query, grownup: ok }) {
  need(ok, 401, 'Please enter the grown-up PIN again.');
  const name = path.basename(query.get('name') ?? '').replace(/[^\p{L}\p{N} ._()-]/gu, '_').replace(/^\.+/, '').slice(-120), ext = path.extname(name).toLowerCase().slice(1);
  const folder = ext === 'zim' ? 'library' : ext === 'html' || ext === 'htm' ? 'games' : ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif'].includes(ext) ? 'photos' : ['mp4', 'm4v', 'webm', 'mov'].includes(ext) ? 'videos' : ['mp3', 'm4a', 'ogg', 'opus', 'flac', 'wav'].includes(ext) ? 'music' : null;
  need(folder && name.length > ext.length + 1, 415, 'The fort cannot open that kind of file. It takes photos, videos, music, .html games and .zim libraries.');
  const dir = path.join(fort.shelves.home, folder), base = path.basename(name, path.extname(name));
  let file = path.join(dir, name); for (let n = 2; fs.existsSync(file); n++) file = path.join(dir, `${base} (${n}).${ext}`);
  const part = `${dir}/.${token()}.part`;
  try { await pipeline(req, fs.createWriteStream(part)); fs.renameSync(part, file); } catch (e) { fs.rmSync(part, { force: true }); throw e; }
  fort.shelves.scan(true); return { ok: true, name: path.basename(file), folder };
}

function kidOnly(fn, mode) {
  return (c) => {
    need(c.kid, 401, 'Come in through the front door first.');
    if (mode !== 'asleep-ok' && c.fort.clock(c.kid).state === 'asleep') throw new Oops(423, 'The fort is asleep.', { asleep: true });
    return fn(c);
  };
}
function grownup(fn) { return (c) => { need(c.grownup, 401, 'Please enter the grown-up PIN.'); return fn(c); }; }
function using(fort, kid, site) { need(fort.allowed(kid, site), 403, 'A grown-up has put this one away for now.'); }
function data(v) { const s = JSON.stringify(v ?? null); need(s.length < 5_000_000, 413, 'That is too big to keep. Try a smaller one.'); return s; }
function table(fort, t) { return { id: t.id, game: t.game, state: t.state, seats: t.seats.map((s) => fort.face(fort.kid(s ?? -1)) ?? null) }; }
function count(m, kind) { return [...m.values()].filter((x) => x.kind === kind).length; }
function companion(fort, db, kid) {
  const s = kid.bunny && fort.site(kid.bunny), b = s && db.one('SELECT name FROM bunnies WHERE kid=? AND bunny=?', kid.id, kid.bunny);
  return b ? { id: s.id, ...s.bunny, name: b.name || s.bunny.name } : null;
}
function person(b, old) {
  const name = text(b.name, 20, 'The name'); need(name, 400, 'Give this child a name.');
  let knock = old.knock ?? null;
  if (b.knock === '' || b.knock === null) knock = null;
  else if (typeof b.knock === 'string') { need(/^[1-9]{4}$/.test(b.knock), 400, 'A secret knock is 4 pictures long.'); knock = hashPin(b.knock); }
  return [name, FABRICS.includes(b.fabric) ? b.fabric : 'sky', FACES.includes(b.face) ? b.face : 'fox', knock];
}
