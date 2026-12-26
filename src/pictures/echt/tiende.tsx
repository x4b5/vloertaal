import type { ReactNode } from 'react';
import { BustBody } from '../bustBody';
import { JAS, VreemdeKop } from '../leven/vreemde';
import { blok, teken, tint, type Teken } from './teken';

/** The weaker pictures of the review of 26 December 2026, group 7: clothes, tools and a wet floor with their real shape. */

const kans = (i: number) => { const x = Math.sin(i * 91.7 + 4.1) * 24634.6345; return x - Math.floor(x); };

/** A lab coat on its hanger: lapels, folds in the sleeves, three pockets, safety glasses in the breast pocket. */
export const labjas = teken('labjas', (p) => {
  p.l('M240 66C240 44 268 44 266 26C264 10 236 12 236 28', '#6d7a83', 7).l('M150 108L240 68L330 108', '#a9773c', 12).l('M152 105L240 66L328 105', '#d9ab6c', 4);
  const mouw = (s: number) => {
    const x = (v: number) => 240 + s * v;
    const d = `M${x(92)} 104C${x(124)} 112 ${x(136)} 134 ${x(142)} 170C${x(150)} 226 ${x(158)} 286 ${x(160)} 344C${x(142)} 354 ${x(122)} 354 ${x(106)} 346L${x(88)} 190Z`;
    p.p(d, s < 0 ? p.lin(80, 0, 150, 0, [0, '#cfdadf'], [0.4, '#ffffff'], [1, '#bccad1']) : p.lin(330, 0, 400, 0, [0, '#dfe7eb'], [0.5, '#c3d0d7'], [1, '#8fa1ab']), { stroke: '#8b9ca6', sw: 2.4 });
    p.l(`M${x(108)} 330C${x(124)} 338 ${x(142)} 338 ${x(159)} 330M${x(100)} 200C${x(116)} 214 ${x(130)} 214 ${x(142)} 204M${x(104)} 236C${x(118)} 246 ${x(134)} 244 ${x(146)} 236`, '#8b9ca6', 2.6, { o: 0.65 });
  };
  mouw(-1); mouw(1);
  const lijf = 'M190 92C164 98 148 104 138 114C146 200 140 320 130 430C170 444 206 446 240 442C274 446 310 444 350 430C340 320 334 200 342 114C332 104 316 98 290 92L240 150Z';
  p.v(lijf, p.lin(130, 0, 350, 0, [0, '#dbe5ea'], [0.25, '#ffffff'], [0.62, '#f3f7f9'], [1, '#b3c2ca']), () => {
    p.p('M190 92L240 150L290 92L282 80H198Z', '#8fa1ab').l('M176 250C170 320 172 380 164 436M308 250C312 320 306 380 316 436M268 300C262 350 270 400 262 444', '#9fb0b9', 5, { o: 0.45 });
    p.l('M247 160V446', '#8b9ca6', 2.6).l('M251 160V446', '#ffffff', 2);
  }).p(lijf, 'none', { stroke: '#8b9ca6', sw: 2.6 });
  // Collar and lapels
  p.p('M192 86L206 78L246 158L232 196L186 142L198 130L176 112Z', p.lin(176, 90, 246, 190, [0, '#ffffff'], [1, '#d5e0e6']), { stroke: '#8b9ca6', sw: 2.4 }).p('M288 86L274 78L246 158L250 196L296 142L284 130L306 112Z', p.lin(306, 90, 246, 190, [0, '#e6eef2'], [1, '#bccad1']), { stroke: '#8b9ca6', sw: 2.4 });
  for (const y of [222, 276, 330, 384]) p.e(237, y, 6.4, 6.4, '#8b9ca6').e(236.5, y - 0.8, 5.2, 5.2, '#f4f8fa').e(236.5, y - 0.8, 1.4, 1.4, '#6d7a83');
  for (const [x, y, w, h] of [[160, 318, 56, 64], [266, 318, 58, 64], [274, 190, 48, 48]]) p.p(`M${x} ${y}H${x + w}V${y + h - 8}L${x + w - 8} ${y + h}H${x + 8}L${x} ${y + h - 8}Z`, p.lin(x, y, x + w, y + h, [0, '#ffffff'], [1, '#d0dce2']), { stroke: '#8b9ca6', sw: 2.2 }).l(`M${x + 2} ${y + 9}H${x + w - 2}`, '#a9b9c2', 1.6);
  p.l('M283 192V172M283 178C290 168 296 168 300 176', '#2b343a', 3).p('M284 172H302C304 182 298 190 292 190S284 184 284 172Z', '#bfe6f8', { o: 0.8, stroke: '#2b343a', sw: 2.4 }).l('M308 194V168', '#2f78b7', 5);
});

/** A knitted hat: the ribs run together at the crown, the cuff is turned up. */
export const muts = teken('gebreidemuts', (p) => {
  p.grond(240, 420, 180, 13, 0.35);
  const bol = 'M82 318C70 190 142 92 240 90C338 92 410 190 398 318C360 340 120 340 82 318Z';
  p.v(bol, p.lin(82, 0, 398, 0, [0, '#1f3553'], [0.32, '#4a73a6'], [0.6, '#345a8a'], [1, '#14243b']), () => {
    for (let i = -7; i <= 7; i++) {
      const x = 240 + i * 23.500;
      const d = `M${x} 338C${x - i * 1.4} 240 ${240 + i * 13} 150 ${240 + i * 2} 94`;
      p.l(d, '#101d30', 6, { o: 0.5 }).l(d, '#7fa3d0', 2.4, { o: 0.4, t: 'translate(-6 0)' });
    }
    for (let y = 120; y < 320; y += 11) { let d = ''; for (let i = -7; i < 7; i++) { const k = Math.min(1, Math.sqrt((y - 88) / 200)); const x = 240 + (i * 23.5 + 12) * k; d += `M${(x - 6 * k).toFixed(1)} ${y}l${(6 * k).toFixed(1)} 6l${(6 * k).toFixed(1)} -6`; } p.l(d, '#a9c4e6', 1.7, { o: 0.3 }); }
  });
  const rand = 'M66 306C120 330 360 330 414 306C424 336 424 372 414 398C360 424 120 424 66 398C56 372 56 336 66 306Z';
  p.p(rand, '#0f1b2d', { t: 'translate(0 5)' }).v(rand, p.lin(60, 0, 420, 0, [0, '#28446b'], [0.32, '#5a86bd'], [0.6, '#3f6aa0'], [1, '#182b47']), () => {
    for (let i = 0; i <= 26; i++) { const x = 60 + i * 13.900; const b = 24 * (1 - Math.pow((x - 240) / 180, 2)); p.l(`M${x.toFixed(1)} ${(304 + b * 0.7).toFixed(1)}V${(396 + b).toFixed(1)}`, '#101d30', 4, { o: 0.45 }); }
    p.p('M58 340C120 366 360 366 422 340V364C360 390 120 390 58 364Z', p.lin(60, 0, 420, 0, [0, '#8d99a1'], [0.35, '#ffffff'], [0.65, '#cdd6db'], [1, '#76838b'])).l('M58 341C120 367 360 367 422 341M58 363C120 389 360 389 422 363', '#e8b423', 3);
  });
});

/** A wet tiled floor that shines, with the folding sign for a slippery floor on it. */
export const natteVloer = teken('nattevloer', (p) => {
  const vloer = 'M70 236H410L474 436H6Z';
  p.v(vloer, p.lin(0, 236, 0, 436, [0, '#b9c6cd'], [1, '#e2eaee']), () => {
    p.l('M155 236L118 436M240 236V436M325 236L362 436M54 288H426M34 350H446', '#93a3ac', 3);
    const nat = 'M96 300C120 268 200 262 260 272C330 258 420 280 426 318C452 356 400 392 330 388C270 412 170 412 130 388C70 384 60 330 96 300Z';
    p.p(nat, p.lin(0, 262, 0, 410, [0, '#8fcdeb'], [1, '#4f9fcb']), { o: 0.62 }).p(nat, 'none', { stroke: '#ffffff', sw: 3, o: 0.8 });
    p.p('M216 372L250 372L262 402H206Z', '#e8b423', { o: 0.4 }).p('M120 318C150 300 190 300 214 308C180 312 150 320 126 334Z', '#ffffff', { o: 0.8 }).p('M330 352C360 346 384 336 398 322C402 344 372 362 338 366Z', '#ffffff', { o: 0.65 });
  });
  // The sign: the back leg, then the front panel with its warning
  p.p('M206 96H282L330 350H306L268 112H214Z', '#a87a0c').p('M306 350H332V358H306Z', '#39434a');
  p.p('M196 88C196 80 202 76 210 76H270C278 76 284 80 284 88L316 366H164Z', p.lin(164, 76, 316, 366, [0, '#ffd84a'], [0.6, '#f3b913'], [1, '#c98f05'])).p('M222 62H258V80H222Z', '#2b343a').l('M202 90L174 350', '#fff1b0', 5, { o: 0.8 });
  p.p('M164 366H190V374H163ZM290 366H316L317 374H290Z', '#39434a');
  p.p('M240 116L292 206H188Z', '#14181b').p('M240 132L278 198H202Z', '#ffd02a');
  p.e(231, 156, 6.4, 6.4, '#14181b').l('M233 165L246 178L262 174M246 178L238 188L252 193M236 168L222 176', '#14181b', 6.4).l('M214 194H234', '#14181b', 3);
  for (const [y, w] of [[232, 76], [252, 92], [272, 64]]) p.l(`M${240 - w / 2} ${y}H${240 + w / 2}`, '#14181b', 7);
  for (const [x, y, s] of [[70, 178, 1.1], [116, 128, 0.8], [386, 150, 1], [420, 214, 0.8]]) p.g(`translate(${x} ${y}) scale(${s})`, () => p.p('M0 -30C12 -12 20 0 20 12C20 24 11 32 0 32S-20 24 -20 12C-20 0 -12 -12 0 -30Z', p.rad(-6, 4, 26, 34, [0, '#cdefff'], [0.5, '#4fb0e2'], [1, '#1a6fa6'])).e(-8, 12, 4, 7, '#ffffff', { o: 0.8 }));
});

/** The side of a car: doors, windows, a handle. Then a deep scratch in its paint. */
export const autozij = teken('autozij', (p) => {
  const lijf = 'M12 236C120 222 360 220 468 232V414C360 424 120 424 12 414Z';
  p.v('M12 60H468V424H12Z', 'none', () => {
    p.p('M60 232L128 84C240 70 360 72 436 84L468 232Z', '#2b343a').p('M88 226L144 100C190 94 230 92 262 92V224Z', p.lin(90, 90, 260, 230, [0, '#dff2fa'], [0.5, '#8fb4c6'], [1, '#3e6072'])).p('M280 92C330 92 380 94 418 100L444 226H280Z', p.lin(280, 90, 440, 230, [0, '#b9d6e3'], [0.6, '#5f879a'], [1, '#2f4c5b'])).p('M118 226L172 97H206L152 226Z', '#ffffff', { o: 0.35 });
    p.p(lijf, p.lin(0, 222, 0, 424, [0, '#7cbcf0'], [0.14, '#2f82c8'], [0.55, '#1f66a6'], [1, '#0f3357']));
    p.l('M12 262C120 250 360 248 468 258', '#c4e3fa', 5, { o: 0.8 }).l('M12 372C120 382 360 382 468 372', '#0b2540', 4, { o: 0.7 });
    p.l('M84 230V414M270 224V420M452 232V414', '#0a2038', 5).l('M89 232V412M275 226V418', '#7cbcf0', 2, { o: 0.7 });
    p.p(blok(196, 272, 58, 16, 8), '#0a2038').p(blok(194, 268, 58, 15, 7), p.lin(0, 268, 0, 283, [0, '#ffffff'], [0.5, '#aab6bd'], [1, '#59656d']));
  });
});
export const krasplek = teken('krasplek', (p) => {
  const kras = 'M96 362C130 350 158 346 186 334C214 324 236 312 262 306C296 296 322 286 346 280C366 274 384 266 398 262';
  p.l(kras, '#0a2038', 9, { o: 0.5, t: 'translate(1 4)' }).l(kras, '#eef2f4', 5.4).l(kras, '#8d99a1', 1.8, { t: 'translate(0 1)' });
  p.l('M140 366C170 356 200 348 232 336M226 338L250 330M300 312C326 306 350 298 374 290M206 316C226 310 242 304 256 300', '#dfe6ea', 2.4);
  for (let i = 0; i < 14; i++) p.p(`M${120 + i * 19} ${355 - i * 6.400 + (kans(i) * 12 - 6)}l5 -2l1 4Z`, '#dfe6ea', { o: 0.85 });
});

/** A chest with a changing mat: panelled drawers, legs, a soft mat with raised edges, folded cloths. */
export const commode = teken('commode', (p) => {
  p.grond(246, 434, 200, 14, 0.4);
  for (const [x, y] of [[62, 400], [330, 400], [418, 368]]) p.p(`M${x} ${y}H${x + 20}L${x + 15} ${y + 36}H${x + 5}Z`, '#8a5a30');
  p.p('M358 206L444 158V372L358 412Z', p.lin(358, 0, 444, 0, [0, '#c58d52'], [1, '#8a5a30'])).p(blok(48, 206, 312, 206, 3), p.lin(48, 206, 360, 412, [0, '#f0c891'], [1, '#d29d61']));
  for (const y of [220, 284, 348]) {
    p.p(blok(62, y, 284, 54, 3), '#9c6a38').p(blok(62, y, 282, 51, 3), p.lin(62, y, 344, y + 51, [0, '#fbe0b8'], [1, '#e2b277'])).l(`M66 ${y + 3}H340`, '#fff4de', 2.4);
    for (const x of [132, 270]) p.p(blok(x - 21, y + 21, 42, 8, 4), '#59656d').p(blok(x - 21, y + 19, 42, 6, 3), '#dfe6ea');
  }
  p.p('M36 194L128 146H456L366 194Z', '#e8bd84').p('M36 194H366V207H36Z', '#b98049').p('M366 194L456 146V159L366 207Z', '#8a5a30');
  // The mat
  p.p('M62 184C60 176 66 170 74 166L130 138C138 134 146 132 156 132H312C320 132 322 138 316 142L256 176C246 182 238 186 228 188H76C68 188 64 188 62 184Z', '#3f8f78').p('M62 178C60 170 66 164 74 160L130 132C138 128 146 126 156 126H312C320 126 322 132 316 136L256 170C246 176 238 180 228 182H76C68 182 64 182 62 178Z', p.lin(62, 126, 320, 182, [0, '#a9e2cd'], [1, '#6cbfa4']));
  p.p('M100 168L148 143C152 141 156 140 162 140H282L236 166C232 168 228 169 224 169Z', p.lin(100, 140, 282, 169, [0, '#dff6ec'], [1, '#a4dcc8']));
  for (const [x, y] of [[138, 158], [172, 150], [206, 158], [240, 150]]) p.l(`M${x} ${y}l4 -5l4 5l-4 4Z`, '#6cbfa4', 2.4);
  // Folded cloths and a bottle
  for (const [i, c] of [[0, '#f4f7f8'], [1, '#bfe0f2'], [2, '#ffffff']] as const) { const y = 164 - i * 15; p.p(`M326 ${y}C326 ${y - 6} 330 ${y - 8} 336 ${y - 9}H396C402 ${y - 8} 404 ${y - 2} 402 ${y + 5}H334C328 ${y + 5} 326 ${y + 4} 326 ${y}Z`, p.lin(0, y - 9, 0, y + 6, [0, c], [1, tint(c, -0.22)])).l(`M332 ${y - 2}H400`, '#8fa1ab', 1.4, { o: 0.7 }); }
  p.p('M412 116C412 108 432 108 432 116V160H412Z', p.lin(412, 0, 432, 0, [0, '#ffe08a'], [1, '#d99a1f'])).p(blok(416, 98, 12, 12, 3), '#ffffff').p(blok(412, 128, 20, 18), '#ffffff');
});

/** Safety glasses, seen a little from the side: clear lenses with side shields, both arms going back. */
export const veiligheidsbril = teken('veiligheidsbrilschuin', (p) => {
  p.grond(250, 372, 170, 11, 0.28);
  p.l('M414 196C424 150 410 120 384 104', '#14181b', 13).l('M412 192C420 152 406 126 382 110', '#5d6a73', 4);
  p.l('M78 214C60 160 76 118 150 98C178 92 186 100 182 118', '#14181b', 15).l('M76 208C62 160 80 124 150 104', '#6b777f', 5);
  p.p('M56 208L84 200L98 316C80 310 62 290 58 262Z', p.lin(56, 200, 98, 316, [0, '#dff5ff'], [1, '#86bcd6']), { o: 0.75, stroke: '#4a7f9a', sw: 3 });
  const glas = 'M82 206C160 188 330 184 416 194C428 232 420 284 396 304C366 324 312 322 288 302C274 290 270 268 254 266S234 292 220 306C190 328 132 332 106 316C84 300 76 246 82 206Z';
  p.p(glas, '#1f4a60', { t: 'translate(3 7)', o: 0.35 }).v(glas, p.lin(82, 190, 416, 320, [0, '#eefaff'], [0.45, '#bfe4f5'], [1, '#7db6d2']), () => {
    p.p('M120 320L190 190H236L166 330ZM330 320L372 190H392L352 322Z', '#ffffff', { o: 0.6 });
  }).p(glas, 'none', { stroke: '#3d728c', sw: 5 });
  p.p('M74 210C160 184 334 180 424 194L426 214C334 200 162 204 78 230Z', p.lin(74, 0, 426, 0, [0, '#ffd84a'], [0.5, '#f0b41a'], [1, '#b87d05'])).l('M84 212C164 190 330 186 414 198', '#fff1b0', 4, { o: 0.8 });
  p.p('M244 268C248 260 262 260 266 268L274 290C268 284 262 280 255 280S242 286 238 292Z', '#39434a', { o: 0.85 });
});

/** A folded scarf: thin layers, the soft fold at the left, fringe along the front edge. In a box of 200 x 90. */
export const gevouwenDoek = teken('gevouwendoek', (p) => {
  p.grond(102, 84, 92, 7, 0.35);
  for (let i = 0; i < 4; i++) {
    const y = 74 - i * 13;
    p.p(`M16 ${y - 5}C8 ${y - 4} 8 ${y + 8} 18 ${y + 8}H176C184 ${y + 6} 184 ${y - 5} 178 ${y - 7}Z`, p.lin(8, 0, 184, 0, [0, '#8a55b8'], [0.4, '#a678d2'], [1, '#5f348a'])).l(`M18 ${y + 7}H176`, '#3f2060', 2.4, { o: 0.7 });
  }
  p.p('M16 28L52 6H192L178 28Z', p.lin(16, 6, 192, 28, [0, '#c39ae6'], [1, '#8a55b8'])).p('M178 28L192 6C196 24 194 48 184 76L178 82Z', '#5f348a').l('M62 11C84 14 96 20 100 27M128 9C140 14 146 20 148 27', '#6f42a0', 2.4, { o: 0.6 });
  p.l('M22 25H174', '#e2c8f5', 2.4, { o: 0.8 });
  let f = ''; for (let i = 0; i < 24; i++) f += `M${20 + i * 6.7} 42l${(kans(i) * 3 - 1.5).toFixed(1)} 11`; p.l(f, '#d9b9f0', 2.2);
});

/** A cloth spread out under a hand on a worktop: folds that run out from the hand. In the 480 box. */
export const poetsdoek = teken('poetsdoek', (p) => {
  const d = 'M118 318C124 296 150 286 172 272C196 250 236 236 270 244C300 240 334 254 340 278C352 296 356 316 346 334C326 348 300 344 280 352C250 366 214 352 190 356C160 362 128 350 118 318Z';
  p.p(d, '#22303a', { o: 0.35, t: 'translate(4 9)' }).v(d, p.lin(118, 240, 350, 356, [0, '#f4d35e'], [0.5, '#eab92c'], [1, '#b98411']), () => {
    p.l('M230 268C200 286 170 300 128 316M242 276C222 306 206 330 196 356M264 278C270 306 280 330 284 354M282 270C306 284 326 304 344 326', '#9a6c08', 6, { o: 0.45 }).l('M224 264C194 282 164 296 124 310M258 278C262 306 272 330 276 352M288 266C312 280 332 298 348 318', '#fff0b0', 3, { o: 0.8 });
    let s = ''; for (let i = 0; i < 24; i++) s += `M${110 + i * 11} 236V360`; p.l(s, '#a87a12', 0.9, { o: 0.4 });
  });
});

/** Two paving stones with sand in the joint, where a weed grows out. */
export const stoeptegels = teken('stoeptegels', (p) => {
  p.grond(240, 420, 214, 14, 0.35);
  p.p('M208 368L236 292H276L254 368V400H208Z', p.lin(0, 292, 0, 400, [0, '#c9a56c'], [1, '#8a6434']));
  for (let i = 0; i < 60; i++) p.e(212 + kans(i) * 52, 300 + kans(i + 60) * 96, 1.8, 1.4, i % 2 ? '#f0d9a8' : '#6b4a22');
  for (const [d, v] of [['M34 368L92 292H236L208 368Z', 'M34 368H208V400H34Z'], ['M254 368L276 292H446L414 368Z', 'M254 368H414V400H254Z']]) {
    p.p(v, p.lin(0, 368, 0, 400, [0, '#a3a7a4'], [1, '#6f7370'])).v(d, p.lin(0, 292, 0, 368, [0, '#b9bdb9'], [1, '#d9dcd8']), () => { for (let i = 0; i < 120; i++) p.e(34 + kans(i + 9) * 410, 292 + kans(i + 200) * 76, 1.8, 1.1, i % 2 ? '#8b908c' : '#f2f4f1', { o: 0.8 }); });
  }
  p.p('M414 368L446 292V322L414 400Z', '#5d615e');
});

/** The fork and the knife beside a plate, lying on the table: steel, with tines and a blade. */
export const bestek = teken('bestekplat', (p) => {
  const staal = (x: number) => p.lin(x - 12, 0, x + 12, 0, [0, '#f7f9fa'], [0.5, '#b4bfc6'], [1, '#69767e']);
  p.p('M20 206H25V240H29V206H34V240H38V206H43V240H47V206H52V246C52 262 44 268 41 274L43 372C43 380 29 380 29 372L31 274C28 268 20 262 20 246Z', staal(36), { stroke: '#69767e', sw: 1.4 });
  p.p('M434 204C450 208 458 226 458 252V286H444L446 372C446 380 432 380 432 372Z', staal(444), { stroke: '#69767e', sw: 1.4 }).l('M438 214V280', '#ffffff', 2.4);
});

/**
 * Someone who smokes: a stranger in a grey jumper, never one of the cast, because they set the example
 * (Xavier, 26 December 2026). `hold` is what is between the fingers, its end between the lips at (0, 0).
 */
export const roker = (hold: ReactNode) => (
  <BustBody
    who="henk" trui={JAS} x={46} y={120} scale={0.84} kop={(look) => <VreemdeKop look={look} expr="neutral" gaze={[0.6, 0.3]} />}
    reach={[{ side: 'r', pose: 'pinch', x: 71, y: 93, rotate: -6, scale: 0.62, elbow: [92, 118], hold: <g transform="translate(50.500 71.800) rotate(-1)">{hold}</g> }]}
  />
);

/** A slim e-cigarette, its mouthpiece at (0, 0), lying to the right. */
export const vape = teken('vape', (p) => {
  p.p('M0 -5H26L34 -10V10L26 5H0Z', '#14181b').p(blok(34, -11, 128, 22, 6), p.lin(0, -11, 0, 11, [0, '#8d99a1'], [0.35, '#2f3a42'], [1, '#0f1316'])).p(blok(44, -7, 34, 14, 3), p.lin(0, -7, 0, 7, [0, '#e3a7f0'], [1, '#8a3fa6'])).e(102, 0, 4, 4, '#6fe0ff').l('M86 -7H154', '#c5ced4', 2, { o: 0.6 }).p(blok(158, -11, 6, 22, 2), '#6d7a83');
});

/** The hose of a tyre pressure gauge, from the valve in the wheel to the gauge. */
export const meterslang = teken('meterslang', (p) => {
  p.l('M166 226C150 160 210 90 300 128', '#0f1316', 13).l('M163 222C150 164 208 96 298 124', '#5d6a73', 4, { o: 0.8 });
  p.g('translate(166 232) rotate(12)', () => p.p(blok(-10, -26, 20, 34, 4), p.lin(-10, 0, 10, 0, [0, '#ffe9a0'], [0.5, '#d9a52c'], [1, '#8f6210'])).p(blok(-6, 6, 12, 16, 2), '#39434a'));
});

/** A drip line: a thin tube across the soil, with a small dripper pushed onto a side tube at the root of the plant. The plant stands in a pot. */
export const druppelpot = teken('druppelpot', (p) => {
  p.grond(230, 428, 150, 15, 0.4);
  p.p('M92 292H366L336 414C334 424 326 430 316 430H142C132 430 124 424 122 414Z', p.lin(92, 0, 366, 0, [0, '#4a545b'], [0.3, '#2f383e'], [1, '#0f1316'])).l('M112 300L138 416', '#8d99a1', 5, { o: 0.4 });
  p.e(229, 290, 146, 26, '#14181b').e(229, 287, 146, 26, p.lin(83, 0, 375, 0, [0, '#6d7a83'], [1, '#2b343a'])).e(229, 290, 132, 21, '#4a2e17');
  for (let i = 0; i < 90; i++) { const a = kans(i) * 6.28; const s = Math.sqrt(kans(i + 90)); p.e(229 + Math.cos(a) * 124 * s, 290 + Math.sin(a) * 17 * s, 5, 2.6, i % 3 ? '#6b4526' : '#2c1909'); }
  p.e(290, 297, 48, 9, '#1c0f05', { o: 0.75 });
  p.g('translate(206 440) scale(1.3)', () => jongePlant(p, 2));
});
export const druppelslang = teken('druppelslang', (p) => {
  p.l('M476 250C420 262 396 250 384 222C368 178 330 184 318 214', '#0f1316', 15).l('M474 246C420 257 400 246 388 219C371 172 326 180 314 212', '#6d7a83', 4, { o: 0.75 });
  p.g('translate(316 222) rotate(14)', () => p.p(blok(-15, -14, 30, 26, 5), p.lin(-15, 0, 15, 0, [0, '#ff9a6b'], [0.5, '#d9481f'], [1, '#8c2a10'])).p('M-9 12H9L5 32H-5Z', '#39434a').l('M-10 -8V6', '#ffd9c7', 3)).l('M330 250L336 300', '#5d6a73', 6);
});
export const druppeltje = teken('druppeltje', (p) => p.p('M304 256C312 270 316 277 316 283A12 12 0 0 1 292 283C292 277 296 270 304 256Z', p.rad(300, 280, 13, 16, [0, '#cdefff'], [0.5, '#4fb0e2'], [1, '#1a6fa6'])).e(299, 282, 2.4, 4.4, '#ffffff', { o: 0.9 }));

/** Ice cream in a glass: scoops with a torn edge, sauce that runs down, a rolled wafer. */
export const ijscoupe = teken('ijscoupe', (p) => {
  p.grond(240, 372, 104, 12, 0.35);
  p.p('M230 286H250L254 350H226Z', p.lin(226, 0, 254, 0, [0, '#ffffff'], [0.5, '#b9d3df'], [1, '#e6f3f9'])).e(240, 360, 80, 15, '#8fb0bf').e(240, 356, 80, 14, p.lin(160, 0, 320, 0, [0, '#ffffff'], [0.5, '#cfe2ea'], [1, '#a4c2cf']));
  p.g('translate(330 128) rotate(32)', () => { p.p(blok(-15, -84, 30, 150, 8), p.lin(-15, 0, 15, 0, [0, '#f5d79f'], [0.5, '#d9a75c'], [1, '#94602c'])); for (let y = -76; y < 60; y += 18) p.l(`M-15 ${y + 14}L15 ${y}`, '#8a5626', 3, { o: 0.7 }); p.e(0, -84, 15, 5, '#7c4f28'); });
  const bol = (x: number, y: number, r: number, l: string, m: string, d: string, i: number) => {
    let rand = `M${x - r} ${y}C${x - r} ${y - r * 1.32} ${x + r} ${y - r * 1.32} ${x + r} ${y}`;
    for (let k = 0; k < 7; k++) { const a = x + r - ((k + 1) * 2 * r) / 7; rand += `Q${(a + r / 7).toFixed(1)} ${(y + 14 + kans(i + k) * 14).toFixed(1)} ${a.toFixed(1)} ${(y + kans(i + k + 9) * 6).toFixed(1)}`; }
    p.v(rand + 'Z', p.rad(x - r * 0.35, y - r * 0.55, r * 1.5, r * 1.5, [0, l], [0.5, m], [1, d]), () => {
      for (let k = 0; k < 9; k++) { const yy = y - r * 0.8 + k * r * 0.2; p.l(`M${x - r} ${yy + 8}C${x - r * 0.4} ${yy - 8 + kans(i + k * 3) * 8} ${x + r * 0.3} ${yy + 6} ${x + r} ${yy - 4}`, k % 2 ? l : d, 2.2, { o: 0.4 }); }
      for (let k = 0; k < 16; k++) p.e(x - r + kans(i + k * 5) * 2 * r, y - r + kans(i + k * 7) * r * 1.1, 2.4, 1.6, d, { o: 0.5 });
    });
  };
  bol(178, 214, 60, '#ffc4c8', '#ec7f8b', '#b8434f', 3); bol(304, 214, 60, '#a8714a', '#6f4123', '#3a1e0c', 40); bol(240, 186, 64, '#fffdf2', '#f7e8bf', '#d3b877', 80);
  p.p('M184 160C190 112 288 110 298 160C300 176 290 182 286 170C282 190 268 194 264 172C258 206 240 204 240 172C232 186 220 182 218 168C210 186 188 184 184 160Z', p.lin(184, 116, 298, 200, [0, '#8a5230'], [0.5, '#4f2a13'], [1, '#2b1405'])).l('M204 144C214 128 236 124 252 126', '#d9a883', 5, { o: 0.7 });
  p.p('M116 214H364C360 262 316 292 240 292S120 262 116 214Z', p.lin(116, 0, 364, 0, [0, '#eaf7fd'], [0.4, '#bfe0ee'], [1, '#86b6cb']), { o: 0.6, stroke: '#6fa0b6', sw: 3 }).l('M136 228C144 256 170 272 200 280', '#ffffff', 7, { o: 0.9 }).l('M118 215H362', '#ffffff', 4, { o: 0.9 });
});

/** A bar of steel, red to white hot at its end, held in a smith's tongs over an anvil. */
export const gloeistaaf = teken('gloeistaaf', (p) => {
  p.grond(226, 436, 150, 13, 0.4);
  p.p('M154 330H300L322 432H132Z', p.lin(132, 0, 322, 0, [0, '#8a5a34'], [0.4, '#6b4322'], [1, '#33200f'])).l('M176 336L160 430M230 334V432M280 336L294 430', '#2c1909', 3, { o: 0.5 });
  const a = 'M20 250C70 246 90 236 112 232H362V262C330 268 306 280 300 306C300 322 316 330 330 336V350H128V336C146 330 160 322 160 306C156 282 104 286 20 250Z';
  p.p(a, p.lin(0, 232, 0, 350, [0, '#8d99a1'], [0.2, '#59656d'], [1, '#1c2429'])).p('M112 232H362V242H100Z', '#c5ced4').l('M24 250C70 247 92 238 112 234', '#dfe6ea', 3);
  p.gloed(182, 206, 170, 90, '#ff7a1c', 0.55);
  const s = 'M96 200L330 196V224L96 230Z';
  p.p('M96 200L112 190L344 186L330 196Z', p.lin(96, 0, 340, 0, [0, '#fffbe6'], [0.35, '#ffe27a'], [0.62, '#ff9a2b'], [0.82, '#a8321a'], [1, '#4a3a38'])).p(s, p.lin(96, 0, 330, 0, [0, '#fff3b8'], [0.3, '#ffc545'], [0.58, '#f2641c'], [0.8, '#8d1f10'], [1, '#39302f']));
  p.gloed(130, 208, 74, 28, '#ffffff', 0.7);
  const tang = (d: string) => p.l(d, '#14181b', 17).l(d, '#59656d', 11).l(d, '#aab6bd', 3, { t: 'translate(-1 -3)', o: 0.8 });
  tang('M288 186C316 172 340 178 362 194L472 238'); tang('M288 232C318 244 342 226 362 194L468 148');
  p.e(362, 196, 13, 13, '#14181b').e(361, 194, 10, 10, '#8d99a1').e(358, 191, 3.6, 3.6, '#ffffff');
  for (const [x, y] of [[88, 168], [60, 214], [128, 150], [186, 160], [46, 184]]) p.e(x, y, 3.6, 3.6, '#ffb347');
});

/** The heap in a parts bin: bolts with their thread, nuts and washers lying over each other. In the 480 box. */
export const onderdelen = teken('onderdelen', (p) => {
  const st = (y0: number, y1: number) => p.lin(0, y0, 0, y1, [0, '#ffffff'], [0.4, '#b4bfc6'], [1, '#59656d']);
  const bout = (x: number, y: number, h: number, s: number) => p.g(`translate(${x} ${y}) rotate(${h}) scale(${s})`, () => {
    p.p(blok(-4, -9, 92, 18, 3), st(-9, 9), { stroke: '#2b343a', sw: 2 }); let d = ''; for (let i = 0; i < 9; i++) d += `M${26 + i * 7} -9L${22 + i * 7} 9`; p.l(d, '#39434a', 2.2);
    p.p('M-26 -19H-6L-3 -14V14L-6 19H-26L-29 12V-12Z', st(-19, 19), { stroke: '#2b343a', sw: 2 }).l('M-28 -6H-4M-28 7H-4', '#39434a', 1.6, { o: 0.6 });
  });
  const moer = (x: number, y: number, h: number, s: number) => p.g(`translate(${x} ${y}) rotate(${h}) scale(${s} ${s * 0.82})`, () => p.p('M-24 0L-12 -21H12L24 0L12 21H-12Z', '#39434a', { t: 'translate(0 9)' }).p('M-24 0L-12 -21H12L24 0L12 21H-12Z', p.lin(-24, -20, 24, 20, [0, '#ffffff'], [0.5, '#c0a052'], [1, '#7a5f1c']), { stroke: '#4a3a10', sw: 2 }).e(0, 0, 11, 11, '#14181b').l('M-8 -7A11 11 0 0 1 8 -7', '#8d99a1', 2.4));
  const ring = (x: number, y: number, s: number) => p.g(`translate(${x} ${y}) scale(${s} ${s * 0.6})`, () => p.e(0, 5, 24, 24, '#39434a').e(0, 0, 24, 24, p.lin(-24, -24, 24, 24, [0, '#ffffff'], [1, '#8d99a1']), { stroke: '#39434a', sw: 1.6 }).e(0, 1, 11, 12, '#1c2429'));
  const plek: [number, number][] = [[150, 214], [214, 196], [276, 206], [330, 220], [118, 252], [300, 250]];
  for (const [i, [x, y]] of plek.entries()) bout(x, y, [18, 160, -24, 196, -8, 172][i], 0.86);
  ring(196, 232, 0.95); moer(152, 236, 10, 0.95); ring(330, 252, 0.9); moer(262, 226, -14, 0.95); moer(224, 262, 22, 1); bout(120, 278, -6, 0.9); ring(268, 270, 1); moer(312, 280, 6, 0.9); bout(214, 284, 176, 0.9); moer(100, 262, 0, 0.8);
});

/** Bare knees from the front: someone in shorts sits on a chair. */
export const kniekant = teken('kniekant', (p) => {
  p.grond(240, 440, 170, 12, 0.35);
  p.p('M92 176H388V214H92Z', '#6b4322').p('M104 210H122V432H104ZM358 210H376V432H358Z', '#4a2e17');
  for (const s of [-1, 1]) {
    const x = (v: number) => 240 + s * v;
    const huid = s < 0 ? p.lin(x(120), 0, x(20), 0, [0, '#c98662'], [0.35, '#f2c09c'], [1, '#d3946f']) : p.lin(x(20), 0, x(120), 0, [0, '#d3946f'], [0.5, '#efb992'], [1, '#a9684a']);
    const been = `M${x(114)} 176C${x(124)} 206 ${x(124)} 238 ${x(114)} 262C${x(116)} 306 ${x(108)} 352 ${x(100)} 392L${x(98)} 414H${x(46)}L${x(44)} 392C${x(34)} 352 ${x(28)} 306 ${x(34)} 262C${x(22)} 238 ${x(22)} 206 ${x(32)} 176Z`;
    p.v(been, huid, () => {
      p.e(x(74), 220, 36, 37, p.rad(x(82), 204, 40, 44, [0, '#ffdcc2'], [0.6, '#efb48e'], [1, '#c98662'])).l(`M${x(106)} 196C${x(114)} 220 ${x(108)} 244 ${x(92)} 256M${x(42)} 196C${x(34)} 220 ${x(40)} 244 ${x(56)} 256`, '#a9684a', 4, { o: 0.6 });
      p.l(`M${x(60)} 262C${x(68)} 268 ${x(80)} 268 ${x(88)} 262M${x(56)} 206C${x(66)} 200 ${x(82)} 200 ${x(92)} 206`, '#a9684a', 3, { o: 0.55 }).l(`M${x(72)} 280C${x(74)} 320 ${x(74)} 360 ${x(72)} 392`, '#ffe3cd', 7, { o: 0.45 });
    });
    p.p(`M${x(104)} 384C${x(86)} 392 ${x(60)} 392 ${x(42)} 384L${x(44)} 420H${x(100)}Z`, p.lin(0, 384, 0, 420, [0, '#ffffff'], [1, '#c5ced4'])).p(`M${x(108)} 440C${x(112)} 418 ${x(98)} 406 ${x(72)} 406S${x(34)} 418 ${x(36)} 440Z`, p.lin(0, 406, 0, 440, [0, '#5d6a73'], [1, '#1c2429'])).l(`M${x(56)} 416H${x(88)}M${x(54)} 425H${x(90)}`, '#dfe6ea', 3).p(blok(s < 0 ? x(110) : x(34), 434, 76, 8, 4), '#f4f7f8');
  }
  // The shorts over the thighs, seen from the front
  p.p('M106 92C160 78 320 78 374 92C384 126 382 160 374 192C346 206 296 204 256 190L240 156L224 190C184 204 134 206 106 192C98 160 96 126 106 92Z', p.lin(100, 80, 380, 200, [0, '#5a86bd'], [0.5, '#345a8a'], [1, '#1f3553']));
  p.l('M240 100V156M118 182C150 194 190 192 220 180M362 182C330 194 290 192 260 180M196 106C182 126 172 142 150 152M284 106C298 126 308 142 330 152', '#14243b', 4, { o: 0.55 }).p('M118 62H362L372 98C320 84 160 84 108 98Z', p.lin(118, 0, 362, 0, [0, '#ffffff'], [0.5, '#e6edf1'], [1, '#aab8c0']));
  for (const x of [166, 314]) p.e(x, 220, 58, 58, 'none', { stroke: '#f0b41a', sw: 9 });
});

/** A young plant that grows out of the soil at (0, -114): stem and three pairs of leaves. */
function jongePlant(p: Teken, i: number): void {
  p.l('M0 -114C-3 -150 4 -180 0 -214', '#3f6b28', 8).l('M-2 -116C-5 -150 2 -180 -2 -212', '#8cc254', 2.6).e(0, -113, 13, 4.5, '#2c1909');
  for (const [y0, h, l] of [[-148, -28, 74], [-156, 208, 74], [-186, -46, 62], [-190, 226, 62], [-212, -76, 46], [-212, 254, 44]] as const) p.g(`translate(0 ${y0}) rotate(${h + kans(i + l) * 8})`, () => p.p(`M0 0C${l * 0.25} ${-l * 0.34} ${l * 0.75} ${-l * 0.3} ${l} 0C${l * 0.75} ${l * 0.28} ${l * 0.25} ${l * 0.3} 0 0Z`, p.lin(0, -l * 0.3, 0, l * 0.3, [0, '#9ed05c'], [0.5, '#5fa038'], [1, '#33691e'])).l(`M4 0C${l * 0.4} -3 ${l * 0.7} -2 ${l - 6} 0`, '#d3ecaa', 2, { o: 0.8 }));
}

/** Young plants in black nursery pots: three in a row, soil up to the rim, the stems grow out of it. */
export const kweekpotten = teken('kweekpotten', (p) => {
  p.grond(240, 430, 200, 15, 0.4);
  const pot = (x: number, y: number, s: number, i: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => {
    p.p('M-78 -110H78L60 -8C58 0 52 4 44 4H-44C-52 4 -58 0 -60 -8Z', p.lin(-78, 0, 78, 0, [0, '#59656d'], [0.28, '#39434a'], [1, '#0f1316']));
    for (const k of [-46, -23, 0, 23, 46]) p.l(`M${k * 1.16} -84L${k * 0.9} -4`, '#0b0e10', 2.4, { o: 0.6 });
    p.p('M-84 -118C-84 -96 84 -96 84 -118V-104C84 -82 -84 -82 -84 -104Z', p.lin(-84, 0, 84, 0, [0, '#7f8b93'], [0.3, '#4a555c'], [1, '#14181b'])).e(0, -118, 84, 19, '#4a555c').e(0, -117, 76, 15, '#4a2e17');
    for (let k = 0; k < 44; k++) { const a = kans(k + i * 50) * 6.28; const q = Math.sqrt(kans(k + 300 + i * 50)); p.e(Math.cos(a) * 70 * q, -117 + Math.sin(a) * 12 * q, 4.6, 2.4, k % 3 ? '#6b4526' : '#2c1909'); }
    jongePlant(p, i);
  });
  pot(130, 380, 0.82, 1); pot(352, 380, 0.82, 2); pot(240, 428, 1.02, 3);
});

/** Under a sink: the basin, the trap with its nuts, a bucket under it and water on the floor. */
export const sifon = teken('sifon', (p) => {
  p.p('M30 20H450V60H30Z', p.lin(0, 20, 0, 60, [0, '#ffffff'], [1, '#aab8c0'])).p('M96 60H384C378 104 350 122 306 124H174C130 122 102 104 96 60Z', p.lin(96, 0, 384, 0, [0, '#eef3f5'], [0.4, '#ffffff'], [1, '#9fb0b9']));
  p.p('M34 418H446L470 452H10Z', '#c5d0d6').p('M88 430C130 412 340 410 392 426C424 440 372 454 238 454S52 446 88 430Z', p.lin(0, 412, 0, 454, [0, '#a9dcf3'], [1, '#4f9fcb'])).p('M120 434C160 424 210 422 240 424C210 430 160 436 128 442Z', '#ffffff', { o: 0.7 });
  const pijp = (d: string) => p.l(d, '#6d7a83', 38, { cap: 'butt' }).l(d, '#e6edf1', 32, { cap: 'butt' }).l(d, '#ffffff', 9, { cap: 'butt', t: 'translate(-7 -5)' });
  pijp('M240 124V226C240 262 306 262 306 226V196C306 176 318 168 338 168H476');
  for (const [x, y, w] of [[212, 126, 56], [212, 190, 56], [278, 206, 56]]) { p.p(blok(x, y, w, 24, 4), p.lin(x, 0, x + w, 0, [0, '#ffffff'], [0.4, '#c5ced4'], [1, '#69767e']), { stroke: '#59656d', sw: 1.6 }); for (let i = 1; i < 7; i++) p.l(`M${x + (i * w) / 7} ${y + 3}V${y + 21}`, '#59656d', 1.6, { o: 0.6 }); }
  p.p('M154 322H314L296 424C294 432 288 436 280 436H188C180 436 174 432 172 424Z', p.lin(154, 0, 314, 0, [0, '#ff8f7a'], [0.35, '#e0402f'], [1, '#7a1710'])).e(234, 322, 80, 15, '#8c1d16').e(234, 325, 70, 11, '#2f82b0').l('M182 336L194 420', '#ffd0c5', 5, { o: 0.6 });
});
export const lekdruppels = teken('lekdruppels', (p) => {
  for (const [x, y, s] of [[232, 226, 0.8], [226, 262, 1.1], [236, 298, 1.3]]) p.g(`translate(${x} ${y}) scale(${s})`, () => p.p('M0 -14C6 -4 9 2 9 7A9 9 0 0 1 -9 7C-9 2 -6 -4 0 -14Z', p.rad(-3, 4, 11, 13, [0, '#cdefff'], [0.5, '#4fb0e2'], [1, '#1a6fa6'])).e(-3, 6, 2, 3.4, '#ffffff', { o: 0.9 }));
});

/** A tall plant in a round pot, for the hall. Its pot stands at (0, 0), 200 high. */
export const halplant = teken('halplant', (p) => {
  p.e(0, 0, 44, 8, '#000000', { o: 0.25 });
  for (let i = 0; i < 13; i++) { const h = -90 + (i - 6) * 13; const l = 120 - Math.abs(i - 6) * 7; p.g(`translate(0 -62) rotate(${h})`, () => p.p(`M0 -4C${l * 0.4} ${-14 - kans(i) * 5} ${l * 0.8} -10 ${l} ${i < 6 ? -14 : 14}C${l * 0.8} 6 ${l * 0.4} 9 0 4Z`, p.lin(0, -12, 0, 10, [0, i % 2 ? '#8cc254' : '#6cab42'], [1, i % 2 ? '#3f7d2a' : '#2c5f1f'])).l(`M4 0C${l * 0.4} -4 ${l * 0.7} -3 ${l * 0.92} ${i < 6 ? -10 : 9}`, '#cfe8a4', 1.6, { o: 0.6 })); }
  p.p('M-36 -66H36L28 0H-28Z', p.lin(-36, 0, 36, 0, [0, '#ffffff'], [0.4, '#dfe6ea'], [1, '#8d99a1'])).e(0, -66, 36, 7, '#8d99a1').e(0, -65, 31, 5, '#3a240f');
});
