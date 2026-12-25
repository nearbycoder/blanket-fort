// A model is a sheet and a list of folds. Folds are real: a line, and which side of it moves.
//   fold: [x1, y1, x2, y2]   the crease
//   side: [x, y]             a point on the side that moves
//   how: 'over' (towards you), 'behind', or 'tuck' (slides in on top of the first so many layers: under)
//   top: how many layers move, counted from the top ('half' for the front half). Left out: all of them.
//   both: the same fold mirrored left to right happens at the same time. own: each of the two only moves paper on its own side
//   turn: turn the paper over. crease: fold and open again. spin: turn the paper round by this much
// Square paper runs from -1 to 1. A diamond is a square stood on its corner.
import { MORE } from './more.js';
const diamond = [[0, -1], [1, 0], [0, 1], [-1, 0]], a4 = [[-.72, -1], [.72, -1], [.72, 1], [-.72, 1]], S = .5858, Q = .4142;
const box = [[-.9, -.9], [.9, -.9], [.9, .9], [-.9, .9]];
export const CATS = [
  ['all', 'All'],
  ['animals', 'Animals'],
  ['planes', 'Planes & boats'],
  ['nature', 'Flowers & nature'],
  ['wear', 'Hats & clothes'],
  ['gifts', 'Notes & toys'],
];
const eyes = (c, x, y, r = .06) => { for (const s of [-1, 1]) { c.fillStyle = '#1d2350'; c.beginPath(); c.ellipse(x * s, y, r, r * 1.25, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x * s + r * .35, y - r * .4, r * .36, 0, 7); c.fill(); } };
const line = (c, w = .03) => { c.strokeStyle = '#1d2350'; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); };
export const MODELS = {
  dog: { name: 'Dog', cat: 'animals', hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Start with a square, corner at the top. Fold the top corner right down to the bottom corner.' },
    { fold: [.4, 0, 1.1, .49], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners down. Those are floppy ears.' },
    { fold: [-1, .76, 1, .76], side: [0, 1], how: 'over', say: 'Fold the bottom tip up a little for a nose.' },
    { say: 'Draw a face. Your dog is ready for a walk.', done: true }], face(c) { eyes(c, .17, .3); c.fillStyle = '#1d2350'; c.beginPath(); c.ellipse(0, .62, .09, .065, 0, 0, 7); c.fill(); line(c); c.moveTo(-.13, .7); c.quadraticCurveTo(-.05, .77, 0, .69); c.quadraticCurveTo(.05, .77, .13, .7); c.stroke(); } },
  cat: { name: 'Cat', cat: 'animals', hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to meet it. Now you have a mountain.' },
    { fold: [-1, -.55, 1, -.55], side: [0, -1], how: 'over', say: 'Fold the top of the mountain down.' },
    { fold: [.2, 0, 1.2, -.75], side: [1, 0], how: 'over', both: true, say: 'Fold both bottom corners up. They stick out past the top. Ears!' },
    { turn: true, say: 'Turn the whole thing over.' },
    { say: 'Draw a face with plenty of whiskers.', done: true }], face(c) { eyes(c, .19, -.36); c.fillStyle = '#ff7aa8'; c.beginPath(); c.moveTo(-.05, -.24); c.lineTo(.05, -.24); c.lineTo(0, -.18); c.fill(); line(c, .02); c.moveTo(0, -.18); c.quadraticCurveTo(-.05, -.1, -.11, -.15); c.moveTo(0, -.18); c.quadraticCurveTo(.05, -.1, .11, -.15); for (const s of [-1, 1]) for (const d of [-.04, .03]) { c.moveTo(s * .24, -.2 + d * .4); c.lineTo(s * .5, -.2 + d * 1.6); } c.stroke(); } },
  tulip: { name: 'Tulip', cat: 'nature', tall: true, hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to the top.' },
    { fold: [.14, 0, 1.14, -.78], side: [1, 0], how: 'over', both: true, say: 'Fold the two bottom corners up, leaning outwards. Now there are three petals.' },
    { fold: [-1, -.09, 1, -.09], side: [0, 1], how: 'behind', say: 'Fold the flat bottom edge behind, just a little.' },
    { say: 'Make a whole bunch and stick them on green straws.', done: true }], under(c) { c.strokeStyle = '#3fb85a'; c.lineWidth = .06; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -.05); c.quadraticCurveTo(.05, .5, 0, .98); c.stroke(); c.fillStyle = '#3fb85a'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(.01, .8); c.quadraticCurveTo(s * .4, .7, s * .42, .3); c.quadraticCurveTo(s * .1, .45, .01, .8); c.fill(); } } },
  whale: { name: 'Whale', cat: 'animals', hard: 'Medium', paper: diamond, steps: [
    { crease: true, fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Fold the paper in half, then open it again. The crease will help you.' },
    { fold: [-1, 0, 1, -.8284], side: [0, -1], how: 'over', say: 'Fold the top left edge down so it lies along the crease.' },
    { fold: [-1, 0, 1, .8284], side: [0, 1], how: 'over', say: 'Do the same with the bottom left edge.' },
    { fold: [Q, -1, Q, 1], side: [1, 0], how: 'over', say: 'Fold the pointy right end in, to make a blunt whale nose.' },
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'behind', say: 'Fold the whole thing in half, bottom half behind.' },
    { fold: [-.65, 0, -.85, -.15], side: [-1, 0], how: 'over', say: 'Fold the thin end up. That is a tail.' },
    { say: 'Draw an eye and a smile. It weighs less than a real one.', done: true }], face(c) { c.fillStyle = '#1d2350'; c.beginPath(); c.arc(.2, -.2, .035, 0, 7); c.fill(); line(c, .025); c.moveTo(.4, -.12); c.quadraticCurveTo(.28, -.05, .16, -.1); c.stroke(); c.strokeStyle = '#8fe4ff'; c.lineWidth = .035; c.beginPath(); c.moveTo(.2, -.54); c.quadraticCurveTo(.18, -.75, .06, -.76); c.moveTo(.2, -.54); c.quadraticCurveTo(.22, -.78, .36, -.76); c.stroke(); } },
  heart: { name: 'Heart', cat: 'gifts', hard: 'Medium', paper: diamond, same: true, steps: [
    { fold: [-1, -.5, 1, -.5], side: [0, -1], how: 'over', say: 'Paper with the same colour on both sides is best for this one. Fold the top corner down to the middle.' },
    { fold: [-1, .25, 1, .25], side: [0, 1], how: 'over', say: 'Fold the bottom corner all the way up to the top edge.' },
    { fold: [0, .25, 1, -.75], side: [1, .1], how: 'over', both: true, say: 'Fold both sides up, so they meet in the middle.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [0, -.62, 1, -.62], side: [.2, -1], how: 'behind', say: 'Fold the two top points behind.' },
    { fold: [.62, -1, .62, 1], side: [1, -.2], how: 'behind', both: true, say: 'Fold the two side points behind as well.' },
    { say: 'Write something kind on it and leave it on a pillow.', done: true }] },
  cup: { name: 'Cup', cat: 'wear', hard: 'Medium', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to the top.' },
    { fold: [Q, -S, .2929, -.2929], side: [1, 0], how: 'over', say: 'Fold the right corner across to touch the left edge.' },
    { fold: [-Q, -S, -.2929, -.2929], side: [-1, 0], how: 'over', say: 'Fold the left corner across to touch the right edge.' },
    { fold: [-1, -S, 1, -S], side: [0, -1], how: 'behind', top: 'back', say: 'There are two flaps at the top. Fold the back one behind.' },
    { fold: [-1, -S, 1, -S], side: [0, -1], how: 'over', say: 'Fold the front one down over the front.' },
    { say: 'Squeeze the sides and it pops open. It really does hold water, for one quick drink.', done: true }] },
  hat: { name: 'Party hat', cat: 'wear', hard: 'Easy', paper: a4, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Use a big sheet, like newspaper. Fold the top half down over the bottom half.' },
    { fold: [0, 0, 1, 1], side: [.72, 0], how: 'over', both: true, say: 'Fold the two top corners down so they meet in the middle.' },
    { fold: [-1, .74, 1, .74], side: [0, 1], how: 'over', top: 1, say: 'Fold the front strip up.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [-1, .74, 1, .74], side: [0, 1], how: 'over', say: 'Fold the other strip up too.' },
    { say: 'Open it out and pop it on your head. You are in charge now.', done: true }], face(c) { for (let i = 0; i < 9; i++) { c.fillStyle = ['#ff5f7a', '#ffd23a', '#3fc8e8'][i % 3]; c.beginPath(); c.arc([0, -.13, .14, -.26, 0, .27, -.1, .12, 0][i], [.16, .3, .32, .43, .42, .44, .5, .51, .3][i], .032, 0, 7); c.fill(); } } },
  dart: { name: 'Dart plane', cat: 'planes', hard: 'Medium', paper: a4, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Fold the sheet in half the long way, then open it again.' },
    { fold: [0, -1, 1, 0], side: [.72, -1], how: 'over', both: true, say: 'Fold the two top corners in to the middle line.' },
    { fold: [0, -1, .72, .738], side: [.72, -.28], how: 'over', both: true, say: 'Fold the slanted edges in to the middle as well. It gets pointier.' },
    { fold: [0, -1, 0, 1], side: [.5, 0], how: 'behind', say: 'Fold it in half, right side behind.' },
    { fold: [0, -1, -.2, 1], side: [-.6, .5], how: 'over', top: 'half', say: 'Fold the front wing down over the edge.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [0, -1, .2, 1], side: [.6, .5], how: 'over', say: 'Fold the other wing down to match. Press every crease hard.' },
    { say: 'Open the wings flat. Throw it gently, pointing up just a bit.', done: true }],
    end(c, look) { c.rotate(.6); const w = (s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, -1); c.lineTo(s * .78, .8); c.lineTo(s * .06, .8); c.closePath(); c.fill(); }; c.save(); c.shadowColor = '#0a083a70'; c.shadowBlur = 26; c.shadowOffsetY = 26; w(1, look.front); w(-1, look.front); c.restore(); w(1, look.front); w(-1, look.front); c.fillStyle = '#ffffff50'; c.beginPath(); c.moveTo(0, -1); c.lineTo(-.78, .8); c.lineTo(-.3, .8); c.fill(); c.fillStyle = look.back; c.beginPath(); c.moveTo(0, -1); c.lineTo(.07, .86); c.lineTo(-.07, .86); c.fill(); c.strokeStyle = '#1d235040'; c.lineWidth = .014; c.beginPath(); c.moveTo(0, -1); c.lineTo(0, .86); c.stroke(); } },
  envelope: { name: 'Tiny envelope', cat: 'gifts', hard: 'Easy', paper: diamond, steps: [
    { fold: [.5, -1, .5, 1], side: [1, 0], how: 'over', both: true, say: 'Corner at the top. Fold both side corners in to the middle.' },
    { fold: [-1, .42, 1, .42], side: [0, 1], how: 'over', say: 'Fold the bottom corner up, a little past the middle.' },
    { fold: [-1, -.42, 1, -.42], side: [0, -1], how: 'over', say: 'Pop a tiny letter inside, then fold the top corner down.' },
    { say: 'Close it with a sticker. Post it under a door.', done: true }], face(c) { c.fillStyle = '#ff5f7a'; c.beginPath(); c.moveTo(0, .26); c.bezierCurveTo(-.22, .08, -.1, -.03, 0, .08); c.bezierCurveTo(.1, -.03, .22, .08, 0, .26); c.fill(); } },
  house: { name: 'Little house', cat: 'gifts', look: 5, hard: 'Easy', paper: box, steps: [
    { fold: [0, -.9, .9, 0], side: [.9, -.9], how: 'over', both: true, say: 'Start with a square, flat side at the top. Fold the two top corners down so they meet in the middle. That is the roof on already.' },
    { fold: [-1, .74, 1, .74], side: [0, .9], how: 'over', say: 'Fold a thin strip up along the bottom. That is the garden wall.' },
    { say: 'Draw a door and some windows. Who lives there? Make a whole street.', done: true }], face(c) { c.fillStyle = '#8a5a3a'; c.beginPath(); c.roundRect(-.14, .2, .28, .38, .06); c.fill(); c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(.07, .4, .025, 0, 7); c.fill(); for (const x of [-.6, .36]) { c.fillStyle = '#8fdcff'; c.fillRect(x, .18, .26, .22); c.strokeStyle = '#1d2350'; c.lineWidth = .025; c.strokeRect(x, .18, .26, .22); c.beginPath(); c.moveTo(x + .13, .18); c.lineTo(x + .13, .4); c.moveTo(x, .29); c.lineTo(x + .26, .29); c.stroke(); } c.fillStyle = '#8fdcff'; c.beginPath(); c.arc(0, -.36, .12, 0, 7); c.fill(); c.stroke(); } },
  icecream: { name: 'Ice cream', cat: 'gifts', look: 2, hard: 'Easy', paper: diamond, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Corner at the top. Fold it in half side to side, then open it again.' },
    { fold: [0, 1, Q, 0], side: [1, 0], how: 'over', both: true, say: 'Fold both bottom edges in, so they meet along the crease. Now you have a cone.' },
    { fold: [-1, -.8, 1, -.8], side: [0, -1], how: 'behind', say: 'Fold the top tip behind.' },
    { fold: [.47, -1, .47, 1], side: [.55, -.4], how: 'behind', both: true, say: 'Fold the two side points behind as well. A nice round scoop.' },
    { say: 'Colour in your favourite flavour. Pickle is allowed.', done: true }], face(c) { for (let i = 0; i < 9; i++) { c.save(); c.translate([-.3, -.1, .14, .3, -.2, .04, .22, -.34, .36][i], [-.62, -.7, -.66, -.56, -.5, -.54, -.48, -.47, -.45][i]); c.rotate(i * 1.3); c.fillStyle = ['#ff5f7a', '#ffc83a', '#3fc8e8', '#5fc45a'][i % 4]; c.fillRect(-.045, -.014, .09, .028); c.restore(); } line(c, .016); c.globalAlpha = .3; for (let i = 0; i < 4; i++) { const y = -.2 + i * .24, w = (1 - y) * .3; c.moveTo(-w, y); c.lineTo(w * .7, y + .2); c.moveTo(w, y); c.lineTo(-w * .7, y + .2); } c.stroke(); c.globalAlpha = 1; c.fillStyle = '#e4364a'; c.beginPath(); c.arc(0, -.86, .1, 0, 7); c.fill(); line(c, .02); c.moveTo(0, -.95); c.quadraticCurveTo(.03, -1.06, .12, -1.08); c.stroke(); } },
  penguin: { name: 'Penguin', cat: 'animals', look: 1, hard: 'Easy', paper: diamond, steps: [
    { fold: [0, -1, .7976, .5], side: [1, 0], how: 'over', both: true, say: 'Corner at the top. Fold the two side corners in, but leave a gap between them. Wings, and a white tummy.' },
    { fold: [-1, -.52, 1, -.52], side: [0, -1], how: 'over', say: 'Fold the top point down over the front. That is a head and a beak.' },
    { fold: [-1, .72, 1, .72], side: [0, 1], how: 'behind', say: 'Fold the bottom point behind, so it can stand up.' },
    { say: 'Draw two eyes and colour the beak. Keep it out of the freezer.', done: true }], under(c) { c.fillStyle = '#ff9a2a'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * .14, .75, .13, .06, 0, 0, 7); c.fill(); } }, face(c) { for (const s of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(s * .1, -.43, .062, 0, 7); c.fill(); c.fillStyle = '#1d2350'; c.beginPath(); c.arc(s * .1, -.42, .035, 0, 7); c.fill(); } c.fillStyle = '#ffb02e'; c.beginPath(); c.moveTo(-.105, -.24); c.lineTo(.105, -.24); c.lineTo(0, -.045); c.fill(); } },
  ladybird: { name: 'Ladybird', cat: 'animals', look: 0, hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Corner at the top. Fold the top corner down to the bottom.' },
    { fold: [0, 0, 1, .9325], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners down to the bottom, just a whisker apart. Those are the wings.' },
    { fold: [-1, .16, 1, .16], side: [0, 0], how: 'behind', say: 'Fold the top point behind.' },
    { fold: [.42, -1, .42, 1], side: [.5, .5], how: 'behind', both: true, say: 'Fold the two side points behind, to make it rounder.' },
    { fold: [-1, .84, 1, .84], side: [0, 1], how: 'behind', say: 'Fold the bottom points behind too.' },
    { say: 'Give it a black head and plenty of spots. Counting them does not tell you its age, but it is a nice thing to do.', done: true }], under(c) { line(c, .025); for (const s of [-1, 1]) { c.moveTo(s * .06, .16); c.quadraticCurveTo(s * .1, -.02, s * .2, -.04); } c.stroke(); }, face(c) { c.fillStyle = '#1d2350'; c.beginPath(); c.moveTo(-.16, .15); c.lineTo(.16, .15); c.lineTo(.29, .29); c.quadraticCurveTo(0, .4, -.29, .29); c.fill(); for (const s of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(s * .1, .24, .036, 0, 7); c.fill(); c.fillStyle = '#1d2350'; for (const [x, y, q] of [[.23, .46, .062], [.13, .62, .052], [.3, .64, .05], [.19, .76, .045]]) { c.beginPath(); c.arc(s * x, y, q, 0, 7); c.fill(); } } line(c, .016); c.moveTo(0, .34); c.lineTo(0, .84); c.stroke(); } },
  fox: { name: 'Fox', cat: 'animals', look: 0, hard: 'Medium', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to the top.' },
    { fold: [-1, -.5, 1, -.5], side: [0, -1], how: 'over', top: 1, say: 'Fold only the front point back down to the bottom edge.' },
    { fold: [0, 0, 1, -.7813], side: [1, 0], how: 'over', both: true, say: 'Fold both bottom corners up from the middle, leaning out a little. Two tall ears.' },
    { turn: true, say: 'Turn the whole thing over.' },
    { fold: [-1, -.5, 1, -.5], side: [0, -1], how: 'over', top: 1, say: 'Fold the point between the ears down over the front. A white face!' },
    { say: 'Draw sleepy eyes and a black nose. Hide your sandwiches.', done: true }], face(c) { line(c, .028); for (const s of [-1, 1]) { c.moveTo(s * .3, -.4); c.quadraticCurveTo(s * .22, -.31, s * .13, -.37); } c.stroke(); c.fillStyle = '#1d2350'; c.beginPath(); c.ellipse(0, -.07, .06, .045, 0, 0, 7); c.fill(); } },
  rabbit: { name: 'Rabbit', cat: 'animals', look: 4, hard: 'Medium', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to the top.' },
    { fold: [-1, -.16, 1, -.16], side: [0, 0], how: 'over', say: 'Fold the long bottom edge up, in a thin strip.' },
    { fold: [0, -.16, .9, -.97], side: [.8, -.17], how: 'over', both: true, say: 'Fold both ends up from the middle, so they point at the ceiling. Long ears!' },
    { turn: true, say: 'Turn it over.' },
    { fold: [-1, -.65, 1, -.65], side: [0, -1], how: 'over', top: 2, say: 'Fold the point between the ears down over the front.' },
    { fold: [-1, -.27, 1, -.27], side: [0, -.16], how: 'behind', say: 'Fold the little chin behind.' },
    { say: 'Draw a twitchy nose. It wants to meet your carrot.', done: true }], face(c) { eyes(c, .15, -.47, .045); c.fillStyle = '#ff7aa8'; c.beginPath(); c.arc(0, -.385, .034, 0, 7); c.fill(); line(c, .018); c.moveTo(0, -.355); c.quadraticCurveTo(-.03, -.31, -.07, -.335); c.moveTo(0, -.355); c.quadraticCurveTo(.03, -.31, .07, -.335); c.stroke(); } },
  bookmark: { name: 'Corner bookmark', cat: 'gifts', look: 3, hard: 'Medium', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to the top.' },
    { fold: [-1, -.5, 1, -.5], side: [0, -1], how: 'over', top: 1, say: 'Fold only the front point back down, to touch the bottom edge. That makes a pocket.' },
    { fold: [0, 0, .5, -.5], side: [1, 0], how: 'over', both: true, say: 'Fold both bottom corners up to the top.' },
    { fold: [-1, -.5, 1, -.5], side: [0, -1], how: 'tuck', top: 4, under: 1, say: 'Now tuck those two points down inside the pocket. Push them right in.' },
    { say: 'Slide it over the corner of a page. It is a monster, and it is guarding your place.', done: true }], face(c) { for (const s of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(s * .15, -.57, .13, 0, 7); c.fill(); line(c, .018); c.arc(s * .15, -.57, .13, 0, 7); c.stroke(); c.fillStyle = '#1d2350'; c.beginPath(); c.arc(s * .13, -.55, .06, 0, 7); c.fill(); } c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 5; i++) { const x = -.3 + i * .12; c.moveTo(x, -.4); c.lineTo(x + .06, -.3); c.lineTo(x + .12, -.4); } c.fill(); line(c, .018); c.moveTo(-.33, -.4); c.lineTo(.33, -.4); c.stroke(); } },
  helmet: { name: 'Samurai helmet', cat: 'wear', look: 0, hard: 'Tricky', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Corner at the top. Fold the top corner down to the bottom. A big sheet makes one you can wear.' },
    { fold: [0, 0, .5, .5], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners down to the bottom corner.' },
    { fold: [-1, .5, 1, .5], side: [0, 1], how: 'over', top: 4, say: 'Fold those two loose points back up to the top.' },
    { fold: [0, .5, .31, .1], side: [.02, .06], how: 'over', both: true, own: true, top: 2, say: 'Fold each point outwards, so they stick out like horns.' },
    { fold: [-1, .64, 1, .64], side: [0, 1], how: 'over', top: 1, say: 'Fold the bottom corner up, but only the front layer.' },
    { fold: [-1, .5, 1, .5], side: [0, .6], how: 'over', top: 2, say: 'Fold that edge up once more, to make a brim.' },
    { fold: [-1, .5, 1, .5], side: [0, 1], how: 'behind', say: 'Fold the last corner behind.' },
    { say: 'Open it from underneath. Children in Japan wear these on Children\'s Day in May.', done: true }], face(c) { c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(0, .43, .05, 0, 7); c.fill(); } },
  shirt: { name: 'Tiny shirt', cat: 'wear', look: 1, hard: 'Tricky', paper: a4, steps: [
    { fold: [.36, -1, .36, 1], side: [.7, 0], how: 'over', both: true, say: 'Fold both long sides in, so they meet in the middle.' },
    { fold: [0, .52, .36, 1], side: [.02, .98], how: 'over', both: true, own: true, top: 1, say: 'At the bottom, fold the two inside corners out, past the edge. These will be the sleeves.' },
    { fold: [-1, -.86, 1, -.86], side: [0, -1], how: 'behind', say: 'At the top, fold a thin strip behind.' },
    { fold: [.13, -.86, .36, -.5], side: [.36, -.86], how: 'over', both: true, say: 'Fold the two top corners in to the middle. That is a collar.' },
    { fold: [-1, .12, 1, .12], side: [0, 1], how: 'tuck', under: 14, say: 'Fold the bottom half up, and slip the edge under the collar.' },
    { say: 'Draw some buttons and a pocket. It fits a teddy who does not breathe in.', done: true }], face(c) { for (let i = 0; i < 3; i++) { c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -.36 + i * .17, .028, 0, 7); c.fill(); line(c, .01); c.arc(0, -.36 + i * .17, .028, 0, 7); c.stroke(); } line(c, .015); c.moveTo(.1, -.36); c.lineTo(.1, -.2); c.lineTo(.17, -.15); c.lineTo(.24, -.2); c.lineTo(.24, -.36); c.lineTo(.1, -.36); c.stroke(); } },
  glider: { name: 'Glider', cat: 'planes', look: 5, hard: 'Tricky', paper: a4, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Fold the sheet in half the long way, then open it again.' },
    { fold: [0, -1, 1, 0], side: [.72, -1], how: 'over', both: true, say: 'Fold the two top corners in to the middle line.' },
    { fold: [-1, -.2, 1, -.2], side: [0, -1], how: 'over', say: 'Fold the whole pointy top down, like closing an envelope.' },
    { fold: [.1, -.2, .72, .42], side: [.72, -.2], how: 'over', both: true, say: 'Fold the top corners in again. A little point still peeps out underneath.' },
    { fold: [-1, .43, 1, .43], side: [0, .55], how: 'over', top: 3, say: 'Fold that little point up. It holds everything shut.' },
    { fold: [0, -1, 0, 1], side: [.5, 0], how: 'behind', say: 'Fold it in half, right side behind.' },
    { fold: [-.17, -1, -.17, 1], side: [-.6, .5], how: 'over', top: 'half', say: 'Fold the front wing down.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [.17, -1, .17, 1], side: [.6, .5], how: 'over', say: 'Fold the other wing down to match.' },
    { say: 'Open the wings flat. This one floats, so give it a gentle push and let it think.', done: true }],
    end(c, look) { c.rotate(.5); c.translate(0, -.1); const w = () => { c.beginPath(); c.moveTo(-.1, -.62); c.lineTo(.1, -.62); c.lineTo(.8, .02); c.lineTo(.8, .72); c.lineTo(-.8, .72); c.lineTo(-.8, .02); c.closePath(); }; c.save(); c.shadowColor = '#0a083a70'; c.shadowBlur = 26; c.shadowOffsetY = 28; c.fillStyle = look.front; w(); c.fill(); c.restore(); if (look.dots) { c.save(); w(); c.clip(); c.fillStyle = look.dots; for (let y = -.7; y < .8; y += .18) for (let x = -.9; x < .9; x += .18) { c.beginPath(); c.arc(x, y, .028, 0, 7); c.fill(); } c.restore(); } c.fillStyle = '#ffffff45'; c.beginPath(); c.moveTo(-.1, -.62); c.lineTo(-.8, .02); c.lineTo(-.8, .72); c.lineTo(-.45, .72); c.fill(); c.fillStyle = look.back; c.beginPath(); c.moveTo(-.02, -.62); c.lineTo(.02, -.62); c.lineTo(.05, .76); c.lineTo(-.05, .76); c.fill(); c.strokeStyle = '#1d235040'; c.lineWidth = .014; c.beginPath(); c.moveTo(0, -.62); c.lineTo(0, .74); c.stroke(); } },
  ...MORE,
};
