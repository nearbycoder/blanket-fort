import fs from 'node:fs';
import path from 'node:path';

export const TYPES = {
  html: 'text/html; charset=utf-8', htm: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  json: 'application/json; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif', ico: 'image/x-icon',
  woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', txt: 'text/plain; charset=utf-8', wasm: 'application/wasm', webmanifest: 'application/manifest+json',
  mp3: 'audio/mpeg', m4a: 'audio/mp4', ogg: 'audio/ogg', opus: 'audio/ogg', flac: 'audio/flac', wav: 'audio/wav', mp4: 'video/mp4', m4v: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime',
};
export const typeOf = (f) => TYPES[path.extname(f).slice(1).toLowerCase()] ?? 'application/octet-stream';

// Join a requested path onto a folder, refusing to leave it.
export function inside(root, rel) {
  if (rel.includes('\0')) return null;
  const p = path.resolve(root, '.' + path.posix.normalize('/' + rel));
  return p === root || p.startsWith(root + path.sep) ? p : null;
}

export function sendFile(req, res, file, type = typeOf(file), headers = {}) {
  let st; try { st = fs.statSync(file); } catch { return false; }
  if (!st.isFile()) return false;
  const tag = `"${st.size.toString(36)}-${Math.round(st.mtimeMs).toString(36)}"`;
  if (req.headers['if-none-match'] === tag) { res.writeHead(304, { ETag: tag }).end(); return true; }
  sendSlice(req, res, file, 0, st.size, type, { ETag: tag, 'Cache-Control': 'no-cache', ...headers });
  return true;
}

// Sends part of a file (a ZIM keeps many files inside one), with seeking for video.
export function sendSlice(req, res, file, pos, size, type, headers = {}) {
  const h = { 'Content-Type': type, 'Accept-Ranges': 'bytes', ...headers };
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
  let a = 0, b = size - 1, code = 200;
  if (m && (m[1] || m[2]) && size) {
    if (m[1]) { a = +m[1]; if (m[2]) b = Math.min(b, +m[2]); } else a = Math.max(0, size - +m[2]);
    if (a > b) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }).end(); return; }
    code = 206; h['Content-Range'] = `bytes ${a}-${b}/${size}`;
  }
  h['Content-Length'] = size ? b - a + 1 : 0;
  res.writeHead(code, h);
  if (req.method === 'HEAD' || !size) return res.end();
  const s = fs.createReadStream(file, { start: pos + a, end: pos + b });
  s.on('error', () => res.destroy()); res.on('close', () => s.destroy()); s.pipe(res);
}
