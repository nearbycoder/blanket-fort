// Keys on the screen. Every finger has its own colour, so you can learn which one goes where.
import { h } from '/shared/fort.js';
const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], FINGER = [['qaz', '#ff8fb0'], ['wsx', '#ffb35a'], ['edc', '#f2d04a'], ['rfvtgb', '#7fd67a'], ['yhnujm', '#6cc8f0'], ['ik', '#8fa4ff'], ['ol', '#c79aff'], ['p', '#ff9ae0']];
export function keyboard(type) {
  const all = {}, tap = (k, label = k) => all[k] = h('button', { type: 'button', tabIndex: -1, class: k === ' ' ? 'space' : '', style: `--f:${FINGER.find(([s]) => s.includes(k))?.[1] ?? '#b9c0e8'}`, 'aria-label': k === ' ' ? 'Space' : k, onpointerdown: (e) => { e.preventDefault(); type(k); } }, label), el = h('div', { class: 'keys' }, ROWS.map((r) => h('div', [...r].map((k) => tap(k)))), h('div', tap(' ', 'space'))); let was = null;
  addEventListener('keydown', (e) => { const b = all[e.key.toLowerCase?.()]; if (b) { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 130); } });
  return { el, show(k) { if (was === k) return; all[was]?.classList.remove('now'); was = k; all[k]?.classList.add('now'); } };
}
