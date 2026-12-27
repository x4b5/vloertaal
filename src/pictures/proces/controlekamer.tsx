import { bedienpost } from '../echt/aantafel';
import { operator } from '../echt/achter';
import type { JSX } from 'react';
import { Ground } from '../kit';

export default {
  // "de controlekamer": the control room — a wall of three screens (a line graph, two tanks joined by a pipe,
  // bars) over a long desk with a keyboard; one operator in a blue shirt sits in a dark chair with his back
  // to us, watching them.
  'w.controlekamer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {bedienpost()}
      {operator()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
