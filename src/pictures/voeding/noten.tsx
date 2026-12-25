import { noten } from '../echt/stoffen';
import type { JSX } from 'react';

export default {
  // "de noten": the nuts — three kinds of nuts together: a big walnut (pale, wrinkled, with its seam), a round
  // hazelnut with its light cap, and a flat pointed almond.
  'w.noten': noten,
} as Record<string, () => JSX.Element>;
