import type { JSX } from 'react';
import { Clock, Ground, Motion, PAL } from '../kit';

export default {
  // "de wekker": the alarm clock — the classic twin-bell alarm clock on its two feet, red, the hands
  // at seven o'clock, the hammer between the bells, short ringing lines on both sides.
  'w.wekker': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={34} ry={4} />
      {/* The hammer between the bells */}
      <path d="M60 26V17" stroke={PAL.steelDark} strokeWidth="3" />
      <circle cx="60" cy="16" r="3.6" fill={PAL.steelDark} />
      <Clock cx={60} cy={66} r={33} hour={7} minute={0} rim={PAL.red} rimShade={PAL.redShade} bells />
      {/* Ringing */}
      <Motion x={32} y={40} dir={-150} spread={60} n={3} len={7} gap={11} color={PAL.red} width={3.4} />
      <Motion x={88} y={40} dir={-30} spread={60} n={3} len={7} gap={11} color={PAL.red} width={3.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
