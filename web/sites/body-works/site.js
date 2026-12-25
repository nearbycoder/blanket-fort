import { h, $, $$, ready, button, sayButton, sound, beep, calm, shuffle, party, pick } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import { backdrop } from '/shared/scenery.js';
import { INFO, FOODS, TRIVIA } from './parts.js';
await ready;
backdrop({ from: '#1c1038', to: '#7a1f3f', shapes: ['cell', 'cell', 'cell', 'dot'], colours: ['#e0485c', '#c23049', '#ff8f8f'], n: 34, drift: [34, -5], size: [6, 26], alpha: .5 });
const g = (p, s) => `<g data-p="${p}" tabindex="0" role="button" aria-label="${INFO[p][0]}">${s}</g>`;
const both = (s) => `${s}<g transform="translate(300 0) scale(-1 1)">${s}</g>`;
const line = (d, w, c) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const bone = (d, w) => line(d, w + 4, '#a58b68') + line(d, w, '#fffaf0');
const BODY = 'M106 134Q150 118 194 134L186 230 192 320Q150 346 108 320L114 230z';
const arms = (w, c) => both(line('M104 152Q88 204 80 262L64 336', w, c));
const legs = (w, c) => both(line('M126 326L119 458 116 584', w, c) + line('M116 596l-14 6', w * .8, c));
const flesh = (c, o = 1) => `<g opacity="${o}">${line('M150 90v40', 30, c)}${arms(34, c)}${legs(46, c)}<path d="${BODY}" fill="${c}" stroke="${c}" stroke-width="16" stroke-linejoin="round"/><ellipse cx="150" cy="58" rx="37" ry="46" fill="${c}"/>${both(line('M62 344l-5 20M66 346l0 24M71 344l6 22M60 338l-14 12', 9, c))}</g>`;
const dot = (x, y, r, c, st = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${st ? ` stroke="${st}" stroke-width="2"` : ''}/>`;

const LAYERS = {
  skin: ['Skin', () =>
    g('skin', flesh('#c98a62'))
    + g('hair', '<path d="M111 60C104 14 130 2 152 4s46 14 37 56c-4-18-12-26-22-28-20 4-42 2-48-4-5 8-7 18-8 32z" fill="#3a2118"/>')
    + g('brows', both('<path d="M126 48q9-5 18-1" fill="none" stroke="#3a2118" stroke-width="4" stroke-linecap="round"/><circle cx="135" cy="46" r="8" fill="#0000"/>'))
    + g('eyes', '<g fill="#fff"><ellipse cx="135" cy="60" rx="8" ry="6"/><ellipse cx="165" cy="60" rx="8" ry="6"/></g><circle cx="135" cy="60" r="4" fill="#42200e"/><circle cx="165" cy="60" r="4" fill="#42200e"/>')
    + g('lashes', both('<path d="M127 56l-3-3M132 54l-1-4M139 54l1-4M143 56l3-3" stroke="#24120a" stroke-width="2" stroke-linecap="round"/><circle cx="135" cy="54" r="6" fill="#0000"/>'))
    + '<path d="M108 262h84l4 66-40 30h-12l-40-30z" fill="#3f9fdc"/><path d="M104 326l42 8-2 60-46 0zM196 326l-42 8 2 60 46 0z" fill="#3f9fdc"/>'
    + '<g class="eyelid" fill="#b87a54"><ellipse cx="135" cy="60" rx="9" ry="7"/><ellipse cx="165" cy="60" rx="9" ry="7"/></g>'
    + g('ears', both('<path d="M113 52q-14-6-13 10 2 14 14 12z" fill="#b87a54"/>'))
    + g('cheeks', both('<ellipse cx="127" cy="73" rx="8" ry="5" fill="#ff7f8f66"/>'))
    + g('freckles', both('<g fill="#8c4e28"><circle cx="129" cy="70" r="1.4"/><circle cx="134" cy="73" r="1.4"/><circle cx="139" cy="71" r="1.3"/></g><circle cx="134" cy="72" r="7" fill="#0000"/>'))
    + g('nose', '<circle cx="150" cy="70" r="10" fill="#0000"/><path d="M150 62q-6 13 2 13" fill="none" stroke="#7a4527" stroke-width="3" stroke-linecap="round"/>')
    + g('mouth', '<path d="M137 85q13 16 26 0z" fill="#fff" stroke="#7a4527" stroke-width="3" stroke-linejoin="round"/>')
    + g('lips', '<path d="M136 85q14-4 28 0q-14 4-28 0z" fill="#d96a74"/><circle cx="150" cy="84" r="8" fill="#0000"/>')
    + g('neckskin', '<rect x="136" y="102" width="28" height="22" rx="8" fill="#c1815a"/>')
    + g('sweat', both('<path d="M116 156q4 6 0 10q-4-4 0-10z" fill="#9fe8ff"/><circle cx="116" cy="161" r="11" fill="#0000"/>'))
    + g('arms2', both(line('M92 196L80 262L70 312', 26, '#c98a62') + line('M84 214l5 2M80 236l5 2M77 258l5 1M86 226l5 1', 2, '#a86a44')))
    + g('elbows', both('<ellipse cx="82" cy="252" rx="11" ry="8" fill="#b87a54"/><path d="M77 251q5 3 10 0M78 255q4 2 8 0" stroke="#8a5232" stroke-width="1.8" fill="none"/>'))
    + g('palms', both('<circle cx="64" cy="340" r="10" fill="#d99a72"/><path d="M60 338q4-3 8 0M61 342q3-2 6 0" stroke="#9e623e" stroke-width="1.5" fill="none"/>'))
    + g('knuckles', both('<g stroke="#8a5232" stroke-width="1.8"><path d="M56 352h5M64 356h5M72 353h5"/></g><circle cx="65" cy="354" r="9" fill="#0000"/>'))
    + g('nails', both('<g fill="#ffd9c4"><circle cx="57" cy="364" r="4.2"/><circle cx="66" cy="371" r="4.2"/><circle cx="77" cy="366" r="4.2"/><circle cx="46" cy="350" r="4.2"/></g><path d="M40 344h44v36H40z" fill="#0000"/>'))
    + g('belly', '<circle cx="150" cy="248" r="10" fill="#0000"/><path d="M146 247q4 5 8 0" fill="none" stroke="#7a4527" stroke-width="3"/>')
    + g('knees', both('<ellipse cx="119" cy="458" rx="13" ry="11" fill="#bd7e58"/><path d="M113 458q6 4 12 0" stroke="#8a5232" stroke-width="2" fill="none"/>'))
    + g('heels', both('<ellipse cx="122" cy="594" rx="11" ry="9" fill="#b4744e"/>'))
    + g('toenails', both('<g fill="#ffd9c4"><circle cx="96" cy="602" r="3.4"/><circle cx="102" cy="604" r="2.8"/><circle cx="108" cy="605" r="2.5"/></g><circle cx="102" cy="603" r="12" fill="#0000"/>'))],

  muscles: ['Muscles', () => {
    const m = '#c84c4c', d = '#8e2b33', p = (x) => `<path d="${x}" fill="${m}" stroke="${d}" stroke-width="2.5"/>`;
    return flesh('#e9b7a4')
      + g('face', '<ellipse cx="150" cy="58" rx="35" ry="44" fill="#c84c4c"/>' + both(line('M144 14q-26 14-26 44M140 40q-12 8-18 24M142 74q-10 4-16 18', 2.5, d)) + '<ellipse cx="136" cy="58" rx="9" ry="7" fill="#fff"/><ellipse cx="164" cy="58" rx="9" ry="7" fill="#fff"/><circle cx="136" cy="58" r="4"/><circle cx="164" cy="58" r="4"/><path d="M138 84h24" stroke="#fff" stroke-width="5"/>')
      + g('blinkm', both('<circle cx="136" cy="58" r="12" fill="none" stroke="#ff9aa2" stroke-width="3" stroke-dasharray="3 3"/>'))
      + g('tonguem', '<ellipse cx="150" cy="87" rx="9" ry="5" fill="#e85872" stroke="#8e2b33" stroke-width="2"/>')
      + g('jaw', both(p('M118 66q-2 22 14 30 6-12 0-28z')))
      + g('neckm', both(p('M142 98l-10 32 10 2 8-30z')))
      + g('traps', both(p('M138 112q-18 8-30 22l20 4 12-16z')))
      + g('shoulder', both(p('M112 132q-24 6-22 44 14-6 20-22z')))
      + g('pecs', both(p('M148 138q-26-6-36 8 0 34 20 38 14 0 16-12z')))
      + g('ribm', both('<path d="M114 184l14 4M114 196l14 4M114 208l14 4" stroke="#f09292" stroke-width="4" stroke-linecap="round"/><rect x="110" y="180" width="22" height="36" fill="#0000"/>'))
      + g('biceps', both(p('M102 172q-16 18-16 50 8 10 14 0 8-26 8-46z')))
      + g('triceps', both(p('M84 180q-10 20-8 44l8 2q2-22 6-42z')))
      + g('forearm', both(p('M84 230q-12 40-20 98 6 6 10 0 14-40 20-92z') + line('M82 246q-8 36-12 78', 2, d)))
      + g('wristm', both(line('M66 320l-4 18M71 322l-3 18', 3, '#fff0e0') + '<circle cx="66" cy="330" r="10" fill="#0000"/>'))
      + g('thumbm', both('<ellipse cx="56" cy="346" rx="7" ry="10" fill="#d85c5c" stroke="#8e2b33" stroke-width="2"/>'))
      + g('abs', both([190, 214, 238, 262].map((y) => `<rect x="126" y="${y}" width="22" height="21" rx="7" fill="${m}" stroke="${d}" stroke-width="2.5"/>`).join('')))
      + g('obliques', both(p('M120 186l-4 108 12 20-6-122z')))
      + g('hipflex', both(p('M114 294l16 32 10-8-14-28z')))
      + g('glutes', both(p('M102 308q-6 26 10 38l10-16-6-22z')))
      + g('quads', both(p('M106 322q-8 66 8 124 10 6 16-2 14-60 16-108z') + line('M124 330q-6 60-2 110', 2.5, d)))
      + g('shin', both(p('M108 462q-6 50 4 108h10q10-60 6-108z')))
      + g('calves', both(p('M126 464q12 26 4 64l-8 4q4-36-2-64z')))
      + g('achilles', both(line('M124 532l-4 58', 5, '#fff4e8') + '<circle cx="122" cy="564" r="11" fill="#0000"/>'));
  }],

  bones: ['Bones', () =>
    flesh('#f3cdbd')
    + g('spine', `${[...Array(18)].map((_, i) => `<rect x="142" y="${106 + i * 11}" width="16" height="8" rx="3" fill="#fffaf0" stroke="#a58b68" stroke-width="2"/>`).join('')}`)
    + g('scapula', both('<path d="M114 142l20 12-10 34-16-14z" fill="#f6ecda" stroke="#a58b68" stroke-width="2"/>'))
    + g('ribs', both([...Array(8)].map((_, i) => bone(`M146 ${146 + i * 12}Q${112 - Math.sin(i / 7 * 3) * 6} ${138 + i * 12} ${116} ${162 + i * 12}Q${124} ${174 + i * 11} 142 ${166 + i * 9}`, 3.5)).join('')))
    + g('sternum', '<path d="M144 142h12l3 14-4 6 3 34-8 12-8-12 3-34-4-6z" fill="#fffaf0" stroke="#a58b68" stroke-width="2.5"/>')
    + g('hyoid', '<path d="M140 112q10 8 20 0" fill="none" stroke="#fffaf0" stroke-width="4.5" stroke-linecap="round"/><circle cx="150" cy="114" r="10" fill="#0000"/>')
    + g('collar', both(bone('M146 138Q124 128 106 142', 5)))
    + g('pelvis', '<path d="M106 292q20-10 38 12h12q18-22 38-12 0 32-26 44-18 14-36 0-26-12-26-44z" fill="#fffaf0" stroke="#a58b68" stroke-width="2.5"/><ellipse cx="136" cy="326" rx="7" ry="9" fill="#f3cdbd"/><ellipse cx="164" cy="326" rx="7" ry="9" fill="#f3cdbd"/>')
    + g('sacrum', '<path d="M140 302h20l-6 30h-8z" fill="#fffaf0" stroke="#a58b68" stroke-width="2"/>')
    + g('tail', '<path d="M145 336h10l-2 9h-6zM147 346h6l-3 9z" fill="#fffaf0" stroke="#a58b68" stroke-width="2"/><circle cx="150" cy="344" r="12" fill="#0000"/>')
    + g('hipjoint', both('<circle cx="116" cy="326" r="10" fill="#fffaf0" stroke="#a58b68" stroke-width="2.5"/>'))
    + g('arm', both(bone('M103 150L86 232', 8) + bone('M85 242L69 326', 5) + bone('M80 240L62 324', 4)))
    + g('elbowj', both('<circle cx="84" cy="237" r="9" fill="#fffaf0" stroke="#a58b68" stroke-width="2.5"/>'))
    + g('wrist', both('<rect x="58" y="324" width="16" height="10" rx="4" fill="#fffaf0" stroke="#a58b68" stroke-width="2"/>'))
    + g('hand', both(bone('M62 334l-14 14M60 338l-5 16M65 339l0 16M70 338l5 15', 4)))
    + g('fingers', both(bone('M55 354l-2 14M65 355l0 17M75 353l3 14', 3.5) + '<circle cx="65" cy="364" r="14" fill="#0000"/>'))
    + g('femur', both(bone('M114 334L120 446', 11)))
    + g('shins', both(bone('M120 468L117 574', 8) + bone('M110 470L109 572', 3.5)))
    + g('knee', both('<circle cx="120" cy="457" r="8.5" fill="#fffaf0" stroke="#a58b68" stroke-width="2.5"/>'))
    + g('ankle', both('<circle cx="116" cy="580" r="8" fill="#fffaf0" stroke="#a58b68" stroke-width="2.5"/>'))
    + g('heelbone', both('<ellipse cx="122" cy="596" rx="9" ry="7" fill="#fffaf0" stroke="#a58b68" stroke-width="2"/>'))
    + g('foot', both(bone('M114 594l-14 4M116 596l-10 7', 5)))
    + g('toebones', both(bone('M100 598l-9 3M106 603l-9 4', 3.5) + '<circle cx="96" cy="602" r="10" fill="#0000"/>'))
    + g('skull', '<path d="M114 52c0-28 16-40 36-40s36 12 36 40c0 12-5 18-9 22l-2 14h-50l-2-14c-4-4-9-10-9-22z" fill="#fffaf0" stroke="#a58b68" stroke-width="2.5"/><g fill="#5b4327"><ellipse cx="136" cy="56" rx="9" ry="10"/><ellipse cx="164" cy="56" rx="9" ry="10"/><path d="M150 66l-5 10h10z"/></g>')
    + g('nosebone', '<path d="M147 56h6l2 10h-10z" fill="#ffe8c4" stroke="#a58b68" stroke-width="2"/><circle cx="150" cy="62" r="8" fill="#0000"/>')
    + g('earbones', both('<circle cx="114" cy="62" r="5" fill="#ffd98a" stroke="#a58b68" stroke-width="2"/><circle cx="114" cy="62" r="10" fill="#0000"/>'))
    + g('teeth', '<rect x="132" y="80" width="36" height="14" rx="3" fill="#fff" stroke="#a58b68" stroke-width="2"/><path d="M139 80v14M146 80v14M154 80v14M161 80v14M132 87h36" stroke="#a58b68" stroke-width="1.6"/>')
    + g('chin', '<g class="chin"><path d="M124 78l3 16h46l3-16 5 4-6 22-12 8h-26l-12-8-6-22z" fill="#fffaf0" stroke="#a58b68" stroke-width="2.5" stroke-linejoin="round"/></g>')],

  organs: ['Squishy bits', () =>
    flesh('#f6d5c6')
    + g('brain', '<path d="M120 54c-8-24 14-42 30-38 18-6 40 14 30 40-6 12-22 12-30 6-10 8-26 4-30-8z" fill="#f09bb0" stroke="#b8577a" stroke-width="2.5"/><path d="M150 18v44M130 30q10 4 6 14M124 48q10-4 14 6M170 30q-10 4-6 14M176 48q-10-4-14 6" fill="none" stroke="#b8577a" stroke-width="2.5" stroke-linecap="round"/>')
    + g('tongue2', '<ellipse cx="150" cy="84" rx="11" ry="5" fill="#e86882" stroke="#9e2a44" stroke-width="2"/>')
    + g('saliva', both('<ellipse cx="126" cy="82" rx="6" ry="5" fill="#9ae0f4" stroke="#3c7e98" stroke-width="1.8"/>'))
    + g('tonsils', both('<circle cx="141" cy="96" r="4.5" fill="#ff8aa0" stroke="#9e2a44" stroke-width="1.6"/>'))
    + g('gullet', line('M155 88v140q4 6 12 6', 6, '#e7a37f') + line('M155 88v130', 12, '#0000'))
    + g('pipe', line('M146 92v44', 9, '#6f94b0') + line('M146 92v44', 5, '#cfe6f4') + '<path d="M141 102h10M141 110h10M141 118h10M141 126h10" stroke="#6f94b0" stroke-width="2"/>')
    + g('voicebox', '<rect x="140" y="96" width="12" height="11" rx="4" fill="#9bc0dc" stroke="#4a6e8a" stroke-width="2"/>')
    + g('thyroid', '<path d="M136 116q14 6 28 0q-4 14-14 8q-10 6-14-8z" fill="#e0708a" stroke="#96344c" stroke-width="2"/>')
    + g('lungs', '<g class="lung"><path d="M144 146q-28 4-30 58 0 20 16 16 14-4 14-20z" fill="#f2a3a3" stroke="#b45a62" stroke-width="2.5"/><path d="M156 146q28 4 30 58 0 20-16 16-14-4-14-20z" fill="#f2a3a3" stroke="#b45a62" stroke-width="2.5"/></g>')
    + g('bronchi', line('M146 136l-18 26M146 136l22 26M128 162l-8 16M168 162l8 16', 5, '#cfe6f4') + line('M146 136l-18 26M146 136l22 26', 2.5, '#6f94b0'))
    + g('alveoli', both('<g fill="#ffd0d6" stroke="#b45a62" stroke-width="1.4"><circle cx="120" cy="186" r="5"/><circle cx="127" cy="192" r="5"/><circle cx="119" cy="195" r="5"/></g><circle cx="122" cy="191" r="10" fill="#0000"/>'))
    + g('kidneys', both('<path d="M118 262q-10 14 2 26 10 4 8-8-4-6 0-12 0-10-10-6z" fill="#a3394a"/>'))
    + g('adrenal', both('<path d="M115 262l8-10 6 10z" fill="#ffd23a" stroke="#a67c10" stroke-width="1.8"/>'))
    + g('ureters', both(line('M124 282q4 30 22 56', 3.5, '#f4d478')))
    + g('dia', '<path class="lung" d="M112 224q38-24 76 0" fill="none" stroke="#c2584e" stroke-width="6" stroke-linecap="round"/>')
    + g('spleen', '<path d="M190 236q10 6 4 22-8 6-12-2 0-14 8-20z" fill="#8a4a8f" stroke="#5a2a60" stroke-width="2"/>')
    + g('liver', '<path d="M112 226q30-12 56 0-4 24-34 26-22 2-22-26z" fill="#9c4a35" stroke="#6b2d1e" stroke-width="2"/>')
    + g('gall', '<ellipse cx="136" cy="254" rx="6" ry="8" fill="#52b858" stroke="#286a2c" stroke-width="2"/>')
    + g('pancreas', '<path d="M142 260q16-6 36 0q-6 10-36 6z" fill="#f7c85c" stroke="#a87c1e" stroke-width="2"/>')
    + g('stomach', '<path d="M166 222q26 0 22 26-6 24-32 18-6-8 4-12 10-6 6-32z" fill="#eab06a" stroke="#ab7230" stroke-width="2.5"/>')
    + g('colon', line('M118 318v-44h64v46', 13, '#8f5560') + line('M118 318v-44h64v46', 9, '#d98f8a'))
    + g('appendix', '<path d="M118 318q-6 10-1 16" fill="none" stroke="#d98f8a" stroke-width="6" stroke-linecap="round"/><circle cx="116" cy="326" r="9" fill="#0000"/>')
    + g('guts', line('M130 290h38q6 6 0 11h-36q-6 6 0 11h36q6 6 0 11h-32', 11, '#a8563f') + line('M130 290h38q6 6 0 11h-36q-6 6 0 11h36q6 6 0 11h-32', 7.5, '#f2b295'))
    + g('rectum', line('M174 322q-12 16-24 28', 8, '#c07a78'))
    + g('bladder', '<ellipse cx="150" cy="342" rx="14" ry="11" fill="#f5d667" stroke="#b1902a" stroke-width="2.5"/>')
    + g('heart', '<g class="heart"><path d="M152 176c10-12 26-2 20 14-4 12-14 20-22 24-10-6-18-14-18-26 0-12 12-20 20-12z" fill="#d42f3f" stroke="#8d1524" stroke-width="2.5"/><path d="M150 176v-12M158 174l6-12" stroke="#d42f3f" stroke-width="6" stroke-linecap="round"/></g>')],

  nerves: ['Nerves', () => {
    const y = '#ffd23a', n = (d, w) => line(d, w + 3, '#b8860b') + line(d, w, y) + `<path class="zing" d="${d}" stroke="#fff" stroke-width="${w * .8}" fill="none" stroke-linecap="round"/>`;
    return flesh('#e8c4d8')
      + g('intercostal', both(n('M150 156Q124 156 108 178M150 180Q130 184 118 206M150 206Q132 212 120 236', 2)))
      + g('vagus', n('M154 96q16 40 4 100q-10 40 12 68', 2.6))
      + g('plexus', both(n('M146 134Q122 132 108 152', 4.5)))
      + g('radial', both(n('M108 152L94 200 84 234', 3)))
      + g('median', both(n('M88 242L72 326', 2.8)))
      + g('elbow', both(n('M150 134Q112 136 102 160L88 232 80 246 66 330', 3.4) + '<circle cx="84" cy="240" r="13" fill="#ff5f7e66" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 4"/>'))
      + g('tips', both(n('M66 330L57 362M66 330l0 38M66 330l11 34M66 330L46 349', 1.8) + '<g fill="#ff8fb8"><circle cx="57" cy="363" r="4.5"/><circle cx="66" cy="370" r="4.5"/><circle cx="77" cy="365" r="4.5"/><circle cx="46" cy="349" r="4.5"/></g>'))
      + g('femoral', both(n('M144 294Q132 330 128 400', 3)))
      + g('sciatic', both(n('M150 288Q128 296 122 330L118 456', 4.2)))
      + g('reflex', both('<circle cx="119" cy="456" r="13" fill="#7ff0d466" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 3"/>'))
      + g('tibial', both(n('M118 468L114 584', 3.4)))
      + g('toetips', both(n('M114 588l-16 12M114 588l-8 16', 2) + '<circle cx="102" cy="602" r="8" fill="#ff8fb888" stroke="#fff" stroke-width="2"/>'))
      + g('cord', n('M150 96V290', 7))
      + g('stem', '<rect x="143" y="68" width="14" height="28" rx="6" fill="#ffcf70" stroke="#b8860b" stroke-width="2"/>')
      + g('cerebellum', '<ellipse cx="150" cy="66" rx="22" ry="11" fill="#e892b8" stroke="#964068" stroke-width="2"/>')
      + g('brain2', '<path d="M120 54c-8-24 14-42 30-38 18-6 40 14 30 40-6 12-22 12-30 6-10 8-26 4-30-8z" fill="#ffb3cf" stroke="#b8577a" stroke-width="2.5"/>' + n('M150 60Q132 54 130 34M150 60Q168 54 170 34M150 60V24', 2))
      + g('optic', both(n('M136 64Q144 56 149 50', 3) + '<circle cx="135" cy="66" r="7" fill="#fff" stroke="#8a6a3a" stroke-width="2"/><circle cx="135" cy="67" r="3.2" fill="#1d2350"/>'))
      + g('olfactory', n('M150 62v14', 2.4) + dot(150, 76, 5, '#ffe066', '#b8860b'))
      + g('auditory', both(n('M114 62q12-2 22-8', 2.6) + dot(114, 62, 5, '#ffd23a', '#b8860b')))
      + g('facial', both(n('M124 72q10 8 18 14M124 72q8 0 14-4', 2)));
  }],

  blood: ['Blood pipes', () => {
    const pipe = (d, w, a, b) => line(d, w + 2.5, b) + line(d, w, a) + `<path class="flow" d="${d}" stroke="#ffffffb0" stroke-width="${w * .55}" fill="none" stroke-linecap="round"/>`;
    const A = (d, w) => pipe(d, w, '#e8364a', '#8d1524'), V = (d, w) => pipe(d, w, '#4f7fe8', '#22429a');
    return flesh('#f6dccf')
      + g('marrow_b', both('<ellipse cx="122" cy="390" rx="9" ry="30" fill="#d8405a66" stroke="#8d1524" stroke-width="2" stroke-dasharray="4 3"/>'))
      + g('veins', both(V('M68 330L92 236 110 160Q128 148 146 168', 3)) + V('M143 300V190', 6))
      + g('subclavian', both(A('M152 158Q126 142 108 164', 3.8)))
      + g('brachial', both(A('M108 164L92 234', 3.4)))
      + g('radial_p', both(A('M92 234L74 330', 3) + '<circle cx="74" cy="326" r="9" fill="#ff5f7e66" stroke="#fff" stroke-width="2"/>'))
      + g('doors', both(V('M112 584L114 460 116 332Q124 312 144 298', 4)))
      + g('iliac', both(A('M154 296Q134 312 126 332', 4.4)))
      + g('femoral_a', both(A('M126 332L122 460L120 572', 3.8)))
      + g('ankle_p', both(A('M120 572l-14 24M120 572l0 24', 2.4) + '<circle cx="114" cy="590" r="9" fill="#ff5f7e66" stroke="#fff" stroke-width="2"/>'))
      + g('tiny', both(A('M74 330l-14 32M74 330l-4 40M74 330l6 34M74 330l-24 20', 1.4) + V('M66 330l-3 30M66 330l10 32', 1.2) + '<path d="M40 340h46v36H40z" fill="#0000"/>'))
      + g('jugular', both(V('M144 166Q130 140 128 100L120 60', 3)))
      + g('neck', both(A('M150 164Q140 130 136 96L132 40M136 96Q124 74 124 50M134 60Q142 40 148 26', 3)))
      + g('pulmonary', both(V('M148 172q-18-8-26 8', 3.5) + A('M148 182q-18 6-24-2', 3.2)))
      + g('cap_lung', both('<circle cx="122" cy="180" r="12" fill="#e868a866" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/>'))
      + g('hepatic', A('M154 234q-22 2-32 10', 3.4) + V('M126 248q14-4 20-16', 3.2))
      + g('renal', both(A('M154 270l-28 4', 3.2) + V('M143 276l-18 0', 3)))
      + g('aorta', A('M150 178Q150 158 160 158 170 160 166 182L158 300', 7))
      + g('pump', '<g class="heart"><path d="M152 176c10-12 26-2 20 14-4 12-14 20-22 24-10-6-18-14-18-26 0-12 12-20 20-12z" fill="#4f7fe8" stroke="#22429a" stroke-width="2.5"/><path d="M152 176c10-12 26-2 20 14-4 12-14 20-22 24q6-20 2-38z" fill="#e8364a" stroke="#8d1524" stroke-width="2.5"/></g>')
      + g('coronary', line('M152 182q8 10 14 14M154 188q-8 10-12 14', 2.4, '#ffd23a'))
      + g('valve', '<circle cx="152" cy="190" r="6" fill="#fff" stroke="#8d1524" stroke-width="2"/>');
  }],

  senses: ['Senses', () =>
    flesh('#f3d6c4')
    + g('eyelids', both('<path d="M126 52q9-7 18 0" fill="none" stroke="#9e5e3a" stroke-width="3.5" stroke-linecap="round"/><circle cx="135" cy="50" r="8" fill="#0000"/>'))
    + g('iris', both('<circle cx="135" cy="60" r="8" fill="#fff" stroke="#4a2e1a" stroke-width="1.5"/><circle cx="135" cy="60" r="5" fill="#3a98d8"/><circle cx="135" cy="60" r="2.2" fill="#1d2350"/>'))
    + g('retina', both('<path d="M127 60a8 8 0 0 0 16 0" fill="none" stroke="#ff9a2e" stroke-width="3"/><circle cx="135" cy="66" r="7" fill="#0000"/>'))
    + g('tears', both('<path d="M124 58q-4 7 0 11q4-4 0-11z" fill="#7ee0ff" stroke="#2c88b0" stroke-width="1.5"/><circle cx="124" cy="64" r="9" fill="#0000"/>'))
    + g('earwax', both('<circle cx="109" cy="64" r="5" fill="#f0b83a" stroke="#a67210" stroke-width="1.6"/>'))
    + g('eardrum', both('<ellipse cx="115" cy="62" rx="4" ry="7" fill="#ffd8e0" stroke="#b84a66" stroke-width="2"/>'))
    + g('cochlea', both('<path d="M121 66a5 5 0 1 1 5-5a3 3 0 1 1-3 3" fill="none" stroke="#8a5ad0" stroke-width="2.5" stroke-linecap="round"/><circle cx="123" cy="63" r="8" fill="#0000"/>'))
    + g('balance', both('<path d="M119 52a6 6 0 1 1 8 0" fill="none" stroke="#4ad0b8" stroke-width="2.5"/><circle cx="123" cy="50" r="8" fill="#0000"/>'))
    + g('smellpatch', '<ellipse cx="150" cy="66" rx="8" ry="6" fill="#ffd23a" stroke="#b07c10" stroke-width="2"/>')
    + g('tastebuds', '<ellipse cx="150" cy="86" rx="13" ry="6" fill="#ff7a92" stroke="#a82848" stroke-width="2"/><g fill="#fff"><circle cx="144" cy="86" r="1.5"/><circle cx="150" cy="85" r="1.5"/><circle cx="156" cy="86" r="1.5"/></g>')
    + g('warmth', both('<circle cx="132" cy="172" r="10" fill="#ff7a4a88" stroke="#ff5a2a" stroke-width="2.5"/>'))
    + g('coldspot', both('<circle cx="132" cy="212" r="10" fill="#5fd0ff88" stroke="#1e88d0" stroke-width="2.5"/>'))
    + g('hairfeel', both('<path d="M90 202l-9-6M88 216l-9-5M86 230l-9-4" stroke="#8a5232" stroke-width="2.5" stroke-linecap="round"/><circle cx="84" cy="216" r="14" fill="#0000"/>'))
    + g('jointsense', both('<circle cx="82" cy="252" r="11" fill="#a87aff77" stroke="#6a3ad0" stroke-width="2.5"/>'))
    + g('stretch', both('<ellipse cx="122" cy="390" rx="10" ry="28" fill="#58d08a66" stroke="#288a52" stroke-width="2.5"/>'))
    + g('painspot', both('<path d="M118 456l4-10 4 10 10 4-10 4-4 10-4-10-10-4z" fill="#ff4d5a" stroke="#fff" stroke-width="1.5"/>'))
    + g('vibe', both('<circle cx="64" cy="346" r="12" fill="#ffd23a77" stroke="#e09a10" stroke-width="2.5" stroke-dasharray="3 3"/>'))
    + g('tickle', both('<ellipse cx="110" cy="596" rx="14" ry="8" fill="#ff8fc499" stroke="#d0387a" stroke-width="2"/>'))],

  defences: ['Defences', () =>
    flesh('#e9e0f4')
    + g('barrier', '<path d="M106 134Q150 118 194 134L186 230 192 320Q150 346 108 320L114 230z" fill="#d0c4e844" stroke="#7a5ad0" stroke-width="4" stroke-dasharray="7 5"/>')
    + g('fever', '<circle cx="150" cy="34" r="15" fill="#ff6a4a88" stroke="#ffcf4a" stroke-width="3"/><path d="M150 24v16" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="150" cy="40" r="4" fill="#fff"/>')
    + g('lysozyme', both('<path d="M135 60q-5 9 0 13q5-4 0-13z" fill="#70e8ff" stroke="#1e88b0" stroke-width="2"/>'))
    + g('nosehairs', '<circle cx="150" cy="70" r="8" fill="#b898d8" stroke="#6a4aa0" stroke-width="2"/><path d="M146 70h8M150 66v8" stroke="#fff" stroke-width="1.8"/>')
    + g('snot', '<path d="M150 78v22" stroke="#78e080" stroke-width="7" stroke-linecap="round"/>')
    + g('tonsils_d', both('<circle cx="140" cy="94" r="6" fill="#ff7a92" stroke="#a82848" stroke-width="2"/>'))
    + g('lymphneck', both('<g fill="#58d08a" stroke="#24804a" stroke-width="2"><circle cx="132" cy="112" r="5.5"/><circle cx="130" cy="124" r="5.5"/></g>'))
    + g('thymus', '<path d="M140 144q10-8 20 0q4 20-10 24q-14-4-10-24z" fill="#9a7aff" stroke="#5a3ac0" stroke-width="2.5"/>')
    + g('lympharm', both('<g fill="#58d08a" stroke="#24804a" stroke-width="2"><circle cx="108" cy="166" r="6"/><circle cx="102" cy="178" r="5.5"/></g>'))
    + g('stomachacid', '<path d="M164 222q24 0 20 24-6 22-30 16-4-8 4-12 10-6 6-28z" fill="#a8e858" stroke="#4a8a1e" stroke-width="2.5"/>')
    + g('spleen_d', '<path d="M190 234q11 6 5 24-8 6-13-2 0-14 8-22z" fill="#9a50b0" stroke="#5a2470" stroke-width="2.5"/>')
    + g('gutbugs', '<ellipse cx="150" cy="296" rx="28" ry="18" fill="#ffd98a88" stroke="#c88a28" stroke-width="2.5"/><g fill="#48a868"><circle cx="138" cy="292" r="4"/><circle cx="150" cy="298" r="4"/><circle cx="162" cy="292" r="4"/><circle cx="145" cy="304" r="3.5"/><circle cx="157" cy="302" r="3.5"/></g>')
    + g('lymphgroin', both('<g fill="#58d08a" stroke="#24804a" stroke-width="2"><circle cx="126" cy="322" r="6"/><circle cx="134" cy="332" r="5.5"/></g>'))
    + g('whitecells', both('<circle cx="88" cy="222" r="12" fill="#fff" stroke="#6a5ad0" stroke-width="2.5"/><circle cx="86" cy="220" r="4" fill="#6a5ad0"/><circle cx="91" cy="225" r="3.5" fill="#6a5ad0"/>'))
    + g('antibodies', both('<path d="M74 282v12M74 282l-8-8M74 282l8-8" stroke="#ffd23a" stroke-width="4" stroke-linecap="round"/><circle cx="74" cy="284" r="14" fill="#0000"/>'))
    + g('platelets', both('<g fill="#b87aff" stroke="#6a30b8" stroke-width="1.8"><circle cx="60" cy="344" r="5"/><circle cx="70" cy="348" r="5"/><circle cx="64" cy="356" r="5"/></g>'))
    + g('marrow_d', both('<rect x="114" y="366" width="12" height="58" rx="6" fill="#ff7a8a" stroke="#a8283a" stroke-width="2.5"/>'))
    + g('scab', both('<ellipse cx="118" cy="462" rx="14" ry="9" fill="#9a4228" stroke="#5a2010" stroke-width="2.5"/>'))],
};

document.head.append(h('style', '.heart{transform-origin:152px 194px;animation:b var(--b,.8s) infinite}@keyframes b{0%,40%,100%{transform:none}12%{transform:scale(1.14)}26%{transform:scale(1.04)}}.lung{transform-origin:150px 190px;animation:l 4s ease-in-out infinite}@keyframes l{50%{transform:scale(1.05)}}.zing{stroke-dasharray:5 60;animation:zing 1.6s linear infinite}@keyframes zing{from{stroke-dashoffset:65}}.flow{stroke-dasharray:3 13;animation:flow .9s linear infinite}@keyframes flow{from{stroke-dashoffset:16}}.chin{animation:chat 3.4s infinite}@keyframes chat{0%,60%,72%,84%,100%{transform:none}66%,78%,90%{transform:translateY(6px)}}.food{transition:none;pointer-events:none}@media(prefers-reduced-motion:reduce){.zing,.flow,.chin{animation:none}}'));

const fig = h('div', { class: 'fig' }), booth = h('div', { class: 'booth' }, fig), about = h('div', { class: 'about' }), tabs = h('div', { class: 'row', style: 'margin-bottom:16px' }), extra = h('div'), chipBox = h('div', { class: 'chips' });
const partsOf = (k) => [...new Set([...LAYERS[k][1]().matchAll(/data-p="(\w+)"/g)].map((m) => m[1]))];
const totalParts = Object.keys(INFO).length;
let curLayer = 'skin', triviaIdx = Math.floor(Math.random() * TRIVIA.length);

function layer(k) {
  curLayer = k; history.replaceState(null, '', '#' + k);
  const old = $('.now', fig);
  fig.replaceChildren(h('div', { class: 'now', svg: `<svg viewBox="26 0 248 616" role="group" aria-label="A body">${LAYERS[k][1]().replace(/\.500/g, '.5')}</svg>` }));
  if (old && !calm) { old.className = 'was'; old.inert = true; fig.append(old); setTimeout(() => old.remove(), 860); booth.classList.remove('zap'); void booth.offsetWidth; booth.classList.add('zap'); setTimeout(() => booth.classList.remove('zap'), 900); sfx('whoosh'); }
  tabs.replaceChildren(...Object.entries(LAYERS).map(([id, [n]]) => h('button', { class: 'btn soft', type: 'button', 'aria-pressed': String(id === k), onclick: () => layer(id) }, n)));
  const plist = partsOf(k);
  about.replaceChildren(h('h2', LAYERS[k][0]), h('p', `Tap any of the ${plist.length} parts on this layer (${totalParts} parts in the whole body!) to find out what it does.`));
  chipBox.replaceChildren(...plist.map((p) => h('button', { type: 'button', 'data-chip': p, onclick: () => { const el = $(`.now [data-p="${p}"]`, fig); if (el) tell(el); } }, INFO[p][0])));
  extra.replaceChildren(...[
    !hunt && h('div', { class: 'beat' }, h('h3', `Parts in ${LAYERS[k][0]} (${plist.length})`), chipBox),
    !hunt && k === 'organs' && lunch(),
    !hunt && (k === 'organs' || k === 'blood') && pulse(),
    !hunt && triviaCard(),
    !hunt && h('div', { class: 'beat game' }, h('h3', 'Find it!'), h('p', 'I name a part from any layer. You tap it.'), button('Play', start)),
  ].filter(Boolean));
  for (const e of $$('.now [data-p]', fig)) { const go = () => tell(e); e.onclick = go; e.onkeydown = (x) => { if (x.key === 'Enter' || x.key === ' ') { x.preventDefault(); go(); } }; }
}

function tell(e) {
  if (hunt) return guess(e);
  $$('.on', fig).forEach((x) => x.classList.remove('on')); e.classList.add('on');
  $$('[data-chip]', chipBox).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.chip === e.dataset.p)));
  const [n, t, more] = INFO[e.dataset.p]; sound.tick();
  about.replaceChildren(h('h2', n), h('p', t), h('div', { class: 'row' }, sayButton(`${n}. ${t}`), more && h('a', { class: 'btn', href: `/sites/rabbit-hole/#${more}` }, 'Read more')));
}

// The finding game: eight parts from across all 8 layers
let hunt = null;
function start() { hunt = { todo: shuffle(Object.keys(LAYERS).map((k) => [k, pick(partsOf(k))])), n: 0, first: 0, miss: 0 }; ask(); }
function ask() {
  const [k, p] = hunt.todo[hunt.n]; hunt.miss = 0; if (curLayer !== k) layer(k); extra.replaceChildren();
  about.replaceChildren(h('h2', `Where is the ${INFO[p][0].toLowerCase()}?`), h('p', `Number ${hunt.n + 1} of 8. Tap it on the body.`), h('div', { class: 'row' }, sayButton(`Where is the ${INFO[p][0]}?`), button('Stop playing', stop, { class: 'btn soft' })));
}
function stop() { hunt = null; layer(curLayer); }
function guess(e) {
  const [, p] = hunt.todo[hunt.n], got = e.dataset.p; if (hunt.wait) return;
  if (got !== p) { hunt.miss++; sound.bad(); $('p', about).textContent = `That is the ${INFO[got][0].toLowerCase()}. ${hunt.miss > 1 ? 'Look for the one that is glowing.' : 'Good to know. Try again.'}`; if (hunt.miss > 1) $$(`[data-p="${p}"]`, $('.now', fig)).forEach((x) => x.classList.add('on')); return; }
  if (!hunt.miss) hunt.first++; hunt.wait = true; sound.good(); $$('.on', fig).forEach((x) => x.classList.remove('on')); e.classList.add('on');
  const r = e.getBoundingClientRect(); party(r.left + r.width / 2, r.top + r.height / 2, 22);
  const last = ++hunt.n === hunt.todo.length;
  about.replaceChildren(h('h2', 'You found it!'), h('p', INFO[p][1]), h('div', { class: 'row' }, sayButton(INFO[p][1]), button(last ? 'How did I do?' : 'Next one', () => {
    hunt.wait = false; if (!last) return ask(); const n = hunt.first; hunt = null; sound.win(); layer(curLayer);
    about.replaceChildren(h('h2', `${n} out of 8 first time`), h('p', n > 6 ? 'You could be a doctor by teatime.' : 'And now you know where all of them are.'), h('div', { class: 'row' }, button('Play again', start)));
  })));
}

// Feed the body any of 9 foods and follow its digestion!
const PATHS = [
  [[[150, 86]], 'eat'],
  [[[153, 100], [153, 160], [153, 226], [166, 236]], 'squish'],
  [[[176, 232], [172, 250], [182, 240], [168, 256]], 'bubbles'],
  [[[134, 290], [168, 290], [170, 301], [132, 301], [130, 312], [168, 312], [168, 323], [136, 323]], 'squish'],
  [[[118, 318], [118, 274], [150, 274], [182, 274], [182, 318]], 'bubble'],
  [[[164, 336], [150, 356]], 'water-flush'],
];
const WATER_PATHS = [
  [[[150, 86]], 'splash'],
  [[[153, 100], [153, 160], [153, 226], [166, 236]], 'bubble'],
  [[[174, 236], [166, 254]], 'bubbles'],
  [[[138, 292], [166, 292], [166, 308]], 'splash'],
  [[[120, 274], [128, 304], [146, 338]], 'bubbles'],
  [[[150, 344], [150, 360]], 'water-flush'],
];
let foodIdx = 0;
function lunch() {
  let i = 0;
  const pickRow = h('div', { class: 'foods' }), meta = h('p', { style: 'margin:0 0 10px' }), go = h('div');
  const b = button('', async () => {
    const fd = FOODS[foodIdx], svg = $('.now svg', fig), pts = (fd.id === 'water' ? WATER_PATHS : PATHS)[i], step = fd.steps[i];
    b.disabled = true; let f = $('.food', svg); if (!f) { f = document.createElementNS('http://www.w3.org/2000/svg', 'g'); f.setAttribute('class', 'food'); f.at = [40, 70]; svg.append(f); }
    f.innerHTML = i < 2 ? fd.art[0] : i < 4 ? fd.art[1] : fd.art[2];
    sfx(pts[1]);
    for (const to of pts[0]) { const [x, y] = f.at; await new Promise((ok) => { const t0 = performance.now(), len = calm ? 1 : Math.max(220, Math.hypot(to[0] - x, to[1] - y) * 12); const tick = (n) => { const k = Math.min(1, (n - t0) / len); f.setAttribute('transform', `translate(${x + (to[0] - x) * k} ${y + (to[1] - y) * k}) scale(${1 + Math.sin(k * 6.28) * .16} ${1 - Math.sin(k * 6.28) * .16})`); k < 1 ? requestAnimationFrame(tick) : ok(); }; requestAnimationFrame(tick); }); f.at = to; }
    about.replaceChildren(h('h2', `${fd.emoji} ${step[1]}`), h('p', step[2]), h('div', { class: 'row' }, sayButton(`${step[1]}. ${step[2]}`)));
    i = (i + 1) % 6; b.disabled = false; b.textContent = i ? fd.steps[i][0] : `Eat another ${fd.name.toLowerCase()}`; if (!i) { f.remove(); sound.good(); }
  });
  const selectFood = (idx) => {
    foodIdx = idx; i = 0; $('.now .food', fig)?.remove();
    const fd = FOODS[foodIdx];
    meta.textContent = `${fd.emoji} ${fd.name} (${fd.time}) — ${fd.nutrients}`;
    b.textContent = `Feed: ${fd.name}`;
    pickRow.replaceChildren(...FOODS.map((f, j) => h('button', { type: 'button', 'aria-pressed': String(j === foodIdx), onclick: () => { sound.tick(); selectFood(j); } }, `${f.emoji} ${f.name}`)));
  };
  selectFood(foodIdx); go.append(b);
  return h('div', { class: 'beat' }, h('h3', 'Feed the body! (9 foods)'), pickRow, meta, go);
}

// Quirky body trivia deck (36 facts)
function triviaCard() {
  const txt = h('p', { style: 'margin:0 0 12px' }, TRIVIA[triviaIdx]);
  const num = h('small', { style: 'opacity:.75;margin-left:8px' }, `${triviaIdx + 1} / ${TRIVIA.length}`);
  const next = () => { triviaIdx = (triviaIdx + 1) % TRIVIA.length; txt.textContent = TRIVIA[triviaIdx]; num.textContent = `${triviaIdx + 1} / ${TRIVIA.length}`; sfx('page', { vol: .5 }); };
  return h('div', { class: 'beat' }, h('h3', 'Weird body trivia', num), txt, h('div', { class: 'row' }, button('Another weird fact', next), sayButton(() => TRIVIA[triviaIdx])));
}

// Tap along with your own pulse
function pulse() { let taps = []; const out = h('p', { style: 'margin:0 0 12px' }, 'Put two fingers on the side of your neck and feel for a bump. Tap the button every time you feel one.'); return h('div', { class: 'beat' }, h('h3', 'How fast is your heart?'), out, button('Tap with your heartbeat', () => { const n = performance.now(); beep(70, .14, { type: 'sine', vol: .5 }); if (taps.length && n - taps.at(-1) > 3000) taps = []; taps.push(n); taps = taps.slice(-12); if (taps.length < 5) { out.textContent = `Keep going... ${taps.length}`; return; } const b = Math.round(60000 * (taps.length - 1) / (taps.at(-1) - taps[0])); fig.style.setProperty('--b', `${60 / b}s`); out.textContent = `About ${b} beats a minute. ${b < 60 ? 'Very calm, or you missed a few.' : b < 110 ? 'That is normal for a child sitting still.' : 'Speedy! Have you been running?'} Now do 20 star jumps and try again.`; })); }

$('#main').append(h('div', { class: 'wrap' }, h('h1', 'Body Works'), tabs, h('div', { class: 'two' }, booth, h('div', about, extra))));
layer(LAYERS[location.hash.slice(1)] ? location.hash.slice(1) : 'skin');
