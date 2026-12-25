import { h, $, ready, drag, button, rnd, save, sound, modal } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import {
  E, SAND, WATER, ROCK, FIRE, PLANT, SEED, LAVA, ICE, STEAM, WOOD, SMOKE, SNOW, RAINBOW, SALT, FIZZ, OIL, HONEY, VINEGAR, METAL, BOLT, POWDER, GRUB, GLASS, FOAM, WINGS, ROCKET, SPARKLE,
  SUGAR, ASH, MAGNET, GLITTER, SYRUP, SOAP, SLIME, MUD, DEW, JELLY,
  OBSIDIAN, CLAY, SPONGE, CRYSTAL, RUST, BUTTER, ICECREAM, WAX, KERNEL, CHARCOAL,
  CORAL, DIRT, CHALK, MOSS, VINE, FLOWER, CLOUD, HAIL, CONFETTI, EMBER,
  SPARKS, FISH, POPCORN, MELTWAX, BRICK,
  COL, GROUPS, SOUND, FINDS,
} from './stuff.js';
await ready;
const W = 220; let H = 120, g, age; const found = new Set(await save.get('found', []));
const RGB = Object.fromEntries(Object.entries(COL).map(([k, v]) => [k, v.map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)))]));
let tool = SAND, at = null; const cv = h('canvas'), c = cv.getContext('2d'), view = h('div', { class: 'view' }, cv), tray = h('div', { class: 'tray' }); $('#main').append(h('div', { class: 'box' }, view, tray));
const note = h('div', { class: 'note', role: 'status' }), book = button('', showBook, { class: 'btn', style: '--c:#ffe9a8' }); view.append(note); let group = 'Powders', noteAt;
const isDark = (hex) => { const [r, gr, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return (r * 299 + gr * 587 + b * 114) / 1000 < 122; };
const gradOf = (id) => `linear-gradient(90deg,${COL[id].join(',')})`;
const chip = (id, n) => {
  const multi = id === RAINBOW || id === GLITTER || id === CONFETTI || id === FLOWER;
  const col = id === E ? '#f28bb2' : multi ? gradOf(id) : COL[id][0];
  const dark = !multi && id !== E && isDark(COL[id][0]);
  return h('button', { class: dark ? 'btn dark' : 'btn', type: 'button', style: `--c:${col}`, 'aria-pressed': String(id === tool), onclick: () => { tool = id; sound.tick(); draw(); } }, n);
};
const draw = () => {
  book.textContent = `Found ${found.size} of ${Object.keys(FINDS).length}`;
  tray.replaceChildren(
    h('div', { class: 'kinds' }, Object.keys(GROUPS).map((k) => h('button', { type: 'button', 'aria-pressed': String(k === group), onclick: () => { group = k; if (!GROUPS[k].some(([id]) => id === tool)) tool = GROUPS[k][0][0]; sound.pop(); draw(); } }, k))),
    ...Object.entries(GROUPS).map(([k, v]) => h('div', { class: k === group ? 'set on' : 'set' }, v.map(([id, n]) => chip(id, n)))),
    h('div', { class: 'always' }, chip(E, 'Rubber'), button('Start again', () => { g.fill(0); age.fill(0); sfx('whoosh', { vol: .4 }); }, { style: '--c:#fff' }), book),
  );
};
draw();
const pic = ([a, b]) => h('i', { class: 'pic', style: `background:linear-gradient(115deg,${COL[a][0]} 49%,${COL[b][0]} 51%)` });
function find(k) { if (found.has(k) || !FINDS[k]) return; found.add(k); save.set('found', [...found]); draw(); sound.good(); clearTimeout(noteAt); note.replaceChildren(pic(FINDS[k][3]), h('div', h('b', FINDS[k][0]), FINDS[k][1])); note.classList.add('on'); noteAt = setTimeout(() => note.classList.remove('on'), 5000 + FINDS[k][1].length * 45); if (found.size === Object.keys(FINDS).length) setTimeout(() => sound.win(), 900); }
function showBook() { sfx('page'); modal('Things I found out', h('p', found.size === Object.keys(FINDS).length ? 'Every single one. You are a proper scientist now.' : 'Try things together and see what happens. The empty ones have a clue.'), h('div', { class: 'finds' }, Object.entries(FINDS).map(([k, [n, say, hint, c]]) => found.has(k) ? h('div', pic(c), h('b', n), h('span', say)) : h('div', { class: 'not' }, h('i', { class: 'pic' }, '?'), h('span', hint))))); }
const heard = {}; const hear = (n, o, gap = 260) => { const now = performance.now(); if (now - (heard[n] ?? 0) > gap) { heard[n] = now; sfx(n, o); } };
let img; function fit() { const r = view.getBoundingClientRect(), nh = Math.max(40, Math.round(W * r.height / r.width)); if (nh === H && g) return; const old = g, oh = H; H = nh; g = new Uint8Array(W * H); age = new Uint8Array(W * H); if (old) for (let y = 0; y < Math.min(H, oh); y++) for (let x = 0; x < W; x++) g[(H - 1 - y) * W + x] = old[(oh - 1 - y) * W + x]; cv.width = W; cv.height = H; img = c.createImageData(W, H); } new ResizeObserver(fit).observe(view); fit();

const R = Math.random, moved = () => tick & 1; let tick = 0, stamp = new Uint8Array(W * H);
const swap = (i, j) => { const a = g[i], b = age[i]; g[i] = g[j]; age[i] = age[j]; g[j] = a; age[j] = b; stamp[i] = stamp[j] = 1; };
const light = (v) => v === E || v === STEAM || v === SMOKE || v === FIRE || v === FOAM || v === SPARKLE || v === BOLT || v === SPARKS;
const melts = { [ICE]: WATER, [SNOW]: WATER, [HAIL]: WATER, [BUTTER]: OIL, [ICECREAM]: SYRUP, [JELLY]: SYRUP };
const burns = (v) => v === PLANT || v === WOOD || v === SEED || v === OIL || v === MOSS || v === VINE || v === FLOWER || v === CONFETTI || v === POPCORN || v === SPONGE;
const runny = (v) => v === WATER || v === VINEGAR || v === OIL || v === SOAP || v === DEW;
const thick = (v) => v === HONEY || v === SYRUP || v === SLIME || v === MUD || v === JELLY || v === MELTWAX;
const powder = (v) => v === SAND || v === SEED || v === SNOW || v === RAINBOW || v === SALT || v === FIZZ || v === POWDER || v === SUGAR || v === ASH || v === MAGNET || v === GLITTER || v === DIRT || v === KERNEL || v === HAIL || v === CONFETTI || v === RUST || v === POPCORN;
const hot = (v) => v === FIRE || v === LAVA || v === BOLT || v === EMBER || v === SPARKS;
const solidBrush = new Set([ROCK, WOOD, ICE, METAL, GLASS, OBSIDIAN, CLAY, SPONGE, CRYSTAL, BUTTER, ICECREAM, WAX, CHARCOAL, CORAL, CHALK, PLANT, MOSS, VINE, FLOWER, CLOUD, BRICK, E]);
const put = (i, v, a = 0) => { g[i] = v; age[i] = a; stamp[i] = 1; }, launch = (i) => { put(i, ROCKET, 34 + R() * 44); hear('rocket', { vol: .25, rate: 1.4 }, 500); };

function burst(i) {
  const X = i % W, Y = (i / W) | 0, r = 7 + R() * 7, k = (R() * 8) | 0, two = (R() * 8) | 0; g[i] = E;
  for (let n = 0; n < 90; n++) { const a = R() * 6.283, d = Math.sqrt(R()) * r, x = Math.round(X + Math.cos(a) * d), y = Math.round(Y + Math.sin(a) * d); if (x >= 0 && y >= 0 && x < W && y < H && light(g[y * W + x])) put(y * W + x, SPARKLE, (14 + (R() * 17 | 0)) * 8 + (d > r * .6 ? k : two)); }
  hear('pop', { vol: .5, rate: rnd(.5, .8) }, 90); if (R() < .3) hear('twinkle', { vol: .3 }, 700); find('bang');
}

function popCorn(i) {
  const X = i % W, Y = (i / W) | 0; put(i, POPCORN, 0);
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = X + dx, ny = Y + dy; if (nx >= 0 && nx < W && ny >= 0 && ny < H && R() < .55 && light(g[ny * W + nx])) put(ny * W + nx, POPCORN, 0); }
  hear('pop', { vol: .45, rate: rnd(1.0, 1.5) }, 110); find('popcorn');
}

// Lightning goes from the finger down to the first thing in the way
function strike(x, y) {
  x = Math.round(x); y = Math.max(0, Math.round(y)); hear('zip', { vol: .5, rate: .7 }, 60);
  while (y < H && light(g[y * W + x])) { put(y * W + x, BOLT, 7); const s = (R() * 5 | 0) - 2; for (let k = 0; k < Math.abs(s); k++) { const n = x + Math.sign(s); if (n < 1 || n > W - 2 || !light(g[y * W + n])) break; x = n; put(y * W + x, BOLT, 7); } y++; }
  if (y >= H) return; const i = y * W + x, v = g[i];
  if (v === SAND || v === RAINBOW) { let cx = x, cy = y; for (let k = 0; k < 13; k++) { const j = cy * W + cx; if (g[j] !== SAND && g[j] !== RAINBOW && g[j] !== GLASS) break; put(j, GLASS); if (R() < .4 && cx < W - 1 && g[j + 1] === SAND) put(j + 1, GLASS); cy++; cx = Math.max(1, Math.min(W - 2, cx + (R() * 3 | 0) - 1)); if (cy >= H) break; } find('zap'); }
  else if (v === METAL) charge(i);
  else if (v === POWDER) launch(i);
  else if (v === KERNEL) popCorn(i);
  else if (v === GLITTER) burst(i);
  else if (v === CHARCOAL) put(i, EMBER, 220);
  else if (v === CLAY) { put(i, BRICK); find('pottery'); }
  else if (v === WAX) { put(i, MELTWAX, 80); find('candle'); }
  else if (burns(v)) put(i, FIRE, 90);
  else if (melts[v]) { put(i, melts[v]); if (v === ICE || v === SNOW) find('melt'); if (v === ICECREAM) find('icecream'); }
  else if (v === WATER || v === DEW) put(i, STEAM, 90);
  else if (v === GRUB) fly(i);
}

function charge(i) {
  const q = [i]; age[i] = 40;
  for (let n = 0; n < q.length && n < 2500; n++) { const j = q[n], x = j % W; for (const k of [j - 1, j + 1, j - W, j + W, j - W - 1, j - W + 1, j + W - 1, j + W + 1]) if (k >= 0 && k < W * H && Math.abs(k % W - x) < 2 && g[k] === METAL && !age[k]) { age[k] = Math.min(250, 40 + n * .06); q.push(k); } }
  if (q.length > 12) { hear('power-up', { vol: .35 }, 700); find('wire'); }
}
const fly = (i) => { put(i, WINGS, 255); hear('twinkle', { vol: .4 }); };

function step() {
  tick++; stamp = new Uint8Array(W * H);
  for (let y = H - 1; y >= 0; y--) for (let q = 0; q < W; q++) {
    const x = moved() ? q : W - 1 - q, i = y * W + x, v = g[i];
    if (!v || stamp[i] || v === ROCK || v === GLASS || v === OBSIDIAN || v === BRICK || (v === METAL && !age[i])) continue;
    const dn = y < H - 1 ? i + W : -1, up = y ? i - W : -1, L = x ? i - 1 : -1, Rr = x < W - 1 ? i + 1 : -1, s = R() < .5, A = s ? L : Rr, B = s ? Rr : L, N = [dn, up, L, Rr];
    const sink = (ok) => { if (dn >= 0) { if (ok(g[dn])) { swap(i, dn); return true; } for (const k of [A, B]) if (k >= 0 && ok(g[k + W]) && ok(g[k])) { swap(i, k + W); return true; } } return false; };

    // Static reactive solids: CLAY, SPONGE, CRYSTAL, BUTTER, ICECREAM, WAX, CHARCOAL, CORAL, CHALK, MOSS, VINE, FLOWER, CLOUD, WOOD, ICE
    if (v === CLAY) {
      if (N.some((n) => n >= 0 && hot(g[n])) && R() < .05) { put(i, BRICK); find('pottery'); continue; }
      if (N.some((n) => n >= 0 && (g[n] === WATER || g[n] === DEW)) && R() < .02) { put(i, MUD); continue; }
      continue;
    }
    if (v === SPONGE) {
      if (age[i] < 4) { const w = N.find((n) => n >= 0 && (g[n] === WATER || g[n] === DEW || g[n] === VINEGAR)); if (w >= 0 && R() < .15) { put(w, E); age[i]++; hear('squish', { vol: .2 }, 500); find('sponge'); } }
      if (age[i] > 0 && N.some((n) => n >= 0 && hot(g[n])) && R() < .15) { age[i]--; if (up >= 0 && g[up] === E) put(up, STEAM, 70); }
      continue;
    }
    if (v === CRYSTAL) {
      const w = N.find((n) => n >= 0 && (g[n] === WATER || g[n] === SALT || g[n] === SUGAR));
      if (w >= 0 && R() < .004) { const grow = N.find((n) => n >= 0 && g[n] === WATER); if (grow >= 0) { put(grow, CRYSTAL, (age[i] + 1) % 3); find('crystal'); hear('chime', { vol: .2, rate: 1.5 }, 700); } }
      continue;
    }
    if (v === CORAL) {
      const w = N.find((n) => n >= 0 && g[n] === WATER);
      if (w >= 0 && R() < .0025 && (up >= 0 && g[up] === WATER || A >= 0 && g[A] === WATER)) { const target = R() < .6 && up >= 0 && g[up] === WATER ? up : A >= 0 && g[A] === WATER ? A : -1; if (target >= 0) { put(target, CORAL, (age[i] + 1) % 3); find('reef'); } }
      continue;
    }
    if (v === CHALK) {
      const w = N.find((n) => n >= 0 && g[n] === VINEGAR);
      if (w >= 0 && R() < .2) { put(w, FOAM, 80 + R() * 90); if (R() < .35) put(i, FOAM, 70 + R() * 80); hear('bubbles', { vol: .4 }, 600); find('chalkfizz'); }
      continue;
    }
    if (v === BUTTER || v === ICECREAM || v === WAX) {
      if (N.some((n) => n >= 0 && hot(g[n])) && R() < .15) {
        if (v === WAX) { put(i, MELTWAX, 65 + R() * 45); find('candle'); }
        else if (v === BUTTER) { put(i, OIL); }
        else { put(i, SYRUP); find('icecream'); }
      } else if (v === ICECREAM && !N.some((n) => n >= 0 && (g[n] === ICE || g[n] === SNOW || g[n] === HAIL || g[n] === ICECREAM)) && R() < .002) {
        put(i, SYRUP); find('icecream');
      }
      continue;
    }
    if (v === CHARCOAL) {
      if (N.some((n) => n >= 0 && hot(g[n])) && R() < .06) { put(i, EMBER, 190 + R() * 60); hear('fire', { vol: .25 }, 900); }
      continue;
    }
    if (v === MOSS) {
      if (N.some((n) => n >= 0 && (g[n] === WATER || g[n] === DEW || g[n] === MUD)) && R() < .012) {
        const spot = N.find((n) => n >= 0 && g[n] === E && [n - 1, n + 1, n - W, n + W].some((m) => m >= 0 && m < W * H && (g[m] === ROCK || g[m] === WOOD || g[m] === BRICK)));
        if (spot >= 0) put(spot, MOSS);
      }
      continue;
    }
    if (v === VINE) {
      if (R() < .015 && dn >= 0 && (g[dn] === E || g[dn] === WATER) && age[i] < 45) {
        const w = g[dn] === WATER; put(dn, R() < .15 && w ? FLOWER : VINE, age[i] + 1); if (g[dn] === FLOWER) find('bloom');
      } else if (N.some((n) => n >= 0 && (g[n] === WATER || g[n] === DEW)) && R() < .01) {
        const e = N.find((n) => n >= 0 && g[n] === E); if (e >= 0) { put(e, FLOWER, (R() * 4) | 0); find('bloom'); }
      }
      continue;
    }
    if (v === FLOWER) { continue; }
    if (v === CLOUD) {
      if (R() < .18) { const k = R() < .5 ? L : Rr; if (k >= 0 && g[k] === E) swap(i, k); }
      if (up >= 0 && g[up] === E && y > H * .28 && R() < .15) swap(i, up);
      if (dn >= 0 && g[dn] === E && R() < .004) { const cold = N.some((n) => n >= 0 && (g[n] === ICE || g[n] === SNOW || g[n] === HAIL)); put(dn, cold ? (R() < .5 ? SNOW : HAIL) : WATER); find('cloudrain'); }
      continue;
    }

    // Powders & special granular reactions
    if (v === SALT) { const w = N.find((n) => n >= 0 && (g[n] === WATER || g[n] === ICE || g[n] === SNOW || g[n] === HAIL)); if (w >= 0) { if (g[w] === WATER) { if (R() < .05) { put(i, WATER); find('salty'); continue; } } else if (R() < .12) { put(w, WATER); if (R() < .3) put(i, WATER); find('grit'); hear('bubble', { vol: .2 }, 400); continue; } } }
    if (v === SUGAR) { const w = N.find((n) => n >= 0 && (g[n] === WATER || hot(g[n]))); if (w >= 0) { if (g[w] === WATER && R() < .05) { put(i, WATER); continue; } if (hot(g[w]) && R() < .12) { put(i, SYRUP); continue; } } }
    if (v === FIZZ) { const w = N.find((n) => n >= 0 && g[n] === VINEGAR); if (w >= 0) { put(w, FOAM, 90 + R() * 120); put(i, R() < .5 ? FOAM : FIZZ, 90 + R() * 120); for (let k = 1, j = up; k < 16 && j >= 0; k++, j -= W) if (g[j] === E) { put(j, FOAM, 80 + R() * 140); if (R() < .5) break; } else if (g[j] !== FOAM && g[j] !== VINEGAR && g[j] !== FIZZ) break; hear('bubbles', { vol: .5 }, 600); find('fizz'); continue; } }
    if (v === DIRT) { const w = N.find((n) => n >= 0 && (g[n] === WATER || g[n] === DEW)); if (w >= 0 && R() < .08) { put(i, MUD); if (R() < .4) put(w, MUD); find('mudpie'); continue; } }
    if (v === ASH) { const w = N.find((n) => n >= 0 && g[n] === WATER); if (w >= 0 && R() < .04) { put(i, SOAP); continue; } }
    if (v === KERNEL && N.some((n) => n >= 0 && hot(g[n])) && R() < .25) { popCorn(i); continue; }
    if (v === MAGNET) {
      let pulled = false;
      for (let dy = -3; dy <= 3 && !pulled; dy++) for (let dx = -3; dx <= 3 && !pulled; dx++) {
        const nx = x + dx, ny = y + dy; if (nx >= 0 && nx < W && ny >= 0 && ny < H && g[ny * W + nx] === METAL) {
          const sx = x + Math.sign(dx), sy = y + Math.sign(dy), t2 = sy * W + sx;
          if (t2 >= 0 && t2 < W * H && light(g[t2]) && R() < .5) { swap(i, t2); find('magnet'); pulled = true; }
        }
      }
      if (pulled) continue;
    }
    if (v === POWDER && N.some((n) => n >= 0 && (hot(g[n]) || g[n] === METAL && age[n])) && !N.some((n) => n >= 0 && g[n] === WATER) && R() < .12) { launch(i); continue; }
    if (v === CONFETTI) {
      if (N.some((n) => n >= 0 && (g[n] === STEAM || g[n] === FIRE || g[n] === SMOKE)) && up >= 0 && g[up] === E && R() < .5) { swap(i, up); continue; }
      if (R() < .55) continue;
      const k = R() < .4 && A >= 0 && g[A] === E ? A : dn; if (k >= 0 && g[k] === E) swap(i, k); continue;
    }
    if (powder(v)) {
      if (v === SEED && age[i] < 200) { const wet = N.some((n) => n >= 0 && (g[n] === WATER || g[n] === DEW || g[n] === MUD)), soil = dn >= 0 && (g[dn] === SAND || g[dn] === RAINBOW || g[dn] === PLANT || g[dn] === DIRT || g[dn] === MUD); if (soil && (wet || age[i])) { const w = N.find((n) => n >= 0 && (g[n] === WATER || g[n] === DEW)); if (w >= 0 && !age[i]) g[w] = E; g[i] = PLANT; age[i] = 90 + R() * 60; hear('boing', { vol: .2, rate: 1.6 }, 500); find('sprout'); continue; } }
      if ((v === SNOW || v === ASH || v === POPCORN) && R() < .4) continue;
      if ((v === SNOW || v === HAIL) && N.some((n) => n >= 0 && g[n] === WATER) && R() < .025) { g[i] = WATER; continue; }
      if (v === GLITTER || v === POPCORN) { sink(light); continue; }
      if (R() < .3 && dn >= 0 && (g[dn] === HONEY || g[dn] === SYRUP)) swap(i, dn);
      else sink((k) => light(k) || (runny(k) && v !== SNOW && v !== ASH));
    }
    // Liquids
    else if (v === OIL || v === VINEGAR || v === SOAP || v === DEW) {
      if (v === SOAP) {
        const w = N.find((n) => n >= 0 && (g[n] === WATER || g[n] === VINEGAR));
        if (w >= 0 && up >= 0 && g[up] === E && R() < .06) { put(up, FOAM, 80 + R() * 100); hear('bubbles', { vol: .3 }, 600); find('bubbles'); }
        const o = N.find((n) => n >= 0 && g[n] === OIL); if (o >= 0 && R() < .06) put(o, FOAM, 60 + R() * 60);
      }
      if ((v === VINEGAR || v === DEW) && N.some((n) => n >= 0 && hot(g[n]))) { put(i, STEAM, 80); continue; }
      if (!sink((k) => light(k) || (v !== OIL && k === OIL))) for (const k of [A, B]) if (k >= 0 && light(g[k])) { swap(i, k); break; }
    }
    else if (thick(v)) {
      if (v === MELTWAX) { if (age[i] > 1) age[i]--; else { put(i, WAX); continue; } }
      if (v === SLIME && N.some((n) => n >= 0 && g[n] === ICE) && R() < .02) { put(i, ICE); continue; }
      if (v === MUD && N.some((n) => n >= 0 && hot(g[n])) && R() < .04) { put(i, DIRT); continue; }
      if (v === JELLY && R() < .12) { if (sink(light)) continue; if (R() < .08 && A >= 0 && g[A] === E) swap(i, A); continue; }
      if (R() < (v === MUD ? .35 : v === SLIME ? .28 : .22)) {
        const was = dn >= 0 ? g[dn] : E;
        if (sink((k) => light(k) || runny(k))) { if (v === HONEY && was === WATER) find('honey'); }
        else if (R() < .12) for (const k of [A, B]) if (k >= 0 && light(g[k])) { swap(i, k); break; }
      }
    }
    else if (v === METAL) {
      age[i]--;
      for (const n of N) if (n >= 0) {
        if (g[n] === POWDER) launch(n);
        else if (g[n] === KERNEL) popCorn(n);
        else if (burns(g[n]) && R() < .2) put(n, FIRE, 60);
        else if (melts[g[n]] && R() < .1) put(n, melts[g[n]]);
        else if (g[n] === E && R() < .004) put(n, SPARKLE, 8 * 8 + 2);
      }
    }
    else if (v === BOLT) { if (age[i]) age[i]--; else g[i] = E; }
    else if (v === EMBER) {
      for (const n of N) if (n >= 0) {
        const m = g[n];
        if (m === WATER || m === DEW) { put(i, CHARCOAL); put(n, STEAM, 80); break; }
        if (m === KERNEL) popCorn(n);
        else if (m === CHARCOAL && R() < .02) put(n, EMBER, 180);
        else if (burns(m) && R() < .06) { put(n, FIRE, 60); }
        else if (m === WAX && R() < .08) { put(n, MELTWAX, 75); find('candle'); }
        else if (melts[m] && R() < .12) { put(n, melts[m]); if (m === ICE || m === SNOW) find('melt'); if (m === ICECREAM) find('icecream'); }
      }
      if (g[i] === EMBER) { if (up >= 0 && g[up] === E && R() < .03) put(up, R() < .4 ? SPARKS : SMOKE, 35); if (age[i] > 1 && R() < .08) age[i]--; else if (age[i] === 1) put(i, ASH); }
    }
    else if (v === SPARKS) {
      for (const n of N) if (n >= 0) {
        const m = g[n];
        if (m === POWDER) launch(n);
        else if (m === METAL && !age[n]) charge(n);
        else if (m === KERNEL) popCorn(n);
        else if (m === CHARCOAL) put(n, EMBER, 190);
        else if (burns(m) && R() < .25) put(n, FIRE, 60);
      }
      if (age[i] <= 1) { g[i] = E; continue; } age[i]--;
      const nx = x + ((R() * 3 | 0) - 1), ny = y + (R() < .45 ? -1 : 1);
      if (nx >= 0 && nx < W && ny >= 0 && ny < H && g[ny * W + nx] === E) swap(i, ny * W + nx);
    }
    else if (v === FOAM) {
      if (R() < .4 && age[i]) age[i]--;
      if (!age[i]) { g[i] = R() < .06 ? WATER : E; age[i] = 0; continue; }
      if (R() < .5) { if (dn >= 0 && g[dn] === E) swap(i, dn); else if (up >= 0 && (runny(g[up]) || powder(g[up]))) swap(i, up); else for (const k of [A, B]) if (k >= 0 && g[k] === E && R() < .3) { swap(i, k); break; } }
    }
    else if (v === SPARKLE) { if (R() < .55) { if (age[i] < 16) { g[i] = E; age[i] = 0; continue; } age[i] -= 8; } if (R() < .24 && dn >= 0 && g[dn] === E) swap(i, dn); }
    else if (v === ROCKET) { let j = i; for (let k = 0; k < 2; k++) { const n = j - W + (R() < .12 ? (R() < .5 ? 1 : -1) : 0); if (n >= 0 && (light(g[n]) || powder(g[n]) || g[n] === WATER)) { swap(j, n); if (light(g[j]) && R() < .8) put(j, SPARKLE, 5 * 8 + 1); j = n; } else { age[j] = 1; break; } } if (--age[j] < 1) burst(j); }
    else if (v === GRUB) grub(i, dn, up, A, B, N);
    else if (v === FISH) {
      const inWater = N.some((n) => n >= 0 && g[n] === WATER);
      if (inWater) find('fishreef');
      if (inWater && R() < .55) {
        const dir = (age[i] & 1) ? 1 : -1, nx = x + dir, ny = y + (R() < .25 ? (R() < .5 ? -1 : 1) : 0);
        if (nx >= 0 && nx < W && ny >= 0 && ny < H && g[ny * W + nx] === WATER) { swap(i, ny * W + nx); }
        else { age[i] ^= 1; if (up >= 0 && g[up] === WATER && R() < .4) swap(i, up); else if (dn >= 0 && g[dn] === WATER && R() < .4) swap(i, dn); }
      } else if (!inWater && dn >= 0 && light(g[dn])) swap(i, dn);
    }
    else if (v === WINGS) {
      if (R() < .45) {
        if (R() < .3 && age[i] > 1) age[i]--;
        const x2 = x + (R() * 3 | 0) - 1, y2 = y + (R() < (age[i] < 60 || y > H * .55 ? .75 : .47) ? -1 : 1);
        if (y2 < 0 && age[i] < 60) { g[i] = E; age[i] = 0; }
        else if (x2 >= 0 && x2 < W && y2 >= 0 && y2 < H) { const n = y2 * W + x2; if (light(g[n]) || g[n] === PLANT || g[n] === WATER || g[n] === FLOWER) swap(i, n); }
      }
    }
    else if (v === WATER) {
      const cold = N.some((n) => n >= 0 && (g[n] === ICE || g[n] === HAIL));
      if (cold && R() < .004) { g[i] = ICE; find('freeze'); continue; }
      const met = N.find((n) => n >= 0 && g[n] === METAL);
      if (met >= 0 && R() < .0015) { put(met, RUST); find('rust'); }
      if (dn >= 0 && g[dn] === OIL && R() < .5) { swap(i, dn); find('float'); continue; }
      if (!sink((k) => light(k) || k === OIL)) for (const k of [A, B]) if (k >= 0 && light(g[k])) { swap(i, k); break; }
    }
    else if (v === LAVA) {
      for (const n of N) if (n >= 0) {
        const m = g[n];
        if (m === ICE || m === SNOW || m === HAIL) { put(i, OBSIDIAN); put(n, STEAM, 90); hear('fire', { vol: .3 }, 900); find('obsidian'); break; }
        if (m === WATER || m === VINEGAR || m === DEW) { put(n, STEAM, 90); put(i, ROCK); hear('fire', { vol: .3 }, 900); find('steam'); break; }
        if (m === GRUB) { fly(n); continue; }
        if (m === KERNEL) { popCorn(n); continue; }
        if (m === CLAY) { put(n, BRICK); find('pottery'); continue; }
        if (m === WAX) { put(n, MELTWAX, 80); find('candle'); continue; }
        if (melts[m]) { put(n, melts[m]); if (m === ICECREAM) find('icecream'); else find('melt'); }
        else if (burns(m) && R() < .2) { g[n] = FIRE; age[n] = 60; }
        else if ((m === SAND || m === RAINBOW) && R() < .004) { put(n, R() < .3 ? LAVA : GLASS); find('glass'); }
      }
      if (g[i] === LAVA && R() < .35 && !sink(light)) for (const k of [A, B]) if (k >= 0 && light(g[k])) { swap(i, k); break; }
      if (up >= 0 && !g[up] && R() < .004) { g[up] = FIRE; age[up] = 20; }
    }
    else if (v === FIRE) {
      for (const n of N) if (n >= 0) {
        const m = g[n];
        if (m === GRUB) fly(n);
        else if (m === KERNEL) popCorn(n);
        else if (m === WAX && R() < .2) { put(n, MELTWAX, 80); find('candle'); }
        else if (m === CLAY && R() < .08) { put(n, BRICK); find('pottery'); }
        else if (burns(m) && R() < (m === WOOD ? .025 : m === OIL ? .3 : .12)) {
          if (m === WOOD && R() < .25) put(n, CHARCOAL);
          else { g[n] = FIRE; age[n] = m === WOOD ? 90 : m === OIL ? 70 : 40; }
          hear('fire', { vol: .25 }, 1500); if (m === WOOD) find('charcoal');
        }
        else if (melts[m] && R() < .3) { put(n, melts[m]); if (m === ICECREAM) find('icecream'); else find('melt'); }
        else if (m === WATER || m === DEW) { g[n] = STEAM; age[n] = 80; age[i] = 0; }
      }
      if (age[i] <= 1) { g[i] = R() < .4 ? SMOKE : E; age[i] = 50; }
      else { age[i]--; if (up >= 0 && g[up] === E && R() < .35) { if (R() < .3) { g[up] = FIRE; age[up] = age[i] * .5; } else swap(i, up); } }
    }
    else if (v === STEAM || v === SMOKE) {
      if (R() < .1 && age[i]) age[i]--;
      if (!age[i]) { if (v === STEAM && R() < .7) { g[i] = y < H * .22 && R() < .3 ? CLOUD : WATER; if (g[i] === WATER) find('rain'); else find('cloudrain'); } else g[i] = E; continue; }
      const k = R() < .6 ? up : R() < .5 ? A : B; if (k >= 0 && g[k] === E) swap(i, k);
    }
    else if (v === PLANT && age[i] > 1 && R() < .12) {
      const drift = R() < .62 ? up : up >= 0 && R() < .5 ? (x ? up - 1 : -1) : (x < W - 1 ? up + 1 : -1);
      if (drift >= 0 && (g[drift] === E || g[drift] === WATER || g[drift] === DEW)) {
        g[drift] = PLANT; age[drift] = age[i] - 1 - R() * 4; if (R() < .82) age[i] = 1; stamp[drift] = 1;
        if (age[drift] < 60 && R() < .08) {
          age[drift] = 1;
          for (const [a, b] of [[0, -1], [1, 0], [-1, 0], [0, 1]]) { const n = drift + a + b * W; if (n >= 0 && n < W * H && g[n] === E) { if (R() < .5) { g[n] = FLOWER; age[n] = (R() * 4) | 0; find('bloom'); } else { g[n] = SEED; age[n] = 255; } } }
        }
      } else age[i]--;
    }
    else if (v === PLANT && age[i] <= 1 && up >= 0 && (g[up] === WATER || g[up] === DEW) && R() < .02) { g[up] = PLANT; age[up] = 14; }
  }
}

function grub(i, dn, up, A, B, N) {
  if (N.some((n) => n >= 0 && hot(g[n]))) return fly(i);
  const leaf = N.find((n) => n >= 0 && (g[n] === PLANT || g[n] === MOSS || g[n] === VINE || g[n] === FLOWER));
  if (up >= 0 && (runny(g[up]) || powder(g[up])) && R() < .5) return swap(i, up);
  if (leaf >= 0 && R() < .07) { put(leaf, E); swap(i, leaf); hear('eat', { vol: .15, rate: 1.8 }, 700); if (++age[leaf] > 13) { fly(leaf); find('flutter'); } return; }
  if (leaf < 0 && dn >= 0 && light(g[dn])) return swap(i, dn);
  if (R() < .1) { const d = tick >> 7 & 1 ? 1 : -1, x = i % W, k = i + (i % 7 < 1 ? -d : d); if (x < 1 || x > W - 2) return; if (light(g[k])) swap(i, k); else if (up >= 0 && light(g[k - W])) swap(i, k - W); }
}

let boltAt = 0;
function pour() {
  if (!at) return;
  if (tool === BOLT) { if (tick - boltAt > 9) { boltAt = tick; strike(Math.max(1, Math.min(W - 2, at[0])), Math.min(H - 1, at[1])); } return; }
  const isSolid = solidBrush.has(tool), n = isSolid ? 1 : .22, few = tool === SEED || tool === GRUB || tool === WINGS || tool === FISH, r = few || tool === METAL ? 2 : 4;
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const X = Math.round(at[0]) + x, Y = Math.round(at[1]) + y;
    if (x * x + y * y > r * r || X < 0 || Y < 0 || X >= W || Y >= H || R() > (few ? .04 : n)) continue;
    const i = Y * W + X;
    if (tool !== E && g[i] && !(light(g[i])) && !(tool === FISH && g[i] === WATER)) continue;
    g[i] = tool;
    age[i] = tool === FIRE ? 50
      : tool === EMBER ? 220
      : tool === SPARKS ? 22
      : tool === STEAM || tool === SMOKE ? 90
      : tool === FOAM ? 110
      : tool === WINGS ? 255
      : tool === FISH ? (R() < .5 ? 1 : 0)
      : tool === RAINBOW || tool === GLITTER || tool === CONFETTI ? (tick >> 3) & 7
      : tool === FLOWER ? ((X + Y + tick) & 3)
      : 0;
  }
}

function paint() {
  const d = img.data;
  for (let i = 0; i < W * H; i++) {
    const v = g[i], p = v === METAL && age[i] ? RGB[BOLT] : RGB[v];
    const k = p[
      v === RAINBOW || v === SPARKLE || v === GLITTER || v === CONFETTI ? (v === GLITTER ? ((age[i] + (tick >> 2) + i) & 7) : age[i] & 7)
      : v === WINGS ? ((tick >> 3) + i) & 3
      : v === FLOWER ? age[i] & 3
      : v === FIRE || v === SPARKS || (v === LAVA && R() < .04) || (v === EMBER && R() < .08) ? (R() * p.length) | 0
      : (i * 7 + (i >> 5)) % p.length
    ];
    d[i * 4] = k[0]; d[i * 4 + 1] = k[1]; d[i * 4 + 2] = k[2]; d[i * 4 + 3] = 255;
  }
  c.putImageData(img, 0, 0);
}

const to = (x, y) => [x / cv.clientWidth * W, y / cv.clientHeight * H];
drag(cv, {
  down(x, y) { at = to(x, y); if (SOUND[tool]) hear(SOUND[tool], { vol: .35, rate: rnd(.9, 1.15) }, 90); pour(); },
  move(x, y) { const n = to(x, y), a = at, k = Math.ceil(Math.hypot(n[0] - a[0], n[1] - a[1]) / 3); for (let i = 1; i <= k; i++) { at = [a[0] + (n[0] - a[0]) * i / k, a[1] + (n[1] - a[1]) * i / k]; if (k > 1 && tool !== BOLT) pour(); } if (SOUND[tool]) hear(SOUND[tool], { vol: .14, rate: rnd(.9, 1.2) }, 340); },
  up() { at = null; },
});
// a little scene to begin with
for (let x = 0; x < W; x++) { const y = H - 8 - Math.round(Math.sin(x * .05) * 5 + Math.sin(x * .13) * 2); for (let k = Math.max(0, y); k < H; k++) g[k * W + x] = SAND; }
for (let i = 0; i < 9; i++) g[(H >> 1) * W + Math.floor(rnd(10, W - 10))] = SEED;
let last = 0; (function loop(t) { if (!document.hidden && t - last > 15) { last = t; pour(); step(); paint(); } requestAnimationFrame(loop); })(0);
