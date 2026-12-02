import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "het huisnummer": the house number (style B, 2 December 2026) — the front of a house: brick wall under
  // the edge of the roof and its gutter, the front door with a letterbox and a door handle, and next to
  // the door the blue enamel number plate with a white rim, as on Dutch houses. The number is two white
  // blocks (no digits). Until then a white plate with two dark slots, which looked like a wall socket.
  'w.huisnummer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The brick wall */}
      <rect x="10" y="22" width="100" height="88" rx="1.5" fill={PAL.clay} />
      <path d="M92 22H108Q110 22 110 24V110H92Z" fill={PAL.clayShade} />
      <path d="M10 38H110M10 54H110M10 70H110M10 86H110M10 102H110M64 22V38M88 38V54M64 54V70M88 70V86M64 86V102M88 102V110M40 38V54" stroke={PAL.clayShade} strokeWidth="1.6" />
      {/* The edge of the roof and the gutter */}
      <path d="M4 22L18 8H102L116 22Z" fill={PAL.slate} />
      <rect x="4" y="20" width="112" height="6" rx="1" fill={PAL.steelDark} />
      {/* The front door in its frame: a window, the letterbox and the handle */}
      <rect x="14" y="40" width="36" height="70" rx="1" fill={PAL.paper} />
      <rect x="18" y="44" width="28" height="66" rx="1" fill={PAL.blueShade} />
      <rect x="21" y="48" width="22" height="18" rx="1" fill={PAL.ice} opacity=".8" />
      <rect x="24" y="78" width="16" height="4" rx="1" fill={PAL.yellowShade} />
      <rect x="38" y="88" width="5" height="3" rx="1" fill={PAL.yellow} />
      {/* The number plate: blue enamel, a white rim, two white number blocks */}
      <rect x="58" y="47" width="40" height="28" rx="3" fill={PAL.navyShade} transform="translate(0 3)" />
      <rect x="58" y="47" width="40" height="28" rx="3" fill={PAL.blue} />
      <rect x="61" y="50" width="34" height="22" rx="2" fill="none" stroke={PAL.white} strokeWidth="2" />
      <rect x="67" y="54" width="9" height="14" rx="1.5" fill={PAL.white} />
      <rect x="80" y="54" width="9" height="14" rx="1.5" fill={PAL.white} />
      <Shine d="M63 58V53H68" width={2} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
