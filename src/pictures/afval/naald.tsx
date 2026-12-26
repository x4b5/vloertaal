import { injectienaald } from '../echt/veertiende';
import type { JSX } from 'react';

export default {
  // "de naald": the needle — a used syringe lying on the ground, at a slant: a clear barrel with grey marks, the
  // dark plunger at one end and the long thin steel needle at the other, bare; its orange cap lies loose beside it.
  'w.naald': () => injectienaald(),
} as Record<string, () => JSX.Element>;
