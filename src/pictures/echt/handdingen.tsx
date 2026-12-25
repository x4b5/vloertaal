import { kopwand, metselwerk } from './steen';
import { blok, teken, tint, type Teken } from './teken';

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

/** Chopped parsley on the chopping board: a heap under the knife, loose bits round it. */
export const kruiden = teken('hand-kruiden', (p) => {
  p.gloed(170, 348, 130, 18, '#2a3d12', 0.4);
  for (let i = 0; i < 230; i++) {
    const a = los(i, 6.283); const d = Math.sqrt(los(i + 40, 1)); const ver = i % 9 === 0 ? 1.45 : 1;
    const [x, y] = [172 + Math.cos(a) * d * 104 * ver, 340 - (1 - d) * 22 + Math.sin(a) * d * 16];
    const [h, m] = [los(i + 7, 6.283), 3 + los(i + 9, 5)];
    p.p(`M${x + Math.cos(h) * m} ${y + Math.sin(h) * m * 0.7}L${x + Math.cos(h + 1.5) * m * 0.7} ${y + Math.sin(h + 1.5) * m * 0.5}L${x + Math.cos(h + 2.9) * m} ${y + Math.sin(h + 2.9) * m * 0.7}L${x + Math.cos(h + 4.6) * m * 0.6} ${y + Math.sin(h + 4.6) * m * 0.5}Z`, ['#2f7a34', '#4f9b3c', '#7cba4f', '#23602a', '#9ed06b'][i % 5]);
  }
});

/** A brick wall with a wooden board on it: one screw is in, the other hole waits. */
export const plankOpMuur = teken('hand-plankmuur', (p) => {
  p.grond(200, 432, 180, 14, 0.4);
  metselwerk(p, 34, 84, 318, 346, { sl: 92, sh: 34 });
  kopwand(p, 352, 84, 52, 346, 30, 34);
  p.p('M34 84L86 54H404L352 84Z', '#c9775a').l('M60 69H378', '#8f8375', 3, { o: 0.6 });
  p.p(blok(66, 158, 262, 112, 3), '#2b1206', { o: 0.4, t: 'translate(8 10)' });
  p.p('M328 154L340 148V258L328 266Z', '#7a5026').p('M60 154L72 148H340L328 154Z', '#f3dcb4');
  p.v(blok(60, 154, 268, 112, 2), p.lin(60, 154, 328, 266, [0, '#e5bd84'], [1, '#c08d50']), () => {
    for (let i = 0; i < 11; i++) p.l(`M56 ${162 + i * 10}C120 ${156 + i * 10 + los(i, 8)} 200 ${170 + i * 10 - los(i + 3, 10)} 332 ${160 + i * 10}`, '#8f5f2c', 1.4 + los(i + 5, 1.6), { o: 0.4 });
    p.e(206, 226, 17, 8, '#8f5f2c', { o: 0.6 }).e(206, 226, 9, 4, '#5e3a16', { o: 0.7 });
  });
  schroefkop(p, 104, 208, 19);
  p.e(268, 208, 11, 11, '#3a200c').e(270, 210, 8, 8, '#1b0d04');
});
/** The head of a cross-head screw. */
const schroefkop = (p: Teken, x: number, y: number, r: number) => {
  p.e(x + 2, y + 4, r, r, '#2b1206', { o: 0.45 }).e(x, y, r, r, p.rad(x - r * 0.4, y - r * 0.5, r * 1.8, r * 1.8, [0, '#ffffff'], [0.5, '#b7c2c9'], [1, '#59656d']));
  const [a, b] = [r * 0.2, r * 0.68];
  p.p(`M${x - a} ${y - b}H${x + a}V${y - a}H${x + b}V${y + a}H${x + a}V${y + b}H${x - a}V${y + a}H${x - b}V${y - a}H${x - a}Z`, '#39434a').l(`M${x - a} ${y - b}V${y - a}H${x - b}`, '#1b2226', 1.6, { o: 0.7 });
};
/** The second screw half in the wood and the screwdriver on it: drawn along the x axis from the hole at (0, 0). */
export const schroefMetDraaier = teken('hand-draaier', (p) => p.g('translate(268 208) rotate(141.8)', () => {
  p.p('M0 -7L62 -9V9L0 7Z', p.lin(0, -9, 0, 9, [0, '#f4f7f8'], [0.45, '#a9b5bc'], [1, '#55616a']));
  for (let i = 0; i < 6; i++) p.p(`M${6 + i * 9.5} -11L${12 + i * 9.5} -12L${8 + i * 9.5} 12L${2 + i * 9.5} 11Z`, '#7b8890').l(`M${7 + i * 9.5} -10L${4 + i * 9.5} 10`, '#f4f7f8', 1.6);
  p.p('M60 -9L74 -20V20L60 9Z', p.lin(0, -20, 0, 20, [0, '#ffffff'], [0.5, '#a9b5bc'], [1, '#4a555d'])).p('M74 -20Q80 0 74 20Z', '#8d99a1');
  // The blade, then the handle: two materials, ribs for the fingers
  p.p('M76 -5L86 -8H150V8H86L76 5Z', p.lin(0, -8, 0, 8, [0, '#f4f7f8'], [0.45, '#98a5ad'], [1, '#48535b']));
  p.p('M148 -13H160C168 -20 180 -22 192 -20C222 -15 258 -17 276 -22C294 -24 302 -14 302 0S294 24 276 22C258 17 222 15 192 20C180 22 168 20 160 13H148Z', p.lin(0, -22, 0, 22, [0, '#ffb16a'], [0.35, '#ee7a22'], [1, '#8f3d06']));
  for (const y of [-12, 0, 12]) p.p(`M184 ${y - 3}H278V${y + 3}H184Z`, '#232b30', { o: 0.8 });
  p.l('M160 -12C180 -18 240 -10 284 -17', '#ffe2c2', 3, { o: 0.7 });
}));

/** A piece of wood with a bead of glue on it, and the bottle that lays it (`lijmfles`: its nozzle at (232, 280)). */
export const lijmblok = teken('hand-lijmblok', (p) => {
  p.grond(220, 424, 190, 16, 0.45);
  p.p('M40 316H300V410H40Z', p.lin(40, 316, 40, 410, [0, '#cf9c60'], [1, '#93642f'])).p('M300 316L432 226V312L300 410Z', p.lin(300, 316, 432, 312, [0, '#8a5a28'], [1, '#6a4219'])).p('M40 316L172 226H432L300 316Z', p.lin(60, 226, 400, 316, [0, '#f3d8ab'], [1, '#d9aa6c']));
  p.v('M40 316L172 226H432L300 316Z', 'none', () => { for (let i = 0; i < 9; i++) p.l(`M${50 + i * 30} 316C${90 + i * 30} ${290 + los(i, 8)} ${130 + i * 28} ${258 - los(i, 8)} ${182 + i * 30} 226`, '#a9743a', 1.6, { o: 0.4 }); });
  p.v('M40 316H300V410H40Z', 'none', () => { for (let i = 0; i < 8; i++) p.l(`M36 ${324 + i * 12}C110 ${318 + i * 12 + los(i, 7)} 200 ${332 + i * 12 - los(i, 8)} 304 ${323 + i * 12}`, '#7a4e20', 1.7, { o: 0.45 }); });
});
export const lijmstreep = teken('hand-lijmstreep', (p) => {
  p.l('M84 296C120 290 170 298 226 288', '#7a4e20', 17, { o: 0.35 }).l('M84 292C120 286 170 294 226 284', '#d5d9d2', 16).l('M84 290C120 284 170 292 226 282', '#ffffff', 11);
  p.l('M88 287C122 281 168 289 220 279', '#ffffff', 3);
});
export const lijmfles = teken('hand-lijmfles', (p) => p.g('translate(232 280) rotate(-58)', () => {
  p.p('M0 -4L46 -12V12L0 4Z', p.lin(0, -12, 0, 12, [0, '#ffb16a'], [0.4, '#ee7a22'], [1, '#8f3d06']));
  p.p('M44 -25C48 -27 74 -27 80 -25V25C74 27 48 27 44 25Z', p.lin(0, -26, 0, 26, [0, '#ffc48d'], [0.35, '#e06a14'], [1, '#7d3304']));
  for (let i = 0; i < 9; i++) p.l(`M48 ${-22 + i * 5.5}H78`, '#7d3304', 1.8, { o: 0.6 });
  const fles = 'M80 -26C88 -44 100 -56 122 -57C190 -60 250 -56 286 -58C298 -58 304 -50 304 -38V38C304 50 298 58 286 58C250 56 190 60 122 57C100 56 88 44 80 26Z';
  p.v(fles, p.lin(0, -58, 0, 58, [0, '#e4e7e4'], [0.3, '#ffffff'], [0.6, '#eef0ec'], [1, '#a4ada9']), () => {
    p.p('M142 -62H232V62H142Z', p.lin(0, -58, 0, 58, [0, '#5d9fd4'], [0.3, '#8fc3ea'], [0.6, '#2f7cbd'], [1, '#164a78']));
    p.p('M152 -34H222V-22H152ZM152 -14H204V-7H152ZM152 0H214V6H152ZM152 14H196V20H152Z', '#ffffff', { o: 0.9 });
    p.l('M108 -46C96 -40 90 -30 88 -18', '#ffffff', 5, { o: 0.9 }).l('M262 -56C256 -30 256 30 262 56', '#b9c1bd', 3, { o: 0.6 });
  });
}));

/** An office block at night, all windows dark but one: the light falls out of it (60 to 336 by 190 to 300). */
export const nachtpand = teken('hand-nachtpand', (p) => {
  p.g('translate(196 0) scale(.5)', () => p.gloed(404, 66, 80, 76, '#ffe9a8', 0.5).p('M404 22C372 30 356 62 370 92C384 120 418 128 442 112C414 112 394 92 392 66C390 48 394 32 404 22Z', p.lin(370, 22, 440, 120, [0, '#fff3c4'], [1, '#e2b545'])));
  p.grond(220, 438, 210, 15, 0.6);
  p.p('M372 108L430 84V414L372 434Z', p.lin(372, 0, 430, 0, [0, '#1d2a3c'], [1, '#111a28']));
  for (let r = 0; r < 5; r++) for (let k = 0; k < 2; k++) { const [x, y] = [380 + k * 24, 128 + r * 58 - k * 9.6]; p.p(`M${x} ${y}L${x + 17} ${y - 7}V${y + 31}L${x} ${y + 37}Z`, '#0a121e').l(`M${x} ${y}L${x + 17} ${y - 7}`, '#3d5068', 2, { o: 0.6 }); }
  p.p('M24 100H372V434H24Z', p.lin(24, 100, 372, 434, [0, '#40536b'], [1, '#22303f']));
  p.p('M16 84L74 62H438L380 84V100H16Z', '#2c3b4d').p('M16 84H380V100H16Z', '#5a6f88').p('M380 84L438 62V78L380 100Z', '#1a2635');
  const raam = (x: number, y: number) => { p.p(blok(x - 3, y - 3, 72, 50, 2), '#17212d').p(blok(x, y, 66, 44, 1), p.lin(x, y, x + 66, y + 44, [0, '#2a3f55'], [0.5, '#111c2a'], [1, '#0a121e'])).l(`M${x + 33} ${y}V${y + 44}`, '#3a4c61', 3).l(`M${x + 8} ${y + 30}L${x + 26} ${y + 6}`, '#7f97b0', 3, { o: 0.3 }).p(blok(x - 5, y + 45, 76, 5, 1), '#5a6f88'); };
  for (const y of [116, 322, 376]) for (let k = 0; k < 4; k++) if (!(y === 376 && k === 1)) raam(42 + k * 82, y);
  // The lit floor
  p.gloed(198, 250, 200, 92, '#ffd873', 0.42).p(blok(38, 180, 322, 132, 2), '#0f1822').p(blok(44, 186, 310, 120, 1), p.lin(44, 186, 44, 306, [0, '#fff6d6'], [1, '#f3d28a']));
  p.p('M70 192H170V199H70ZM228 192H328V199H228Z', '#ffffff').p('M44 280H354V306H44Z', '#c39a57', { o: 0.5 });
  p.p('M262 236H346V242H262ZM268 242H274V292H268ZM334 242H340V292H334Z', '#8a6a3c').p('M288 206H330V232H288ZM304 232H314V237H304Z', '#4c5a66').p('M291 209H327V229H291Z', '#a9b9c4');
  p.p(blok(124, 372, 66, 62, 2), '#0f1822').p('M129 378H154V434H129ZM160 378H185V434H160Z', '#2a3f55');
});
/** Its window's frame, over whoever is in there. */
export const nachtraam = teken('hand-nachtraam', (p) => {
  p.l('M44 186H354V306H44Z', '#0f1822', 6).l('M250 186V306', '#17212d', 6).p(blok(38, 309, 322, 7, 1), '#7389a1').p(blok(44, 186, 310, 120, 1), p.lin(44, 186, 354, 306, [0, '#ffffff', 0.2], [0.4, '#ffffff', 0], [1, '#f0a93a', 0.16]));
});

/** A steel staff door in its frame with a lever handle, and the card reader beside it on the wall. */
export const personeelsdeur = teken('hand-pdeur', (p) => {
  p.grond(170, 430, 150, 11, 0.4);
  p.p(blok(30, 26, 268, 404, 2), p.lin(30, 0, 298, 0, [0, '#8d99a1'], [0.5, '#c9d2d7'], [1, '#6d7a82'])).p('M46 42H282V430H46Z', '#1d262c');
  p.p('M50 46H278V430H50Z', p.lin(50, 46, 278, 430, [0, '#5d8fb8'], [0.5, '#36689a'], [1, '#214768']));
  p.l('M52 48H276V428', '#8fb9da', 3, { o: 0.6 }).l('M66 62H262V414H66Z', '#1b3d5b', 2.4, { o: 0.45 }).l('M68 64H260', '#9cc4e2', 2, { o: 0.4 });
  p.p(blok(52, 372, 224, 54, 1), p.lin(52, 372, 276, 426, [0, '#dfe5e8'], [0.5, '#a9b4ba'], [1, '#7a8890'])).l('M60 376H270', '#ffffff', 2, { o: 0.7 });
  for (const y of [84, 236, 352]) p.p(blok(42, y, 10, 34, 2), '#dfe5e8').l(`M42 ${y + 12}H52M42 ${y + 23}H52`, '#59656d', 2);
  p.p(blok(244, 226, 24, 82, 4), p.lin(244, 0, 268, 0, [0, '#f4f7f8'], [1, '#8d99a1'])).e(256, 292, 4.6, 6, '#1d262c');
  p.p('M250 246H262V256C240 257 216 256 200 260C192 262 190 252 198 249C214 244 236 245 250 246Z', '#1b2f42', { o: 0.4, t: 'translate(3 7)' }).p('M250 242H264V256C240 257 216 254 200 258C192 260 190 250 198 247C214 242 236 243 250 242Z', p.lin(0, 242, 0, 258, [0, '#ffffff'], [0.5, '#c3cdd3'], [1, '#6d7a82']));
  // The reader
  p.p(blok(330, 122, 84, 148, 10), '#151c20', { o: 0.4, t: 'translate(5 7)' }).p(blok(328, 118, 84, 148, 10), p.lin(328, 118, 412, 266, [0, '#4d5a63'], [1, '#1d262c'])).p(blok(335, 125, 70, 134, 6), '#11181c');
  p.gloed(370, 150, 34, 24, '#7be36a', 0.6).p(blok(346, 145, 48, 9, 4), '#8df07a').p(blok(350, 147, 40, 3, 1), '#eaffdf');
  for (const r of [9, 17, 25]) p.l(`M${358 + r} ${200 - r}A${r * 1.4} ${r * 1.4} 0 0 1 ${358 + r} ${200 + r}`, '#a9b9c4', 5);
});
