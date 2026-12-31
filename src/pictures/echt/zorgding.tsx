import { bloem } from './buiten';
import { vel, type Punt } from './bouw';
import { kijk, zij } from './ruimte';
import { blok, teken, tint } from './teken';
import { grond, kist } from './werkplaats';

/** What people hold or sit in: a bunch of flowers, a thermometer, a clipper, a syringe, a mask, scales, a roller coaster. */

/** Flowers in a cone of paper. The hand goes round it at about (244, 400). */
export const bosje = teken('bosje', (p) => {
  p.p('M150 210C190 170 300 170 340 210L262 440C258 452 230 452 226 440Z', '#a9c4d2');
  for (const [x, y, a] of [[130, 150, -40], [352, 150, 40], [180, 88, -16], [310, 92, 18], [246, 66, 0]] as const) p.p('M0 0C-18 -20 -14 -48 0 -64C14 -48 18 -20 0 0Z', '#4c8f2f', { t: `translate(${x} ${y}) rotate(${a})` }).l('M0 -4V-56', '#a8d468', 3, { t: `translate(${x} ${y}) rotate(${a})` });
  for (const [x, y] of [[170, 190], [240, 160], [312, 190]]) p.gloed(x, y, 60, 40, '#1d4620', 0.6);
  for (const [x, y, k, c] of [[172, 138, 1.5, '#e0508a'], [244, 104, 1.55, '#e8483a'], [318, 136, 1.5, '#8f5fc4'], [206, 184, 1.45, '#f0c22c'], [284, 186, 1.45, '#f0a020']] as const) bloem(p, x, y, k, c);
  p.p('M132 214C168 236 214 246 242 226C272 248 318 238 356 212L268 440C262 452 228 452 222 440Z', p.lin(140, 210, 350, 300, [0, '#ffffff'], [0.45, '#dff1fa'], [1, '#9cc4d8']));
  p.p('M242 226C272 248 318 238 356 212L268 440C262 446 254 448 246 448Z', '#6fa9c6', { o: 0.28 }).l('M242 228L246 440M176 236L232 430M314 236L262 420', '#ffffff', 3, { o: 0.8 }).l('M132 214C168 236 214 246 242 226C272 248 318 238 356 212', '#ffffff', 5);
  p.p('M210 372C230 384 262 384 282 370L278 388C262 400 232 400 214 390Z', '#cf3e32').p('M246 384L228 430L244 420L250 388ZM250 386L272 424L278 408L258 382Z', '#a82f2a');
});

/** The ear thermometer: its tip at (196, 86) goes into the ear, the hand holds the grip at (92, 330). */
export const oorthermometer = teken('oorthermometer', (p) => {
  p.p('M150 60C176 62 192 72 204 82C206 92 198 102 186 106L146 116Z', p.lin(150, 60, 190, 116, [0, '#ffffff'], [1, '#93a2ab']));
  const d = 'M34 62C36 34 62 20 98 20C142 20 170 44 170 86C170 118 152 138 134 146L128 404C126 424 60 424 58 404L48 150C36 130 32 96 34 62Z';
  p.p(d, '#8a99a2', { t: 'translate(6 4)' }).p(d, p.lin(34, 0, 170, 0, [0, '#dbe3e7'], [0.3, '#ffffff'], [0.7, '#f1f5f7'], [1, '#b4c0c7']));
  p.p('M50 160C76 170 106 168 130 156L127 400C120 414 66 414 60 400Z', p.lin(50, 0, 130, 0, [0, '#1b5f98'], [0.35, '#5aa9dd'], [1, '#174f80']));
  p.p(blok(50, 48, 88, 62, 12), '#22282c').p(blok(56, 54, 76, 50, 8), p.lin(56, 54, 132, 104, [0, '#ffb3a3'], [1, '#e0483a']));
  p.p('M88 62H98V82C104 86 104 98 93 98C82 98 82 86 88 82Z', '#ffffff');
  p.e(92, 134, 15, 9, '#8a99a2').e(92, 132, 14, 8, '#f3cf5a');
});

/** The clipper: a steel comb at the top, a dark body that lies in the hand. */
export const tondeuse = teken('tondeuse', (p) => {
  const d = 'M176 128C172 180 178 250 186 300C190 372 194 420 204 440C216 456 264 456 276 440C286 420 290 372 294 300C302 250 308 180 304 128Z';
  p.p(d, '#0b0f12', { t: 'translate(5 5)' }).p(d, p.lin(176, 0, 304, 0, [0, '#59646c'], [0.26, '#8a969e'], [0.5, '#39434b'], [1, '#14191c']));
  p.p('M206 200C204 260 210 330 216 376H264C270 330 276 260 274 200C260 190 220 190 206 200Z', '#262e33').p(blok(222, 226, 36, 58, 18), '#0f1417').p(blok(226, 230, 28, 28, 14), p.lin(226, 230, 254, 258, [0, '#8ccaf0'], [1, '#1b5f98']));
  p.p('M166 92H314L304 132H176Z', p.lin(166, 0, 314, 0, [0, '#8a969e'], [0.3, '#ffffff'], [0.6, '#c3ccd2'], [1, '#6b767e'])).p('M162 74H318V94H162Z', '#76828a');
  for (let i = 0; i < 20; i++) p.p(`M${163 + i * 7.8} 78V60L${166 + i * 7.8} 54L${169 + i * 7.8} 60V78Z`, i % 2 ? '#dfe5e8' : '#aab6bd');
});

/** The syringe lying slantwise: its needle to the left, the plunger to the right. */
export const spuit = teken('spuit', (p) => {
  p.p('M20 236L150 233V239L20 238Z', p.lin(0, 232, 0, 240, [0, '#ffffff'], [1, '#59646c']));
  p.p('M146 224L176 212V260L146 248Z', p.lin(0, 212, 0, 260, [0, '#8ccaf0'], [1, '#1b5f98']));
  p.p('M360 226H444V246H360Z', p.lin(0, 226, 0, 246, [0, '#ffffff'], [1, '#93a2ab'])).p(blok(436, 196, 16, 80, 7), p.lin(436, 0, 452, 0, [0, '#ffffff'], [1, '#93a2ab']));
  p.p(blok(174, 200, 196, 72, 8), p.lin(0, 200, 0, 272, [0, '#ffffff', 0.95], [0.4, '#dff1fa', 0.8], [1, '#8fb2c6', 0.95]), { stroke: '#7fa3b6', sw: 2 });
  p.p('M178 208H298V264H178Z', p.lin(0, 208, 0, 264, [0, '#c5e9f9', 0.9], [1, '#4a9bd4', 0.85])).p('M298 206H318V266H298Z', '#22282c');
  for (let i = 0; i < 9; i++) p.l(`M${192 + i * 19} 204V${i % 2 ? 220 : 230}`, '#22303c', 3);
  p.p(blok(362, 184, 14, 104, 6), p.lin(362, 0, 376, 0, [0, '#ffffff'], [1, '#93a2ab'])).l('M186 212H356', '#ffffff', 6, { o: 0.8 });
});

/** The dust mask, seen as his face turns: the cup with its seam and valve, over nose, mouth and chin. */
export const kapje = teken('kapje', (p) => {
  // Two elastic bands: one over the cheek and above the ear, one under the ear round the neck
  for (const b of ['M226 244C214 226 200 204 190 172', 'M214 290C200 280 186 264 175 246']) p.l(b, '#2f74b5', 6.4, { cap: 'butt' }).l(b, '#8cc2ec', 1.8, { cap: 'butt', t: 'translate(1 -1)' });
  // The edge lies on the bridge of the nose, along the cheek and under the chin
  const d = 'M268 208C280 208 288 220 296 234C310 246 319 262 315 283C311 306 290 324 262 325C236 324 215 306 210 281C206 257 221 240 238 232C248 224 254 208 268 208Z';
  p.p(d, '#7a4a30', { o: 0.32, t: 'translate(-4 5)' }).p(d, p.lin(210, 220, 316, 316, [0, '#ffffff'], [0.6, '#d5dde1'], [1, '#8d9aa2']));
  const bol = 'M269 217C279 217 285 228 292 241C305 252 312 266 308 283C304 301 287 315 263 316C242 314 225 300 220 280C217 261 229 249 245 241C254 233 259 217 269 217Z';
  p.v(bol, p.rad(252, 262, 72, 66, [0, '#ffffff'], [0.55, '#f0f4f6'], [1, '#aab8c0']), () => {
    for (const y of [256, 268, 294, 304]) p.l(`M216 ${y + 4}C240 ${y - 5} 284 ${y - 5} 314 ${y + 4}`, '#b9c6cd', 2.2, { o: 0.8 }).l(`M216 ${y + 6}C240 ${y - 3} 284 ${y - 3} 314 ${y + 6}`, '#ffffff', 1.6);
  });
  // The metal clip, bent over the nose, and the valve
  p.l('M249 240C256 224 262 220 270 220C278 220 283 226 289 239', '#6b767e', 7.5).l('M249 239C256 223 262 219 270 219C278 219 283 225 289 238', '#dfe6ea', 4.6);
  p.e(274, 284, 15, 14, '#59646c').e(273, 283, 14, 13, p.rad(268, 277, 19, 18, [0, '#8ccaf0'], [0.6, '#2c7fc0'], [1, '#17507f'])).l('M265 278H281M263 283H283M265 288H281', '#0f3f69', 2);
});

/** The scales of the health clinic with the tray for the baby: the back half and the front half, the baby between them. */
const plek = kijk(330, 180, 150, { hoek: 22, neer: 18, ver: 1600 }, [6, 372, 442]);
const weegbak = (y: number): Punt[] => [[4, y, 118], [28, y, 84], [90, y, 66], [240, y, 66], [302, y, 84], [326, y, 118]];
export const weegschaalAchter = teken('weegschaalachter', (p) => {
  grond(p, plek, 330, 180, 190, 34);
  kist(p, plek, [44, 20, 0], 242, 130, 52, '#d9e0e4');
  p.op(zij(plek, 52, 19), () => p.p(blok(104, 12, 120, 30, 5), '#22282c').p(blok(109, 16, 110, 22, 3), p.lin(109, 16, 219, 38, [0, '#c5f0a0'], [1, '#7fb84c'])).l('M122 27H160M170 27H190', '#22401a', 5));
  const [a, b] = [weegbak(170), weegbak(10)];
  for (let i = 0; i < 5; i++) vel(p, plek, [b[i], b[i + 1], a[i + 1], a[i]], ['#7fb6d4', '#a9d8ef', '#c5e9f9', '#a9d8ef', '#dff3fb'][i]);
  p.l(`M${a.map((q) => plek(...q).join(' ')).join('L')}`, '#e8f7fe', 7);
});
export const weegschaalVoor = teken('weegschaalvoor', (p) => {
  const b = weegbak(10);
  const onder: Punt[] = [[326, 10, 118], [300, 10, 70], [240, 10, 50], [90, 10, 50], [30, 10, 70], [4, 10, 118]];
  vel(p, plek, [...b, ...onder], '#6fb3da');
  p.l(`M${b.map((q) => plek(...q).join(' ')).join('L')}`, '#e8f7fe', 8);
});
/** The measuring rod for how long the child is. */
export const meetlat = teken('meetlat', (p) => {
  p.p('M400 40L408 34H452L444 40Z', '#ffe58a').p('M444 40L452 34V424L444 430Z', '#a8760f').p('M400 40H444V430H400Z', p.lin(400, 0, 444, 0, [0, '#ffe07a'], [0.5, '#f6c92a'], [1, '#d49c12']));
  for (let i = 0; i < 24; i++) p.l(`M400 ${54 + i * 16}H${i % 4 ? 414 : 426}`, '#5b3f06', i % 4 ? 2.4 : 4);
});

/** The roller coaster: the track with its hill and loop far away, and the train that comes towards us; `karVoor` hides the riders' laps. */
export const achtbaan = teken('achtbaan', (p) => {
  p.v(blok(10, 14, 460, 440, 22), p.lin(0, 14, 0, 454, [0, '#8ccbee'], [0.7, '#e3f3fa'], [1, '#f4f9f2']), () => {
    p.p('M0 396C90 372 180 384 250 376C330 366 400 384 480 372V470H0Z', '#7fb35a');
    const rail = (d: string, w: number, c: string) => p.l(d, tint(c, -0.45), w).l(d, c, w * 0.62, { t: 'translate(-1 -1)' });
    for (const [x, y] of [[60, 210], [120, 130], [186, 96], [250, 150], [310, 250], [400, 216], [440, 260]]) p.l(`M${x} ${y}V400M${x} ${y + 40}L${x + 44} 400`, '#a9b7be', 6).l(`M${x - 1.500} ${y}V400`, '#eef2f4', 2.4);
    const lus = 'M-10 300C50 220 96 110 184 92C268 78 280 250 330 290C392 330 452 268 440 188C430 116 350 116 340 188C332 260 400 330 490 300';
    rail(lus, 13, '#cf3e32');
    p.gloed(240, 470, 260, 70, '#2f5a24', 0.5);
    // The track that comes near, with its sleepers
    p.p('M176 300L304 300L420 470H60Z', '#59646c', { o: 0.35 });
    for (let i = 0; i < 7; i++) { const v = i / 6; p.l(`M${176 - v * 96} ${318 + v * 130}H${304 + v * 96}`, '#8f2219', 7 + v * 9); }
  });
});
export const achtbaanKar = teken('achtbaankar', (p) => {
  const rug = (x: number) => p.p(`M${x - 52} 392V262C${x - 52} 236 ${x + 52} 236 ${x + 52} 262V392Z`, p.lin(x - 52, 0, x + 52, 0, [0, '#39434b'], [0.4, '#22282c'], [1, '#0b0f12'])).l(`M${x - 44} 266C${x - 44} 246 ${x + 44} 246 ${x + 44} 266`, '#76828a', 4);
  rug(174); rug(306);
});
export const achtbaanVoor = teken('achtbaanvoor', (p) => {
  // The bars over their laps, then the nose of the train
  for (const x of [174, 306]) p.l(`M${x - 46} 392V356C${x - 46} 340 ${x + 46} 340 ${x + 46} 356V392`, '#59646c', 17).l(`M${x - 47} 392V355C${x - 47} 337 ${x + 45} 337 ${x + 45} 355V392`, '#eef2f4', 6);
  const neus = 'M92 372C96 356 128 352 240 352C352 352 384 356 388 372C402 402 398 434 372 446C330 462 150 462 108 446C82 434 78 402 92 372Z';
  p.p(neus, '#5d120b', { t: 'translate(0 8)' });
  p.v(neus, p.lin(0, 352, 0, 456, [0, '#ff8a78'], [0.3, '#d5402f'], [1, '#8f2219']), () => {
    p.p('M80 398C160 382 320 382 400 398V416C320 400 160 400 80 416Z', '#f6c92a').gloed(170, 366, 90, 9, '#ffffff', 0.7);
    p.p('M240 372L254 412L240 446L226 412Z', '#ffffff', { o: 0.9 });
  });
  for (const x of [130, 350]) p.e(x, 424, 20, 15, '#4f0d07').e(x, 422, 17, 13, p.rad(x - 5, 416, 22, 18, [0, '#ffffff'], [0.5, '#fff3b0'], [1, '#e3a615']));
});
