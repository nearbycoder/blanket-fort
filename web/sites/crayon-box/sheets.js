import { MORE } from './more.js';
import { EXTRA_SHEETS } from './extra-sheets.js';
// Colouring sheets: thick lines on a 900 by 620 page (48 sheets across 8 categories).
const L = (s) => `<svg viewBox="0 0 900 620" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#20223a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>`, E = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#20223a"/>`;
export const SHEETS = {
  Whale: L(`<path d="M120 330C130 180 330 130 480 180c120 40 170 130 250 120l70-90q30 70-10 130-10 60-80 70c-60 110-230 160-390 120C200 500 116 440 120 330z"/><path d="M130 370c120 70 330 90 560 50M200 412l10 60M270 434l6 66M350 446v70M430 448l-4 68M510 440l-10 62"/>${E(230, 300)}<path d="M168 356q30 26 66 10M330 150c-10-50 10-80 40-90M330 150c0-50-30-80-70-80M430 330q50 60 120 50-20-70-70-90"/><path d="M60 560q40-30 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0"/>`),
  Rocket: L(`<path d="M450 60c90 70 120 190 110 320H340C330 250 360 130 450 60zM340 300l-90 90v110l100-60M560 300l90 90v110l-100-60M380 380v60h140v-60M400 440l-30 60 40-10 40 80 40-80 40 10-30-60"/><circle cx="450" cy="230" r="46"/><circle cx="450" cy="230" r="28"/><path d="M372 160h156M350 330h200"/><path d="M140 130l12 26 28 4-20 20 5 28-25-14-25 14 5-28-20-20 28-4zM740 120l12 26 28 4-20 20 5 28-25-14-25 14 5-28-20-20 28-4z"/><circle cx="150" cy="440" r="60"/><path d="M70 470q90 20 170-50M740 400a60 60 0 1 0 50 90 50 50 0 0 1-50-90z"/>`),
  Castle: L(`<path d="M250 560V300h400v260M160 560V220h120v340M620 560V220h120v340M140 220h160L220 90zM600 220h160L680 90zM220 90V50l50 18-50 16M680 90V50l50 18-50 16M250 300v-40h50v30h60v-30h60v30h60v-30h60v30h60v-30h50v40"/><path d="M390 560v-90a60 60 0 0 1 120 0v90M450 412v148M200 300h40v60h-40zM660 300h40v60h-40zM310 350h50v60h-50zM540 350h50v60h-50z"/><path d="M40 560h820M60 180c0-40 60-40 60 0 30-10 40 40 0 40H50c-30 0-30-40 10-40zM790 150c0-30 50-30 50 0 26 0 26 34 0 34h-60c-24 0-24-34 10-34z"/>`),
  Butterfly: L(`<path d="M450 180c14 0 24 40 24 150s-10 160-24 160-24-50-24-160 10-150 24-150zM440 180c-10-60-50-90-90-90M460 180c10-60 50-90 90-90"/><path d="M426 280C340 100 120 90 110 220c-10 120 180 130 316 100zM474 280c86-180 306-190 316-60 10 120-180 130-316 100zM428 370c-120-10-240 60-210 150 30 80 190 20 214-90zM472 370c120-10 240 60 210 150-30 80-190 20-214-90z"/><circle cx="230" cy="210" r="46"/><circle cx="670" cy="210" r="46"/><circle cx="330" cy="260" r="22"/><circle cx="570" cy="260" r="22"/><circle cx="310" cy="470" r="34"/><circle cx="590" cy="470" r="34"/>`),
  Dinosaur: L(`<path d="M160 180c0-70 130-90 170-20 30 60 30 120 80 150 120-30 220 0 270 70 60 60 120 60 150 30-20 90-110 120-190 90l10 70h-80l-20-70H390l-20 70h-80l10-110c-40-60-40-140-50-200-50 10-90-20-90-80z"/>${E(230, 160)}<path d="M176 208q30 14 60 6M330 160l30-26 8 40 40-10-6 44 44 4-20 40M480 300l24-40 26 38 34-28 14 44 40-16 4 46M430 400q60 30 130 10"/><path d="M40 580h820M90 580l20-50 20 50M780 580l20-60 24 60"/>`),
  Cake: L(`<path d="M220 560V400h460v160zM290 400V260h320v140zM350 260V160h200v100zM160 560h580"/><path d="M220 440q30 40 58 0t58 0 58 0 58 0 58 0 58 0 58 0 54 0M290 296q26 34 54 0t54 0 54 0 54 0 54 0 50 0M350 190q24 28 50 0t50 0 50 0 50 0M400 160v-50M450 160v-60M500 160v-50"/><path d="M400 110q-16-20 0-40 16 20 0 40zM450 100q-16-20 0-40 16 20 0 40zM500 110q-16-20 0-40 16 20 0 40z"/><circle cx="280" cy="510" r="16"/><circle cx="370" cy="510" r="16"/><circle cx="450" cy="510" r="16"/><circle cx="530" cy="510" r="16"/><circle cx="620" cy="510" r="16"/><circle cx="360" cy="350" r="14"/><circle cx="450" cy="350" r="14"/><circle cx="540" cy="350" r="14"/>`),
  ...MORE,
  ...EXTRA_SHEETS,
};

export const SHEET_CATS = [
  { id: 'animals', label: 'Animals', items: ['Owl', 'Cat', 'Dog', 'Bunny', 'Elephant', 'Penguin'] },
  { id: 'ocean', label: 'Ocean', items: ['Whale', 'Octopus', 'Sea turtle', 'Submarine', 'Mermaid', 'Crab'] },
  { id: 'nature', label: 'Nature', items: ['Butterfly', 'Garden bee', 'Treehouse', 'Mushroom house', 'Rainbow valley', 'Snail'] },
  { id: 'space', label: 'Space', items: ['Rocket', 'Robot', 'Astronaut', 'Flying saucer', 'Solar system', 'Moon cat'] },
  { id: 'fantasy', label: 'Fantasy', items: ['Castle', 'Dragon', 'Dinosaur', 'Unicorn', 'Pirate ship', 'Wizard hat'] },
  { id: 'vehicles', label: 'Vehicles', items: ['Hot-air balloon', 'Train', 'Fire engine', 'Sailboat', 'Biplane', 'Tractor'] },
  { id: 'food', label: 'Food', items: ['Cake', 'Sundae', 'Pizza', 'Cupcake', 'Teapot', 'Fruit basket'] },
  { id: 'seasons', label: 'Seasons & Patterns', items: ['Kaleidoscope', 'Snowman', 'Scarecrow', 'Sandcastle', 'Mandala', 'Patchwork quilt'] },
];
