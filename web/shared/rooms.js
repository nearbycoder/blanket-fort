export const ROOMS = {
  wander: ['Wander', 'tomato', 'deep-down', 'Oceans, stars, dinosaurs and the whole Earth'],
  wonder: ['Wonder', 'marigold', 'rabbit-hole', 'Stories, science and how things work'],
  play: ['Play', 'sky', 'arcade', 'Games, puzzles and high scores'],
  make: ['Make', 'pine', 'crayon-box', 'Draw it, play it, film it, build it'],
  together: ['Together', 'grape', 'string-phone', 'Notes and pictures with everyone in the fort'],
};

// Big rooms have shelves, so nobody has to hunt. A place that is not on a shelf goes on the last one, "And there is more".
export const SHELVES = {
  wander: { 'Up, down and far away': 'spin-the-world deep-down balloon-ride quiet-safari echo-cave penguin-post treasure-island cloud-spotter lighthouse-watch coral-reef mountain-rail river-journey glacier-trek tide-pool safari-train desert-oasis', 'Out in space': 'night-sky planet-parade rocket-yard moon-walk aurora-camp aurora-observatory', 'Long ago': 'time-train dino-dig fossil-museum ancient-wonders', 'Just outside': 'grow-a-garden under-the-lawn say-hello bird-hide botanical-dome' },
  wonder: { 'Read and find out': 'rabbit-hole story-nook big-shelf big-quiz', 'Try it and see': 'sandbox marble-run weather-machine bubble-lab rainbow-room magnet-mess bright-sparks mind-the-gap sink-or-float wobbly-waves volcano-lab kitchen-chemistry gears-and-levers optics-lab rock-tumbler space-station magnet-maze weather-balloon crystal-cave', 'Look inside': 'how-it-works tiny-zoo body-works bug-hotel animal-tracks human-senses plant-doctor', 'Words, numbers and secrets': 'word-soup story-dice rhyme-machine frog-sums pizza-pieces corner-shop clock-shop secret-codes turtle-trail compass-club number-garden code-garden' },
  play: { 'Run, jump and whoosh': 'arcade sock-jump doodle-sled type-comets kite-day bathtub-racers snowball-fort mattress-olympics paper-planes soapbox-derby pizza-delivery toy-submarine bobsled-run paper-boat-race ski-jump firefly-catch', 'Take aim': 'pillow-golf penguin-bowling gone-fishing cake-defence mini-golf-space marshmallow-catapult balloon-pop-fair', 'Think about it': 'puzzle-drawer table-top hedge-maze look-closely tidy-up drip-drop who-ate-it locked-wardrobe squeeze-by button-box robot-butler treehouse-post', "Let's pretend": 'dress-up bunny-bakery potion-pot teddy-hospital monster-salon ice-cream-van little-airport muddy-farm raise-a-dragon rescue-squad camp-cookout cat-cafe dog-park flower-shop bookshop-cat toy-repair-shop magic-library bakery-train dino-nursery lighthouse-keeper', 'Set it up, set it off': 'domino-day train-set magic-hat lantern-parade puppet-circus tree-fort-builder game-box' },
  make: { 'Draw and paint': 'crayon-box draw-with-me pixel-patch round-and-round potato-prints stained-glass kaleidoscope-lab postcard-press mosaic-tiles', 'Films and stories': 'flipbook comic-maker puppet-show stop-motion comic-strips-pro', 'Make a noise': 'song-maker beat-box floor-piano music-box-shop wind-chimes', 'Build a world': 'my-den little-town fish-tank my-page monster-maker pinball-maker toy-box terrarium-jar marionette-maker snowglobe-maker', 'Fold, sculpt and stick': 'paper-folds bead-shop badge-workshop card-post quilt-studio clay-wheel origami-zoo' },
  together: { 'Send and share': 'string-phone big-quilt family-forest time-capsule kindness-jar campfire-stories treasure-hunt-maker story-chain chore-quest', 'Play and listen together': 'sofa-olympics shadow-hands home-movies fort-radio charades-hat family-band family-quiz-night', 'Cook, read and rest': 'little-cooks off-you-go morning-crumb quiet-corner bedtime-winddown picnic-planner starlight-lullaby' },
};
export function shelves(wing, sites) {
  const left = new Map(sites.filter((s) => s.wing === wing).map((s) => [s.id, s])), out = Object.entries(SHELVES[wing] ?? {}).map(([name, ids]) => [name, ids.split(' ').map((id) => { const s = left.get(id); left.delete(id); return s; }).filter(Boolean)]).filter(([, l]) => l.length);
  if (left.size) out.push([out.length ? 'And there is more' : '', [...left.values()]]);
  return out;
}
