import { blok, teken, tint, type Teken } from './teken';

/**
 * What people wear, carry or let fall, drawn as the real thing (25 December 2026): the cook's hat and jacket,
 * a paper carrier bag, tears, a rucksack, a kite, a mug that falls, a lunch box and a front door.
 */

/** A cook's hat: a high band with a pleated, soft top that leans a little. Its band sits at (240, 0) to (240, 60). */
export const koksmuts = teken('koksmuts', (p) => {
  const top = 'M150 14C96 10 74 -44 112 -76C104 -122 156 -152 194 -132C214 -166 284 -168 304 -132C346 -146 390 -112 376 -72C410 -40 386 12 332 14C300 26 184 26 150 14Z';
  p.v(top, p.rad(200, -104, 220, 170, [0, '#ffffff'], [0.45, '#f1f4f5'], [0.8, '#ccd6db'], [1, '#98a7b0']), () => {
    // The pleats run from the band into the puffs
    p.l('M176 20C168 -20 150 -44 128 -58M206 22C204 -30 196 -70 186 -100M240 24C240 -34 244 -82 246 -118M274 22C278 -26 290 -66 304 -96M306 18C316 -18 334 -40 356 -52', '#8c9ca6', 5, { o: 0.55 });
    p.l('M170 20C160 -18 142 -40 122 -52M199 22C196 -30 188 -68 178 -96M233 24C232 -34 236 -82 238 -116M267 22C270 -26 282 -66 296 -94M299 18C308 -18 326 -38 348 -48', '#ffffff', 4, { o: 0.9 });
    p.gloed(330, -20, 60, 60, '#60727d', 0.35).gloed(240, 20, 120, 26, '#60727d', 0.4);
  });
  p.p('M154 6C196 24 284 24 326 6L330 62C286 82 194 82 150 62Z', p.lin(150, 0, 330, 0, [0, '#dfe6ea'], [0.25, '#ffffff'], [0.62, '#e6ecef'], [1, '#93a2ab']));
  p.l('M153 14C196 32 284 32 327 14', '#b4c0c7', 3, { o: 0.8 }).l('M151 56C194 75 286 75 329 56', '#ffffff', 3, { o: 0.8 });
});

/** The front of the cook's double-breasted jacket over a white bust, in the 120 × 140 character box × 4. */
export const koksjas = teken('koksjas', (p) => {
  p.p('M196 372L240 452L292 374L306 384C300 430 292 470 296 540H286C280 480 276 460 236 462L178 388Z', '#ffffff');
  p.p('M196 370C184 376 180 384 180 392L236 466L244 452Z', p.lin(180, 370, 240, 460, [0, '#ffffff'], [1, '#d5dee2']));
  p.p('M286 370C298 376 304 386 302 396L250 462L240 452Z', p.lin(300, 370, 240, 460, [0, '#e9eef1'], [1, '#b9c6cd']));
  p.l('M250 462C286 474 296 500 296 540', '#a9b7bf', 4).l('M236 466C204 480 196 504 196 540', '#c9d4da', 3);
  for (const [x, y] of [[210, 468], [282, 470], [208, 502], [284, 504], [208, 532], [284, 534]]) p.e(x + 1.5, y + 2.5, 9, 9, '#7d8c96', { o: 0.6 }).e(x, y, 8.5, 8.5, p.rad(x - 3, y - 3, 12, 12, [0, '#59646c'], [1, '#14191c']));
});

/** A paper carrier bag: its far handle and mouth (`achter`), then the front (`voor`). The near handle's top is at (344, 236). */
const PAPIER = '#cf9f63';
export const papierenTasAchter = teken('papierentasachter', (p) => {
  p.l('M322 266C322 214 336 200 356 200C378 200 388 214 390 262', '#8d6432', 9);
  p.p('M278 262L306 246H432L418 268Z', '#6f4c22');
});
export const papierenTasVoor = teken('papierentasvoor', (p) => {
  p.p('M418 268L432 246L446 410L420 430Z', p.lin(418, 0, 446, 0, [0, '#a97a42'], [0.5, '#8d6432'], [1, '#6f4c22']));
  p.v('M278 262L418 268L420 430L270 424Z', p.lin(270, 262, 420, 430, [0, '#e8c18a'], [0.45, PAPIER], [1, '#a5773f']), () => {
    p.l('M282 292C330 300 380 292 420 298M276 380C320 370 380 388 422 378', '#a5773f', 3, { o: 0.4 });
    p.p('M278 262L418 268V284L277 278Z', '#a5773f', { o: 0.45 });
    p.p('M340 262L352 430H300Z', '#fff3da', { o: 0.14 });
  });
  p.l('M432 246L436 330L446 410', '#6f4c22', 2.5, { o: 0.7 });
  p.l('M306 282C306 230 320 216 344 216C368 216 378 230 380 285', '#a5773f', 10).l('M304 280C304 228 319 213 343 213C366 213 376 228 378 282', '#e8c18a', 3, { o: 0.8 });
});

/** What sticks out of a full shopping bag: a baguette and a leek. Behind the bag's front. */
export const uitDeTas = teken('uitdetas', (p) => {
  p.g('translate(296 300) rotate(-13)', () => {
    p.v('M-20 0V-126C-20 -146 -10 -156 0 -156S20 -146 20 -126V0Z', p.lin(-20, 0, 20, 0, [0, '#f0c27c'], [0.45, '#d2914a'], [1, '#8f5722']), () => {
      for (const y of [-128, -98, -68, -38]) p.p(`M-16 ${y + 14}C-6 ${y} 6 ${y - 6} 16 ${y - 10}C12 ${y + 2} 0 ${y + 10} -16 ${y + 14}Z`, '#f7dfae').l(`M-16 ${y + 14}C-2 ${y + 9} 10 ${y + 2} 16 ${y - 10}`, '#8a5220', 2, { o: 0.7 });
    });
  });
  p.g('translate(400 300) rotate(7)', () => {
    p.p('M-6 -86C-30 -120 -40 -146 -36 -168C-22 -160 -4 -128 4 -96Z', p.lin(-36, -160, 4, -90, [0, '#4f9a53'], [1, '#2c6b38']));
    p.p('M4 -90C6 -130 16 -160 32 -176C38 -152 30 -118 14 -84Z', p.lin(0, -170, 30, -90, [0, '#3b8545'], [1, '#235a30']));
    p.p('M-12 -84C-14 -124 -10 -166 2 -190C14 -162 16 -122 14 -84Z', p.lin(-12, 0, 14, 0, [0, '#6cb863'], [0.5, '#44934c'], [1, '#2c6b38'])).l('M1 -180V-90', '#a5d98b', 2.4, { o: 0.8 });
    p.p('M-13 0L-13 -84C-6 -96 8 -96 15 -84L15 0Z', p.lin(-13, 0, 15, 0, [0, '#fbfdf3'], [0.5, '#e6efcf'], [1, '#a9bf83'])).p('M-13 -56L-13 -84C-6 -96 8 -96 15 -84L15 -56Z', p.lin(0, -90, 0, -50, [0, '#7dbb5c'], [1, '#d9eab6', 0]));
    p.l('M-6 -4V-80M4 -4V-84M10 -4V-80', '#a9bf83', 1.6, { o: 0.7 });
  });
});

/** A tear on its way down: a wet line under the eye and the drop that hangs from it. (0, 0) is the corner of the eye. */
const traan = (p: Teken, x: number, y: number, lang: number, k = 1, buig = 0) => p.g(`translate(${x} ${y}) scale(${k})`, () => {
  p.l(`M0 0C${buig} ${lang * 0.4} ${buig} ${lang * 0.7} ${buig} ${lang}`, '#e4f5ff', 6, { o: 0.45 }).l(`M-1.5 2C${buig - 1.5} ${lang * 0.4} ${buig - 1.5} ${lang * 0.7} ${buig - 1.5} ${lang}`, '#ffffff', 1.6, { o: 0.9 });
  p.g(`translate(${buig} ${lang})`, () => {
    p.p('M0 -20C6 -6 12 0 12 9A12 12 0 0 1 -12 9C-12 0 -6 -6 0 -20Z', p.rad(-3, 2, 18, 22, [0, '#f4fbff', 0.95], [0.5, '#a9dcf7', 0.9], [1, '#4c9fd0', 0.95]));
    p.l('M-6 6C-6 1 -4 -2 -2 -6', '#ffffff', 3).l('M4 15C7 13 8 11 8 8', '#ffffff', 2, { o: 0.7 });
  });
});
/** Tears that run down: `t` 0 to 1; they end where they hang in the still picture. */
export const tranenAmina = (t = 1) => {
  const ver = (n: number, a: number) => (t >= 1 ? 1 : Math.round(20 * ((t * n + a) % 1)) / 20);
  const [a, b] = [ver(2, 0), ver(3, 0.4)];
  return teken(`tranenamina${a}-${b}`, (p) => { if (a > 0.1) traan(p, 208, 222, 52 * a, 0.6, -5 * a); if (b > 0.1) traan(p, 283, 224, 34 * b, 0.6, 3 * b); })();
};
export const tranenHenk = teken('tranenhenk', (p) => { traan(p, 226, 246, 36, 0.62, -3); });

/** A child's rucksack from the side, its back panel at x 0, its top at y 0: 62 wide, 110 high. */
const rugtas = (p: Teken, c: string) => {
  p.l('M6 10C-6 4 -8 -8 4 -10', tint(c, -0.45), 6);
  p.v('M0 14C-2 0 -14 -4 -30 -2C-50 2 -58 20 -58 44V92C-58 106 -50 112 -36 112H0Z', p.lin(-58, 0, 0, 110, [0, tint(c, 0.3)], [0.5, c], [1, tint(c, -0.35)]), () => {
    p.l('M-56 34C-36 28 -20 28 2 32', tint(c, -0.5), 4).l('M-56 31C-36 25 -20 25 2 29', tint(c, 0.4), 2, { o: 0.7 });
    p.gloed(-6, 60, 14, 60, '#1b2329', 0.35);
  });
  p.p('M-60 58C-72 58 -74 66 -74 78V94C-74 104 -68 108 -56 108H-22C-16 108 -14 104 -14 96V58Z', p.lin(-74, 58, -14, 108, [0, tint(c, 0.2)], [0.5, tint(c, -0.1)], [1, tint(c, -0.45)]));
  p.l('M-70 70H-18', tint(c, -0.55), 3.5).l('M-40 70V80', '#dfe5e8', 4);
};
export const rugtasOranje = teken('rugtasoranje', (p) => rugtas(p, '#e8792a'));
export const rugtasRood = teken('rugtasrood', (p) => rugtas(p, '#c9372c'));

/** The kite, its nose at (384, 32), the tail with bows. */
export const vlieger = teken('vlieger', (p) => {
  p.l('M384 172C364 196 392 212 398 230C404 246 384 254 388 274', '#8d5a2a', 3);
  for (const [x, y, a] of [[380, 196, 30], [398, 232, -14], [386, 266, 24]]) p.g(`translate(${x} ${y}) rotate(${a})`, () => p.p('M0 0L-15 -8V8ZM0 0L15 -8V8Z', '#3a86c8').e(0, 0, 3.4, 3.4, '#1d5385'));
  p.p('M384 32L336 90L384 172Z', p.lin(336, 40, 384, 160, [0, '#f0594b'], [1, '#c9372c']));
  p.p('M384 32L438 82L384 172Z', p.lin(384, 40, 438, 160, [0, '#ffd34d'], [1, '#d99a12']));
  p.p('M336 90L438 82L384 172Z', '#1b2329', { o: 0.1 });
  p.l('M384 32V172M336 90C366 78 410 76 438 82', '#6b4a24', 4);
  p.l('M350 82L382 42', '#ffffff', 4, { o: 0.45 });
});

/** The edge of a table, a mug that tips over it, and the coffee that flies out. */
export const mokTafel = teken('moktafel', (p) => {
  p.p('M0 222H150C160 222 164 230 160 238L0 246Z', p.lin(0, 222, 0, 246, [0, '#e2b27a'], [1, '#c08a4e']));
  p.p('M0 246L160 238V256C158 262 154 264 148 264L0 272Z', p.lin(0, 240, 0, 272, [0, '#a5713a'], [1, '#7a5026']));
  p.l('M0 230C50 226 100 232 154 229', '#a5713a', 2.5, { o: 0.5 });
  p.p('M22 270L52 268L46 424H28Z', p.lin(22, 0, 52, 0, [0, '#b98650'], [0.5, '#96642f'], [1, '#6b4620']));
});
export const mokKoffie = teken('mokkoffie', (p) => {
  p.g('translate(58 88) scale(.64)', () => {
  // The coffee: one pour that breaks up into drops
  p.g('translate(-12 -4)', () => {
  const K = p.lin(230, 300, 290, 400, [0, '#8a5a34'], [0.5, '#5f3a1e'], [1, '#3a2210']);
  p.p('M222 308C246 314 268 334 272 356C276 374 292 380 286 398C280 412 262 408 258 392C254 376 240 380 234 362C226 344 226 330 210 326Z', K);
  p.l('M232 320C250 330 260 346 263 362', '#c08a5c', 4, { o: 0.7 });
  p.p('M296 402C304 412 308 420 302 428C294 434 284 428 286 418C288 410 292 408 296 402Z', K).p('M248 408C254 416 256 422 252 428C246 432 238 428 240 420C242 414 246 414 248 408Z', K);
  p.p('M250 288C260 286 268 292 266 300C262 306 252 304 250 298Z', K);
  });
  });
});
export const vallendeMok = teken('vallendemok', (p) => {
  p.g('translate(58 88) scale(.64)', () => {
  // The mug, on its side with the mouth down to the right
  p.g('translate(182 298) rotate(118)', () => {
    p.l('M44 -22C80 -28 82 30 42 24', '#8f1d14', 15).l('M46 -20C74 -24 76 26 44 22', '#e2574a', 6);
    p.p('M-46 -50H46L42 48C40 60 28 64 0 64S-40 60 -42 48Z', p.lin(-46, 0, 46, 0, [0, '#a5261b'], [0.3, '#e2574a'], [0.6, '#cf3e32'], [1, '#8f1d14']));
    p.e(0, -50, 46, 13, '#f3f5f6').e(0, -49, 39, 9.5, p.lin(-39, 0, 39, 0, [0, '#3a2210'], [1, '#6e4524']));
    p.l('M-30 -28C-30 0 -28 24 -26 42', '#ffffff', 6, { o: 0.45 });
  });
  });
});

/** A closed lunch box on a hand, seen a little from above. */
export const trommelDicht = teken('trommeldicht', (p) => {
  p.p('M112 214L132 194H262L248 214Z', p.lin(112, 194, 262, 214, [0, '#8fc4ee'], [1, '#4b93cf']));
  p.p('M248 214L262 194V262L248 286Z', p.lin(248, 0, 262, 0, [0, '#2a6aa3'], [1, '#174a78']));
  p.p(blok(112, 214, 136, 72, 10), p.lin(112, 214, 200, 290, [0, '#5fa6de'], [0.5, '#3179b8'], [1, '#215c93']));
  p.p('M110 214H250V234H110Z', p.lin(0, 214, 0, 234, [0, '#7db9e8'], [1, '#3f89c8'])).l('M112 236H248', '#174a78', 3, { o: 0.6 });
  p.p(blok(164, 226, 32, 20, 6), p.lin(0, 226, 0, 246, [0, '#f3f5f6'], [1, '#9fb0ba']));
  p.p('M136 262C150 262 150 276 164 276C150 276 150 290 136 290', '#ffffff', { o: 0 });
});

/** An open front door: the frame, the light of the hall behind it and the door itself, turned in. */
export const voordeurOpen = teken('voordeuropen', (p) => {
  p.p('M244 44H444V420H244Z', p.lin(244, 0, 444, 0, [0, '#fbf6ea'], [1, '#d9cdb8']));
  p.p('M262 62H426V420H262Z', p.lin(262, 62, 426, 420, [0, '#f3dfbd'], [0.6, '#e2c797'], [1, '#c4a06a']));
  p.p('M262 420L292 376H426V420Z', p.lin(0, 376, 0, 420, [0, '#a87a48'], [1, '#c99a63']));
  p.p('M262 62L292 84V376L262 420Z', '#1b2329', { o: 0.1 });
  p.p('M426 62L374 82V398L426 420Z', p.lin(374, 0, 426, 0, [0, '#1e5a44'], [1, '#2f8a64'])).p('M417 90L385 102V190L417 186Z', p.lin(385, 90, 417, 190, [0, '#bfe0ee'], [1, '#7ba8bd'])).p('M417 214L385 212V360L417 374Z', '#17483a', { o: 0.5 });
  p.e(384, 240, 5, 8, '#e8c04a');
  p.p('M236 416H452V430H236Z', p.lin(0, 416, 0, 430, [0, '#b8c3c9'], [1, '#7d8c96']));
});
