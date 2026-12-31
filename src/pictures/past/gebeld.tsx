import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL, Shine } from '../kit';

export default {
  // "gebeld": called — a phone whose call is over: on the screen the green handset with an arrow
  // going out (a call made), grey lines under it, no ringing lines (that is "bellen"); a tick badge
  // on the corner: done.
  'w.gebeld': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The phone: depth edge, body, screen, speaker */}
      <rect x="28" y="12" width="50" height="94" rx="7" fill={PAL.slateDark} transform="translate(2.5 3)" />
      <rect x="28" y="12" width="50" height="94" rx="7" fill={PAL.slate} />
      <rect x="32" y="20" width="42" height="78" rx="3" fill="#e3f5ff" />
      <rect x="48" y="14.6" width="10" height="2.4" rx="1.2" fill={PAL.slateDark} />
      {/* The green handset */}
      <circle cx="53" cy="44" r="14" fill={PAL.ok} />
      <g transform="translate(53 45) rotate(-45) scale(1.3)">
        <path d="M-6 -3Q0 3 6 -3" fill="none" stroke={PAL.white} strokeWidth="3" />
        <rect x="-9" y="-6" width="5.4" height="6" rx="1.6" fill={PAL.white} transform="rotate(30 -6 -3)" />
        <rect x="3.6" y="-6" width="5.4" height="6" rx="1.6" fill={PAL.white} transform="rotate(-30 6 -3)" />
      </g>
      {/* The arrow going out: a call made */}
      <path d="M64 34L71 27M66 26.4H71.6V32" fill="none" stroke={PAL.ok} strokeWidth="3" />
      {/* Grey lines: who, how long */}
      <path d="M39 68H67M39 77H60" stroke={PAL.line} strokeWidth="3.2" />
      <Shine d="M31 24V40" width={2.4} opacity={0.4} />
      {/* Done */}
      <Tick x={82} y={88} r={17} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
