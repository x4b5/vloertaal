import { oliekan } from '../echt/huisspul';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "het oliekannetje": the oil can — a small brass oiler with a round drum, a cone, a dark loop
  // handle and a thumb pump, tipped forward; its long thin spout lets one golden drop fall on a
  // grey gear below.
  'w.oliekannetje': () => (
    <g>
      {oliekan()}
      <Move kind="drop" dy={-6}>
        <path transform="translate(11.5 -2)" d="M91.5 58Q96 64 96 67A4.5 4.5 0 0 1 87 67Q87 64 91.5 58Z" fill={PAL.yellowShade} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
