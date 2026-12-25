// Visitors, helpers, cakes and lawns.
import { TOOLS, W, H } from './sim.js';
const INK = '#2a1f3d', dot = (c, x, y, r, f) => { if (f) c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }, oval = (c, x, y, a, b, f, r = 0) => { if (f) c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, r, 0, 7); c.fill(); }, line = (c, ...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
function eyes(c, x, y, d, r, glad) { if (glad) { c.strokeStyle = INK; c.lineWidth = r * .8; c.lineCap = 'round'; for (const s of [-1, 1]) { c.beginPath(); c.arc(x + s * d, y + r * .4, r, Math.PI, 0); c.stroke(); } return; } for (const s of [-1, 1]) { dot(c, x + s * d, y, r * 1.35, '#fff'); dot(c, x + s * d + r * .3, y, r * .75, INK); } }
const smile = (c, x, y, r, glad) => { if (glad) { c.fillStyle = '#7a2a3a'; c.beginPath(); c.arc(x, y, r, 0, Math.PI); c.fill(); } else { c.strokeStyle = INK; c.lineWidth = 1.8; c.lineCap = 'round'; c.beginPath(); c.arc(x, y - r * .3, r, .4, 2.74); c.stroke(); } };

// Everybody walks to the right; the caller flips them.
export function visitor(c, v, t, glad) {
  const s = t * 14 + v.id, k = v.k; c.lineCap = 'round';
  if (k === 'a' || k === 'r') {
    const col = k === 'a' ? '#4a3340' : '#b8452f'; c.strokeStyle = col; c.lineWidth = 2.2;
    for (let i = -1; i < 2; i++) { const u = Math.sin(s + i * 2) * 4; line(c, i * 5, 1, i * 8 + u, 10); line(c, i * 5 + 2, 1, i * 8 + 3 - u, 9); }
    oval(c, -10, -2, 8.5, 7, col); dot(c, 0, -2, 5, col); dot(c, 10, -4, 7.5, col);
    line(c, 13, -10, 18, -17); line(c, 10, -11, 11, -19); dot(c, 18, -17, 1.8); dot(c, 11, -19, 1.8);
    if (k === 'r') { c.fillStyle = '#ffd23a'; c.fillRect(3, -9, 13, 3); line(c, 3, -8, -5, -11 + Math.sin(s) * 3); }
    eyes(c, 12, -4, 3, 1.9, glad); smile(c, 13, 0, 2.4, glad);
  } else if (k === 'w') {
    const f = Math.sin(t * 60 + v.id); c.fillStyle = '#e8f6ffc0';
    oval(c, -4, -14, 6, 12 * Math.abs(f) + 4, null, -.5); oval(c, 4, -14, 6, 12 * Math.abs(f) + 4, null, .3);
    oval(c, 0, 0, 14, 10, '#ffc92e');
    c.save(); c.beginPath(); c.ellipse(0, 0, 14, 10, 0, 0, 7); c.clip(); c.fillStyle = INK; c.fillRect(-9, -12, 4, 24); c.fillRect(-1, -12, 4, 24); c.restore();
    dot(c, 13, -3, 7.5, '#ffc92e'); eyes(c, 14.5, -4, 3, 2, glad); smile(c, 15, 0, 2.5, glad);
    c.strokeStyle = INK; c.lineWidth = 1.6; line(c, 13, -10, 16, -17); line(c, 10, -10, 9, -17);
  } else if (k === 'g') { // Bumblebee
    const f = Math.sin(t * 54 + v.id); c.fillStyle = '#f2fbffd0';
    oval(c, -5, -15, 7, 11 * Math.abs(f) + 5, null, -.4); oval(c, 3, -15, 7, 11 * Math.abs(f) + 5, null, .35);
    oval(c, -1, 0, 16.5, 13.5, '#ffcf38');
    c.save(); c.beginPath(); c.ellipse(-1, 0, 16.5, 13.5, 0, 0, 7); c.clip(); c.fillStyle = '#3b2420'; c.fillRect(-13, -16, 5.5, 32); c.fillRect(-2, -16, 5.5, 32); c.restore();
    dot(c, 13, -2, 8.5, '#ffcf38'); oval(c, 12, 5, 4, 2.5, '#ff90a880');
    eyes(c, 14.5, -4, 3.2, 2.1, glad); smile(c, 15.5, 1, 2.6, glad);
    c.strokeStyle = '#3b2420'; c.lineWidth = 1.8; line(c, 12, -10, 15, -17); line(c, 16, -9, 21, -15);
    dot(c, 15, -17, 2, '#3b2420'); dot(c, 21, -15, 2, '#3b2420');
  } else if (k === 'b') {
    c.strokeStyle = INK; c.lineWidth = 3; for (let i = -1; i < 2; i++) line(c, i * 8, 4, i * 9 + Math.sin(s * .7 + i * 2) * 4, 13);
    dot(c, 13, -2, 8, INK); c.fillStyle = '#e2382f'; c.beginPath(); c.arc(-1, 1, 15, Math.PI, 0); c.quadraticCurveTo(-1, 9, -16, 1); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; line(c, -1, -14, -1, 4);
    for (const [x, y] of [[-8, -7], [6, -8], [-9, 0], [7, -1]]) dot(c, x, y, 2.6, INK);
    eyes(c, 15, -4, 3.2, 2.2, glad);
  } else if (k === 'm') {
    c.strokeStyle = '#e79ab0'; c.lineWidth = 3; c.beginPath(); c.moveTo(-16, 4); c.quadraticCurveTo(-30, 8 + Math.sin(s * .5) * 5, -36, -4); c.stroke();
    const b = Math.abs(Math.sin(s * .6)) * 4;
    oval(c, -10, 9, 6, 3.5, '#e79ab0'); oval(c, 8, 9 - b * .5, 5, 3, '#e79ab0');
    oval(c, -3, -2 - b * .4, 19, 13, '#a7abc4'); dot(c, 6, -18 - b * .4, 8, '#a7abc4'); dot(c, 6, -18 - b * .4, 5, '#f6bccb');
    oval(c, 14, -5 - b * .4, 13, 10, '#b7bbd2'); dot(c, 14, -17 - b * .4, 7.5, '#b7bbd2'); dot(c, 14, -17 - b * .4, 4.5, '#f6bccb');
    eyes(c, 16, -7 - b * .4, 4, 2.2, glad); dot(c, 27, -4 - b * .4, 3, '#ef7f97');
    c.strokeStyle = '#fff'; c.lineWidth = 1.2; line(c, 22, -2, 32, -7); line(c, 22, -1, 33, 1);
  } else if (k === 'f') { // Frog
    const hop = Math.abs(Math.sin(t * 5.2 + v.id)), b = hop * 9;
    c.strokeStyle = '#3f9642'; c.lineWidth = 4.5;
    line(c, -10, 5 - b, -18 - hop * 5, 11 - b * .4); line(c, 8, 6 - b, 13 + hop * 3, 12 - b * .3);
    oval(c, -18 - hop * 5, 12 - b * .4, 6, 2.8, '#55b84f'); oval(c, 14 + hop * 3, 12 - b * .3, 5, 2.5, '#55b84f');
    oval(c, 0, -1 - b, 18, 12, '#59bf4f'); oval(c, 3, 3 - b, 12, 6, '#c7ee9a');
    dot(c, 8, -13 - b, 6.2, '#59bf4f'); dot(c, 16, -12 - b, 6, '#59bf4f');
    eyes(c, 12, -13 - b, 4.2, 2.3, glad);
    oval(c, 6, -3 - b, 3.2, 2, '#ff8ba890'); oval(c, 18, -3 - b, 3.2, 2, '#ff8ba890');
    smile(c, 13, -1 - b, 4.5, glad);
  } else if (k === 'd') { // Duckling
    const w = Math.sin(s * .65) * 4, b = Math.abs(Math.sin(s * .65)) * 2.5;
    oval(c, -4 + w, 12, 6, 2.8, '#f08520'); oval(c, 5 - w, 12, 6, 2.8, '#f08520');
    oval(c, -3, 0 - b, 16, 12, '#ffd845');
    oval(c, -5, -1 - b, 10, 6.5, '#f5c22c', -.2 + Math.sin(s) * .2);
    dot(c, 11, -9 - b, 10, '#ffe056');
    c.fillStyle = '#ffe056'; c.beginPath(); c.moveTo(8, -18 - b); c.quadraticCurveTo(10, -25 - b, 15, -20 - b); c.fill();
    oval(c, 22, -7 - b, 6.5, 3.5, '#f28c28');
    eyes(c, 13, -11 - b, 3.5, 2.1, glad); oval(c, 15, -5 - b, 3, 1.8, '#ff8ba880');
  } else if (k === 'q') { // Squirrel
    const b = Math.abs(Math.sin(s * .8)) * 5;
    c.save(); c.translate(-14, -4 - b * .5); c.rotate(Math.sin(s * .5) * .15);
    c.fillStyle = '#c45b28'; c.beginPath(); c.moveTo(2, 6); c.bezierCurveTo(-24, 10, -28, -28, -4, -30); c.bezierCurveTo(10, -30, 8, -12, -4, -10); c.bezierCurveTo(-12, -9, -8, 2, 4, 2); c.fill();
    oval(c, -10, -20, 6, 9, '#e78a4a', -.3); c.restore();
    oval(c, -7, 10, 5.5, 3.2, '#a3451d'); oval(c, 9, 10 - b * .5, 5, 3, '#a3451d');
    oval(c, -1, 0 - b * .6, 16, 11, '#d46630'); oval(c, 3, 4 - b * .6, 10, 6, '#fae2c0');
    dot(c, 13, -7 - b * .6, 10, '#d46630');
    c.fillStyle = '#b85022'; c.beginPath(); c.moveTo(7, -15 - b * .6); c.lineTo(5, -24 - b * .6); c.lineTo(13, -17 - b * .6); c.fill();
    c.beginPath(); c.moveTo(14, -15 - b * .6); c.lineTo(18, -24 - b * .6); c.lineTo(20, -14 - b * .6); c.fill();
    eyes(c, 15, -9 - b * .6, 3.6, 2.1, glad); dot(c, 23, -6 - b * .6, 2.6, INK); smile(c, 17, -2 - b * .6, 2.6, glad);
  } else if (k === 's') {
    const q = Math.sin(s * .25) * 3; c.fillStyle = '#e6cf9c'; c.beginPath(); c.moveTo(-24 - q, 11); c.quadraticCurveTo(0, 2, 14, 4); c.quadraticCurveTo(16, -14, 24 + q, -14); c.quadraticCurveTo(33 + q, -12, 28 + q, 2); c.quadraticCurveTo(26, 11, 14, 11); c.fill();
    dot(c, -3, -6, 17, '#8a63c9'); dot(c, -3, -6, 13.5, '#a883e0'); c.strokeStyle = '#6f48b0'; c.lineWidth = 3; c.beginPath();
    for (let i = 0; i < 16; i++) c.lineTo(-3 + Math.cos(i * .6) * i * .85, -6 + Math.sin(i * .6) * i * .85); c.stroke();
    c.strokeStyle = '#e6cf9c'; c.lineWidth = 3; line(c, 23 + q, -12, 21 + q, -23); line(c, 27 + q, -12, 31 + q, -22);
    dot(c, 21 + q, -24, 3.6, '#fff'); dot(c, 31 + q, -23, 3.6, '#fff'); dot(c, 22 + q, -24, 1.8, INK); dot(c, 32 + q, -23, 1.8, INK);
    smile(c, 26 + q, -3, 3, glad);
  } else if (k === 't') { // Tortoise
    const st = Math.sin(s * .35) * 3;
    oval(c, -13 + st, 15, 6.5, 4.5, '#689e52'); oval(c, 11 - st, 15, 6.5, 4.5, '#689e52');
    c.fillStyle = '#7bb862'; c.beginPath(); c.moveTo(14, 5); c.quadraticCurveTo(24, 2, 27, -6); c.quadraticCurveTo(34, -8, 35, 1); c.quadraticCurveTo(34, 10, 15, 11); c.fill();
    c.fillStyle = '#4e7d44'; c.beginPath(); c.arc(-2, 8, 22, Math.PI, 0); c.fill();
    c.fillStyle = '#6ca058'; c.beginPath(); c.arc(-2, 7, 18, Math.PI, 0); c.fill();
    c.strokeStyle = '#3b6334'; c.lineWidth = 2;
    line(c, -14, -4, 10, -4); line(c, -9, -11, -12, 6); line(c, 4, -11, 7, 6);
    oval(c, -2, 10, 23, 4.5, '#d9c484');
    eyes(c, 28, -3, 3.2, 2.2, glad); smile(c, 30, 3, 2.8, glad);
  } else if (k === 'p') { // Pigeon
    const f = Math.sin(t * 28 + v.id), bob = Math.sin(t * 10 + v.id) * 2;
    c.fillStyle = '#6d7c94'; c.beginPath(); c.moveTo(-22, 0); c.lineTo(-34, -8); c.lineTo(-31, 6); c.fill();
    oval(c, -3, 2, 18, 13, '#97a6be');
    c.save(); c.translate(-2, -3); c.rotate(-.35 + f * .55); oval(c, -4, -8, 15, 7, '#6f7e98', -.2); oval(c, -5, -10, 11, 4, '#b6c2d6', -.2); c.restore();
    oval(c, 13, -7 + bob, 9.5, 10, '#8e9eb8');
    oval(c, 10, 0 + bob, 9, 4.5, '#46b08c'); oval(c, 10, 2 + bob, 8, 3, '#9d72c980');
    c.fillStyle = '#f0a642'; c.beginPath(); c.moveTo(21, -8 + bob); c.lineTo(30, -5 + bob); c.lineTo(21, -2 + bob); c.fill();
    eyes(c, 15, -10 + bob, 3.2, 2.2, glad);
    c.strokeStyle = '#e06c64'; c.lineWidth = 2.4; line(c, -2, 13, -4, 19); line(c, 5, 13, 7, 19);
  } else if (k === 'c') { // Barnaby the Badger
    const b = Math.sin(s * .38) * 2.2;
    for (const [x, o] of [[-17, 0], [-6, 2], [10, 1], [20, 3]]) oval(c, x + Math.sin(s * .45 + o) * 4, 24, 7, 4.5, '#2b2633');
    oval(c, -6, 6 + b, 29, 20, '#6e7382'); oval(c, -10, 1 + b, 24, 15, '#9aa0b0');
    oval(c, -32, 10 + b, 8, 5, '#4a4e5c', -.4);
    oval(c, 22, 5 + b, 20, 15, '#fffdf6');
    c.fillStyle = '#2b2633';
    c.beginPath(); c.moveTo(10, -9 + b); c.quadraticCurveTo(22, -8 + b, 34, 1 + b); c.lineTo(28, 7 + b); c.quadraticCurveTo(18, 2 + b, 8, 2 + b); c.fill();
    dot(c, 11, -11 + b, 6.5, '#2b2633'); dot(c, 11, -12 + b, 3.2, '#fffdf6');
    dot(c, 23, -10 + b, 6, '#2b2633'); dot(c, 23, -11 + b, 3, '#fffdf6');
    dot(c, 42, 6 + b, 5.2, '#2b2633');
    eyes(c, 24, 1 + b, 5.2, 3, glad); smile(c, 29, 12 + b, 4.8, glad);
    if (!glad) { c.strokeStyle = '#fffdf6'; c.lineWidth = 2.2; line(c, 15, -4 + b, 22, -2 + b); line(c, 32, -2 + b, 26, -2 + b); }
  } else { // Harold the Hedgehog
    const b = Math.sin(s * .4) * 2;
    for (const [x, o] of [[-14, 0], [-4, 2], [10, 1], [18, 3]]) oval(c, x + Math.sin(s * .5 + o) * 4, 22, 6, 4, '#8a5f43');
    c.fillStyle = '#6b4a38'; c.beginPath();
    for (let i = 0; i <= 26; i++) { const a = Math.PI * (.93 + i / 26 * .98), r = (i % 2 ? 36 : 27) + (v.wob ? Math.sin(t * 50 + i) * 2 * v.wob : 0); c.lineTo(-6 + Math.cos(a) * r * 1.05, 12 + b + Math.sin(a) * r); }
    c.lineTo(22, 20 + b); c.lineTo(-34, 20 + b); c.fill();
    c.strokeStyle = '#a47f63'; c.lineWidth = 2;
    for (let i = 0; i < 16; i++) { const a = Math.PI * (1 + i / 15 * .8), r = 14 + (i * 7) % 14; line(c, -6 + Math.cos(a) * r, 12 + b + Math.sin(a) * r, -6 + Math.cos(a) * (r + 7), 12 + b + Math.sin(a) * (r + 7)); }
    c.fillStyle = '#edc9a0'; c.beginPath(); c.moveTo(10, -12 + b); c.quadraticCurveTo(34, -6 + b, 44, 10 + b); c.quadraticCurveTo(34, 22 + b, 6, 21 + b); c.fill();
    dot(c, 44, 8 + b, 5, INK); eyes(c, 22, 2 + b, 5.5, 3.2, glad); smile(c, 28, 13 + b, 4.5, glad); dot(c, 8, -10 + b, 5.5, '#d8ae82');
    if (!glad) { c.strokeStyle = INK; c.lineWidth = 2.4; line(c, 13, -6 + b, 20, -4 + b); line(c, 31, -4 + b, 25, -4 + b); }
  }
}

export function helper(c, t, now, S = 1) {
  const L = t.lv, b = t.busy, q = 1 + (now - t.born < .5 && t.born >= 0 ? Math.sin((now - t.born) * 20) * .25 * (1 - (now - t.born) * 2) : 0);
  c.save(); c.scale(S * q, S * (2 - q)); c.lineCap = 'round';
  if (t.boost > 1) { c.strokeStyle = '#ffe57a99'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, 17, 24 + Math.sin(now * 5) * 2, 8.5, 0, 0, 7); c.stroke(); }
  if (t.kind === 'duster') {
    c.fillStyle = '#c98a4a'; c.beginPath(); c.roundRect(-13, 0, 26, 18, 7); c.fill(); c.fillStyle = '#e8b06a'; c.fillRect(-13, 3, 26, 5);
    const a = b ? t.aim : -Math.PI / 2 + Math.sin(now * 2 + t.id) * .25, w = Math.sin(now * 26) * .35 * b;
    c.save(); c.rotate(a + w); c.strokeStyle = '#8a4f22'; c.lineWidth = 5; line(c, 0, 0, 20, 0);
    const F = [['#ff8fb8', '#ffd0e0'], ['#8f7bf0', '#d0c6ff'], ['#ffb52e', '#ffe7a8']][L - 1];
    for (let i = 0; i < 9; i++) { const u = i / 8 - .5; oval(c, 32 + Math.cos(u * 5) * 6, u * 26, 14, 6.5, F[i % 2], u * 1.3); }
    oval(c, 30, 0, 9, 7, F[0]); c.restore(); eyes(c, 0, 8, 5, 2.4, b > .4); smile(c, 0, 13, 2.6, b > .4);
  } else if (t.kind === 'bubbles') {
    oval(c, 0, 17, 17, 6, '#2b6fa8'); c.fillStyle = ['#3f9fdc', '#6a58d8', '#e0578f'][L - 1];
    c.beginPath(); c.moveTo(-15, 16); c.quadraticCurveTo(-18, -8, 0, -9); c.quadraticCurveTo(18, -8, 15, 16); c.fill();
    c.fillStyle = '#ffffff50'; c.fillRect(-11, -3, 4, 14); eyes(c, 0, 1, 5, 2.6); dot(c, 0, 9, 3 + b * 2, '#1d3f66');
    c.save(); c.translate(0, -12); c.strokeStyle = '#ffe27a'; c.lineWidth = 4; line(c, 0, 4, 0, -4); c.beginPath(); c.arc(0, -12, 8 + b * 2, 0, 7); c.stroke(); c.fillStyle = '#bfefff80'; c.fill(); c.restore();
  } else if (t.kind === 'sprinkler') {
    oval(c, 0, 16, 18, 6, '#1f7a5e'); c.fillStyle = '#2fb98a'; c.beginPath(); c.roundRect(-12, -2, 24, 19, 8); c.fill();
    eyes(c, 0, 6, 5, 2.5, b > .3); smile(c, 0, 11, 3, b > .3);
    c.save(); c.translate(0, -6); c.scale(Math.cos(now * 5) || .1, 1); c.fillStyle = ['#ffd23a', '#ff8a5a', '#ff5f9a'][L - 1]; c.beginPath(); c.roundRect(-17, -3, 34, 7, 3); c.fill(); c.restore();
    dot(c, 0, -8, 4, '#187a58');
  } else if (t.kind === 'jam') {
    const full = Math.max(0, t.jam); oval(c, 0, 17, 26, 8, '#fff'); oval(c, 0, 16, 22, 6, '#e6ecf6');
    c.fillStyle = '#ffffff90'; c.beginPath(); c.roundRect(-13, -14, 26, 30, 6); c.fill();
    c.fillStyle = ['#d8315f', '#8a3fc0', '#f08a1a'][L - 1]; c.beginPath(); c.roundRect(-11, 14 - 24 * full, 22, 24 * full, 4); c.fill();
    c.fillStyle = '#fff6dc'; c.beginPath(); c.roundRect(-9, -4, 18, 13, 3); c.fill();
    eyes(c, 0, 1, 4, 1.9, b > .3); smile(c, 0, 5, 2.2);
    c.fillStyle = '#e8e0f5'; c.beginPath(); c.moveTo(-17, -10); c.lineTo(-13, -20); c.lineTo(13, -20); c.lineTo(17, -10); c.fill();
    c.fillStyle = '#dc3f38'; for (let i = 0; i < 4; i++) c.fillRect(-13 + i * 8, -19, 3, 8);
  } else if (t.kind === 'pinwheel') {
    oval(c, 0, 17, 15, 5, '#8c4428');
    c.fillStyle = '#d46c44'; c.beginPath(); c.moveTo(-12, 2); c.lineTo(12, 2); c.lineTo(9, 17); c.lineTo(-9, 17); c.fill();
    c.fillStyle = '#e6845c'; c.beginPath(); c.roundRect(-14, -2, 28, 6, 3); c.fill();
    eyes(c, 0, 8, 4.2, 2, b > .2); smile(c, 0, 12, 2.2, b > .2);
    c.strokeStyle = '#9c6638'; c.lineWidth = 4; line(c, 0, -2, 0, -18);
    const pal = [['#ff6b6b', '#ffd447'], ['#4cc9b0', '#70b5ff'], ['#ff68a8', '#ffe066']][L - 1];
    c.save(); c.translate(0, -19); c.rotate(now * (2.6 + b * 12) + t.id);
    for (let i = 0; i < 4; i++) {
      c.rotate(Math.PI / 2); c.fillStyle = pal[i % 2];
      c.beginPath(); c.moveTo(0, 0); c.lineTo(16, -3); c.quadraticCurveTo(14, -15, 2, -13); c.closePath(); c.fill();
    }
    dot(c, 0, 0, 4.5, '#fffdf4'); dot(c, 0, 0, 2.2, '#ff6b6b'); c.restore();
  } else if (t.kind === 'musicbox') {
    oval(c, 0, 17, 20, 6.5, '#4b3066');
    const col = [['#7b6cf0', '#c7b8ff'], ['#e05e9c', '#ffc2df'], ['#f09b28', '#ffe49c']][L - 1];
    c.strokeStyle = '#e6b83a'; c.lineWidth = 3.5; line(c, 16, 4, 24, 4);
    c.save(); c.translate(24, 4); c.scale(1, Math.cos(now * (3 + b * 6)) || .2); c.beginPath(); c.arc(0, -4, 4, 0, 7); c.arc(0, 4, 4, 0, 7); c.stroke(); c.restore();
    c.fillStyle = col[0]; c.beginPath(); c.roundRect(-17, -7, 34, 24, 6); c.fill();
    c.fillStyle = col[1]; c.beginPath(); c.moveTo(-21, -6); c.lineTo(0, -20); c.lineTo(21, -6); c.closePath(); c.fill();
    dot(c, 0, -13, 3.5, '#ffd84a');
    eyes(c, 0, 4, 5.5, 2.3, b > .2); smile(c, 0, 10, 2.8, b > .2);
    if (b > .15) {
      const n = (now * 2) % 1; c.fillStyle = '#fff59c'; c.font = '700 14px sans-serif'; c.textAlign = 'center';
      c.globalAlpha = 1 - n; c.fillText('♪', Math.sin(now * 6) * 8, -22 - n * 16); c.globalAlpha = 1;
    }
  } else if (t.kind === 'teacup') {
    const col = [['#5ec2a6', '#d8fff2'], ['#f2846b', '#ffe4dc'], ['#a878e8', '#efe0ff']][L - 1];
    oval(c, 0, 16, 23, 7, '#cfd8ea'); oval(c, 0, 14, 22, 6, '#fff');
    c.strokeStyle = col[0]; c.lineWidth = 5; c.beginPath(); c.arc(15, 2, 8, -1.2, 1.3); c.stroke();
    c.fillStyle = col[0]; c.beginPath(); c.moveTo(-16, -6); c.lineTo(16, -6); c.quadraticCurveTo(15, 14, 0, 14); c.quadraticCurveTo(-15, 14, -16, -6); c.fill();
    for (const [px, py] of [[-9, 3], [9, 3], [0, -1]]) dot(c, px, py, 2.3, col[1]);
    oval(c, 0, -6, 16, 4.5, '#fffdf4'); oval(c, 0, -6, 13, 3.2, '#d48238');
    eyes(c, 0, 3, 5, 2.2, b > .2); smile(c, 0, 8, 2.4, b > .2);
    c.strokeStyle = '#ffffffc0'; c.lineWidth = 2.5;
    for (const sx of [-5, 4]) { const u = Math.sin(now * 5 + sx) * 3; c.beginPath(); c.moveTo(sx, -11); c.quadraticCurveTo(sx + u, -18 - b * 4, sx - u, -24 - b * 6); c.stroke(); }
  } else {
    c.fillStyle = '#b5523f'; c.fillRect(-20, -4, 40, 22); c.fillStyle = '#3d2430'; c.beginPath(); c.arc(0, 10, 11, Math.PI, 0); c.lineTo(11, 18); c.lineTo(-11, 18); c.fill();
    c.fillStyle = ['#e07a4a', '#5a8fd8', '#ffc233'][L - 1]; c.beginPath(); c.moveTo(-27, -2); c.lineTo(0, -24); c.lineTo(27, -2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-7, -12); c.quadraticCurveTo(0, -7, 7, -12); c.lineTo(7, -8); c.quadraticCurveTo(0, -3, -7, -8); c.fill();
  }
  c.restore();
}

export function dog(c, t, now) {
  c.save(); c.translate(t.dx, t.dy); c.scale(t.face ?? 1, 1); const r = t.run ? Math.sin(now * 20) : 0, b = Math.abs(r) * 5;
  oval(c, 0, 14, 20, 5, '#0002'); c.lineCap = 'round'; c.strokeStyle = '#d99a4e'; c.lineWidth = 6;
  for (const [x, s] of [[-10, 1], [-5, -1], [8, 1], [12, -1]]) line(c, x, 4 - b, x + r * s * 7, 13);
  c.lineWidth = 5; line(c, -15, -4 - b, -24, -14 - b + Math.sin(now * 18) * 5);
  oval(c, 0, -2 - b, 18, 10, '#e8ad5e'); oval(c, -4, -5 - b, 7, 5, '#fff4dc');
  dot(c, 17, -12 - b, 11, '#e8ad5e'); oval(c, 25, -8 - b, 7, 5.5, '#fff4dc'); dot(c, 30, -10 - b, 3, INK);
  oval(c, 11, -13 - b, 5, 10, '#a8692e', .3 + r * .2); dot(c, 19, -15 - b, 2.2, INK);
  if (t.busy > .2) oval(c, 28, -1 - b, 4, 7 + Math.sin(now * 22) * 3, '#ff7f97');
  c.fillStyle = '#dc3f38'; c.fillRect(8, -4 - b, 11, 4); dot(c, 14, 2 - b, 3, '#ffd23a'); c.restore();
}

const CAKES = {
  sponge:    { body: '#f3bd72', jam: '#e0567c', top: '#fff',    line: '#ffd3e2', berry: '#e0303f', candle: '#5fb8ec' },
  chocolate: { body: '#6b3e26', jam: '#3e1e10', top: '#532b19', line: '#7d4b32', berry: '#fff1d6', candle: '#f2789f' },
  lemon:     { body: '#f9de74', jam: '#f5b828', top: '#fffcf0', line: '#ffe588', berry: '#ffd633', candle: '#6ec454' },
  berry:     { body: '#d99bc4', jam: '#7e2a74', top: '#f4e4ff', line: '#d4b4f0', berry: '#492b78', candle: '#9f72e0' },
  carrot:    { body: '#d98540', jam: '#fff2d8', top: '#fff8ec', line: '#ebd8bc', berry: '#f06820', candle: '#54b56a' },
  royal:     { body: '#f5c288', jam: '#ff709e', top: '#ffe4ef', line: '#ffc2d9', berry: '#ffd23a', candle: '#e85a7a', twin: true },
};
const BLANKET = { garden: '#e2475560', beach: '#3f9fdc58', woods: '#c972325c', moon: '#7a72d65c', orchard: '#d963425c', river: '#39a0b858', berry: '#9c48b85a', autumn: '#d4742a60', lantern: '#7d62cc60', feast: '#e85a8460' };

export function cake(c, x, y, left, all, t, wob, kind = 'sponge', look = 'garden') {
  const S = CAKES[kind] ?? CAKES.sponge;
  c.save(); c.translate(x, y); // the blanket first
  c.save(); c.rotate(-.08); c.fillStyle = '#0002'; c.fillRect(-60, -42, 124, 96); c.fillStyle = '#fff'; c.fillRect(-62, -48, 124, 96);
  c.fillStyle = BLANKET[look] ?? '#e2475560';
  for (let i = 0; i < 5; i++) { c.fillRect(-62 + i * 26, -48, 13, 96); c.fillRect(-62, -48 + i * 20, 124, 10); }
  c.restore();
  c.scale(1 + wob * .06, 1 - wob * .06); oval(c, 0, 18, 46, 13, '#cfd8ea'); oval(c, 0, 15, 46, 13, '#fff');
  const step = Math.PI * 2 / all;
  if (left > 0) {
    for (let i = 0; i < all; i++) if (i < left) {
      const a = -Math.PI / 2 - .3 + i * step, b = a + step, p = (q) => [Math.cos(q) * 36, Math.sin(q) * 13];
      const [x1, y1] = p(a), [x2, y2] = p(b);
      c.fillStyle = S.body; c.beginPath(); c.moveTo(0, -10); c.lineTo(x1, y1 - 10); c.lineTo(x1, y1 + 12); c.lineTo(x2, y2 + 12); c.lineTo(x2, y2 - 10); c.fill();
      c.fillStyle = S.jam; c.beginPath(); c.moveTo(x1, y1 - 1); c.lineTo(x2, y2 - 1); c.lineTo(x2, y2 + 4); c.lineTo(x1, y1 + 4); c.fill();
    }
    c.fillStyle = S.top; c.beginPath(); c.moveTo(0, -12); c.ellipse(0, -12, 38, 14, 0, -Math.PI / 2 - .3, -Math.PI / 2 - .3 + step * left); c.fill();
    c.strokeStyle = S.line; c.lineWidth = 2;
    for (let i = 0; i < left; i++) { const a = -Math.PI / 2 - .3 + i * step; line(c, 0, -12, Math.cos(a) * 38, -12 + Math.sin(a) * 14); }
    for (let i = 0; i < left; i++) {
      const a = -Math.PI / 2 - .3 + (i + .5) * step, bx = Math.cos(a) * 28, by = -15 + Math.sin(a) * 10;
      dot(c, bx, by, 5, S.berry); dot(c, bx - 1.5, by - 2, 1.5, '#fff');
      if (kind === 'carrot') dot(c, bx + 2.5, by - 4, 2, '#4ea848');
    }
    const cs = S.twin ? [-7, 7] : [0];
    for (const cx of cs) {
      c.strokeStyle = S.candle; c.lineWidth = 4; line(c, cx, -14, cx, -36);
      oval(c, cx, -42, 4, 7 + Math.sin(t * 12 + cx) * 1.5, '#ffb52e'); oval(c, cx, -40, 2, 4, '#fff3b0');
    }
  } else {
    c.fillStyle = '#d99a4e'; for (let i = 0; i < 9; i++) dot(c, Math.cos(i * 2.3) * (8 + i * 3), 12 + Math.sin(i * 2.3) * 6, 2.5);
  }
  c.restore();
}

const LOOK = {
  garden:  ['#8fd466', '#7fc856', '#f0d9a0', '#d9bb78', '#4f9a3a'],
  beach:   ['#ffe2a0', '#f8d488', '#c99a62', '#a87a48', '#e8b866'],
  woods:   ['#6fae58', '#62a04c', '#c9a478', '#a88058', '#2f7048'],
  moon:    ['#3a6f86', '#33657c', '#9a93c8', '#7a72ae', '#1f4a66'],
  orchard: ['#a3cf5d', '#93c24e', '#e7c694', '#c9a36f', '#5a8f34'],
  river:   ['#6dc97c', '#5ebd70', '#dfd2ad', '#bfb088', '#338858'],
  berry:   ['#5eb267', '#52a45c', '#d8b796', '#b79270', '#2f7546'],
  autumn:  ['#d4aa54', '#c79b44', '#e8cfa0', '#c9a972', '#9a682a'],
  lantern: ['#36557b', '#2e4b6f', '#b29ec9', '#8f7ba8', '#1e3554'],
  feast:   ['#8cd48c', '#7bc87d', '#f6e2c2', '#dabf98', '#489358'],
};

export function lawn(g, turned, d, MX, MY) { // painted once for each picnic
  const v = document.createElement('canvas'), A = turned ? H : W, B = turned ? W : H;
  v.width = (A + MX * 2) * d; v.height = (B + MY * 2) * d;
  const c = v.getContext('2d'), P = g.picnic, [g1, g2, p1, p2, dk] = LOOK[P.look] ?? LOOK.garden;
  let s = 9 + P.name.length * 17; const R = () => (s = s * 16807 % 2147483647) / 2147483647, at = (x, y) => (turned ? [y, x] : [x, y]);
  c.scale(d, d); c.translate(MX, MY); c.fillStyle = g1; c.fillRect(-MX, -MY, A + MX * 2, B + MY * 2);
  c.save(); c.rotate(-.12); c.fillStyle = g2;
  if (P.look !== 'beach' && P.look !== 'river') for (let x = -960; x < A + 1000; x += 96) c.fillRect(x, -900, 48, B + 1800);
  else for (let y = -600; y < B + 800; y += 34) { c.beginPath(); for (let x = -800; x < A + 800; x += 20) c.lineTo(x, y + Math.sin(x * .03 + y) * 6); for (let x = A + 800; x > -800; x -= 20) c.lineTo(x, y + 9 + Math.sin(x * .03 + y) * 6); c.fill(); }
  c.restore();

  c.lineCap = c.lineJoin = 'round';
  for (const [w, col, dy] of [[58, dk + '80', 4], [52, p2, 0], [44, p1, -2]]) {
    c.strokeStyle = col; c.lineWidth = w;
    for (const r of g.roads) { c.beginPath(); for (const [x, y] of r) { const q = at(x, y); c.lineTo(q[0], q[1] + dy); } c.stroke(); }
  }
  c.fillStyle = p2;
  for (const r of g.roads) for (let i = 2; i < r.length; i += 3) for (let k = 0; k < 2; k++) { const q = at(...r[i]); c.beginPath(); c.ellipse(q[0] + R() * 34 - 17, q[1] + R() * 34 - 17, 2 + R() * 3, 1.5 + R() * 2, R() * 3, 0, 7); c.fill(); }

  const nearRoad = (x, y) => g.roads.some((r) => r.some(([a, b]) => { const q = at(a, b); return Math.hypot(q[0] - x, q[1] - y) < 46; })), C = at(...g.cake);
  for (let i = 0; i < 260; i++) {
    const x = R() * (A + MX * 2) - MX, y = R() * (B + MY * 2) - MY;
    if (nearRoad(x, y) || Math.hypot(x - C[0], y - C[1]) < 90) continue;
    const k = R();
    if (P.look === 'beach') { if (k < .3) { c.fillStyle = ['#ff9f8a', '#fff', '#ffc0d8'][i % 3]; c.beginPath(); c.arc(x, y, 5, Math.PI, 0); c.fill(); } else dot(c, x, y, 1.8, '#e0b468'); continue; }
    if (P.look === 'autumn' && k > .5) { oval(c, x, y, 5.5, 3, ['#d94b2b', '#e88b28', '#f2be38', '#b83d2e'][i % 4], R() * 3); continue; }
    if (k < .55) { c.strokeStyle = dk; c.lineWidth = 2; for (const u of [-3, 0, 3]) line(c, x + u, y, x + u * 1.8, y - 8 - R() * 4); }
    else if (P.look === 'woods' && k < .75) { c.fillStyle = '#fff4e0'; c.fillRect(x - 2, y - 6, 4, 8); c.fillStyle = '#d8453a'; c.beginPath(); c.arc(x, y - 6, 7, Math.PI, 0); c.fill(); dot(c, x - 2, y - 9, 1.3, '#fff'); }
    else if (P.look === 'berry' && k < .78) { for (const [bx, by] of [[-2.5, 0], [2.5, 0], [0, -3]]) dot(c, x + bx, y + by, 2.5, i % 2 ? '#592978' : '#c93862'); }
    else {
      const f = P.look === 'moon' || P.look === 'lantern' ? ['#bfc8ff', '#e0b8ff', '#ffeaa0'] : P.look === 'river' ? ['#a6e0ff', '#fff', '#ffe27a'] : P.look === 'orchard' ? ['#ffd8e6', '#fff', '#ffe994'] : ['#fff', '#ffd6ea', '#ffe27a', '#c9b2ff'];
      for (let a = 0; a < 5; a++) dot(c, x + Math.cos(a * 1.257) * 4, y + Math.sin(a * 1.257) * 4, 2.8, f[i % f.length]);
      dot(c, x, y, 2.2, '#f3ae22');
    }
  }

  for (const [k, X, Y, r = 34] of P.bits) {
    const [x, y] = at(X, Y);
    c.fillStyle = '#0002'; c.beginPath(); c.ellipse(x + 5, y + r * .35, r * 1.05, r * .6, 0, 0, 7); if (k !== 'pond' && k !== 'reeds') c.fill();
    if (k === 'pond') {
      oval(c, x, y, r * 1.06, r * .8, dk); oval(c, x, y, r, r * .74, P.look === 'moon' || P.look === 'lantern' ? '#4a74c8' : '#5fb8e8');
      oval(c, x - r * .2, y - r * .2, r * .6, r * .3, '#ffffff40');
      for (const [a, b] of [[-.4, .3], [.45, -.1], [.2, .4]]) { oval(c, x + a * r, y + b * r, r * .17, r * .11, '#3f9a4a'); dot(c, x + a * r, y + b * r - 3, r * .06, '#ffc0dc'); }
    } else if (k === 'tree' || k === 'appletree' || k === 'maple') {
      c.fillStyle = '#7a5036'; c.fillRect(x - 6, y - 4, 12, 22);
      const f = k === 'maple' ? ['#c44528', '#eb8830'] : P.look === 'moon' || P.look === 'lantern' ? ['#1f5560', '#2b6b74'] : P.look === 'woods' ? ['#2c6b3e', '#3f8750'] : ['#4a9a3e', '#69ba52'];
      for (const [a, b, q] of [[-20, -8, 22], [20, -8, 22], [0, -26, 27], [0, -4, 22]]) dot(c, x + a, y + b, q, f[0]);
      for (const [a, b, q] of [[-20, -14, 15], [16, -16, 15], [-2, -34, 17]]) dot(c, x + a, y + b, q, f[1]);
      if (k === 'appletree') for (const [ax, ay] of [[-18, -12], [14, -14], [-3, -32], [8, 2], [-10, 4]]) { dot(c, x + ax, y + ay, 5, '#e0353f'); dot(c, x + ax - 1.5, y + ay - 1.5, 1.5, '#ffc6cc'); }
    } else if (k === 'willow') {
      c.fillStyle = '#704b34'; c.fillRect(x - 7, y - 4, 14, 24);
      for (const [a, b, q] of [[-18, -12, 22], [18, -12, 22], [0, -26, 26]]) dot(c, x + a, y + b, q, '#3b8c52');
      c.strokeStyle = '#6ad07a'; c.lineWidth = 3.5;
      for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(x + i * 9, y - 16); c.quadraticCurveTo(x + i * 11, y + 2, x + i * 8, y + 18); c.stroke(); }
    } else if (k === 'reeds') {
      oval(c, x, y + 6, r * .9, r * .45, '#4aa8cf80');
      c.strokeStyle = '#3c8c4a'; c.lineWidth = 3;
      for (const [rx, h] of [[-14, 26], [-5, 32], [5, 29], [14, 24]]) { line(c, x + rx, y + 8, x + rx * 1.1, y + 8 - h); oval(c, x + rx * 1.1, y + 12 - h, 3.5, 7, '#6e4228'); }
    } else if (k === 'barrel') {
      oval(c, x, y + r * .35, r * .72, r * .32, '#8c552b');
      c.fillStyle = '#b5743f'; c.beginPath(); c.ellipse(x, y, r * .75, r * .62, 0, 0, 7); c.fill();
      c.strokeStyle = '#4e4858'; c.lineWidth = 4; c.beginPath(); c.ellipse(x, y - r * .16, r * .72, r * .22, 0, 0, Math.PI); c.stroke();
      c.beginPath(); c.ellipse(x, y + r * .18, r * .72, r * .22, 0, 0, Math.PI); c.stroke();
      oval(c, x, y - r * .42, r * .62, r * .25, '#d49860'); dot(c, x, y + 2, 6, '#e0353f');
    } else if (k === 'basket') {
      c.fillStyle = '#c98d48'; c.beginPath(); c.roundRect(x - r * .8, y - r * .45, r * 1.6, r * .95, 10); c.fill();
      c.strokeStyle = '#996228'; c.lineWidth = 2.5;
      for (let i = -2; i <= 2; i++) line(c, x + i * r * .26, y - r * .4, x + i * r * .26, y + r * .45);
      c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x - r * .7, y - r * .55, r * 1.4, r * .35, 6); c.fill();
      c.fillStyle = '#e2475580'; for (let i = -2; i <= 2; i++) c.fillRect(x + i * r * .24 - 4, y - r * .55, 8, r * .35);
      c.strokeStyle = '#8a5522'; c.lineWidth = 4.5; c.beginPath(); c.arc(x, y - r * .4, r * .55, Math.PI, 0); c.stroke();
    } else if (k === 'hay') {
      oval(c, x, y, r * .9, r * .58, '#e8b948');
      c.strokeStyle = '#c48d24'; c.lineWidth = 2; for (let i = -3; i <= 3; i++) line(c, x - r * .7, y + i * 5, x + r * .7, y + i * 5 + 2);
      c.strokeStyle = '#d94848'; c.lineWidth = 3.5; line(c, x - r * .35, y - r * .55, x - r * .35, y + r * .55); line(c, x + r * .35, y - r * .55, x + r * .35, y + r * .55);
    } else if (k === 'bush') {
      for (const [bx, by, br] of [[-18, 2, 20], [18, 2, 20], [0, -12, 24], [0, 8, 20]]) dot(c, x + bx, y + by, br, '#2d7a46');
      for (const [bx, by, br] of [[-12, -4, 14], [12, -4, 14], [0, -16, 15]]) dot(c, x + bx, y + by, br, '#449e5c');
      for (const [bx, by] of [[-14, -2], [12, -6], [-2, -16], [8, 8], [-8, 10]]) { dot(c, x + bx, y + by, 4.5, '#552878'); dot(c, x + bx - 1.5, y + by - 1.5, 1.5, '#c7a4f0'); }
    } else if (k === 'pumpkin') {
      for (const ox of [-r * .42, r * .42]) oval(c, x + ox, y, r * .46, r * .68, '#d9651c');
      oval(c, x, y, r * .52, r * .74, '#f07c28');
      c.strokeStyle = '#4e8a38'; c.lineWidth = 5; line(c, x, y - r * .7, x + 5, y - r * .98);
      eyes(c, x, y - 3, r * .22, 3.2); smile(c, x, y + r * .16, 5);
    } else if (k === 'lantern') {
      const g0 = c.createRadialGradient(x, y - 10, 4, x, y - 10, r * 1.8); g0.addColorStop(0, '#ffe89680'); g0.addColorStop(1, '#ffe89600');
      c.fillStyle = g0; c.beginPath(); c.arc(x, y - 10, r * 1.8, 0, 7); c.fill();
      c.fillStyle = '#5c3b2c'; c.fillRect(x - 4, y - 4, 8, 24);
      oval(c, x, y - 12, r * .55, r * .62, '#ffd666'); oval(c, x, y - 12, r * .36, r * .56, '#fff3b8');
      c.fillStyle = '#c94338'; c.fillRect(x - r * .32, y - 12 - r * .65, r * .64, 6); c.fillRect(x - r * .28, y - 12 + r * .55, r * .56, 5);
    } else if (k === 'pavilion') {
      for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fffdf4' : '#e87aa0'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, i * Math.PI / 4, (i + 1) * Math.PI / 4); c.fill(); }
      c.strokeStyle = '#d49a3a'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
      dot(c, x, y, 7, '#ffd23a');
    } else if (k === 'fountain') {
      dot(c, x, y, r, '#cfd8e6'); dot(c, x, y, r * .84, '#62c2ec'); dot(c, x, y, r * .46, '#e8eef6'); dot(c, x, y, r * .34, '#8ad9f8');
      dot(c, x, y, r * .14, '#fff');
    } else if (k === 'topiary') {
      oval(c, x, y + r * .45, r * .55, r * .28, '#c96842');
      dot(c, x, y + r * .05, r * .62, '#2f7f48'); dot(c, x, y - r * .28, r * .46, '#48a45c'); dot(c, x, y - r * .56, r * .28, '#66bf72');
      for (const [rx, ry] of [[-10, 4], [10, -2], [-4, -14], [6, -18]]) dot(c, x + rx, y + ry, 3.5, '#ff8cb4');
    } else if (k === 'teapot') {
      c.strokeStyle = '#5a8fd8'; c.lineWidth = 9; c.beginPath(); c.arc(x + r * .75, y - 2, r * .32, -1.3, 1.3); c.stroke();
      c.lineWidth = 11; c.beginPath(); c.moveTo(x - r * .6, y + 4); c.quadraticCurveTo(x - r * 1.05, y, x - r * 1.05, y - r * .5); c.stroke();
      oval(c, x, y, r * .78, r * .66, '#7ab0f0'); oval(c, x - r * .2, y - r * .22, r * .3, r * .16, '#ffffff90');
      oval(c, x, y - r * .5, r * .4, r * .14, '#5a8fd8'); dot(c, x, y - r * .7, 7, '#ffd23a');
      eyes(c, x, y, r * .2, 4); smile(c, x, y + r * .22, 6);
    } else if (k === 'brolly') {
      for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : '#ef5a6a'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, i * Math.PI / 4, (i + 1) * Math.PI / 4); c.fill(); }
      dot(c, x, y, 6, '#ffd23a'); c.strokeStyle = '#0002'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
    } else if (k === 'castle') {
      c.fillStyle = '#d9a860';
      for (const u of [-.6, .6]) { c.fillRect(x + u * r - 11, y - r * .5, 22, r * .9); for (const q of [-9, -1, 7]) c.fillRect(x + u * r + q - 2, y - r * .5 - 6, 6, 7); }
      c.fillStyle = '#e8bc74'; c.fillRect(x - r * .5, y - r * .2, r, r * .65); c.fillRect(x - 13, y - r * .75, 26, r * .8);
      c.fillStyle = '#8a5f34'; c.beginPath(); c.arc(x, y + r * .25, 9, Math.PI, 0); c.lineTo(x + 9, y + r * .45); c.lineTo(x - 9, y + r * .45); c.fill();
      c.strokeStyle = '#8a5f34'; c.lineWidth = 3; line(c, x, y - r * .75, x, y - r * 1.2);
      c.fillStyle = '#3f9fdc'; c.beginPath(); c.moveTo(x, y - r * 1.2); c.lineTo(x + 20, y - r * 1.08); c.lineTo(x, y - r * .95); c.fill();
    } else {
      c.fillStyle = '#8a5f3e'; c.beginPath(); c.moveTo(x - r * .8, y - r * .3); c.lineTo(x - r, y + r * .5); c.lineTo(x + r, y + r * .5); c.lineTo(x + r * .8, y - r * .3); c.fill();
      oval(c, x, y - r * .3, r * .8, r * .42, '#e8c896'); c.strokeStyle = '#b98f5c'; c.lineWidth = 2.5;
      for (const q of [.6, .4, .2]) { c.beginPath(); c.ellipse(x, y - r * .3, r * q, r * q * .52, 0, 0, 7); c.stroke(); }
      eyes(c, x, y + r * .22, 7, 3);
    }
  }

  for (const r of g.roads) {
    const [x, y] = at(...r[1]), dark = P.look === 'moon' || P.look === 'lantern';
    c.save(); c.translate(x, y); c.fillStyle = dk;
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; dot(c, Math.cos(a) * 34, Math.sin(a) * 30 - 6, 22); }
    c.fillStyle = dark ? '#2f6f86' : P.look === 'beach' ? '#f6cf86' : P.look === 'autumn' ? '#cf8d36' : P.look === 'woods' || P.look === 'berry' ? '#43904f' : '#66b64e';
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .3; dot(c, Math.cos(a) * 31 - 2, Math.sin(a) * 27 - 11, 14); }
    oval(c, 0, 4, 25, 23, '#1d2a1c'); eyes(c, 0, 2, 7, 3); c.restore();
  }
  return v;
}
