import { linnenruimte } from '../echt/zestiende';
import type { JSX } from 'react';

export default {
  // "de linnenkamer": the linen room — steel racks on both sides, neatly stacked with folded sheets and
  // towels, and a trolley with linen between them.
  'w.linnenkamer': linnenruimte,
} as Record<string, () => JSX.Element>;
