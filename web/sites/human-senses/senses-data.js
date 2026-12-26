// Five Senses Lab — Interactive Illusions, Hearing Ranges, Touch Zones, Flavour Mixer & 24 Trivia Cards

export const ILLUSIONS = [
  {
    id: 'muller-lyer',
    name: 'Müller-Lyer Arrows',
    prompt: 'Which red horizontal line looks longer — the top one or the bottom one?',
    proof: 'Both lines are the EXACT same length! Your brain uses the arrow fins like 3D room corners to guess depth.',
  },
  {
    id: 'cafe-wall',
    name: 'Café Wall',
    prompt: 'Do the grey horizontal lines look slanted and wobbly, or straight?',
    proof: 'Every single horizontal line is 100% straight and parallel! Offset dark-and-light tiles trick edge-detecting cells in your retina.',
  },
  {
    id: 'spinning-snakes',
    name: 'Shimmering Rings',
    prompt: 'Look slightly away from the centre — do the rings seem to drift or wiggle?',
    proof: 'Nothing on screen is rotating! Tiny natural eye jitters across high-contrast light/dark steps fool motion sensors in your visual cortex.',
  },
  {
    id: 'colour-contrast',
    name: 'Colour Contrast',
    prompt: 'Are the two small centre squares the same shade of teal, or different?',
    proof: 'Tap Prove It! A colour bridge connects them — they are the EXACT same colour! Bright surroundings make colours look darker by comparison.',
  },
  {
    id: 'ebbinghaus',
    name: 'Ebbinghaus Circles',
    prompt: 'Which orange centre circle looks bigger — the left one or the right one?',
    proof: 'Both orange circles have the exact same diameter! Your brain judges size by comparing objects to their neighbours.',
  },
  {
    id: 'ponzo',
    name: 'Ponzo Railway',
    prompt: 'Does the top yellow rail bar look wider than the bottom bar?',
    proof: 'Both yellow bars are identical! Converging train tracks tell your brain the top bar is farther away, so your brain scales it up!',
  },
  {
    id: 'hermann',
    name: 'Hermann Grid',
    prompt: 'Look at the white crossroads — do you spot ghostly grey dots flashing where you are NOT looking directly?',
    proof: 'There are NO grey dots anywhere! Your retina enhances edges using lateral inhibition, creating ghost spots in peripheral vision.',
  },
  {
    id: 'blind-spot',
    name: 'Blind Spot Finder',
    prompt: 'Cover your LEFT eye, stare steadily at the + on the left, and slide the golden dot right until it VANISHES!',
    proof: 'Where your optic nerve exits the back of your eye there are zero light sensors — your brain invisibly paints in the background!',
  },
];

export const ANIMAL_HEARING = [
  { name: 'Elephant', icon: '🐘', min: 16, max: 12000, color: '#8b5cf6', fact: 'Elephants hear super-low infrasound rumbles (down to 16 Hz) through the ground from kilometres away!' },
  { name: 'Human', icon: '🧑', min: 20, max: 20000, color: '#e14767', fact: 'Young human ears hear roughly 20 Hz (deep bass) up to 20,000 Hz (tiny high squeaks)!' },
  { name: 'Dog', icon: '🐶', min: 65, max: 45000, color: '#f59e0b', fact: 'Dogs hear ultrasound up to 45,000 Hz — that is why silent dog whistles sound loud to puppies!' },
  { name: 'Cat', icon: '🐱', min: 48, max: 64000, color: '#10b981', fact: 'Cats swivel their ears with 32 muscles and hear ultra-high mouse squeaks up to 64,000 Hz!' },
  { name: 'Mouse', icon: '🐭', min: 1000, max: 91000, color: '#ec4899', fact: 'Mice actually sing ultrasonic love songs at 70,000 Hz — way too high for human ears to detect!' },
  { name: 'Bat', icon: '🦇', min: 2000, max: 120000, color: '#6366f1', fact: 'Bats chirp high-pitched ultrasound up to 120,000 Hz and listen to echoes to map insects in total darkness!' },
  { name: 'Dolphin', icon: '🐬', min: 75, max: 150000, color: '#0ea5e9', fact: 'Dolphins hear clicks up to 150,000 Hz underwater, using echolocation to see inside sandy seafloors!' },
];

export const TOUCH_ZONES = [
  { id: 'fingertip', name: 'Fingertips', thresholdMm: 2, density: 'Super High (2,500+ sensors/cm²)', desc: 'Fingertips are packed with Merkel & Meissner touch sensors so you can read tiny textures and Braille!' },
  { id: 'lips', name: 'Lips & Tongue', thresholdMm: 3, density: 'Very High', desc: 'Your lips and tongue detect tiny crumbs and temperature changes to keep food safe!' },
  { id: 'palm', name: 'Palm of Hand', thresholdMm: 10, density: 'High', desc: 'Your palm senses grip pressure and vibrations well, though less finely than your fingertips.' },
  { id: 'forearm', name: 'Forearm', thresholdMm: 24, density: 'Medium', desc: 'Sensors on your forearm are spaced further apart — two close pokes feel like a single touch!' },
  { id: 'upper-arm', name: 'Upper Arm', thresholdMm: 34, density: 'Low-Medium', desc: 'Here each nerve ending covers a wide patch of skin, so calipers must spread wide to feel like two points.' },
  { id: 'back', name: 'Middle of Back', thresholdMm: 42, density: 'Low', desc: 'Your back has the widest spacing of touch sensors — two fingers 3 cm apart often feel like just one!' },
];

export const TEXTURES = [
  { id: 'ice', name: 'Ice Cube', icon: '🧊', temp: 'Cold (0°C)', feel: 'Smooth & Wet', receptor: 'Cold Thermoreceptors', color: '#38bdf8', desc: 'Cold-sensitive nerve channels burst with fast pulses the moment heat leaves your skin!' },
  { id: 'sunstone', name: 'Sun-Warmed Stone', icon: '🪨', temp: 'Warm (40°C)', feel: 'Smooth & Heavy', receptor: 'Warm Thermoreceptors & Ruffini Endings', color: '#f97316', desc: 'Warm receptors fire steadily while deep Ruffini sensors feel the gentle weight of the stone.' },
  { id: 'sandpaper', name: 'Sandpaper', icon: '📄', temp: 'Room Temp', feel: 'Rough & Gritty', receptor: 'Merkel Discs & Pacinian Corpuscles', color: '#d97706', desc: 'Tiny quartz grains create high-frequency micro-vibrations that Pacinian sensors instantly decode as rough!' },
  { id: 'feather', name: 'Soft Feather', icon: '🪶', temp: 'Room Temp', feel: 'Tickly & Light', receptor: 'Meissner Corpuscles & Hair Follicles', color: '#a855f7', desc: 'Even bending one microscopic arm hair by a fraction of a millimetre fires a gentle tickle signal!' },
  { id: 'silk', name: 'Silk Ribbon', icon: '🎀', temp: 'Cool-Smooth', feel: 'Silky Glide', receptor: 'Meissner Corpuscles', color: '#ec4899', desc: 'Low friction glides smoothly across fingertip ridges with almost zero vibration!' },
  { id: 'peach', name: 'Velvety Peach', icon: '🍑', temp: 'Room Temp', feel: 'Fuzzy & Soft', receptor: 'Merkel & Meissner Combo', color: '#fb7185', desc: 'Soft micro-fuzz gently stimulates hundreds of light-touch sensors at the same time!' },
];

export const TASTES = [
  { id: 'sweet', name: 'Sweet', icon: '🍯', color: '#f59e0b', desc: 'Signals energy-rich sugars.' },
  { id: 'sour', name: 'Sour', icon: '🍋', color: '#84cc16', desc: 'Detects tangy acids like citrus.' },
  { id: 'salty', name: 'Salty', icon: '🧂', color: '#38bdf8', desc: 'Detects essential minerals like sodium.' },
  { id: 'bitter', name: 'Bitter', icon: '🥬', color: '#15803d', desc: 'Warns about sharp plant compounds.' },
  { id: 'umami', name: 'Umami', icon: '🍄', color: '#a855f7', desc: 'Savory richness in tomatoes, cheese & broth.' },
];

export const AROMAS = [
  { id: 'strawberry', name: 'Strawberry', icon: '🍓' },
  { id: 'mint', name: 'Fresh Mint', icon: '🌿' },
  { id: 'vanilla', name: 'Vanilla Bean', icon: '🌼' },
  { id: 'cinnamon', name: 'Cinnamon', icon: '🪵' },
  { id: 'lemon', name: 'Lemon Zest', icon: '🍋' },
  { id: 'cocoa', name: 'Roasted Cocoa', icon: '🍫' },
  { id: 'basil', name: 'Sweet Basil', icon: '🌱' },
  { id: 'smoke', name: 'Smoky Campfire', icon: '🔥' },
  { id: 'apple', name: 'Crisp Apple', icon: '🍏' },
  { id: 'ginger', name: 'Zingy Ginger', icon: '🫚' },
  { id: 'coconut', name: 'Coconut', icon: '🥥' },
  { id: 'garlic', name: 'Toasted Garlic', icon: '🧄' },
];

export function describeFlavour(tastes, aromas, noseBlocked) {
  if (!tastes.length && !aromas.length) {
    return {
      title: 'Empty Tasting Spoon',
      summary: 'Pick at least one Basic Taste and one Aroma to mix a flavour!',
    };
  }
  const tNames = tastes.map((id) => TASTES.find((t) => t.id === id)?.name).filter(Boolean);
  const aNames = aromas.map((id) => AROMAS.find((a) => a.id === id)?.name).filter(Boolean);

  if (noseBlocked) {
    return {
      title: tNames.length ? `Just ${tNames.join(' & ')}… (Flat!)` : 'Almost Tasteless!',
      summary: aNames.length
        ? `Your nose is pinched shut! The ${aNames.join(' + ')} aroma molecules cannot drift up to your smell receptors, so you ONLY taste ${tNames.length ? tNames.join(' & ').toLowerCase() : 'nothing'} on your tongue!`
        : 'With a blocked nose, your tongue can still feel the 5 basic tastes, but all complex fruity and spicy aromas disappear!',
    };
  }

  // Fun special recipe combos!
  const hasT = (x) => tastes.includes(x);
  const hasA = (x) => aromas.includes(x);
  let recipe = null;
  if (hasT('sweet') && hasA('strawberry') && hasA('vanilla')) recipe = 'Strawberry Vanilla Milkshake!';
  else if (hasT('sweet') && hasT('sour') && hasA('lemon')) recipe = 'Fizzy Fresh Lemonade!';
  else if (hasT('sweet') && hasT('bitter') && hasA('cocoa')) recipe = 'Dark Hot Chocolate!';
  else if (hasT('salty') && hasT('umami') && hasA('basil') && hasA('garlic')) recipe = 'Wood-Fired Margherita Pizza!';
  else if (hasT('sweet') && hasA('apple') && hasA('cinnamon')) recipe = 'Warm Cinnamon Apple Pie!';
  else if (hasT('sweet') && hasA('mint') && hasA('cocoa')) recipe = 'Mint Chocolate Chip Ice Cream!';
  else if (hasT('salty') && hasT('umami') && hasA('smoke')) recipe = 'Campfire BBQ Veggie Skewer!';
  else if (hasT('sweet') && hasA('coconut') && hasA('vanilla')) recipe = 'Tropical Coconut Pudding!';

  return {
    title: recipe ?? `${[...tNames, ...aNames].slice(0, 3).join(' + ')} Creation!`,
    summary: `Your tongue detects ${tNames.length ? tNames.join(', ').toLowerCase() : 'no basic taste'}, while tiny aroma puffs float up behind your palate (${aNames.length ? aNames.join(', ') : 'none yet'}) so your brain blends them into ONE delicious flavour!`,
  };
}

export const TRIVIA_CARDS = [
  { id: 1, sense: 'Sight', q: 'Which part of your eye focuses light onto the back wall (retina)?', choices: ['The lens', 'The eyebrow', 'The ear drum'], ans: 0, fact: 'Your eye has a flexible clear lens that gently changes shape to focus near or far!' },
  { id: 2, sense: 'Sight', q: 'Why do humans have a tiny blind spot in each eye?', choices: ['Eyelashes block it', 'The optic nerve exits there with no light sensors', 'Your nose hides it'], ans: 1, fact: 'Where the optic nerve leaves the retina, there are no rods or cones — your brain fills the gap!' },
  { id: 3, sense: 'Sight', q: 'Which light-sensing cells in your eye help you see bright rainbow colours?', choices: ['Cones', 'Triangles', 'Cubes'], ans: 0, fact: 'Human eyes have red, green, and blue cone cells for daytime colour, plus rods for dim night vision!' },
  { id: 4, sense: 'Sight', q: 'When you walk into a bright sunny yard, what does your pupil do?', choices: ['Shrinks smaller', 'Grows huge', 'Turns square'], ans: 0, fact: 'Your iris muscles shrink your pupil in bright sun to protect your sensitive retina!' },
  { id: 5, sense: 'Sight', q: 'About how many times do you blink in a single minute?', choices: ['1–2 times', '15–20 times', '200 times'], ans: 1, fact: 'You blink about 15–20 times a minute to wash and moisten the front of your eyes!' },
  { id: 6, sense: 'Hearing', q: 'Where are the three tiniest bones in the entire human body?', choices: ['In your pinky toe', 'Inside your middle ear', 'In your nose'], ans: 1, fact: 'The hammer, anvil, and stirrup bones inside your middle ear are smaller than a grain of rice!' },
  { id: 7, sense: 'Hearing', q: 'What snail-shaped spiral inside your inner ear turns vibrations into nerve signals?', choices: ['The cochlea', 'The cornea', 'The femur'], ans: 0, fact: 'The fluid-filled cochlea is lined with thousands of microscopic hair cells tuned to different pitches!' },
  { id: 8, sense: 'Hearing', q: 'How does your brain tell if a bird is chirping to your LEFT or RIGHT?', choices: ['Sound hits the nearer ear a tiny fraction of a second sooner', 'Only one ear works at a time', 'By hair colour'], ans: 0, fact: 'Your brain measures tiny timing and loudness differences between your two ears!' },
  { id: 9, sense: 'Hearing', q: 'Which animal hears super-low infrasound rumbles through the ground?', choices: ['Elephant', 'Goldfish', 'Butterfly'], ans: 0, fact: 'Elephants can hear low rumbles down to 16 Hz and even feel vibrations through their footpads!' },
  { id: 10, sense: 'Hearing', q: 'Besides hearing, what else does your inner ear help you do?', choices: ['Keep your balance', 'Digest apples', 'Grow fingernails'], ans: 0, fact: 'Three fluid-filled semicircular canals in your inner ear act like spirit levels for balance!' },
  { id: 11, sense: 'Touch', q: 'What is the largest organ on the entire human body?', choices: ['Your skin', 'Your heart', 'Your tongue'], ans: 0, fact: 'Your skin is packed with millions of nerve endings for pressure, warmth, cold, and texture!' },
  { id: 12, sense: 'Touch', q: 'Which part of your body has the HIGHEST density of fine touch sensors?', choices: ['Your fingertips', 'Your middle back', 'Your elbow'], ans: 0, fact: 'Fingertips have over 2,500 touch receptors per square centimetre!' },
  { id: 13, sense: 'Touch', q: 'Why does a metal spoon feel colder than a wooden spoon in the same room?', choices: ['Metal pulls heat away from your warm hand faster', 'Metal makes ice', 'Wood has heaters'], ans: 0, fact: 'Your skin feels heat flowing OUT of your hand, not the object’s exact temperature!' },
  { id: 14, sense: 'Touch', q: 'Why do you stop feeling your socks a few minutes after putting them on?', choices: ['Sensory adaptation — your brain tunes out steady touch', 'Your socks vanish', 'Feet have zero nerves'], ans: 0, fact: 'Touch receptors fire strongly when something changes, then quiet down so your brain stays alert for new news!' },
  { id: 15, sense: 'Touch', q: 'Which special sense lets you touch your nose with your eyes closed?', choices: ['Proprioception (body position sense)', 'Echolocation', 'Night vision'], ans: 0, fact: 'Sensors in your muscles and joints constantly tell your brain exactly where your arms and legs are!' },
  { id: 16, sense: 'Smell', q: 'Roughly how much of what we call food "flavour" actually comes from smell?', choices: ['About 5%', 'About 80%', 'Zero percent'], ans: 1, fact: 'Aromas travel up the back of your throat to your nose when you chew — that is why food tastes bland with a stuffy nose!' },
  { id: 17, sense: 'Smell', q: 'Why do smells like baking cookies trigger vivid memories so quickly?', choices: ['The smell centre sits right next to memory & emotion regions in the brain', 'Cookies glow', 'Ears store smells'], ans: 0, fact: 'Your olfactory bulb connects directly to the hippocampus (memory) and amygdala (feelings)!' },
  { id: 18, sense: 'Smell', q: 'How many different scent combinations can the human nose tell apart?', choices: ['Only 10', 'About 500', 'Over a trillion!'], ans: 2, fact: 'Your ~400 types of smell receptors work together like musical chords to identify vast numbers of scents!' },
  { id: 19, sense: 'Smell', q: 'How do dogs smell so much better than humans?', choices: ['They have up to 300 million smell receptors (50× more than us!)', 'They have three noses', 'They smell with their tail'], ans: 0, fact: 'A huge part of a dog’s brain is dedicated to decoding scent trails!' },
  { id: 20, sense: 'Taste', q: 'How many basic tastes can human taste buds detect?', choices: ['3 (sweet, sour, hot)', '5 (sweet, sour, salty, bitter, umami)', '12'], ans: 1, fact: 'Sweet, sour, salty, bitter, and savoury umami are the 5 basic tastes!' },
  { id: 21, sense: 'Taste', q: 'Is the old "tongue map" (sweet only on tip, bitter only at back) true or a myth?', choices: ['It is a myth — all areas of the tongue detect all 5 tastes!', '100% true', 'Only for cats'], ans: 0, fact: 'Modern science proved taste buds all across your tongue can detect every basic taste!' },
  { id: 22, sense: 'Taste', q: 'What is "umami", the fifth basic taste?', choices: ['Rich, savoury deliciousness (like tomatoes, mushrooms & cheese)', 'Icy coldness', 'Spicy chilli heat'], ans: 0, fact: 'Japanese chemist Kikunae Ikeda named umami in 1908 — it means "pleasant savoury taste"!' },
  { id: 23, sense: 'Taste', q: 'Wait — is spicy chilli pepper a taste bud flavour or a pain/heat receptor signal?', choices: ['Heat & touch receptors reacting to capsaicin!', 'A blue taste bud', 'A sound wave'], ans: 0, fact: 'Capsaicin tricks your warm-temperature nerve endings into thinking your mouth is hot!' },
  { id: 24, sense: 'Taste', q: 'Why does food have almost no taste if your tongue is completely dry?', choices: ['Saliva must dissolve food molecules so they reach inside taste pores', 'Dry food floats away', 'Tongues need soap'], ans: 0, fact: 'Taste molecules have to dissolve in saliva to swim into your microscopic taste buds!' },
];
