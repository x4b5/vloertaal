import { berm } from '../echt/werkplaats';
import type { JSX } from 'react';

export default {
  // "de berm": the verge (the grass next to the road) — the edge of a dark road with its white side line,
  // and next to it a wide strip of long grass with a white roadside post standing in it.
  'w.berm': () => (
    <g>
      {berm()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
