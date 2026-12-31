import { AMINA, Vat } from '../vak/delen';
import { Strijkt } from '../film';
import { kiemplant, schoffel, schoffelaarde } from '../echt/vijfentwintigste';
import type { JSX } from 'react';

export default {
  // "de schoffel": the hoe — a long wooden handle down to a flat steel blade that lies on the soil and
  // pushes just under it, a small weed in front of the blade.
  // Three rounds on the intro card: the hoe pushes along the soil to the weed.
  'w.schoffel': () => (
    <g strokeLinejoin="round">
      {kiemplant()}
      {schoffelaarde()}
      <Strijkt dx={24} dy={-4} n={3} ms={3200} op={[0, -7]}>
        {schoffel()}
        <Vat op={[96, 26]} as={-57} s={0.62} arm={[40, 44]} wie={AMINA} />
      </Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
