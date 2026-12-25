import { bed, onkruid } from '../echt/werktuig';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Hand, Move, PAL } from '../kit';

export default {
  // "wieden": to weed (to pull out weeds) — a hand pulls a weed up out of the soil, its pale roots hanging
  // under the fist, the empty hole left in the soil, a blue arrow up.
  // Three rounds on the intro card: the hand pulls the weed up out of the soil (work you do again and again).
  'w.wieden': () => (
    <g strokeLinejoin="round">
      {bed()}
      <Arrow from={[14, 84]} to={[14, 34]} color={PAL.sky} width={8} head={13} />
      <Move kind="from" dy={24}>
        {onkruid()}
        {/* The fist round the stem (5 December 2026, pose "grip"), the sleeve off to the right */}
        <Hand pose="grip" x={63.2} y={60} rotate={-90} scale={0.75} skin={['#b47b55', '#976244']} sleeve={['#357646', '#2a5e38']} arm={92} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
