import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "de restjes": the leftovers — round 8, 5 December 2026: a white plate seen a little from above with
  // what was left of a meal on it: half a potato, a crust of bread, a smear of brown sauce and a few peas;
  // beside it a small plastic tub with a lid, to keep them in. Before, bits on a steel table: it read as
  // a paint palette.
  'w.restjes': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The plate */}
      <ellipse cx="50" cy="74" rx="46" ry="24" fill={PAL.mist} />
      <ellipse cx="50" cy="72" rx="46" ry="24" fill={PAL.white} stroke={PAL.steel} strokeWidth="1.6" />
      <ellipse cx="50" cy="72" rx="32" ry="15" fill="none" stroke={PAL.paperShade} strokeWidth="2" />
      {/* The sauce */}
      <path d="M30 76Q34 66 46 68Q58 70 56 78Q52 86 40 84Q28 82 30 76Z" fill={PAL.brown} opacity=".85" />
      {/* Half a potato, its cut face up */}
      <Shade color={PAL.cardShade} opacity={1} at={[78, 70, 8, 16]}>
        <path d="M54 66Q56 54 68 54Q80 54 82 66Q80 74 68 74Q56 74 54 66Z" fill={PAL.card} />
      </Shade>
      <ellipse cx="68" cy="64" rx="11" ry="6" fill={PAL.yellowLight} />
      {/* The crust of bread */}
      <path d="M22 62Q26 54 36 56L40 60Q30 60 26 66Z" fill={PAL.cardDark} />
      {/* A few peas */}
      <g fill={PAL.leaf}>
        <circle cx="62" cy="82" r="2.6" />
        <circle cx="68" cy="84" r="2.6" />
        <circle cx="74" cy="80" r="2.6" />
      </g>
      {/* The small tub with its lid beside the plate */}
      <path d="M92 40H116L114 62H94Z" fill={PAL.ice} stroke={PAL.sky} strokeWidth="1.6" />
      <rect x="90" y="32" width="28" height="7" rx="1.6" fill={PAL.sky} />
      <Shine d="M96 44V56" width={2.2} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
