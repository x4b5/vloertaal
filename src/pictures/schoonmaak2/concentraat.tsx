import { concentraatkan } from '../echt/slotronde4';
import type { JSX } from 'react';

export default {
  // "het concentraat": the concentrate — a big purple jerrycan with a handle and a cap; on its white label
  // one big dark-purple drop next to three blue water drops: a little of this goes with a lot of water.
  'w.concentraat': () => concentraatkan(),
} as Record<string, () => JSX.Element>;
