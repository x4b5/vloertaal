import { wachtruimte } from '../echt/buiten';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';

export default {
  // "de wachtruimte": the waiting area — a row of three blue chairs joined on one steel rail, a small
  // low table with a magazine at the end, and a clock on the wall above (you wait).
  'w.wachtruimte': () => (
    <g strokeLinejoin="round">
      <g transform="translate(0 6)">{wachtruimte()}</g>
      {/* The clock on the wall */}
      <Clock cx={94} cy={17} r={14} hour={10} minute={10} rim={PAL.slate} rimShade={PAL.slateDark} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
