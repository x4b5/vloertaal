import { Strijkt } from '../film';
import { bezem } from '../echt/dagelijks';
import { stofhoop } from '../echt/werkplaats';
import type { JSX } from 'react';

export default {
  // "vegen": to sweep — a long push broom (red head, dark bristles) sweeping a heap of dust to the
  // left over the floor, with motion lines. On the intro card the broom sweeps in from the right
  // towards the heap (three rounds: sweeping).
  'w.vegen': () => (
    <g>
      {/* The dust heap */}
      <g transform="translate(-4 0)">{stofhoop()}</g>
      <Strijkt n={3} ms={3200} dx={26} op={[0, -7]}>
        <g transform="translate(14 0)">{bezem()}</g>
      </Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
