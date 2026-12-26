// 32 fun picnic foods & drinks with allergy-friendly labels, 5 blankets, 4 backdrops, 12 outdoor games!
export const BLANKETS = [
  { id: 'strawberry', name: 'Strawberry Gingham', c1: '#fff8f2', c2: '#e6534b', trim: '#b8322b' },
  { id: 'sky', name: 'Sky Blue Check', c1: '#f5fbff', c2: '#4ea8de', trim: '#256c9c' },
  { id: 'sunburst', name: 'Sunburst Plaid', c1: '#fffdf0', c2: '#f3ae22', trim: '#c77f0c' },
  { id: 'meadow', name: 'Mint Meadow', c1: '#f4fff9', c2: '#3bb284', trim: '#1f7a56' },
  { id: 'berry', name: 'Berry Lavender', c1: '#fcf7ff', c2: '#9a6cf0', trim: '#653ab8' },
];

export const BACKDROPS = [
  { id: 'meadow', name: 'Sunny Meadow', icon: '🌼', sky1: '#86d2ff', sky2: '#dff5ff', ground1: '#72c462', ground2: '#4e9e44' },
  { id: 'beach', name: 'Breezy Beach', icon: '🏖️', sky1: '#6ac4f8', sky2: '#d5f2ff', ground1: '#f6d692', ground2: '#e2ba6d' },
  { id: 'park', name: 'Shady Oak Park', icon: '🌳', sky1: '#95d6f5', sky2: '#eaf7e4', ground1: '#62b35b', ground2: '#3f8a42' },
  { id: 'livingroom', name: 'Living-Room Fort', icon: '🛋️', sky1: '#f9e6c7', sky2: '#f3d6ad', ground1: '#c78a6a', ground2: '#a66d50' },
];

// Tags: nf = Nut-Free, df = Dairy-Free, gf = Gluten-Free, v = Vegetarian/Vegan-friendly
export const FOODS = [
  // Sandwiches & Mains (8)
  { id: 'cucumber-sand', name: 'Cucumber Sandwiches', emoji: '🥪', cat: 'mains', nf: true, df: true, gf: false, v: true },
  { id: 'cheese-toastie', name: 'Cheddar Triangles', emoji: '🧀', cat: 'mains', nf: true, df: false, gf: false, v: true },
  { id: 'sunbutter-wrap', name: 'Sunbutter & Jam Wrap', emoji: '🌯', cat: 'mains', nf: true, df: true, gf: false, v: true },
  { id: 'pasta-salad', name: 'Bowtie Pasta Salad', emoji: '🍝', cat: 'mains', nf: true, df: true, gf: false, v: true },
  { id: 'rice-balls', name: 'Smile Rice Balls', emoji: '🍙', cat: 'mains', nf: true, df: true, gf: true, v: true },
  { id: 'mini-pizza', name: 'Mini Margherita Bites', emoji: '🍕', cat: 'mains', nf: true, df: false, gf: false, v: true },
  { id: 'hummus-dip', name: 'Hummus & Dippers', emoji: '🥙', cat: 'mains', nf: true, df: true, gf: true, v: true },
  { id: 'veggie-skewers', name: 'Rainbow Snack Skewers', emoji: '🍢', cat: 'mains', nf: true, df: true, gf: true, v: true },

  // Fruits & Veggies (8)
  { id: 'strawberries', name: 'Fresh Strawberries', emoji: '🍓', cat: 'produce', nf: true, df: true, gf: true, v: true },
  { id: 'watermelon', name: 'Watermelon Wedges', emoji: '🍉', cat: 'produce', nf: true, df: true, gf: true, v: true },
  { id: 'apple-slices', name: 'Crisp Apple Slices', emoji: '🍎', cat: 'produce', nf: true, df: true, gf: true, v: true },
  { id: 'grapes', name: 'Sweet Bunch of Grapes', emoji: '🍇', cat: 'produce', nf: true, df: true, gf: true, v: true },
  { id: 'carrot-sticks', name: 'Crunchy Carrot Sticks', emoji: '🥕', cat: 'produce', nf: true, df: true, gf: true, v: true },
  { id: 'cherry-tomatoes', name: 'Cherry Tomatoes', emoji: '🍅', cat: 'produce', nf: true, df: true, gf: true, v: true },
  { id: 'orange-smiles', name: 'Orange Smiles', emoji: '🍊', cat: 'produce', nf: true, df: true, gf: true, v: true },
  { id: 'blueberries', name: 'Pop-in Blueberries', emoji: '🫐', cat: 'produce', nf: true, df: true, gf: true, v: true },

  // Crunchy & Sweet Treats (8)
  { id: 'popcorn', name: 'Kettle Popcorn Bowl', emoji: '🍿', cat: 'treats', nf: true, df: true, gf: true, v: true },
  { id: 'pretzels', name: 'Twisty Pretzels', emoji: '🥨', cat: 'treats', nf: true, df: true, gf: false, v: true },
  { id: 'oat-cookies', name: 'Oat & Raisin Cookies', emoji: '🍪', cat: 'treats', nf: true, df: true, gf: false, v: true },
  { id: 'berry-muffin', name: 'Blueberry Muffins', emoji: '🧁', cat: 'treats', nf: true, df: false, gf: false, v: true },
  { id: 'banana-bread', name: 'Walnut Banana Bread', emoji: '🍞', cat: 'treats', nf: false, df: true, gf: false, v: true },
  { id: 'trail-mix', name: 'Crunchy Trail Mix', emoji: '🥜', cat: 'treats', nf: false, df: true, gf: true, v: true },
  { id: 'fruit-pops', name: 'Chilly Berry Pops', emoji: '🍧', cat: 'treats', nf: true, df: true, gf: true, v: true },
  { id: 'crackers', name: 'Star Rice Crackers', emoji: '🍘', cat: 'treats', nf: true, df: true, gf: true, v: true },

  // Drinks (8)
  { id: 'lemonade', name: 'Sunny Lemonade', emoji: '🍋', cat: 'drinks', nf: true, df: true, gf: true, v: true },
  { id: 'water-jug', name: 'Cold Mint Water', emoji: '💧', cat: 'drinks', nf: true, df: true, gf: true, v: true },
  { id: 'apple-cider', name: 'Sparkling Apple Fizz', emoji: '🧃', cat: 'drinks', nf: true, df: true, gf: true, v: true },
  { id: 'berry-smoothie', name: 'Oat Berry Smoothie', emoji: '🥤', cat: 'drinks', nf: true, df: true, gf: true, v: true },
  { id: 'iced-tea', name: 'Peach Herbal Tea', emoji: '🧋', cat: 'drinks', nf: true, df: true, gf: true, v: true },
  { id: 'warm-cocoa', name: 'Thermos Hot Cocoa', emoji: '☕', cat: 'drinks', nf: true, df: false, gf: true, v: true },
  { id: 'milk-boxes', name: 'Chilled Milk Boxes', emoji: '🥛', cat: 'drinks', nf: true, df: false, gf: true, v: true },
  { id: 'coconut-sip', name: 'Tropical Coconut Sip', emoji: '🥥', cat: 'drinks', nf: true, df: true, gf: true, v: true },
];

export const FOOD_CATS = [
  { id: 'all', name: 'All 32 Foods', icon: '🧺' },
  { id: 'mains', name: 'Sandwiches & Mains', icon: '🥪' },
  { id: 'produce', name: 'Fruits & Veggies', icon: '🍓' },
  { id: 'treats', name: 'Snacks & Treats', icon: '🍪' },
  { id: 'drinks', name: 'Drinks', icon: '🧃' },
];

export const GAMES = [
  { id: 'three-leg', name: 'Three-Legged Race', icon: '👟', supplies: 'Soft scarves or bandanas', how: 'Tie ankles gently in pairs and laugh your way to the finish line!' },
  { id: 'cloud-spot', name: 'Cloud Spotting', icon: '☁️', supplies: 'Just the blanket!', how: 'Lie back and shout out dragons, teapots, and bunnies drifting overhead!' },
  { id: 'nature-bingo', name: 'Nature Bingo', icon: '🍀', supplies: 'Checklist & pencil', how: 'Spot a pinecone, yellow flower, singing bird, fuzzy leaf, and smooth pebble!' },
  { id: 'parachute', name: 'Blanket Parachute', icon: '🎪', supplies: 'A light sheet or picnic blanket', how: 'Everyone holds an edge, waves up high, and bounces a soft plushie in the middle!' },
  { id: 'spoon-berry', name: 'Spoon & Berry Relay', icon: '🥄', supplies: 'Spoons + grapes or pinecones', how: 'Balance a berry on your spoon from the blanket to a tree and back!' },
  { id: 'shadow-tag', name: 'Shadow Tag', icon: '🕶️', supplies: 'Sunshine!', how: 'Instead of tagging shoulders, gently step on another player’s shadow!' },
  { id: 'i-spy', name: 'Alphabet I-Spy', icon: '🔎', supplies: 'Sharp eyes', how: 'Work together to spot something outdoors starting with A, then B, all the way to Z!' },
  { id: 'scavenger', name: 'Color Scavenger Walk', icon: '🌈', supplies: 'Empty egg carton or bag', how: 'Look for one tiny safe nature treasure in every color of the rainbow!' },
  { id: 'freeze-dance', name: 'Picnic Freeze Dance', icon: '💃', supplies: 'Clapping or humming', how: 'Dance silly poses while someone hums—freeze like statues when they stop!' },
  { id: 'pinecone-toss', name: 'Pinecone Ring Toss', icon: '🎯', supplies: '5 pinecones + a picnic hat', how: 'Place a sun hat on the grass and take turns tossing pinecones gently inside!' },
  { id: 'story-pebble', name: 'Story Pebble Pass', icon: '🪨', supplies: 'One smooth lucky pebble', how: 'Whoever holds the pebble adds two silly sentences to a picnic adventure tale!' },
  { id: 'statue-guess', name: 'Animal Statue Guess', icon: '🦊', supplies: 'Imagination', how: 'Freeze in an animal pose on the blanket while everyone guesses which creature you are!' },
];

export const ESSENTIALS = [
  'Checkered picnic blanket',
  'Reusable plates, cups & napkins',
  'Water bottles & ice pack',
  'Trash & recycling bag (leave no trace!)',
  'Sunscreen & sun hats',
  'Wet wipes for sticky berry fingers',
];
