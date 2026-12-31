import { dagraam } from '../echt/figspul4';
import { LyingHead, SideBed } from '../bed';
import { Zon } from '../echt/vast';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';

export default {
  // "zich verslapen": to oversleep — Jada still asleep in bed, her head on the pillow, the blanket
  // up, while through the window the sun already stands high in a blue sky (not the moon of
  // "slapen"). No alarm clock: that is "de wekker" of the same lesson.
  'w.verslapen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The window: frame, sill, the day sky, the sun high up */}
      {dagraam()}
      <Zon x={93} y={28} r={7} />
      {/* The alarm clock rings, long past the time */}
      <Clock cx={29} cy={32} r={15} hour={10} minute={0} bells rim={PAL.red} rimShade={PAL.redShade} />
      <SideBed blanket={[PAL.white, PAL.sky, PAL.skyShade]} head={<LyingHead who="jada" emotion="rest" />} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
