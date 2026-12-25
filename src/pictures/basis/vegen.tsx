import { bezem } from '../echt/dagelijks';
import { stofhoop } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "vegen": to sweep — a long push broom (red head, dark bristles) sweeping a heap of dust to the
  // left over the floor, with motion lines. On the intro card the broom sweeps in from the right
  // towards the heap (three rounds: sweeping).
  'w.vegen': () => (
    <g>
      {/* The dust heap */}
      <g transform="translate(-4 0)">{stofhoop()}</g>
      <Move kind="from" dx={26}>
        <g transform="translate(14 0)">{bezem()}</g>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
