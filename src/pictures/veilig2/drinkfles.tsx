import type { JSX } from 'react';
import { sportfles } from '../echt/vierentwintigste';

export default {
  // "de drinkfles": the drinking bottle — a clear sports bottle with a pull cap and water in it.
  'w.drinkfles': sportfles,
} as Record<string, () => JSX.Element>;
