// 24 built-in cooperative family helper quests & shared kingdom celebrations!
export const REALMS = [
  { id: 'all', name: 'All Quests', icon: '🗺️' },
  { id: 'room', name: 'Room & Play', icon: '🧸' },
  { id: 'kitchen', name: 'Kitchen & Table', icon: '🍽️' },
  { id: 'care', name: 'Pets & Plants', icon: '🌿' },
  { id: 'kind', name: 'Kindness & Brain', icon: '💛' },
];

export const BUILTIN_QUESTS = [
  { id: 'tidy-toys', title: 'Tidy Toys', realm: 'room', icon: '🧸', lanterns: 1, tip: 'Return stray blocks, dolls, and games to their cozy homes.' },
  { id: 'make-bed', title: 'Make Your Bed', realm: 'room', icon: '🛏️', lanterns: 1, tip: 'Fluff the pillows and smooth the blanket flat!' },
  { id: 'put-shoes', title: 'Put Away Shoes', realm: 'room', icon: '👟', lanterns: 1, tip: 'Line up pairs neatly by the front door.' },
  { id: 'sort-socks', title: 'Sort Laundry Socks', realm: 'room', icon: '🧦', lanterns: 1, tip: 'Reunite lost sock twins into tidy bundles.' },
  { id: 'hang-coat', title: 'Hang Up Coat & Bag', realm: 'room', icon: '🧥', lanterns: 1, tip: 'Hook coats and backpacks where they belong.' },
  { id: 'shelf-books', title: 'Put Books on Shelf', realm: 'room', icon: '📚', lanterns: 1, tip: 'Stack storybooks upright so they are easy to spot.' },

  { id: 'set-table', title: 'Set the Table', realm: 'kitchen', icon: '🍽️', lanterns: 1, tip: 'Place napkins, plates, and forks for the whole crew.' },
  { id: 'help-cook', title: 'Help Cook a Meal', realm: 'kitchen', icon: '👩‍🍳', lanterns: 2, tip: 'Stir, wash, measure, or assemble a yummy family dish!' },
  { id: 'clear-dishes', title: 'Clear Dishes After Eating', realm: 'kitchen', icon: '🥣', lanterns: 1, tip: 'Carry bowls and cups safely to the sink.' },
  { id: 'wipe-table', title: 'Wipe the Table', realm: 'kitchen', icon: '🧽', lanterns: 1, tip: 'Swish away crumbs until the tabletop sparkles.' },
  { id: 'wash-veggies', title: 'Wash Fruit & Veggies', realm: 'kitchen', icon: '🍓', lanterns: 1, tip: 'Give berries, apples, or carrots a cool rinse.' },
  { id: 'refill-water', title: 'Refill Water Pitcher', realm: 'kitchen', icon: '💧', lanterns: 1, tip: 'Make sure everyone has cool water ready to sip.' },

  { id: 'feed-pet', title: 'Feed a Pet', realm: 'care', icon: '🐾', lanterns: 1, tip: 'Scoop kibble and refresh a furry or scaly friend’s water.' },
  { id: 'water-plants', title: 'Water the Plants', realm: 'care', icon: '🪴', lanterns: 1, tip: 'Check the soil and give thirsty leaves a gentle drink.' },
  { id: 'sweep-crumbs', title: 'Sweep Up Crumbs', realm: 'care', icon: '🧹', lanterns: 1, tip: 'Brush crumbs into the dustpan like a tidy wizard.' },
  { id: 'take-recycling', title: 'Sort Recycling & Trash', realm: 'care', icon: '♻️', lanterns: 1, tip: 'Drop paper, cans, and boxes in the right bins.' },
  { id: 'take-compost', title: 'Empty Peelings / Compost', realm: 'care', icon: '🥕', lanterns: 1, tip: 'Carry fruit peels out to feed the garden soil.' },
  { id: 'pack-bag', title: 'Pack Tomorrow’s Bag', realm: 'care', icon: '🎒', lanterns: 1, tip: 'Check homework, water bottle, and library books.' },

  { id: 'read-15', title: 'Read for 15 Minutes', realm: 'kind', icon: '📖', lanterns: 1, tip: 'Curl up solo or read a chapter aloud together!' },
  { id: 'brush-teeth', title: 'Brush Teeth Cheerfully', realm: 'kind', icon: '🪥', lanterns: 1, tip: 'Two full minutes of sparkly brushing—no grumbles!' },
  { id: 'help-sibling', title: 'Help a Family Member', realm: 'kind', icon: '🤝', lanterns: 2, tip: 'Lend a hand with a tricky task without being asked.' },
  { id: 'practice-music', title: 'Practice Music or Art', realm: 'kind', icon: '🎵', lanterns: 1, tip: 'Spend ten joyful minutes making music or sketching.' },
  { id: 'thank-note', title: 'Draw a Thank-You Note', realm: 'kind', icon: '💌', lanterns: 1, tip: 'Leave a sweet doodle note for someone you love.' },
  { id: 'big-hug', title: 'Share a Kindness Compliment', realm: 'kind', icon: '🌟', lanterns: 1, tip: 'Tell somebody in the house one specific thing they did great!' },
];

export const CELEBRATIONS = [
  { id: 'movie', name: 'Family Movie Night', icon: '🎬', desc: 'Popcorn bowls, dim lights, and cozy blankets!' },
  { id: 'fort', name: 'Blanket Fort Sleepover', icon: '⛺', desc: 'Build a giant living-room pillow castle!' },
  { id: 'pancake', name: 'Pancake Breakfast Feast', icon: '🥞', desc: 'Silly-shaped pancakes with berries & syrup!' },
  { id: 'picnic', name: 'Sunny Park Picnic', icon: '🧺', desc: 'Spread a checkered blanket and play outside!' },
  { id: 'sundae', name: 'Ice Cream Sundae Bar', icon: '🍨', desc: 'Build-your-own bowls with sprinkles and fruit!' },
  { id: 'games', name: 'Board Game Marathon', icon: '🎲', desc: 'Pick three favorite tabletop games in a row!' },
  { id: 'stars', name: 'Backyard Stargazing', icon: '🔭', desc: 'Hot cocoa and constellation spotting after dusk!' },
];

export const HERO_ICONS = ['🦊', '🦉', '🐻', '🐸', '🦄', '🐱', '🐼', '🐢'];
export const HERO_COLORS = ['#2e8b6a', '#d9534f', '#3b82c4', '#9b59b6', '#d98a22', '#c85086'];
