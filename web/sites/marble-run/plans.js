// Puzzles: where marbles come in, where the buckets are, what is in the way [x1, y1, x2, y2], and what is already screwed to the board.
// `sol` is one way of doing it: the robot plays it, and "A hint" shows it a bit at a time. `say` is only there when the title is not enough.
const P = (t, x, y, a = 0, n) => ({ t, x, y, a, ...(n === undefined ? {} : { n }) });
export const LEVELS = [
  { name: 'Say hello to a plank', in: 160, outs: [[540, 690]], walls: [], use: ['plank'] },
  { name: 'Over the wall', in: 120, outs: [[600, 690]], walls: [[370, 420, 370, 740]], use: ['plank'] },
  { name: 'Zig, then zag', in: 360, outs: [[360, 690]], walls: [[250, 330, 470, 330]], use: ['plank'] },
  { name: 'Through the gap', in: 100, outs: [[620, 690]], walls: [[300, 60, 300, 330], [300, 450, 300, 740]], use: ['plank'] },
  { name: 'The long way down', in: 620, outs: [[620, 690]], walls: [[440, 250, 720, 250], [0, 440, 250, 440], [540, 560, 720, 560]], use: ['plank'] },
  { name: 'Up on a shelf', in: 110, outs: [[610, 430]], walls: [[540, 480, 690, 480]], use: ['plank'] },
  { name: 'Three chimneys', in: 360, outs: [[90, 690]], walls: [[180, 380, 180, 740], [320, 520, 320, 740], [250, 220, 460, 260]], use: ['plank'] },
  { name: 'Pinball weather', in: 360, outs: [[640, 690]], walls: [[220, 240, 280, 240], [420, 240, 480, 240], [320, 380, 400, 380], [540, 420, 540, 620]], use: ['plank', 'funnel'] },
  { name: 'The tiny doorway', in: 80, outs: [[640, 690]], walls: [[0, 360, 430, 360], [500, 360, 720, 360]], use: ['plank', 'funnel'] },
  { name: 'Nobody knows how', in: 640, outs: [[80, 690]], walls: [[560, 180, 560, 420], [380, 60, 380, 280], [380, 420, 380, 740], [180, 280, 180, 520]], use: ['plank'] },
  { name: 'Boing over', in: 110, outs: [[610, 690]], walls: [[360, 270, 360, 740]], use: ['tramp', 'plank'], say: 'The wall is too tall for planks. Something bouncy might do it.' },
  { name: 'No way past', in: 140, outs: [[580, 690]], walls: [[360, 0, 360, 760]], use: ['tunnel', 'plank'], say: 'The wall goes all the way up and all the way down. Marbles in one tunnel pop out of the other.' },
  { name: 'Both at once', in: 360, outs: [[110, 690], [610, 690]], walls: [], use: ['flap', 'plank'], say: 'Two buckets, three marbles each. A tipper sends them left, right, left, right.' },
  { name: 'Uphill all the way', in: 90, outs: [[610, 430]], walls: [[180, 0, 180, 460], [0, 540, 190, 600], [190, 600, 520, 600], [520, 480, 520, 600], [520, 480, 720, 480]], use: ['belt', 'plank'], say: 'A moving belt carries marbles up as well as along.' },
  { name: 'Ring both bells', in: 360, outs: [[360, 690]], walls: [], set: [P('bell', 180, 300), P('bell', 550, 470)], use: ['plank'], say: 'Marbles have to ring both bells on the way to the bucket.' },
  { name: 'A windy day', in: 120, outs: [[120, 690]], walls: [[0, 560, 220, 560]], set: [P('fan', 30, 330, Math.PI / 2)], use: ['plank'], say: 'That fan is stuck on. Use the wind, or get out of its way.' },
  { name: 'Bouncer alley', in: 360, outs: [[90, 690]], walls: [[230, 440, 230, 740], [0, 520, 150, 540]], set: [P('bouncer', 360, 260), P('bouncer', 230, 370), P('bouncer', 490, 400), P('bouncer', 360, 520)], use: ['plank', 'funnel'], say: 'The bouncers are not going anywhere. Neither is the bucket.' },
  { name: 'Up the chimney', in: 90, outs: [[600, 290]], walls: [[180, 0, 180, 560], [0, 660, 190, 720], [400, 340, 400, 760], [400, 340, 720, 340]], use: ['fan', 'plank', 'tramp'], say: 'The bucket is nearly at the top. A fan blows marbles up a chimney.' },
  { name: 'The spinning door', in: 100, outs: [[620, 690]], walls: [[330, 0, 330, 300], [330, 460, 330, 760]], set: [P('spinner', 330, 380)], use: ['plank', 'belt'], say: 'Wait for the door to come round. Marbles are very patient.' },
  { name: 'The grand tour', in: 360, outs: [[90, 690], [630, 690]], walls: [[230, 480, 230, 740], [490, 480, 490, 740], [230, 480, 490, 480]], set: [P('bell', 130, 380), P('bell', 590, 380)], use: ['flap', 'plank'], say: 'Two buckets, two bells, and one shower of marbles.' },
];
const S = [
  [['plank', 210, 190, 2]],
  [['plank', 170, 240, 1], ['plank', 380, 520, 0]],
  [['plank', 150, 530, 2]],
  [['plank', 80, 150, 2], ['plank', 290, 460, 2]],
  [['plank', 410, 590, 1], ['plank', 290, 320, 3]],
  [['plank', 160, 100, 2], ['plank', 370, 350, 0]],
  [['plank', 390, 160, -2]],
  [['plank', 280, 220, -1]],
  [['funnel', 540, 350, -1]],
  [['plank', 640, 140, -1], ['plank', 480, 320, -2]],
  [['tramp', 70, 470, 1]],
  [['tunnel', 560, 210, 0, 1], ['tunnel', 150, 450, 0, 1]],
  [['flap', 380, 280, 0]],
  [['belt', 400, 540, -3], ['belt', 500, 410, -4]],
  [['plank', 180, 470, 2], ['plank', 370, 180, 0]],
  [['plank', 110, 440, 3], ['plank', 240, 610, -3]],
  [['plank', 210, 560, -3], ['plank', 80, 450, 3]],
  [['fan', 290, 700, 1], ['fan', 300, 480, 2]],
  [['plank', 100, 130, 3], ['belt', 420, 450, -3]],
  [['flap', 360, 160, 0], ['plank', 250, 280, -2], ['plank', 470, 280, 2]],
];
const real = (q) => q.map(([t, x, y, a = 0, n]) => P(t, x, y, a * Math.PI / 12, n));
LEVELS.forEach((l, i) => { l.sol = real(S[i]); });
// Boards that are ready to pour. Angles here are in twelfths of half a turn, like the turn buttons.
export const IDEAS = Object.entries({
  'Bells on the stairs': [360, [['plank', 300, 170, 1], ['bell', 420, 215], ['plank', 480, 300, -1], ['bell', 360, 345], ['plank', 290, 430, 1], ['bell', 425, 470], ['plank', 480, 560, -1], ['bell', 350, 605]]],
  'Pinball': [360, [['bouncer', 360, 200], ['bouncer', 270, 320], ['bouncer', 450, 320], ['bouncer', 180, 450], ['bouncer', 360, 450], ['bouncer', 540, 450], ['bell', 130, 610], ['bell', 360, 610], ['bell', 590, 610]]],
  'Left, right, left': [360, [['flap', 360, 170], ['flap', 270, 310], ['flap', 450, 310], ['flap', 180, 450], ['flap', 360, 450], ['flap', 540, 450], ['bell', 50, 610], ['bell', 260, 610], ['bell', 460, 610], ['bell', 670, 610]]],
  'Round and round for ever': [360, [['plank', 300, 220, 1], ['bell', 460, 300], ['plank', 540, 380, -2], ['bell', 390, 450], ['funnel', 330, 590, 0], ['tunnel', 330, 690, 0, 1], ['tunnel', 200, 110, 0, 1], ['plank', 160, 420, 2]]],
  'The curly slide': [280, [['curve', 320, 190, 0], ['curve', 510, 360, -6], ['curve', 320, 540, 0], ['bell', 470, 640], ['bell', 430, 270]]],
  'Trampoline park': [110, [['tramp', 130, 560, 2], ['tramp', 330, 620, 1], ['tramp', 530, 620, 0], ['bell', 230, 330], ['bell', 430, 330], ['bell', 630, 420]]],
  'The wind tower': [120, [['fan', 110, 640, 1], ['fan', 360, 560, 1], ['bell', 232, 515], ['bell', 505, 370], ['bell', 640, 270], ['spinner', 440, 650, 0]]],
  'The marble works': [90, [['belt', 140, 540, 0], ['belt', 278, 504, -2], ['belt', 408, 428, -2], ['bell', 530, 380], ['copier', 560, 480], ['spinner', 500, 610, 0], ['bouncer', 640, 610]]],
  'Two for the price of one': [360, [['copier', 360, 150], ['copier', 280, 300], ['copier', 440, 300], ['bell', 222, 440], ['bell', 360, 440], ['bell', 498, 440], ['bouncer', 195, 590], ['bouncer', 525, 590], ['plank', 110, 610, 1], ['plank', 610, 610, -1]]],
}).map(([name, [from, q]]) => ({ name, in: from, parts: real(q) }));
