// Forty-four more real paper folds, sharing the same geometric primitives as models.js.
const diamond = [[0, -1], [1, 0], [0, 1], [-1, 0]], a4 = [[-.72, -1], [.72, -1], [.72, 1], [-.72, 1]];
const box = [[-.9, -.9], [.9, -.9], [.9, .9], [-.9, .9]], Q = .4142;
const eyes = (c, x, y, r = .055) => { for (const s of [-1, 1]) { c.fillStyle = '#1d2350'; c.beginPath(); c.ellipse(x * s, y, r, r * 1.2, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x * s + r * .34, y - r * .38, r * .34, 0, 7); c.fill(); } };
const line = (c, w = .028) => { c.strokeStyle = '#1d2350'; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); };
const dots = (c, look, clipFn) => { if (!look.dots) return; c.save(); clipFn(); c.clip(); c.fillStyle = look.dots; for (let y = -1; y < 1.1; y += .18) for (let x = -1; x < 1.1; x += .18) { c.beginPath(); c.arc(x + (Math.round(y / .18) % 2 ? .09 : 0), y, .028, 0, 7); c.fill(); } c.restore(); };
const ripples = (c, y = .52, w = .7) => { c.strokeStyle = '#8fe4ff'; c.lineWidth = .028; c.lineCap = 'round'; c.beginPath(); c.moveTo(-w, y); c.quadraticCurveTo(-w * .5, y - .06, 0, y); c.quadraticCurveTo(w * .5, y + .06, w, y); c.moveTo(-w * .7, y + .12); c.quadraticCurveTo(0, y + .06, w * .7, y + .12); c.stroke(); };

export const MORE = {
  // ---------------- ANIMALS ----------------
  bear: { name: 'Teddy bear', cat: 'animals', look: 2, hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to the top corner.' },
    { fold: [.34, 0, .92, -.76], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners up so they stick out past the top like teddy ears.' },
    { fold: [-1, -.64, 1, -.64], side: [0, -1], how: 'behind', top: 2, say: 'Fold the pointy top of the head behind so it is nice and round.' },
    { fold: [-1, -.08, 1, -.08], side: [0, 0], how: 'behind', say: 'Fold a thin strip off the bottom behind for a tidy chin.' },
    { turn: true, say: 'Turn it over.' },
    { say: 'Draw a cosy snout and two shiny eyes. Ready for a picnic.', done: true }],
    face(c) { c.fillStyle = '#fff3d6'; c.beginPath(); c.ellipse(0, -.26, .2, .14, 0, 0, 7); c.fill(); eyes(c, .19, -.44, .05); c.fillStyle = '#1d2350'; c.beginPath(); c.ellipse(0, -.3, .065, .048, 0, 0, 7); c.fill(); line(c, .022); c.moveTo(0, -.26); c.lineTo(0, -.2); c.moveTo(-.09, -.21); c.quadraticCurveTo(0, -.14, .09, -.21); c.stroke(); } },

  pig: { name: 'Piggy', cat: 'animals', look: 4, hard: 'Easy', paper: box, steps: [
    { fold: [-1, 0, 1, 0], side: [0, .9], how: 'over', say: 'Start with a square, flat side at the top. Fold the bottom half up to the top.' },
    { fold: [.44, -.9, .9, -.44], side: [.9, -.9], how: 'over', both: true, say: 'Fold both top corners down across the front. Those are floppy pig ears.' },
    { fold: [.58, 0, .9, -.32], side: [.9, 0], how: 'behind', both: true, say: 'Fold the two bottom corners behind to make chubby cheeks.' },
    { say: 'Draw a big round snout and rosy cheeks. Oink.', done: true }],
    face(c) { eyes(c, .27, -.56, .052); c.fillStyle = '#ff9ec4'; c.strokeStyle = '#1d2350'; c.lineWidth = .024; c.beginPath(); c.ellipse(0, -.3, .23, .16, 0, 0, 7); c.fill(); c.stroke(); for (const s of [-1, 1]) { c.fillStyle = '#1d2350'; c.beginPath(); c.ellipse(s * .075, -.3, .032, .05, 0, 0, 7); c.fill(); c.fillStyle = '#ff6b9844'; c.beginPath(); c.arc(s * .45, -.33, .08, 0, 7); c.fill(); } } },

  koala: { name: 'Koala', cat: 'animals', look: 5, hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to meet it.' },
    { fold: [-1, -.66, 1, -.66], side: [0, -1], how: 'behind', say: 'Fold the top corner behind so the koala has a round head.' },
    { fold: [.38, -.66, .58, 0], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners inwards.' },
    { fold: [.52, -.66, .52, 0], side: [.22, -.2], how: 'over', both: true, own: true, top: 1, say: 'Fold those two flaps back outwards so they stick out like big fuzzy ears.' },
    { fold: [-1, -.08, 1, -.08], side: [0, 0], how: 'behind', say: 'Fold the bottom edge behind a little.' },
    { say: 'Draw a big oval nose and sleepy eyes. Give it a eucalyptus leaf.', done: true }],
    face(c) { eyes(c, .21, -.45, .048); c.fillStyle = '#1d2350'; c.beginPath(); c.ellipse(0, -.32, .08, .12, 0, 0, 7); c.fill(); c.fillStyle = '#ffffff50'; c.beginPath(); c.ellipse(-.025, -.37, .022, .034, -.2, 0, 7); c.fill(); } },

  fish: { name: 'Goldfish', cat: 'animals', look: 0, hard: 'Easy', paper: diamond, steps: [
    { fold: [0, -1, 0, 1], side: [1, 0], how: 'over', say: 'Corner at the top. Fold the right corner across to meet the left corner.' },
    { fold: [-.7, -.06, .2, -.32], side: [0, -1], how: 'over', say: 'Fold the top corner down and across past the back edge to make one tail fin.' },
    { fold: [-.7, .06, .2, .32], side: [0, 1], how: 'over', say: 'Fold the bottom corner up and across to make the other tail fin.' },
    { turn: true, say: 'Turn it over.' },
    { say: 'Draw a bright eye, a smile, and shiny scales. Blub blub.', done: true }],
    face(c) { c.fillStyle = '#fff'; c.beginPath(); c.arc(.44, -.08, .09, 0, 7); c.fill(); c.fillStyle = '#1d2350'; c.beginPath(); c.arc(.46, -.08, .048, 0, 7); c.fill(); line(c, .026); c.moveTo(.66, .08); c.quadraticCurveTo(.54, .18, .44, .1); c.stroke(); line(c, .02); c.globalAlpha = .45; for (const [x, y] of [[.14, -.1], [.14, .1], [-.02, 0]]) { c.beginPath(); c.arc(x, y, .09, -.9, .9); c.stroke(); } c.globalAlpha = 1; } },

  owl: { name: 'Owl', cat: 'animals', look: 5, hard: 'Medium', paper: diamond, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Corner at the top. Fold it in half side to side, then open it again.' },
    { fold: [0, 1, Q, 0], side: [1, 0], how: 'over', both: true, say: 'Fold both bottom edges in to meet along the middle crease.' },
    { fold: [-1, -.45, 1, -.45], side: [0, -1], how: 'over', say: 'Fold the top corner down over the front to make the owl\'s brow and beak.' },
    { fold: [.35, -1, .35, 1], side: [.41, -.1], how: 'behind', both: true, say: 'Fold the two side points behind to give it plump shoulders.' },
    { fold: [-1, .68, 1, .68], side: [0, 1], how: 'over', say: 'Fold the bottom tip up a little for a tidy perch.' },
    { say: 'Draw two enormous eyes. It stays up well past bedtime.', done: true }],
    under(c) { line(c, .035); c.strokeStyle = '#ff9a2a'; for (const s of [-1, 1]) { c.moveTo(s * .12, .67); c.lineTo(s * .12, .77); c.moveTo(s * .07, .76); c.lineTo(s * .12, .69); c.lineTo(s * .17, .76); } c.stroke(); },
    face(c) { for (const s of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(s * .14, -.26, .11, 0, 7); c.fill(); line(c, .02); c.arc(s * .14, -.26, .11, 0, 7); c.stroke(); c.fillStyle = '#1d2350'; c.beginPath(); c.arc(s * .14, -.26, .052, 0, 7); c.fill(); } c.fillStyle = '#ffb02e'; c.beginPath(); c.moveTo(-.06, -.16); c.lineTo(.06, -.16); c.lineTo(0, -.03); c.fill(); line(c, .018); c.globalAlpha = .4; for (const [x, y] of [[-.1, .16], [.1, .16], [0, .3], [-.1, .42], [.1, .42]]) { c.beginPath(); c.arc(x, y, .07, .2, 2.94); c.stroke(); } c.globalAlpha = 1; } },

  butterfly: { name: 'Butterfly', cat: 'animals', look: 4, hard: 'Medium', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Corner at the top. Fold the top corner down to the bottom corner.' },
    { fold: [.14, 0, .58, .55], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners up and outwards, past the top edge. Two wide wings!' },
    { turn: true, say: 'Turn the whole thing over.' },
    { fold: [-1, .36, 1, .36], side: [0, 1], how: 'over', say: 'Fold the bottom corner all the way up so its tip pokes past the top edge.' },
    { fold: [-1, .02, 1, .02], side: [0, -.15], how: 'over', top: 1, say: 'Fold that tiny poking tip back down to lock the wings together.' },
    { say: 'Give it curly antennae and bright wing spots. Flutter it across the room.', done: true }],
    under(c) { line(c, .024); for (const s of [-1, 1]) { c.moveTo(s * .03, .02); c.quadraticCurveTo(s * .08, -.2, s * .2, -.24); } c.stroke(); },
    face(c) { for (const s of [-1, 1]) { c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(s * .48, -.06, .11, 0, 7); c.fill(); c.fillStyle = '#ffffffb8'; c.beginPath(); c.arc(s * .48, -.06, .05, 0, 7); c.fill(); c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(s * .32, .22, .065, 0, 7); c.fill(); } } },

  swan: { name: 'Swan', cat: 'animals', look: 1, hard: 'Medium', paper: diamond, steps: [
    { crease: true, fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold it in half top to bottom, then open it again.' },
    { fold: [1, 0, -1, -.8284], side: [0, -1], how: 'over', say: 'Fold the top right edge down to lie along the middle crease.' },
    { fold: [1, 0, -1, .8284], side: [0, 1], how: 'over', say: 'Fold the bottom right edge up to meet it. Now you have a long pointy neck.' },
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'behind', say: 'Fold the whole thing in half, bottom half behind.' },
    { fold: [.12, 0, .62, -.38], side: [1, 0], how: 'over', say: 'Fold the long right neck straight up towards the sky.' },
    { fold: [.18, -.58, .58, -.52], side: [.4, -.82], how: 'over', say: 'Fold the very tip forward to make a graceful head and beak.' },
    { say: 'Draw a gentle eye and glide it across an imaginary lake.', done: true }],
    under(c) { ripples(c, .12, .7); },
    face(c) { c.fillStyle = '#1d2350'; c.beginPath(); c.arc(.38, -.52, .028, 0, 7); c.fill(); c.fillStyle = '#ff9a2a'; c.beginPath(); c.moveTo(.44, -.53); c.lineTo(.55, -.47); c.lineTo(.42, -.46); c.fill(); line(c, .022); c.globalAlpha = .45; c.moveTo(-.12, -.16); c.quadraticCurveTo(-.38, -.3, -.62, -.14); c.stroke(); c.globalAlpha = 1; } },

  duck: { name: 'Duckling', cat: 'animals', look: 2, hard: 'Medium', paper: diamond, steps: [
    { crease: true, fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold in half top to bottom, then open it again.' },
    { fold: [1, 0, -1, -.8284], side: [0, -1], how: 'over', say: 'Fold the top right edge down to the middle crease.' },
    { fold: [1, 0, -1, .8284], side: [0, 1], how: 'over', say: 'Fold the bottom right edge up to meet it.' },
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'behind', say: 'Fold in half lengthwise, bottom half behind.' },
    { fold: [.24, 0, .66, -.36], side: [1, 0], how: 'over', say: 'Fold the neck up at a cheerful angle.' },
    { fold: [.26, -.5, .68, -.48], side: [.45, -.72], how: 'over', say: 'Fold the head tip forward to make a flat little bill.' },
    { fold: [-.64, 0, -.78, -.28], side: [-1, 0], how: 'over', say: 'Fold the back tip up for a perky tail.' },
    { say: 'Draw a bright eye and colour the orange bill. Quack!', done: true }],
    under(c) { ripples(c, .12, .66); },
    face(c) { c.fillStyle = '#1d2350'; c.beginPath(); c.arc(.45, -.46, .03, 0, 7); c.fill(); c.fillStyle = '#ff8a2a'; c.beginPath(); c.moveTo(.51, -.47); c.lineTo(.66, -.41); c.lineTo(.5, -.38); c.fill(); line(c, .02); c.globalAlpha = .4; c.moveTo(-.05, -.14); c.quadraticCurveTo(-.26, -.25, -.46, -.12); c.stroke(); c.globalAlpha = 1; } },

  turtle: { name: 'Turtle', cat: 'animals', look: 3, hard: 'Medium', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Corner at the top. Fold the top corner down to the bottom corner.' },
    { fold: [0, 0, .5, .5], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners down to meet the bottom corner.' },
    { fold: [.14, .22, .45, .56], side: [.08, .85], how: 'over', both: true, own: true, top: 1, say: 'Fold those two flaps outwards so they stick out like swimming flippers.' },
    { turn: true, say: 'Turn the whole thing over.' },
    { fold: [-1, .16, 1, .16], side: [0, 0], how: 'behind', say: 'Fold the very top point behind a touch to make a round head.' },
    { fold: [-1, .84, 1, .84], side: [0, 1], how: 'behind', say: 'Fold the bottom tip behind so the shell looks tidy.' },
    { say: 'Draw patterns on its shell. Slow and steady wins the race.', done: true }],
    under(c) { c.fillStyle = '#4fb358'; c.beginPath(); c.ellipse(0, .06, .13, .16, 0, 0, 7); c.fill(); eyes(c, .055, .02, .026); },
    face(c) { line(c, .022); c.globalAlpha = .5; c.beginPath(); c.moveTo(0, .32); c.lineTo(.18, .44); c.lineTo(.18, .62); c.lineTo(0, .74); c.lineTo(-.18, .62); c.lineTo(-.18, .44); c.closePath(); c.stroke(); c.globalAlpha = 1; } },

  elephant: { name: 'Elephant', cat: 'animals', look: 1, hard: 'Medium', paper: diamond, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Corner at the top. Fold it in half side to side, then open it again.' },
    { fold: [0, 1, Q, 0], side: [1, 0], how: 'over', both: true, say: 'Fold both bottom edges in to meet the middle crease.' },
    { fold: [-1, -.62, 1, -.62], side: [0, -1], how: 'behind', say: 'Fold the top corner behind to make a broad forehead.' },
    { fold: [.26, -.48, .12, .24], side: [.04, -.12], how: 'over', both: true, own: true, top: 1, say: 'Fold both inner flaps back outwards. Huge flapping ears!' },
    { fold: [-1, .64, 1, .64], side: [0, 1], how: 'over', say: 'Fold the tip of the trunk up a little.' },
    { fold: [-.05, .44, .18, .64], side: [0, .38], how: 'over', top: 1, say: 'Tilt the tip of the trunk sideways so it waves hello.' },
    { say: 'Draw two kind eyes and trunk wrinkles. It never forgets a snack.', done: true }],
    face(c) { eyes(c, .16, -.28, .048); line(c, .018); c.globalAlpha = .45; for (const y of [.06, .18, .3, .42]) { c.moveTo(-.07, y); c.lineTo(.07, y); } c.stroke(); c.globalAlpha = 1; } },

  frog: { name: 'Jumping frog', cat: 'animals', look: 3, hard: 'Tricky', paper: a4, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Use a rectangle of paper. Fold it in half the long way, then open it again.' },
    { fold: [0, -1, .72, -.28], side: [.72, -1], how: 'over', both: true, say: 'Fold both top corners down to meet along the middle line.' },
    { fold: [.36, -1, .36, 1], side: [.72, .4], how: 'over', both: true, say: 'Fold both long side edges in to the middle.' },
    { fold: [-1, .36, 1, .36], side: [0, 1], how: 'over', say: 'Fold the bottom half up to touch the pointy top.' },
    { fold: [-1, .06, 1, .06], side: [0, -.18], how: 'over', top: 3, say: 'Fold that front bottom flap back down halfway. That zig-zag is the jumping spring!' },
    { fold: [.14, .06, .36, .36], side: [.06, .34], how: 'over', both: true, own: true, top: 1, say: 'Fold the two back corners angled outwards for springy hind legs.' },
    { turn: true, say: 'Turn the frog over.' },
    { say: 'Draw big bumpy eyes. Press down on its folded back and slide your finger off — boing!', done: true }],
    face(c) { for (const s of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(s * .16, -.54, .095, 0, 7); c.fill(); line(c, .02); c.arc(s * .16, -.54, .095, 0, 7); c.stroke(); c.fillStyle = '#1d2350'; c.beginPath(); c.arc(s * .16, -.55, .045, 0, 7); c.fill(); } line(c, .02); c.globalAlpha = .35; for (const [x, y, r] of [[-.12, -.16, .055], [.13, -.08, .048], [0, .1, .06]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); } c.globalAlpha = 1; } },

  crane: { name: 'Paper crane', cat: 'animals', look: 0, hard: 'Tricky', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Corner at the top. Fold the top corner down to the bottom corner.' },
    { fold: [0, 0, .5, .5], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners down to meet the bottom corner, making a small square.' },
    { fold: [0, 1, .21, .5], side: [.45, .5], how: 'over', both: true, top: 2, say: 'Fold the two lower edges of the front layer in to the middle line.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [0, 1, .21, .5], side: [.45, .5], how: 'over', both: true, top: 2, say: 'Fold the two lower edges on this side in to the middle as well.' },
    { fold: [.06, .62, .26, .42], side: [.08, .9], how: 'over', both: true, own: true, top: 1, say: 'Fold the two slender legs angled up and outwards: one is the neck, one is the tail.' },
    { fold: [-.16, .34, -.32, .52], side: [-.3, .3], how: 'over', top: 1, say: 'Bend the very tip of the left point down to make a neat little beak.' },
    { say: 'Pull the two wide wings gently apart so the back puffs out. A classic wish-maker!', done: true }],
    end(c, look) { c.save(); c.shadowColor = '#0a083a60'; c.shadowBlur = 22; c.shadowOffsetY = 18; const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); c.fill(); c.strokeStyle = '#1d235038'; c.lineWidth = .014; c.stroke(); }; poly([[-.06, .18], [-.44, -.48], [-.66, -.38], [-.42, -.3], [-.18, .22]], look.front); poly([[.06, .18], [.62, -.52], [.2, .2]], look.front); poly([[-.28, .22], [.24, .22], [.04, -.04], [-.16, -.02]], look.back); poly([[-.14, .06], [-.82, -.16], [-.28, .28]], look.front); poly([[.02, .06], [.86, -.22], [.26, .28]], look.front); dots(c, look, () => { c.beginPath(); c.moveTo(.02, .06); c.lineTo(.86, -.22); c.lineTo(.26, .28); c.closePath(); }); c.restore(); } },

  flapping: { name: 'Flapping bird', cat: 'animals', look: 2, hard: 'Tricky', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Corner at the top. Fold the top corner down to the bottom.' },
    { fold: [0, 0, .5, .5], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners down to the bottom corner.' },
    { fold: [0, 1, .24, .5], side: [.45, .5], how: 'over', both: true, top: 2, say: 'Fold both front lower edges in towards the middle.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [0, 1, .24, .5], side: [.45, .5], how: 'over', both: true, top: 2, say: 'Fold the back edges in to match.' },
    { fold: [.05, .62, .25, .42], side: [.08, .9], how: 'over', both: true, own: true, top: 1, say: 'Lift the neck and tail points up at a wide angle.' },
    { fold: [-.16, .34, -.32, .52], side: [-.3, .3], how: 'over', top: 1, say: 'Fold the tip of the neck down to form a beak.' },
    { say: 'Hold it under the chest and gently tug the tail — its wings really flap!', done: true }],
    end(c, look) { c.save(); c.shadowColor = '#0a083a60'; c.shadowBlur = 22; c.shadowOffsetY = 18; const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); c.fill(); c.strokeStyle = '#1d235038'; c.lineWidth = .014; c.stroke(); }; poly([[-.06, .2], [-.52, -.34], [-.74, -.2], [-.44, -.18], [-.18, .28]], look.front); poly([[.12, .24], [.78, -.2], [.28, .3]], look.front); poly([[-.22, .24], [.26, .26], [.04, -.02], [-.14, 0]], look.back); poly([[-.14, .1], [-.66, -.58], [.08, .04]], look.front); poly([[.02, .1], [.62, -.62], [.28, .22]], look.front); c.restore(); c.strokeStyle = '#ffffffb0'; c.lineWidth = .026; c.lineCap = 'round'; c.beginPath(); c.arc(-.58, -.58, .18, 2.2, 3.3); c.moveTo(.74, -.58); c.arc(.56, -.62, .18, -.2, .9); c.stroke(); } },

  // ---------------- PLANES & BOATS ----------------
  sailboat: { name: 'Sailboat', cat: 'planes', look: 1, hard: 'Easy', paper: diamond, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Corner at the top. Fold it in half side to side, then open it again.' },
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Fold the bottom corner up to meet the top corner. A big tall sail!' },
    { fold: [-1, -.22, 1, -.22], side: [0, 0], how: 'over', say: 'Fold the bottom edge up to make the boat\'s hull.' },
    { fold: [.68, -.22, .88, -.5], side: [.95, -.42], how: 'behind', both: true, say: 'Tuck the two pointy hull corners behind so it sits neatly on the waves.' },
    { say: 'Draw a little flag at the top of the mast. Smooth sailing!', done: true }],
    under(c) { ripples(c, -.12, .72); },
    face(c) { line(c, .022); c.moveTo(0, -.98); c.lineTo(0, -.44); c.stroke(); c.fillStyle = '#ff5f7a'; c.beginPath(); c.moveTo(0, -.98); c.lineTo(.26, -.89); c.lineTo(0, -.8); c.fill(); for (const x of [-.34, 0, .34]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x, -.33, .048, 0, 7); c.fill(); line(c, .016); c.arc(x, -.33, .048, 0, 7); c.stroke(); } } },

  rocket: { name: 'Space rocket', cat: 'planes', look: 0, hard: 'Easy', paper: a4, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Fold the rectangle in half the long way, then open it again.' },
    { fold: [0, -1, 1, 0], side: [.72, -1], how: 'over', both: true, say: 'Fold both top corners down to the middle line. That is your nose cone.' },
    { fold: [.44, -1, .44, 1], side: [.72, .2], how: 'over', both: true, say: 'Fold both long sides in to make a sleek rocket body.' },
    { fold: [.14, .48, .44, 1], side: [.18, .92], how: 'over', both: true, own: true, top: 1, say: 'Fold the two bottom inside corners angled outwards for booster fins.' },
    { say: 'Draw a porthole and count down from five. Blast off!', done: true }],
    under(c) { c.fillStyle = '#ff9a2a'; c.beginPath(); c.moveTo(-.24, .98); c.quadraticCurveTo(0, 1.38, .24, .98); c.fill(); c.fillStyle = '#ffd66b'; c.beginPath(); c.moveTo(-.12, .98); c.quadraticCurveTo(0, 1.22, .12, .98); c.fill(); },
    face(c) { c.fillStyle = '#8fdcff'; c.beginPath(); c.arc(0, -.12, .15, 0, 7); c.fill(); line(c, .026); c.arc(0, -.12, .15, 0, 7); c.stroke(); c.fillStyle = '#ffffff80'; c.beginPath(); c.arc(-.05, -.17, .04, 0, 7); c.fill(); } },

  ufo: { name: 'Flying saucer', cat: 'planes', look: 3, hard: 'Easy', paper: box, steps: [
    { fold: [0, -.9, .9, 0], side: [.9, -.9], how: 'over', both: true, say: 'Square paper, flat side up. Fold both top corners in to the exact middle.' },
    { fold: [0, .9, .9, 0], side: [.9, .9], how: 'over', both: true, say: 'Fold both bottom corners in to the middle as well.' },
    { fold: [-1, -.64, 1, -.64], side: [0, -.88], how: 'over', say: 'Fold the top point down a little to round it off.' },
    { fold: [-1, .64, 1, .64], side: [0, .88], how: 'over', say: 'Fold the bottom point up to match.' },
    { fold: [.64, -1, .64, 1], side: [.88, 0], how: 'over', both: true, say: 'Fold the left and right points in too. Now it is eight-sided!' },
    { turn: true, say: 'Turn it over.' },
    { say: 'Hold the edge flat and spin it gently across the room like a tiny frisbee.', done: true }],
    face(c) { c.fillStyle = '#8fdcff'; c.beginPath(); c.arc(0, 0, .28, 0, 7); c.fill(); line(c, .024); c.arc(0, 0, .28, 0, 7); c.stroke(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; c.fillStyle = i % 2 ? '#ffd23a' : '#ff5f7a'; c.beginPath(); c.arc(Math.cos(a) * .46, Math.sin(a) * .46, .048, 0, 7); c.fill(); } } },

  canoe: { name: 'Canoe', cat: 'planes', look: 0, hard: 'Medium', paper: diamond, steps: [
    { crease: true, fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold in half top to bottom, then open it again.' },
    { fold: [-1, -.5, 1, -.5], side: [0, -1], how: 'over', say: 'Fold the top corner down to touch the middle crease.' },
    { fold: [-1, .5, 1, .5], side: [0, 1], how: 'over', say: 'Fold the bottom corner up to touch the middle crease.' },
    { fold: [-1, -.25, 1, -.25], side: [0, -.45], how: 'over', say: 'Fold the top edge down to the middle crease.' },
    { fold: [-1, .25, 1, .25], side: [0, .45], how: 'over', say: 'Fold the bottom edge up to meet it.' },
    { fold: [-1, 0, 1, 0], side: [0, .2], how: 'behind', say: 'Fold the whole canoe in half lengthwise, bottom half behind.' },
    { say: 'Open it gently from the top. Ready to paddle down a quiet river!', done: true }],
    under(c) { ripples(c, .1, .82); },
    face(c) { line(c, .03); c.strokeStyle = '#8a5a3a'; c.moveTo(-.4, -.34); c.lineTo(.42, -.06); c.stroke(); c.fillStyle = '#c88b4b'; c.beginPath(); c.ellipse(.48, -.04, .11, .05, .32, 0, 7); c.fill(); } },

  steamboat: { name: 'Twin boat', cat: 'planes', look: 2, hard: 'Medium', paper: box, steps: [
    { fold: [0, -.9, .9, 0], side: [.9, -.9], how: 'over', both: true, say: 'Square paper. Fold both top corners in to the middle.' },
    { fold: [0, .9, .9, 0], side: [.9, .9], how: 'over', both: true, say: 'Fold both bottom corners in to the middle too.' },
    { fold: [-1, -.45, 1, -.45], side: [0, -.85], how: 'over', say: 'Fold the top point down to the middle.' },
    { fold: [-1, .45, 1, .45], side: [0, .85], how: 'over', say: 'Fold the bottom point up to the middle.' },
    { fold: [-1, 0, 1, 0], side: [0, -.35], how: 'behind', say: 'Fold the top half behind so the two tall funnels stand up side by side.' },
    { say: 'Open out the two hulls underneath. Toot toot, full steam ahead!', done: true }],
    end(c, look) { ripples(c, .5, .86); c.save(); c.shadowColor = '#0a083a55'; c.shadowBlur = 18; c.shadowOffsetY = 14; const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); c.fill(); c.strokeStyle = '#1d235038'; c.lineWidth = .014; c.stroke(); }; poly([[-.54, .06], [-.22, -.46], [.02, .06]], look.back); poly([[-.02, .06], [.22, -.46], [.54, .06]], look.back); poly([[-.82, .06], [.82, .06], [.56, .46], [-.56, .46]], look.front); dots(c, look, () => { c.beginPath(); c.moveTo(-.82, .06); c.lineTo(.82, .06); c.lineTo(.56, .46); c.lineTo(-.56, .46); c.closePath(); }); c.restore(); c.fillStyle = '#ffffffcc'; for (const [x, y, r] of [[-.22, -.62, .07], [-.14, -.74, .09], [.22, -.62, .07], [.3, -.74, .09]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } } },

  stuntplane: { name: 'Loop plane', cat: 'planes', look: 4, hard: 'Medium', paper: a4, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Fold the sheet in half the long way, then open it again.' },
    { fold: [0, -1, 1, 0], side: [.72, -1], how: 'over', both: true, say: 'Fold both top corners in to the middle line.' },
    { fold: [-1, -.54, 1, -.54], side: [0, -1], how: 'over', say: 'Fold the pointy nose straight back down. A blunt nose helps it do loops!' },
    { fold: [0, -1, 0, 1], side: [.5, 0], how: 'behind', say: 'Fold the plane in half, right side behind.' },
    { fold: [-.16, -1, -.16, 1], side: [-.6, .4], how: 'over', top: 'half', say: 'Fold the front wing down straight along the body.' },
    { fold: [-.56, -1, -.56, 1], side: [-.68, .4], how: 'over', top: 1, say: 'Fold a narrow strip at the wingtip back up to make a little fin.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [.16, -1, .16, 1], side: [.6, .4], how: 'over', say: 'Fold the other wing down to match.' },
    { say: 'Open the wings wide with the tips turned up. Throw it briskly to watch it loop!', done: true }],
    end(c, look) { c.rotate(.48); const w = () => { c.beginPath(); c.moveTo(-.22, -.62); c.lineTo(.22, -.62); c.lineTo(.82, -.12); c.lineTo(.82, .68); c.lineTo(-.82, .68); c.lineTo(-.82, -.12); c.closePath(); }; c.save(); c.shadowColor = '#0a083a66'; c.shadowBlur = 24; c.shadowOffsetY = 24; c.fillStyle = look.front; w(); c.fill(); c.restore(); dots(c, look, w); c.fillStyle = look.back; c.beginPath(); c.moveTo(-.82, -.12); c.lineTo(-.66, -.02); c.lineTo(-.66, .68); c.lineTo(-.82, .68); c.closePath(); c.moveTo(.82, -.12); c.lineTo(.66, -.02); c.lineTo(.66, .68); c.lineTo(.82, .68); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0, -.62); c.lineTo(.06, .74); c.lineTo(-.06, .74); c.closePath(); c.fill(); } },

  batplane: { name: 'Bat glider', cat: 'planes', look: 5, hard: 'Medium', paper: a4, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Fold in half the long way, then open it again.' },
    { fold: [0, -1, 1, 0], side: [.72, -1], how: 'over', both: true, say: 'Fold both top corners in to the middle.' },
    { fold: [-1, -.42, 1, -.42], side: [0, -1], how: 'over', say: 'Fold the top point down a fair way.' },
    { fold: [.14, -.42, .72, .16], side: [.72, -.42], how: 'over', both: true, say: 'Fold the new top corners in towards the middle.' },
    { fold: [0, -1, 0, 1], side: [.5, 0], how: 'behind', say: 'Fold in half, right side behind.' },
    { fold: [-.14, -1, -.14, 1], side: [-.6, .4], how: 'over', top: 'half', say: 'Fold the front wide wing down.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [.14, -1, .14, 1], side: [.6, .4], how: 'over', say: 'Fold the other wing down to match.' },
    { say: 'Spread the sweeping wings and give it a soft toss. It banks in slow circles!', done: true }],
    end(c, look) { c.rotate(.42); const w = () => { c.beginPath(); c.moveTo(0, -.58); c.lineTo(.88, .12); c.lineTo(.72, .62); c.lineTo(.26, .42); c.lineTo(0, .64); c.lineTo(-.26, .42); c.lineTo(-.72, .62); c.lineTo(-.88, .12); c.closePath(); }; c.save(); c.shadowColor = '#0a083a66'; c.shadowBlur = 24; c.shadowOffsetY = 24; c.fillStyle = look.front; w(); c.fill(); c.restore(); dots(c, look, w); c.fillStyle = '#ffffff38'; c.beginPath(); c.moveTo(0, -.58); c.lineTo(-.88, .12); c.lineTo(-.72, .62); c.lineTo(-.26, .42); c.closePath(); c.fill(); c.fillStyle = look.back; c.beginPath(); c.moveTo(0, -.58); c.lineTo(.06, .66); c.lineTo(-.06, .66); c.closePath(); c.fill(); } },

  paperboat: { name: 'Classic boat', cat: 'planes', look: 1, hard: 'Tricky', paper: a4, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Fold the sheet in half, top half down over the bottom.' },
    { fold: [0, 0, 1, 1], side: [.72, 0], how: 'over', both: true, say: 'Fold both top corners down to meet in the middle.' },
    { fold: [-1, .74, 1, .74], side: [0, 1], how: 'over', top: 1, say: 'Fold the front bottom strip straight up.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [-1, .74, 1, .74], side: [0, 1], how: 'over', say: 'Fold the back bottom strip up to match. Now it looks like a paper hat!' },
    { fold: [.56, 0, .56, 1], side: [.72, .6], how: 'behind', both: true, say: 'Tuck the two poking corners neatly around the edges.' },
    { fold: [-1, .36, 1, .36], side: [0, .7], how: 'over', top: 2, say: 'Open the hat from underneath, flatten it into a diamond, and fold the front bottom corner up.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [-1, .36, 1, .36], side: [0, .7], how: 'over', say: 'Fold the back bottom corner up to match, then gently pull the two top corners apart!' },
    { say: 'Pop the hull open from underneath. Float it in the sink or a puddle!', done: true }],
    end(c, look) { ripples(c, .48, .88); c.save(); c.shadowColor = '#0a083a55'; c.shadowBlur = 18; c.shadowOffsetY = 14; const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); c.fill(); c.strokeStyle = '#1d235038'; c.lineWidth = .014; c.stroke(); }; poly([[-.38, .12], [0, -.68], [.38, .12]], look.back); poly([[-.88, -.06], [-.26, .16], [-.44, .44], [-.66, .44]], look.front); poly([[.88, -.06], [.26, .16], [.44, .44], [.66, .44]], look.front); poly([[-.88, -.06], [0, .14], [.88, -.06], [.54, .44], [-.54, .44]], look.front); dots(c, look, () => { c.beginPath(); c.moveTo(-.88, -.06); c.lineTo(0, .14); c.lineTo(.88, -.06); c.lineTo(.54, .44); c.lineTo(-.54, .44); c.closePath(); }); c.restore(); } },

  jet: { name: 'Supersonic jet', cat: 'planes', look: 0, hard: 'Tricky', paper: a4, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Fold the sheet in half the long way, then open it again.' },
    { fold: [0, -1, 1, 0], side: [.72, -1], how: 'over', both: true, say: 'Fold both top corners in to the middle line.' },
    { fold: [0, -1, .72, .738], side: [.72, -.28], how: 'over', both: true, say: 'Fold both slanted edges in to the middle line. Nice and pointy.' },
    { fold: [0, -1, .38, 1], side: [.65, .5], how: 'over', both: true, say: 'Fold them in one more time to make a needle-sharp jet nose!' },
    { fold: [0, -1, 0, 1], side: [.5, 0], how: 'behind', say: 'Fold it in half, right side behind.' },
    { fold: [-.06, -1, -.18, 1], side: [-.38, .6], how: 'over', top: 'half', say: 'Fold the front delta wing down sharply.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [.06, -1, .18, 1], side: [.38, .6], how: 'over', say: 'Fold the other delta wing down to match. Press every crease flat!' },
    { say: 'Open the wings into a sleek V. Throw it straight and smooth — whoosh!', done: true }],
    end(c, look) { c.rotate(.62); const w = () => { c.beginPath(); c.moveTo(0, -1); c.lineTo(.26, -.04); c.lineTo(.76, .74); c.lineTo(.12, .62); c.lineTo(0, .86); c.lineTo(-.12, .62); c.lineTo(-.76, .74); c.lineTo(-.26, -.04); c.closePath(); }; c.save(); c.shadowColor = '#0a083a70'; c.shadowBlur = 26; c.shadowOffsetY = 26; c.fillStyle = look.front; w(); c.fill(); c.restore(); dots(c, look, w); c.fillStyle = '#ffffff45'; c.beginPath(); c.moveTo(0, -1); c.lineTo(-.26, -.04); c.lineTo(-.76, .74); c.lineTo(-.12, .62); c.closePath(); c.fill(); c.fillStyle = look.back; c.beginPath(); c.moveTo(0, -1); c.lineTo(.06, .88); c.lineTo(-.06, .88); c.closePath(); c.fill(); } },

  // ---------------- FLOWERS & NATURE ----------------
  pinetree: { name: 'Pine tree', cat: 'nature', tall: true, look: 3, hard: 'Easy', paper: diamond, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Corner at the top. Fold it in half side to side, then open it again.' },
    { fold: [0, -1, Q, 0], side: [1, 0], how: 'over', both: true, say: 'Fold both top edges in to meet along the middle crease.' },
    { fold: [-1, .42, 1, .42], side: [0, 1], how: 'behind', say: 'Fold the bottom corner behind to make a neat flat tree.' },
    { say: 'Decorate it with a star and fairy lights. Make a whole paper forest!', done: true }],
    under(c) { c.fillStyle = '#8a5a3a'; c.fillRect(-.12, .4, .24, .44); },
    face(c) { c.fillStyle = '#ffd23a'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .06 : .14; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, -.98 + Math.sin(a) * r); } c.closePath(); c.fill(); for (const [x, y, col] of [[0, -.52, '#ff5f7a'], [-.12, -.2, '#ffd23a'], [.14, -.1, '#8fdcff'], [-.18, .18, '#ff8fc4'], [.06, .24, '#ffd23a'], [.22, .26, '#ff5f7a']]) { c.fillStyle = col; c.beginPath(); c.arc(x, y, .048, 0, 7); c.fill(); } } },

  leaf: { name: 'Autumn leaf', cat: 'nature', tall: true, look: 0, hard: 'Easy', paper: diamond, steps: [
    { crease: true, fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Corner at the top. Fold in half side to side, then open it again.' },
    { fold: [0, 1, Q, 0], side: [1, 0], how: 'over', both: true, say: 'Fold both bottom edges in to meet along the middle crease.' },
    { fold: [.26, -.78, .48, -.2], side: [.42, -.45], how: 'behind', both: true, say: 'Fold the two upper side corners behind slightly to round the leaf.' },
    { turn: true, say: 'Turn it over.' },
    { say: 'Draw tiny veins down the middle. Make red, gold, and orange ones for a garland!', done: true }],
    under(c) { line(c, .04); c.strokeStyle = '#8a5a3a'; c.moveTo(0, .74); c.quadraticCurveTo(.04, .92, .14, .98); c.stroke(); },
    face(c) { line(c, .022); c.globalAlpha = .5; c.moveTo(0, -.86); c.lineTo(0, .78); for (const y of [-.42, -.12, .18, .44]) for (const s of [-1, 1]) { c.moveTo(0, y); c.lineTo(s * .22, y - .16); } c.stroke(); c.globalAlpha = 1; } },

  mushroom: { name: 'Toadstool', cat: 'nature', look: 0, hard: 'Easy', paper: box, steps: [
    { fold: [-1, -.45, 1, -.45], side: [0, -.9], how: 'over', say: 'Square paper, white side up. Fold the top edge down to the middle for a bright mushroom cap.' },
    { fold: [.84, -.12, .24, .9], side: [.9, .9], how: 'behind', both: true, say: 'Fold both lower sides behind at a slant to make a sturdy white stalk.' },
    { fold: [.44, -.45, .9, -.12], side: [.9, -.45], how: 'behind', both: true, say: 'Fold the two top corners behind so the cap looks nice and dome-shaped.' },
    { say: 'Add big white spots on the cap. Maybe a tiny fairy lives underneath.', done: true }],
    face(c) { c.fillStyle = '#fff'; for (const [x, y, r] of [[-.44, -.16, .08], [-.14, -.3, .095], [.2, -.24, .085], [.48, -.14, .07], [0, -.09, .07]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.strokeStyle = '#4fb358'; c.lineWidth = .03; c.lineCap = 'round'; c.beginPath(); for (const x of [-.34, -.24, .26, .36]) { c.moveTo(x, .88); c.lineTo(x + (x < 0 ? -.06 : .06), .76); } c.stroke(); } },

  acorn: { name: 'Acorn', cat: 'nature', look: 2, hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, -.5, 1, -.5], side: [0, -1], how: 'over', say: 'Corner at the top. Fold the top corner down to the middle.' },
    { fold: [-1, -.24, 1, -.24], side: [0, -.45], how: 'over', say: 'Fold that top edge down once more to make a cosy acorn hat.' },
    { fold: [.58, -1, .42, 1], side: [.95, 0], how: 'behind', both: true, say: 'Fold both side corners behind to make a plump rounded nut.' },
    { fold: [-1, .84, 1, .84], side: [0, 1], how: 'behind', say: 'Fold the very bottom tip behind just a tiny bit.' },
    { say: 'Draw cross-hatches on its cap. Keep it safe from squirrels!', done: true }],
    under(c) { line(c, .06); c.strokeStyle = '#7a4b2a'; c.moveTo(0, -.24); c.quadraticCurveTo(.04, -.44, .12, -.48); c.stroke(); },
    face(c) { line(c, .016); c.globalAlpha = .45; for (let x = -.44; x <= .44; x += .18) { c.moveTo(x, -.24); c.lineTo(x + .14, .02); c.moveTo(x + .14, -.24); c.lineTo(x, .02); } c.stroke(); c.globalAlpha = 1; eyes(c, .13, .36, .04); line(c, .022); c.moveTo(-.07, .48); c.quadraticCurveTo(0, .55, .07, .48); c.stroke(); } },

  mountain: { name: 'Snowy peak', cat: 'nature', look: 1, hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to the top corner.' },
    { fold: [-1, -.64, 1, -.64], side: [0, -1], how: 'over', top: 1, say: 'Fold just the front top tip down. Look — a bright white snowcap appears!' },
    { fold: [-1, -.64, 1, -.64], side: [0, -1], how: 'behind', say: 'Fold the back tip behind as well so the peak has a neat flat ridge.' },
    { say: 'Draw a warm rising sun behind your mountain. You can stand it up on a desk!', done: true }],
    under(c) { c.fillStyle = '#ff6b57'; c.beginPath(); c.arc(.44, -.68, .22, 0, 7); c.fill(); },
    face(c) { c.fillStyle = '#ffffffcc'; for (const [x, y] of [[-.52, -.26], [.48, -.18]]) { c.beginPath(); c.arc(x, y, .08, 0, 7); c.arc(x + .09, y + .01, .07, 0, 7); c.arc(x - .08, y + .02, .06, 0, 7); c.fill(); } } },

  strawberry: { name: 'Strawberry', cat: 'nature', look: 0, hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Corner at the top. Fold the top corner down to the bottom corner.' },
    { fold: [.54, 0, .68, 1], side: [.95, .05], how: 'behind', both: true, say: 'Fold both side corners behind to make a plump berry shape.' },
    { fold: [.32, 0, .6, .24], side: [.52, .02], how: 'behind', both: true, say: 'Fold the two top shoulders behind a little so it looks nice and round.' },
    { fold: [-1, .82, 1, .82], side: [0, 1], how: 'behind', say: 'Fold the pointy bottom tip behind.' },
    { say: 'Draw a leafy green crown and golden seeds. Sweet as summer!', done: true }],
    face(c) { c.fillStyle = '#3fb85a'; c.beginPath(); c.moveTo(-.32, .02); c.lineTo(-.16, .18); c.lineTo(0, .06); c.lineTo(.16, .18); c.lineTo(.32, .02); c.lineTo(.18, -.03); c.lineTo(0, .01); c.lineTo(-.18, -.03); c.closePath(); c.fill(); c.fillStyle = '#ffd66b'; for (const [x, y] of [[-.26, .28], [0, .24], [.26, .28], [-.32, .48], [-.1, .44], [.12, .44], [.32, .48], [-.18, .64], [.02, .62], [.18, .64], [0, .74]]) { c.beginPath(); c.ellipse(x, y, .022, .036, 0, 0, 7); c.fill(); } } },

  blossom: { name: 'Four-petal flower', cat: 'nature', look: 4, hard: 'Medium', paper: box, steps: [
    { fold: [0, -.9, .9, 0], side: [.9, -.9], how: 'over', both: true, say: 'Square paper. Fold both top corners in to the exact middle.' },
    { fold: [.22, -.68, .68, -.22], side: [.08, -.08], how: 'over', both: true, own: true, top: 1, say: 'Fold those two pointy tips back outwards to open the top petals.' },
    { fold: [0, .9, .9, 0], side: [.9, .9], how: 'over', both: true, say: 'Fold both bottom corners in to the middle as well.' },
    { fold: [.22, .68, .68, .22], side: [.08, .08], how: 'over', both: true, own: true, top: 1, say: 'Fold the two lower tips back outwards to open the bottom petals.' },
    { say: 'Colour a sunny golden centre. Stick a few together for a spring bouquet!', done: true }],
    face(c) { c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(0, 0, .22, 0, 7); c.fill(); c.fillStyle = '#ff9a2a'; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; c.beginPath(); c.arc(Math.cos(a) * .11, Math.sin(a) * .11, .028, 0, 7); c.fill(); } } },

  lotus: { name: 'Lotus flower', cat: 'nature', look: 4, hard: 'Tricky', paper: box, steps: [
    { fold: [0, -.9, .9, 0], side: [.9, -.9], how: 'over', both: true, say: 'Square paper. Fold both top corners in to the middle.' },
    { fold: [0, .9, .9, 0], side: [.9, .9], how: 'over', both: true, say: 'Fold both bottom corners in to the middle.' },
    { fold: [-1, -.45, 1, -.45], side: [0, -.85], how: 'over', say: 'Fold the top corner down to the middle.' },
    { fold: [-1, .45, 1, .45], side: [0, .85], how: 'over', say: 'Fold the bottom corner up to the middle.' },
    { fold: [.45, -1, .45, 1], side: [.85, 0], how: 'over', both: true, say: 'Fold both side corners in to the middle. Now you have a neat smaller square.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [0, -.45, .45, 0], side: [.44, -.44], how: 'over', both: true, say: 'Fold both top corners in to the middle one more time.' },
    { fold: [0, .45, .45, 0], side: [.44, .44], how: 'over', both: true, say: 'Fold both bottom corners in to the middle, then gently peel the tucked petals forward from behind!' },
    { say: 'Open out both rings of petals. A blooming paper lotus for the centre of a table!', done: true }],
    end(c, look) { c.save(); c.shadowColor = '#0a083a55'; c.shadowBlur = 22; c.shadowOffsetY = 14; const petal = (a, r, w, col) => { c.save(); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(w, -r * .5, 0, -r); c.quadraticCurveTo(-w, -r * .5, 0, 0); c.fill(); c.strokeStyle = '#1d235038'; c.lineWidth = .014; c.stroke(); c.restore(); }; for (let i = 0; i < 8; i++) petal(i * Math.PI / 4 + Math.PI / 8, .86, .34, look.back); for (let i = 0; i < 8; i++) petal(i * Math.PI / 4, .72, .28, look.front); for (let i = 0; i < 4; i++) petal(i * Math.PI / 2 + Math.PI / 4, .46, .22, look.front); c.restore(); c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(0, 0, .18, 0, 7); c.fill(); c.fillStyle = '#ff9a2a'; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; c.beginPath(); c.arc(Math.cos(a) * .09, Math.sin(a) * .09, .026, 0, 7); c.fill(); } } },

  // ---------------- HATS, BOXES & CLOTHES ----------------
  crown: { name: 'Paper crown', cat: 'wear', look: 2, hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to meet the top corner.' },
    { fold: [.32, 0, .92, -.72], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners up so they stand tall on each side. Three royal points!' },
    { fold: [-1, -.18, 1, -.18], side: [0, 0], how: 'over', say: 'Fold the bottom edge up to make a smart golden headband.' },
    { say: 'Draw shiny jewels along the band. Long live the blanket fort!', done: true }],
    face(c) { for (const [x, col] of [[-.34, '#3fc8e8'], [0, '#ff5f7a'], [.34, '#5fc45a']]) { c.fillStyle = col; c.beginPath(); c.moveTo(x, -.35); c.lineTo(x + .07, -.27); c.lineTo(x, -.19); c.lineTo(x - .07, -.27); c.closePath(); c.fill(); line(c, .016); c.stroke(); } } },

  shorts: { name: 'Tiny shorts', cat: 'wear', look: 1, hard: 'Easy', paper: a4, steps: [
    { fold: [-1, .84, 1, .84], side: [0, 1], how: 'over', say: 'Rectangle paper. Fold a thin strip up along the bottom to make neat cuffs.' },
    { fold: [-1, -.8, 1, -.8], side: [0, -1], how: 'behind', say: 'Fold a strip behind along the top for a tidy waistband.' },
    { fold: [.36, -1, .36, 1], side: [.72, 0], how: 'over', both: true, say: 'Fold both long sides in so they meet down the middle.' },
    { fold: [0, .06, .18, .84], side: [.04, .78], how: 'over', both: true, own: true, top: 1, say: 'Fold the two bottom inside edges slightly outwards to separate the two legs.' },
    { say: 'Draw a button and two pockets. Pairs nicely with the tiny shirt!', done: true }],
    face(c) { c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(0, -.64, .048, 0, 7); c.fill(); line(c, .018); c.arc(0, -.64, .048, 0, 7); c.moveTo(-.34, -.54); c.lineTo(.34, -.54); c.stroke(); for (const s of [-1, 1]) { line(c, .016); c.moveTo(s * .34, -.46); c.quadraticCurveTo(s * .2, -.42, s * .18, -.28); c.stroke(); } } },

  wizardhat: { name: 'Wizard hat', cat: 'wear', look: 5, hard: 'Easy', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, 1], how: 'over', say: 'Corner at the top. Fold the bottom corner up to meet the top corner.' },
    { fold: [-1, -.2, 1, -.2], side: [0, 0], how: 'over', say: 'Fold the wide bottom edge up to make a broad hat brim.' },
    { fold: [-.12, -.62, .2, -.76], side: [0, -.95], how: 'over', say: 'Bend the pointy tip gently sideways for proper wizardly droop.' },
    { say: 'Draw a moon and tiny stars. Now practise saying abracadabra!', done: true }],
    face(c) { c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(-.02, -.5, .1, 0, 7); c.fill(); c.fillStyle = '#8f6bf0'; c.beginPath(); c.arc(.04, -.52, .085, 0, 7); c.fill(); c.fillStyle = '#ffd23a'; for (const [x, y] of [[-.26, -.34], [.28, -.36], [.14, -.64]]) { c.beginPath(); c.arc(x, y, .036, 0, 7); c.fill(); } c.strokeStyle = '#ffd23a'; c.lineWidth = .028; c.strokeRect(-.09, -.36, .18, .12); } },

  kimono: { name: 'Kimono', cat: 'wear', look: 4, hard: 'Medium', paper: a4, steps: [
    { fold: [-1, -.84, 1, -.84], side: [0, -1], how: 'behind', say: 'Rectangle paper. Fold a thin strip behind along the top for the collar.' },
    { fold: [.34, -1, .34, 1], side: [.72, 0], how: 'over', both: true, say: 'Fold both long sides in so they meet in the middle.' },
    { fold: [.14, -.84, .34, -.28], side: [.04, -.76], how: 'over', both: true, own: true, top: 1, say: 'Fold the two top inside corners outwards past the edge to drape wide kimono sleeves.' },
    { say: 'Draw a wide sash and tiny blossoms. Ready for a summer festival!', done: true }],
    face(c) { c.fillStyle = '#ffd23a'; c.fillRect(-.34, -.04, .68, .22); line(c, .02); c.strokeRect(-.34, -.04, .68, .22); c.fillStyle = '#ff5f7a'; c.beginPath(); c.ellipse(-.1, .07, .09, .055, -.2, 0, 7); c.ellipse(.1, .07, .09, .055, .2, 0, 7); c.fill(); c.fillStyle = '#fff'; for (const [x, y] of [[-.18, .48], [.16, .62], [-.1, .78]]) { c.beginPath(); c.arc(x, y, .048, 0, 7); c.fill(); } } },

  dress: { name: 'Party dress', cat: 'wear', look: 4, hard: 'Medium', paper: box, steps: [
    { fold: [.45, -1, .45, 1], side: [.9, 0], how: 'over', both: true, say: 'Square paper. Fold both sides in to meet down the middle.' },
    { fold: [-1, -.14, 1, -.14], side: [0, -.85], how: 'over', say: 'Fold the top part down just past the middle.' },
    { fold: [-1, -.04, 1, -.04], side: [0, .35], how: 'over', top: 3, say: 'Fold that front part back up, leaving a narrow tucked waist.' },
    { fold: [.22, -.04, .45, .9], side: [.08, .82], how: 'over', both: true, own: true, top: 1, say: 'Fold the two lower inside flaps angled outwards past the edge to flare the skirt.' },
    { fold: [.26, -.9, .45, -.16], side: [.42, -.82], how: 'behind', both: true, say: 'Tuck the two top corners behind to shape the shoulders.' },
    { say: 'Add a ribbon bow at the waist. Ready for a twirl!', done: true }],
    face(c) { c.fillStyle = '#ffd23a'; c.fillRect(-.28, -.14, .56, .1); c.beginPath(); c.arc(0, -.09, .055, 0, 7); c.fill(); c.fillStyle = '#ffffffcc'; for (const [x, y] of [[-.28, .6], [-.1, .68], [.1, .68], [.28, .6]]) { c.beginPath(); c.arc(x, y, .04, 0, 7); c.fill(); } } },

  snackbowl: { name: 'Snack bowl', cat: 'wear', look: 3, hard: 'Medium', paper: box, steps: [
    { fold: [0, -.9, .9, 0], side: [.9, -.9], how: 'over', both: true, say: 'Square paper. Fold both top corners in to the middle.' },
    { fold: [0, .9, .9, 0], side: [.9, .9], how: 'over', both: true, say: 'Fold both bottom corners in to the middle.' },
    { fold: [-1, -.62, 1, -.62], side: [0, -.88], how: 'over', say: 'Fold the top point down a little to make the back rim.' },
    { fold: [-1, .62, 1, .62], side: [0, .88], how: 'over', say: 'Fold the bottom point up to match.' },
    { fold: [.62, -1, .62, 1], side: [.88, 0], how: 'over', both: true, say: 'Fold both side points in to make the side rims, then stand all four rims up!' },
    { say: 'A sturdy little dish for raisins, buttons, or shiny pebbles.', done: true }],
    end(c, look) { c.save(); c.shadowColor = '#0a083a55'; c.shadowBlur = 22; c.shadowOffsetY = 18; const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); c.fill(); c.strokeStyle = '#1d235038'; c.lineWidth = .014; c.stroke(); }; poly([[-.78, -.1], [-.44, -.44], [.44, -.44], [.78, -.1], [.54, .34], [-.54, .34]], look.back); poly([[-.78, -.1], [-.54, .34], [-.46, .58], [-.72, .16]], look.front); poly([[.78, -.1], [.54, .34], [.46, .58], [.72, .16]], look.front); poly([[-.54, .34], [.54, .34], [.46, .58], [-.46, .58]], look.front); dots(c, look, () => { c.beginPath(); c.moveTo(-.54, .34); c.lineTo(.54, .34); c.lineTo(.46, .58); c.lineTo(-.46, .58); c.closePath(); }); c.restore(); for (const [x, y, col] of [[-.22, -.02, '#ff5f7a'], [.02, -.1, '#ffd23a'], [.22, .02, '#8f6bf0'], [-.06, .1, '#ff7a5c'], [.16, -.12, '#3fc8e8']]) { c.fillStyle = col; c.beginPath(); c.arc(x, y, .09, 0, 7); c.fill(); } } },

  masubox: { name: 'Masu box', cat: 'wear', look: 5, hard: 'Tricky', paper: box, steps: [
    { fold: [0, -.9, .9, 0], side: [.9, -.9], how: 'over', both: true, say: 'Square paper. Fold both top corners in to the middle.' },
    { fold: [0, .9, .9, 0], side: [.9, .9], how: 'over', both: true, say: 'Fold both bottom corners in to the middle.' },
    { spin: Math.PI / 4, say: 'Turn the square round so the flat edges are at the top and bottom.' },
    { fold: [.318, -1, .318, 1], side: [.6, 0], how: 'over', both: true, say: 'Fold both side edges in to meet at the middle.' },
    { fold: [-1, -.318, 1, -.318], side: [0, -.6], how: 'over', say: 'Fold the top edge down to the middle.' },
    { fold: [-1, .318, 1, .318], side: [0, .6], how: 'over', say: 'Fold the bottom edge up to the middle, then open the top and bottom flaps to lift the four walls up!' },
    { say: 'Fold the two end flaps over the walls to lock the corners. Make a slightly bigger one for a lid!', done: true }],
    end(c, look) { c.save(); c.shadowColor = '#0a083a55'; c.shadowBlur = 24; c.shadowOffsetY = 20; const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); c.fill(); c.strokeStyle = '#1d235038'; c.lineWidth = .014; c.stroke(); }; poly([[0, -.58], [.74, -.16], [0, .24], [-.74, -.16]], look.back); poly([[-.74, -.16], [0, -.58], [0, -.12], [-.74, .22]], look.back); poly([[.74, -.16], [0, -.58], [0, -.12], [.74, .22]], '#00000012'); poly([[-.74, -.16], [0, .24], [0, .7], [-.74, .28]], look.front); poly([[.74, -.16], [0, .24], [0, .7], [.74, .28]], look.front); dots(c, look, () => { c.beginPath(); c.moveTo(-.74, -.16); c.lineTo(0, .24); c.lineTo(.74, -.16); c.lineTo(.74, .28); c.lineTo(0, .7); c.lineTo(-.74, .28); c.closePath(); }); poly([[.74, -.16], [0, .24], [0, .7], [.74, .28]], '#0a083a22'); c.restore(); } },

  // ---------------- NOTES, STARS & TOYS ----------------
  fan: { name: 'Accordion fan', cat: 'gifts', look: 2, hard: 'Easy', paper: a4, steps: [
    { fold: [-1, .72, 1, .72], side: [0, 1], how: 'over', say: 'Rectangle paper. Fold a narrow strip up along the bottom edge.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [-1, .44, 1, .44], side: [0, .7], how: 'over', say: 'Fold the strip up again, the same width.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [-1, .16, 1, .16], side: [0, .42], how: 'over', say: 'Fold up again. Back and forth, like little stairs!' },
    { turn: true, say: 'Turn it over.' },
    { fold: [-1, -.12, 1, -.12], side: [0, .14], how: 'over', say: 'Keep zig-zagging all the way to the top edge.' },
    { say: 'Pinch the bottom end tight and spread the pleats wide. Instant cool breeze!', done: true }],
    end(c, look) { c.save(); c.shadowColor = '#0a083a55'; c.shadowBlur = 22; c.shadowOffsetY = 18; const n = 9; for (let i = 0; i < n; i++) { const a1 = -Math.PI + .24 + (i / n) * (Math.PI - .48), a2 = -Math.PI + .24 + ((i + 1) / n) * (Math.PI - .48); c.fillStyle = i % 2 ? look.back : look.front; c.beginPath(); c.moveTo(0, .52); c.lineTo(Math.cos(a1) * .9, .52 + Math.sin(a1) * .9); c.lineTo(Math.cos(a2) * .9, .52 + Math.sin(a2) * .9); c.closePath(); c.fill(); c.strokeStyle = '#1d235035'; c.lineWidth = .012; c.stroke(); } c.restore(); c.fillStyle = '#ff5f7a'; c.beginPath(); c.roundRect(-.14, .44, .28, .18, .06); c.fill(); } },

  note: { name: 'Secret note', cat: 'gifts', look: 3, hard: 'Easy', paper: a4, steps: [
    { fold: [0, -1, 0, 1], side: [.5, 0], how: 'over', say: 'Write your secret message on the plain side, then fold the right half over the left.' },
    { fold: [-1, 0, 1, 0], side: [-.3, .8], how: 'over', say: 'Fold the bottom half up to meet the top.' },
    { fold: [-.72, -.28, 0, -1], side: [-.72, -1], how: 'over', say: 'Fold the top-left corner down diagonally.' },
    { fold: [-1, -.28, 1, -.28], side: [-.2, -.6], how: 'tuck', under: 1, say: 'Fold the top flap down and tuck its corner snugly into the front pocket!' },
    { say: 'No tape needed! Draw a little arrow so your friend knows where to pull.', done: true }],
    face(c) { c.fillStyle = '#ffd23a'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .05 : .11; c[i ? 'lineTo' : 'moveTo'](-.36 + Math.cos(a) * r, -.1 + Math.sin(a) * r); } c.closePath(); c.fill(); } },

  piano: { name: 'Little piano', cat: 'gifts', look: 5, hard: 'Medium', paper: box, steps: [
    { fold: [-1, 0, 1, 0], side: [0, .9], how: 'over', say: 'Square paper. Fold the bottom half up to meet the top.' },
    { fold: [.45, -1, .45, 0], side: [.9, -.45], how: 'over', both: true, say: 'Fold both sides in to meet at the middle.' },
    { fold: [.26, -.9, .45, -.64], side: [.44, -.88], how: 'behind', both: true, say: 'Tuck the two top corners behind to shape the piano cabinet.' },
    { fold: [-1, -.34, 1, -.34], side: [0, -.05], how: 'over', top: 2, say: 'Fold the front bottom flap up a little to make the keyboard shelf.' },
    { say: 'Draw black and white keys and tap out a tiny tune!', done: true }],
    face(c) { c.fillStyle = '#fff'; c.fillRect(-.42, -.52, .84, .18); line(c, .016); c.strokeRect(-.42, -.52, .84, .18); for (let i = 1; i < 7; i++) { const x = -.42 + i * .12; c.beginPath(); c.moveTo(x, -.52); c.lineTo(x, -.34); c.stroke(); } c.fillStyle = '#1d2350'; for (const x of [-.34, -.22, .02, .14, .26]) c.fillRect(x, -.52, .07, .1); c.fillStyle = '#fff8ea'; c.fillRect(-.18, -.78, .36, .2); line(c, .014); c.strokeRect(-.18, -.78, .36, .2); } },

  popper: { name: 'Paper banger', cat: 'gifts', look: 0, hard: 'Medium', paper: a4, steps: [
    { fold: [0, -1, 1, 0], side: [.72, -1], how: 'over', both: true, say: 'Use a sturdy sheet. Fold both top corners in to the middle line.' },
    { fold: [0, 1, 1, 0], side: [.72, 1], how: 'over', both: true, say: 'Fold both bottom corners in to the middle line too.' },
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Fold the top half down over the bottom half.' },
    { fold: [0, -1, 0, 1], side: [.5, 0], how: 'behind', say: 'Fold it in half side to side, right side behind.' },
    { say: 'Hold the two loose corners at the bottom and flick your wrist fast downwards — POP! Fold it back to pop again.', done: true }],
    end(c, look) { c.save(); c.shadowColor = '#0a083a55'; c.shadowBlur = 20; c.shadowOffsetY = 16; const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); c.fill(); c.strokeStyle = '#1d235038'; c.lineWidth = .014; c.stroke(); }; poly([[-.78, .22], [.14, -.52], [.28, .58]], look.front); poly([[-.78, .22], [.68, -.32], [.28, .58]], look.back); poly([[-.78, .22], [.82, .18], [.28, .58]], look.front); c.restore(); c.strokeStyle = '#ffd23a'; c.lineWidth = .04; c.lineCap = 'round'; for (const [x1, y1, x2, y2] of [[.3, -.64, .36, -.82], [.62, -.48, .78, -.6], [.78, -.16, .94, -.2]]) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); } } },

  fortuneteller: { name: 'Fortune teller', cat: 'gifts', look: 2, hard: 'Tricky', paper: box, steps: [
    { fold: [0, -.9, .9, 0], side: [.9, -.9], how: 'over', both: true, say: 'Square paper. Fold both top corners in to the exact middle.' },
    { fold: [0, .9, .9, 0], side: [.9, .9], how: 'over', both: true, say: 'Fold both bottom corners in to the middle as well.' },
    { turn: true, say: 'Turn the whole thing over.' },
    { fold: [-1, -.45, 1, -.45], side: [0, -.85], how: 'over', say: 'Fold the top corner down to the middle.' },
    { fold: [-1, .45, 1, .45], side: [0, .85], how: 'over', say: 'Fold the bottom corner up to the middle.' },
    { fold: [.45, -1, .45, 1], side: [.85, 0], how: 'over', both: true, say: 'Fold both side corners in to the middle. Now you have four neat squares.' },
    { crease: true, fold: [-1, 0, 1, 0], side: [0, -.4], how: 'over', say: 'Fold it in half top to bottom, then open it again.' },
    { crease: true, fold: [0, -1, 0, 1], side: [.4, 0], how: 'over', say: 'Fold it in half side to side, then open it again.' },
    { say: 'Write colours outside, numbers inside, and silly fortunes under the flaps. Slip your fingers underneath and snap!', done: true }],
    end(c, look) { c.save(); c.shadowColor = '#0a083a55'; c.shadowBlur = 22; c.shadowOffsetY = 18; const cols = ['#ff5f7a', '#3fc8e8', '#5fc45a', '#ffd23a']; for (let i = 0; i < 4; i++) { const sx = i % 2 ? 1 : -1, sy = i < 2 ? -1 : 1; c.fillStyle = look.front; c.beginPath(); c.moveTo(0, 0); c.lineTo(sx * .74, sy * .08); c.lineTo(sx * .66, sy * .66); c.lineTo(sx * .08, sy * .74); c.closePath(); c.fill(); c.strokeStyle = '#1d235038'; c.lineWidth = .014; c.stroke(); c.fillStyle = cols[i]; c.beginPath(); c.arc(sx * .36, sy * .36, .14, 0, 7); c.fill(); } c.restore(); } },

  pinwheel: { name: 'Pinwheel', cat: 'gifts', look: 0, hard: 'Tricky', paper: box, steps: [
    { fold: [.45, -1, .45, 1], side: [.9, 0], how: 'over', both: true, say: 'Square paper. Fold both sides in to meet at the middle.' },
    { fold: [-1, -.45, 1, -.45], side: [0, -.85], how: 'over', say: 'Fold the top edge down to the middle.' },
    { fold: [-1, .45, 1, .45], side: [0, .85], how: 'over', say: 'Fold the bottom edge up to meet it.' },
    { fold: [.14, -.45, .45, -.14], side: [.08, -.38], how: 'over', both: true, own: true, top: 1, say: 'Pull the two upper inner corners diagonally outwards into pointed sails.' },
    { fold: [.14, .45, .45, .14], side: [.08, .38], how: 'over', both: true, own: true, top: 1, say: 'Pull the two lower inner corners outwards too, then turn one top sail up and one bottom sail down!' },
    { say: 'Now you have four spinning sails! Blow gently and watch it whirl.', done: true }],
    end(c, look) { c.save(); c.shadowColor = '#0a083a55'; c.shadowBlur = 22; c.shadowOffsetY = 16; for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * Math.PI / 2); c.fillStyle = look.front; c.beginPath(); c.moveTo(0, 0); c.lineTo(.36, -.36); c.lineTo(.82, -.36); c.lineTo(.46, 0); c.closePath(); c.fill(); c.strokeStyle = '#1d235038'; c.lineWidth = .014; c.stroke(); c.fillStyle = look.back; c.beginPath(); c.moveTo(0, 0); c.lineTo(.36, -.36); c.lineTo(0, -.36); c.closePath(); c.fill(); c.stroke(); c.restore(); } c.restore(); c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(0, 0, .09, 0, 7); c.fill(); line(c, .016); c.arc(0, 0, .09, 0, 7); c.stroke(); } },

  waterbomb: { name: 'Paper balloon', cat: 'gifts', look: 4, hard: 'Tricky', paper: diamond, steps: [
    { fold: [-1, 0, 1, 0], side: [0, -1], how: 'over', say: 'Corner at the top. Fold the top corner down to the bottom corner.' },
    { fold: [0, 0, .5, .5], side: [1, 0], how: 'over', both: true, say: 'Fold both side corners down to meet the bottom corner.' },
    { fold: [.25, 0, .25, 1], side: [.48, .5], how: 'over', both: true, top: 2, say: 'Fold both side corners of the front diamond in to the middle line.' },
    { fold: [-1, .26, 1, .26], side: [.12, .08], how: 'over', top: 2, say: 'Fold the two little loose top flaps down and tuck them into the side pockets.' },
    { turn: true, say: 'Turn it over.' },
    { fold: [.25, 0, .25, 1], side: [.48, .5], how: 'over', both: true, top: 2, say: 'Fold both side corners in to the middle on this side too, and tuck the top flaps in.' },
    { say: 'Find the tiny hole at the bottom and blow one gentle puff — pop! A bouncy paper balloon!', done: true }],
    end(c, look) { c.save(); c.shadowColor = '#0a083a55'; c.shadowBlur = 24; c.shadowOffsetY = 20; const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); c.fill(); c.strokeStyle = '#1d235035'; c.lineWidth = .014; c.stroke(); }; poly([[0, -.76], [.64, -.36], [0, -.02], [-.64, -.36]], look.back); poly([[-.64, -.36], [0, -.02], [0, .72], [-.64, .34]], look.front); poly([[.64, -.36], [0, -.02], [0, .72], [.64, .34]], look.front); dots(c, look, () => { c.beginPath(); c.moveTo(-.64, -.36); c.lineTo(0, -.02); c.lineTo(.64, -.36); c.lineTo(.64, .34); c.lineTo(0, .72); c.lineTo(-.64, .34); c.closePath(); }); poly([[.64, -.36], [0, -.02], [0, .72], [.64, .34]], '#0a083a20'); c.restore(); line(c, .016); c.globalAlpha = .35; c.moveTo(-.64, -.36); c.lineTo(0, .72); c.moveTo(.64, -.36); c.lineTo(0, .72); c.moveTo(-.64, .34); c.lineTo(0, -.02); c.moveTo(.64, .34); c.lineTo(0, -.02); c.stroke(); c.globalAlpha = 1; } },
};
