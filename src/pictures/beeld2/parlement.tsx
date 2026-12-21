import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** The seats of the hall: rows on half circles round the speaker's desk at (60, 88). */
const CX = 60;
const CY = 86;
const ROWS = [9, 15, 21];

export default {
  // "het parlement": the parliament (it makes the laws) — a wide grey stone building with columns and
  // a flat roof (no dome, no flag, no clock), and through its big window the hall: seats in half
  // circles round one desk. Not the orange town hall of "de gemeente" (clock and flag). A memory
  // picture ('hook').
  'w.parlement': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={56} ry={4} />
      {/* The steps */}
      <rect x="10" y="98" width="100" height="7" rx="1" fill={PAL.steel} />
      <rect x="14" y="94" width="92" height="5" rx="1" fill={PAL.mist} />
      {/* The wall behind the columns */}
      <rect x="12" y="40" width="96" height="54" fill={PAL.steel} />
      {/* The flat roof: cornice and frieze */}
      <rect x="6" y="28" width="108" height="8" rx="1.5" fill={PAL.paperShade} />
      <rect x="6" y="34" width="108" height="3" fill={PAL.steel} />
      <rect x="10" y="37" width="100" height="6" fill={PAL.mist} />
      {/* The columns, three on each side */}
      {[13, 21, 29, 85, 93, 101].map((x) => (
        <g key={x}>
          <rect x={x} y="43" width="6" height="51" fill={PAL.paper} />
          <rect x={x + 3.8} y="43" width="2.2" height="51" fill={PAL.paperShade} />
          <rect x={x - 1} y="43" width="8" height="3" fill={PAL.mist} />
          <rect x={x - 1} y="91" width="8" height="3" fill={PAL.mist} />
        </g>
      ))}
      {/* The big window and the hall behind it */}
      <rect x="37" y="44" width="46" height="50" rx="1.5" fill={PAL.slate} />
      <rect x="40" y="47" width="40" height="47" fill={PAL.ice} />
      {/* The hall: rows of seats in half circles round the desk */}
      {ROWS.map((r, row) => (
        <path key={r} d={`M${CX - r} ${CY}A${r} ${r * 0.8} 0 0 1 ${CX + r} ${CY}`} fill="none"
          stroke={row === 1 ? PAL.navyLight : PAL.blue} strokeWidth="4.4" strokeDasharray="4.2 1.8" strokeLinecap="butt" />
      ))}
      <rect x="55" y="82" width="10" height="6" rx="1" fill={PAL.wood} />
      <rect x="40" y="88" width="40" height="6" fill={PAL.skyShade} />
      <Shine d="M43 51V60" width={2.4} opacity={0.6} />
      <Shine d="M10 30H40" width={1.8} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
