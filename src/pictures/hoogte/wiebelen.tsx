import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "wiebelen": to wobble — a stepladder seen from the front, its right foot on a stone on the
  // floor: it stands tilted, its left foot hangs a little above the floor (a gap), and curved
  // wobble lines on both sides of its top say that it rocks.
  'w.wiebelen': () => (
    <g>
      <Ground cx={60} cy={105} rx={40} ry={3.5} />
      {/* The floor, and the stone under the right foot */}
      <rect x="12" y="102" width="96" height="4" rx="1" fill={PAL.line} />
      <path d="M78 102Q78 94.6 84.6 94Q91.6 93.8 92.4 101V102Z" fill={PAL.steel} />
      <path d="M86.6 94.2Q91.6 95 92.4 101V102H87.6Q89 97 86.6 94.2Z" fill={PAL.steelDark} />
      {/* The stepladder, tilted round the foot on the stone */}
      <g transform="translate(85.5 94.2) rotate(-6.5) translate(-89 -97)">
        {/* The back legs, behind */}
        <path d="M50 22L40 94M70 22L80 94" stroke={PAL.orangeShade} strokeWidth="4.4" strokeLinecap="round" opacity=".55" />
        {/* The front rails */}
        <path d="M47 20L31 94M73 20L89 94" stroke={PAL.orange} strokeWidth="6.4" strokeLinecap="round" />
        {/* The steps */}
        {[[40, 17.3], [58, 21.2], [76, 25.1]].map(([y, half]) => (
          <g key={y}>
            <rect x={60 - half} y={y - 2.6} width={half * 2} height="6" rx="1" fill={PAL.steel} />
            <rect x={60 - half} y={y - 2.6} width={half * 2} height="2.4" rx="1" fill={PAL.mist} />
          </g>
        ))}
        {/* The top cap and the rubber feet */}
        <rect x="42" y="13" width="36" height="9" rx="1.5" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
        <rect x="42" y="13" width="36" height="3" rx="1.2" fill={PAL.steelDark} />
        <rect x="25" y="92" width="12" height="5" rx="1.2" fill={PAL.slate} />
        <rect x="83" y="92" width="12" height="5" rx="1.2" fill={PAL.slate} />
      </g>
      {/* Wobble lines on both sides of the top */}
      <path d="M33 14Q27 24 31 34M24 18Q19 26 22 34M88 10Q94 20 91 30M97 14Q102 22 99 30" fill="none" stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
