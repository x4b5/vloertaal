import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Car } from './parts';

export default {
  // "afgekeurd": failed — the red car of "de APK" and beside it, big, a red round stamp with a white
  // cross: the car is not OK. Its pair "goedgekeurd" is the same car with a green tick.
  'w.afgekeurd': () => (
    <g>
      <Ground cx={48} cy={104} rx={44} ry={4} />
      <g transform="translate(46 94) scale(0.86)">
        <Car body={PAL.red} />
      </g>
      <Cross x={86} y={36} r={24} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
