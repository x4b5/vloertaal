import { MuntStapel } from '../echt/vast';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { glow } from './lening';

export default {
  // "de rente": the interest — two stacks of coins: on the left what you got, on the right what goes
  // back, which is the same stack with one coin more on top, in the yellow glow of "what is meant": that
  // extra coin is the interest. A memory picture ('hook').
  'w.rente': () => (
    <g>
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <CurveArrow from={[32, 46]} to={[78, 36]} bend={14} color={PAL.sky} width={6} head={10} />
      {glow(86, 57, 26, 15)}
      <MuntStapel cx={32} base={106} n={5} rx={16} />
      <MuntStapel cx={86} base={106} n={6} rx={16} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
