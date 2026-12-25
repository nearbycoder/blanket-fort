// Where the van goes, what is in the tubs, and who is hungry.
// weather: wind pushes sideways, g is how hard things fall, hot makes drips.
export const PLACES = [
  { id: 'sea', name: 'The seaside', gift: 'salt', sky: ['#4fc3f7', '#e3f8ff'], far: '#3fa9d8', hill: '#ffe2a0', road: '#e8c47c', props: ['palm', 'parasol', 'hut'], sea: 1, wind: 14, g: 1, hot: .5, folk: ['bear', 'cat', 'crab', 'rabbit', 'otter', 'mermaid'], air: 'Sunny, with a bit of breeze.' },
  { id: 'park', name: 'Pudding Park', gift: 'strawberry', sky: ['#7fd0ff', '#eefaff'], far: '#a5dc8a', hill: '#6fc25a', road: '#c9b79a', props: ['tree', 'swing', 'tree', 'bush'], wind: 0, g: 1, hot: 0, folk: ['dog', 'rabbit', 'mouse', 'duck', 'squirrel', 'hedgehog'], air: 'Just right for ice cream.' },
  { id: 'hill', name: 'Windy Hill', gift: 'honey', sky: ['#8fb8e8', '#f0f4ff'], far: '#9cc7a0', hill: '#7fb878', road: '#b9a58c', props: ['mill', 'sheep', 'bush', 'sheep'], wind: 90, g: 1, hot: 0, folk: ['sheep', 'dog', 'owl', 'mouse', 'goat', 'fox'], air: 'Very blowy. Sprinkles go sideways.' },
  { id: 'rain', name: 'Drizzle Village', gift: 'blueberry', sky: ['#6f86b8', '#c9d6ea'], far: '#7f94b0', hill: '#6fa078', road: '#8f8aa0', props: ['house', 'house', 'lamp', 'tree'], rain: 1, wind: 20, g: 1, hot: 0, folk: ['frog', 'duck', 'cat', 'snail', 'otter', 'badger'], air: 'Raining. They still want ice cream.' },
  { id: 'fair', name: 'The night fair', gift: 'popcorn', sky: ['#1d1650', '#7a3f9f'], far: '#3a2a78', hill: '#4a3a8a', road: '#5f4f9a', props: ['wheel', 'tent', 'lamp', 'tent'], night: 1, wind: 0, g: 1, hot: 0, folk: ['cat', 'owl', 'ghost', 'robot', 'monster', 'raccoon'], air: 'Dark and twinkly.' },
  { id: 'castle', name: 'Wobble Castle', gift: 'gold', sky: ['#9fd8ff', '#fff3e0'], far: '#b5c6e8', hill: '#86c46a', road: '#cbb79c', props: ['tower', 'flag', 'tree', 'flag'], wind: 10, g: 1, hot: 0, folk: ['knight', 'dragon', 'cat', 'mouse', 'wizard', 'unicorn'], air: 'Mild, with a chance of dragons.' },
  { id: 'snow', name: 'Shiver Mountain', gift: 'mint', sky: ['#a8c8f0', '#f4faff'], far: '#c9dcf4', hill: '#fff', road: '#d6e4f5', props: ['pine', 'snowman', 'pine', 'igloo'], snow: 1, wind: 24, g: 1, hot: 0, folk: ['penguin', 'bear', 'rabbit', 'polarbear', 'snowman', 'walrus'], air: 'Snowing. The ice cream feels at home.' },
  { id: 'desert', name: 'Dusty Desert', gift: 'mango', sky: ['#ffb45c', '#fff0c0'], far: '#f0b468', hill: '#f7cf86', road: '#dca75c', props: ['cactus', 'pyramid', 'cactus', 'palm'], wind: 6, g: 1, hot: 1, folk: ['lizard', 'mouse', 'cat', 'camel', 'cactusfolk', 'fox'], air: 'Boiling. Watch it drip!' },
  { id: 'jungle', name: 'Jumble Jungle', gift: 'banana', sky: ['#5fd0b0', '#e4ffe8'], far: '#3f9e6a', hill: '#3f8f4c', road: '#a88858', props: ['vine', 'palm', 'flower', 'vine'], rain: .3, wind: 0, g: 1, hot: .4, folk: ['monkey', 'frog', 'lizard', 'tiger', 'panda', 'koala'], air: 'Warm and steamy.' },
  { id: 'moon', name: 'The Moon', gift: 'stardust', sky: ['#0a0a2e', '#2a2a6e'], far: '#8f94b8', hill: '#c9cde0', road: '#a9aec8', props: ['crater', 'rocket', 'crater', 'flag'], night: 1, wind: 0, g: .16, hot: 0, folk: ['alien', 'robot', 'astronaut', 'ghost', 'cloudling'], air: 'Hardly any gravity. Everything floats down.' },
  { id: 'orchard', name: 'Apple Orchard', gift: 'apple', sky: ['#88d8ff', '#fff7dc'], far: '#92c97a', hill: '#7ec45a', road: '#c8a87c', props: ['appletree', 'barn', 'appletree', 'bush'], wind: 8, g: 1, hot: 0, folk: ['hedgehog', 'badger', 'squirrel', 'pig', 'fox', 'bee'], air: 'Crisp and smelling of pies.' },
  { id: 'harbour', name: 'Kipper Harbour', gift: 'kelp', sky: ['#68b8e8', '#e6f6ff'], far: '#4a8ec2', hill: '#b8c4cc', road: '#9ca8b8', props: ['lighthouse', 'boat', 'hut', 'buoy'], sea: 1, wind: 28, g: 1, hot: .2, folk: ['otter', 'walrus', 'penguin', 'crab', 'cat', 'pirate'], air: 'Salty air and seagulls eyeing cones.' },
  { id: 'farm', name: 'Bumble Farm', gift: 'cream', sky: ['#76ccff', '#f4ffdf'], far: '#9ad47c', hill: '#7cc654', road: '#c8b082', props: ['barn', 'mill', 'sheep', 'tree'], wind: 6, g: 1, hot: .1, folk: ['cow', 'pig', 'goat', 'chicken', 'sheep', 'dog'], air: 'Moos, clucks and fresh clover.' },
  { id: 'forest', name: 'Whisper Woods', gift: 'pinecone', sky: ['#78b4a8', '#dff4e8'], far: '#4e8a6c', hill: '#5c9c64', road: '#9a7e5c', props: ['pine', 'mushroom', 'tree', 'mushroom'], wind: 4, g: 1, hot: 0, folk: ['fox', 'owl', 'badger', 'hedgehog', 'gnome', 'squirrel'], air: 'Dappled shade and soft moss.' },
  { id: 'volcano', name: 'Simmer Volcano', gift: 'chilli', sky: ['#e8684a', '#ffd296'], far: '#a8484c', hill: '#7a444e', road: '#5c4654', props: ['volcano', 'lava', 'volcano', 'cactus'], wind: 10, g: 1, hot: 1.1, folk: ['dragon', 'lizard', 'dino', 'monster', 'robot', 'knight'], air: 'Toasty warm! Eat your scoop briskly.' },
  { id: 'cloud', name: 'Fluff Cloud City', gift: 'cloud', sky: ['#76b4ff', '#f0f8ff'], far: '#d4e8ff', hill: '#ffffff', road: '#e6f2ff', props: ['cloudarch', 'rainbow', 'cloudarch', 'balloonprop'], wind: 18, g: .42, hot: 0, folk: ['cloudling', 'unicorn', 'butterfly', 'bee', 'owl', 'astronaut'], air: 'Bouncy and floaty above the rain.' },
  { id: 'swamp', name: 'Squishy Marsh', gift: 'lime', sky: ['#70a698', '#d6f0d8'], far: '#4e8068', hill: '#5a8f5e', road: '#7a7a5c', props: ['lilypad', 'vine', 'mushroom', 'lilypad'], rain: .4, wind: 4, g: 1, hot: .2, folk: ['frog', 'turtle', 'snail', 'duck', 'hippo', 'otter'], air: 'Croaky, damp and very friendly.' },
  { id: 'canyon', name: 'Biscuit Canyon', gift: 'peach', sky: ['#ff9c64', '#ffebc0'], far: '#d87a4e', hill: '#e09458', road: '#c97e48', props: ['canyonrock', 'cactus', 'canyonrock', 'signpost'], wind: 22, g: 1, hot: .8, folk: ['camel', 'lizard', 'fox', 'cactusfolk', 'raccoon', 'goat'], air: 'Echoey! Shout for sprinkles twice.' },
  { id: 'garden', name: 'Giant\'s Garden', gift: 'rose', sky: ['#8ad8ff', '#fff0fa'], far: '#92d48a', hill: '#6cc464', road: '#d8c2a8', props: ['giantflower', 'mushroom', 'giantflower', 'bush'], wind: 5, g: 1, hot: .1, folk: ['bee', 'butterfly', 'snail', 'gnome', 'rabbit', 'mouse'], air: 'Everything here is ten times bigger.' },
  { id: 'lighthouse', name: 'Twinkle Point', gift: 'ginger', sky: ['#26326e', '#7484c4'], far: '#2c4680', hill: '#4c7474', road: '#68768c', props: ['lighthouse', 'lamp', 'boat', 'buoy'], sea: 1, night: 1, wind: 34, g: 1, hot: 0, folk: ['otter', 'owl', 'whale', 'mermaid', 'ghost', 'walrus'], air: 'Starlight on the waves.' },
  { id: 'savanna', name: 'Sunny Savanna', gift: 'fig', sky: ['#ffc25a', '#fff4cc'], far: '#d8a454', hill: '#e6c064', road: '#cfa052', props: ['acacia', 'bush', 'acacia', 'signpost'], wind: 12, g: 1, hot: .85, folk: ['lion', 'elephant', 'giraffe', 'zebra', 'hippo', 'monkey'], air: 'Golden grass and very tall queues.' },
  { id: 'polar', name: 'Brr Bay', gift: 'ice', sky: ['#72b4e8', '#e8f8ff'], far: '#9ad0f0', hill: '#eaf6ff', road: '#c8e4f8', props: ['iceberg', 'igloo', 'iceberg', 'pine'], sea: 1, snow: 1, wind: 32, g: 1, hot: 0, folk: ['polarbear', 'penguin', 'walrus', 'whale', 'snowman', 'otter'], air: 'Zero melting guaranteed.' },
  { id: 'dino', name: 'Fern Valley', gift: 'amber', sky: ['#74d4c8', '#f2ffd8'], far: '#58a878', hill: '#68b862', road: '#b49464', props: ['fern', 'volcano', 'dino_prop', 'fern'], wind: 6, g: 1, hot: .4, folk: ['dino', 'turtle', 'lizard', 'dragon', 'frog', 'elephant'], air: 'Big footprints on the lane.' },
  { id: 'pirate', name: 'Barnacle Cove', gift: 'coconut', sky: ['#48b8ee', '#fff0c8'], far: '#388fc4', hill: '#f5d48a', road: '#d8b46e', props: ['ship', 'palm', 'chest', 'parasol'], sea: 1, wind: 20, g: 1, hot: .6, folk: ['pirate', 'crab', 'octopus', 'shark', 'monkey', 'mermaid'], air: 'Ahoy! They pay in shiny doubloons.' },
  { id: 'meadow', name: 'Daisy Meadow', gift: 'clover', sky: ['#84d4ff', '#f4ffec'], far: '#9ee08c', hill: '#7cd062', road: '#d4c4a2', props: ['daisy', 'tree', 'daisy', 'swing'], wind: 10, g: 1, hot: 0, folk: ['bee', 'butterfly', 'sheep', 'rabbit', 'unicorn', 'cow'], air: 'Buzzy, sunny and covered in petals.' },
  { id: 'station', name: 'Chug-Chug Station', gift: 'cinnamon', sky: ['#94c8f0', '#fff4e0'], far: '#9ab4c8', hill: '#78b46c', road: '#a89c94', props: ['train', 'house', 'lamp', 'signpost'], wind: 8, g: 1, hot: 0, folk: ['bear', 'dog', 'cat', 'panda', 'koala', 'raccoon'], air: 'Toot toot! Platform two wants cones.' },
  { id: 'library', name: 'Hush Library', gift: 'tea', sky: ['#98a4d8', '#f6ecff'], far: '#8088b8', hill: '#749880', road: '#b0a2b8', props: ['bookshelf', 'lamp', 'tree', 'house'], wind: 0, g: 1, hot: 0, folk: ['owl', 'wizard', 'mouse', 'hedgehog', 'cat', 'badger'], air: 'Shhh! Even the sprinkles whisper.' },
  { id: 'reef', name: 'Coral Pier', gift: 'pearl', sky: ['#40c8e0', '#d8fff8'], far: '#30a4c8', hill: '#ffdfa8', road: '#e2be84', props: ['coral', 'parasol', 'coral', 'hut'], sea: 1, wind: 12, g: 1, hot: .45, folk: ['octopus', 'whale', 'shark', 'turtle', 'mermaid', 'crab'], air: 'Sparkly turquoise tide.' },
  { id: 'festival', name: 'Kite Festival', gift: 'confetti', sky: ['#68c4ff', '#fff0d8'], far: '#92d084', hill: '#74c45c', road: '#c8b694', props: ['kite', 'tent', 'balloonprop', 'kite'], wind: 64, g: 1, hot: .1, folk: ['panda', 'giraffe', 'zebra', 'tiger', 'cloudling', 'monster'], air: 'Colourful kites everywhere!' },
  { id: 'mars', name: 'Red Planet Picnic', gift: 'meteor', sky: ['#2e1438', '#9c4240'], far: '#b45848', hill: '#d67454', road: '#b85c42', props: ['redrock', 'rover', 'rocket', 'crater'], night: 1, wind: 16, g: .38, hot: 0, folk: ['alien', 'astronaut', 'robot', 'monster', 'unicorn', 'dino'], air: 'Bouncy red dust and two tiny moons.' },
];
// flavour: [name, colour, bits colour, bits kind]
export const FLAVOURS = {
  vanilla: ['Vanilla', '#fff3cf', '#c9a45a', 'dot'],
  choc: ['Chocolate', '#8a5534', '#5a331c', 'chip'],
  pink: ['Strawberry', '#ff9ebb', '#e8506f', 'dot'],
  mint: ['Mint choc', '#a5ebc8', '#5a331c', 'chip'],
  bubble: ['Bubblegum', '#9fd0ff', '#ff8fc4', 'ball'],
  lemon: ['Lemon', '#ffec7a', '#fff', 'dot'],
  blackberry: ['Blackberry', '#a07be0', '#5b3aa8', 'ball'],
  toffee: ['Toffee', '#e0a35a', '#a8642a', 'swirl'],
  pistachio: ['Pistachio', '#b8e08a', '#6a9842', 'chip'],
  mango: ['Mango', '#ffb648', '#e8741e', 'swirl'],
  salted: ['Salted caramel', '#e8b674', '#ffffff', 'dot'],
  raspberry: ['Raspberry ripple', '#ffe6f0', '#d82864', 'swirl'],
  cookie: ['Cookies & cream', '#f2ece2', '#4a362a', 'chip'],
  coconut: ['Coconut', '#fcfaf4', '#d8d0c4', 'chip'],
  matcha: ['Green tea', '#9ad07c', '#4a8042', 'dot'],
  cherry: ['Cherry', '#ff7a92', '#b81e3a', 'ball'],
  honey: ['Honeycomb', '#ffd45a', '#c9781a', 'chip'],
  peach: ['Peach', '#ffc498', '#ff8654', 'swirl'],
  blueberry: ['Blueberry', '#9eb0f8', '#4858b8', 'ball'],
  banana: ['Banana', '#fff08a', '#d8a832', 'dot'],
  rhubarb: ['Rhubarb', '#f490a4', '#9ad470', 'swirl'],
  cinnamon: ['Cinnamon bun', '#e8c49a', '#9c562c', 'swirl'],
  cotton: ['Candy floss', '#ffc6ee', '#8fd8ff', 'star'],
  stardust: ['Stardust', '#7868c8', '#ffe878', 'star'],
};
export const STUFF = { // what you find on the way, for the flavour lab
  salt: ['Sea salt', '#dff0f7', 'dot'], strawberry: ['Strawberries', '#ff7f9f', 'ball'], honey: ['Honeycomb', '#ffc23a', 'chip'], blueberry: ['Blueberries', '#7a8cf0', 'ball'], popcorn: ['Popcorn', '#ffe9b0', 'ball'], gold: ['Gold leaf', '#ffd84a', 'chip'], mint: ['Mint leaves', '#7fe0b0', 'chip'], mango: ['Mango', '#ffa53a', 'dot'], banana: ['Banana', '#ffe56a', 'dot'], stardust: ['Stardust', '#b9a4ff', 'star'], marsh: ['Marshmallow', '#ffd6ea', 'ball'], cocoa: ['Cocoa', '#8a5534', 'chip'], pea: ['Peas', '#8fd05a', 'ball'], beet: ['Beetroot', '#c9307a', 'dot'],
  apple: ['Apples', '#ff645a', 'ball'], kelp: ['Sea kelp', '#4ab888', 'chip'], cream: ['Clotted cream', '#fff6dc', 'dot'], pinecone: ['Pine nuts', '#c89862', 'chip'], chilli: ['Chilli flakes', '#e84830', 'chip'], cloud: ['Cloud fluff', '#d8eeff', 'ball'], lime: ['Zesty lime', '#a4e85a', 'dot'], peach: ['Peaches', '#ffb480', 'ball'], rose: ['Rose petals', '#ff8cb8', 'chip'], ginger: ['Gingerbread', '#c97e40', 'chip'], fig: ['Sweet figs', '#8e5a98', 'ball'], ice: ['Glacier ice', '#aee8ff', 'star'], amber: ['Tree sap', '#f0a430', 'ball'], coconut: ['Coconut', '#f8f4ea', 'chip'], clover: ['Clover honey', '#ffe066', 'dot'], cinnamon: ['Cinnamon', '#b46234', 'dot'], tea: ['Earl Grey', '#a890b8', 'dot'], pearl: ['Sugar pearls', '#e8e4ff', 'ball'], confetti: ['Confetti', '#ff7ac4', 'star'], meteor: ['Space rocks', '#d86858', 'chip'],
  cherry: ['Cherries', '#d82848', 'ball'], pistachio: ['Pistachios', '#9ed46e', 'chip'], lemon: ['Lemon zest', '#ffee54', 'dot'], biscuit: ['Biscuit crumbs', '#dca462', 'chip'], caramel: ['Fudge chunks', '#c47834', 'chip'], lavender: ['Lavender', '#b894f0', 'dot'], waffle: ['Waffle bits', '#e8ac5c', 'chip'], rainbow: ['Rainbow dust', '#ff9ae0', 'star'],
};
export const WORDS = {
  salt: ['Salty', 'Splash'], strawberry: ['Berry', 'Blush'], honey: ['Crunchy', 'Buzz'], blueberry: ['Bluebell', 'Bounce'], popcorn: ['Poppity', 'Bang'], gold: ['Royal', 'Treasure'], mint: ['Frosty', 'Whoosh'], mango: ['Sunny', 'Sunset'], banana: ['Slippy', 'Slide'], stardust: ['Cosmic', 'Twinkle'], marsh: ['Squishy', 'Cloud'], cocoa: ['Muddy', 'Puddle'], pea: ['Bumpy', 'Surprise'], beet: ['Purple', 'Thunder'],
  apple: ['Orchard', 'Crunch'], kelp: ['Salty', 'Mermaid'], cream: ['Velvet', 'Swirl'], pinecone: ['Woodland', 'Whisper'], chilli: ['Dragon', 'Sneeze'], cloud: ['Fluffy', 'Float'], lime: ['Zingy', 'Zest'], peach: ['Peachy', 'Keen'], rose: ['Petal', 'Dream'], ginger: ['Snappy', 'Spice'], fig: ['Golden', 'Jam'], ice: ['Chilly', 'Sparkle'], amber: ['Jurassic', 'Glow'], coconut: ['Island', 'Breeze'], clover: ['Lucky', 'Meadow'], cinnamon: ['Cosy', 'Toasty'], tea: ['Teatime', 'Tingle'], pearl: ['Shimmer', 'Shell'], confetti: ['Party', 'Pop'], meteor: ['Martian', 'Zoom'],
  cherry: ['Cheery', 'Pop'], pistachio: ['Nutty', 'Green'], lemon: ['Fizzy', 'Zing'], biscuit: ['Crumbly', 'Treat'], caramel: ['Gooey', 'Gold'], lavender: ['Dreamy', 'Hush'], waffle: ['Crisp', 'Wobble'], rainbow: ['Prism', 'Fizz'],
};
export const BASES = {
  cone: 'Cone', waffle: 'Waffle', tub: 'Tub', glass: 'Tall glass',
  choccone: 'Choc cone', pinkcone: 'Pink cone', pretzel: 'Pretzel cone', boat: 'Banana boat',
  cup: 'Polka cup', cookiecup: 'Cookie bowl', shell: 'Seashell', crown: 'Gold cup',
};
export const SAUCES = {
  choc: ['Chocolate', '#5a2f1a'], berry: ['Raspberry', '#d3204f'], toffee: ['Toffee', '#d98a2b'], sky: ['Blue', '#3a8df0'],
  strawberry: ['Strawberry', '#ff5a82'], lemon: ['Lemon curd', '#f2c822'], mint: ['Mint', '#36b880'], mango: ['Mango', '#ff9420'],
  grape: ['Grape', '#8648dc'], bubblegum: ['Bubblegum', '#ff72cc'], maple: ['Maple', '#b0561a'], galaxy: ['Galaxy', '#4c34a6'],
};
export const SHAKES = {
  rainbow: ['Rainbow', ['#ff5f7a', '#ffd23a', '#5fd0ff', '#8be07a', '#c79aff']],
  choc: ['Chocolate', ['#5a331c', '#7a4a2a']],
  nuts: ['Nuts', ['#d9a868', '#b98444']],
  stars: ['Gold stars', ['#ffd23a']],
  hearts: ['Hearts', ['#ff5c8a', '#ff9ec4', '#ffffff']],
  pearls: ['Pearls', ['#ffffff', '#ffe4f2', '#dff4ff']],
  marsh: ['Mallows', ['#ffffff', '#ffd6ea', '#fff3c4']],
  mintchips: ['Mint bits', ['#58d89c', '#3c8a64', '#4a2a18']],
  confetti: ['Confetti', ['#ff6a6a', '#ffd23a', '#64d86a', '#5fc4ff', '#c28aff']],
  berrybits: ['Berry bits', ['#d8245a', '#ff7a9c', '#7838b8']],
  snow: ['Sugar snow', ['#ffffff', '#e4f4ff']],
  citrus: ['Fizzy zings', ['#ffe848', '#ff9a32', '#9ee852']],
};
export const TOPS = {
  flake: 'Flake', cherry: 'Cherry', wafer: 'Wafer', brolly: 'Umbrella', worm: 'Jelly worm', sparkler: 'Sparkler',
  strawberry: 'Strawberry', marshmallow: 'Mallow', cookie: 'Cookie', pretzel: 'Pretzel', lollipop: 'Lollipop', bear: 'Gummy bear',
  crown: 'Tiny crown', flag: 'Little flag', star: 'Star biscuit', donut: 'Mini donut', banana: 'Banana', mintleaf: 'Mint leaf',
};
export const HELLO = [
  'Is it really the ice cream van?', 'I ran all the way from my bed!', 'I have been saving up a button.', 'My tummy heard you coming.',
  'I would like this one, please.', 'It is for me. All of it is for me.', 'I dreamed about this exact one.', 'My gran says you are the best.',
  'Please may I have...', 'I did my shoes up all by myself.', 'Quick, before my ice cream gets cold!', 'I only came out to post a letter.',
  'I heard the chime three streets away!', 'Do you accept shiny pebbles?', 'I brought my very best spoon.', 'My hat blew off on the way here.',
  'Is today a two-scoop sort of day?', 'I have been waiting since breakfast.', 'I told my goldfish I would be right back.', 'My knees went wobbly when I heard the bells.',
  'Can I have the wobbliest one?', 'I practised saying please all morning.', 'Look, I wore my ice cream trousers.', 'Just a small mountain, please.',
  'My socks do not match, I ran so fast.', 'Hello! I am very polite and very hungry.', 'Do you have anything that sparkles?', 'I promised my teddy he could have a lick.',
  'I skipped all the way down the hill!', 'This is the best bit of the whole week.', 'Can you stack it past my ears?', 'I left my homework for this.',
  'Even my umbrella wanted to come.', 'One cheerful cone, if you please!', 'I think I can smell sprinkles.', 'Make it tall enough to wave at clouds!',
];
export const PERFECT = [
  'It is perfect. I am going to tell everybody.', 'That is the one! That is the exact one!', 'Oh my whiskers. Look at it.', 'I shall walk home very, very carefully.', 'You did not forget anything at all.',
  'A masterpiece! Shall we frame it? No, eat it.', 'Every single sprinkle is in the right place!', 'Ten out of ten. Eleven out of ten!', 'My tummy is doing a little dance.', 'It is almost too pretty to lick. Almost.',
  'Spot on! Even better than my daydream.', 'You are a proper ice cream wizard.', 'Wait till my cousins hear about this!', 'Not a single wobble out of place!', 'Hooray! Best van in the whole wide universe.',
];
export const CLOSE = [
  'Not what I asked for. Much better!', 'A surprise! I love surprises.', 'Ooh, that is new. I will take two licks.', 'I had forgotten what I said anyway.', 'It is wonky and wonderful, like me.',
  'A mystery special! My favourite kind.', 'Well, that is a jolly twist!', 'Ooh, chef\'s choice! How grand.', 'I did not know I wanted that until right now.', 'A bit topsy-turvy and completely delicious.',
  'My taste buds are pleasantly baffled!', 'You read my other mind!', 'Extra adventurous. I approve!', 'That is going straight into my tummy.', 'Marvellously unexpected! Thank you!',
];
export const PAINTS = [
  ['Strawberry', '#ff8fb4', '#fff', 0], ['Mint', '#7fdcc0', '#fff', 0], ['Sunshine', '#ffd23a', '#ff8f4a', 6], ['Sky', '#6fbdf5', '#ffe27a', 6], ['Grape', '#a67cf0', '#ffd6ea', 10], ['Night', '#3a3a78', '#ffd66b', 14],
  ['Peach', '#ffa878', '#fff4dc', 8], ['Berry', '#d84878', '#ffc4d8', 10], ['Lemon', '#ffe85a', '#ffffff', 8], ['Ocean', '#3c9ad8', '#a8f0ff', 12], ['Forest', '#5cb86a', '#e4ffca', 10], ['Bubblegum', '#ff88d4', '#8fd8ff', 12],
  ['Toffee', '#d89048', '#fff0c8', 12], ['Coral', '#ff7a68', '#ffe4b8', 14], ['Lavender', '#b894f4', '#ffffff', 14], ['Royal', '#4858b8', '#ffd84a', 16], ['Cherry', '#e83e54', '#fff2f4', 16], ['Galaxy', '#2c2260', '#ff9ce8', 20],
];
export const ROOFS = [
  ['cone', 'Big cone', 0], ['duck', 'Bath duck', 6], ['star', 'Lucky star', 8], ['dino', 'Dinosaur', 12], ['disco', 'Disco ball', 14], ['rocket', 'Rocket', 18],
  ['cherry', 'Giant cherry', 6], ['crown', 'Gold crown', 10], ['cat', 'Lucky cat', 10], ['rainbow', 'Rainbow', 12], ['donut', 'Big donut', 12], ['sun', 'Happy sun', 14],
  ['bee', 'Bumblebee', 14], ['penguin', 'Penguin', 16], ['whale', 'Blue whale', 16], ['castle', 'Mini castle', 18], ['balloon', 'Hot balloon', 18], ['ufo', 'Tiny UFO', 20],
];
export const TUNES = [
  [0, 2, 4, 2, 5, 4], [4, 4, 2, 0, 2, 4], [0, 4, 5, 4, 2, 0], [5, 4, 2, 4, 0, 2],
  [0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0], [0, 2, 0, 4, 5, 4], [2, 4, 5, 2, 4, 0],
  [0, 3, 5, 3, 2, 0], [1, 3, 5, 4, 2, 1], [4, 2, 5, 3, 4, 0], [0, 5, 4, 2, 3, 5],
];
