// The turtle's language, with no drawing in it, so that it can be tested by itself.
export const BLOCKS = { go: ['Forward', '#3f9fdc', 50, [10, 20, 30, 40, 50, 60, 80, 100, 120, 150]], right: ['Turn right', '#8b62d0', 90, [15, 30, 36, 45, 60, 72, 90, 120, 144, 150, 180]], left: ['Turn left', '#8b62d0', 90, [15, 30, 36, 45, 60, 72, 90, 120, 144, 150, 180]], repeat: ['Repeat', '#e08a1c', 4, [2, 3, 4, 5, 6, 8, 10, 12, 18, 24, 36]], colour: ['Colour', '#d8438f', 0], rainbow: ['Next colour', '#d8438f'], wide: ['Pen size', '#2fa38a', 4, [2, 4, 8, 14, 22]], up: ['Pen up', '#2fa38a'], down: ['Pen down', '#2fa38a'], grow: ['Grow steps by', '#5a7a2f', 5, [1, 2, 5, 10]], stamp: ['Stamp', '#2fa38a'] };
export const INK = ['#ff5f5f', '#ffae2b', '#ffe04a', '#6fe06a', '#4fd6ff', '#8f8bff', '#ff8fd6', '#ffffff'];
/** Runs a program and returns every step the turtle takes. Stops kindly at `most` steps. */
export function run(prog, most = 6000) {
  const s = { x: 0, y: 0, a: -90, pen: true, col: 0, w: 4, extra: 0 }, out = []; let cut = false;
  const go = (list) => {
    for (const b of list) {
      if (out.length >= most) { cut = true; return; }
      const from = { ...s };
      if (b.op === 'repeat') { for (let i = 0; i < b.n && !cut; i++) { if (!b.in.length) break; go(b.in); } continue; }
      if (b.op === 'go') { const d = b.n + s.extra; s.x += Math.cos(s.a * Math.PI / 180) * d; s.y += Math.sin(s.a * Math.PI / 180) * d; }
      else if (b.op === 'right') s.a += b.n; else if (b.op === 'left') s.a -= b.n;
      else if (b.op === 'colour') s.col = b.n; else if (b.op === 'rainbow') s.col = (s.col + 1) % (INK.length - 1);
      else if (b.op === 'wide') s.w = b.n; else if (b.op === 'up') s.pen = false; else if (b.op === 'down') s.pen = true; else if (b.op === 'grow') s.extra += b.n;
      out.push({ b, from, to: { ...s } });
    }
  };
  go(prog); return { steps: out, cut };
}
const dots = (steps) => { const pts = []; for (const { b, from, to } of steps) if (b.op === 'go' && from.pen) { const n = Math.max(1, Math.round(Math.hypot(to.x - from.x, to.y - from.y) / 5)); for (let i = 0; i <= n; i++) pts.push([from.x + (to.x - from.x) * i / n, from.y + (to.y - from.y) * i / n]); } return pts; };
/** Did two programs draw the same picture, whichever way they went about it? */
export function same(a, b) { const A = dots(run(a).steps), B = dots(run(b).steps), near = (P, Q) => P.length > 0 && P.every(([x, y]) => Q.some(([u, v]) => (x - u) ** 2 + (y - v) ** 2 < 20)); return near(A, B) && near(B, A); }
export const count = (l) => l.reduce((n, b) => n + 1 + (b.in ? count(b.in) : 0), 0);
const go = (n) => ({ op: 'go', n }), right = (n) => ({ op: 'right', n }), left = (n) => ({ op: 'left', n }), rep = (n, ...i) => ({ op: 'repeat', n, in: i }), k = (op, n) => ({ op, n });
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
];
export const SHOWS = { Sunburst: [k('colour', 1), rep(18, go(100), right(150), k('rainbow'), go(100), right(170 - 20))], Rose: [k('colour', 6), rep(12, rep(6, go(50), right(60)), right(30), k('rainbow'))], Whirl: [k('colour', 4), rep(36, go(10), right(60), k('grow', 5), k('rainbow'))], Snowflake: [k('colour', 7), rep(6, go(60), rep(3, go(20), left(180), go(20), right(120)), left(180), go(60), left(180), right(60))] };
