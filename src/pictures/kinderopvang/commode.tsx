import { commode } from '../echt/tiende';
import type { JSX } from 'react';

export default {
  // "de commode": the changing table — a wooden chest with three drawers on legs in a slanted view, and
  // on top a green changing mat, folded cloths and a bottle.
  'w.commode': () => commode(),
} as Record<string, () => JSX.Element>;
