import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Fort } from './fort.mjs';
import { routes, upload, Oops } from './api.mjs';
import { inside, sendFile, sendSlice, typeOf } from './files.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const table = Object.entries(routes).map(([k, fn]) => {
  const [method, p] = k.split(' '), names = [];
  return { method, fn, names, re: new RegExp('^' + p.replace(/:(\w+)/g, (_, n) => (names.push(n), '([^/]+)')) + '$') };
});
const cookies = (req) => Object.fromEntries((req.headers.cookie ?? '').split(/;\s*/).filter(Boolean).map((c) => { const i = c.indexOf('='); return [c.slice(0, i), c.slice(i + 1)]; }));
const hostOf = (req) => { try { return new URL(`http://${req.headers.host}`).hostname; } catch { return 'localhost'; } };
const decode = (s) => { try { return decodeURIComponent(s); } catch { throw new Oops(400, 'That address is muddled.'); } };

async function readJson(req, most = 6_000_000) {
  if (!/^application\/json/.test(req.headers['content-type'] ?? '')) throw new Oops(415, 'Send JSON.');
  const parts = []; let n = 0;
  for await (const c of req) { n += c.length; if (n > most) throw new Oops(413, 'That is too big to keep.'); parts.push(c); }
  try { const v = JSON.parse(Buffer.concat(parts).toString('utf8') || '{}'); return v && typeof v === 'object' ? v : {}; } catch { throw new Oops(400, 'That did not make sense.'); }
}

export function build(options) {
  const web = path.join(root, 'web'), fort = new Fort({ web, ...options });
  fort.contentPort = options.publicContentPort;

  const context = (req) => {
    const u = new URL(req.url, 'http://fort'), c = cookies(req);
    return { fort, db: fort.db, req, path: u.pathname, query: u.searchParams, cookies: c, kid: fort.who(c.fort), grownup: fort.isGrownup(c.fort_grownup) || (fort.open && !fort.db.setting('pin')) };
  };
  const guard = (fn) => async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Referrer-Policy', 'same-origin');
    try { await fn(req, res); } catch (e) {
      if (!(e instanceof Oops)) console.error(e);
      if (res.headersSent) return res.destroy();
      const code = e instanceof Oops ? e.code : 500;
      res.writeHead(code, { 'Content-Type': 'application/json', Connection: 'close' }).end(JSON.stringify({ error: e instanceof Oops ? e.message : 'Something fell over in the fort. Try again.', ...e.more }));
    }
  };
  const go = (res, to) => res.writeHead(302, { Location: to, 'Cache-Control': 'no-store' }).end();

  // ---- the fort itself
  const main = http.createServer(guard(async (req, res) => {
    if (options.onlyHere && !/^(localhost|127\.0\.0\.1)$/.test(hostOf(req))) throw new Oops(403, 'This fort only opens on its own computer.');
    const c = context(req); c.res = res;
    // The browser is told to talk to this box and nothing else.
    const box = `http://${hostOf(req)}:${fort.contentPort}`;
    res.setHeader('Content-Security-Policy', `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; frame-src ${box}; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'`);

    if (c.path.startsWith('/api/')) {
      if (req.method !== 'GET') { const o = req.headers.origin; if (o && o !== `http://${req.headers.host}` && o !== `https://${req.headers.host}`) throw new Oops(403, 'That came from somewhere else.'); }
      if (c.path === '/api/live') return live(c);
      res.setHeader('Cache-Control', 'no-store');
      if (req.method === 'PUT' && c.path === '/api/grownups/upload') return res.setHeader('Content-Type', 'application/json').end(JSON.stringify(await upload(c)));
      for (const r of table) {
        const m = r.method === req.method && r.re.exec(c.path); if (!m) continue;
        c.p = Object.fromEntries(r.names.map((n, i) => [n, decode(m[i + 1])]));
        if (req.method === 'POST' || req.method === 'PUT') c.body = await readJson(req, c.path === '/api/grownups/restore' && c.grownup ? 400_000_000 : undefined);
        const out = await r.fn(c);
        return res.setHeader('Content-Type', 'application/json').end(JSON.stringify(out));
      }
      throw new Oops(404, 'Nothing here.');
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') throw new Oops(405, 'You can only look here.');

    const media = /^\/media\/([a-f0-9]{12})$/.exec(c.path);
    if (media) {
      if (!c.grownup && !(c.kid && fort.allowed(c.kid, 'home-movies') && fort.clock(c.kid).state !== 'asleep')) throw new Oops(403, 'Not right now.');
      const f = fort.shelves.scan().media.get(media[1]);
      if (f && sendFile(req, res, f.path)) return; throw new Oops(404, 'That is not on the shelf any more.');
    }
    const site = /^\/sites\/([^/]+)(\/.*)?$/.exec(c.path);
    if (site) {
      if (!c.kid) return go(res, '/');
      if (!site[2]) return go(res, `/sites/${site[1]}/`);
      if (!fort.site(site[1])) return lost(req, res);
      if (fort.clock(c.kid).state === 'asleep') return go(res, '/goodnight/');
      if (!fort.allowed(c.kid, site[1])) return go(res, '/away/');
      if (site[2] === '/') { let via; try { via = /^\/sites\/([^/]+)\//.exec(new URL(req.headers.referer).pathname)?.[1]; } catch { /* no referer */ } if (via !== site[1]) fort.visit(c.kid, site[1], fort.site(via)?.id); }
    }
    if (['/home/', '/map/', '/backpack/', '/bunnies/', '/search/', '/tunnel/'].includes(c.path)) {
      if (!c.kid) return go(res, '/');
      if (fort.clock(c.kid).state === 'asleep') return go(res, '/goodnight/');
    }
    let rel; rel = decode(c.path); if (rel.endsWith('/')) rel += 'index.html';
    const file = inside(web, rel);
    if (file && sendFile(req, res, file)) return;
    // Phones and tablets ask a well-known address to see if there is internet.
    if (/^\/(generate_204|gen_204|hotspot-detect\.html|connecttest\.txt|ncsi\.txt|canonical\.html|success\.txt)$/.test(c.path)) return go(res, '/');
    lost(req, res);
  }));
  const lost = (req, res) => { res.statusCode = 404; if (/html/.test(req.headers.accept ?? '')) { res.writeHead(302, { Location: '/lost/' }).end(); } else res.end('Not here'); };

  const live = (c) => {
    if (!c.kid) throw new Oops(401, 'Come in through the front door first.');
    if ([...fort.live].filter((x) => x.kid === c.kid.id).length >= 12) throw new Oops(429, 'Too many tabs.');
    c.res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' }); c.res.write('retry: 4000\n\n');
    const me = { kid: c.kid.id, res: c.res }; fort.live.add(me); c.res.on('close', () => fort.live.delete(me));
  };

  // ---- the box: games and libraries the family added. It has its own port, so
  // its pages are a separate origin and cannot reach the fort's pages or data.
  const box = http.createServer(guard(async (req, res) => {
    const c = context(req);
    if (req.method !== 'GET' && req.method !== 'HEAD') throw new Oops(405, 'You can only look here.');
    const port = options.publicPort === 80 ? '' : `:${options.publicPort}`;
    res.setHeader('Content-Security-Policy', `default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:; frame-ancestors 'self' http://${hostOf(req)}${port}; form-action 'self'; base-uri 'self'`);
    const m = /^\/(zim|games)\/([^/]+)\/(.*)$/s.exec(c.path); if (!m) throw new Oops(404, 'Nothing here.');
    const site = m[1] === 'zim' ? 'big-shelf' : 'game-box';
    if (!c.grownup && !(c.kid && fort.allowed(c.kid, site) && fort.clock(c.kid).state !== 'asleep')) throw new Oops(403, 'Not right now.');
    const rel = decode(m[3]); fort.shelves.scan();
    if (m[1] === 'games') {
      const g = fort.shelves.games.get(m[2]); if (!g) throw new Oops(404, 'That game is not on the shelf any more.');
      const f = g.single ? (rel === '' ? g.path : null) : inside(g.path, rel === '' || rel.endsWith('/') ? rel + 'index.html' : rel);
      if (f && sendFile(req, res, f)) return; throw new Oops(404, 'That part of the game is missing.');
    }
    const z = fort.shelves.zim(m[2]); if (!z) throw new Oops(404, 'That is not on the shelf any more.');
    const e = z.page(rel === '' ? z.main() : rel);
    if (!e) { res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end('<!doctype html><meta name="viewport" content="width=device-width"><body style="font:20px sans-serif;padding:40px;color:#1d2350"><h1>This page was not packed</h1><p>The people who packed this library left this page out. Go back and try another one.</p>'); }
    const l = z.locate(e), type = e.mime.startsWith('text/') && !e.mime.includes('charset') ? `${e.mime}; charset=utf-8` : e.mime;
    if (l.data) { res.writeHead(200, { 'Content-Type': type, 'Content-Length': l.data.length, 'Cache-Control': 'private, max-age=3600' }); return res.end(req.method === 'HEAD' ? undefined : l.data); }
    sendSlice(req, res, z.file, l.pos, l.size, type, { 'Cache-Control': 'private, max-age=3600' });
  }));

  const tick = setInterval(() => { const w = fort.wall(); if (w > fort.db.setting('lastSeen', 0)) fort.db.set('lastSeen', w); fort.tell('hum', {}); }, 60_000); tick.unref();
  return { fort, main, box, close() { clearInterval(tick); for (const x of fort.live) x.res.end(); main.close(); box.close(); main.closeAllConnections(); box.closeAllConnections(); fort.db.raw.close(); } };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = +(process.env.FORT_PORT ?? 4300), contentPort = +(process.env.FORT_CONTENT_PORT ?? port + 1), host = process.env.FORT_HOST ?? '0.0.0.0';
  const app = build({
    data: path.resolve(process.env.FORT_DATA ?? path.join(root, 'data')), shelves: (process.env.FORT_SHELVES ?? '').split(path.delimiter).filter(Boolean),
    publicPort: +(process.env.FORT_PUBLIC_PORT ?? port), publicContentPort: +(process.env.FORT_PUBLIC_CONTENT_PORT ?? contentPort),
  });
  if (process.argv.includes('--forget-pin')) {
    app.fort.db.run("DELETE FROM settings WHERE key='pin'"); app.close();
    console.log('The grown-up PIN is gone. Start the fort and open it to choose a new one.');
  } else {
    app.main.listen(port, host); app.box.listen(contentPort, host);
    app.main.on('listening', () => {
      const at = Object.values(os.networkInterfaces()).flat().filter((i) => i.family === 'IPv4' && !i.internal).map((i) => i.address), p = port === 80 ? '' : `:${port}`;
      console.log(`\n  Blanket Fort is up.\n\n  On this computer:    http://localhost${p}`); for (const a of at) console.log(`  On another device:   http://${a}${p}`); console.log('');
    });
    for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => { app.close(); process.exit(0); });
  }
}
