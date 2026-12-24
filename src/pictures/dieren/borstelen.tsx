import type { JSX } from 'react';
import { Ground, Hand, PAL, SKIN } from '../kit';
import { Hond } from '../echt/dieren';

export default {
  // "borstelen": to brush — a hand draws a pet brush (a wooden back, a row of metal pins) flat along
  // the brown dog's back towards its tail; a few loose hairs caught in its pins.
  'w.borstelen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={36} ry={4} />
      <Hond x={58} y={104} s={0.82} flip rustig />
      {/* The brush flat on the back: the pins, the wooden back, the handle, the hand round it */}
      <path d="M47 55V61.6M51 55V62M55 55V62.2M59 55V62.2M63 55V62M67 55V61.6" stroke={PAL.steelDark} strokeWidth="1.6" />
      {/* Loose hairs caught in the pins */}
      <path d="M46 61.4Q49 58.6 52 61.2M58 61.4Q61 58.6 64 61.2" fill="none" stroke={PAL.brown} strokeWidth="1.4" />
      <rect x="43" y="45" width="28" height="11" rx="1.6" fill={PAL.wood} />
      <rect x="43" y="53" width="28" height="3" rx="1" fill={PAL.woodShade} />
      <path d="M69 49L93 44.4" stroke={PAL.woodShade} strokeWidth="6" />
      {/* The kit's gripping hand from above (5 December 2026), the handle showing on both sides */}
      <Hand pose="grip" x={81.5} y={38.7} rotate={169.2} scale={0.52} skin={SKIN.jada} sleeve={[PAL.blue, PAL.blueShade]} arm={80} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
