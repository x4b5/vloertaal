import { melktank } from '../echt/werkspul';
import type { JSX } from 'react';

export default {
  // "de melktank": the bulk milk tank — a stainless steel tank lying on four legs, the round lid of
  // its manhole and the stirrer's motor on top, the milk pipe coming in, and at the bottom of its
  // end the outlet with its red tap, a drop of milk under it.
  'w.melktank': () => melktank(),
} as Record<string, () => JSX.Element>;
