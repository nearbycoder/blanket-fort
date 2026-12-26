// The Kindness Jar — 8 glowing marble styles, note starters, and 72 kid-safe kind-deed mission cards!

export const MARBLES = [
  { id: 'gold', name: 'Starlight', a: '#ffe678', b: '#f29c2b', glow: '#ffe278' },
  { id: 'rose', name: 'Berry Rose', a: '#ff96b8', b: '#d94572', glow: '#ff8cb2' },
  { id: 'ocean', name: 'Ocean Swirl', a: '#7ce2ff', b: '#2b82c9', glow: '#6cd8ff' },
  { id: 'mint', name: 'Mint Firefly', a: '#8ef5c8', b: '#2a9c72', glow: '#78f0bc' },
  { id: 'lavender', name: 'Lavender', a: '#d4b4ff', b: '#7d56cc', glow: '#c8a6ff' },
  { id: 'peach', name: 'Sunset Peach', a: '#ffc08a', b: '#e36d42', glow: '#ffb87a' },
  { id: 'sky', name: 'Sky Cat-Eye', a: '#b0dcff', b: '#4a6fe0', glow: '#9acbff' },
  { id: 'rainbow', name: 'Confetti', a: '#ffe07d', b: '#e8689c', glow: '#ffd68a', multi: true },
];

export const STARTERS = [
  'I helped ',
  'Thank you for ',
  "Today's happy thing: ",
  'I shared ',
  'Something kind I saw: ',
];

export const MISSION_CATS = [
  'All',
  'Home Helpers',
  'Sibling & Friends',
  'Nature Care',
  'Thank-You Notes',
  'Cheerful Surprises',
  'Gentle Heart',
];

// 72 100% kid-safe, warm, joyful kind-deed mission cards (12 per category)
export const MISSIONS = [
  // === 1. Home Helpers (12) ===
  { id: 'hh1', cat: 'Home Helpers', title: 'Shoe Parade Marshal', text: 'Line up all the shoes and boots neatly in pairs by the front door so nobody trips!' },
  { id: 'hh2', cat: 'Home Helpers', title: 'Napkin Folder', text: 'Set out the napkins or spoons on the table before everyone sits down to eat.' },
  { id: 'hh3', cat: 'Home Helpers', title: 'Cushion Fluffer', text: 'Pat and fluff every sofa pillow and fold the throw blanket into a cosy square.' },
  { id: 'hh4', cat: 'Home Helpers', title: 'Toy Rescue Patrol', text: 'Gather five wandering toys from the floor and tuck them safely back into their homes.' },
  { id: 'hh5', cat: 'Home Helpers', title: 'Laundry Sock Matchmaker', text: 'Help match up clean socks from the laundry basket into happy pairs.' },
  { id: 'hh6', cat: 'Home Helpers', title: 'Book Shelf Straightener', text: 'Stand up tilted storybooks on a shelf so every book can breathe easily.' },
  { id: 'hh7', cat: 'Home Helpers', title: 'Table Wiper Helper', text: 'Ask a grown-up for a damp cloth and help wipe the crumbs off the table after a snack.' },
  { id: 'hh8', cat: 'Home Helpers', title: 'Bed Tuck-In Captain', text: 'Pull your quilt up smoothly and arrange your stuffed animals nicely on the pillow.' },
  { id: 'hh9', cat: 'Home Helpers', title: 'Light Switch Scout', text: 'Check empty rooms and switch off a light nobody is using to help save energy.' },
  { id: 'hh10', cat: 'Home Helpers', title: 'Door Holder', text: 'Hold a door open with a big smile when someone in your home has their hands full.' },
  { id: 'hh11', cat: 'Home Helpers', title: 'Recycling Sorter', text: 'Help flatten a cereal box or carry clean paper recycling to the bin.' },
  { id: 'hh12', cat: 'Home Helpers', title: 'Kitchen Cheerleader', text: 'Offer to help wash fruit, stir a bowl, or carry unbreakable cups for a meal.' },

  // === 2. Sibling & Friends (12) ===
  { id: 'sf1', cat: 'Sibling & Friends', title: 'You Go First!', text: 'Let someone else take the very first turn in a board game or activity today.' },
  { id: 'sf2', cat: 'Sibling & Friends', title: 'Favourite Crayon Sharer', text: 'Lend your very best marker, crayon, or toy to a sibling or friend without being asked.' },
  { id: 'sf3', cat: 'Sibling & Friends', title: 'Super Cheerleader', text: 'Cheer warmly when someone tries something tricky — even if it takes two or three tries!' },
  { id: 'sf4', cat: 'Sibling & Friends', title: 'Pillow Fort Architect', text: 'Build a snug reading spot with two cushions and invite someone in your home to join you.' },
  { id: 'sf5', cat: 'Sibling & Friends', title: 'Compliment Sprinkles', text: 'Tell a sibling or friend one specific thing they are really awesome at.' },
  { id: 'sf6', cat: 'Sibling & Friends', title: 'Patient Listener', text: 'Listen all the way through someone’s story without interrupting, then ask one curious question.' },
  { id: 'sf7', cat: 'Sibling & Friends', title: 'Game Picker Pass', text: 'Let somebody else choose which game to play or which song to listen to next.' },
  { id: 'sf8', cat: 'Sibling & Friends', title: 'Team Tidy-Up', text: 'Help pick up someone else’s art supplies or blocks together so cleanup finishes twice as fast.' },
  { id: 'sf9', cat: 'Sibling & Friends', title: 'Drawing Portrait', text: 'Draw a cheerful picture of a friend or sibling doing something they love and gift it to them.' },
  { id: 'sf10', cat: 'Sibling & Friends', title: 'Silly Face Medicine', text: 'If someone seems grumpy or bored, offer to make your funniest silly face to cheer them up!' },
  { id: 'sf11', cat: 'Sibling & Friends', title: 'Bookmark Maker', text: 'Cut a neat strip of paper, decorate it with stars, and give it to someone as a bookmark.' },
  { id: 'sf12', cat: 'Sibling & Friends', title: 'Kindness High-Five', text: 'Invent a brand-new three-step secret handshake with someone in your family.' },

  // === 3. Nature Care (12) ===
  { id: 'nc1', cat: 'Nature Care', title: 'Thirsty Bird Spa', text: 'With a grown-up, rinse and fill a shallow dish of clean water outside for birds or bees.' },
  { id: 'nc2', cat: 'Nature Care', title: 'Snail Crossing Guard', text: 'Next time you walk outside, watch out for tiny snails and worms and give them safe room!' },
  { id: 'nc3', cat: 'Nature Care', title: 'Houseplant Check-In', text: 'Ask a grown-up if any indoor plant feels dry and help give it a gentle drink of water.' },
  { id: 'nc4', cat: 'Nature Care', title: 'Five-Piece Litter Hero', text: 'On a walk with a grown-up (using gloves or a grabber), help spot five bits of litter for the bin.' },
  { id: 'nc5', cat: 'Nature Care', title: 'Thank a Tree', text: 'Visit a tree outside, notice its bark and leaves, and whisper a thank-you for making fresh air.' },
  { id: 'nc6', cat: 'Nature Care', title: 'Water Drop Saver', text: 'Turn the tap off while brushing your teeth so extra clean water stays saved for the planet.' },
  { id: 'nc7', cat: 'Nature Care', title: 'Bug Hotel Spotter', text: 'Leave a cosy pile of fallen leaves or twigs undisturbed in a garden corner for sleepy ladybugs.' },
  { id: 'nc8', cat: 'Nature Care', title: 'Scrap Paper Artist', text: 'Use the blank back of an old envelope or scrap sheet for today’s doodles instead of new paper.' },
  { id: 'nc9', cat: 'Nature Care', title: 'Gentle Flower Greeter', text: 'Admire flowers by smelling them and looking closely, leaving them blooming for the bees.' },
  { id: 'nc10', cat: 'Nature Care', title: 'Cloud Watcher', text: 'Spend two peaceful minutes gazing out a window and thanking the sky for its shapes.' },
  { id: 'nc11', cat: 'Nature Care', title: 'Seed Curiosity', text: 'Next time you eat an apple or orange, look closely at a seed and imagine the tree inside it.' },
  { id: 'nc12', cat: 'Nature Care', title: 'Reusable Bag Helper', text: 'Remind your family to bring reusable cloth bags next time you head out for groceries.' },

  // === 4. Thank-You Notes (12) ===
  { id: 'ty1', cat: 'Thank-You Notes', title: 'Chef Appreciation Card', text: 'Draw a tiny thank-you card for whoever cooked or packed your meal today!' },
  { id: 'ty2', cat: 'Thank-You Notes', title: 'Mug Spot Surprise', text: 'Leave a cheerful sticky note saying "You are wonderful!" where a grown-up keeps their coffee or tea mug.' },
  { id: 'ty3', cat: 'Thank-You Notes', title: 'Three Big Thanks', text: 'Tell someone in your home three little things they did recently that made you smile.' },
  { id: 'ty4', cat: 'Thank-You Notes', title: 'Post & Delivery Wave', text: 'Draw a colourful "Thank You!" sign to tape inside a front window for mail carriers and helpers.' },
  { id: 'ty5', cat: 'Thank-You Notes', title: 'Grandparent Hello', text: 'Ask a grown-up to help you draw a picture or send a cheerful voice hello to a grandparent or relative.' },
  { id: 'ty6', cat: 'Thank-You Notes', title: 'Teacher or Helper Star', text: 'Make a paper gold star for a teacher, librarian, coach, or neighbour who helps you learn.' },
  { id: 'ty7', cat: 'Thank-You Notes', title: 'Bedtime Gratitude', text: 'Before turning out the lamp tonight, name one person who helped you today and why.' },
  { id: 'ty8', cat: 'Thank-You Notes', title: 'Thank Your Own Hands', text: 'Say thank you to your own hands and feet for helping you draw, hug, walk, and play today!' },
  { id: 'ty9', cat: 'Thank-You Notes', title: 'Mini Envelope Note', text: 'Fold a small square of paper into an envelope and tuck a kind compliment inside for someone.' },
  { id: 'ty10', cat: 'Thank-You Notes', title: 'Snack Thanks', text: 'Look someone in the eye and say an extra-enthusiastic "Thank you so much!" next time they hand you something.' },
  { id: 'ty11', cat: 'Thank-You Notes', title: 'Book Author Cheers', text: 'Pick your favourite storybook and say why you are glad the author wrote it.' },
  { id: 'ty12', cat: 'Thank-You Notes', title: 'Family Gratitude Circle', text: 'At dinner or snack time, ask everyone to share one tiny good thing from their day.' },

  // === 5. Cheerful Surprises (12) ===
  { id: 'cs1', cat: 'Cheerful Surprises', title: 'Pillow Star Fairy', text: 'Draw and cut out a paper star and tuck it on top of someone’s pillow for bedtime.' },
  { id: 'cs2', cat: 'Cheerful Surprises', title: 'Two-Minute Joke Show', text: 'Put on a mini two-minute joke or puppet show to make your family giggle!' },
  { id: 'cs3', cat: 'Cheerful Surprises', title: 'Smiley Door Greeter', text: 'Draw a friendly waving sunshine picture and tape it near the entryway to welcome people home.' },
  { id: 'cs4', cat: 'Cheerful Surprises', title: 'Mystery Kindness Ticket', text: 'Make a homemade coupon for "One Big Hug" or "One Free Living-Room Dance" and gift it!' },
  { id: 'cs5', cat: 'Cheerful Surprises', title: 'Secret Toy Tea Party', text: 'Arrange someone’s stuffed animals in a funny circle having a tea party while they are away.' },
  { id: 'cs6', cat: 'Cheerful Surprises', title: 'Song Dedication', text: 'Sing or hum a happy tune dedicated especially to someone working nearby.' },
  { id: 'cs7', cat: 'Cheerful Surprises', title: 'Paper Heart Trail', text: 'Place three little paper hearts leading from the hallway to a favourite chair.' },
  { id: 'cs8', cat: 'Cheerful Surprises', title: 'Cozy Slipper Delivery', text: 'Bring someone their slippers or a warm blanket when they sit down to relax.' },
  { id: 'cs9', cat: 'Cheerful Surprises', title: 'Rainbow Window Art', text: 'Draw a bright rainbow to hang in a window so passersby get a burst of colour.' },
  { id: 'cs10', cat: 'Cheerful Surprises', title: 'Storytime Reader', text: 'Offer to read (or make up!) a short storybook aloud to a sibling, grown-up, or pet.' },
  { id: 'cs11', cat: 'Cheerful Surprises', title: 'Dance Break Dj', text: 'Invite your family to a sixty-second silly wiggle dance right in the living room!' },
  { id: 'cs12', cat: 'Cheerful Surprises', title: 'Compliment Crown', text: 'Make a paper crown and crown someone in your home "Royalty of Kindness" for the afternoon.' },

  // === 6. Gentle Heart & Pets (12) ===
  { id: 'gh1', cat: 'Gentle Heart', title: 'Five Balloon Breaths', text: 'Take five slow belly breaths, pretending you are gently inflating and deflating a bright balloon.' },
  { id: 'gh2', cat: 'Gentle Heart', title: 'Pet Gentle Pats', text: 'If you have a pet, give them slow gentle pats or check that their water bowl is fresh (or cuddle a plush pet!).' },
  { id: 'gh3', cat: 'Gentle Heart', title: 'Brave Mistake Hug', text: 'If you make a mistake today, smile and say: "My brain is growing!" and try again kindly.' },
  { id: 'gh4', cat: 'Gentle Heart', title: 'Stuffie Story Club', text: 'Read or tell a gentle bedtime adventure to your favourite stuffed animal.' },
  { id: 'gh5', cat: 'Gentle Heart', title: 'Quiet Ears Game', text: 'Close your eyes for thirty seconds and count three peaceful sounds you can hear right now.' },
  { id: 'gh6', cat: 'Gentle Heart', title: 'Stretch Like a Cat', text: 'Do a big slow cat stretch up to the ceiling and wiggle your fingers and toes.' },
  { id: 'gh7', cat: 'Gentle Heart', title: 'Kind Words to Yourself', text: 'Look in a mirror and tell yourself one thing you really like about being YOU.' },
  { id: 'gh8', cat: 'Gentle Heart', title: 'Hydration Buddy', text: 'Drink a refreshing glass of water and offer to bring a cup for someone else too.' },
  { id: 'gh9', cat: 'Gentle Heart', title: 'Soft Voice Magic', text: 'Try using your cosy blanket-fort indoor voice for ten whole minutes.' },
  { id: 'gh10', cat: 'Gentle Heart', title: 'Proud Moment', text: 'Think of one thing that used to feel hard for you that you can do now, and give yourself a cheer!' },
  { id: 'gh11', cat: 'Gentle Heart', title: 'Gentle Goodnight', text: 'Say a warm goodnight to every person (and pet!) in your home before climbing into bed.' },
  { id: 'gh12', cat: 'Gentle Heart', title: 'Rainbow Finder', text: 'Spot one red, orange, yellow, green, blue, and purple thing in the room around you!' },
];
