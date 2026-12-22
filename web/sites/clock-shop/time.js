// Telling the time in words, what happens in a day, and the customers. No drawing in here, so it can be checked by itself.
export const NUM = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], TENS = { 5: 'five', 10: 'ten', 20: 'twenty', 25: 'twenty-five' };
export const two = (n) => String(n).padStart(2, '0'), digital = (t) => `${Math.floor(t / 60) % 12 || 12}:${two(t % 60)}`, long24 = (t) => `${two(Math.floor(t / 60) % 24)}:${two(t % 60)}`;
export function words(t) { const H = Math.floor(t / 60) % 12, m = t % 60, now = NUM[H || 12], next = NUM[(H + 1) % 12 || 12]; if (!m) return `${now} o'clock`; if (m === 15) return `quarter past ${now}`; if (m === 30) return `half past ${now}`; if (m === 45) return `quarter to ${next}`; const n = m < 30 ? m : 60 - m, s = TENS[n] ?? `${n} ${n === 1 ? 'minute' : 'minutes'}`; return m < 30 ? `${s} past ${now}` : `${s} to ${next}`; }
// How long, in words: 90 is "1 hour and 30 minutes".
export const span = (n) => { const H = Math.floor(n / 60), m = n % 60; return [H && `${H} ${H === 1 ? 'hour' : 'hours'}`, m && `${m} ${m === 1 ? 'minute' : 'minutes'}`].filter(Boolean).join(' and '); };
export const DAY = [[0, 'Everyone is asleep. Even the cat.'], [60, 'An owl goes past, being quiet about it.'], [180, 'The baker gets up to make the bread.'], [300, 'The birds are starting to sing.'], [360, 'The milk is on the step.'], [420, 'Breakfast! Toast, please.'], [480, 'Teeth, hair, where is the other shoe?'], [540, 'School bags on.'], [630, 'Snack time.'], [690, 'Tummies start to rumble.'], [720, 'Lunch!'], [780, 'Everybody out to play.'], [840, 'A good time for painting.'], [930, 'Home time. Hooray!'], [975, 'Shoes off, biscuits out.'], [1020, 'Tea is nearly ready.'], [1065, 'Peas. So many peas.'], [1110, 'Bath, bubbles, boat.'], [1170, 'One more story.'], [1215, 'All right, one more after that.'], [1260, 'Lights out in the fort.'], [1320, 'The grown-ups eat the good biscuits.'], [1380, 'Hedgehogs are having their breakfast.'], [1410, 'Nearly tomorrow.']];
const at = (h, m = 0) => h * 60 + m;
// Customers: who they are, what they ask, the time they need, and what they say when it is right.
export const JOBS = [
  ['owl', 'I get up at eight o\'clock at night. Set my clock for that, please.', at(20), 'Twit-twoo. I mean thank you.'],
  ['mouse', 'Cheese is at four o\'clock. I must not miss cheese.', at(16), 'You have saved cheese.'],
  ['bear', 'I would like to be woken at half past six. In spring.', at(6, 30), 'See you in a few months.'],
  ['rabbit', 'Lunch is at twelve o\'clock and I am already hungry.', at(12), 'Is it time yet? Is it time now?'],
  ['frog', 'My jumping lesson starts at half past three.', at(15, 30), 'Boing. That is frog for thank you.'],
  ['fox', 'The bins go out at quarter past nine. No reason. I just like to know.', at(21, 15), 'You never saw me.'],
  ['cat', 'I nap until quarter to five. Then I nap somewhere else.', at(16, 45), 'Purrfectly done.'],
  ['pig', 'My bath is at five o\'clock, but I need one hour before that to get muddy. When do I start?', at(16), 'Mud first. Always mud first.'],
  ['dog', 'Walks are at half past seven. The next one is one hour later. Show me the next one!', at(20, 30), 'Walk! Walk! Walk!'],
  ['mouse', 'I put a pie in at two o\'clock. It bakes for half an hour. When is it ready?', at(14, 30), 'You can have the first crumb.'],
  ['bear', 'Honey shop opens at nine o\'clock. It takes me half an hour to walk there. When should I leave?', at(8, 30), 'I shall bring you a jar. Most of a jar.'],
  ['frog', 'Choir starts at quarter past two and lasts for one hour. When does it finish?', at(15, 15), 'We only know one song.'],
  ['owl', 'The moon comes up at ten past seven. I like to be there ten minutes early.', at(19), 'I save it a seat.'],
  ['rabbit', 'Hopscotch is at twenty past ten. I am always ten minutes late, so set the clock for when I will really get there.', at(10, 30), 'At last, somebody understands me.'],
  ['dog', 'I buried a bone at five past one. I will dig it up twenty minutes later.', at(13, 25), 'I have forgotten where it is. But I know when.'],
  ['fox', 'The late bus goes at ten to eleven. I need fifteen minutes to get to the stop.', at(22, 35), 'Quick as a fox. Quicker, now.'],
  ['cat', 'Dinner was at quarter past five. I would like dinner again forty-five minutes after that.', at(18), 'Two dinners. You are my favourite.'],
  ['pig', 'My cousin comes at twenty-five to four and stays for half an hour. When will the biscuits be safe?', at(16, 5), 'I hid one for you.'],
  ['bear', 'I sat down at five to two for a five minute rest. It was a two hour rest. What time is it now?', at(15, 55), 'I feel much better.'],
  ['mouse', 'The cat sleeps from ten past three, for one hour and twenty minutes. When does it wake up?', at(16, 30), 'Then I have plenty of time. Tiptoe, tiptoe.'],
  ['owl', 'School for owls starts at quarter to nine at night. The bell rings twenty minutes before.', at(20, 25), 'You would make a very wise owl.'],
  ['frog', 'It rains from ten to six until twenty past six. I want the exact middle.', at(18, 5), 'The best puddles are in the middle.'],
  ['rabbit', 'My cake takes fifty minutes and the party is at half past four. When must it go in?', at(15, 40), 'You are invited. Bring a spoon.'],
  ['fox', 'I left at five to eight, walked for twenty-five minutes, then sat on a log for ten.', at(20, 30), 'It was a very good log.'],
];
