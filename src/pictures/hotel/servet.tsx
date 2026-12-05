import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "het servet": the napkin — a table laid for one, seen from above: a white plate in the middle, the knife
  // on its right, and on its left a white cloth napkin folded in a long strip (a blue hem at both ends, a
  // fold down its length) with the fork lying on it.
  'w.servet': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The table */}
      <rect x="6" y="14" width="108" height="92" rx="2" fill={PAL.wood} />
      <Shine d="M12 20H50" width={2} opacity={0.4} />
      {/* The plate */}
      <circle cx="70" cy="61" r="27" fill={PAL.paperShade} transform="translate(1.6 2)" />
      <circle cx="70" cy="61" r="27" fill={PAL.white} />
      <circle cx="70" cy="61" r="21" fill="none" stroke={PAL.blueLight} strokeWidth="1.8" />
      <circle cx="70" cy="61" r="15" fill={PAL.paper} />
      {/* The knife */}
      <path d="M104 30V88" stroke={PAL.slate} strokeWidth="5" opacity=".3" transform="translate(1.4 1.4)" />
      <path d="M104 62V90" stroke={PAL.slateDark} strokeWidth="5" />
      <path d="M102 62V34Q102 28 106 30V62Z" fill={PAL.steel} />
      {/* The napkin: a long folded strip, its thin edge, the fold, the hems */}
      <rect x="14" y="22" width="26" height="80" rx="2.4" fill={PAL.paperShade} transform="translate(1.6 2)" />
      <rect x="14" y="22" width="26" height="80" rx="2.4" fill={PAL.white} />
      <rect x="27" y="22" width="13" height="80" rx="2" fill={PAL.paper} />
      <path d="M27 24V100" stroke={PAL.mist} strokeWidth="1.4" />
      <path d="M16 28H38M16 96H38" stroke={PAL.sky} strokeWidth="2.4" />
      {/* The fork on it */}
      <g transform="translate(1.4 1.4)" opacity=".3">
        <path d="M27 58V94M22 30V40Q22 48 27 49Q32 48 32 40V30" fill="none" stroke={PAL.slate} strokeWidth="3.6" />
      </g>
      <path d="M27 56V94" stroke={PAL.steel} strokeWidth="4.4" />
      <path d="M22 30V40Q22 48 27 49Q32 48 32 40V30" fill="none" stroke={PAL.steel} strokeWidth="2.8" />
      <path d="M25.4 30V44M28.6 30V44" stroke={PAL.steel} strokeWidth="2.2" />
      <path d="M27 48V58" stroke={PAL.steel} strokeWidth="3.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
