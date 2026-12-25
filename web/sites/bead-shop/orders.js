// What the customers want. String orders have a start (already threaded), and either the whole answer or a rule. Loom orders have a finished pattern, with some of it hidden.
import { read } from './beads.js';
const R = 'glass.0', O = 'glass.1', Y = 'glass.2', G = 'glass.3', T = 'glass.4', B = 'glass.5', P = 'glass.6', K = 'glass.7', W = 'glass.9', X = 'glass.10', wd = 'wood.8', st = 'star.2', L = (w, c = 0) => [...w].map((q) => `letter.${c}.${q}`), rep = (b, n) => Array(n).fill(b), count = (a, f) => a.filter(f).length, col = (b) => read(b).c, kind = (b) => read(b).k;
const C = 'glass.12', M = 'glass.17', S = 'glass.21', V = 'glass.24', GD = 'glass.32', F = 'glass.18', A = 'glass.20';
const ht = 'heart.0', fl = 'flower.7', mn = 'moon.2', dp = 'drop.5', cv = 'clover.3', cl = 'cloud.21', sn = 'sun.2', lf = 'leaf.18', bw = 'bow.27', bl = 'bell.32', ky = 'key.32', ap = 'apple.0', ch = 'cherry.11';

export const ORDERS = [
  // --- Original 18 string orders (kept intact) ---
  { say: 'Just like this one, please.', all: [R, Y, R, Y, R], start: [], show: true, tray: [R, Y, B] },
  { say: 'I started, and then I got sleepy. What comes next?', all: [R, B, R, B, R, B, R, B], start: 6, tray: [R, B, Y] },
  { say: 'One star, two woods. One star, two woods. And again?', all: [st, wd, wd, st, wd, wd, st, wd, wd], start: 6, tray: [st, wd, R] },
  { say: 'A star, then SUN, then another star. It is my favourite word.', all: [st, ...L('SUN', 1), st], start: [], tray: [st, ...L('NSU', 1)] },
  { say: 'Can you make the other half, like in a mirror?', all: ['cat', R, B, B, R, 'cat'].map((b) => (b === 'cat' ? 'cat.0' : b)), start: 3, tray: [B, 'cat.0', R] },
  { say: 'Purple, green, green. It goes on and on.', all: [P, G, G, P, G, G, P, G, G], start: 5, tray: [P, G, T] },
  { say: 'The red lots grow by one each time. What is the next lot?', all: [R, B, R, R, B, R, R, R, B, R, R, R, R, B], start: 9, tray: [R, B] },
  { say: 'Duck, blue, teal, fish. Duck, blue, teal, fish. Do not tell the duck about the fish.', all: ['duck.0', B, T, 'fish.0', 'duck.0', B, T, 'fish.0', 'duck.0', B, T, 'fish.0'], start: 6, tray: [T, 'fish.0', 'duck.0', B] },
  { say: 'Four red and four yellow. But no two the same may touch. They have fallen out.', n: 8, tray: [R, Y], rule: (a) => count(a, (b) => b === R) !== 4 ? 'I need four of each colour.' : a.some((b, i) => b === a[i + 1]) ? 'Two of the same are touching!' : '' },
  { say: 'The heart goes in the middle. The rest is a mirror.', all: [K, W, P, 'heart.0', P, W, K], start: 4, tray: [K, P, W, 'heart.0'] },
  { say: 'Look at the shapes, not just the colours.', all: ['tube.5', 'seed.5', 'seed.5', 'glass.5', 'tube.5', 'seed.5', 'seed.5', 'glass.5', 'tube.5', 'seed.5', 'seed.5', 'glass.5'], start: 7, tray: ['glass.5', 'tube.5', 'seed.5'] },
  { say: 'Four greens and a star. Three greens and a star. It is shrinking!', all: [...rep(G, 4), st, ...rep(G, 3), st, G, G, st, G, st], start: 9, tray: [G, st] },
  { say: 'Twelve beads. Twice as many blue as orange, in any order you like.', n: 12, tray: [B, O], rule: (a) => { const b = count(a, (q) => q === B); return b === 8 ? '' : b > 8 ? 'Not quite. That is too many blues.' : 'Not quite. I need more blues than that.'; } },
  { say: 'This word is the same forwards and backwards. Can you finish it?', all: L('LEVEL', 6), start: 3, tray: L('VLE', 6) },
  { say: 'Ten beads. Half of them wood and half of them glass, and the two ends must match.', n: 10, tray: [wd, 'wood.0', R, T], rule: (a) => count(a, (b) => kind(b) === 'wood') !== 5 ? 'I need five wood and five glass.' : a[0] !== a[9] ? 'The first and the last should be twins.' : '' },
  { say: 'There are two patterns here at once. Shapes AND colours.', all: ['star.0', 'heart.2', 'star.5', 'heart.0', 'star.2', 'heart.5', 'star.0', 'heart.2', 'star.5', 'heart.0', 'star.2', 'heart.5'], start: 7, tray: ['star.2', 'heart.0', 'star.5', 'heart.2', 'star.0', 'heart.5'] },
  { say: 'Fifteen beads. Every fifth one is a star, and there are no other stars.', n: 15, tray: [st, 'pearl.7', 'pearl.5'], rule: (a) => { const i = a.findIndex((b, j) => (b === st) !== ((j + 1) % 5 === 0)); return i < 0 ? '' : (i + 1) % 5 ? `Number ${i + 1} should not be a star.` : `Number ${i + 1} should be a star.`; } },
  { say: 'Count the yellows between the bees. Each lot is the last two lots added together.', all: [Y, 'bee.0', Y, 'bee.0', Y, Y, 'bee.0', Y, Y, Y, 'bee.0', ...rep(Y, 5)], start: 11, tray: [Y, 'bee.0', X], end: 'One, one, two, three, five. Those are Fibonacci numbers, and lots of flowers have that many petals.' },

  // --- 36 new string orders (total = 54) ---
  { say: 'Just like my sample, please. Mint and coral go lovely together.', all: [M, C, M, C, M, C], start: [], show: true, tray: [M, C, V] },
  { say: 'Spell HOP with a rabbit at each end!', all: ['rabbit.0', ...L('HOP', 5), 'rabbit.0'], start: [], tray: ['rabbit.0', ...L('PHO', 5)] },
  { say: 'Raindrop, cloud, sun. Raindrop, cloud, sun. Typical British weather!', all: [dp, cl, sn, dp, cl, sn, dp, cl, sn], start: 5, tray: [dp, cl, sn] },
  { say: 'Can you finish the mirror? The panda sits dead in the centre.', all: [M, lf, 'pearl.9', 'panda.0', 'pearl.9', lf, M], start: 4, tray: [M, lf, 'pearl.9', 'panda.0'] },
  { say: 'Bear, honey gold, bee. Bear, honey gold, bee. Keep it buzzing!', all: ['bear.0', GD, 'bee.0', 'bear.0', GD, 'bee.0', 'bear.0', GD, 'bee.0'], start: 5, tray: ['bear.0', GD, 'bee.0'] },
  { say: 'Spell TEA, then pop a cosy cherry on each end.', all: [ch, ...L('TEA', 18), ch], start: [], tray: [ch, ...L('EAT', 18)] },
  { say: 'One moon, two stars, one moon, two stars. For my night-time collar.', all: [mn, st, st, mn, st, st, mn, st, st], start: 5, tray: [mn, st, cl] },
  { say: 'Swirl, spotted, gem. Swirl, spotted, gem. All in aqua, please.', all: ['swirl.20', 'spotted.20', 'gem.20', 'swirl.20', 'spotted.20', 'gem.20', 'swirl.20', 'spotted.20', 'gem.20'], start: 5, tray: ['swirl.20', 'spotted.20', 'gem.20'] },
  { say: 'Finish this palindrome word! It is a little boat.', all: L('KAYAK', 4), start: 3, tray: L('AYK', 4) },
  { say: 'Ten beads. Half must be flowers and half must be leaves.', n: 10, tray: [fl, lf, 'flower.2'], rule: (a) => count(a, (b) => kind(b) === 'flower') !== 5 ? 'I need five flowers and five leaves.' : '' },
  { say: 'Copy this woodland necklace exactly, please.', all: ['acorn.8', lf, 'fox.0', lf, 'acorn.8'], start: [], show: true, tray: ['acorn.8', lf, 'fox.0', 'owl.0'] },
  { say: 'The lavender beads double each time! One, then two, then four.', all: [V, st, V, V, st, V, V, V, V, st], start: 5, tray: [V, st, M] },
  { say: 'Whale, aqua, pearl, turtle. Whale, aqua, pearl, turtle. All the way along!', all: ['whale.0', A, 'pearl.9', 'turtle.0', 'whale.0', A, 'pearl.9', 'turtle.0', 'whale.0', A, 'pearl.9', 'turtle.0'], start: 7, tray: ['whale.0', A, 'pearl.9', 'turtle.0'] },
  { say: 'Nine beads. Every third bead must be a bell, and no bells anywhere else.', n: 9, tray: [bl, 'pearl.27', 'glass.21'], rule: (a) => { const i = a.findIndex((b, j) => (b === bl) !== ((j + 1) % 3 === 0)); return i < 0 ? '' : (i + 1) % 3 ? `Number ${i + 1} should not be a bell.` : `Number ${i + 1} should be a bell.`; } },
  { say: 'Make it match like a butterfly! Mirror the left half onto the right.', all: ['butterfly.0', V, 'bow.27', 'star.32', 'bow.27', V, 'butterfly.0'], start: 4, tray: ['butterfly.0', V, 'bow.27', 'star.32'] },
  { say: 'Spell BUNNY in your nicest berry letters!', all: L('BUNNY', 28), start: 2, tray: L('NYUB', 28) },
  { say: 'Count the wood beads: one, two, three, four, with a button between each lot.', all: ['wood.8', 'button.8', 'wood.8', 'wood.8', 'button.8', 'wood.8', 'wood.8', 'wood.8', 'button.8', 'wood.8', 'wood.8', 'wood.8', 'wood.8'], start: 8, tray: ['wood.8', 'button.8'] },
  { say: 'Eight beads. Every bead must be a different animal!', n: 8, tray: ['cat.0', 'dog.0', 'fox.0', 'owl.0', 'frog.0', 'duck.0', 'bear.0', 'sheep.0'], rule: (a) => new Set(a).size !== 8 ? 'Two of those animals are twins! I want eight different ones.' : '' },
  { say: 'Three stripes, a spool, three stripes, a spool. My sewing kit necklace!', all: ['stripe.12', 'stripe.12', 'stripe.12', 'spool.30', 'stripe.12', 'stripe.12', 'stripe.12', 'spool.30', 'stripe.12', 'stripe.12', 'stripe.12', 'spool.30'], start: 6, tray: ['stripe.12', 'spool.30', 'cube.30'] },
  { say: 'Twelve beads. Three times as many pink pearls as gold stars.', n: 12, tray: ['pearl.7', 'star.32'], rule: (a) => { const s = count(a, (b) => b === 'star.32'); return s === 3 ? '' : s > 3 ? 'Too many gold stars! Try just three.' : 'I need more gold stars than that.'; } },
  { say: 'Shapes go star, clover, heart. Colours go red, green, yellow. Both repeat!', all: ['star.0', 'clover.3', 'heart.2', 'star.0', 'clover.3', 'heart.2', 'star.0', 'clover.3', 'heart.2'], start: 5, tray: ['star.0', 'clover.3', 'heart.2', 'star.3', 'heart.0'] },
  { say: 'Spell RADAR! It reads the same both ways.', all: L('RADAR', 11), start: 2, tray: L('DRA', 11) },
  { say: 'Two penguins, an ice-blue bubble, and repeat! Keep them cosy.', all: ['penguin.0', 'penguin.0', 'bubble.21', 'penguin.0', 'penguin.0', 'bubble.21', 'penguin.0', 'penguin.0', 'bubble.21'], start: 5, tray: ['penguin.0', 'bubble.21', 'pearl.9'] },
  { say: 'Ten beads. Start and end with a key, and put ONLY blue or gold beads between them.', n: 10, tray: [ky, B, GD, R], rule: (a) => a[0] !== ky || a[9] !== ky ? 'Both ends need a little key.' : a.slice(1, 9).some((b) => b !== B && b !== GD) ? 'Only blue and gold beads in the middle, please!' : '' },
  { say: 'Just like this rainbow treasure strip, please!', all: [R, O, Y, G, B, P], start: [], show: true, tray: [R, O, Y, G, B, P] },
  { say: 'Six beads. No two beads next to each other may be the same colour.', n: 6, tray: ['glass.12', 'oval.17', 'gem.24'], rule: (a) => a.some((b, i) => i > 0 && col(b) === col(a[i - 1])) ? 'Two neighbours have the same colour!' : '' },
  { say: 'Shrinking orchard! Three apples, a leaf, two apples, a leaf, one apple, a leaf.', all: [ap, ap, ap, lf, ap, ap, lf, ap, lf], start: 5, tray: [ap, lf, ch] },
  { say: 'Spell MUSIC with a music note at the start and at the end!', all: ['music.23', ...L('MUSIC', 23), 'music.23'], start: 3, tray: ['music.23', ...L('SCUI', 23)] },
  { say: 'Mirror this sea charm! Anchor in the very middle.', all: ['octopus.0', 'bubble.20', 'anchor.22', 'bubble.20', 'octopus.0'], start: 3, tray: ['octopus.0', 'bubble.20', 'anchor.22'] },
  { say: 'Nine beads. Put a snail at number 1, 5, and 9, and clover everywhere else.', n: 9, tray: ['snail.0', cv, lf], rule: (a) => { for (let i = 0; i < 9; i++) { const sn1 = i === 0 || i === 4 || i === 8; if (sn1 && a[i] !== 'snail.0') return `Number ${i + 1} should be a snail.`; if (!sn1 && a[i] !== cv) return `Number ${i + 1} should be a clover.`; } return ''; } },
  { say: 'Square, barrel, hex, square, barrel, hex. All carved in caramel wood!', all: ['cube.30', 'barrel.30', 'hexwood.30', 'cube.30', 'barrel.30', 'hexwood.30', 'cube.30', 'barrel.30', 'hexwood.30'], start: 5, tray: ['cube.30', 'barrel.30', 'hexwood.30'] },
  { say: 'Chick, sheep, pig, chick, sheep, pig. A little farmyard parade!', all: ['chick.0', 'sheep.0', 'pig.0', 'chick.0', 'sheep.0', 'pig.0', 'chick.0', 'sheep.0', 'pig.0'], start: 5, tray: ['chick.0', 'sheep.0', 'pig.0', 'duck.0'] },
  { say: 'Ten beads. Exactly four hearts, and every heart must sit next to a white pearl on at least one side.', n: 10, tray: [ht, 'pearl.9', 'glass.27'], rule: (a) => count(a, (b) => b === ht) !== 4 ? 'I need exactly four hearts.' : a.some((b, i) => b === ht && a[i - 1] !== 'pearl.9' && a[i + 1] !== 'pearl.9') ? 'One heart does not have a white pearl beside it!' : '' },
  { say: 'Two patterns at once: shape alternates between star and moon, colour cycles sky, violet, gold.', all: ['star.21', 'moon.24', 'star.32', 'moon.21', 'star.24', 'moon.32', 'star.21', 'moon.24', 'star.32'], start: 5, tray: ['star.21', 'moon.24', 'star.32', 'moon.21', 'star.24', 'moon.32'] },
  { say: 'Spell NOON with a sunshine bead on both sides!', all: [sn, ...L('NOON', 14), sn], start: 3, tray: [sn, ...L('ON', 14)] },
  { say: 'Mirror this jungle parade! The lion is the king right in the middle.', all: ['elephant.0', 'dino.0', 'koala.0', 'lion.0', 'koala.0', 'dino.0', 'elephant.0'], start: 4, tray: ['elephant.0', 'dino.0', 'koala.0', 'lion.0'] },
  { say: 'Twelve beads. Equal numbers of crimson, amber, and forest glass — four of each!', n: 12, tray: ['glass.11', 'glass.14', F], rule: (a) => count(a, (b) => b === 'glass.11') !== 4 ? 'I need four crimson beads.' : count(a, (b) => b === 'glass.14') !== 4 ? 'I need four amber beads.' : count(a, (b) => b === F) !== 4 ? 'I need four forest beads.' : '' },
  { say: 'One berry, one rose, two berries, one rose, three berries, one rose. Growing berry jam!', all: ['glass.28', 'glass.27', 'glass.28', 'glass.28', 'glass.27', 'glass.28', 'glass.28', 'glass.28', 'glass.27'], start: 5, tray: ['glass.28', 'glass.27', 'glass.9'] },
  { say: 'Hedgehog, mushroom, acorn, hedgehog, mushroom, acorn. Wait — no mushroom? Use leaf instead!', all: ['hedgehog.0', lf, 'acorn.8', 'hedgehog.0', lf, 'acorn.8', 'hedgehog.0', lf, 'acorn.8'], start: 5, tray: ['hedgehog.0', lf, 'acorn.8', 'mouse.0'] },
  { say: 'Eight beads. Make a palindrome of colours — the first half mirrored in the second half!', n: 8, tray: [C, M, V, GD], rule: (a) => a.some((b, i) => b !== a[7 - i]) ? 'Look at the ends — the first half and second half must be exact mirrors!' : new Set(a).size < 2 ? 'Use at least two different colours, please!' : '' },
  { say: 'Copy this starry night bracelet! Two crackers, a bolt, a moon, a bolt, two crackers.', all: ['crackle.22', 'crackle.22', 'bolt.2', mn, 'bolt.2', 'crackle.22', 'crackle.22'], start: [], show: true, tray: ['crackle.22', 'bolt.2', mn, st] },
  { say: 'Bicone, pillow, donut, bicone, pillow, donut. All sparkling silver!', all: ['bicone.31', 'pillow.31', 'donut.31', 'bicone.31', 'pillow.31', 'donut.31', 'bicone.31', 'pillow.31', 'donut.31'], start: 5, tray: ['bicone.31', 'pillow.31', 'donut.31'] },
  { say: 'Ten beads. Put a puppy at the start, a cat at the end, and alternating yellow and teal in between.', n: 10, tray: ['dog.0', 'cat.0', Y, T], rule: (a) => a[0] !== 'dog.0' ? 'Start with a puppy!' : a[9] !== 'cat.0' ? 'Finish with a cat!' : a.slice(1, 9).some((b, i) => b !== (i % 2 ? T : Y)) ? 'Between them it should go yellow, teal, yellow, teal...' : '' },
  { say: 'Spell CIVIC! Another clever backwards-and-forwards word.', all: L('CIVIC', 22), start: 3, tray: L('CIV', 22) },
  { say: 'Zigzag, checker, dots, zigzag, checker, dots. Three painted woods in a row!', all: ['zigzag.11', 'checker.18', 'dotswood.22', 'zigzag.11', 'checker.18', 'dotswood.22', 'zigzag.11', 'checker.18', 'dotswood.22'], start: 5, tray: ['zigzag.11', 'checker.18', 'dotswood.22'] },
  { say: 'Twelve beads. At least three animals, at least three stars, and no red beads at all.', n: 12, tray: ['mouse.0', 'fox.0', st, 'star.21', R, M], rule: (a) => a.some((b) => col(b) === 0 && !read(b).K.own) ? 'Oops, no red beads please!' : count(a, (b) => read(b).K.g === 'animals') < 3 ? 'I need at least three animals.' : count(a, (b) => kind(b) === 'star') < 3 ? 'I need at least three stars.' : '' },
  { say: 'Mirror this cosy ribbon! Bow, pearl, banded tube, heart, and back again.', all: [bw, 'pearl.9', 'pill.26', 'heart.26', 'pill.26', 'pearl.9', bw], start: 4, tray: [bw, 'pearl.9', 'pill.26', 'heart.26'] },
  { say: 'One, three, five! Odd numbers of mint beads with a gold lantern between them.', all: [M, 'lantern.32', M, M, M, 'lantern.32', M, M, M, M, M], start: 6, tray: [M, 'lantern.32', V], end: 'One, three, five! Those are the odd numbers — and adding them up always makes a square number.' },
];

// Loom patterns: each letter is a colour ( . is nothing yet ). hide says which beads are missing.
// First 11 chars MUST remain 'roygtbpknwx' for full compatibility with existing saves.
export const HUES = 'roygtbpknwxacdefhijlmqsuvz1234567', shades = (s) => HUES.indexOf(s);
const flip = (a) => a.map((s) => s + [...s.slice(0, 5)].reverse().join('')), down = (a) => [...a, ...a.slice(0, -1).reverse()];

export const WEAVES = [
  // --- Original 6 loom orders (kept intact) ---
  { say: 'Stripes, please. Carry on until the end.', all: ['rrrrrrrrrrr', 'wwwwwwwwwww', 'bbbbbbbbbbb', 'wwwwwwwwwww', 'rrrrrrrrrrr', 'wwwwwwwwwww', 'bbbbbbbbbbb', 'wwwwwwwwwww'], hide: (x, y) => y > 3 },
  { say: 'It is half a heart. Can you mend it?', all: flip(['wwwwww', 'wwrrww', 'wrrrrw', 'wrrrrr', 'wrrrrr', 'wwrrrr', 'wwwrrr', 'wwwwrr', 'wwwwwr', 'wwwwww']), hide: (x) => x > 5 },
  { say: 'Like a chess board, but prettier.', all: Array.from({ length: 9 }, (_, y) => Array.from({ length: 11 }, (_, x) => ((x + y) % 2 ? 'k' : 'p')).join('')), hide: (x, y) => y > 1 && !(y < 5 && x < 3) },
  { say: 'Each row takes one step to the right.', all: Array.from({ length: 10 }, (_, y) => Array.from({ length: 11 }, (_, x) => 'ttyyo'[(x - y + 50) % 5]).join('')), hide: (x, y) => y > 3 },
  { say: 'My butterfly has only one wing. Quick!', all: flip(['wwwwwx', 'xppwwx', 'pppppx', 'ptyppx', 'pyyppx', 'ppppwx', 'wpppkx', 'wpkkkx', 'wwkkwx', 'wwwwwx']), hide: (x) => x > 5 },
  { say: 'This one folds both ways. I only have a quarter.', all: down(flip(['bbbbbt', 'bttbty', 'btybyo', 'bbbyoo', 'btyoor', 'tyoorr'])), hide: (x, y) => x > 5 || y > 5 },

  // --- 12 new loom orders (total = 18) ---
  { say: 'Vertical stripes of mint, lavender, and cream. Finish the bottom half!', all: Array.from({ length: 9 }, () => 'ivwivwivwiv'), hide: (x, y) => y > 3 },
  { say: 'A golden star on a navy sky — only the left half is woven!', all: flip(['ssssss', 'sssss7', 'sssss7', 'ss7777', 'sss777', 'sss777', 'ss77s7', 'ss7sss', 'ssssss']), hide: (x) => x > 5 },
  { say: 'Each row steps one place to the LEFT this time.', all: Array.from({ length: 9 }, (_, y) => Array.from({ length: 11 }, (_, x) => 'cm7m'[(x + y) % 4]).join('')), hide: (x, y) => y > 3 },
  { say: 'My little cat only has half a face! Can you mirror it?', all: flip(['qqqqqq', 'q5qqqq', 'q55qqq', 'q55555', 'q5x555', 'q5555k', 'qq5555', 'qqq555', 'qqqqqq']), hide: (x) => x > 5 },
  { say: 'Polka dots on a berry picnic cloth! Carry the dots down.', all: Array.from({ length: 9 }, (_, y) => Array.from({ length: 11 }, (_, x) => (y % 2 === 1 && x % 2 === 1 ? 'w' : '3')).join('')), hide: (x, y) => y > 3 },
  { say: 'Only half a pine tree is standing. Weave the other half!', all: flip(['qqqqqq', 'qqqqqj', 'qqqqjj', 'qqqjjj', 'qqqqjj', 'qqqjjj', 'qqjjjj', 'qjjjjj', 'qqqqqn', 'qqqqqn']), hide: (x) => x > 5 },
  { say: 'A big diamond! It folds left-to-right AND top-to-bottom.', all: down(flip(['ssssss', 'sssssm', 'ssssmm', 'sssmm7', 'ssmm77', 'smm77w'])), hide: (x, y) => x > 5 || y > 5 },
  { say: 'Little coral bricks with cream mortar. Finish the wall!', all: Array.from({ length: 8 }, (_, y) => y % 2 === 0 ? 'wwwwwwwwwww' : (y % 4 === 1 ? 'wccwccwccwc' : 'ccwccwccwcc')), hide: (x, y) => y > 3 },
  { say: 'Half a rocket ready for launch! Build the right side.', all: flip(['uuuuuu', 'uuuuua', 'uuuuaa', 'uuuwww', 'uuuwmw', 'uuuwww', 'uuwwww', 'uauwwa', 'uaa77a', 'uuuu7u']), hide: (x) => x > 5 },
  { say: 'A framed jewel! Mirror the top half down to the bottom.', all: down(flip(['zzzzzz', 'z77777', 'z7www7', 'z7wmmw', 'z7wm7m', 'z7w777'])), hide: (x, y) => y > 5 },
  { say: 'Zigzag waves! Carry the chevrons all the way down.', all: Array.from({ length: 10 }, (_, y) => Array.from({ length: 11 }, (_, x) => 'imsq'[(Math.abs(x - 5) + y) % 4]).join('')), hide: (x, y) => y > 4 },
  { say: 'A cosy lantern folds both ways. Weave the three missing quarters!', all: down(flip(['jjjjjj', 'jjjj4j', 'jjj444', 'jj4ee4', 'j4effe', 'j4efwe'])), hide: (x, y) => x > 5 || y > 5 },
];

export const READY = [
  // --- Original 6 ready patterns (kept intact) ---
  ['Zigzag', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => 'rroyygttbbpp'[(Math.abs(x - 5) + y) % 12]).join(''))],
  ['Hearts', Array.from({ length: 22 }, (_, y) => flip([['wwwwww', 'wwkkww', 'wkkkkw', 'wkkkkk', 'wwkkkk', 'wwwkkk', 'wwwwkk', 'wwwwwk', 'wwwwww', 'ppwwpp', 'wwppww'][y % 11]])[0])],
  ['Fox', [...Array(4).fill('ttttttttttt'), ...flip(['tottto', 'toottt', 'tooooo', 'tooooo', 'toxooo', 'twooxo', 'twwooo', 'twwwoo', 'ttwwwo', 'tttwww', 'ttttwx', 'tttttw'].map((s) => s.slice(0, 6))), ...Array(6).fill('ttttttttttt')]],
  ['Rainbow', Array.from({ length: 22 }, (_, y) => 'roygtbpkroygtbpkroygtb'[y].repeat(11))],
  ['Waves', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => { const q = y - Math.round(Math.sin(x * .57) * 1.6); return q % 7 === 0 || q % 7 === -0 ? 'w' : ((q % 7) + 7) % 7 < 3 ? 't' : 'b'; }).join(''))],
  ['Night', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => ((x * 7 + y * 5) % 17 === 0 ? 'y' : (x * 3 + y * 11) % 23 === 0 ? 'w' : y > 17 ? 'p' : 'x')).join(''))],

  // --- 12 new 22x11 ready patterns (total = 18) ---
  ['Tartan', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => (x === 5 || y % 8 === 4 ? '7' : x % 5 === 0 || y % 8 === 0 ? 's' : (x + y) % 2 === 0 ? 'a' : 'j')).join(''))],
  ['Bees', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => { const r = y % 11; return r === 3 && (x === 4 || x === 6) ? 'w' : (r === 5 || r === 6) && x >= 3 && x <= 7 ? (x % 2 ? 'x' : 'y') : r === 4 && x >= 4 && x <= 6 ? 'y' : 'q'; }).join(''))],
  ['Ocean', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => ((x * 5 + y * 7) % 19 === 0 ? 'w' : y < 5 ? 'q' : y < 10 ? 'm' : y < 16 ? 't' : y < 19 ? 's' : (x + y) % 3 === 0 ? 'c' : '4')).join(''))],
  ['Garden', Array.from({ length: 22 }, (_, y) => { const r = y % 11; return flip([['iiiiii', 'ii22ii', 'i2ff2i', 'ii22ii', 'iiiiji', 'ijjjji', 'iiiiji', 'jjjjjj', 'hjhjhj', 'jjjjjj', 'iiiiii'][r]])[0]; })],
  ['Starlight', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => ((x === 5 && y % 7 === 2) || (Math.abs(x - 5) === 1 && y % 7 === 2) || (x === 5 && (y % 7 === 1 || y % 7 === 3)) ? '7' : (x * 3 + y * 5) % 13 === 0 ? 'f' : y % 2 ? 'u' : 's')).join(''))],
  ['Melon', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => (x === 0 || x === 10 ? 'j' : x === 1 || x === 9 ? 'h' : x === 2 || x === 8 ? 'w' : (x + y) % 4 === 0 && (x === 4 || x === 6) ? 'x' : 'c')).join(''))],
  ['Argyle', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => { const d = Math.abs(x - 5) + Math.abs((y % 10) - 5); return d === 5 ? '7' : d < 3 ? 'z' : d < 5 ? '2' : 's'; }).join(''))],
  ['Sunset', Array.from({ length: 22 }, (_, y) => 'zzuuvv1122ccddooeeff77'[y].repeat(11))],
  ['Cat', [...Array(5).fill('iiiiiiiiiii'), ...flip(['i5iiii', 'i55iii', 'i55555', 'i5x555', 'i5555k', 'ii5555', 'iii555', 'ii5555', 'ii5555', 'ii5w55', 'ii5555', 'iiiiii']), ...Array(5).fill('iiiiiiiiiii')]],
  ['Gingham', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => { const a = Math.floor(x / 2) % 2, b = Math.floor(y / 2) % 2; return a && b ? 'a' : a || b ? '2' : 'w'; }).join(''))],
  ['Peaks', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => { const h = 5 + Math.abs(x - 5); return y < h ? 'q' : y < h + 3 ? 'w' : y < 14 ? '6' : y < 18 ? 'j' : 'm'; }).join(''))],
  ['Peppermint', Array.from({ length: 22 }, (_, y) => Array.from({ length: 11 }, (_, x) => 'wwaaw22iim'[(x + y) % 10]).join(''))],
];
