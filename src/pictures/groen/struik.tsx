import type { JSX } from 'react';
import { struik } from '../echt/groen';

export default {
  // "de struik": the bush — a low, wide, round green shrub of several leafy clumps, a few short brown
  // stems under it, standing on the ground.
  'w.struik': struik,
} as Record<string, () => JSX.Element>;
