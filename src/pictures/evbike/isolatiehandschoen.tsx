import type { JSX } from 'react';
import { Ground } from '../kit';
import { Glove } from '../gear';

export default {
  // "de isolatiehandschoenen": the insulating gloves — a pair of thick red rubber gloves for high-voltage
  // work, the work glove's hand of the gear (kind "rubber"): smooth rubber, a long flared gauntlet, and on
  // each cuff a yellow label with a black lightning bolt.
  'w.isolatiehandschoen': () => (
    <g>
      <Ground cx={60} cy={106} rx={44} ry={4} />
      <Glove x={40} y={78} s={0.86} rotate={-8} kind="rubber" />
      <Glove x={82} y={76} s={0.86} rotate={8} kind="rubber" mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
