import { MuntStapel } from '../echt/vast';
import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { Clock } from '../kitMeer';


export default {
  // "het minimumloon": the minimum wage — the clock of "het uurloon" (one hour of work) and a stack of
  // coins standing on a thick floor bar: the pay for an hour never goes under this floor. A memory picture ('hook').
  'w.minimumloon': () => (
    <g>
      <Clock cx={36} cy={42} r={24} hour={1} minute={0} />
      <MuntStapel cx={82} base={92} n={6} rx={18} />
      {/* The floor: a thick steel bar (light enough to read on the dark card too) */}
      <rect x="10" y="94" width="100" height="14" rx="3" fill={PAL.steelDark} />
      <rect x="10" y="91" width="100" height="14" rx="3" fill={PAL.steel} />
      <Shine d="M15 94.6H60" color={PAL.silver} width={2.4} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
