// The storyteller. Give it dice in any order and it makes a story that uses every one of them.
import { pick, shuffle } from '/shared/fort.js';
import { PICS } from './pictures.js';
export const TWISTS = [
  // Original 24
  'But everything had been upside down the whole time.', 'But the floor turned out to be made of toast.', 'But it was all happening inside a snow globe.', 'But somebody had swapped all the hats.', 'But nobody could stop hopping.', 'But the clouds came down to see what was going on.', 'But then the moon sneezed.', 'But every word they said came out backwards.', 'But a very polite hippo wanted to join in.', 'But it was really a surprise party.', 'But the map was a drawing of somebody\'s nose.', 'But time had stopped, except for one spoon.', 'But the smallest one turned out to be the bravest.', 'But it had only been a game, and it was the other side\'s turn.', 'But all the colours had gone on holiday.', 'But the bad guy was just lost, and wanted a biscuit.', 'But a trapdoor opened, and there was a disco underneath.', 'But everybody had forgotten their shoes.', 'But the wind had been listening to every word.', 'But a goose was in charge now.', 'But the treasure was a really good joke.', 'But somebody turned the page too early.', 'But it was still only Monday.', 'But the echo had started giving answers.',
  // +48 brand-new twists (72 total = 3×)
  'But all the doors only opened if you told a knock-knock joke.', 'But the shadows had walked off to get ice cream.', 'But every puddle led to a different country.', 'But the ceiling had turned into a starry sky.', 'But a tiny mouse was secretly steering the whole thing.', 'But all the buttons had started singing in harmony.', 'But the furniture refused to stay in the same room.', 'But nobody could remember who brought the custard.', 'But a squirrel had traded the clue for three acorns.', 'But gravity only worked on left shoes.', 'But the portrait on the wall winked and stepped out.', 'But it was snowing warm marshmallows.', 'But a very sleepy badger was blocking the exit.', 'But the secret password was simply "wobble".', 'But every time someone sneezed, a rainbow appeared.', 'But the teapot insisted on coming along too.', 'But the whole island was actually a giant sleeping turtle.', 'But their reflections kept doing a different dance.', 'But a passing cloud dropped a basket of crumpets.', 'But the clock struck thirteen and started giggling.', 'But the trees had swapped hats in the night.', 'But an owl delivered a very confusing postcard.', 'But the path behind them had turned into jelly.', 'But everybody\'s pockets were suddenly full of feathers.',
  'But the villain only wanted someone to play snap with.', 'But the staircase was actually an escalator going backwards.', 'But a brass band of frogs popped out of the bushes.', 'But the instructions had been written by a kitten.', 'But a seagull swooped down and borrowed the crown.', 'But the compass only pointed towards chocolate.', 'But every whisper echoed like a giant tuba.', 'But the key unlocked a cupboard full of bouncy balls.', 'But somebody had painted polka dots on the moon.', 'But the blanket fort was bigger on the inside than the outside.', 'But a politely coughing dragon asked for directions.', 'But the river had decided to flow uphill for a change.', 'But all the spoons had run away to join the circus.', 'But the wind blew everybody\'s hair into funny shapes.', 'But a friendly ghost offered them all warm mittens.', 'But the signpost kept spinning round whenever nobody looked.', 'But a hedgehog rolled past carrying the missing piece.', 'But the lantern began glowing in seven different colours.', 'But the giant footprint belonged to a very tiny bunny in big boots.', 'But the cake started floating towards the ceiling.', 'But nobody had noticed the penguin sitting on the roof.', 'But the whole adventure was being narrated by a talking kettle.', 'But a second sun popped up just to see what happened next.', 'But every door led straight back to the kitchen for tea.',
];

export const STARTS = [
  'Once upon a time, ', 'Nobody believed it, but ', 'It was the quietest night of the year, until ', 'The trouble started when ', 'Far away, past the last bus stop, ', 'Everybody knows you must never ', 'On the morning of the big race, ', 'Under the stairs there lived ',
  'Just before tea on a rainy Thursday, ', 'At the very end of the garden, ', 'Long ago, when clouds wore hats, ', 'It all began with a suspicious noise from ', 'High above the chimneypots, ', 'If you follow the yellow footprints, you will find ', 'Nobody expected to wake up and see ', 'Deep inside a cosy blanket fort, ',
  'Right in the middle of a gigantic yawn, ', 'On the day the clocks went backwards, ', 'Hidden behind three cushions was ', 'Three seconds after somebody said "uh-oh", ', 'Beyond the tallest hill in the world, ', 'You would never guess what popped out of ', 'Every Tuesday without fail, ', 'With a tiny squeak and a puff of glitter, ',
];

export const NEXTS = [
  'Suddenly, ', 'Luckily, ', 'Unluckily, ', 'Meanwhile, ', '"Quick!" said ', 'And do you know what? ', 'Very, very quietly, ', 'In the end, ',
  'Without warning, ', 'To everybody\'s amazement, ', 'Just around the corner, ', 'Believe it or not, ', '"Hold on!" shouted ', 'At that very second, ', 'All at once, ', 'Not a moment too soon, ',
  'With a giant splash, ', 'As luck would have it, ', 'Before anyone could blink, ', 'Up on tiptoes, ', '"Wait a minute!" whispered ', 'Next thing they knew, ', 'Out of nowhere, ', 'After a very big sneeze, ',
];

export const ASKS = [
  'What could they hear?', 'What was the weather up to?', 'What did it smell of?', 'Who was watching from behind the curtain?', 'What did they want more than anything?', 'What was in their pocket?', 'What went a bit wrong?', 'Who came to help?', 'What did they say when they saw it?', 'Where did they sleep that night?', 'What was the funniest bit?', 'How did they get home?',
  'What colour was the sky?', 'Who had forgotten their boots?', 'What silly noise came from the cupboard?', 'What did they pack for lunch?', 'How big was it, really?', 'Who tripped over first?', 'What secret message was written on the back?', 'Which way did the signpost point?', 'What happened when they pressed the shiny button?', 'Who started giggling at the worst moment?', 'What did they trade for it?', 'What was hiding under the rug?',
  'Who knew the secret shortcut?', 'What did the owl whisper to them?', 'What tasted surprisingly like strawberries?', 'Who nearly dropped the treasure?', 'What woke everybody up?', 'What clever plan did they hatch?', 'Who wore the biggest hat?', 'What happened when the music stopped?', 'What did they build to get across?', 'Who refused to leave without their teddy?', 'What made them all cheer?', 'What will happen tomorrow?',
];

// What the owl says while you tell it yourself: for the first die, for ones in the middle, and for the last.
export const LEADS = {
  first: {
    who: ['Once upon a time there was…', 'Long ago, just before breakfast, there lived…', 'This whole tale begins with…'],
    where: ['Far, far away there was…', 'Past the last bus stop you could find…', 'Nobody had ever visited…'],
    thing: ['It all started with…', 'Right on the doorstep lay…', 'The strangest thing in the pocket was…'],
    bang: ['It all started when…', 'Everything was peaceful, until…', 'On a perfectly ordinary Tuesday…'],
    mood: ['One morning somebody woke up feeling…', 'All across the fort, everybody felt…', 'For no reason at all, they were…'],
  },
  who: [
    'And who should come along but…', 'Then they met…', 'Out from behind a bush stepped…',
    'Round the corner bounced…', 'Waving from a puddle was…', 'Knocking politely at the door was…',
    'Carrying two sandwiches came…', 'Peeking through the curtain was…', 'Landing with a soft thump was…',
  ],
  where: [
    'So off they went, to…', 'And they ended up in…', 'Round the corner was…',
    'Following the shiny map, they reached…', 'One giant leap later, they landed at…', 'Beyond the hills stood…',
    'Through the secret gate lay…', 'Down the twisty lane they found…', 'Just before sunset they arrived at…',
  ],
  thing: [
    'And there on the ground was…', 'In their pocket they found…', 'What they needed was…',
    'Hidden under a cushion was…', 'Wrapped up in a ribbon lay…', 'Hanging from a branch was…',
    'Sitting right on the table was…', 'Out of the rucksack tumbled…', 'Gleaming in the corner was…',
  ],
  bang: [
    'But suddenly…', 'You will never guess what. …', 'And then, all at once…',
    'Before anybody could blink…', 'With a wobble and a whoosh…', 'Right at that second…',
    'Just as they tiptoed past…', 'Without a single warning…', 'Out of the clear blue sky…',
  ],
  mood: [
    'And that made everybody feel…', 'So they felt…',
    'Right down to their toes, they were…', 'All at once, everybody became…',
    'You could tell straight away they were…', 'And inside, they couldn\'t help feeling…',
  ],
  last: {
    who: ['And in the end, it was all because of…', 'And who saved the whole day? None other than…', 'And the hero of tea-time turned out to be…'],
    where: ['And they all went home to…', 'And they threw a giant party at…', 'And forever after they visited…'],
    thing: ['And they lived happily ever after with…', 'And on the mantlepiece they kept…', 'And the greatest treasure of all was…'],
    bang: ['And right at the very end…', 'And just before bedtime…', 'And as a grand finale…'],
    mood: ['And at the end, everybody felt…', 'And as they waved goodnight, they were…', 'And all the way home, they felt…'],
  },
};

const SAY = {
  open: {
    who: [
      'Once upon a time, on a Tuesday, there was {x}.',
      'Nobody ever believes this story, but it is true. It is about {x}.',
      'Long ago, just before breakfast, there lived {x}.',
      'This is the story of {x}, who had never been in a story before and was a bit nervous.',
      'There was once {x}, and nobody was better at finding trouble.',
      'On the rainiest Wednesday of the year, {x} decided it was time for an adventure.',
      'If you ask the owls in the fort, their favourite tale is all about {x}.',
      'Deep in a cosy corner, tying up their shoelaces, sat {x}.',
      'Everyone in the neighbourhood knew {x}, mostly because of the noise.',
      'Before the kettle had even boiled, {x} was already up to something.',
      'Legend says there was once {x}, who owned seventeen hats and zero plans.',
      'Right at the top of the tallest hill lived {x}.',
      'It was a bright, breezy morning when {x} stepped outside and sniffed adventure.',
      'Have I ever told you about {x}? Pull up a cushion.',
      'Far from the sensible parts of the map lived {x}.',
    ],
    where: [
      'Far away, past the last bus stop, there was {x}.',
      'If you turn left at the moon and keep walking, you come to {x}.',
      'Not many people have been to {x}. This is about somebody who has.',
      'Tucked behind a very thick hedge sat {x}, waiting for visitors.',
      'On every old map, right where the ink gets wiggly, you will find {x}.',
      'Once upon a time, the most interesting place for miles was {x}.',
      'High above the clouds — or possibly just round the corner — stood {x}.',
      'Whenever the wind blows east, you can hear giggling coming from {x}.',
      'Our tale begins in the middle of {x}, just before lunch.',
    ],
    thing: [
      'It all began with {x}.',
      'Of all the things to find on the doorstep, nobody expected {x}.',
      'Nobody knew who owned {x}. That was the start of the trouble.',
      'Sitting right in the middle of the carpet, looking terribly important, was {x}.',
      'A mysterious parcel arrived by owl post, and inside was {x}.',
      'Every great adventure starts somewhere. This one started with {x}.',
      'The first clue of the morning was {x}, left neatly by the teapot.',
      'Who could possibly have dropped {x} right here?',
      'It looked perfectly ordinary at first glance — just {x} — until it wiggled.',
    ],
    bang: [
      'It was a perfectly ordinary day, right up until {x}.',
      'It all began when {x}.',
      'Nobody had even finished their toast when {x}.',
      'Things were wonderfully quiet for three whole minutes, and then {x}.',
      'You know a day is going to be unusual when {x}.',
      'Right as the clock struck nine, {x}.',
    ],
    mood: [
      'One morning, for no reason at all, everybody in the village was {x}.',
      'From the moment the sun peeked over the roof, the whole fort felt {x}.',
      'It was the kind of breezy Tuesday when everyone wakes up {x}.',
      'Nobody could quite explain why, yet everyone on the street was {x}.',
    ],
  },
  meet: [
    'And that is where we meet {x}.',
    'Along came {x}, whistling.',
    'This was a job for {x}.',
    'Right on cue, out popped {x}, carrying a snack.',
    'Who better to sort it all out than {x}?',
    'Marching boldly into the story came {x}.',
    'Luckily, {x} happened to be passing by on tiptoes.',
    'Up trotted {x}, ready to investigate.',
    'With a cheerful wave, {x} stepped right into the middle of things.',
  ],
  who: [
    'Just then, out from behind a bush, stepped {x}.',
    '"Excuse me," said a voice. It was {x}.',
    'That is how {h} came to meet {x}. They were friends by lunchtime.',
    'Who should be sitting there, eating a sandwich, but {x}.',
    'Down from a low branch dropped {x}, grinning widely.',
    '{h} heard a polite cough and turned round to find {x}.',
    '"Room for one more?" asked {x}, hopping onto the path.',
    'Right behind a stack of cushions, {h} discovered {x}.',
    'Up rolled {x}, eager to lend a hand.',
    'Before {h} could knock, the door swung wide and there stood {x}.',
    '"I brought biscuits!" announced {x}, joining the adventure.',
    'Peeking out from under an umbrella was {x}.',
  ],
  where: [
    '{h} packed a sandwich and set off for {x}.',
    'After walking for three days and one minute, {h} came to {x}.',
    '"I know where we need to go," said {h}. "To {x}!"',
    'And so, by bus, by boat, and a little bit by accident, {h} got to {x}.',
    'The signpost only said THIS WAY, and it pointed to {x}.',
    'Following a trail of crumbs, {h} wandered straight into {x}.',
    'With a hop, a skip, and a slightly wonky cartwheel, {h} arrived at {x}.',
    'A friendly robin drew a map in the dirt leading directly to {x}.',
    'Just beyond the rainbow bridge, {h} spotted {x}.',
    'Down a twisty lane and past two puddles, {h} reached {x}.',
    '"That looks promising," said {h}, marching merrily towards {x}.',
    'Before tea-time, the road curled neatly into {x}.',
    'A gust of wind nudged {h} right up to the front gate of {x}.',
    'Out of the mist appeared {x}, looking even grander than the postcards.',
    '{h} followed a bouncing marble all the way to {x}.',
  ],
  thing: [
    'There, under a cushion, was {x}.',
    '{h} was looking the other way, and tripped over {x}.',
    '"Is this yours?" said a passing pigeon, and it held out {x}.',
    'In the corner, covered in dust, stood {x}. {h} said hello to it, to be polite.',
    'And what do you think was hidden there? It was {x}!',
    '"What we need," said {h}, "is {x}." And, luckily, there was one in the cupboard.',
    'Gleaming on the very top shelf sat {x}.',
    '{h} reached into a pocket for a hankie and pulled out {x} instead.',
    'Tied neatly with a yellow ribbon lay {x}.',
    'A polite squirrel traded {h} three pinecones for {x}.',
    'Balancing on a mossy stone was {x}, waiting to be found.',
    '"Aha!" cheered {h}, spotting {x} behind the curtains.',
    'Out of a creaky wooden drawer tumbled {x}.',
    'Floating gently past {h}\'s nose came {x}.',
    'Right beside a pile of pebbles sat {x}, looking rather pleased with itself.',
    'Wrapped inside an old newspaper, {h} uncovered {x}.',
    '"Every explorer needs one of these," said {h}, picking up {x}.',
    'Sitting proudly on a velvet stool was {x}.',
  ],
  bang: [
    'Just then, {x}.',
    '{h} took one step forward, and {x}.',
    'Everything was quiet. It was too quiet. Then {x}.',
    '"That is odd," said {h}, because {x}.',
    'Nobody touched anything. All the same, {x}.',
    'Before {h} could count to three, {x}.',
    'With a wobble and a whoosh, {x}.',
    'Right in the middle of a sneeze, {x}.',
    '{h} blinked twice, and sure enough, {x}.',
    'From out of nowhere — though possibly from behind the shed — {x}.',
    'The owl in the tree hooted once, and {x}.',
    'Just as {h} thought it was safe to sit down, {x}.',
    'Without so much as a polite knock, {x}.',
    'All the squirrels froze in mid-nibble when {x}.',
    '"Well, you do not see that every Tuesday," said {h}, as {x}.',
  ],
  mood: [
    'By now, {h} was {x}.',
    '"Well," said {h}, who was {x}, "I did not see that coming."',
    'Everybody who was there was {x}.',
    '{h} sat down on a rock, {x}.',
    'Right down to the tips of their toes, {h} felt {x}.',
    'Even the passing clouds could tell that {h} was {x}.',
    '{h} took a deep breath, still {x}, and carried right on.',
    'From ears to elbows, {h} was {x}.',
    '"Honestly!" chuckled {h}, feeling {x}.',
    'For a whole minute, {h} just stood there, {x}.',
    'With a wiggle and a grin, {h} realized they were {x}.',
    'Never in all of Tuesday had {h} felt quite so {x}.',
  ],
  end: [
    'So {h} went home, put the kettle on, and told nobody except you. The end.',
    'And if you listen very hard at bedtime, you can still hear {h} laughing about it. The end.',
    'There was cake for everybody, and {h} had the biggest slice. The end.',
    'And {h} said it was the best day so far, and that tomorrow looked good as well. The end.',
    'So {h} kicked off their boots, toasted a crumpet, and wrote it all down. The end.',
    'By sunset, {h} was tucked safely under a blanket, already planning the next adventure. The end.',
    'Everybody cheered three times, and {h} took a magnificent wobbly bow. The end.',
    'And that is why, whenever the wind whistles, {h} smiles a secret smile. The end.',
    'They celebrated with cocoa and extra marshmallows, and {h} declared the day a triumph. The end.',
    'Then {h} hung up their hat, waved to the moon, and drifted off to dream of more tales. The end.',
    'And the owls still tell the story of {h} whenever the stars come out. The end.',
    'So {h} marched merrily home, pockets jingling and heart full of wonder. The end.',
  ],
  endThing: [
    '{h} took {t} home and put it on the shelf, next to all the others. The end.',
    'As for {t}, it is still there today. You can go and look, if you wipe your feet. The end.',
    '{h} gave {t} to the moon, who had always wanted one, and walked home in time for tea. The end.',
    '{h} polished {t} until it sparkled, and kept it safe for the next rainy afternoon. The end.',
    'Every visitor who drops by for biscuits still asks to see {t}. The end.',
    '{h} tucked {t} inside the fort, right in the place of honour. The end.',
    'Nobody ever worked out where {t} came from, but {h} wouldn\'t swap it for the world. The end.',
    '{h} wrapped {t} in a cosy scarf so it would never catch a chill. The end.',
    'And to this very day, {t} sits proudly by {h}\'s teapot. The end.',
  ],
  endFriend: [
    '{h} and {f} shook hands, and then they did it again because it was fun. They have been best friends ever since. The end.',
    'And now {h} and {f} do this every Tuesday. The end.',
    '{h} and {f} shared the last jam tart and promised to go exploring again next week. The end.',
    'From that day on, wherever you spotted {h}, {f} was never more than three hops behind. The end.',
    '{h} and {f} built the grandest blanket fort in the land and invited everybody in. The end.',
    'Together, {h} and {f} walked home under the stars, giggling all the way. The end.',
  ],
};
const nameOf = (x) => /called (.+)$/.exec(x)?.[1] ?? 'Granny', the = (x) => x.replace(/^(an?|one|half a|somebody's) /, 'the '), cap = (s) => s.replace(/^(["“]?)([a-z])/, (_, q, c) => q + c.toUpperCase());
export function tell(line, twist) {
  const who = line.map((d) => PICS[d]).filter((p) => p[0] === 'who').map((p) => p[1]), things = line.filter((d) => PICS[d][0] === 'thing').map((d) => PICS[d][1]), h = who[0] ? nameOf(who[0]) : pick(['Button', 'Pudding', 'little Pip', 'Mo', 'Crumble', 'Clover', 'Biscuit', 'Noodle', 'Truffle']); let met = false; const decks = {};
  const say = (deck, list, x) => { decks[deck] = decks[deck]?.length ? decks[deck] : shuffle(list); return cap(decks[deck].pop().replaceAll('{x}', x).replaceAll('{h}', h).replaceAll('{t}', the(things.at(-1) ?? '')).replaceAll('{f}', who[1] ? nameOf(who[1]) : '')); };
  const out = []; line.forEach((d, i) => {
    const [k, x] = PICS[d]; let s;
    if (i === 0) { s = say('open' + k, SAY.open[k], x); if (k === 'who') met = true; } else if (k === 'who' && !met) { s = say('meet', SAY.meet, x); met = true; } else { if (!met && !who.length) { out.push({ die: null, text: `Somebody was needed, and somebody came. It was ${h === 'little Pip' ? h : `a small bunny called ${h}`}.` }); met = true; } if (!met) { s = { where: `The road went all the way to ${x}.`, thing: `And in the middle of it all there was ${x}.`, bang: `Then, with no warning, ${x}.`, mood: `Everybody there was ${x}.` }[k]; } else s = say(k, SAY[k], x); }
    out.push({ die: d, text: s }); if (twist && i === Math.max(1, Math.floor(line.length * .6)) - 1) out.push({ die: null, text: twist, twist: true });
  });
  out.push({ die: null, text: things.length && (who.length < 2 || Math.random() < .5) ? say('et', SAY.endThing, '') : who.length > 1 ? say('ef', SAY.endFriend, '') : say('e', SAY.end, '') }); return out;
}
