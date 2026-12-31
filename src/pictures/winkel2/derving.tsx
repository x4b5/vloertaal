import { jampot, plankje } from '../echt/laatste';
import { rotteAppel } from '../echt/stoffen';
import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de derving": the shrink (what the shop loses: broken, old or stolen products) — what is lost, side
  // by side: a broken jar of jam with a crack and a red puddle, a brown old apple with dark spots, and an
  // empty spot on the shelf strip (a dashed outline where a tin was), under a red minus badge (lost
  // to the shop). A state: it stays still.
  'w.derving': () => (
    <g strokeLinejoin="round">
      {plankje()}
      {jampot()}
      {/* The old apple: brown, sunken, mouldy */}
      <g transform="translate(53 63) scale(0.32)">{rotteAppel()}</g>
      {/* The empty spot: a tin that is gone */}
      <rect x="90" y="64" width="20" height="30" rx="3" fill="none" stroke={PAL.line} strokeWidth="2.4" strokeDasharray="4 3.4" />
      {/* Lost: the red minus badge */}
      <circle cx="62" cy="32" r="20" fill={PAL.redShade} />
      <circle cx="62" cy="29" r="20" fill={PAL.red} />
      <path d="M51 29H73" stroke={PAL.white} strokeWidth="6" strokeLinecap="round" />
      <Shine d="M48 22Q51 14 58 12" width={2.6} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
