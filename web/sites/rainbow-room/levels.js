// The puzzles. Each piece is five characters: what it is, across, down, which way it points, colour.
// L lamp, M mirror, G glass, P prism, S half mirror, X mixer, F flower, O flowerpot. Every one was made by a program that solved it first, so there is always a way.
// [name, what to know, what is already there, one way to do it, 1 if you only turn things]
export const LEVELS = [
  ['Wake up, sleepy', 'The mirror throws light off at the same angle it came in. Exactly the same, every time.', 'L0807 F5407 O0420 O6530', 'M1870', 1],
  ['Round the corner', 'Two mirrors can send light round a corner. A periscope works like this.', 'L0807 F0007 O2000 O3130 O6010', 'M2870 M5540', 1],
  ['Your very own mirror', 'Light goes in dead straight lines. If you want it to turn, something has to turn it.', 'L6947 F6507 O0600 O5300 O6620 O4300', 'M2930'],
  ['Red all over', 'Light is the fastest thing there is. It could go round the whole world seven times in a second.', 'L6431 F6201 O1600 O5900 O3010 O2500 O6520 O6000', 'M2800 M1740'],
  ['Two at once', 'Beams of light go right through each other and carry on as if nothing happened.', 'L6027 L5974 F0307 F6804 O1400 O4300 O5320 O4200 O2600 O1310', 'M6160 M2170'],
  ['The flowerpot jungle', 'That was a lot of flowerpots. You could be a lighthouse keeper.', 'L0202 F5802 O5100 O1730 O2010 O3410 O0610 O4710 O4600 O2430 O3620 O6320 O2220 O5230 O4300 O3820', 'M1220 M1520 M5520'],
  ['Red glasses', 'Red glass only lets red light through. It soaks up the rest.', 'L0707 F5701 O6630 O6810 O0510', 'G3701'],
  ['Something blue', 'White light has all the colours in it. The blue glass just picks out the blue.', 'L0017 F0504 O3930 O5720 O2820 O0410 O5330', 'G2204 M5550'],
  ['One each', 'Glass does not paint the light. It takes some of the light away.', 'L5957 L6247 F1502 F3001 O0000 O0720 O1120 O6810 O4110', 'G2602 G5201 M3220'],
  ['Two coats on', 'Yellow glass stops blue. Sky blue glass stops red. Only green gets through both.', 'L0407 F5902 O4120 O0920 O2810 O6600 O2130 O3530', 'G4403 G3406 M5420'],
  ['The magic wedge', 'Glass bends light, and it bends blue more than red. So the colours spread out.', 'L0407 F3104 F5202 F6401 O2030 O3830', 'P3410'],
  ['Aim it first', 'Raindrops do this too. That is how you get a rainbow.', 'L6137 F5404 F3801 F5702 O6820 O4430 O0930 O0220', 'M1640 P2710'],
  ['The long way round', 'Isaac Newton did this in a dark room with a hole in his shutters. He used the sun as his lamp.', 'L0967 F5102 F0101 F4104 O2900 O5530 O4810 O3930 O0030', 'P0600 M4660'],
  ['Rainbow delivery', 'A rainbow has every colour in between, too. Ours keeps the big three.', 'L0017 F3902 F2004 F5501 O0530 O1630 O0110 O4920 O6920 O5800 O1830', 'P1110 M2110 M3230'],
  ['Half and half', 'This mirror is only half silvered. Half the light bounces and half goes through.', 'L1027 F1907 F0307 O4220 O5510 O2830', 'S1470'],
  ['Twins', 'Shop windows do it as well. You can see in, and you can see yourself.', 'L6137 F1807 F6307 O4930 O2100 O4730 O0410 O5610', 'S5240 M0740'],
  ['Same lamp, two colours', 'One white lamp has enough colours in it for everybody.', 'L6967 F6101 F0704 O4220 O5200 O0430 O4920 O1620', 'S6720 G6501 G3704'],
  ['Share it out', 'Every time you share the light, each part is a bit dimmer.', 'L6757 F1207 F0107 F6507 O2920 O5820 O2730 O3230 O5920 O2210', 'S3460 S4550 M0520'],
  ['Red and green make what?', 'Yellow! Mixing light is not like mixing paint.', 'L3021 L0972 F3803 O2310 O4600 O2620', 'X3620'],
  ['Pink, please', 'Red light and blue light make bright pink. Its proper name is magenta.', 'L0501 L6944 F5405 O3300 O3800 O0220 O0730', 'M4920 X4570'],
  ['Sky in a box', 'Green light and blue light make sky blue. Its proper name is cyan.', 'L3012 L6654 F0206 O1630 O0020 O6310 O1820 O6120 O1710', 'M4140 X1130 M1410'],
  ['Back to white', 'Red, green and blue together make white. Your eyes only have those three kinds of colour spotter.', 'L2011 L1976 F4907 O2620 O1020 O3600 O3320 O6600 O0710', 'M6440 X4220'],
  ['Sunshine soup', 'Look very closely at a screen, and it is all tiny red, green and blue lights.', 'L4027 L6841 F1903 O3820 O5930 O0330 O3330 O1420 O6500', 'G4502 M4820 X4630'],
  ['Out and in again', 'You split white light up, then stuck some of it back together.', 'L6457 F2003 F5504 O6600 O5020 O4720 O0800 O3220', 'P5310 M3530 M1330 X3150'],
  ['Four sleepy heads', 'One lamp for the rainbow, one lamp for the rest.', 'L6747 L6957 F5101 F0704 F1504 F0302 O3810 O0220 O0830 O1920 O6620', 'P2510 G3604 M2720 S2160'],
  ['Pink from a rainbow', 'There is no pink in a rainbow. You have to join up the two ends yourself.', 'L0217 F5302 F6605 O1530 O3820 O5810 O1620 O2510 O2810', 'P2410 M6020 M4470 X4600'],
  ['The busy bench', 'Stage lights mix colours just like this.', 'L0501 L0877 F3906 F5107 F5701 O1900 O1830 O6930 O5910 O3230', 'S3510 G2606 M4400 X5560'],
  ['Everybody up', 'That is a properly complicated bit of light.', 'L6757 L6532 F6303 F5202 F3002 F0101 O4720 O5730 O3810 O0730', 'P5600 M3620 S3450 X5470'],
  ['The long night', 'You are getting very good at this.', 'L3967 L0977 F3001 F5905 F6602 F0604 O0520 O1010 O2020 O4000 O0020', 'P3610 M0340 M2120 G1805 X5420'],
  ['Good morning, everyone', 'Every flower is awake. The whole greenhouse says thank you.', 'L2967 L0817 F1907 F2001 F6802 F5804 F4904 O3020 O5200 O6700 O1010', 'P2800 S4860 M4600 M2470 X6450 G4203'],
];
const K = { L: 'lamp', M: 'mirror', G: 'glass', P: 'prism', S: 'split', X: 'mix', F: 'flower', O: 'pot' };
export const read = (s) => s.split(' ').map((q) => ({ k: K[q[0]], x: +q[1], y: +q[2], a: +q[3], c: +q[4] }));
