import { Film } from './film';
import { pose, zacht } from './gang';
import { blikje, winkelstelling, winkelstellingGat } from './echt/eenentwintigste';
import { Clock } from './kitMeer';
import { Munt } from './echt/vast';
import { kassa } from './echt/alledag';
import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN, Shade, Shine } from './kit';
import { Figure, type FigureArm } from './bust';

/**
 * Word pictures, group 15 (keyed by word id): "In the shop" and "Time, money and measures"
 * (docs/entree-aanvulling.md, part 5). See docs/tekenstijl.md and ./kit.tsx.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;

/** A point on a circle, `turns` clockwise from 12 o'clock. */
const at = (cx: number, cy: number, r: number, turns: number): [number, number] => {
  const a = turns * 2 * Math.PI - Math.PI / 2;
  return [r1(cx + Math.cos(a) * r), r1(cy + Math.sin(a) * r)];
};

/**
 * A clock that shows a stretch of time: the part of the face from 12 o'clock to the minute hand
 * is filled (a quarter, a half, the whole face), with a curved arrow round the rim the same way.
 * So "het kwartier", "een half uur" and "het uur" read as amounts of time, not as clock times.
 */
/** The hand goes along the stretch of time, and the colour comes behind it. */
const TimeSpan = ({ part }: { part: number }) => <Film ms={3600} draw={(t) => <Stuk part={part} ver={zacht(t, 0.1, 0.92)} />} />;
function Stuk({ part, ver }: { part: number; ver: number }) {
  const cx = 60;
  const cy = 62;
  const r = 34;
  const face = r * 0.89;
  const nu = part * ver;
  const [ex, ey] = at(cx, cy, face, nu);
  const sector = nu >= 1
    ? <circle cx={cx} cy={cy} r={face} fill={PAL.orange} />
    : <path d={`M${cx} ${cy}V${r1(cy - face)}A${face} ${face} 0 ${nu > 0.5 ? 1 : 0} 1 ${ex} ${ey}Z`} fill={PAL.orange} />;
  // The arrow round the rim: from just after 12 to the end of the stretch (a full hour stops short of 12).
  const ar = r + 11;
  const end = part >= 1 ? 0.9 : part;
  const [sx, sy] = at(cx, cy, ar, 0.02);
  const [tx, ty] = at(cx, cy, ar, Math.max(0.03, (end - 0.035) * ver));
  const [hx, hy] = at(cx, cy, ar, end);
  const tang = end * 2 * Math.PI; // direction of travel (clockwise), relative to "right"
  const ux = Math.cos(tang);
  const uy = Math.sin(tang);
  const head = 7.4;
  const tip: [number, number] = [r1(hx + ux * head * 1.9), r1(hy + uy * head * 1.9)];
  const back: [number, number] = [hx - ux * head * 0.6, hy - uy * head * 0.6];
  const l: [number, number] = [r1(back[0] - uy * head * 0.72), r1(back[1] + ux * head * 0.72)];
  const rr: [number, number] = [r1(back[0] + uy * head * 0.72), r1(back[1] - ux * head * 0.72)];
  return (
    <g>
      {ver > 0.04 && <path d={`M${sx} ${sy}A${ar} ${ar} 0 ${end * ver > 0.5 ? 1 : 0} 1 ${tx} ${ty}`} fill="none" stroke={PAL.orange} strokeWidth="5" strokeLinecap="round" />}
      {ver >= 1 && <polygon points={`${tip.join(' ')} ${l.join(' ')} ${rr.join(' ')}`} fill={PAL.orange} stroke={PAL.orange} strokeWidth="2.5" strokeLinejoin="round" />}
      <Clock cx={cx} cy={cy} r={r} hour={nu >= 1 ? 1 : 12} minute={nu >= 1 ? 0 : nu * 60} face={<g opacity=".6">{sector}</g>} />
    </g>
  );
}

export default {
  // "het uur": the hour — a clock with its whole face filled and an arrow all the way round.
  'w.uur': () => <TimeSpan part={1} />,

  // "het kwartier": a quarter of an hour — a quarter of the face filled (12 to 3).
  'w.kwartier': () => <TimeSpan part={0.25} />,

  // "een half uur": half an hour — half of the face filled (12 to 6).
  'w.halfuur': () => <TimeSpan part={0.5} />,

  // "de kilo": a cast-iron weight with a handle, "1 kg" on its front.
  'w.kilo': () => (
    <g>
      <Ground cx={60} cy={104} rx={40} ry={5} />
      <path d="M45 40Q45 22 60 22Q75 22 75 40" fill="none" stroke={PAL.slateDark} strokeWidth="8" strokeLinecap="round" />
      <path d="M46 40Q46 25 60 25Q74 25 74 40" fill="none" stroke={PAL.steel} strokeWidth="3" strokeLinecap="round" opacity=".6" />
      {/* Steel grey, so it stands out on the white card and on the dark one alike. */}
      <Shade color={PAL.slate} opacity={0.55} at={[104, 72, 18, 40]}>
        <path d="M34 40H86L100 100Q100 104 96 104H24Q20 104 20 100Z" fill={PAL.steel} />
      </Shade>
      <rect x="32" y="36" width="56" height="8" rx="3" fill={PAL.slate} />
      {/* "1 kg" as strokes */}
      <g fill="none" stroke={PAL.slateDark} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 66L42 61V90" />
        <path d="M56 58V90M70 70L57 80L71 90" />
        <path d="M89 80A6.5 7 0 1 1 89 79.9M89 73V93Q89 99 83 99Q79 99 77 96" />
      </g>
      <Shine d="M30 52L26 76" width={3.5} opacity={0.35} />
    </g>
  ),

  // "het schap": the shelf in a shop — a shop gondola with tins, boxes and bottles, price strips.
  'w.schap': () => winkelstelling(),

  // "vakken vullen": to stock the shelves — Jada puts a tin on a half-empty shop shelf.
  // On the intro card: her hand brings the tin from her side up to the gap on the shelf.
  'w.vakkenvullen': () => (
    <g>
      {winkelstellingGat()}
      <Film ms={2300} draw={(t) => {
        // The tin from close to her body up and forward into the gap, held in both hands
        const p = pose(t, [0, { x: 8, y: 12, near: [[13, -57], [17, -45.2]], far: [[15, -58], [19, -46.2]] }], [0.15, { x: 8, y: 12, near: [[13, -57], [17, -45.2]], far: [[15, -58], [19, -46.2]] }], [0.6, { x: 9, y: -2, near: [[11, -58], [15, -59]], far: [[13, -62], [17, -60]] }], [0.92, { x: 0, y: 0, near: [[12, -55], [22, -57]], far: [[14, -60], [24, -58]] }]) as unknown as { x: number; y: number; near: FigureArm; far: FigureArm };
        const af = 34 - p.x * 0.35;
        return (
          <>
            <g transform={`translate(${r1(62.5 - p.x)} ${r1(55 + p.y)})`}>{blikje()}</g>
            <Figure who="jada" x={af} y={107} s={1.02} step={0.35} expr="pleased" gaze={[1, 0.1]} near={p.near} far={p.far} />
          </>
        );
      }} />
    </g>
  ),

  // "de kassa": the checkout, the till — a cash register with a screen (euro) and an open
  // drawer with notes and coins, on the counter.
  'w.kassa': kassa,

  // "het wisselgeld": the change — coins dropped into an open hand, an arrow from above (given back).
  'w.wisselgeld': () => (
    <g>
      {/* The palm flat and up, so the coins lie on it */}
      <Hand pose="palm" x={112} y={106} rotate={-80} scale={1.35} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} />
      <Munt x={62} y={81} r={8.4} />
      <Munt x={79} y={80} r={8.4} />
      <Munt x={70} y={72} r={8.4} />
      <g transform="rotate(-20 88 30) translate(88 30) scale(1 .8)"><Munt x={0} y={0} r={9} /></g>
      <g transform="rotate(28 70 16) translate(70 16) scale(.62 1)"><Munt x={0} y={0} r={9} /></g>
      <path d="M92 42Q90 52 82 58M72 30Q70 42 64 52" fill="none" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),

  // "de euro": the euro — a big euro sign on a navy coin face with the ring of yellow stars.
  'w.euro': () => (
    <g>
      {/* The navy rim, for the dark card (docs/tekenstijl.md, 5 December 2026) */}
      <circle cx="60" cy="63" r="46" fill={PAL.navyShade} stroke={PAL.navyRim} strokeWidth="2.6" />
      <circle cx="60" cy="60" r="46" fill="none" stroke={PAL.navyRim} strokeWidth="2.6" />
      <Shade color={PAL.navyShade} opacity={1} at={[112, 60, 22, 60]}>
        <circle cx="60" cy="60" r="46" fill={PAL.navy} />
      </Shade>
      {Array.from({ length: 12 }, (_, k) => {
        const [sx, sy] = at(60, 60, 37, k / 12);
        return <path key={k} d={`M${sx} ${r1(sy - 3.6)}L${r1(sx + 1.1)} ${r1(sy - 1.1)}L${r1(sx + 3.6)} ${r1(sy - 1.1)}L${r1(sx + 1.6)} ${r1(sy + 0.6)}L${r1(sx + 2.3)} ${r1(sy + 3.2)}L${sx} ${r1(sy + 1.7)}L${r1(sx - 2.3)} ${r1(sy + 3.2)}L${r1(sx - 1.6)} ${r1(sy + 0.6)}L${r1(sx - 3.6)} ${r1(sy - 1.1)}L${r1(sx - 1.1)} ${r1(sy - 1.1)}Z`} fill={PAL.orange} />;
      })}
      {/* The euro sign */}
      <path d="M75 44A20 20 0 1 0 75 76" fill="none" stroke={PAL.white} strokeWidth="8" strokeLinecap="round" />
      <path d="M36 55H62M36 66H60" stroke={PAL.white} strokeWidth="6" strokeLinecap="round" />
      <Shine d="M24 46A40 40 0 0 1 44 22" width={3.5} opacity={0.35} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
