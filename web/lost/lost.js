import { h, $ } from '/shared/fort.js';
import { sky, ground, fireflies } from '/shared/magic.js';
sky({ moon: .82 }); ground(); fireflies(26);
$('#main').append(h('div', { class: 'wrap', style: 'max-width:640px;min-height:100dvh;display:grid;align-content:center' }, h('h1', "You're under the couch"), h('p', { class: 'lead' }, 'There is no page here. Just one sock, a coin and half a cracker.'), h('p', h('a', { class: 'btn', href: '/home/' }, 'Crawl back out'))));
