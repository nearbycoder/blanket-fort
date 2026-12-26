// The Cosy Bookshop — 24 Storybooks across 6 Topics, 30 Quirky Visiting Readers, 18 Cosy Decorations.

export const TOPICS = {
  mystery:   { name: 'Mystery',    color: '#3f5194' },
  adventure: { name: 'Adventure',  color: '#2c8a8a' },
  nature:    { name: 'Nature',     color: '#3d8c52' },
  space:     { name: 'Space',      color: '#6b4ba8' },
  magic:     { name: 'Magic',      color: '#b83b5e' },
  cosy:      { name: 'Cosy Tales', color: '#c97a2b' },
};

export const BOOKS = [
  { id: 'otter-lighthouse', title: 'The Lighthouse Otter', topic: 'mystery', blurb: 'A clever river otter solves the mystery of the blinking lighthouse lantern.' },
  { id: 'missing-teacup', title: 'Case of the Missing Teacup', topic: 'mystery', blurb: 'Detective Hedgehog follows tiny biscuit crumbs across the village green.' },
  { id: 'clocktower-clue', title: 'The Clocktower Key', topic: 'mystery', blurb: 'Two cousins decode secret chimes hidden inside an old town clock.' },
  { id: 'library-footprints', title: 'Velvet Pawprints at Midnight', topic: 'mystery', blurb: 'Who keeps rearranging the dictionary? A gentle bookshop whodunnit.' },

  { id: 'balloon-archipelago', title: 'Islands of the Wind Balloon', topic: 'adventure', blurb: 'Sailing a patchwork hot-air balloon over seven emerald sea stacks.' },
  { id: 'paper-boat-voyage', title: 'Captain Pip’s Paper Ship', topic: 'adventure', blurb: 'A brave paper boat voyages down a rain-swollen brook to the harbour.' },
  { id: 'mountain-train', title: 'The Cloud-Top Express', topic: 'adventure', blurb: 'A tiny brass steam train chugs all the way above the misty peaks.' },
  { id: 'compass-map', title: 'The Secret Cove Map', topic: 'adventure', blurb: 'Three friends follow a driftwood compass to a singing sea cave.' },

  { id: 'mushroom-meadow', title: 'Field Guide to Moss & Toadstools', topic: 'nature', blurb: 'Watercolour sketches of woodland fungi, ferns and sleepy snails.' },
  { id: 'migrating-swallows', title: 'Wings Over Willow Pond', topic: 'nature', blurb: 'Following a flock of swallows and busy pond frogs through four seasons.' },
  { id: 'acorn-oak', title: 'The Hundred-Year Oak', topic: 'nature', blurb: 'The true life story of one giant oak tree and all the squirrels inside it.' },
  { id: 'honeybee-garden', title: 'Buzz! Inside the Clover Hive', topic: 'nature', blurb: 'How fuzzy bumblebees dance to tell their friends where wildflowers bloom.' },

  { id: 'moon-picnic', title: 'Sandwiches on the Moon', topic: 'space', blurb: 'Two junior astronauts pack jam sandwiches for a bouncy low-gravity picnic.' },
  { id: 'comet-postman', title: 'The Comet Mail Carrier', topic: 'space', blurb: 'Delivering starry postcards between Saturn’s rings and Mars.' },
  { id: 'telescope-club', title: 'Constellations for Beginners', topic: 'space', blurb: 'Spot the Great Bear, glowing nebulae and shooting stars from your backyard.' },
  { id: 'sleepy-planet', title: 'Goodnight, Little Satellite', topic: 'space', blurb: 'A friendly silver probe waves hello to every swirling gas giant.' },

  { id: 'pocket-dragon', title: 'The Teapot Dragon', topic: 'magic', blurb: 'A thumb-sized dragon warms peppermint tea with tiny blue sparkles.' },
  { id: 'umbrella-flight', title: 'The Flying Rain Umbrella', topic: 'magic', blurb: 'Whenever drizzle starts, Aunt Clara’s yellow umbrella lifts right off the lane.' },
  { id: 'broomstick-bakery', title: 'Enchanted Cinnamon Buns', topic: 'magic', blurb: 'A cheerful apprentice learns spells that make sourdough rise like clouds.' },
  { id: 'whispering-boots', title: 'The Seven-League Rainboots', topic: 'magic', blurb: 'Yellow wellingtons that hop straight over puddles into fairy glades.' },

  { id: 'rainy-baking', title: 'Cinnamon Buns on a Rainy Day', topic: 'cosy', blurb: 'Warm ovens, woollen socks and a grandmother’s notebook of biscuit recipes.' },
  { id: 'knitted-scarf', title: 'The Mile-Long Scarf', topic: 'cosy', blurb: 'A whole village knits colourful stripes together before the first snow.' },
  { id: 'cat-nap-diary', title: 'Diary of a Bookshop Cat', topic: 'cosy', blurb: 'Sixteen favourite sunbeams and the gentle art of napping on encyclopaedias.' },
  { id: 'blanket-fort-tales', title: 'Lantern Stories Under the Quilt', topic: 'cosy', blurb: 'Short, warm bedtime tales told with a torch inside a living-room blanket fort.' },
];

export const BOOK_MAP = Object.fromEntries(BOOKS.map((b) => [b.id, b]));

// 30 quirky visiting readers!
export const READERS = [
  { id: 'r1', name: 'Barnaby', color: '#4b6cb7', ask: 'I fancy a mystery with a lighthouse and a clever otter!', answer: 'otter-lighthouse' },
  { id: 'r2', name: 'Mina', color: '#c97a2b', ask: 'Something cosy about baking cinnamon buns while it rains outside.', answer: 'rainy-baking' },
  { id: 'r3', name: 'Captain Gus', color: '#2c8a8a', ask: 'An adventure with a tiny paper boat sailing down a stream!', answer: 'paper-boat-voyage' },
  { id: 'r4', name: 'Astrid', color: '#6b4ba8', ask: 'A funny space story about having a picnic with sandwiches on the Moon!', answer: 'moon-picnic' },
  { id: 'r5', name: 'Pipkin', color: '#b83b5e', ask: 'Magic, please! Maybe a tiny dragon that lives in a teapot?', answer: 'pocket-dragon' },
  { id: 'r6', name: 'Olive', color: '#3d8c52', ask: 'A nature book with watercolour drawings of moss and toadstools!', answer: 'mushroom-meadow' },
  { id: 'r7', name: 'Inspector Fox', color: '#3f5194', ask: 'A cosy detective mystery starring a hedgehog and a missing teacup!', answer: 'missing-teacup' },
  { id: 'r8', name: 'Toby', color: '#2c8a8a', ask: 'I love trains—do you have an adventure about a steam train above the clouds?', answer: 'mountain-train' },
  { id: 'r9', name: 'Clara', color: '#b83b5e', ask: 'A magical story about a yellow umbrella that flies in the rain!', answer: 'umbrella-flight' },
  { id: 'r10', name: 'Gran Ada', color: '#c97a2b', ask: 'A warm tale about a whole village knitting a giant colourful scarf together.', answer: 'knitted-scarf' },
  { id: 'r11', name: 'Leo', color: '#6b4ba8', ask: 'Something about spotting constellations and shooting stars in the sky!', answer: 'telescope-club' },
  { id: 'r12', name: 'Fern', color: '#3d8c52', ask: 'I want to learn how fuzzy bumblebees dance in a clover meadow!', answer: 'honeybee-garden' },
  { id: 'r13', name: 'Horace', color: '#3f5194', ask: 'A mystery set inside a tall clocktower with secret chimes!', answer: 'clocktower-clue' },
  { id: 'r14', name: 'Winnie', color: '#c97a2b', ask: 'A cosy diary written by a cat who naps in sunbeams!', answer: 'cat-nap-diary' },
  { id: 'r15', name: 'Samir', color: '#2c8a8a', ask: 'An exciting balloon voyage floating over seven emerald islands!', answer: 'balloon-archipelago' },
  { id: 'r16', name: 'Nora', color: '#6b4ba8', ask: 'A postman who delivers postcards across comets and Saturn’s rings!', answer: 'comet-postman' },
  { id: 'r17', name: 'Bram', color: '#3d8c52', ask: 'The life story of a huge hundred-year-old oak tree and its squirrels!', answer: 'acorn-oak' },
  { id: 'r18', name: 'Greta', color: '#b83b5e', ask: 'A bakery story where magic spells make cinnamon sourdough rise!', answer: 'broomstick-bakery' },
  { id: 'r19', name: 'Pebble', color: '#3f5194', ask: 'A gentle mystery about velvet pawprints inside a midnight bookshop!', answer: 'library-footprints' },
  { id: 'r20', name: 'Juno', color: '#2c8a8a', ask: 'Friends following a driftwood compass to a secret singing sea cave!', answer: 'compass-map' },
  { id: 'r21', name: 'Milo', color: '#c97a2b', ask: 'Bedtime stories told by torchlight inside a blanket fort!', answer: 'blanket-fort-tales' },
  { id: 'r22', name: 'Iris', color: '#3d8c52', ask: 'Nature tales about migrating swallows and pond frogs across the seasons!', answer: 'migrating-swallows' },
  { id: 'r23', name: 'Zed', color: '#6b4ba8', ask: 'A gentle bedtime space story about a friendly little silver satellite!', answer: 'sleepy-planet' },
  { id: 'r24', name: 'Rosie', color: '#b83b5e', ask: 'Magical yellow rainboots that leap over puddles into fairy glades!', answer: 'whispering-boots' },
  { id: 'r25', name: 'Mayor Plum', color: '#3f5194', ask: 'Bring me that clever mystery with the blinking coastal lighthouse!', answer: 'otter-lighthouse' },
  { id: 'r26', name: 'Beatrice', color: '#c97a2b', ask: 'I need a cosy rainy-afternoon read about warm biscuit recipes.', answer: 'rainy-baking' },
  { id: 'r27', name: 'Felix', color: '#2c8a8a', ask: 'Do you have a patchwork hot-air balloon adventure for my trip?', answer: 'balloon-archipelago' },
  { id: 'r28', name: 'Saffron', color: '#6b4ba8', ask: 'I want to pack jam sandwiches and read about a Moon picnic!', answer: 'moon-picnic' },
  { id: 'r29', name: 'Arthur', color: '#3d8c52', ask: 'My grandkids love mushrooms and snails—which nature guide is best?', answer: 'mushroom-meadow' },
  { id: 'r30', name: 'Poppy', color: '#b83b5e', ask: 'A tiny sparkling dragon who heats up peppermint tea, please!', answer: 'pocket-dragon' },
];

// 18 cosy bookshop decorations!
export const DECORATIONS = [
  { id: 'lamp', name: 'Brass Reading Lamp', cost: 0, blurb: 'Casts a golden amber pool over the counter.' },
  { id: 'teatray', name: 'Chamomile Tea Tray', cost: 0, blurb: 'Steaming teapot and honey biscuits for visitors.' },
  { id: 'rug', name: 'Woven Reading Rug', cost: 0, blurb: 'Warm crimson rug right in front of the shelves.' },
  { id: 'ladder', name: 'Rolling Oak Ladder', cost: 3, blurb: 'Slides smoothly along the tall wooden bookshelves.' },
  { id: 'fairylights', name: 'Twinkle Fairy Lights', cost: 4, blurb: 'Warm golden droplets draped across the window.' },
  { id: 'globe', name: 'Antique Brass Globe', cost: 5, blurb: 'Spin it to plan your next armchair adventure.' },
  { id: 'armchair', name: 'Velvet Reading Chair', cost: 6, blurb: 'Deep emerald cushions made for rainy afternoons.' },
  { id: 'ivy', name: 'Trailing Potted Ivy', cost: 7, blurb: 'Soft green leaves cascading down the high shelf.' },
  { id: 'clock', name: 'Cuckoo Wall Clock', cost: 8, blurb: 'Ticks gently beside the mystery section.' },
  { id: 'catbasket', name: 'Plush Cat Basket', cost: 9, blurb: 'Extra-squishy knitted basket for Marmalade.' },
  { id: 'ship', name: 'Ship-in-a-Bottle', cost: 10, blurb: 'A tiny brigantine sailing on painted waves.' },
  { id: 'owlprint', name: 'Framed Owl Print', cost: 11, blurb: 'A scholarly barn owl wearing brass spectacles.' },
  { id: 'telescope', name: 'Window Telescope', cost: 12, blurb: 'Peeks out through the raindrops toward the steeple.' },
  { id: 'typewriter', name: 'Vintage Typewriter', cost: 13, blurb: 'Clacks out tiny bookshop recommendation cards.' },
  { id: 'maps', name: 'Rolled Vintage Maps', cost: 14, blurb: 'Scrolls of imaginary islands in a brass stand.' },
  { id: 'terrarium', name: 'Mossy Glass Jar', cost: 15, blurb: 'A miniature fern garden on the windowsill.' },
  { id: 'stainedglass', name: 'Stained-Glass Arch', cost: 16, blurb: 'Jewel-toned panes glowing softly above the door.' },
  { id: 'hearth', name: 'Cosy Fireplace Hearth', cost: 18, blurb: 'Crackling embers to dry muddy boots on rainy days.' },
];
