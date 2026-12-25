import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Hond } from '../echt/dieren';

/** A syringe along +x from its needle tip at (0, 0): needle, hub, barrel with the vaccine, flange, plunger. */
const SYRINGE = (
  <g>
    <path d="M0 0H13" stroke={PAL.steelDark} strokeWidth="1.6" />
    <rect x="12" y="-2.6" width="5" height="5.2" rx="1" fill={PAL.steel} />
    <rect x="17" y="-6" width="32" height="12" rx="1.6" fill={PAL.paper} />
    <rect x="17" y="-6" width="18" height="12" rx="1.6" fill={PAL.ice} />
    <rect x="17" y="2" width="32" height="4" rx="1.4" fill={PAL.paperShade} opacity=".8" />
    <path d="M23 -6V-2M29 -6V-2M35 -6V-2M41 -6V-2" stroke={PAL.steelDark} strokeWidth="1.3" />
    <rect x="34" y="-5" width="3" height="10" fill={PAL.slate} />
    <rect x="49" y="-10" width="3.6" height="20" rx="1" fill={PAL.steel} />
    <rect x="52.6" y="-2" width="12" height="4" fill={PAL.paperShade} />
    <rect x="64.6" y="-8" width="3.6" height="16" rx="1" fill={PAL.steelDark} />
  </g>
);

export default {
  // "de vaccinatie": the vaccination — the brown dog standing; a syringe with the vaccine at the scruff
  // of its neck; a small plaster beside it on its back.
  'w.vaccinatie': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={38} ry={4} />
      <Hond x={56} y={104} s={0.86} />
      {/* The plaster on the shoulder */}
      <g transform="rotate(-6 52 58)">
        <rect x="45" y="55" width="15" height="7" rx="1.6" fill={PAL.tape} />
        <rect x="50" y="56" width="5" height="5" rx="1" fill={PAL.cardLight} />
      </g>
      {/* The syringe, its needle at the shoulder */}
      <g transform="translate(66 55) rotate(-128) scale(0.82)">{SYRINGE}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
