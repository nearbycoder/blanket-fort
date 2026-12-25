// Tunes that belong to everybody: folk songs, classical gems, seasonal favourites, and Blanket Fort originals.
// Letters are notes: c to b is the middle octave, C to B the one above, _c to _b the one below, # makes it a black key.
// A number after it is how many beats it lasts (one if there is none). r is a rest, and | is only there for reading.
import { MORE_SONGS } from './songs-more.js';

export const CATEGORIES = [
  ['all', 'All'],
  ['nursery', 'Nursery'],
  ['folk', 'Folk & World'],
  ['classical', 'Classical'],
  ['holiday', 'Seasonal'],
  ['fort', 'Fort Originals'],
];

const BASE_SONGS = [
  { id: 'buns', cat: 'nursery', name: 'Hot Cross Buns', hard: 1, bpm: 92, bar: 4, about: 'What bakers used to shout in the street.', n: 'e d c2 | e d c2 | c.5 c.5 c.5 c.5 d.5 d.5 d.5 d.5 | e d c2' },
  { id: 'mary', cat: 'nursery', name: 'Mary Had a Little Lamb', hard: 1, bpm: 104, bar: 4, about: 'There really was a Mary, and she did take a lamb to school.', n: 'e d c d | e e e2 | d d d2 | e g g2 | e d c d | e e e e | d d e d | c4' },
  { id: 'twinkle', cat: 'nursery', name: 'Twinkle Twinkle', hard: 1, bpm: 96, bar: 4, about: 'The tune is an old French one. The star came later.', n: 'c c g g | a a g2 | f f e e | d d c2 | g g f f | e e d2 | g g f f | e e d2 | c c g g | a a g2 | f f e e | d d c2' },
  { id: 'clair', cat: 'nursery', name: 'Au Clair de la Lune', hard: 1, bpm: 100, bar: 4, about: 'French for "by the light of the moon".', n: 'c c c d | e2 d2 | c e d d | c4 | c c c d | e2 d2 | c e d d | c4 | d d d d | _a2 _a2 | d c _b _a | _g4 | c c c d | e2 d2 | c e d d | c4' },
  { id: 'london', cat: 'nursery', name: 'London Bridge', hard: 1, bpm: 112, bar: 4, about: 'It has been falling down in this song for hundreds of years.', n: 'g1.5 a.5 g f | e f g2 | d e f2 | e f g2 | g1.5 a.5 g f | e f g2 | d2 g2 | e c3' },
  { id: 'light', cat: 'nursery', name: 'Lightly Row', hard: 1, bpm: 108, bar: 4, about: 'In Germany it is about a boy called little Hans.', n: 'g e e2 | f d d2 | c d e f | g g g2 | g e e2 | f d d2 | c e g g | c4 | d d d d | d e f2 | e e e e | e f g2 | g e e2 | f d d2 | c e g g | c4' },
  { id: 'jacques', cat: 'nursery', name: 'Frère Jacques', hard: 2, bpm: 108, bar: 4, about: 'A song for somebody who will not get out of bed.', n: 'c d e c | c d e c | e f g2 | e f g2 | g.5 a.5 g.5 f.5 e c | g.5 a.5 g.5 f.5 e c | c _g c2 | c _g c2' },
  { id: 'row', cat: 'nursery', name: 'Row, Row, Row Your Boat', hard: 2, bpm: 176, bar: 6, about: 'Start it one after another and it still fits together.', n: 'c3 c3 | c2 d e3 | e2 d e2 f | g6 | C C C g g g | e e e c c c | g2 f e2 d | c6' },
  { id: 'ode', cat: 'classical', name: 'Ode to Joy', hard: 2, bpm: 116, bar: 4, about: 'Beethoven could not hear by the time he wrote this.', n: 'e e f g | g f e d | c c d e | e1.5 d.5 d2 | e e f g | g f e d | c c d e | d1.5 c.5 c2 | d d e c | d e.5 f.5 e c | d e.5 f.5 e d | c d _g2 | e e f g | g f e d | c c d e | d1.5 c.5 c2' },
  { id: 'pont', cat: 'nursery', name: "Sur le Pont d'Avignon", hard: 2, bpm: 116, bar: 4, about: 'Everyone is dancing on a bridge in France.', n: 'c c c2 | d d d2 | e f g c | _b c d _g | c c c2 | d d d2 | e f g c | d _b c2' },
  { id: 'jingle', cat: 'holiday', name: 'Jingle Bells', hard: 2, bpm: 132, bar: 4, about: 'From 1857. It never once mentions Christmas.', n: 'e e e2 | e e e2 | e g c1.5 d.5 | e4 | f f f1.5 f.5 | f e e e.5 e.5 | e d d e | d2 g2 | e e e2 | e e e2 | e g c1.5 d.5 | e4 | f f f1.5 f.5 | f e e e.5 e.5 | g g f d | c4' },
  { id: 'oldman', cat: 'nursery', name: 'This Old Man', hard: 2, bpm: 120, bar: 4, about: 'Knick knack, paddy whack. Nobody knows why.', n: 'g e g2 | g e g2 | a g f e | d e f e.5 f.5 | g c c.5 c.5 c | c.5 d.5 e.5 f.5 g2 | g d d f | e d c2' },
  { id: 'lou', cat: 'folk', name: 'Skip to My Lou', hard: 2, bpm: 132, bar: 4, about: 'An American dancing game with no band allowed.', n: 'e e c c | e.5 e.5 e g2 | d d _b _b | d.5 d.5 d f2 | e e c c | e.5 e.5 e g2 | d e.5 f.5 e d | c2 c2' },
  { id: 'farm', cat: 'nursery', name: 'Old MacDonald', hard: 2, bpm: 126, bar: 4, about: 'Best on the cat choir.', n: 'c c c _g | _a _a _g2 | e e d d | c3 _g | c c c _g | _a _a _g2 | e e d d | c3 _g.5 _g.5 | c c c _g.5 _g.5 | c c c2 | c.5 c.5 c c.5 c.5 c | c.5 c.5 c.5 c.5 c c | c c c _g | _a _a _g2 | e e d d | c4' },
  { id: 'weasel', cat: 'nursery', name: 'Pop Goes the Weasel', hard: 2, bpm: 200, bar: 6, about: 'You are allowed to jump at the pop.', n: 'c2 c d2 d | e g e c3 | c2 c d2 d | e3 c3 | c2 c d2 d | e g e c3 | a3 d2 f | e3 c3' },
  { id: 'king', cat: 'holiday', name: 'Good King Wenceslas', hard: 2, bpm: 126, bar: 4, about: 'The tune was a song about spring, printed in 1582.', n: 'c c c d | c c _g2 | _a _g _a _b | c2 c2 | c c c d | c c _g2 | _a _g _a _b | c2 c2 | g f e d | e d c2 | _a _g _a _b | c2 c2 | _g _g _a _b | c c d2 | g f e d | c2 f2 | c4' },
  { id: 'yankee', cat: 'folk', name: 'Yankee Doodle', hard: 3, bpm: 144, bar: 4, about: 'He stuck a feather in his hat and called it macaroni.', n: 'c c d e | c e d _g | c c d e | c2 _b2 | c c d e | f e d c | _b _g _a _b | c2 c2 | _a1.5 _b.5 _a _g | _a _b c2 | _g1.5 _a.5 _g _f | _e2 _g2 | _a1.5 _b.5 _a _g | _a _b c _a | _g c _b d | c2 c2' },
  { id: 'grace', cat: 'folk', name: 'Amazing Grace', hard: 3, bpm: 88, bar: 3, up: 1, about: 'Often played on the bagpipes.', n: '_g | c2 e.5 c.5 | e2 d | c2 _a | _g2 _g | c2 e.5 c.5 | e2 d | g5 e | g2 e.5 c.5 | e2 d | c2 _a | _g2 _g | c2 e.5 c.5 | e2 d | c5' },
  { id: 'brahms', cat: 'classical', name: "Brahms' Lullaby", hard: 3, bpm: 78, bar: 3, up: 1, about: 'Written in 1868 for a friend who had a new baby.', n: 'e.5 e.5 | g1.5 e.5 e | g2 e.5 g.5 | C b1.5 a.5 | a g d.5 e.5 | f d d.5 e.5 | f2 d.5 f.5 | b.5 a.5 g b | C2 c.5 c.5 | C2 a.5 f.5 | g2 e.5 c.5 | f g a | g2 c.5 c.5 | C2 a.5 f.5 | g2 e.5 c.5 | f e d | c2' },
  { id: 'spring', cat: 'classical', name: 'Spring, by Vivaldi', hard: 3, bpm: 104, bar: 4, up: 1, about: 'From The Four Seasons, 300 years old and still cheerful.', n: 'c | e e e d.5 c.5 | g3 g.5 f.5 | e e e d.5 c.5 | g3 g.5 f.5 | e f.5 g.5 f e | d3' },
  { id: 'cancan', cat: 'classical', name: 'The Can-can', hard: 3, bpm: 138, bar: 4, about: 'By Offenbach, in 1858. Kick your legs up if there is room.', n: 'c4 | d.5 f.5 e.5 d.5 g g | g.5 a.5 e.5 f.5 d d | d.5 f.5 e.5 d.5 c.5 C.5 b.5 a.5 | g.5 f.5 e.5 d.5 c2 | d.5 f.5 e.5 d.5 g g | g.5 a.5 e.5 f.5 d d | d.5 f.5 e.5 d.5 c.5 g.5 d.5 e.5 | c4' },
  { id: 'minuet', cat: 'classical', key: 'G', name: 'Minuet in G', hard: 3, bpm: 120, bar: 3, about: 'By Petzold. For years everyone thought it was by Bach.', n: 'D g.5 a.5 b.5 C.5 | D g g | E C.5 D.5 E.5 F#.5 | G g g | C D.5 C.5 b.5 a.5 | b C.5 b.5 a.5 g.5 | f# g.5 a.5 b.5 g.5 | a3 | D g.5 a.5 b.5 C.5 | D g g | E C.5 D.5 E.5 F#.5 | G g g | C D.5 C.5 b.5 a.5 | b C.5 b.5 a.5 g.5 | a b.5 a.5 g.5 f#.5 | g3' },
  { id: 'hall', cat: 'classical', key: 'Am', name: 'In the Hall of the Mountain King', hard: 3, bpm: 112, bar: 4, about: 'By Grieg, for a play full of trolls. Tiptoe, then run.', n: 'a.5 b.5 C.5 D.5 E.5 C.5 E | D#.5 b.5 D# D.5 a#.5 D | a.5 b.5 C.5 D.5 E.5 C.5 E.5 A.5 | G.5 E.5 C.5 E.5 G2' },
  { id: 'green', cat: 'folk', key: 'Am', name: 'Greensleeves', hard: 4, bpm: 150, bar: 6, up: 1, about: 'More than 400 years old. Mind the black keys.', n: 'a | C2 D E1.5 F.5 E | D2 b g1.5 a.5 b | C2 a a1.5 g#.5 a | b2 g# e2 a | C2 D E1.5 F.5 E | D2 b g1.5 a.5 b | C1.5 b.5 a g#1.5 f#.5 g# | a6 | G3 G1.5 F#.5 E | D2 b g1.5 a.5 b | C2 a a1.5 g#.5 a | b2 g# e3 | G3 G1.5 F#.5 E | D2 b g1.5 a.5 b | C1.5 b.5 a g#1.5 f#.5 g# | a6' },
  { id: 'elise', cat: 'classical', key: 'Am', name: 'Für Elise', hard: 4, bpm: 124, bar: 3, up: 1, about: 'By Beethoven. Nobody is sure who Elise was.', n: 'E.5 D#.5 | E.5 D#.5 E.5 b.5 D.5 C.5 | a r.5 c.5 e.5 a.5 | b r.5 e.5 g#.5 b.5 | C r.5 e.5 E.5 D#.5 | E.5 D#.5 E.5 b.5 D.5 C.5 | a r.5 c.5 e.5 a.5 | b r.5 e.5 C.5 b.5 | a2' },
];

export const SONGS = [...BASE_SONGS, ...MORE_SONGS];

const LIKES = {
  C: { C: 1.8, G: 1.4, F: 1.4, Am: .4 },
  G: { G: 1.8, D: 1.4, C: 1.3, Em: .4 },
  Am: { Am: 1.8, E: 1.5, G: .7, C: .4, Dm: .5 },
  Em: { Em: 1.8, G: 1.2, D: 1.2, Am: .8, C: .7 },
  Dm: { Dm: 1.8, C: 1.1, F: 1.1, Am: .9, G: .6 },
};
const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
export function read(song) { // -> { notes: [{ t, n: midi, d }], beats, chords: [name for each bar] }
  let t = 0; const notes = []; for (const w of song.n.split(/\s+/)) { if (w === '|') continue; const m = /^(_?)([a-gA-Gr])(#?)([\d.]*)$/.exec(w); if (!m) throw new Error(`${song.id}: ${w}`); const d = m[4] ? +m[4] : 1; if (m[2] !== 'r') notes.push({ t, d, n: 60 + SEMI[m[2].toLowerCase()] + (m[3] ? 1 : 0) + (m[1] ? -12 : m[2] < 'a' ? 12 : 0) }); t += d; }
  const up = song.up ?? 0, bars = Math.ceil((t - up) / song.bar - .01), chords = []; for (let b = 0; b < bars; b++) { const from = up + b * song.bar, w = Array(12).fill(0); for (const q of notes) { const o = Math.min(q.t + q.d, from + song.bar) - Math.max(q.t, from); if (o > 0) w[q.n % 12] += o + (Math.abs(q.t - from) < .01 ? .8 : 0); } let best = null, bv = -1; for (const [name, set] of Object.entries(CHORDS)) { const v = set.reduce((s, x, i) => s + w[x % 12] * (i ? 1 : 1.15), 0) + (LIKES[song.key ?? 'C']?.[name] ?? 0) + (b === bars - 1 && set[0] % 12 === notes.at(-1).n % 12 ? 3 : 0); if (v > bv) { bv = v; best = name; } } chords.push(best); }
  return { notes, beats: t, chords, up };
}
export const CHORDS = { C: [0, 4, 7], Dm: [2, 5, 9], Em: [4, 7, 11], F: [5, 9, 12], G: [7, 11, 14], Am: [9, 12, 16], D: [2, 6, 9], E: [4, 8, 11] };
