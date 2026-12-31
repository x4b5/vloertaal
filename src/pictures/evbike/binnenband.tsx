import { binnenband } from '../echt/werkplaats';
import type { JSX } from 'react';

export default {
  // "de binnenband": the inner tube — a bike wheel (dark tyre, silver rim) standing up, and its red rubber
  // inner tube half pulled out of it: a big loop of the tube hangs out of the tyre on the right, with its
  // valve; the rest still shows red between the tyre and the rim.
  'w.binnenband': () => (
    <g>
      {binnenband()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
