import type { JSX } from 'react';
import { plasje } from '../echt/huishoud';
import { wc } from '../echt/eerste';
import { Valt } from '../stroomt';

export default {
  // "plassen": to pee — the toilet, and yellow drops falling into the bowl.
  // On the intro card the drops fall into the bowl (three rounds: drops keep falling).
  'w.plassen': () => (
    <g>
      {wc()}
      <Valt h={42} n={4} vak={[40, 10, 40, 56]}>{plasje()}</Valt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
