import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, Move, PAL } from '../kit';
import { Clock } from '../kitMeer';

export default {
  // "eerder weg": to leave early — a clock at three o'clock, the rest of the working day (three to
  // five) still marked orange on it; Henk walks out of the open door to the right, with his bag, before
  // the end of the day. On the intro card he walks out of the door (once: he leaves).
  'w.eerderweg': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={70} cy={104} rx={42} ry={4} />
      {/* The clock: the hours still to go marked orange */}
      <Clock cx={30} cy={32} r={21} hour={3} minute={0} face={<path d="M30 32L46.8 32A16.8 16.8 0 0 1 38.4 46.5Z" fill={PAL.orangeLight} />} />
      {/* The door, open */}
      <rect x="44" y="44" width="34" height="62" rx="2" fill={PAL.slate} />
      <rect x="48" y="48" width="26" height="58" fill={PAL.slateDark} />
      <path d="M48 48L38 52V102L48 106Z" fill={PAL.blue} />
      <circle cx="42" cy="78" r="2" fill={PAL.yellow} />
      {/* Henk, walking out with his bag */}
      <Move kind="slow" dx={-30} once>
        <Figure who="henk" x={92} y={104} s={0.7} step={0.8} near={[[13.6, -59], [14.2, -46]]}>
          <path d="M15.4 -46Q18 -52 21 -46" fill="none" stroke={PAL.brown} strokeWidth="1.8" />
          <path d="M11.4 -46H25.6Q27 -46 27 -44.6V-33.4Q27 -32 25.6 -32H11.4Q10 -32 10 -33.4V-44.6Q10 -46 11.4 -46Z" fill={PAL.brown} />
          <path d="M10 -40.6H27" stroke="#4e2d18" strokeWidth="1.3" />
        </Figure>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
