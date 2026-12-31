import { blok, r1, teken, tint } from './teken';

/** A wooden tray seen a little from above, with a bowl of steaming soup, a spoon and a glass of tea: what you bring to somebody ill in bed. */
export const soepdienblad = teken('soepdienblad', (p) => {
  // The steam
  for (const [x, y] of [[122, 128], [156, 118], [350, 136]]) p.l(`M${x} ${y}C${x - 14} ${y - 18} ${x + 12} ${y - 30} ${x} ${y - 50}`, '#9fb0ba', 9, { o: 0.5 }).l(`M${x} ${y}C${x - 14} ${y - 18} ${x + 12} ${y - 30} ${x} ${y - 50}`, '#ffffff', 4, { o: 0.8 });
  // The tray: the inside, the raised rim, the front
  p.p('M58 196H422L470 268H10Z', p.lin(58, 196, 440, 268, [0, '#d9a262'], [1, '#a8703a'])).p('M74 206H406L438 256H42Z', p.lin(74, 206, 420, 256, [0, '#c08a4c'], [0.5, '#d7a366'], [1, '#b07a40']));
  p.l('M66 224H416M54 242H428', '#8a5628', 2, { o: 0.4 });
  p.p('M10 266H470L460 304Q458 310 450 310H30Q22 310 20 304Z', p.lin(0, 266, 0, 310, [0, '#e6b87c'], [0.2, '#c48c4c'], [1, '#7a4a1f'])).l('M14 268H466', '#f8dcae', 4);
  // The bowl
  p.gloed(178, 246, 104, 16, '#3a1f08', 0.55);
  p.p('M84 150H258C258 206 232 240 204 246H138C110 240 84 206 84 150Z', p.lin(84, 0, 258, 0, [0, '#9cc4dd'], [0.26, '#ffffff'], [0.6, '#dfe9ee'], [1, '#7f98a6'])).p('M88 178C120 190 222 190 254 178L250 194C220 204 122 204 92 194Z', '#2f7fc0', { o: 0.9 });
  p.e(171, 150, 88, 24, '#ffffff', { stroke: '#a9bac3', sw: 2 }).e(171, 152, 78, 18.500, p.lin(94, 134, 248, 170, [0, '#f6a63c'], [0.6, '#e07a1c'], [1, '#b4540c']));
  for (const [x, y, c] of [[132, 148, '#5ea33a'], [164, 158, '#f7d774'], [196, 147, '#5ea33a'], [212, 158, '#d2461c'], [150, 144, '#d2461c'], [182, 162, '#5ea33a']] as const) p.e(x, y, 8, 3.6, c);
  p.l('M110 148C122 140 142 137 156 137', '#ffe2ac', 4, { o: 0.9 });
  // The spoon, on a napkin
  p.p('M268 214H306L316 252H266Z', '#fbf6ea').l('M290 210L296 250', '#6e7c85', 7).l('M289 210L295 250', '#eef2f4', 3).e(289, 206, 8, 11, p.lin(281, 196, 297, 216, [0, '#ffffff'], [1, '#75838b']));
  // The glass of tea
  p.gloed(362, 246, 46, 9, '#3a1f08', 0.5);
  p.p('M326 152H400L392 240Q391 247 384 247H342Q335 247 334 240Z', '#e8f3f8', { o: 0.9 }).p('M329 172H397L391 238Q390 243 384 243H342Q336 243 335 238Z', p.lin(330, 0, 396, 0, [0, '#8a3f0c'], [0.3, '#d9822e'], [0.65, '#b85c17'], [1, '#6e2f08'])).e(363, 172, 34, 7, '#e59a48');
  p.p('M326 152H400L399 164H327Z', '#cfe2eb', { o: 0.5 }).l('M340 160L345 234', '#ffffff', 5, { o: 0.65 }).e(363, 152, 37, 7.500, 'none', { stroke: '#b4c8d2', sw: 2.6 });
  p.l('M398 170C426 168 424 216 394 214', '#a9bfca', 9).l('M398 169C422 168 420 212 394 211', '#f4fafc', 4).l('M372 152C380 160 384 176 384 186', '#ffffff', 1.8).p(blok(374, 186, 19, 22, 2), '#f6c83c');
});

/** A thin sheet of paper with a drawn circle, seen from the corner. */
export const tekenvel = teken('tekenvel', (p) => {
  p.gloed(250, 392, 210, 40, '#000000', 0.22);
  p.p('M40 414L120 292H452L424 414Z', '#aebac0', { t: 'translate(3 6)' }).p('M40 414L120 292H452L424 414Z', p.lin(60, 300, 420, 420, [0, '#ffffff'], [1, '#e6ecee']));
  for (let i = 1; i < 7; i++) p.l(`M${r1(120 - i * 11.4)} ${r1(292 + i * 17.4)}H${r1(452 - i * 4)}`, '#a9cfe2', 1.4, { o: 0.7 });
  for (let i = 1; i < 14; i++) p.l(`M${r1(120 + i * 23.7)} 292L${r1(40 + i * 27.4)} 414`, '#a9cfe2', 1.4, { o: 0.7 });
  p.l('M196 352H224M210 342V362', '#5d6a72', 2);
});
/** A pair of compasses: the grip, the wheel of the joint, the leg with the needle on (208, 352) and the leg with the lead on (307, 336). */
export const passerding = teken('passerding', (p) => {
  p.gloed(258, 350, 60, 9, '#000000', 0.26, 'rotate(-9 258 350)');
  const been = (d: string, x0: number, y0: number, x1: number, y1: number) => p.p(d, p.lin(x0, y0, x1, y1, [0, '#5a666e'], [0.2, '#f6f8f9'], [0.45, '#b9c4ca'], [0.8, '#7d8a92'], [1, '#424d54']));
  // The leg with the lead, at the back
  been('M250 92L274 88L296 236L282 240Z', 262, 170, 286, 166);
  been('M280 214L298 210L306 262L290 266Z', 284, 240, 304, 236); p.e(294, 240, 9, 9, p.rad(291, 236, 12, 12, [0, '#ffffff'], [1, '#59656c'])).l('M288 243L300 237', '#39434a', 2.4);
  been('M291 262L305 260L309 318L302 319Z', 294, 290, 308, 288); p.p('M302 318L309 317L307.500 336Z', '#22292e');
  // The leg with the needle
  been('M232 90L258 92L230 250L215 248Z', 222, 168, 248, 172);
  been('M213 244L232 247L222 314L210 312Z', 212, 280, 228, 283); p.e(222, 262, 8, 8, p.rad(219, 258, 11, 11, [0, '#ffffff'], [1, '#59656c'])).l('M217 265L227 259', '#39434a', 2.4);
  p.l('M214 312L208.500 351', '#39434a', 4).l('M213 314L209 344', '#dfe6e9', 1.4);
  // The bow with its screw, that keeps the legs apart
  p.l('M228 196C246 186 268 184 284 190', '#4a555c', 7).l('M228 195C246 185 268 183 284 189', '#e3e9ec', 2.4).p(blok(246, 176, 18, 20, 4), p.buis('#8d99a1', 0, 176, 0, 196)); for (let i = 0; i < 4; i++) p.l(`M${249 + i * 4} 177V195`, '#39434a', 1.2, { o: 0.7 });
  // The joint and the ribbed grip
  p.p('M226 74C226 50 282 50 282 74V96C282 118 226 118 226 96Z', p.buis('#8d99a1', 226, 0, 282, 0)).e(254, 84, 17, 17, p.rad(248, 78, 22, 22, [0, '#ffffff'], [0.5, '#aab6bd'], [1, '#4a555c'])).l('M243 90L265 78', '#39434a', 4);
  p.p(blok(243, 14, 22, 46, 5), p.buis('#4a565e', 243, 0, 265, 0)); for (let i = 0; i < 9; i++) p.l(`M244 ${20 + i * 4.4}H264`, '#11171a', 1.6, { o: 0.65 });
});

/** A smoke alarm on the ceiling, seen from below: the vents all round, the test button and the red light. */
export const rookmelder = teken('rookmelder', (p) => {
  // The ceiling over us, the wall further on
  p.v(blok(14, 16, 452, 450, 20), p.lin(0, 16, 0, 260, [0, '#f4f1e8'], [1, '#d9d4c6']), () => {
    p.p('M0 252H480V470H0Z', p.lin(0, 252, 0, 466, [0, '#c3d3da'], [1, '#dbe6ea'])).p('M0 244H480V258H0Z', p.lin(0, 244, 0, 258, [0, '#ffffff'], [1, '#aeb8bc']));
    p.l('M-20 100H500M150 16L96 246M330 16L386 246', '#c2bcab', 2.4, { o: 0.8 });
  });
  p.gloed(246, 152, 184, 86, '#4a4638', 0.5);
  // The base on the ceiling, the round side with its vents, the face
  p.e(240, 128, 154, 66, p.lin(86, 0, 394, 0, [0, '#ffffff'], [0.6, '#e3e8ea'], [1, '#98a5ac']));
  p.p('M92 136C96 74 384 74 388 136L374 172C370 226 110 226 106 172Z', p.lin(92, 0, 388, 0, [0, '#f7f9fa'], [0.35, '#ffffff'], [0.7, '#d5dde1'], [1, '#8c9aa2']));
  p.e(240, 170, 134, 55, p.lin(120, 120, 340, 224, [0, '#e4eaed'], [0.4, '#ffffff'], [1, '#c3cdd2']));
  for (let i = 0; i < 26; i++) { const a = (i / 26) * 2 * Math.PI; const [c, s] = [Math.cos(a), Math.sin(a)]; p.l(`M${r1(240 + 126 * c)} ${r1(170 + 51 * s)}L${r1(240 + 100 * c)} ${r1(172 + 40 * s)}`, '#4c585f', 7.500, { o: 0.85 }); }
  p.e(240, 174, 90, 35, p.lin(170, 140, 310, 210, [0, '#ffffff'], [1, '#d3dbdf']), { stroke: '#b3bec4', sw: 2 });
  p.e(240, 176, 34, 14, '#a9b5bb').e(240, 174, 34, 13.500, p.lin(206, 160, 274, 188, [0, '#ffffff'], [1, '#cdd6da']));
  p.gloed(304, 172, 30, 18, '#ff2a1a', 0.7).e(304, 172, 7, 4.500, '#e8281a').e(302, 170.500, 2.6, 1.6, '#ffd6d0');
});

/** A pillow half in its case: the case with a woven stripe, its mouth open round the plump pillow. */
export const kussensloop = teken('kussensloop', (p) => {
  p.gloed(250, 372, 220, 34, '#000000', 0.26);
  // The pillow
  const kussen = 'M262 142C312 120 392 104 444 108C462 112 464 130 458 148C448 196 450 262 464 316C468 338 456 348 436 346C380 344 318 330 268 316Z';
  p.v(kussen, p.lin(300, 100, 380, 350, [0, '#ffffff'], [0.5, '#f0f3f4'], [1, '#b3bfc5']), () => {
    p.gloed(278, 230, 60, 120, '#4c5a63', 0.6).gloed(396, 190, 56, 60, '#ffffff', 0.9);
    p.l('M456 122C424 136 398 144 372 162M456 334C428 312 404 300 380 292', '#a4b1b8', 5, { o: 0.6 }).l('M440 206C420 214 402 216 384 214', '#b6c1c7', 4, { o: 0.7 });
  }).l('M446 112C436 176 438 262 454 340', '#c3cdd2', 3, { o: 0.9 });
  // The dark inside of the case at its mouth
  p.p('M276 122C300 112 314 122 318 150C328 206 328 268 320 312C316 338 302 346 282 340Z', p.lin(270, 0, 324, 0, [0, '#8fa9ba'], [1, '#4f6b7e']));
  p.p('M288 138C304 134 312 146 316 166C324 214 322 262 316 300C312 320 302 330 288 326Z', p.lin(288, 0, 322, 0, [0, '#dfe6e9'], [1, '#ffffff']));
  // The case
  const sloop = 'M34 132C28 112 42 104 62 110C124 122 216 128 284 116C300 116 304 134 302 150C296 206 298 262 304 312C306 336 298 348 280 346C212 336 126 344 60 358C40 362 28 352 34 332C48 272 48 192 34 132Z';
  p.v(sloop, p.lin(120, 100, 200, 360, [0, '#d8ecf8'], [0.45, '#a9d0ea'], [1, '#6b9fc4']), () => {
    for (let i = 0; i < 9; i++) p.l(`M${52 + i * 27} 100C${60 + i * 26} 180 ${60 + i * 26} 280 ${50 + i * 27} 366`, i % 2 ? '#ffffff' : '#4d88b4', i % 2 ? 7 : 3.4, { o: 0.6 });
    p.gloed(148, 176, 90, 44, '#ffffff', 0.6).gloed(160, 338, 130, 34, '#2c5c80', 0.4);
    p.l('M40 118C70 140 92 150 118 158M42 346C70 322 96 308 124 300M104 220C130 228 156 226 176 218M210 160C224 176 230 192 230 210M196 318C214 304 226 288 232 272', '#3f7aa5', 5, { o: 0.5 }).l('M42 112C72 134 96 144 122 152M106 214C132 222 156 220 176 212', '#ffffff', 4, { o: 0.6 });
    p.p('M262 104H320V360H262C270 280 270 190 262 104Z', '#ffffff', { o: 0.75 }).l('M264 106C272 190 272 280 264 356', '#4d88b4', 2.6, { dash: '7 6' });
  });
  p.l('M288 118C300 118 302 134 300 150C294 206 296 262 302 312C304 334 298 345 284 344', '#5f93b8', 3, { o: 0.8 });
});

/** A bundle of three cables held by a black cable tie, without its tail: the copper strands stick out at the right end. */
export const kabelbundel = teken('kabelbundel', (p) => {
  p.gloed(244, 344, 210, 26, '#000000', 0.3);
  const K: [string, string, number][] = [['#3f9a45', 'M22 196C90 176 150 214 214 222C290 230 350 190 420 176', 24], ['#2f7fc4', 'M16 300C90 306 150 268 214 262C290 256 360 268 430 256', 24], ['#d43a2c', 'M24 252C92 242 150 240 214 242C290 244 350 238 424 216', 24]];
  for (const [c, d] of K) {
    const [x, y] = d.split(/[ C]/).slice(-2).map(Number);
    const a = c === '#2f7fc4' ? -6 : c === '#d43a2c' ? -16 : -12;
    p.g(`translate(${x} ${y}) rotate(${a})`, () => { for (let i = -3; i < 4; i++) p.l(`M-4 ${i * 2.6}L${34 + (i % 2) * 5} ${i * 4}`, i % 2 ? '#f0b07c' : '#a85a28', 3.4); });
    p.l(d, tint(c, -0.55), 28, { cap: 'butt' }).l(d, c, 23, { cap: 'butt' }).g('translate(0 4)', () => p.l(d, tint(c, -0.3), 9, { cap: 'butt', o: 0.6 })).g('translate(0 -6)', () => p.l(d, tint(c, 0.6), 5, { cap: 'butt', o: 0.9 }));
  }
  // The band round the bundle, pulled in, and the head with its slot
  p.l('M226 188C250 206 250 276 224 296', '#000000', 22, { o: 0.25 }).l('M214 184C236 206 236 272 212 294', '#0c1114', 24, { cap: 'butt' }).l('M212 186C232 208 232 270 210 292', '#3c4850', 15, { cap: 'butt' }); for (let i = 0; i < 8; i++) p.l(`M${r1(214 + 8 * Math.sin((i + 1) * 0.36))} ${200 + i * 11.5}h13`, '#0c1114', 2.4);
  p.p('M186 150L242 144L250 186L196 194Z', p.lin(186, 146, 250, 194, [0, '#5c6a73'], [0.4, '#2b353b'], [1, '#0a0d0f'])).p('M186 150L200 138L254 132L242 144Z', '#77868f').p('M242 144L254 132L262 174L250 186Z', '#0c1114').p('M206 160L232 157L235 174L209 177Z', '#05080a').l('M210 165L231 162', '#5c6a73', 2.4);
});
/** The tail of the tie, out of its head to the top right. */
export const tiestaart = teken('tiestaart', (p) => {
  p.l('M250 158C296 138 344 104 392 56', '#0c1114', 23, { cap: 'butt' }).l('M249 155C295 135 343 101 390 54', '#414e56', 15, { cap: 'butt' });
  for (let i = 0; i < 15; i++) { const t = (i + 0.5) / 16; const u = 1 - t; const x = u ** 3 * 250 + 3 * u * u * t * 296 + 3 * u * t * t * 344 + t ** 3 * 392; const y = u ** 3 * 158 + 3 * u * u * t * 138 + 3 * u * t * t * 104 + t ** 3 * 56; p.l(`M${r1(x - 4 - t * 2)} ${r1(y - 7)}L${r1(x + 4 + t * 2)} ${r1(y + 5)}`, '#0c1114', 2.6); }
  p.p('M382 48L398 66L424 28L412 20Z', '#2b353b').l('M386 50L412 24', '#77868f', 3);
});
