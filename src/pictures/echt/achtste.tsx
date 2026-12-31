import { Doet, HANGT } from '../doet';
import { Hand, SKIN } from '../kit';
import { Armen, Plaats, Tafelarm } from './tafelmens';
import { tafelvlak } from './aantafel';
import type { JSX } from 'react';
import { Bust, Figure, type FigureClothes } from '../bust';
import { Arrow } from '../kitMeer';
import { Box, Move, PAL } from '../kit';
import { slijptol } from './klusspul';
import { Bus } from './voertuigen';
import { blok, teken, tint } from './teken';

/** The weaker pictures of the review of 26 December 2026, group 5: somebody does what the word says. */

/** A security guard's dark uniform. */
export const BEWAKER: FigureClothes = ['#506170', PAL.slate, PAL.navyLight, PAL.navyShade, PAL.slateDark, '#1b2329'];

/** An open computer on a workbench: the case with its side off, the board, the fan, the cables. */
const computerOpen = teken('computeropen', (p) => {
  p.grond(352, 414, 110, 6, 0.4);
  p.p('M250 176L276 156H462L440 176Z', '#9aa7af').p('M440 176L462 156V392L440 412Z', p.lin(440, 0, 462, 0, [0, '#59656d'], [1, '#39434a']));
  p.p(blok(250, 176, 190, 236, 3), p.lin(250, 176, 440, 412, [0, '#c5ced4'], [1, '#7d8a93'])).p(blok(262, 188, 166, 212, 2), '#1d2429');
  // The board with its parts
  p.p(blok(272, 196, 128, 146, 2), p.lin(272, 196, 400, 342, [0, '#3c8f5c'], [1, '#1d5a36']));
  p.l('M282 330V290H306M392 208V250H366M282 214H300M340 330V312H384', '#7fd09a', 2.4, { o: 0.7 });
  for (let i = 0; i < 3; i++) p.p(blok(374 + i * 8, 262, 5, 62, 1), ['#2f78b7', '#1b4f80', '#2f78b7'][i]);
  p.p(blok(288, 296, 74, 9, 1), '#14181b').p(blok(288, 314, 74, 9, 1), '#14181b');
  // The fan on the processor
  p.p(blok(294, 216, 62, 62, 4), '#2b343a').e(325, 247, 27, 27, '#14181b');
  for (let i = 0; i < 7; i++) p.g(`translate(325 247) rotate(${i * 51.4})`, () => p.p('M4 -3C12 -12 20 -14 25 -8C20 -2 12 2 5 4Z', '#8d99a1'));
  p.e(325, 247, 8, 8, '#c5ced4');
  // The power supply and the loose cables
  p.p(blok(272, 350, 92, 44, 2), p.lin(272, 350, 272, 394, [0, '#8d99a1'], [1, '#4a555d']));
  for (let i = 0; i < 5; i++) p.l(`M${282 + i * 12} 360V384`, '#2b343a', 4);
  p.l('M364 366C396 366 420 350 408 320', '#d6483a', 6).l('M364 374C404 376 426 356 416 322', '#e8b423', 6).l('M364 382C410 386 432 362 424 326', '#14181b', 6);
});

/** The plug at the end of the red cable, between her fingers. */
const stekkertje = teken('stekkertje', (p) => {
  p.l('M300 372C330 380 350 330 312 300', '#8e1f16', 7).l('M300 371C330 378 349 330 312 299', '#d6483a', 5);
  p.p(blok(292, 282, 26, 18, 2), p.lin(292, 282, 318, 300, [0, '#ffffff'], [1, '#b4bfc6']));
});

/** "de ICT-afdeling": she has an open computer before her and puts a cable in it. */
export const ictafdeling = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <Plaats who="amina" x={33} k={0.6} y={83}>
      <Bust who="amina" x={33} y={83} scale={0.6} expr="thinking" gaze={[1.6, 1.4]} bold />
    </Plaats>
    {tafelvlak()}
    {computerOpen()}
    {stekkertje()}
    <Hand pose="pinch" x={66} y={80} rotate={62} scale={0.42} skin={SKIN.amina} />
    <Tafelarm who="amina" x={33} y={83} scale={0.6} side="r" elbow={[53, 91]} to={[65, 80.500]} sleeve={[PAL.green, PAL.greenShade]} />
    <Armen who="amina" x={33} k={0.6} y={83} wat="l" sleeve={[PAL.green, PAL.greenShade]} />
  </g>
);

/** "inladen": a colleague lifts a parcel into the open side of the van. */
export const inladen = () => (
  <g>
    <Bus kleur="#e3e8ea" ramen open x={66} y={102} s={0.94} />
    <Move kind="from" dx={-20} once>
      <Figure who="henk" x={24} y={106} s={0.72} step={0.5} expr="neutral" gaze={[1, 0.6]} near={[[12, -52], [25, -56]]} far={[[14, -54], [27, -60]]}>
        <Box x={17} y={-70} w={25} h={20} depth={6} />
      </Figure>
    </Move>
    <Arrow from={[10, 22]} to={[44, 22]} color={PAL.sky} width={7} head={12} />
  </g>
);

/** A walk-in cold room: a wall of steel panels, a thick door standing open, racks with crates in the cold light. */
const koelruimte = teken('koelruimte', (p) => {
  p.grond(236, 432, 220, 14, 0.35);
  p.p('M24 40H456V428H24Z', p.lin(24, 40, 456, 428, [0, '#f2f6f8'], [1, '#b9c5cc']));
  p.l('M132 40V428M396 40V428', '#a3b0b8', 3).p('M24 40H456V52H24Z', '#8d99a1');
  const gat = 'M150 84H376V428H150Z';
  p.p('M140 74H386V428H140Z', '#59656d');
  p.v(gat, p.lin(150, 84, 376, 428, [0, '#d8f0fb'], [0.6, '#9fcbe0'], [1, '#6d9fba']), () => {
    p.p('M150 428L206 372H320L376 428Z', '#c8d6dd').p('M206 84H320V372H206Z', '#eaf7fd', { o: 0.55 }).p('M226 84H300L290 98H236Z', '#ffffff');
    for (const [y, c] of [[168, '#3f9a5c'], [250, '#e8b423'], [332, '#cf3e32']] as const) {
      p.p(blok(156, y, 100, 7), '#76838b').p(blok(270, y, 100, 7), '#76838b');
      for (const x of [160, 208, 274, 322]) {
        p.p(blok(x, y - 38, 42, 38, 2), p.lin(x, 0, x + 42, 0, [0, tint(c, 0.3)], [1, tint(c, -0.35)])).p(blok(x + 9, y - 30, 24, 7, 3), '#14303d', { o: 0.45 });
      }
    }
    p.l('M158 84V428M254 110V400M272 110V400M368 84V428', '#59656d', 5);
    // Cold air over the floor
    for (const [x, y, w] of [[176, 416, 60], [262, 420, 76], [346, 414, 56]]) p.gloed(x, y, w, 20, '#ffffff', 0.85);
  });
  // The display beside it
  p.p(blok(404, 176, 42, 34, 4), '#1d2429').p(blok(409, 182, 32, 20, 2), '#0c2a38').l('M418 186H426V192H418V198H426', '#6fe0ff', 2.6);
  p.e(425, 224, 5, 5, '#3fae4a');
});
/** Its door, thick and insulated, open to the left. */
const koeldeur = teken('koeldeur', (p) => {
  p.p('M142 76L60 58V452L142 428Z', p.lin(60, 0, 142, 0, [0, '#dbe3e8'], [1, '#aebbc3'])).p('M60 58L42 62V448L60 452Z', '#76838b');
  p.p('M132 96L74 84V424L132 408Z', p.lin(74, 0, 132, 0, [0, '#eef3f5'], [1, '#c3ced5']));
  p.l('M104 150V210M78 163L130 197M130 165L78 195', '#2f8fd0', 9);
  p.p('M70 250L84 252V312L70 314Z', '#39434a').l('M77 262V304', '#9aa7af', 5);
});
export const koelcel = () => (
  <g>
    {koelruimte()}
    <Figure who="jada" x={64} y={106} s={0.8} step={0.3} expr="pleased" near={[[12, -52], [22, -54]]} far={[[14, -54], [24, -58]]}>
      <rect x="15" y="-66" width="24" height="15" rx="1.6" fill={PAL.green} /><rect x="15" y="-66" width="24" height="3.4" rx="1" fill={PAL.greenShade} /><path d="M20 -60H34" stroke={PAL.greenShade} strokeWidth="2.6" />
      <path d="M17 -66Q19 -72 23 -70Q26 -75 30 -71Q36 -73 37 -66Z" fill={PAL.orange} />
    </Figure>
    {koeldeur()}
  </g>
);

/** A concrete kerb on two blocks, with the cut in it, for the grinder. */
const betonblok = teken('betonblok', (p) => {
  p.grond(300, 440, 170, 13, 0.35);
  p.p('M150 372H440V424H150Z', p.lin(150, 372, 150, 424, [0, '#c9ccca'], [1, '#8d918e'])).p('M150 372L176 350H466L440 372Z', '#e2e4e1').p('M440 372L466 350V402L440 424Z', '#767a77');
  for (let i = 0; i < 46; i++) p.e(158 + ((i * 53) % 276), 378 + ((i * 29) % 42), 2, 1.5, i % 2 ? '#6f7370' : '#e6e8e5');
  p.p(blok(176, 424, 40, 18), '#a06a3a').p(blok(376, 424, 40, 18), '#a06a3a');
});
const stofwolk = teken('kwartswolk', (p) => {
  for (const [x, y, r, o] of [[150, 344, 46, 0.9], [108, 322, 52, 0.8], [70, 288, 54, 0.7], [120, 268, 48, 0.6], [48, 240, 44, 0.5], [96, 214, 44, 0.42], [150, 300, 44, 0.7], [58, 340, 40, 0.6]]) p.gloed(x, y, r, r * 0.86, '#b7ab98', o);
  for (let i = 0; i < 40; i++) p.e(34 + ((i * 47) % 140), 200 + ((i * 31) % 160), 1.6, 1.6, '#8a7d68', { o: 0.7 });
});
/** "het kwartsstof": he grinds concrete with a mask on; fine dust comes from the cut. `masker` lies over the bust of "het stofmasker". */
export const kwartsstof = (masker: JSX.Element) => (
  <g>
    {betonblok()}
    <g transform="translate(20 44.500) scale(.6)">{slijptol()}</g>
    <Bust who="bram" x={71.7} y={72} scale={0.612} expr="neutral" gaze={[1.1, 1.5]} reach={[
      { side: 'r', pose: 'stang', x: 78, y: 69, rotate: 200, scale: 0.44, elbow: [93, 60] },
      { side: 'l', pose: 'stang', x: 55, y: 69, rotate: 165, scale: 0.44, mirror: true, elbow: [48, 58] },
    ]} />
    <g transform="translate(107.700 -4.800) scale(-.6 .6)">{masker}</g>
    <Move kind="from" dx={20} dy={-10}>{stofwolk()}</Move>
  </g>
);

/** Water on the brushes of the boot washer. */
export const spatwater = teken('spatwater', (p) => {
  for (const [x0, y0, x1, y1] of [[136, 178, 176, 196], [136, 214, 178, 238], [136, 250, 176, 276], [430, 190, 384, 210], [430, 226, 386, 250]]) {
    p.l(`M${x0} ${y0}L${x1} ${y1}`, '#9ad8f5', 5, { dash: '10 7', o: 0.95 });
  }
  for (const [x, y] of [[172, 330], [250, 346], [330, 352], [386, 330], [210, 356], [296, 330]]) p.p(`M${x} ${y - 13}C${x + 7} ${y - 3} ${x + 7} ${y + 7} ${x} ${y + 7}C${x - 7} ${y + 7} ${x - 7} ${y - 3} ${x} ${y - 13}Z`, p.lin(x - 7, y, x + 7, y, [0, '#dff4fd'], [1, '#3a9fd8']));
});

/** A full bowl of food nobody touches. */
export const volleBak = teken('vollebak', (p) => {
  p.grond(410, 422, 60, 8, 0.35);
  p.e(410, 376, 50, 14, '#59656d');
  for (let i = 0; i < 26; i++) p.e(368 + ((i * 37) % 84), 364 + ((i * 11) % 14) - (12 - Math.abs(((i * 37) % 84) - 42) * 0.28), 7, 5.4, ['#a5662f', '#8a4f20', '#bb7c40'][i % 3]);
  p.p('M360 376C376 390 444 390 460 376L470 416C450 426 370 426 350 416Z', p.lin(350, 0, 470, 0, [0, '#f0574a'], [0.5, '#cf3e32'], [1, '#8e1f16'])).l('M364 386C370 392 384 395 396 396', '#ffffff', 3, { o: 0.5 });
});

/** "uitstappen": one foot still on the step, one on the ground, away from the van. */
export const uitstappen = () => (
  <g>
    <Bus kleur="#e3e8ea" ramen open x={62} y={102} s={0.98} />
    <Doet ms={2200} momenten={[[0, { x: 49, y: 73, lean: 12, near: [53, 95], nearFoot: 0, farFoot: 0, ...HANGT }], [0.5, { x: 44, y: 72, near: [38, 90], farFoot: 4 }]]} who="amina" left x={37} y={76} s={0.68} lean={8} near={[[12, 17], [9, 40]]} far={[[0, 19], [-13, 29]]} farFoot={18} nearArm={[[9, -12], [15, -2]]} farArm={[[-12, -15], [-20, -26]]} />
    <Arrow from={[46, 22]} to={[8, 22]} color={PAL.orange} width={7} head={12} />
  </g>
);

/** The lower leg in work trousers that goes with the shoe on the pedal: the hem at (112, 250), the knee out of the picture. */
export const broekspijp = teken('broekspijp', (p) => {
  const d = 'M44 -10H190C192 60 190 150 184 236C160 246 84 246 62 236C52 150 46 70 44 -10Z';
  p.v(d, p.lin(44, 0, 190, 0, [0, '#4d6b8a'], [0.4, '#36536f'], [1, '#1d3146']), () => p.l('M92 0C98 70 92 150 100 236M150 30C140 60 146 90 132 120M64 170C84 178 100 176 116 168', '#16283a', 4, { o: 0.5 })).l('M62 226C86 236 160 236 185 226', '#16283a', 3, { o: 0.7 });
});

/** A small torch in the guard's hand, its beam going into the bag. */
const lampje = teken('controlelamp', (p) => p.g('translate(352 214) rotate(138)', () => {
  p.p('M-62 -11H16L38 -21V21L16 11H-62Z', p.lin(0, -21, 0, 21, [0, '#2b343a'], [0.5, '#4a555d'], [1, '#7b878f'])).e(38, 0, 6, 21, '#fff3c0');
}));
const lichtje = teken('controlelicht', (p) => p.g('translate(352 214) rotate(138)', () => p.p('M42 -20L200 -58V62L42 20Z', p.lin(42, 0, 200, 0, [0, '#fff0a0', 0.9], [1, '#ffe27a', 0]))));
/** "de tassencontrole": the guard behind the bag shines a torch in it and looks. */
export const tassencontrole = (tas: JSX.Element) => (
  <g>
    <Move kind="from" dx={8} dy={-10}>
      {lampje()}
      <Bust who="henk" x={50} y={98} scale={0.74} emotion="leest" trui={['#506170', PAL.slate]} reach={[{ side: 'r', pose: 'grip', x: 91.7, y: 60, rotate: -42, scale: 0.46, elbow: [96, 88] }]} />
    </Move>
    <g transform="translate(15 34) scale(.68)">{tas}</g>
    {lichtje()}
  </g>
);

/** The chain of office on the shoulders of the mayor (a bust at (60, 118), scale .62). */
export const ambtsketen = teken('ambtsketen', (p) => {
  const n = 17;
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * 2 - 1;
    const [x, y] = [240 + t * 58, 446 - Math.pow(Math.abs(t), 1.7) * 62];
    p.g(`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-t * 62).toFixed(0)})`, () => (i % 2 ? p.p(blok(-5.5, -4, 11, 8, 2), p.lin(0, -4, 0, 4, [0, '#ffe9a0'], [0.5, '#e0ac2c'], [1, '#8f6210'])) : p.e(0, 0, 5.4, 5.4, '#7a5410').e(0, -0.6, 4.6, 4.4, '#f3cc55').e(0, 0, 2, 2, '#8f6210')));
  }
  p.e(240, 461, 14.500, 14.500, '#7a5410').e(240, 460, 13, 13, p.rad(235, 454, 18, 18, [0, '#fff3c0'], [0.6, '#e9b93a'], [1, '#a37215']));
  p.p('M233 453H247V461C247 466 243 468 240 470C237 468 233 466 233 461Z', '#a3201a').l('M240 455V466M236 460H244', '#ffe9a0', 1.8);
});

/** "het gesprek": two colleagues at one table talk, a cup before each. */
export const gesprek = (kopjes: JSX.Element) => (
  <g>
    <Bust who="henk" x={27} y={104} scale={0.62} expr="pleased" gaze={[1, 0.2]} talk />
    <Bust who="amina" look="l" x={93} y={104} scale={0.62} expr="joy" gaze={[1, 0.2]} />
    {kopjes}
  </g>
);
