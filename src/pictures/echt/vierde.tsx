import { Reikt } from '../reikt';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { Arrow } from '../kitMeer';
import { Box, Motion, Move, PAL, r1 } from '../kit';
import { Magnifier } from '../gedeeld';
import { openHuis } from './gebouwen';
import { blauwBoek } from './boek';
import { fietsLek } from './rijwielen';
import { hefpalen } from './slotronde';
import { metselwerk } from './steen';
import { blok, teken, tint, type Teken } from './teken';
import { Film } from '../film';
import { zacht } from '../gang';

/** Out of the critical review of 26 December 2026 (group 3): what could not be so in the real world. */

/** A car from the front, up on the lift: the ground under its wheels is y 0. */
const autoVoor = (p: Teken, x: number, y: number, s: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => {
  const rood = '#b92a21';
  for (const u of [-96, 62]) p.p(blok(u, -54, 34, 58, 8), p.lin(u, 0, u + 34, 0, [0, '#39434a'], [0.5, '#14181b'], [1, '#0a0d0f'])).l(`M${u + 9} -50V0M${u + 17} -50V2M${u + 25} -50V0`, '#4a555c', 2);
  p.p('M-90 -40H90L78 -18H-78Z', '#14181b').p('M-60 -24H60V-14H-60Z', '#39434a');
  p.p('M-80 -108C-68 -150 -60 -170 -46 -174C-16 -180 16 -180 46 -174C60 -170 68 -150 80 -108Z', p.lin(0, -178, 0, -108, [0, tint(rood, 0.35)], [1, tint(rood, -0.25)]));
  p.p('M-68 -112C-60 -144 -54 -158 -44 -162C-16 -167 16 -167 44 -162C54 -158 60 -144 68 -112Z', p.lin(-60, -165, 60, -110, [0, '#cfe5ee'], [0.5, '#7ea6b8'], [1, '#2f4c5b'])).p('M-30 -165L-46 -112H-22L-6 -166Z', '#ffffff', { o: 0.25 }).l('M-52 -114L-8 -122M6 -114L50 -122', '#14181b', 2.4);
  for (const m of [-1, 1]) p.p(`M${80 * m} -122C${100 * m} -128 ${106 * m} -112 ${98 * m} -106L${80 * m} -106Z`, tint(rood, m < 0 ? 0.1 : -0.3));
  p.p('M-100 -44C-104 -80 -100 -100 -86 -112C-40 -120 40 -120 86 -112C100 -100 104 -80 100 -44C70 -34 -70 -34 -100 -44Z', p.lin(-60, -118, 60, -36, [0, tint(rood, 0.35)], [0.4, rood], [1, tint(rood, -0.35)]));
  p.l('M-46 -114C-52 -104 -56 -96 -58 -90M46 -114C52 -104 56 -96 58 -90', tint(rood, -0.45), 2).l('M-80 -106C-40 -113 40 -113 80 -106', '#ffffff', 3, { o: 0.4 });
  for (const m of [-1, 1]) p.p(`M${94 * m} -92C${78 * m} -96 ${62 * m} -92 ${54 * m} -82C${62 * m} -72 ${84 * m} -72 ${96 * m} -78Z`, '#f3f8fa', { stroke: '#4a555c', sw: 2 }).e(76 * m, -83, 6, 6, '#8fb3c4');
  p.p('M-46 -88H46L40 -72H-40Z', '#14181b').l('M-42 -83H42M-40 -77H40', '#77858f', 2).p(blok(-27, -64, 54, 13, 2), '#f6c21c', { stroke: '#22292e', sw: 1.4 }).p('M-88 -56C-60 -48 60 -48 88 -56L84 -46C60 -40 -60 -40 -84 -46Z', '#14181b', { o: 0.75 });
});
export const autoOpBrug = teken('auto-op-brug', (p) => {
  // The arms come from the posts and end under the sills
  for (const [x, m] of [[58, 1], [422, -1]]) p.p(blok(x - 24, 218, 48, 58, 3), p.lin(x - 24, 0, x + 24, 0, [0, '#8b98a1'], [1, '#39434a'])).p(`M${x} 250L${x + 118 * m} 256V270L${x} 276Z`, p.lin(0, 250, 0, 276, [0, '#aab5bc'], [0.4, '#59646c'], [1, '#20282e'])).p(blok(x + 100 * m - 14, 238, 28, 18, 3), '#12181c');
  autoVoor(p, 240, 262, 1.2);
});
export const hefbrug = () => (
  <g>
    {hefpalen()}
    <Move kind="slow" dy={34} once>{autoOpBrug()}</Move>
    <Move kind="show"><Arrow from={[60, 100]} to={[60, 74]} color={PAL.sky} width={7} head={12} /></Move>
  </g>
);

/** The torch's light on the underside of the car. */
const lichtbundel = teken('lichtbundel', (p) => p.p('M296 316L196 236H330Z', p.lin(290, 316, 262, 230, [0, '#fff3b8', 0.85], [1, '#fff3b8', 0.25])));
const zaklamp = teken('zaklamp', (p) => p.g('translate(302 344) rotate(-12)', () => p.p(blok(-10, 0, 20, 66, 5), p.lin(-10, 0, 10, 0, [0, '#59646c'], [1, '#14181b'])).p('M-10 4L-16 -22H16L10 4Z', p.lin(-16, 0, 16, 0, [0, '#ffe07a'], [1, '#b87a0c'])).e(0, -22, 16, 4, '#fffbe6')));
export const keurmeester = () => (
  <g strokeLinejoin="round">
    {hefpalen()}
    {autoOpBrug()}
    {lichtbundel()}
    <Bust who="amina" x={44} y={130} scale={0.62} expr="neutral" gaze={[0.9, -1.2]} tilt={-10} look="r" reach={[{ side: 'r', pose: 'hold', x: 77, y: 107, rotate: -8, scale: 0.5, elbow: [79, 124], hold: zaklamp() }]} />
  </g>
);

/** A line stretched along a wall that is being built: both ends are higher, the line shows where the next course goes. */
const lijnmuur = teken('lijnmuur', (p) => {
  p.grond(240, 402, 220, 14);
  const trap = 'M20 396V170H94V198H131V226H168V282H312V226H349V198H386V170H460V396Z';
  metselwerk(p, 20, 170, 440, 226, { sl: 74, sh: 28.2, kap: trap });
  // The brick that is just laid against the line, on fresh mortar
  p.p(blok(170, 276, 144, 8, 3), '#cbbfae').p(blok(172, 255, 70, 22, 2), p.lin(0, 255, 0, 277, [0, '#cf7a5c'], [1, '#8f4430']));
  p.l('M94 254H386', '#8f3f06', 7, { o: 0.5, t: 'translate(0 3)' }).l('M94 253H386', '#ff8a2a', 4.6);
  for (const x of [72, 380]) p.p(blok(x, 240, 28, 28, 3), p.lin(0, 240, 0, 268, [0, '#edc994'], [1, '#a5713e'])).l(`M${x + 9} 240V268M${x + 17} 240V268`, '#ff8a2a', 4);
});
export const metseltouw = () => lijnmuur();

/** The bunk bed, the table and the window of a shared house. */
const kamerinhoud = teken('kamerinhoud', (p) => {
  p.p(blok(252, 206, 78, 70, 2), '#ffffff').p(blok(259, 213, 64, 56), p.lin(0, 213, 0, 269, [0, '#8cc6ea'], [1, '#e4f3fa'])).l('M291 213V269M259 241H323', '#ffffff', 4).p(blok(246, 274, 90, 7, 2), '#dfe5e8');
  for (const y of [250, 342]) p.p(blok(98, y, 134, 20, 7), p.lin(0, y, 0, y + 20, [0, '#ffffff'], [1, '#c4ced4'])).p(blok(104, y - 9, 34, 15, 7), '#eef2f4').p(`M144 ${y - 3}C170 ${y - 9} 210 ${y - 8} 232 ${y - 2}V${y + 22}H144Z`, p.lin(0, y - 8, 0, y + 22, [0, '#5aa6dc'], [1, '#1f5f97'])).p(blok(92, y + 20, 146, 10, 2), p.lin(0, y + 20, 0, y + 30, [0, '#d6a463'], [1, '#8a5a30']));
  for (const x of [88, 230]) p.p(blok(x, 214, 11, 206, 2), p.lin(x, 0, x + 11, 0, [0, '#e4bd88'], [1, '#94622f']));
  p.l('M212 262V412M232 262V412M212 290H232M212 320H232M212 350H232M212 380H232', '#a5713e', 4.4);
  // A table with a chair's back, a mug and the key of the house
  p.p(blok(262, 338, 130, 11, 2), p.lin(0, 338, 0, 349, [0, '#e4bd88'], [1, '#94622f'])).p(blok(272, 349, 9, 68), '#8a5a30').p(blok(372, 349, 9, 68), '#8a5a30').p(blok(286, 318, 20, 20, 3), '#c9372c').l('M306 322C316 322 316 334 306 334', '#c9372c', 4);
  p.e(346, 331, 8, 6, 'none', { stroke: '#e0a92a', sw: 4 }).l('M354 332H376M368 332V338M375 332V338', '#e0a92a', 4);
});
export const huisvesting = () => <g><g transform="translate(0 -4)">{openHuis()}{kamerinhoud()}</g></g>;

/** Paper lies flat on the table: the form is drawn straight and laid down. */
const tafelMetFormulier = teken('tafel-met-formulier', (p) => {
  p.p('M70 170H410L470 392H10Z', p.lin(0, 170, 0, 392, [0, '#b98548'], [1, '#d9a867'])).p('M10 392H470V420H10Z', '#8a5a30');
  for (const [a, b] of [[130, 90], [240, 240], [352, 392]]) p.l(`M${a} 172L${b} 390`, '#8a5a30', 1.6, { o: 0.5 });
  p.p('M136 186H336L356 366H96Z', '#3a200c', { o: 0.25, t: 'translate(6 7)' }).p('M136 184H336L356 364H96Z', p.lin(130, 184, 340, 364, [0, '#ffffff'], [1, '#e4e9ec']));
  p.l('M152 204H242', '#1f3550', 9);
  for (let i = 0; i < 4; i++) { const [x, y, s] = [146 - i * 8, 230 + i * 34, 1 + i * 0.1]; p.p(`M${x} ${y}h${19 * s}l${-3} ${15 * s}h${-19 * s}Z`, '#ffffff', { stroke: '#2a8fd6', sw: 4 }).l(`M${x + 34} ${y + 9}H${[298, 270, 204, 296][i]}`, '#8b98a1', 5); if (i < 2) p.l(`M${x + 2} ${y + 6}l6 7l14 -18`, '#1c8a4d', 5); }
});
export const formulierTafel = () => tafelMetFormulier();

/** Capitals on a form, next to the small letters: A, B, C. */
const letters = teken('hoofdletters', (p) => {
  p.p(blok(46, 56, 388, 360, 8), '#3a4a55', { o: 0.25, t: 'translate(7 8)' }).p(blok(46, 56, 388, 360, 8), p.lin(46, 56, 434, 416, [0, '#ffffff'], [1, '#e4e9ec']));
  p.l('M78 92H214', '#1f3550', 12).p(blok(70, 128, 340, 134, 8), '#ffe38a');
  for (const [i, c] of ['A', 'B', 'C'].entries()) {
    const x = 82 + i * 108;
    p.p(blok(x, 138, 100, 114, 4), '#ffffff', { stroke: '#2a8fd6', sw: 5 }).text(x + 50, 232, 104, c, '#1f3550');
    p.p(blok(x + 16, 300, 68, 78, 4), '#ffffff', { stroke: '#aab5bc', sw: 3 }).text(x + 50, 358, 62, c.toLowerCase(), '#8b98a1');
  }
});
export const hoofdletters = () => letters();

const telefoon = (p: Teken, x: number, y: number, b: number, h: number, k = '#eef6fb') => p.p(blok(x + 7, y + 8, b, h, 22), '#0a0d0f', { o: 0.35 }).p(blok(x, y, b, h, 22), p.lin(x, y, x + b, y + h, [0, '#59646c'], [0.5, '#1f262b'], [1, '#0a0d0f'])).p(blok(x + 9, y + 10, b - 18, h - 20, 15), k).p(blok(x + b / 2 - 22, y + 17, 44, 9, 4), '#14181b');
/** The code comes in on the phone; the same six digits go in the log-in window. */
const code = teken('inlogcode', (p) => {
  p.p(blok(16, 84, 300, 312, 10), '#3a4a55', { o: 0.25, t: 'translate(6 8)' }).p(blok(16, 84, 300, 312, 10), '#ffffff').p('M16 94Q16 84 26 84H306Q316 84 316 94V122H16Z', '#2a8fd6').e(36, 103, 5, 5, '#ffffff').e(54, 103, 5, 5, '#ffffff', { o: 0.7 });
  // A padlock over the boxes
  p.l('M146 186V168C146 144 186 144 186 168V186', '#77858f', 11).p(blok(130, 184, 72, 54, 7), p.lin(130, 184, 202, 238, [0, '#ffd45e'], [1, '#c98a10'])).e(166, 206, 7, 7, '#5a3c08').l('M166 208V222', '#5a3c08', 6);
  for (const [i, c] of [...'482913'].entries()) p.p(blok(30 + i * 46, 264, 40, 56, 5), '#eef6fb', { stroke: '#2a8fd6', sw: 3.4 }).text(50 + i * 46, 306, 38, c, '#1f3550');
  p.p(blok(94, 344, 144, 32, 7), '#1c8a4d').l('M152 360L162 369L182 351', '#ffffff', 6);
  telefoon(p, 318, 40, 150, 290);
  p.p('M334 106H452V170H362L346 188V170H334Z', '#1c8a4d').text(393, 150, 30, '482913', '#ffffff', {}, 'middle', 100).l('M344 212H440M344 232H410', '#aab5bc', 6);
});
export const inlogcode = () => code();
/** A phone with a telephone number on its screen and the keys to dial it. */
const toestel = teken('telefoonnummer', (p) => {
  p.grond(248, 436, 110, 12); telefoon(p, 130, 24, 220, 410);
  p.text(240, 104, 30, '06 1234 5678', '#1f3550', {}, 'middle', 176).l('M156 122H324', '#2a8fd6', 4);
  for (let i = 0; i < 12; i++) { const [x, y] = [180 + (i % 3) * 60, 166 + Math.floor(i / 3) * 54]; p.e(x, y, 23, 23, p.lin(x - 20, y - 20, x + 20, y + 20, [0, '#ffffff'], [1, '#cfd9df'])).text(x, y + 11, 30, '123456789*0#'[i], '#1f3550'); }
  p.e(240, 386, 25, 25, '#1c8a4d').p('M228 378C225 390 238 402 250 398L252 391L245 387L241 390C237 388 235 385 235 382L239 379L235 372Z', '#ffffff');
});
export const nummer = () => toestel();

export const lezen = () => <g><Bust who="jada" x={60} y={118} scale={0.8} emotion="leest" tilt={6} reach={[{ side: 'r', pose: 'vel', x: 100.6, y: 124.9, rotate: -34, scale: 0.5, elbow: [96, 128], samen: true }, { side: 'l', pose: 'vel', x: 19.4, y: 124.9, rotate: 34, scale: 0.5, elbow: [24, 128], mirror: true, samen: true, keep: true, hold: blauwBoek() }]} />
  {/* A page goes over, from the right to the left */}
  <Film ms={3000} draw={(t) => {
    const a = Math.PI * zacht(t, 0.3, 0.82);
    if (a <= 0 || a >= Math.PI) return <g />;
    const [c, op] = [Math.cos(a), Math.sin(a)];
    const x = (d: number) => r1(60 + d * c);
    const y = (v: number, d: number) => r1(v - d * op);
    const rij = [84, 89, 94, 99].map((v) => `M${x(12)} ${y(v, 5)}Q${x(22)} ${y(v - 3, 11)} ${x(34)} ${y(v - 3, 15)}`).join('');
    return (
      <g>
        <path d={`M60 81C${x(10)} ${y(76, 6)} ${x(28)} ${y(74, 16)} ${x(39)} ${y(75, 17)}V${y(105, 17)}C${x(28)} ${y(103, 16)} ${x(12)} ${y(104, 6)} 60 109Z`} fill={c > 0 ? '#fffdf4' : '#efe8d6'} stroke="#c9bfa6" strokeWidth=".7" />
        <path d={rij} fill="none" stroke="#6b6558" strokeWidth="1" />
      </g>
    );
  }} />
</g>;
export const kiespijn = (wang: JSX.Element) => <Bust who="henk" look="l" x={52} y={132} scale={0.9} emotion="pain" tilt={10} bold reach={[{ side: 'r', pose: 'side', x: 74, y: 107, rotate: -24, scale: 0.72, elbow: [96, 130], hold: wang }]} />;
export const lekkeband = () => (
  <g>
    {fietsLek()}
    <Motion x={104} y={96} dir={-20} spread={70} n={3} len={6} gap={4} color={PAL.sky} width={3} />
  </g>
);
export const nakijken = () => (
  <g>
    <Box x={6} y={62} w={46} h={44} depth={12} label />
    <Reikt ms={3600} momenten={[[0, { x: 60, y: 97, elbow: [75, 116] }], [0.16, { x: 60, y: 97, elbow: [75, 116] }], [0.4, { x: 50, y: 99, elbow: [72, 117] }], [0.52, { x: 50, y: 99, elbow: [72, 117] }]]} who="henk" x={90} y={130} scale={0.66} bold expr="neutral" gaze={[1.6, 1.8]} tilt={-6} flip reach={[{ side: 'l', mirror: true, pose: 'hold', x: 65, y: 112, rotate: -46, scale: 0.46, elbow: [76, 124], hold: <Magnifier cx={42} cy={90} r={14} /> }]} />
  </g>
);
