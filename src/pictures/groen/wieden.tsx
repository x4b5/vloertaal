import { Langs } from '../film';
import { bed, onkruid } from '../echt/werktuig';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Hand, PAL } from '../kit';

export default {
  // "wieden": to weed (to pull out weeds) — a hand pulls a weed up out of the soil, its pale roots hanging
  // under the fist, the empty hole left in the soil, a blue arrow up.
  // Three rounds on the intro card: the hand pulls the weed up out of the soil (work you do again and again).
  'w.wieden': () => (
    <g strokeLinejoin="round">
      {bed()}
      <Arrow from={[14, 84]} to={[14, 34]} color={PAL.sky} width={8} head={13} />
      <Langs ms={3000} at={[60, 92]} weg={[[0, 0, 24], [0.16, -2, 20, -5], [0.32, 2, 23, 5], [0.48, -2, 19, -5], [0.62, 0, 21, 2]]}>
        {onkruid()}
        {/* The fist round the stem (5 December 2026, pose "grip"), the sleeve off to the right */}
        <Hand pose="grip" x={63.2} y={60} rotate={-90} scale={0.75} skin={['#b47b55', '#976244']} sleeve={['#357646', '#2a5e38']} arm={92} />
      </Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
