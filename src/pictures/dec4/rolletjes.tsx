import type { JSX } from 'react';
import { rolletjes } from '../echt/magazijn';

export default {
  // "op rolletjes lopen" (literally: to run on little wheels): to go smoothly — a box on a small
  // dolly with castor wheels, gliding to the right, speed lines behind it.
  'w.rolletjes': rolletjes,
} as Record<string, () => JSX.Element>;
