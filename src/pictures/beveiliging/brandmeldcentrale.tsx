import { brandpaneel } from '../echt/achtentwintigste';
import type { JSX } from 'react';

export default {
  // "de brandmeldcentrale": the fire alarm panel (it shows where the alarm is) — a red steel cabinet on
  // the wall with a lit display at the top, a small map of the building in which one room glows red (the
  // alarm is there), and a row of round buttons below.
  'w.brandmeldcentrale': () => (
    <g strokeLinejoin="round">
      {brandpaneel()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
