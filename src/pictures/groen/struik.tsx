import type { JSX } from 'react';
import { struik } from '../echt/eenendertigste';

export default {
  // "de struik": the bush — a wide green shrub, its brown stems from one foot in the ground, full of leaves.
  'w.struik': () => <g transform="translate(19 -39) scale(1.35)">{struik()}</g>,
} as Record<string, () => JSX.Element>;
