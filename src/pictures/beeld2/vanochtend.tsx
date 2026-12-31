import type { JSX } from 'react';
import { ochtend } from '../echt/vijftiende';
import { Clock } from '../kitMeer';

export default {
  // "vanochtend": this morning — a house in the light of that part of the day (the sun comes up behind the house),
  // and a clock at eight o'clock. The three words of the day show the same house.
  'w.vanochtend': () => (
    <g>
      {ochtend()}
      <Clock cx={99} cy={94} r={16.5} hour={8} minute={0} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
