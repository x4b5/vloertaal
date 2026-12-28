import { blok, teken, tint, type Stop, type Teken } from './teken';
import { kan } from './werkplaats';
import { Film } from '../film';
import { r1 } from '../kit';

/** Things of the nineteenth group of the weaker pictures (26 December 2026). */

const STAAL: Stop[] = [[0, '#6b7981'], [0.25, '#f4f7f8'], [0.55, '#b4c0c6'], [1, '#4a565e']];
const lees = (z: number) => { let n = z; return () => (n = (n * 16807) % 2147483647) / 2147483647; };

/** A magnifying glass: a steel rim, a red handle; the glass is clear. Its lens round (216, 200). */
export const loep = teken('loep', (p) => {
  p.g('rotate(45 216 200)', () => {
    p.p(blok(322, 180, 46, 40, 4), p.lin(0, 180, 0, 220, ...STAAL)).p('M362 172H470C488 172 492 184 492 200S488 228 470 228H362C356 214 356 186 362 172Z', p.lin(0, 172, 0, 228, [0, '#ffa294'], [0.25, '#ec5a4c'], [0.6, '#bb2a1f'], [1, '#6e110b'])).l('M376 182H470', '#ffd0c8', 5, { o: 0.8 }).l('M388 174V226M402 174V226M416 174V226', '#5a0d08', 3, { o: 0.45 }).p(blok(356, 170, 12, 60, 3), p.lin(0, 170, 0, 230, ...STAAL));
  });
  p.e(216, 200, 112, 112, p.rad(180, 160, 150, 150, [0, '#ffffff', 0.92], [0.6, '#dff1fb', 0.75], [1, '#9fcbe4', 0.8]));
  p.e(216, 200, 117, 117, 'none', { stroke: '#2b343a', sw: 24 }).e(216, 200, 118, 118, 'none', { stroke: p.lin(110, 90, 320, 310, [0, '#ffffff'], [0.3, '#93a1a9'], [0.6, '#dfe6e9'], [1, '#4a565e']), sw: 15 }).e(216, 200, 107, 107, 'none', { stroke: '#1b2125', sw: 3 });
});
/** The light on its glass. */
export const loepglans = teken('loepglans', (p) => { p.p('M136 190C136 146 168 116 208 112C176 130 156 158 152 200C146 206 138 202 136 190Z', '#ffffff', { o: 0.8 }).l('M262 284C284 272 298 252 302 230', '#ffffff', 6, { o: 0.7 }); });

/** A plate with a warm dinner: potatoes with gravy, broccoli, carrots and a piece of meat. */
export const warmbord = teken('warmbord', (p) => {
  p.grond(240, 396, 204, 26, 0.42);
  p.e(240, 306, 186, 88, '#7d8b93').e(240, 298, 186, 88, p.lin(54, 210, 426, 390, [0, '#ffffff'], [0.6, '#eceff1'], [1, '#b4c0c6'])).e(240, 299, 176, 80, 'none', { stroke: '#2f7ab8', sw: 4 }).e(240, 302, 138, 60, p.lin(0, 242, 0, 362, [0, '#c3cdd2'], [0.5, '#f1f4f5'], [1, '#ffffff']));
  // The gravy under the meat
  p.p('M262 300C290 286 350 288 362 312C366 340 320 352 284 346C250 344 236 316 262 300Z', '#6b3513', { o: 0.85 });
  // Broccoli
  const roos = (x: number, y: number, s: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => { p.p('M-10 8C-6 22 -8 32 -12 40H14C10 30 10 20 14 8Z', p.lin(-12, 0, 14, 0, [0, '#d3e8a4'], [1, '#7fa94a'])); const w = lees(x + 7); for (let i = 0; i < 38; i++) { const a = i * 2.4; const r = 3.7 * Math.sqrt(i); const [u, v] = [Math.cos(a) * r * 1.35, Math.sin(a) * r - 6]; const d = (v + 28) / 44; p.e(u, v, 6 + w() * 2, 5.4 + w() * 2, tint('#3f8a3a', 0.3 - d * 0.75 + (w() - 0.5) * 0.2)); } });
  roos(214, 254, 1); roos(262, 246, 1.12); roos(306, 258, 0.94);
  // Carrots
  for (const [x, y, a] of [[318, 290, 12], [342, 296, -20], [330, 274, 30], [300, 284, -8]]) p.g(`translate(${x} ${y}) rotate(${a})`, () => p.p('M-18 -7H16C21 -7 21 9 16 9H-18C-23 9 -23 -7 -18 -7Z', p.lin(0, -7, 0, 9, [0, '#ffc27a'], [0.5, '#f0801e'], [1, '#b24c0a'])));
  // Potatoes with parsley
  const pieper = (x: number, y: number, s: number, a: number) => p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => { p.e(3, 12, 36, 20, '#5e4a1a', { o: 0.35 }).p('M-36 2C-38 -16 -18 -26 2 -25C24 -26 38 -14 37 4C36 20 16 25 -4 24C-22 24 -35 18 -36 2Z', p.rad(-12, -12, 50, 42, [0, '#fff5c0'], [0.55, '#f2d36c'], [1, '#c08f2a'])).p('M-14 -23L6 -25L16 -4L-6 0Z', '#fffbe0', { o: 0.6 }); for (const [u, v] of [[-14, -8], [4, -14], [14, 4], [-4, 8], [22, -8]]) p.l(`M${u} ${v}l5 -2`, '#3f8a3a', 3); });
  pieper(156, 272, 0.95, -14); pieper(200, 300, 1, 8); pieper(142, 312, 0.98, 12);
  // A browned steak, cut once
  p.p('M226 320C232 298 268 296 300 300C334 300 354 312 348 332C340 354 300 358 266 352C238 352 220 340 226 320Z', '#2f1407').p('M226 314C232 292 268 288 300 292C334 292 354 304 348 324C340 346 300 350 266 344C238 344 220 334 226 314Z', p.rad(270, 304, 90, 40, [0, '#b8703c'], [0.6, '#84431c'], [1, '#4f220b'])).l('M248 306L276 338M276 298L306 342M306 298L332 332', '#3a1705', 6, { o: 0.75 }).l('M242 304C260 294 290 294 312 298', '#f2b98a', 4, { o: 0.75 });
});
/** A fork and a knife beside it, a little from above. */
export const couvert = teken('couvert', (p) => {
  const g = (x: number) => p.lin(x - 12, 0, x + 12, 0, ...STAAL);
  p.p('M22 386C20 340 26 316 25 296C10 288 12 262 13 232H17L20 270H24L25 230H29L30 270H34L37 232H41C42 262 44 288 33 296C32 316 38 340 36 386C34 392 24 392 22 386Z', '#1b2125', { o: 0.22, t: 'translate(5 5)' }).p('M22 386C20 340 26 316 25 296C10 288 12 262 13 232H17L20 270H24L25 230H29L30 270H34L37 232H41C42 262 44 288 33 296C32 316 38 340 36 386C34 392 24 392 22 386Z', g(28));
  p.p('M446 390C442 350 448 326 446 304L440 300C438 270 440 240 448 226C458 236 464 270 462 304L460 310C464 340 462 370 460 390C456 394 450 394 446 390Z', '#1b2125', { o: 0.22, t: 'translate(5 5)' }).p('M446 390C442 350 448 326 446 304L440 300C438 270 440 240 448 226C458 236 464 270 462 304L460 310C464 340 462 370 460 390C456 394 450 394 446 390Z', g(452));
});

/** A photo camera: black leather, a silver top with its dials, a big lens with coloured light in it. */
export const fototoestel = teken('fototoestel', (p) => {
  p.grond(246, 404, 206, 20, 0.42);
  p.p('M424 152L456 138V372L424 396Z', p.lin(424, 0, 456, 0, [0, '#14181b'], [1, '#39434a']));
  p.p(blok(36, 140, 392, 258, 22), p.lin(36, 140, 428, 398, [0, '#4a555c'], [0.4, '#262e33'], [1, '#0f1316']));
  const w = lees(4); let d = ''; for (let i = 0; i < 260; i++) d += `M${(44 + w() * 376).toFixed(0)} ${(206 + w() * 180).toFixed(0)}h.1`; p.l(d, '#6b7981', 2.6, { o: 0.45 });
  // The silver top with the hump of the viewfinder
  p.p('M36 202V160C36 146 44 138 58 138H158L180 92C184 84 190 82 198 82H272C280 82 286 84 290 92L312 138H408C420 138 428 146 428 160V202Z', p.lin(0, 82, 0, 202, [0, '#ffffff'], [0.4, '#cfd8dc'], [0.75, '#a3b0b7'], [1, '#6d7b83'])).l('M58 141H160L183 95C186 88 190 86 198 86H270', '#ffffff', 3, { o: 0.9 }).l('M36 202H428', '#39434a', 4).p('M424 142L444 134C452 134 456 138 456 146V196L428 202V156Z', '#59666e');
  p.p(blok(196, 100, 78, 40, 6), '#14181b').p(blok(202, 105, 66, 30, 4), p.lin(202, 105, 268, 135, [0, '#ffffff'], [0.5, '#dfe9ee'], [1, '#93a9b5'])); let v = ''; for (let i = 0; i < 9; i++) v += `M${208 + i * 7} 106V134`; p.l(v, '#b4c6cf', 1.6);
  // The dials and the button
  for (const [x, b, h] of [[84, 30, 22], [352, 34, 26]]) { p.p(blok(x - b, 140 - h, b * 2, h, 3), p.lin(x - b, 0, x + b, 0, ...STAAL)).e(x, 140 - h, b, 7, p.lin(x - b, 0, x + b, 0, [0, '#ffffff'], [1, '#93a1a9'])); let k = ''; for (let i = 0; i < 9; i++) k += `M${x - b + 5 + i * ((b * 2 - 10) / 8)} ${144 - h}V138`; p.l(k, '#4a565e', 2, { o: 0.7 }); }
  p.p(blok(136, 126, 24, 14, 3), p.lin(136, 0, 160, 0, [0, '#ff8f80'], [1, '#a11f16'])).e(148, 126, 12, 4, '#ff6a58');
  p.p(blok(342, 158, 58, 30, 6), '#4a565e').p(blok(346, 162, 50, 22, 4), p.lin(346, 162, 396, 184, [0, '#ffffff'], [0.5, '#fff5cf'], [1, '#d5dde1'])).e(70, 176, 9, 9, '#5a0d08').e(68, 174, 3, 3, '#ff9c90');
  // The lens
  p.e(240, 284, 112, 112, '#000000', { o: 0.45, t: 'translate(7 9)' }).e(240, 278, 110, 110, p.lin(130, 168, 350, 388, [0, '#ffffff'], [0.3, '#8d9ba3'], [0.6, '#dfe6e9'], [1, '#3b464d'])).e(240, 278, 98, 98, p.lin(150, 190, 330, 370, [0, '#39434a'], [1, '#0b0f12']));
  let r = ''; for (let i = 0; i < 60; i++) { const h = i * 0.10472; r += `M${(240 + Math.cos(h) * 97).toFixed(1)} ${(278 + Math.sin(h) * 97).toFixed(1)}L${(240 + Math.cos(h) * 88).toFixed(1)} ${(278 + Math.sin(h) * 88).toFixed(1)}`; } p.l(r, '#77858f', 2.6);
  p.e(240, 278, 80, 80, '#0b0f12', { stroke: '#59666e', sw: 4 }).e(240, 278, 68, 68, p.rad(226, 262, 74, 74, [0, '#5f8fd0'], [0.35, '#28407e'], [0.75, '#151b3c'], [1, '#05070f'])).e(240, 278, 40, 40, p.rad(232, 270, 44, 44, [0, '#8a5cbc'], [0.5, '#2d2a66'], [1, '#090b1c'])).e(240, 278, 16, 16, '#04050a');
  p.p('M186 262C190 232 214 216 240 216C222 226 206 242 202 266C196 274 188 272 186 262Z', '#ffffff', { o: 0.8 }).e(266, 312, 14, 8, '#7ad0c0', { o: 0.55, t: 'rotate(-40 266 312)' }).e(276, 300, 5, 5, '#ffffff', { o: 0.7 });
});

/** A graduation cap with its tassel over a rolled diploma. */
export const baretdiploma = teken('baretdiploma', (p) => {
  p.grond(240, 432, 184, 15, 0.4);
  // The roll
  p.p('M66 344C52 344 46 360 46 380S52 416 66 416H410V344Z', p.lin(0, 344, 0, 416, [0, '#fffdf4'], [0.35, '#fbf3df'], [1, '#c9b78f'])).e(410, 380, 20, 36, p.lin(392, 344, 430, 416, [0, '#e9dcbc'], [1, '#a8925f'])).e(410, 380, 13, 25, '#fbf3df', { stroke: '#9a8350', sw: 2.4 }).e(411, 380, 6, 13, '#6e5a2c').l('M70 352H400', '#ffffff', 4, { o: 0.8 }).l('M60 398H398', '#b39c6a', 2, { o: 0.6 });
  p.p('M206 341C202 366 202 394 206 419H244C240 394 240 366 244 341Z', p.lin(0, 341, 0, 419, [0, '#ff8f80'], [0.3, '#dd3f32'], [1, '#86170f'])).p('M214 388L186 446L204 440L212 456L236 398ZM236 388L262 446L246 442L236 456L220 398Z', p.lin(186, 388, 262, 456, [0, '#e2483b'], [1, '#8f1c14'])).p('M200 372C188 356 192 344 206 350L224 370L242 350C258 344 262 358 248 374C260 390 254 402 240 396L224 380L208 396C194 402 190 388 200 372Z', p.lin(190, 346, 260, 400, [0, '#ff7a6a'], [1, '#a5241a'])).e(224, 373, 11, 11, '#c22f25');
  // The cap: the band, then the board with its thickness
  p.p('M142 176V250C176 292 304 292 338 250V176Z', p.lin(142, 0, 338, 0, [0, '#3a4a6e'], [0.35, '#24304f'], [1, '#0c1226'])).p('M142 238C176 280 304 280 338 238V250C304 292 176 292 142 250Z', '#0a0f20', { o: 0.6 });
  p.p('M240 232L444 142V152L240 244L36 152V142Z', '#0a0f20').p('M240 54L444 142L240 232L36 142Z', p.lin(80, 70, 380, 220, [0, '#5a6c98'], [0.4, '#32416a'], [1, '#17203c'])).l('M36 142L240 54L444 142', '#93a4cc', 3, { o: 0.7 }).l('M60 143L240 221', '#0a0f20', 2, { o: 0.4 });
  p.e(240, 141, 17, 9, '#0a0f20', { t: 'translate(3 4)', o: 0.6 }).e(240, 140, 16, 8.5, p.rad(234, 136, 20, 12, [0, '#ffe58a'], [1, '#b8860b']));
  const k = 'M240 140C300 142 350 158 372 178C380 190 378 214 378 232'; p.l(k, '#7d5a14', 8, { t: 'translate(2 3)', o: 0.6 }).l(k, '#e8b423', 7).l(k, '#fff0b0', 2.4, { dash: '5 5' });
  p.p('M364 232H392L398 306C390 312 366 312 358 306Z', p.lin(358, 0, 398, 0, [0, '#ffe58a'], [0.5, '#e8b423'], [1, '#8f670b'])).l('M368 246L364 306M376 246L375 308M384 246L386 308M390 246L395 304', '#7d5a14', 2, { o: 0.6 }).p(blok(364, 226, 28, 16, 5), p.lin(364, 0, 392, 0, [0, '#fff0b0'], [1, '#a9780f']));
});

/** The skin round a pair of eyes, with brows, nose bridge and lids; the holes of the eyes are for `oogwit` and the irises. */
const OOG = (x: number) => `M${x - 64} 250C${x - 40} 214 ${x + 18} 204 ${x + 62} 240C${x + 34} 276 ${x - 26} 282 ${x - 64} 250Z`;
export const oogwit = teken('oogwit', (p) => { for (const x of [134, 346]) p.p(OOG(x), p.lin(0, 206, 0, 280, [0, '#b9c2c8'], [0.35, '#f6f8f8'], [1, '#e2e2e0'])).e(x - 58, 251, 7, 6, '#d98f80', { o: 0.8 }); });
export const iris = teken('iris', (p) => {
  for (const x of [134, 346]) {
    p.e(x + 14, 240, 33, 34, '#1f1209').e(x + 14, 240, 30, 31, p.rad(x + 18, 250, 32, 33, [0, '#b87a42'], [0.6, '#754420'], [1, '#3a1e0c'])); let s = ''; for (let i = 0; i < 28; i++) { const h = i * 0.2244; s += `M${(x + 14 + Math.cos(h) * 15).toFixed(1)} ${(240 + Math.sin(h) * 15).toFixed(1)}L${(x + 14 + Math.cos(h) * 27).toFixed(1)} ${(240 + Math.sin(h) * 27).toFixed(1)}`; } p.l(s, '#e0a868', 1.8, { o: 0.5 });
    p.e(x + 14, 240, 14, 14, '#080504').e(x + 4, 228, 7, 8, '#ffffff').e(x + 24, 254, 4, 4, '#ffffff', { o: 0.6 });
  }
});
export const oogband = teken('oogband', (p) => {
  const kader = blok(14, 104, 452, 252, 44);
  // The other way round than the frame, so that they stay open
  const gat = [134, 346].map((x) => `M${x - 64} 250C${x - 26} 282 ${x + 34} 276 ${x + 62} 240C${x + 18} 204 ${x - 40} 214 ${x - 64} 250Z`).join('');
  p.p(`M58 104H422C446 104 466 124 466 148V312C466 336 446 356 422 356H58C34 356 14 336 14 312V148C14 124 34 104 58 104Z${gat}`, p.lin(14, 104, 466, 356, [0, '#f8d2b2'], [0.5, '#efbf98'], [1, '#d39a72']));
  p.in(kader, () => {
    // Nose bridge, sockets, cheeks
    p.p('M214 214C224 262 214 320 204 360H276C266 320 256 262 266 214C254 204 226 204 214 214Z', p.lin(204, 0, 276, 0, [0, '#c98f68', 0.3], [0.45, '#ffe3cb', 0.65], [1, '#b87a52', 0.35]));
    for (const x of [134, 346]) {
      p.l(`M${x - 66} 236C${x - 40} 196 ${x + 22} 186 ${x + 66} 224`, '#b87a52', 5, { o: 0.65 }).l(`M${x - 52} 276C${x - 20} 298 ${x + 24} 294 ${x + 52} 268`, '#b87a52', 4, { o: 0.5 }).gloed(x + 4, 312, 70, 24, '#f2a98a', 0.35).gloed(x, 196, 74, 16, '#a86e48', 0.3);
      // The lid with its lashes
      p.l(`M${x - 66} 251C${x - 40} 212 ${x + 18} 202 ${x + 65} 241`, '#20140c', 8).l(`M${x - 58} 256C${x - 26} 282 ${x + 32} 278 ${x + 60} 246`, '#8a5636', 3);
      let w = ''; for (let i = 0; i < 13; i++) { const t = i / 12; const [u, v] = [x - 60 + t * 124, 244 - Math.sin(t * 2.7 + 0.25) * 31]; w += `M${u.toFixed(0)} ${v.toFixed(0)}l${((t - 0.35) * 16).toFixed(0)} ${(-9 - Math.sin(t * 3.1) * 5).toFixed(0)}`; } p.l(w, '#20140c', 2.6);
      // The brow: hairs that lie over each other
      const k = x < 240 ? 1 : -1; let h = ''; for (let i = 0; i < 46; i++) { const t = (i % 23) / 22; const [u, v] = [x - k * -58 - k * t * 124, 168 - Math.sin(t * 2.4 + 0.5) * 20 + (i > 22 ? 6 : 0)]; h += `M${u.toFixed(0)} ${(v + 5).toFixed(0)}l${(-k * 13).toFixed(0)} ${(-9 + t * 12).toFixed(0)}`; } p.l(h, '#4f3018', 4.6);
    }
  });
});

/** A birthday cake with cream, berries and three burning candles. */
const taart = teken('verjaardagstaart', (p) => {
  p.grond(240, 428, 196, 16, 0.42);
  p.e(240, 408, 190, 24, '#8d9ba3').e(240, 402, 190, 24, p.lin(50, 380, 430, 426, [0, '#ffffff'], [0.6, '#e4eaed'], [1, '#aab6bc'])).e(240, 402, 150, 16, '#c3cdd2');
  const zij = 'M96 236V384C96 412 384 412 384 384V236Z';
  p.v(zij, p.lin(96, 0, 384, 0, [0, '#e0b278'], [0.25, '#f8dcaa'], [0.6, '#dda968'], [1, '#9a6530']), () => {
    const w = lees(8); for (let i = 0; i < 90; i++) p.e(98 + w() * 284, 250 + w() * 150, 2 + w() * 3, 1.4 + w() * 2, w() > 0.5 ? '#b98247' : '#fff0d0', { o: 0.6 });
    for (const [y, k] of [[300, '#fffaf0'], [348, '#fffaf0']] as const) p.l(`M92 ${y}C130 ${y + 26} 350 ${y + 26} 388 ${y}`, k, 14).l(`M92 ${y + 3}C130 ${y + 29} 350 ${y + 29} 388 ${y + 3}`, '#d42a3a', 6).l(`M92 ${y + 9}C130 ${y + 35} 350 ${y + 35} 388 ${y + 9}`, '#8a5a2c', 2, { o: 0.5 });
  });
  // The cream with its drips
  p.p('M92 236C92 206 388 206 388 236V262C388 282 368 282 366 266C362 284 338 300 334 276C326 268 316 274 314 286C308 306 286 302 284 284C276 274 262 278 260 296C254 314 230 312 228 292C220 280 206 286 204 292C196 308 176 302 176 282C168 272 156 276 152 284C142 296 128 286 128 272C118 266 114 274 108 272C96 272 92 262 92 252Z', p.lin(92, 0, 388, 0, [0, '#eee7dc'], [0.28, '#ffffff'], [0.7, '#f6f0e6'], [1, '#c3b8a6'])).l('M108 266C100 262 100 252 104 246M204 288C202 280 206 272 214 270M314 280C312 272 318 264 326 264', '#ffffff', 4);
  p.e(240, 234, 148, 27, p.lin(92, 208, 388, 260, [0, '#ffffff'], [1, '#e9e2d6']));
  // Candles, then berries and rosettes round the edge
  const toef = (x: number, y: number) => p.e(x, y + 6, 20, 8, '#b9ad9a', { o: 0.5 }).p(`M${x - 20} ${y + 2}C${x - 22} ${y - 10} ${x - 10} ${y - 12} ${x - 10} ${y - 16}C${x - 8} ${y - 24} ${x + 2} ${y - 24} ${x + 2} ${y - 32}C${x + 6} ${y - 24} ${x + 12} ${y - 20} ${x + 10} ${y - 14}C${x + 20} ${y - 10} ${x + 22} ${y - 2} ${x + 18} ${y + 4}C${x + 8} ${y + 10} ${x - 12} ${y + 10} ${x - 20} ${y + 2}Z`, p.lin(x - 20, 0, x + 20, 0, [0, '#ffffff'], [0.6, '#fbf5ea'], [1, '#d0c4b0'])).l(`M${x - 14} ${y - 8}C${x - 4} ${y - 4} ${x + 6} ${y - 8} ${x + 10} ${y - 13}M${x - 6} ${y - 18}C${x} ${y - 16} ${x + 4} ${y - 18} ${x + 6} ${y - 22}`, '#c9bca6', 2.4);
  const bes = (x: number, y: number, k = '#d42a3a') => p.e(x, y, 13, 12, p.rad(x - 4, y - 5, 16, 15, [0, tint(k, 0.55)], [0.5, k], [1, tint(k, -0.45)])).e(x - 4, y - 5, 3.4, 2.6, '#ffffff', { o: 0.85 });
  for (const x of [140, 240, 340]) toef(x, 220 - (x === 240 ? 5 : 0)); for (const x of [190, 290]) bes(x, 214, '#34489a');
  for (const [x, k, y] of [[164, '#2f86c6', 236], [240, '#d42a3a', 242], [316, '#3f9b4a', 236]] as const) {
    p.e(x, y, 13, 5, '#8a7c66', { o: 0.5 }).p(`M${x - 9} 116V${y - 2}C${x - 9} ${y + 3} ${x + 9} ${y + 3} ${x + 9} ${y - 2}V116Z`, p.lin(x - 9, 0, x + 9, 0, [0, tint(k, 0.2)], [0.35, tint(k, 0.55)], [1, tint(k, -0.35)])); let s = ''; for (let i = 0; i < 5; i++) s += `M${x - 9} ${140 + i * 24}L${x + 9} ${126 + i * 24}`; p.l(s, '#ffffff', 5, { o: 0.75, cap: 'butt' }).e(x, 116, 9, 3.4, tint(k, 0.5)).l(`M${x} 116C${x + 1} 110 ${x - 1} 106 ${x} 100`, '#20140c', 3);
  }
  for (const x of [122, 190, 290, 358]) toef(x, 252 - Math.abs(x - 240) * 0.06); for (const x of [156, 240, 324]) bes(x, 252 - (x === 240 ? -3 : 0));
});
const taartvlam = (x: number) => teken(`taartvlam${x}`, (p) => {
  p.gloed(x, 76, 40, 46, '#ffd25a', 0.5).p(`M${x} 38C${x + 18} 62 ${x + 17} 82 ${x + 12} 94C${x + 6} 104 ${x - 6} 104 ${x - 12} 94C${x - 17} 82 ${x - 12} 62 ${x} 38Z`, p.lin(0, 38, 0, 102, [0, '#ffb02e'], [0.6, '#f5761a'], [1, '#c9430e'])).p(`M${x} 62C${x + 9} 76 ${x + 9} 88 ${x + 6} 96C${x + 3} 101 ${x - 3} 101 ${x - 6} 96C${x - 9} 88 ${x - 7} 76 ${x} 62Z`, '#fff3b8');
})();
/** The three flames flicker, each in its own time. */
export const verjaardagstaart = () => (
  <>
    {taart()}
    <Film ms={4200} draw={(t) => (
      <>
        {[164, 240, 316].map((x, i) => {
          const w = Math.min(1, (1 - t) * 6);
          const a = Math.sin(t * 31 + i * 2) * 0.6 + Math.sin(t * 47 + i * 4) * 0.4;
          return <g key={x} transform={`translate(${x / 4} 25.500) skewX(${r1(9 * a * w)}) scale(${(1 - 0.05 * a * w).toFixed(3)} ${(1 + 0.1 * a * w).toFixed(3)}) translate(${-x / 4} -25.500)`}>{taartvlam(x)}</g>;
        })}
      </>
    )} />
  </>
);

/** A party popper: a striped cardboard cone with a gold rim, curling streamers and confetti that shoot out. */
export const knaller = teken('knaller', (p) => {
  p.grond(150, 440, 110, 10, 0.3);
  const slinger = (d: string, k: string) => p.l(d, tint(k, -0.45), 15, { t: 'translate(2 5)', o: 0.45 }).l(d, tint(k, -0.3), 13).l(d, k, 9, { t: 'translate(-1 -2)' }).l(d, tint(k, 0.6), 2.6, { t: 'translate(-2 -4)', o: 0.9 });
  slinger('M196 262C170 214 214 196 232 176C254 150 214 126 238 98C256 78 240 54 254 36', '#8a5cbc');
  slinger('M232 296C284 250 322 256 340 288C356 318 396 300 392 266C390 244 418 236 440 250', '#d42a3a');
  slinger('M216 278C240 214 290 218 296 184C300 150 352 160 350 124C348 104 366 92 384 98', '#f0b41c');
  // The cone, lying to the lower left
  const d = 'M150 250L252 350L70 436C60 440 50 430 54 420Z';
  p.v(d, p.lin(110, 300, 190, 390, [0, '#8fd0f2'], [0.4, '#2f86c6'], [1, '#123f63']), () => {
    for (const [a, b] of [[0.2, 0.36], [0.52, 0.68], [0.82, 0.96]]) { const q = (t: number, z: number): string => { const [u, v] = z ? [252, 350] : [150, 250]; return `${(u + (58 - u) * t).toFixed(0)} ${(v + (432 - v) * t).toFixed(0)}`; }; p.p(`M${q(a, 0)}L${q(b, 0)}L${q(b, 1)}L${q(a, 1)}Z`, p.lin(110, 300, 190, 390, [0, '#ffe58a'], [0.45, '#f0b41c'], [1, '#8f670b'])); }
    p.l('M152 262L64 420', '#ffffff', 8, { o: 0.45 });
  });
  p.e(201, 300, 72, 27, p.lin(150, 250, 252, 350, [0, '#fff0b0'], [0.5, '#e2ab34'], [1, '#8a5f0c']), { t: 'rotate(44.400 201 300)' }).e(202, 299, 60, 19, p.lin(150, 250, 252, 350, [0, '#1b2b4a'], [1, '#4b6a9a']), { t: 'rotate(44.400 202 299)' });
  // Streamers come out of the hole
  p.l('M204 288L196 262M212 292L216 278M220 302L232 296', '#ffd45e', 7, { o: 0.9 });
  const w = lees(23); const K = ['#d42a3a', '#2f86c6', '#3f9b4a', '#f0b41c', '#8a5cbc', '#f07a2c'];
  for (let i = 0; i < 46; i++) { const h = -0.3 - w() * 1.15; const r = 110 + w() * 230; const [x, y] = [208 + Math.cos(h) * r, 288 + Math.sin(h) * r]; const s = 0.7 + w() * 0.8; const k = K[i % 6]; p.g(`translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(w() * 180).toFixed(0)}) scale(${s.toFixed(2)} ${(s * (0.45 + w() * 0.55)).toFixed(2)})`, () => { if (i % 3) p.p('M-8 -6H8V6H-8Z', p.lin(-8, -6, 8, 6, [0, tint(k, 0.4)], [1, tint(k, -0.2)])); else p.e(0, 0, 7, 7, p.lin(-7, -7, 7, 7, [0, tint(k, 0.4)], [1, tint(k, -0.2)])); }); }
});

/** A drinking glass on a tray: its foot at (x, y), 116 high, filled to `t`. */
const glas = (p: Teken, x: number, y: number, k: string, vol: number) => {
  const [B, O, H] = [42, 31, 142]; const u = (t: number) => O + (B - O) * t;
  p.e(x + 6, y + 4, 40, 10, '#000000', { o: 0.4 });
  p.p(`M${x - B} ${y - H}L${x - O} ${y}C${x - O} ${y + 9} ${x + O} ${y + 9} ${x + O} ${y}L${x + B} ${y - H}Z`, p.lin(x - B, 0, x + B, 0, [0, '#cfe6f0', 0.85], [0.25, '#ffffff', 0.7], [0.8, '#cfe6f0', 0.6], [1, '#8fb6c8', 0.9]));
  const l = y - H * vol; const b = u(vol) - 3; p.p(`M${x - b} ${l}L${x - O + 3} ${y - 9}C${x - O + 3} ${y} ${x + O - 3} ${y} ${x + O - 3} ${y - 9}L${x + b} ${l}Z`, p.lin(x - b, 0, x + b, 0, [0, tint(k, -0.1)], [0.25, tint(k, 0.45)], [0.6, k], [1, tint(k, -0.35)])).e(x, l, b, 8, tint(k, 0.4)).e(x, y - H, B, 9, '#ffffff', { o: 0.35, stroke: '#a9c4d0', sw: 3 }).l(`M${x - B + 9} ${y - H + 16}L${x - O + 7} ${y - 16}`, '#ffffff', 6, { o: 0.75 });
};
/** A round serving tray with a rubber mat, two drinks on it. */
export const serveerblad = teken('serveerblad', (p) => {
  p.e(240, 292, 204, 60, '#14181b').e(240, 276, 204, 62, p.lin(36, 214, 444, 338, [0, '#ffffff'], [0.3, '#93a1a9'], [0.6, '#dfe6e9'], [1, '#4a565e'])).e(240, 280, 188, 53, p.lin(0, 227, 0, 333, [0, '#0f1316'], [0.4, '#2b343a'], [1, '#4f5c64'])).p('M62 282C70 316 150 336 240 334C180 326 100 310 80 270Z', '#ffffff', { o: 0.12 });
  glas(p, 164, 274, '#f08a1e', 0.66); glas(p, 312, 262, '#8fcdea', 0.6);
  p.p('M286 176L308 170L318 190L296 197Z', '#ffffff', { o: 0.55, stroke: '#d5edf7', sw: 2 }).p('M316 184L336 180L342 200L322 204Z', '#ffffff', { o: 0.45, stroke: '#d5edf7', sw: 2 });
  p.p('M196 128C190 108 206 92 224 96C238 100 242 116 234 128L226 120C228 110 210 106 206 124Z', '#f5a623').p('M200 128C196 114 208 100 222 103L226 118C218 110 208 114 206 126Z', '#ffe2a0');
});

/** A clean dinner plate from the front. */
export const schoonbord = teken('schoonbord', (p) => {
  p.e(194, 266, 146, 146, '#77858f', { o: 0.9 }).e(184, 250, 146, 146, p.lin(70, 130, 300, 380, [0, '#ffffff'], [0.6, '#eef1f3'], [1, '#b4c0c6'])).e(184, 250, 135, 135, 'none', { stroke: '#2f7ab8', sw: 5 }).e(184, 250, 126, 126, 'none', { stroke: '#2f7ab8', sw: 2 }).e(184, 252, 92, 92, p.lin(110, 170, 260, 340, [0, '#b9c4ca'], [0.35, '#eceff1'], [1, '#ffffff'])).e(184, 254, 86, 86, p.lin(110, 170, 260, 340, [0, '#dfe5e8'], [1, '#fbfcfc'])).p('M66 218C76 166 118 130 166 122C130 146 104 180 96 226C84 234 70 230 66 218Z', '#ffffff', { o: 0.9 });
});
/** A checked tea towel, bunched under a hand. */
export const theedoek = teken('theedoek', (p) => {
  const d = 'M232 164C252 140 286 150 316 140C352 128 392 134 420 152C438 196 440 250 434 300C436 340 432 372 430 392C404 416 376 396 352 384C330 414 292 412 266 390C262 340 226 300 222 246C218 208 222 178 232 164Z';
  p.p(d, '#20282e', { o: 0.3, t: 'translate(6 9)' }).v(d, p.lin(222, 140, 434, 410, [0, '#ffffff'], [0.6, '#f3eee6'], [1, '#c9c0b2']), () => {
    for (let i = 0; i < 7; i++) p.l(`M${236 + i * 32} 120C${222 + i * 32} 200 ${254 + i * 31} 300 ${262 + i * 28} 420`, '#d42a2a', 13, { o: 0.62, cap: 'butt' });
    for (let i = 0; i < 9; i++) p.l(`M200 ${168 + i * 32}C270 ${150 + i * 33} 360 ${172 + i * 30} 450 ${150 + i * 31}`, '#d42a2a', 13, { o: 0.5, cap: 'butt' });
    p.p('M286 140C268 200 290 300 330 404H352C314 310 296 210 312 136Z', '#5a1410', { o: 0.24 }).p('M372 130C362 200 372 300 398 404H416C392 300 384 210 396 134Z', '#5a1410', { o: 0.26 }).p('M252 150C240 210 262 310 300 404H312C276 310 258 214 270 148Z', '#ffffff', { o: 0.5 }).p('M338 134C326 200 340 300 372 396H384C356 300 344 206 356 130Z', '#ffffff', { o: 0.45 });
  });
});

/** A clear measuring cup: its back wall (`beker`), and in front of the liquid its walls, scale and red line (`bekervoor`). Inside from (210, 232) to (390, 418). */
export const doseerbeker = teken('doseerbeker', (p) => { p.grond(300, 422, 108, 13, 0.42).p('M206 232L222 404C224 416 232 422 244 422H356C368 422 376 416 378 404L394 232Z', p.lin(206, 0, 394, 0, [0, '#a9cbdc', 0.75], [0.3, '#f4fafd', 0.6], [1, '#a9cbdc', 0.75])).e(300, 232, 94, 18, '#dbeef7', { o: 0.7 }); });
export const doseerbekerVoor = teken('doseerbeker-voor', (p) => {
  const w = 'M206 232L222 404C224 416 232 422 244 422H356C368 422 376 416 378 404L394 232'; p.l(w, '#7fa3b5', 8, { o: 0.75 }).l(w, '#ffffff', 3.4, { t: 'translate(-1 -1)', o: 0.9 }).e(300, 232, 94, 18, 'none', { stroke: '#7fa3b5', sw: 7 }).e(300, 231, 94, 18, 'none', { stroke: '#ffffff', sw: 3 });
  p.l('M238 272H258M240 292H252M244 352H264M245 372H257M247 392H267', '#1f3550', 6).l('M238 312H284', '#d42a1e', 9).p('M356 254L372 256L362 396C360 404 350 404 350 396Z', '#ffffff', { o: 0.5 });
});
/** A bottle of cleaning liquid standing up, its middle at (240, 240), the neck at the top. */
export const doseerfles = teken('doseerfles', (p) => {
  p.p('M224 148V112H256V148C292 156 304 172 304 196V330C304 344 296 352 282 352H198C184 352 176 344 176 330V196C176 172 188 156 224 148Z', p.lin(176, 0, 304, 0, [0, '#a87ad8'], [0.25, '#d9bcf5'], [0.5, '#8a5cbc'], [1, '#4a2a70'])).p(blok(214, 122, 52, 26, 5), p.lin(214, 0, 266, 0, [0, '#ffffff'], [0.5, '#e4eaed'], [1, '#93a1a9'])).l('M222 124V146M231 124V146M240 124V146M249 124V146M258 124V146', '#8d9ba3', 2).p(blok(226, 100, 28, 14, 3), '#5c3687');
  p.p(blok(188, 204, 104, 112, 6), p.lin(188, 0, 292, 0, [0, '#ffffff'], [0.7, '#f1eef6'], [1, '#c3b6d4'])).p(blok(188, 204, 104, 26, 5), '#2f86c6').l('M200 217H262', '#ffffff', 6).p('M240 242C256 262 258 272 254 280C248 290 232 290 226 280C222 272 224 262 240 242Z', p.lin(222, 242, 258, 290, [0, '#8fd0f2'], [1, '#2f86c6'])).l('M202 302H278', '#93a1a9', 5).l('M190 196C190 180 200 168 220 162', '#ffffff', 6, { o: 0.7 });
});

/** A sandwich cut into triangles, standing: the cut side (bread, cheese, tomato, lettuce, bread) to us. Its foot from x to x + 128 at y. */
const driehoek = (p: Teken, x: number, y: number) => p.g(`translate(${x} ${y})`, () => {
  p.p('M4 0L56 -112C60 -120 70 -120 74 -114L128 -10L112 4Z', p.lin(0, -110, 128, 0, [0, '#c98a45'], [1, '#8a5524']));
  const l = (a: number, b: number, k: string, k2: string) => p.p(`M${a} ${2 - a * 0.06}L${58 + a * 0.16} ${-112 + a * 0.1}L${58 + b * 0.16} ${-112 + b * 0.1}L${b} ${2 - b * 0.06}Z`, p.lin(0, -110, 0, 0, [0, k], [1, k2]));
  l(0, 128, '#a5692e', '#8a5524'); l(5, 44, '#fbeccb', '#e6c48e'); l(44, 56, '#ffd45e', '#e2a01c'); l(56, 68, '#f0604a', '#b8261c'); l(68, 82, '#a6d85c', '#4f8f2c'); l(82, 122, '#fbeccb', '#dcb57c');
  p.p('M40 0C44 8 54 8 58 0ZM66 0C70 9 84 8 86 -4Z', '#8cc84b').l('M70 -6C72 -40 66 -70 66 -96M77 -6C78 -40 72 -70 69 -96', '#3f7a22', 2, { o: 0.5 });
  const w = lees(x + 3); for (let i = 0; i < 16; i++) { const t = w() * 0.75; const a = i % 2 ? 14 + w() * 22 : 90 + w() * 24; p.e(a + (64 - a) * t, -4 - 108 * t, 2.4, 1.6, '#c79a5c', { o: 0.7 }); }
});
const appeltje = (p: Teken) => p.p('M322 212C306 200 278 206 274 236C270 268 290 304 322 304C354 304 374 268 370 236C366 206 338 200 322 212Z', p.rad(306, 232, 66, 76, [0, '#ff7a64'], [0.4, '#d8322c'], [1, '#7d1016'])).e(322, 214, 18, 6, '#7d1016', { o: 0.6 }).l('M322 214C322 200 326 192 332 186', '#5a3517', 6).p('M328 198C336 180 356 176 370 182C362 200 344 206 328 198Z', p.lin(328, 180, 370, 204, [0, '#8cc84b'], [1, '#3f7a22'])).e(296, 236, 8, 13, '#ffffff', { o: 0.7, t: 'rotate(20 296 236)' });
/** An open lunch box of plastic with its lid up; the back half first, then what lies in it, then the front. */
const doos = (k: string, wat: (p: Teken) => void): ((p: Teken) => void) => (p) => {
  p.grond(250, 420, 204, 20, 0.42);
  // The lid stands up at the back
  p.p('M122 226L114 84C114 70 122 62 136 62H398C412 62 420 70 420 84L424 226Z', p.lin(114, 62, 420, 226, [0, tint(k, 0.5)], [0.5, tint(k, 0.2)], [1, tint(k, -0.15)])).p('M138 216L132 92C132 84 136 80 144 80H390C398 80 402 84 402 92L406 216Z', p.lin(132, 80, 400, 216, [0, tint(k, -0.35)], [1, tint(k, 0.05)])).l('M130 68H400', '#ffffff', 4, { o: 0.7 }).l('M150 100L154 196', '#ffffff', 6, { o: 0.3 }).p(blok(168, 214, 44, 16, 4), tint(k, -0.4)).p(blok(334, 214, 44, 16, 4), tint(k, -0.4));
  p.p('M64 280L122 224H424L372 280Z', p.lin(0, 224, 0, 280, [0, tint(k, -0.6)], [1, tint(k, -0.4)]));
  wat(p);
  // The side, the front, the rim, the clip
  p.p('M372 274L428 220V338C428 346 426 350 420 356L372 410Z', p.lin(372, 0, 428, 0, [0, tint(k, -0.32)], [1, tint(k, -0.52)])).p('M60 274H376V392C376 404 368 412 356 412H86C72 412 66 404 65 392Z', p.lin(60, 274, 376, 412, [0, tint(k, 0.28)], [0.4, k], [1, tint(k, -0.28)]));
  p.p('M52 270C52 262 56 260 62 260H374C382 260 386 262 386 270V280C386 288 382 290 374 290H62C56 290 52 288 52 280Z', p.lin(0, 260, 0, 290, [0, tint(k, 0.65)], [0.45, tint(k, 0.2)], [1, tint(k, -0.25)])).p('M382 262L430 214L438 222V234L386 286Z', p.lin(382, 0, 438, 0, [0, tint(k, -0.1)], [1, tint(k, -0.4)]));
  p.p(blok(180, 254, 76, 62, 8), '#14181b', { o: 0.3, t: 'translate(4 5)' }).p(blok(180, 252, 76, 62, 8), p.lin(0, 252, 0, 314, [0, '#ffffff'], [0.5, '#e4eaed'], [1, '#a9b6bd'])).l('M192 300H244M192 292H244', '#93a1a9', 3).l('M84 306V384', '#ffffff', 7, { o: 0.35 });
};
export const lunchdoos = teken('lunchdoos', doos('#3f9b4a', (p) => { driehoek(p, 84, 280); driehoek(p, 164, 284); appeltje(p); }));
export const lunchdoosBlauw = teken('lunchdoos-blauw', doos('#2f7fc4', (p) => { driehoek(p, 78, 280); driehoek(p, 156, 284); appeltje(p); }));
/** The measuring jug, half full. */
export const kanMaat = kan('kanmaat', 0.5);

/** A laid table seen a little from above: planks, an edge, four legs. The top runs from y 272 (back) to 348. */
export const dektafel = teken('dektafel', (p) => {
  p.grond(240, 456, 200, 14, 0.3);
  const h = p.lin(0, 350, 0, 460, [0, '#6e4320'], [0.3, '#a06a38'], [1, '#7c4f27']);
  for (const x of [92, 372]) p.p(`M${x} 350H${x + 16}L${x + 14} 424H${x + 2}Z`, '#5a3517');
  for (const x of [46, 412]) p.p(`M${x} 350H${x + 24}L${x + 20} 460H${x + 4}Z`, h).l(`M${x + 6} 366V450`, '#d9a66c', 3, { o: 0.5 });
  p.p('M38 366H442V388H38Z', p.lin(0, 366, 0, 388, [0, '#4a2a10'], [1, '#8a5a30']));
  const d = 'M76 268H404L450 350H30Z';
  p.v(d, p.lin(76, 268, 404, 350, [0, '#e0b278'], [0.5, '#c98f52'], [1, '#a86e38']), () => {
    for (let i = 1; i < 5; i++) p.l(`M${76 + i * 65.6} 266L${30 + i * 84} 352`, '#7c4f27', 2.4, { o: 0.7 });
    const w = lees(31); for (let i = 0; i < 34; i++) { const [x, y] = [30 + w() * 380, 274 + w() * 72]; p.l(`M${x.toFixed(0)} ${y.toFixed(0)}l${((x - 240) * -0.05).toFixed(0)} 9`, w() > 0.5 ? '#8a5a30' : '#f0cc98', 1.6, { o: 0.4 }); }
    p.l('M78 271H402', '#ffe9c8', 4, { o: 0.8 });
  });
  p.p('M28 348H452L450 368H30Z', p.lin(0, 348, 0, 368, [0, '#c08a52'], [0.3, '#96602f'], [1, '#66401c']));
});

/** A long table with a white cloth: two chafing dishes, a jug of orange juice, plates, a basket with rolls. */
export const ontbijtbuffet = teken('ontbijtbuffet', (p) => {
  p.grond(240, 424, 226, 14, 0.4);
  p.p('M52 236H428L462 318H18Z', p.lin(0, 236, 0, 318, [0, '#d8e0e4'], [1, '#ffffff']));
  // The hanging cloth with soft folds
  p.p('M18 316H462V414C446 424 430 408 412 416C394 424 376 408 356 416C338 424 318 408 298 416C278 424 260 408 240 416C222 424 204 408 184 416C164 424 146 408 126 416C106 424 90 408 70 416C52 424 34 410 18 414Z', p.lin(18, 0, 462, 0, [0, '#dfe5e8'], [0.15, '#ffffff'], [0.7, '#eef1f3'], [1, '#b9c4ca']));
  for (let i = 0; i < 9; i++) { const x = 44 + i * 48; p.p(`M${x} 322C${x + 5} 350 ${x - 9} 384 ${x - 12} 414H${x + 11}C${x + 11} 380 ${x + 11} 350 ${x + 5} 322Z`, '#7d8f9a', { o: 0.2 }).l(`M${x + 14} 326C${x + 18} 354 ${x + 16} 384 ${x + 19} 412`, '#ffffff', 5, { o: 0.8 }); }
  p.l('M20 318H460', '#b4c0c6', 3);
  const schaal = (x: number) => p.g(`translate(${x} 262)`, () => {
    p.e(4, 8, 84, 9, '#4a565e', { o: 0.35 });
    for (const z of [-60, 48]) p.p(blok(z, -10, 12, 18, 2), p.lin(z, 0, z + 12, 0, ...STAAL));
    p.e(0, 6, 14, 5, '#39434a').p('M-5 -4C-9 -12 0 -16 0 -24C6 -16 9 -10 5 -4Z', '#5f9fe0', { o: 0.9 });
    p.p('M-78 -58H78L70 -18C68 -12 64 -10 58 -10H-58C-64 -10 -68 -12 -70 -18Z', p.lin(-78, 0, 78, 0, [0, '#77858f'], [0.2, '#f4f7f8'], [0.5, '#aab6bc'], [0.8, '#dfe6e9'], [1, '#4a565e'])).p(blok(-84, -66, 168, 12, 5), p.lin(0, -66, 0, -54, [0, '#ffffff'], [0.5, '#b4c0c6'], [1, '#59666e']));
    p.p('M-76 -66C-76 -122 -44 -142 0 -142C44 -142 76 -122 76 -66Z', p.lin(-76, -142, 76, -66, [0, '#8d9ba3'], [0.22, '#ffffff'], [0.45, '#cfd8dc'], [0.75, '#8d9ba3'], [1, '#55626a'])).p('M-58 -72C-58 -108 -40 -124 -18 -130C-34 -112 -42 -94 -42 -72Z', '#ffffff', { o: 0.75 }).l('M56 -74C54 -98 46 -112 32 -122', '#e4eaed', 5, { o: 0.7 });
    p.l('M-20 -140C-20 -164 20 -164 20 -140', '#1b2125', 9).l('M-17 -146C-14 -158 10 -160 15 -150', '#77858f', 3);
  });
  schaal(126); schaal(300);
  // The jug of juice
  p.e(424, 268, 40, 8, '#4a565e', { o: 0.35 }).l('M440 146C478 140 474 226 438 224', '#a9c8d8', 11).l('M440 145C474 140 470 222 438 222', '#ffffff', 4);
  p.p('M392 116L382 106H440L444 258C444 268 394 268 394 258Z', p.lin(390, 0, 444, 0, [0, '#cfe6f0', 0.9], [0.3, '#ffffff', 0.8], [1, '#8fb6c8', 0.9])).p('M394 150H441L444 256C444 264 394 264 394 256Z', p.lin(392, 0, 444, 0, [0, '#e87a14'], [0.3, '#ffb95a'], [0.7, '#f08a1e'], [1, '#b85a0a'])).e(417.500, 150, 23.500, 5, '#ffcf8a').l('M402 124V246', '#ffffff', 5, { o: 0.6 });
  // Plates in a pile
  p.e(80, 312, 66, 12, '#4a565e', { o: 0.3 }); for (let i = 0; i < 7; i++) p.e(76, 304 - i * 7, 60, 14, '#93a1a9').e(76, 301 - i * 7, 60, 14, p.lin(16, 0, 136, 0, [0, '#ffffff'], [0.6, '#eceff1'], [1, '#b4c0c6'])); p.e(76, 259, 38, 8, p.lin(0, 251, 0, 267, [0, '#b4c0c6'], [1, '#ffffff']));
  // The basket with rolls and croissants
  p.e(286, 322, 104, 12, '#4a565e', { o: 0.35 }).e(284, 264, 96, 20, '#5a3517');
  const bol = (x: number, y: number) => p.e(x, y, 32, 26, p.rad(x - 8, y - 12, 40, 36, [0, '#ffdf9e'], [0.5, '#dc9a48'], [1, '#93551c'])).p(`M${x - 18} ${y - 8}C${x - 6} ${y - 18} ${x + 8} ${y - 18} ${x + 18} ${y - 9}C${x + 6} ${y - 8} ${x - 6} ${y - 7} ${x - 18} ${y - 8}Z`, '#ffefc6', { o: 0.85 });
  const croissant = (x: number, y: number, a: number) => p.g(`translate(${x} ${y}) rotate(${a})`, () => { p.p('M-48 20C-52 -6 -30 -32 0 -32C30 -32 52 -6 48 20C44 26 36 20 32 12C22 0 -22 0 -32 12C-36 20 -44 26 -48 20Z', p.lin(-20, -32, 20, 20, [0, '#ffd488'], [0.4, '#dd9440'], [1, '#8f4f16'])); for (const [u, v, s, t] of [[-36, -16, -26, 5], [-20, -28, -13, 3], [0, -32, 0, 3], [20, -28, 13, 3], [36, -16, 26, 5]]) p.l(`M${u} ${v}C${(u + s) / 2 + 5} ${(v + t) / 2} ${s + 3} ${t - 4} ${s} ${t}`, '#7c4212', 2.6, { o: 0.75 }); p.l('M-38 -6C-32 -18 -24 -24 -14 -27M-8 -28C2 -30 8 -29 14 -26', '#fff0c8', 4, { o: 0.75 }); });
  bol(224, 248); bol(344, 250); croissant(284, 236, -6); bol(262, 262); croissant(316, 260, 14);
  const mand = 'M186 264C210 288 358 288 382 264L366 320C340 332 228 332 202 320Z';
  p.v(mand, p.lin(186, 0, 382, 0, [0, '#c98f52'], [0.3, '#ecc48a'], [0.7, '#b57a40'], [1, '#7c4f27']), () => { for (let i = 0; i < 4; i++) for (let j = 0; j < 14; j++) p.l(`M${184 + j * 15 + (i % 2) * 7} ${280 + i * 12}q7 -6 14 0`, i % 2 ? '#7c4f27' : '#8a5a30', 4, { o: 0.65 }); });
  p.l('M184 264C210 288 358 288 384 264', '#7c4f27', 11).l('M184 262C210 286 358 286 384 262', '#e6b97c', 5, { dash: '9 6' });
});

/** A glass shop door in a dark frame, with a handle and the street in the glass. */
export const winkeldeur = teken('winkeldeur', (p) => {
  p.p(blok(40, 172, 224, 254, 4), p.lin(40, 0, 264, 0, [0, '#5a6870'], [0.5, '#39434a'], [1, '#20282e'])).l('M44 176H260', '#9aa8b0', 3).p('M62 196H242V426H62Z', '#14181b');
  p.p('M68 200H236V418H68Z', p.lin(68, 200, 236, 418, [0, '#5f8296'], [0.5, '#a9cbdb'], [1, '#456478']));
  // The dim shop behind the glass: shelves
  for (const y of [250, 300, 350]) { p.l(`M74 ${y}H230`, '#2f4552', 4, { o: 0.45 }); for (let i = 0; i < 7; i++) p.p(blok(78 + i * 21, y - 24 + (i % 3) * 5, 16, 22 - (i % 3) * 5, 2), ['#8a4a3a', '#3f6a8a', '#7a8a3a'][i % 3], { o: 0.35 }); }
  p.p('M100 200H146L92 418H68V330Z', '#ffffff', { o: 0.35 }).p('M172 200H186L132 418H118Z', '#ffffff', { o: 0.28 });
  p.p(blok(74, 386, 156, 30, 2), p.lin(0, 386, 0, 416, [0, '#6b7981'], [1, '#39434a'])).p(blok(206, 268, 13, 92, 6), p.lin(206, 0, 219, 0, ...STAAL)).p(blok(201, 330, 22, 34, 4), '#59666e').e(212, 344, 4, 5, '#14181b').p('M30 424H274V434H30Z', '#8d9ba3');
});

/** The stand of a balance: a foot and a column; and its beam, 0 to 1 long arms of 160, lying flat at (240, 120). */
export const balansvoet = teken('balansvoet', (p) => {
  p.grond(240, 424, 128, 14, 0.42);
  p.p('M150 420C152 402 170 398 194 392C216 386 226 372 228 356H252C254 372 264 386 286 392C310 398 328 402 330 420Z', p.lin(150, 0, 330, 0, [0, '#59666e'], [0.25, '#dfe6e9'], [0.55, '#93a1a9'], [1, '#2b343a'])).p('M146 418H334V430H146Z', p.lin(146, 0, 334, 0, [0, '#39434a'], [0.3, '#b4c0c6'], [1, '#20282e']));
  p.p('M231 118H249L251 364H229Z', p.lin(229, 0, 251, 0, ...STAAL)); for (const y of [150, 350]) p.p(blok(223, y, 34, 14, 5), p.lin(223, 0, 257, 0, [0, '#a9780f'], [0.3, '#ffe9a8'], [1, '#8a5f0c']));
});
export const balansarm = teken('balansarm', (p) => {
  p.p('M78 112C130 112 190 98 226 96H254C290 98 350 112 402 112V128C350 128 290 140 254 144H226C190 140 130 128 78 128Z', p.lin(0, 96, 0, 144, [0, '#ffffff'], [0.3, '#b4c0c6'], [0.7, '#6b7981'], [1, '#2b343a']));
  for (const x of [80, 400]) p.e(x, 120, 12, 12, p.rad(x - 4, 116, 14, 14, [0, '#ffe9a8'], [1, '#8a5f0c']));
  p.e(240, 120, 23, 23, '#5a3f08').e(240, 119, 21, 21, p.rad(233, 111, 26, 26, [0, '#fff0b0'], [0.5, '#e2ab34'], [1, '#8a5f0c'])).e(240, 119, 6, 6, '#5a3f08');
});
