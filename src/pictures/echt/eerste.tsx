import { Move } from '../kit';
import { prisma, stang, vel } from './bouw';
import { kijk } from './ruimte';
import { at, teken, tint, type Pt } from './teken';

/** Things of the first topics (../wordsFirst.ts), apart, so that a new learner waits for little: a snail, stairs, a full glass. */

const STAAL = '#8d99a1';

export const alarmbel = teken('alarmbel', (p) => {
  // A fire bell on the wall: the round gong, the clapper under it, the cable up
  p.l('M240 0V60', '#1f272c', 14).l('M237 0V60', '#69757d', 4);
  p.p('M184 40H296C304 40 308 46 308 54V110H172V54C172 46 176 40 184 40Z', p.lin(172, 40, 308, 110, [0, '#6b767e'], [0.5, '#39434b'], [1, '#161c20']));
  p.e(246, 246, 158, 158, '#5f110b').e(240, 238, 158, 158, p.lin(120, 100, 360, 380, [0, '#ff9585'], [0.25, '#dd4a3e'], [0.7, '#a8271d'], [1, '#64110b']));
  for (const [s, a, b] of [[140, '#7d1a13', '#f0705f'], [134, '#ee6b5b', '#8f2018'], [92, '#8c1f17', '#f58373'], [86, '#ea5b4c', '#a32a20']] as const) p.e(240, 238, s, s, p.lin(240 - s, 238 - s, 240 + s, 238 + s, [0, a], [1, b]));
  p.gloed(186, 172, 60, 40, '#fff2ea', 0.85, 'rotate(-42 186 172)').gloed(300, 320, 80, 50, '#4a0a05', 0.4, 'rotate(-42 300 320)');
  p.e(240, 238, 26, 26, p.lin(214, 212, 266, 264, [0, '#f3f6f7'], [0.45, '#8a969e'], [1, '#48535b'])).p('M228 226L252 250M252 226L228 250', 'none').l('M229 238H251', '#39434b', 6);
  // The clapper with its motion
  p.l('M330 372L352 404', '#39434b', 14).e(358, 414, 22, 22, p.lin(338, 394, 378, 434, [0, '#f3f6f7'], [0.45, '#8a969e'], [1, '#48535b']));
  p.l('M54 170C38 214 38 262 54 306M16 146C-6 206 -6 272 16 330', '#d6453a', 14, { t: 'translate(10 0)' }).l('M54 170C38 214 38 262 54 306M16 146C-6 206 -6 272 16 330', '#d6453a', 14, { t: 'translate(470 0) scale(-1 1)' });
});

/* ---- The snail ---- */

const slak = teken('slak', (p) => {
  p.grond(236, 412, 210, 16, 0.42);
  const lijf = 'M22 408C40 380 84 366 130 360H330C366 356 372 316 384 282C392 258 420 252 440 266C458 280 454 308 444 336C430 378 410 404 372 408Z';
  p.v(lijf, p.lin(0, 262, 0, 408, [0, '#d9bf8e'], [0.5, '#b4925c'], [1, '#735532']), () => {
    for (let i = 0; i < 60; i++) p.e(40 + ((i * 71) % 400), 290 + ((i * 37) % 112), 5, 3.4, '#8a6a3e', { o: 0.4 });
    p.p('M22 398H400L380 412H10Z', '#e8d3a6', { o: 0.8 });
  });
  for (const [x, y, tx, ty] of [[404, 268, 390, 176], [430, 268, 446, 184]] as const) p.l(`M${x} ${y}Q${(x + tx) / 2 - 4} ${(y + ty) / 2} ${tx} ${ty}`, '#a3824e', 13).l(`M${x - 2} ${y}Q${(x + tx) / 2 - 6} ${(y + ty) / 2} ${tx - 2} ${ty}`, '#dcc394', 4).e(tx, ty, 11, 11, '#8a6a3e').e(tx + 1, ty - 1, 7, 7, '#1b1410').e(tx - 1, ty - 4, 2.4, 2.4, '#ffffff');
  p.l('M448 306Q464 312 470 324M438 318Q450 328 454 340', '#a3824e', 7).l('M424 326Q434 328 440 322', '#5e4426', 3.4);
  // The shell: the spiral from the outer turn in
  p.e(226, 250, 134, 130, p.rad(176, 190, 190, 184, [0, '#e9b678'], [0.45, '#b06f34'], [1, '#54300f']));
  p.p('M98 288C70 340 110 384 176 380C140 366 112 334 98 288Z', '#8a5524').p('M300 356C330 340 356 306 360 262C372 312 356 366 322 380Q300 376 300 356Z', '#6b3f16');
  for (const [w, c, o] of [[17, '#4a2a0c', 0.75], [7, '#f3cf9c', 0.6]] as const) p.l('M120 332C90 280 100 190 166 160C240 126 322 172 322 246C322 306 268 340 218 322C176 306 164 254 196 228C224 206 264 226 262 256C260 276 238 282 228 268', c, w, { o, t: w < 10 ? 'translate(-6 -7)' : undefined });
  for (let i = 0; i < 9; i++) {
    const a = 3.4 + i * 0.32;
    p.l(`M${at([226 + Math.cos(a) * 104, 250 + Math.sin(a) * 100])}L${at([226 + Math.cos(a) * 130, 250 + Math.sin(a) * 126])}`, '#5e3510', 4, { o: 0.45 });
  }
  p.gloed(170, 178, 46, 26, '#ffffff', 0.6, 'rotate(-38 170 178)');
});
export const langzaam = () => <Move kind="slow" dx={-20}>{slak()}</Move>;

/* ---- Stairs ---- */

export const trap = teken('trap', (p) => {
  const [n, d, h, b] = [6, 58, 46, 170];
  const r = kijk(n * d, b, n * h + 120, { hoek: 38, neer: 14, ver: 1700 }, [16, 464, 430]);
  const [mx, my] = r((n * d) / 2, b / 2, 0);
  p.grond(mx, my + 10, 220, 46, 0.4);
  const om: Pt[] = [[0, 0], [0, n * h]];
  for (let i = 0; i < n; i++) om.push([(i + 1) * d, (n - i) * h], [(i + 1) * d, (n - i - 1) * h]);
  // The rail at the back, the steps, the yellow edges, the rail at our side
  const leuning = (y: number, c: string) => {
    for (const i of [0, 2.5, 5]) stang(p, r, [[i * d + 30, y, Math.ceil(n - i) * h], [i * d + 30, y, (n - i) * h + 96]], 8, c);
    stang(p, r, [[18, y, (n - 0) * h + 106], [n * d - 14, y, h + 98]], 13, c);
  };
  leuning(b - 10, tint(STAAL, -0.25));
  prisma(p, r, om, 0, b, '#b9c2c7');
  for (let i = 0; i < n; i++) {
    const [x, z] = [(i + 1) * d, (n - i) * h];
    vel(p, r, [[x - 15, 0, z + 1], [x, 0, z + 1], [x, b, z + 1], [x - 15, b, z + 1]], '#f4c531');
    vel(p, r, [[x + 1, 0, z], [x + 1, b, z], [x + 1, b, z - 8], [x + 1, 0, z - 8]], '#c18f12');
  }
  leuning(10, STAAL);
});

/* ---- A glass that runs over ---- */

const glasOm = 'M126 148L156 402Q158 420 176 420H304Q322 420 324 402L354 148Z';
export const Vol = teken('volglas', (p) => {
  // The puddle, the water in the glass, the glass itself, the water over its rim
  p.p('M40 424C60 396 150 392 240 392S430 396 448 424C440 446 330 448 240 448S50 446 40 424Z', p.lin(0, 392, 0, 448, [0, '#bfe4f5'], [1, '#5fa9cf']), { o: 0.9 }).l('M84 420C130 410 180 408 220 410', '#ffffff', 5, { o: 0.7 });
  p.v(glasOm, p.lin(126, 0, 354, 0, [0, '#8cc8e6'], [0.25, '#c9e9f7'], [0.6, '#7cbfe0'], [1, '#4590b8']), () => {
    p.p('M126 392H354V424H126Z', '#e9f6fc', { o: 0.7 }).p('M150 160L176 396H196L176 160Z', '#ffffff', { o: 0.6 }).p('M322 170L306 380H314L336 170Z', '#ffffff', { o: 0.4 });
    for (const [x, y, s] of [[232, 330, 6], [262, 280, 5], [222, 250, 4], [282, 350, 5], [250, 218, 4]]) p.e(x, y, s, s, '#ffffff', { o: 0.7 });
  });
  p.p(glasOm, 'none', { stroke: '#6c97ad', sw: 5 });
  p.p('M112 158C110 200 124 238 118 300C116 318 104 316 104 300C106 250 92 200 100 154ZM366 158C372 220 356 280 364 356C366 374 380 372 380 354C376 290 392 214 380 154Z', p.lin(100, 0, 380, 0, [0, '#bfe4f5'], [1, '#5fa9cf']));
  p.e(240, 148, 142, 27, '#5fa9cf').e(240, 143, 138, 25, p.rad(220, 138, 140, 28, [0, '#eaf7fd'], [1, '#9dd3ec']));
});
export const straal = teken('waterstraal', (p) => {
  p.p('M222 -10H258L254 140Q240 150 226 140Z', p.lin(222, 0, 258, 0, [0, '#8cc8e6'], [0.4, '#eaf7fd'], [1, '#5fa9cf'])).e(240, 143, 40, 8, '#ffffff', { o: 0.8 });
});
