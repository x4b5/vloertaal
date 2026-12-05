import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** A folded white towel on a shelf, its fold (round side) to the left. */
const towel = (x: number, y: number, w: number, h = 6) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.paperShade} />
    <rect x={x} y={y} width={w - 3} height={h - 1.4} rx="2" fill={PAL.paper} />
  </g>
);

/** A spray bottle standing at (x, base), nozzle to the left. */
const spray = (x: number, base: number, body: string, shade: string) => (
  <g>
    <path d={`M${x - 6} ${base - 15}Q${x - 6} ${base - 18} ${x - 3} ${base - 18}H${x + 3}Q${x + 6} ${base - 18} ${x + 6} ${base - 15}V${base}H${x - 6}Z`} fill={body} />
    <rect x={x + 2} y={base - 18} width="4" height="18" fill={shade} />
    <rect x={x - 3} y={base - 22} width="6" height="4" fill={PAL.mist} />
    <path d={`M${x + 3} ${base - 22}V${base - 27}H${x - 7}L${x - 9} ${base - 24}`} fill={PAL.paper} stroke={PAL.paper} strokeWidth="2" />
    <path d={`M${x + 3} ${base - 22}L${x + 5} ${base - 17}`} stroke={PAL.slate} strokeWidth="2" />
  </g>
);

export default {
  // "de schoonmaakkar": the housekeeping trolley — side view: a dark trolley on four wheels with open
  // shelves of folded white towels, spray bottles on top, a blue linen bag hanging at one end and a
  // black bin bag at the other, and a push handle.
  'w.schoonmaakkar': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={3.4} />
      {/* The linen bag on the left, in its frame */}
      <path d="M10 40H32V88Q32 92 28 92H14Q10 92 10 88Z" fill={PAL.sky} />
      <path d="M24 40H32V88Q32 92 28 92H24Z" fill={PAL.skyShade} />
      <path d="M16 46V84M21 46V84" stroke={PAL.skyShade} strokeWidth="1.6" opacity=".7" />
      <path d="M8 38H34" stroke={PAL.steel} strokeWidth="4" />
      {/* The push handle */}
      <path d="M32 40L28 26H40" fill="none" stroke={PAL.steel} strokeWidth="4" />
      {/* The trolley body: dark with a lighter rim, three shelves */}
      <rect x="32" y="38" width="56" height="58" rx="1.5" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
      <rect x="32" y="38" width="56" height="4" fill={PAL.steelDark} />
      <rect x="32" y="64" width="56" height="3.6" fill={PAL.steelDark} />
      <rect x="32" y="92" width="56" height="4" fill={PAL.steelDark} />
      {/* Towels on the middle and bottom shelves */}
      {towel(36, 58, 24)}
      {towel(36, 52, 24)}
      {towel(36, 46, 24)}
      {towel(62, 58, 22)}
      {towel(62, 52, 22)}
      {towel(36, 86, 24)}
      {towel(36, 80, 24)}
      {towel(36, 74, 24)}
      {towel(62, 86, 22)}
      {towel(62, 80, 22)}
      {/* Spray bottles and a toilet roll on top */}
      {spray(44, 38, PAL.sky, PAL.skyShade)}
      {spray(60, 38, PAL.leaf, PAL.leafShade)}
      <rect x="70" y="26" width="12" height="12" rx="1.5" fill={PAL.paperShade} />
      <rect x="70" y="26" width="9" height="12" rx="1.5" fill={PAL.paper} />
      <ellipse cx="76" cy="26" rx="6" ry="2" fill={PAL.mist} />
      {/* The bin bag on the right */}
      <path d="M88 44H110L108 88Q108 92 104 92H94Q90 92 90 88Z" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
      <path d="M95 50L96 86M102 50L101 86" stroke={PAL.slate} strokeWidth="1.6" />
      <path d="M90 44L88 38L94 42L99 36L104 42L110 38L110 44Z" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" />
      <Shine d="M93 50V70" width={2.2} color={PAL.steel} opacity={0.7} />
      {/* The base and the wheels */}
      <rect x="10" y="94" width="100" height="4" rx="1" fill={PAL.steel} />
      {[18, 44, 76, 102].map((x) => (
        <g key={x}>
          <circle cx={x} cy={101} r="5" fill={PAL.tyre} />
          <circle cx={x} cy={101} r="2" fill={PAL.steel} />
        </g>
      ))}
    </g>
  ),
} as Record<string, () => JSX.Element>;
