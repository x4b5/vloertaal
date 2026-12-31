import type { JSX } from 'react';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';
import { HardHat } from '../gear';
import { LyingHead, SideBed } from '../bed';

export default {
  // "de rusttijd": the rest time between two shifts. Henk asleep in the bed of "slapen"; where
  // "slapen" has the moon, the alarm clock set for the next shift, and his hard hat lies ready on the
  // foot of the bed. A memory picture ('hook').
  'w.rusttijd': () => (
    <g>
      <SideBed head={<LyingHead who="henk" emotion="rest" />} />
      {/* His helmet hangs on the wall: no work now */}
      <path d="M92 17V24" stroke={PAL.woodShade} strokeWidth="4" strokeLinecap="round" />
      <HardHat x={92} y={37} s={0.36} />
      <Clock cx={52} cy={26} r={13} hour={6} minute={0} rim={PAL.red} rimShade={PAL.redShade} bells />
    </g>
  ),
} as Record<string, () => JSX.Element>;
