import { spuitnevel } from '../echt/veertiende';
import { aerosol } from '../echt/slotronde2';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de spuitbus": the spray can — a tall purple aerosol can with a steel dome and a white nozzle cap on top, a
  // light band round it; a small cloud of spray dots in front of the nozzle shows what it is.
  // On the intro card: the spray puffs out of the nozzle to the left, three rounds.
  'w.spuitbus': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The spray */}
      <Move kind="from" dx={22} dy={4}>
        {spuitnevel()}
      </Move>
      {/* The nozzle and the dome */}
      {aerosol()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
