import type { JSX } from 'react';
import { Ground, Move, PAL, Shine } from '../kit';

/** A wheel at (x, y): tyre, rim, hub. */
const wheel = (x: number, y: number) => (
  <g key={x}>
    <circle cx={x} cy={y} r="10" fill={PAL.tyre} />
    <circle cx={x} cy={y} r="5.2" fill={PAL.steel} />
    <circle cx={x} cy={y} r="2" fill={PAL.steelDark} />
  </g>
);

export default {
  // "de brandweer": the fire brigade (style B, 2 December 2026) — a red fire engine from the side, driving
  // to the right: the crew cab with its slanted windscreen and the blue light bar on its roof, the body
  // with silver roller shutters over the lockers (their horizontal slats), a yellow reflective band, the
  // ladder on the roof, a front bumper and three wheels. A truck with the parts of a fire engine, not a
  // box with three equal windows (which read as a bus).
  // Moves: the fire engine drives in from the left and stops where it is drawn (once).
  'w.brandweer': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={100} rx={52} ry={4} />
      <Move kind="from" dx={-40} once>
        {/* The body with its roller shutters */}
        <rect x="10" y="40" width="70" height="48" rx="1.5" fill={PAL.red} />
        <rect x="15" y="45" width="28" height="26" rx="1" fill={PAL.silver} />
        <rect x="47" y="45" width="28" height="26" rx="1" fill={PAL.silver} />
        <path d="M15 51H43M15 57H43M15 63H43M47 51H75M47 57H75M47 63H75" stroke={PAL.silverShade} strokeWidth="1.4" />
        <rect x="38" y="66" width="5" height="3" rx="0.6" fill={PAL.steelDark} />
        <rect x="70" y="66" width="5" height="3" rx="0.6" fill={PAL.steelDark} />
        {/* The crew cab: slanted windscreen, door window */}
        <path d="M80 36H100Q103 36 104.5 39L110 56V88H80Z" fill={PAL.red} />
        <path d="M91 41H100.5L105.5 57H91Z" fill={PAL.ice} />
        <rect x="82" y="41" width="7" height="16" rx="1" fill={PAL.ice} />
        <path d="M93 43H98" stroke={PAL.white} strokeWidth="2" strokeLinecap="round" opacity=".7" />
        {/* The blue light bar on the cab */}
        <rect x="84" y="31" width="18" height="5" rx="1" fill={PAL.slate} />
        <rect x="85" y="28" width="6" height="4" rx="1" fill={PAL.sky} />
        <rect x="95" y="28" width="6" height="4" rx="1" fill={PAL.sky} />
        {/* The ladder on the roof */}
        <rect x="12" y="33" width="70" height="7" rx="1" fill={PAL.mist} />
        <path d="M18 33V40M26 33V40M34 33V40M42 33V40M50 33V40M58 33V40M66 33V40M74 33V40" stroke={PAL.steel} strokeWidth="2.2" />
        {/* The yellow reflective band, the shade along the bottom, the bumper */}
        <rect x="10" y="74" width="100" height="5" fill={PAL.yellow} />
        <rect x="10" y="80" width="100" height="8" rx="1" fill={PAL.redShade} />
        <rect x="104" y="80" width="8" height="8" rx="1" fill={PAL.slate} />
        <rect x="106" y="66" width="4" height="5" rx="1" fill={PAL.yellowLight} />
        <Shine d="M14 43H34" width={2.4} opacity={0.5} />
        {[28, 50, 96].map((x) => wheel(x, 90))}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
