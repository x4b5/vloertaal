import { zeil } from '../echt/werkplaats';
import type { JSX } from 'react';

export default {
  // "het zeil": the tarp — a big blue plastic sheet spread on the ground in a slanted view, a lighter
  // hem round the edge with steel eyelets, a few creases, and the front right corner folded back to
  // show the grey underside.
  // On the intro card the tarp is spread out from the left (once: it is laid down once).
  'w.zeil': () => (
    <g>
      {zeil()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
