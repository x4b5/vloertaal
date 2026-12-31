import type { JSX } from 'react';
import { grasmaaier } from '../echt/heffen';

export default {
  // "de grasmaaier": the lawnmower — a red push mower from the side: a low deck on four wheels, the dark
  // motor on top, the grass box at the back and the long handle up to the grip.
  // On the intro card it is pushed forward a stretch (three rounds: the machine at work).
  'w.grasmaaier': grasmaaier,
} as Record<string, () => JSX.Element>;
