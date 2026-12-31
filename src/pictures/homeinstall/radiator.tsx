import { radiatorpaneel } from '../echt/slotronde2';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "de radiator": the radiator — a white panel radiator (the fine vertical flutes of its front, the dark
  // grille on top) on the wall under a window and its sill, with the valve and its white thermostatic
  // knob at the bottom right.
  'w.radiator': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The wall, the skirting board and the floor */}
      <path d="M4 4H116V98H4Z" fill="#f1ece0" /><path d="M4 98H116V103H4Z" fill={PAL.white} /><path d="M4 103H116L118 114H2Z" fill={PAL.wood} />
      {/* The window and the sill */}
      <rect x="28" y="8" width="64" height="40" rx="1.6" fill={PAL.mist} />
      <rect x="32" y="12" width="56" height="32" fill={PAL.ice} />
      <path d="M60 12V44" stroke={PAL.mist} strokeWidth="4" />
      <path d="M36 38L46 16M44 40L52 24" stroke={PAL.white} strokeWidth="2.4" opacity=".7" />
      <rect x="22" y="48" width="76" height="6" rx="1.4" fill={PAL.paperShade} />
      <rect x="22" y="48" width="76" height="3" rx="1" fill={PAL.paper} />
      {/* The radiator: depth, front with flutes, shade side, the grille on top */}
      {radiatorpaneel()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
