// Favourite things (56!), what we might call each other, and questions worth asking.
import { picture } from '/shared/scenery.js';
const S = (s) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const K = '#2a2440', o = 'stroke="#2a2440" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"';

export const FAVS = Object.fromEntries(Object.entries({
  // Original 28 preserved verbatim
  football: `<circle cx="24" cy="24" r="17" fill="#fff" ${o}/><path d="M24 16l8 6-3 9H19l-3-9zM24 8v8M32 22l8-3M29 31l5 7M19 31l-5 7M16 22l-8-3" fill="${K}" ${o}/>`,
  books: `<path d="M6 12q9-4 18 2 9-6 18-2v26q-9-4-18 2-9-6-18-2z" fill="#fff6e0" ${o}/><path d="M24 14v26M11 19q5-1 9 1M11 26q5-1 9 1M37 19q-5-1-9 1M37 26q-5-1-9 1" fill="none" ${o}/>`,
  tea: `<path d="M8 18h26v12q0 10-13 10T8 30z" fill="#e4572e" ${o}/><path d="M34 21q8-1 8 5t-9 6" fill="none" ${o}/><path d="M15 13q-3-4 0-7M24 13q-3-4 0-7" fill="none" ${o}/>`,
  music: `<path d="M18 36V11l20-5v25" fill="none" ${o}/><circle cx="13" cy="36" r="6" fill="#7a62d0" ${o}/><circle cx="33" cy="31" r="6" fill="#7a62d0" ${o}/>`,
  guitar: `<path d="M28 20l12-13 3 3-12 13" fill="#c98a3c" ${o}/><path d="M29 19q6 4 1 10-2 2-3 6-3 8-12 6T7 28q0-7 7-8 4-1 6-3 5-3 9 2z" fill="#e8883a" ${o}/><circle cx="20" cy="29" r="4" fill="${K}"/>`,
  bikes: `<circle cx="12" cy="31" r="9" fill="#fff8" ${o}/><circle cx="36" cy="31" r="9" fill="#fff8" ${o}/><path d="M12 31l8-14h11l5 14M20 17l5 14 6-14M25 31H12M17 13h6M31 17l-1-6h5" fill="none" ${o}/>`,
  gardens: `<path d="M24 44V26M24 38q-9 0-10-8 9 0 10 8zM24 36q9 0 10-8-9 0-10 8z" fill="#5fae5a" ${o}/><g fill="#ff7fa8" ${o}><circle cx="24" cy="8" r="5"/><circle cx="32" cy="14" r="5"/><circle cx="29" cy="23" r="5"/><circle cx="19" cy="23" r="5"/><circle cx="16" cy="14" r="5"/></g><circle cx="24" cy="16" r="5" fill="#ffd23f"/>`,
  cake: `<path d="M7 26h34v16H7z" fill="#f6c9a0" ${o}/><path d="M7 26q0-7 6-7h22q6 0 6 7-4 6-8 0-5 6-9 0-5 6-9 0-4 6-8 0z" fill="#ff8fb4" ${o}/><path d="M24 19v-8" ${o}/><path d="M24 3q5 5 0 8-5-3 0-8z" fill="#ffd23f"/>`,
  pizza: `<path d="M6 11q18-9 36 0L24 44z" fill="#ffd05a" ${o}/><path d="M6 11q18-9 36 0l-2 5q-16-7-32 0z" fill="#d98a3c" ${o}/><g fill="#e4422e"><circle cx="18" cy="21" r="3.500"/><circle cx="29" cy="22" r="3.500"/><circle cx="24" cy="31" r="3.500"/></g>`,
  games: `<path d="M13 15h22q9 0 10 14t-7 10q-4-2-7-7H17q-3 5-7 7-8 2-7-10t10-14z" fill="#4a86e0" ${o}/><path d="M15 21v8M11 25h8" ${o}/><circle cx="32" cy="22" r="2.500" fill="#fff"/><circle cx="36" cy="27" r="2.500" fill="#ffd23f"/>`,
  painting: `<path d="M24 7c12 0 19 7 19 16 0 7-6 7-10 7s-5 3-3 6-1 6-6 6C13 42 5 34 5 24S13 7 24 7z" fill="#f0dcb8" ${o}/><circle cx="16" cy="18" r="3.500" fill="#e4572e"/><circle cx="27" cy="14" r="3.500" fill="#ffd23f"/><circle cx="36" cy="21" r="3.500" fill="#5fae5a"/><circle cx="14" cy="29" r="3.500" fill="#4a86e0"/>`,
  photos: `<path d="M5 15h9l4-6h12l4 6h9v24H5z" fill="#6a5a8a" ${o}/><circle cx="24" cy="26" r="9" fill="#cfe8ff" ${o}/><circle cx="24" cy="26" r="4" fill="${K}"/>`,
  boats: `<path d="M22 6v24H7zM25 11l15 19H25z" fill="#fff" ${o}/><path d="M5 33h38l-6 9H11z" fill="#e4572e" ${o}/>`,
  camping: `<path d="M24 9L4 40h40z" fill="#f0a52e" ${o}/><path d="M24 17l-9 23h18z" fill="#5a3a24"/><path d="M24 9V4" ${o}/>`,
  cars: `<path d="M4 29q0-6 7-6l5-9h16l6 9q6 1 6 7v6H4z" fill="#e4422e" ${o}/><path d="M18 17h5v6h-8zM26 17h5l3 6h-8z" fill="#cfe8ff"/><circle cx="14" cy="36" r="5" fill="${K}"/><circle cx="35" cy="36" r="5" fill="${K}"/>`,
  trains: `<rect x="9" y="6" width="30" height="31" rx="8" fill="#3f9a6a" ${o}/><path d="M14 12h20v10H14z" fill="#cfe8ff"/><circle cx="16" cy="30" r="3" fill="#ffd23f"/><circle cx="32" cy="30" r="3" fill="#ffd23f"/><path d="M14 38l-5 6M34 38l5 6M12 42h24" ${o}/>`,
  knitting: `<circle cx="22" cy="28" r="14" fill="#e07ab0" ${o}/><path d="M10 24q12-4 22 12M13 18q14 0 20 16M9 32q9 0 14 10M30 18L43 5M34 20l10-9" fill="none" ${o}/>`,
  telly: `<rect x="4" y="12" width="40" height="26" rx="5" fill="#3a3a52" ${o}/><rect x="9" y="17" width="30" height="16" rx="2" fill="#8fe0f0"/><path d="M17 5l7 7 7-7M14 43h20" fill="none" ${o}/>`,
  stars: `<path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="#ffd23f" ${o}/>`,
  swimming: `<circle cx="33" cy="16" r="6" fill="#d9a074" ${o}/><path d="M8 26l12-10 9 10" fill="none" stroke="#d9a074" stroke-width="6" stroke-linecap="round"/><path d="M3 31q5-5 10 0t11 0 11 0 10 0M3 40q5-5 10 0t11 0 11 0 10 0" fill="none" stroke="#3a9ad8" stroke-width="4" stroke-linecap="round"/>`,
  running: `<path d="M5 20q7 4 11-6l8 6q3 7 18 9 3 8-2 9H8q-5 0-3-18z" fill="#4ac07a" ${o}/><path d="M5 37h38" stroke="#fff" stroke-width="4"/><path d="M20 21l4-4M25 25l4-4" ${o}/>`,
  noodles: `<path d="M5 24h38q-2 17-19 17T5 24z" fill="#e4572e" ${o}/><path d="M11 24q0-9 5-9t4 9q0-9 5-9t4 9q0-9 5-9t3 9" fill="none" stroke="#ffd98a" stroke-width="4"/><path d="M26 16L38 3M32 17L44 7" ${o}/>`,
  strawberries: `<path d="M24 14c12-6 20 2 15 13-3 8-9 14-15 17-6-3-12-9-15-17-5-11 3-19 15-13z" fill="#e8344e" ${o}/><path d="M24 14l-9-5 7 0 2-6 2 6 7 0z" fill="#5fae5a" ${o}/><g fill="#ffe08a"><circle cx="17" cy="23" r="1.600"/><circle cx="25" cy="22" r="1.600"/><circle cx="32" cy="25" r="1.600"/><circle cx="21" cy="31" r="1.600"/><circle cx="28" cy="33" r="1.600"/></g>`,
  mending: `<path d="M28 22L10 41l-4-4 18-19" fill="#c98a3c" ${o}/><path d="M22 10q8-7 17 1l4 4-6 7-5-4-4 4-7-7z" fill="#9aa4b8" ${o}/>`,
  sleeping: `<path d="M33 29A15 15 0 1 1 19 8a13 13 0 0 0 14 21z" fill="#ffe27a" ${o}/><path d="M31 8h8l-8 9h8M40 21h5l-5 6h5" fill="none" ${o}/>`,
  planes: `<path d="M44 5L4 22l12 5 4 14 7-10 11 7z" fill="#fff" ${o}/><path d="M44 5L16 27" ${o}/>`,
  dancing: `<circle cx="26" cy="8" r="5" fill="#c68a5c" ${o}/><path d="M26 14l-2 10-8 9h18l-6-9 1-9M24 17l-11-5M28 17l10-7M20 33l-3 11M29 33l7 9" fill="#e07ab0" ${o}/>`,
  dinosaurs: `<path d="M5 38q3-20 17-20 0-10 10-11 12-1 11 7l-11 3q4 7 0 16v7h-6l-1-7h-7l-1 7h-6l-2-8q-1 3-4 6z" fill="#6abf5a" ${o}/><circle cx="35" cy="11" r="2" fill="${K}"/>`,
  // 28 new favourites!
  baking: `<path d="M12 24h24v16H12z" fill="#f6c9a0" ${o}/><path d="M10 24q0-14 14-14t14 14z" fill="#fff" ${o}/><circle cx="24" cy="10" r="3" fill="#e4422e"/>`,
  chess: `<path d="M16 40h16l-3-16h-10z" fill="#4a4f66" ${o}/><circle cx="24" cy="16" r="7" fill="#ffd23f" ${o}/><path d="M24 5v5M21 7h6" ${o}/>`,
  puzzles: `<rect x="10" y="10" width="28" height="28" rx="4" fill="#4ac0e8" ${o}/><circle cx="24" cy="10" r="5" fill="#4ac0e8" ${o}/><circle cx="38" cy="24" r="5" fill="#4ac0e8" ${o}/>`,
  rockets: `<path d="M24 4c9 8 10 20 8 30H16c-2-10-1-22 8-30z" fill="#fff" ${o}/><circle cx="24" cy="18" r="5" fill="#4ac0e8" ${o}/><path d="M16 28l-8 10h8M32 28l8 10h-8" fill="#e4572e" ${o}/>`,
  skating: `<rect x="6" y="24" width="36" height="9" rx="4" fill="#ff6b9d" ${o}/><circle cx="14" cy="36" r="4.5" fill="#ffd23f" ${o}/><circle cx="34" cy="36" r="4.5" fill="#ffd23f" ${o}/>`,
  kites: `<path d="M24 5l13 15-13 18-13-18z" fill="#ffd23f" ${o}/><path d="M24 38q6 4 2 8" fill="none" ${o}/>`,
  robots: `<rect x="10" y="14" width="28" height="24" rx="6" fill="#8ad8f0" ${o}/><path d="M24 14V7" ${o}/><circle cx="24" cy="6" r="3" fill="#ff5a7a"/><circle cx="18" cy="24" r="3" fill="${K}"/><circle cx="30" cy="24" r="3" fill="${K}"/>`,
  magic: `<path d="M10 38l20-20" ${o}/><path d="M32 6l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffd23f" ${o}/>`,
  bubbles: `<circle cx="18" cy="28" r="10" fill="#bfeaff" ${o}/><circle cx="32" cy="18" r="7" fill="#d8f4ff" ${o}/><circle cx="33" cy="34" r="5" fill="#e8f8ff" ${o}/>`,
  rainbows: `<path d="M6 34a18 18 0 0 1 36 0" fill="none" stroke="#e4422e" stroke-width="4"/><path d="M10 34a14 14 0 0 1 28 0" fill="none" stroke="#ffd23f" stroke-width="4"/><path d="M14 34a10 10 0 0 1 20 0" fill="none" stroke="#4ac0e8" stroke-width="4"/>`,
  pancakes: `<ellipse cx="24" cy="34" rx="16" ry="6" fill="#e8a450" ${o}/><ellipse cx="24" cy="28" rx="16" ry="6" fill="#f0b860" ${o}/><ellipse cx="24" cy="22" rx="16" ry="6" fill="#ffd27a" ${o}/><rect x="20" y="17" width="8" height="5" rx="1" fill="#fff3b0" ${o}/>`,
  cocoa: `<path d="M10 18h24v15q0 8-12 8T10 33z" fill="#8a5234" ${o}/><path d="M34 21q7 0 7 5t-7 5" fill="none" ${o}/><circle cx="17" cy="18" r="3.5" fill="#fff"/><circle cx="25" cy="18" r="3.5" fill="#fff"/>`,
  climbing: `<path d="M4 40L18 12l10 16 6-10 10 22z" fill="#7a8ac0" ${o}/><path d="M18 12l-5 10 5-2 5 2z" fill="#fff"/>`,
  birdwatching: `<circle cx="15" cy="26" r="10" fill="#4a5a78" ${o}/><circle cx="33" cy="26" r="10" fill="#4a5a78" ${o}/><circle cx="15" cy="26" r="5" fill="#8ad8ff"/><circle cx="33" cy="26" r="5" fill="#8ad8ff"/>`,
  lego: `<rect x="8" y="18" width="32" height="20" rx="3" fill="#e4422e" ${o}/><rect x="12" y="12" width="8" height="6" fill="#e4422e" ${o}/><rect x="28" y="12" width="8" height="6" fill="#e4422e" ${o}/>`,
  singing: `<circle cx="24" cy="16" r="9" fill="#9aa4b8" ${o}/><rect x="20" y="25" width="8" height="16" rx="3" fill="#3a3a52" ${o}/>`,
  drums: `<ellipse cx="24" cy="18" rx="16" ry="7" fill="#fff6e0" ${o}/><path d="M8 18v16a16 7 0 0 0 32 0V18" fill="#e4572e" ${o}/>`,
  piano: `<rect x="6" y="12" width="36" height="24" rx="4" fill="#fff" ${o}/><path d="M15 12v24M24 12v24M33 12v24" ${o}/><rect x="12" y="12" width="6" height="14" fill="${K}"/><rect x="21" y="12" width="6" height="14" fill="${K}"/><rect x="30" y="12" width="6" height="14" fill="${K}"/>`,
  comics: `<path d="M6 12h36v20H22l-8 8v-8H6z" fill="#ffd23f" ${o}/><path d="M14 20h20M14 26h12" ${o}/>`,
  science: `<path d="M19 8h10v10l10 18q2 4-3 4H12q-5 0-3-4l10-18z" fill="#7ae8c8" ${o}/>`,
  chess2: `<circle cx="24" cy="24" r="16" fill="#ffd23f" ${o}/><circle cx="18" cy="20" r="2.5" fill="${K}"/><circle cx="30" cy="20" r="2.5" fill="${K}"/><path d="M16 29q8 7 16 0" fill="none" ${o}/>`,
  origami: `<path d="M6 34l18-24 18 14-14 4 8 10-16-6z" fill="#ff9ad0" ${o}/>`,
  fishing: `<path d="M8 38Q18 12 36 10" fill="none" ${o}/><path d="M36 10v22q0 6-6 6" fill="none" ${o}/><circle cx="30" cy="36" r="4" fill="#4ac0e8" ${o}/>`,
  scooters: `<path d="M10 34h24l4-22h6" fill="none" ${o}/><circle cx="12" cy="38" r="5" fill="#e4572e" ${o}/><circle cx="34" cy="38" r="5" fill="#e4572e" ${o}/>`,
  clouds: `<g fill="#fff" ${o}><circle cx="16" cy="28" r="9"/><circle cx="26" cy="22" r="11"/><circle cx="35" cy="29" r="8"/></g>`,
  snow: `<path d="M24 6v36M6 24h36M11 11l26 26M37 11L11 37" stroke="#5aa8e8" stroke-width="3.5" stroke-linecap="round"/>`,
  blankets: `<path d="M6 38L24 10l18 28z" fill="#8a5ad0" ${o}/><path d="M17 38l7-14 7 14z" fill="#ffd23f"/>`,
  hugs: `<path d="M24 41C4 26 12 8 24 18 36 8 44 26 24 41z" fill="#ff5a7a" ${o}/>`,
}).map(([k, v]) => [k, S(v)]));

const cache = {};
export const fav = (k) => (FAVS[k] ? cache[k] ??= picture(FAVS[k], 120) : null);

export const CALLED = [
  'Me', 'Mum', 'Mummy', 'Mam', 'Mama', 'Dad', 'Daddy', 'Papa', 'Baba', 'Brother', 'Sister', 'Twin',
  'Granny', 'Nana', 'Grandma', 'Grandad', 'Grandpa', 'Oma', 'Opa', 'Nanny', 'Pop',
  'Auntie', 'Uncle', 'Cousin', 'Step-mum', 'Step-dad', 'Step-sister', 'Step-brother',
  'Foster mum', 'Foster dad', 'Foster brother', 'Foster sister', 'Birth mum', 'Birth dad',
  'Carer', 'Best friend', 'Friend', 'Godparent', 'Neighbour', 'Teacher', 'Somebody special',
];
export const PETCALLED = ['My cat', 'My dog', 'Our pet', 'Best friend', 'The boss', 'My baby', 'Guard', "Granny's pet", 'Fluffball', 'Adventure pal', 'Snack thief', 'Sleepyhead'];
export const SAYINGS = [
  'Shoes on, everybody.', 'Just five more minutes.', 'Who wants toast?', 'It will be fine, you will see.',
  'Mind the step.', 'Is that my jumper?', 'One more chapter.', 'Have you got your coat?',
  'Time for a picnic!', 'Look at that cloud!', 'Let us build a fort!', 'Has anyone seen my glasses?',
  'Race you to the corner!', 'That deserves a biscuit.', 'Wait till you hear this joke!', 'Put the kettle on!',
];
export const PETSAYS = [
  'Feed me.', 'Is it walk time?', 'I live here. You just visit.', 'What is in that bag?',
  'Throw the ball again!', 'This sunbeam is mine.', 'Did somebody say cheese?', 'Scratch behind my ears!',
];
export const ASKS = [
  'What was your favourite game when you were seven?', 'What did your bedroom look like when you were small?',
  'What is the naughtiest thing you ever did?', 'What did you want to be when you grew up?',
  'What food could you eat every single day?', 'What was the best day you ever had?',
  'What makes you laugh until you cry?', 'What were you scared of when you were little?',
  'Who was your best friend at school?', 'What is the furthest you have ever been from home?',
  'What song do you know all the words to?', 'What is your best memory of snow?',
  'What did you do the day we met?', 'What smell reminds you of home?',
  'What are you really good at?', 'What would you do with a whole day off?',
  'What is the oldest thing you own?', 'What is the silliest thing you have ever worn?',
  'What was your first job?', 'If you were an animal, which one would you be?',
  'What is something kind that somebody did for you?', 'What do you like best about our family?',
  'What did you have for pudding when you were small?', 'What is a word that you say in a funny way?',
  'What would you put on top of a very big cake?', 'What is the best present you ever gave somebody?',
  'What sound do you love?', 'Where do you go to be quiet?',
  'What did you get told off for at school?', 'What have you always wanted to learn?',
  'What is your favourite place in the whole world?', 'What do you think about just before you fall asleep?',
  'Which day would you like to do again?', 'What is something that you made yourself?',
  'Who taught you to cook, and what was the first thing?', 'What should everybody try at least once?',
  'What superpower would you pick for one afternoon?', 'What was the funniest pet you ever met?',
  'If you built a treehouse, what would go inside?', 'What makes a rainy day feel cosy?',
];
export const PETASKS = [
  'What is their favourite place to sleep?', 'What is the naughtiest thing they ever ate?',
  'How did they come to live with you?', 'What are they secretly afraid of?',
  'What would they say if they could talk?', 'What is their best trick?',
  'What is their very favourite snack?', 'Who in the family do they follow most?',
];
