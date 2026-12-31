import type { JSX } from 'react';
import { boom } from '../echt/groen';

export default {
  // "de boom": the tree — a tall brown trunk that splits into two limbs, under a big round green crown
  // of leafy clumps, on the ground.
  'w.boom': boom,
} as Record<string, () => JSX.Element>;
