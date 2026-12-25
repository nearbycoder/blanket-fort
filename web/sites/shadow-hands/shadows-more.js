// 46 more hand shadows across woodland, farm, birds, sea, wild, bugs, fantasy, and people/things.
import { up, fist, curl, H, open, flat4, T, to, fan, wing, say, moved } from './poses.js';

// ---------- Woodland (+5)
const fox = H('f', 28, 16, -94, -1, [[-28, .1, -6], up, [4, 0, 0], [14, 0, 0]], [-74, -10, -6], { a: -72, A: 48 });
const dee = [
  H('s', -8, -48, -68, -1, [[14, 16, 10], [14, 16, 10], [16, 18, 10], [16, 18, 10]], [26, -6, 0], { a: 8, A: 200 }),
  H('f', 30, -28, 10, 1, [[-18, 0, 0], [16, 0, 0], fist, fist], [14, 34, 16], { a: 18, A: 36, b: 1 }),
];
const squ = [
  H('s', -34, 58, -18, -1, [[42, 34, 24], [46, 36, 24], [48, 36, 24], [46, 34, 24]], [-26, -12, -8], { a: -12, A: 30 }),
  H('f', 54, 72, 22, 1, [[-26, .08, -14], [-8, .06, -12], [10, .06, -10], [28, .08, -8]], [-36, -6, -4], { a: 14, A: 24, b: 1 }),
];
const bea = H('s', 40, 16, -84, -1, [[-30, 88, 48], [16, 26, 14], [18, 28, 16], [20, 30, 18]], [44, -10, -8], { a: -74, A: 60 });
const mou = H('f', 24, 34, -84, -1, [[-4, .16, 0], fist, fist, fist], [-64, -36, -30], { a: -76, A: 18 });

// ---------- Pets & Farm (+7)
const hor = [
  H('f', 32, 12, -102, -1, [[0, .06, 0], up, up, [6, 0, 0]], [-76, -8, -4], { a: -78, A: 68 }),
  H('f', 52, 24, -108, -1, [[2, .08, 0], up, [4, 0, 0], [16, 0, 0]], [-88, -10, -4], { a: -66, A: 58, b: 1 }),
];
const goa = H('f', 26, 20, -88, -1, [[-34, .06, -10], [2, 0, 0], [6, 0, 0], [50, .12, 14]], [-84, -16, -10], { a: -76, A: 56 });
const bul = [
  H('f', 16, 20, -106, -1, [[0, .25, 0], [0, .3, 0], [4, .35, 0], [10, .4, 0]], [-52, -28, -24], { a: -78, A: 48 }),
  H('f', 42, 8, -92, -1, [fist, fist, fist, fist], [-36, -34, -26], { a: -64, A: 48, b: 1 }),
];
const pig = H('f', 26, 24, -86, -1, [[-26, .28, -14], [0, .42, 0], [4, .44, 0], [10, .46, 0]], [-58, -16, 26], { a: -76, A: 44 });
const she = [
  H('f', -40, 44, -100, -1, [[0, .32, 0], [0, .36, 0], [4, .4, 0], fist], [-42, -24, 24], { a: -74, A: 26 }),
  H('f', 48, 56, 8, 1, [[-20, .36, 0], [-6, .32, 0], [8, .34, 0], [22, .38, 0]], [22, 36, 18], { a: 10, A: 30, b: 1 }),
];
const don = [
  H('f', 18, 32, -98, -1, [[0, .08, 0], up, up, [10, 0, 0]], [-24, 24, 14], { a: -74, A: 50 }),
  H('f', 32, 16, 10, 1, [[-20, 0, 0], [18, 0, 0], fist, fist], [16, 36, 16], { a: -18, A: 34, b: 1 }),
];
const pup = H('f', 22, 26, -82, -1, [[-8, .22, 0], [0, .2, 0], [4, .22, 0], [18, .12, 0]], [-52, -16, 46], { a: -64, A: 32 });

// ---------- Birds (+5)
const owl = [
  H('f', -22, 54, -14, 1, [[-10, .38, 12], [-2, .42, 10], [6, .44, 8], [14, .46, 6]], [-24, -10, -4], { a: -10, A: 24 }),
  H('f', 22, 54, 14, -1, [[-10, .38, 12], [-2, .42, 10], [6, .44, 8], [14, .46, 6]], [-24, -10, -4], { a: 10, A: 24, b: 1 }),
];
const eag = [
  wing(-1, 80, fan(22), [-42, 34, 30], { y: 34 }),
  wing(1, 80, fan(22), [-42, 34, 30], { y: 34 }),
];
const goo = H('s', 26, -54, -86, -1, [[2, 4, 2], [2, 4, 2], [2, 4, 2], [2, 4, 2]], [16, -6, -4], { a: 4, A: 190 });
const pel = [
  H('s', 40, -10, -84, -1, [[2, 4, 2], [2, 4, 2], [2, 4, 2], [2, 4, 2]], [14, 0, 0], { a: -14, A: 118 }),
  H('s', 36, 26, -102, 1, [[30, 28, 24], [32, 30, 24], [32, 30, 24], [30, 28, 24]], [8, 10, 8], { a: -24, A: 86, b: 1 }),
];
const par = H('f', 16, 44, -16, 1, [[-26, .08, -28], [-6, 0, 0], [10, 0, 0], [26, 0, 0]], [-48, -24, -46], { a: -8, A: 56 });

// ---------- Sea & Pond (+5)
const wha = [
  H('f', 16, 26, -90, -1, [[4, .24, 0], [4, .28, 0], [6, .3, 0], [10, .34, 0]], [-16, 20, 12], { a: -70, A: 20 }),
  H('f', 82, 12, 78, 1, [[-28, 0, 0], [-16, 0, 0], [16, 0, 0], [28, 0, 0]], [14, 24, 18], { a: 54, A: 14, b: 1 }),
];
const dol = [
  H('f', 24, 14, -98, -1, [[6, .06, 0], up, [4, .06, 0], [10, .14, 0]], [-64, -18, -10], { a: -64, A: 16 }),
  H('f', 78, 24, 84, 1, [[-22, 0, 0], [-12, 0, 0], [12, 0, 0], [22, 0, 0]], [12, 22, 18], { a: 62, A: 14, b: 1 }),
];
const sha = [
  H('s', 42, 4, -88, -1, [[4, 8, 6], [4, 8, 6], [4, 8, 6], [4, 8, 6]], [-72, -16, -8], { a: -72, A: 26 }),
  H('s', 54, 26, -96, 1, [[10, 14, 24], [10, 14, 24], [12, 14, 24], [10, 14, 24]], [8, 10, 8], { a: -82, A: 26, b: 1 }),
];
const fro = [
  H('f', -22, 56, -28, 1, fan(18), [-14, -26, -24], { a: -18, A: 18 }),
  H('f', 22, 56, 28, -1, fan(18), [-14, -26, -24], { a: 18, A: 18, b: 1 }),
];
const oct = [
  H('f', -22, -54, 162, 1, fan(22, 10), [18, 44, 26], { a: 168, A: 0 }),
  H('f', 22, -54, -162, -1, fan(22, 10), [18, 44, 26], { a: -168, A: 0, b: 1 }),
];

// ---------- Wild & Safari (+5)
const cam = [
  H('s', -34, -30, -72, -1, [[10, 14, 8], [10, 14, 8], [12, 16, 8], [12, 16, 8]], [24, 6, 4], { a: 12, A: 160 }),
  H('f', 50, 72, 10, 1, [fist, fist, fist, fist], [14, 34, 20], { a: 16, A: 30, b: 1 }),
];
const lio = [
  H('s', 20, 20, -88, -1, [[12, 18, 12], [12, 18, 12], [14, 20, 12], [14, 20, 12]], [46, -10, -6], { a: -72, A: 40 }),
  H('f', 42, 38, 12, 1, fan(28), [-58, -6, -4], { a: 14, A: 30, b: 1 }),
];
const kan = [
  H('f', -20, 14, -10, 1, [[-12, 0, 0], [10, 0, 0], fist, fist], [-64, -10, -6], { a: -4, A: 90 }),
  H('s', 20, 104, 112, 1, [[8, 10, 6], [8, 10, 6], [10, 12, 6], [10, 12, 6]], [48, 22, 14], { a: 70, A: 50, b: 1 }),
];
const rhi = H('s', 34, 24, -88, -1, [[-18, -38, -34], [-6, -24, -16], [18, 22, 14], [20, 24, 14]], [-54, -16, -8], { a: -76, A: 50 });
const mon = [
  H('f', -16, 20, -84, -1, [[0, .3, 0], [4, .34, 0], [8, .3, 0], [18, .12, 0]], [-62, -36, -32], { a: -60, A: 44 }),
  H('s', 60, 68, 44, 1, [[-10, 42, 64], curl, curl, curl], [28, 30, 20], { a: 28, A: 30, b: 1 }),
];

// ---------- Creepy-Crawlies (+4)
const bat = [
  wing(-1, 78, fan(24, -8), [-16, -8, -4], { y: 34 }),
  wing(1, 78, fan(24, -8), [-16, -8, -4], { y: 34 }),
];
const bee = [
  H('f', 0, 38, -90, -1, [fist, fist, fist, fist], [16, 36, 18], { a: -70, A: 14 }),
  H('f', 8, 8, 4, 1, [[-24, 0, 0], [22, 0, 0], fist, fist], [14, 34, 18], { a: 8, A: 0, b: 1 }),
];
const sco = [
  H('f', -10, 54, -92, -1, [[-16, .08, 22], [14, .08, -20], fist, fist], [-34, 18, 24], { a: -74, A: 16 }),
  H('s', 56, 66, 8, -1, [[-4, 48, 52], curl, curl, curl], [24, 30, 20], { a: -34, A: 16, b: 1 }),
];
const bee2 = [
  H('f', 6, 44, -88, -1, [[-22, .06, -12], [18, .06, 12], fist, fist], [18, 36, 18], { a: -72, A: 12 }),
  H('f', 44, 36, -44, -1, [fist, fist, fist, fist], [14, 34, 18], { a: -54, A: 12, b: 1 }),
];

// ---------- Dinos & Magic (+7)
const tre = [
  H('s', 42, -12, -84, -1, [[4, 16, 30], [6, 14, 28], [4, 16, 30], [6, 14, 28]], [-38, 12, 10], { a: -64, A: 66 }),
  H('s', 48, 34, -102, 1, [[6, 14, 24], [6, 14, 24], [8, 14, 24], [6, 14, 24]], [66, 26, 20], { a: -76, A: 76, b: 1 }),
];
const bro = [
  H('s', -34, -72, -78, -1, [[14, 24, 14], [14, 24, 14], [16, 24, 14], [16, 24, 14]], [18, 10, 6], { a: 14, A: 230 }),
  H('f', 74, 108, 58, 1, [[-6, .16, 0], [0, .1, 0], [6, .14, 0], [14, .22, 0]], [14, 30, 16], { a: 42, A: 40, b: 1 }),
];
const ste = [
  H('f', -34, 58, -94, -1, [[2, .12, 0], [4, .1, 0], [6, .14, 0], fist], [-14, 26, 14], { a: -76, A: 24 }),
  H('f', 46, 66, 6, 1, fan(24), [-48, -4, -2], { a: 18, A: 24, b: 1 }),
];
const pte = [
  H('f', -18, 36, -72, -1, [[-8, 0, 0], [-2, 0, 0], [4, 0, 0], [10, 0, 0]], [-68, -6, -4], { a: -42, A: 30 }),
  H('f', 18, 36, 72, 1, [[-8, 0, 0], [-2, 0, 0], [4, 0, 0], [10, 0, 0]], [-78, -8, -6], { a: 42, A: 30 }),
];
const uni = [
  H('f', 24, 20, -98, -1, [[0, .06, 0], up, up, [6, 0, 0]], [-76, -8, -4], { a: -76, A: 64 }),
  H('f', 34, 12, -48, -1, [[-4, 0, 0], fist, fist, fist], [-58, -6, -4], { a: -58, A: 40, b: 1 }),
];
const gho = H('f', 0, -68, 180, 1, [[-14, .12, 8], [-4, .06, -4], [6, .06, 4], [16, .12, -8]], [-34, 14, 10], { a: 180, A: 0 });
const pho = [
  wing(-1, 68, fan(14), [-54, 14, 8], { y: 8 }),
  wing(1, 68, fan(14), [-54, 14, 8], { y: 8 }),
  H('f', -22, 74, -152, -1, fan(20, 8), [-34, 10, 6], { a: -140, A: 10 }),
  H('f', 22, 74, 152, 1, fan(20, 8), [-34, 10, 6], { a: 140, A: 10 }),
];

// ---------- People & Things (+8)
const gra = [
  H('s', 34, -10, -84, -1, [[22, 54, 42], [4, 8, 6], curl, curl], [16, 30, 20], { a: -64, A: 50 }),
  H('s', 42, 40, -96, 1, [[18, 22, 20], [18, 22, 20], [20, 24, 20], [20, 24, 20]], [14, 24, 14], { a: -76, A: 60, b: 1 }),
];
const wit = [
  H('f', 24, 44, -90, -1, [[-6, .08, 12], fist, fist, [16, .1, -12]], [-14, 30, 20], { a: -72, A: 44 }),
  H('f', 18, -20, 8, 1, [[4, 0, 0], [-4, 0, 0], fist, fist], [-78, -6, -4], { a: -22, A: 10, b: 1 }),
];
const crw = [
  H('f', -36, 48, -16, 1, fan(18), [-36, 0, 0], { a: -8, A: 16 }),
  H('f', 36, 48, 16, -1, fan(18), [-36, 0, 0], { a: 8, A: 16 }),
];
const hea = [
  H('f', -44, 60, 24, 1, [[18, .28, 22], [14, .32, 20], [10, .36, 18], [6, .4, 16]], [44, 10, 6], { a: 12, A: 20 }),
  H('f', 44, 60, -24, -1, [[18, .28, 22], [14, .32, 20], [10, .36, 18], [6, .4, 16]], [44, 10, 6], { a: -12, A: 20 }),
];
const sai = [
  H('s', 46, 74, -90, -1, [[2, 4, 2], [2, 4, 2], [2, 4, 2], [2, 4, 2]], [12, 0, 0], { a: -82, A: 16 }),
  H('f', -8, 50, 8, 1, flat4, [-62, -6, -4], { a: 6, A: 10, b: 1 }),
];
const roc = [
  H('f', -18, 56, 8, 1, flat4, [-108, -10, -6], { a: 4, A: 26 }),
  H('f', 18, 56, -8, -1, flat4, [-108, -10, -6], { a: -4, A: 26 }),
];
const tea = [
  H('f', -6, 56, -8, 1, [[-52, .12, -22], fist, fist, fist], [14, 34, 20], { a: 0, A: 16 }),
  H('f', 36, 48, 22, -1, [[-34, .22, -34], fist, fist, fist], [-56, -24, -22], { a: 12, A: 16, b: 1 }),
];
const tr2 = [
  H('f', -20, 66, -24, 1, fan(24), [-54, -8, -4], { a: -4, A: 86 }),
  H('f', 20, 66, 24, -1, fan(24), [-54, -8, -4], { a: 4, A: 86 }),
];

export const MORE_CAST = [
  // Woodland (+5)
  { id: 'fox', n: 'Fox', cat: 'woodland', level: 1, P: [fox], sound: 'dog', rate: 1.35, go: 'walk', eye: [0, -10, -66],
    act: 'Drop your little finger to yap, and prick your ears.',
    B: [to(fox, { f: [[-34, .06, -8], up, [4, 0, 0], [36, 0, 0]], t: [-82, -10, -6] })],
    steps: [
      say('Hold one hand flat and sideways, thumb at the top.', [to(fox, { f: flat4, t: [-30, 0, 0] })]),
      say('Stick your thumb straight up for one pointy ear.', [to(fox, { f: flat4 })], [4]),
      say('Lift your pointing finger a little for the second ear, and keep the middle fingers sharp for a snout.', [fox], [0]),
    ] },
  { id: 'deer', n: 'Deer', cat: 'woodland', level: 2, P: dee, sound: 'felt-step', rate: 1.2, go: 'walk', eye: [0, -6, -54],
    act: 'Tilt your wrist to listen, and wiggle the tall ears.',
    B: [to(dee[0], { r: -78 }), to(dee[1], { r: 2, f: [[-26, 0, 0], [22, 0, 0], fist, fist] })],
    steps: [
      say('Hold one arm up tall and bend your wrist forward for a slender nose.', [dee[0], to(dee[1], { x: 170, y: 120, f: open, t: T })]),
      say('On your other hand, hold up two fingers like a V and fold the rest.', [dee[0], to(dee[1], { x: 140, y: 20 })], [0, 1]),
      say('Tuck those two tall ears right behind the head.', dee, [0, 1]),
    ] },
  { id: 'squirrel', n: 'Squirrel', cat: 'woodland', level: 2, P: squ, sound: 'squeak', rate: 1.25, go: 'hop', eye: [0, -6, -64],
    act: 'Nibble with your front fingers and bounce the bushy tail.',
    fact: 'A squirrel tail works like a blanket when it is cold.',
    B: [to(squ[0], { y: 50, f: [[54, 44, 28], [58, 46, 28], [58, 46, 28], [56, 44, 28]] }), to(squ[1], { r: 10, f: [[-30, .06, -18], [-10, .04, -14], [10, .04, -12], [30, .06, -10]] })],
    steps: [
      say('Hold one hand sideways and curl your fingers like little paws holding a nut.', [squ[0], to(squ[1], { x: 190, y: 140, f: open, t: T })], [0, 1, 2, 3]),
      say('Pop your thumb back slightly for a perky ear.', [squ[0], to(squ[1], { x: 190, y: 140, f: open, t: T })], [4]),
      say('Spread your other hand behind your back and curve it up. What a bushy tail!', squ, [0, 1, 2, 3]),
    ] },
  { id: 'bear', n: 'Bear', cat: 'woodland', level: 1, P: [bea], sound: 'lion-small', rate: .72, go: 'stomp', eye: [0, -6, -54],
    act: 'Drop your thumb for a sleepy bear grumble.',
    B: [to(bea, { f: [[-26, 86, 48], [6, 20, 10], [8, 22, 12], [10, 24, 14]], t: [72, -10, -8] })],
    steps: [
      say('Hold your hand sideways and curl all your fingers gently for a broad nose.', [to(bea, { f: [[18, 28, 16], [16, 26, 14], [18, 28, 16], [20, 30, 18]], t: [22, 0, 0] })]),
      say('Lift your pointing knuckle high for a round bear ear.', [to(bea, { t: [22, 0, 0] })], [0]),
      say('Drop your thumb underneath to make a big furry jaw.', [bea], [4]),
    ] },
  { id: 'mouse', n: 'Mouse', cat: 'woodland', level: 1, P: [mou], sound: 'squeak', rate: 1.45, go: 'crawl', eye: [0, -10, -68],
    act: 'Twitch your pointing finger to sniff for crumbs.',
    B: [to(mou, { f: [[-14, .12, -8], fist, fist, fist], t: [-56, -34, -26] })],
    steps: [
      say('Make a neat sideways fist for a round little body.', [to(mou, { f: [fist, fist, fist, fist], t: [-20, 20, 10] })]),
      say('Poke your pointing finger out for a pointy nose.', [to(mou, { t: [-20, 20, 10] })], [0]),
      say('Curl your thumb round on top for a big mouse ear.', [mou], [4]),
    ] },

  // Pets & Farm (+7)
  { id: 'horse', n: 'Horse', cat: 'farm', level: 2, P: hor, sound: 'horse', go: 'walk', eye: [0, -12, -62],
    act: 'Nod your hands and open your bottom little finger to neigh.',
    B: [to(hor[0], { r: -94 }), to(hor[1], { r: -100, f: [[2, .08, 0], up, [4, 0, 0], [42, 0, 0]] })],
    steps: [
      say('Hold one hand flat and angled down-left. That is a long horse face.', [hor[0], to(hor[1], { x: 180, y: 120, f: open, t: T })]),
      say('Slide your second hand right behind it so the fingers line up.', [hor[0], to(hor[1], { t: [-30, 0, 0] })]),
      say('Stick both thumbs straight up for two tall ears, and drop the back little finger for a jaw.', hor, [3, 4]),
    ] },
  { id: 'goat', n: 'Goat', cat: 'farm', level: 2, P: [goa], sound: 'sheep', rate: .85, go: 'walk', eye: [0, -6, -62],
    act: 'Waggle your little finger beard and munch the grass.',
    B: [to(goa, { f: [[-38, .06, -12], [2, 0, 0], [6, 0, 0], [66, .18, 18]], t: [-90, -18, -10] })],
    steps: [
      say('Hold your hand flat and sideways, thumb on top.', [to(goa, { f: flat4, t: [-30, 0, 0] })]),
      say('Angle your thumb and pointing finger back for two horns.', [to(goa, { f: [goa.f[0], up, up, up] })], [0, 4]),
      say('Drop your little finger straight down for a fine billy-goat beard.', [goa], [3]),
    ] },
  { id: 'bull', n: 'Bull', cat: 'farm', level: 2, P: bul, sound: 'cow', rate: .8, go: 'stomp', eye: [0, -14, -56],
    act: 'Lower both hands and give a gentle snort.',
    B: [to(bul[0], { r: -118, y: 28 }), to(bul[1], { r: -104, y: 16 })],
    steps: [
      say('Curl one hand halfway into a sturdy heavy head.', [to(bul[0], { t: [-20, 0, 0] }), to(bul[1], { x: 180, y: 100, f: open, t: T })]),
      say('Make a fist behind it with your other hand.', [to(bul[0], { t: [-20, 0, 0] }), to(bul[1], { t: [-20, 0, 0] })]),
      say('Curve both thumbs forward and up. Big sweeping horns!', bul, [4]),
    ] },
  { id: 'pig', n: 'Pig', cat: 'farm', level: 1, P: [pig], sound: 'squish', rate: .85, go: 'walk', eye: [0, -10, -56],
    act: 'Wiggle your snout and flop your ears.',
    B: [to(pig, { r: -78, f: [[-18, .22, -8], [0, .34, 0], [4, .36, 0], [10, .38, 0]], t: [-48, -14, 34] })],
    steps: [
      say('Hold one hand sideways and bend your last three fingers halfway for a flat snout.', [to(pig, { f: [up, pig.f[1], pig.f[2], pig.f[3]], t: [-20, 0, 0] })], [1, 2, 3]),
      say('Bend your pointing finger forward for one floppy ear.', [to(pig, { t: [-20, 0, 0] })], [0]),
      say('Bend your thumb forward beside it for the other ear. Oink!', [pig], [4]),
    ] },
  { id: 'sheep', n: 'Sheep', cat: 'farm', level: 2, P: she, sound: 'sheep', go: 'walk', eye: [0, -10, -56],
    act: 'Bob the woolly back up and down while she nibbles.',
    B: [to(she[0], { r: -110, y: 52 }), to(she[1], { y: 48, f: [[-24, .3, 0], [-8, .26, 0], [8, .28, 0], [24, .32, 0]] })],
    steps: [
      say('Curve one hand down-left for a gentle little sheep head, with a floppy thumb ear.', [she[0], to(she[1], { x: 180, y: 120, f: open, t: T })]),
      say('Spread your other hand behind it and curl the tips slightly.', [she[0], to(she[1], { x: 110, y: 80 })], [0, 1, 2, 3]),
      say('Tuck it right behind the head for a fluffy cloud of wool.', she),
    ] },
  { id: 'donkey', n: 'Donkey', cat: 'farm', level: 2, P: don, sound: 'horse', rate: 1.25, go: 'walk', eye: [0, -10, -64],
    act: 'Open the jaw and wiggle those enormous ears. Hee-haw!',
    B: [to(don[0], { f: [[0, .08, 0], up, up, [36, 0, 0]] }), to(don[1], { r: -4, f: [[-28, 0, 0], [26, 0, 0], fist, fist] })],
    steps: [
      say('Hold one hand flat and angled down-left for a long donkey snout.', [don[0], to(don[1], { x: 170, y: 120, f: open, t: T })]),
      say('Make two big ears on your other hand with your first two fingers.', [don[0], to(don[1], { x: 130, y: 30 })], [0, 1]),
      say('Place those long ears right on top of the head.', don, [0, 1]),
    ] },
  { id: 'puppy', n: 'Puppy', cat: 'farm', level: 1, P: [pup], sound: 'dog', rate: 1.45, go: 'hop', eye: [0, -12, -58],
    act: 'Bounce your hand and yap with your little finger.',
    B: [to(pup, { r: -72, f: [[-8, .22, 0], [0, .2, 0], [4, .22, 0], [38, .08, 0]], t: [-44, -14, 54] })],
    steps: [
      say('Hold one hand sideways and curl your fingers slightly for a tiny puppy snout.', [to(pup, { f: [pup.f[0], pup.f[1], pup.f[2], [6, .22, 0]], t: [-30, 0, 0] })]),
      say('Bend your thumb tip forward so the ear flops over.', [to(pup, { f: [pup.f[0], pup.f[1], pup.f[2], [6, .22, 0]] })], [4]),
      say('Drop your little finger to give a tiny bark.', [pup], [3]),
    ] },

  // Birds (+5)
  { id: 'owl', n: 'Owl', cat: 'birds', level: 2, P: owl, sound: 'owl', go: 'sit', eye: [0, -4, -52], eye2: [1, -4, -52],
    act: 'Tilt both hands from side to side and hoot.',
    fact: 'Owls can turn their heads almost all the way round.',
    B: [to(owl[0], { r: -22, t: [-32, -12, -4] }), to(owl[1], { r: 22, t: [-32, -12, -4] })],
    steps: [
      say('Hold both hands upright side by side.', [to(owl[0], { x: -70, r: 0, f: open, t: T }), to(owl[1], { x: 70, r: 0, f: open, t: T })]),
      say('Curve your fingers inward and touch them together into a round owl shape.', owl.map((p) => to(p, { t: [14, 30, 16] })), [0, 1, 2, 3]),
      say('Pop both thumbs straight up at the corners. Owl ears!', owl, [4]),
    ] },
  { id: 'eagle', n: 'Eagle', cat: 'birds', level: 2, P: eag, sound: 'bird', rate: .65, go: 'fly', eye: null, tips: [[0, 4]],
    act: 'Sweep your big wide wings slowly up and down.',
    B: moved(eag, (p) => to(p, { r: p.r * .74, y: 48, f: fan(16) })),
    steps: [
      say('Hold up both hands with palms facing you and fingers stretched wide.', [to(eag[0], { r: -24, x: -76, a: 0, f: fan(20), t: T }), to(eag[1], { r: 24, x: 76, a: 0, f: fan(20), t: T })]),
      say('Cross your wrists and stretch your wings out flat and wide.', eag.map((p) => to(p, { t: T })), [0, 1, 2, 3]),
      say('Hook your thumbs downward together for a sharp eagle beak.', eag, [4]),
    ] },
  { id: 'goose', n: 'Goose', cat: 'birds', level: 1, P: [goo], sound: 'duck', rate: .72, go: 'walk', eye: [0, -4, -36],
    act: 'Open and shut the long beak. Honk!',
    B: [to(goo, { r: -78, f: flat4.map(() => [-14, 4, 2]), t: [48, -8, -4] })],
    steps: [
      say('Stretch one arm straight up tall for a long goose neck.', [to(goo, { r: 0, f: flat4, t: [10, 0, 0] })]),
      say('Bend your wrist flat forward and press all four fingers straight.', [to(goo, { t: [8, 0, 0] })], [0, 1, 2, 3]),
      say('Slide your thumb underneath for a loud honking bill.', [goo], [4]),
    ] },
  { id: 'pelican', n: 'Pelican', cat: 'birds', level: 2, P: pel, sound: 'splash', rate: .9, go: 'glide', eye: [0, -8, -42],
    act: 'Drop the bottom hand to scoop up a big fish.',
    fact: 'A pelican pouch can hold more water than its tummy.',
    B: [to(pel[0], { r: -74 }), to(pel[1], { r: -120, y: 36 })],
    steps: [
      say('Hold one hand sideways and straight for the long top beak.', [pel[0], to(pel[1], { x: 160, y: 120, f: flat4 })]),
      say('Cup your other hand deeply underneath it.', [pel[0], to(pel[1], { y: 66 })], [0, 1, 2, 3]),
      say('Bring your wrists together so the scoop hangs right below the beak.', pel),
    ] },
  { id: 'parrot', n: 'Parrot', cat: 'birds', level: 2, P: [par], sound: 'bird', rate: 1.35, go: 'sit', eye: [0, -14, -56],
    act: 'Wiggle your thumb beak and say hello.',
    B: [to(par, { f: [[-18, .06, -18], [-10, 0, 0], [12, 0, 0], [32, 0, 0]], t: [-66, -14, -34] })],
    steps: [
      say('Hold one hand upright with fingers spread wide like feathers.', [to(par, { f: fan(22), t: T })]),
      say('Hook your pointing finger forward to curve over.', [to(par, { t: T })], [0]),
      say('Curve your thumb sharply down underneath it for a hooked parrot beak.', [par], [4]),
    ] },

  // Sea & Pond (+5)
  { id: 'whale', n: 'Whale', cat: 'sea', level: 2, P: wha, sound: 'whale', go: 'swim', eye: [0, 8, -58],
    act: 'Swish the giant tail up and down through the deep.',
    B: [to(wha[0], { r: -84, y: 20 }), to(wha[1], { r: 64, y: 4 })],
    steps: [
      say('Curve one hand gently into a big smooth whale head.', [wha[0], to(wha[1], { x: 180, y: 80, r: 40, f: open, t: T })]),
      say('Spread your other hand into a wide V for a giant tail fluke.', [wha[0], to(wha[1], { x: 150, y: 40 })], [0, 1, 2, 3]),
      say('Tuck the tail right behind your wrist and swim slow.', wha),
    ] },
  { id: 'dolphin', n: 'Dolphin', cat: 'sea', level: 2, P: dol, sound: 'dolphin', go: 'swim', eye: [0, -8, -74],
    act: 'Leap in a smooth arc and flick your tail.',
    B: [to(dol[0], { r: -86, y: 6 }), to(dol[1], { r: 72, y: 18 })],
    steps: [
      say('Hold one hand flat and sleek pointing forward.', [to(dol[0], { t: [-20, 0, 0] }), to(dol[1], { x: 170, y: 70, r: 40, f: open, t: T })]),
      say('Curve your thumb back and up for a dolphin fin.', [dol[0], to(dol[1], { x: 170, y: 70, r: 40, f: open, t: T })], [4]),
      say('Add your other hand behind in a neat V for the tail.', dol),
    ] },
  { id: 'shark', n: 'Shark', cat: 'sea', level: 2, P: sha, sound: 'splash', rate: .7, go: 'swim', eye: [0, -10, -48],
    act: 'Glide quietly, then open and snap the jaws.',
    B: [to(sha[0], { r: -76 }), to(sha[1], { r: -112, y: 34 })],
    steps: [
      say('Hold one hand sideways and pointed for the top of the shark.', [to(sha[0], { t: [10, 0, 0] }), to(sha[1], { x: 170, y: 110, f: flat4 })]),
      say('Stick your thumb straight up on top. That is the shark fin!', [sha[0], to(sha[1], { x: 170, y: 110, f: flat4 })], [4]),
      say('Put your other hand underneath with curved fingertip teeth.', sha, [0, 1, 2, 3]),
    ] },
  { id: 'frog', n: 'Frog', cat: 'sea', level: 2, P: fro, sound: 'frog', go: 'hop', eye: [0, -30, -56], eye2: [1, -30, -56],
    act: 'Lift both hands in a big springy hop. Ribbit!',
    B: [to(fro[0], { r: -44, y: 34, f: fan(24) }), to(fro[1], { r: 44, y: 34, f: fan(24) })],
    steps: [
      say('Hold both hands side by side, tilted slightly outward.', [to(fro[0], { x: -70, f: open, t: T }), to(fro[1], { x: 70, f: open, t: T })]),
      say('Press the heels of your hands together and fan your fingers for webbed feet.', fro.map((p) => to(p, { t: T })), [0, 1, 2, 3]),
      say('Curl both thumbs into two bumpy frog eyes on top.', fro, [4]),
    ] },
  { id: 'octopus', n: 'Octopus', cat: 'sea', level: 2, P: oct, sound: 'bubbles', rate: .75, go: 'float', eye: [0, -10, -48], eye2: [1, -10, -48],
    act: 'Wiggle all eight fingers lazily through the water.',
    fact: 'Two hands, eight fingers, eight waving arms!',
    B: [to(oct[0], { f: fan(28, -10) }), to(oct[1], { f: fan(28, -10) })],
    steps: [
      say('Hold both arms up and let your hands hang down side by side.', [to(oct[0], { x: -66, f: flat4, t: T }), to(oct[1], { x: 66, f: flat4, t: T })]),
      say('Press the sides of your palms together and tuck your thumbs away.', oct.map((p) => to(p, { f: flat4 })), [4]),
      say('Spread and wiggle all eight fingers. Eight tentacles!', oct, [0, 1, 2, 3]),
    ] },

  // Wild & Safari (+5)
  { id: 'camel', n: 'Camel', cat: 'wild', level: 2, P: cam, sound: 'felt-step', rate: .85, go: 'walk', eye: [0, -6, -54],
    act: 'Sway slowly from side to side across the desert.',
    B: [to(cam[0], { r: -62, y: -38 }), to(cam[1], { y: 66 })],
    steps: [
      say('Hold one arm up high and bend your wrist forward for a proud camel head.', [cam[0], to(cam[1], { x: 180, y: 120, f: open, t: T })]),
      say('Make a round fist with your other hand.', [cam[0], to(cam[1], { x: 130, y: 90 })], [0, 1, 2, 3]),
      say('Rest that fist behind your arm. One grand desert hump!', cam),
    ] },
  { id: 'lion', n: 'Lion', cat: 'wild', level: 2, P: lio, sound: 'lion-small', go: 'stomp', eye: [0, -8, -50],
    act: 'Open your thumb jaw wide and shake the spiky mane. Roar!',
    B: [to(lio[0], { f: [[0, 10, 6], [0, 10, 6], [2, 12, 6], [2, 12, 6]], t: [74, -10, -6] }), to(lio[1], { r: 22, f: fan(32) })],
    steps: [
      say('Hold one hand sideways and drop your thumb for a big roaring mouth.', [lio[0], to(lio[1], { x: 180, y: 120, f: flat4, t: T })], [4]),
      say('Spread all five fingers of your other hand as wide as they go.', [lio[0], to(lio[1], { x: 130, y: 60 })], [0, 1, 2, 3, 4]),
      say('Slide that wide spiky mane right behind the lion head.', lio),
    ] },
  { id: 'kangaroo', n: 'Kangaroo', cat: 'wild', level: 2, P: kan, sound: 'boing', rate: .9, go: 'hop', eye: [0, -18, -56],
    act: 'Spring up and down with your ears perked high.',
    B: [to(kan[0], { y: -4, f: [[-18, 0, 0], [16, 0, 0], fist, fist] }), to(kan[1], { r: 100, y: 92 })],
    steps: [
      say('Hold one hand upright with two tall ears up and your thumb out for a nose.', [kan[0], to(kan[1], { x: 180, y: 150, f: flat4 })], [0, 1, 4]),
      say('Point your other hand flat out behind you for a long balancing tail.', [kan[0], to(kan[1], { x: 110, y: 120 })], [0, 1, 2, 3]),
      say('Tuck it below your wrist so the tail sweeps behind.', kan),
    ] },
  { id: 'rhino', n: 'Rhino', cat: 'wild', level: 2, P: [rhi], sound: 'bump', rate: .7, go: 'stomp', eye: [0, -8, -50],
    act: 'Dip your head low and give a sturdy charge.',
    B: [to(rhi, { r: -104, y: 34 })],
    steps: [
      say('Hold one hand sideways with your fingers forward for a heavy head.', [to(rhi, { f: [[18, 22, 14], [18, 22, 14], [18, 22, 14], [20, 24, 14]], t: [10, 0, 0] })]),
      say('Lift your pointing finger high and curved for the big rhino horn.', [to(rhi, { f: [rhi.f[0], [18, 22, 14], rhi.f[2], rhi.f[3]], t: [10, 0, 0] })], [0]),
      say('Lift your middle finger a touch for the smaller horn, and pop your thumb up for an ear.', [rhi], [1, 4]),
    ] },
  { id: 'monkey', n: 'Monkey', cat: 'wild', level: 2, P: mon, sound: 'giggle', rate: 1.1, go: 'hop', eye: [0, -12, -56],
    act: 'Chatter your little finger and curl your tail.',
    B: [to(mon[0], { f: [[0, .3, 0], [4, .34, 0], [8, .3, 0], [34, .06, 0]] }), to(mon[1], { r: 30, f: [[-18, 56, 78], curl, curl, curl] })],
    steps: [
      say('Curve one hand sideways with your thumb looped round for a big monkey ear.', [mon[0], to(mon[1], { x: 180, y: 130, f: flat4 })], [4]),
      say('Make a fist with your other hand and curl one pointing finger high like a hook.', [mon[0], to(mon[1], { x: 140, y: 90 })], [0]),
      say('Bring that curly tail right behind the monkey.', mon),
    ] },

  // Creepy-Crawlies (+4)
  { id: 'bat', n: 'Bat', cat: 'bugs', level: 2, P: bat, sound: 'whoosh', rate: 1.3, go: 'fly', eye: [0, -18, -42], eye2: [1, -18, -42],
    act: 'Flap quickly and swoop through the dark.',
    B: moved(bat, (p) => to(p, { r: p.r * .62, y: 48, f: fan(16, -6) })),
    steps: [
      say('Hold up both hands with palms facing you and spread your fingers wide.', [to(bat[0], { r: -20, x: -72, a: 0, f: fan(20), t: T }), to(bat[1], { r: 20, x: 72, a: 0, f: fan(20), t: T })]),
      say('Cross your wrists and stretch your jagged wings out wide.', bat.map((p) => to(p, { t: T })), [0, 1, 2, 3]),
      say('Point both thumbs straight up for pointy bat ears.', bat, [4]),
    ] },
  { id: 'bee', n: 'Bee', cat: 'bugs', level: 2, P: bee, sound: 'bee', go: 'fly', eye: [0, -8, -62],
    act: 'Flutter your two wing fingers as fast as you can. Bzzz!',
    B: [to(bee[0], { y: 32 }), to(bee[1], { y: 2, f: [[-36, .16, 0], [34, .16, 0], fist, fist] })],
    steps: [
      say('Make a plump sideways fist for a round bumblebee body.', [bee[0], to(bee[1], { x: 170, y: -40, f: open, t: T })]),
      say('Hold up two fingers on your other hand for tiny wings.', [bee[0], to(bee[1], { x: 120, y: -20 })], [0, 1]),
      say('Set the fluttering wings right on top of the bee.', bee, [0, 1]),
    ] },
  { id: 'scorpion', n: 'Scorpion', cat: 'bugs', level: 3, P: sco, sound: 'click-switch', rate: 1.3, go: 'side', eye: [0, -10, -48],
    act: 'Snap your front claws and arch your stinger.',
    B: [to(sco[0], { f: [[-26, .06, 26], [24, .06, -24], fist, fist], t: [-46, 22, 26] }), to(sco[1], { r: -4, f: [[-10, 58, 62], curl, curl, curl] })],
    steps: [
      say('Hold one hand sideways and open your first two fingers and thumb like pincers.', [sco[0], to(sco[1], { x: 180, y: 120, f: flat4 })], [0, 1, 4]),
      say('Make a fist behind it and curve your pointing finger up and forward.', [sco[0], to(sco[1], { x: 120, y: 80 })], [0]),
      say('Arch that stinger tail right over the scorpion back.', sco, [0]),
    ] },
  { id: 'beetle', n: 'Beetle', cat: 'bugs', level: 2, P: bee2, sound: 'tick', rate: 1.2, go: 'crawl', eye: [0, -10, -56],
    act: 'Wave your long feelers and scuttle along the wall.',
    B: [to(bee2[0], { f: [[-30, .06, -16], [28, .06, 16], fist, fist] }), to(bee2[1], { r: -40 })],
    steps: [
      say('Hold one hand sideways with two fingers stretched forward for long feelers.', [bee2[0], to(bee2[1], { x: 170, y: 90, f: open, t: T })], [0, 1]),
      say('Make a tight round fist with your other hand for a shiny shell.', [bee2[0], to(bee2[1], { x: 120, y: 60 })]),
      say('Tuck the round shell right behind the beetle head.', bee2),
    ] },

  // Dinos & Magic (+7)
  { id: 'trex', n: 'T-Rex', cat: 'fantasy', level: 2, P: tre, sound: 'lion-small', rate: .68, go: 'stomp', eye: [0, -10, -44],
    act: 'Open both hands wide, then CHOMP! Mind the tiny arm.',
    fact: 'Even T-Rex had trouble reaching the top shelf.',
    B: [to(tre[0], { r: -68 }), to(tre[1], { r: -118, y: 42 })],
    steps: [
      say('Hold one hand sideways with curved fingertips for big top teeth, and thumb up for a brow.', [tre[0], to(tre[1], { x: 180, y: 120, f: flat4 })], [0, 1, 2, 3, 4]),
      say('Hold your other hand underneath with fingertips curled up for bottom teeth.', [tre[0], to(tre[1], { y: 74, t: [14, 0, 0] })], [0, 1, 2, 3]),
      say('Let that bottom thumb dangle down. One tiny T-Rex arm!', tre, [4]),
    ] },
  { id: 'bronto', n: 'Brontosaurus', cat: 'fantasy', level: 2, P: bro, sound: 'elephant', rate: .72, go: 'stomp', eye: [0, -6, -48],
    act: 'Sway your tall neck gently to nibble the highest leaves.',
    B: [to(bro[0], { r: -66, y: -80 }), to(bro[1], { r: 66 })],
    steps: [
      say('Stretch one arm up as tall as it goes and curl your hand into a gentle dino head.', [bro[0], to(bro[1], { x: 190, y: 150, f: open, t: T })]),
      say('Place your other hand low behind your arm with fingers angled back.', [bro[0], to(bro[1], { x: 140, y: 120 })]),
      say('Bring them together for a huge round back and sweeping tail.', bro),
    ] },
  { id: 'stego', n: 'Stegosaurus', cat: 'fantasy', level: 2, P: ste, sound: 'bump', rate: .78, go: 'stomp', eye: [0, -8, -58],
    act: 'Wiggle all five back plates as you plod along.',
    B: [to(ste[0], { r: -102, y: 64 }), to(ste[1], { r: 14, f: fan(28) })],
    steps: [
      say('Hold one hand low and flat pointing left for a small dinosaur head.', [ste[0], to(ste[1], { x: 180, y: 120, f: flat4, t: T })]),
      say('Spread all five fingers of your other hand straight up like spikes.', [ste[0], to(ste[1], { x: 120, y: 76 })], [0, 1, 2, 3, 4]),
      say('Place the spiky plates right behind the head. Stegosaurus!', ste),
    ] },
  { id: 'ptero', n: 'Pterodactyl', cat: 'fantasy', level: 2, P: pte, sound: 'whoosh', rate: .85, go: 'fly', eye: null, tips: [[0, 4]],
    act: 'Glide on straight prehistoric wings.',
    B: [to(pte[0], { r: -54, y: 48 }), to(pte[1], { r: 54, y: 48 })],
    steps: [
      say('Hold both hands flat with fingers pressed tightly together.', [to(pte[0], { r: -20, x: -72, a: 0, t: T }), to(pte[1], { r: 20, x: 72, a: 0, t: T })]),
      say('Cross your wrists and stretch both pointed wings wide.', pte.map((p) => to(p, { t: T }))),
      say('Stretch one thumb forward for a long beak and the other back for a crest.', pte, [4]),
    ] },
  { id: 'unicorn', n: 'Unicorn', cat: 'fantasy', level: 3, P: uni, sound: 'sparkle', go: 'hop', eye: [0, -12, -62],
    act: 'Toss your head so the magic horn catches the light.',
    B: [to(uni[0], { r: -88, y: 14 }), to(uni[1], { r: -38, y: 4 })],
    steps: [
      say('Make a horse head with one hand, thumb straight up for an ear.', [uni[0], to(uni[1], { x: 180, y: 100, f: open, t: T })]),
      say('On your other hand, point your first finger straight out and fold the rest.', [uni[0], to(uni[1], { x: 120, y: 30 })], [0]),
      say('Tuck it behind the forehead so the magic horn shines out in front.', uni, [0, 4]),
    ] },
  { id: 'ghost', n: 'Ghost', cat: 'fantasy', level: 1, P: [gho], sound: 'wind', rate: 1.35, go: 'float', eye: [0, -14, -46], eye2: [0, 14, -46],
    act: 'Drift across the wall and wave your spooky hem. Boooo!',
    B: [to(gho, { f: [[-20, .06, -8], [-6, .12, 8], [6, .12, -8], [20, .06, 8]], t: [-46, 4, 2] })],
    steps: [
      say('Hold your hand upside down so your fingers dangle gently.', [to(gho, { f: flat4, t: [-18, 10, 6] })]),
      say('Curve your fingers slightly like a floating bedsheet.', [gho], [0, 1, 2, 3, 4]),
    ] },
  { id: 'phoenix', n: 'Phoenix', cat: 'fantasy', level: 4, P: pho, sound: 'magic', rate: .9, go: 'fly', eye: null, tips: [[0, 4]],
    act: 'One friend flaps the wide wings while the other flickers the fiery tail.',
    fact: 'Four hands again — two for the wings, and two for the blazing tail.',
    B: [
      to(pho[0], { r: pho[0].r * .68, y: 20, f: fan(9) }),
      to(pho[1], { r: pho[1].r * .68, y: 20, f: fan(9) }),
      to(pho[2], { r: -144, f: fan(26, -6) }),
      to(pho[3], { r: 144, f: fan(26, -6) }),
    ],
    steps: [
      say('This takes two friends. One of you makes a wide-winged bird up high.', [pho[0], pho[1], to(pho[2], { x: -120, y: 170 }), to(pho[3], { x: 120, y: 170 })]),
      say('The other hangs both hands spread wide below for the shimmering fire tail.', pho, [0, 1, 2, 3]),
    ] },

  // People & Things (+8)
  { id: 'grandpa', n: 'Grandpa', cat: 'people', level: 3, P: gra, sound: 'giggle', rate: .72, go: 'sit', eye: [0, -8, -50],
    act: 'Wag the bottom hand to tell a very tall bedtime tale.',
    B: [to(gra[0], { r: -80 }), to(gra[1], { r: -108, y: 46 })],
    steps: [
      say('Hold one hand sideways, curl your pointing finger for a brow, and poke your middle finger out for a nose.', [gra[0], to(gra[1], { x: 180, y: 120, f: flat4 })], [0, 1]),
      say('Curl your other hand gently underneath for a beard and chin.', [gra[0], to(gra[1], { y: 80 })], [0, 1, 2, 3]),
      say('Move the chin up and down. Hello, Grandpa!', gra),
    ] },
  { id: 'witch', n: 'Witch', cat: 'people', level: 3, P: wit, sound: 'magic', rate: 1.15, go: 'float', eye: [0, -8, -56],
    act: 'Tip the pointy hat and cackle softly.',
    B: [to(wit[0], { f: [[-6, .08, 12], fist, fist, [30, .06, -16]] }), to(wit[1], { r: -4, y: -26 })],
    steps: [
      say('Hold one hand sideways with your pointing finger out for a nose and little finger out for a chin.', [wit[0], to(wit[1], { x: 170, y: -80, f: open, t: T })], [0, 3]),
      say('Press two fingers together on your other hand and stick the thumb out flat for a hat brim.', [wit[0], to(wit[1], { x: 110, y: -50 })], [0, 1, 4]),
      say('Pop that pointy hat right on top of her head.', wit),
    ] },
  { id: 'crown', n: 'Crown', cat: 'people', level: 1, P: crw, sound: 'chime', go: 'sit', eye: null,
    act: 'Tilt your crown slowly and wave to your subjects.',
    fact: 'Hold it right above somebody else\'s shadow head to crown them ruler of the fort.',
    B: [to(crw[0], { r: -22, y: 42, f: fan(22) }), to(crw[1], { r: 22, y: 42, f: fan(22) })],
    steps: [
      say('Hold up both hands with all your fingers spread wide.', [to(crw[0], { x: -80, r: 0, f: fan(18), t: T }), to(crw[1], { x: 80, r: 0, f: fan(18), t: T })]),
      say('Bring your thumb tips together in the middle.', crw, [4]),
      say('Fan your fingers into tall golden points. A royal crown!', crw, [0, 1, 2, 3]),
    ] },
  { id: 'heart', n: 'Heart', cat: 'people', level: 1, P: hea, sound: 'twinkle', rate: 1.1, go: 'float', eye: null,
    act: 'Pulse your hands gently in and out. Thump-thump.',
    B: [to(hea[0], { x: -48, y: 56, r: 20 }), to(hea[1], { x: 48, y: 56, r: -20 })],
    steps: [
      say('Hold both hands upright facing each other.', [to(hea[0], { x: -82, r: 0, f: open, t: T }), to(hea[1], { x: 82, r: 0, f: open, t: T })]),
      say('Point your thumbs down so their tips touch at the bottom.', hea.map((p) => to(p, { f: open })), [4]),
      say('Curve your fingers over the top until they meet. A shadow heart!', hea, [0, 1, 2, 3]),
    ] },
  { id: 'sailboat', n: 'Sailboat', cat: 'people', level: 2, P: sai, sound: 'waves', rate: 1.1, go: 'glide', eye: null,
    act: 'Rock gently over the waves across the bedroom wall.',
    B: [to(sai[0], { r: -84, y: 70 }), to(sai[1], { r: 16, y: 46 })],
    steps: [
      say('Hold one hand flat and sideways for the hull of the boat.', [sai[0], to(sai[1], { x: 150, y: -40, f: open, t: T })]),
      say('Hold your other hand straight up flat for a tall sail.', [sai[0], to(sai[1], { x: 90, y: 10, t: [-20, 0, 0] })], [0, 1, 2, 3]),
      say('Rest the sail on the boat and stretch your thumb forward for a jib sail.', sai, [4]),
    ] },
  { id: 'rocket', n: 'Rocket', cat: 'people', level: 1, P: roc, sound: 'rocket', go: 'fly', eye: null,
    act: 'Count down from five and blast off toward the ceiling!',
    fact: 'Move your hands closer to the torch to make the rocket grow as it launches.',
    B: [to(roc[0], { y: 38, t: [-118, -10, -6] }), to(roc[1], { y: 38, t: [-118, -10, -6] })],
    steps: [
      say('Hold both hands straight up with fingers pressed tight together.', [to(roc[0], { x: -64, r: 0, t: T }), to(roc[1], { x: 64, r: 0, t: T })]),
      say('Touch your fingertips together at the top into a sharp nosecone.', roc.map((p) => to(p, { t: [-30, 0, 0] })), [0, 1, 2, 3]),
      say('Flare both thumbs out low at the sides for booster fins. Ready for lift-off!', roc, [4]),
    ] },
  { id: 'teapot', n: 'Teapot', cat: 'people', level: 2, P: tea, sound: 'fill', rate: 1.1, go: 'glide', eye: null,
    act: 'Tip both hands gently to pour a warm cup of shadow tea.',
    B: [to(tea[0], { r: -28, y: 62 }), to(tea[1], { r: 2, y: 40 })],
    steps: [
      say('Make a round fist with one hand and curve your pointing finger out for a spout.', [tea[0], to(tea[1], { x: 160, y: 60, f: open, t: T })], [0]),
      say('Curve the pointing finger and thumb of your other hand into a round handle.', [tea[0], to(tea[1], { x: 110, y: 50 })], [0, 4]),
      say('Tuck the handle onto the side of the pot. Tea is served!', tea),
    ] },
  { id: 'tree', n: 'Tree', cat: 'people', level: 1, P: tr2, sound: 'wind', rate: .9, go: 'sit', eye: null,
    act: 'Sway your branches softly in the night breeze.',
    B: [to(tr2[0], { r: -16, f: fan(28) }), to(tr2[1], { r: 32, f: fan(28) })],
    steps: [
      say('Press both wrists together to make a sturdy tree trunk.', [to(tr2[0], { r: -6, f: flat4, t: T }), to(tr2[1], { r: 6, f: flat4, t: T })]),
      say('Tilt both hands outward and spread every finger wide for leafy branches.', tr2, [0, 1, 2, 3, 4]),
    ] },
];
