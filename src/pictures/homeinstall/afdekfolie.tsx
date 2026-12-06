import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de afdekfolie": the protective sheet — a blue sofa under a clear light-blue plastic sheet that covers
  // its back, seat and arm and runs down onto the wooden floor, where it comes from a roll of the same
  // plastic lying on the floor on the left (its cardboard core showing at the end).
  'w.afdekfolie': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The floor */}
      <rect x="4" y="92" width="112" height="16" rx="1.6" fill={PAL.wood} />
      <path d="M4 100H116" stroke={PAL.woodShade} strokeWidth="1.6" />
      {/* The sofa: back, seat, the two arms, legs */}
      <rect x="54" y="44" width="58" height="30" rx="3" fill={PAL.blueShade} />
      <rect x="54" y="66" width="58" height="20" rx="2" fill={PAL.blue} />
      <rect x="48" y="58" width="11" height="30" rx="3" fill={PAL.blue} />
      <rect x="106" y="58" width="10" height="30" rx="3" fill={PAL.blueShade} />
      <rect x="54" y="88" width="4" height="5" fill={PAL.slate} />
      <rect x="108" y="88" width="4" height="5" fill={PAL.slate} />
      {/* The sheet over it, down to the floor and over to the roll */}
      <path d="M44 96L46 56Q46 40 56 40H110Q118 40 118 50V94Q100 98 80 96Q60 100 44 96Z" fill={PAL.ice} opacity=".62" />
      <path d="M44 96L46 56Q46 40 56 40H110Q118 40 118 50V94" fill="none" stroke={PAL.blueLight} strokeWidth="2.4" />
      <path d="M62 44Q66 60 62 76M86 44Q90 62 84 94M104 44Q106 60 102 92" fill="none" stroke={PAL.white} strokeWidth="1.8" opacity=".8" />
      <path d="M26 92H50L48 98H26Z" fill={PAL.ice} opacity=".7" />
      {/* The roll lying on the floor: its body and its end with the core */}
      <rect x="10" y="78" width="26" height="18" fill={PAL.ice} />
      <path d="M16 78V96M24 78V96" stroke={PAL.blueLight} strokeWidth="1.6" />
      <ellipse cx="36" cy="87" rx="5" ry="9" fill={PAL.blueLight} />
      <ellipse cx="10" cy="87" rx="5" ry="9" fill={PAL.ice} stroke={PAL.blueLight} strokeWidth="1.6" />
      <ellipse cx="10" cy="87" rx="2.2" ry="4" fill={PAL.card} />
      <Shine d="M14 81H32" width={2} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
