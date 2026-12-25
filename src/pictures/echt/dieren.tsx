import type { ReactNode } from 'react';
import { Motion } from '../kit';
import { teken, tint, type Teken } from './teken';

/**
 * The animals in "Echt licht". Each is one drawing for all pictures it is in, on the same places as
 * before: the cow has its head left and its hooves on y 104; the dog and the cat stand on (0, 0).
 */

const WIT = '#f4f2ee';

/* ---- The cow ---- */

interface Vacht {
  vlek: string;
  /** Raises the body on longer legs (units of the 120 box). */
  op?: number;
  /** The head bigger, as on a calf. */
  kop?: number;
  uier?: boolean;
}
const vachtKleur = (p: Teken) => p.lin(0, 140, 0, 324, [0, '#ffffff'], [0.45, WIT], [1, '#b3b9c0']);

function koeKop(p: Teken, vlek: string): void {
  // The far ear and the ear on our side stand out sideways
  p.p('M94 106C78 88 58 82 40 88C48 106 68 120 92 122Z', p.lin(40, 0, 94, 0, [0, tint(vlek, 0.15)], [1, tint(vlek, -0.25)]));
  const d = 'M112 96C134 96 148 112 148 134C148 164 138 188 120 212C110 226 100 238 90 248C76 260 54 260 42 250C32 240 34 222 42 204C52 184 60 166 70 144C78 118 90 98 112 96Z';
  p.v(d, p.lin(52, 130, 146, 200, [0, '#ffffff'], [0.5, WIT], [1, '#aab1b8']), () => {
    p.p('M96 78C104 116 118 134 134 142C142 158 138 180 130 206L172 190V84Z', p.lin(100, 90, 150, 200, [0, tint(vlek, 0.18)], [1, tint(vlek, -0.3)]));
    p.p('M96 90C84 108 74 130 68 156C76 140 88 122 104 118Z', tint(vlek, 0.05));
    p.gloed(124, 204, 34, 26, '#4b4038', 0.35, 'rotate(-50 124 204)');
    // The soft wet nose
    p.p('M20 200C46 188 78 196 96 226C100 244 90 262 60 268H20Z', p.lin(40, 196, 86, 256, [0, '#f3bcae'], [0.6, '#d99688'], [1, '#a9685c']));
    p.gloed(62, 212, 20, 8, '#ffffff', 0.5, 'rotate(20 62 212)');
  });
  p.p('M46 212C52 204 64 206 66 214C62 220 52 222 46 220Z', '#6a372e').l('M42 240C54 246 72 246 90 236', '#8a5045', 4);
  p.p('M136 122C158 100 184 96 206 106C198 130 170 146 144 142Z', p.lin(150, 100, 170, 144, [0, tint(vlek, 0.3)], [1, tint(vlek, -0.2)])).p('M150 128C166 114 182 110 194 112C184 126 166 134 150 134Z', '#c99186', { o: 0.75 });
  p.p('M100 92C112 82 128 84 134 96C126 100 118 108 112 116C110 106 106 98 100 92Z', tint(vlek, 0.12));
}
function koeOog(p: Teken, s = 1): void {
  p.g(`translate(107 147) scale(${s}) translate(-107 -147)`, () => {
    p.e(107, 147, 13, 11, '#8d7f76', { o: 0.5 }).e(107, 147, 10.5, 9.5, '#17110e').e(103, 143, 3.2, 3, '#ffffff');
    p.l('M93 142C98 134 112 132 120 140', '#2a211c', 3.4);
  });
}
function koeArt(p: Teken, { vlek, op = 0, kop = 1, uier = true }: Vacht): void {
  const L = op * 4;
  const been = (d: string, donker: boolean) => p.p(d, donker ? p.lin(0, 260, 0, 400, [0, '#8f979f'], [1, '#b3b9bf']) : p.lin(0, 140, 0, 400, [0, '#ffffff'], [0.3, WIT], [0.52, '#d6d9dd'], [0.75, '#cfd3d7'], [1, '#e9e8e4']));
  const hoef = (x: number, c: string) => p.p(`M${x} 394H${x + 30}L${x + 34} 416H${x - 5}Z`, p.lin(x, 0, x + 32, 0, [0, tint(c, 0.25)], [1, tint(c, -0.3)])).l(`M${x + 11} 400L${x + 9} 416`, '#14100e', 2);
  // The far legs
  been(`M176 ${280 - L}C178 330 186 350 186 368L188 398H212L214 366C216 344 226 320 228 ${280 - L}Z`, true);
  been(`M306 ${270 - L}C312 310 340 324 344 340C346 360 344 380 344 398H368C370 370 378 344 376 ${322 - L / 2}L384 ${270 - L}Z`, true);
  hoef(185, '#4a4541');
  hoef(341, '#4a4541');
  p.g(L ? `translate(0 ${-L})` : undefined, () => {
    p.l('M404 164C426 196 420 260 422 330', tint(vlek, 0.12), 9).p('M416 318C430 326 434 356 424 384C412 366 410 336 416 318Z', p.lin(410, 0, 432, 0, [0, tint(vlek, 0.25)], [1, tint(vlek, -0.3)]));
    if (uier) {
      p.p('M282 296C280 336 300 354 326 354C348 354 362 336 362 296Z', p.rad(312, 312, 56, 50, [0, '#f7c8bc'], [0.6, '#e5a496'], [1, '#b87468']));
      for (const x of [300, 338]) p.p(`M${x - 8} 342H${x + 8}L${x + 5} 372Q${x} 378 ${x - 5} 372Z`, p.lin(x - 8, 0, x + 8, 0, [0, '#f3bcae'], [1, '#b87468']));
    }
    const d = 'M108 100C140 106 170 134 206 146C250 156 308 152 346 142C372 134 398 140 410 158C421 186 416 232 406 262C394 296 360 308 330 304C280 322 226 326 188 316C164 312 148 300 140 280C122 268 118 244 124 222C112 214 100 206 92 200Z';
    p.v(d, vachtKleur(p), () => {
      // The patches lie over the round of the body
      const v = p.lin(0, 130, 0, 320, [0, tint(vlek, 0.25)], [0.4, vlek], [1, tint(vlek, -0.25)]);
      p.p('M214 130C236 168 214 196 224 222C236 252 266 258 288 240C312 232 314 206 304 188C318 170 316 148 312 130Z', v);
      p.p('M344 120C350 164 368 176 382 196C396 218 410 214 430 200V120Z', v);
      p.p('M160 176C156 204 152 232 176 246C204 256 226 246 226 222C232 196 214 176 196 172C182 166 166 164 160 176Z', v);
      p.p('M108 84C124 118 140 128 156 134L176 118L140 90Z', v);
      p.gloed(196, 246, 40, 66, '#3b3f45', 0.22, 'rotate(12 196 246)').gloed(274, 296, 100, 28, '#2f343a', 0.35);
      p.gloed(270, 152, 92, 14, '#ffffff', 0.55).gloed(350, 210, 20, 60, '#2f343a', 0.2, 'rotate(-14 350 210)');
      p.gloed(140, 236, 18, 60, '#2f343a', 0.28, 'rotate(-10 140 236)');
      p.l('M250 180C254 210 250 240 244 264M276 178C282 208 280 240 272 268', '#3b3f45', 5, { o: 0.12 });
    });
  });
  // The near legs
  been(`M134 ${262 - L}C130 304 146 328 148 354C148 372 148 386 148 398H176C178 382 182 368 182 354C186 326 202 304 206 ${262 - L}C196 ${232 - L} 146 ${228 - L} 134 ${262 - L}Z`, false);
  p.gloed(160, 354, 14, 14, '#7f868d', 0.35).l(`M172 ${300 - L}C170 330 172 350 172 392`, '#7f868d', 5, { o: 0.35 });
  been(`M350 ${262 - L}C350 ${290 - L} 358 ${304 - L} 374 318C384 336 380 366 378 398H404C408 368 416 346 414 ${318 - L / 2}C410 298 408 288 410 ${262 - L}C402 ${238 - L} 360 ${236 - L} 350 ${262 - L}Z`, false);
  p.gloed(392, 326, 14, 18, '#7f868d', 0.35).l('M400 330C398 356 398 372 396 392', '#7f868d', 5, { o: 0.35 });
  hoef(145, '#5c544d');
  hoef(375, '#5c544d');
  p.g(`translate(0 ${-L}) translate(140 136) scale(${kop}) translate(-140 -136)`, () => {
    koeKop(p, vlek);
    koeOog(p, kop > 1 ? 1.15 : 1);
  });
}
const koeien: Record<string, () => ReactNode> = {};
/** The cow; `kalf`: the brown and white calf. `op` raises it, for what goes under it. */
export function Koe({ kalf = false, op = 0, uier = true }: { kalf?: boolean; op?: number; uier?: boolean }) {
  const key = `${kalf}${op}${uier}`;
  koeien[key] ??= teken(`koe${key}`, (p) => koeArt(p, kalf ? { vlek: '#8a4f26', op: 9, kop: 1.22, uier: false } : { vlek: '#2b2725', op, uier }));
  return <>{koeien[key]()}</>;
}
const kop = teken('koekop', (p) => {
  koeKop(p, '#2b2725');
  koeOog(p);
});
export const KoeKop = () => <>{kop()}</>;

/* ---- The dog: drawn with its ground under (200, 320), so it stands on (0, 0) ---- */

interface Hondje {
  /** The head down, eating. */
  eet?: boolean;
  /** The near front paw is up, the head and the tail hang. */
  mank?: boolean;
  /** Its eyes shut. */
  rustig?: boolean;
  /** The coat. */
  jas?: string;
}
function hondKop(p: Teken, jas: string, rustig = false): void {
  const licht = tint(jas, 0.55);
  const d = 'M284 60C280 24 304 8 334 9C354 10 364 22 371 38C384 46 400 48 416 56C428 64 428 80 420 90C408 102 386 104 366 106C336 118 290 108 284 60Z';
  p.v(d, p.lin(320, 10, 340, 112, [0, tint(jas, 0.35)], [0.45, jas], [1, tint(jas, -0.35)]), () => {
    p.p('M360 74C376 62 400 62 430 66V112H352C346 98 350 84 360 74Z', p.lin(0, 62, 0, 108, [0, licht], [1, tint(licht, -0.35)]));
    p.gloed(350, 40, 20, 12, tint(jas, 0.7), 0.5).gloed(372, 98, 40, 10, '#3a1c08', 0.3);
  });
  p.l('M414 86C402 94 386 94 372 88', '#4a2a14', 4).e(417, 62, 13, 10, p.rad(414, 58, 14, 12, [0, '#6b6460'], [0.5, '#221d1b'], [1, '#0d0b0a']));
  if (rustig) p.l('M340 50Q350 58 360 50', '#1b120c', 5);
  else p.e(350, 49, 9.5, 9, tint(jas, -0.5)).e(351, 49, 7.5, 7.5, '#2a160a').e(354, 46, 2.6, 2.6, '#ffffff').l('M338 38Q348 32 360 38', tint(jas, -0.4), 4, { o: 0.7 });
  // The soft ear hangs down over the cheek
  p.p('M302 14C324 4 340 16 336 40C332 66 326 88 312 98C296 102 284 82 282 54C282 34 290 20 302 14Z', p.lin(286, 20, 334, 96, [0, tint(jas, -0.15)], [0.5, tint(jas, -0.45)], [1, tint(jas, -0.65)])).gloed(302, 44, 8, 24, tint(jas, 0.4), 0.45, 'rotate(8 302 44)');
}
function hondArt(p: Teken, { mank, rustig, eet: eten, jas = '#b0743c' }: Hondje): void {
  const licht = tint(jas, 0.55);
  const vel = p.lin(0, 100, 0, 320, [0, tint(jas, 0.3)], [0.3, jas], [0.6, tint(jas, -0.2)], [1, tint(jas, 0.1)]);
  const ver = p.lin(0, 200, 0, 320, [0, tint(jas, -0.5)], [1, tint(jas, -0.25)]);
  const poot = (x: number, c: string) => p.p(`M${x - 16} 320C${x - 20} 304 ${x - 8} 298 ${x + 4} 300C${x + 20} 300 ${x + 30} 310 ${x + 28} 320Z`, p.lin(0, 298, 0, 320, [0, tint(c, 0.2)], [1, tint(c, -0.35)])).l(`M${x + 8} 308V319M${x + 18} 310V319`, '#4a2a14', 2, { o: 0.7 });
  p.p(mank ? 'M92 126C62 134 44 160 40 200C52 206 58 200 62 186C70 168 84 158 100 152Z' : 'M84 146C56 128 34 96 30 52C36 44 46 48 50 60C58 90 76 108 104 118Z', p.lin(30, 50, 96, 140, [0, tint(jas, 0.35)], [1, tint(jas, -0.15)]));
  // The far legs
  p.p('M118 190C120 230 160 230 148 252C138 264 122 266 122 278C126 292 130 304 132 316H150C150 300 146 288 148 276C164 262 184 240 182 190Z', ver);
  p.p('M222 190C224 240 236 270 236 316H260C260 280 262 240 274 190Z', ver);
  poot(134, tint(jas, -0.25));
  poot(244, tint(jas, -0.25));
  const lijf = 'M94 118C130 104 196 112 236 104C262 100 300 110 322 140C330 176 312 214 282 222C250 226 214 206 182 204C150 204 134 216 110 222C84 210 70 180 74 150C76 132 82 122 94 118Z';
  p.v(lijf, vel, () => {
    p.gloed(200, 216, 90, 20, '#3a1c08', 0.4).gloed(190, 122, 80, 10, '#ffe2bd', 0.5);
    p.gloed(266, 176, 26, 44, '#3a1c08', 0.2).l('M196 140C202 160 202 180 196 196M218 138C224 158 224 180 218 198', '#3a1c08', 4, { o: 0.12 });
  });
  // The neck and the head
  if (eten) {
    p.p('M232 108C276 106 322 134 352 172L330 240C296 232 262 214 240 186Z', p.lin(300, 120, 270, 220, [0, tint(jas, 0.3)], [0.5, jas], [1, tint(jas, -0.3)]));
    p.g('translate(20 168) rotate(48 328 56)', () => hondKop(p, jas));
    halsband(p, 'M324 138C318 168 306 194 290 214', 292, 222);
  } else
    p.g(mank ? 'translate(4 20) rotate(12 280 140)' : undefined, () => {
      p.p('M226 112C262 104 284 82 292 46L364 84C352 110 340 136 326 164C312 190 268 170 226 112Z', p.lin(262, 60, 334, 140, [0, tint(jas, 0.3)], [0.5, jas], [1, tint(jas, -0.25)]));
      p.p('M346 104C340 124 336 148 326 170C318 184 306 188 300 192C316 160 322 132 324 108Z', licht, { o: 0.8 });
      hondKop(p, jas, rustig);
      p.l('M268 92C286 112 306 124 336 134', '#8f1d14', 19, { cap: 'butt' }).l('M269 89C287 109 307 121 337 131', '#d5382c', 13, { cap: 'butt' });
      p.e(318, 144, 10, 10, p.lin(308, 134, 328, 154, [0, '#ffe08a'], [1, '#a87412']));
    });
  // The near legs: the thigh with its hock, the straight foreleg
  p.p('M82 142C64 180 70 212 90 236C86 252 74 262 76 276C80 290 86 300 88 314H112C112 300 106 290 106 276C114 262 134 248 142 222C152 194 146 160 126 138Z', vel).gloed(108, 180, 22, 36, '#ffe2bd', 0.28).l('M140 160C150 184 146 212 132 232', '#3a1c08', 5, { o: 0.25 });
  poot(104, licht);
  if (mank) {
    p.p('M250 182C254 206 264 226 272 246C268 262 256 266 250 274C252 290 266 294 276 288C290 278 300 262 302 246C304 220 308 196 302 178C290 160 260 160 250 182Z', vel);
    p.p('M248 270C242 284 254 298 272 296C286 292 286 278 278 272Z', licht);
  } else {
    p.p('M254 186C254 222 264 254 266 314H292C290 280 294 244 302 214C308 196 306 184 302 176C290 160 262 162 254 186Z', vel).l('M296 180C294 220 284 250 284 300', '#3a1c08', 5, { o: 0.2 });
    poot(282, licht);
  }
}
/** The coat of a dog from its back at `y0` to the ground. */
const vacht = (p: Teken, jas: string, y0: number) => p.lin(0, y0, 0, 320, [0, tint(jas, 0.3)], [0.35, jas], [0.75, tint(jas, -0.25)], [1, tint(jas, -0.05)]);
const pootje = (p: Teken, x: number, c: string) => p.p(`M${x - 16} 320C${x - 20} 304 ${x - 8} 298 ${x + 4} 300C${x + 20} 300 ${x + 30} 310 ${x + 28} 320Z`, p.lin(0, 298, 0, 320, [0, tint(c, 0.2)], [1, tint(c, -0.35)])).l(`M${x + 8} 308V319M${x + 18} 310V319`, '#4a2a14', 2, { o: 0.7 });
function halsband(p: Teken, d: string, x: number, y: number): void {
  p.l(d, '#8f1d14', 19, { cap: 'butt' }).l(d, '#d5382c', 13, { cap: 'butt' }).e(x, y, 10, 10, p.lin(x - 10, y - 10, x + 10, y + 10, [0, '#ffe08a'], [1, '#a87412']));
}
const JAS = '#b0743c';
/** Sitting, the head up at (296, 40) from its own middle (328, 56). */
const zit = (omhoog: boolean) =>
  teken(`hondzit${omhoog}`, (p) => {
    const [v, licht] = [vacht(p, JAS, 100), tint(JAS, 0.55)];
    p.p('M128 306C96 322 70 320 48 312C40 304 50 298 64 300C88 302 112 290 134 276Z', p.lin(48, 0, 130, 0, [0, tint(JAS, 0.2)], [1, tint(JAS, -0.25)]));
    p.p('M222 180C224 240 232 270 230 316H252C254 280 262 240 270 190Z', p.lin(0, 200, 0, 320, [0, tint(JAS, -0.5)], [1, tint(JAS, -0.25)]));
    pootje(p, 238, tint(JAS, -0.25));
    p.v('M112 296C96 232 128 174 172 138C196 114 232 104 262 116C288 132 292 168 282 204C274 246 260 300 214 316H134C120 316 114 308 112 296Z', v, () => p.gloed(262, 250, 26, 60, '#3a1c08', 0.35).gloed(180, 160, 30, 40, '#ffe2bd', 0.4, 'rotate(40 180 160)'));
    p.p('M104 276C100 232 130 206 164 210C200 216 214 252 206 288C204 306 196 316 180 318H128C108 316 104 300 104 276Z', p.rad(146, 246, 72, 76, [0, tint(JAS, 0.35)], [0.6, JAS], [1, tint(JAS, -0.3)]));
    p.p('M150 320C146 304 158 298 172 300H204C218 302 222 312 220 320Z', p.lin(0, 298, 0, 320, [0, tint(licht, 0.2)], [1, tint(licht, -0.35)]));
    p.p('M236 170C238 216 252 252 254 314H280C280 276 286 240 290 204C292 180 286 166 276 158C258 150 240 154 236 170Z', v);
    pootje(p, 268, licht);
    p.p('M208 132C234 108 254 76 262 44L330 76C318 104 300 134 288 160C268 178 226 164 208 132Z', p.lin(230, 60, 300, 140, [0, tint(JAS, 0.3)], [0.5, JAS], [1, tint(JAS, -0.25)]));
    p.p('M308 100C304 124 300 150 288 176C280 186 270 188 266 190C280 160 288 128 290 104Z', licht, { o: 0.8 });
    p.g(omhoog ? 'translate(-28 -16) rotate(-16 328 56)' : 'translate(-32 -12)', () => hondKop(p, JAS));
    halsband(p, 'M232 84C250 104 268 114 294 120', 280, 132);
  });
/** Flat on the floor, the chin on its paws. */
const ligt = teken('hondligt', (p) => {
  const [v, licht] = [vacht(p, JAS, 180), tint(JAS, 0.55)];
  p.p('M96 276C60 296 34 302 8 304C2 312 10 320 24 320C60 320 90 314 112 304Z', p.lin(8, 0, 100, 0, [0, tint(JAS, 0.2)], [1, tint(JAS, -0.2)]));
  p.p('M240 270C280 272 320 282 356 288V314C320 312 280 306 240 306Z', tint(JAS, -0.45));
  p.v('M70 296C56 240 70 206 108 198C150 178 200 180 240 184C288 188 304 218 302 250C300 290 288 310 272 318H94C78 318 72 310 70 296Z', v, () => p.gloed(190, 196, 80, 12, '#ffe2bd', 0.5).gloed(200, 316, 100, 20, '#3a1c08', 0.4).l('M206 206C214 226 214 250 206 270M230 204C238 226 238 250 230 270', '#3a1c08', 4, { o: 0.14 }));
  p.p('M78 270C74 224 100 202 132 204C168 208 184 240 178 276C174 302 162 314 140 318H98C82 314 78 296 78 270Z', p.rad(120, 238, 70, 80, [0, tint(JAS, 0.35)], [0.6, JAS], [1, tint(JAS, -0.3)]));
  p.p('M128 320C126 306 138 300 152 300H200C216 302 222 312 220 320Z', p.lin(0, 298, 0, 320, [0, tint(licht, 0.2)], [1, tint(licht, -0.35)]));
  p.p('M240 194C276 196 306 212 330 236L330 296C296 300 262 290 244 268Z', p.lin(0, 194, 0, 296, [0, tint(JAS, 0.3)], [0.5, JAS], [1, tint(JAS, -0.3)]));
  p.p('M256 262C300 268 350 288 388 296V320H300C272 318 254 300 256 262Z', v);
  pootje(p, 392, licht);
  p.g('translate(16 204) rotate(4 328 56)', () => hondKop(p, JAS));
  halsband(p, 'M288 202C296 232 296 262 290 294', 294, 274);
});
/** The nose down in its bowl. */
const eet = teken('hondeet', (p) => hondArt(p, { eet: true }));
const Neer = ({ x, y, s = 1, flip = false, art }: { x: number; y: number; s?: number; flip?: boolean; art: () => ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(-50 -80)`}>{art()}</g>
);
type Plek = { x: number; y: number; s?: number; flip?: boolean };
const [zitRecht, zitOp] = [zit(false), zit(true)];
export const ZitHond = ({ up = false, ...q }: Plek & { up?: boolean }) => <Neer {...q} art={up ? zitOp : zitRecht} />;
export const LigHond = (q: Plek) => <Neer {...q} art={ligt} />;
export const EetHond = (q: Plek) => <Neer {...q} art={eet} />;

const honden: Record<string, () => ReactNode> = {};
export function Hond({ x, y, s = 1, flip = false, ...h }: Hondje & { x: number; y: number; s?: number; flip?: boolean }) {
  const key = `${h.mank ? 'm' : ''}${h.rustig ? 'r' : ''}${h.jas?.slice(1) ?? ''}`;
  honden[key] ??= teken(`hond${key}`, (p) => hondArt(p, h));
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(-50 -80)`}>{honden[key]()}</g>;
}
/** The head alone: the eye at (5.6, -2), the nose at (22, 2.4). */
export function HondKop({ rustig = false, jas = '#b0743c' }: Pick<Hondje, 'rustig' | 'jas'>) {
  const key = `kop${rustig}${jas.slice(1)}`;
  honden[key] ??= teken(`hond${key}`, (p) => hondKop(p, jas, rustig));
  return <g transform="translate(-82 -14)">{honden[key]()}</g>;
}

/* ---- The cat: its ground under (200, 300) ---- */

const katArt = teken('kat', (p) => {
  const c = '#8c959c';
  const s = '#3f484f';
  p.l('M242 280C300 296 334 268 326 226C322 210 312 206 306 210', tint(c, -0.25), 27).l('M242 276C298 290 328 264 322 226C318 212 312 208 306 212', tint(c, 0.12), 15);
  p.l('M288 270L294 294M318 252L338 256M314 222L334 216', s, 7);
  const lijf = 'M128 300C112 236 134 176 166 156C186 148 214 148 234 156C266 176 288 236 272 300Z';
  p.v(lijf, p.lin(120, 0, 280, 0, [0, tint(c, -0.1)], [0.3, tint(c, 0.35)], [0.6, c], [1, tint(c, -0.45)]), () => {
    p.l('M118 214C136 216 148 208 156 194M116 246C136 248 150 238 158 222M116 274C132 276 144 270 152 258M282 214C264 216 252 208 244 194M284 246C264 248 250 238 242 222M284 274C268 276 256 270 248 258', s, 7, { o: 0.85 });
    p.gloed(200, 296, 80, 20, '#20262a', 0.5);
  });
  p.p('M168 158C180 168 220 168 232 158C236 184 226 208 220 226C212 240 206 236 200 246C194 236 188 240 180 226C174 208 164 184 168 158Z', p.lin(0, 156, 0, 246, [0, '#d6dadd'], [0.3, '#ffffff'], [1, '#d9dee1']));
  for (const x of [177, 223]) {
    p.p(`M${x - 15} 216C${x - 17} 250 ${x - 14} 270 ${x - 14} 292H${x + 14}C${x + 14} 270 ${x + 17} 250 ${x + 15} 216Z`, p.lin(x - 16, 0, x + 16, 0, [0, tint(c, 0.4)], [0.5, tint(c, 0.12)], [1, tint(c, -0.3)]));
    p.l(`M${x - 12} 246Q${x} 252 ${x + 12} 246M${x - 12} 264Q${x} 270 ${x + 12} 264`, s, 5, { o: 0.6 });
    p.p(`M${x - 20} 300C${x - 20} 282 ${x - 8} 280 ${x} 280S${x + 20} 282 ${x + 20} 300Z`, p.lin(0, 280, 0, 300, [0, '#ffffff'], [1, '#c3cace'])).l(`M${x - 6} 290V299M${x + 6} 290V299`, '#7d878e', 2.4);
  }
  // The ears, the head with its broad cheeks
  for (const [a, t, b] of [
    [136, 140, 184],
    [264, 260, 216],
  ]) {
    const m = (a + b) / 2;
    p.p(`M${a} 90C${a} 60 ${t} 34 ${t} 14C${t + (m - t) * 0.6} 22 ${b} 40 ${b} 58Z`, p.lin(a, 20, b, 80, [0, tint(c, 0.15)], [1, tint(c, -0.3)]));
    p.p(`M${a + (b - a) * 0.18} 72C${a + (b - a) * 0.16} 54 ${t + (b - a) * 0.1} 42 ${t + (b - a) * 0.12} 30C${t + (b - a) * 0.4} 38 ${b - (b - a) * 0.2} 48 ${b - (b - a) * 0.18} 60Z`, p.lin(0, 30, 0, 70, [0, '#f0b9ae'], [1, '#b97a70']));
  }
  const hoofd = 'M200 46C246 46 272 72 272 104C272 126 262 140 246 148C230 158 214 160 200 160S170 158 154 148C138 140 128 126 128 104C128 72 154 46 200 46Z';
  p.v(hoofd, p.rad(184, 82, 96, 92, [0, tint(c, 0.45)], [0.5, tint(c, 0.05)], [1, tint(c, -0.4)]), () => {
    p.l('M178 40C180 58 182 66 184 76M200 40V74M222 40C220 58 218 66 216 76M126 104C136 104 144 106 150 110M128 124C138 122 146 122 152 124M274 104C264 104 256 106 250 110M272 124C262 122 254 122 248 124', s, 6, { o: 0.85 });
    p.e(182, 130, 24, 20, '#ffffff', { o: 0.9 }).e(218, 130, 24, 20, '#eef1f2', { o: 0.9 }).e(200, 148, 20, 12, '#ffffff', { o: 0.9 });
  });
  for (const x of [170, 230]) {
    p.e(x, 100, 17, 14, '#2b2f31').e(x, 100, 14.5, 12, p.rad(x, 104, 15, 13, [0, '#e4ef8e'], [0.6, '#a3bf3f'], [1, '#5d7420'])).e(x, 100, 4, 10.5, '#0f1210').e(x - 5, 95, 3.4, 3, '#ffffff');
  }
  p.p('M190 118Q200 114 210 118Q208 126 200 130Q192 126 190 118Z', p.lin(0, 116, 0, 130, [0, '#f0a79b'], [1, '#c06d61']));
  p.l('M200 130V138M184 140Q194 146 200 138Q206 146 216 140', '#4a3a36', 3);
  p.l('M168 128L98 116M168 134L100 136M170 140L104 154M232 128L302 116M232 134L300 136M230 140L296 154', '#4f585e', 2);
});
export const Kat = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s}) translate(-50 -75)`}>{katArt()}</g>;

/* ---- The pig and the hen ---- */

export const varken = teken('varken', (p) => {
  const c = '#ecab9f';
  p.grond(250, 414, 190, 20, 0.42);
  const poot = (x: number, w: number, donker: boolean) => {
    p.p(`M${x - w * 0.7} 290C${x - w * 0.6} 340 ${x - w * 0.42} 360 ${x - w * 0.42} 394H${x + w * 0.42}C${x + w * 0.42} 360 ${x + w * 0.7} 340 ${x + w * 0.8} 290C${x + w * 0.6} 262 ${x - w * 0.5} 262 ${x - w * 0.7} 290Z`, p.lin(x - w / 2, 0, x + w / 2, 0, [0, tint(c, donker ? -0.3 : 0.2)], [1, tint(c, donker ? -0.5 : -0.25)]));
    p.p(`M${x - w * 0.44} 388H${x + w * 0.44}L${x + w * 0.52} 414H${x - w * 0.52}Z`, p.lin(x - w / 2, 0, x + w / 2, 0, [0, '#8a6656'], [1, '#4b3228'])).l(`M${x - 1} 394V414`, '#2e1d16', 2.4);
  };
  p.l('M408 214C444 206 446 172 424 174C408 178 418 200 436 188C448 178 446 162 440 154', tint(c, -0.3), 10).l('M408 212C444 204 444 172 424 174', tint(c, 0.2), 4);
  poot(176, 44, true);
  poot(338, 46, true);
  const d = 'M116 172C150 138 200 128 262 128C334 126 390 142 412 186C428 226 420 290 390 322C350 344 290 344 236 344C190 344 158 336 136 312C110 306 84 300 62 286C46 276 44 226 58 212C76 206 96 190 116 172Z';
  p.v(d, p.lin(0, 128, 0, 344, [0, tint(c, 0.5)], [0.35, c], [0.75, tint(c, -0.22)], [1, tint(c, -0.45)]), () => {
    p.gloed(276, 156, 110, 18, '#ffffff', 0.5).gloed(200, 250, 26, 76, '#8f4a40', 0.28, 'rotate(8 200 250)').gloed(352, 240, 22, 72, '#8f4a40', 0.2, 'rotate(-12 352 240)');
    p.gloed(110, 250, 34, 26, '#ffffff', 0.28).gloed(120, 306, 60, 18, '#8f4a40', 0.35);
    p.l('M136 312C120 306 108 302 98 300M154 210C150 240 152 262 160 284', '#a55f54', 4, { o: 0.45 });
  });
  // The snout: a disc turned a little to us
  p.p('M56 206C74 204 86 214 88 246C88 274 78 292 62 292L48 288V210Z', p.lin(50, 0, 90, 0, [0, tint(c, 0.1)], [1, tint(c, -0.15)])).e(52, 249, 19, 42, p.lin(34, 210, 70, 290, [0, '#f3bdb2'], [0.5, '#dd9488'], [1, '#a9635a']), { stroke: '#a9635a', sw: 2 });
  p.e(50, 236, 5, 9, '#5c2a24').e(50, 264, 5, 9, '#5c2a24');
  p.l('M72 294C88 302 104 300 116 288', '#a55f54', 5).e(122, 214, 10, 9, '#2a1512').e(119, 211, 3, 3, '#ffffff').l('M108 206Q120 196 134 206', '#a55f54', 4);
  p.p('M150 146C176 128 204 138 208 160C200 192 184 214 166 226C146 222 130 210 124 196C140 184 146 166 150 146Z', p.lin(150, 140, 180, 226, [0, tint(c, 0.3)], [0.5, tint(c, -0.1)], [1, tint(c, -0.4)])).l('M152 150C148 172 142 186 128 198', tint(c, 0.5), 4, { o: 0.7 });
  poot(208, 48, false);
  poot(378, 50, false);
});

export const kip = teken('kip', (p) => {
  const c = '#b35a2a';
  p.grond(246, 416, 140, 18, 0.42);
  for (const [x, k] of [
    [272, -0.35],
    [214, 0],
  ]) {
    const g = tint('#e8ac1e', k);
    p.l(`M${x} 334V396`, g, 13).l(`M${x - 2} 340V392`, tint(g, 0.45), 4);
    p.l(`M${x} 398L${x - 38} 408M${x} 398L${x - 12} 414M${x} 398L${x + 22} 410`, g, 9);
  }
  // The tail feathers, then the body with its feathers in rows
  for (const [d, k] of [
    ['M330 246C340 170 356 120 392 86C412 84 420 104 412 130C406 180 392 226 374 262Z', -0.6],
    ['M320 256C344 188 380 140 424 116C444 118 446 140 432 162C414 206 384 250 360 276Z', -0.45],
    ['M310 268C352 218 398 184 442 172C456 180 452 198 436 214C408 250 380 280 346 294Z', -0.25],
  ] as const)
    p.p(d, p.lin(330, 270, 430, 110, [0, tint(c, k)], [0.6, tint(c, k * 0.7)], [1, tint(c, k - 0.2)]));
  const d = 'M116 150C102 186 90 212 94 248C98 304 146 346 216 350C300 354 362 318 384 262C390 236 376 222 350 226C310 236 262 228 236 200C216 178 206 158 196 132Z';
  p.v(d, p.rad(176, 214, 220, 170, [0, tint(c, 0.4)], [0.45, c], [1, tint(c, -0.55)]), () => {
    for (let r = 0; r < 7; r++) for (let i = 0; i < 12; i++) p.l(`M${84 + i * 28 + (r % 2) * 14} ${196 + r * 24}q8 13 16 0`, tint(c, -0.5), 3, { o: 0.4 });
    p.l('M112 170q8 12 15 2M136 172q8 12 15 2M160 174q8 12 15 2M120 188q8 12 15 2', tint(c, -0.45), 3, { o: 0.5 });
  });
  p.p('M196 250C250 214 318 226 356 254C348 296 306 318 262 314C222 312 198 288 196 250Z', p.lin(200, 220, 340, 316, [0, tint(c, 0.12)], [0.5, tint(c, -0.25)], [1, tint(c, -0.55)]));
  p.l('M228 262C264 250 306 256 344 266M232 280C264 272 300 276 330 284M246 298C270 294 292 296 310 300', tint(c, -0.7), 4, { o: 0.7 }).l('M226 257C262 245 306 250 344 260', tint(c, 0.4), 2.4, { o: 0.6 });
  // The head: comb, beak, wattles, eye
  p.p('M118 92C108 70 118 58 130 68C130 48 146 42 154 58C162 40 180 44 178 62C194 58 202 74 192 96Z', p.lin(0, 46, 0, 96, [0, '#ef5a4c'], [1, '#a31f17']));
  p.p('M112 124C112 94 130 82 152 82C178 82 196 100 198 134C196 160 172 170 150 168C126 166 112 150 112 124Z', p.rad(142, 108, 60, 58, [0, tint(c, 0.4)], [0.6, c], [1, tint(c, -0.35)]));
  p.p('M118 116L64 132L118 134Z', p.lin(0, 116, 0, 134, [0, '#ffd663'], [1, '#e0a31c'])).p('M116 134L74 134Q86 146 116 146Z', '#b57a0c');
  p.p('M112 146C98 164 98 188 112 192C126 194 130 170 126 148Z', p.lin(100, 0, 128, 0, [0, '#ef5a4c'], [1, '#a31f17']));
  p.e(144, 118, 13, 12, '#e98b3a').e(143, 118, 8, 8, '#1b0f08').e(140, 115, 2.6, 2.6, '#ffffff');
});

/* ---- A big dog's head, for a muzzle and a growl: turned a little to us, its nose to the right ---- */

function grootHoofd(p: Teken, boos: boolean, deel?: 'achter' | 'voor'): void {
  const c = '#b0743c';
  const licht = '#e0bb8c';
  if (deel !== 'voor') {
  // The chest and the neck with its collar
  p.v('M96 480C92 400 100 310 116 226L262 262C262 340 276 410 290 480Z', p.lin(96, 0, 290, 0, [0, tint(c, 0.12)], [0.45, c], [1, tint(c, -0.42)]), () => {
    p.p('M226 300C216 360 232 430 250 480H300V300Z', licht, { o: 0.75 });
    for (let i = 0; i < 26; i++) p.l(`M${112 + ((i * 47) % 150)} ${330 + ((i * 31) % 130)}q4 12 2 24`, tint(c, i % 2 ? 0.35 : -0.4), 4, { o: 0.5 });
    p.gloed(190, 296, 90, 30, '#2c1206', 0.5);
  });
  p.l('M104 356C150 384 214 384 268 358', '#7c150f', 30, { cap: 'butt' }).l('M104 352C150 380 214 380 268 354', '#d5382c', 22, { cap: 'butt' }).l('M106 345C150 372 214 372 266 347', '#f08a7c', 4, { o: 0.8 });
  p.e(214, 384, 15, 15, p.rad(209, 379, 18, 18, [0, '#fff3c4'], [0.5, '#d9a52e'], [1, '#7a5510']));
  }
  if (boos && deel !== 'voor') {
    // The far ear laid back, the open mouth
    p.p('M236 114C222 84 186 72 150 84C158 112 190 138 226 144Z', tint(c, -0.6));
    p.p('M196 250C260 262 340 258 414 236L402 286C340 306 250 306 196 282Z', p.lin(0, 236, 0, 300, [0, '#5d1420'], [1, '#2c0810']));
  }
  if (deel === 'achter') return;
  if (boos) {
    // The tongue, the lower jaw and its teeth
    p.p('M236 286C270 268 340 268 392 262C384 290 330 304 262 304Z', p.lin(0, 262, 0, 304, [0, '#e58a8a'], [1, '#b04a55']));
    p.p('M178 262C220 292 320 300 408 270C422 276 420 300 398 312C330 338 230 334 184 304Z', p.lin(0, 262, 0, 330, [0, licht], [0.4, tint(licht, -0.12)], [1, tint(c, -0.35)]));
    for (const [x, h] of [[262, 14], [288, 15], [314, 15], [366, 14]]) p.p(`M${x - 11} ${288 - (x - 262) * 0.06}L${x} ${270 - (x - 262) * 0.06 - h * 0.4}L${x + 11} ${287 - (x - 262) * 0.06}Z`, p.lin(x - 10, 0, x + 10, 0, [0, '#ffffff'], [1, '#d6cdb8']));
    p.p('M330 288C334 262 342 244 350 236C356 252 358 272 356 286Z', p.lin(330, 0, 358, 0, [0, '#ffffff'], [1, '#cfc5ae']));
  }
  // The head: the skull, the cheek and the long snout
  const kop = boos
    ? 'M100 196C92 128 136 72 204 66C250 62 284 82 304 118C336 130 384 140 420 156C436 166 440 190 428 206C420 220 404 226 386 228C320 232 262 238 214 268C170 286 108 262 100 196Z'
    : 'M100 196C92 128 136 72 204 66C250 62 284 82 304 118C336 130 384 140 420 156C438 166 442 194 430 216C414 246 376 262 330 268C284 276 250 290 208 292C150 290 106 250 100 196Z';
  p.v(kop, p.lin(170, 66, 230, 290, [0, tint(c, 0.4)], [0.4, c], [1, tint(c, -0.42)]), () => {
    p.p(boos ? 'M296 170C330 144 390 144 440 160V240H296C274 216 276 190 296 170Z' : 'M290 178C326 146 390 144 446 160V280H262C258 232 264 202 290 178Z', p.lin(0, 146, 0, 270, [0, tint(licht, 0.3)], [0.5, licht], [1, tint(licht, -0.4)]));
    p.gloed(220, 104, 66, 32, '#ffe2bd', 0.6).gloed(180, 220, 60, 46, '#4a200a', 0.32).gloed(300, 146, 26, 34, '#4a200a', 0.32);
    for (let i = 0; i < 40; i++) p.l(`M${112 + ((i * 53) % 180)} ${84 + ((i * 37) % 180)}q8 6 10 16`, tint(c, i % 2 ? 0.4 : -0.4), 3, { o: 0.32 });
    if (boos) p.l('M316 142C330 150 336 166 330 182M342 146C356 154 362 170 356 184M368 150C380 158 384 170 380 184', '#5a3216', 6, { o: 0.75 });
    else p.l('M426 214C400 238 350 246 300 236', '#4a2a14', 7);
    for (const [x, y] of [[340, 206], [358, 214], [350, 226], [374, 206]]) if (!boos) p.e(x, y, 3, 3, '#5a3216');
  });
  if (boos) {
    // The lip drawn up over the gum, the teeth with the long canine
    p.p('M222 262C268 236 330 230 412 224L410 236C340 242 280 248 232 272Z', '#c2606a');
    for (const x of [250, 272, 294, 316, 338]) p.p(`M${x - 11} ${256 - (x - 250) * 0.2}L${x + 11} ${250 - (x - 250) * 0.2}L${x + 1} ${276 - (x - 250) * 0.2}Z`, p.lin(x - 11, 0, x + 11, 0, [0, '#ffffff'], [1, '#d6cdb8']));
    p.p('M362 236L390 232C390 254 384 274 374 290C366 274 362 254 362 236Z', p.lin(362, 0, 390, 0, [0, '#ffffff'], [1, '#cfc5ae']));
    for (const x of [400, 411]) p.p(`M${x - 5} 230H${x + 5}L${x} 244Z`, '#ffffff');
  }
  // The nose, wet
  p.e(424, 166, 24, 20, p.rad(416, 158, 28, 24, [0, '#7a716c'], [0.5, '#262120'], [1, '#0d0b0a'])).e(418, 156, 8, 4.5, '#ffffff', { o: 0.75 }).l('M430 174Q436 178 440 172', '#000000', 4);
  // The eye
  const [ox, oy] = [274, 150];
  p.e(ox, oy, 19, 15, tint(c, -0.62)).e(ox, oy + 1, 15, 12, p.rad(ox, oy + 4, 15, 13, [0, '#a8692c'], [0.6, '#5a3113'], [1, '#24110a'])).e(ox + 1, oy, 6.5, 7, '#0c0605').e(ox + 5, oy - 4, 4, 4, '#ffffff');
  if (boos) p.p('M240 120C262 126 288 138 304 154C288 148 262 142 244 144Z', tint(c, -0.5)).l('M242 124C264 130 286 142 302 154', '#3a1c08', 7);
  else p.l('M252 136C262 126 284 126 296 138', tint(c, -0.55), 6).l('M250 118C264 108 284 110 296 120', tint(c, 0.5), 5, { o: 0.6 });
  // The near ear: hanging, or laid back flat
  if (boos) p.p('M214 104C186 84 140 88 96 118C66 140 48 170 52 184C78 190 128 180 160 168C194 160 222 134 214 104Z', p.lin(60, 90, 160, 186, [0, tint(c, -0.2)], [0.5, tint(c, -0.42)], [1, tint(c, -0.68)])).l('M206 112C170 108 120 126 78 170', tint(c, 0.3), 6, { o: 0.4 });
  else p.p('M188 78C146 62 104 82 88 130C76 176 80 232 104 262C128 282 156 262 166 228C176 190 210 150 204 108C200 92 196 84 188 78Z', p.lin(90, 80, 180, 260, [0, tint(c, -0.2)], [0.5, tint(c, -0.42)], [1, tint(c, -0.68)])).gloed(132, 130, 22, 56, tint(c, 0.4), 0.45, 'rotate(12 132 130)');
}
/** In a basket muzzle: calm, the cage round its snout. */
export const muilkorf = teken('muilkorf', (p) => {
  grootHoofd(p, false);
  const S = '#39434a';
  const draad = (d: string, w = 8) => p.l(d, S, w).l(d, '#aab5bc', w * 0.35, { t: 'translate(-1.5 -1.5)' });
  p.l('M300 150C262 108 214 78 176 74', S, 15).l('M300 146C262 104 214 74 178 70', '#7d8a92', 4);
  p.l('M288 262C240 286 190 288 152 268', S, 15);
  draad('M312 128C290 170 288 224 306 272', 12);
  for (const x of [344, 378, 410]) draad(`M${x} ${134 + (x - 344) * 0.14}C${x - 14} 176 ${x - 14} 226 ${x} ${274 - (x - 344) * 0.2}`);
  draad('M312 128C370 128 420 132 446 148C466 176 466 224 446 250C412 272 360 280 306 272', 11);
  draad('M296 176C350 172 412 174 460 186');
  draad('M294 222C350 226 412 224 458 214');
});
const gromKop = teken('grommen', (p) => p.g('translate(-22 6)', () => grootHoofd(p, true)));
/** The growl: two red zigzags out of its mouth. */
export const grommen = () => (
  <g>
    {gromKop()}
    <path d="M104 60L107 55.4L110 60L113 55.4L116 60M104 72L107 67.4L110 72L113 67.4L116 72" fill="none" stroke="#d5382c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const bijtAchter = teken('bijtAchter', (p) => p.g('translate(-22 6)', () => grootHoofd(p, true, 'achter')));
const bijtVoor = teken('bijtVoor', (p) => p.g('translate(-22 6)', () => grootHoofd(p, true, 'voor')));
/** The same dog with something between its jaws: `children` lie in its mouth, about (78, 66). */
export const Bijten = ({ children }: { children: ReactNode }) => (
  <g>
    {bijtAchter()}
    {children}
    {bijtVoor()}
  </g>
);

/** A horse that kicks out behind: on its forelegs, its head down. */
const paard = teken('paard', (p) => {
  const c = '#8f5227';
  const M = '#2e1a12';
  p.grond(176, 420, 130, 18, 0.42);
  const hoef = (x: number, y: number, r: number) => p.p('M-17 -4H17L23 20H-21Z', p.lin(-20, 0, 22, 0, [0, '#7d7068'], [1, '#2b2320']), { t: `translate(${x} ${y}) rotate(${r})` });
  const been = (d: string, a: [number, number, number, number], ver: boolean) => p.p(d, p.lin(...a, [0, tint(c, ver ? -0.35 : 0.3)], [0.5, tint(c, ver ? -0.45 : 0)], [1, tint(c, -0.55)]));
  // The far legs
  been('M176 262C182 306 190 332 192 352C196 376 196 388 196 398H222C224 384 220 366 218 350C220 326 232 296 236 262Z', [184, 0, 232, 0], true);
  hoef(210, 400, 0);
  been('M318 178C346 214 368 226 392 226C414 222 430 216 446 212L442 188C424 194 408 200 396 198C384 184 372 160 358 142Z', [370, 170, 380, 232], true);
  hoef(450, 199, -100);
  // The tail flung up
  p.p('M338 104C340 62 372 24 424 26C446 28 460 42 462 62C440 50 424 54 410 66C388 86 376 112 356 130Z', p.lin(340, 30, 440, 100, [0, '#5e3a28'], [0.5, M], [1, '#120a07']));
  for (const d of ['M352 108C360 72 390 44 430 44', 'M346 110C352 78 374 50 404 38', 'M362 116C376 84 400 62 440 54']) p.l(d, '#8a5d44', 3, { o: 0.6 });
  // The body, its rump high
  const lijf = 'M98 214C112 176 150 160 196 152C240 140 268 112 306 92C344 78 376 98 380 132C382 170 356 206 312 216C276 224 256 250 226 270C190 288 136 286 114 262C100 248 94 230 98 214Z';
  p.v(lijf, p.lin(200, 110, 260, 280, [0, tint(c, 0.4)], [0.35, c], [0.7, tint(c, -0.2)], [1, tint(c, -0.5)]), () => {
    p.gloed(324, 118, 44, 26, '#ffdcb5', 0.6).gloed(196, 172, 60, 16, '#ffdcb5', 0.45).gloed(250, 250, 70, 26, '#2c1206', 0.4).gloed(150, 240, 26, 40, '#2c1206', 0.25);
    p.l('M282 122C274 150 280 184 300 206M148 188C140 214 144 244 158 266', tint(c, -0.6), 5, { o: 0.4 });
  });
  // The near hind leg, kicked straight out
  been('M306 112C330 88 366 92 382 118C396 134 410 138 428 128L456 114L466 138C446 150 430 160 412 166C382 170 336 176 306 168Z', [380, 100, 396, 170], false);
  p.l('M392 136C402 146 414 148 424 142', tint(c, -0.55), 4, { o: 0.6 });
  hoef(462, 124, -116);
  // The near foreleg, straight
  been('M108 238C108 286 122 318 126 346C124 372 128 386 128 398H156C158 384 156 366 154 346C158 316 176 284 176 244Z', [112, 0, 172, 0], false);
  p.l('M126 342Q140 350 154 342', tint(c, -0.55), 4, { o: 0.6 });
  hoef(142, 400, 0);
  // The neck down to the lowered head
  p.p('M176 158C144 148 112 156 92 180C74 202 66 228 66 246L112 288C128 280 150 268 162 246Z', p.lin(110, 150, 140, 280, [0, tint(c, 0.32)], [0.5, c], [1, tint(c, -0.45)]));
  p.p('M182 152C146 134 104 142 82 176C74 190 68 206 66 220C78 208 88 204 96 206C94 196 100 190 110 192C110 182 118 176 130 180C132 170 146 164 160 168Z', p.lin(80, 140, 170, 200, [0, '#5e3a28'], [0.5, M], [1, '#120a07']));
  const kop = 'M74 214C94 210 112 226 114 248C112 268 98 286 84 306C76 324 66 344 48 346C32 348 20 338 20 322C24 296 34 262 46 238C52 224 62 216 74 214Z';
  p.v(kop, p.lin(24, 230, 110, 290, [0, tint(c, 0.4)], [0.45, c], [1, tint(c, -0.45)]), () => {
    p.p('M10 316C30 304 62 310 80 322V360H10Z', p.lin(0, 306, 0, 350, [0, tint(M, 0.35)], [1, M]));
    p.p('M56 222C62 222 62 250 50 290L40 304C42 276 48 244 56 222Z', '#f7ece0', { o: 0.92 });
    p.gloed(92, 262, 18, 26, '#2c1206', 0.3);
  });
  p.e(31, 326, 5, 8, '#0d0605', { t: 'rotate(20 31 326)' }).l('M26 342Q38 340 50 332', '#0d0605', 3.5);
  p.e(74, 252, 9, 8, '#1a0c06').e(72, 249, 3, 3, '#ffffff').l('M62 244Q74 236 86 246', tint(c, -0.55), 4);
  for (const [x, k] of [[96, -0.3], [78, 0.15]]) p.p(`M${x - 8} 216C${x - 14} 196 ${x - 6} 180 ${x + 4} 170C${x + 14} 184 ${x + 14} 202 ${x + 10} 218Z`, p.lin(x - 10, 0, x + 14, 0, [0, tint(c, k + 0.15)], [1, tint(c, k - 0.35)]));
  p.p('M84 204C72 214 62 226 60 240C74 234 84 226 92 214Z', M);
});
export const trappen = () => (
  <g>
    <g transform="translate(0 9.4) scale(.91)">{paard()}</g>
    <Motion x={107} y={29} dir={-24} spread={70} n={3} len={5} gap={3} color="#d5382c" width={2.8} />
  </g>
);
