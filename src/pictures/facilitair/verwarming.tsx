import { radiatorpaneel } from '../echt/slotronde2';
import type { JSX } from 'react';
import { Move, PAL } from '../kit';

export default {
  // "de verwarming": the heating — a white panel radiator with upright ribs on two short feet, a
  // round valve knob on its left, and three orange wavy heat lines rising from it.
  // Three rounds: the warm air keeps rising from the radiator.
  'w.verwarming': () => (
    <g strokeLinejoin="round">
      {radiatorpaneel()}
      {/* The heat rising */}
      <Move kind="from" dy={20}>
        <g transform="translate(2 3)">
        {[34, 57, 80].map((x) => (
          <path key={x} d={`M${x} 42C${x - 7} 36 ${x + 7} 30 ${x} 24C${x - 7} 18 ${x + 7} 14 ${x} 8`} fill="none" stroke={PAL.orange} strokeWidth="5" strokeLinecap="round" />
        ))}
        </g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
