import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "de tent": the tent — one orange camping tent seen from the front: a ridge tent with sloping
  // sides, the right half in shade, the door rolled open on a dark inside, the tip of the pole at
  // the top, and the guy lines out to the pegs in the ground on both sides.
  'w.tent': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={101} rx={50} ry={4} />
      {/* The guy lines out to the pegs */}
      <path d="M40 60L12 98M80 60L108 98M60 26L60 22" fill="none" stroke={PAL.line} strokeWidth="1.6" />
      <path d="M11 95L14 101M109 95L106 101" stroke={PAL.steelDark} strokeWidth="3" />
      {/* The flysheet: the left half lit, the right half in shade */}
      <path d="M60 24Q44 58 16 100H104Q76 58 60 24Z" fill={PAL.orange} />
      <path d="M60 24Q76 58 104 100H60Z" fill={PAL.orangeShade} />
      {/* The ridge seam and the hem along the ground */}
      <path d="M16 98.4H104" stroke={PAL.orangeShade} strokeWidth="3" />
      {/* The door: the dark inside, the flaps rolled back on both sides */}
      <path d="M60 46Q54 72 42 100H78Q66 72 60 46Z" fill={PAL.slate} />
      <path d="M60 46Q54 72 42 100H48Q56 74 60 46Z" fill={PAL.orangeLight} />
      <path d="M60 46Q66 72 78 100H72Q64 74 60 46Z" fill={PAL.orange} />
      <path d="M44 86Q48 84 50 88M76 86Q72 84 70 88" fill="none" stroke={PAL.yellowShade} strokeWidth="2.4" />
      {/* The groundsheet in the doorway */}
      <path d="M48 100L52 94H68L72 100Z" fill={PAL.steelDark} />
      {/* The tip of the front pole */}
      <rect x="57.6" y="18" width="4.8" height="8" rx="1" fill={PAL.steelDark} />
      <Shine d="M54 38Q46 56 34 74" color={PAL.orangeLight} width={3} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
