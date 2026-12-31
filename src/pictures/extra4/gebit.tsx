import { gebit } from '../echt/huisraad';
import type { JSX } from 'react';

export default {
  // "het gebit": the teeth (all your teeth together) — style B (2 December 2026): the set of teeth
  // itself, as on a dentist's model, no longer a cartoon mouth with lips: the pink upper gum with
  // its row of white teeth, the lower gum with its row, the bite closed, and a sparkle (clean).
  'w.gebit': gebit,
} as Record<string, () => JSX.Element>;
