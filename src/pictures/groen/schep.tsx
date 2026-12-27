import { aardeAchter, aardeVoor, spa } from '../echt/eenendertigste';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de schep": the shovel, the spade — a garden spade standing upright in a heap of soil: a black D-grip,
  // a wooden shaft and a broad steel blade half in the ground.
  // Three rounds on the intro card: the spade is pushed down into the soil (digging).
  'w.schep': () => (
    <g strokeLinejoin="round">
      {aardeAchter()}
      <Move kind="from" dy={-22}>
        <g transform="rotate(7 60 100) translate(0 -4)">{spa()}</g>
      </Move>
      {/* The front of the heap, over the lower part of the blade */}
      {aardeVoor()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
