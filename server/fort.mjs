// Everything the fort knows: who is inside, what time it is, what may be opened.
import fs from 'node:fs';
import path from 'node:path';
import { openDb, token } from './db.mjs';
import { status, dayKey, defaultRules } from './clock.mjs';
import { Shelves } from './shelves.mjs';

export const FABRICS = ['tomato', 'marigold', 'sky', 'pine', 'grape', 'bubble'];
export const FACES = ['fox', 'owl', 'bear', 'frog', 'cat', 'whale', 'robot', 'moon'];

// Each folder in web/sites with a site.json is a tiny website.
export function readSites(web) {
  const dir = path.join(web, 'sites');
  return fs.readdirSync(dir).filter((d) => fs.existsSync(path.join(dir, d, 'site.json')))
    .map((id) => ({ id, ...JSON.parse(fs.readFileSync(path.join(dir, id, 'site.json'), 'utf8')) }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export class Fort {
  constructor({ data, web, shelves = [], now = Date.now, open = false }) {
    this.open = open; // the desktop app: no PIN needed until a grown-up chooses one
    this.db = openDb(data); this.web = web; this.now = now;
    this.shelves = new Shelves(path.join(data, 'shelf'), shelves);
    this.sites = readSites(web);
    this.articles = JSON.parse(fs.readFileSync(path.join(web, 'data/articles.json'), 'utf8'));
    this.books = JSON.parse(fs.readFileSync(path.join(web, 'data/books/index.json'), 'utf8'));
    this.live = new Set(); this.beats = new Map(); this.tables = new Map(); this.grownups = new Map(); this.tries = new Map();
    // A Pi has no clock battery. If it wakes up in the past, carry on from the last time we knew.
    this.shift = 0;
    const seen = this.db.setting('lastSeen', 0);
    if (seen - this.wall() > 2 * 3600_000) this.shift = seen - this.wall();
  }

  site(id) { return this.sites.find((s) => s.id === id); }

  // ---- time
  wall() { return this.now() + this.db.setting('clockOffset', -new Date(this.now()).getTimezoneOffset() * 60_000) + (this.shift ?? 0); }
  setClock(wall) { this.shift = 0; this.db.set('clockOffset', Math.round(wall - this.now())); this.db.set('lastSeen', wall); }
  usedToday(kid) { return this.db.one('SELECT SUM(seconds) s FROM usage WHERE kid=? AND day=?', kid, dayKey(this.wall()))?.s ?? 0; }
  clock(kid) {
    const extra = { ...kid.extra }; if (this.db.setting('paused', false)) extra.paused = true;
    return status(kid.rules, this.usedToday(kid.id), this.wall(), extra);
  }
  // Pages say "still here" every so often. Two tabs at once only count once.
  beat(kid, site) {
    const now = this.now(), last = this.beats.get(kid.id) ?? 0, sec = Math.min(45, (now - last) / 1000);
    if (last && now - last < 5000) return;
    this.beats.set(kid.id, now);
    if (!last || now - last > 90_000 || this.clock(kid).state === 'asleep') return;
    this.db.run('INSERT INTO usage VALUES (?,?,?,?) ON CONFLICT DO UPDATE SET seconds=seconds+excluded.seconds', kid.id, dayKey(this.wall()), site || 'home', sec);
  }

  // ---- people
  #kid(r) { return r && { ...r, rules: { ...defaultRules(), ...JSON.parse(r.rules) }, blocked: JSON.parse(r.blocked), extra: JSON.parse(r.extra) }; }
  kids() { return this.db.all('SELECT * FROM kids ORDER BY id').map((k) => this.#kid(k)); }
  kid(id) { return this.#kid(this.db.one('SELECT * FROM kids WHERE id=?', id)); }
  enter(kid) { const t = token(); this.db.run('INSERT INTO sessions VALUES (?,?,0,?)', t, kid, this.now()); return t; }
  leave(t) { if (t) this.db.run('DELETE FROM sessions WHERE token=?', t); }
  who(t) { const s = t && this.db.one('SELECT kid FROM sessions WHERE token=?', t); return s ? this.kid(s.kid) : null; }
  face(k) { return k && { id: k.id, name: k.name, fabric: k.fabric, face: k.face }; }

  grownupIn() { const t = token(); this.grownups.set(t, this.now()); return t; }
  isGrownup(t) {
    const at = t && this.grownups.get(t); if (!at) return false;
    if (this.now() - at > 30 * 60_000) { this.grownups.delete(t); return false; }
    this.grownups.set(t, this.now()); return true;
  }

  // Wrong PINs make you wait: free tries first, then longer and longer.
  wait(key) { const t = this.tries.get(key); return t && t.until > this.now() ? Math.ceil((t.until - this.now()) / 1000) : 0; }
  wrong(key, free) { const t = this.tries.get(key) ?? { n: 0, until: 0 }; t.n++; if (t.n >= free) t.until = this.now() + Math.min(900, 30 * 2 ** (t.n - free)) * 1000; this.tries.set(key, t); }
  right(key) { this.tries.delete(key); }

  // ---- doors
  allowed(kid, site) { return !kid.blocked.includes(site); }
  visit(kid, site, via) {
    this.db.run('INSERT INTO visits VALUES (?,?,?,?,1) ON CONFLICT DO UPDATE SET times=times+1', kid.id, site, via ?? null, this.wall());
  }

  // Three places a day, the same three for everyone, different every day.
  tunnel(kid) {
    let n = 0; for (const c of dayKey(this.wall())) n = (n * 31 + c.charCodeAt(0)) >>> 0;
    const pool = [...this.sites], out = [];
    while (pool.length && out.length < 3) { n = (Math.imul(n ^ (n >>> 15), 2246822519) + 40503) >>> 0; const [s] = pool.splice(n % pool.length, 1); if (this.allowed(kid, s.id)) out.push(s.id); }
    return out;
  }

  // ---- telling open pages that something happened
  tell(event, data, to = null) {
    const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const c of this.live) if (!to || to.includes(c.kid)) c.res.write(msg);
  }
}
