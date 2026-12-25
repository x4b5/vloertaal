import type { JSX } from 'react';
import { Move } from '../kit';
import { plasje } from '../echt/huishoud';
import { wc } from '../echt/spullen';

export default {
  // "plassen": to pee — the toilet, and yellow drops falling into the bowl.
  // On the intro card the drops fall into the bowl (three rounds: drops keep falling).
  'w.plassen': () => (
    <g>
      {wc()}
      <Move kind="from" dy={-14}>{plasje()}</Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
