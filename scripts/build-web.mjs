// Makes the website for blanketfort.online: npm run build:web -> dist/
// It is the same web/ folder, plus the browser edition switch, a list of sites, a content
// security policy in every page, and a service worker that keeps it all offline.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { readSites } from '../server/fort.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), web = path.join(root, 'web'), out = path.resolve(process.argv[2] ?? path.join(root, 'dist'));
const domain = process.env.FORT_DOMAIN ?? 'blanketfort.online', version = process.env.APP_VERSION || null;
// The front door and the download page count visits. No page inside the fort does, and neither does a fort on another domain.
const COUNTED = new Set(domain === 'blanketfort.online' ? ['index.html', 'get/index.html'] : []), STATS = 'https://app.bloodhog.com';
if (fs.existsSync(out) && fs.readdirSync(out).length && !fs.existsSync(path.join(out, 'shared/edition.js'))) throw new Error(`${out} has other things in it. Choose an empty folder.`);
fs.rmSync(out, { recursive: true, force: true }); fs.cpSync(web, out, { recursive: true });
const write = (f, s) => fs.writeFileSync(path.join(out, f), s), read = (f) => fs.readFileSync(path.join(out, f), 'utf8');

write('shared/edition.js', `export const edition = 'browser';\nexport const counts = ${COUNTED.size > 0};\n`);
write('shared/sites.json', JSON.stringify(readSites(web)));
if (version) write('shared/release.js', read('shared/release.js').replace('VERSION = null', `VERSION = ${JSON.stringify(version.replace(/^v/, ''))}`));
write('404.html', read('lost/index.html').replace(/src="lost\.js"/, 'src="/lost/lost.js"'));
write('CNAME', `${domain}\n`); write('.nojekyll', ''); write('robots.txt', 'User-agent: *\nAllow: /\n'); write('credits.txt', `${fs.readFileSync('LICENSE', 'utf8')}\n\n${fs.readFileSync('CREDITS.md', 'utf8')}`);

const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'self'";
const COUNTER = `<script async crossorigin="anonymous" referrerpolicy="no-referrer" src="${STATS}/t.js?k=bhp_l5rPNrRlLPuJ_YeYgV6prp4A6TzkkpGExg7t7C9IwaI"></script>`;
const HEAD = (counted) => `<meta http-equiv="Content-Security-Policy" content="${counted ? CSP.replace(/(script|connect)-src 'self'/g, `$& ${STATS}`) : CSP}"><meta name="referrer" content="same-origin"><link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/shared/icons/180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="theme-color" content="#1d2350">${counted ? COUNTER : ''}`;
const about = 'A magical little internet just for kids, that works completely offline. Games, stories, science, drawing, music and more. Free and open source, with no ads, no accounts and no tracking inside.';
const SHARE = `<meta name="description" content="${about}"><link rel="canonical" href="https://${domain}/"><meta property="og:title" content="Blanket Fort"><meta property="og:description" content="${about}"><meta property="og:image" content="https://${domain}/shared/icons/share.png"><meta property="og:url" content="https://${domain}/"><meta name="twitter:card" content="summary_large_image">`;
const list = () => fs.readdirSync(out, { recursive: true, withFileTypes: true }).filter((d) => d.isFile()).map((d) => path.relative(out, path.join(d.parentPath, d.name)).split(path.sep).join('/')).sort();
for (const f of list()) if (f.endsWith('.html')) { const s = read(f); if (!s.includes('<meta charset="utf-8">')) throw new Error(`${f} has no <meta charset="utf-8">`); write(f, s.replace('<meta charset="utf-8">', `<meta charset="utf-8">${HEAD(COUNTED.has(f))}${f === 'index.html' ? SHARE : ''}`)); }

write('manifest.webmanifest', JSON.stringify({ name: 'Blanket Fort', short_name: 'Blanket Fort', description: about, start_url: '/', scope: '/', display: 'fullscreen', display_override: ['fullscreen', 'standalone'], background_color: '#1d2350', theme_color: '#1d2350', categories: ['kids', 'education', 'games'], icons: [192, 512].flatMap((n) => [{ src: `/shared/icons/${n}.png`, sizes: `${n}x${n}`, type: 'image/png' }, { src: `/shared/icons/mask-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose: 'maskable' }]) }));

const skip = new Set(['CNAME', '.nojekyll', 'robots.txt', 'sw.js', 'shared/icons/share.png']), BIG = /\.(ogg|opus|m4a|mp3|wav|webm)$/;
const files = list().filter((f) => !skip.has(f)).map((f) => { const b = fs.readFileSync(path.join(out, f)); return { row: [`/${f}`, createHash('sha256').update(b).digest('hex').slice(0, 16), BIG.test(f) ? 1 : 0], size: b.length }; });
write('sw.js', fs.readFileSync(path.join(root, 'scripts/sw.js'), 'utf8').replace("'__FILES__'", JSON.stringify(files.map((f) => f.row))));
const mb = (big) => (files.filter((f) => f.row[2] === big).reduce((n, f) => n + f.size, 0) / 1e6).toFixed(1);
console.log(`${path.relative(process.cwd(), out) || '.'}: ${files.length} files, ${mb(0)} MB kept at once, ${mb(1)} MB of sound kept on request`);
