import type { JSX } from 'react';
import { Box, Ground, PAL, Shine } from '../kit';

/** A trolley wheel seen from the side: a dark tyre with a lighter rim, a steel hub. */
const Wheel = ({ cx, cy }: { cx: number; cy: number }) => (
  <g>
    <circle cx={cx} cy={cy} r="6.6" fill={PAL.tyre} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
    <circle cx={cx} cy={cy} r="2.6" fill={PAL.steel} />
  </g>
);

export default {
  // "het hulpmiddel": the aid — a lifting trolley (a scissor-lift table on wheels with a push
  // handle) carrying a heavy box: the trolley does the heavy work, nobody lifts.
  'w.hulpmiddel': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={46} ry={3.5} />
      {/* The push handle: a steel tube going up at the back, with a black grip */}
      <path d="M27 90L20 38" stroke={PAL.steelDark} strokeWidth="5" />
      <path d="M27 90L20 38" stroke={PAL.steel} strokeWidth="2.6" />
      <path d="M20.2 38.6L18.4 26" stroke={PAL.slateDark} strokeWidth="6.4" />
      <path d="M20.2 38.6L18.4 26" stroke={PAL.slate} strokeWidth="3.6" />
      {/* The scissors between the base and the table, with the pivot and the hydraulic ram */}
      <path d="M38 88L82 66M38 66L82 88" stroke={PAL.steelDark} strokeWidth="5.4" />
      <path d="M38 88L82 66M38 66L82 88" stroke={PAL.steel} strokeWidth="3" />
      <path d="M46 88L57 78" stroke={PAL.slate} strokeWidth="4.4" />
      <circle cx="60" cy="77" r="3" fill={PAL.steelDark} />
      {/* The base frame and its wheels */}
      <rect x="25" y="87" width="70" height="6" rx="1.4" fill={PAL.blue} />
      <rect x="25" y="91" width="70" height="2.4" rx="1" fill={PAL.blueShade} />
      <Wheel cx={33} cy={97.6} />
      <Wheel cx={87} cy={97.6} />
      {/* The table top, raised */}
      <rect x="27" y="60" width="68" height="6.4" rx="1.4" fill={PAL.blue} />
      <rect x="27" y="64" width="68" height="2.4" rx="1" fill={PAL.blueShade} />
      <Shine d="M30 61.8H62" color={PAL.blueLight} width={1.6} opacity={0.9} />
      {/* The heavy box on it */}
      <Box x={36} y={30} w={42} h={30} depth={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
