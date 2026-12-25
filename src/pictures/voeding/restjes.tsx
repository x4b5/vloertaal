import { restjes } from '../echt/allerlei';
import type { JSX } from 'react';

export default {
  // "de restjes": the leftovers — round 8, 5 December 2026: a white plate seen a little from above with
  // what was left of a meal on it: half a potato, a crust of bread, a smear of brown sauce and a few peas;
  // beside it a small plastic tub with a lid, to keep them in. Before, bits on a steel table: it read as
  // a paint palette.
  'w.restjes': () => (
    <g>
      {restjes()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
