import { Move } from '../kit';
import { bout, kast, staal, verf } from './apparaten';
import { tandwiel } from './dagelijks';
import { blok, plane, teken, tint } from './teken';

/** Tools and places of work with their real build, second part (review of 25 December 2026). In a box of 480. */

/* A closed vessel with its manhole open: a confined space. */
export const beslotenRuimte = teken('beslotenruimte', (p) => {
  p.grond(236, 428, 206, 18, 0.45);
  for (const x of [92, 316]) p.p(`M${x} 330H${x + 76}L${x + 66} 408H${x + 10}Z`, verf(p, x, 330, x + 76, 408, '#59656d')).p(`M${x - 4} 406H${x + 80}V420H${x - 4}Z`, '#2b343a').l(`M${x + 38} 340V404`, '#2b343a', 5);
  const vat = 'M92 84H380C436 90 460 150 460 222C460 294 436 354 380 360H92C36 354 14 294 14 222C14 150 36 90 92 84Z';
  p.v(vat, p.lin(0, 84, 0, 360, [0, '#aab5bc'], [0.14, '#f2f5f6'], [0.28, '#ffffff'], [0.5, '#b9c3ca'], [0.8, '#6b7780'], [1, '#8a969e']), () => {
    for (const x of [92, 380]) p.l(`M${x} 84C${x + 18} 150 ${x + 18} 294 ${x} 360`, '#5f6b73', 6, { o: 0.6 }).l(`M${x - 4} 84C${x + 14} 150 ${x + 14} 294 ${x - 4} 360`, '#ffffff', 2.6, { o: 0.8 });
    p.gloed(440, 240, 60, 130, '#39434b', 0.4);
  });
  // Warning sign on the vessel
  p.p('M70 168L104 228H36Z', '#20272c', { stroke: '#20272c', sw: 12 }).p('M70 170L102 226H38Z', '#f6c342', { stroke: '#f6c342', sw: 6 }).l('M70 188V207M70 217V217.6', '#20272c', 7);
  // Manhole: neck, flange with its bolts, the dark inside with a rung ladder
  p.e(238, 226, 98, 98, '#39434b', { o: 0.45 }).e(232, 222, 96, 96, staal(p, 164, 154, 300, 290, '#a4b0b8')).e(232, 222, 70, 70, '#2b343a');
  p.v('M302 222A70 70 0 0 1 162 222A70 70 0 0 1 302 222Z', p.lin(170, 160, 290, 290, [0, '#05080a'], [0.6, '#161d22'], [1, '#4b565e']), () => {
    p.p('M270 160C300 190 304 250 276 290L320 300V150Z', '#69747b', { o: 0.55 }).l('M206 160V300M250 160V300', '#7d8991', 7).l('M206 184H250M206 214H250M206 244H250M206 274H250', '#a4b0b8', 7);
  });
  for (let i = 0; i < 12; i++) bout(p, 232 + 83 * Math.cos((i * Math.PI) / 6 + 0.26), 222 + 83 * Math.sin((i * Math.PI) / 6 + 0.26), 6);
  // The cover on its hinge, swung open
  p.p(blok(316, 198, 40, 16, 4), '#39434b').p(blok(316, 232, 40, 16, 4), '#39434b').e(336, 223, 8, 30, '#69747b');
  p.e(390, 222, 40, 96, '#2b343a').e(382, 222, 38, 95, staal(p, 346, 130, 420, 310, '#a4b0b8')).e(380, 222, 26, 72, p.lin(356, 150, 404, 294, [0, '#7d8991'], [1, '#dfe5e8'])).l('M378 190V254', '#39434b', 9).l('M376 190V254', '#aab5bc', 3);
});

/* The tap for a screw thread, turned into a steel block with the tap wrench. */
export const tapBlok = teken('draadtap-blok', (p) => {
  p.grond(232, 420, 180, 18, 0.45);
  kast(p, 76, 318, 262, 92, 80, 48, '#8d99a1', 4);
  p.l('M92 340H322M92 362H322M92 386H322', '#ffffff', 2, { o: 0.25 });
  p.e(220, 294, 42, 15, '#59656d').e(220, 295, 34, 11, '#0f1518');
});
export const tapStaal = teken('draadtap-staal', (p) => {
  p.v('M198 150H242V288C240 298 200 298 198 288Z', staal(p, 198, 0, 242, 0, '#a4b0b8'), () => {
    p.p('M210 190C206 220 206 260 210 300H222C216 260 216 220 222 190Z', '#20272c', { o: 0.75 });
    for (let y = 196; y < 300; y += 9) p.l(`M196 ${y + 4}L244 ${y - 5}`, '#4b565e', 3.4).l(`M196 ${y + 8}L244 ${y - 1}`, '#f2f5f6', 2, { o: 0.8 });
  });
  p.g('rotate(-14 220 140)', () => {
    for (const [a, b] of [[24, 180], [260, 416]] as const) p.p(`M${a} 128H${b}V152H${a}C${a - 6} 146 ${a - 6} 134 ${a} 128Z`, staal(p, 0, 128, 0, 152, '#7d8991'));
    for (const x of [24, 340]) p.p(blok(x, 125, 76, 30, 8), staal(p, 0, 125, 0, 155, '#4b565e')).l(`M${x + 12} 128L${x + 26} 152M${x + 26} 128L${x + 40} 152M${x + 40} 128L${x + 54} 152M${x + 54} 128L${x + 66} 150M${x + 26} 128L${x + 12} 152M${x + 40} 128L${x + 26} 152M${x + 54} 128L${x + 40} 152M${x + 66} 130L${x + 54} 152`, '#14191c', 2, { o: 0.7 });
    p.p('M172 122C184 104 256 104 268 122V158C256 176 184 176 172 158Z', p.lin(172, 104, 268, 176, [0, '#ffffff'], [0.35, '#b9c3ca'], [1, '#59656d'])).p('M206 128H234V152H206Z', '#20272c').p('M210 131H231V149H210Z', staal(p, 210, 131, 231, 149));
  });
});

/* A gearbox that is taken apart. */
export const huisOpen = teken('demonteren-huis', (p) => {
  p.grond(220, 424, 196, 18, 0.45);
  p.p('M50 262L122 212H378L306 262Z', '#14191c').p('M122 212H378V250L306 262H122Z', '#2b343a').p('M50 262L122 212V262Z', '#39434b');
  p.g('translate(176 244) scale(1 .42)', () => tandwiel(p, 0, 0, 74, 16, 0.1));
  p.g('translate(284 236) scale(1 .42)', () => tandwiel(p, 0, 0, 46, 11, 0.3));
  p.p('M168 206H184V240H168Z', staal(p, 168, 0, 184, 0)).p('M277 204H291V232H277Z', staal(p, 277, 0, 291, 0));
  // The side and the front come before the gears; the flange with its bolt holes round the opening
  p.p('M306 266L378 216V368L306 418Z', p.lin(306, 0, 378, 0, [0, '#3f6d4d'], [1, '#23412d'])).p('M50 266H306V406Q306 418 294 418H62Q50 418 50 406Z', p.lin(50, 266, 250, 418, [0, '#86b996'], [0.4, '#5d9470'], [1, '#3f6d4d']));
  p.p('M40 256H316V272H40Z', verf(p, 0, 254, 0, 274, '#7aa98a')).p('M316 256L390 206V221L316 272Z', '#33573f');
  p.e(176, 344, 44, 44, '#23412d', { o: 0.5 }).e(172, 340, 42, 42, staal(p, 130, 298, 214, 382, '#8d99a1')).e(172, 340, 27, 27, '#39434b').e(172, 340, 18, 18, staal(p, 154, 322, 190, 358));
  for (let i = 0; i < 6; i++) bout(p, 172 + 34 * Math.cos(i * 1.047), 340 + 34 * Math.sin(i * 1.047), 4);
  for (const x of [70, 288]) for (const y of [296, 392]) bout(p, x, y, 6);
  // Loose bolts on the floor
  for (const [x, y, r] of [[26, 420, -12], [398, 404, 24], [438, 424, -32]] as const) p.g(`translate(${x} ${y}) rotate(${r})`, () => {
    p.p('M-6 -7H34V7H-6Z', staal(p, 0, -7, 0, 7)).l('M8 -6L12 6M16 -6L20 6M24 -6L28 6', '#59656d', 2.4).p('M-20 -13H-4V13H-20Z', staal(p, 0, -13, 0, 13, '#7d8991')).l('M-20 -4H-4M-20 5H-4', '#4b565e', 1.8);
  });
});
export const huisDeksel = teken('demonteren-deksel', (p) => {
  p.g('rotate(-14 296 120)', () => {
    p.p('M168 122L238 74H482L412 122Z', p.lin(168, 122, 482, 74, [0, '#6f9f7f'], [0.5, '#a5d0b3'], [1, '#6f9f7f'])).p('M168 122H412V142H168Z', verf(p, 0, 120, 0, 144, '#5d9470')).p('M412 122L482 74V94L412 142Z', '#33573f').p('M232 112L266 88H420L386 112Z', '#5d9470').p('M240 109L270 90H410L380 109Z', '#86b996');
    for (const [x, y] of [[190, 115], [250, 80], [456, 80], [398, 115]]) p.e(x, y, 7, 3.6, '#1c3324');
  });
});

/* The extraction hood over the work, with its flexible hose. */
export const afzuigkap = teken('afzuiging-kap', (p) => {
  const slang = 'M262 150C258 74 300 58 372 60H500';
  p.l(slang, '#20272c', 66, { cap: 'butt' }).l(slang, '#69747b', 58, { cap: 'butt' }).l(slang, '#aab5bc', 26, { cap: 'butt', t: 'translate(-6 -8)', o: 0.75 }).l(slang, '#20272c', 62, { cap: 'butt', dash: '4 11', o: 0.65 });
  p.p('M222 140H304V160H222Z', staal(p, 222, 0, 304, 0, '#7d8991'));
  p.p('M224 158H302L382 226H144Z', p.lin(144, 0, 382, 0, [0, '#8a969e'], [0.24, '#f7f9fa'], [0.46, '#b9c3ca'], [0.8, '#69747b'], [1, '#8a969e'])).l('M238 162L188 222M288 162L340 222', '#59656d', 2.4, { o: 0.5 });
  p.p('M136 224H390V246H136Z', staal(p, 136, 0, 390, 0, '#8d99a1')).p('M144 246H382L370 254H156Z', '#14191c');
  for (const x of [156, 206, 320, 370]) bout(p, x, 235, 4);
});
export const werkbank = teken('afzuiging-bank', (p) => {
  p.p('M30 392L58 368H452L424 392Z', p.lin(30, 0, 452, 0, [0, '#e0ac74'], [0.5, '#f0c491'], [1, '#c48647'])).l('M70 382H250M200 374H400M290 386H410', '#a8703c', 2.4, { o: 0.6 }).p('M30 392H424V420H30Z', verf(p, 0, 388, 0, 424, '#b87b43')).p('M424 392L452 368V396L424 420Z', '#6f3f1a').l('M50 402H190M240 410H400', '#7d4a22', 2.4, { o: 0.5 });
  p.p('M52 420H78V452H52ZM376 420H402V452H376Z', '#6f3f1a');
  p.p('M222 366L240 350H356L340 366Z', '#dfe5e8').p('M222 366H340V384H222Z', staal(p, 0, 364, 0, 386)).p('M340 366L356 350V368L340 384Z', '#59656d').l('M282 351L290 366', '#f29a2e', 7).l('M283 352L290 365', '#fff0bd', 3);
});

/* The screwdriver bit and its magnetic holder. */
export const bitje = teken('bitje', (p) => {
  p.grond(232, 262, 178, 20, 0.35);
  p.grond(330, 420, 116, 14, 0.4);
  p.g('translate(224 184) rotate(-24)', () => {
    // Six-sided shank: three faces, the ball groove
    p.p('M-168 -54H34V-26H-168Z', p.lin(-168, 0, 34, 0, [0, '#dfe5e8'], [0.3, '#ffffff'], [1, '#c3ccd1'])).p('M-168 -26H34V28H-168Z', p.lin(-168, 0, 34, 0, [0, '#8d99a1'], [0.4, '#c3ccd1'], [1, '#8d99a1'])).p('M-168 28H34V54H-168Z', '#4b565e');
    p.p('M-168 -54L-184 -30V30L-168 54L-156 30V-30Z', p.lin(-184, -54, -156, 54, [0, '#eef2f4'], [1, '#8d99a1']));
    p.p('M-92 -50C-84 -40 -84 40 -92 50H-62C-70 40 -70 -40 -62 -50Z', staal(p, 0, -50, 0, 50, '#59656d')).p('M-20 -8H24V8H-20Z', '#39434b', { o: 0.35 });
    // Shoulder, neck, and the cross tip with its four wings
    p.p('M34 -54C52 -44 58 -28 76 -24V24C58 28 52 44 34 54Z', staal(p, 0, -54, 0, 54, '#8d99a1')).p('M74 -24H128V24H74Z', staal(p, 0, -24, 0, 24, '#8d99a1'));
    p.p('M126 -25C146 -32 158 -36 172 -34L236 -8V8L172 34C158 36 146 32 126 25Z', p.lin(0, -36, 0, 36, [0, '#f7f9fa'], [0.4, '#a4b0b8'], [1, '#39434b']));
    p.p('M128 -14C160 -18 200 -12 228 -5L160 -3C148 -4 138 -8 128 -14Z', '#2b343a', { o: 0.85 }).p('M128 14C160 18 200 12 228 5L160 3C148 4 138 8 128 14Z', '#14191c', { o: 0.85 }).p('M150 -4L236 -6V6L150 4Z', p.lin(150, 0, 236, 0, [0, '#8d99a1'], [1, '#f7f9fa'])).l('M136 -26C150 -32 160 -34 172 -31L228 -9', '#ffffff', 3.4, { o: 0.9 });
    p.l('M-160 -48H28', '#ffffff', 5, { o: 0.9 });
  });
  p.g('translate(330 366) rotate(-24)', () => {
    p.p('M-26 -13H-90V13H-26Z', staal(p, 0, -13, 0, 13, '#8d99a1')).l('M-88 -5H-26M-88 5H-26', '#59656d', 1.8).p('M-70 -13C-66 -8 -66 8 -70 13H-58C-62 8 -62 -8 -58 -13Z', '#4b565e');
    p.p('M-30 -20C-24 -26 -20 -28 -12 -28H70C80 -26 84 -18 84 0C84 18 80 26 70 28H-12C-20 28 -24 26 -30 20Z', staal(p, 0, -28, 0, 28, '#a4b0b8')).p('M12 -29H34V29H12Z', staal(p, 0, -29, 0, 29, '#e0a51c')).e(76, 0, 9, 27, '#59656d').p('M74 -17L82 -9V9L74 17L68 9V-9Z', '#14191c');
  });
});

/* Gritting: a scoop of road salt over an icy path. */
export const ijsplek = teken('strooien-ijs', (p) => {
  p.p('M6 394C60 372 330 366 392 388C420 398 400 420 360 432C280 452 90 448 34 432C0 422 -14 404 6 394Z', p.lin(0, 370, 380, 446, [0, '#e9f7fd'], [0.45, '#a9dcf5'], [1, '#6fb4d8'])).p('M40 398C110 382 270 380 340 394C280 392 120 392 40 398Z', '#ffffff', { o: 0.85 });
  p.l('M120 432L168 412L150 398M168 412L236 418L270 406M236 418L250 438M300 398L330 412L372 408', '#ffffff', 2.6, { o: 0.9 }).l('M56 416C110 424 160 426 196 430', '#5c9fc4', 3, { o: 0.5 });
});
export const zoutKorrels = teken('strooien-zout', (p) => {
  let r = 11;
  const los = () => (r = (r * 1103 + 377) % 9973) / 9973;
  for (let i = 0; i < 74; i++) {
    const t = Math.pow(los(), 0.85);
    const x = 172 - t * 40 + (los() - 0.5) * (36 + t * 190);
    const y = 176 + t * 236;
    const s = 3.4 + los() * 4.6;
    p.p(`M${(x - s).toFixed(1)} ${y.toFixed(1)}L${(x - s * 0.2).toFixed(1)} ${(y - s).toFixed(1)}L${(x + s).toFixed(1)} ${(y - s * 0.3).toFixed(1)}L${(x + s * 0.5).toFixed(1)} ${(y + s * 0.8).toFixed(1)}Z`, i % 3 ? '#e4eaed' : '#ffffff', { stroke: '#8a9aa5', sw: 1.4 });
  }
});
export const zoutSchep = teken('strooien-schep', (p) => {
  p.g('rotate(-16 344 136)', () => {
    p.p('M250 124H400C408 124 408 148 400 148H250Z', p.lin(0, 122, 0, 150, [0, '#e0ac74'], [0.3, '#f0c491'], [1, '#7d4a22'])).p('M222 118H268V154H222Z', staal(p, 0, 118, 0, 154, '#7d8991'));
    p.p('M96 92L214 78C232 78 240 92 240 136C240 178 232 192 214 194L124 200C104 186 88 128 96 92Z', p.lin(0, 78, 0, 200, [0, '#dfe5e8'], [0.3, '#8d99a1'], [0.75, '#59656d'], [1, '#aab5bc']));
    p.p('M104 122C130 104 190 100 216 112C222 140 214 176 206 186L128 192C112 176 102 146 104 122Z', '#c9d2d7').p('M104 122C126 112 150 126 166 118C184 108 204 104 216 112C218 126 214 138 210 150C170 158 134 160 108 144Z', '#ffffff');
    p.l('M120 138L126 134M146 144L150 138M170 136L176 140M192 128L198 124M132 158L138 162M166 166L172 160M196 156L200 162', '#9fb0ba', 4).l('M98 92L214 80C228 80 236 92 237 110', '#ffffff', 5, { o: 0.9 }).l('M124 200C104 186 88 128 96 92', '#eef2f4', 6);
  });
});

/* The melting furnace: steel mantle, brick mouth, the glow inside. */
export const smeltovenLijf = teken('smeltoven', (p) => {
  p.grond(226, 426, 206, 20, 0.45);
  p.p('M322 40H376V200H322Z', staal(p, 322, 0, 376, 0, '#69747b')).p('M314 32H384V52H314Z', staal(p, 314, 0, 384, 0, '#4b565e')).e(349, 33, 34, 8, '#14191c');
  kast(p, 36, 186, 340, 232, 68, 44, '#59656d', 6);
  for (const y of [204, 392]) {
    p.p(`M36 ${y}H376V${y + 18}H36Z`, verf(p, 0, y - 2, 0, y + 20, '#7d8991')).p(`M376 ${y}L444 ${y - 44}V${y - 26}L376 ${y + 18}Z`, '#39434b');
    for (let x = 52; x < 376; x += 34) p.e(x, y + 9, 4.5, 4.5, '#dfe5e8').e(x + 1, y + 10.5, 3.4, 3.4, '#59656d');
  }
  // Arch of fire bricks round the mouth
  p.p('M74 418V316C74 246 130 230 206 230C282 230 338 246 338 316V418Z', p.lin(74, 230, 338, 418, [0, '#c98766'], [1, '#7a3b22']));
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI * (1 + i / 12);
    p.l(`M${(206 + 98 * Math.cos(a)).toFixed(1)} ${(332 + 74 * Math.sin(a)).toFixed(1)}L${(206 + 134 * Math.cos(a)).toFixed(1)} ${(332 + 104 * Math.sin(a)).toFixed(1)}`, '#5a2412', 4);
  }
  p.l('M74 362H108M74 392H108M304 362H338M304 392H338', '#5a2412', 4);
  p.v('M106 418V330C106 276 148 258 206 258C264 258 306 276 306 330V418Z', p.rad(206, 404, 130, 150, [0, '#fffbe0'], [0.28, '#ffe27a'], [0.58, '#ff9a22'], [0.85, '#d3420e'], [1, '#7a1d06']), () => {
    // The crucible with the metal in it
    p.p('M146 340H266L252 410C246 424 166 424 160 410Z', p.lin(146, 0, 266, 0, [0, '#8a2a08'], [0.4, '#e0641a'], [1, '#6b1c06'])).e(206, 340, 60, 14, '#8a2a08').e(206, 341, 52, 10.5, p.lin(154, 0, 258, 0, [0, '#ffd45a'], [0.5, '#fffbe0'], [1, '#ffc23a']));
  });
  p.gloed(206, 426, 150, 22, '#ff9a22', 0.6);
});

/* The lever clamp for wires: a clear housing with two orange levers. */
const lasklemHuis = teken('lasklem', (p) => {
  p.grond(286, 300, 220, 34, 0.5);
  // Clear housing: back edges, the copper bar inside, then the faces
  p.p('M106 172L186 100H458L378 172Z', p.lin(106, 172, 458, 100, [0, '#eef6fa'], [1, '#c2d3dc'])).p('M378 172L458 100V228L378 300Z', p.lin(378, 0, 458, 0, [0, '#9fb3bf'], [1, '#c9d8e0'])).p(blok(106, 172, 272, 128, 6), p.lin(106, 172, 330, 300, [0, '#f7fbfd'], [0.5, '#d3e0e7'], [1, '#a9bcc7']));
  p.p('M126 226H360V242H126Z', p.lin(0, 226, 0, 242, [0, '#f0b27a'], [1, '#a5562c']), { o: 0.75 });
  p.l('M242 176V296', '#8fa4b0', 4, { o: 0.7 }).l('M112 178H372', '#ffffff', 4, { o: 0.9 });
  for (const [x, c, d] of [[176, '#2f74ae', 'M170 262C150 300 110 350 52 424'], [308, '#7a4a26', 'M302 262C284 306 250 356 184 432']] as const) {
    // The stripped end of the wire in its port, seen through the housing
    p.l(`M${x} 256L${x + 26} 224`, '#a5562c', 15, { cap: 'butt' }).l(`M${x - 2} 254L${x + 24} 222`, '#ffd0a6', 5, { cap: 'butt' });
    p.e(x, 258, 26, 25, '#59656d').e(x, 258, 21, 20, '#14191c');
    p.l(d, tint(c, -0.55), 33).l(d, c, 27).l(d, tint(c, 0.55), 7, { t: 'translate(-7 -4)', o: 0.85 });
  }
});
/** A lever, folded down over the top at x. */
const lasklemHendel = (x: number) => teken(`lasklem-${x}`, (p) => {
  p.op(plane([x - 54, 166], [x + 44, 166], [x + 116, 100], [x + 18, 100]), () => p.p('M0.02 0.02H0.98V0.98H0.02Z', '#8a3507', { o: 0.6 }));
  p.p(`M${x - 54} 160H${x + 44}V178H${x - 54}Z`, verf(p, 0, 156, 0, 182, '#e8711b')).p(`M${x + 44} 160L${x + 112} 96V112L${x + 44} 178Z`, '#9a4208').p(`M${x - 54} 160L${x + 16} 96H${x + 112}L${x + 44} 160Z`, p.lin(x - 54, 160, x + 112, 96, [0, '#f7a05a'], [0.5, '#f0822c'], [1, '#d5651d']));
  for (let k = 0; k < 4; k++) p.l(`M${x - 34 + k * 9} ${152 - k * 8.4}H${x + 42 + k * 9}`, '#b34a0c', 3.4, { o: 0.75 }).l(`M${x - 34 + k * 9} ${149 - k * 8.4}H${x + 42 + k * 9}`, '#ffd0a6', 2, { o: 0.8 });
});
const hendels = [176, 308].map((x) => [x, lasklemHendel(x)] as const);
export const lasklem = () => (
  <g>
    {lasklemHuis()}
    {hendels.map(([x, hendel]) => <Move key={x} kind="turn" turn={60} at={[(x + 64) / 4, 25]}>{hendel()}</Move>)}
  </g>
);

/* The attic: rafters, boards, roof window, floor. */
export const zolder = teken('zolder', (p) => {
  const L = plane([240, 20], [240, 128], [132, 330], [10, 424]);
  const R = plane([240, 128], [240, 20], [470, 424], [348, 330]);
  p.p('M240 20L10 424L132 330L240 128Z', p.lin(60, 200, 200, 240, [0, '#d9a56c'], [1, '#b87b43'])).p('M240 20L470 424L348 330L240 128Z', p.lin(280, 230, 420, 210, [0, '#a86f3b'], [1, '#c98f57']));
  p.p('M240 128L348 330H132Z', p.lin(150, 150, 320, 330, [0, '#e9c498'], [1, '#c99a63'])).p('M10 424L132 330H348L470 424Z', p.lin(0, 330, 0, 424, [0, '#a8703c'], [1, '#d9a56c']));
  for (const x of [168, 204, 240, 276, 312]) p.l(`M${x} ${x < 240 ? 128 + (240 - x) * 1.87 : 128 + (x - 240) * 1.87}V330`, '#a8703c', 2.4, { o: 0.6 });
  for (let i = 1; i < 8; i++) p.l(`M${10 + i * 57.5} 424L${132 + i * 27} 330`, '#7d4a22', 2.8, { o: 0.6 });
  // Boards and rafters on the slopes
  for (const m of [L, R]) p.op(m, () => { for (let i = 1; i < 9; i++) p.l(`M0 ${i / 9}H1`, '#7d4a22', 2, { o: 0.45 }); });
  p.op(L, () => { for (const u of [0, 0.42, 0.74]) p.p(`M${u} 0H${u + 0.1}V1H${u}Z`, '#8a5427').p(`M${u} 0H${u + 0.06}V1H${u}Z`, '#e0ac74'); });
  p.op(R, () => {
    p.p('M0.2 0.36H0.84V0.62H0.2Z', '#f7f3ea').p('M0.24 0.385H0.8V0.595H0.24Z', p.lin(0.2, 0.36, 0.84, 0.62, [0, '#cfeefb'], [1, '#6fb9e0'])).p('M0.4 0.385H0.52L0.44 0.595H0.32Z', '#ffffff', { o: 0.6 });
    for (const u of [0.02, 0.9]) p.p(`M${u} 0H${u + 0.1}V1H${u}Z`, '#6f3f1a').p(`M${u + 0.03} 0H${u + 0.1}V1H${u + 0.03}Z`, '#b87b43');
  });
  // Light from the window on the floor, the collar beam
  p.p('M330 214L372 258L250 414L150 396Z', '#fff6d8', { o: 0.28 });
  p.p('M160 176H320L328 194H152Z', p.lin(0, 174, 0, 196, [0, '#f0c491'], [1, '#8a5427']));
  // A small window in the back wall
  p.p(blok(212, 214, 56, 60, 2), '#f7f3ea').p(blok(218, 220, 44, 48), p.lin(218, 220, 262, 268, [0, '#dff4fd'], [1, '#7fc2e6'])).l('M240 220V268M218 244H262', '#f7f3ea', 5);
  p.p('M10 424H470V440H10Z', verf(p, 0, 420, 0, 442, '#a8703c'));
});

/* Weeding: the bed and the weed with its root. */
export const bed = teken('wieden-bed', (p) => {
  p.p('M20 392C44 374 96 372 140 366C200 354 300 356 350 368C396 372 436 378 456 392L462 424H16Z', p.lin(0, 356, 0, 424, [0, '#7a5233'], [0.4, '#5b3a22'], [1, '#3a2414'])).e(210, 372, 40, 12, '#24150a');
  let r = 5;
  const los = () => (r = (r * 1103 + 377) % 9973) / 9973;
  for (let i = 0; i < 46; i++) { const [x, y, s] = [30 + los() * 420, 378 + los() * 40, 3 + los() * 6]; p.e(x, y, s, s * 0.7, i % 2 ? '#8f6340' : '#3a2414', { o: 0.85 }); }
  for (const [x, y, s] of [[166, 368, 11], [182, 362, 8], [250, 366, 12], [268, 372, 8], [234, 360, 7]]) p.e(x, y + 2, s, s * 0.75, '#24150a').e(x - 1, y, s, s * 0.72, '#7a5233');
});
export const onkruid = teken('wieden-onkruid', (p) => {
  // The tap root with its hairs and some soil
  p.p('M196 250H222C222 292 218 326 208 366C202 330 196 292 196 250Z', p.lin(196, 0, 222, 0, [0, '#f0dcb4'], [1, '#a8824e'])).l('M200 286C184 296 176 310 168 316M218 292C234 304 240 316 250 320M202 318C192 330 190 340 182 348M214 322C224 334 226 344 236 350', '#c9a670', 4).e(190, 308, 7, 5, '#5b3a22').e(232, 306, 8, 6, '#5b3a22').e(204, 344, 7, 5, '#5b3a22');
  // Jagged leaves of a dandelion, the back ones first
  const blad = 'M0 0C-6 -14 -8 -24 -10 -32L-26 -30L-14 -46C-16 -54 -18 -58 -18 -64L-36 -66L-20 -82C-20 -88 -20 -92 -20 -98L-36 -106L-18 -116C-16 -136 -6 -150 4 -160C14 -148 22 -134 22 -116L38 -104L22 -96C22 -90 22 -86 20 -80L36 -64L18 -62C18 -56 16 -52 14 -46L26 -28L10 -30C8 -22 6 -12 4 0Z';
  for (const [a, s, c] of [[-84, 0.6, '#2f6b34'], [84, 0.66, '#2f6b34'], [-52, 0.84, '#3f8a42'], [54, 0.98, '#357a3a'], [-22, 1, '#57a554'], [26, 1, '#4a9649']] as const) p.g(`translate(209 196) rotate(${a}) scale(${s})`, () => p.p(blad, p.lin(-34, 0, 34, 0, [0, tint(c, 0.25)], [0.48, c], [0.52, tint(c, -0.2)], [1, tint(c, -0.35)])).l('M1 0C0 -50 0 -100 3 -146', '#cfe8b0', 3.4, { o: 0.8 }));
  p.p('M200 190H218V256H200Z', p.lin(200, 0, 218, 0, [0, '#b9d98e'], [1, '#6a9a4a']));
  p.l('M209 190C206 140 212 100 216 62', '#6a9a4a', 7).l('M207 190C204 140 210 100 214 62', '#b9d98e', 2.4);
  for (let i = 0; i < 18; i++) p.l('M0 -6L0 -28', i % 2 ? '#ffd23a' : '#f0ac12', 6, { t: `translate(216 54) rotate(${i * 20}) scale(1 ${i % 2 ? 1 : 0.86})` });
  p.e(216, 54, 11, 10, '#e09a0c').e(214, 52, 6, 5, '#ffe27a');
});

/* A wet cloth and the sink it is rinsed in. */
export const gootsteen = teken('spoelen-bak', (p) => {
  p.p('M52 362H420C420 400 392 428 344 428H128C80 428 52 400 52 362Z', p.lin(52, 0, 420, 0, [0, '#c3ccd1'], [0.18, '#ffffff'], [0.5, '#e4e9ec'], [1, '#98a4ac'])).p('M34 342C34 332 42 328 50 328H422C430 328 438 332 438 342V354C438 364 430 368 422 368H50C42 368 34 364 34 354Z', p.lin(0, 328, 0, 368, [0, '#ffffff'], [0.5, '#e4e9ec'], [1, '#a9b4bb'])).l('M50 334H420', '#ffffff', 4);
});
export const natDoek = teken('spoelen-doek', (p) => {
  p.p('M314 206C282 200 236 210 196 230C176 262 180 300 186 330C200 340 208 316 220 326C230 342 240 346 252 328C262 314 272 340 284 334C296 328 292 312 306 318C322 290 326 250 314 206Z', p.lin(186, 210, 320, 330, [0, '#8cc8ee'], [0.4, '#4a9bd4'], [1, '#1f5f92']));
  p.p('M314 206C296 222 270 236 262 262C256 284 262 308 252 328C240 306 236 270 246 244C260 224 288 212 314 206Z', '#1f5f92', { o: 0.5 }).p('M314 208C310 240 304 270 306 318C292 312 296 270 300 244Z', '#174a73', { o: 0.5 });
  p.l('M206 236C200 262 204 294 206 320M226 226C216 256 224 292 226 322M300 222C284 244 280 280 282 326', '#d3ecfa', 3.6, { o: 0.6 });
});

/* A small pendant lamp. */
export const hanglamp = teken('hanglamp', (p) => {
  p.l('M240 0V44', '#39434b', 5).gloed(240, 118, 130, 70, '#ffe08a', 0.55);
  p.e(240, 104, 28, 20, '#fff6d0').p('M228 40H252L258 58H222Z', staal(p, 222, 0, 258, 0, '#c9a23a')).p('M222 56H258C296 64 308 84 312 106H168C172 84 184 64 222 56Z', p.lin(168, 0, 312, 0, [0, '#7a2a12'], [0.25, '#e07a52'], [0.5, '#c4532c'], [1, '#6b2410'])).e(240, 106, 72, 9, '#6b2410').e(240, 107, 64, 7, '#ffefb8');
});

/** A stretch of street in the distance, fading at both ends: something behind people stands on it. */
export const straat = teken('straat', (p) => {
  const uit = (c: string) => p.lin(20, 0, 460, 0, [0, c, 0], [0.16, c], [0.84, c], [1, c, 0]);
  p.p('M20 128H460V142H20Z', uit('#cfd4d2')).p('M20 140H460V214H20Z', uit('#8a9297')).p('M20 138H460V145H20Z', uit('#f1efe8')).l('M70 204H420', '#ffffff', 5, { dash: '34 26', o: 0.8, cap: 'butt' });
});
