import { wastafel } from '../echt/allerlei';
import type { JSX } from 'react';

export default {
  // "de wastafel": the washbasin — a white basin on its pedestal, seen a little from above: the wide
  // rim, the light-grey bowl with its drain, and a chrome tap at the back with a drop at the spout.
  'w.wastafel': () => (
    <g>
      {wastafel()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
