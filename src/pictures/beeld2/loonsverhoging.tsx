import { MuntStapel } from '../echt/vast';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL } from '../kit';


export default {
  // "de loonsverhoging": the pay rise — two stacks of coins, the second one taller, and a green arrow up
  // from the first to the second: the pay goes up. A memory picture ('hook').
  'w.loonsverhoging': () => (
    <g>
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <MuntStapel cx={32} base={106} n={4} rx={19} />
      <MuntStapel cx={86} base={106} n={10} rx={19} />
      <CurveArrow from={[26, 60]} to={[62, 24]} bend={14} color={PAL.green} width={6} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
