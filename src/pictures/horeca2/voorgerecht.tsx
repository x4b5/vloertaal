import { soep } from '../echt/allerlei';
import type { JSX } from 'react';

export default {
  // "het voorgerecht": the starter (the first course) — a white bowl of red tomato soup with a swirl of cream on a
  // plate, a spoon beside it; under it three dots for the three courses, the first one filled orange.
  'w.voorgerecht': () => (
    <g>
      {soep()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
