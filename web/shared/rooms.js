export const ROOMS = {
  wander: ['Wander', 'tomato', 'deep-down', 'Oceans, stars, dinosaurs and the whole Earth'],
  wonder: ['Wonder', 'marigold', 'rabbit-hole', 'Stories, science and how things work'],
  play: ['Play', 'sky', 'arcade', 'Games, puzzles and high scores'],
  make: ['Make', 'pine', 'crayon-box', 'Draw it, play it, film it, build it'],
  together: ['Together', 'grape', 'string-phone', 'Notes and pictures with everyone in the fort'],
};

// Big rooms have shelves, so nobody has to hunt. A place that is not on a shelf goes on the last one, "And there is more".
export const SHELVES = {
  wander: { 'Up, down and far away': 'spin-the-world deep-down balloon-ride quiet-safari echo-cave penguin-post treasure-island', 'Out in space': 'night-sky planet-parade rocket-yard moon-walk', 'Long ago': 'time-train dino-dig', 'Just outside': 'grow-a-garden under-the-lawn say-hello' },
  wonder: { 'Read and find out': 'rabbit-hole story-nook big-shelf big-quiz', 'Try it and see': 'sandbox marble-run weather-machine bubble-lab rainbow-room magnet-mess bright-sparks mind-the-gap sink-or-float wobbly-waves', 'Look inside': 'how-it-works tiny-zoo body-works bug-hotel', 'Words, numbers and secrets': 'word-soup story-dice rhyme-machine frog-sums pizza-pieces corner-shop clock-shop secret-codes turtle-trail' },
  play: { 'Run, jump and whoosh': 'arcade sock-jump doodle-sled type-comets kite-day bathtub-racers snowball-fort mattress-olympics', 'Take aim': 'pillow-golf penguin-bowling gone-fishing cake-defence', 'Think about it': 'puzzle-drawer table-top hedge-maze look-closely tidy-up drip-drop who-ate-it locked-wardrobe squeeze-by button-box robot-butler', "Let's pretend": 'dress-up bunny-bakery potion-pot teddy-hospital monster-salon ice-cream-van little-airport muddy-farm raise-a-dragon rescue-squad', 'Set it up, set it off': 'domino-day train-set magic-hat game-box' },
  make: { 'Draw and paint': 'crayon-box draw-with-me pixel-patch round-and-round potato-prints', 'Films and stories': 'flipbook comic-maker puppet-show stop-motion', 'Make a noise': 'song-maker beat-box floor-piano', 'Build a world': 'my-den little-town fish-tank my-page monster-maker pinball-maker toy-box', 'Fold, thread and stick': 'paper-folds bead-shop badge-workshop card-post' },
};
export function shelves(wing, sites) {
  const left = new Map(sites.filter((s) => s.wing === wing).map((s) => [s.id, s])), out = Object.entries(SHELVES[wing] ?? {}).map(([name, ids]) => [name, ids.split(' ').map((id) => { const s = left.get(id); left.delete(id); return s; }).filter(Boolean)]).filter(([, l]) => l.length);
  if (left.size) out.push([out.length ? 'And there is more' : '', [...left.values()]]);
  return out;
}
