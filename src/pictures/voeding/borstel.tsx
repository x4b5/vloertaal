import { Strijkt } from '../film';
import { borstel } from '../echt/werkplaats';
import type { JSX } from 'react';

export default {
  // "de borstel": the brush — a blue scrubbing brush with stiff white bristles and a long blue handle,
  // scrubbing a steel surface, a few soap bubbles around its bristles.
  // On the intro card the brush scrubs to and fro (three rounds: the tool at work).
  'w.borstel': () => (
    <g>
      <Strijkt dx={-24} n={4} ms={3000} zaag>
        {borstel()}
      </Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
