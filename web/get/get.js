import { h, $, toast, oops, sound, button, inBrowser } from '/shared/fort.js';
import { sky, ground, fireflies } from '/shared/magic.js';
import { TENT } from '/shared/places.js';
import { REPO, VERSION } from '/shared/release.js';
sky({ moon: .8 }); ground({ height: 200 }); fireflies(34);
const LAPTOP = '<svg viewBox="0 0 120 100"><rect x="18" y="12" width="84" height="58" rx="8" fill="#1d2350"/><rect x="24" y="18" width="72" height="46" rx="4" fill="#7ac7f5"/><path d="M60 24l22 36H38z" fill="#dc3f38"/><path d="M60 24l8 36H52z" fill="#ffd66b"/><path d="M6 72h108l-8 14H14z" fill="#c3c9dc"/></svg>', BOX = '<svg viewBox="0 0 120 100"><rect x="22" y="44" width="76" height="40" rx="9" fill="#2fb98a"/><path d="M22 58h76" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/><circle cx="36" cy="72" r="5" fill="#ffd66b"/><circle cx="52" cy="72" r="5" fill="#fff"/><g fill="none" stroke="#dc3f38" stroke-width="6" stroke-linecap="round"><path d="M46 34q14-13 28 0"/><path d="M36 23q24-22 48 0"/></g></svg>';
const app = (f) => `${REPO}/releases/latest/download/${f}`, ua = navigator.userAgent, os = /Mac/.test(ua) && !('ontouchend' in document) ? 'mac' : /Windows/.test(ua) ? 'win' : /Linux/.test(ua) && !/Android/.test(ua) ? 'linux' : '';
const APPS = [['mac', 'Mac', 'Blanket-Fort-mac.dmg'], ['win', 'Windows', 'Blanket-Fort-windows.exe'], ['linux', 'Linux', 'Blanket-Fort-linux.AppImage']].sort((a, b) => (b[0] === os) - (a[0] === os));

// ---- keep the website itself: sw.js already saved the pages, this fetches the rest too
const bar = h('i'), state = h('p', { role: 'status' }, 'The fort saves itself as you play. Press the button to fetch every last bit, music and all, so that nothing is missing when the internet is.');
async function pack() {
  try {
    if (!('serviceWorker' in navigator)) throw new Error('This browser cannot keep websites. Try the app instead.');
    get.disabled = true; meter.hidden = false; await navigator.storage?.persist?.(); const r = await Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error('That took too long. Check the internet and try again.')), 60_000))]), ch = new MessageChannel();
    await new Promise((ok, no) => { ch.port1.onmessage = ({ data: d }) => { if (d.error) return no(new Error('Some pieces did not arrive. Check the internet and try again.')); bar.style.width = `${d.done / d.all * 100}%`; state.textContent = `${d.done} of ${d.all} pieces packed`; if (d.done === d.all) ok(); }; r.active.postMessage('all', [ch.port2]); });
    state.textContent = 'All packed. You can turn the internet off now and the fort will still open here.'; sound.win();
  } catch (e) { oops(e); } get.disabled = false;
}
const get = button('Keep the whole fort', pack), meter = h('div', { class: 'bar2', hidden: true }, bar); let ask = null; const install = button('Give it its own icon', async () => { ask?.prompt(); }, { class: 'btn soft', hidden: true });
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ask = e; install.hidden = false; });
const card = (i, pic, title, ...kids) => h('section', { class: 'sheet way', style: `--i:${i}` }, h('div', { class: 'pic', svg: pic }), h('h2', title), ...kids);
$('#main').append(h('div', { class: 'wrap' }, h('h1', 'Take it with you'), h('p', { class: 'lead' }, 'The fort never needs the internet once you have it. Pick the way that suits your house.'), h('div', { class: 'ways' },
  inBrowser && card(0, TENT, 'In this browser', state, meter, h('div', { class: 'row' }, get, install), /iPhone|iPad/.test(ua) || (/Mac/.test(ua) && 'ontouchend' in document) ? h('small', 'On an iPad or iPhone, press Share, then Add to Home Screen. Safari can forget websites that are not on the Home Screen.') : null),
  card(1, LAPTOP, 'As an app', h('p', 'Just the fort, in its own window. No address bar, no search engine and no way out to the internet. Films, games and whole encyclopedias can live in it too.'), VERSION ? [h('div', { class: 'row' }, APPS.map(([id, n, f], i) => h('a', { class: `btn ${i ? 'soft' : ''}`, href: app(f) }, n))), h('small', `Version ${VERSION}. Free, with no accounts.`)] : h('p', h('b', 'The apps are being sewn. They will show up right here.'))),
  card(2, BOX, 'For the whole house', h('p', 'Put it on a Raspberry Pi or an old computer. Every tablet in the house can visit, send notes and play each other, still with no internet.'), h('a', { class: 'btn soft', href: `${REPO}#a-fort-for-the-whole-house` }, 'How to set it up'))),
  h('section', { class: 'sheet', style: 'margin-bottom:60px' }, h('h2', 'Moving in'), h('p', 'Already made things here? On the Grown-ups page, press Save a copy, then Bring a copy in on the other side. Every drawing, bunny and high score comes along.'), h('div', { class: 'row' }, h('a', { class: 'btn', href: '/' }, 'Front door'), h('a', { class: 'btn soft', href: '/grownups/' }, 'Grown-ups'), h('a', { class: 'btn soft', href: REPO }, 'See the code'))))); void toast;
