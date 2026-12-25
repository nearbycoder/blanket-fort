const T = Math.PI * 2;
export const dot = (c, x, y, r, f, r2 = r, a = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, r), Math.max(0, r2), a, 0, T); c.fill(); }, line = (c, w, col, ...p) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); }, box = (c, x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
export const face = (c, x, y, s, t, open = 0, col = '#3a1a2a') => { const b = (t * .6 + x) % 3 < .1; for (const d of [-1, 1]) { if (b) line(c, s * .1, col, x + d * s * .5 - s * .12, y, x + d * s * .5 + s * .12, y); else dot(c, x + d * s * .5, y, s * .12, col); dot(c, x + d * s * .82, y + s * .28, s * .15, '#ff7a9a66', s * .1); } if (open > .05) dot(c, x, y + s * .36, s * .2, col, s * (.08 + open * .28)); else { c.strokeStyle = col; c.lineWidth = s * .09; c.lineCap = 'round'; c.beginPath(); c.arc(x, y + s * .22, s * .2, .3, 2.84); c.stroke(); } };
// tunes everybody knows, all of them old enough to belong to nobody
export const TUNES = {
  mary: ['Mary had a little lamb', 'EDCDEEEDDDEGGEDCDEEEEDDEDC'],
  twinkle: ['Twinkle twinkle', 'CCGGAAGFFEEDDC'],
  joy: ['Ode to Joy', 'EEFGGFEDCCDEEDDEEFGGFEDCCDEDCC'],
  frere: ['Frere Jacques', 'CDECCDECEFGEFGGAGFECGGAGFECCGC'],
  row: ['Row your boat', 'CCCDEDEFGAAAGGGEEEDDDCCC'],
  bridge: ['London Bridge', 'GAGFEFGDEFGGAGFEFGDFEC'],
  oldmac: ['Old MacDonald', 'CCCGAAGEEDDC'],
  jingle: ['Jingle Bells', 'EEEEEEGCDEFFFFFEEEEDDEDG'],
  hotcross: ['Hot Cross Buns', 'EDCEDCCCCDDDEDC'],
  rain: ['Rain, rain, go away', 'GEGGEGGEGGAGGE'],
  susanna: ['Oh! Susanna', 'CDEGGAGECDDEDC'],
  camptown: ['Camptown Races', 'GGEGAGEDED'],
  grace: ['Amazing Grace', 'GCEGECAG'],
  auld: ['Auld Lang Syne', 'GCCCEDCDEDCGA'],
  rosie: ["Ring-a-Ring o' Roses", 'GGAGECGGAGEC'],
};
export const BOTTLE_TUNES = ['twinkle', 'mary', 'joy', 'frere', 'row', 'bridge', 'oldmac', 'jingle', 'hotcross'];
export const STRING_TUNES = ['mary', 'oldmac', 'hotcross', 'rain', 'susanna', 'camptown', 'grace', 'auld', 'rosie'];
export const OOO_TUNES = ['twinkle', 'joy', 'mary', 'frere', 'row', 'bridge', 'jingle', 'oldmac', 'susanna'];
