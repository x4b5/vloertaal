import { daggordijn } from '../echt/figspul4';
import { Zon } from '../echt/vast';
import type { JSX } from 'react';
import { LyingHead, SideBed } from '../bed';
import { PAL } from '../kit';

export default {
  // "overdag slapen": to sleep in the daytime (after a night shift) — Jada asleep in bed under a blue
  // blanket, a purple sleep mask over her eyes; above her the window with its dark curtains closed, the
  // bright sun shining outside, next to it.
  'w.overdagslapen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The sun outside, behind the window */}
      <Zon x={101} y={20} r={11} />
      {/* The window frame and the closed dark curtains */}
      {daggordijn()}
      <SideBed blanket={[PAL.white, PAL.sky, PAL.skyShade]} head={(
        <LyingHead who="jada" emotion="rest" over={<>
          <path d="M42.6 53Q60 49.6 79 53L78 67Q71 69.4 65 65Q56 70 44 67Z" fill={PAL.purple} />
          <path d="M47 57Q60 53.4 74 57" fill="none" stroke={PAL.purpleLight} strokeWidth="2.6" />
        </>} />
      )} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
