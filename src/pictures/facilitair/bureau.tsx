import { bureau } from '../echt/zalen';
import type { JSX } from 'react';

export default {
  // "het bureau": the desk — an empty wooden office desk seen from the front left: a wide top, a grey
  // leg panel on the left and a block of three drawers with steel handles on the right.
  'w.bureau': () => bureau(),
} as Record<string, () => JSX.Element>;
