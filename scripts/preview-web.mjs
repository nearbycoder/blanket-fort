// A tiny stand-in for GitHub Pages, to try the website at home: npm run preview:web
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist'), port = +(process.env.PORT ?? 4500);
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', png: 'image/png', json: 'application/json', webmanifest: 'application/manifest+json', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8', ogg: 'audio/ogg', opus: 'audio/ogg', m4a: 'audio/mp4', mp3: 'audio/mpeg' };
http.createServer((q, s) => {
  let f = path.join(root, path.normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname))); if (!f.startsWith(root)) return s.writeHead(403).end();
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!q.url.split(/[?#]/)[0].endsWith('/')) return s.writeHead(301, { Location: `${q.url}/` }).end(); f = path.join(f, 'index.html'); }
  const ok = fs.existsSync(f); if (!ok) f = path.join(root, '404.html');
  s.writeHead(ok ? 200 : 404, { 'Content-Type': TYPES[path.extname(f).slice(1)] ?? 'application/octet-stream', 'Cache-Control': 'max-age=600' }); fs.createReadStream(f).pipe(s);
}).listen(port, '127.0.0.1', () => console.log(`The website is at http://localhost:${port}`));
