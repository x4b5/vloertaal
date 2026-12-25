import { borstel } from '../echt/werkplaats';
import type { JSX } from 'react';
import { Move } from '../kit';

export default {
  // "de borstel": the brush — a blue scrubbing brush with stiff white bristles and a long blue handle,
  // scrubbing a steel surface, a few soap bubbles around its bristles.
  // On the intro card the brush scrubs to and fro (three rounds: the tool at work).
  'w.borstel': () => (
    <g>
      <Move kind="from" dx={-24}>
        {borstel()}
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
