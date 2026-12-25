import type { JSX } from 'react';
import { Move, PAL } from '../kit';
import { Clock } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "de ploegwissel": the shift change (round 8, 5 December 2026) — at the time clock on the wall two
  // colleagues pass each other: Bram comes in on the left for the day shift (a small sun over him),
  // Henk goes home on the right after the night shift, tired (a small moon over him). Before, two
  // groups of small walkers under a sun and a moon, with arrows: too many parts.
  // On the intro card the two slide past each other to their places (once).
  'w.ploegwissel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The time clock on the wall between them */}
      <rect x="46" y="10" width="28" height="44" rx="3" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.6" paintOrder="stroke" />
      <Clock cx={60} cy={24} r={10} hour={6} minute={0} />
      <rect x="51" y="40" width="18" height="8" rx="1.6" fill={PAL.slateDark} />
      {/* The small sun over Bram, the small moon over Henk */}
      <circle cx="18" cy="16" r="7" fill={PAL.yellow} />
      <path d="M18 4V6M18 26V28M6 16H8M28 16H30M9.5 7.5L11 9M25 23L26.5 24.5M9.5 24.5L11 23M25 9L26.5 7.5" stroke={PAL.yellow} strokeWidth="2.4" />
      <circle cx="102" cy="16" r="9" fill={PAL.navy} />
      <path d="M104 9A7 7 0 1 0 108 20A6 6 0 1 1 104 9Z" fill={PAL.yellow} />
      {/* Bram comes in, Henk goes home */}
      <Move kind="slow" dx={-20} once>
        <Bust who="bram" x={30} y={124} scale={0.62} expr="pleased" />
      </Move>
      <Move kind="slow" dx={20} once>
        <Bust who="henk" x={92} y={124} scale={0.62} emotion="rest" flip />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
