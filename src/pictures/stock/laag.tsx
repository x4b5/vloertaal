import { laag } from '../echt/loods';
import type { JSX } from 'react';

export default {
  // "de laag": the layer (on a pallet: one level of boxes) — a pallet loaded with three levels of boxes;
  // the top level is one layer, marked by a sky-blue frame round it.
  'w.laag': laag,
} as Record<string, () => JSX.Element>;
