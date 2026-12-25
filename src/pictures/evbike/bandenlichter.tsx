import { bandenlichter } from '../echt/werkplaats';
import type { JSX } from 'react';

export default {
  // "de bandenlichter": the tyre lever — a bike wheel (spokes, silver rim, dark tyre) and two blue plastic
  // tyre levers hooked under the tyre's edge at the top, pulled down along the spokes; between them the
  // tyre's edge stands lifted off the rim.
  'w.bandenlichter': () => (
    <g>
      {bandenlichter()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
