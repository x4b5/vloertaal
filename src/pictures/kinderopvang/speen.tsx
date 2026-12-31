import type { JSX } from 'react';
import { PAL, SKIN, Shine } from '../kit';
import { ChildBust } from '../child';

export default {
  // "de speen": the dummy, the pacifier — a baby (child.tsx) with a dummy in its mouth: the round sky blue
  // shield over its mouth with its two air holes, the button and the yellow ring to hold it by.
  'w.speen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ChildBust x={60} y={118} scale={0.86} age="baby" skin={SKIN.bram} hair="baby" tone="blond" expr="pleased" shirt={[PAL.yellow, PAL.yellowShade]} />
      {/* The dummy, half as wide as the face */}
      <g transform="translate(60 80) scale(.66) translate(-60 -79)">
      <ellipse cx="60" cy="79" rx="15" ry="9.4" fill={PAL.skyShade} />
      <ellipse cx="60" cy="78" rx="15" ry="9" fill={PAL.sky} />
      <circle cx="50" cy="78" r="1.8" fill={PAL.skyShade} />
      <circle cx="70" cy="78" r="1.8" fill={PAL.skyShade} />
      <circle cx="60" cy="79" r="4.6" fill={PAL.ice} />
      <circle cx="60" cy="89" r="7" fill="none" stroke={PAL.yellowShade} strokeWidth="4.4" />
      <circle cx="60" cy="88" r="7" fill="none" stroke={PAL.yellow} strokeWidth="3.6" />
      <Shine d="M50 73Q54 71 58 71" width={2} opacity={0.7} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
