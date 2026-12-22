// A model is a sheet and a list of folds. Folds are real: a line, and which side of it moves.
//   fold: [x1, y1, x2, y2]   the crease
//   side: [x, y]             a point on the side that moves
//   how: 'over' (towards you) or 'behind'
//   top: how many layers move, counted from the top ('half' for the front half). Left out: all of them.
//   both: the same fold mirrored left to right happens at the same time
//   turn: turn the paper over. crease: fold and open again. spin: turn the paper round by this much
// Square paper runs from -1 to 1. A diamond is a square stood on its corner.
const diamond = [[0, -1], [1, 0], [0, 1], [-1, 0]], a4 = [[-.72, -1], [.72, -1], [.72, 1], [-.72, 1]], S = .5858, Q = .4142;
const eyes = (c, x, y, r = .06) => { for (const s of [-1, 1]) { c.fillStyle = '#1d2350'; c.beginPath(); c.ellipse(x * s, y, r, r * 1.25, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x * s + r * .35, y - r * .4, r * .36, 0, 7); c.fill(); } };
const line = (c, w = .03) => { c.strokeStyle = '#1d2350'; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); };
export const MODELS = {
  dog: { name: 'Dog', hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Start with a square, corner at the top. Fold the top corner right down to the bottom corner.' },
    { fold: [.4, 0, 1.1, .49], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners down. Those are floppy ears.' },
    { fold: [-1, .76, 1, .76], side: [0, 1], how: 'over', say: 'Fold the bottom tip up a little for a nose.' },
    { say: 'Draw a face. Your dog is ready for a walk.', done: true }], face(c) { eyes(c, .17, .3); c.fillStyle = '#1d2350'; c.beginPath(); c.ellipse(0, .62, .09, .065, 0, 0, 7); c.fill(); line(c); c.moveTo(-.13, .7); c.quadraticCurveTo(-.05, .77, 0, .69); c.quadraticCurveTo(.05, .77, .13, .7); c.stroke(); } },
  cat: { name: 'Cat', hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to meet it. Now you have a mountain.' },
    { fold: [-1, -.55, 1, -.55], side: [0, -1], how: 'over', say: 'Fold the top of the mountain down.' },
    { fold: [.2, 0, 1.2, -.75], side: [1, 0], how: 'over', both: true, say: 'Fold both bottom corners up. They stick out past the top. Ears!' },
    { turn: true, say: 'Turn the whole thing over.' },
    { say: 'Draw a face with plenty of whiskers.', done: true }], face(c) { eyes(c, .19, -.36); c.fillStyle = '#ff7aa8'; c.beginPath(); c.moveTo(-.05, -.24); c.lineTo(.05, -.24); c.lineTo(0, -.18); c.fill(); line(c, .02); c.moveTo(0, -.18); c.quadraticCurveTo(-.05, -.1, -.11, -.15); c.moveTo(0, -.18); c.quadraticCurveTo(.05, -.1, .11, -.15); for (const s of [-1, 1]) for (const d of [-.04, .03]) { c.moveTo(s * .24, -.2 + d * .4); c.lineTo(s * .5, -.2 + d * 1.6); } c.stroke(); } },
  tulip: { name: 'Tulip', hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to the top.' },
    { fold: [.14, 0, 1.14, -.78], side: [1, 0], how: 'over', both: true, say: 'Fold the two bottom corners up, leaning outwards. Now there are three petals.' },
    { fold: [-1, -.09, 1, -.09], side: [0, 1], how: 'behind', say: 'Fold the flat bottom edge behind, just a little.' },
    { say: 'Make a whole bunch and stick them on green straws.', done: true }], under(c) { c.strokeStyle = '#3fb85a'; c.lineWidth = .06; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -.05); c.quadraticCurveTo(.05, .5, 0, .98); c.stroke(); c.fillStyle = '#3fb85a'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(.01, .8); c.quadraticCurveTo(s * .4, .7, s * .42, .3); c.quadraticCurveTo(s * .1, .45, .01, .8); c.fill(); } } },
  whale: { name: 'Whale', hard: 'Medium', paper: diamond, steps: [
    { crease: true, fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Fold the paper in half, then open it again. The crease will help you.' },
    { fold: [-1, 0, 1, -.8284], side: [0, -1], how: 'over', say: 'Fold the top left edge down so it lies along the crease.' },
    { fold: [-1, 0, 1, .8284], side: [0, 1], how: 'over', say: 'Do the same with the bottom left edge.' },
    { fold: [Q, -1, Q, 1], side: [1, 0], how: 'over', say: 'Fold the pointy right end in, to make a blunt whale nose.' },
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'behind', say: 'Fold the whole thing in half, bottom half behind.' },
    { fold: [-.65, 0, -.85, -.15], side: [-1, 0], how: 'over', say: 'Fold the thin end up. That is a tail.' },
    { say: 'Draw an eye and a smile. It weighs less than a real one.', done: true }], face(c) { c.fillStyle = '#1d2350'; c.beginPath(); c.arc(.2, -.2, .035, 0, 7); c.fill(); line(c, .025); c.moveTo(.4, -.12); c.quadraticCurveTo(.28, -.05, .16, -.1); c.stroke(); c.strokeStyle = '#8fe4ff'; c.lineWidth = .035; c.beginPath(); c.moveTo(.2, -.54); c.quadraticCurveTo(.18, -.75, .06, -.76); c.moveTo(.2, -.54); c.quadraticCurveTo(.22, -.78, .36, -.76); c.stroke(); } },
  heart: { name: 'Heart', hard: 'Medium', paper: diamond, same: true, steps: [
    { fold: [-1, -.5, 1, -.5], side: [0, -1], how: 'over', say: 'Paper with the same colour on both sides is best for this one. Fold the top corner down to the middle.' },
    { fold: [-1, .25, 1, .25], side: [0, 1], how: 'over', say: 'Fold the bottom corner all the way up to the top edge.' },
    { fold: [0, .25, 1, -.75], side: [1, .1], how: 'over', both: true, say: 'Fold both sides up, so they meet in the middle.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [0, -.62, 1, -.62], side: [.2, -1], how: 'behind', say: 'Fold the two top points behind.' },
    { fold: [.62, -1, .62, 1], side: [1, -.2], how: 'behind', both: true, say: 'Fold the two side points behind as well.' },
    { say: 'Write something kind on it and leave it on a pillow.', done: true }] },
  cup: { name: 'Cup', hard: 'Medium', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to the top.' },
    { fold: [Q, -S, .2929, -.2929], side: [1, 0], how: 'over', say: 'Fold the right corner across to touch the left edge.' },
    { fold: [-Q, -S, -.2929, -.2929], side: [-1, 0], how: 'over', say: 'Fold the left corner across to touch the right edge.' },
    { fold: [-1, -S, 1, -S], side: [0, -1], how: 'behind', top: 'back', say: 'There are two flaps at the top. Fold the back one behind.' },
    { fold: [-1, -S, 1, -S], side: [0, -1], how: 'over', say: 'Fold the front one down over the front.' },
    { say: 'Squeeze the sides and it pops open. It really does hold water, for one quick drink.', done: true }] },
  hat: { name: 'Party hat', hard: 'Easy', paper: a4, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Use a big sheet, like newspaper. Fold the top half down over the bottom half.' },
    { fold: [0, 0, 1, 1], side: [.72, 0], how: 'over', both: true, say: 'Fold the two top corners down so they meet in the middle.' },
    { fold: [-1, .74, 1, .74], side: [0, 1], how: 'over', top: 1, say: 'Fold the front strip up.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [-1, .74, 1, .74], side: [0, 1], how: 'over', say: 'Fold the other strip up too.' },
    { say: 'Open it out and pop it on your head. You are in charge now.', done: true }], face(c) { for (let i = 0; i < 9; i++) { c.fillStyle = ['#ff5f7a', '#ffd23a', '#3fc8e8'][i % 3]; c.beginPath(); c.arc([0, -.13, .14, -.26, 0, .27, -.1, .12, 0][i], [.16, .3, .32, .43, .42, .44, .5, .51, .3][i], .032, 0, 7); c.fill(); } } },
  dart: { name: 'Dart plane', hard: 'Medium', paper: a4, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Fold the sheet in half the long way, then open it again.' },
    { fold: [0, -1, 1, 0], side: [.72, -1], how: 'over', both: true, say: 'Fold the two top corners in to the middle line.' },
    { fold: [0, -1, .72, .738], side: [.72, -.28], how: 'over', both: true, say: 'Fold the slanted edges in to the middle as well. It gets pointier.' },
    { fold: [0, -1, 0, 1], side: [.5, 0], how: 'behind', say: 'Fold it in half, right side behind.' },
    { fold: [0, -1, -.2, 1], side: [-.6, .5], how: 'over', top: 'half', say: 'Fold the front wing down over the edge.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [0, -1, .2, 1], side: [.6, .5], how: 'over', top: 'half', say: 'Fold the other wing down to match. Press every crease hard.' },
    { say: 'Open the wings flat. Throw it gently, pointing up just a bit.', done: true }],
    end(c, look) { c.rotate(.6); const w = (s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, -1); c.lineTo(s * .78, .8); c.lineTo(s * .06, .8); c.closePath(); c.fill(); }; c.save(); c.shadowColor = '#0a083a70'; c.shadowBlur = 26; c.shadowOffsetY = 26; w(1, look.front); w(-1, look.front); c.restore(); w(1, look.front); w(-1, look.front); c.fillStyle = '#ffffff50'; c.beginPath(); c.moveTo(0, -1); c.lineTo(-.78, .8); c.lineTo(-.3, .8); c.fill(); c.fillStyle = look.back; c.beginPath(); c.moveTo(0, -1); c.lineTo(.07, .86); c.lineTo(-.07, .86); c.fill(); c.strokeStyle = '#1d235040'; c.lineWidth = .014; c.beginPath(); c.moveTo(0, -1); c.lineTo(0, .86); c.stroke(); } },
  envelope: { name: 'Tiny envelope', hard: 'Easy', paper: diamond, steps: [
    { fold: [.5, -1, .5, 1], side: [1, 0], how: 'over', both: true, say: 'Corner at the top. Fold both side corners in to the middle.' },
    { fold: [-1, .42, 1, .42], side: [0, 1], how: 'over', say: 'Fold the bottom corner up, a little past the middle.' },
    { fold: [-1, -.42, 1, -.42], side: [0, -1], how: 'over', say: 'Pop a tiny letter inside, then fold the top corner down.' },
    { say: 'Close it with a sticker. Post it under a door.', done: true }], face(c) { c.fillStyle = '#ff5f7a'; c.beginPath(); c.moveTo(0, .26); c.bezierCurveTo(-.22, .08, -.1, -.03, 0, .08); c.bezierCurveTo(.1, -.03, .22, .08, 0, .26); c.fill(); } },
};
