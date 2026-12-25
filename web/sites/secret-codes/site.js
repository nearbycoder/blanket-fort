import { h, $, ready, button, save, modal, sound, drag, pick, shuffle, calm, dayNumber, beep, toast } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop } from '/shared/scenery.js';
import { MORSE, CASES as OLD, pigpen, flagger, mirror } from './codes.js';
import { AZ, SQUARE, SIGNS, MORE_CASES, FACTS, FILES, NATO, ANIMALS, PHONE, KEYWORDS, braille, knock, knocks, rail, zig, innocent, atbash, rot13, qwerty, numcode, gridcode, vowelcode, bacon, backwords, pairswap, vigenere, binarySvg, upside, musicSvg, clockSvg, dominoSvg, colourSvg, runeSvg } from './more.js';
const CASES = [...OLD, ...MORE_CASES];
await ready; backdrop({ from: '#06262e', to: '#1d7a78', shapes: ['A', 'K', '?', 'Z', '7', 'ring', 'Q', '!'], colours: ['#7dffd8', '#ffd66b', '#ffffff'], n: 40, size: [8, 20], alpha: .22 });
const shift = (s, n) => s.toUpperCase().replace(/[A-Z]/g, (c) => AZ[(AZ.indexOf(c) + n + 26) % 26]), clean = (s) => s.toUpperCase().replace(/[^A-Z0-9 ?!]/g, '');
const KINDS = {
  wheel: { name: 'Code wheel', about: 'Every letter swaps with another one. Turn the inside wheel to choose how far, then tell only your friend the number. Julius Caesar really did this.' },
  morse: { name: 'Morse lamp', about: 'Dots are short, dashes are long. Sailors flashed it with lamps, and you can do it with a torch.' },
  pigpen: { name: 'Pigpen', about: 'Each letter is the shape of the pen it lives in. Secret clubs have used it for hundreds of years.' },
  flags: { name: 'Flags', about: 'Hold two flags like the hands of a clock. People used it to talk from ship to ship, and you can do it with two socks.' },
  mirror: { name: 'Mirror writing', about: 'Leonardo da Vinci wrote his notebooks backwards. Hold the paper up to a mirror to read it.' },
  braille: { name: 'Braille', about: 'You read this one with your fingertips. Louis Braille finished it when he was fifteen, and blind people all over the world still use it. Look for it on lift buttons.' },
  knock: { name: 'Knocking', about: 'Find the letter in the square. Knock once for each row down, wait, then once for each step along. It goes straight through walls. K has to share with C.' },
  zigzag: { name: 'Zigzag', about: 'Write your message going down and up like a zigzag. Then read along the rows instead. Nobody can see a single word, but every letter is there.' },
  letter: { name: 'Boring letter', about: 'It looks like the dullest letter ever written. But read only the first letter of each line, going down.' },
  own: { name: 'Your own code', about: 'You choose the sign for every letter. Tap a letter to change its sign. There is no other code like it in the world.' },
  atbash: { name: 'Back to front', about: 'Flip the whole alphabet round! A turns into Z, B turns into Y, and Z turns right back into A. Ancient scribes used this one.' },
  num: { name: 'Number code', about: 'Count along the alphabet: A is 1, B is 2, all the way to Z for 26. Simple, tidy, and easy to scribble on a napkin.' },
  nato: { name: 'Radio words', about: 'Pilots and sailors use one clear word for every letter so nobody mishears over a crackly radio. Just read the first letter of each word.' },
  back: { name: 'Backwards', about: 'Every single word is spelled from tail to nose! Read each word from right to left.' },
  vigenere: { name: 'Keyword code', about: 'A secret keyword shifts each letter by a different amount! Use the keyword letter above each box to shift it back.' },
  binary: { name: 'Computer bits', about: 'Computers only know 0 (off) and 1 (on). Five little lights count from 1 for A up to 26 for Z.' },
  qwerty: { name: 'Keyboard slide', about: 'Look at a computer keyboard and slide every letter one key to the right! To decode, slide one key back to the left.' },
  emoji: { name: 'Animal code', about: 'Every letter hides behind a creature or treasure. Match each picture to the alphabet key below.' },
  music: { name: 'Musical notes', about: 'Each letter sits on its own line or space of the musical stave, with four colour families.' },
  upside: { name: 'Upside down', about: 'Every letter has done a handstand! Stand on your head or turn the page round to read it.' },
  grid: { name: 'Map grid', about: 'Like Battleships! Every letter has a row letter (A to E) and a column number (1 to 5). K shares with C.' },
  rot13: { name: 'Halfway wheel', about: 'Turns the alphabet exactly halfway round by 13 steps. The best trick: the exact same code locks and unlocks it!' },
  phone: { name: 'Old keypad', about: 'On old push-button phones, you tapped a number key again and again to reach each letter. 2 is A, 22 is B, 222 is C!' },
  vowel: { name: 'Secret vowels', about: 'The five vowels A, E, I, O, U turn into 1, 2, 3, 4, 5, and every other letter sneaks forward by one consonant.' },
  bacon: { name: 'Two-letter code', about: 'Francis Bacon invented a code using only the letters A and B in groups of five! Any two things can carry a secret.' },
  clock: { name: 'Clock faces', about: 'Each letter points to an hour on a little clock face, in three colour rings: red, blue, and green.' },
  domino: { name: 'Domino dots', about: 'Every letter is a domino tile! Count the green top dots and red bottom dots to look it up.' },
  colour: { name: 'Signal flags', about: 'Ships hoist colourful two-stripe pennants up the mast. Match the top and bottom colours to find the letter.' },
  rune: { name: 'Stone runes', about: 'Carved from straight lines so they were easy to chisel into wood or stone a thousand years ago.' },
  swap: { name: 'Pair swap', about: 'Every neighbour pair of letters swaps seats! Swap each pair back to read the real words.' },
};
let kind = 'wheel', turn = await save.get('turn', 3), kw = await save.get('kw', 'FORT'), words = 'MEET ME IN THE FORT', playing = null;
if (!KEYWORDS.includes(kw)) kw = 'FORT';
const solved = new Set(await save.get('solved', [])), main = $('#main'), cracked = new Set(await save.get('files', []).catch(() => []));
let mine = await save.get('mine', '').catch(() => ''); if ([...mine].length !== 26) mine = shuffle(SIGNS).slice(0, 26).join('');
const out = h('div', { class: 'out', 'aria-live': 'polite' }), machine = h('div', { class: 'machine' }), tabs = h('div', { class: 'row tabs' }), title = h('h2'), about = h('p'), input = h('input', { value: words, maxlength: 60, autocomplete: 'off', spellcheck: false }), key = h('div', { class: 'key' }), acts = h('div', { class: 'row' }), desk = h('div', { class: 'case' });
const glyph = (k, ch) => {
  if (ch === ' ') return null;
  if (k === 'wheel') return shift(ch, turn);
  if (k === 'morse') return (MORSE[ch] ?? '').replace(/\./g, '•').replace(/-/g, '–');
  if (k === 'pigpen') return { svg: pigpen(ch) };
  if (k === 'flags') return { svg: flagger(ch) };
  if (k === 'braille') return { svg: braille(ch) };
  if (k === 'knock') return { svg: knock(ch) };
  if (k === 'own') return [...mine][AZ.indexOf(ch)] ?? ch;
  if (k === 'mirror') return { svg: mirror(ch) };
  if (k === 'atbash') return atbash(ch);
  if (k === 'num') return numcode(ch);
  if (k === 'nato') return NATO[ch] ?? ch;
  if (k === 'binary') return { svg: binarySvg(ch) };
  if (k === 'qwerty') return qwerty(ch);
  if (k === 'emoji') { const i = AZ.indexOf(ch); return i < 0 ? ch : ANIMALS[i]; }
  if (k === 'music') return { svg: musicSvg(ch) };
  if (k === 'upside') return { svg: upside(ch) };
  if (k === 'grid') return gridcode(ch);
  if (k === 'rot13') return rot13(ch);
  if (k === 'phone') return PHONE[ch] ?? ch;
  if (k === 'vowel') return vowelcode(ch);
  if (k === 'bacon') return bacon(ch);
  if (k === 'clock') return { svg: clockSvg(ch) };
  if (k === 'domino') return { svg: dominoSvg(ch) };
  if (k === 'colour') return { svg: colourSvg(ch) };
  if (k === 'rune') return { svg: runeSvg(ch) };
  return ch;
};
// Zigzag, boring letter, backwards, pair-swap, and vigenere transform the whole text.
const zigzag = (text, quiz) => { const { t, rows } = zig(text), at = [0, 0, 0]; return h('div', { class: 'zz' }, h('div', { class: 'zig', style: `--n:${Math.max(t.length, 1)}` }, [...t].map((c, i) => { const r = rail(i), k = ++at[r]; return h('b', { class: 'r' + r, style: `grid-column:${i + 1};grid-row:${r + 1};--i:${i}` }, quiz ? String(k) : c); })), h('div', { class: 'coded' }, rows.map((q, r) => h('b', { class: 'r' + r }, q))), quiz && h('p', 'The first row of the message goes in the top boxes, 1, 2, 3. The second row goes in the middle ones. Then the bottom. Now read the zigzag.')); };
const boring = (text) => h('div', { class: 'post' }, h('p', 'Dear Granny,'), innocent(text).map((w) => h('p', w.map((l) => [l, h('br')]))), h('p', 'Lots of love from me'));
const tiles = (k, text, tell, quiz, wordKey = kw) => {
  if (k === 'zigzag') return [zigzag(text, quiz)];
  if (k === 'letter') return [boring(text)];
  if (k === 'back') return [...backwords(text)].map((ch, i) => ch === ' ' ? h('div', { class: 'sp' }) : h('div', { class: 'g', style: `animation-delay:${i * 18}ms` }, ch));
  if (k === 'swap') return [...pairswap(text)].map((ch, i) => ch === ' ' ? h('div', { class: 'sp' }) : h('div', { class: 'g', style: `animation-delay:${i * 18}ms` }, ch));
  if (k === 'vigenere') {
    const enc = vigenere(text, wordKey); let j = 0;
    return [...enc].map((ch, i) => { if (ch === ' ') return h('div', { class: 'sp' }); const kl = AZ.includes(text[i]) ? wordKey[j++ % wordKey.length] : ''; return h('div', { class: 'g', style: `animation-delay:${i * 18}ms` }, kl && h('small', { style: 'color:#e23b3b' }, kl), ch); });
  }
  return [...text].map((ch, i) => { if (ch === ' ') return h('div', { class: 'sp' }); const g = glyph(k, ch), t = tell && h('small', ch), small = k === 'nato' || k === 'bacon' ? ' word' : ''; return g?.svg ? h('div', { class: 'g', style: `animation-delay:${i * 18}ms`, svg: g.svg }) : h('div', { class: `g${small}`, style: `animation-delay:${i * 18}ms` }, g || ch, t); });
};
function wheel() {
  const ring = (r, rot, col, ink, letters) => `<g transform="rotate(${rot} 150 150)"><circle cx="150" cy="150" r="${r}" fill="${col}"/>${[...letters].map((c, i) => `<g transform="rotate(${i * 360 / 26} 150 150)"><text x="150" y="${150 - r + 24}" text-anchor="middle" font-family="Bagel Fat One" font-size="19" fill="${ink}">${c}</text><path d="M150 ${150 - r}v7" transform="rotate(${180 / 26} 150 150)" stroke="${ink}" stroke-opacity=".3" stroke-width="2"/></g>`).join('')}</g>`;
  const el = h('div', { class: 'wheel', role: 'slider', tabindex: 0, 'aria-label': 'Code wheel', 'aria-valuemin': 0, 'aria-valuemax': 25 }), paint = (rot) => { el.innerHTML = `<svg viewBox="0 0 300 300">${ring(146, 0, '#1d6f6a', '#fff', AZ)}${ring(108, rot, '#ffd66b', '#1d2350', AZ)}<circle cx="150" cy="150" r="66" fill="#1d2350"/><text x="150" y="146" text-anchor="middle" font-family="Bagel Fat One" font-size="58" fill="#ffd66b">${turn}</text><text x="150" y="176" text-anchor="middle" font-family="Andika" font-weight="700" font-size="17" fill="#fff">${turn === 1 ? 'step' : 'steps'}</text><path d="M150 3l9-13h-18z" fill="#ff5f7a" transform="translate(0 12)"/></svg>`; el.setAttribute('aria-valuenow', turn); };
  const set = (n) => { n = (n + 26) % 26; if (n !== turn) { turn = n; sfx('tick'); save.set('turn', turn); coded(); } }; let from = 0, was = 0; const ang = (x, y) => Math.atan2(y - el.clientHeight / 2, x - el.clientWidth / 2) * 180 / Math.PI;
  drag(el, { down: (x, y) => { from = ang(x, y); was = -turn * 360 / 26; }, move: (x, y) => { const rot = was + ang(x, y) - from; set(Math.round(-rot / (360 / 26)) % 26); paint(rot); }, up: () => paint(-turn * 360 / 26) }); el.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); set(turn + d); paint(-turn * 360 / 26); } }); paint(-turn * 360 / 26); return el;
}
async function flash() {
  if (playing) { playing.stop = true; return; } const me = playing = {}, lamp = $('.lamp'), unit = 130, nap = (ms) => new Promise((r) => setTimeout(r, ms)); acts.firstChild.textContent = 'Stop'; for (const ch of clean(words)) { if (me.stop) break; if (ch === ' ') { await nap(unit * 5); continue; } for (const s of MORSE[ch] ?? '') { if (me.stop) break; const len = s === '.' ? unit : unit * 3; lamp?.classList.add('lit'); beep(620, len / 1000, { type: 'sine', vol: .1 }); await nap(len); lamp?.classList.remove('lit'); await nap(unit); } await nap(unit * 2); } if (playing === me) playing = null; const b = acts.firstChild; if (b && kind === 'morse') b.textContent = 'Flash it';
}
async function wave() { if (playing) { playing.stop = true; return; } const me = playing = {}, f = $('.flagger'), text = clean(words).replace(/ /g, ''); for (const ch of text) { if (me.stop || !f.isConnected) break; f.innerHTML = flagger(ch, true); sfx('whoosh', { vol: .3 }); await new Promise((r) => setTimeout(r, 900)); } if (f.isConnected) f.innerHTML = flagger(' ', true); playing = null; }
async function rap() { if (playing) { playing.stop = true; return; } const me = playing = {}, door = $('.door'), nap = (ms) => new Promise((r) => setTimeout(r, ms)); acts.firstChild.textContent = 'Stop'; for (const ch of clean(words)) { if (me.stop) break; const k = knocks(ch); if (!k) { await nap(500); continue; } for (const n of k) { for (let i = 0; i < n && !me.stop; i++) { sfx('knock', { vol: .8 }); door?.classList.add('hit'); await nap(110); door?.classList.remove('hit'); await nap(120); } await nap(320); } await nap(260); } if (playing === me) playing = null; const b = acts.firstChild; if (b && kind === 'knock') b.textContent = 'Knock it'; }
function coded() { const t = clean(words); out.replaceChildren(...tiles(kind, t, kind === 'morse')); }
const tabIcon = (id) => ({ zigzag: '⌵⌃⌵', letter: '✉', back: '⇄', swap: 'AB', vigenere: '🔑', nato: '📻', atbash: 'A↔Z', num: '123', rot13: '↻13', phone: '☎', vowel: 'A=1', bacon: 'AAB', grid: 'A1' }[id] ?? glyph(id, id === 'wheel' ? 'D' : 'R'));
function draw() {
  if (playing) playing.stop = true; const k = KINDS[kind]; tabs.replaceChildren(...Object.entries(KINDS).map(([id, v]) => { const g = tabIcon(id); return h('button', { type: 'button', 'aria-pressed': String(id === kind), onclick: () => { kind = id; sound.pop(); draw(); } }, g?.svg ? h('i', { svg: g.svg }) : h('i', g), v.name); })); title.textContent = k.name; about.textContent = k.about;
  machine.replaceChildren(...[kind === 'wheel' ? wheel() : kind === 'morse' ? h('div', { class: 'lamp' }) : kind === 'flags' ? h('div', { class: 'flagger', svg: flagger(' ', true) }) : kind === 'knock' ? h('div', { class: 'door' }, h('i')) : kind === 'vigenere' ? h('div', { class: 'row' }, h('b', 'Keyword: '), ...KEYWORDS.map((w) => button(w, () => { kw = w; save.set('kw', kw); sfx('tick'); draw(); }, { class: 'btn soft', 'aria-pressed': String(kw === w) }))) : null].filter(Boolean));
  acts.replaceChildren(...[kind === 'morse' && button('Flash it', flash), kind === 'flags' && button('Wave it', wave), kind === 'knock' && button('Knock it', rap), kind === 'own' && button('New signs', () => { mine = shuffle(SIGNS).slice(0, 26).join(''); save.set('mine', mine); sfx('shuffle'); draw(); }), button('Print it', () => print()), button('Give me an idea', () => { words = input.value = pick(IDEAS); coded(); sound.pop(); }, { class: 'btn soft' })].filter(Boolean));
  key.replaceChildren(...keyFor(kind)); coded(); mystery();
}
function keyFor(k, fixed, wordKey = kw) {
  key.classList.toggle('square', (k === 'knock' || k === 'grid') && !fixed);
  if (['zigzag', 'letter', 'back', 'swap'].includes(k)) return [];
  if (k === 'knock' || k === 'grid') return [h('div', { class: 'corner' }), ...[1, 2, 3, 4, 5].map((n) => h('div', { class: 'along' }, String(n))), ...[0, 1, 2, 3, 4].flatMap((r) => [h('div', { class: 'down' }, k === 'grid' ? 'ABCDE'[r] : String(r + 1)), ...[...SQUARE.slice(r * 5, r * 5 + 5)].map((c) => h('div', c === 'C' ? 'C K' : c))])];
  if (k === 'vigenere') return [...AZ].map((c, i) => h('div', c, h('div', { style: 'padding:0;color:#1d6f6a' }, `+${i}`)));
  return [...AZ].map((c) => { const g = glyph(k, c), small = k === 'nato' || k === 'bacon' ? ';font-size:.75rem' : '', inside = [c, g?.svg ? h('div', { svg: g.svg, style: 'padding:0' }) : h('div', { style: `padding:0;color:#1d6f6a${small}` }, g)]; return k === 'own' && !fixed ? h('button', { type: 'button', 'aria-label': `Change the sign for ${c}`, onclick: () => sign(c) }, ...inside) : h('div', ...inside); });
}
function sign(c) { const box = modal(`A sign for ${c}`, h('div', { class: 'signs' }, SIGNS.map((s) => h('button', { type: 'button', 'aria-pressed': String([...mine][AZ.indexOf(c)] === s), onclick: () => { const m = [...mine], i = AZ.indexOf(c), j = m.indexOf(s); if (j >= 0) m[j] = m[i]; m[i] = s; mine = m.join(''); save.set('mine', mine); sfx('stamp'); box.close(); draw(); } }, s)))); }
const IDEAS = ['MEET ME IN THE FORT', 'THE BISCUITS ARE UNDER THE HAT', 'TRUST NO ONE EXCEPT THE CAT', 'BEDTIME IS CANCELLED', 'BRING A TORCH AND A SPOON', 'I KNOW WHERE THE SOCKS GO', 'YOU ARE BRILLIANT', 'THE FLOOR IS LAVA', 'PANTS ARE THE PASSWORD', 'WHAT IS THAT BEHIND YOU?', 'SEND CAKE', 'THE DOG KNOWS EVERYTHING', 'SAVE ME A SEAT', 'I MISS YOU', 'RACE YOU TO THE SHED', 'WE NEED A BIGGER TEAPOT'];
const same = (k, a, b) => { const f = (s) => clean(s).replace(/[ ?!]/g, '').replace(/K/g, k === 'knock' || k === 'grid' ? 'C' : 'K'); return f(a) === f(b); };
function mystery() { // a new one each day, and one for each kind of code
  const list = CASES; let n = (dayNumber() + Object.keys(KINDS).indexOf(kind) * 5) % list.length; while (kind === 'letter' && list[n].replace(/ /g, '').length > 16) n = (n + 1) % list.length; const text = list[n], id = `${kind}${n}`, by = 3 + n % 20, wKey = KEYWORDS[n % KEYWORDS.length], guess = h('input', { placeholder: 'What does it say?', maxlength: 60, autocomplete: 'off', spellcheck: false, 'aria-label': 'Your answer' }), was = turn; let row; if (kind === 'wheel') { turn = by; row = tiles(kind, text); turn = was; } else row = tiles(kind, text, false, true, wKey);
  const done = solved.has(id), hintText = kind === 'wheel' ? `Crack today's message. Find each letter on the yellow wheel and read the one outside it. A clue: the wheel was set to ${by}.` : kind === 'letter' ? "Crack today's message. It is hiding down the left side." : kind === 'zigzag' ? "Crack today's message. It has no gaps between the words." : kind === 'back' ? "Crack today's message. Read every word backwards!" : kind === 'swap' ? "Crack today's message. Swap every pair of letters back!" : kind === 'vigenere' ? `Crack today's message. The keyword is ${wKey}. Shift each letter backwards by the red letter above it (A=0, B=1, C=2...).` : "Crack today's message. The key up there will help.";
  const say = h('p', { role: 'status' }, done ? `Solved. It says: ${text}` : hintText); const check = () => { if (same(kind, guess.value, text)) { solved.add(id); save.set('solved', [...solved]); sound.win(); mystery(); } else { sound.bad(); const a = clean(guess.value), ok = [...text].filter((c, i) => c !== ' ' && a[i] === c).length; toast(ok ? `Not yet, but ${ok} of the letters are right.` : 'Not yet. Try the first word on its own.'); } }; guess.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  desk.replaceChildren(...[h('h3', solved.size ? `Messages cracked: ${solved.size}` : "Today's secret message"), h('div', { class: 'out', style: 'color:#1d2350' }, row), say, !done && h('div', { class: 'row' }, guess, button('Is that it?', check))].filter(Boolean));
}
input.addEventListener('input', () => { words = input.value; coded(); });
// The case files. Crack four clues, cross people off, then point.
const wrap = h('div', { class: 'wrap' }), home = () => { if (playing) playing.stop = true; wrap.replaceChildren(h('h1', 'Secret Codes'), h('div', { class: 'row files' }, button(cracked.size ? `Case files (${cracked.size} of ${FILES.length} solved)` : 'Case files', () => { sfx('page'); files(); })), tabs, h('div', { class: 'sheet' }, title, h('div', { class: 'noprint' }, about), machine, h('label', { class: 'field noprint' }, 'Your message', input), out, h('div', { class: 'noprint' }, acts), key), desk); draw(); };
function files() { if (playing) playing.stop = true; scrollTo(0, 0); wrap.replaceChildren(h('h1', 'Case files'), h('p', { class: 'mid' }, 'Eighteen mysteries. Each one has four clues, and every clue is in a different code.'), h('div', { class: 'folders pop-in' }, FILES.map((f, i) => h('button', { type: 'button', onclick: () => { sfx('page'); open(i); } }, h('small', cracked.has(i) ? 'Solved ★' : `Case ${i + 1}`), f.name, h('span', f.people.map((p) => p[1]).join(' '))))), h('div', { class: 'row files' }, button('Back to the codes', () => { sfx('close'); home(); scrollTo(0, 0); }, { class: 'btn soft' }))); }
async function open(i) {
  const F = FILES[i], off = new Set(); let step = (await save.get('step' + i, 0).catch(() => 0)) % 5; scrollTo(0, 0); const faces = h('div', { class: 'people' }), body = h('div', { class: 'sheet' });
  const who = () => faces.replaceChildren(...F.people.map(([n, e, f]) => h('button', { type: 'button', class: off.has(n) ? 'off' : '', 'aria-pressed': String(off.has(n)), onclick: () => { if (step === 4) return point(n); off.has(n) ? off.delete(n) : off.add(n); sfx(off.has(n) ? 'pencil' : 'pop'); who(); } }, h('i', e), h('b', n), f.map((k) => h('small', FACTS[k])))));
  const point = (n) => { if (n !== F.who) { sfx('boing'); toast(`It was not ${n}. Have another look at the clues.`); return; } cracked.add(i); save.set('files', [...cracked]); save.set('step' + i, 0); sound.win(); faces.remove(); $('.tip')?.remove(); body.replaceChildren(h('div', { class: 'caught' }, F.people.find((p) => p[0] === n)[1]), h('h2', `It was ${n}!`), h('p', F.end), h('div', { class: 'row' }, button('More cases', files), button('Back to the codes', home, { class: 'btn soft' }))); scrollTo(0, 0); };
  const found = () => F.clues.slice(0, step).map(([, t]) => h('div', { class: 'clue' }, '🔎 ', t)).concat(step && step < 4 ? h('p', 'Can you cross anybody out?') : []), paint = () => {
    who(); if (step === 4) { body.replaceChildren(h('h2', 'You have all the clues'), ...found(), h('p', h('b', 'Who was it? Tap their picture.'))); return; }
    const [k, text, , , by] = F.clues[step], guess = h('input', { placeholder: 'What does it say?', maxlength: 60, autocomplete: 'off', spellcheck: false, 'aria-label': 'Your answer' }), check = () => { if (same(k, guess.value, text)) { step++; save.set('step' + i, step); sfx('unlock'); sound.chime(step * 2); paint(); } else { sfx('bump'); const a = clean(guess.value), ok = [...text].filter((c, j) => c !== ' ' && a[j] === c).length; toast(ok ? `Not yet, but ${ok} of the letters are right.` : 'Not yet. Try the first word on its own.'); } }; guess.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); }); const was = turn; let row; if (k === 'wheel') { turn = by; row = tiles(k, text); turn = was; } else row = tiles(k, text, false, true, typeof by === 'string' ? by : kw);
    const legend = h('div', { class: 'key' + (k === 'knock' || k === 'grid' ? ' square' : '') }, k === 'wheel' ? [] : keyFor(k, true, typeof by === 'string' ? by : kw)); body.replaceChildren(...[...found(), h('h2', `Clue ${step + 1} of 4: ${KINDS[k].name}`), h('p', k === 'wheel' ? `Turn the yellow wheel to ${by}. Find each letter on the yellow wheel, and read the one outside it.` : k === 'vigenere' ? `The keyword is ${by}. Shift each coded letter backwards by the red letter above it (A=0, B=1, C=2...).` : KINDS[k].about), k === 'wheel' && h('div', { class: 'machine' }, wheel()), h('div', { class: 'out' }, row), h('div', { class: 'row answer' }, guess, button('Is that it?', check)), legend].filter(Boolean));
  };
  wrap.replaceChildren(h('div', { class: 'row' }, button('All the cases', () => { sfx('close'); files(); }, { class: 'btn soft' })), h('h1', F.name), h('p', { class: 'mid' }, F.story), h('p', { class: 'mid tip' }, 'Tap somebody to cross them out.'), faces, body); paint();
}
main.append(wrap); home();
