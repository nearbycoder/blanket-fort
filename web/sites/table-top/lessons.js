// Learning by doing. Each step sets the board up, waits for one move, then says what happened. `gives` fixes what the dice show.
const put = (n, at) => { const b = Array(n).fill(null); for (const [who, l] of Object.entries(at)) for (const i of l) b[i] = +who; return b; };
const stones = (at) => { const b = Array(14).fill(0); for (const k in at) b[k] = at[k]; return b; };
export const LESSONS = {
  noughts: [{ s: { board: put(9, { 0: [0, 1], 1: [3, 4] }) }, say: 'Take turns. Three of yours in a row wins, in any direction. Finish this one.', want: 2, then: 'Three in a row. You win!' }, { s: { board: put(9, { 0: [0, 4], 1: [2, 5] }) }, say: 'Now they have two in a row. Jump in the way!', want: 8, then: 'Blocked. And look, that made three of your own.' }],
  four: [{ s: { board: put(42, { 0: [36, 37, 38], 1: [29, 30] }) }, say: 'Counters fall to the bottom. Four in a row wins. Drop one on the end.', want: 4, then: 'Four in a row!' }, { s: { board: put(42, { 0: [35, 36], 1: [40, 33, 26] }) }, say: 'Up and down counts too, and so do slopes. They have three. Sit on top!', want: 5, then: 'Phew. Blocked.' }],
  boxes: [{ s: { edges: Array.from({ length: 40 }, (_, i) => +[0, 4, 20].includes(i)) }, say: 'Draw one line each. If you draw the last side of a box, the box is yours.', want: 21, then: 'Your box! And closing a box means you go again. Most boxes wins.' }],
  draughts: [{ s: { board: put(64, { 0: [44], 1: [12] }) }, say: 'Pieces step forward along the slopes, on the dark squares. Pick it up, then put it down.', want: [44, 37], then: 'Just like that.' }, { s: { board: put(64, { 0: [44], 1: [35, 12] }) }, say: 'If one of theirs is next to you with a gap behind it, hop over. If you can hop, you have to.', want: [44, 26], then: 'Hop! That one goes back in the box.' }, { s: { board: put(64, { 0: [10], 1: [40] }) }, say: 'Get all the way across and you get a crown.', want: [10, 1], then: 'A king! Kings can go backwards too. Win by leaving them no moves.' }],
  morris: [{ s: { board: put(24, { 0: [0, 1], 1: [12, 19] }), hand: [7, 7] }, say: 'First, take turns putting your nine pieces on the dots. Three in a row along a line is called a mill. Make one!', want: 2, then: 'A mill! That means you may take one of theirs.' }, { s: { board: put(24, { 0: [0, 1, 2], 1: [12, 19] }), hand: [6, 7], take: true }, say: 'Tap one of theirs to take it. Pieces inside a mill are safe, unless there are no others.', want: 12, then: 'Snip. Into your pocket.' }, { s: { board: put(24, { 0: [0, 1, 11, 6], 1: [12, 19, 22, 8] }), hand: [0, 0] }, say: 'When all the pieces are out, slide along the lines to the dot next door. Pick it up, then put it down.', want: [11, 3], then: 'Now it can go on to the corner and finish that mill.' }, { s: { board: put(24, { 0: [2, 3, 17], 1: [12, 19, 22, 8] }), hand: [0, 0] }, say: 'With only three left, your pieces may hop anywhere at all.', want: [17, 4], then: 'Boing! Win by getting them down to two, or by leaving them stuck.' }],
  mancala: [{ s: { board: stones({ 0: 4, 1: 4, 2: 4, 3: 4, 4: 4, 5: 4, 7: 4, 8: 4, 9: 4, 10: 4, 11: 4, 12: 4 }) }, say: 'The red cups are yours. Tap one to scoop up its stones. They drop out one by one, going round.', want: 1, then: 'One in each cup.' }, { s: { board: stones({ 0: 4, 1: 4, 2: 4, 3: 4, 4: 4, 5: 4, 7: 4, 8: 4, 9: 4, 10: 4, 11: 4, 12: 4 }) }, say: 'The big red store at the end is where you save stones. If your last stone lands in it, you go again.', want: 2, then: 'Plop. One saved, and it is still your go.' }, { s: { board: stones({ 0: 2, 1: 5, 4: 1, 6: 6, 7: 3, 8: 1, 10: 5, 12: 2, 13: 4 }) }, say: 'If your last stone lands in an empty cup of yours, you catch it and everything in the cup across.', want: 0, then: 'Caught them all! When one side is empty, the game stops, and the fullest store wins.' }],
  flapjacks: [{ s: {}, say: 'You are butter. They are blueberry. Trap a line of theirs between two of yours, and they flip over.', want: 19, then: 'Flip! Now it is butter.' }, { s: { board: put(64, { 0: [24, 6, 51], 1: [25, 26, 20, 13, 35, 43, 36] }) }, say: 'It works in every direction at once. Try this one.', want: 27, then: 'What a lot of flipping. You must flip at least one each go.' }, { s: { board: put(64, { 0: [21, 28], 1: [14, 13, 20] }) }, say: 'Corners are the best seats. Nobody can ever flip a pancake in a corner.', want: 7, then: 'Safe for ever. When nobody can go, the most pancakes wins.' }],
  hop: [{ s: { board: [[-1, -1, -1], [-1, -1, -1]] }, say: 'Get all three bunnies out of bed, once round the garden, and home. Tap the dice.', want: 'roll', gives: { die: 4 }, then: 'A four!' }, { s: { board: [[-1, -1, -1], [-1, -1, -1]], die: 4 }, say: 'Now tap a bunny. It gets out of bed and hops four.', want: 0, then: 'Good morning.' }, { s: { board: [[9, -1, -1], [2, -1, -1]], die: 5 }, say: 'Land on one of theirs and it hops back to bed. Try it.', want: 0, then: 'Boing! Back under the covers. On the soft cushions, nobody gets bumped.' }, { s: { board: [[22, 24, 24], [5, 24, -1]], die: 6 }, say: 'A six means another go. And any number will do to get home.', want: 0, then: 'All home! That is how you win.' }],
  gomoku: [
    { s: { board: put(81, { 0: [38, 39, 40, 41], 1: [29, 30, 31] }) }, say: 'Take turns placing pebbles anywhere on the grid. Five in a row wins! Finish this line.', want: 42, then: 'Five in a row! You win.' },
    { s: { board: put(81, { 0: [40, 41], 1: [20, 29, 38, 47] }) }, say: 'Watch out! Blue has four going down. Block the top end!', want: 11, then: 'Phew, blocked! Lines work sideways, up and down, or diagonally.' },
  ],
  hex: [
    { s: { board: put(49, { 0: [3, 10, 17, 24, 31, 38], 1: [14, 15, 16, 22, 23] }) }, say: 'Red tries to build a path from the red top rail to the red bottom rail. Blue goes left to right. Finish the red bridge!', want: 45, then: 'Connected top to bottom! There can never be a draw in Hex.' },
  ],
  order: [
    { s: { board: put(25, { 0: [6, 7, 8], 1: [12, 17] }) }, say: 'You are Order! You can place either Red or Blue. Make four in a row of either colour to win.', want: [9, 0], then: 'Four red in a row! Order wins.' },
    { s: { board: put(25, { 0: [1, 2], 1: [0, 6, 12] }) }, say: 'Order can win with Blue too! Switch to Place Blue, then finish the blue slope.', want: [18, 1], then: 'Sneaky! Chaos only wins if the whole board fills up with no four in a row.' },
  ],
  tama: [
    { s: { board: Object.assign(Array(16).fill(null), { 0: 1, 1: 3, 2: 5 }), hand: 15 }, say: 'Every piece has four traits: colour, height, shape, and star. Four in a row sharing ANY trait wins! Place this blue piece to finish the row.', want: 3, then: 'All four are blue! Quarto!' },
    { s: { board: Object.assign(Array(16).fill(null), { 0: 0 }), hand: null }, say: 'After placing a piece, you pick the next piece from the tray for your rival to place. Hand them a piece!', want: 1, then: 'Careful not to hand them a piece that completes a line!' },
  ],
  sim: [
    { s: { board: put(15, { 0: [0, 1], 1: [2] }) }, say: 'Take turns colouring lines between the six golden dots. Do NOT make a triangle of your own colour! Pick a safe line.', want: 3, then: 'Safe! No red triangle there.' },
    { s: { board: put(15, { 0: [0, 1], 1: [2, 3, 4] }) }, say: 'That line across the top-right would finish a red triangle and make you lose! Dodge it by picking a different line.', want: 6, then: 'Dodged! First player forced to make a triangle of their own colour loses.' },
  ],
  breakthrough: [
    { s: { board: put(36, { 0: [14, 24, 25], 1: [7, 1, 2] }) }, say: 'Pawns march one step straight or diagonally forward. You capture diagonally! Take that blue pawn.', want: [14, 7], then: 'Captured! Straight forward only moves onto empty squares.' },
    { s: { board: put(36, { 0: [8, 24], 1: [20, 21] }) }, say: 'The first pawn to reach the opposite edge wins the whole garden! March across!', want: [8, 2], then: 'Reached the far edge! Victory!' },
  ],
  konane: [
    { s: {}, say: 'First, both players lift one stone off to make room. Tap the glowing red stone near the middle.', want: 14, then: 'Room to jump! Next your rival lifts a stone next door.' },
    { s: { board: Array.from({ length: 36 }, (_, i) => (i === 14 || i === 15 ? null : ((i % 6) + Math.floor(i / 6)) % 2)), first: 14 }, say: 'Now hop over a rival stone in a straight line into an empty space. Tap your stone, then tap the gap!', want: [12, 14], then: 'Nice hop! You can even hop over two or three in one straight line. Last player able to jump wins.' },
  ],
  seega: [
    { s: {}, say: 'First, take turns putting two stones down at a time. Leave the golden centre sun empty! Place a stone.', want: 7, then: 'Good spot near the centre!' },
    { s: { board: put(25, { 0: [6, 13, 24], 1: [12, 20, 21] }), hand: [0, 0] }, say: 'Once all stones are placed, slide one step sideways or up-and-down. Trap a rival stone between two of yours to capture it!', want: [6, 11], then: 'Sandwiched! That blue stone is out.' },
  ],
  alquerque: [
    { s: {}, say: 'Slide along any drawn line, including the diagonal star lines! Move a red stone into the empty middle.', want: [18, 12], then: 'Right into the star centre!' },
    { s: { board: put(25, { 0: [18, 24], 1: [12, 0] }) }, say: 'If a rival stone is next to you on a line with a space behind it, you must hop over it! Hop along the diagonal.', want: [18, 6], then: 'Hopped! Chain hops keep going if you can jump again.' },
  ],
  halma: [
    { s: { board: put(36, { 0: [25, 24, 30, 31, 32, 18], 1: [19, 3, 4, 5, 10, 11] }) }, say: 'Get all six of your bunnies into the opposite corner camp. You can hop over ANY bunny, even theirs! Hop up!', want: [25, 13], then: 'Boing! You can even chain several hops in a single turn.' },
    { s: { board: put(36, { 0: [3, 4, 5, 10, 11, 16], 1: [19, 24, 25, 30, 31, 32] }) }, say: 'Only one bunny left outside the top-right camp. Step it home!', want: [16, 17], then: 'All six bunnies in camp! You win!' },
  ],
  snakes: [
    { s: { board: [[-1, -1], [-1, -1]], die: null }, say: 'Race both of your bunnies from 1 up to 36! Tap the dice to roll.', want: 'roll', gives: { die: 3 }, then: 'A three!' },
    { s: { board: [[-1, -1], [-1, -1]], die: 3 }, say: 'Tap your glowing bunny to hop three onto square 3 — right at the bottom of a sunny ladder!', want: 0, then: 'Whoosh, straight up the ladder to 15! Watch out for silly banana slides!' },
  ],
  chomp: [
    { s: {}, say: 'Tap any chocolate square to bite it AND every square below and to its right. Try biting this square.', want: 6, then: 'Crunch! A big tidy bite.' },
    { s: { board: Array.from({ length: 20 }, (_, i) => +(i === 0 || i === 1)) }, say: 'Nobody wants the spicy pepper in the top-left corner! Eat the last plain square so they are stuck with it.', want: 1, then: 'Clever! Now they have to eat the spicy pepper, so you win!' },
  ],
  nim: [
    { s: {}, say: 'Tap a pebble to take it and every pebble to its right in that row. Try taking four from the bottom row.', want: [3, 4], then: 'Clink! You can take as many as you like from one row.' },
    { s: { board: [0, 0, 2, 0] }, say: 'Whoever takes the very last pebble wins! Scoop up the last two pebbles.', want: [2, 2], then: 'Got the last pebble! Victory!' },
  ],
  oware: [
    { s: {}, say: 'Red pits are on the bottom. Tap a pit to sow its seeds counter-clockwise, one per pit.', want: 2, then: 'Sown round the board!' },
    { s: { board: [0, 0, 0, 0, 0, 2, 2, 1, 0, 4, 4, 4], store: [10, 10] }, say: 'If your last seed lands in one of their pits and brings it to 2 or 3 seeds, you harvest it — and any 2s or 3s right behind it! Scoop pit 6.', want: 5, then: 'Harvested five seeds in a row! First to 25 seeds wins.' },
  ],
  kayles: [
    { s: {}, say: 'Knock down one standing pin, OR tap a yellow ×2 button between two touching pins to knock both down! Try a double knock.', want: [4, 5], then: 'Crash! Two pins down.' },
    { s: { board: [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0] }, say: 'Knock down the very last pin to win! Take out the final pair.', want: [3, 4], then: 'Strike! Last pin down, you win!' },
  ],
  isola: [
    { s: {}, say: 'Each turn has two parts: first step your penguin one square in any direction onto solid ice.', want: 17, then: 'Nice hop!' },
    { s: { pos: [17, 2], step: 'melt' }, say: 'Second, tap any empty ice tile to melt it into the sea! Melt the tile right in front of Blue.', want: 7, then: 'Splash! Trap their penguin with nowhere left to step and you win!' },
  ],
};
