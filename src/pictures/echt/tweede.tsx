import { Hand, Move, PAL, SKIN } from '../kit';
import { Tick } from '../kitMeer';
import { metselwerk } from './steen';
import { stoel } from './spullen';
import { blok, teken } from './teken';

/** Second group after the review of 26 December 2026: tools and things as they really work. */

/** The projector from behind, on the table in front of the screen: its lens looks away from us. */
export const beamerRug = teken('beamer-rug', (p) => {
  p.grond(250, 432, 150, 18, 0.42);
  p.p('M176 326H324L372 366H128Z', p.lin(0, 326, 0, 366, [0, '#dbe1e4'], [1, '#ffffff'])).p('M210 332H290L300 344H200Z', '#59656d').e(250, 338, 8, 3, '#6fdc7a');
  p.p('M128 366H372V414Q372 424 362 424H138Q128 424 128 414Z', p.lin(0, 366, 0, 424, [0, '#d3dade'], [1, '#97a3ab']));
  for (let i = 0; i < 7; i++) p.l(`M${146 + i * 9} 380V410`, '#59656d', 4, { o: 0.8 });
  p.p(blok(224, 380, 34, 13, 3), '#2b343a').p(blok(266, 380, 34, 13, 3), '#2f74b5').e(318, 387, 7, 7, '#2b343a').e(338, 387, 7, 7, '#c4332a').p(blok(224, 400, 76, 10, 3), '#59656d').l('M350 402C390 410 420 440 480 446', '#1c2226', 8);
});

/** A clear plastic cover pulled over the car seat: folds, a hem with elastic, the light on it. */
const hoes = teken('stoelhoes', (p) => {
  const d = 'M196 34C200 8 334 0 342 34L344 88C370 104 384 160 388 210C394 262 408 312 412 352C414 384 404 398 380 402L300 430C284 436 250 430 236 426L96 400C74 394 70 372 74 348C76 316 88 296 120 288C146 280 148 270 146 240C142 196 142 130 164 108C180 98 196 100 198 84Z';
  p.p(d, p.lin(80, 40, 400, 400, [0, '#eaf7fd', 0.7], [0.5, '#a9d8ee', 0.42], [1, '#cfeaf6', 0.68]), { stroke: '#6fb0d4', sw: 3.4 });
  p.v(d, 'none', () => {
    for (const a of ['M214 30C206 110 176 170 178 280', 'M330 60C350 150 350 220 344 300', 'M270 14C262 70 284 110 262 180', 'M120 300C180 292 240 330 300 420', 'M390 300C360 330 330 360 318 420', 'M90 360C140 350 180 380 240 418', 'M230 120C260 160 240 220 270 280']) p.l(a, '#5fa3c8', 3, { o: 0.45 }).l(a, '#ffffff', 5, { t: 'translate(6 1)', o: 0.8 });
    p.p('M176 130C166 180 170 230 176 270L196 262C188 220 188 170 200 124Z', '#ffffff', { o: 0.65 }).p('M112 312C150 300 200 300 240 306L236 318C190 312 150 316 116 328Z', '#ffffff', { o: 0.6 });
  });
  p.l('M78 380C140 398 200 412 244 420S300 424 398 384', '#ffffff', 9, { o: 0.85 }).l('M78 380C140 398 200 412 244 420S300 424 398 384', '#6fb0d4', 2.4, { dash: '7 6' });
});
export const beschermhoes = () => <g>{stoel()}{hoes()}</g>;

/** Concrete slides down the chute of the mixer and piles up. */
export const stortgoot = teken('stortgoot', (p) => {
  p.l('M348 250L372 330', '#59656d', 7);
  p.p('M330 226L352 214L436 306L418 322Z', p.lin(340, 220, 430, 320, [0, '#e3e9ec'], [0.5, '#98a5ad'], [1, '#59656d'])).p('M342 226L352 219L434 308L424 316Z', '#a39d95').l('M352 214L436 306', '#ffffff', 3, { o: 0.8 });
  p.p('M418 318C432 312 442 318 444 334C448 360 446 384 450 412H418C424 384 424 350 418 318Z', p.lin(416, 0, 450, 0, [0, '#c3beb6'], [0.5, '#a39d95'], [1, '#7a756e'])).l('M430 330C434 356 430 384 434 408', '#dcd8d1', 3, { o: 0.8 });
});
export const betonhoop = teken('betonhoop', (p) => {
  p.p('M356 424C366 404 392 398 412 390C426 382 446 384 456 394C468 402 478 412 484 424C450 432 390 432 356 424Z', p.lin(0, 384, 0, 430, [0, '#cdc8c0'], [0.5, '#a39d95'], [1, '#6f6a63']));
  for (const [x, y] of [[396, 408], [418, 402], [440, 412], [410, 420], [462, 418], [380, 420]]) p.e(x, y, 5, 3.4, '#7a756e').e(x - 1, y - 1, 3.4, 2, '#dcd8d1');
});

/** The wall and the board from the side: one screw is in, the other goes in straight. */
const muurDoorsnee = teken('muur-opzij', (p) => {
  metselwerk(p, 348, 40, 132, 392, { sl: 74, sh: 30 });
  p.p('M340 40H350V432H340Z', '#8f8375');
  p.p(blok(286, 100, 56, 252, 2), p.lin(286, 0, 342, 0, [0, '#edc994'], [0.5, '#d6a463'], [1, '#a9743a']));
  for (const x of [296, 306, 318, 330]) p.l(`M${x} 102C${x + 5} 170 ${x - 5} 260 ${x + 2} 350`, '#8f5f2c', 1.8, { o: 0.5 });
  // The first screw: only its head shows, flat on the board
  p.p('M286 146L276 150V178L286 182Z', p.lin(0, 146, 0, 182, [0, '#ffffff'], [1, '#6b777f']));
  p.p('M286 270H312V286H286Z', '#3a200c');
});
const draaierRecht = teken('schroef-recht', (p) => p.g('translate(312 278)', () => {
  p.p('M0 0L-14 -7H-62V7H-14Z', p.lin(0, -9, 0, 9, [0, '#f4f7f8'], [0.45, '#a9b5bc'], [1, '#55616a']));
  for (let i = 0; i < 6; i++) p.l(`M${-14 - i * 8} -9L${-18 - i * 8} 9`, '#59646c', 3);
  p.p('M-60 -8L-74 -18V18L-60 8Z', p.lin(0, -18, 0, 18, [0, '#ffffff'], [1, '#59656d'])).p('M-74 -5L-86 -8H-150V8H-86L-74 5Z', p.lin(0, -8, 0, 8, [0, '#f4f7f8'], [0.45, '#98a5ad'], [1, '#48535b']));
  p.p('M-148 -13H-160C-180 -24 -200 -20 -222 -17C-244 -15 -262 -22 -278 -20C-294 -18 -298 -10 -298 0S-294 18 -278 20C-262 22 -244 15 -222 17C-200 20 -180 24 -160 13H-148Z', p.lin(0, -22, 0, 22, [0, '#ffb16a'], [0.35, '#ee7a22'], [1, '#8f3d06']));
}));
export const bevestigen = () => (
  <g>
    {muurDoorsnee()}
    <Move kind="from" dx={-14}>
      {draaierRecht()}
      <Hand pose="grip" x={24} y={87} scale={0.8} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} />
    </Move>
    <Tick x={40} y={28} r={14} />
  </g>
);

/** Rear wheel of a bike, big, its valve at the inside of the rim; the pump head sits on it. */
export const pompwiel = teken('pompwiel', (p) => {
  p.grond(250, 432, 214, 16, 0.4);
  const [x, y, r] = [330, 262, 166];
  p.e(x, y, r - 9, r - 9, 'none', { stroke: '#1c2226', sw: 24 }).e(x, y, r - 3, r - 3, 'none', { stroke: '#59656d', sw: 3, dash: '9 7' }).e(x, y, r - 27, r - 27, 'none', { stroke: '#8d99a1', sw: 13 }).e(x, y, r - 29, r - 29, 'none', { stroke: '#f3f6f7', sw: 5 });
  for (let i = 0; i < 28; i++) {
    const [a, b] = [(i / 28) * 6.283, (i / 28) * 6.283 + (i % 2 ? 0.9 : -0.9)];
    p.l(`M${(x + Math.cos(b) * 13).toFixed(1)} ${(y + Math.sin(b) * 13).toFixed(1)}L${(x + Math.cos(a) * 133).toFixed(1)} ${(y + Math.sin(a) * 133).toFixed(1)}`, '#a3afb6', 2);
  }
  p.e(x, y, 17, 17, '#59656d').e(x - 2, y - 2, 13, 13, p.rad(x - 6, y - 6, 18, 18, [0, '#ffffff'], [1, '#77858d'])).e(x, y, 5, 5, '#2b343a');
});
export const pomp = teken('voetpomp', (p) => {
  // The hose goes over the tyre to the valve inside the rim
  const s = 'M112 396C160 440 178 380 176 340C174 316 190 318 214 330';
  p.l(s, '#14181b', 14).l(s, '#6b777f', 4, { t: 'translate(-2 -2)', o: 0.8 });
  p.l('M205 333L236 316', '#c39a3c', 8).p('M196 322L216 312L228 334L208 344Z', '#2b343a').l('M206 320L198 304', '#c4332a', 7);
  p.p('M60 84H76V170H60Z', p.buis('#c3ccd2', 60, 0, 76, 0)).p('M42 162H94V392H42Z', p.buis('#c4332a', 42, 0, 94, 0)).p('M40 156H96V174Q68 184 40 174Z', p.buis('#39434a', 40, 0, 96, 0)).l('M54 184V312', '#ffffff', 4, { o: 0.5 });
  p.p(blok(6, 56, 124, 32, 16), p.lin(0, 56, 0, 88, [0, '#6b777f'], [0.35, '#2b343a'], [1, '#0d1012'])).p(blok(52, 54, 32, 36, 6), '#59656d');
  p.p('M6 396Q6 384 20 384H122Q136 384 136 396V412Q136 420 126 420H16Q6 420 6 410Z', p.lin(0, 384, 0, 418, [0, '#6b777f'], [0.4, '#39434a'], [1, '#14181b']));
  p.e(68, 350, 30, 30, '#2b343a').e(68, 350, 23, 23, '#fdfdfb').l('M68 350L82 336', '#d5382c', 5).e(68, 350, 4, 4, '#1b2125');
});

/** A motorway: the road runs across, green and sky behind it. */
export const snelweg = teken('snelweg', (p) => {
  p.p('M8 60H472V200H8Z', p.lin(0, 60, 0, 200, [0, '#8cc6ea'], [1, '#e4f3fa'])).p('M8 178C80 150 150 176 230 160S400 150 472 172V240H8Z', '#6fa35a').p('M8 204H472V236H8Z', '#8fbf6e');
  p.p('M8 226H472V420H8Z', p.lin(0, 226, 0, 420, [0, '#6b757c'], [1, '#444d53'])).l('M8 234H472M8 410H472', '#f4f6f6', 5).l('M20 318H472', '#f4f6f6', 6, { dash: '34 26' });
  p.l('M8 206H472', '#aab5bc', 8).l('M8 203H472', '#eef2f4', 3);
  for (let i = 0; i < 9; i++) p.l(`M${30 + i * 54} 208V226`, '#87939b', 5);
});

/** The eye of the hasp: it goes round the shackle of the padlock. */
export const krammetje = teken('krammetje', (p) => {
  p.p('M222 44Q222 34 232 34H248Q258 34 258 44V112Q258 122 248 122H232Q222 122 222 112Z', p.lin(222, 0, 258, 0, [0, '#f3f6f7'], [0.4, '#aab5bc'], [1, '#59656d'])).l('M228 42V114', '#ffffff', 3, { o: 0.8 });
});

/** A knitted grey sleeve that no knife cuts through, over a bare arm: drawn on the arm of a hand (see armbeschermer). */
export const breisel = teken('breisel', (p) => {
  const d = 'M290 214C300 208 344 268 340 284C260 344 170 410 98 470L0 480V398C100 336 200 272 290 214Z';
  p.v(d, p.lin(150, 290, 214, 384, [0, '#eef2f4'], [0.45, '#bcc6cc'], [1, '#77848c']), () => {
    for (let i = 0; i < 44; i++) p.l(`M${300 - i * 8.3} ${206 + i * 5.6}l56 84`, '#59656d', 1.8, { o: 0.45 });
    for (let i = 0; i < 9; i++) p.l(`M${292 + i * 5.4} ${218 + i * 8}L${-10 + i * 12} ${408 + i * 11}`, '#ffffff', 1.6, { o: 0.6, dash: '4 4' });
    p.p('M290 208L262 226L316 304L346 284Z', '#59656d', { o: 0.5 });
  });
  p.l('M66 392C90 402 110 430 112 456M30 408C52 420 66 442 68 474', '#59656d', 4, { o: 0.4 });
});
export const mes = teken('snijmes', (p) => p.g('translate(196 262) rotate(-142)', () => {
  p.p('M0 -6L-140 -10C-150 4 -120 26 -60 26L0 22Z', '#39434b', { o: 0.25, t: 'translate(6 -6)' });
  p.p('M0 -8L-150 -8C-140 16 -100 24 -50 24L0 22Z', p.lin(0, -8, 0, 24, [0, '#aab5bc'], [0.5, '#ffffff'], [1, '#8d9aa2'])).l('M-146 -6H-4', '#59656d', 3);
  p.p('M-4 -13H100C114 -13 118 0 112 14C108 26 96 26 88 22C60 16 30 24 -4 26Z', p.lin(0, -13, 0, 26, [0, '#5b666e'], [0.4, '#2b343a'], [1, '#0f1417'])).e(24, 6, 4, 4, '#c3ccd2').e(62, 5, 4, 4, '#c3ccd2');
}));

/** The tester of a garage: a tablet in a rubber case, its plug in the socket under the dashboard. */
export const uitleesapparaat = teken('uitleesapparaat', (p) => {
  // The dashboard with the wheel, the socket below it
  p.p('M250 24H480V196C420 206 330 214 268 196C250 180 244 90 250 24Z', p.lin(250, 24, 300, 210, [0, '#6b777f'], [0.5, '#39434b'], [1, '#1c2226'])).l('M254 60C320 46 400 44 480 48', '#98a5ad', 4, { o: 0.6 });
  p.e(420, 112, 84, 96, 'none', { stroke: '#0f1417', sw: 22 }).e(418, 109, 84, 96, 'none', { stroke: '#59656d', sw: 6 }).p('M342 104H480V126H342ZM408 120H432V204H408Z', '#1c2226').e(420, 114, 30, 28, '#2b343a');
  p.p('M282 176H346L338 204H290Z', '#0f1417').l('M296 186H332M298 195H330', '#c39a3c', 4, { dash: '4 4' });
  // The cable, then the tablet
  p.l('M314 250C318 340 330 452 250 442C200 436 180 430 170 408', '#1c2226', 13).l('M311 250C315 338 325 444 250 436', '#6b777f', 3.4);
  p.p(blok(18, 116, 214, 296, 30), '#7d3403', { t: 'translate(9 8)' }).p(blok(18, 116, 214, 296, 30), p.lin(18, 116, 232, 412, [0, '#ff9f4d'], [0.4, '#ee7a22'], [1, '#b85407']));
  p.p(blok(40, 140, 170, 246, 8), '#14181b').p(blok(48, 148, 154, 230, 4), p.lin(48, 148, 202, 378, [0, '#22506e'], [1, '#0f2a3d']));
  // The lamp of the engine, the lines with what is wrong
  p.p('M84 196H98V184H88V174H138V184H126V196H148L158 210V206H170V250H158V240L148 254H104L90 240H84V226H76V240H66V198H76V212H84Z', '#ffb03a');
  for (const [y, k] of [[284, '#e8503f'], [312, '#7fd36b'], [340, '#7fd36b']] as const) p.e(74, y, 8, 8, k).l(`M94 ${y}H180`, '#b9dcee', 7);
  p.p('M52 148H110L62 378H48V170Z', '#ffffff', { o: 0.1 });
});
export const uitleesstekker = teken('uitleesstekker', (p) => {
  p.p('M286 200H342L336 236H292Z', p.lin(286, 0, 342, 0, [0, '#4d93cd'], [0.5, '#2f74b5'], [1, '#143c66'])).l('M298 212H330M299 222H329', '#143c66', 4).p('M302 234H326V256H302Z', '#2b343a');
});

/** Loose tools on a wooden bench: a hammer, a screwdriver, a pair of pliers. */
export const werkbank = teken('werkbankblad', (p) => {
  p.p('M20 360L80 120H400L460 360Z', p.lin(0, 120, 0, 360, [0, '#e0b57c'], [1, '#c2894d'])).p('M20 360H460V396H20Z', p.lin(0, 360, 0, 396, [0, '#a56c35'], [1, '#6d441d']));
  for (let i = 0; i < 9; i++) p.l(`M${100 + i * 34} 122L${54 + i * 46} 358`, '#8f5f2c', 1.8, { o: 0.4 });
  p.l('M180 122L160 358M300 122L318 358', '#7a4a20', 3, { o: 0.6 });
});
