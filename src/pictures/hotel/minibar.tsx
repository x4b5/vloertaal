import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** A small bottle standing at (x, base). */
const bottle = (x: number, base: number, h: number, glass: string, cap: string) => (
  <g>
    <path d={`M${x - 4} ${base}V${base - h * 0.6}Q${x - 4} ${base - h * 0.72} ${x - 1.8} ${base - h * 0.8}V${base - h}H${x + 1.8}V${base - h * 0.8}Q${x + 4} ${base - h * 0.72} ${x + 4} ${base - h * 0.6}V${base}Z`} fill={glass} />
    <rect x={x - 2.2} y={base - h - 2.4} width="4.4" height="3" rx=".8" fill={cap} />
  </g>
);

export default {
  // "de minibar": the minibar — a small dark hotel fridge with its door open: lit inside, a wire shelf
  // with small bottles, a red can and a water bottle; small bottles in the rack on the inside of the door.
  'w.minibar': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={46} ry={4} />
      {/* The cabinet: dark, with a lighter rim for the dark card */}
      <rect x="16" y="34" width="60" height="70" rx="2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
      {/* The lit inside */}
      <rect x="21" y="39" width="50" height="60" rx="1" fill={PAL.paper} />
      <rect x="21" y="39" width="50" height="5" fill={PAL.white} />
      <rect x="62" y="39" width="9" height="60" fill={PAL.paperShade} />
      {/* The upper shelf: small bottles */}
      {bottle(29, 68, 22, PAL.green, PAL.brass)}
      {bottle(39, 68, 20, PAL.cardDark, PAL.slate)}
      {bottle(49, 68, 22, PAL.ice, PAL.sky)}
      {bottle(59, 68, 18, PAL.clay, PAL.brass)}
      <path d="M21 69H71" stroke={PAL.steel} strokeWidth="2.4" />
      {/* The lower shelf: a can and a water bottle */}
      <rect x="27" y="80" width="12" height="19" rx="1.5" fill={PAL.red} />
      <rect x="35" y="80" width="4" height="19" fill={PAL.redShade} />
      <rect x="27" y="80" width="12" height="2" fill={PAL.mist} />
      <path d="M31 86H35" stroke={PAL.white} strokeWidth="2" />
      <path d="M48 99V82Q48 78 51 76V73H55V76Q58 78 58 82V99Z" fill={PAL.ice} />
      <rect x="51" y="70" width="4" height="3" rx=".8" fill={PAL.sky} />
      <rect x="48" y="86" width="10" height="6" fill={PAL.sky} />
      {/* The open door: its inside, with a rack of small bottles */}
      <path d="M77 34L104 26V110L77 104Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
      <path d="M81 40L100 34V102L81 98Z" fill={PAL.paperShade} />
      {bottle(87, 62, 16, PAL.green, PAL.brass)}
      {bottle(95, 60, 16, PAL.cardDark, PAL.slate)}
      {bottle(87, 90, 16, PAL.ice, PAL.sky)}
      {bottle(95, 88, 16, PAL.clay, PAL.brass)}
      <path d="M81 64L100 60M81 92L100 89" stroke={PAL.steel} strokeWidth="3" />
      <Shine d="M25 48V60" width={2.4} color={PAL.white} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
