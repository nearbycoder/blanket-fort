// Turns the raw public-domain / openly licensed sources into the small JSON
// files in web/data. You only need this to regenerate them.
//   node scripts/build-data.mjs <folder with world-atlas, d3-celestial, books>
import fs from 'node:fs';
import path from 'node:path';
const src = process.argv[2];
const out = new URL('../web/data/', import.meta.url).pathname;
const read = (p) => fs.readFileSync(path.join(src, p), 'utf8');
const json = (p) => JSON.parse(read(p));
const save = (p, d) => fs.writeFileSync(path.join(out, p), JSON.stringify(d));

// --- World map: Natural Earth 110m (public domain), via world-atlas
{
  const w = json('world-atlas_2/package/countries-110m.json');
  const { scale: [sx, sy], translate: [tx, ty] } = w.transform;
  const arcs = w.arcs.map((a) => { let x = 0, y = 0; return a.map(([dx, dy]) => [(x += dx) * sx + tx, (y += dy) * sy + ty]); });
  const ring = (ids) => ids.flatMap((i, n) => { const a = i < 0 ? [...arcs[~i]].reverse() : arcs[i]; return n ? a.slice(1) : a; })
    .map(([x, y]) => [+x.toFixed(1), +y.toFixed(1)]).filter((p, i, r) => !i || p[0] !== r[i - 1][0] || p[1] !== r[i - 1][1]);
  save('world.json', w.objects.countries.geometries.map((g) => ({
    name: g.properties.name,
    polys: (g.type === 'Polygon' ? [g.arcs] : g.arcs).map((p) => ring(p[0]).flat()),
  })));
}
// --- Stars and constellations: d3-celestial (BSD-3-Clause)
{
  const names = json('d3-celestial/package/data/starnames.json');
  const stars = json('d3-celestial/package/data/stars.6.json').features
    .filter((s) => s.properties.mag <= 5.1)
    .map((s) => { const n = names[s.id]?.name, m = s.properties.mag; return [...s.geometry.coordinates.map((c) => +c.toFixed(2)), m, +(+s.properties.bv || 0).toFixed(2), ...(n && m < 3 ? [n] : [])]; });
  const label = Object.fromEntries(json('d3-celestial/package/data/constellations.json').features.map((f) => [f.id, [f.properties.name, f.properties.en, f.geometry.coordinates]]));
  const lines = json('d3-celestial/package/data/constellations.lines.json').features
    .map((f) => ({ id: f.id, name: label[f.id]?.[0], en: label[f.id]?.[1], at: label[f.id]?.[2], lines: f.geometry.coordinates.map((l) => l.map((p) => p.map((c) => +c.toFixed(1)))) }));
  save('sky.json', { stars, constellations: lines });
}
// --- Books: public domain text, Project Gutenberg boilerplate removed
const roman = '[IVXLC]+';
const books = [
  ['alice', 11, "Alice's Adventures in Wonderland", 'Lewis Carroll', new RegExp(`^CHAPTER ${roman}\\.$`)],
  ['oz', 55, 'The Wonderful Wizard of Oz', 'L. Frank Baum', new RegExp(`^Chapter ${roman}$`)],
  ['willows', 289, 'The Wind in the Willows', 'Kenneth Grahame', new RegExp(`^${roman}\\.$`)],
  ['peter-rabbit', 14838, 'The Tale of Peter Rabbit', 'Beatrix Potter', null],
  ['velveteen', 11757, 'The Velveteen Rabbit', 'Margery Williams', null],
];
const index = [];
for (const [id, num, title, author, re] of books) {
  let t = read(`books/${num}.txt`).replace(/\r/g, '');
  t = t.slice(t.indexOf('\n', t.indexOf('*** START OF')), t.indexOf('*** END OF')).replace(/\[Illustration[^\]]*\]/g, '');
  // indented lines are verse, so their line breaks are kept (as \u2028)
  const lines = t.split('\n').map((l) => (/^\s{2,}\S/.test(l) ? '\u2028' : '') + l.trim());
  const chunks = [];
  if (re) lines.forEach((l, i) => { if (re.test(l)) chunks.push(i); });
  const paras = (from, to) => lines.slice(from, to).join('\n').split(/\n\s*\n/).map((p) => p.replace(/\n\u2028/g, '\u2028').replace(/\n/g, ' ').replace(/_/g, '').replace(/^\u2028/, '').replace(/^HERE was/, 'There was').trim()).filter((p) => p && !/^[*\s]+$/.test(p));
  let chapters;
  if (re) {
    chapters = chunks.map((s, i) => { let a = s + 1; while (!lines[a]) a++; return { title: lines[a].replace(/\b([A-Z])([A-Z]+)\b/g, (m, x, y) => x + y.toLowerCase()).replace(/’S\b/g, '’s').replace(/^\u2028/, ''), paras: paras(a + 1, chunks[i + 1]) }; }).filter((c) => c.paras.length > 1);
  } else {
    let p = paras(0);
    const first = p.findIndex((x) => /^(Once upon a time|HERE was once|There was once|THERE was once)/i.test(x));
    p = p.slice(first);
    chapters = [{ title, paras: p }];
  }
  save(`books/${id}.json`, { id, title, author, chapters });
  index.push({ id, title, author, chapters: chapters.length });
  console.log(title, chapters.map((c) => `${c.title}(${c.paras.length})`).join(' | '), '\n   >', chapters[0].paras[0].slice(0, 90), '\n   <', chapters.at(-1).paras.at(-1).slice(0, 120));
}
save('books/index.json', index);
