import type { JSX } from 'react';
import { schaduw } from '../echt/vijfde';

export default {
  // "de schaduw": the shade, the shadow: a tree in the sun, its own shape dark on the grass.
  'w.schaduw': schaduw,
} as Record<string, () => JSX.Element>;
