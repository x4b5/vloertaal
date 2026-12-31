import { ijscoupe } from '../echt/tiende';
import type { JSX } from 'react';
import { PAL } from '../kit';

/** The three courses as three dots under the dish: this one (the last) is filled. */
const courses = (n: number) => [48, 60, 72].map((x, i) => <circle key={x} cx={x} cy={106} r={i === n ? 4.6 : 3.2} fill={i === n ? PAL.orange : PAL.mist} />);

export default {
  // "het nagerecht": the dessert — a glass on a stem with three scoops of ice cream, chocolate sauce
  // that runs down and a rolled wafer; under it three dots for the three courses, the last one filled
  // orange.
  'w.nagerecht': () => (
    <g strokeLinejoin="round">
      {ijscoupe()}
      {courses(2)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
