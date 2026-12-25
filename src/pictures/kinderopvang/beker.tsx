import { drinkbeker } from '../echt/metaal';
import type { JSX } from 'react';

export default {
  // "de beker": the cup (with a handle) — a toddler's plastic drinking cup: a round orange cup with
  // one big handle on the side and a sky blue lid with a short drinking spout.
  'w.beker': drinkbeker,
} as Record<string, () => JSX.Element>;
