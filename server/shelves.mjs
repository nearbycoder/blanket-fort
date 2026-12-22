// Shelves are ordinary folders holding things a family brings: photos, videos,
// music, web games and ZIM files. data/shelf is always there; USB drives are
// added with FORT_SHELVES. Nothing is copied or changed, only read.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { Zim } from './zim.mjs';

const KINDS = {
  photo: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif'],
  video: ['mp4', 'm4v', 'webm', 'mov'],
  music: ['mp3', 'm4a', 'ogg', 'opus', 'flac', 'wav'],
};
const kindOf = (f) => { const e = path.extname(f).slice(1).toLowerCase(); return Object.keys(KINDS).find((k) => KINDS[k].includes(e)); };
const id = (s) => createHash('sha1').update(s).digest('hex').slice(0, 12);
const tidy = (f) => path.basename(f, path.extname(f)).replace(/[_]+/g, ' ').trim();
const ls = (d) => { try { return fs.readdirSync(d, { withFileTypes: true }).filter((e) => !e.name.startsWith('.')); } catch { return []; } };

export class Shelves {
  constructor(home, extra = []) {
    this.home = home; this.extra = extra; this.zims = new Map(); this.at = 0;
    for (const d of ['games', 'library', 'photos', 'videos', 'music']) fs.mkdirSync(path.join(home, d), { recursive: true });
  }
  roots() { return [this.home, ...this.extra.flatMap((d) => [d, ...ls(d).filter((e) => e.isDirectory()).map((e) => path.join(d, e.name))])]; }

  scan(force) {
    if (!force && Date.now() - this.at < 10_000) return this;
    const media = new Map(), games = new Map(), zims = new Set();
    const walk = (dir, album, depth) => {
      if (depth > 5 || media.size > 5000) return;
      for (const e of ls(dir)) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) { if (!(depth === 0 && ['games', 'library'].includes(e.name))) walk(p, depth ? `${album ? album + ' / ' : ''}${e.name}` : '', depth + 1); }
        else if (e.isFile()) { const kind = kindOf(e.name); if (kind) media.set(id(p), { id: id(p), kind, title: tidy(e.name), album, path: p }); }
      }
    };
    for (const root of this.roots()) {
      if (root === this.home || !this.extra.includes(root)) walk(root, '', 0);
      for (const e of ls(path.join(root, 'games'))) {
        const p = path.join(root, 'games', e.name);
        if (e.isDirectory() && fs.existsSync(path.join(p, 'index.html'))) {
          let info = {}; try { info = JSON.parse(fs.readFileSync(path.join(p, 'game.json'), 'utf8')); } catch { /* optional */ }
          games.set(id(p), { id: id(p), title: String(info.title ?? tidy(e.name)), about: String(info.about ?? ''), path: p });
        } else if (e.isFile() && /\.html?$/i.test(e.name)) games.set(id(p), { id: id(p), title: tidy(e.name), about: '', path: p, single: true });
      }
      for (const dir of [root, path.join(root, 'library')]) for (const e of ls(dir)) if (e.isFile() && e.name.endsWith('.zim')) zims.add(path.join(dir, e.name));
    }
    for (const [p, z] of this.zims) if (!zims.has(p)) { try { z.close?.(); } catch { /* drive was pulled out */ } this.zims.delete(p); }
    for (const p of zims) if (!this.zims.has(p)) { try { this.zims.set(p, new Zim(p)); } catch (e) { this.zims.set(p, { broken: e.message, title: tidy(p), slug: id(p) }); } }
    this.media = media; this.games = games; this.at = Date.now();
    return this;
  }
  library() { return [...this.zims.values()].filter((z) => !z.broken); }
  zim(slug) { return this.library().find((z) => z.slug === slug); }
}
