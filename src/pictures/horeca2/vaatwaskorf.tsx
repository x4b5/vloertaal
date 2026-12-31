import { korf } from '../echt/veertiende';
import type { JSX } from 'react';

export default {
  // "de vaatwaskorf": the dish rack (the basket that goes into the dishwasher) — a square blue plastic rack seen
  // from the front at a slant, an open grid in its sides, with four white plates standing up in it.
  'w.vaatwaskorf': korf,
} as Record<string, () => JSX.Element>;
