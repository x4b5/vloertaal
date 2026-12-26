import { Hand, PAL, SKIN } from '../kit';
import { teken, tint } from './teken';

/** Out of the critical review of 26 December 2026: tools with their real shape, and the hand that uses them. */

const HOUT = '#b9793e';

/** A flat file: a slim turned handle, the ferrule, the blade with its fine crossed teeth. */
export const vijl = teken('vijl', (p) => {
  p.grond(240, 412, 190, 16, 0.35);
  p.g('translate(226 250) rotate(-32)', () => {
    const blad = 'M-62 -25L150 -24C190 -22 216 -14 228 -5V7C216 16 190 24 150 26L-62 27L-78 9V-7Z';
    p.p(blad, '#2b343a', { t: 'translate(2 9)' }).v(blad, p.lin(0, -26, 0, 28, [0, '#d5dde1'], [0.5, '#9aa7af'], [1, '#6d7a83']), () => {
      let a = '', b = '';
      for (let x = -110; x < 260; x += 7) { a += `M${x} -30L${x + 34} 32`; b += `M${x + 30} -30L${x} 32`; }
      p.l(a, '#4a565e', 1.6, { o: 0.7 }).l(b, '#f4f7f8', 1.3, { o: 0.6 });
      p.l('M-62 -22H150C188 -20 212 -12 226 -4', '#ffffff', 3, { o: 0.7 });
    });
    p.p('M-104 -5L-74 -7V8L-104 6Z', '#6d7a83');
    const hecht = 'M-102 -13C-126 -15 -132 -22 -152 -24C-184 -27 -212 -24 -228 -14C-238 -6 -238 8 -228 16C-212 26 -184 29 -152 26C-132 24 -126 17 -102 15Z';
    p.p(hecht, '#4d2c10', { t: 'translate(1 5)' }).p(hecht, p.lin(0, -26, 0, 28, [0, tint(HOUT, 0.35)], [0.4, HOUT], [1, tint(HOUT, -0.45)])).l('M-222 -8C-200 -16 -160 -16 -128 -9M-226 6C-200 0 -160 2 -120 4', tint(HOUT, -0.35), 2, { o: 0.6 }).l('M-216 -14C-196 -20 -170 -20 -148 -18', '#fbe0bd', 4, { o: 0.8 });
    p.p('M-110 -15H-94V17H-110Z', p.lin(0, -15, 0, 17, [0, '#f4f7f8'], [0.5, '#a4b0b8'], [1, '#56626a']));
  });
});

/** A torque wrench: a ratchet head on a wheel nut, the long tube, the engraved scale, the knurled grip. Head at (124, 330). */
export const momentsleutel = teken('momentsleutel', (p) => p.g('translate(124 330) rotate(-34)', () => {
  const staal = p.lin(0, -14, 0, 14, [0, '#f4f7f8'], [0.4, '#b4bfc6'], [1, '#56626a']);
  p.p('M30 -11H176V11H30Z', '#1b2226', { t: 'translate(2 8)', o: 0.45 }).p('M30 -11H176V11H30Z', staal);
  p.p('M-34 -20C-24 -40 14 -42 34 -22L52 -12V12L34 22C14 42 -24 40 -34 20C-40 8 -40 -8 -34 -20Z', '#2b343a', { t: 'translate(2 7)' }).p('M-34 -20C-24 -40 14 -42 34 -22L52 -12V12L34 22C14 42 -24 40 -34 20C-40 8 -40 -8 -34 -20Z', p.lin(-20, -36, 20, 38, [0, '#eef2f4'], [0.5, '#a4b0b8'], [1, '#5b676f']));
  p.e(-2, 0, 25, 25, '#4b565e').e(-2, -1, 23, 23, p.rad(-8, -8, 28, 28, [0, '#dfe5e8'], [1, '#7d8991'])).e(-2, -1, 9, 9, '#39434b').p('M12 -5L36 -7V5L12 5Z', '#39434b');
  p.p('M170 -16H254V16H170Z', '#1b2226', { t: 'translate(2 7)', o: 0.45 }).p('M170 -16H254V16H170Z', p.lin(0, -16, 0, 16, [0, '#ffffff'], [0.4, '#cfd8dd'], [1, '#76838b']));
  for (let i = 0; i < 9; i++) p.l(`M${178 + i * 8.4} 8V${i % 2 ? 0 : -7}`, '#1b2226', 2);
  p.l('M174 11H250', '#d8402f', 3);
  const greep = 'M254 -19H372C380 -19 384 -14 384 -8V8C384 14 380 19 372 19H254Z';
  p.p(greep, '#0d1114', { t: 'translate(2 7)', o: 0.5 }).v(greep, p.lin(0, -19, 0, 19, [0, '#66727a'], [0.4, '#333d44'], [1, '#12181b']), () => {
    let d = '';
    for (let x = 230; x < 390; x += 8) d += `M${x} -20L${x + 30} 20M${x + 30} -20L${x} 20`;
    p.l(d, '#0d1114', 1.8, { o: 0.7 }).l('M258 -13H376', '#c3ced5', 3, { o: 0.4 });
  });
  p.p('M384 -13H398C402 -13 404 -9 404 -5V5C404 9 402 13 398 13H384Z', p.lin(0, -13, 0, 13, [0, '#f07a68'], [1, '#a32a1c']));
}));
/** The hub it works on: a steel flange with its other wheel nuts. */
export const flens = teken('sleutel-flens', (p) => {
  p.grond(170, 440, 130, 14, 0.4);
  p.p('M22 330C22 250 74 232 124 232S226 250 226 330S174 434 124 434S22 412 22 330Z', '#1b2226', { t: 'translate(6 8)' }).e(124, 332, 102, 102, p.lin(40, 240, 210, 430, [0, '#8fb4d6'], [0.5, '#3a78b0'], [1, '#17436f'])).e(124, 332, 94, 94, 'none', { stroke: '#d3e6f6', sw: 2, o: 0.5 });
  for (const [x, y] of [[62, 300], [92, 398], [172, 392]]) p.e(x + 2, y + 4, 21, 20, '#123457').p(`M${x - 18} ${y}L${x - 9} ${y - 16}H${x + 9}L${x + 18} ${y}L${x + 9} ${y + 16}H${x - 9}Z`, p.lin(x - 14, y - 14, x + 14, y + 16, [0, '#f4f7f8'], [0.5, '#a4b0b8'], [1, '#56626a'])).e(x, y, 7, 7, '#39434b');
});

/** Mortar on the trowel: a rough heap with grains, no smooth dome. */
export const specie = teken('specie', (p) => {
  const d = 'M108 322C100 306 112 296 122 288C122 268 142 270 150 254C166 240 184 250 196 236C214 226 232 240 236 252C254 250 268 262 266 278C284 286 282 302 272 312C278 326 262 336 246 336C200 350 142 346 108 322Z';
  p.v(d, p.lin(140, 236, 250, 346, [0, '#d3d5d2'], [0.5, '#a6a9a6'], [1, '#6c706e']), () => {
    p.p('M108 322C140 316 160 330 190 322C220 314 250 322 280 300V350H108Z', '#565a58', { o: 0.35 }).l('M126 290C142 286 150 292 164 280M152 256C168 262 176 254 190 262M200 240C206 252 224 250 232 256M172 304C190 296 206 306 224 292M238 276C250 274 256 280 264 280', '#f0f1ee', 5, { o: 0.7 }).l('M130 300C146 296 154 304 170 292M196 272C210 268 220 274 234 266M206 316C222 308 236 314 252 304', '#5c605e', 4, { o: 0.6 });
    for (let i = 0; i < 46; i++) { const [x, y] = [110 + ((i * 61) % 168), 240 + ((i * 37) % 102)]; p.e(x, y, 2 + (i % 3) * 0.7, 1.8, ['#4c504e', '#f4f5f2', '#83786a'][i % 3], { o: 0.75 }); }
  });
});

/** The scanner of the warehouse: head with its window, the trigger in the curve, the grip below. In the 120 box, held level. */
export const scanpistool = teken('scanpistool', (p) => {
  p.p('M86 338H136C132 372 128 402 124 432C112 444 86 440 78 428Z', p.lin(78, 0, 136, 0, [0, '#5b676f'], [0.5, '#333d44'], [1, '#12181b']));
  const d = 'M48 312C44 288 60 276 84 274L176 270C190 270 200 276 204 284V336C198 344 188 346 176 344L142 342C136 352 130 356 120 356H78C58 352 50 334 48 312Z';
  p.p(d, '#6b4a04', { t: 'translate(3 6)', o: 0.7 }).p(d, p.lin(0, 270, 0, 356, [0, '#ffe07a'], [0.4, '#f2b81c'], [1, '#a87006'])).l('M66 292C78 282 100 282 172 279', '#fff6cf', 5, { o: 0.85 });
  p.p('M184 268L212 274V344L184 348Z', p.lin(184, 0, 212, 0, [0, '#4a555d'], [1, '#171d21'])).p('M204 282L211 283V336L204 338Z', '#e2412f').p('M96 292H150V306H96Z', '#333d44', { o: 0.85 });
  p.p('M136 346C146 356 148 372 138 384L130 380C136 368 134 358 128 350Z', '#d8402f');
});

/** The hand that keeps the tool: one line for a fist with a sleeve, so each tool can use it. */
export const vuist = (x: number, y: number, rotate: number, scale: number, wie: 'bram' | 'henk' | 'amina' | 'jada' = 'henk', mirror = false) => (
  <Hand pose="grip" x={x} y={y} rotate={rotate} scale={scale} skin={SKIN[wie]} mirror={mirror} arm={70}
    sleeve={wie === 'amina' ? [PAL.green, PAL.greenShade] : wie === 'jada' ? ['#f0bb22', PAL.yellowShade] : [PAL.blue, PAL.blueShade]} />
);
