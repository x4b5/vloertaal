import type { JSX } from 'react';
import { kamermeisjeskar } from '../echt/vijfentwintigste';

export default {
  // "de schoonmaakkar": the housekeeping trolley — shelves of folded towels, spray bottles and a roll on
  // top, a blue linen bag at one end and a black bin bag at the other.
  'w.schoonmaakkar': kamermeisjeskar,
} as Record<string, () => JSX.Element>;
