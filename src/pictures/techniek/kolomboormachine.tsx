import { kolomboormachine } from '../echt/metaal';
import type { JSX } from 'react';

export default {
  // "de kolomboormachine": the pillar drill — a green drill press standing on a dark base: a tall
  // steel column, a dark table on it, the head with the motor on top, the chuck and drill bit
  // pointing down at the table and the three-spoke feed handle with red balls on its right side.
  'w.kolomboormachine': kolomboormachine,
} as Record<string, () => JSX.Element>;
