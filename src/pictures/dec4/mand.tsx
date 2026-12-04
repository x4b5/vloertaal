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
      {/* The basket: the inside seen over the rim, the woven body, the rim */}
      <ellipse cx="60" cy="24" rx="40" ry="9" fill={PAL.woodShade} />
      <path d="M20 24L30 64Q31 68 36 68H84Q89 68 90 64L100 24Q60 36 20 24Z" fill={PAL.wood} />
      <path d="M86 26.4L100 24L90 64Q89 68 84 68H80Z" fill={PAL.woodShade} />
      {/* The weave: rows across and the stakes down */}
      <path d="M23 36Q60 46 97 36M26 48Q60 57 94 48M29 59Q60 67 91 59" fill="none" stroke={PAL.woodShade} strokeWidth="1.8" />
      <path d="M36 30L42 68M50 33L52 68M60 34V68M70 33L68 68M84 30L78 68" stroke={PAL.woodShade} strokeWidth="1.4" opacity=".7" />
      <path d="M20 24Q60 36 100 24" fill="none" stroke={PAL.cardLight} strokeWidth="4" />
      <path d="M22.6 21.4Q60 12 97.4 21.4" fill="none" stroke={PAL.wood} strokeWidth="2.4" />
      {/* The hole in the bottom: the torn edge, the broken twigs sticking out */}
      <path d="M44 68L48 63L54 66L60 61L66 66L72 62L76 68Z" fill={PAL.brown} />
      <path d="M46 68L42 76M58 67L57 75M72 68L77 75" stroke={PAL.woodShade} strokeWidth="2.4" />
      {/* Falling */}
      <path d="M32 78V92M88 76V90" stroke={PAL.line} strokeWidth="3.2" opacity=".75" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
