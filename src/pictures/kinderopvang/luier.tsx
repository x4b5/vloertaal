import { luier3d } from '../echt/veertiende';
import type { JSX } from 'react';

export default {
  // "de luier": the nappy, the diaper — one clean disposable nappy seen from the front, as it is worn:
  // the wide soft waist with its light blue waistband, the two curved leg openings, the sky blue tapes
  // at the sides and a small yellow star printed on it.
  'w.luier': () => luier3d(),
} as Record<string, () => JSX.Element>;
