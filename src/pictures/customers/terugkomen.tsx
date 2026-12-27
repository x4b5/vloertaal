import { winkeltje } from '../echt/panden';
import type { JSX } from 'react';
import { Ground, PAL, Move } from '../kit';
import { Figure } from '../bust';

export default {
  // "terugkomen": to come back — a shop on the left; a blue U-turn arrow goes away from it, turns round and
  // comes back to it; under it Jada walks back to the shop.
  // On the intro card she walks back to the shop.
  'w.terugkomen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={105} rx={54} ry={3.4} />
      {/* The shop she was in before */}
      <g transform="translate(-4 38) scale(.62)">{winkeltje()}</g>
      {/* The U-turn: away from the counter, round, and back to it */}
      <g transform="translate(0 3)">
        <path d="M28 9H86Q102 9 102 20Q102 31 86 31H42" fill="none" stroke={PAL.skyShade} strokeWidth="8" />
        <path d="M26 31L42 21.6V40.4Z" fill={PAL.skyShade} stroke={PAL.skyShade} strokeWidth="4" />
      </g>
      <path d="M28 9H86Q102 9 102 20Q102 31 86 31H42" fill="none" stroke={PAL.sky} strokeWidth="8" />
      <path d="M26 31L42 21.6V40.4Z" fill={PAL.sky} stroke={PAL.sky} strokeWidth="4" />
      {/* Jada on her way back */}
      <Move kind="from" dx={30} once><Figure who="jada" x={92} y={105} s={0.62} step={0.8} left expr="pleased" /></Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
