// Recorded pieces, where a recording beats the synthesiser. File names live next to this file, in takes/.
// Songs: id -> { file, loop: [start, end] in seconds }. Effects: name -> list of files, picked at random.
export const SONGS = {
  fort: { file: 'fort.mp3', loop: [31.350, 74.023] },
  wander: { file: 'wander.mp3', loop: [12.700, 77.316] },
  wonder: { file: 'wonder.mp3', loop: [30.190, 74.075] },
  arcade: { file: 'arcade.mp3', loop: [11.190, 76.275] },
  together: { file: 'together.mp3', loop: [4.490, 75.601] },
  space: { file: 'space.mp3', loop: [16.500, 64.500] },
  story: { file: 'story.mp3', loop: [34.500, 74.500] },
  puzzle: { file: 'puzzle.mp3', loop: [19.310, 59.731] },
  race: { file: 'race.mp3', loop: [1.690, 78.490] },
  goodnight: { file: 'goodnight.mp3', loop: [10.320, 59.971] },
}; // play, make, deep and dino sound better on the synthesiser
export const EFFECTS = {};
export const LOOPS = new Set(['waves', 'rain', 'fire', 'crickets', 'wind', 'forest', 'underwater', 'slide-ice', 'gears', 'clock']);
