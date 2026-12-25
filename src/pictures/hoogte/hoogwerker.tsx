import { schaarHek, schaarOnder } from '../echt/laatste';
import type { JSX } from 'react';
import { Figure } from '../bust';

export default {
  // "de hoogwerker": the aerial work platform — a scissor lift seen from the side: an orange base on
  // four wheels, the yellow scissor arms crossed twice, and on top a deck with a yellow railing; Bram
  // in his hi-vis vest and hard hat stands in the basket, his hands on the top rail.
  'w.hoogwerker': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {schaarOnder()}
      <Figure who="bram" x={52} y={45} s={0.46} step={0.2} expr="neutral" near={[[14, -64], [22, -59]]} far={[[8, -64], [16, -59]]} />
      {schaarHek()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
