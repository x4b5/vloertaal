import type { JSX } from 'react';
import { lunchdoos } from '../echt/drieentwintigste';
import { Clock } from '../kitMeer';

export default {
  // "de lunchpauze": the lunch break — an open green lunch box with sandwiches, and a clock at twelve
  // o'clock above. ("de pauze" is the mug of coffee.)
  'w.lunchpauze': () => (
    <g>
      <g transform="translate(-6 23) scale(.85)">{lunchdoos()}</g>
      <Clock cx={98} cy={19} r={15} hour={12} minute={0} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
