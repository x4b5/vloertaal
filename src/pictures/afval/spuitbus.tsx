import { aerosol } from '../echt/slotronde2';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "de spuitbus": the spray can — a tall purple aerosol can with a steel dome and a white nozzle cap on top, a
  // light band round it; a small cloud of spray dots in front of the nozzle shows what it is.
  // On the intro card: the spray puffs out of the nozzle to the left, three rounds.
  'w.spuitbus': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The spray */}
      <Move kind="from" dx={22} dy={4}>
      <g fill={PAL.purpleLight}>
        <circle cx="34" cy="22" r="3.4" />
        <circle cx="26" cy="30" r="2.8" />
        <circle cx="22" cy="18" r="2.6" />
        <circle cx="36" cy="32" r="2.2" opacity=".7" />
        <circle cx="16" cy="26" r="2.2" opacity=".7" />
        <circle cx="28" cy="12" r="2" opacity=".7" />
      </g>
      </Move>
      {/* The nozzle and the dome */}
      {aerosol()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
