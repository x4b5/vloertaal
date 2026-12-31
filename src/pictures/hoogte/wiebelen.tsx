import { wiebelsteen, wiebeltrap } from '../echt/zesentwintigste';
import type { JSX } from 'react';
import { PAL, Move } from '../kit';

export default {
  // "wiebelen": to wobble — a stepladder seen from the front, its right foot on a stone on the
  // floor: it stands tilted, its left foot hangs a little above the floor (a gap), and curved
  // wobble lines on both sides of its top say that it rocks.
  // On the intro card the ladder rocks to and fro.
  'w.wiebelen': () => (
    <g>
      {wiebelsteen()}
      <Move kind="wave" turn={-5} at={[84, 95]}>{wiebeltrap()}</Move>
      {/* Wobble lines on both sides of the top */}
      <path d="M33 14Q27 24 31 34M24 18Q19 26 22 34M88 10Q94 20 91 30M97 14Q102 22 99 30" fill="none" stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
