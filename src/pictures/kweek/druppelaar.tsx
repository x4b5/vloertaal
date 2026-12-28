import { druppelpot, druppelslang, druppeltje } from '../echt/tiende';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Drupt } from '../stroomt';

export default {
  // "de druppelaar": the dripper — a young plant in a black pot; a thin black tube comes in from the
  // right, with a small orange dripper at its end that lets one drop fall on the soil. On the intro card
  // the drop falls, then the wet spot on the soil shows.
  'w.druppelaar': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {druppelpot()}
      <ellipse cx="60" cy="67" rx="9" ry="2.4" fill={PAL.slateDark} opacity=".6" />
      {druppelslang()}
      {/* The big drop, falling from the peg onto the soil */}
      <Drupt at={[76, 64]} van={2} op={8}>
        {druppeltje()}
      </Drupt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
