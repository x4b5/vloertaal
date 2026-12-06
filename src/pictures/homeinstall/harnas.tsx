import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "het harnas": the safety harness — Henk stands in a yellow full-body harness over his work clothes:
  // straps over both shoulders, a chest strap with its buckle, a waist belt and a loop round each thigh;
  // on his back the D-ring with a red lanyard and its steel hook hanging from it.
  'w.harnas': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={26} ry={4} />
      <Figure who="henk" x={62} y={104} s={1.04} step={0.3}>
        {/* The lanyard from the D-ring on the back, hanging down, and its hook */}
        <path d="M-12 -70Q-30 -60 -26 -34" fill="none" stroke={PAL.redShade} strokeWidth="4.4" />
        <path d="M-12 -70Q-30 -60 -26 -34" fill="none" stroke={PAL.red} strokeWidth="3" />
        <path d="M-26 -34V-26Q-26 -20 -21 -20Q-17 -20 -17 -25" fill="none" stroke={PAL.steel} strokeWidth="3.4" />
        <circle cx="-12" cy="-70" r="3.6" fill="none" stroke={PAL.steel} strokeWidth="2.4" />
        {/* The straps over the shoulders and down the front */}
        <path d="M-6 -77L-6 -46M6 -77L6 -46" stroke={PAL.yellow} strokeWidth="4.4" />
        <path d="M-8 -62H8" stroke={PAL.yellow} strokeWidth="4" />
        <rect x="-3.4" y="-65.4" width="6.8" height="6.8" rx="1" fill={PAL.steel} />
        {/* The waist belt and a loop round each thigh */}
        <path d="M-12 -46H12" stroke={PAL.yellowShade} strokeWidth="4.4" />
        <path d="M-9 -36L-1 -38M1 -35L10 -37" stroke={PAL.yellow} strokeWidth="4" />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
