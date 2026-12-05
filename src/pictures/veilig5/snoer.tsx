import type { JSX } from 'react';
import { PAL } from '../kit';

/**
 * A piece of the black cord lying on the floor: a soft shadow, its lighter rim (so the black reads on
 * the dark card), then the cord with a thin sheen along its top. Drawn piece by piece, so where it crosses itself the upper piece's
 * rim lies over the lower one.
 */
const cord = (d: string) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke="#000" strokeWidth="8" opacity=".14" transform="translate(1.5 3)" />
    <path d={d} stroke={PAL.steel} strokeWidth="11" />
    <path d={d} stroke={PAL.slateDark} strokeWidth="6.6" />
    <path d={d} stroke={PAL.steelDark} strokeWidth="1.6" transform="translate(-0.6 -1.4)" />
  </g>
);

export default {
  // "het snoer": the cord — a black electric cord lying in loose loops across the floor, with its plug
  // (a ribbed grip, a round front plate and two steel pins) clearly at the end. A lighter rim round the
  // black, for the dark card.
  'w.snoer': () => (
    <g>
      {cord('M-6 82C12 70 30 68 40 74C52 82 50 98 36 98C22 98 20 82 34 78')}
      {cord('M34 78C50 74 54 54 44 46C34 38 22 46 28 56C34 64 50 64 60 60')}
      {cord('M60 60C72 54 74 72 66 80C60 88 70 96 80 90')}
      {/* The plug: strain relief, ribbed grip, round front plate, two pins */}
      <g transform="translate(78 91) rotate(-34) scale(1.12)">
        <path d="M0 -3.4L8 -5.2V5.2L0 3.4Z" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="3" paintOrder="stroke" />
        <path d="M8 -7.6Q8 -9 9.4 -9H23V9H9.4Q8 9 8 7.6Z" fill={PAL.slate} stroke={PAL.steel} strokeWidth="3" paintOrder="stroke" />
        <path d="M23 -11.4Q23 -12 24 -12H27Q28 -12 28 -11V11Q28 12 27 12H24Q23 12 23 11.4Z" fill={PAL.slate} stroke={PAL.steel} strokeWidth="3" paintOrder="stroke" />
        <path d="M13 -7V7M17.5 -7V7" stroke={PAL.slateDark} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M25.5 -10V10" stroke={PAL.slateDark} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M29 -5H38M29 5H38" stroke={PAL.steel} strokeWidth="4" strokeLinecap="round" />
        <path d="M29.5 -5.8H37" stroke={PAL.mist} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M10.5 -6.6H21" stroke={PAL.steel} strokeWidth="1.4" strokeLinecap="round" opacity=".8" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
