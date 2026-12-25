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
        {/* The straps over the shoulders, round the chest to the belt; thigh loops from the belt round each leg
            (25 December 2026: webbing that follows the body, no loose bars) */}
        {[[PAL.yellowShade, 4.2], [PAL.yellow, 3]].map(([c, w]) => (
          <g key={c} fill="none" stroke={c as string} strokeWidth={w}>
            <path d="M-7 -74.6Q-7 -69 -4.6 -63.4Q-5.6 -54 -9.6 -46.6M7 -74.6Q7 -69 4.6 -63.4Q5.6 -54 9.6 -46.6" />
            <path d="M-4.6 -63.4H4.6" />
            <path d="M-10.8 -46.4Q0 -43.6 10.8 -46.4" />
            <path d="M-10 -45Q-9.6 -38 -1.4 -35.6M10 -45Q9.8 -38 1.6 -35.6" />
          </g>
        ))}
        <rect x="-2.8" y="-65.8" width="5.6" height="4.8" rx="1" fill={PAL.steel} />
        <rect x="-2.6" y="-47" width="5.2" height="4.4" rx=".9" fill={PAL.steel} />
        <path d="M-6.4 -69.4L-3.6 -68.6M6.4 -69.4L3.6 -68.6" stroke={PAL.steel} strokeWidth="2" />
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
