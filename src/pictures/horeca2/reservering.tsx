import { gedekteTafel } from '../echt/werkdingen';
import type { JSX } from 'react';
import { Clock } from '../kitMeer';

export default {
  // "de reservering": the reservation (a table booked before) — a round wooden table laid for two (two wine
  // glasses), and in the middle a white folded card standing up with a clock on it: this table is kept for a
  // set time.
  'w.reservering': () => (
    <g strokeLinejoin="round">
      {gedekteTafel()}
      <Clock cx={55} cy={56} r={11} hour={7} minute={0} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
