import { Strijkt } from '../film';
import { Move } from '../kit';
import { blok, teken, tint, type Teken } from './teken';

/** Metal tools and fittings with their real outline, whole pictures with their movement (review of 25 December 2026). In a box of 480. */

/** Steel or cast iron, light to dark across from (x1, y1) to (x2, y2). */
const staal = (p: Teken, x1: number, y1: number, x2: number, y2: number, c = '#9aa6ae') =>
  p.lin(x1, y1, x2, y2, [0, tint(c, -0.3)], [0.16, tint(c, 0.75)], [0.4, c], [0.78, tint(c, -0.45)], [1, tint(c, -0.1)]);
const verf = (p: Teken, x1: number, y1: number, x2: number, y2: number, c: string) => p.lin(x1, y1, x2, y2, [0, tint(c, 0.38)], [0.4, c], [1, tint(c, -0.42)]);
const KOPER = '#c26d3f';
const MESSING = '#d0a03a';

/** Lying metal of a round section: light band high up, dark low down, a last reflection at the bottom edge. */
const ligt = (p: Teken, y0: number, y1: number, c: string) =>
  p.lin(0, y0, 0, y1, [0, tint(c, -0.12)], [0.2, tint(c, 0.7)], [0.42, c], [0.82, tint(c, -0.48)], [1, tint(c, -0.2)]);

/* The bench vice, seen a little from above: the jaws with their ribbed plates, the slide, the screw with its bar. */
const schroefVoet = teken('bankschroef-voet', (p) => {
  p.grond(244, 420, 190, 20, 0.45);
  p.p('M96 372C96 352 130 346 160 344H340C380 346 408 352 408 372V396C408 412 380 416 340 416H160C126 416 96 412 96 396Z', '#123657').p('M96 372C96 352 130 346 160 344H340C380 346 408 352 408 372C408 388 380 392 340 392H160C126 392 96 388 96 372Z', verf(p, 100, 346, 400, 392, '#2f74ae'));
  for (const x of [126, 378]) p.e(x, 370, 17, 8, '#123657').e(x, 368, 11, 5.5, staal(p, x - 11, 362, x + 11, 374));
  p.p('M176 350C186 330 190 322 190 306H330C330 324 338 334 350 350C330 362 200 362 176 350Z', verf(p, 180, 306, 344, 358, '#2f74ae')).p('M132 268H400V312H132Z', verf(p, 0, 268, 0, 312, '#2a659a')).p('M132 268H400V275H132Z', '#8dbfe6', { o: 0.7 });
  p.p(blok(150, 282, 170, 16, 3), '#123657', { o: 0.55 });
});
const bekVast = teken('bankschroef-vast', (p) => {
  p.p('M268 172L286 150H384C402 158 408 200 406 268L392 288H268Z', verf(p, 280, 150, 400, 290, '#2f74ae')).p('M268 172L286 150H384L370 172Z', '#8dbfe6').p('M370 172L384 150C402 158 408 200 406 268L392 288C394 230 388 186 370 172Z', '#123657', { o: 0.6 });
  p.p('M300 200H362C366 220 368 246 366 268H300Z', '#1d5080', { o: 0.5 }).p('M252 164L268 146H288L270 164V240H252Z', staal(p, 252, 146, 288, 240)).l('M254 176L268 170M254 188L268 182M254 200L268 194M254 212L268 206M254 224L268 218', '#4e5960', 2.6);
});
const bekLos = teken('bankschroef-los', (p) => {
  p.p('M112 206C112 186 122 172 138 172L156 150H204L188 172V288H112Z', verf(p, 112, 150, 200, 290, '#2f74ae')).p('M138 172L156 150H204L188 172Z', '#8dbfe6').p('M124 206C124 192 130 186 142 186H176V268H124Z', '#1d5080', { o: 0.4 });
  p.p('M188 164L204 146H222L206 164V240H188Z', staal(p, 188, 146, 222, 240)).l('M191 176L204 170M191 188L204 182M191 200L204 194M191 212L204 206M191 224L204 218', '#4e5960', 2.6);
});
const spil = teken('bankschroef-spil', (p) => {
  p.p('M70 226H116V262H70Z', ligt(p, 226, 262, '#8d99a1')).l('M80 226V262M90 226V262M100 226V262', '#4e5960', 2).e(68, 244, 20, 26, staal(p, 50, 220, 88, 268, '#7d8a93'));
  p.l('M54 142L70 342', '#39434b', 17).l('M52 142L68 342', '#b7c1c7', 8).e(54, 140, 17, 16, staal(p, 38, 124, 70, 156, '#69747b')).e(70, 344, 17, 16, staal(p, 54, 328, 86, 360, '#69747b'));
});
const werkstuk = teken('bankschroef-werk', (p) => {
  p.p('M206 92L222 72H270L252 92V236H206Z', staal(p, 206, 80, 260, 236, '#b4bfc6')).p('M206 92L222 72H270L252 92Z', '#f4f7f8').p('M252 92L270 72V214L252 236Z', '#6f7b83').l('M214 104V228', '#ffffff', 4, { o: 0.8 });
});
export const bankschroef = () => (
  <g>
    {schroefVoet()}
    {werkstuk()}
    <Move kind="from" dx={-22}>{bekLos()}</Move>
    {bekVast()}
    <Move kind="from" dx={-22}>{spil()}</Move>
  </g>
);

/* The pillar drill. */
const boorVoet = teken('kolomboor-voet', (p) => {
  p.grond(236, 430, 176, 18, 0.45);
  p.p('M74 392L108 366H372L340 392V424H74Z', '#20272c').p('M74 392L108 366H372L340 392Z', staal(p, 90, 366, 360, 392, '#7d8a93')).p('M74 392H340V424H74Z', verf(p, 74, 392, 340, 424, '#4e5960')).p('M340 392L372 366V398L340 424Z', '#14191c').l('M150 380H260M140 386H250', '#39434b', 4);
  p.p('M262 60H298V384H262Z', staal(p, 262, 0, 298, 0, '#a9b4bb')).p('M250 368H310L316 388H244Z', verf(p, 250, 368, 310, 388, '#59646c'));
  // The table with its slot, clamped on the column
  p.p('M250 288H308V330H250Z', verf(p, 250, 288, 308, 330, '#3a444b')).l('M314 308H336', '#8a969e', 9).e(338, 308, 8, 12, '#39434b');
  p.p('M92 296L132 274H266L250 296V312H92Z', '#39434b').p('M92 296L132 274H266L250 296Z', staal(p, 92, 274, 266, 296, '#a9b4bb')).p('M92 296H250V312H92Z', verf(p, 92, 296, 250, 312, '#7d8a93')).e(182, 285, 14, 5, '#14191c').l('M120 288H164M202 283H238', '#39434b', 4);
});
const boorkop = teken('kolomboor-kop', (p) => {
  p.p('M166 176H212V226H166Z', staal(p, 166, 0, 212, 0, '#b4bfc6')).l('M168 190H210M168 200H210', '#69747b', 2);
  p.p('M162 224H216L210 252H200L196 262H182L178 252H168Z', staal(p, 162, 0, 216, 0, '#7d8a93')).l('M176 228L180 248M189 228V256M202 228L198 248', '#39434b', 2.6);
  p.p('M184 260H195V284L189 294L184 284Z', staal(p, 184, 0, 195, 0, '#8d99a1')).l('M184 268L195 262M184 278L195 272', '#2b343a', 2.4);
});
const boorHuis = teken('kolomboor-huis', (p) => {
  // Belt guard on top, the head with its rounded front
  p.p('M108 84C106 62 120 52 142 50H296C322 52 332 64 332 84V104H108Z', verf(p, 108, 50, 332, 104, '#3d8f52')).p('M118 74C120 62 130 58 144 58H292', 'none').l('M122 76C124 64 134 60 146 60H288', '#c3ebc4', 5, { o: 0.7 }).p('M108 98H332V106H108Z', '#14401f');
  p.p('M116 106H324C330 130 328 160 318 184H226L218 196H160L150 184H132C118 160 114 130 116 106Z', p.lin(116, 0, 324, 0, [0, '#57ad6a'], [0.25, '#8bd096'], [0.5, '#3d8f52'], [1, '#1b5129'])).p(blok(150, 122, 74, 34, 5), '#14401f').p(blok(154, 126, 66, 26, 3), '#e9eef0').l('M162 134H196M162 143H186', '#59646c', 4);
  for (const [y, c] of [[128, '#3fae5a'], [150, '#d6453a']] as const) p.e(244, y, 9, 9, '#14401f').e(243, y - 1, 7, 7, p.lin(236, y - 7, 250, y + 7, [0, tint(c, 0.4)], [1, tint(c, -0.3)]));
});
const boorHendel = teken('kolomboor-hendel', (p) => {
  for (const a of [-20, 100, 220]) p.g(`rotate(${a} 352 152)`, () => {
    p.p('M352 146H426V158H352Z', ligt(p, 146, 158, '#a9b4bb')).e(432, 152, 19, 17, '#0c0e10').e(431, 150, 17, 15, p.lin(416, 136, 446, 166, [0, '#7d868c'], [0.4, '#30383d'], [1, '#0c0e10'])).e(425, 144, 5, 3.5, '#ffffff', { o: 0.7 });
  });
  p.e(352, 152, 23, 23, '#2b343a').e(350, 150, 20, 20, staal(p, 332, 132, 370, 170, '#8d99a1')).e(350, 150, 8, 8, '#39434b');
});
export const kolomboormachine = () => (
  <g>
    {boorVoet()}
    <Move kind="from" dy={-20}>{boorkop()}</Move>
    {boorHuis()}
    <Move kind="turn" turn={-60} at={[88, 38]}>{boorHendel()}</Move>
  </g>
);

/** A copper pipe from x0 to x1 between y0 and y1; `open`: its near end on the left. */
function pijp(p: Teken, x0: number, x1: number, y0: number, y1: number, open = false): void {
  const h = y1 - y0;
  p.p(`M${x0} ${y0}H${x1}V${y1}H${x0}Z`, ligt(p, y0, y1, KOPER)).l(`M${x0 + 8} ${y0 + h * 0.2}H${x1 - 6}`, '#ffe3cf', 4, { o: 0.75 });
  if (open) p.e(x0, y0 + h / 2, h * 0.2, h / 2, p.lin(x0 - 10, y0, x0 + 10, y1, [0, '#ffd9bf'], [1, '#a5562c'])).e(x0 + 1, y0 + h / 2, h * 0.14, h / 2 - 7, p.lin(x0 - 8, y0, x0 + 12, y1, [0, '#3a1a0a'], [1, '#8d4a26']));
}
/** A hexagonal nut lying along the pipe: three faces, chamfered at both ends. */
function moer(p: Teken, x: number, w: number, cy: number, s: number): void {
  const k = 9;
  const f = (a: number, b: number, c: string, d: string) => p.p(`M${x + k} ${cy + a}H${x + w - k}L${x + w} ${cy + a + (b - a) * 0.18}V${cy + b - (b - a) * 0.18}L${x + w - k} ${cy + b}H${x + k}L${x} ${cy + b - (b - a) * 0.18}V${cy + a + (b - a) * 0.18}Z`, p.lin(0, cy + a, 0, cy + b, [0, c], [1, d]));
  p.p(blok(x, cy - s, w, 2 * s, 8), '#7a5714');
  f(-s, -s * 0.5, '#fff0b8', '#e3b448'); f(-s * 0.5, s * 0.5, '#e8bd55', '#bb8a29'); f(s * 0.5, s, '#a87a20', '#65470d');
  p.l(`M${x + k} ${cy - s * 0.5}H${x + w - k}`, '#fff3c9', 3, { o: 0.8 }).l(`M${x + k} ${cy + s * 0.5}H${x + w - k}`, '#5a3f0b', 3, { o: 0.7 });
}
const pijpLinks = teken('koppeling-links', (p) => pijp(p, 44, 150, 176, 288, true));
const pijpRechts = teken('koppeling-rechts', (p) => pijp(p, 330, 444, 176, 288));
const koppelstuk = teken('koppeling-stuk', (p) => {
  for (let i = 0; i < 6; i++) p.p(blok(188 + i * 7, 158, 6, 148, 2), ligt(p, 158, 306, MESSING)).p(blok(256 + i * 7, 158, 6, 148, 2), ligt(p, 158, 306, MESSING));
  moer(p, 206, 72, 232, 92); moer(p, 104, 88, 232, 106); moer(p, 292, 88, 232, 106);
});
const grondKoppeling = teken('koppeling-grond', (p) => p.grond(242, 372, 200, 22, 0.42));
export const koppeling = () => (
  <g>
    {grondKoppeling()}
    <Move kind="from" dx={-16} once>{pijpLinks()}</Move>
    <Move kind="from" dx={16}>{pijpRechts()}</Move>
    {koppelstuk()}
  </g>
);

const kraanlijf = teken('afsluiter-lijf', (p) => {
  p.grond(242, 424, 190, 20, 0.42);
  pijp(p, 46, 130, 278, 360, true); pijp(p, 350, 436, 278, 360);
  moer(p, 104, 62, 319, 58); moer(p, 316, 62, 319, 58);
  const lijf = 'M164 292C176 286 182 268 196 256C214 240 268 240 286 256C300 268 306 286 318 292V346C306 352 300 370 286 382C268 398 214 398 196 382C182 370 176 352 164 346Z';
  p.p(lijf, p.lin(180, 240, 300, 400, [0, '#fff0b8'], [0.3, '#e3b448'], [0.65, '#a87a20'], [1, '#5a3f0b'])).gloed(216, 280, 34, 22, '#ffffff', 0.75, 'rotate(-30 216 280)').l('M240 300V340M226 306C222 316 222 324 226 334M254 306C258 316 258 324 254 334', '#7a5714', 4, { o: 0.6 });
  p.p('M214 204H268V250H214Z', p.lin(214, 0, 268, 0, [0, '#a87a20'], [0.3, '#fff0b8'], [0.6, '#c69631'], [1, '#6b4b10'])).l('M214 226H268', '#6b4b10', 3).p('M206 180L214 172H268L276 180V200L268 208H214L206 200Z', staal(p, 206, 0, 276, 0, '#a9b4bb')).l('M228 172V208M254 172V208', '#59646c', 2.4);
});
const kraanhendel = teken('afsluiter-hendel', (p) => {
  const d = 'M206 122C206 106 222 100 242 100C262 102 274 112 292 114H420C438 114 446 124 446 136C446 150 436 158 420 158H296C276 160 262 172 242 172C220 172 206 164 206 146Z';
  p.p(d, '#5e0f0a', { t: 'translate(2 9)' }).p(d, p.lin(0, 100, 0, 172, [0, '#ff9a88'], [0.3, '#e04a3c'], [0.7, '#b92c20'], [1, '#7f150c'])).l('M298 124H418C428 124 434 128 435 134', '#ffd3ca', 5, { o: 0.8 }).p(blok(312, 134, 104, 12, 6), '#8f1a10', { o: 0.6 });
  p.p('M222 128L232 118H252L262 128V142L252 152H232L222 142Z', staal(p, 222, 118, 262, 152, '#a9b4bb')).e(242, 135, 9, 9, '#59646c');
});
export const afsluiter = () => (<g>{kraanlijf()}<Move kind="turn" turn={90} at={[60, 33]} once>{kraanhendel()}</Move></g>);

/** A lifting hook of forged steel with its swivel and chain. */
const haak = teken('hijshaak', (p) => {
  const schakel = (y: number, plat: boolean) => (plat ? p.p(`M280 ${y}h26a13 13 0 0 1 13 13v34a13 13 0 0 1 -13 13h-26a13 13 0 0 1 -13 -13v-34a13 13 0 0 1 13 -13ZM284 ${y + 13}a5 5 0 0 0 -5 5v24a5 5 0 0 0 5 5h18a5 5 0 0 0 5 -5v-24a5 5 0 0 0 -5 -5Z`, staal(p, 266, y, 320, y + 60, '#7d8a93')) : p.p(blok(286, y, 14, 58, 7), staal(p, 286, 0, 300, 0, '#8d99a1')));
  schakel(-22, true); schakel(26, false); schakel(66, true);
  p.p('M266 112H320C330 112 336 120 336 130V152C336 166 326 172 314 172H272C260 172 250 166 250 152V130C250 120 256 112 266 112Z', p.lin(250, 112, 336, 172, [0, '#ffe79a'], [0.4, '#e6ac22'], [1, '#8d6107'])).l('M258 126C260 120 264 118 270 118H310', '#fff6d2', 4, { o: 0.8 }).p('M274 170H312V196H274Z', staal(p, 274, 0, 312, 0, '#7d8a93')).l('M276 180H310M276 189H310', '#39434b', 2.6);
  const d = 'M270 194H316C318 212 330 226 340 250C362 304 344 372 286 402C222 434 142 404 126 338C120 306 124 278 138 254C144 244 158 246 164 256C168 266 162 274 162 286C164 324 194 350 230 344C268 338 288 306 280 274C276 254 266 228 270 194Z';
  p.p(d, '#2b343a', { t: 'translate(5 6)' }).v(d, p.lin(130, 230, 340, 390, [0, '#f3f6f7'], [0.35, '#a9b4bb'], [0.7, '#66727a'], [1, '#3a444b']), () => {
    p.l('M276 200C274 228 290 252 292 282C296 330 262 360 224 358C178 356 146 326 148 276', '#39434b', 9, { o: 0.45 }).l('M306 204C310 224 322 240 330 262C344 310 326 364 278 388', '#ffffff', 5, { o: 0.35 }).l('M134 268C126 330 158 382 216 394', '#ffffff', 6, { o: 0.75 });
  });
  p.p(blok(194, 366, 70, 18, 4), '#3a444b', { t: 'rotate(-6 228 376)', o: 0.5 });
});
const klep = teken('hijshaakklep', (p) => {
  p.p('M284 214L290 236L166 272C156 274 150 262 158 256Z', p.lin(160, 214, 270, 270, [0, '#ffe79a'], [0.5, '#e6ac22'], [1, '#8d6107'])).l('M276 224L172 258', '#fff6d2', 3, { o: 0.8 });
  p.e(284, 226, 14, 14, '#2b343a').e(283, 225, 9, 9, staal(p, 274, 216, 292, 234));
});
export const hijshaak = () => (<g transform="translate(2 0)">{haak()}<Move kind="tip" turn={-40} at={[70, 56]} once>{klep()}</Move></g>);

/** The cabinet a big lever stands on, its slot and warning stripes. */
export const hendelkast = teken('hendelkast', (p) => {
  p.grond(136, 412, 130, 18, 0.45);
  p.p('M180 66L208 46V384L180 408Z', p.lin(180, 0, 208, 0, [0, '#1d4f7c'], [1, '#0f2e4b'])).p('M44 66L72 46H208L180 66Z', '#9cc9ec').p('M44 66H180V408H44Z', verf(p, 44, 66, 180, 408, '#2f74ae'));
  p.l('M54 78H170V396H54Z', '#1d4f7c', 3, { o: 0.7 }).l('M56 80H168', '#c7e2f6', 2.4);
  for (const [x, y] of [[62, 86], [162, 86], [62, 388], [162, 388]]) p.e(x, y, 5, 5, '#dfe5e8').l(`M${x - 3} ${y - 3}L${x + 3} ${y + 3}`, '#39434b', 1.6);
  p.v('M64 104H160V150H64Z', '#edb92e', () => { for (let x = 30; x < 180; x += 32) p.p(`M${x} 150L${x + 30} 104H${x + 46}L${x + 16} 150Z`, '#1c2226'); });
  p.p(blok(64, 348, 96, 26, 4), '#e9eef0').l('M74 357H128M74 366H112', '#59646c', 4);
  p.e(114, 310, 58, 58, '#0f2e4b', { o: 0.5 }).e(112, 306, 56, 56, staal(p, 60, 254, 168, 362, '#8d99a1')).e(112, 306, 44, 44, '#30383d');
});
export const hendelArm = teken('hendelarm', (p) => {
  // From the hinge (112, 304) to the ball at the upper right
  p.g('rotate(-40.5 112 304)', () => {
    p.p('M112 288L330 293V315L112 320Z', ligt(p, 288, 320, '#a9b4bb')).p('M322 284H352V324H322Z', ligt(p, 284, 324, '#59646c'));
    p.e(388, 304, 48, 46, '#5e0f0a').e(386, 301, 46, 44, p.rad(372, 282, 70, 70, [0, '#ffb3a4'], [0.35, '#e04a3c'], [1, '#8f1a10'])).gloed(370, 282, 18, 12, '#ffffff', 0.95, 'rotate(20 370 282)');
  });
  p.e(112, 304, 26, 26, staal(p, 88, 280, 136, 328, '#7d8a93')).p('M112 288L126 296V312L112 320L98 312V296Z', staal(p, 98, 288, 126, 320, '#c3ccd2'));
});

export const klinknagelDoorsnede = teken('klinknagel', (p) => {
  p.grond(244, 372, 210, 20, 0.4);
  // Two plates, cut through at the front: hatching on the cut
  const plaat = (y: number, c: string) => {
    p.p(`M36 ${y}L92 ${y - 62}H452L404 ${y}Z`, verf(p, 60, y - 62, 420, y, c)).p(`M404 ${y}L452 ${y - 62}V${y - 24}L404 ${y + 42}Z`, tint(c, -0.55));
    p.v(`M36 ${y}H404V${y + 42}H36Z`, p.lin(0, y, 0, y + 42, [0, '#eef2f4'], [1, '#b7c1c7']), () => { for (let x = 0; x < 440; x += 13) p.l(`M${x} ${y + 44}l40 -46`, tint(c, -0.2), 2.2); });
    p.l(`M36 ${y}H404`, '#ffffff', 2.4);
  };
  plaat(266, '#8d99a1'); plaat(224, '#3d86c2');
  // The rivet: set head on top, shank through the holes, the formed head below
  p.p('M190 222H250V310H190Z', p.lin(190, 0, 250, 0, [0, '#8d6d3c'], [0.2, '#ffeec4'], [0.5, '#d6b16a'], [1, '#7a5a24']));
  p.p('M148 224C150 172 184 146 220 146S290 172 292 224C262 234 178 234 148 224Z', p.rad(196, 176, 110, 90, [0, '#fff8e2'], [0.4, '#e3c17c'], [1, '#8d6d3c'])).l('M150 224C180 234 260 234 290 224', '#6b4d1c', 4, { o: 0.8 });
  p.p('M156 308H284C282 342 254 358 220 358S158 342 156 308Z', p.lin(156, 308, 284, 358, [0, '#e3c17c'], [0.4, '#b98f4c'], [1, '#5f4419'])).l('M158 311H282', '#fff3d2', 3, { o: 0.7 });
});

/** A bench plane: the cast body with its curved cheeks, wooden handle and knob, the iron with its lever cap. */
export const schaaf = teken('handschaaf', (p) => {
  const hout = (x0: number, y0: number, x1: number, y1: number) => p.lin(x0, y0, x1, y1, [0, '#c9814a'], [0.35, '#8f4b22'], [1, '#4a2008']);
  p.p('M88 298C96 262 92 232 76 200C64 176 62 150 82 136C96 128 112 134 118 148C124 162 118 172 124 190C132 220 148 250 150 298Z', hout(70, 140, 150, 290)).l('M84 152C78 164 82 182 92 202C104 230 106 258 104 288', '#f0b88a', 5, { o: 0.6 }).l('M100 150C104 168 100 178 108 198C118 226 128 256 130 290', '#4a2008', 2.4, { o: 0.5 });
  p.p('M334 268H372V298H334Z', hout(334, 0, 372, 0)).e(352, 226, 38, 40, hout(322, 190, 384, 262)).gloed(340, 208, 15, 11, '#ffffff', 0.8, 'rotate(-30 340 208)').l('M322 244C338 254 366 254 382 244', '#4a2008', 3, { o: 0.6 });
  // Iron and lever cap, leaning back
  p.p('M176 112L222 112L276 282H228Z', staal(p, 176, 112, 270, 200, '#b4bfc6')).p('M206 134L238 134L286 286H246Z', p.lin(200, 130, 280, 280, [0, '#ffe9a6'], [0.4, '#d0a03a'], [1, '#6f4e12'])).e(232, 176, 12, 12, '#6f4e12').e(231, 175, 8, 8, staal(p, 223, 167, 239, 183, '#c3ccd2'));
  const lijf = 'M34 356V318C34 302 48 296 66 296H132C170 296 180 262 214 256C250 252 262 282 292 288C330 294 380 294 404 300C432 306 444 330 446 356Z';
  p.p(lijf, '#10253a', { t: 'translate(3 5)' }).v(lijf, p.lin(34, 256, 446, 356, [0, '#7d8a93'], [0.3, '#4e5960'], [1, '#1c2226']), () => p.l('M40 316C42 304 54 302 68 302H134C174 302 184 268 216 262C248 258 262 288 292 294C330 300 378 300 402 306', '#dfe5e8', 5, { o: 0.75 }));
  p.p('M30 354H450V368C450 376 444 380 436 380H44C36 380 30 376 30 368Z', ligt(p, 354, 380, '#a9b4bb'));
  // A shaving curls out of the mouth
  p.l('M250 262C262 226 300 214 306 240C310 262 280 264 284 244', '#8d6638', 15, { cap: 'butt' }).l('M250 262C262 226 300 214 306 240C310 262 280 264 284 244', '#f0d3a4', 12, { cap: 'butt' });
});
const plankje = teken('schaafplank', (p) => {
  p.p('M10 388H470V430H10Z', p.lin(0, 388, 0, 430, [0, '#dba96c'], [0.3, '#c08a4c'], [1, '#7d5024'])).p('M10 380H470V390H10Z', '#f0cf9c').l('M24 402C120 396 210 410 320 402S430 400 462 404M24 416C140 422 260 412 462 418', '#7d5024', 2.4, { o: 0.55 });
});
export const handschaaf = () => (<g>{plankje()}<Strijkt dx={-24} n={2} ms={2900} op={[0, -6]}>{schaaf()}</Strijkt></g>);

/** A hexagon bolt lying aslant: the head with its chamfer and grade marks, a bare shank, rolled thread. */
export const bout = teken('bout', (p) => {
  p.grond(262, 408, 170, 20, 0.4);
  p.g('rotate(-34 240 240)', () => {
    p.p('M150 196H270V284H150Z', ligt(p, 196, 284, '#a9b4bb'));
    p.v('M268 192H420C432 196 440 206 440 216V264C440 274 432 284 420 288H268Z', ligt(p, 192, 288, '#7d8a93'), () => {
      for (let x = 266; x < 446; x += 15) p.p(`M${x} 190H${x + 7}L${x + 13} 290H${x + 6}Z`, ligt(p, 190, 290, '#cdd5da')).l(`M${x + 9} 190L${x + 15} 290`, '#262e33', 3.4);
    });
    p.p('M414 196C432 198 440 210 440 240S432 282 414 284C424 270 428 256 428 240S424 210 414 196Z', '#dfe5e8', { o: 0.6 });
    p.p(blok(140, 172, 16, 136, 5), ligt(p, 172, 308, '#c3ccd2'));
    p.p('M62 166L74 154H140V202H62Z', p.lin(0, 154, 0, 202, [0, '#ffffff'], [1, '#c3ccd2'])).p('M62 202H140V278H62Z', p.lin(0, 202, 0, 278, [0, '#b4bfc6'], [1, '#87949c'])).p('M62 278H140V326H74L62 314Z', p.lin(0, 278, 0, 326, [0, '#66727a'], [1, '#30393f']));
    p.p('M62 166C52 182 48 210 48 240S52 298 62 314C68 290 70 266 70 240S68 190 62 166Z', p.lin(48, 166, 70, 314, [0, '#dfe5e8'], [1, '#59646c'])).l('M72 202H138', '#ffffff', 2.6, { o: 0.8 }).l('M72 278H138', '#30393f', 2.6, { o: 0.7 });
  });
});

/** Two lengths of copper pipe, one across the other, cut square. */
export const buis = teken('koperbuis', (p) => {
  p.grond(246, 396, 200, 22, 0.42);
  const stuk = (h: number, d: number, y: number) => p.g(`rotate(${h} 240 ${y})`, () => {
    p.p(`M52 ${y - d}H428V${y + d}H52Z`, ligt(p, y - d, y + d, KOPER)).l(`M66 ${y - d * 0.6}H424`, '#ffe9d8', 5, { o: 0.8 }).l(`M66 ${y + d * 0.86}H424`, '#ffb68a', 3, { o: 0.35 });
    p.e(428, y, d * 0.4, d, '#7a3a1a', { o: 0.5 }).e(52, y, d * 0.42, d, p.lin(40, y - d, 66, y + d, [0, '#ffe3cf'], [0.5, '#d98a5c'], [1, '#8d4a26'])).e(54, y, d * 0.33, d * 0.82, p.lin(40, y - d, 66, y + d, [0, '#2a1006'], [1, '#a5562c']));
    p.l(`M210 ${y + 6}H300`, '#7a3a1a', 7, { dash: '5 4 9 4 3 4', cap: 'butt', o: 0.4 });
  });
  stuk(12, 30, 300); stuk(-24, 44, 232);
});

/** A cast weight with a ring to lift it by; no number on it. */
export const gewicht = teken('gewicht', (p) => {
  p.grond(246, 418, 176, 22, 0.48);
  p.p('M182 156C162 96 190 54 240 54S318 96 298 156H264C284 112 270 86 240 86S196 112 216 156Z', p.lin(176, 54, 304, 156, [0, '#a4adb3'], [0.35, '#5d676e'], [1, '#1c2226'])).l('M184 116C186 86 208 66 240 66', '#e3e8ea', 5, { o: 0.7 });
  const d = 'M158 148H322C340 148 350 158 354 174L404 378C408 400 398 414 376 414H104C82 414 72 400 76 378L126 174C130 158 140 148 158 148Z';
  p.p(d, '#0c0f11', { t: 'translate(4 6)' }).v(d, p.lin(110, 148, 380, 414, [0, '#8a949a'], [0.3, '#59636a'], [0.7, '#30383d'], [1, '#14191c']), () => {
    p.p('M126 148H354L340 172H140Z', '#c3cbd0', { o: 0.55 }).gloed(160, 230, 60, 90, '#dfe5e8', 0.32);
    for (let i = 0; i < 90; i++) p.e(80 + ((i * 83) % 322), 170 + ((i * 59) % 240), 2, 1.6, i % 2 ? '#14191c' : '#9aa4aa', { o: 0.4 });
  });
  p.p('M186 226H294C306 226 312 232 314 242L330 330C332 344 324 352 312 352H168C156 352 148 344 150 330L166 242C168 232 174 226 186 226Z', '#1c2226', { o: 0.55 }).l('M188 232H292C302 232 306 236 308 244L324 330', '#0c0f11', 4).l('M154 334C152 344 158 350 168 350H312C322 350 328 344 327 334', '#9aa4aa', 3, { o: 0.8 });
  p.p('M214 262H266L276 316H204Z', 'none').l('M208 292H272M218 270H262M200 314H280', '#9aa4aa', 7, { o: 0.65 });
});

/** A child's drinking cup of plastic: two-handed shape with a spout. */
export const drinkbeker = teken('drinkbeker', (p) => {
  p.grond(232, 420, 154, 18, 0.42);
  for (const k of [1, -1]) p.g(k > 0 ? undefined : 'translate(464 0) scale(-1 1)', () => p.l('M330 214C404 204 424 244 412 290C402 330 366 346 318 344', '#2a7f62', 30).l('M330 210C400 200 418 242 406 286C397 324 364 340 318 340', '#4fb893', 19).l('M340 204C392 200 410 230 404 266', '#c9f0e0', 5, { o: 0.8 }));
  const d = 'M116 184H348C350 262 336 340 320 392C314 412 302 420 284 420H180C162 420 150 412 144 392C128 340 114 262 116 184Z';
  p.v(d, p.lin(116, 0, 348, 0, [0, '#ffb870'], [0.2, '#ffd9ae'], [0.42, '#f79a3e'], [0.8, '#d4701a'], [1, '#a9540c']), () => {
    p.p('M100 250C160 268 300 268 360 250V268C300 286 160 286 100 268Z', '#ffffff', { o: 0.32 }).e(232, 330, 34, 32, '#ffffff', { o: 0.9 }).e(222, 324, 4, 5, '#3a444b').e(242, 324, 4, 5, '#3a444b').l('M220 338C226 346 238 346 244 338', '#3a444b', 3.4).e(206, 306, 12, 12, '#ffffff', { o: 0.9 }).e(258, 306, 12, 12, '#ffffff', { o: 0.9 });
    p.l('M140 206C142 270 152 336 164 384', '#ffffff', 8, { o: 0.6 });
  });
  p.p('M176 150C180 112 182 90 202 78C220 68 262 70 274 82C288 94 286 120 292 150Z', p.lin(176, 0, 292, 0, [0, '#2f8fb8'], [0.3, '#9fdcf2'], [0.6, '#3aa3cf'], [1, '#1c6484'])).e(236, 78, 24, 7, '#1c6484').e(226, 78, 4, 2.4, '#0d3547').e(246, 78, 4, 2.4, '#0d3547');
  p.p('M102 164C102 146 120 138 148 138H316C344 138 362 146 362 164V186C362 196 354 200 344 200H120C110 200 102 196 102 186Z', p.lin(102, 0, 362, 0, [0, '#2f8fb8'], [0.2, '#a9e0f4'], [0.45, '#3aa3cf'], [1, '#17587a']));
  for (let x = 116; x < 354; x += 13) p.l(`M${x} 172V194`, '#17587a', 3, { o: 0.4 });
});

const motorblok = teken('trechter-motor', (p) => {
  p.grond(246, 426, 196, 18, 0.45);
  p.p('M60 356L98 316H440L404 356V424H60Z', '#30393f').p('M60 356L98 316H440L404 356Z', staal(p, 80, 316, 420, 356, '#a9b4bb')).p('M404 356L440 316V386L404 424Z', '#1c2226').p('M60 356H404V424H60Z', verf(p, 60, 356, 404, 424, '#66727a'));
  for (let x = 82; x < 396; x += 24) p.p(blok(x, 368, 10, 46, 4), '#30393f', { o: 0.6 });
  for (const [x, y] of [[104, 336], [404, 332], [150, 330], [366, 344]]) p.p(`M${x - 11} ${y}L${x - 5} ${y - 7}H${x + 5}L${x + 11} ${y}L${x + 5} ${y + 7}H${x - 5}Z`, '#e3e8ea').e(x, y, 4, 3, '#87949c');
  p.p('M212 322H292V340C292 350 212 350 212 340Z', staal(p, 212, 0, 292, 0, '#7d8a93')).e(252, 322, 40, 13, '#dfe5e8').e(252, 323, 31, 9, '#0c0f11');
});
const trechterVorm = teken('trechter', (p) => {
  p.p('M232 246L240 326C242 332 262 332 264 326L272 246Z', p.lin(232, 0, 272, 0, [0, '#8f1a10'], [0.3, '#ff9a88'], [0.6, '#c9382b'], [1, '#6b130d']));
  p.p('M372 92C392 84 412 92 410 108C408 122 392 124 376 118Z', '#b92c20').e(394, 105, 7, 5, '#fffef9');
  const d = 'M124 100C124 128 380 128 380 100C378 124 370 136 354 154L276 250C270 260 234 260 228 250L150 154C134 136 126 124 124 100Z';
  p.v(d, p.lin(124, 0, 380, 0, [0, '#b92c20'], [0.2, '#ff9a88'], [0.45, '#e04a3c'], [1, '#7f150c']), () => p.l('M166 144L232 238', '#ffffff', 8, { o: 0.5 }).l('M126 118C160 142 344 142 378 118', '#7f150c', 4, { o: 0.5 }));
  p.e(252, 98, 130, 31, '#c9382b').e(252, 97, 126, 28, '#ff9a88').e(252, 100, 119, 25, p.lin(133, 80, 371, 126, [0, '#6b130d'], [1, '#c9382b'])).e(252, 108, 98, 17, p.lin(154, 92, 350, 124, [0, '#e9b84a'], [0.5, '#c48a1c'], [1, '#8a5b08'])).e(222, 104, 38, 5, '#ffe9a6', { o: 0.8 }).e(252, 108, 26, 6, 'none', { stroke: '#ffe9a6', sw: 3 });
});
const olie = teken('trechter-olie', (p) => p.p('M242 14C246 50 244 80 240 108C246 114 260 114 264 108C260 80 260 50 264 14Z', p.lin(240, 0, 264, 0, [0, '#a8710e'], [0.35, '#ffe08a'], [0.65, '#dba32c'], [1, '#8a5b08'])));
export const trechter = () => (<g>{motorblok()}{trechterVorm()}<Move kind="from" dy={-24}>{olie()}</Move></g>);

export const draaihekKast = teken('draaihekkast', (p) => {
  p.grond(170, 414, 170, 16, 0.42);
  p.p('M208 168L240 140V390L208 414Z', '#59646c').v('M56 168H208V414H56Z', p.lin(56, 0, 208, 0, [0, '#87949c'], [0.12, '#f3f6f7'], [0.4, '#b4bfc6'], [0.75, '#dfe5e8'], [1, '#97a3ab']), () => { for (let y = 172; y < 414; y += 7) p.l(`M56 ${y}H208`, '#59646c', 1, { o: 0.14 }); });
  p.p('M48 168L82 134H246L216 168Z', p.lin(60, 134, 230, 168, [0, '#59646c'], [1, '#2b343a'])).p('M48 168H216V184H48Z', '#1c2226').p('M216 168L246 134V150L216 184Z', '#0c0f11');
  p.p('M104 148L118 138H172L160 148Z', '#0c0f11').p('M108 147L119 140H168L159 147Z', '#2f9e57');
  p.p(blok(76, 206, 70, 52, 6), '#14191c').p(blok(82, 212, 58, 40, 3), '#0e3320').p('M96 226H112V218L128 232L112 246V238H96Z', '#5fe08a');
  p.p(blok(76, 330, 112, 62, 3), 'none').l('M76 330H188V392H76Z', '#7d8a93', 2.4).e(178, 360, 4, 4, '#59646c');
});
export const draaihekArmen = teken('draaihekarmen', (p) => {
  const arm = (d: string, w: number) => p.l(d, '#39434b', w + 5).l(d, '#a9b4bb', w).l(d, '#ffffff', w * 0.28, { t: 'translate(-3 -4)', o: 0.9 });
  arm('M224 248L148 92', 23); arm('M224 248L154 402', 25); arm('M224 248L426 262', 27);
  p.e(224, 248, 46, 46, '#14191c').e(222, 246, 42, 42, staal(p, 184, 208, 262, 286, '#7d8a93')).e(222, 246, 20, 20, '#2b343a').e(220, 244, 14, 14, staal(p, 206, 230, 234, 258, '#a9b4bb'));
});
