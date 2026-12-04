import type { JSX } from 'react';
import { Box, Ground, PAL } from '../kit';

/** A castor: the swivel plate, the fork, the wheel trailing a little behind. */
const castor = (x: number) => (
  <g key={x}>
    <rect x={x - 6} y="87" width="12" height="3" rx="1" fill={PAL.steelDark} />
    <path d={`M${x - 3.6} 89V96L${x - 1} 98.6H${x + 5}V92Q${x + 5} 89 ${x + 2} 89Z`} fill={PAL.steel} />
    <circle cx={x + 1} cy="97.6" r="6.6" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" />
    <circle cx={x + 1} cy="97.6" r="2.4" fill={PAL.silver} />
  </g>
);

export default {
  // "op rolletjes lopen" (literally: to run on little wheels): to go smoothly — a box on a small
  // dolly with castor wheels, gliding to the right, speed lines behind it.
  'w.rolletjes': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={64} cy={104.6} rx={42} ry={3.4} />
      {/* Speed lines */}
      <path d="M6 56H18M4 70H20M8 84H18" stroke={PAL.line} strokeWidth="3.2" opacity=".8" />
      {/* The box on the dolly */}
      <Box x={30} y={46} w={50} h={34} depth={16} label />
      {/* The dolly: its wooden deck, the darker edge, the castors */}
      <rect x="24" y="80" width="78" height="8" rx="1.2" fill={PAL.wood} />
      <rect x="24" y="85" width="78" height="3" rx="1" fill={PAL.woodShade} />
      {[34, 92].map(castor)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
