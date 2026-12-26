import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Car } from './parts';

export default {
  // "afgekeurd": failed — the red car of "de APK" and beside it, big, a red round stamp with a white
  // cross: the car is not OK. Its pair "goedgekeurd" is the same car with a green tick.
  'w.afgekeurd': () => (
    <g>
      <Ground cx={58} cy={107} rx={54} ry={5} />
      <g transform="translate(56 96) scale(1.12)">
        <Car body={PAL.red} />
      </g>
      <Cross x={94} y={28} r={19} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
