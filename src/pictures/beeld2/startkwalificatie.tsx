import type { JSX } from 'react';
import { Box, Ground, PAL, Shine } from '../kit';
import { HardHat } from '../gear';

/** The rolled diploma of "het diploma" (group13), without the cap: a paper roll with a red ribbon. */
function Scroll() {
  return (
    <g>
      <rect x="16" y="70" width="92" height="22" rx="11" fill={PAL.paperShade} />
      <rect x="16" y="68" width="92" height="22" rx="11" fill={PAL.paper} />
      <rect x="16" y="82" width="92" height="8" rx="4" fill={PAL.paperShade} />
      <ellipse cx="104" cy="79" rx="6" ry="11" fill={PAL.mist} />
      <ellipse cx="104" cy="79" rx="2.6" ry="5" fill={PAL.steel} />
      <rect x="56" y="66" width="10" height="26" fill={PAL.red} />
      <path d="M60 90L52 106L58 103L61 108L64 92Z" fill={PAL.redShade} />
      <path d="M62 90L70 104L64 102L62 108Z" fill={PAL.red} />
    </g>
  );
}

export default {
  // "de startkwalificatie": the basic qualification (a diploma at mbo level 2 or higher) — the
  // diploma roll of "het diploma" with the hard hat on it, before an open door with the light of
  // the work floor behind it (a box on the floor): with this diploma you can start work. A memory
  // picture ('hook'): the gloss says what it is.
  'w.startkwalificatie': () => (
    <g strokeLinejoin="round">
      <Ground cx={58} cy={106} rx={52} ry={4} />
      {/* The open door: the frame, the bright work floor behind it, the door leaf swung out */}
      <rect x="62" y="16" width="46" height="90" rx="2" fill={PAL.slate} />
      <rect x="67" y="21" width="36" height="85" fill={PAL.yellowShine} />
      <rect x="67" y="88" width="36" height="18" fill={PAL.yellowLight} />
      <Box x={76} y={74} w={18} h={16} depth={6} />
      <path d="M67 21L54 14V110L67 106Z" fill={PAL.blue} />
      <path d="M54 14L57 15.6V108.8L54 110Z" fill={PAL.blueShade} />
      <circle cx="61" cy="62" r="2.4" fill={PAL.steel} />
      {/* The diploma roll, lying in front, the hard hat on it */}
      <g transform="translate(4 52) scale(0.56)">
        <Scroll />
      </g>
      <HardHat x={33} y={86} s={0.4} worn />
      <Shine d="M70 26V40" width={2.6} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
