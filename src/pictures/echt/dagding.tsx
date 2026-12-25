import { kijk, voor, zij } from './ruimte';
import { vel } from './bouw';
import { blok, teken, tint } from './teken';

/** A ticket dispenser, a cash drawer, a serving window, a wash tub, a heap of sand, a wooden shelter and a festive table (25 December 2026), in "Echt licht". */

/** The ticket machine: a round-cornered red housing on a wall plate, a steel mouth with a saw edge. The ticket is drawn behind it. */
export const nummerkast = teken('nummerkast', (p) => {
  const d = 'M118 46C190 34 250 34 316 46C338 50 348 62 350 84L356 244C356 268 344 280 322 282H112C90 280 78 268 78 244L84 84C86 62 96 50 118 46Z';
  p.p(d, '#4a0c08', { t: 'translate(10 10)' }).p(d, p.lin(90, 40, 350, 290, [0, '#f58a7c'], [0.35, '#d5392d'], [1, '#8f1d14']));
  p.p('M118 58C190 46 250 46 314 58C326 62 334 70 336 88L338 128C260 142 176 142 96 128L98 88C100 70 106 62 118 58Z', '#ffffff', { o: 0.16 }).l('M100 100C102 78 110 66 130 64', '#ffffff', 6, { o: 0.6 });
  p.e(217, 158, 62, 62, '#7a140d').e(217, 156, 58, 58, p.rad(200, 136, 78, 78, [0, '#ffffff'], [0.7, '#eef3f4'], [1, '#b5c0c6'])).p('M196 118H238V146H254L217 190L180 146H196Z', p.lin(0, 118, 0, 190, [0, '#e0493c'], [1, '#a8281f']));
  p.p('M126 250H308C316 250 320 254 320 262V280H114V262C114 254 118 250 126 250Z', p.lin(0, 250, 0, 282, [0, '#ffffff'], [0.5, '#aab5bc'], [1, '#59646c'])).p('M132 268H302V282H132Z', '#151b1f'); let t = 'M126 282'; for (let i = 0; i < 23; i++) t += `L${130 + i * 8} 291L${134 + i * 8} 282`; p.p(`${t}Z`, p.lin(0, 280, 0, 292, [0, '#8b98a1'], [1, '#dfe5e8']));
  for (const x of [104, 330]) p.e(x, 238, 5, 5, '#5c0e08').l(`M${x - 3} 238H${x + 3}`, '#f58a7c', 1.6);
});
export const nummerbon = teken('nummerbon', (p) => {
  let e = ''; for (let i = 0; i < 8; i++) e += `L${280 - i * 16 - 8} 400L${280 - i * 16 - 16} 408`; const d = `M152 230H280V408${e}Z`;
  p.p(d, '#77858f', { o: 0.5, t: 'translate(5 4)' }).p(d, p.lin(152, 0, 280, 0, [0, '#ffffff'], [0.7, '#f3f6f7'], [1, '#d5dde1'])).p('M152 280H280V306C240 296 192 296 152 306Z', '#59646c', { o: 0.25 }).p(blok(176, 312, 80, 42, 4), '#2d373e').l('M176 370H256M190 384H242', '#8b98a1', 5);
});

/** The till: a cash drawer pulled out, seen from above, with a tray of notes and coin cups. `la` is the drawer, `kas` the housing above it. */
const munt = (p: Parameters<Parameters<typeof teken>[1]>[0], x: number, y: number, k: string) => { for (const [a, b] of [[-8, 4], [9, 3], [0, -3]]) p.e(x + a, y + b + 3, 11, 7, tint(k, -0.55)).e(x + a, y + b, 11, 7, p.lin(x + a - 11, y, x + a + 11, y, [0, tint(k, 0.5)], [1, tint(k, -0.15)])).e(x + a, y + b, 7, 4.2, 'none', { stroke: tint(k, -0.4), sw: 1.4 }); };
export const kaslade = teken('kaslade', (p) => {
  p.p('M78 200H402L440 372H40Z', '#151b1f').p('M84 206H396L430 364H50Z', p.lin(0, 200, 0, 364, [0, '#20282e'], [1, '#59646c']));
  const ks = ['#5b9ac6', '#e08f48', '#d8776a', '#6fb07c'];
  for (let i = 0; i < 4; i++) { const [a, b] = [92 + i * 75, 72 + i * 86]; p.p(`M${a} 212H${a + 70}L${b + 80} 292H${b}Z`, '#0a0d0f').p(`M${a + 6} 216H${a + 64}L${b + 72} 286H${b + 8}Z`, p.lin(0, 216, 0, 286, [0, tint(ks[i], -0.2)], [1, tint(ks[i], 0.45)])).p(`M${a + 34} 220H${a + 54}L${b + 62} 282H${b + 38}Z`, tint(ks[i], -0.25), { o: 0.6 }).p(`M${a + 27} 214H${a + 42}L${b + 46} 296H${b + 28}Z`, p.lin(a + 27, 0, a + 42, 0, [0, '#ffffff'], [0.5, '#98a5ad'], [1, '#59646c'])); }
  for (let i = 0; i < 5; i++) { const x = 90 + i * 75; p.e(x, 328, 33, 24, '#0a0d0f').e(x, 331, 30, 20, p.lin(0, 310, 0, 350, [0, '#20282e'], [1, '#77858f'])); munt(p, x, 330, i < 2 ? '#c4ced4' : i < 4 ? '#e3b448' : '#c07a46'); }
  p.p('M30 364H450V412C450 418 446 422 440 422H40C34 422 30 418 30 412Z', p.lin(0, 364, 0, 422, [0, '#59646c'], [0.2, '#2d373e'], [1, '#07090b'])).l('M36 370H444', '#98a5ad', 3, { o: 0.7 }).p(blok(184, 384, 112, 20, 10), '#07090b').l('M194 403H286', '#77858f', 2.4).e(404, 394, 11, 11, '#aab5bc').p(blok(402, 387, 4, 14, 1), '#20282e');
});
export const kashuis = teken('kashuis', (p) => {
  p.p('M52 206H428V228H52Z', '#07090b', { o: 0.5 });
  p.p('M92 56H388C396 56 402 60 404 68L430 196C432 206 428 212 418 212H62C52 212 48 206 50 196L76 68C78 60 84 56 92 56Z', p.lin(0, 56, 0, 212, [0, '#8b98a1'], [0.3, '#59646c'], [1, '#20282e'])).l('M90 64H390', '#dfe5e8', 3, { o: 0.6 });
  p.p('M118 80H250L252 124H112Z', '#0a0d0f').p('M124 85H244L246 118H118Z', p.lin(118, 85, 246, 118, [0, '#d9f0a8'], [1, '#8fbf5a'])).l('M188 102H234', '#234f1c', 7);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const x = 276 + i * 30 + r * i * 0.9; const y = 82 + r * 28; p.p(blok(x, y + 3, 24, 18, 4), '#0a0d0f').p(blok(x, y, 24, 18, 4), i === 3 ? (r === 3 ? '#3fa566' : '#ea7a1e') : p.lin(x, y, x, y + 18, [0, '#ffffff'], [1, '#c4ced4'])); }
  for (let i = 0; i < 3; i++) p.l(`M${104 - i * 3} ${148 + i * 16}H250`, '#0a0d0f', 5, { o: 0.45 });
});

/** The serving window in a tiled wall: a frame, warm light behind the glass, a hatch in the glass; the desk is a stone ledge. */
export const loketmuur = teken('loketmuur', (p) => {
  p.v(blok(28, 28, 424, 416, 8), '#2f6f9f', () => {
    p.p('M28 28H452V444H28Z', p.lin(28, 28, 452, 444, [0, '#5a9cc9'], [0.5, '#2f74a8'], [1, '#1a466b'])); for (let y = 60; y < 444; y += 44) p.l(`M28 ${y}H452`, '#12334f', 2, { o: 0.5 }).l(`M28 ${y + 2}H452`, '#a9d0e8', 1.4, { o: 0.5 });
    for (let i = 0; i < 10; i++) for (let x = 28 + (i % 2) * 40; x < 452; x += 80) p.l(`M${x} ${60 + (i - 1) * 44}V${60 + i * 44}`, '#12334f', 2, { o: 0.4 });
    p.p(blok(74, 92, 332, 246, 4), '#59646c').p(blok(80, 98, 320, 240, 2), p.lin(80, 0, 400, 0, [0, '#ffffff'], [0.5, '#c4ced4'], [1, '#77858f'])).p(blok(94, 112, 292, 226), p.lin(0, 112, 0, 338, [0, '#fff6dc'], [1, '#e6d2a8'])).p(blok(120, 126, 60, 84, 2), '#c9a56a').p(blok(126, 132, 48, 72), '#f3ead6').p(blok(300, 126, 70, 100, 2), '#a9763f').l('M304 158H366M304 190H366', '#6f4720', 4);
    for (let i = 0; i < 7; i++) p.p(blok(306 + i * 8, 134, 6, 22), ['#2f74b5', '#d5392d', '#3fa566', '#f2b632'][i % 4]).p(blok(306 + i * 8, 166, 6, 22), ['#f2b632', '#3fa566', '#2f74b5'][i % 3]);
  });
  p.p(blok(188, 46, 104, 34, 4), '#0f2c44').p(blok(188, 44, 104, 34, 4), p.lin(0, 44, 0, 78, [0, '#ffffff'], [1, '#d5dde1'])).e(208, 61, 9, 9, '#3fa566').l('M228 61H278', '#2d373e', 6);
});
export const loketglas = teken('loketglas', (p) => {
  p.v(blok(94, 112, 292, 226), 'none', () => p.p('M94 338V250L214 112H262L94 304Z', '#ffffff', { o: 0.26 }).p('M300 338L386 236V276L334 338Z', '#ffffff', { o: 0.2 })); p.l('M94 296H200M280 296H386', '#ffffff', 2, { o: 0.4 });
  p.p('M62 332H418L444 356H36Z', p.lin(0, 332, 0, 356, [0, '#c4ced4'], [1, '#f6f8f9'])).p('M36 356H444V376H36Z', p.lin(0, 356, 0, 376, [0, '#ffffff'], [1, '#98a5ad'])).p('M36 376H444V388H36Z', '#0f2c44', { o: 0.4 });
  p.p('M186 334H296L304 346H178Z', '#59646c').p('M196 330L282 330L304 358H188Z', '#ffffff').l('M208 338H274M206 346H254', '#8b98a1', 3).l('M292 338L324 350', '#1f5f95', 5);
});

/** A plastic wash tub with a rolled rim, soapy water and a grip at each side. */
export const teilAchter = teken('teil-achter', (p) => {
  p.grond(240, 424, 196, 18);
  p.e(240, 266, 202, 42, '#1d5f8f').e(240, 264, 202, 42, p.lin(38, 0, 442, 0, [0, '#a9dbf5'], [0.5, '#4fa6db'], [1, '#1d5f8f'])).e(240, 268, 184, 33, '#174b72').e(240, 274, 180, 28, p.lin(60, 250, 420, 300, [0, '#e4f5fc'], [0.5, '#a9d9ef'], [1, '#6fb4d6']));
});
export const teilVoor = teken('teil-voor', (p) => {
  const d = 'M38 266C50 318 430 318 442 266L408 404C404 416 396 422 382 422H98C84 422 76 416 72 404Z';
  p.p(d, p.lin(38, 0, 442, 0, [0, '#8accf2'], [0.35, '#3a97d6'], [1, '#174b72'])); p.v(d, 'none', () => p.p('M38 266C50 318 430 318 442 266V290C420 338 60 338 38 290Z', '#0f3a5c', { o: 0.25 }).l('M60 346C120 372 360 372 420 346M66 376C130 398 350 398 414 376', '#174b72', 4, { o: 0.45 }).p('M70 300L104 316L122 422H98Z', '#ffffff', { o: 0.2 }));
  p.l('M38 266C46 318 434 318 442 266', '#174b72', 13).l('M38 263C46 314 434 314 442 263', '#8accf2', 8).l('M60 288C110 304 170 308 230 308', '#e9f6fd', 3, { o: 0.9 });
});

/** A heap of yellow sand with a bite out of its top, grains and small stones. */
export const zandberg = teken('zandberg', (p) => {
  p.grond(196, 424, 192, 14);
  const d = 'M10 424C24 388 44 362 78 352C96 348 108 366 128 366C150 364 160 346 186 344C216 346 230 360 252 376C274 390 288 402 300 424Z';
  p.p(d, p.lin(40, 340, 280, 424, [0, '#f3d79a'], [0.5, '#d9ab5f'], [1, '#a5763a']));
  p.v(d, 'none', () => { p.p('M186 344C216 346 230 360 252 376C274 390 288 402 300 424H200C214 396 208 364 186 344Z', '#8a5a24', { o: 0.4 }).p('M78 352C96 348 108 366 128 366C120 390 100 410 96 424H60C70 400 80 376 78 352Z', '#ffffff', { o: 0.16 }); for (let i = 0; i < 90; i++) p.e(14 + ((i * 53) % 284), 350 + ((i * 31) % 74), 1.6 + (i % 3) * 0.8, 1.2, i % 3 ? '#8a5a24' : '#fff0c9', { o: 0.6 }); });
  for (const [x, y, r] of [[318, 420, 6], [336, 424, 4], [292, 426, 5]]) p.e(x, y, r, r * 0.7, '#b98a48');
});

/** A load of sand lying on the blade of a shovel, seen from the side: the blade runs from (16, 256) to (152, 232). */
export const schepzand = teken('schepzand', (p) => {
  const d = 'M14 262C22 238 34 226 44 204C54 184 72 172 92 168C112 166 118 182 132 194C146 206 150 220 154 234C118 252 60 262 14 262Z';
  p.p(d, p.lin(20, 180, 150, 260, [0, '#f3d79a'], [0.5, '#d9ab5f'], [1, '#a5763a'])); p.v(d, 'none', () => { p.p('M92 168C112 166 118 182 132 194C146 206 150 220 154 234L100 250C116 220 112 190 92 168Z', '#8a5a24', { o: 0.4 }); for (let i = 0; i < 44; i++) p.e(22 + ((i * 47) % 130), 174 + ((i * 29) % 84), 1.8 + (i % 3) * 0.8, 1.4, i % 3 ? '#8a5a24' : '#fff0c9', { o: 0.6 }); });
});

/** A small open shelter of wood with a felt roof that slopes to the left: back wall and posts, then the roof. */
export const afdak = teken('afdak', (p) => {
  p.p('M206 246L442 190V432H206Z', p.lin(206, 0, 442, 0, [0, '#7d4e24'], [1, '#a5713e'])); for (let x = 226; x < 442; x += 24) p.l(`M${x} ${246 - (x - 206) * 0.237}V432`, '#4a2810', 2.4, { o: 0.6 });
  p.p('M206 246L442 190V224L206 280Z', '#24120a', { o: 0.4 }); for (const x of [196, 428]) p.p(blok(x, x < 300 ? 236 : 184, 20, x < 300 ? 200 : 252), p.lin(x, 0, x + 20, 0, [0, '#dcae74'], [0.5, '#b17f45'], [1, '#6b4018']));
  p.p('M182 432H462V442H182Z', '#77858f');
});
export const afdakdak = teken('afdakdak', (p) => {
  p.p('M168 236L466 160V184L168 262Z', p.lin(0, 180, 0, 262, [0, '#c08a50'], [1, '#6b4018'])).p('M172 218L452 146L470 158L166 238Z', p.lin(200, 210, 440, 170, [0, '#59646c'], [1, '#98a5ad'])).p('M166 238L470 158V168L166 248Z', '#2d373e'); for (let i = 1; i < 6; i++) p.l(`M${172 + i * 48} ${218 - i * 12.3}L${166 + i * 50} ${238 - i * 13.2}`, '#39434a', 2, { o: 0.6 });
});

/** A festive table seen from the front: a rose cloth with a gold border, its top edge at y 330. */
export const feestkleed = teken('feestkleed', (p) => {
  p.p('M34 306H446L470 336H10Z', p.lin(0, 306, 0, 336, [0, '#d98a94'], [1, '#f3bcc2']));
  const d = 'M10 336H470V424C440 432 420 420 390 428C360 434 340 420 310 428C280 434 260 420 230 428C200 434 180 420 150 428C120 434 100 420 70 428C44 434 24 426 10 424Z';
  p.p(d, p.lin(0, 336, 0, 430, [0, '#e59aa3'], [1, '#b0505f'])); p.v(d, 'none', () => { for (let i = 0; i < 8; i++) p.p(`M${44 + i * 58} 336L${36 + i * 58} 434H${58 + i * 58}L${54 + i * 58} 336Z`, '#6d1f2d', { o: 0.22 }).p(`M${22 + i * 58} 336L${18 + i * 58} 434H${28 + i * 58}Z`, '#ffffff', { o: 0.22 }); p.l('M10 408C24 410 44 418 70 412C100 404 120 418 150 412C180 404 200 418 230 412C260 404 280 418 310 412C340 404 360 418 390 412C420 404 440 416 470 408', '#e8b93a', 6); });
});

/** A wooden market counter with two crates of apples in depth: what the coin buys. */
const [L, B, H] = [200, 130, 74];
const K = kijk(L, B, H, { hoek: 26, neer: 20, ver: 1300 }, [226, 458, 372]);
export const appelkist = teken('appelkist', (p) => {
  const [gx, gy] = K(L / 2, B / 2, 0); p.grond(gx, gy + 8, 128, 26);
  vel(p, K, [[0, B, 0], [L, B, 0], [L, B, H], [0, B, H]], '#6b4018'); vel(p, K, [[0, 0, 0], [0, B, 0], [0, B, H], [0, 0, H]], '#54300f');
  for (const [u, v, z] of [[36, 96, 60], [84, 98, 62], [132, 96, 60], [172, 92, 60], [28, 52, 62], [74, 54, 70], [122, 54, 70], [168, 50, 62], [44, 16, 60], [94, 16, 64], [146, 16, 60]]) { const [x, y] = K(u, v, z); const g = (u + v) % 3 === 0; p.e(x, y, 25, 24, p.rad(x - 8, y - 9, 34, 34, [0, g ? '#f6c36a' : '#ff9a8c'], [0.4, g ? '#e0632f' : '#d5392d'], [1, '#7a140d'])).p(`M${x - 7} ${y - 17}C${x - 3} ${y - 13} ${x + 5} ${y - 13} ${x + 8} ${y - 18}C${x + 4} ${y - 21} ${x - 3} ${y - 21} ${x - 7} ${y - 17}Z`, '#5c0e08', { o: 0.6 }).l(`M${x} ${y - 16}C${x} ${y - 22} ${x + 2} ${y - 26} ${x + 5} ${y - 29}`, '#54300f', 3).l(`M${x - 14} ${y - 4}C${x - 14} ${y - 10} ${x - 11} ${y - 14} ${x - 8} ${y - 15}`, '#ffffff', 3, { o: 0.7 }); }
  const lat = (w: number, k: number) => { for (const y of [4, 28, 52]) p.p(blok(0, y, w, 19, 1), p.lin(0, y, w, y + 19, [0, tint('#c99a60', k + 0.2)], [1, tint('#c99a60', k - 0.1)])).l(`M4 ${y + 6}H${w - 8}M10 ${y + 13}H${w - 4}`, tint('#c99a60', k - 0.4), 1.2, { o: 0.5 }); for (const x of [2, w - 14]) p.p(blok(x, 0, 12, H), tint('#c99a60', k - 0.12)); };
  p.op(voor(K, H, L), () => lat(B, -0.34)); p.op(zij(K, H, 0), () => lat(L, 0));
});

/** Six camera screens on a wall, each with its own view: a car park, a corridor, a gate, a loading dock, a shelf aisle and a door. */
export const camerawand = teken('camerawand', (p) => {
  const wand = blok(36, 34, 408, 246, 12); p.p(wand, '#07090b', { t: 'translate(5 7)' }).p(wand, p.lin(36, 34, 444, 280, [0, '#59646c'], [0.4, '#2d373e'], [1, '#12181c'])).l('M46 38H434', '#aab5bc', 2, { o: 0.6 });
  const beeld: (() => void)[] = [
    () => { p.p('M0 0H112V34H0Z', '#9fc0d0').p('M0 34H112V80H0Z', '#5c6a72').p('M0 24H40V34H0ZM70 18H112V34H70Z', '#4a5a63'); for (let i = 0; i < 5; i++) p.l(`M${8 + i * 24} 80L${22 + i * 17} 44`, '#eef3f4', 2.4); p.p('M34 60C34 52 40 50 44 42H66C70 50 76 52 76 60V68H34Z', '#c94a3d').p('M46 45H64L67 52H43Z', '#20333f').e(42, 68, 5, 4, '#0a0d0f').e(68, 68, 5, 4, '#0a0d0f'); },
    () => { p.p('M0 0H112V80H0Z', '#c2ccd0').p('M0 80L40 50H72L112 80Z', '#77858f').p('M0 0L40 20V50L0 80Z', '#a3b0b7').p('M112 0L72 20V50L112 80Z', '#8a98a0').p('M40 0H72V20H40Z', '#eef3f4').p('M12 20L26 26V60L12 70Z', '#3b6d92').p('M100 20L86 26V60L100 70Z', '#2c5677').p('M50 28H62V50H50Z', '#3b6d92').p('M44 4H68L64 10H48Z', '#ffffff'); },
    () => { p.p('M0 0H112V44H0Z', '#a9c9d6').p('M0 44H112V80H0Z', '#7f8c7a').p('M34 80L48 44H66L84 80Z', '#5c6a72'); let g = ''; for (let i = 0; i < 12; i++) g += `M${4 + i * 9.5} 20V58`; p.l(`${g}M0 24H112M0 54H112`, '#2d373e', 2.2).p('M30 14H36V62H30ZM80 14H86V62H80Z', '#20282e'); },
    () => { p.p('M0 0H112V80H0Z', '#8a98a0').p('M10 14H48V62H10ZM62 14H100V62H62Z', '#39434a').p('M66 20H96V62H66Z', '#e9eef0').l('M81 20V62', '#77858f', 2).p('M0 62H112V80H0Z', '#c4a24a', { o: 0.7 }); for (let i = 0; i < 5; i++) p.l(`M12 ${20 + i * 9}H46`, '#77858f', 1.6); },
    () => { p.p('M0 0H112V80H0Z', '#5c6a72').p('M0 80L46 40H66L112 80Z', '#a3b0b7'); for (let i = 0; i < 3; i++) p.l(`M0 ${8 + i * 24}L46 ${16 + i * 10}M112 ${8 + i * 24}L66 ${16 + i * 10}`, '#ea7a1e', 3).p(`M4 ${12 + i * 22}L20 ${14 + i * 17}V${26 + i * 15}L4 ${28 + i * 20}ZM108 ${12 + i * 22}L92 ${14 + i * 17}V${26 + i * 15}L108 ${28 + i * 20}Z`, '#c49255'); },
    () => { p.p('M0 0H112V80H0Z', '#b0a792').p('M0 62H112V80H0Z', '#6d675a').p('M38 8H76V64H38Z', '#4a3a2a').p('M42 12H72V64H42Z', '#8c6a43').e(66, 40, 2.4, 2.4, '#f0dfae').p('M88 22H100V38H88Z', '#d5392d').p('M8 30H28V46H8Z', '#eef3f4'); },
  ];
  for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { const [x, y] = [56 + k * 128, 50 + r * 112]; p.p(blok(x - 6, y - 6, 124, 100, 5), '#07090b').l(`M${x - 4} ${y - 5}H${x + 116}`, '#77858f', 1.6); p.v(blok(x, y, 112, 80, 3), 'none', () => { p.g(`translate(${x} ${y})`, () => { beeld[r * 3 + k](); p.p('M0 0H112V80H0Z', '#1f5f95', { o: 0.18 }).p('M0 0H70L20 80H0Z', '#ffffff', { o: 0.1 }).e(104, 8, 3, 3, '#ff5a4a'); }); }); }
});

/** A yellow safety cabinet with its left door open: back part, the shelf with a can below. The top shelf is at y 236. */
export const gevaarkast = teken('gevaarkast', (p) => {
  p.grond(280, 426, 178, 16);
  p.p('M176 54H424V424H176Z', p.lin(176, 0, 424, 0, [0, '#f6cd4e'], [1, '#c68f12'])).p('M424 54L440 66V416L424 424Z', '#8a5f08').p('M176 54L192 44H440L424 54Z', '#ffe28a').p('M440 44V66L424 54Z', '#a9760f');
  p.p('M196 76H404V402H196Z', '#1b2126').p('M214 94H388V384H214Z', p.lin(0, 94, 0, 384, [0, '#77858f'], [1, '#39434a'])).p('M196 76L214 94V384L196 402Z', '#59646c').p('M404 76L388 94V384L404 402Z', '#20282e').p('M196 402L214 384H388L404 402Z', '#8b98a1');
  p.p('M196 236H404L388 218H214Z', '#c4ced4').p('M196 236H404V250H196Z', p.lin(0, 236, 0, 250, [0, '#ffffff'], [1, '#77858f'])).p('M200 250H400V266H212Z', '#07090b', { o: 0.4 });
  const d = 'M318 320C318 312 324 308 332 308H366C374 308 378 312 378 320V394H318Z'; p.p(d, p.lin(318, 0, 378, 0, [0, '#6cb8ea'], [0.5, '#2a86c4'], [1, '#174b72'])).p('M336 296H360V310H336Z', '#20282e').p('M326 334H364V372H326Z', '#ffffff').p('M345 338L359 353L345 368L331 353Z', '#d5392d').p('M345 344L353 353L345 362L337 353Z', '#ffffff');
  const deur = 'M178 54L96 84V446L178 424Z'; p.p(deur, p.lin(96, 0, 178, 0, [0, '#ffe07a'], [1, '#d79e1c'])).p('M96 84L88 82V444L96 446Z', '#8a5f08').p('M166 78L110 98V424L166 408Z', 'none', { stroke: '#a9760f', sw: 3, o: 0.7 });
  p.p('M138 128L160 164L116 178Z', '#20282e').p('M138 138L153 163L123 172Z', '#f2b632').l('M138 146L138 159M138 165V166', '#20282e', 4); p.p('M106 240L120 236V292L106 296Z', '#20282e').p('M109 246L117 244V270L109 272Z', '#98a5ad').e(113, 283, 3, 4, '#c4ced4');
});
/** The red can with a flammable-goods label; its bottom at y 234. */
export const benzinekan = teken('benzinekan', (p) => {
  const d = 'M232 136C232 126 238 122 246 122H262L272 108H312C322 108 328 114 328 124V222C328 230 324 234 316 234H244C236 234 232 230 232 222Z';
  p.p(d, '#5c0e08', { t: 'translate(6 3)' }).p(d, p.lin(232, 110, 328, 234, [0, '#f58a7c'], [0.35, '#d5392d'], [1, '#8f1d14'])).p('M280 118H308C314 118 316 122 316 126H274Z', '#5c0e08').p('M240 104H266V124H240Z', p.lin(240, 0, 266, 0, [0, '#59646c'], [1, '#12181c'])).l('M247 106V122M254 106V122M261 106V122', '#8b98a1', 1.6).l('M240 140V222', '#ffffff', 4, { o: 0.5 });
  p.p('M280 142L314 178L280 214L246 178Z', '#ffffff').p('M280 150L306 178L280 206L254 178Z', '#20282e').p('M280 158C292 170 296 180 290 190C286 198 274 198 270 190C266 182 274 178 276 170C278 174 281 174 280 158Z', '#f2b632');
});

/** A white milk-like pack with a folded top, 104 wide, standing with its bottom at y 240. */
export const pakje = teken('pakje', (p) => {
  p.p('M284 158L306 146V228L284 242Z', '#98a5ad').p('M284 158L292 128L306 146Z', '#8f1d14').p('M184 158L196 128H292L284 158Z', p.lin(0, 128, 0, 158, [0, '#f58a7c'], [1, '#b32a1f'])).p('M194 112H292V130H196Z', p.lin(0, 112, 0, 130, [0, '#ffffff'], [1, '#c4ced4'])).l('M204 114V128M214 114V128M224 114V128M252 114V128M262 114V128M272 114V128M282 114V128', '#98a5ad', 1.6);
  p.p('M184 158H284V242H184Z', p.lin(184, 158, 284, 242, [0, '#ffffff'], [1, '#dfe5e8'])).p('M184 158H284V178H184Z', '#d5392d').p('M284 158L306 146V166L284 178Z', '#8f1d14').l('M198 196H246M198 210H232', '#59646c', 6).l('M198 226H224', '#8b98a1', 4); let s = ''; for (let i = 0; i < 9; i++) s += `M${250 + i * 3.4} 216V234`; p.l(s, '#20282e', 1.6);
});

/** A grey office bin seen from the side, upright round (240, 240), its mouth at the top; and a green wheeled container. */
export const prulbak = teken('prulbak', (p) => {
  const d = 'M130 116C160 134 320 134 350 116L322 362C300 376 180 376 158 362Z';
  p.e(240, 114, 112, 26, '#12181c').p(d, p.lin(130, 0, 350, 0, [0, '#8b98a1'], [0.3, '#c4ced4'], [0.55, '#77858f'], [1, '#2d373e'])).p('M154 330C180 344 300 344 326 330L322 362C300 376 180 376 158 362Z', '#20282e', { o: 0.4 }).l('M128 114C158 142 322 142 352 114', '#20282e', 12).l('M128 111C158 139 322 139 352 111', '#aab5bc', 5).l('M172 146L190 348', '#ffffff', 7, { o: 0.35 });
});
const bakD = 'M178 316H458L436 426H204Z';
export const bakAchter = teken('bak-achter', (p) => { p.grond(320, 432, 146, 12); p.p('M174 312L200 284H440L462 312Z', '#0f2e18').p('M200 284H440L432 312H208Z', p.lin(0, 284, 0, 312, [0, '#1f5a31'], [1, '#0a1f10'])); p.l('M174 312L200 284H440L462 312', '#4fa86b', 7); });
export const bakVoor = teken('bak-voor', (p) => {
  p.p(bakD, p.lin(178, 316, 458, 426, [0, '#4fa86b'], [0.4, '#2f8a4e'], [1, '#164526'])).l('M226 338L236 414M272 338L276 414M320 338V414M366 338L362 414M412 338L402 414', '#164526', 6, { o: 0.6 }).l('M231 338L241 414M277 338L281 414M325 338V414M371 338L367 414', '#8fd0a4', 2, { o: 0.7 });
  p.p('M166 308H470V328H166Z', p.lin(0, 308, 0, 328, [0, '#8fd0a4'], [0.4, '#3c9a5c'], [1, '#164526'])); for (const x of [222, 418]) p.e(x, 430, 13, 13, '#12181c').e(x, 430, 5, 5, '#98a5ad');
});

/** A green hill with a sandy path that winds up it, wider close by. */
export const heuvel = teken('heuvel', (p) => {
  const d = 'M0 440V396C90 392 150 368 206 322C262 274 306 226 356 200C384 188 404 190 418 200C446 222 470 262 480 292V440Z';
  p.p(d, p.lin(120, 200, 300, 440, [0, '#a5cf5c'], [0.45, '#6aa53a'], [1, '#33661f']));
  p.v(d, 'none', () => { p.p('M418 200C446 222 470 262 480 292V440H372C420 360 436 270 418 200Z', '#1f4a14', { o: 0.35 }).p('M0 440C70 424 160 402 216 352C274 298 318 240 372 206L384 210C340 254 306 316 252 372C222 404 190 424 160 440Z', p.lin(60, 440, 380, 210, [0, '#d9b071'], [1, '#f3dfb3'])).l('M4 436C70 422 160 400 216 350C274 296 318 240 372 206', '#8a6a34', 3, { o: 0.6 }); for (let i = 0; i < 60; i++) { const x = (i * 71) % 480; const y = 250 + ((i * 43) % 186); p.l(`M${x} ${y}L${x - 3} ${y - 9}M${x} ${y}L${x + 4} ${y - 8}`, i % 2 ? '#2c5a1a' : '#c4e08a', 1.8, { o: 0.5 }); } });
  p.l('M0 396C90 392 150 368 206 322C262 274 306 226 356 200C384 188 404 190 418 200', '#d3ec9e', 4, { o: 0.7 });
});

/** A beard under a fine white hair net: it runs along the jaw from ear to ear and round the chin, below the mouth; a fine mesh, elastic loops to the ears. */
export const baardnet = teken('baardnet', (p) => {
  const d = 'M168 222C178 252 188 280 208 296C228 308 262 308 280 294C296 278 304 252 310 218C318 262 312 306 292 332C272 352 218 354 198 334C174 308 164 266 168 222Z';
  p.p('M176 232C184 258 192 284 210 298C230 310 260 310 278 296C294 280 300 256 304 232C308 270 302 304 284 324C266 340 224 342 206 326C186 306 178 270 176 232Z', p.lin(176, 230, 300, 340, [0, '#e6eaec'], [0.5, '#b9c3c9'], [1, '#7c8a93']));
  let h = ''; for (let i = 0; i < 13; i++) h += `M${198 + i * 7.4} ${290 + Math.sin(i / 3.8) * 14}C${199 + i * 7} 306 ${206 + i * 6} 322 ${210 + i * 5.6} ${328 + Math.sin(i / 3.8) * 8}`; p.l(h, '#66747d', 1.8, { o: 0.5 });
  p.p(d, '#ffffff', { o: 0.42 }); p.v(d, 'none', () => { let m = ''; for (let i = -12; i < 24; i++) m += `M${150 + i * 11} 210C${170 + i * 11} 250 ${190 + i * 10} 300 ${220 + i * 10} 360M${330 - i * 11} 210C${312 - i * 11} 250 ${292 - i * 10} 300 ${262 - i * 10} 360`; p.l(m, '#ffffff', 1.8, { o: 0.9 }).l(m, '#5f8ea6', 0.9, { o: 0.6 }); });
  p.l(d, '#7fa3b5', 5).l(d, '#ffffff', 3); p.l('M168 224C162 212 162 202 166 192', '#ffffff', 4).l('M170 224C165 212 165 203 169 194', '#8aa9b8', 1.2);
});
