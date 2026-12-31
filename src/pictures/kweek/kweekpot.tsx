import { kweekpotten } from '../echt/tiende';
import type { JSX } from 'react';

export default {
  // "de kweekpot": the growing pot — three black plastic nursery pots full of soil, with a young plant
  // growing out of each.
  'w.kweekpot': () => kweekpotten(),
} as Record<string, () => JSX.Element>;
