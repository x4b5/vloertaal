import { afsluiter } from '../echt/metaal';
import type { JSX } from 'react';

export default {
  // "de afsluiter": the stopcock — a brass ball valve on a copper pipe: a round body between two hex
  // ends, a short stem on top and a big red lever lying along the pipe (open).
  // On the intro card it plays once and slowly (it happens once: the valve opens).
  'w.afsluiter': afsluiter,
} as Record<string, () => JSX.Element>;
