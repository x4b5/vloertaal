import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

const STEEL_DARK = '#5d6a75';
const INK_DARK = '#1b232a';

export default {
  // "de barst": the crack — a wall of white tiles seen from the front, a dark jagged crack running from the
  // top left down across three tiles to the bottom, splitting at its end.
  'w.barst': () => (
    <g strokeLinejoin="round">
      {/* The wall: grout, then the tiles */}
      <rect x="10" y="12" width="100" height="94" rx="2" fill={PAL.steel} />
      {[0, 1, 2].map((c) => [0, 1, 2].map((r) => (
        <g key={`${c}${r}`}>
          <rect x={12 + c * 33} y={14 + r * 30.6} width="30" height="28" rx="1.4" fill={PAL.white} />
          <rect x={12 + c * 33} y={39 + r * 30.6} width="30" height="3" rx="1" fill={PAL.paperShade} />
        </g>
      )))}
      <Shine d="M16 18H30" width={2.4} opacity={0.7} />
      {/* The crack: a jagged dark wedge, wide at the top, thin and split at the bottom */}
      <path d="M30 14L38 28L33 33L46 46L42 52L58 62L54 68L70 80L66 86L78 104L73 104L62 87L65 81L50 69L53 63L37 53L40 47L27 34L31 29L24 14Z" fill={INK_DARK} />
      <path d="M66 86L60 100L58 99L64 85Z" fill={INK_DARK} />
      <path d="M45 46L54 44L54 46L46 48Z" fill={STEEL_DARK} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
