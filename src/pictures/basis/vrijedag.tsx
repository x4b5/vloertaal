import { paarsebank } from '../echt/dertigste';
import type { JSX } from 'react';
import { Calendar } from '../kitMeer';
import { PAL } from '../kit';

export default {
  // "de vrije dag": the day off — a calendar page with a green header and one day ringed in green, and
  // in front of it a soft purple sofa with a cushion: that day you stay at home and rest.
  'w.vrijedag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Calendar x={12} y={16} w={66} h={66} mark={1} header={PAL.green} />
      {paarsebank()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
