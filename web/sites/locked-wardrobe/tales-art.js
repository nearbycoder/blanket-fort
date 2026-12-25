// Visuals & interactive SVG rooms for Tale 2 (The Attic Clocktower) and Tale 3 (The Greenhouse Conservatory).
import { COLOURS, SHAPES } from './rules.js';
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const at = (id, name, x, inner) => `<g data-at="${id}" tabindex="0" role="button" aria-label="${name}">${x ? `<rect x="${x[0]}" y="${x[1]}" width="${x[2]}" height="${x[3]}" fill="transparent"/>` : ''}${inner}</g>`;
const spin = (x, y, s, inner, cls = 'spin') => `<g transform="translate(${x} ${y})"><g class="${cls}" style="--s:${s}s">${inner}</g></g>`;
const cog = (r, n, c, hole = '#3a2a55') => `<path fill="${c}" d="M${many(n * 4, (i) => { const a = (i / (n * 4)) * 6.2832, q = i % 4 < 2 ? r : r * .82; return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}L`; }).slice(0, -1)}z"/><circle r="${r * .52}" fill="${hole}" opacity=".35"/><circle r="${r * .2}" fill="${hole}"/><path d="M0 ${-r * .7}V${r * .7}M${-r * .7} 0H${r * .7}" stroke="${c}" stroke-width="${r * .16}"/>`;
const shape = { moon: '<path d="M8-24a25 25 0 1 0 14 34A21 21 0 0 1 8-24z" fill="#ffe9a0"/>', star: '<path d="M0-26l7.5 17 18.5 2-14 12.5 4 18.5L0 14.5-16 24l4-18.5L-26-7l18.5-2z" fill="#ffd23e"/>', planet: '<circle r="17" fill="#ff9a6a"/><path d="M-15-6q15 8 30 0M-16 5q16 8 32 0" stroke="#e2704a" stroke-width="4" fill="none"/><ellipse rx="28" ry="8" fill="none" stroke="#ffe0b0" stroke-width="5" transform="rotate(-18)"/>', comet: '<path d="M4 4L-26-22l10 24-14-6L-2 14z" fill="#8fe0ff"/><circle cx="8" cy="9" r="14" fill="#fff"/>', sun: `<g fill="#ffb02e">${many(8, (i) => `<path d="M-6-17L0-29l6 12z" transform="rotate(${i * 45})"/>`)}</g><circle r="16" fill="#ffd23e"/>` };
const digit = (n, x, y, c = '#e2453f') => `<text x="${x}" y="${y}" style="font-family:var(--puffy)" font-size="48" text-anchor="middle" fill="${c}">${n}</text>`;
const I = (x) => `<svg viewBox="0 0 64 64">${x}</svg>`;

export const EXTRA_ITEMS = {
  // Tale 2 items
  a_match: I('<rect x="16" y="16" width="32" height="40" rx="10" fill="#dff6ff" opacity=".75" stroke="#c89a4a" stroke-width="4"/><rect x="18" y="8" width="28" height="10" rx="4" fill="#c89a4a"/><circle cx="28" cy="34" r="7" fill="#fff27a"/><circle cx="38" cy="42" r="5" fill="#fff27a"/><circle cx="32" cy="38" r="14" fill="#fff27a" opacity=".28"/>'),
  a_broom: I('<path d="M14 54L46 14" stroke="#b5743e" stroke-width="6" stroke-linecap="round"/><path d="M36 10l20 14-8 14-20-14z" fill="#e8c88a"/><path d="M42 14l10 18M48 18l8 16M38 18l10 16" stroke="#b5743e" stroke-width="2.5"/>'),
  a_latch: I('<circle cx="20" cy="22" r="11" fill="none" stroke="#e8b84a" stroke-width="7"/><path d="M28 30l22 22M40 42l8-8M48 50l6-6" stroke="#e8b84a" stroke-width="7" stroke-linecap="round"/>'),
  a_wheel: I('<circle cx="32" cy="32" r="22" fill="#c8703a" stroke="#7a3e1e" stroke-width="5"/><circle cx="32" cy="32" r="7" fill="#ffe0a0"/><path d="M32 10v44M10 32h44" stroke="#7a3e1e" stroke-width="4"/>'),
  a_glue: I('<rect x="18" y="24" width="28" height="32" rx="6" fill="#fff4d8" stroke="#e0a83a" stroke-width="3"/><path d="M24 24l8-16 8 16z" fill="#ff7a4a"/><rect x="22" y="34" width="20" height="14" rx="2" fill="#ffc22e"/>'),
  a_fixed: I('<circle cx="32" cy="32" r="22" fill="#c8703a" stroke="#7a3e1e" stroke-width="5"/><circle cx="32" cy="32" r="9" fill="#fff6c0"/><path d="M32 10v44M10 32h44" stroke="#7a3e1e" stroke-width="4"/><circle cx="44" cy="18" r="6" fill="#fff8d8"/>'),
  a_bell: I('<path d="M16 44q2-28 16-30 14 2 16 30z" fill="#ffd23e"/><rect x="12" y="42" width="40" height="7" rx="3" fill="#e0a420"/><circle cx="32" cy="52" r="5" fill="#b87414"/><circle cx="32" cy="12" r="4" fill="#e0a420"/>'),
  a_handle: I('<circle cx="32" cy="28" r="18" fill="#4a8fe0"/><circle cx="32" cy="28" r="11" fill="#7fc8ff"/><circle cx="32" cy="28" r="4" fill="#ffd23e"/><rect x="27" y="46" width="10" height="12" rx="3" fill="#e0a83a"/>'),
  a_ribbon: I('<path d="M10 46q16-34 44-28-14 14-8 34-14-14-36-6z" fill="#e2455a"/><path d="M14 40q14-24 34-20" stroke="#ff9ab0" stroke-width="4" fill="none" stroke-linecap="round"/>'),
  a_glasses: I('<g fill="#dff6ff" stroke="#d89a2e" stroke-width="5"><circle cx="19" cy="36" r="12"/><circle cx="45" cy="36" r="12"/></g><path d="M31 36h2M7 34l4-14M57 34l-4-14" stroke="#d89a2e" stroke-width="4" stroke-linecap="round"/>'),
  a_feather: I('<path d="M12 54Q24 20 54 10 46 38 18 48z" fill="#ffd23e"/><path d="M10 56L50 14" stroke="#b87418" stroke-width="3.5" stroke-linecap="round"/>'),
  a_bookmark: I('<path d="M12 54Q24 20 54 10 46 38 18 48z" fill="#ffd23e"/><path d="M10 56L50 14" stroke="#b87418" stroke-width="3.5"/><path d="M22 36q-12 10-4 20M22 36q12 10 4 20" stroke="#e2455a" stroke-width="5" fill="none" stroke-linecap="round"/>'),
  a_token: I('<circle cx="32" cy="32" r="22" fill="#e0a83a"/><circle cx="32" cy="32" r="16" fill="#ffd23e"/><path d="M22 24h20v16H22z" fill="#8a5a18"/><path d="M32 24v16" stroke="#ffd23e" stroke-width="3"/>'),
  a_prism: I('<path d="M32 8L56 52H8z" fill="#c8f2ff" stroke="#fff" stroke-width="3"/><path d="M32 8l12 44H20z" fill="#ffffff70"/><path d="M40 34l18 4M42 40l16 6" stroke="#ff8ab8" stroke-width="3" stroke-linecap="round"/>'),
  a_starKey: I('<path d="M20 8l4 9 10 1-7 6 2 10-9-5-9 5 2-10-7-6 10-1z" fill="#ffd23e"/><path d="M26 28l26 26M42 44l8-8M48 50l6-6" stroke="#ffd23e" stroke-width="6" stroke-linecap="round"/>'),
  a_crank: I('<path d="M14 48h18V20h18" fill="none" stroke="#e0a83a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="48" r="7" fill="#c8453a"/><circle cx="50" cy="20" r="7" fill="#ffd23e"/>'),
  a_rope: I('<path d="M32 6q10 14-6 26t8 24" fill="none" stroke="#c83a5a" stroke-width="9" stroke-linecap="round"/><path d="M28 50h12l4 10H24z" fill="#ffd23e"/>'),

  // Tale 3 items
  g_firefly: I('<circle cx="32" cy="38" r="20" fill="#a8ff9a" opacity=".28"/><path d="M10 48h36q8 0 10-12l-6-2q-2 8-8 8H12z" fill="#f0d8a8"/><circle cx="28" cy="34" r="14" fill="#6ad87a"/><path d="M28 34q6-6 8 2t-8 8" stroke="#fff6b0" stroke-width="3" fill="none"/>'),
  g_trowel: I('<path d="M12 52l14-14" stroke="#b5743e" stroke-width="8" stroke-linecap="round"/><path d="M24 36l28-24q6 14-12 30z" fill="#c8d4e8" stroke="#7a8aa8" stroke-width="3"/>'),
  g_shedkey: I('<circle cx="20" cy="22" r="11" fill="none" stroke="#d87a4a" stroke-width="7"/><path d="M28 30l22 22M40 42l8-8M48 50l6-6" stroke="#d87a4a" stroke-width="7" stroke-linecap="round"/>'),
  g_bowl: I('<ellipse cx="32" cy="36" rx="24" ry="12" fill="#ffb0cc"/><path d="M12 38q20 18 40 0z" fill="#e86a98"/><ellipse cx="32" cy="36" rx="16" ry="6" fill="#ffe6f0"/>'),
  g_honey: I('<path d="M32 10q20 22 14 36a15 15 0 0 1-28 0Q12 32 32 10z" fill="#ffb82e"/><ellipse cx="27" cy="38" rx="4" ry="8" fill="#fff2a0" opacity=".7"/>'),
  g_nectar: I('<ellipse cx="32" cy="36" rx="24" ry="12" fill="#ffb0cc"/><path d="M12 38q20 18 40 0z" fill="#e86a98"/><ellipse cx="32" cy="35" rx="17" ry="7" fill="#ffb82e"/><circle cx="26" cy="34" r="3" fill="#fff2a0"/>'),
  g_pollen: I('<path d="M20 22h24l8 30q-20 8-40 0z" fill="#e8b85a"/><path d="M22 22l4-10h12l4 10z" fill="#c88a3a"/><circle cx="32" cy="38" r="7" fill="#ffe86a"/>'),
  g_clippers: I('<path d="M14 50L44 14M50 50L20 14" stroke="#c8d4e8" stroke-width="6" stroke-linecap="round"/><circle cx="16" cy="48" r="8" fill="none" stroke="#3f9a5a" stroke-width="5"/><circle cx="48" cy="48" r="8" fill="none" stroke="#3f9a5a" stroke-width="5"/>'),
  g_bucket: I('<path d="M14 22h36l-5 34H19z" fill="#d87a4a"/><path d="M16 22q16-22 32 0" fill="none" stroke="#8a5a34" stroke-width="4"/><rect x="12" y="18" width="40" height="7" rx="3" fill="#f09a6a"/>'),
  g_water: I('<path d="M14 22h36l-5 34H19z" fill="#d87a4a"/><ellipse cx="32" cy="22" rx="17" ry="6" fill="#6ac8f4"/><path d="M16 22q16-22 32 0" fill="none" stroke="#8a5a34" stroke-width="4"/><circle cx="28" cy="22" r="3" fill="#fff"/>'),
  g_oil: I('<rect x="16" y="26" width="28" height="28" rx="5" fill="#5fb8a4"/><path d="M44 34l14-14" stroke="#5fb8a4" stroke-width="6" stroke-linecap="round"/><path d="M22 26q8-12 16 0" fill="none" stroke="#3f9484" stroke-width="5"/><circle cx="30" cy="40" r="6" fill="#fff2a0"/>'),
  g_wheel: I('<circle cx="32" cy="32" r="22" fill="none" stroke="#e0a83a" stroke-width="7"/><path d="M32 10v44M10 32h44" stroke="#e0a83a" stroke-width="6"/><circle cx="32" cy="32" r="7" fill="#b87414"/>'),
  g_step: I('<rect x="8" y="22" width="48" height="12" rx="4" fill="#c98a4a"/><path d="M16 34l-4 22M48 34l4 22" stroke="#8a5228" stroke-width="7" stroke-linecap="round"/><path d="M14 44h36" stroke="#a56c38" stroke-width="5"/>'),
  g_apple: I('<path d="M32 16q16-8 18 10-2 22-14 26-4 0-4-2t-4 2Q16 48 14 26q2-18 18-10z" fill="#ffd23e"/><path d="M32 16q0-8 7-11" stroke="#7a4a24" stroke-width="4" fill="none"/><path d="M34 11q8-8 14-3-4 8-14 3z" fill="#58b85a"/><circle cx="24" cy="28" r="4" fill="#fff8c8"/>'),
  g_sunbadge: I('<g fill="#ffb02e">${many(8, (i) => `<path d="M29 14L32 4l3 10z" transform="rotate(${i * 45} 32 32)"/>`)}</g><circle cx="32" cy="32" r="16" fill="#ffd23e"/><circle cx="32" cy="32" r="10" fill="#fff2a0"/>'),
  g_lens: I('<circle cx="32" cy="32" r="22" fill="#e0a83a"/><circle cx="32" cy="32" r="16" fill="#c8f6ff"/><path d="M22 36l16-16M28 42l12-12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'),
  g_crystal: I('<path d="M32 6L50 30 32 58 14 30z" fill="#a8e8ff" stroke="#fff" stroke-width="3"/><path d="M32 6l8 24-8 28-8-28z" fill="#ffffff70"/>'),
};

const put = (id, x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-32 -32)">${EXTRA_ITEMS[id].replace(/<\/?svg[^>]*>/g, '')}</g>`;
const BELL = ['#8fe8ff', '#ffd23e', '#ff9ab8', '#b89aff'];

// ============== TALE 2: THE ATTIC CLOCKTOWER ==============
function landing(s, has) {
  const lit = has('a_light');
  return `<rect width="1000" height="560" fill="#463254"/>
  ${many(8, (i) => `<path d="M${i * 130} 0L${i * 130 + 20} 456" stroke="#563e66" stroke-width="18"/>`)}
  <path d="M0 0h190L0 240zM1000 0H810l190 240z" fill="#322042"/><path d="M190 0L0 240M810 0l190 240" stroke="#8a5a34" stroke-width="20"/>
  <path d="M0 456h1000v104H0z" fill="#7a4e32"/>${many(6, (i) => `<path d="M0 ${470 + i * 18}h1000" stroke="#623c24" stroke-width="3"/>`)}
  <circle cx="500" cy="110" r="64" fill="#d8a85a"/><circle cx="500" cy="110" r="52" fill="#1a2456"/>
  <circle cx="520" cy="96" r="18" fill="#fff2c0"/><path d="M500 58v104M448 110h104" stroke="#d8a85a" stroke-width="7"/>
  ${at('trunk', 'An old travel trunk', [110, 326, 230, 146], `<path d="M120 468v-84q0-34 36-34h140q36 0 36 34v84z" fill="#8a4a2a"/><path d="M120 400h212M160 350v118M292 350v118" stroke="#ffd23e" stroke-width="10"/>${has('a_jar') ? '' : '<circle class="pulse" cx="226" cy="390" r="46" fill="#fff27a" opacity=".55"/>'}<rect x="210" y="384" width="32" height="32" rx="6" fill="#ffd23e"/>`)}
  ${lit && !has('a_broom') ? at('broom', 'A cobweb broom', [380, 220, 86, 250], '<g transform="rotate(8 424 350)"><path d="M424 466V260" stroke="#c98a4a" stroke-width="10" stroke-linecap="round"/><path d="M396 266l28-46 28 46z" fill="#e8c88a"/><path d="M410 266l14-40M438 266l-14-40" stroke="#b5743e" stroke-width="4"/></g>') : ''}
  ${lit ? at('rafter', 'Cobwebs on the high rafter', [610, 50, 150, 120], `<path d="M620 56q40 46 130 22M640 56q30 60 110 56M680 56q10 56 50 86" stroke="#ffffff60" stroke-width="3" fill="none"/>${has('a_sweep') ? '' : `<g class="sway" style="--o:696px 86px">${put('a_latch', 696, 118, 1.1, 35)}</g>`}`) : ''}
  ${at('door', 'The attic door', [760, 206, 180, 256], `<path d="M760 462V280q0-72 86-72t86 72v182z" fill="#4e2a2c"/><g class="${has('door0') ? 'ajar' : ''}" style="transform-origin:772px 340px"><path d="M772 462V284q0-62 74-62t74 62v178z" fill="#9a5a3a"/><path d="M792 446V294q0-46 54-46t54 46v152z" fill="#b5704a"/><circle cx="894" cy="364" r="14" fill="#ffd23e"/></g>${has('door0') ? '<path class="glowy" d="M780 458V288q0-58 66-58t66 58v170z" fill="#ffe9a0"/>' : ''}`)}
  ${lit ? '' : '<defs><radialGradient id="dk2" cx=".28" cy=".68" r=".62"><stop offset="0" stop-color="#1a1030" stop-opacity=".1"/><stop offset=".3" stop-color="#1a1030" stop-opacity=".68"/><stop offset="1" stop-color="#120a26" stop-opacity=".93"/></radialGradient></defs><rect width="1000" height="560" fill="url(#dk2)" pointer-events="none"/>'}
  ${at('sconce', 'A wall lantern bracket', [540, 190, 96, 150], `<path d="M554 276h68v14h-68zM588 290v36" stroke="#e0a83a" stroke-width="9" stroke-linecap="round"/>${lit ? `<circle class="pulse" cx="588" cy="242" r="145" fill="#fff27a" opacity=".2"/><circle class="pulse" cx="588" cy="242" r="70" fill="#fff27a" opacity=".36"/>${put('a_match', 588, 244, 1.15)}` : '<circle cx="588" cy="256" r="18" fill="none" stroke="#e0a83a" stroke-width="5" stroke-dasharray="6 5"/>'}`)}`;
}

function toymaker(s, has) {
  const pot = (x, y, c) => `<rect x="${x - 24}" y="${y - 54}" width="48" height="54" rx="6" fill="#fff4d8"/><rect x="${x - 24}" y="${y - 38}" width="48" height="32" fill="${c}"/><rect x="${x - 26}" y="${y - 62}" width="52" height="10" rx="4" fill="${c}"/>`;
  return `<rect width="1000" height="560" fill="#3a6a8a"/>
  ${many(12, (i) => `<rect x="${i * 90}" y="0" width="44" height="450" fill="#447698"/>`)}
  <path d="M0 448h1000v112H0z" fill="#b5743e"/><path d="M0 440h1000v12H0z" fill="#ffe6b8"/>
  <path d="M46 126h370v16H46z" fill="#7a4424"/>${s.codes.paints.map((c, i) => pot(96 + i * 90, 126, COLOURS[c])).join('')}
  <path d="M36 330h470v22H36z" fill="#d8945a"/><path d="M56 352h22v124H56zM466 352h22v124h-22z" fill="#a56838"/>
  ${at('bin', 'A wooden parts bin', [100, 412, 146, 98], `<path d="M110 434h126l-10 66H120z" fill="#9a5c32"/>${has('a_wheel') ? '' : put('a_wheel', 166, 426, .95)}<rect x="190" y="410" width="26" height="26" rx="4" fill="#5fb8e8"/>`)}
  ${at('shelf', 'A pot of wood glue', [66, 248, 92, 86], `${has('a_glue') ? '<circle cx="112" cy="316" r="14" fill="#fff2c0" opacity=".4"/>' : put('a_glue', 112, 294, 1.2)}`)}
  ${at('train', 'A wooden toy train', [190, 226, 260, 114], `<g class="${has('a_train2') ? 'bob' : ''}"><rect x="214" y="256" width="136" height="56" rx="10" fill="#e2453f"/><rect x="336" y="232" width="76" height="80" rx="8" fill="#3d8be0"/><rect x="352" y="246" width="44" height="32" rx="4" fill="#ffe9b0"/><rect x="230" y="226" width="24" height="34" rx="4" fill="#2b2140"/>
    <circle cx="246" cy="316" r="20" fill="#c8703a" stroke="#7a3e1e" stroke-width="5"/><circle cx="384" cy="316" r="20" fill="#c8703a" stroke="#7a3e1e" stroke-width="5"/>
    ${has('a_train1') ? '<circle cx="314" cy="316" r="20" fill="#c8703a" stroke="#7a3e1e" stroke-width="5"/><circle cx="314" cy="316" r="7" fill="#fff6c0"/>' : '<circle cx="314" cy="316" r="18" fill="none" stroke="#ffd23e" stroke-width="4" stroke-dasharray="6 5"/>'}
    ${has('a_train2') ? put('a_bell', 284, 240, .65) : '<circle cx="284" cy="244" r="10" fill="none" stroke="#ffd23e" stroke-width="3" stroke-dasharray="4 3"/>'}</g>`)}
  ${at('paintbox', 'A locked paintbox', [524, 300, 176, 152], `<rect x="530" y="308" width="164" height="136" rx="12" fill="#8a4e2a"/><rect x="542" y="324" width="140" height="54" rx="8" fill="#5e321a"/>${[0, 1, 2, 3].map((i) => `<circle cx="${562 + i * 33}" cy="351" r="12" fill="${has('a_paintbox') ? COLOURS[s.codes.paints[i]] : '#f4e4d0'}" stroke="#ffd23e" stroke-width="4"/>`).join('')}<rect x="546" y="390" width="132" height="38" rx="6" fill="${has('a_paintbox') ? '#ffd23e' : '#c98a4a'}"/>`)}
  ${at('toybird', 'The clockwork robin', [546, 134, 134, 136], `<path d="M560 250h108" stroke="#c98a4a" stroke-width="10" stroke-linecap="round"/><g class="${has('a_train2') ? 'bob' : ''}"><ellipse cx="614" cy="212" rx="34" ry="26" fill="#7a4e36"/><ellipse cx="624" cy="218" rx="22" ry="18" fill="#e85a3a"/><circle cx="634" cy="184" r="18" fill="#7a4e36"/><path d="M650 182l18 4-16 8z" fill="#ffb02e"/><circle cx="640" cy="180" r="4" fill="#fff"/><circle cx="641" cy="180" r="2" fill="#2b2140"/></g>`)}
  ${at('door', 'A workshop door', [764, 140, 186, 316], `<path d="M764 456V150h186v306z" fill="#6a3a7a"/>${has('door1') ? '<path class="glowy" d="M782 456V168h150v288z" fill="#fff2c0"/>' : '<path d="M782 456V168h150v288z" fill="#8a4e9a"/><rect x="802" y="196" width="110" height="96" rx="8" fill="#a268b8"/><rect x="802" y="312" width="110" height="114" rx="8" fill="#a268b8"/><circle cx="894" cy="300" r="10" fill="#4a2458"/>'}`)}`;
}

function library(s, has) {
  return `<rect width="1000" height="560" fill="#4e3048"/>
  ${many(8, (i) => `<rect x="${20 + i * 124}" y="20" width="108" height="420" fill="#6a3e38"/><path d="M${20 + i * 124} 130h108M${20 + i * 124} 240h108M${20 + i * 124} 350h108" stroke="#9a603e" stroke-width="10"/>`)}
  ${many(24, (i) => `<rect x="${28 + (i % 8) * 124 + (i % 3) * 28}" y="${60 + Math.floor(i / 8) * 110}" width="22" height="68" rx="3" fill="${['#e2504e', '#4a8fe0', '#58b86a', '#ffd23e', '#b061d6', '#ff9a3a'][i % 6]}"/>`)}
  <path d="M0 444h1000v116H0z" fill="#9a5c3a"/><ellipse cx="450" cy="508" rx="250" ry="34" fill="#c8455a"/><ellipse cx="450" cy="508" rx="210" ry="24" fill="none" stroke="#ffd23e" stroke-width="5" stroke-dasharray="12 8"/>
  ${at('note', 'A brass bookplate', [420, 62, 160, 114], `<rect x="424" y="68" width="152" height="96" rx="10" fill="#ffd23e" stroke="#a56c24" stroke-width="6"/><rect x="436" y="80" width="128" height="72" rx="6" fill="#fff6d8"/>${s.codes.books.map((n, i) => digit(n, 462 + i * 38, 134, '#6e3a20')).join('')}`)}
  ${at('spool', 'A red silk ribbon', [78, 300, 116, 110], `<rect x="64" y="384" width="150" height="16" fill="#b5703e"/><path d="M84 400v64M194 400v64" stroke="#8a4e2a" stroke-width="12"/>${has('a_ribbon') ? '' : put('a_ribbon', 136, 352, 1.2)}`)}
  ${at('cushion', 'A cosy reading armchair', [254, 276, 170, 186], `<path d="M270 456V330q0-42 66-42t66 42v126z" fill="#3f8a78"/><rect x="284" y="360" width="104" height="54" rx="16" fill="#5fb8a4"/>${has('a_glasses') ? '' : put('a_glasses', 336, 384, 1.05)}`)}
  ${at('cabinet', 'The catalogue cabinet', [446, 250, 154, 198], `<rect x="452" y="258" width="142" height="186" rx="8" fill="#8a4e2a"/>${[0, 1, 2].map((i) => `<rect x="${464 + i * 40}" y="286" width="34" height="46" rx="6" fill="#fff6d8"/><text x="${481 + i * 40}" y="320" text-anchor="middle" style="font-family:var(--puffy)" font-size="26" fill="#6e3a20">${has('a_cabinet') ? s.codes.books[i] : '?'}</text>`).join('')}<rect x="466" y="352" width="114" height="40" rx="6" fill="${has('a_cabinet') ? '#ffd23e' : '#c98a4a'}"/><circle cx="523" cy="372" r="6" fill="#6e3a20"/>`)}
  ${at('owl', 'The librarian owl', [624, 232, 136, 214], `<g class="${has('a_owl2') ? 'bob' : ''}"><ellipse cx="692" cy="364" rx="46" ry="58" fill="#9a6a42"/><ellipse cx="692" cy="378" rx="28" ry="38" fill="#f0d8b0"/><circle cx="672" cy="330" r="20" fill="#fff2d0"/><circle cx="712" cy="330" r="20" fill="#fff2d0"/><circle cx="672" cy="330" r="${has('a_owl1') ? 8 : 3}" fill="#2b2140"/><circle cx="712" cy="330" r="${has('a_owl1') ? 8 : 3}" fill="#2b2140"/><path d="M684 342h16l-8 14z" fill="#ffb02e"/>${has('a_owl1') ? '<g fill="none" stroke="#ffd23e" stroke-width="5"><circle cx="672" cy="330" r="19"/><circle cx="712" cy="330" r="19"/><path d="M691 330h2"/></g>' : ''}${has('a_owl2') ? put('a_bookmark', 736, 376, .7) : ''}</g>`)}
  ${at('door', 'A revolving bookcase', [786, 150, 170, 300], `<rect x="790" y="158" width="162" height="288" rx="10" fill="#5e321a"/>${has('door2') ? '<rect class="glowy" x="802" y="170" width="138" height="266" rx="8" fill="#26356e"/><circle cx="870" cy="240" r="24" fill="#fff2c0"/>' : '<rect x="802" y="170" width="138" height="266" fill="#8a4e2a"/><path d="M802 250h138M802 340h138" stroke="#62361c" stroke-width="8"/><circle cx="872" cy="296" r="18" fill="#ffd23e"/><rect x="868" y="284" width="8" height="24" rx="3" fill="#5e321a"/>'}`)}`;
}

function loft(s, has) {
  const beam = has('a_beam');
  return `<defs><linearGradient id="lf2" x2="0" y2="1"><stop stop-color="#141a4a"/><stop offset="1" stop-color="#3e3a80"/></linearGradient></defs>
  <rect width="1000" height="560" fill="url(#lf2)"/>
  ${many(50, (i) => `<circle class="${i % 4 ? '' : 'tw'}" style="--d:${i * .12}s" cx="${(i * 193) % 1000}" cy="${(i * 67) % 310}" r="${1.3 + i % 3}" fill="#fff"/>`)}
  <circle cx="150" cy="94" r="54" fill="#fff6d0"/><path d="M0 430h1000v130H0z" fill="#5a3e54"/><path d="M0 422h1000v12H0z" fill="#8a647a"/>
  <path d="M126 144L80 330h100z" fill="#fff6d0" opacity=".2" pointer-events="none"/>
  ${beam ? '<g class="glowy" opacity=".52" pointer-events="none"><path d="M134 294L492 340v24L134 316z" fill="#ff7aa8"/><path d="M134 306L492 356v24L134 328z" fill="#ffd23e"/><path d="M134 318L492 372v24L134 340z" fill="#6ae0ff"/></g>' : ''}
  ${at('pedestal', 'A wooden stand in the starlight', [80, 260, 110, 176], `<path d="M134 336v92M102 436q32-20 64 0" stroke="#e0a83a" stroke-width="10" fill="none" stroke-linecap="round"/>${beam ? put('a_prism', 134, 304, 1.2) : '<rect x="108" y="324" width="52" height="12" rx="4" fill="#e0a83a"/>'}`)}
  ${has('a_blanket') ? '' : at('blanket', 'A patchwork quilt', [224, 356, 136, 94], '<path d="M230 444q14-76 62-76t64 76z" fill="#ff8aa8"/><rect x="256" y="394" width="32" height="32" fill="#ffd23e"/><rect x="296" y="394" width="32" height="32" fill="#6ac8f4"/>')}
  ${at('musicbox', 'A golden sun-box', [440, 326, 130, 124], `<rect x="454" y="368" width="102" height="72" rx="10" fill="#e0a83a"/>${beam ? `<path class="bloom" style="transform-origin:505px 368px" d="M454 368q50-56 102 0z" fill="#ffd23e"/>${has('a_box') ? '' : put('a_starKey', 505, 352, .8)}` : '<path d="M454 368q50-24 102 0z" fill="#c88a24"/><circle cx="505" cy="404" r="14" fill="#fff2a0"/>'}`)}
  ${at('frog', 'A musical cricket', [266, 444, 116, 86], `<g class="bob"><ellipse cx="324" cy="494" rx="34" ry="18" fill="#58b85a"/><circle cx="352" cy="480" r="15" fill="#7ad87a"/><circle cx="358" cy="476" r="4" fill="#1d2350"/><path d="M358 466l14-14M348 466l-8-14" stroke="#58b85a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M300 494l-14 20M324 504l-4 18M344 504l10 18" stroke="#3f8a42" stroke-width="5" stroke-linecap="round"/></g>`)}
  ${BELL.map((c, i) => { const x = 610 + i * 54, y = 260 + (i % 2) * 34; return at(`bell${i}`, `Glass chime ${i + 1}`, [x - 24, y - 50, 48, 120], `<path d="M${x} 40v${y - 70}" stroke="#d8e4f4" stroke-width="4"/><g class="bell"><circle class="halo" cx="${x}" cy="${y + 20}" r="36" fill="${c}" opacity="0"/><rect x="${x - 14}" y="${y - 24}" width="28" height="84" rx="14" fill="${c}" opacity=".9"/><path d="M${x - 5} ${y - 10}v50" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>`); }).join('')}
  ${at('door', 'The starlight hatch', [834, 198, 144, 240], `<path d="M838 434V268q0-66 68-66t68 66v166z" fill="#7a58ba"/>${has('door3') ? '<path class="glowy" d="M852 434V272q0-52 54-52t54 52v162z" fill="#ffe9a0"/>' : '<path d="M852 434V272q0-52 54-52t54 52v162z" fill="#3a2a6a"/><path d="M906 330l6 14 14 2-10 9 3 14-13-7-13 7 3-14-10-9 14-2z" fill="#ffd23e"/>'}`)}`;
}

function belfry(s, has) {
  const go = has('a_wind'), h = s.codes.belfry[0];
  return `<defs><linearGradient id="bf2" x2="0" y2="1"><stop stop-color="#3a245a"/><stop offset="1" stop-color="#a84a68"/></linearGradient></defs>
  <rect width="1000" height="560" fill="url(#bf2)"/>
  <path d="M0 448h1000v112H0z" fill="#744454"/><path d="M0 440h1000v12H0z" fill="#ffc88a"/>
  ${spin(92, 64, 12, cog(74, 14, '#8a4a7a'), go ? 'spin' : '')}${spin(930, 74, -14, cog(80, 14, '#8a4a7a'), go ? 'spin' : '')}
  ${at('scope', 'A brass spyglass', [92, 286, 174, 166], '<path d="M190 366l-36 86M190 366l36 86M190 366v86" stroke="#a5603e" stroke-width="9" stroke-linecap="round"/><g transform="rotate(-22 190 360)"><rect x="108" y="340" width="76" height="40" rx="6" fill="#ffd23e"/><rect x="184" y="346" width="56" height="28" rx="4" fill="#e0a83a"/></g>')}
  ${at('works', 'The great belfry bell', [304, 80, 290, 362], `<path d="M324 442V220q0-124 126-124t126 124v222z" fill="#7a3e2a"/><path d="M344 442V226q0-104 106-104t106 104v216z" fill="#462234"/>
    <g class="${go ? 'sway' : ''}" style="--o:450px 140px"><path d="M380 286q16-124 70-132 54 8 70 132z" fill="#e0a83a"/><rect x="366" y="278" width="168" height="22" rx="10" fill="#ffd23e"/><circle cx="450" cy="308" r="18" fill="#b87414"/></g>
    ${has('a_hang') ? '<path d="M518 220q14 70-8 140t10 74" fill="none" stroke="#c83a5a" stroke-width="10" stroke-linecap="round"/>' : '<path d="M518 220v190" stroke="#ffffff40" stroke-width="6" stroke-dasharray="10 10"/>'}
    ${spin(404, 388, 5, cog(32, 10, '#e0a83a'), go ? 'spin' : '')}${go ? `<g class="spin" style="--s:5s;transform-origin:466px 388px">${put('a_crank', 466, 388, .85)}</g>` : '<circle cx="466" cy="388" r="24" fill="none" stroke="#ffd23e" stroke-width="4" stroke-dasharray="7 6"/>'}`)}
  ${at('cuckoo', 'The bronze pigeon', [608, 126, 124, 180], `<path d="M622 288v-86h94v86z" fill="#5a7aa8"/><path d="M604 206l65-64 65 64-12 12-53-50-53 50z" fill="#ffd23e"/><circle cx="669" cy="232" r="26" fill="#2b2140"/>${go ? '<g class="cuck"><circle cx="669" cy="234" r="19" fill="#c8d8f0"/><path d="M684 232l22 5-20 9z" fill="#ffb02e"/><circle cx="674" cy="229" r="5" fill="#fff"/><circle cx="675" cy="229" r="2.5" fill="#2b2140"/></g>' : '<text x="698" y="202" font-size="24" fill="#fff" class="tw">z</text>'}`)}
  ${at('chest', 'The belfry chest', [590, 380, 160, 110], `<rect x="594" y="396" width="152" height="82" rx="10" fill="#5a6ad0"/><rect x="590" y="398" width="160" height="14" fill="#ffd23e"/><rect x="606" y="424" width="128" height="38" rx="8" fill="#1c2560"/>${[0, 1, 2, 3].map((i) => has('a_chest') ? `<g transform="translate(${624 + i * 30} 443) scale(.42)">${shape[SHAPES[s.codes.constel[i]]]}</g>` : `<circle cx="${624 + i * 30}" cy="443" r="10" fill="#3a4a90"/>`).join('')}`)}
  ${at('door', 'The golden skylight', [770, 160, 170, 290], `<path d="M766 450V250q0-88 88-88t88 88v200z" fill="#ffc88a"/>${has('door4') ? '<path d="M782 450V254q0-74 72-74t72 74v196z" fill="#fff2c0" class="glowy"/>' : ''}<g class="${has('door4') ? 'ajar' : ''}" style="transform-origin:782px 320px"><path d="M782 450V254q0-74 72-74t72 74v196z" fill="#4a3a8a"/><circle cx="854" cy="272" r="50" fill="#ffd23e"/><circle cx="854" cy="272" r="40" fill="#fff"/><path d="M854 272v-20" stroke="#e2453f" stroke-width="8" stroke-linecap="round" transform="rotate(${has('door4') ? h * 30 : 0} 854 272)"/><path d="M854 272v-28" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/></g>`)}`;
}

// ============== TALE 3: THE GREENHOUSE CONSERVATORY ==============
function shed(s, has) {
  const lit = has('g_lamp');
  return `<rect width="1000" height="560" fill="#4e6a4a"/>
  ${many(12, (i) => `<rect x="${i * 88}" y="0" width="82" height="460" fill="${i % 2 ? '#5a7854' : '#52704c'}"/>`)}
  <path d="M0 456h1000v104H0z" fill="#7a5438"/><path d="M0 448h1000v12H0z" fill="#a87c54"/>
  <rect x="60" y="330" width="440" height="22" rx="4" fill="#c98a4a"/><path d="M84 352v116M470 352v116" stroke="#8a5228" stroke-width="16"/>
  ${at('boots', 'Green wellies', [100, 392, 130, 128], `<path d="M110 510v-76h42v46q30 0 32 30zM168 514v-76h42v46q30 0 32 30z" fill="#3f9a5a"/>${has('g_boots') ? '' : '<circle class="pulse" cx="132" cy="436" r="38" fill="#a8ff9a" opacity=".55"/>'}`)}
  ${lit && !has('g_trowel') ? at('trowel', 'A garden trowel', [246, 268, 96, 86], put('g_trowel', 294, 310, 1.2)) : ''}
  ${lit ? at('planter', 'A big clay planter', [370, 230, 130, 120], `<path d="M380 280h110l-12 58h-86z" fill="#d8704a"/><ellipse cx="435" cy="280" rx="52" ry="12" fill="#4a2e22"/>${has('g_dig') ? '<circle cx="435" cy="278" r="14" fill="#3a2016"/>' : '<path d="M424 274l22 12M446 274l-22 12" stroke="#ffd23e" stroke-width="4" stroke-linecap="round"/>'}`) : ''}
  ${at('door', 'A mossy garden door', [750, 200, 180, 260], `<path d="M756 460V276q0-74 84-74t84 74v184z" fill="#3a543a"/><g class="${has('door0') ? 'ajar' : ''}" style="transform-origin:768px 340px"><path d="M768 460V282q0-62 72-62t72 62v178z" fill="#6a8a5a"/><circle cx="888" cy="360" r="14" fill="#d87a4a"/></g>${has('door0') ? '<path class="glowy" d="M776 456V286q0-58 64-58t64 58v170z" fill="#e8ffe0"/>' : ''}`)}
  ${lit ? '' : '<defs><radialGradient id="dk3" cx=".16" cy=".8" r=".62"><stop offset="0" stop-color="#0e221a" stop-opacity=".1"/><stop offset=".28" stop-color="#0e221a" stop-opacity=".68"/><stop offset="1" stop-color="#081410" stop-opacity=".93"/></radialGradient></defs><rect width="1000" height="560" fill="url(#dk3)" pointer-events="none"/>'}
  ${at('lantern', 'A hanging lamp shelf', [560, 174, 110, 134], `<path d="M572 268h86v14h-86z" fill="#c98a4a"/>${lit ? `<circle class="pulse" cx="615" cy="240" r="145" fill="#b8ff9a" opacity=".2"/><circle class="pulse" cx="615" cy="240" r="70" fill="#b8ff9a" opacity=".36"/>${put('g_firefly', 615, 240, 1.2)}` : '<circle cx="615" cy="242" r="18" fill="none" stroke="#c98a4a" stroke-width="5" stroke-dasharray="6 5"/>'}`)}`;
}

function pavilion(s, has) {
  const bfly = (x, y, c) => `<g transform="translate(${x} ${y})"><ellipse cx="-18" cy="-8" rx="18" ry="14" fill="${c}"/><ellipse cx="18" cy="-8" rx="18" ry="14" fill="${c}"/><ellipse cx="-14" cy="12" rx="13" ry="10" fill="${c}" opacity=".85"/><ellipse cx="14" cy="12" rx="13" ry="10" fill="${c}" opacity=".85"/><rect x="-4" y="-18" width="8" height="36" rx="4" fill="#2b2140"/></g>`;
  return `<rect width="1000" height="560" fill="#dff6ec"/>
  <g fill="none" stroke="#88c4ae" stroke-width="8"><path d="M0 70Q500-70 1000 70M0 240h1000"/>${many(7, (i) => `<path d="M${i * 166} 0V450"/>`)}</g>
  <path d="M0 446h1000v114H0z" fill="#c48a62"/><path d="M0 438h1000v12H0z" fill="#e8ba92"/>
  <rect x="46" y="42" width="380" height="92" rx="14" fill="#ffffff90" stroke="#7ab8a4" stroke-width="6"/>
  ${s.codes.wings.map((c, i) => bfly(100 + i * 90, 88, COLOURS[c])).join('')}
  ${at('fountain', 'A stone birdbath', [60, 290, 140, 174], `<ellipse cx="130" cy="340" rx="64" ry="20" fill="#b8c4d0"/><ellipse cx="130" cy="336" rx="50" ry="12" fill="#7ad8f8"/><rect x="112" y="356" width="36" height="92" fill="#9eaab8"/>${has('g_bowl') ? '' : put('g_bowl', 170, 326, .85)}`)}
  ${at('hive', 'A friendly bee hive', [250, 196, 130, 134], `<ellipse cx="315" cy="284" rx="44" ry="14" fill="#e8b85a"/><ellipse cx="315" cy="264" rx="40" ry="14" fill="#f0c86a"/><ellipse cx="315" cy="244" rx="32" ry="14" fill="#e8b85a"/><ellipse cx="315" cy="226" rx="22" ry="11" fill="#f0c86a"/><circle cx="315" cy="276" r="10" fill="#5a3818"/>${has('g_honey') ? '' : '<circle class="bob" cx="352" cy="246" r="7" fill="#ffd23e"/>'}`)}
  ${at('case', 'A cedar seed box', [266, 356, 166, 114], `<rect x="272" y="366" width="154" height="96" rx="10" fill="#8a4e2a"/>${[0, 1, 2, 3].map((i) => `<circle cx="${298 + i * 34}" cy="400" r="12" fill="${has('g_wings') ? COLOURS[s.codes.wings[i]] : '#f4e4d0'}" stroke="#ffd23e" stroke-width="4"/>`).join('')}<rect x="290" y="426" width="118" height="24" rx="6" fill="${has('g_wings') ? '#ffd23e' : '#c98a4a'}"/>`)}
  ${at('bush', 'A butterfly bush', [476, 260, 180, 200], `<g fill="#3f9a5a"><circle cx="536" cy="370" r="50"/><circle cx="596" cy="364" r="54"/><circle cx="566" cy="320" r="52"/></g>${[[520, 330], [584, 314], [612, 366], [534, 386]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#ff8ab8"/><circle cx="${x}" cy="${y}" r="5" fill="#ffd23e"/>`).join('')}${has('g_feed1') ? put('g_nectar', 566, 390, .8) : ''}${has('g_feed2') ? '<circle class="pulse" cx="566" cy="336" r="54" fill="#ffe86a" opacity=".4"/>' : ''}`)}
  ${at('butterfly', 'The great blue butterfly', has('g_feed2') ? [510, 224, 116, 100] : [530, 86, 116, 100], `<g class="bob" transform="translate(${has('g_feed2') ? '568 274' : '588 136'}) scale(1.6)"><ellipse cx="-18" cy="-8" rx="18" ry="14" fill="#3d8be0"/><ellipse cx="18" cy="-8" rx="18" ry="14" fill="#3d8be0"/><ellipse cx="-14" cy="12" rx="13" ry="10" fill="#6ac8f4"/><ellipse cx="14" cy="12" rx="13" ry="10" fill="#6ac8f4"/><rect x="-4" y="-18" width="8" height="36" rx="4" fill="#1d2350"/></g>`)}
  ${at('door', 'An ivy-draped arch', [760, 150, 190, 300], `<path d="M766 450V240q0-80 90-80t90 80v210z" fill="#5a8a7a"/>${has('door1') ? '<path class="glowy" d="M784 450V246q0-66 72-66t72 66v204z" fill="#b8f0ff"/>' : `<path d="M784 450V246q0-66 72-66t72 66v204z" fill="#2a5a42"/>${many(8, (i) => `<path d="M${792 + i * 18} 190q14 90-6 250" stroke="#4fae5a" stroke-width="10" fill="none"/>`)}`}`)}`;
}

function cistern(s, has) {
  return `<rect width="1000" height="560" fill="#2a546e"/>
  ${many(16, (i) => `<rect x="${(i % 4) * 260 + (Math.floor(i / 4) % 2) * 80}" y="${Math.floor(i / 4) * 110}" width="180" height="74" rx="10" fill="#ffffff10"/>`)}
  <path d="M0 448h1000v112H0z" fill="#1e3c54"/><ellipse cx="480" cy="512" rx="340" ry="34" fill="#4a9cd8"/>
  <path d="M0 110h1000" stroke="#c87a4a" stroke-width="22"/>
  ${at('note', 'Three pipe pressure gauges', [310, 56, 300, 110], `${s.codes.pipes.map((n, i) => `<circle cx="${360 + i * 100}" cy="110" r="42" fill="#e0a83a"/><circle cx="${360 + i * 100}" cy="110" r="33" fill="#fff8e0"/>${digit(n, 360 + i * 100, 127, '#2a546e')}`).join('')}`)}
  ${has('g_bucket') ? '' : at('hook', 'A copper bucket', [70, 210, 100, 110], `<path d="M120 210v24" stroke="#e0a83a" stroke-width="7"/>${put('g_bucket', 120, 268, 1.3)}`)}
  ${at('pump', 'A rainwater spout', [170, 240, 120, 160], '<path d="M180 280h74q16 0 16 18v26" fill="none" stroke="#d88a5a" stroke-width="18" stroke-linecap="round"/><path class="bob" d="M270 330q10 26 0 46-10-20 0-46z" fill="#6ac8f4"/>')}
  ${at('locker', 'A brass supply locker', [312, 244, 154, 206], `<rect x="318" y="252" width="142" height="192" rx="10" fill="#4a7a8a"/>${[0, 1, 2].map((i) => `<rect x="${330 + i * 40}" y="280" width="34" height="46" rx="6" fill="#fff8e0"/><text x="${347 + i * 40}" y="314" text-anchor="middle" style="font-family:var(--puffy)" font-size="26" fill="#2a546e">${has('g_gauges') ? s.codes.pipes[i] : '?'}</text>`).join('')}<rect x="332" y="348" width="114" height="44" rx="6" fill="${has('g_gauges') ? '#ffd23e' : '#356070'}"/>`)}
  ${at('mill', 'The wooden waterwheel', [516, 216, 210, 210], `<g transform="translate(620 320)">${spin(0, 0, 5, `<circle r="86" fill="none" stroke="#c98a4a" stroke-width="16"/>${many(8, (i) => `<path d="M0-86V86" stroke="#a56c38" stroke-width="10" transform="rotate(${i * 22.5})"/>`)}<circle r="24" fill="${has('g_oiled') ? '#ffd23e' : '#7a4a2a'}"/>`, has('g_splash') ? 'spin' : '')}</g>`)}
  ${at('door', 'A round brass hatch', [774, 186, 186, 240], `<circle cx="866" cy="306" r="92" fill="#e0a83a"/>${has('door2') ? '<circle class="glowy" cx="866" cy="306" r="76" fill="#ffe9a0"/>' : '<circle cx="866" cy="306" r="76" fill="#3a6a7a"/><circle cx="866" cy="306" r="18" fill="#1e3c54"/>'}`)}`;
}

function orchard(s, has) {
  return `<defs><linearGradient id="oc3" x2="0" y2="1"><stop stop-color="#8fdcff"/><stop offset="1" stop-color="#e8ffe0"/></linearGradient></defs>
  <rect width="1000" height="560" fill="url(#oc3)"/>
  <circle cx="150" cy="86" r="46" fill="#fff2a0"/><path d="M0 420h1000v140H0z" fill="#58b85a"/><path d="M0 412h1000v12H0z" fill="#7ad87a"/>
  ${has('g_stool') ? '' : at('stool', 'A wooden footstool', [74, 376, 110, 96], put('g_step', 128, 424, 1.35))}
  ${at('tree', 'The golden orchard tree', [200, 90, 270, 360], `<path d="M316 440V230h38v210z" fill="#8a5a34"/><g fill="#4fae5a"><circle cx="280" cy="210" r="68"/><circle cx="386" cy="210" r="72"/><circle cx="334" cy="150" r="74"/></g>${has('g_pick') ? '' : `<g class="sway" style="--o:350px 180px">${put('g_apple', 354, 214, 1.15)}</g>`}${has('g_place') ? put('g_step', 336, 412, 1.2) : ''}`)}
  ${at('tortoise', 'The sleepy orchard tortoise', [450, 396, 150, 108], `<g class="${has('g_tortoise') ? 'bob' : ''}"><path d="M474 470q6-54 56-54t56 54z" fill="#5a8a4a"/><path d="M490 462q40-34 80 0" stroke="#8fd46a" stroke-width="6" fill="none"/><circle cx="592" cy="456" r="18" fill="#8fd46a"/><circle cx="598" cy="452" r="4" fill="#1d2350"/><path d="M484 470v16M564 470v16" stroke="#6aa85a" stroke-width="14" stroke-linecap="round"/></g>`)}
  ${at('frog', 'The singing orchard robin', [530, 190, 110, 104], `<path d="M540 274h90" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/><g class="bob"><ellipse cx="585" cy="242" rx="28" ry="22" fill="#8a5a3c"/><ellipse cx="594" cy="248" rx="18" ry="15" fill="#e8504a"/><circle cx="602" cy="218" r="15" fill="#8a5a3c"/><path d="M615 216l16 4-14 7z" fill="#ffb02e"/><circle cx="606" cy="215" r="3.5" fill="#fff"/><circle cx="607" cy="215" r="1.8" fill="#1d2350"/></g>`)}
  ${BELL.map((c, i) => { const x = 650 + i * 52, y = 264 + (i % 2) * 32; return at(`bell${i}`, `Fruit bell ${i + 1}`, [x - 24, y - 48, 48, 100], `<path d="M${x} 40v${y - 60}" stroke="#58b85a" stroke-width="5"/><g class="bell"><circle class="halo" cx="${x}" cy="${y + 12}" r="36" fill="${c}" opacity="0"/><circle cx="${x}" cy="${y + 12}" r="22" fill="${c}"/><path d="M${x} ${y - 10}q8-12 16-4-4 10-16 4z" fill="#4fae5a"/></g>`); }).join('')}
  ${at('door', 'A clipped hedge gate', [856, 186, 136, 250], `<path d="M858 436V250q0-66 68-66t68 66v186z" fill="#2f7a4a"/>${has('door3') ? '<path class="glowy" d="M874 436V256q0-52 52-52t52 52v180z" fill="#fff6c0"/>' : '<path d="M874 436V256q0-52 52-52t52 52v180z" fill="#4a9a62"/><circle cx="926" cy="340" r="24" fill="#ffd23e"/><circle cx="926" cy="340" r="14" fill="#2f7a4a"/>'}`)}`;
}

function dome(s, has) {
  const go = has('g_lensfit'), h = s.codes.sundial[0];
  return `<defs><linearGradient id="dm3" x2="0" y2="1"><stop stop-color="${go ? '#5fc8f0' : '#244a6a'}"/><stop offset="1" stop-color="${go ? '#ffe9a0' : '#4a7a78'}"/></linearGradient></defs>
  <rect width="1000" height="560" fill="url(#dm3)"/>
  <g fill="none" stroke="#ffffff55" stroke-width="7"><path d="M0 100Q500-90 1000 100M0 260h1000"/>${many(7, (i) => `<path d="M${i * 166} 0V450"/>`)}</g>
  <path d="M0 448h1000v112H0z" fill="#c88a5a"/><path d="M0 440h1000v12H0z" fill="#f0c898"/>
  ${go ? '<circle class="pulse" cx="450" cy="230" r="180" fill="#fff6b0" opacity=".32"/>' : ''}
  ${at('scope', 'A botanical brass lens', [90, 290, 170, 162], '<path d="M180 370l-34 82M180 370l34 82" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/><circle cx="180" cy="336" r="40" fill="#e0a83a"/><circle cx="180" cy="336" r="30" fill="#c8f6ff"/>')}
  ${at('works', 'The grand sundial dome', [310, 90, 280, 350], `<path d="M330 442V240q0-124 120-124t120 124v202z" fill="none" stroke="#e0a83a" stroke-width="14"/>
    <circle cx="450" cy="236" r="88" fill="${go ? '#fffbe0' : '#cde4e8'}" stroke="#e0a83a" stroke-width="12"/>
    ${has('g_mount') ? put('g_crystal', 450, 236, 1.15) : '<circle cx="450" cy="236" r="24" fill="none" stroke="#e0a83a" stroke-width="4" stroke-dasharray="7 6"/>'}
    ${go ? put('g_lens', 450, 366, 1.1) : '<circle cx="450" cy="366" r="26" fill="none" stroke="#e0a83a" stroke-width="4" stroke-dasharray="7 6"/>'}`)}
  ${at('cuckoo', 'The golden sunbird', [608, 128, 124, 178], `<path d="M622 288v-86h94v86z" fill="#4a9a62"/><path d="M604 206l65-64 65 64-12 12-53-50-53 50z" fill="#ffb02e"/><circle cx="669" cy="232" r="26" fill="#2b2140"/>${go ? '<g class="cuck"><circle cx="669" cy="234" r="19" fill="#ffd23e"/><path d="M684 232l22 5-20 9z" fill="#ff7a2e"/><circle cx="674" cy="229" r="5" fill="#fff"/><circle cx="675" cy="229" r="2.5" fill="#2b2140"/></g>' : '<text x="698" y="202" font-size="24" fill="#fff" class="tw">z</text>'}`)}
  ${at('chest', 'The conservatory chest', [590, 380, 160, 110], `<rect x="594" y="396" width="152" height="82" rx="10" fill="#3f8a62"/><rect x="590" y="398" width="160" height="14" fill="#ffd23e"/><rect x="606" y="424" width="128" height="38" rx="8" fill="#1e4a38"/>${[0, 1, 2, 3].map((i) => has('g_chest') ? `<g transform="translate(${624 + i * 30} 443) scale(.42)">${shape[SHAPES[s.codes.botany[i]]]}</g>` : `<circle cx="${624 + i * 30}" cy="443" r="10" fill="#2f6a52"/>`).join('')}`)}
  ${at('door', 'The sunlit garden door', [770, 160, 170, 290], `<path d="M766 450V250q0-88 88-88t88 88v200z" fill="#ffc88a"/>${has('door4') ? '<path d="M782 450V254q0-74 72-74t72 74v196z" fill="#fff2c0" class="glowy"/>' : ''}<g class="${has('door4') ? 'ajar' : ''}" style="transform-origin:782px 320px"><path d="M782 450V254q0-74 72-74t72 74v196z" fill="#3f8a6a"/><circle cx="854" cy="272" r="50" fill="#ffd23e"/><circle cx="854" cy="272" r="40" fill="#fff"/><path d="M854 272v-20" stroke="#e2453f" stroke-width="8" stroke-linecap="round" transform="rotate(${has('door4') ? h * 30 : 0} 854 272)"/><path d="M854 272v-28" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/></g>`)}`;
}

export const TALE_DRAWS = [
  null,
  [landing, toymaker, library, loft, belfry],
  [shed, pavilion, cistern, orchard, dome],
];
