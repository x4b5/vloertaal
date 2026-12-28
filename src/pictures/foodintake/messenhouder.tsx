import { messenhouder } from '../echt/tweeendertigste';
import type { JSX } from 'react';

export default {
  // "de messenhouder": the knife holder (the fixed place for the knives) — a steel holder on a tiled wall from the
  // corner, three knives with blue grips each in its own slot, blades down and safe, the grips up ready to take.
  'w.messenhouder': () => messenhouder(),
} as Record<string, () => JSX.Element>;
