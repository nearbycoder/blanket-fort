// Moons and dwarf planets, biggest first. km is how wide, home is what it goes round, g is how hard it pulls compared with Earth
export const LITTLE = {
  Ganymede: { km: 5268, home: 'Jupiter', c: ['#cbbba6', '#6f6255'], g: .146, note: 'The biggest moon there is. It is even wider than the planet Mercury.' },
  Titan: { km: 5150, home: 'Saturn', c: ['#f6c561', '#b5762a'], g: .138, note: 'The only moon with thick air. It has rivers, lakes and rain, but the rain is made of the same stuff as cooker gas. If you strapped wings to your arms here, you really could fly.' },
  Callisto: { km: 4821, home: 'Jupiter', c: ['#9a8a76', '#4c4238'], g: .126, note: 'Covered in more craters than almost anything else. Nothing much has happened here for billions of years, and every bump still shows.' },
  Io: { km: 3643, home: 'Jupiter', c: ['#fbe36a', '#d08f2a'], g: .183, note: 'It looks like a pizza. It has hundreds of volcanoes, more than anywhere else we know, and some of them throw stuff right up into space.' },
  'The Moon': { km: 3474, home: 'Earth', c: ['#f0eee6', '#a5a39b'], g: .165, note: 'Ours. Twelve people have walked on it. There is no wind to blow their footprints away, so they are still there.' },
  Europa: { km: 3122, home: 'Jupiter', c: ['#f4ecdc', '#b8a78c'], g: .134, note: 'A ball of smooth, cracked ice. There is probably a sea hidden underneath, with more water in it than all the seas on Earth.' },
  Triton: { km: 2707, home: 'Neptune', c: ['#f6d8d2', '#a8a0a8'], g: .08, note: 'It goes round Neptune backwards. It is one of the coldest places ever measured, and it still has fountains.' },
  Pluto: { km: 2377, home: '', c: ['#efd6b4', '#9a6b48'], g: .063, note: 'A dwarf planet with a huge pale heart on it, made of ice. It takes 248 years to go round the Sun once. It has five moons of its own.' },
  Eris: { km: 2326, home: '', c: ['#ffffff', '#b9bcc8'], g: .084, note: 'A dwarf planet so far away that one trip round the Sun takes more than 500 years. Finding it is what made people think again about Pluto.' },
  Haumea: { km: 1600, home: '', c: ['#f1eff2', '#a9a5b5'], note: 'A dwarf planet that spins once every four hours. It goes so fast that it has stretched into the shape of an egg. It has a ring as well.' },
  Titania: { km: 1577, home: 'Uranus', c: ['#d8ccc4', '#8b7c76'], note: 'The biggest moon of Uranus, named after the Queen of the Fairies in a play. Most of the moons of Uranus are named after people in plays by William Shakespeare.' },
  Iapetus: { km: 1469, home: 'Saturn', c: ['#efe6d6', '#a89a86'], note: 'One half is as white as snow and the other half is as dark as soot. It has a ridge round its middle, like a walnut.' },
  Makemake: { km: 1430, home: '', c: ['#e8a98a', '#9a5a46'], note: 'A dwarf planet found just after Easter in 2005. Until it got its real name, the people who found it called it Easterbunny. We are very proud.' },
  Charon: { km: 1212, home: 'Pluto', c: ['#cfcac6', '#7d7876'], note: 'Half as wide as Pluto. The two of them always keep the same side facing each other, like people dancing.' },
  Ceres: { km: 940, home: '', c: ['#a8a29a', '#56524c'], g: .029, note: 'A dwarf planet, and the biggest thing in the asteroid belt between Mars and Jupiter. Its shiny white spots are salt.' },
  Enceladus: { km: 504, home: 'Saturn', c: ['#ffffff', '#b9d8ea'], g: .0115, note: 'Tiny, and as bright as fresh snow. It squirts fountains of ice out of its bottom, and they turn into one of the rings of Saturn.' },
  Miranda: { km: 472, home: 'Uranus', c: ['#d6d8da', '#85888e'], note: 'It looks as if somebody took it to bits and put it back together in the wrong order. It has one of the tallest cliffs we know about.' },
  Mimas: { km: 396, home: 'Saturn', c: ['#dcdad4', '#8c8a84'], note: 'It has one crater so big that the whole moon looks like an eyeball.' },
  Phobos: { km: 22, home: 'Mars', c: ['#b09a86', '#5e4e42'], note: 'A lump of rock shaped like a potato. It goes round Mars three times every day. You could walk across it in an afternoon, very carefully.' },
};
const disc = (c, x, y, a, b = a, q = 0) => { c.beginPath(); c.ellipse(x, y, a, b, q, 0, 7); c.fill(); }, line = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
const holes = (c, n, seed, dark = '#0003', size = .13) => { for (let i = 0; i < n; i++) { const a = i * 2.4 + seed, d = Math.sqrt((i + .5) / n) * .92, s = size * (.45 + ((i * 7 + seed * 3) % 5) / 5); c.fillStyle = dark; disc(c, Math.cos(a) * d, Math.sin(a) * d, s); c.fillStyle = '#fff3'; disc(c, Math.cos(a) * d + s * .2, Math.sin(a) * d + s * .22, s * .72); } };
// Each one is drawn in a circle one unit across from the middle to the edge
const MARKS = {
  Ganymede(c) { c.fillStyle = '#5c503f88'; disc(c, -.35, -.3, .5, .38, .5); disc(c, .45, .35, .42, .3, -.4); c.strokeStyle = '#e9dfcf99'; c.lineWidth = .05; line(c, [[-.9, .3], [-.1, .05], [.9, -.35]]); line(c, [[-.7, .6], [.1, .25], [.95, .05]]); c.fillStyle = '#fff'; disc(c, .2, -.45, .07); disc(c, -.4, .55, .06); },
  Titan(c) { c.fillStyle = '#8a551a55'; disc(c, .1, .1, .7, .22, -.15); disc(c, -.3, -.4, .4, .14); c.strokeStyle = '#ffe9b0aa'; c.lineWidth = .07; c.beginPath(); c.arc(0, 0, .95, 0, 7); c.stroke(); },
  Callisto(c) { holes(c, 34, 1, '#2a231c77', .11); c.fillStyle = '#efe6d8'; for (let i = 0; i < 12; i++) disc(c, Math.cos(i * 2.1) * (.2 + i * .06), Math.sin(i * 2.1) * (.2 + i * .06), .03); },
  Io(c, t) { c.fillStyle = '#e8702a99'; for (let i = 0; i < 9; i++) disc(c, Math.cos(i * 2.4) * (.25 + i * .07), Math.sin(i * 2.4) * (.25 + i * .07), .13, .1); c.fillStyle = '#5a2a1a'; for (let i = 0; i < 9; i++) disc(c, Math.cos(i * 2.4) * (.25 + i * .07), Math.sin(i * 2.4) * (.25 + i * .07), .05); c.fillStyle = '#fff6'; disc(c, .3, -.6, .3, .15, .3); },
  'The Moon'(c) { c.fillStyle = '#8d8b8488'; disc(c, -.35, -.35, .3, .26); disc(c, .1, -.4, .22, .2); disc(c, .4, -.1, .22, .24); disc(c, -.5, .1, .25, .35); c.fillStyle = '#fff'; disc(c, -.1, .65, .08); c.strokeStyle = '#fff8'; c.lineWidth = .03; for (let i = 0; i < 7; i++) line(c, [[-.1, .65], [-.1 + Math.cos(i * .9) * .4, .65 + Math.sin(i * .9) * .4]]); },
  Europa(c) { c.strokeStyle = '#a0562fbb'; c.lineWidth = .035; [[[-1, -.2], [-.2, .1], [.9, -.4]], [[-.6, -.8], [.1, .1], [.4, .9]], [[-.9, .5], [0, .2], [1, .3]], [[.7, -.7], [.1, -.1], [-.5, .8]], [[-.3, -1], [-.4, 0], [-.1, 1]]].forEach((p) => line(c, p)); },
  Triton(c) { c.fillStyle = '#7fa8a899'; c.fillRect(-1, -1, 2, .8); c.fillStyle = '#3c323a88'; for (let i = 0; i < 6; i++) disc(c, -.6 + i * .25, .2 + (i * 5 % 4) * .16, .14, .035, -.4); },
  Pluto(c) { c.fillStyle = '#6a3f2999'; disc(c, -.6, .25, .5, .24, .1); disc(c, .8, .3, .3, .2); c.fillStyle = '#fff6e6'; c.beginPath(); c.moveTo(.12, .75); c.bezierCurveTo(-.7, .3, -.4, -.3, .1, .05); c.bezierCurveTo(.6, -.35, .95, .25, .12, .75); c.fill(); },
  Eris(c) { c.fillStyle = '#c9ccd866'; disc(c, .3, .3, .4, .25); disc(c, -.4, -.2, .3, .2); },
  Haumea(c) { c.fillStyle = '#c0705a77'; disc(c, .35, .1, .28, .3); },
  Titania(c) { holes(c, 13, 3); c.strokeStyle = '#6a5a5499'; c.lineWidth = .05; line(c, [[-.2, -.9], [.2, -.2], [.1, .5], [.5, .9]]); },
  Iapetus(c) { c.fillStyle = '#3a2a20dd'; c.beginPath(); c.moveTo(-1.1, -1); c.quadraticCurveTo(.5, 0, -1.1, 1); c.fill(); c.strokeStyle = '#6a5a48'; c.lineWidth = .06; line(c, [[-1, 0], [1, 0]]); holes(c, 8, 5); },
  Makemake(c) { c.fillStyle = '#6a2f2a55'; disc(c, -.2, .3, .5, .25, .2); c.fillStyle = '#ffe0cf88'; disc(c, .3, -.4, .35, .2); },
  Charon(c) { c.fillStyle = '#8a4a3a99'; disc(c, 0, -.85, .5, .3); c.strokeStyle = '#5a5552'; c.lineWidth = .05; line(c, [[-1, .1], [-.3, 0], [.3, .12], [1, 0]]); holes(c, 8, 2); },
  Ceres(c) { holes(c, 18, 4); c.fillStyle = '#fff'; disc(c, .2, -.15, .09); disc(c, .36, -.1, .05); },
  Enceladus(c) { c.strokeStyle = '#6ab8d8'; c.lineWidth = .04; [-.3, -.1, .1, .3].forEach((x) => line(c, [[x - .1, .6], [x, .78], [x + .05, .95]])); line(c, [[-.8, -.2], [0, -.35], [.8, 0]]); },
  Miranda(c) { c.strokeStyle = '#5a5e66aa'; c.lineWidth = .05; [.15, .27, .39].forEach((k) => c.strokeRect(-.2 - k, .1 - k, k * 2, k * 1.7)); [.2, .34].forEach((k) => { c.beginPath(); c.ellipse(.6, -.4, k, k * 1.4, .4, 0, 7); c.stroke(); }); holes(c, 7, 1); },
  Mimas(c) { holes(c, 12, 2); c.fillStyle = '#6a6862'; disc(c, .3, -.15, .38); c.fillStyle = '#c4c2bb'; disc(c, .33, -.12, .31); c.fillStyle = '#77756e'; disc(c, .33, -.12, .08); },
  Phobos(c) { holes(c, 6, 1); },
};
export function globe(c, n, x, y, r, t = 0) {
  const { c: [a, b] } = LITTLE[n]; c.save(); c.translate(x, y); if (n === 'Enceladus' && r > 3) { c.strokeStyle = '#d8f4ff'; c.lineWidth = Math.max(1, r * .06); for (let i = -2; i < 3; i++) { c.globalAlpha = .35 + .35 * Math.sin(t * 5 + i * 2); c.beginPath(); c.moveTo(i * r * .14, r * .9); c.lineTo(i * r * .3, r * (1.7 + .2 * Math.sin(t * 3 + i))); c.stroke(); } c.globalAlpha = 1; }
  if (n === 'Haumea') { c.strokeStyle = '#ffffff77'; c.lineWidth = Math.max(1, r * .05); c.beginPath(); c.ellipse(0, 0, r * 1.9, r * .4, -.2, Math.PI, 0); c.stroke(); } c.save(); c.scale(r, r); if (n === 'Haumea') { c.rotate(t * .8); c.scale(1.28, .72); } if (n === 'Phobos') c.scale(1.2, .85);
  const g = c.createRadialGradient(-.4, -.4, .1, 0, 0, 1.1); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); if (r > 6) { c.clip(); MARKS[n](c, t); const s = c.createRadialGradient(-.35, -.35, .5, 0, 0, 1.15); s.addColorStop(0, '#0000'); s.addColorStop(1, '#0008'); c.fillStyle = s; c.fillRect(-1, -1, 2, 2); } c.restore();
  if (n === 'Haumea') { c.strokeStyle = '#ffffffaa'; c.lineWidth = Math.max(1, r * .05); c.beginPath(); c.ellipse(0, 0, r * 1.9, r * .4, -.2, 0, Math.PI); c.stroke(); } c.restore();
}
// Places to jump. g is compared with Earth, sky and ground are colours, say is what happens
export const JUMPS = [
  { n: 'Earth', g: 1, sky: ['#5ab8f0', '#d8f4ff'], land: '#6cc05f', say: 'A good jump. Up and straight back down again, as usual.' },
  { n: 'The Moon', g: .165, sky: ['#05060f', '#1a1c30'], land: '#b9b7af', say: 'Your feet went as high as the top of a tall grown-up.' },
  { n: 'Mars', g: .38, sky: ['#d8a27a', '#f2cfa8'], land: '#b5532f', say: 'You could jump clean over a kitchen table.' },
  { n: 'Mercury', g: .38, sky: ['#05060f', '#1c1712'], land: '#8d8378', say: 'Just the same as Mars, but much too hot to stop for a picnic.' },
  { n: 'Venus', g: .91, sky: ['#d89a3a', '#f8dc90'], land: '#a8682f', say: 'Nearly the same as home. Do not hang about, though. It is hotter than an oven.' },
  { n: 'Io', g: .183, sky: ['#05060f', '#2a200a'], land: '#e0b83a', say: 'High enough to look over a garden fence. Mind the volcanoes.' },
  { n: 'Titan', g: .138, sky: ['#c9822a', '#f0b85a'], land: '#7a4e22', say: 'The air is so thick here that you would float down even more slowly than this.' },
  { n: 'Pluto', g: .063, sky: ['#05060f', '#1a2a4a'], land: '#d8bc98', say: 'Higher than a double-decker bus.' },
  { n: 'Ceres', g: .029, sky: ['#05060f', '#15151c'], land: '#77726a', say: 'Right up to the chimney of a house. You had time to sing a whole song.' },
  { n: 'Enceladus', g: .0115, sky: ['#05060f', '#0c2a3a'], land: '#eaf6fc', say: 'As high as a block of flats. We had time for a biscuit while we waited for you.' },
  { n: 'Neptune', g: 1.14, sky: ['#2448b8', '#7fa4f7'], land: '#5f86ec', say: 'It has no ground at all, so we lent you a cloud. You feel a bit heavy here.' },
  { n: 'Jupiter', g: 2.53, sky: ['#b97f4e', '#f6dcb4'], land: '#e8b987', say: 'Hardly a hop. Everything weighs more than twice as much here. There is no ground either, so that was a cloud.' },
];
