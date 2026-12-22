// What everything is, what colour it is, and the things there are to find out
export const E = 0, SAND = 1, WATER = 2, ROCK = 3, FIRE = 4, PLANT = 5, SEED = 6, LAVA = 7, ICE = 8, STEAM = 9, WOOD = 10, SMOKE = 11, SNOW = 12, RAINBOW = 13, SALT = 14, FIZZ = 15, OIL = 16, HONEY = 17, VINEGAR = 18, METAL = 19, BOLT = 20, POWDER = 21, GRUB = 22, GLASS = 23, FOAM = 24, WINGS = 25, ROCKET = 26, SPARKLE = 27;
export const COL = {
  [E]: ['#1b1a22'], [SAND]: ['#e8c26a', '#dcb25a', '#f0cf80'], [WATER]: ['#3d8fe0', '#4698ea'], [ROCK]: ['#8b8a94', '#7d7c87', '#96959f'], [FIRE]: ['#ff8a1f', '#ffc12e', '#ff5a1f'], [PLANT]: ['#3fae49', '#349a40', '#54c05c'], [SEED]: ['#d9a5e8'], [LAVA]: ['#ff4b1f', '#ff6a20', '#e63a14'], [ICE]: ['#bfeaff', '#aee0fa'], [STEAM]: ['#c9d3df', '#b8c4d3'], [WOOD]: ['#8a5a34', '#7a4d2b'], [SMOKE]: ['#55535f'], [SNOW]: ['#ffffff', '#eef6ff'],
  [RAINBOW]: ['#ff6b7d', '#ff9a4a', '#ffd84a', '#8fdc5a', '#4fd0c0', '#5fa8ff', '#a583ff', '#ff8fd0'], [SALT]: ['#f4f0ea', '#dcd6d0', '#ffffff'], [FIZZ]: ['#ffd9ec', '#ffc4e2'], [OIL]: ['#b8963a', '#a98730'], [HONEY]: ['#f0a01e', '#f5ad30', '#e89416'], [VINEGAR]: ['#d8e8a0', '#ccdf8e'], [METAL]: ['#a9b8cc', '#9cacc2', '#b8c6d8'], [BOLT]: ['#fff7b0', '#ffffff'], [POWDER]: ['#e0457b', '#5f7cf0', '#f2b632'], [GRUB]: ['#b8f04a', '#9ddc34'], [GLASS]: ['#9fe8dc', '#8adccf', '#b4f0e6'], [FOAM]: ['#ffffff', '#ffeaf5', '#ffd9ec'], [WINGS]: ['#ff8fd0', '#ffb14a', '#8fd0ff', '#e8a8ff'], [ROCKET]: ['#fff3b0'], [SPARKLE]: ['#ff6b7d', '#ffb14a', '#ffe45c', '#8fe86a', '#5fe0d8', '#6fb4ff', '#c08fff', '#ffffff'],
};
export const GROUPS = {
  Powders: [[SAND, 'Sand'], [RAINBOW, 'Rainbow sand'], [SALT, 'Salt'], [SNOW, 'Snow'], [FIZZ, 'Fizz powder'], [SEED, 'Seeds']], Runny: [[WATER, 'Water'], [OIL, 'Oil'], [HONEY, 'Honey'], [VINEGAR, 'Vinegar']],
  Solid: [[ROCK, 'Rock'], [WOOD, 'Wood'], [ICE, 'Ice'], [METAL, 'Metal']], Lively: [[FIRE, 'Fire'], [LAVA, 'Lava'], [BOLT, 'Lightning'], [POWDER, 'Fireworks'], [GRUB, 'Caterpillars']],
};
export const SOUND = { [SAND]: 'brush-dust', [RAINBOW]: 'brush-dust', [SALT]: 'brush-dust', [SNOW]: 'felt-step', [FIZZ]: 'brush-dust', [SEED]: 'pop', [WATER]: 'splash', [OIL]: 'bubble', [HONEY]: 'squish', [VINEGAR]: 'splash', [ROCK]: 'knock', [WOOD]: 'knock', [ICE]: 'piece-place', [METAL]: 'piece-place', [FIRE]: 'whoosh', [LAVA]: 'bubble', [POWDER]: 'brush-dust', [GRUB]: 'squeak' };
// id: [title, what it says, hint, colours for the picture]
export const FINDS = {
  steam: ['Hiss!', 'Lava that meets water cools into rock, and the water puffs off as steam. New islands are made this way.', 'What if lava met water?', [LAVA, WATER]],
  rain: ['Tiny rain', 'Steam cools down as it drifts about, and turns back into drops of water. Clouds do the same.', 'Make some steam, then wait.', [STEAM, WATER]],
  glass: ['You made glass', 'Get sand hot enough and it melts, and when it cools it is glass. Windows start out as sand.', 'Sand and something terribly hot.', [SAND, LAVA]],
  zap: ['Glass from the sky', 'When lightning hits sand it can melt it into a knobbly glass tube. It is called a fulgurite.', 'Aim some lightning at sand.', [SAND, BOLT]],
  salty: ['Where did it go?', 'Salt breaks up in water into bits far too small to see. It is still there. That is why the sea tastes salty.', 'Tip salt into water.', [SALT, WATER]],
  grit: ['Salty ice', 'Salt makes ice melt when it would sooner stay frozen. People scatter it on icy roads.', 'Put salt on some ice.', [SALT, ICE]],
  fizz: ['Fizz!', 'Baking soda and vinegar make a gas called carbon dioxide, and the gas makes the bubbles. You can try this one in a real kitchen, with a grown-up and a tray underneath.', 'Fizz powder and something sour.', [FIZZ, VINEGAR]],
  float: ['Oil on top', 'Oil is lighter than water and will not mix with it, so it floats. Look at the salad dressing.', 'Pour oil and water together.', [OIL, WATER]],
  honey: ['Down it goes', 'Honey is heavier than water, so it sinks. It is in no hurry about it.', 'Pour honey into water.', [HONEY, WATER]],
  sprout: ['It is growing!', 'Seeds want water, and somewhere to put their roots.', 'Seeds on sand, and then a drink.', [SEED, PLANT]],
  freeze: ['Creeping ice', 'Water that sits beside ice gets cold too, and little by little it freezes.', 'Leave water next to ice.', [ICE, WATER]],
  melt: ['Drip drip', 'Ice is only water that is very cold. Warm it up and it runs away.', 'Warm up some ice or snow.', [ICE, FIRE]],
  wire: ['A wire!', 'Electricity runs along metal ever so easily. That is why there is metal inside the wires at home.', 'Draw a line of metal, then lightning.', [METAL, BOLT]],
  bang: ['Ooh. Aah.', 'Real firework colours come from metals. Copper burns blue and sodium burns yellow. Only grown-ups light the real ones.', 'Fireworks need a spark.', [POWDER, SPARKLE]],
  flutter: ['Off it goes', 'A caterpillar eats and eats, and then turns into a butterfly. Real ones have a long rest in the middle.', 'Give a caterpillar some leaves.', [GRUB, WINGS]],
  charcoal: ['Smoke gets up', 'Hot smoke is lighter than the cool air round it, so up it goes.', 'Set light to some wood.', [WOOD, FIRE]],
};
