import type { JSX } from 'react';
import { Ground, Move, PAL } from '../kit';
import { Figure } from '../bust';

/** A castor wheel under the base. */
const castor = (cx: number, cy: number) => (
  <g key={cx}>
    <circle cx={cx} cy={cy} r="5.4" fill={PAL.slate} />
    <circle cx={cx} cy={cy} r="2" fill={PAL.steel} />
  </g>
);

export default {
  // "de stalift": the standing hoist — round 8, 5 December 2026: from the side: a low base on castors,
  // a sky-blue column with a black knee pad and at the top an arm with a purple belt; Henk, the client,
  // stands on the foot plate, his knees against the pad, his hands on the grip, the belt round his
  // back; Amina stands behind the column and works it. Before, the hoist alone: it read as a coat stand.
  // On the intro card the arm lifts the belt up from low. Once and slowly (it helps the client stand up once).
  'w.stalift': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={54} ry={4} />
      {/* The base, the castors, the foot plate */}
      <path d="M16 96H96" stroke={PAL.steel} strokeWidth="7" />
      {castor(20, 101)}
      {castor(92, 101)}
      <rect x="34" y="86" width="34" height="7" rx="2" fill={PAL.slate} />
      {/* The client, standing on the plate, hands forward on the grip */}
      <Figure who="henk" x={50} y={90} s={0.74} step={0} expr="pleased" near={[[14, -60], [26.4, -64]]} far={[[14, -60], [23.4, -64]]} />
      {/* The column and the knee pad */}
      <path d="M76 96V12" stroke={PAL.skyShade} strokeWidth="11" />
      <path d="M74 94V14" stroke={PAL.sky} strokeWidth="7" />
      <rect x="62" y="62" width="9" height="18" rx="2" fill={PAL.slateDark} />
      {/* The arm, the grip and the belt round his back */}
      <Move kind="turn" turn={-28} at={[76, 12]} once>
        <path d="M76 12L34 8" stroke={PAL.sky} strokeWidth="7" />
        <path d="M34 8V50" stroke={PAL.purpleShade} strokeWidth="3" />
        <rect x="34" y="48" width="30" height="9" rx="2" fill={PAL.purple} stroke={PAL.purpleShade} strokeWidth="1.6" paintOrder="stroke" />
      </Move>
      {/* Amina behind the column, working it */}
      <Figure who="amina" x={102} y={104} s={0.82} step={0.1} left expr="pleased" near={[[16, -60], [22, -70]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
