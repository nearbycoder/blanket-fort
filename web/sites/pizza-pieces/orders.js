// Three weeks at the pizzeria. share: so many people, so many pizzas. box: that much of a pizza to take away. top: a topping on part of it.
// cuts says which cutters are clean. Leave it out for all of them.
export const CUTS = [2, 3, 4, 5, 6, 8, 10, 12];
const share = (people, pizzas = 1, cuts) => ({ kind: 'share', people, pizzas, cuts }), box = (parts, say, cuts) => ({ kind: 'box', parts, say, cuts, pizzas: 1 }), top = (tops, cuts) => ({ kind: 'top', tops, cuts, pizzas: 1 });
export const DAYS = [
  // Week 1 (original 7 days = 42 orders)
  { name: 'Monday', about: 'Quiet day. Fair shares.', gift: 'sweetcorn', orders: [share(2), box([[1, 2]]), share(4), box([[1, 4]]), top([['mushroom', 1, 2]]), share(3)] },
  { name: 'Tuesday', about: 'Thirds, and a very hungry five.', gift: 'pineapple', orders: [box([[3, 4]]), box([[1, 3]]), top([['olive', 3, 4]]), box([[2, 3]]), share(5), top([['tomato', 1, 3]])] },
  { name: 'Wednesday', about: 'Half the cutters are in the wash.', gift: 'onion', orders: [box([[1, 2]], null, [4, 6, 8]), box([[1, 4]], null, [8, 12]), box([[3, 4]], null, [5, 8]), share(3, 1, [6, 8]), box([[2, 3]], null, [4, 6]), top([['pepper', 1, 2]], [3, 8, 10])] },
  { name: 'Thursday', about: 'Everybody wants something on top.', gift: 'broccoli', orders: [top([['mushroom', 1, 2], ['olive', 1, 4]]), top([['tomato', 2, 3], ['basil', 1, 3]]), top([['pepper', 5, 8]]), top([['olive', 1, 2], ['tomato', 1, 3]]), top([['mushroom', 3, 4], ['basil', 1, 8]]), top([['pepper', 4, 5], ['olive', 1, 10]])] },
  { name: 'Friday', about: 'More pizzas! More people!', gift: 'star', orders: [share(4, 2), share(2, 3), share(3, 2), share(4, 3), share(5, 2), share(3, 4)] },
  { name: 'Saturday', about: 'Two bits of this, and one bit of that.', gift: 'chilli', orders: [box([[1, 2], [1, 4]]), box([[1, 3], [1, 6]]), box([[7, 8]], 'I would like a whole one, but take off one eighth. I am watching my tail.'), box([[1, 2], [1, 3]]), box([[1, 4], [1, 8]]), box([[1, 2], [1, 6]])] },
  { name: 'Sunday', about: 'The whole town is here. Deep breath.', gift: 'heart', orders: [box([[3, 10]]), share(6, 4), box([[1, 4], [1, 3]]), top([['basil', 7, 12], ['tomato', 1, 4]]), share(5, 3), box([[1, 2], [1, 5]])] },

  // Week 2 (7 new days = 42 new orders)
  { name: 'Week 2: Monday', about: 'Fresh greens from the garden.', gift: 'artichoke', orders: [
    box([[1, 5]], 'Just one fifth for my picnic basket, please.'),
    top([['spinach', 1, 2], ['mozzarella', 1, 2]]),
    share(6, 1),
    box([[2, 5]], 'Two fifths of a pizza, nice and warm!'),
    top([['garlic', 1, 4], ['basil', 3, 4]]),
    box([[3, 5]], 'Three fifths, please. I am quite peckish.'),
  ] },
  { name: 'Week 2: Tuesday', about: 'Sixths and eighths galore.', gift: 'jalapeno', orders: [
    box([[1, 6]], 'Just one sixth! I only had lunch five minutes ago.'),
    top([['courgette', 5, 6]]),
    box([[3, 8]], 'Three eighths for my lunchbox, please.'),
    share(4, 1, [8, 12]),
    top([['pea', 1, 2], ['carrot', 3, 8]]),
    box([[5, 6]], 'A whole pizza minus one sixth, please!'),
  ] },
  { name: 'Week 2: Wednesday', about: 'Dishwasher day again!', gift: 'radish', orders: [
    box([[1, 3]], 'One third, please. Never mind the missing cutter!', [6, 10, 12]),
    top([['aubergine', 2, 3]], [4, 6, 12]),
    box([[1, 5]], 'One fifth in a box, if you please.', [4, 8, 10]),
    share(2, 1, [6, 8, 10]),
    top([['pumpkin', 3, 4], ['rosemary', 1, 2]], [3, 8, 12]),
    box([[4, 5]], 'Nearly a whole one: four fifths, please.', [3, 6, 10]),
  ] },
  { name: 'Week 2: Thursday', about: 'Double-topping day.', gift: 'avocado', orders: [
    top([['mozzarella', 2, 3], ['spinach', 1, 6]]),
    top([['capers', 1, 4], ['tomato', 5, 8]]),
    top([['carrot', 2, 5], ['pea', 3, 10]]),
    top([['garlic', 1, 3], ['rosemary', 1, 4]]),
    top([['pumpkin', 3, 5], ['aubergine', 1, 2]]),
    top([['courgette', 5, 12], ['mozzarella', 1, 3]]),
  ] },
  { name: 'Week 2: Friday', about: 'Big tables, big appetites.', gift: 'truffle', orders: [
    share(6, 2),
    share(4, 4),
    share(5, 4),
    share(6, 3),
    share(2, 2, [4, 6, 8]),
    share(3, 3, [6, 12]),
  ] },
  { name: 'Week 2: Saturday', about: 'Clever combinations in the box.', gift: 'sundried', orders: [
    box([[1, 4], [1, 4]], 'One quarter for me and one quarter for my teddy.'),
    box([[1, 3], [1, 3]], 'One third now and one third for later, all in one box.'),
    box([[1, 5], [1, 5]], 'Two separate fifths, please!'),
    box([[1, 2], [3, 8]], 'Half a pizza plus three eighths, tucked in tight.'),
    box([[1, 3], [1, 4]], 'One third for my left paw and one quarter for my right.'),
    box([[1, 6], [1, 4]], 'One sixth and one quarter, please.'),
  ] },
  { name: 'Week 2: Sunday', about: 'Tenths and twelfths take the stage.', gift: 'asparagus', orders: [
    box([[7, 10]], 'Seven tenths of a pizza, crispy around the edge.'),
    top([['olive', 9, 10], ['garlic', 1, 5]]),
    box([[5, 12]], 'Five twelfths! Very specific, I know.'),
    top([['spinach', 11, 12], ['mozzarella', 1, 6]]),
    box([[3, 5], [1, 10]], 'Three fifths and an extra tenth, please.'),
    share(6, 5),
  ] },

  // Week 3 (7 new days = 42 new orders -> 126 total!)
  { name: 'Week 3: Monday', about: 'Equivalent fraction magic.', gift: 'moon', orders: [
    box([[1, 2]], 'Half a pizza, but cut nice and small!', [10, 12]),
    box([[3, 4]], 'Three quarters, using a big cutter!', [6, 12]),
    top([['sweetcorn', 2, 3], ['onion', 1, 2]], [4, 6, 12]),
    box([[2, 5]], 'Two fifths in ten-slice style, please.', [4, 8, 10]),
    share(4, 2, [6, 8, 12]),
    top([['pineapple', 3, 5], ['chilli', 1, 2]], [4, 6, 10]),
  ] },
  { name: 'Week 3: Tuesday', about: 'Odd requests from odd folk.', gift: 'flower', orders: [
    box([[3, 4]], 'A whole pizza, minus one quarter for the birds!'),
    box([[5, 6]], 'Leave off just one sixth, please. I am full of biscuits.'),
    box([[9, 10]], 'Everything except one tiny tenth!'),
    box([[11, 12]], 'Almost the whole pizza! Take off just one twelfth.'),
    box([[5, 8]], 'Half a pizza plus one cheeky eighth, please.'),
    box([[7, 12]], 'Half a pizza plus one extra twelfth!'),
  ] },
  { name: 'Week 3: Wednesday', about: 'Master topper challenge.', gift: 'rainbow', orders: [
    top([['broccoli', 1, 2], ['sweetcorn', 1, 3], ['tomato', 1, 6]]),
    top([['onion', 3, 4], ['pepper', 1, 3]]),
    top([['star', 5, 6], ['mushroom', 1, 4]]),
    top([['heart', 3, 8], ['basil', 1, 2]]),
    top([['pineapple', 7, 10], ['olive', 1, 5]]),
    top([['chilli', 1, 6], ['mozzarella', 2, 3], ['spinach', 1, 4]]),
  ] },
  { name: 'Week 3: Thursday', about: 'The big pizza party.', gift: 'pretzel', orders: [
    share(2, 4),
    share(4, 1, [4, 12]),
    share(3, 2, [6, 12]),
    share(5, 3, [5, 10]),
    share(6, 2, [6, 12]),
    share(4, 3, [8, 12]),
  ] },
  { name: 'Week 3: Friday', about: 'Mix and match boxes.', gift: 'acorn', orders: [
    box([[1, 2], [2, 5]], 'Half for me and two fifths for my dog.'),
    box([[2, 3], [1, 6]], 'Two thirds plus one sixth, all snug in the box.'),
    box([[1, 4], [5, 8]], 'One quarter and five eighths, please.'),
    box([[1, 3], [5, 12]], 'One third and five twelfths! Tricky, eh?'),
    box([[3, 4], [1, 6]], 'Three quarters plus one sixth. Nearly full!'),
    box([[2, 3], [1, 4]], 'Two thirds and one quarter in one box, please.'),
  ] },
  { name: 'Week 3: Saturday', about: 'Nearly every cutter is soapy!', gift: 'berry', orders: [
    box([[1, 2]], 'Half a pizza, please, even with only two cutters left.', [5, 12]),
    box([[1, 3]], 'One third, please. Choose carefully!', [8, 12]),
    top([['garlic', 1, 4], ['basil', 1, 3]], [8, 10, 12]),
    box([[1, 2], [1, 4]], 'Three quarters altogether, mind the soapy cutters.', [6, 8, 10]),
    share(3, 2, [5, 6, 8]),
    top([['truffle', 3, 5], ['rosemary', 1, 2]], [6, 8, 10]),
  ] },
  { name: 'Week 3: Sunday', about: 'The Grand Pizza Championship!', gift: 'crown', orders: [
    box([[1, 2], [1, 3], [1, 12]], 'Half, a third, and a twelfth for the whole band!'),
    top([['avocado', 1, 2], ['radish', 1, 4], ['sundried', 1, 6]]),
    share(6, 4, [3, 6, 12]),
    box([[1, 5], [1, 2], [1, 10]], 'One fifth, one half, and one tenth, please!'),
    top([['asparagus', 5, 12], ['artichoke', 1, 3], ['jalapeno', 1, 4]]),
    share(5, 4, [5, 10]),
  ] },
];
export const total = (parts) => { let [n, d] = [0, 1]; for (const [a, b] of parts) { n = n * b + a * d; d *= b; } return low(n, d); };
export const low = (n, d) => { const g = (a, b) => (b ? g(b, a % b) : a), k = g(n, d) || 1; return [n / k, d / k]; };
// The amount each plate, or the box, or a topping should come to.
export const aims = (o) => (o.kind === 'share' ? [low(o.pizzas, o.people)] : o.kind === 'box' ? [total(o.parts)] : o.tops.map(([, n, d]) => low(n, d)));
export const works = (o, cut) => aims(o).every(([n, d]) => n * cut % d === 0);
export const good = (o) => (o.cuts ?? CUTS).filter((c) => works(o, c));
const WORD = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'], 10: ['tenth', 'tenths'], 12: ['twelfth', 'twelfths'] }, NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export const count = (n) => NUM[n] ?? String(n);
export const words = (n, d) => (n % d === 0 ? (n / d === 1 ? 'a whole pizza' : n ? `${count(n / d)} whole pizzas` : 'nothing') : n > d ? `${count(Math.floor(n / d))} and ${words(n % d, d)}` : `${count(n)} ${WORD[d]?.[n === 1 ? 0 : 1] ?? `out of ${d}`}`);
// Saturday night never ends: an order made up on the spot. hard goes from 0 to 1.
export function surprise(hard, tops, R = Math.random) {
  const pick = (a) => a[Math.floor(R() * a.length)], kind = pick(['share', 'box', 'box', 'top']); for (let tries = 0; tries < 60; tries++) {
    let o; if (kind === 'share') o = share(pick(hard < .4 ? [2, 3, 4] : [3, 4, 5, 6]), hard < .4 ? 1 : pick([1, 2, 3, 4]));
    if (kind === 'box') { const d = pick(hard < .4 ? [2, 3, 4] : [3, 4, 5, 6, 8, 10]); o = box([[1 + Math.floor(R() * (d - 1)), d]]); if (hard > .6 && R() < .5) { const e = pick([2, 3, 4, 6, 8]); o = box([[1, e], [1, pick([2, 3, 4, 6].filter((q) => q !== e))]]); } }
    if (kind === 'top') { const d = pick(hard < .4 ? [2, 4] : [3, 4, 6, 8]), a = pick(tops), b = pick(tops.filter((q) => q !== a)); o = top(hard > .5 ? [[a, 1 + Math.floor(R() * (d - 1)), d], [b, 1, pick([2, 4])]] : [[a, 1 + Math.floor(R() * (d - 1)), d]]); }
    if (hard > .3 && R() < .5) { const g = good(o), bad = CUTS.filter((c) => !g.includes(c)); o.cuts = [pick(g.filter((c) => c > 4).length ? g.filter((c) => c > 4) : g), pick(bad)].filter(Boolean).sort((a, b) => a - b); }
    const [n, d] = aims(o)[0]; if (o.kind === 'box' && n > d) continue; if (good(o).length) return o;
  } return share(4);
}
