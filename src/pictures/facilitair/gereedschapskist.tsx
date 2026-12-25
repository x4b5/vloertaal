import { gereedschapskist } from '../echt/gerei';
import type { JSX } from 'react';

export default {
  // "de gereedschapskist": the toolbox — a red metal toolbox seen from the front left, open at the top
  // with a hammer and a yellow screwdriver sticking out, a steel carrying handle across and a latch.
  'w.gereedschapskist': () => gereedschapskist(),
} as Record<string, () => JSX.Element>;
