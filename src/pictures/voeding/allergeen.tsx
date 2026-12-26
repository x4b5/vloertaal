import { allergenen } from '../echt/twintigste';
import type { JSX } from 'react';

export default {
  // "het allergeen": the allergen (a food that makes some people very ill) — peanuts, milk, an egg and wheat on
  // the table, the warning triangle over them.
  'w.allergeen': () => (
    <g>
      {allergenen()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
