import { blok, teken, tint, type Teken } from './teken';

/**
 * Things round people in care, at home and in the workshop (25 December 2026): a patient lift, a bed that goes up
 * and down, a transfer board, a house torn in two, a wall with a ladder, a laboratory bench, a party tent, light
 * switches, a pump bottle, bed linen, an air conditioner, a factory hall and a car lift.
 */
const STAAL = ['#eef2f4', '#a7b4bc', '#5c6870'] as const;
/** A round tube along a line: dark edges, the light on its top left. */
const buis = (p: Teken, d: string, w: number, c = '#a7b4bc') => {
  p.l(d, tint(c, -0.5), w).l(d, c, w * 0.72);
  p.g(`translate(${-w * 0.14} ${-w * 0.14})`, () => p.l(d, tint(c, 0.6), w * 0.24, { o: 0.9 }));
};
const zwenkwiel = (p: Teken, x: number, y: number, r = 15) => {
  p.p(`M${x - 9} ${y - r - 12}H${x + 9}L${x + 7} ${y}H${x - 7}Z`, '#7d8b95');
  p.e(x, y, r, r, p.rad(x - 4, y - 5, r * 1.3, r * 1.3, [0, '#59646c'], [0.7, '#2b3338'], [1, '#14191c'])).e(x, y, r * 0.42, r * 0.42, '#c3ccd2').e(x, y, r * 0.16, r * 0.16, '#59646c');
};
const stenen = (p: Teken, x0: number, x1: number, y0: number, y1: number, c: string) => {
  let d = '';
  for (let y = y0, r = 0; y < y1; y += 13, r++) { d += `M${x0} ${y}H${x1}`; for (let x = x0 + (r % 2) * 15; x < x1; x += 30) d += `M${x} ${y}V${y + 13}`; }
  p.l(d, tint(c, 0.45), 1.6, { o: 0.42, cap: 'butt' });
};
const ruit = (p: Teken, x: number, y: number, w: number, h: number) => {
  p.p(blok(x - 8, y - 8, w + 16, h + 16, 2), p.lin(x, y, x + w, y + h, [0, '#ffffff'], [1, '#c8cdd0']));
  p.p(blok(x, y, w, h), p.lin(x, y, x + w, y + h, [0, '#cfe6f2'], [0.5, '#8db6cc'], [1, '#5d8297'])).p(`M${x} ${y + h * 0.66}L${x + w * 0.62} ${y}H${x + w * 0.9}L${x} ${y + h}Z`, '#ffffff', { o: 0.3 });
  p.l(`M${x + w / 2} ${y}V${y + h}`, '#f3f5f6', 6, { cap: 'butt' });
  p.p(blok(x - 14, y + h + 8, w + 28, 9, 2), p.lin(0, y + h + 8, 0, y + h + 17, [0, '#ffffff'], [1, '#a9b3b8']));
};

/** The patient lift: a wheeled base, a mast with its motor, the boom and the spreader bar with four hooks. */
export const tillift = teken('tillift', (p) => {
  p.grond(280, 432, 190, 18, 0.4);
  buis(p, 'M246 404H440', 20); zwenkwiel(p, 258, 420); zwenkwiel(p, 430, 420);
  p.p(blok(404, 96, 32, 306, 5), p.lin(404, 0, 436, 0, [0, STAAL[0]], [0.4, '#c3ccd2'], [1, STAAL[2]]));
  p.p(blok(396, 250, 48, 84, 8), p.lin(396, 0, 444, 0, [0, '#4f9ad6'], [0.5, '#2f78b7'], [1, '#174a78'])).p(blok(406, 264, 28, 14, 3), '#dfe6ea').e(420, 304, 9, 9, '#cf3e32').e(418, 301, 3, 3, '#ffb0a5');
  p.p('M420 86C420 60 408 44 384 42L212 36C202 36 198 44 198 52C198 60 204 64 212 64L372 72C384 74 392 82 392 96V120H436V96Z', p.lin(0, 36, 0, 120, [0, '#f8fafb'], [0.5, '#b7c3ca'], [1, '#6d7b85']));
  p.l('M400 204L346 74', '#4b555c', 9).l('M396 196L360 110', '#dfe6ea', 4);
  p.l('M212 60V84', '#3a454c', 9);
  p.p('M92 78C92 72 98 70 106 70H296C306 70 312 72 312 78C312 88 304 92 296 90C260 82 146 82 108 90C98 92 92 88 92 78Z', p.lin(0, 70, 0, 92, [0, '#dfe6ea'], [0.4, '#8a98a2'], [1, '#3a454c']));
  p.l('M98 84C94 94 104 102 110 94M306 84C310 94 300 102 294 94', '#4b555c', 5);
});
/** The far straps, before the man hangs in it. */
export const tilbandAchter = teken('tilbandachter', (p) => { p.l('M132 246L108 96M280 288L298 96', '#a4521a', 11); });
export const tilbandVoor = teken('tilbandvoor', (p) => {
  p.p('M116 212C102 262 110 316 148 338C184 354 226 340 278 312C284 306 282 294 274 290C236 304 196 318 168 292C146 270 142 244 144 214Z', p.lin(116, 212, 200, 344, [0, '#a877d6'], [0.5, '#7a49ad'], [1, '#45236b']));
  p.l('M124 220C114 264 122 306 154 326C186 340 226 328 274 302', '#d6bdf0', 3, { dash: '7 6', o: 0.8 }).l('M138 220C136 252 142 282 164 300C190 318 228 306 270 294', '#45236b', 3, { o: 0.55 });
  p.l('M128 262C136 266 142 266 148 262M136 292C146 292 154 288 160 282M196 330C198 322 196 316 192 312', '#45236b', 3, { o: 0.5 });
  p.l('M122 224L102 96M274 300L304 96', '#8a4313', 14).l('M122 224L102 96M274 300L304 96', '#f08a24', 10).l('M119 206L104 108M280 262L301 112', '#ffd0a0', 2, { dash: '5 5', o: 0.9 });
  p.p('M112 208H134V232H114ZM264 284H286V308H264Z', '#8a4313').l('M116 214L130 228M130 214L116 228M268 290L282 304M282 290L268 304', '#f6b97c', 2);
});

/** The base of a care bed: two feet with wheels, the scissors under the frame. */
export const bedOnderstel = teken('bedonderstel', (p) => {
  p.grond(320, 424, 150, 16, 0.4);
  buis(p, 'M206 390H440', 18);
  zwenkwiel(p, 218, 406); zwenkwiel(p, 426, 406);
  p.l('M240 384L372 306', '#4b555c', 17).l('M240 384L372 306', '#a7b4bc', 11).l('M372 384L268 306', '#3a454c', 17).l('M372 384L268 306', '#8a98a2', 11);
  p.e(309, 345, 9, 9, '#eef2f4').e(309, 345, 4, 4, '#4b555c');
  p.p(blok(388, 362, 34, 24, 4), p.lin(388, 0, 422, 0, [0, '#4f9ad6'], [1, '#174a78']));
});
export const bedBlad = teken('bedblad', (p) => {
  p.p(blok(184, 286, 264, 26, 5), p.lin(0, 286, 0, 312, [0, '#dfe6ea'], [0.4, '#8a98a2'], [1, '#3f4a52']));
  p.p('M186 250C186 240 192 236 202 236H432C442 236 446 242 446 252V276C446 286 440 290 430 290H200C190 290 186 284 186 276Z', p.lin(0, 236, 0, 290, [0, '#ffffff'], [0.45, '#e3eaee'], [1, '#9fadb6']));
  p.p('M190 246C196 236 210 238 232 238H400C424 236 440 238 444 250C440 262 430 254 416 260C396 268 380 256 356 262C330 268 312 256 286 262C258 268 240 256 214 262C200 264 188 258 190 246Z', p.lin(0, 236, 0, 266, [0, '#cfe6f7'], [1, '#6fa6d2']));
  p.p('M362 238C358 216 372 206 398 206C426 206 442 214 440 236C432 246 372 248 362 238Z', p.lin(362, 206, 440, 246, [0, '#ffffff'], [1, '#b8c6d0'])).l('M376 222C386 216 396 218 404 214M420 236C414 230 414 224 420 218', '#9fadb6', 2.4, { o: 0.7 });
  for (const [x, y] of [[176, 214], [442, 176]] as const) p.p(blok(x, y, 18, 312 - y, 5), p.lin(x, 0, x + 18, 0, [0, '#e2b27a'], [0.5, '#c08a4e'], [1, '#7a4f27'])).l(`M${x + 6} ${y + 10}V300`, '#8a5a30', 1.6, { o: 0.5 });
});

/** Going from a wheelchair to a bed over a smooth board. */
export const transferAchter = teken('transferachter', (p) => {
  // The end of the bed
  buis(p, 'M420 350V414', 14); zwenkwiel(p, 420, 410, 14);
  p.p(blok(326, 336, 142, 20, 4), p.lin(0, 336, 0, 356, [0, '#c3ccd2'], [1, '#4b555c']));
  p.p('M328 300C328 290 334 286 344 286H468V340H340C332 340 328 334 328 326Z', p.lin(0, 286, 0, 340, [0, '#ffffff'], [0.5, '#e3eaee'], [1, '#9fadb6'])).p('M330 298C334 286 348 288 360 288H468V304C440 312 424 302 400 306C376 312 352 304 334 308Z', p.lin(0, 286, 0, 310, [0, '#cfe6f7'], [1, '#6fa6d2']));
  // The wheelchair: push handle, padded back, seat, the big wheel with its hand rim
  buis(p, 'M22 122H44Q52 122 52 132V300', 13);
  p.l('M14 122H34', '#2b3338', 17);
  p.p('M50 140C64 134 76 140 78 152L82 274C82 284 60 286 54 278Z', p.lin(50, 0, 82, 0, [0, '#4b7fae'], [0.5, '#2c5f8e'], [1, '#143550'])).l('M60 154L64 270', '#8fb8d8', 3, { o: 0.5 });
  p.p(blok(46, 274, 128, 26, 9), p.lin(0, 274, 0, 300, [0, '#4b7fae'], [1, '#143550']));
  buis(p, 'M160 300V372L186 398', 11);
  p.e(192, 408, 14, 14, '#2b3338').e(192, 408, 6, 6, '#c3ccd2');
  p.l('M80 276a68 68 0 1 0 .1 0', '#1b2126', 14).l('M80 283a61 61 0 1 0 .1 0', '#8a98a2', 5);
  let sp = '';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.2; sp += `M80 344L${(80 + Math.cos(a) * 59).toFixed(1)} ${(344 + Math.sin(a) * 59).toFixed(1)}`; }
  p.l(sp, '#a7b4bc', 2.4).l('M80 292a52 52 0 1 0 .1 0', '#eef2f4', 4, { o: 0.9 }).e(80, 344, 10, 10, p.rad(77, 340, 13, 13, [0, '#ffffff'], [1, '#6d7b85']));
});
export const transferBlad = teken('transferblad', (p) => {
  p.p('M92 262C82 262 78 268 78 276C78 288 86 294 98 294L386 302C398 302 404 294 404 284C404 274 396 270 386 270Z', '#6b4620');
  p.p('M92 256C82 256 78 262 78 270C78 280 86 286 98 286L386 294C398 294 404 286 404 278C404 268 396 264 386 264Z', p.lin(78, 256, 404, 294, [0, '#f0cf9c'], [0.5, '#d9a866'], [1, '#a5713a']));
  p.l('M100 264C180 262 280 272 384 272M104 274C190 274 300 282 380 284', '#a5713a', 1.8, { o: 0.5 }).p('M104 262C98 262 96 266 96 270C96 276 102 278 108 278H126C132 278 134 274 134 270C134 266 130 262 126 262Z', '#5a3a1e');
});

/** Half a house: the cut runs through the bricks. `r`: the right half. */
const halfHuis = (r: boolean) => teken(r ? 'halfhuis-r' : 'halfhuis-l', (p) => {
  const muur = r ? '#b8593d' : '#c96f50';
  p.g(r ? 'translate(466 0) scale(-1 1) translate(-14 0)' : 'translate(-14 0)', () => {
    p.v('M138 176H240L222 212L238 254L216 300L236 346V352H138Z', p.lin(138, 176, 240, 352, r ? [0, tint(muur, -0.2)] : [0, tint(muur, 0.25)], [1, r ? tint(muur, 0.1) : tint(muur, -0.2)]), () => stenen(p, 138, 242, 182, 354, muur));
    p.l('M240 176L222 212L238 254L216 300L236 346', '#f0c3a8', 6).l('M237 178L219 212L235 254L213 300L232 346', '#6b2f1e', 2, { o: 0.5 });
    p.p('M118 180L240 74V104L226 128L240 152V180Z', p.lin(140, 100, 240, 180, [0, r ? '#59646c' : '#6d7b85'], [1, '#333d44']));
    for (let i = 1; i < 6; i++) p.l(`M${118 + i * 17} ${180 - i * 14.6}H240`, '#1b2329', 2.4, { o: 0.45 });
    p.l('M112 180L240 70', '#8a98a2', 8).p(blok(114, 176, 126, 8, 2), '#f3f5f6');
    ruit(p, 160, 214, 36, 44);
    if (!r) p.p(blok(158, 288, 36, 64), p.lin(158, 0, 194, 0, [0, '#3f9a5c'], [1, '#1f5a34'])).e(186, 322, 3, 3, '#e8c04a');
    else ruit(p, 160, 292, 36, 32);
  });
});
export const halfHuisLinks = halfHuis(false);
export const halfHuisRechts = halfHuis(true);

/** The wall of a house with a window whose frame is half painted green, a ladder and a paint bucket. */
export const verfMuur = teken('verfmuur', (p) => {
  p.grond(250, 428, 205, 16, 0.4);
  p.v(blok(248, 40, 196, 386), p.lin(248, 40, 444, 426, [0, '#d98a68'], [0.5, '#c06a4a'], [1, '#8f4430']), () => stenen(p, 248, 446, 46, 430, '#b8593d'));
  p.p(blok(236, 30, 216, 16, 2), p.lin(0, 30, 0, 46, [0, '#ffffff'], [1, '#a9b3b8']));
  ruit(p, 304, 148, 96, 122);
  p.p('M296 140H352V150H306V250L300 246L296 252Z', p.lin(296, 140, 312, 250, [0, '#4fae6c'], [1, '#2c7a46']));
  p.p(blok(248, 404, 196, 22), '#59646c', { o: 0.75 });
  for (const d of ['M136 424L200 160', 'M208 424L252 160']) buis(p, d, 13);
  for (let i = 0; i < 6; i++) { const t = 0.1 + i * 0.155; p.l(`M${136 + 64 * t} ${424 - 264 * t}L${208 + 44 * t} ${424 - 264 * t}`, '#5c6870', 11, { cap: 'butt' }).l(`M${136 + 64 * t} ${421 - 264 * t}L${208 + 44 * t} ${421 - 264 * t}`, '#dfe6ea', 5, { cap: 'butt' }); }
  p.p('M38 368H114L106 424H46Z', p.lin(38, 0, 114, 0, [0, '#eef2f4'], [0.35, '#c3ccd2'], [1, '#6d7b85'])).e(76, 368, 38, 9, '#8a98a2').e(76, 369, 33, 7, '#3f9a5c').e(70, 367, 14, 2.6, '#9ad9ae', { o: 0.8 });
  p.p('M46 372C50 384 54 392 56 400C60 396 58 384 60 374Z', '#3f9a5c').l('M40 368C44 322 108 322 112 368', '#5c6870', 4);
});
/** The laboratory bench, the microscope and the sample pots. */
export const labBank = teken('labbank', (p) => {
  p.p('M20 330L44 306H460L436 330Z', p.lin(0, 306, 0, 330, [0, '#ffffff'], [1, '#c8d3da'])).p('M436 330L460 306V318L436 344Z', '#76828a').p(blok(20, 330, 416, 12), p.lin(0, 330, 0, 342, [0, '#dfe6ea'], [1, '#8a98a2']));
  p.p(blok(28, 342, 400, 82), p.lin(28, 342, 428, 424, [0, '#f3f6f8'], [0.5, '#d5dee4'], [1, '#98a6af'])).p('M428 342L450 322V404L428 424Z', '#6d7b85');
  p.p(blok(28, 342, 400, 9), '#1b2329', { o: 0.18 });
  for (const x of [38, 170, 302]) p.p(blok(x, 356, 118, 60, 3), p.lin(x, 356, x + 118, 416, [0, '#ffffff'], [1, '#c3ced5'])).l(`M${x} 416H${x + 118}V358`, '#8a98a2', 2.4, { o: 0.7 }).l(`M${x + 88} 368H${x + 106}`, '#5c6870', 6);
});
export const microscoop = teken('microscoop', (p) => {
  p.e(104, 318, 74, 9, '#1b2329', { o: 0.22 });
  p.p('M48 312C48 300 58 296 76 296H146C164 296 170 304 168 316C166 320 52 320 48 312Z', p.lin(0, 296, 0, 320, [0, '#7d8b95'], [0.4, '#46525a'], [1, '#20272c']));
  p.p('M122 298C152 284 160 236 144 200C138 184 126 172 112 166L104 186C122 196 130 214 130 236C130 260 122 276 106 284Z', p.lin(104, 0, 160, 0, [0, '#f8fafb'], [0.45, '#d5dee4'], [1, '#8a98a2']));
  p.p(blok(58, 246, 84, 12, 3), p.lin(0, 246, 0, 258, [0, '#7d8b95'], [1, '#262e34'])).p(blok(72, 241, 42, 5, 1), '#bfe3f2').e(94, 243, 7, 2, '#c9372c').e(94, 280, 14, 6, '#ffe58a').e(94, 276, 11, 4, '#fffbe2');
  p.e(142, 262, 13, 13, p.rad(138, 257, 17, 17, [0, '#8a98a2'], [1, '#20272c'])).e(142, 262, 6, 6, '#59646c');
  p.g('translate(96 176) rotate(-30)', () => {
    p.p('M-20 -88H20V20C20 30 12 34 0 34S-20 30 -20 20Z', p.lin(-20, 0, 20, 0, [0, '#ffffff'], [0.45, '#dbe3e8'], [1, '#8a98a2']));
    p.p('M-15 -120H15L18 -84H-18Z', p.lin(-18, 0, 18, 0, [0, '#7d8b95'], [0.4, '#46525a'], [1, '#171d21'])).e(0, -120, 15, 4, '#a9c9de').l('M-20 -74H20M-20 8H20', '#5c6870', 3);
    p.p('M-12 32H12V50L6 62H-6L-12 50Z', p.lin(-12, 0, 12, 0, [0, '#eef2f4'], [1, '#59646c'])).p('M10 28L24 24L30 44L18 50Z', '#76828a');
  });
});
export const labPotjes = teken('labpotjes', (p) => {
  for (const [x, c] of [[210, '#c9372c'], [274, '#e8b423'], [338, '#2f86c8']] as const) {
    p.e(x, 318, 28, 6, '#1b2329', { o: 0.2 });
    p.p(`M${x - 21} 262H${x + 21}C${x + 25} 268 ${x + 25} 274 ${x + 24} 282V310C${x + 24} 317 ${x + 18} 319 ${x} 319S${x - 24} 317 ${x - 24} 310V282C${x - 25} 274 ${x - 25} 268 ${x - 21} 262Z`, p.lin(x - 24, 0, x + 24, 0, [0, '#e8f4fa', 0.95], [0.5, '#ffffff', 0.7], [1, '#a9c0cc', 0.95]), { stroke: '#8fa6b2', sw: 1.8 });
    p.p(`M${x - 22} 284C${x - 8} 289 ${x + 8} 289 ${x + 22} 284V309C${x + 21} 315 ${x + 14} 316 ${x} 316S${x - 21} 315 ${x - 22} 309Z`, p.lin(x - 22, 0, x + 22, 0, [0, tint(c, 0.3)], [0.5, c], [1, tint(c, -0.35)])).e(x, 284, 22, 4, tint(c, 0.4));
    p.p(`M${x - 24} 246C${x - 24} 240 ${x - 18} 239 ${x} 239S${x + 24} 240 ${x + 24} 246V262H${x - 24}Z`, p.lin(x - 24, 0, x + 24, 0, [0, '#8a98a2'], [0.4, '#4b555c'], [1, '#1b2126']));
    p.l([0, 1, 2, 3, 4, 5].map((i) => `M${x - 18 + i * 7.2} 247V260`).join(''), '#1b2126', 1.8, { o: 0.6 }).l(`M${x - 15} 272V306`, '#ffffff', 4, { o: 0.75 });
  }
});
/** The front of a white coat behind the bench, its collar open over a blue shirt. */
export const labjas = teken('labjas', (p) => {
  p.p('M330 186L352 176L376 186L358 226Z', '#4f9ad6');
  p.p('M278 322C274 274 272 230 286 210C296 196 318 192 332 184L354 236L374 184C390 192 410 196 420 210C434 230 432 274 428 322Z', p.lin(276, 184, 430, 322, [0, '#ffffff'], [0.5, '#eef3f6'], [1, '#aebcc6']), { stroke: '#a9b6be', sw: 2 });
  p.p('M332 184L322 208L336 216L330 224L354 262V236ZM374 184L386 208L372 216L378 224L354 262V236Z', p.lin(322, 0, 386, 0, [0, '#ffffff'], [1, '#c3ced5'])).l('M332 184L322 208L336 216L330 224L354 262L378 224L372 216L386 208L374 184M354 262V322', '#9fadb6', 2.4);
  p.l('M298 238C304 262 302 292 306 318M410 238C404 262 406 292 402 318', '#a9b6be', 3, { o: 0.8 }).e(362, 280, 3, 3, '#9fadb6').e(362, 304, 3, 3, '#9fadb6');
});

/** A party tent: its bare frame on the right, the part that still has its canvas on the left. */
export const tentFrame = teken('tentframe', (p) => {
  p.grond(240, 418, 216, 14, 0.36);
  for (const d of ['M216 412V192', 'M400 412V192', 'M216 192L308 104L400 192', 'M216 192H400', 'M124 104H308']) buis(p, d, 15);
  for (const [x, y] of [[216, 192], [400, 192], [308, 104]]) p.e(x!, y!, 11, 11, p.rad(x! - 3, y! - 4, 14, 14, [0, '#ffffff'], [1, '#59646c']));
  for (const x of [216, 400]) p.p(blok(x - 17, 408, 34, 7, 2), '#59646c');
});
export const tentDoek = teken('tentdoek', (p) => {
  p.p('M32 206L124 104L230 206V412H32Z', p.lin(32, 206, 230, 412, [0, '#fdfefe'], [0.5, '#e3eaee'], [1, '#a9b6be']));
  for (const x of [74, 122, 172]) p.p(`M${x} 216C${x - 6} 280 ${x + 8} 340 ${x - 2} 412H${x + 14}C${x + 20} 340 ${x + 6} 280 ${x + 12} 216Z`, '#8fa1ac', { o: 0.32 });
  p.p('M88 270H128V412H88Z', '#8fa1ac', { o: 0.22 }).l('M108 236V412', '#76828a', 2.4, { o: 0.7 });
  p.p('M16 208L124 92L240 208V226C232 236 222 236 214 226C206 236 196 236 188 226C180 236 170 236 162 226C154 236 144 236 136 226C128 236 118 236 110 226C102 236 92 236 84 226C76 236 66 236 58 226C50 236 40 236 32 226C26 232 18 230 16 224Z', p.lin(16, 92, 240, 230, [0, '#6fb4e6'], [0.45, '#3a86c8'], [1, '#1d5385']));
  p.p('M124 92L240 208V226C232 236 222 236 214 226C206 236 196 236 188 226C176 176 148 126 124 92Z', '#143a5e', { o: 0.32 });
  p.l('M124 94C104 138 84 176 74 216M124 94C118 140 116 180 118 218M124 94C140 140 158 180 168 218', '#174a78', 2.6, { o: 0.45 }).l('M120 98L22 206', '#cfe6f7', 5, { o: 0.7 });
});

/** A light switch in its frame, the rocker pressed at the bottom. */
const schakel = (p: Teken, x: number, y: number, w: number, h: number) => {
  p.g(`translate(${x} ${y}) scale(${w / 100} ${h / 100})`, () => {
    p.p(blok(6, 8, 100, 100, 9), '#1b2329', { o: 0.16 }).p(blok(0, 0, 100, 100, 9), p.lin(0, 0, 100, 100, [0, '#ffffff'], [0.6, '#eceff0'], [1, '#bcc5ca']), { stroke: '#a9b3b8', sw: 1 });
    p.p(blok(18, 16, 64, 68, 5), '#8f9ba2').p(blok(20, 18, 60, 64, 4), '#d5dbde');
    p.p('M21 19H79V50H21Z', p.lin(0, 19, 0, 50, [0, '#ffffff'], [1, '#e6eaec'])).p('M21 50H79V81H21Z', p.lin(0, 50, 0, 81, [0, '#c9d1d5'], [0.3, '#dfe4e7'], [1, '#aab4ba']));
    p.l('M21 50H79', '#8f9ba2', 1.4).l('M6 12V80', '#ffffff', 3, { o: 0.9 });
  });
};
export const schakelaarGroot = teken('schakelaargroot', (p) => schakel(p, 60, 180, 236, 236));
export const schakelaarUit = teken('schakelaaruit', (p) => schakel(p, 222, 118, 196, 212));
/** A hanging lamp of dark metal: (cx, y) its cord's end. `aan`: the bulb is lit. */
const hanglamp = (p: Teken, cx: number, y: number, s: number, aan: boolean) => p.g(`translate(${cx} ${y}) scale(${s})`, () => {
  p.l('M0 -60V6', '#2b3338', 5).p('M-9 0H9V16H-9Z', '#59646c');
  if (aan) p.gloed(0, 100, 130, 96, '#ffd75a', 0.75);
  p.e(0, 78, 27, 30, aan ? p.rad(-6, 82, 34, 36, [0, '#ffffff'], [0.5, '#fff0ac'], [1, '#f2c230']) : p.rad(-9, 78, 38, 40, [0, '#ffffff'], [0.6, '#dfe6ea'], [1, '#8a98a2']));
  p.p('M-10 14H10C34 18 58 40 64 74C40 84 -40 84 -64 74C-58 40 -34 18 -10 14Z', p.lin(-64, 14, 64, 80, [0, '#8a98a2'], [0.3, '#59646c'], [1, '#1b2126']));
  p.p('M-64 74C-40 84 40 84 64 74C58 80 40 88 0 88S-58 80 -64 74Z', aan ? '#fff0ac' : '#8a98a2').l('M-46 50C-38 34 -26 26 -14 22', '#dfe6ea', 5, { o: 0.7 });
});
export const lampAan = teken('lampaan', (p) => { p.p('M296 128L236 250H452L392 128Z', p.lin(0, 128, 0, 250, [0, '#ffe58a', 0.5], [1, '#ffe58a', 0])); hanglamp(p, 344, 62, 0.8, true); });
export const lampBrandt = teken('lampbrandt', (p) => hanglamp(p, 130, 66, 1.06, true));
export const lampUit = teken('lampuit', (p) => { hanglamp(p, 130, 66, 1.06, false); });

/** A pump bottle with hand gel: clear plastic, the gel in it, a label with a cross. */
export const pompfles = teken('pompfles', (p) => {
  p.grond(148, 418, 104, 15, 0.4);
  p.p('M134 92H162V142H134Z', p.lin(134, 0, 162, 0, [0, '#ffffff'], [0.5, '#c3ced5'], [1, '#7d8b95']));
  p.p('M96 72C96 62 104 58 116 58H204C232 58 248 74 254 102L238 106C232 90 222 86 204 86H116C104 86 96 82 96 72Z', p.lin(0, 58, 0, 106, [0, '#ffffff'], [0.45, '#dbe3e8'], [1, '#8a98a2']), { stroke: '#a9b3b8', sw: 1.6 });
  p.p('M112 138H184V166H112Z', p.lin(112, 0, 184, 0, [0, '#ffffff'], [0.5, '#d5dee4'], [1, '#8a98a2'])).l('M120 140V164M130 140V164M140 140V164M150 140V164M160 140V164M170 140V164M178 140V164', '#8a98a2', 2, { o: 0.6 });
  const fles = 'M110 166H186C212 172 226 188 226 214V392C226 410 216 418 198 418H98C80 418 70 410 70 392V214C70 188 84 172 110 166Z';
  p.v(fles, p.lin(70, 0, 226, 0, [0, '#d2ebf7'], [0.3, '#f6fcff'], [0.7, '#bfdeee'], [1, '#86aec4']), () => {
    p.p('M60 206C110 214 180 200 236 208V430H60Z', p.lin(70, 0, 226, 0, [0, '#8cc8e8'], [0.35, '#c5e6f6'], [1, '#5b9dc4']), { o: 0.75 });
    p.l('M148 160V400', '#ffffff', 6, { o: 0.5 });
    for (const [x, y, r] of [[92, 398, 5], [204, 236, 4], [90, 230, 5], [212, 390, 4], [198, 402, 3]]) p.e(x!, y!, r!, r!, '#ffffff', { o: 0.7 });
  });
  p.l(fles, '#6f9bb2', 2.4, { o: 0.8 });
  p.p(blok(80, 240, 136, 132, 6), p.lin(80, 240, 216, 372, [0, '#3f8bc9'], [0.6, '#2565a0'], [1, '#164472'])).p('M136 264H160V292H188V316H160V344H136V316H108V292H136Z', '#ffffff');
  p.l('M84 200V384', '#ffffff', 7, { o: 0.75 });
});

/** A pillow that goes into its case. */
export const sloop = teken('sloop', (p) => {
  p.p('M300 176C350 160 410 158 430 172C444 184 434 220 436 264C434 308 444 344 430 358C404 372 350 368 300 354Z', p.lin(300, 160, 436, 366, [0, '#ffffff'], [0.5, '#e6edf1'], [1, '#a3b1ba']), { stroke: '#a9b6be', sw: 2 });
  p.l('M400 176C388 200 398 214 386 236M410 344C396 326 402 306 388 296', '#9fadb6', 3, { o: 0.7 });
  p.p('M56 172C44 148 62 140 88 146C160 158 250 158 330 146C346 146 352 152 352 166C346 230 346 300 352 366C352 380 346 386 330 386C250 372 160 374 88 390C62 396 44 386 56 362C66 300 66 232 56 172Z', p.lin(50, 146, 352, 390, [0, '#cfe4f4'], [0.45, '#8fbfe2'], [1, '#4a7fab']));
  for (const x of [96, 142, 188, 234, 280]) p.l(`M${x} ${156 + Math.abs(x - 190) * -0.04}C${x + 8} 230 ${x + 8} 300 ${x} 380`, '#ffffff', 9, { o: 0.42 });
  p.p('M318 147C346 142 352 152 352 166C346 230 346 300 352 366C352 380 346 388 318 384C312 300 312 230 318 147Z', p.lin(318, 0, 352, 0, [0, '#ffffff'], [1, '#c3d3de'])).l('M324 152C318 230 318 300 324 382', '#8fa9ba', 2.4, { dash: '6 6' });
  p.l('M78 176C104 196 118 190 142 206M84 360C108 340 128 346 148 332M286 186C262 196 252 214 232 218M292 350C270 338 262 324 244 322', '#3d6d96', 3.4, { o: 0.45 });
  p.p('M346 156C340 230 340 300 346 378C338 384 332 330 332 264C332 206 338 156 346 156Z', '#1b2329', { o: 0.18 });
});

/** A folded duvet: soft thick layers, stitched in squares. */
export const dekbedVouw = teken('dekbedvouw', (p) => {
  p.grond(240, 416, 200, 18, 0.4);
  const laag = (y: number, c: string) => {
    p.p(`M52 ${y + 8}C36 ${y + 14} 28 ${y + 34} 34 ${y + 56}C38 ${y + 80} 56 ${y + 88} 78 ${y + 86}C150 ${y + 92} 280 ${y + 92} 366 ${y + 84}L432 ${y + 34}C446 ${y + 14} 438 ${y - 20} 424 ${y - 28}Z`, p.lin(0, y - 20, 0, y + 90, [0, '#ffffff'], [0.5, c], [1, tint(c, -0.32)]), { stroke: '#a9b6be', sw: 1.6 });
    for (const x of [98, 160, 222, 284, 346]) p.l(`M${x} ${y + 20}C${x - 8} ${y + 40} ${x - 8} ${y + 62} ${x} ${y + 82}`, '#9fadb6', 3, { o: 0.5 });
    p.l(`M46 ${y + 30}C44 ${y + 44} 48 ${y + 56} 56 ${y + 64}`, '#ffffff', 6, { o: 0.9 });
  };
  laag(318, '#e6edf1');
  laag(242, '#eef3f6');
  p.p('M50 252C36 238 44 224 60 210L130 150C144 138 158 136 176 140C250 134 350 134 416 142C440 146 446 160 432 178L374 240C362 254 350 260 330 258C240 264 140 264 78 260C66 260 56 258 50 252Z', p.lin(60, 136, 420, 262, [0, '#ffffff'], [0.55, '#f1f5f8'], [1, '#bccad3']), { stroke: '#a9b6be', sw: 1.6 });
  for (const f of [0.25, 0.5, 0.75]) p.l(`M${60 + 330 * f} 258C${72 + 330 * f} 220 ${120 + 296 * f} 180 ${142 + 290 * f} 140`, '#a3b1ba', 3, { o: 0.7 });
  p.l('M76 214C180 206 290 208 398 214M112 176C200 168 320 168 424 180', '#a3b1ba', 3, { o: 0.7 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) p.gloed(96 + i * 84 + (2 - j) * 26, 236 - (2 - j) * 38, 26, 10, '#ffffff', 0.95);
});

/** The indoor unit of an air conditioner. */
export const aircoKast = teken('aircokast', (p) => {
  p.p('M52 92C54 78 64 70 80 70H424C438 70 446 78 446 90L432 104H52Z', p.lin(0, 70, 0, 104, [0, '#ffffff'], [1, '#d5dee4']), { stroke: '#a9b6be', sw: 1.6 });
  p.l([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => `M${92 + i * 24} 78L${84 + i * 24} 96`).join(''), '#8a98a2', 5, { o: 0.6 });
  p.p('M432 104L446 90V196C446 214 440 224 428 232Z', p.lin(428, 0, 446, 0, [0, '#c3ced5'], [1, '#8a98a2']));
  p.p('M40 116C40 106 46 102 56 102H424C434 102 438 108 438 118V196C438 220 424 234 398 234H84C56 234 40 220 40 196Z', p.lin(0, 102, 0, 234, [0, '#ffffff'], [0.55, '#f3f6f8'], [1, '#bccad3']), { stroke: '#a9b6be', sw: 1.6 });
  p.l('M42 184C160 190 320 190 436 184', '#a3b1ba', 2.4).p('M66 200H412C408 220 396 226 380 226H100C82 226 70 220 66 200Z', p.lin(0, 200, 0, 226, [0, '#171d21'], [1, '#46525a']));
  p.l('M86 208H394M94 216H384', '#76828a', 2, { o: 0.7 }).p('M74 220C90 232 390 232 406 220L396 240C380 246 100 246 84 240Z', p.lin(0, 220, 0, 246, [0, '#ffffff'], [1, '#b7c3ca']));
  p.e(404, 158, 5, 5, '#2fae57').gloed(404, 158, 13, 13, '#6fe391', 0.7).l('M60 118C160 110 260 110 340 114', '#ffffff', 6, { o: 0.9 }).l('M66 156H132', '#c3ced5', 5);
});

/** A steel hall with a saw-tooth roof, its door open. */
export const hal = teken('halopen', (p) => {
  p.grond(320, 424, 170, 16, 0.4);
  for (const x of [200, 283, 366]) {
    p.p(`M${x} 122L${x + 66} 52L${x + 82} 58V122Z`, p.lin(x, 60, x + 70, 122, [0, '#c3ced5'], [1, '#6d7b85'])).p(`M${x + 66} 52L${x + 82} 58V122H${x + 66}Z`, p.lin(0, 52, 0, 122, [0, '#d2ebf7'], [1, '#6a9ab4'])).l(`M${x + 74} 56V122M${x + 66} 86H${x + 82}`, '#eef2f4', 2);
    p.l([1, 2, 3, 4].map((i) => `M${x + i * 13} ${122 - i * 13.8}V122`).join(''), '#59646c', 1.6, { o: 0.5 });
  }
  p.p(blok(200, 122, 248, 302), p.lin(200, 122, 448, 424, [0, '#5b9bd0'], [0.5, '#2f6fa8'], [1, '#173f66']));
  p.l(Array.from({ length: 21 }, (_, i) => `M${212 + i * 11.6} 134V424`).join(''), '#143a5e', 2.4, { o: 0.4 }).l(Array.from({ length: 21 }, (_, i) => `M${215 + i * 11.6} 134V424`).join(''), '#a9d1ee', 1.4, { o: 0.4 });
  p.p(blok(194, 116, 260, 14, 2), p.lin(0, 116, 0, 130, [0, '#eef2f4'], [1, '#59646c']));
  p.p(blok(248, 170, 136, 254), '#dfe6ea').p(blok(258, 180, 118, 244), p.lin(0, 180, 0, 424, [0, '#11171b'], [0.7, '#2b3338'], [1, '#59646c']));
  p.l('M280 196H350M286 214H344', '#ffe58a', 4, { o: 0.65 }).p('M276 330H306V396H276ZM316 346H346V396H316Z', '#7a5a34', { o: 0.75 });
  p.p('M376 180L424 160V440L376 424Z', p.lin(376, 0, 424, 0, [0, '#c3ced5'], [1, '#f8fafb'])).p('M388 200L412 192V248L388 252Z', '#a9c9de').l('M384 300V328', '#46525a', 7);
});

/** A two-post car lift: the arms with their pads reach under the car. */
export const hefbrug = teken('hefbrug', (p) => {
  p.grond(56, 424, 44, 10, 0.4).grond(424, 424, 44, 10, 0.4);
  for (const [x, r] of [[34, false], [414, true]] as const) {
    p.p(blok(x - 12, 412, 56, 12, 2), '#59646c');
    p.p(blok(x, 40, 32, 374, 3), p.lin(x, 0, x + 32, 0, [0, '#6fb4e6'], [0.35, '#2f78b7'], [1, '#143a5e'])).p(blok(r ? x + 3 : x + 17, 48, 12, 360), '#11293f', { o: 0.75 });
    p.p(blok(x - 5, 206, 42, 56, 4), p.lin(x, 0, x + 36, 0, [0, '#f6c945'], [1, '#a5771a']));
  }
  p.p('M64 226H416V242H64Z', p.lin(0, 226, 0, 242, [0, '#c3ced5'], [0.4, '#7d8b95'], [1, '#333d44']));
  for (const x of [150, 330]) p.p(blok(x - 14, 212, 28, 14, 3), '#20272c');
});
