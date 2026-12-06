import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de radiator": the radiator — a white panel radiator (the fine vertical flutes of its front, the dark
  // grille on top) on the wall under a window and its sill, with the valve and its white thermostatic
  // knob at the bottom right.
  'w.radiator': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The window and the sill */}
      <rect x="28" y="8" width="64" height="40" rx="1.6" fill={PAL.mist} />
      <rect x="32" y="12" width="56" height="32" fill={PAL.ice} />
      <path d="M60 12V44" stroke={PAL.mist} strokeWidth="4" />
      <path d="M36 38L46 16M44 40L52 24" stroke={PAL.white} strokeWidth="2.4" opacity=".7" />
      <rect x="22" y="48" width="76" height="6" rx="1.4" fill={PAL.paperShade} />
      <rect x="22" y="48" width="76" height="3" rx="1" fill={PAL.paper} />
      {/* The radiator: depth, front with flutes, shade side, the grille on top */}
      <rect x="14" y="62" width="86" height="34" rx="2" fill={PAL.steel} transform="translate(2.4 2.6)" />
      <rect x="14" y="62" width="86" height="34" rx="2" fill={PAL.paper} />
      <path d={Array.from({ length: 13 }, (_, i) => `M${20 + i * 6.2} 68V92`).join('')} stroke={PAL.paperShade} strokeWidth="2" />
      <rect x="92" y="62" width="8" height="34" rx="1.6" fill={PAL.paperShade} />
      <rect x="14" y="62" width="86" height="5" rx="1.6" fill={PAL.steel} />
      {/* The valve, its pipe and the thermostatic knob */}
      <path d="M100 90H106V106" fill="none" stroke={PAL.steel} strokeWidth="4.4" />
      <rect x="101" y="76" width="10" height="16" rx="2.4" fill={PAL.paper} stroke={PAL.steel} strokeWidth="1.6" />
      <path d="M103 80H109M103 84H109M103 88H109" stroke={PAL.mist} strokeWidth="1.4" />
      {/* The brackets */}
      <rect x="24" y="96" width="6" height="8" fill={PAL.steelDark} />
      <rect x="84" y="96" width="6" height="8" fill={PAL.steelDark} />
      <Shine d="M18 70V90" width={2.2} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
