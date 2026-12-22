import { h, $ } from '/shared/fort.js';
import { sky, ground, fireflies } from '/shared/magic.js';
sky({ moon: .82 }); ground(); fireflies(26);
$('#main').append(h('div', { class: 'wrap', style: 'max-width:640px;min-height:100dvh;display:grid;align-content:center' }, h('h1', 'This one is put away'), h('p', { class: 'lead' }, 'A grown-up has put this on a high shelf for now. You can ask them about it.'), h('p', h('a', { class: 'btn', href: '/home/' }, 'Back to my fort'))));
