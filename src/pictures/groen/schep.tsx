import { BRAM, Vat } from '../vak/delen';
import { Langs } from '../film';
import { aardeAchter, aardeVoor, spa } from '../echt/eenendertigste';
import type { JSX } from 'react';

export default {
  // "de schep": the shovel, the spade — a garden spade standing upright in a heap of soil: a black D-grip,
  // a wooden shaft and a broad steel blade half in the ground.
  // Three rounds on the intro card: the spade is pushed down into the soil (digging).
  'w.schep': () => (
    <g strokeLinejoin="round">
      {aardeAchter()}
      <Langs ms={3000} at={[60, 90]} weg={[[0, 0, -30], [0.22, 0, -8], [0.34, 0, -12], [0.5, 0, 3], [0.68, -3, 0, -14], [0.84, 0, 0, 5]]}>
        <g transform="rotate(7 60 100) translate(0 -4)">{spa()}</g>
        <Vat op={[67, 38]} as={-80} s={0.62} arm={[44, 22]} wie={BRAM} />
      </Langs>
      {/* The front of the heap, over the lower part of the blade */}
      {aardeVoor()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
