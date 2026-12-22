// Each potion is so many drops of each colour. Any multiple works, so two red and two yellow is the same as one of each.
export const DROPS = { red: ['Dragon ketchup', [230, 40, 50]], yellow: ['Bottled sunshine', [255, 214, 30]], blue: ['Midnight juice', [40, 90, 225]], white: ['Cloud milk', [255, 255, 255]], black: ['Liquid night', [30, 24, 48]] };
// Two jars that arrive later. One pinch is enough, and more does no harm.
export const PINCHES = { star: ['Stardust', [255, 226, 122]], fizz: ['Hiccup fizz', [150, 245, 225]] };
export const POTIONS = [
  { name: 'Zoom Juice', mix: { red: 1, yellow: 1 }, does: 'zoom', wish: 'I am late for everything. Make me fast!', about: 'Makes you extremely quick.' },
  { name: 'Frog Tea', mix: { blue: 1, yellow: 1 }, does: 'frog', wish: 'I have always wanted to be a frog.', about: 'You will like flies.' },
  { name: 'Floaty Fizz', mix: { blue: 1, red: 1 }, does: 'float', wish: 'My feet are tired. Could I float home?', about: 'Hold on to something heavy.' },
  { name: 'Blush Bubbles', mix: { red: 1, white: 2 }, does: 'hearts', wish: 'I want everyone to know I love them.', about: 'Hearts come out of your ears.' },
  { name: 'Shrinking Sip', mix: { blue: 1, white: 2 }, does: 'tiny', wish: 'I want to visit an ant. Smaller, please.', about: 'Bring a very small bag.' },
  { name: 'Giant Gravy', mix: { red: 1, yellow: 1, black: 1 }, does: 'huge', wish: 'I cannot reach the biscuits. Bigger!', about: 'Mind the ceiling.' },
  { name: 'Moonlight', mix: { blue: 2, black: 1 }, does: 'glow', wish: 'I am scared of the dark. Can I glow?', about: 'You become your own night light.' },
  { name: 'Lemon Giggle', mix: { yellow: 1, white: 1 }, does: 'wobble', wish: 'I have forgotten how to laugh.', about: 'You will not be able to stop.' },
  { name: 'Invisible Ink', mix: { white: 2, black: 1 }, does: 'ghost', wish: 'It is hide and seek, and I need to win.', about: 'Nobody will find you. Not even you.' },
  { name: 'Spin Syrup', mix: { yellow: 4, red: 1 }, does: 'spin', wish: 'Ballet class is tomorrow. Help!', about: 'Round and round and round.' },
  { name: 'Swamp Soup', mix: { blue: 1, yellow: 4 }, does: 'burp', wish: 'I would like to burp the alphabet.', about: 'Smells of ponds.' },
  { name: 'Dizzy Berry', mix: { red: 4, blue: 1 }, does: 'upside', wish: 'I wonder what bats can see.', about: 'You will be the wrong way up.' },
  { name: 'Peach Bounce', mix: { red: 1, yellow: 1, white: 2 }, does: 'bounce', wish: 'Stairs are boring. Make me bouncy.', about: 'Best used outdoors.' },
  { name: 'Mint Copy', mix: { blue: 1, yellow: 1, white: 2 }, does: 'copies', wish: 'I need more of me to tidy my room.', about: 'There will be five of you.' },
  { name: 'Violet Party', mix: { blue: 1, red: 1, white: 2 }, does: 'party', wish: 'It is my birthday and nobody noticed!', about: 'A whole party in a cup.' },
  { name: 'Mud Magic', mix: { red: 1, yellow: 1, blue: 1 }, does: 'mud', wish: 'I am far too clean.', about: 'Brown, sticky and wonderful.' },
  { name: 'Rocket Fuel', mix: { red: 1, yellow: 1, star: 1 }, does: 'rocket', wish: 'The bus takes ages. Something quicker?', about: 'Comes with its own parachute.' },
  { name: 'Dragon Drops', mix: { blue: 1, yellow: 1, star: 1 }, does: 'dragon', wish: 'My toast is cold and I need wings.', about: 'Do not sneeze near curtains.' },
  { name: 'Wizard Water', mix: { blue: 1, red: 1, star: 1 }, does: 'wizard', wish: 'I have lost my wand. And my hat. And my confidence.', about: 'Magic for as long as the bubbles last.' },
  { name: 'Rainbow Milk', mix: { red: 1, white: 2, star: 1 }, does: 'rainbow', wish: 'It is raining and it is sunny. Where is my rainbow?', about: 'All the colours, none of the rain.' },
  { name: 'Snow Sip', mix: { blue: 1, white: 2, star: 1 }, does: 'snow', wish: 'It never snows on my birthday. Could it?', about: 'It only snows on you.' },
  { name: 'Disco Drink', mix: { yellow: 1, white: 1, star: 1 }, does: 'disco', wish: 'My knees want to dance.', about: 'The music is inside you now.' },
  { name: 'Midas Mix', mix: { yellow: 1, star: 1 }, does: 'gold', wish: 'I would like to be extremely shiny.', about: 'A statue of yourself, by yourself.' },
  { name: 'Comet Cocoa', mix: { blue: 2, black: 1, star: 1 }, does: 'orbit', wish: 'Everybody says the world revolves around me. Does it?', about: 'You have your own planets now. Feed them.' },
  { name: 'Popcorn Pop', mix: { red: 1, yellow: 1, fizz: 1 }, does: 'popcorn', wish: 'The film starts in a minute and I forgot the snacks.', about: 'Comes out of your ears, warm.' },
  { name: 'Garden Gulp', mix: { blue: 1, yellow: 1, fizz: 1 }, does: 'plants', wish: 'I wish I had a garden.', about: 'Water your head twice a week.' },
  { name: 'Octopus Punch', mix: { blue: 1, red: 1, fizz: 1 }, does: 'tentacles', wish: 'Two arms are not enough for all this shopping.', about: 'High eight.' },
  { name: 'Bubble Bath', mix: { red: 1, white: 2, fizz: 1 }, does: 'bubble', wish: 'Could somebody carry me? Gently?', about: 'Stay away from hedgehogs.' },
  { name: 'Fishbowl Fizz', mix: { blue: 1, white: 2, fizz: 1 }, does: 'fish', wish: 'I would love a pet, but I have no room.', about: 'Four fish. They have opinions.' },
  { name: 'Duck Soda', mix: { yellow: 1, white: 1, fizz: 1 }, does: 'duck', wish: 'I want people to give me bread.', about: 'Peas are better for you.' },
  { name: 'Sheep Shake', mix: { white: 2, black: 1, fizz: 1 }, does: 'sheep', wish: 'I am cold and I cannot find my jumper.', about: 'You are the jumper.' },
  { name: 'Dino Fizz', mix: { red: 1, yellow: 1, blue: 1, fizz: 1 }, does: 'dino', wish: 'My brother does not take me seriously.', about: 'He will now.' },
];
export const sparkly = (d) => (d.star ? 'star' : d.fizz ? 'fizz' : null);
// Paint mixes darker, light mixes brighter. This is a rough kind of paint: colours multiply, so blue and yellow make green.
export function blend(d) { const n = Object.keys(DROPS).reduce((a, k) => a + (d[k] ?? 0), 0); if (!n) return [120, 200, 235]; const { red: r = 0, yellow: y = 0, blue: b = 0, white: w = 0, black: k = 0 } = d, col = r + y + b; let out = [255, 255, 255]; if (col) { const R = r / col, Y = y / col, B = b / col, m = [[230, 40, 50, R * (1 - Y) * (1 - B)], [255, 214, 30, Y * (1 - R) * (1 - B)], [40, 90, 225, B * (1 - R) * (1 - Y)], [255, 130, 20, R * Y * (1 - B) * 3], [60, 180, 70, Y * B * (1 - R) * 3.4], [140, 50, 190, R * B * (1 - Y) * 3.4], [110, 66, 34, R * Y * B * 26]], s = m.reduce((a, q) => a + q[3], 0); out = [0, 1, 2].map((i) => m.reduce((a, q) => a + q[i] * q[3], 0) / s); } const W = w / n, K = k / n; return out.map((v, i) => { if (!col && !w) v = [30, 24, 48][i]; v = v + (255 - v) * Math.min(1, W * 1.02) * (col ? .96 : 1); return Math.round(v * (1 - K * .8) + [30, 24, 48][i] * K * .8); }); }
export const same = (d, m) => { const keys = Object.keys(DROPS), a = keys.map((k) => d[k] ?? 0), b = keys.map((k) => m[k] ?? 0), sa = a.reduce((x, y) => x + y, 0), sb = b.reduce((x, y) => x + y, 0); return sa > 0 && Object.keys(PINCHES).every((k) => !d[k] === !m[k]) && a.every((v, i) => Math.abs(v / sa - b[i] / sb) < .001); };
