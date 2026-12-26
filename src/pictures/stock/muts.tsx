import { muts } from '../echt/tiende';
import type { JSX } from 'react';

export default {
  // "de muts": the hat — a thick knitted beanie for the freezer: navy ribs that run together at the
  // crown, a turned-up cuff that bends round the head, and a silver reflective band on it.
  'w.muts': () => muts(),
} as Record<string, () => JSX.Element>;
