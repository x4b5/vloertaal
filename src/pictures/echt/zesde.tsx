import { pakt } from '../mens/meet';
import { Plaats, Rusthand, Schrijfarm, Tafelarm } from './tafelmens';
import { tafelvlak } from './aantafel';
import type { JSX } from 'react';
import { Bust, Figure } from '../bust';
import { Hand, limb, Motion, Move, PAL, r1, SKIN } from '../kit';
import { Bubble, CalPage, Clock, Tick } from '../kitMeer';
import { ladderLos, laddermuur } from './gereedschap';
import { blok, teken } from './teken';
import { werkschoen } from './werkschoen';
import { Film } from '../film';
import { pose, zacht } from '../gang';

/** Out of the critical review of 26 December 2026 (group 5): what could not be so in the real world. */

/** Air: broad arrows that come out of the grille towards us. */
const luchtpijlen = teken('luchtpijlen', (p) => {
  for (const [x, y, a, s] of [[196, 236, 40, 1], [250, 160, 8, 0.86], [120, 300, 74, 0.86]]) {
    const d = 'M0 -9C44 -14 84 -8 116 6L124 -16L176 40L104 62L108 38C76 22 40 14 0 9Z';
    p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => p.p(d, '#ffffff', { stroke: '#ffffff', sw: 10, o: 0.9 }).p(d, p.lin(0, 0, 176, 20, [0, '#a9dcf5'], [0.4, '#4aa8e8'], [1, '#1c6aa8'])));
  }
});
export const ventilatie = (kast: JSX.Element) => <g><g transform="translate(-6 -6) scale(.96)">{kast}</g><Move kind="pulse" dx={-14} dy={-9}><g transform="translate(16 12)">{luchtpijlen()}</g></Move></g>;

/** The ladder of "de ladder" stands well: a colleague holds it at the foot. */
export const veilig = () => (
  <g>
    <Film ms={3400} draw={(t) => {
      // The foot stays; he lets the top come against the wall. Only then it stands right: about 75 degrees
      const h = 9 * (1 - zacht(t, 0.14, 0.72));
      const mee = (x: number, y: number): [number, number] => [r1(x - (h * Math.PI / 180) * -y * 1.050), y];
      const elleboog = (x: number, y: number): [number, number] => [r1(x - h * 0.42), r1(y + h * 0.2)];
      // His near hand round the rail: we see its back
      const g = pakt('henk', 'rug', mee(28.5, -60), 105 - h, false, 1.2);
      return (
        <>
          <g transform="translate(6 0)">{laddermuur()}<g transform={`rotate(${r1(-h)} 47 109)`}>{ladderLos()}</g></g>
          <Figure who="henk" x={33} y={110} s={0.8} step={0.35} expr="pleased" hand={false} near={[elleboog(13, -53), g.pols]} far={[elleboog(15, -62), mee(29, -72)]}>{g.hand}</Figure>
          {t > 0.76 && <Tick x={22} y={18} r={13} color={PAL.ok} shade={PAL.okShade} />}
        </>
      );
    }} />
  </g>
);

export const verklaring = (doos: JSX.Element) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <Plaats who="jada" x={76} y={82} k={0.62}>
      <Bust who="jada" x={76} y={82} scale={0.62} emotion="leest" bold flip look="l" />
    </Plaats>
    <Bubble x={3} y={4} w={46} h={33} naar={[57, 45, 42]}><g transform="translate(-2 -.500)">{doos}</g></Bubble>
    {tafelvlak()}
    <path d="M70 94H102L108 113H65Z" fill={PAL.brown} opacity=".3" transform="translate(1 1.200)" />
    <path d="M70 94H102L108 113H65Z" fill={PAL.white} />
    <path d="M73.500 97.500H92M72.800 101H97M71.800 104.800H94M71 108.800H83" stroke={PAL.navy} strokeWidth="1.100" />
    <Rusthand x={56} y={100} s={0.36} rotate={26} skin={SKIN.jada} />
    <Tafelarm who="jada" x={76} y={82} scale={0.62} side="l" elbow={[54, 91]} to={[56.500, 99.500]} />
    <Schrijfarm who="jada" x={76} y={82} scale={0.62} elbow={[104, 90]} pen={[83, 109]} s={0.36} />
  </g>
);

/** The nurse: a tunic with a V-neck, the stethoscope round her neck, a watch on the chest. */
const zorgdingen = teken('zorgdingen', (p) => {
  p.l('M190 322C186 384 206 416 232 424C262 416 286 384 280 322', '#22292e', 13).l('M190 322C186 384 206 416 232 424C262 416 286 384 280 322', '#77858f', 3).l('M232 424V446', '#22292e', 11).e(232, 456, 18, 17, '#4a555c').e(231, 455, 12, 11, p.rad(228, 451, 13, 13, [0, '#ffffff'], [1, '#aab5bc']));
  p.l('M318 390V410', '#2a78b4', 6).e(318, 424, 17, 17, '#59646c').e(318, 424, 13, 13, '#ffffff').l('M318 424V415M318 424L325 428', '#22292e', 2.6);
});
export const verpleegkundige = () => <g><Bust who="jada" x={60} y={124} scale={0.88} expr="pleased" trui={['#eef4f7', '#b4c6d0']} />{zorgdingen()}</g>;

/** The carer behind the changing table: both arms from the shoulders, one hand holds the feet, the other closes the tape. */
export const verschonen = (kind: JSX.Element, plakker: JSX.Element) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <Bust who="henk" x={72} y={82} scale={0.62} trui={[PAL.purple, PAL.purpleShade]} expr="pleased" gaze={[0.2, 1.4]} look="l" reach={[{ side: 'r', x: 97.5, y: 54, elbow: [108, 69], ownHand: <g /> }]} />
    {kind}
    <Hand pose="grip" x={97.5} y={54} rotate={-48} scale={0.56} skin={SKIN.henk} sleeve={[PAL.purple, PAL.purpleShade]} arm={8} />
    <Move kind="from" dy={-14} once>
      {plakker}
      <path d={limb([55.5, 62], [63, 62], 12, 10)} fill={PAL.purpleShade} />
      <Hand pose="pinch" x={63} y={61} rotate={116} scale={0.44} skin={SKIN.henk} sleeve={[PAL.purple, PAL.purpleShade]} arm={3} />
    </Move>
  </g>
);

/** A flannel mitt of terry cloth on a hand, wet, with foam. */
const wasbak = teken('washandje', (p) => {
  p.grond(330, 430, 130, 14).p('M226 312H474C470 392 432 424 350 424S230 392 226 312Z', p.lin(226, 312, 474, 424, [0, '#ffffff'], [0.5, '#e4eaed'], [1, '#9dadb6'])).e(350, 312, 124, 20, '#f4f7f8').e(350, 315, 112, 15, p.lin(240, 300, 460, 330, [0, '#a9dcf5'], [1, '#4aa8e8'])).e(320, 312, 40, 5, '#ffffff', { o: 0.6 });
});
const wasschuim = teken('wasschuim', (p) => {
  for (const [x, y, r] of [[300, 300, 17], [330, 292, 22], [364, 300, 15]]) p.e(x, y, r, r, p.rad(x - r / 3, y - r / 3, r * 1.2, r * 1.2, [0, '#ffffff'], [0.7, '#e3f2fa'], [1, '#a9cfe2']));
});
const washand = teken('washand', (p) => {
  p.p('M116 332L212 340L190 520H80Z', p.lin(100, 0, 212, 0, [0, '#c98f68'], [0.4, '#f0c39c'], [1, '#b87a52']));
  const h = 'M92 70C120 52 214 56 240 78C252 90 250 118 247 150L226 356C224 368 214 370 204 369L102 361C92 360 86 354 86 342L76 96C76 84 82 76 92 70Z';
  p.p(h, '#1c4f78', { t: 'translate(5 7)' });
  p.v(h, p.lin(76, 60, 250, 360, [0, '#8cc6ea'], [0.45, '#3f8fc6'], [1, '#1f5f92']), () => {
    let z = 7; const w = () => (z = (z * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 260; i++) { const [x, y] = [74 + w() * 180, 58 + w() * 300]; p.l(`M${x} ${y}q3 -4 6 0`, i % 3 ? '#d6ecf8' : '#17486e', 1.8, { o: 0.5 }); }
    // The knuckles and fingers press through the cloth
    p.l('M122 86C126 130 128 170 126 214M162 78C166 130 166 170 162 216M202 84C204 130 202 170 196 214', '#17486e', 7, { o: 0.28 }).p('M80 318L232 330L230 350L82 338Z', '#ffffff', { o: 0.85 });
  });
  p.l('M218 364C246 380 262 366 246 350', '#d6ecf8', 6);
  for (const [x, y, r] of [[66, 96, 21], [92, 66, 25], [128, 50, 18], [54, 132, 14], [250, 104, 16], [266, 134, 10]]) p.e(x, y, r, r, p.rad(x - r / 3, y - r / 3, r * 1.2, r * 1.2, [0, '#ffffff'], [0.7, '#e3f2fa'], [1, '#a9cfe2']));
});
/** The hand in the mitt goes to and fro. */
export const washandje = () => <>{wasbak()}{wasschuim()}<Film ms={3400} draw={(t) => <g transform={`rotate(${r1(7 * Math.sin(t * Math.PI * 6))} 34 122)`}>{washand()}</g>} /></>;

/** A lorry with all its wheels on the plate; the post shows what it weighs. */
const weegplaat = teken('weegplaat', (p) => {
  p.p('M4 396H476V436H4Z', p.lin(0, 396, 0, 436, [0, '#b7bfc2'], [1, '#8b9499'])).p('M20 392H376L398 414H-2Z', p.lin(0, 392, 0, 414, [0, '#8b98a1'], [1, '#59646c'])).p('M-2 414H398V424H-2Z', '#2b343a');
  for (const x of [98, 196, 294]) p.l(`M${x + 6} 393L${x - 2} 414`, '#39434a', 3);
  p.p('M20 392H376L398 414', 'none', { stroke: '#f6c21c', sw: 4 });
});
const weegpaal = teken('weegpaal', (p) => {
  p.p(blok(420, 168, 14, 240, 2), p.lin(420, 0, 434, 0, [0, '#8b98a1'], [1, '#39434a'])).p(blok(408, 402, 38, 10, 2), '#39434a').p(blok(344, 84, 132, 88, 7), '#0a0d0f').p(blok(344, 80, 132, 88, 7), p.lin(344, 80, 476, 168, [0, '#59646c'], [1, '#22292e'])).p(blok(354, 92, 112, 44, 3), '#0f1a12').text(410, 126, 32, '18.420', '#ff5a3c', {}, 'middle', 100).text(410, 160, 20, 'kg', '#ffffff');
});
export const weegbrug = (wagen: JSX.Element) => <g>{weegplaat()}{weegpaal()}<Move kind="from" dx={-30} once>{wagen}</Move></g>;

/** A pie wedge on the clock face, from minute m0 on: how long it still takes. */
const taart = (cx: number, cy: number, r: number, m0: number, m1: number) => {
  const q = (m: number) => `${(cx + Math.sin(m * 0.10472) * r).toFixed(1)} ${(cy - Math.cos(m * 0.10472) * r).toFixed(1)}`;
  return <path d={`M${cx} ${cy}L${q(m0)}A${r} ${r} 0 ${m1 - m0 > 30 ? 1 : 0} 1 ${q(m1)}Z`} fill={PAL.orangeLight} opacity=".75" />;
};
/** "Even wachten": five minutes from now, coloured on the clock; one finger up. */
export const zometeen = () => (
  <g>
    <Clock cx={88} cy={30} r={25} hour={10} minute={10} face={taart(88, 30, 21.6, 10, 16)} />
    <Bust who="amina" x={42} y={122} scale={0.76} expr="pleased" talk reach={[{ side: 'r', pose: 'point', x: 91, y: 98, rotate: -4, scale: 0.6, elbow: [92, 122] }]} />
  </g>
);

/** Today on the calendar, and the clock near the end of the day. */
export const vandaagnog = () => (
  <g>
    <CalPage x={8} y={14} w={82} h={80} cell={(i, x, y) => (i === 5 ? <g><circle cx={x} cy={y} r="8.4" fill={PAL.orange} /><path d={`M${x - 4} ${y}L${x - 1} ${y + 3.4}L${x + 4.4} ${y - 3.4}`} fill="none" stroke={PAL.white} strokeWidth="2.6" /></g> : null)} />
    <Clock cx={86} cy={80} r={27} hour={4} minute={0} face={taart(86, 80, 23.4, 20, 60)} />
  </g>
);

/** The contract of a permanent worker: signed, and without an end (the sign for endless). */
const contract = teken('vast-contract', (p) => {
  p.p(blok(166, 22, 148, 178, 4), '#3a4a55', { o: 0.25, t: 'translate(5 6)' }).p(blok(166, 22, 148, 178, 4), p.lin(166, 22, 314, 200, [0, '#ffffff'], [1, '#e4e9ec'])).l('M184 44H262', '#1f3550', 9).l('M184 66H296M184 82H284', '#aab5bc', 5);
  p.l('M240 122C224 98 192 98 192 122S224 146 240 122S288 98 288 122S256 146 240 122Z', '#1c6aa8', 11);
  p.l('M184 180C194 156 200 160 198 178C204 162 212 162 212 178C220 170 226 172 232 176M184 188H246', '#1f3d7a', 3).e(282, 178, 12, 12, '#c9372c');
});
export const vastekracht = (handen: JSX.Element) => <g><g transform="translate(0 -3)">{contract()}</g>{handen}</g>;

export const veiligheidsschoenen = () => (
  <g>
    <Schaduw />
    <g transform="translate(24 -8) scale(.86)">{werkschoen(true)}</g>
    <g transform="translate(-9 6)">{werkschoen(false)}</g>
  </g>
);
const schaduwen = teken('schoenschaduw', (p) => p.grond(232, 420, 210, 15));
const Schaduw = () => schaduwen();

/** The dog gets its jab in the loose skin of the neck: a hand on the syringe. */
export const vaccinatie = (hond: JSX.Element, spuit: JSX.Element) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    {hond}
    <g transform="translate(68 57) rotate(-122) scale(.9)">{spuit}<Hand pose="hold" x={48} y={2} rotate={-90} scale={0.6} skin={SKIN.amina} sleeve={['#eef4f7', '#b4c6d0']} arm={60} /></g>
    <Motion x={62} y={60} dir={200} spread={50} n={2} len={5} gap={5} color={PAL.line} width={2.4} />
  </g>
);

/** The road goes away from us; the bars of the crossing lie along it, side by side: he walks across them. */
export const oversteek = teken('oversteek', (p) => {
  p.p(blok(16, 150, 448, 82), p.lin(0, 150, 0, 232, [0, '#eef2f4'], [1, '#d3dce0'])).p(blok(16, 224, 448, 10), p.lin(0, 224, 0, 234, [0, '#8d9ba3'], [1, '#5f6d76']));
  p.v('M16 232H464V432H16Z', p.lin(0, 232, 0, 432, [0, '#a9b3b8'], [1, '#c4ccd0']), () => {
    // The lane between its yellow lines
    p.p('M176 232H304L448 432H32Z', p.lin(0, 232, 0, 432, [0, '#77858f'], [1, '#8b98a1'])); for (const m of [-1, 1]) p.p(`M${240 + 64 * m} 232h${5 * m}L${240 + 224 * m} 432h${-16 * m}Z`, '#f6c21c');
    const x = (u: number, y: number) => 240 + u * (64 + (y - 232) * 0.72);
    for (let i = 0; i < 6; i++) { const [a, b] = [-0.86 + i * 0.31, -0.69 + i * 0.31]; p.p(`M${x(a, 336)} 336H${x(b, 336)}L${x(b, 418)} 418H${x(a, 418)}Z`, p.lin(0, 336, 0, 418, [0, '#eef2f4'], [1, '#ffffff'])); }
  });
});

/** The district nurse at the front door, her bag in her hand. */
const deurpui = teken('deurpui', (p) => {
  p.v(blok(196, 40, 268, 380), p.lin(196, 40, 464, 420, [0, '#d98a68'], [1, '#a4533a']), () => { for (let r = 0; r < 24; r++) { p.l(`M196 ${40 + r * 16}H464`, '#e9d6c4', 1.8, { o: 0.7 }); for (let x = 196 + (r % 2) * 17; x < 464; x += 34) p.l(`M${x} ${40 + r * 16}v16`, '#e9d6c4', 1.8, { o: 0.7 }); } });
  p.p(blok(262, 96, 146, 312, 2), '#ffffff', { stroke: '#b7c4cb', sw: 2 }).p(blok(274, 108, 122, 300, 2), p.lin(274, 0, 396, 0, [0, '#2f8a55'], [1, '#17593a'])).p(blok(292, 126, 86, 96, 3), p.lin(292, 126, 378, 222, [0, '#d6ecf5'], [1, '#7ea6b8']), { stroke: '#0f4229', sw: 4 }).l('M335 126V222M292 174H378', '#0f4229', 4).p(blok(292, 246, 86, 138, 3), 'none', { stroke: '#0f4229', sw: 3 });
  p.p(blok(312, 262, 46, 10, 3), '#dfe6e9').e(284, 256, 6, 6, '#f0c94a').p(blok(420, 214, 16, 24, 3), '#dfe6e9').e(428, 226, 4, 4, '#39434a').p(blok(420, 160, 22, 28, 2), '#1f3550').text(431, 182, 22, '7', '#ffffff');
  p.p('M246 408H424L440 424H230Z', '#b7bfc2').p(blok(230, 424, 210, 12), '#8b9499');
});
export const wijkverpleegkundige = () => (
  <g>
    {deurpui()}
    <Figure who="amina" x={34} y={111} s={0.98} step={0.35} expr="pleased" clothes={[PAL.sky, PAL.skyShade, PAL.sky, PAL.skyShade, PAL.navyLight, PAL.navy]} near={[[14.4, -60], [17, -47]]}
      wear={<path d="M-4.6 -77.4L0 -69L4.6 -77.4" fill="none" stroke={PAL.white} strokeWidth="2.2" />}>
      <path d="M11 -36Q17 -49 23 -36" fill="none" stroke={PAL.navyShade} strokeWidth="2.6" />
      <rect x="6" y="-37" width="22" height="17" rx="3" fill={PAL.navy} />
      <path d="M17 -34V-23M11.5 -28.5H22.5" stroke={PAL.white} strokeWidth="3.2" />
    </Figure>
  </g>
);

/** The self-checkout: a screen on its post, the glass with the red light, a basket on the shelf. */
const zelfscan = teken('zelfscan', (p) => {
  p.grond(300, 428, 160, 12).p(blok(352, 116, 18, 130), p.lin(352, 0, 370, 0, [0, '#8b98a1'], [1, '#39434a']));
  p.p(blok(286, 28, 152, 108, 8), p.lin(286, 28, 438, 136, [0, '#59646c'], [1, '#14181b'])).p(blok(295, 37, 134, 90, 3), '#f4f9fc').p(blok(295, 37, 134, 20), '#2a8fd6').l('M304 47H360', '#ffffff', 5);
  for (const [i, k] of ['#c9372c', '#f0b429', '#2a8fd6'].entries()) p.p(blok(304, 64 + i * 14, 10, 10, 2), k).l(`M322 ${69 + i * 14}H372M396 ${69 + i * 14}H418`, '#aab5bc', 4); p.p(blok(364, 104, 58, 17, 4), '#1c8a4d').l('M376 112L384 118L398 107', '#ffffff', 3.4);
  // The cabinet with its top, the scanner glass and its light
  p.p('M174 246H440L460 268H156Z', p.lin(0, 246, 0, 268, [0, '#ffffff'], [1, '#c4d0d6'])).p(blok(156, 268, 304, 156, 4), p.lin(156, 0, 460, 0, [0, '#aab5bc'], [0.4, '#eef2f4'], [1, '#77858f'])).p(blok(180, 296, 130, 112, 3), '#ffffff', { o: 0.4 });
  p.p('M194 249H264L258 265H182Z', '#14181b').l('M196 257H256', '#ff4433', 3.6).p('M196 256H256L272 176H180Z', '#ff6a55', { o: 0.22 });
  p.p(blok(414, 196, 40, 58, 5), p.lin(414, 196, 454, 254, [0, '#4a555c'], [1, '#14181b'])).p(blok(420, 203, 28, 16, 2), '#a9dcf5'); for (let i = 0; i < 9; i++) p.p(blok(421 + (i % 3) * 9.4, 225 + Math.floor(i / 3) * 8, 7, 5, 1), '#dfe6e9');
});
const pakmelk = teken('pakmelk', (p) => {
  p.p('M206 150L214 134H246L254 150V222H206Z', p.lin(206, 0, 254, 0, [0, '#ffffff'], [1, '#c4d0d6'])).p(blok(206, 164, 48, 30), '#2a8fd6').p(blok(213, 126, 34, 9, 1), '#e4eaed');
  p.p(blok(212, 199, 36, 20, 1), '#ffffff').l('M216 202V216M220 202V216M226 202V216M229 202V216M234 202V216M240 202V216M244 202V216', '#14181b', 2);
});
export const zelfscankassa = (mand: JSX.Element) => (
  <g>
    {zelfscan()}
    <g transform="translate(74 38) scale(.24)">{mand}</g>
    <Film ms={3200} draw={(t) => {
      // The barcode goes over the glass of the scanner, from the basket side
      const { p: [x, y] } = pose(t, [0, { p: [13, -5] }], [0.14, { p: [13, -5] }], [0.5, { p: [2, 1] }], [0.7, { p: [-4, 0] }], [1, { p: [0, 0] }]);
      return (
        <Figure who="jada" x={26} y={109} s={0.98} step={0.15} expr="pleased" gaze={[1, 0.6]} near={[[r1(15 + x * 0.35), r1(-58 + y * 0.6)], [r1(27.4 + x), r1(-63 + y)]]}>
          <g transform={`translate(${r1(-26.5 + x)} ${r1(-111.2 + y)}) scale(1.02)`}>{pakmelk()}</g>
        </Figure>
      );
    }} />
  </g>
);

/** On her own: she looks at the panel and presses the green button; nobody beside her. */
const paneelkast = teken('paneelkast', (p) => {
  p.grond(340, 420, 130, 14).p('M250 92L274 74H434L414 92Z', '#eef2f4').p('M414 92L434 74V396L414 414Z', '#59646c').p(blok(250, 92, 164, 322, 3), p.lin(250, 92, 414, 414, [0, '#f4f7f8'], [0.5, '#c4ced4'], [1, '#8b98a1']));
  p.p(blok(262, 122, 140, 116, 6), p.lin(262, 122, 402, 238, [0, '#59646c'], [1, '#22292e'])).p(blok(300, 134, 90, 40, 3), p.lin(300, 134, 390, 174, [0, '#d6f0fb'], [1, '#6fb6d8'])).l('M308 146H362M308 158H344', '#1c5a80', 4);
  for (const [x, k] of [[286, '#1c9a55'], [334, '#c9372c'], [378, '#f0b429']] as const) p.e(x, 206, 16, 16, '#0a0d0f').e(x, 205, 12, 12, p.rad(x - 4, 200, 15, 15, [0, '#ffffff', 0.9], [0.3, k], [1, k]));
  p.l('M270 270H394M270 284H394M270 298H394', '#77858f', 5).p(blok(262, 330, 140, 66, 3), 'none', { stroke: '#77858f', sw: 3 });
});
export const zelfstandig = (leeg: JSX.Element) => (
  <g>
    {paneelkast()}
    {leeg}
    <Figure who="jada" x={49} y={110} s={1} step={0.12} expr="pleased" gaze={[1, 0.5]} near={[[13, -60], [21.4, -59]]} />
  </g>
);

/** She does up the buttons of his cardigan. */
const vestknopen = teken('vestknopen', (p) => {
  p.l('M331 372C334 404 336 440 336 480', '#8f4226', 3).l('M345 372C348 404 350 440 350 480', '#8f4226', 2, { o: 0.6 });
  for (const y of [388, 446]) p.e(340, y, 7, 7, '#5c2a16').e(339, y - 1, 6, 6, '#f2e6d2').e(337, y - 1, 1.2, 1.2, '#5c2a16').e(341, y - 1, 1.2, 1.2, '#5c2a16');
});
export const aankleden = () => (
  <g>
    <Bust who="henk" x={84} y={122} scale={0.74} expr="pleased" trui={[PAL.clay, PAL.clayShade]} gaze={[1, 1]} />
    {vestknopen()}
    <Bust who="amina" x={26} y={122} scale={0.68} expr="pleased" gaze={[1, 0.8]} reach={[
      { side: 'r', pose: 'pinch', x: 72, y: 106, rotate: 62, scale: 0.46, elbow: [56, 119], move: { kind: 'from', dx: -8, once: true } },
    ]} />
  </g>
);

/** The mat lies flat in the footwell, before the seat, the pedals free above it. */
export const mat = teken('vloermat', (p) => {
  const d = 'M150 286C146 274 152 266 164 266H316C328 266 334 274 336 284L366 372C370 386 362 394 350 394H130C118 394 110 386 114 372Z';
  p.p(d, '#000000', { o: 0.5, t: 'translate(3 9)' }).p(d, '#8b98a1').p('M160 284C158 278 162 274 168 274H312C320 274 324 278 326 286L354 370C356 380 350 384 344 384H136C130 384 124 380 126 370Z', p.lin(0, 274, 0, 384, [0, '#2b343a'], [1, '#4a555c']));
  for (let i = 0; i < 6; i++) { const y = 292 + i * 15; p.l(`M${164 - i * 5} ${y}H${316 + i * 5}`, '#8b98a1', 5).l(`M${164 - i * 5} ${y + 3}H${316 + i * 5}`, '#14181b', 2); }
  for (const x of [176, 304]) p.e(x, 280, 6, 3.6, '#14181b');
});
