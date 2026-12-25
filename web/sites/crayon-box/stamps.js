// Custom stamps drawn on a 2D canvas, centered at (0, 0) within radius r.
// Built-in shapes from /shared/scenery.js (star, heart, button, cloud, note, ring, square, dot)
// combine with these 40 custom stamps for 48 stamps total.

export const STAMPS = {
  // --- Original 8 custom stamps ---
  flower(c, r) {
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.ellipse(Math.cos(i * 1.047) * r * .6, Math.sin(i * 1.047) * r * .6, r * .38, r * .38, 0, 0, 7);
      c.fill();
    }
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(0, 0, r * .3, 0, 7);
    c.fill();
  },
  paw(c, r) {
    c.beginPath();
    c.ellipse(0, r * .35, r * .55, r * .45, 0, 0, 7);
    c.fill();
    [[-.72, -.1], [-.28, -.6], [.28, -.6], [.72, -.1]].forEach(([x, y]) => {
      c.beginPath();
      c.ellipse(x * r, y * r, r * .22, r * .3, x * .5, 0, 7);
      c.fill();
    });
  },
  fish(c, r) {
    c.beginPath();
    c.ellipse(-r * .15, 0, r * .75, r * .45, 0, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(r * .45, 0);
    c.lineTo(r, -r * .5);
    c.lineTo(r, r * .5);
    c.closePath();
    c.fill();
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-r * .5, -r * .1, r * .12, 0, 7);
    c.fill();
  },
  bunny(c, r) {
    for (const k of [-1, 1]) {
      c.beginPath();
      c.ellipse(k * r * .3, -r * .6, r * .18, r * .5, k * .15, 0, 7);
      c.fill();
    }
    c.beginPath();
    c.arc(0, r * .3, r * .62, 0, 7);
    c.fill();
    c.fillStyle = '#fff';
    for (const k of [-1, 1]) {
      c.beginPath();
      c.arc(k * r * .24, r * .2, r * .1, 0, 7);
      c.fill();
    }
    c.beginPath();
    c.arc(0, r * .42, r * .08, 0, 7);
    c.fill();
  },
  leaf(c, r) {
    c.beginPath();
    c.moveTo(0, -r);
    c.quadraticCurveTo(r * .9, -r * .1, 0, r * .8);
    c.quadraticCurveTo(-r * .9, -r * .1, 0, -r);
    c.fill();
    c.strokeStyle = '#fff';
    c.lineWidth = r * .1;
    c.beginPath();
    c.moveTo(0, -r * .6);
    c.lineTo(0, r * .7);
    c.stroke();
  },
  snowflake(c, r) {
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .15;
    c.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      c.rotate(1.0472);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -r);
      c.moveTo(-r * .28, -r * .85);
      c.lineTo(0, -r * .55);
      c.lineTo(r * .28, -r * .85);
      c.stroke();
    }
  },
  moon(c, r) {
    c.beginPath();
    c.arc(0, 0, r * .9, .6, 5.1);
    c.quadraticCurveTo(-r * .35, -r * .1, r * .74, r * .51);
    c.fill();
  },
  car(c, r) {
    c.beginPath();
    c.roundRect(-r, -r * .1, r * 2, r * .5, r * .15);
    c.fill();
    c.beginPath();
    c.moveTo(-r * .6, -r * .1);
    c.lineTo(-r * .35, -r * .6);
    c.lineTo(r * .35, -r * .6);
    c.lineTo(r * .65, -r * .1);
    c.closePath();
    c.fill();
    for (const k of [-.5, .5]) {
      c.beginPath();
      c.arc(k * r, r * .42, r * .27, 0, 7);
      c.fill();
    }
    c.fillStyle = '#fff';
    for (const k of [-.5, .5]) {
      c.beginPath();
      c.arc(k * r, r * .42, r * .11, 0, 7);
      c.fill();
    }
    c.fillRect(-r * .28, -r * .48, r * .24, r * .3);
    c.fillRect(r * .06, -r * .48, r * .24, r * .3);
  },

  // --- 32 New custom stamps ---
  // Shapes
  diamond(c, r) {
    c.beginPath();
    c.moveTo(0, -r);
    c.lineTo(r * .78, 0);
    c.lineTo(0, r);
    c.lineTo(-r * .78, 0);
    c.closePath();
    c.fill();
    c.strokeStyle = '#fff';
    c.lineWidth = r * .1;
    c.beginPath();
    c.moveTo(-r * .45, 0);
    c.lineTo(0, -r * .58);
    c.lineTo(r * .45, 0);
    c.stroke();
  },
  sparkle(c, r) {
    c.beginPath();
    c.moveTo(0, -r);
    c.quadraticCurveTo(r * .14, -r * .14, r, 0);
    c.quadraticCurveTo(r * .14, r * .14, 0, r);
    c.quadraticCurveTo(-r * .14, r * .14, -r, 0);
    c.quadraticCurveTo(-r * .14, -r * .14, 0, -r);
    c.fill();
    c.beginPath();
    c.arc(r * .68, -r * .68, r * .16, 0, 7);
    c.arc(-r * .66, r * .64, r * .12, 0, 7);
    c.fill();
  },

  // Animals
  cat(c, r) {
    c.beginPath();
    c.moveTo(-r * .65, -r * .25);
    c.lineTo(-r * .75, -r * .95);
    c.lineTo(-r * .18, -r * .6);
    c.lineTo(r * .18, -r * .6);
    c.lineTo(r * .75, -r * .95);
    c.lineTo(r * .65, -r * .25);
    c.closePath();
    c.fill();
    c.beginPath();
    c.ellipse(0, r * .1, r * .8, r * .68, 0, 0, 7);
    c.fill();
    c.fillStyle = '#fff';
    for (const k of [-1, 1]) {
      c.beginPath();
      c.arc(k * r * .3, 0, r * .12, 0, 7);
      c.fill();
    }
    c.beginPath();
    c.moveTo(-r * .12, r * .2);
    c.lineTo(r * .12, r * .2);
    c.lineTo(0, r * .34);
    c.closePath();
    c.fill();
  },
  butterfly(c, r) {
    for (const k of [-1, 1]) {
      c.beginPath();
      c.ellipse(k * r * .52, -r * .28, r * .48, r * .42, k * -.3, 0, 7);
      c.fill();
      c.beginPath();
      c.ellipse(k * r * .4, r * .35, r * .34, r * .32, k * .3, 0, 7);
      c.fill();
    }
    c.fillStyle = '#fff';
    for (const k of [-1, 1]) {
      c.beginPath();
      c.arc(k * r * .54, -r * .28, r * .14, 0, 7);
      c.fill();
    }
    c.fillStyle = '#fff';
    c.beginPath();
    c.ellipse(0, r * .04, r * .13, r * .55, 0, 0, 7);
    c.fill();
  },
  bird(c, r) {
    c.beginPath();
    c.ellipse(-r * .05, r * .15, r * .68, r * .46, -.15, 0, 7);
    c.fill();
    c.beginPath();
    c.arc(-r * .45, -r * .25, r * .36, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(-r * .76, -r * .3);
    c.lineTo(-r * 1.05, -r * .16);
    c.lineTo(-r * .74, -r * .08);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(r * .48, r * .05);
    c.lineTo(r * 1.0, -r * .28);
    c.lineTo(r * .9, r * .25);
    c.closePath();
    c.fill();
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-r * .52, -r * .3, r * .1, 0, 7);
    c.fill();
  },
  whale(c, r) {
    c.beginPath();
    c.arc(-r * .15, r * .15, r * .65, Math.PI, 0);
    c.lineTo(r * .65, r * .35);
    c.quadraticCurveTo(r * .1, r * .65, -r * .8, r * .45);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(r * .55, r * .25);
    c.lineTo(r * 1.0, -r * .18);
    c.lineTo(r * .82, r * .32);
    c.lineTo(r * 1.0, r * .52);
    c.closePath();
    c.fill();
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .12;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-r * .25, -r * .45);
    c.quadraticCurveTo(-r * .45, -r * .9, -r * .65, -r * .78);
    c.moveTo(-r * .25, -r * .45);
    c.quadraticCurveTo(-r * .05, -r * .9, r * .15, -r * .78);
    c.stroke();
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-r * .48, r * .12, r * .1, 0, 7);
    c.fill();
  },
  dino(c, r) {
    c.beginPath();
    c.arc(-r * .48, -r * .55, r * .3, 0, 7);
    c.fill();
    c.beginPath();
    c.roundRect(-r * .48, -r * .55, r * .32, r * .8, r * .12);
    c.fill();
    c.beginPath();
    c.ellipse(r * .08, r * .22, r * .6, r * .42, 0, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(r * .52, r * .22);
    c.lineTo(r * 1.0, r * .48);
    c.lineTo(r * .42, r * .52);
    c.closePath();
    c.fill();
    c.fillRect(-r * .36, r * .45, r * .24, r * .42);
    c.fillRect(r * .2, r * .45, r * .24, r * .42);
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-r * .55, -r * .6, r * .09, 0, 7);
    c.fill();
  },

  // Nature
  sun(c, r) {
    c.beginPath();
    c.arc(0, 0, r * .54, 0, 7);
    c.fill();
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .14;
    c.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      c.beginPath();
      c.moveTo(Math.cos(a) * r * .72, Math.sin(a) * r * .72);
      c.lineTo(Math.cos(a) * r * .98, Math.sin(a) * r * .98);
      c.stroke();
    }
  },
  tree(c, r) {
    c.fillRect(-r * .16, r * .25, r * .32, r * .72);
    for (const [x, y, q] of [[0, -.42, .46], [-.38, -.02, .38], [.38, -.02, .38], [0, .1, .42]]) {
      c.beginPath();
      c.arc(x * r, y * r, q * r, 0, 7);
      c.fill();
    }
  },
  mushroom(c, r) {
    c.beginPath();
    c.roundRect(-r * .28, r * .05, r * .56, r * .82, r * .2);
    c.fill();
    c.beginPath();
    c.arc(0, r * .12, r * .88, Math.PI, 0);
    c.closePath();
    c.fill();
    c.fillStyle = '#fff';
    for (const [x, y, q] of [[-.38, -.28, .15], [.32, -.24, .14], [0, -.52, .16]]) {
      c.beginPath();
      c.arc(x * r, y * r, q * r, 0, 7);
      c.fill();
    }
  },
  rainbow(c, r) {
    c.strokeStyle = c.fillStyle;
    c.lineCap = 'round';
    for (const [rad, w] of [[.88, .18], [.58, .16], [.3, .14]]) {
      c.lineWidth = r * w;
      c.beginPath();
      c.arc(0, r * .45, r * rad, Math.PI, 0);
      c.stroke();
    }
  },

  // Space & Magic
  rocket(c, r) {
    c.beginPath();
    c.moveTo(0, -r);
    c.quadraticCurveTo(r * .56, -r * .3, r * .42, r * .55);
    c.lineTo(-r * .42, r * .55);
    c.quadraticCurveTo(-r * .56, -r * .3, 0, -r);
    c.fill();
    c.beginPath();
    c.moveTo(-r * .4, r * .15);
    c.lineTo(-r * .82, r * .68);
    c.lineTo(-r * .36, r * .55);
    c.moveTo(r * .4, r * .15);
    c.lineTo(r * .82, r * .68);
    c.lineTo(r * .36, r * .55);
    c.fill();
    c.beginPath();
    c.moveTo(-r * .22, r * .6);
    c.lineTo(0, r * 1.0);
    c.lineTo(r * .22, r * .6);
    c.closePath();
    c.fill();
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(0, -r * .15, r * .22, 0, 7);
    c.fill();
  },
  planet(c, r) {
    c.beginPath();
    c.arc(0, 0, r * .56, 0, 7);
    c.fill();
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .16;
    c.beginPath();
    c.ellipse(0, 0, r * .96, r * .28, -.35, 0, 7);
    c.stroke();
    c.strokeStyle = '#fff';
    c.lineWidth = r * .07;
    c.beginPath();
    c.ellipse(0, 0, r * .92, r * .22, -.35, .15, Math.PI - .15);
    c.stroke();
  },
  ufo(c, r) {
    c.beginPath();
    c.arc(0, -r * .1, r * .48, Math.PI, 0);
    c.fill();
    c.beginPath();
    c.ellipse(0, r * .14, r * .96, r * .34, 0, 0, 7);
    c.fill();
    c.fillStyle = '#fff';
    for (const x of [-.48, 0, .48]) {
      c.beginPath();
      c.arc(x * r, r * .16, r * .11, 0, 7);
      c.fill();
    }
  },
  crown(c, r) {
    c.beginPath();
    c.moveTo(-r * .85, r * .55);
    c.lineTo(-r * .9, -r * .42);
    c.lineTo(-r * .36, r * .06);
    c.lineTo(0, -r * .65);
    c.lineTo(r * .36, r * .06);
    c.lineTo(r * .9, -r * .42);
    c.lineTo(r * .85, r * .55);
    c.closePath();
    c.fill();
    c.fillStyle = '#fff';
    for (const x of [-.46, 0, .46]) {
      c.beginPath();
      c.arc(x * r, r * .32, r * .1, 0, 7);
      c.fill();
    }
  },
  wand(c, r) {
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .18;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-r * .82, r * .82);
    c.lineTo(r * .25, -r * .25);
    c.stroke();
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = i * .6283, q = i % 2 ? r * .24 : r * .54;
      const x = r * .36 + Math.sin(a) * q, y = -r * .36 - Math.cos(a) * q;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath();
    c.fill();
  },
  ghost(c, r) {
    c.beginPath();
    c.arc(0, -r * .22, r * .68, Math.PI, 0);
    c.lineTo(r * .68, r * .75);
    c.lineTo(r * .34, r * .5);
    c.lineTo(0, r * .78);
    c.lineTo(-r * .34, r * .5);
    c.lineTo(-r * .68, r * .75);
    c.closePath();
    c.fill();
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-r * .25, -r * .22, r * .13, 0, 7);
    c.arc(r * .25, -r * .22, r * .13, 0, 7);
    c.fill();
    c.beginPath();
    c.ellipse(0, r * .14, r * .14, r * .18, 0, 0, 7);
    c.fill();
  },
  castle(c, r) {
    c.fillRect(-r * .78, -r * .2, r * 1.56, r * 1.0);
    for (const x of [-.78, -.18, .42]) {
      c.fillRect(x * r, -r * .65, r * .36, r * .48);
    }
    c.beginPath();
    c.moveTo(-r * .84, -r * .62);
    c.lineTo(-r * .6, -r * 1.0);
    c.lineTo(-r * .36, -r * .62);
    c.moveTo(r * .36, -r * .62);
    c.lineTo(r * .6, -r * 1.0);
    c.lineTo(r * .84, -r * .62);
    c.fill();
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(0, r * .46, r * .24, Math.PI, 0);
    c.lineTo(r * .24, r * .82);
    c.lineTo(-r * .24, r * .82);
    c.closePath();
    c.fill();
  },

  // Vehicles & Travel
  boat(c, r) {
    c.beginPath();
    c.moveTo(-r * .9, r * .3);
    c.lineTo(r * .9, r * .3);
    c.lineTo(r * .6, r * .78);
    c.lineTo(-r * .6, r * .78);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(-r * .06, r * .22);
    c.lineTo(-r * .06, -r * .9);
    c.lineTo(r * .72, r * .22);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(-r * .18, r * .22);
    c.lineTo(-r * .18, -r * .62);
    c.lineTo(-r * .74, r * .22);
    c.closePath();
    c.fill();
  },
  plane(c, r) {
    c.beginPath();
    c.ellipse(0, 0, r * .92, r * .22, 0, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(-r * .1, -r * .12);
    c.lineTo(-r * .38, -r * .88);
    c.lineTo(-r * .04, -r * .88);
    c.lineTo(r * .26, -r * .12);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(-r * .1, r * .12);
    c.lineTo(-r * .38, r * .88);
    c.lineTo(-r * .04, r * .88);
    c.lineTo(r * .26, r * .12);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(-r * .74, 0);
    c.lineTo(-r * .96, -r * .44);
    c.lineTo(-r * .68, -r * .44);
    c.lineTo(-r * .5, 0);
    c.closePath();
    c.fill();
  },
  train(c, r) {
    c.beginPath();
    c.roundRect(-r * .82, -r * .2, r * 1.12, r * .75, r * .12);
    c.fill();
    c.fillRect(r * .12, -r * .72, r * .68, r * 1.27);
    c.fillRect(-r * .66, -r * .65, r * .26, r * .48);
    for (const x of [-.48, .02, .52]) {
      c.beginPath();
      c.arc(x * r, r * .62, r * .22, 0, 7);
      c.fill();
    }
    c.fillStyle = '#fff';
    c.fillRect(r * .26, -r * .56, r * .4, r * .36);
    for (const x of [-.48, .02, .52]) {
      c.beginPath();
      c.arc(x * r, r * .62, r * .09, 0, 7);
      c.fill();
    }
  },
  balloon(c, r) {
    c.beginPath();
    c.ellipse(0, -r * .22, r * .66, r * .76, 0, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(-r * .16, r * .52);
    c.lineTo(r * .16, r * .52);
    c.lineTo(0, r * .36);
    c.closePath();
    c.fill();
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .1;
    c.beginPath();
    c.moveTo(0, r * .52);
    c.quadraticCurveTo(r * .2, r * .76, -r * .06, r * .98);
    c.stroke();
    c.fillStyle = '#fff';
    c.beginPath();
    c.ellipse(-r * .24, -r * .44, r * .11, r * .22, .35, 0, 7);
    c.fill();
  },
  bike(c, r) {
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .14;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    for (const x of [-.58, .58]) {
      c.beginPath();
      c.arc(x * r, r * .38, r * .34, 0, 7);
      c.stroke();
    }
    c.beginPath();
    c.moveTo(-r * .58, r * .38);
    c.lineTo(-r * .15, -r * .24);
    c.lineTo(r * .4, -r * .24);
    c.lineTo(0, r * .38);
    c.lineTo(-r * .58, r * .38);
    c.moveTo(r * .58, r * .38);
    c.lineTo(r * .36, -r * .46);
    c.lineTo(r * .56, -r * .46);
    c.moveTo(-r * .3, -r * .24);
    c.lineTo(0, -r * .24);
    c.stroke();
  },
  anchor(c, r) {
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .16;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(0, -r * .68, r * .2, 0, 7);
    c.stroke();
    c.beginPath();
    c.moveTo(0, -r * .46);
    c.lineTo(0, r * .78);
    c.moveTo(-r * .46, -r * .18);
    c.lineTo(r * .46, -r * .18);
    c.stroke();
    c.beginPath();
    c.arc(0, r * .18, r * .64, .35, Math.PI - .35);
    c.stroke();
  },
  umbrella(c, r) {
    c.beginPath();
    c.arc(0, r * .05, r * .88, Math.PI, 0);
    c.closePath();
    c.fill();
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .14;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, -r * .92);
    c.lineTo(0, r * .68);
    c.arc(-r * .18, r * .68, r * .18, 0, Math.PI);
    c.stroke();
  },

  // Fun & Food
  apple(c, r) {
    c.beginPath();
    c.arc(-r * .26, r * .1, r * .52, 0, 7);
    c.arc(r * .26, r * .1, r * .52, 0, 7);
    c.fill();
    c.beginPath();
    c.ellipse(0, r * .34, r * .62, r * .46, 0, 0, 7);
    c.fill();
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .13;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, -r * .38);
    c.quadraticCurveTo(r * .1, -r * .85, r * .25, -r * .9);
    c.stroke();
    c.beginPath();
    c.ellipse(r * .34, -r * .56, r * .26, r * .14, -.4, 0, 7);
    c.fill();
  },
  icecream(c, r) {
    c.beginPath();
    c.moveTo(-r * .48, 0);
    c.lineTo(r * .48, 0);
    c.lineTo(0, r * .98);
    c.closePath();
    c.fill();
    c.beginPath();
    c.arc(0, -r * .36, r * .52, 0, 7);
    c.arc(-r * .36, -r * .08, r * .28, 0, 7);
    c.arc(r * .36, -r * .08, r * .28, 0, 7);
    c.fill();
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-r * .18, -r * .5, r * .12, 0, 7);
    c.fill();
  },
  cupcake(c, r) {
    c.beginPath();
    c.moveTo(-r * .65, r * .08);
    c.lineTo(r * .65, r * .08);
    c.lineTo(r * .46, r * .88);
    c.lineTo(-r * .46, r * .88);
    c.closePath();
    c.fill();
    c.beginPath();
    c.arc(-r * .38, -r * .06, r * .36, 0, 7);
    c.arc(r * .38, -r * .06, r * .36, 0, 7);
    c.arc(0, -r * .34, r * .44, 0, 7);
    c.arc(0, -r * .78, r * .18, 0, 7);
    c.fill();
    c.strokeStyle = '#fff';
    c.lineWidth = r * .09;
    c.beginPath();
    c.moveTo(-r * .22, r * .2);
    c.lineTo(-r * .16, r * .76);
    c.moveTo(r * .22, r * .2);
    c.lineTo(r * .16, r * .76);
    c.stroke();
  },
  pizza(c, r) {
    c.beginPath();
    c.moveTo(0, r * .92);
    c.lineTo(-r * .78, -r * .58);
    c.quadraticCurveTo(0, -r * .98, r * .78, -r * .58);
    c.closePath();
    c.fill();
    c.fillStyle = '#fff';
    for (const [x, y, q] of [[-.22, -.24, .14], [.22, -.12, .14], [-.02, .28, .13]]) {
      c.beginPath();
      c.arc(x * r, y * r, q * r, 0, 7);
      c.fill();
    }
  },
  candy(c, r) {
    c.beginPath();
    c.ellipse(0, 0, r * .54, r * .46, 0, 0, 7);
    c.fill();
    for (const k of [-1, 1]) {
      c.beginPath();
      c.moveTo(k * r * .48, 0);
      c.lineTo(k * r * .98, -r * .42);
      c.lineTo(k * r * .98, r * .42);
      c.closePath();
      c.fill();
    }
    c.strokeStyle = '#fff';
    c.lineWidth = r * .11;
    c.beginPath();
    c.arc(0, 0, r * .28, -.6, 2.5);
    c.stroke();
  },
  cherry(c, r) {
    c.beginPath();
    c.arc(-r * .42, r * .46, r * .36, 0, 7);
    c.arc(r * .42, r * .46, r * .36, 0, 7);
    c.fill();
    c.strokeStyle = c.fillStyle;
    c.lineWidth = r * .13;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-r * .42, r * .14);
    c.quadraticCurveTo(-r * .2, -r * .55, r * .05, -r * .86);
    c.moveTo(r * .42, r * .14);
    c.quadraticCurveTo(r * .25, -r * .45, r * .05, -r * .86);
    c.stroke();
    c.beginPath();
    c.ellipse(r * .36, -r * .62, r * .3, r * .14, .4, 0, 7);
    c.fill();
  },
  smiley(c, r) {
    c.beginPath();
    c.arc(0, 0, r * .88, 0, 7);
    c.fill();
    c.fillStyle = '#fff';
    c.beginPath();
    c.arc(-r * .3, -r * .22, r * .13, 0, 7);
    c.arc(r * .3, -r * .22, r * .13, 0, 7);
    c.fill();
    c.strokeStyle = '#fff';
    c.lineWidth = r * .14;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(0, r * .04, r * .44, .25, Math.PI - .25);
    c.stroke();
  },
};

export const STAMP_CATS = [
  { id: 'shapes', label: 'Shapes', items: ['star', 'heart', 'button', 'ring', 'square', 'dot', 'diamond', 'sparkle'] },
  { id: 'animals', label: 'Animals', items: ['paw', 'fish', 'bunny', 'cat', 'butterfly', 'bird', 'whale', 'dino'] },
  { id: 'nature', label: 'Nature', items: ['flower', 'leaf', 'snowflake', 'cloud', 'sun', 'tree', 'mushroom', 'rainbow'] },
  { id: 'magic', label: 'Space & Magic', items: ['moon', 'rocket', 'planet', 'ufo', 'crown', 'wand', 'ghost', 'castle'] },
  { id: 'vehicles', label: 'Vehicles', items: ['car', 'boat', 'plane', 'train', 'balloon', 'bike', 'anchor', 'umbrella'] },
  { id: 'fun', label: 'Fun & Food', items: ['note', 'apple', 'icecream', 'cupcake', 'pizza', 'candy', 'cherry', 'smiley'] },
];

export const STAMP_LABELS = {
  star: 'Star', heart: 'Heart', button: 'Button', ring: 'Ring', square: 'Square', dot: 'Dot', diamond: 'Diamond', sparkle: 'Sparkle',
  paw: 'Paw', fish: 'Fish', bunny: 'Bunny', cat: 'Cat', butterfly: 'Butterfly', bird: 'Bird', whale: 'Whale', dino: 'Dino',
  flower: 'Flower', leaf: 'Leaf', snowflake: 'Snowflake', cloud: 'Cloud', sun: 'Sun', tree: 'Tree', mushroom: 'Mushroom', rainbow: 'Rainbow',
  moon: 'Moon', rocket: 'Rocket', planet: 'Planet', ufo: 'UFO', crown: 'Crown', wand: 'Wand', ghost: 'Ghost', castle: 'Castle',
  car: 'Car', boat: 'Boat', plane: 'Plane', train: 'Train', balloon: 'Balloon', bike: 'Bike', anchor: 'Anchor', umbrella: 'Umbrella',
  note: 'Music note', apple: 'Apple', icecream: 'Ice cream', cupcake: 'Cupcake', pizza: 'Pizza', candy: 'Candy', cherry: 'Cherries', smiley: 'Smiley',
};
