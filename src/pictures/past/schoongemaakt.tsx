import type { JSX } from 'react';
import { PAL, Shade, Shine, Sparkle } from '../kit';

export default {
  // "schoongemaakt": cleaned — a tiled floor that shines (light streaks, sparkles), with the mop
  // standing in its yellow bucket at the back: the work is done (not "de dweil", where the mop wipes).
  'w.schoongemaakt': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The floor in perspective: a depth edge, the tiles, their joints */}
      <path d="M24 58H96L114 106H6Z" fill={PAL.sky} transform="translate(0 3)" />
      <path d="M24 58H96L114 106H6Z" fill={PAL.ice} />
      <path d="M17.6 76H102.4M11 94H109M48 58L42 106M72 58L78 106" stroke={PAL.white} strokeWidth="1.6" opacity=".8" />
      {/* The shine on the floor: light streaks */}
      <path d="M30 98L46 66M40 100L52 76" stroke={PAL.white} strokeWidth="4.4" opacity=".85" />
      {/* The mop bucket at the back right, the mop standing in it */}
      <g transform="translate(78 72)">
        <path d="M-6 -60L4 -30" stroke={PAL.wood} strokeWidth="4.4" />
        <path d="M-6 -60L-4 -54" stroke={PAL.slate} strokeWidth="5" />
        <circle cx="0" cy="2" r="3" fill={PAL.slate} />
        <circle cx="24" cy="2" r="3" fill={PAL.slate} />
        <Shade color={PAL.yellowShade} opacity={1} at={[32, -12, 9, 22]}>
          <path d="M-3 -26H29L26 -2Q26 0 24 0H2Q0 0 0 -2Z" fill={PAL.yellow} />
        </Shade>
        <rect x="-5" y="-30" width="36" height="5.4" rx="1.4" fill={PAL.yellowShade} />
        {/* The mop's strands hanging over the rim */}
        <path d="M0 -31Q3 -34 6 -30M5 -31Q8 -35 11 -31" stroke={PAL.mist} strokeWidth="3.2" fill="none" />
        <path d="M1 -25V-20M5 -25V-18M9 -25V-21" stroke={PAL.mist} strokeWidth="3" />
        <Shine d="M2 -20V-6" color={PAL.yellowShine} opacity={0.8} width={2.6} />
      </g>
      <Sparkle x={26} y={50} r={9} />
      <Sparkle x={64} y={92} r={8} color={PAL.white} />
      <Sparkle x={86} y={98} r={5} color={PAL.yellow} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
