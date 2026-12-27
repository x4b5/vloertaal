import { Armen, Romp } from '../echt/tafelmens';
import { leuning, mokWit, tafelvlak } from '../echt/aantafel';
import { Bust } from '../bust';
import type { JSX } from 'react';

export default {
  // "alleen": alone — Henk sits by himself at a canteen table with his coffee, looking down; the chair on
  // the other side of the table is empty.
  'w.alleen': () => (
    <g>
      <g transform="translate(14 56) scale(0.6)">{leuning()}</g>
      <g transform="translate(106 56) scale(0.6)">{leuning()}</g>
      <g transform="translate(60 46)">{leuning()}</g>
      <Romp who="henk" x={60} y={82} scale={0.62} />
      <Bust who="henk" x={60} y={82} scale={0.62} emotion="sad" gaze={[0, 1]} tilt={4} bold />
      {tafelvlak()}
      <Armen who="henk" x={60} y={82} k={0.62} mok={mokWit()} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
