import { MuntStapel } from '../echt/vast';
import type { JSX } from 'react';
import { ondergrens } from '../echt/eenentwintigste';
import { Clock } from '../kitMeer';


export default {
  // "het minimumloon": the minimum wage — the clock of "het uurloon" (one hour of work) and a stack of
  // coins standing on a thick floor bar: the pay for an hour never goes under this floor. A memory picture ('hook').
  'w.minimumloon': () => (
    <g>
      {/* The floor it cannot go below: a thick steel bar */}
      {ondergrens()}
      <Clock cx={36} cy={42} r={24} hour={1} minute={0} />
      <MuntStapel cx={82} base={92} n={6} rx={18} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
