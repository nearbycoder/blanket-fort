// Wind Chime Workshop — 6 craft materials, 4 musical tunings, wooden tops, beads, sun-catchers & porch skies

export const MATERIALS = [
  { id: 'bamboo', name: 'Bamboo', color: '#d9b574', hi: '#f2dfb0', lo: '#8c6b34', shape: 'bamboo', timbre: 'wood' },
  { id: 'brass', name: 'Brass Tube', color: '#eab74d', hi: '#fff0a8', lo: '#966516', shape: 'tube', timbre: 'brass' },
  { id: 'seaglass', name: 'Sea Glass', color: '#6fd9cf', hi: '#c9fff9', lo: '#2b8a82', shape: 'glass', timbre: 'glass' },
  { id: 'silver', name: 'Silver Bell', color: '#d4dfed', hi: '#ffffff', lo: '#6d7f99', shape: 'bell', timbre: 'bell' },
  { id: 'ceramic', name: 'Ceramic Star', color: '#e6846c', hi: '#ffc6b5', lo: '#943c29', shape: 'star', timbre: 'ceramic' },
  { id: 'driftwood', name: 'Driftwood', color: '#a89482', hi: '#d6c8bc', lo: '#5e4e41', shape: 'drift', timbre: 'drift' },
];
export const MATERIAL_MAP = Object.fromEntries(MATERIALS.map((m) => [m.id, m]));

// MIDI note pools for 4 tunings (spanning 9 notes from low to high)
export const TUNINGS = [
  { id: 'pentatonic', name: 'Pentatonic', notes: [60, 62, 64, 67, 69, 72, 74, 76, 79] }, // C major pentatonic
  { id: 'major', name: 'Sunny Major', notes: [60, 62, 64, 65, 67, 69, 71, 72, 76] },
  { id: 'dreamy', name: 'Dreamy Lydian', notes: [62, 64, 66, 68, 69, 71, 73, 76, 78] },
  { id: 'rainforest', name: 'Rainforest', notes: [57, 60, 62, 64, 67, 69, 72, 74, 76] }, // A minor pentatonic
];
export const TUNING_MAP = Object.fromEntries(TUNINGS.map((t) => [t.id, t]));

export const TOPS = [
  { id: 'driftwood', name: 'Driftwood Branch', color: '#8f623e', hi: '#ba8b63' },
  { id: 'ring', name: 'Carved Cedar Ring', color: '#a35e34', hi: '#d48d5d' },
  { id: 'moon', name: 'Crescent Moon', color: '#e3b859', hi: '#fff0ad' },
  { id: 'arch', name: 'Garden Arch', color: '#6b855c', hi: '#9fc28c' },
  { id: 'star', name: 'Painted Star Bar', color: '#4c679c', hi: '#8ca9e0' },
];
export const TOP_MAP = Object.fromEntries(TOPS.map((t) => [t.id, t]));

export const BEAD_PALETTES = [
  { id: 'sea', name: 'Seafoam', colors: ['#72e3d8', '#3f9fdc', '#fff5d6', '#94f2b8'] },
  { id: 'sunset', name: 'Sunset', colors: ['#ff8a5b', '#ffd369', '#f26a8d', '#fff0c4'] },
  { id: 'forest', name: 'Woodland', colors: ['#6eb863', '#c99755', '#e8df9e', '#3d7d4c'] },
  { id: 'prism', name: 'Rainbow', colors: ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#b983ff'] },
  { id: 'pearl', name: 'Moon Pearl', colors: ['#ffffff', '#dce8ff', '#ffe6f2', '#e8d9ff'] },
  { id: 'none', name: 'No Beads', colors: [] },
];
export const BEAD_MAP = Object.fromEntries(BEAD_PALETTES.map((b) => [b.id, b]));

export const CATCHERS = [
  { id: 'prism', name: 'Sun Prism', color: '#9cf5ff' },
  { id: 'moon', name: 'Brass Moon', color: '#ffd966' },
  { id: 'leaf', name: 'Maple Leaf', color: '#e87848' },
  { id: 'star', name: 'Crystal Star', color: '#ffb8e0' },
  { id: 'shell', name: 'Sea Shell', color: '#fff0d6' },
  { id: 'heart', name: 'Glass Heart', color: '#ff7d9e' },
];
export const CATCHER_MAP = Object.fromEntries(CATCHERS.map((c) => [c.id, c]));

export const SKIES = [
  { id: 'porch', name: 'Morning Porch', top: '#4f8db8', mid: '#8cc9de', bot: '#d9f0e8', stars: false },
  { id: 'sunset', name: 'Golden Sunset', top: '#473669', mid: '#c76868', bot: '#f5b873', stars: false },
  { id: 'twilight', name: 'Starry Porch', top: '#131d3b', mid: '#233a63', bot: '#3e5c82', stars: true },
  { id: 'garden', name: 'Misty Garden', top: '#315759', mid: '#5d8f85', bot: '#a9ccb8', stars: false },
];
export const SKY_MAP = Object.fromEntries(SKIES.map((s) => [s.id, s]));

export function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}
