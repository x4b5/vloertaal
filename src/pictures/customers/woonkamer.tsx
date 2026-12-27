import { huiskamer } from '../echt/negenentwintigste';
import type { JSX } from 'react';

export default {
  // "de woonkamer": the living room — a sofa with two cushions on a rug, a floor lamp with a
  // fabric shade on its left and a potted plant on its right: a home, not an office.
  'w.woonkamer': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {huiskamer()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
