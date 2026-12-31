import { mand } from '../echt/stoffen';
import type { JSX } from 'react';
import { PAL, limb } from '../kit';

/** A work shoe, heel at (x, y), toe to the right (as the shoes of Figure). */
const shoe = (x: number, y: number, rot: number) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <path d={`M${x - 5} ${y - 3}H${x + 4}Q${x + 13} ${y - 2} ${x + 13.4} ${y + 3}V${y + 4}H${x - 5}Z`} fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
    <rect x={x - 5.2} y={y + 3.4} width="18.8" height="2.6" rx=".8" fill={PAL.slateDark} />
  </g>
);

export default {
  // "door de mand vallen" (literally: to fall through the basket): to be found out — a wicker basket
  // with a hole torn in its bottom, broken twigs round it, and a pair of legs in work trousers and
  // shoes falling through it.
  'w.mand': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The legs falling out of the hole, kicking */}
      <path d={limb([54, 60], [46, 92], 10.6, 8)} fill={PAL.navyShade} stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke" />
      <path d={limb([66, 60], [74, 90], 10.6, 8)} fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.6" paintOrder="stroke" />
      {shoe(45, 92, 20)}
      {shoe(73, 90, -16)}
      {/* The basket */}
      <g transform="translate(6 6) scale(0.9)">{mand()}</g>

      {/* The hole in the bottom: the torn edge, the broken twigs sticking out */}
      <path d="M38 72L43 66L50 70L57 64L64 70L71 65L80 72Q60 82 38 72Z" fill={PAL.brown} />
      <path d="M42 74L36 84M58 77L57 86M76 74L82 83" stroke={PAL.woodShade} strokeWidth="2.4" />
      {/* Falling */}
      <path d="M32 78V92M88 76V90" stroke={PAL.line} strokeWidth="3.2" opacity=".75" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
