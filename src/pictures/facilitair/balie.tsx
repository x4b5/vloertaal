import { balie } from '../echt/zalen';
import type { JSX } from 'react';

export default {
  // "de balie": the front desk, the counter — an empty high wooden counter in the slanted view, a white
  // ledge on top, a lower desk behind it with a screen, and a desk bell on the ledge (no person: that is
  // "de receptie").
  'w.balie': () => balie(),
} as Record<string, () => JSX.Element>;
