import { blikken } from '../echt/gerei';
import type { JSX } from 'react';

export default {
  // "het blik": the can, the tin — an empty food tin with a red label and ribbed steel ends, its lid bent open
  // at the top, and a blue drinks can with its ring pull standing next to it.
  'w.blik': () => blikken(),
} as Record<string, () => JSX.Element>;
