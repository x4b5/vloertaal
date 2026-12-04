import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "terugkomen": to come back — a shop counter on the left; a blue U-turn arrow goes away from it
  // to the right, turns round and comes back to it; under the returning leg Jada walks back to the
  // counter.
  'w.terugkomen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={105} rx={54} ry={3.4} />
      {/* The counter: its front, the wooden top with a darker edge */}
      <rect x="8" y="70" width="36" height="35" rx="1.2" fill={PAL.mist} />
      <rect x="34" y="70" width="10" height="35" rx="1.2" fill={PAL.steel} opacity=".55" />
      <rect x="6" y="64" width="40" height="7" rx="1.5" fill={PAL.wood} />
      <rect x="6" y="69" width="40" height="2.4" fill={PAL.woodShade} />
      {/* The U-turn: away from the counter, round, and back to it */}
      <g transform="translate(0 3)">
        <path d="M24 18H88Q106 18 106 33Q106 48 88 48H42" fill="none" stroke={PAL.skyShade} strokeWidth="8" />
        <path d="M24 48L42 37V59Z" fill={PAL.skyShade} stroke={PAL.skyShade} strokeWidth="4" />
      </g>
      <path d="M24 18H88Q106 18 106 33Q106 48 88 48H42" fill="none" stroke={PAL.sky} strokeWidth="8" />
      <path d="M24 48L42 37V59Z" fill={PAL.sky} stroke={PAL.sky} strokeWidth="4" />
      {/* Jada on her way back */}
      <Figure who="jada" x={80} y={104} s={0.5} step={0.8} left expr="pleased" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
