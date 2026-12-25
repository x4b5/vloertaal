import { blok, teken, tint } from './teken';

/** Things that a hand in a picture holds or takes, in "Echt licht". */

const los = (i: number, n: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1) * n;

/** The height post at a ride: a round steel post on a foot, a measuring board on it, and its arm at `y` that sticks out to `x`. */
const paal = (id: string, y: number, x: number) => teken(`hand-paal${id}`, (p) => {
  p.grond(316, 420, 74, 13, 0.5);
  p.e(316, 414, 58, 13, '#59656d').e(316, 408, 58, 13, p.lin(258, 0, 374, 0, [0, '#b9c4ca'], [0.4, '#eef2f4'], [1, '#6d7a82'])).e(316, 407, 20, 5, '#59656d');
  p.p('M307 70H325V408H307Z', p.lin(307, 0, 325, 0, [0, '#7d8a92'], [0.35, '#f1f5f6'], [1, '#56626a']));
  p.p(blok(288, 52, 62, 318, 5), '#8d6a10').p(blok(284, 48, 62, 318, 5), p.lin(284, 48, 346, 366, [0, '#ffd65c'], [0.5, '#f2b81c'], [1, '#d3970c']));
  p.p(blok(290, 54, 50, 306, 3), '#fdfbf4');
  for (let i = 0; i <= 30; i++) p.p(`M${i % 5 ? 324 : 312} ${60 + i * 9.8}H340V${62.4 + i * 9.8}H${i % 5 ? 324 : 312}Z`, '#2b343a', { o: i % 5 ? 0.7 : 1 });
  for (let i = 0; i < 6; i++) p.p(`M290 ${60 + i * 49}H306V${84.5 + i * 49}H290Z`, '#3b93cf');
  // The arm: a flat bar on a clamp round the board
  p.p(blok(x, y - 4, 292 - x, 18, 4), '#7d1a12', { o: 0.35, t: 'translate(3 6)' }).p(blok(x, y - 8, 300 - x, 18, 4), p.lin(0, y - 8, 0, y + 10, [0, '#ee7a68'], [0.35, '#d43f2e'], [1, '#96221a']));
  p.p(blok(278, y - 18, 76, 38, 5), p.lin(278, 0, 354, 0, [0, '#e2553f'], [0.6, '#c93525'], [1, '#8c1d14'])).l(`M284 ${y - 13}H348`, '#ffc2b5', 3, { o: 0.7 });
  for (const u of [290, 342]) p.e(u, y + 1, 4.4, 4.4, '#f1f4f5').l(`M${u - 2.6} ${y + 3}L${u + 2.6} ${y - 1}`, '#5b666d', 1.6);
});
export const [paalHoog, paalLaag] = [paal('h', 196, 226), paal('l', 148, 118)];

/** A canvas shopping bag, open at the top: `achter` behind what goes in, `voor` over it. */
export const tasAchter = teken('hand-tasa', (p) => {
  p.grond(320, 432, 118, 14, 0.5);
  p.l('M268 272C262 190 372 184 370 268', '#6d5a37', 13).l('M268 272C262 190 372 184 370 268', '#a98d5a', 6);
  p.p('M216 276C250 258 390 256 424 272C410 292 380 300 320 300S230 292 216 276Z', p.lin(0, 256, 0, 300, [0, '#4c4028'], [1, '#2b2415']));
});
export const tasVoor = teken('hand-tasv', (p) => {
  p.p('M216 276C240 292 280 298 322 298C366 298 404 288 424 272C430 320 432 372 428 426C396 438 250 440 214 430C208 380 210 326 216 276Z', p.lin(214, 280, 428, 440, [0, '#f3e6c6'], [0.5, '#dcc899'], [1, '#a58c58']));
  p.p('M378 290C400 284 414 280 424 272C430 320 432 372 428 426C412 431 396 433 384 434C392 380 390 330 378 290Z', '#6d5628', { o: 0.3 });
  p.l('M216 287C242 303 280 309 322 309C366 309 404 299 425 284', '#8f7643', 2.4, { dash: '6 5' });
  p.l('M262 298C258 340 260 372 252 404M312 330C306 362 314 392 306 420M352 304C360 344 350 384 360 414', '#8f7643', 4, { o: 0.4 });
  // The front handle, sewn on
  p.l('M260 312C252 206 372 200 380 306', '#7c673e', 15).l('M260 312C252 206 372 200 380 306', '#c9b07a', 8);
  for (const x of [260, 380]) p.p(blok(x - 11, 300, 22, 36, 2), '#d5bf8c').l(`M${x - 8} 305H${x + 8}V331H${x - 8}ZM${x - 8} 305L${x + 8} 331`, '#7c673e', 2);
});

/** A drinks can, its middle at (240, 240): 96 wide and 170 tall. */
export const blikje = teken('hand-blikje', (p) => {
  p.p('M202 160H278L288 178V308L278 324H202L192 308V178Z', p.lin(192, 0, 288, 0, [0, '#8f1f14'], [0.22, '#e4543f'], [0.4, '#f58d79'], [0.6, '#cf3a28'], [1, '#6d120a']));
  p.p('M202 160H278L288 178H192ZM192 308H288L278 324H202Z', p.lin(192, 0, 288, 0, [0, '#78858d'], [0.35, '#f7f9fa'], [1, '#5b676f']));
  p.e(240, 160, 38, 9, '#c6d0d6').e(240, 160, 31, 6.4, '#8d9aa2').e(240, 159, 9, 3, '#e9eef0');
  p.p('M192 232C218 214 262 256 288 236V262C262 280 218 240 192 258Z', '#fdf6ea', { o: 0.92 });
});

/** A pleated air filter in its card frame, seen a little from the side, top left at (x, y): new, or grey with dust. */
const filter = (id: string, x: number, y: number, b: number, h: number, vuil: boolean) => teken(`hand-filter${id}`, (p) => {
  const [rand, licht, plooi] = vuil ? ['#8d8676', '#b5ae9c', '#77736a'] : ['#e9ecec', '#ffffff', '#f7f9f9'];
  p.p(`M${x + b} ${y}L${x + b + 16} ${y - 10}V${y + h - 10}L${x + b} ${y + h}Z`, tint(rand, -0.45)).p(`M${x} ${y}L${x + 16} ${y - 10}H${x + b + 16}L${x + b} ${y}Z`, tint(rand, 0.25));
  p.p(blok(x, y, b, h, 3), p.lin(x, y, x + b, y + h, [0, licht], [1, tint(rand, -0.15)]));
  const [x0, y0, b0, h0] = [x + 15, y + 15, b - 30, h - 30];
  p.v(blok(x0, y0, b0, h0, 0), tint(plooi, -0.3), () => {
    const n = Math.round(b0 / 15); const w = b0 / n;
    for (let i = 0; i < n; i++) p.p(blok(x0 + i * w, y0, w * 0.56, h0, 0), p.lin(x0 + i * w, 0, x0 + i * w + w * 0.56, 0, [0, tint(plooi, 0.3)], [1, plooi])).l(`M${x0 + i * w + w * 0.56} ${y0}V${y0 + h0}`, tint(plooi, -0.5), 1.6, { o: 0.6 });
    // The threads that keep the folds apart
    for (const t of [0.3, 0.68]) p.l(`M${x0} ${y0 + h0 * t}H${x0 + b0}`, vuil ? '#57534a' : '#b9c4ca', 2.4, { o: 0.8 });
    if (vuil) {
      for (let i = 0; i < 16; i++) p.gloed(x0 + los(i, b0), y0 + los(i + 30, h0), 20 + los(i + 7, 34), 14 + los(i + 3, 22), i % 3 ? '#3d382e' : '#5d4a30', 0.62);
      for (let i = 0; i < 60; i++) { const [u, v] = [x0 + los(i + 50, b0), y0 + h0 * (0.35 + los(i + 90, 0.65))]; p.l(`M${u} ${v}q${los(i, 10) - 5} ${los(i + 2, 8) - 4} ${los(i + 4, 14) - 7} ${los(i + 6, 10) - 3}`, i % 2 ? '#a39b86' : '#2c281f', 1.8, { o: 0.7 }); }
    }
    p.p(blok(x0, y0, b0, 8, 0), '#1b2226', { o: 0.3 }).p(blok(x0, y0, 6, h0, 0), '#1b2226', { o: 0.22 });
  });
  p.l(`M${x + 4} ${y + 3}H${x + b - 4}`, '#ffffff', 2, { o: vuil ? 0.35 : 0.9 });
});
export const [filterNieuw, filterVuil] = [filter('n', 214, 48, 226, 160, false), filter('v', 60, 146, 306, 200, true)];
