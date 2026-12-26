import { kiemplant, schoffel, schoffelaarde } from '../echt/vijfentwintigste';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de schoffel": the hoe — a long wooden handle down to a flat steel blade that lies on the soil and
  // pushes just under it, a small weed in front of the blade.
  // Three rounds on the intro card: the hoe pushes along the soil to the weed.
  'w.schoffel': () => (
    <g strokeLinejoin="round">
      {kiemplant()}
      {schoffelaarde()}
      <Move kind="from" dx={24} dy={-4}>
        {schoffel()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
