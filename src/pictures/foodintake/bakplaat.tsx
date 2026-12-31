import type { JSX } from 'react';
import { broodjesplaat } from '../echt/vijfentwintigste';

export default {
  // "de bakplaat": the baking tray — a dark steel tray with baking paper and twelve golden rolls.
  'w.bakplaat': broodjesplaat,
} as Record<string, () => JSX.Element>;
