import type { JSX } from 'react';
import { avond } from '../echt/vijftiende';
import { Clock } from '../kitMeer';

export default {
  // "vanavond": this evening — a house in the light of that part of the day (the moon is up and the lamps in the house are on),
  // and a clock at eight o'clock. The three words of the day show the same house.
  'w.vanavond': () => (
    <g>
      {avond()}
      <Clock cx={99} cy={94} r={16.5} hour={8} minute={0} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
