import type { JSX } from 'react';
import { washandje } from '../echt/textiel';

export default {
  // "het washandje": the washcloth (a small cloth like a glove) — a blue terry washcloth mitt worn over a
  // carer's hand (only the wrist and sleeve show under its white cuff band), a few soap bubbles at its top;
  // round 8, 5 December 2026: held over a white wash basin with a yellow bar of soap on its edge (before,
  // alone, it read as a bottle).
  'w.washandje': washandje,
} as Record<string, () => JSX.Element>;
