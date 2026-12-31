import { Kruin } from '../echt/groen';
import { kampplek, kampveld } from '../echt/tweeendertigste';
import type { JSX } from 'react';

/** The clumps of the clipped hedge along the back and the left side of the pitch. */
const HAAG: [number, number, number][] = [[50.2, 51.6, 6.2], [55, 52.1, 6.2], [54.9, 55.9, 5.4], [59.9, 52.6, 6.2], [65, 53, 6.2], [64.9, 56.9, 5.4], [70.2, 53.5, 6.2], [75.5, 54.1, 6.2], [75.3, 58, 5.4], [81, 54.6, 6.2], [86.6, 55.1, 6.2], [86.3, 59.2, 5.4], [92.3, 55.7, 6.2], [98.2, 56.3, 6.2], [97.9, 60.4, 5.4], [104.3, 56.8, 6.2], [110.6, 57.4, 6.2], [110.2, 61.7, 5.4], [46.3, 52.9, 6.4], [46.4, 56.7, 5.4], [42.7, 54.3, 6.6], [42.9, 58.2, 5.6], [38.9, 55.8, 6.8], [39.1, 59.8, 5.8], [34.8, 57.4, 7], [35, 61.6, 6], [30.3, 59.1, 7.2], [30.6, 63.5, 6.2], [25.5, 61, 7.4], [25.8, 65.5, 6.4], [20.3, 63.1, 7.6], [20.6, 67.7, 6.6]];

export default {
  // "de standplaats": the pitch, the spot on a campsite — a piece of grass from the corner with a hedge behind it, a tent
  // on it, the power point, and at the front the pitch post with a blank plate (no number).
  'w.standplaats': () => (
    <g>
      {kampveld()}
      <Kruin bollen={HAAG} />
      {kampplek()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
