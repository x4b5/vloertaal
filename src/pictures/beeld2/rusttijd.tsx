import type { JSX } from 'react';
import { Clock, PAL } from '../kit';
import { HardHat } from '../gear';
import { LyingHead, SideBed } from '../bed';

export default {
  // "de rusttijd": the rest time between two shifts. Henk asleep in the bed of "slapen"; where
  // "slapen" has the moon, the alarm clock set for the next shift, and his hard hat lies ready on the
  // foot of the bed. A memory picture ('hook').
  'w.rusttijd': () => (
    <g>
      <SideBed head={<LyingHead who="henk" emotion="rest" />}>
        <HardHat x={88} y={62} s={0.3} worn />
      </SideBed>
      <Clock cx={62} cy={26} r={13} hour={6} minute={0} rim={PAL.red} rimShade={PAL.redShade} bells />
    </g>
  ),
} as Record<string, () => JSX.Element>;
