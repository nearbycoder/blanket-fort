// A small reader for ZIM files, the format Kiwix uses to pack whole websites
// (Vikidia, Simple Wikipedia, PhET, Project Gutenberg...) into one file.
// Spec: https://wiki.openzim.org/wiki/ZIM_file_format
import fs from 'node:fs';
import path from 'node:path';
import { zstdDecompressSync } from 'node:zlib';

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export class Zim {
  constructor(file) {
    this.file = file;
    this.slug = path.basename(file, '.zim').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    this.fd = fs.openSync(file, 'r');
    const h = this.#read(0, 80);
    if (h.readUInt32LE(0) !== 72173914) { this.close(); throw new Error('This is not a ZIM file'); }
    this.newNames = h.readUInt16LE(4) > 5 && h.readUInt16LE(6) >= 1;
    this.count = h.readUInt32LE(24);
    this.clusters = h.readUInt32LE(28);
    this.pathPos = Number(h.readBigUInt64LE(32));
    this.clusterPos = Number(h.readBigUInt64LE(48));
    this.mainIndex = h.readUInt32LE(64);
    this.end = Number(h.readBigUInt64LE(72));
    const m = this.#read(Number(h.readBigUInt64LE(56)), 4096);
    this.mimes = [];
    for (let i = 0; m[i];) { const e = m.indexOf(0, i); this.mimes.push(m.toString('utf8', i, e)); i = e + 1; }
    const ptr = this.#read(this.clusterPos, this.clusters * 8);
    this.offsets = Array.from({ length: this.clusters }, (_, i) => Number(ptr.readBigUInt64LE(i * 8)));
    this.sorted = Float64Array.from([...this.offsets, this.end]).sort();
    this.cache = new Map();
    this.title = this.meta('Title') || path.basename(file, '.zim');
    this.about = this.meta('Description') || '';
    this.language = this.meta('Language') || '';
  }
  close() { fs.closeSync(this.fd); }

  #read(pos, len) {
    const b = Buffer.alloc(len);
    const n = fs.readSync(this.fd, b, 0, len, pos);
    return n < len ? b.subarray(0, n) : b;
  }

  entry(i) {
    if (!(i < this.count)) return null;
    const pos = Number(this.#read(this.pathPos + i * 8, 8).readBigUInt64LE(0));
    let b = this.#read(pos, 512);
    const mime = b.readUInt16LE(0), redirect = mime === 0xffff, at = redirect ? 12 : 16;
    let a = b.indexOf(0, at), z = a < 0 ? -1 : b.indexOf(0, a + 1);
    if (z < 0) { b = this.#read(pos, 8192); a = b.indexOf(0, at); z = b.indexOf(0, a + 1); }
    const url = b.toString('utf8', at, a);
    return {
      i, ns: String.fromCharCode(b[3]), url, title: b.toString('utf8', a + 1, z) || url, redirect,
      ...(redirect ? { to: b.readUInt32LE(8) } : { mime: this.mimes[mime] ?? 'application/octet-stream', cluster: b.readUInt32LE(8), blob: b.readUInt32LE(12) }),
    };
  }

  find(ns, url) {
    const want = Buffer.from(ns + url);
    let lo = 0, hi = this.count - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1, e = this.entry(mid), c = Buffer.compare(Buffer.from(e.ns + e.url), want);
      if (!c) return this.resolve(e);
      if (c < 0) lo = mid + 1; else hi = mid - 1;
    }
    return null;
  }
  resolve(e) { for (let n = 0; e?.redirect && n < 8; n++) e = this.entry(e.to); return e?.redirect ? null : e; }

  // Kid-facing lookup: the path in the address bar, whichever naming scheme.
  page(url) {
    if (this.newNames) return this.find('C', url);
    const m = url.match(/^([A-Z-])\/(.*)$/s);
    return m ? this.find(m[1], m[2]) : this.find('A', url);
  }
  main() {
    const e = this.resolve(this.entry(this.mainIndex)) ?? this.find('W', 'mainPage');
    return e && (this.newNames ? e.url : `${e.ns}/${e.url}`);
  }
  meta(key) { const e = this.find('M', key); return e ? this.blob(e).toString('utf8').trim() : ''; }

  // Where a blob lives: { data } if it had to be unpacked, else { pos, size }.
  locate(e) {
    const start = this.offsets[e.cluster], info = this.#read(start, 1)[0];
    const kind = info & 15, wide = info & 16 ? 8 : 4;
    const off = (b, i) => (wide === 8 ? Number(b.readBigUInt64LE(i * 8)) : b.readUInt32LE(i * 4));
    if (kind <= 1) {
      const b = this.#read(start + 1 + e.blob * wide, wide * 2), a = off(b, 0);
      return { pos: start + 1 + a, size: off(b, 1) - a };
    }
    if (kind !== 5) throw new Error('This ZIM uses an old compression format. Download a newer version of it.');
    let data = this.cache.get(e.cluster);
    if (!data) {
      let lo = 0, hi = this.sorted.length - 1;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (this.sorted[mid] <= start) lo = mid + 1; else hi = mid; }
      data = zstdDecompressSync(this.#read(start + 1, this.sorted[lo] - start - 1));
      if (this.cache.size >= 12) this.cache.delete(this.cache.keys().next().value);
      this.cache.set(e.cluster, data);
    }
    return { data: data.subarray(off(data, e.blob), off(data, e.blob + 1)) };
  }
  blob(e) { const l = this.locate(e); return l.data ?? this.#read(l.pos, l.size); }

  // Titles are indexed the first time someone searches. Very large files
  // (over 400k entries) fall back to matching the start of a title.
  search(q, max = 12) {
    const want = norm(q.trim());
    if (!want) return [];
    if (this.count > 400_000) return this.#prefix(q.trim(), max);
    if (!this.titles) {
      this.titles = [];
      for (let i = 0; i < this.count; i++) {
        const e = this.entry(i);
        if (e.ns !== (this.newNames ? 'C' : 'A') || (!e.redirect && !e.mime.startsWith('text/html'))) continue;
        this.titles.push([norm(e.title), i]);
      }
    }
    const hits = [];
    for (const [t, i] of this.titles) {
      const at = t.indexOf(want);
      if (at < 0) continue;
      hits.push([(t === want ? 0 : at === 0 ? 1 : t[at - 1] === ' ' ? 2 : 3) * 1000 + t.length, i]);
    }
    const seen = new Set(), out = [];
    for (const [, i] of hits.sort((a, b) => a[0] - b[0])) {
      const from = this.entry(i), e = this.resolve(from);
      if (!e || seen.has(e.i)) continue;
      seen.add(e.i);
      out.push({ title: from.title, url: this.newNames ? e.url : `${e.ns}/${e.url}` });
      if (out.length >= max) break;
    }
    return out;
  }
  #prefix(q, max) {
    const out = [], ns = this.newNames ? 'C' : 'A';
    for (const v of new Set([q, q[0].toUpperCase() + q.slice(1)].map((s) => s.replace(/ /g, '_')))) {
      const want = Buffer.from(ns + v);
      let lo = 0, hi = this.count;
      while (lo < hi) { const mid = (lo + hi) >> 1, e = this.entry(mid); if (Buffer.compare(Buffer.from(e.ns + e.url), want) < 0) lo = mid + 1; else hi = mid; }
      for (; lo < this.count && out.length < max; lo++) {
        const e = this.entry(lo);
        if (!(e.ns + e.url).startsWith(ns + v)) break;
        const r = this.resolve(e);
        if (r?.mime.startsWith('text/html')) out.push({ title: e.title, url: this.newNames ? r.url : `${r.ns}/${r.url}` });
      }
    }
    return out;
  }
  random() {
    for (let n = 0; n < 60; n++) {
      const e = this.entry(Math.floor(Math.random() * this.count));
      if (!e.redirect && e.ns === (this.newNames ? 'C' : 'A') && e.mime.startsWith('text/html')) return this.newNames ? e.url : `${e.ns}/${e.url}`;
    }
    return this.main();
  }
}
