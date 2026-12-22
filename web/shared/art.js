// Drawings used all over the fort, as SVG text.
const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d2350"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;
const smile = (x, y, w = 8) => `<path d="M${x - w / 2} ${y}q${w / 2} ${w * .7} ${w} 0" fill="none" stroke="#1d2350" stroke-width="2.5" stroke-linecap="round"/>`;
const svg = (inner, box = '0 0 64 64', extra = '') => `<svg viewBox="${box}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" ${extra}>${inner}</svg>`;

const FACES = {
  fox: `<path d="M8 8l16 12h16L56 8v26c0 14-12 24-24 24S8 48 8 34z" fill="#ee7a2e"/><path d="M8 34c10-2 18 4 24 16 6-12 14-18 24-16 0 14-12 24-24 24S8 48 8 34z" fill="#fff"/>${eye(21, 32)}${eye(43, 32)}<ellipse cx="32" cy="48" rx="4.5" ry="3.5" fill="#1d2350"/>`,
  owl: `<path d="M10 10q22 10 44 0v26a22 22 0 0 1-44 0z" fill="#8a5a3c"/><circle cx="21" cy="28" r="12" fill="#fff"/><circle cx="43" cy="28" r="12" fill="#fff"/>${eye(22, 28, 6)}${eye(42, 28, 6)}<path d="M28 36h8l-4 9z" fill="#f3ae22"/>`,
  bear: `<circle cx="14" cy="16" r="9" fill="#9b6b43"/><circle cx="50" cy="16" r="9" fill="#9b6b43"/><circle cx="32" cy="34" r="25" fill="#9b6b43"/><ellipse cx="32" cy="42" rx="12" ry="9.5" fill="#f0d9b8"/>${eye(22, 29)}${eye(42, 29)}<ellipse cx="32" cy="38" rx="4" ry="3" fill="#1d2350"/>${smile(32, 43)}`,
  frog: `<circle cx="17" cy="17" r="11" fill="#57ab46"/><circle cx="47" cy="17" r="11" fill="#57ab46"/><ellipse cx="32" cy="36" rx="27" ry="21" fill="#57ab46"/><circle cx="17" cy="16" r="7" fill="#fff"/><circle cx="47" cy="16" r="7" fill="#fff"/>${eye(18, 16)}${eye(46, 16)}<path d="M15 38q17 14 34 0" fill="none" stroke="#1d2350" stroke-width="3" stroke-linecap="round"/>`,
  cat: `<path d="M8 6l15 11h18L56 6v30a24 22 0 0 1-48 0z" fill="#5a628f"/>${eye(21, 31, 5)}${eye(43, 31, 5)}<path d="M28 39h8l-4 5z" fill="#f28bb2"/><path d="M4 38l13 2M4 46l13-2M60 38l-13 2M60 46l-13-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>${smile(32, 46, 9)}`,
  whale: `<path d="M4 34c0-14 12-20 26-20 16 0 24 10 25 20l6-8c2 10-2 18-10 20-6 6-14 8-22 8C14 54 4 46 4 34z" fill="#3f9fdc"/><path d="M6 40c10 6 26 6 40 6-6 6-12 8-18 8C16 54 9 48 6 40z" fill="#fff"/>${eye(18, 33)}<path d="M28 12c0-6-6-8-9-6M28 12c0-6 6-8 9-6" fill="none" stroke="#3f9fdc" stroke-width="3" stroke-linecap="round"/>`,
  robot: `<path d="M32 4v9" stroke="#8c93b8" stroke-width="4"/><circle cx="32" cy="6" r="4" fill="#dc3f38"/><rect x="8" y="13" width="48" height="42" rx="10" fill="#aeb6d8"/><rect x="14" y="21" width="36" height="16" rx="8" fill="#1d2350"/><circle cx="24" cy="29" r="4.5" fill="#7ff0c0"/><circle cx="40" cy="29" r="4.5" fill="#7ff0c0"/><path d="M20 45h24M26 42v6M32 42v6M38 42v6" stroke="#1d2350" stroke-width="2.5"/>`,
  moon: `<circle cx="32" cy="32" r="26" fill="#ffe08a"/><circle cx="17" cy="20" r="5" fill="#eebf52"/><circle cx="47" cy="47" r="6" fill="#eebf52"/><circle cx="48" cy="19" r="3" fill="#eebf52"/><path d="M19 33q4-5 8 0M37 33q4-5 8 0" fill="none" stroke="#1d2350" stroke-width="3" stroke-linecap="round"/>${smile(32, 42, 11)}`,
};
export const face = (n) => svg(FACES[n] ?? FACES.fox);

// A dust bunny is a ball of fluff with ears. The look comes from site.json.
export function bunny({ fluff = '#b9bfe0', ears = 'up', spot = '#fff', wears = '' } = {}) {
  let puff = ''; for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283; puff += `<circle cx="${(40 + Math.cos(a) * 20).toFixed(1)}" cy="${(52 + Math.sin(a) * 17).toFixed(1)}" r="8"/>`; }
  const ear = { up: 'M30 40C22 18 26 4 32 6s6 20 5 34zM50 40C58 18 54 4 48 6s-6 20-5 34z', flop: 'M32 38C14 26 4 40 8 52c4 4 8-2 11-8 4-5 9-5 15-2zM48 38C66 26 76 40 72 52c-4 4-8-2-11-8-4-5-9-5-15-2z', one: 'M30 40C22 18 26 4 32 6s6 20 5 34zM48 38C66 24 78 34 74 44c-3 4-7 1-11-2-5-3-10-2-17 1z', short: 'M28 42c-8-14-4-22 2-20s7 10 7 18zM52 42c8-14 4-22-2-20s-7 10-7 18z' }[ears];
  const extra = {
    goggles: '<path d="M20 50h40" stroke="#1d2350" stroke-width="3"/><circle cx="32" cy="50" r="8" fill="#9fe3ff" stroke="#1d2350" stroke-width="3"/><circle cx="49" cy="50" r="8" fill="#9fe3ff" stroke="#1d2350" stroke-width="3"/>', scarf: '<path d="M22 64q18 9 36 0v6q-18 9-36 0zM50 66l6 12h-8l-3-10z" fill="#dc3f38"/>', bow: '<path d="M40 34l-10-6v12zM40 34l10-6v12z" fill="#f28bb2"/><circle cx="40" cy="34" r="3" fill="#bb4b78"/>',
    hat: '<path d="M26 32h28l-3-3V16H29v13z" fill="#1d2350"/><path d="M29 25h22v4H29z" fill="#dc3f38"/>', glasses: '<g fill="#fff8" stroke="#1d2350" stroke-width="2.5"><circle cx="32" cy="51" r="7"/><circle cx="49" cy="51" r="7"/><path d="M39 51h3"/></g>', star: '<path d="M40 20l3 7 7 .8-5 5 1.3 7-6.3-3.5-6.3 3.5 1.3-7-5-5 7-.8z" fill="#ffd66b" stroke="#b97a05" stroke-width="1"/>',
    leaf: '<path d="M40 34c-2-12 6-18 16-18 0 10-6 18-16 18z" fill="#57ab46"/>', crown: '<path d="M27 34l-2-14 8 6 7-10 7 10 8-6-2 14z" fill="#f3ae22"/>', '': '',
  }[wears] ?? '';
  return svg(`<g fill="${fluff}"><path d="${ear}"/>${puff}<ellipse cx="40" cy="52" rx="22" ry="19"/></g><ellipse cx="40" cy="60" rx="12" ry="8" fill="${spot}" opacity=".75"/>${eye(32, 50, 4.5)}${eye(49, 50, 4.5)}<path d="M38 56h5l-2.5 3z" fill="#f28bb2"/>${extra}`, '0 0 80 80', 'class="bunny"');
}
const line = (d) => svg(`<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${d}</g>`);
export const icon = {
  note: line('<path d="M24 48V14l28-6v34"/><circle cx="17" cy="48" r="7"/><circle cx="45" cy="42" r="7"/>'),
  home: line('<path d="M6 56L32 10l26 46M32 10v0M24 56c0-14 4-20 8-24 4 4 8 10 8 24"/>'), torch: line('<path d="M36 28L14 50l-6-6 22-22M26 18l20 20c4-2 8-8 8-8L34 10s-6 4-8 8zM48 8l4-4M56 16l4-4M58 24h4"/>'),
  pack: line('<path d="M14 58V30a18 18 0 0 1 36 0v28zM24 14c0-10 16-10 16 0M22 40h20v18M22 40v18M24 28h16"/>'), pin: line('<path d="M32 40v18M20 8h24l-4 14 8 14H16l8-14z"/>'), speak: line('<path d="M8 24v16h10l14 12V12L18 24zM42 24q6 8 0 16M50 16q12 16 0 32"/>'),
  back: line('<path d="M38 10L16 32l22 22"/>'), next: line('<path d="M26 10l22 22-22 22"/>'), play: svg('<path d="M18 10l36 22-36 22z" fill="currentColor"/>'), stop: svg('<rect x="14" y="14" width="36" height="36" rx="5" fill="currentColor"/>'), undo: line('<path d="M18 12L8 24l12 10M10 24h28a16 16 0 0 1 0 32H20"/>'),
  bin: line('<path d="M10 16h44M24 16V8h16v8M16 16l3 42h26l3-42M27 28v18M37 28v18"/>'), plus: line('<path d="M32 12v40M12 32h40"/>'), save: line('<path d="M32 8v32M20 30l12 12 12-12M10 44v12h44V44"/>'), pencil: line('<path d="M10 54l4-14L42 12l10 10-28 28zM36 18l10 10"/>'), close: line('<path d="M16 16l32 32M48 16L16 48"/>'), dice: svg('<rect x="8" y="8" width="48" height="48" rx="12" fill="currentColor"/><g fill="#fff"><circle cx="22" cy="22" r="5"/><circle cx="42" cy="42" r="5"/><circle cx="32" cy="32" r="5"/></g>'), crumb: svg('<path d="M12 36c-4-12 8-22 20-20s24 8 20 20-14 14-24 12-14-4-16-12z" fill="#c98a4b"/><g fill="#7a4a22"><circle cx="26" cy="30" r="3"/><circle cx="38" cy="26" r="3"/><circle cx="36" cy="38" r="3"/></g>'),
};
