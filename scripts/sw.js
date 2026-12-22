// Keeps the whole fort on this device. build-web.mjs fills in the list: [address, fingerprint, 1 if big].
const FILES = '__FILES__';
const CACHE = 'blanket-fort', BY = new Map(FILES.map((f) => [f[0], f])), key = ([url, print]) => `${url}?print=${print}`;
const TYPE = (r) => new Response(r.body, { status: 200, headers: r.headers });

async function fetchOne(f) {
  const r = await fetch(f[0], { cache: 'no-cache' }); if (!r.ok) throw new Error(`${f[0]}: ${r.status}`);
  const body = await r.clone().arrayBuffer(), print = [...new Uint8Array(await crypto.subtle.digest('SHA-256', body))].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
  if (print !== f[1]) throw new Error(`${f[0]} is from another version`); // a new fort is being put up right now: try later
  return TYPE(r);
}
async function gather(list, tell = () => {}) {
  const cache = await caches.open(CACHE), todo = [...list]; let done = 0;
  await Promise.all(Array.from({ length: 8 }, async () => { for (let f; (f = todo.shift());) { if (!await cache.match(key(f))) await cache.put(key(f), await fetchOne(f)); tell(++done, list.length); } }));
}
self.addEventListener('install', (e) => e.waitUntil(gather(FILES.filter((f) => !f[2]))));
self.addEventListener('activate', (e) => e.waitUntil((async () => { const cache = await caches.open(CACHE), keep = new Set(FILES.map((f) => new URL(key(f), location).href)); for (const r of await cache.keys()) if (!keep.has(r.url)) await cache.delete(r); await clients.claim(); })()));
self.addEventListener('message', (e) => {
  if (e.data === 'go') self.skipWaiting();
  if (e.data === 'all') { const p = e.ports[0]; e.waitUntil(gather(FILES, (done, all) => p.postMessage({ done, all })).catch(() => p.postMessage({ error: true }))); }
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const path = decodeURIComponent(u.pathname), f = BY.get(path) ?? BY.get(path.endsWith('/') ? `${path}index.html` : '');
  if (f) e.respondWith((async () => { const cache = await caches.open(CACHE), had = await cache.match(key(f)); if (had) return had; try { const r = await fetchOne(f); await cache.put(key(f), r.clone()).catch(() => {}); return r; } catch { return fetch(e.request); } })());
  else if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(async () => (await (await caches.open(CACHE)).match(key(BY.get('/404.html')))) ?? Response.error()));
});
