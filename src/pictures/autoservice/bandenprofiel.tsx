import { profiel } from '../echt/streng';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "het bandenprofiel": the tyre tread — a close-up of a tyre's running surface, face on and curving away
  // at the top and bottom: deep dark grooves cutting chunky V-shaped tread blocks, shoulders at both
  // sides, and a yellow tread depth gauge with its steel pin down in a groove.
  'w.bandenprofiel': () => (
    <g strokeLinejoin="round">
      {profiel()}
      {/* The tread depth gauge: a yellow pen body, a steel collar and its pin down in the right groove */}
      <g transform="translate(73 70) rotate(-35)">
        <rect x="-2" y="-1.6" width="9" height="3.2" rx="1.4" fill={PAL.mist} />
        <rect x="6" y="-5" width="9" height="10" rx="2" fill={PAL.steel} />
        <rect x="14" y="-6.5" width="30" height="13" rx="5" fill={PAL.yellow} />
        <rect x="14" y="1.5" width="30" height="5" rx="2.5" fill={PAL.yellowShade} />
        <path d="M18 -3.2H38" stroke={PAL.yellowShine} strokeWidth="2.4" strokeLinecap="round" opacity=".85" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
