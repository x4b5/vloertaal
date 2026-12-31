import { trouwringen } from '../echt/slotronde';
import type { JSX } from 'react';
import { Sparkle, PAL } from '../kit';

const heart = (x: number, y: number, r: number) =>
  `M${x} ${y + r}C${x - r * 1.6} ${y - r * 0.1} ${x - r * 1.1} ${y - r * 1.4} ${x} ${y - r * 0.55}C${x + r * 1.1} ${y - r * 1.4} ${x + r * 1.6} ${y - r * 0.1} ${x} ${y + r}Z`;

export default {
  // "de bruiloft": the wedding — two gold wedding rings linked together, a red heart above them and sparkles.
  'w.bruiloft': () => (
    <g>
      {trouwringen()}
      <path d={heart(60, 30, 13)} fill={PAL.red} />
      <path d="M50 24Q52 20 56 21" stroke={PAL.white} strokeWidth="2.6" fill="none" strokeLinecap="round" opacity=".6" />
      <Sparkle x={22} y={34} r={7} />
      <Sparkle x={100} y={36} r={6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
