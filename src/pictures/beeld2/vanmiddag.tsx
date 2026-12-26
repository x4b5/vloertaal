import type { JSX } from 'react';
import { middag } from '../echt/vijftiende';
import { Clock } from '../kitMeer';

export default {
  // "vanmiddag": this afternoon — a house in the light of that part of the day (the sun stands high),
  // and a clock at two o'clock. The three words of the day show the same house.
  'w.vanmiddag': () => (
    <g>
      {middag()}
      <Clock cx={99} cy={94} r={16.5} hour={2} minute={0} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
