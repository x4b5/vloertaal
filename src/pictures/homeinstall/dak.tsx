import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "het dak": the roof — a house seen from the side whose big sloping roof of red tiles (rows of tiles,
  // the ridge on top) fills most of the card, with a brick chimney; below it the low white wall with a
  // window and the door.
  'w.dak': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={48} ry={4} />
      {/* The wall, the window and the door */}
      <rect x="18" y="70" width="84" height="36" fill={PAL.paper} />
      <rect x="88" y="70" width="14" height="36" fill={PAL.paperShade} />
      <rect x="28" y="78" width="20" height="16" rx="1" fill={PAL.ice} stroke={PAL.steel} strokeWidth="2" />
      <rect x="62" y="80" width="14" height="26" rx="1" fill={PAL.wood} />
      {/* The chimney */}
      <rect x="78" y="14" width="12" height="26" fill={PAL.clayShade} />
      <rect x="76" y="12" width="16" height="5" rx="1" fill={PAL.slate} />
      {/* The roof: tiles in rows, the ridge, the eaves */}
      <path d="M6 76L30 28H90L114 76Z" fill={PAL.clay} />
      <path d="M90 28L114 76H102L84 28Z" fill={PAL.clayShade} opacity=".7" />
      <path d="M25 38H95M20 48H100M15 58H105M10 68H110" stroke={PAL.clayShade} strokeWidth="2.6" />
      <path d="M28 28H92" stroke={PAL.slate} strokeWidth="5" />
      <path d="M4 77H116" stroke={PAL.clayShade} strokeWidth="4" />
      <Shine d="M24 40L30 32" width={3} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
