// The turtle's language, with no drawing in it, so that it can be tested by itself.
export const BLOCKS = { go: ['Forward', '#3f9fdc', 50, [5, 10, 15, 20, 30, 40, 50, 60, 80, 100, 120, 150]], back: ['Back', '#3f9fdc', 50, [5, 10, 15, 20, 30, 40, 50, 60, 80, 100, 120, 150]], right: ['Turn right', '#8b62d0', 90, [5, 10, 15, 20, 30, 36, 45, 60, 72, 90, 120, 144, 150, 180]], left: ['Turn left', '#8b62d0', 90, [5, 10, 15, 20, 30, 36, 45, 60, 72, 90, 120, 144, 150, 180]], repeat: ['Repeat', '#e08a1c', 4, [2, 3, 4, 5, 6, 8, 10, 12, 18, 24, 36]], colour: ['Colour', '#d8438f', 0], rainbow: ['Next colour', '#d8438f'], wide: ['Pen size', '#2fa38a', 4, [2, 4, 8, 14, 22]], up: ['Pen up', '#2fa38a'], down: ['Pen down', '#2fa38a'], grow: ['Grow steps by', '#5a7a2f', 5, [1, 2, 5, 10, 20, -1, -2, -5, -10]], stamp: ['Stamp', '#d8438f', 0], home: ['Jump home', '#3f9fdc'] };
export const STAMPS = ['star', 'heart', 'ring', 'button', 'cloud', 'note'], draws = (b) => b.op === 'go' || b.op === 'back';
export const INK = ['#ff5f5f', '#ffae2b', '#ffe04a', '#6fe06a', '#4fd6ff', '#8f8bff', '#ff8fd6', '#ffffff'];
/** Runs a program and returns every step the turtle takes. Stops kindly at `most` steps. */
export function run(prog, most = 6000) {
  const s = { x: 0, y: 0, a: -90, pen: true, col: 0, w: 4, extra: 0 }, out = []; let cut = false;
  const go = (list) => {
    for (const b of list) {
      if (out.length >= most) { cut = true; return; }
      const from = { ...s };
      if (b.op === 'repeat') { for (let i = 0; i < b.n && !cut; i++) { if (!b.in.length) break; go(b.in); } continue; }
      if (draws(b)) { const d = (b.n + s.extra) * (b.op === 'back' ? -1 : 1); s.x += Math.cos(s.a * Math.PI / 180) * d; s.y += Math.sin(s.a * Math.PI / 180) * d; }
      else if (b.op === 'right') s.a += b.n; else if (b.op === 'left') s.a -= b.n;
      else if (b.op === 'colour') s.col = b.n; else if (b.op === 'rainbow') s.col = (s.col + 1) % (INK.length - 1);
      else if (b.op === 'wide') s.w = b.n; else if (b.op === 'up') s.pen = false; else if (b.op === 'down') s.pen = true; else if (b.op === 'grow') s.extra += b.n; else if (b.op === 'home') { s.x = s.y = 0; s.a = -90; }
      out.push({ b, from, to: { ...s } });
    }
  };
  go(prog); return { steps: out, cut };
}
const dots = (steps) => { const pts = []; for (const { b, from, to } of steps) if (draws(b) && from.pen) { const n = Math.max(1, Math.round(Math.hypot(to.x - from.x, to.y - from.y) / 5)); for (let i = 0; i <= n; i++) pts.push([from.x + (to.x - from.x) * i / n, from.y + (to.y - from.y) * i / n]); } return pts; };
/** Did two programs draw the same picture, whichever way they went about it? */
export function same(a, b) { const A = dots(run(a).steps), B = dots(run(b).steps), near = (P, Q) => P.length > 0 && P.every(([x, y]) => Q.some(([u, v]) => (x - u) ** 2 + (y - v) ** 2 < 20)); return near(A, B) && near(B, A); }
export const count = (l) => l.reduce((n, b) => n + 1 + (b.in ? count(b.in) : 0), 0);
const go = (n) => ({ op: 'go', n }), right = (n) => ({ op: 'right', n }), left = (n) => ({ op: 'left', n }), back = (n) => ({ op: 'back', n }), rep = (n, ...i) => ({ op: 'repeat', n, in: i }), k = (op, n) => ({ op, n });
export const QUESTS = [
  ['First steps', 'Send the turtle along the dotted line. Tap Forward, then press Go.', [go(100)]],
  ['Round the corner', 'Forward, turn right, then forward again.', [go(100), right(90), go(100)]],
  ['Stairs', 'Up, along, up, along. Turn right, then turn left.', [go(50), right(90), go(50), left(90), go(50), right(90), go(50)]],
  ['Square', 'Four sides and four corners. The Repeat block can save you a lot of tapping.', [rep(4, go(80), right(90))]],
  ['Triangle', 'Three sides this time. The turtle has to turn further: try 120.', [rep(3, go(100), right(120))]],
  ['Honeycomb', 'Six sides. Turning all the way round is 360. What is 360 shared by 6?', [rep(6, go(60), right(60))]],
  ['Star', 'Five points. Each turn is a very sharp 144.', [rep(5, go(120), right(144))]],
  ['Dashes', 'Pen up means walk without drawing. Pen down starts again.', [rep(4, go(30), k('up'), go(20), k('down'))]],
  ['Windmill', 'A square inside a Repeat, inside another Repeat.', [rep(4, rep(4, go(60), right(90)), right(90))]],
  ['Flower', 'Six squares, turning a little between each one.', [rep(6, rep(4, go(60), right(90)), right(60))]],
  ['Spiral', 'Grow makes every step longer than the last.', [rep(12, go(20), right(90), k('grow', 10))]],
  ['Letter T', 'Back walks backwards and draws as it goes. No turning round needed.', [go(100), left(90), go(40), back(80)]],
  ['Little house', 'Draw the square walls first. Then climb the wall again and add a roof.', [rep(4, go(80), right(90)), go(80), right(30), go(80), right(120), go(80)]],
  ['Castle wall', 'Up, along, down, along. How many times does it happen?', [rep(4, go(30), right(90), go(20), right(90), go(30), left(90), go(20), left(90))]],
  ['Comb', 'Each tooth is Forward and then Back. Then a little step sideways.', [rep(6, go(60), back(60), right(90), go(20), left(90))]],
  ['Round pond', 'Turtles cannot walk in a curve. They take lots of tiny steps and turn a tiny bit: 36 lots of 10.', [rep(36, go(10), right(10))]],
  ['Bow tie', 'Two triangles, nose to nose. Turn right round between them.', [rep(2, rep(3, go(80), right(120)), right(180))]],
  ['Stepping stones', 'Three small squares with gaps. Lift the pen up to hop across.', [rep(3, rep(4, go(30), right(90)), k('up'), right(90), go(50), left(90), k('down'))]],
  ['Boxes in boxes', 'Four squares that share a corner. Each one is 20 bigger than the last.', [rep(4, rep(4, go(20), right(90)), k('grow', 20))]],
  ['Twelve points', 'Like the star, but busier. A turn of 150 does it.', [rep(12, go(120), right(150))]],
  ['Sunshine', 'Twelve rays with a gap in the middle. Pen up, walk out, draw, then come Back.', [rep(12, k('up'), go(30), k('down'), go(50), k('up'), back(80), k('down'), right(30))]],
  ['Snowflake arm', 'Six arms, and every arm has two little twigs near the end.', [rep(6, go(60), left(45), go(20), back(20), right(90), go(20), back(20), left(45), back(60), right(60))]],
  ['Snail shell', 'Tiny steps and tiny turns make a circle. Grow turns the circle into a snail.', [rep(36, go(5), right(20), k('grow', 1))]],
  ['Six petals', 'One edge of a petal is six steps of 15, turning 15 each time. Two edges make a petal.', [rep(6, rep(2, rep(6, go(15), right(15)), right(90)), right(60))]],
];

export const SHOWS = { Sunburst: [k('colour', 1), rep(18, go(100), right(150), k('rainbow'), go(100), right(170 - 20))], Rose: [k('colour', 6), rep(12, rep(6, go(50), right(60)), right(30), k('rainbow'))], Whirl: [k('colour', 4), rep(36, go(10), right(60), k('grow', 5), k('rainbow'))], Snowflake: [k('colour', 7), rep(6, rep(3, go(20), left(60), go(15), back(15), right(120), go(15), back(15), left(60)), back(60), right(60))],
  Firework: [k('colour', 1), rep(24, k('up'), go(20), k('down'), go(80), k('stamp', 0), k('up'), back(100), k('down'), right(15), k('rainbow'))],
  'Daisy chain': [k('wide', 4), rep(8, k('up'), go(80), k('down'), k('colour', 7), rep(8, go(18), back(18), right(45)), k('colour', 2), k('stamp', 3), k('up'), back(80), k('down'), right(45))],
  Galaxy: [k('colour', 5), k('wide', 2), rep(72, go(5), right(62), k('grow', 2), k('rainbow'))],
  'Woven basket': [k('colour', 1), rep(36, rep(4, go(70), right(90)), right(10), k('rainbow'))],
  'Fish scales': [k('colour', 4), k('wide', 2), rep(12, rep(36, go(8), right(10)), right(30), k('rainbow'))],
  'Heart parade': [k('colour', 6), rep(10, k('up'), go(90), k('stamp', 1), back(90), k('down'), rep(5, go(30), right(72)), right(36), k('rainbow'))] };
// What will it draw? The first program is the one shown. The other two draw something nearly the same.
export const GUESSES = [
  [[go(50), right(90), go(50)], [go(50), left(90), go(50)], [go(50), right(90), go(50), right(90), go(50)]],
  [[rep(3, go(80), right(120))], [rep(4, go(80), right(90))], [rep(5, go(80), right(72))]],
  [[rep(4, go(50), right(90))], [rep(2, go(50), right(90))], [rep(3, go(50), right(90))]],
  [[go(80), left(90), go(30), back(60)], [go(80), left(90), go(30)], [go(80), right(90), go(30), left(90), go(30)]],
  [[rep(3, go(30), k('up'), go(20), k('down'))], [rep(3, go(50))], [rep(3, go(30), right(90), go(20), left(90))]],
  [[rep(8, go(40), right(45))], [rep(6, go(50), right(60))], [rep(8, go(40), back(40), right(45))]],
  [[rep(5, go(90), right(144))], [rep(5, go(60), right(72))], [rep(12, go(90), right(150))]],
  [[rep(6, rep(3, go(50), right(120)), right(60))], [rep(3, rep(3, go(50), right(120)), right(120))], [rep(6, rep(4, go(50), right(90)), right(60))]],
  [[rep(6, go(20), right(90), k('grow', 10))], [rep(4, go(60), right(90))], [rep(9, go(20), right(60), k('grow', 10))]],
  [[rep(12, go(60), back(60), right(30))], [rep(12, go(30), right(30))], [rep(4, go(60), back(60), right(90))]],
  [[rep(4, k('up'), go(50), k('stamp', 1), back(50), right(90))], [rep(4, go(50), k('stamp', 1), back(50), right(90))], [rep(8, k('up'), go(50), k('stamp', 1), back(50), right(45))]],
  [[rep(4, rep(3, go(40), right(90)), left(180))], [rep(4, rep(4, go(40), right(90)), right(90))], [rep(4, go(40), right(90), go(40), left(90))]],
];
/** The program in words, one line for each block, so a hint can read it out. */
export const words = (l, deep = 0) => l.flatMap((b) => [`${'\u2003'.repeat(deep)}${BLOCKS[b.op][0]}${b.n !== undefined && b.op !== 'colour' && b.op !== 'stamp' ? ` ${b.n}` : ''}${b.op === 'repeat' ? ' times' : ''}`, ...(b.in ? words(b.in, deep + 1) : [])]);
