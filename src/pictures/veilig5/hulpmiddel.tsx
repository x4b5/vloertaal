import type { JSX } from 'react';
import { hulpmiddel } from '../echt/magazijn';


export default {
  // "het hulpmiddel": the aid — a lifting trolley (a scissor-lift table on wheels with a push
  // handle) carrying a heavy box: the trolley does the heavy work, nobody lifts.
  'w.hulpmiddel': hulpmiddel,
} as Record<string, () => JSX.Element>;
