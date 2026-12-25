// Three full 5-room escape adventures, each a list of steps that happen once.
// A thing is used up only by the step that needs it, so there is no way to waste anything or get stuck.
import { TALE2, TALE3 } from './tales.js';
export const ROOMS = ['coats', 'tailor', 'kitchen', 'glass', 'clock'];
const TALE1_ITEMS = { worm: 'a glow-worm', brolly: 'an umbrella', key: 'a brass key', needle: 'a needle', thread: 'a ball of thread', threaded: 'a needle with thread in it', buttons: 'three gold buttons', pull: 'the handle of a zip', jug: 'an empty jug', water: 'a jug of water', tea: 'a tin of tea', cup: 'a teacup', brew: 'a nice cup of tea', ladder: 'a rope ladder', mirror: 'a mirror', seed: 'a moon seed', can: 'an empty watering can', rain: 'a full watering can', leafkey: 'a leaf-shaped key', winder: 'a winding key', cog: 'a brass cog' };
export const ITEMS = { ...TALE1_ITEMS, ...TALE2.items, ...TALE3.items };
// at: what you tap. need: what you must be holding. after: steps that must come first. code: a lock to crack. wait: what is said if you are not ready.
export const STEPS = [
  { id: 'pocket', room: 0, at: 'red', give: 'worm', snd: 'zip', say: 'Something is glowing in the pocket. It is a glow-worm, fast asleep.', hint: ['One of the coats has a glowing pocket.', 'Tap the red coat.'] },
  { id: 'lamp', room: 0, at: 'lantern', need: 'worm', snd: 'sparkle', say: 'The glow-worm climbs in, turns round twice and lights up. Now we can see.', wait: 'An empty lantern. There is a tiny bed inside it.', hint: ['That lantern has a very small bed in it. Who might like it?', 'Tap the glow-worm in your bag, then the lantern.'] },
  { id: 'brolly', room: 0, at: 'brolly', give: 'brolly', after: ['lamp'], snd: 'whoosh', say: 'An umbrella with a lovely long hooky handle.', hint: ['Something with a hook would be handy.', 'Tap the umbrella.'] },
  { id: 'hook', room: 0, at: 'hook', need: 'brolly', give: 'key', after: ['lamp'], snd: 'coin', say: 'Hook, wiggle, plink. The key lands in your hand.', wait: 'There is a key up there, much too high to reach.', hint: ['The key is too high for arms. Is it too high for an umbrella?', 'Tap the umbrella in your bag, then the key.'] },
  { id: 'door0', room: 0, at: 'door', need: 'key', after: ['lamp'], door: true, snd: 'unlock', say: 'Click. The back of the wardrobe swings open. There is a light on.', wait: 'A little door in the back of a wardrobe. Locked, of course.', hint: ['You have a key. I can see a keyhole.', 'Tap the key in your bag, then the little door.'] },

  { id: 'needle', room: 1, at: 'hedgehog', give: 'needle', snd: 'pop', say: 'The pincushion says you may borrow one. It is a real hedgehog, so it has plenty.', hint: ['The pincushion has a needle to spare.', 'Tap the hedgehog on the table.'] },
  { id: 'thread', room: 1, at: 'basket', give: 'thread', snd: 'squish', say: 'A ball of golden thread. It has been chased by something.', hint: ['There is something round in the basket.', 'Tap the basket on the floor.'] },
  { id: 'threading', room: 1, at: 'bag', mix: ['needle', 'thread'], give: 'threaded', snd: 'sparkle', say: 'You get the thread through the needle first time. Nobody ever does that.', hint: ['A needle and some thread belong together.', 'Tap the needle in your bag, then the thread in your bag.'] },
  { id: 'drawers', room: 1, at: 'drawers', code: 'spools', give: 'buttons', snd: 'unlock', say: 'The drawer slides out. Three gold buttons, polished.', hint: ['The drawers have four coloured locks. Something on the shelf has four colours too.', 'Copy the colours of the big cotton reels, left to right.'] },
  { id: 'pinned', room: 1, at: 'dummy', need: 'buttons', snd: 'piece-place', say: 'The buttons go just there. Now they need sewing, or they will fall in somebody\'s soup.', wait: 'A very smart waistcoat. It has no buttons at all.', hint: ['That waistcoat is missing something round.', 'Tap the buttons in your bag, then the waistcoat.'] },
  { id: 'sewn', room: 1, at: 'dummy', need: 'threaded', after: ['pinned'], snd: 'stitch', say: 'In, out, in, out, knot. The waistcoat is finished.', wait: 'The buttons are only resting there. They need sewing on.', hint: ['The buttons need sewing on.', 'Tap the needle and thread in your bag, then the waistcoat.'] },
  { id: 'mouse', room: 1, at: 'mouse', after: ['sewn'], give: 'pull', snd: 'squeak', say: '"My best waistcoat!" says the tailor. "I was using this as a paperweight. You have it."', wait: '"I cannot stop to talk," says the tailor. "The waistcoat has no buttons, and the drawer has a lock."', hint: ['The tailor would like to say thank you.', 'Tap the mouse.'] },
  { id: 'door1', room: 1, at: 'door', need: 'pull', door: true, snd: 'zip', say: 'Zzzzzip. The wall opens like a coat. Something smells of toast.', wait: 'A zip as tall as a door. Its handle has come off.', hint: ['That enormous zip needs its handle.', 'Tap the zip handle in your bag, then the giant zip.'] },

  { id: 'jug', room: 2, at: 'jug', give: 'jug', snd: 'pop', say: 'A jug. You hold it the right way up, whichever way that is.', hint: ['Tea needs water. Water needs something to go in.', 'Tap the jug on the wall.'] },
  { id: 'fill', room: 2, at: 'tap', need: 'jug', give: 'water', snd: 'water-flush', say: 'The water runs up into the sink, and some of it into your jug.', wait: 'The tap drips. Plip, plip, up it goes.', hint: ['The tap is dripping upwards. The jug could catch some.', 'Tap the jug in your bag, then the tap.'] },
  { id: 'larder', room: 2, at: 'larder', code: 'note', give: 'tea', snd: 'unlock', say: 'Clunk. The larder opens, and a tin of tea falls out, upwards.', hint: ['The number for the larder is written down. Everything is upside down in here, even that.', 'Turn your head and read the note on the wall. Those are the three numbers.'] },
  { id: 'kettle', room: 2, at: 'kettle', need: 'water', snd: 'bubbles', say: 'The kettle is full, and starts to sing.', wait: 'The kettle is empty and a bit sulky about it.', hint: ['The kettle is empty.', 'Tap the jug of water in your bag, then the kettle.'] },
  { id: 'leaves', room: 2, at: 'kettle', need: 'tea', after: ['kettle'], snd: 'bubbles', say: 'In goes the tea. It smells like a Sunday.', wait: 'Hot water on its own is not tea.', hint: ['Hot water is not tea yet.', 'Tap the tin of tea in your bag, then the kettle.'] },
  { id: 'cup', room: 2, at: 'cup', give: 'cup', snd: 'pop', say: 'A clean teacup. It has been stuck to the table like everything else.', hint: ['You will want something to drink out of.', 'Tap the teacup on the table.'] },
  { id: 'pour', room: 2, at: 'kettle', need: 'cup', after: ['leaves'], give: 'brew', snd: 'bubble', say: 'You pour upwards. It works perfectly.', wait: 'The tea is ready. It needs a cup.', hint: ['The tea is ready to pour.', 'Tap the teacup in your bag, then the kettle.'] },
  { id: 'bat', room: 2, at: 'bat', need: 'brew', give: 'ladder', snd: 'giggle', say: '"Tea!" says the cook. "Have my ladder. I have wings, I only keep it for guests."', wait: '"This is the only kitchen that is the right way up," says the cook. "I would love a cup of tea."', hint: ['The cook has been working all night and nobody has made them tea.', 'Tap the cup of tea in your bag, then the bat.'] },
  { id: 'door2', room: 2, at: 'door', need: 'ladder', door: true, snd: 'boing', say: 'The ladder hooks on, and up you climb, through the floor. It is night time out there.', wait: 'The way out is in the floor. The floor is up there.', hint: ['The hatch is too high up. Or too low down. Either way, you need a ladder.', 'Tap the ladder in your bag, then the hatch at the top.'] },

  { id: 'cloth', room: 3, at: 'cloth', give: 'mirror', snd: 'whoosh', say: 'Under the cloth is a mirror. You look very adventurous.', hint: ['Something is hiding under a cloth.', 'Tap the cloth.'] },
  { id: 'beam', room: 3, at: 'stand', need: 'mirror', snd: 'sparkle', say: 'The moonlight bounces off the mirror, right across the room.', wait: 'A stand with nothing on it. The moonlight falls straight through.', hint: ['Moonlight is landing on an empty stand. What could bounce it?', 'Tap the mirror in your bag, then the stand.'] },
  { id: 'flower', room: 3, at: 'flower', after: ['beam'], give: 'seed', snd: 'magic', say: 'The moonflower opens, one petal at a time. In the middle is one shiny seed.', wait: 'A moonflower, shut tight. It only opens for the Moon.', hint: ['The moonflower has woken up.', 'Tap the open flower.'] },
  { id: 'pot', room: 3, at: 'pot', need: 'seed', snd: 'dig', say: 'You tuck the seed in and pat it.', wait: 'A big pot of good dark earth, with nothing growing in it.', hint: ['You have a seed, and there is an empty pot.', 'Tap the seed in your bag, then the pot.'] },
  { id: 'can', room: 3, at: 'can', give: 'can', snd: 'pop', say: 'A watering can. It is empty, but willing.', hint: ['Seeds get thirsty.', 'Tap the watering can.'] },
  { id: 'dip', room: 3, at: 'pond', need: 'can', give: 'rain', snd: 'splash', say: 'Glug, glug, glug. Nobody in the pond minds.', wait: 'The pond is full of stars.', hint: ['The watering can is empty, and there is a pond.', 'Tap the watering can in your bag, then the pond.'] },
  { id: 'grow', room: 3, at: 'pot', need: 'rain', after: ['pot'], snd: 'level-up', say: 'Up it goes! A leaf, another leaf, and hanging from the top, a key.', wait: 'The seed is asleep in there. It would like a drink.', hint: ['The seed is thirsty.', 'Tap the full watering can in your bag, then the pot.'] },
  { id: 'pod', room: 3, at: 'pot', after: ['grow'], give: 'leafkey', snd: 'coin', say: 'A key shaped like a leaf. Or a leaf shaped like a key.', hint: ['The plant has grown something useful.', 'Tap the key on the plant.'] },
  { id: 'frog', room: 3, at: 'bells', tune: 'tune', give: 'winder', snd: 'frog', say: 'The frog claps, hops off the lily pad and hands you what it was sitting on. A winding key.', hint: ['The frog is humming a tune. The bell flowers know the notes.', 'Tap the frog to hear it. Then tap the flowers that lit up, in the same order.'] },
  { id: 'door3', room: 3, at: 'door', need: 'leafkey', door: true, snd: 'unlock', say: 'The gate swings open. Somewhere above, something is not ticking.', wait: 'A garden gate with a keyhole shaped like a leaf.', hint: ['The gate has a leaf-shaped keyhole.', 'Tap the leaf key in your bag, then the gate.'] },

  { id: 'chest', room: 4, at: 'chest', code: 'stars', give: 'cog', snd: 'unlock', say: 'The chest pops open. It is full of dust, and one brass cog.', hint: ['The chest has four pictures on its lock. They might be in the sky.', 'Look through the telescope. Copy what you see, left to right.'] },
  { id: 'cog', room: 4, at: 'works', need: 'cog', snd: 'gears', say: 'The cog fits. Everything touches everything else now.', wait: 'The big clock has stopped. There is a gap where a cog should be.', hint: ['There is a cog-shaped gap in the big clock.', 'Tap the cog in your bag, then the gap in the clock.'] },
  { id: 'wind', room: 4, at: 'works', need: 'winder', after: ['cog'], snd: 'clock-tick', say: 'Tick. Tock. Tick. The big clock shakes off its dust, and somebody in the little house wakes up.', wait: 'It needs winding. There is a square hole for a winding key.', hint: ['The clock wants winding. Was there a winding key with the frog?', 'Tap the winding key in your bag, then the big clock. If you have not got it, copy the frog\'s tune in the glasshouse.'] },
  { id: 'door4', room: 4, at: 'door', code: 'hour', after: ['wind'], door: true, snd: 'unlock', say: 'The little clock chimes, and the last door opens. You know that carpet.', wait: 'A door with a clock instead of a handle. Its hand is stuck, and so is the big clock.', hint: ['The last door wants to know what time it is. The cuckoo knows.', 'Tap the cuckoo and count the cuckoos. Then set the little clock on the door.'] },
];

const TALE1 = {
  id: 0,
  title: 'The Coat Wardrobe',
  blurb: 'Behind the winter coats: a tiny mouse tailor, an upside-down kitchen, a night glasshouse, and a quiet clock tower.',
  badge: '#8a4a30',
  rooms: ROOMS,
  place: ['The coats', 'The tailor\'s room', 'The upside-down kitchen', 'The glasshouse at night', 'The clock tower'],
  arrive: ['It is very dark, and it smells of coats. Hello, I am Mothilda. I live in here. Something is glowing over there.', 'Somebody very small has been sewing.', 'Oh dear. Everything has fallen up.', 'Hush. The flowers are practising.', 'Nothing is ticking. Clocks are not supposed to be this quiet.'],
  rest: { red: 'A red coat with an empty pocket. Sorry, little pocket.', lantern: 'The glow-worm waves. It is reading.', hook: 'Just a hook now.', hedgehog: 'The hedgehog is fine, thank you. It has lots left.', basket: 'More wool. I nibbled a bit. Only a bit.', drawers: 'The drawer is empty, apart from a very small moth, who is my cousin.', dummy: 'The smartest waistcoat I have ever wanted to eat.', mouse: '"Lovely work," says the tailor. "Do you do trousers?"', tap: 'Plip. Plip. Up it goes.', larder: 'An apple and a cabbage, both on the ceiling.', kettle: 'The kettle hums a little tune.', bat: '"Perfect," says the cook, and drinks it upside down.', stand: 'The mirror is holding the moonlight very carefully.', flower: 'It smells of pears and midnight.', pot: 'What a tall plant. It was a seed a minute ago.', pond: 'The pond is full of stars. You put one back.', chest: 'Empty, and proud of it.', works: 'Tick, says the clock. Tock, it adds.' },
  mothAt: [[58, 20], [37, 41], [62, 82], [46, 26], [64, 90]],
  lockText: {
    spools: ['Four coloured locks', 'Tap a circle to change its colour.'],
    note: ['Three numbers', 'Tap a number to change it.'],
    stars: ['Four pictures', 'Tap a picture to change it.'],
    hour: ['What time is it?', 'Tap the clock to move its hand.'],
  },
  codeKinds: { spools: 'colour', note: 'number', stars: 'shape', hour: 'hour' },
  tuneCode: 'tune',
  skyCode: 'stars',
  hourCode: 'hour',
  windStep: 'wind',
  frogStep: 'frog',
  lampStep: 'lamp',
  noteMsg: 'It is a number, written upside down. Or perhaps you are.',
  frogDone: '"Ribbit," says the frog, which means thank you.',
  frogHint: 'The frog hums four notes. Watch which flowers light up.',
  cuckooSleep: 'Fast asleep. It only wakes up when the big clock is going.',
  cuckooAsk: 'Count the cuckoos.',
  cuckooWord: 'Cuckoo. ',
  skyTitle: 'Through the telescope',
  skyDesc: 'Four things in the sky, all in a row.',
  endSay: '"There you are," says Hanger. "I looked everywhere. You were gone for four whole minutes."',
  items: TALE1_ITEMS,
  steps: STEPS,
  socks: [[0, 232, 512, 60, .9], [0, 684, 84, 170, .8], [0, 978, 300, 0, .8], [1, 118, 536, 80, .9], [1, 640, 92, 10, .75], [1, 962, 508, -20, .9], [2, 40, 474, 200, .8], [2, 566, 70, 180, .85], [2, 716, 452, 180, .8], [3, 40, 250, 20, .8], [3, 556, 530, 80, .85], [3, 760, 128, 160, .75], [4, 250, 76, 5, .75], [4, 360, 528, 70, .85], [4, 818, 176, 20, .8]],
  makeCodes(mix) {
    return { spools: mix(4, [0, 1, 2, 3, 4], true), note: mix(3, [2, 3, 4, 5, 7], true), tune: mix(4, [0, 1, 2, 3]), stars: mix(4, [0, 1, 2, 3, 4], true), hour: mix(1, [3, 4, 5, 6, 7, 8]) };
  },
};

export const TALES = [TALE1, TALE2, TALE3];
export const COLOURS = ['#e2453f', '#ffc22e', '#3fae5a', '#3d8be0', '#b061d6'], SHAPES = ['moon', 'star', 'planet', 'comet', 'sun'];
export const HOLDS = { spools: [4, 5], note: [3, 10], stars: [4, 5], hour: [1, 12], paints: [4, 5], books: [3, 10], constel: [4, 5], belfry: [1, 12], wings: [4, 5], pipes: [3, 10], botany: [4, 5], sundial: [1, 12] };
export function fresh(R = Math.random, tale = 0) {
  const mix = (n, from, up) => { const o = []; while (o.length < n) { const v = from[Math.floor(R() * from.length)]; if (o[o.length - 1] !== v && !(up && o.includes(v))) o.push(v); } return o; };
  return { tale, room: 0, done: [], bag: [], codes: TALES[tale].makeCodes(mix) };
}
const stepsOf = (s) => TALES[s.tale ?? 0].steps;
const ready = (s, r) => !s.done.includes(r.id) && (r.after ?? []).every((a) => s.done.includes(a)), take = (s, i) => { s.bag.splice(s.bag.indexOf(i), 1); };
export const reach = (s) => { let n = 0; while (n < 4 && s.done.includes(`door${n}`)) n++; return n; }, over = (s) => s.done.includes('door4');
function fire(s, r) { if (r.need) take(s, r.need); r.mix?.forEach((i) => take(s, i)); if (r.give) s.bag.push(r.give); s.done.push(r.id); return { step: r, say: r.say }; }
/** Tap a thing, perhaps holding something. Says what happened: a step done, a lock to crack, or just some words. */
export function tap(s, at, held) {
  const S = stepsOf(s), here = S.filter((r) => r.room === s.room && r.at === at && !r.mix && ready(s, r)), r = here.find((q) => q.need && q.need === held && s.bag.includes(held)) ?? here.find((q) => !q.need && !q.tune); if (held && !(r && r.need === held)) { if (r && !r.need && !r.code) return fire(s, r); return { no: true, say: here[0]?.wait }; }
  if (r?.code) return { code: r.code, step: r }; if (r) return fire(s, r); const w = here[0] ?? S.find((q) => q.room === s.room && q.at === at && !s.done.includes(q.id)); return { say: w?.wait };
}
export function mix(s, a, b) { const r = stepsOf(s).find((q) => q.mix && q.mix.includes(a) && q.mix.includes(b) && a !== b && ready(s, q) && s.bag.includes(a) && s.bag.includes(b)); return r ? fire(s, r) : { no: true }; }
export function crack(s, name, tried) { const r = stepsOf(s).find((q) => (q.code === name || q.tune === name) && ready(s, q)); return r && r.room === s.room && tried.join() === s.codes[name].join() ? fire(s, r) : null; }
/** The next useful thing to do, starting with the room you are standing in. */
export function next(s) { const can = stepsOf(s).filter((r) => r.room <= reach(s) && ready(s, r) && (!r.need || s.bag.includes(r.need)) && (!r.mix || r.mix.every((i) => s.bag.includes(i)))); return can.find((r) => r.room === s.room && !r.door) ?? can.find((r) => r.room === s.room) ?? can[0]; }
