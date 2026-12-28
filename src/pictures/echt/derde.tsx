import { CurveArrow, Tick } from '../kitMeer';
import { Hand, Motion, Move, PAL, r1, SKIN } from '../kit';
import { Bust } from '../bust';
import { Film } from '../film';
import { Auto } from './voertuigen';
import { metselwerk } from './steen';
import { blok, teken, type Teken } from './teken';
import { zacht } from '../gang';

/** Out of the owner's list of 26 December 2026: things seen from the side, so the arm comes in from where the person stands. */

type Vlak = (u: number, v: number) => [number, number];
/** A wall that runs away from us: across from x0 to x1, its top and bottom edge at each end; u 0-200, v 0-400. */
const wand = (x0: number, x1: number, [b0, o0]: [number, number], [b1, o1]: [number, number]): Vlak => (u, v) => {
  const t = u / 200;
  const [b, o] = [b0 + (b1 - b0) * t, o0 + (o1 - o0) * t];
  return [x0 + (x1 - x0) * t, b + ((o - b) * v) / 400];
};
const kruk = (p: Teken, x: number, y: number, links: number) =>
  p.e(x, y, 9, 13, '#59656d').l(`M${x} ${y}L${x + 22 * links} ${y + 2}`, '#8b98a1', 13).p(blok(links > 0 ? x + 12 : x - 26, y - 8, 14, 62, 7), p.lin(0, y - 8, 0, y + 54, [0, '#f4f7f8'], [0.5, '#a9b5bc'], [1, '#59656d']));

/** The front door on our left, the lock on its far side: the key goes in from the right. */
const slotdeur = teken('slotdeur', (p) => {
  p.op(wand(10, 232, [8, 474], [48, 438]), () => {
    p.p('M0 0H200V400H0Z', p.lin(0, 0, 200, 400, [0, '#3f936b'], [1, '#1f5c40']));
    for (const [y, h] of [[34, 138], [214, 150]]) p.p(blok(26, y, 92, h, 2), '#174631').p(blok(31, y + 7, 87, h - 7, 2), p.lin(31, y, 118, y + h, [0, '#2c7a56'], [1, '#358a62']));
    p.p(blok(142, 118, 40, 168, 6), '#143526', { o: 0.5, t: 'translate(5 5)' }).p(blok(142, 118, 40, 168, 6), p.lin(142, 0, 182, 0, [0, '#ffffff'], [0.4, '#b9c4ca'], [1, '#77858f']));
    p.e(162, 236, 13, 17, p.lin(150, 220, 176, 252, [0, '#f7dc8c'], [1, '#a8781c'])).p(blok(158, 226, 9, 20, 3), '#2a1f08');
  });
  p.p('M232 48L262 42V444L232 438Z', p.lin(232, 0, 262, 0, [0, '#eef2f4'], [1, '#a9b5bc'])).p('M262 42L292 36V450L262 444Z', '#dfe5e8').l('M232 48V438', '#10291d', 4);
  kruk(p, 190, 180, 1);
});
const sleutelOpzij = teken('sleutel-opzij', (p) => p.g('translate(-48 0)', () => {
  p.p('M238 276L300 282V294L238 289Z', p.lin(0, 276, 0, 294, [0, '#ffffff'], [0.5, '#a9b5bc'], [1, '#59656d']));
  p.p('M296 274H308V302H296Z', '#8b98a1').p('M306 280C312 254 352 252 362 274C370 296 352 322 330 320C314 318 306 304 306 296Z', p.lin(306, 256, 356, 320, [0, '#ffffff'], [0.5, '#b9c4ca'], [1, '#6b777f']));
}));
export const afsluiten = () => (
  <g strokeLinejoin="round">
    {slotdeur()}
    <Film ms={3600} draw={(t) => {
      // The key goes into the cylinder, then the hand turns it: the flat bow turns its edge towards us and lies flat again
      const uit = 1 - zacht(t, 0.05, 0.34);
      const draai = zacht(t, 0.44, 0.82);
      const plat = Math.cos(draai * Math.PI);
      const rol = Math.sin(draai * Math.PI);
      return (
        <>
          <g transform={`translate(${r1(15 * uit)} ${r1(73 * (1 - Math.max(0.22, Math.abs(plat))))}) scale(1 ${r1(Math.max(0.22, Math.abs(plat)) * 100) / 100})`}>{sleutelOpzij()}</g>
          <Hand pose="pinch" x={r1(106 + 15 * uit)} y={r1(76 + 1.500 * rol)} rotate={r1(-84 - 9 * rol)} scale={0.8} skin={SKIN.henk} sleeve={['#3d5a80', PAL.navyShade]} arm={60} />
          {t > 0.44 && <g opacity={r1(zacht(t, 0.44, 0.6) * 10) / 10}><CurveArrow from={[98, 50]} to={[68, 50]} bend={-12} color={PAL.sky} width={6} head={11} /></g>}
        </>
      );
    }} />
  </g>
);

/** A room door on our right, seen from the corridor: peephole, card lock, handle. */
const gangdeur = teken('gangdeur', (p) => {
  p.p('M248 60L276 54V430L248 424Z', p.lin(248, 0, 276, 0, [0, '#c4ced4'], [1, '#eef2f4']));
  p.op(wand(276, 470, [54, 430], [12, 474]), () => {
    p.p('M0 0H200V400H0Z', p.lin(0, 0, 200, 0, [0, '#8f5f2c'], [0.5, '#b98548'], [1, '#d3a064']));
    for (const [y, h] of [[36, 140], [216, 150]]) p.p(blok(44, y, 122, h, 2), '#7a4f24').p(blok(50, y + 7, 116, h - 7, 2), p.lin(50, y, 166, y + h, [0, '#b17a3c'], [1, '#c9955a']));
    for (const x of [14, 26, 178, 190]) p.l(`M${x} 6C${x + 4} 120 ${x - 4} 260 ${x + 2} 394`, '#7a4f24', 1.6, { o: 0.5 });
    p.e(104, 22, 8, 8, '#59656d').e(104, 22, 4, 4, '#14181b');
    p.p(blok(12, 236, 24, 84, 4), p.lin(12, 0, 36, 0, [0, '#8b98a1'], [1, '#eef2f4'])).p(blok(15, 242, 18, 26, 2), '#1f262b').e(24, 250, 4, 4, '#3fa566');
  });
  p.p('M296 304C300 298 308 298 312 302L352 308C360 310 360 324 352 324L306 320C298 320 294 312 296 304Z', p.lin(0, 298, 0, 324, [0, '#ffffff'], [0.5, '#a9b5bc'], [1, '#59656d']));
});
/** On the intro card the hand knocks three times on the door, and each knock sounds. */
export const aankloppen = () => (
  <Film ms={2600} draw={(t) => {
    // The hand off the door (0..1): three short knocks, then it rests on the door
    const los = t < 0.84 ? (1 + Math.cos((t / 0.84) * 6 * Math.PI)) / 2 : 0;
    const klank = t > 0.92 ? 1 : 1 - Math.min(1, los * 2.2);
    return (
      <g strokeLinejoin="round">
        {gangdeur()}
        <Bust who="jada" x={36} y={122} scale={0.78} expr="pleased" look="r" reach={[{ side: 'r', pose: 'rug', x: 71 - 10 * los, y: 62 + 2 * los, rotate: 62 - 34 * los, scale: 0.66, elbow: [66 - 2 * los, 96] }]} />
        <g opacity={klank}><Motion x={93} y={51} dir={0} spread={120} n={3} len={8} gap={4} color={PAL.orange} width={3.6} /></g>
      </g>
    );
  }} />
);

/** The wall and the board from the side: one screw is in, the other goes in straight. */
export const muurDoorsnee = teken('muur-opzij', (p) => {
  metselwerk(p, 384, 40, 96, 392, { sl: 74, sh: 30 });
  p.p('M376 40H386V432H376Z', '#8f8375');
  p.p(blok(322, 100, 56, 252, 2), p.lin(322, 0, 378, 0, [0, '#edc994'], [0.5, '#d6a463'], [1, '#a9743a']));
  for (const x of [332, 342, 354, 366]) p.l(`M${x} 102C${x + 5} 170 ${x - 5} 260 ${x + 2} 350`, '#8f5f2c', 1.8, { o: 0.5 });
  // The first screw: only its head shows, flat on the board
  p.p('M322 146L312 150V178L322 182Z', p.lin(0, 146, 0, 182, [0, '#ffffff'], [1, '#6b777f']));
  p.p('M322 252H348V268H322Z', '#3a200c');
});
const draaierRecht = teken('schroef-recht', (p) => p.g('translate(348 260)', () => {
  p.p('M0 0L-14 -7H-62V7H-14Z', p.lin(0, -9, 0, 9, [0, '#f4f7f8'], [0.45, '#a9b5bc'], [1, '#55616a']));
  for (let i = 0; i < 6; i++) p.l(`M${-14 - i * 8} -9L${-18 - i * 8} 9`, '#59646c', 3);
  p.p('M-60 -8L-74 -18V18L-60 8Z', p.lin(0, -18, 0, 18, [0, '#ffffff'], [1, '#59656d'])).p('M-74 -5L-86 -8H-160V8H-86L-74 5Z', p.lin(0, -8, 0, 8, [0, '#f4f7f8'], [0.45, '#98a5ad'], [1, '#48535b']));
  p.p('M-158 -14H-172C-196 -26 -216 -22 -240 -19C-264 -17 -284 -25 -302 -22C-318 -20 -322 -10 -322 0S-318 20 -302 22C-284 25 -264 17 -240 19C-216 22 -196 26 -172 14H-158Z', p.lin(0, -24, 0, 24, [0, '#ffb16a'], [0.35, '#ee7a22'], [1, '#8f3d06']));
}));
export const bevestigen = () => (
  <g>
    {muurDoorsnee()}
    <Move kind="from" dx={-12}>
      {draaierRecht()}
      <Hand pose="grip" mirror x={19} y={78} rotate={24} mouw={24} scale={0.86} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} />
    </Move>
    <Tick x={40} y={28} r={14} />
  </g>
);

/** A motorway that runs away from us to the upper left; the cars stand along it. */
const snelweg = teken('snelweg', (p) => {
  p.p('M8 56H472V240H8Z', p.lin(0, 56, 0, 200, [0, '#8cc6ea'], [1, '#e4f3fa'])).p('M8 150C80 132 150 160 230 158S400 176 472 206V270H8Z', '#6fa35a').p('M8 176L472 222V262H8Z', '#8fbf6e');
  p.p('M8 192L472 246V424H8Z', p.lin(0, 200, 0, 424, [0, '#6b757c'], [1, '#444d53'])).l('M8 200L472 256M8 392L300 440', '#f4f6f6', 5).l('M8 284L472 356', '#f4f6f6', 6, { dash: '36 26' });
  for (let i = 0; i < 9; i++) p.l(`M${30 + i * 54} ${174 + i * 6}V${194 + i * 6}`, '#87939b', 5);
  p.l('M8 173L472 224', '#aab5bc', 9).l('M8 170L472 221', '#eef2f4', 3);
});
export const file = () => (
  <g>
    <clipPath id="file-weg"><rect x="2" y="14" width="116" height="92" rx="2" /></clipPath>
    <g clipPath="url(#file-weg)">
      {snelweg()}
      {(['#b92a21', '#c9d0d5', PAL.green, PAL.blue] as const).map((k, i) => <Auto key={k} kleur={k} x={6 + i * 32 + i * i * 0.8} y={62.6 + i * 4.4} s={0.3 + i * 0.015} />)}
      {(['#c9d0d5', PAL.yellow, '#b92a21'] as const).map((k, i) => <Auto key={k} kleur={k} x={8 + i * 46 + i * i} y={87 + i * 6.8} s={0.42 + i * 0.02} />)}
    </g>
  </g>
);
