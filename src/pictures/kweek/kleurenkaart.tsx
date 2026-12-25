import { kleurkaart } from '../echt/voedsel';
import type { JSX } from 'react';

export default {
  // "de kleurenkaart": the ripeness colour chart — a white card with a row of five round swatches
  // from green through orange to red; an orange tomato is held up under the fourth swatch, a
  // little pointer marks the colour it matches.
  'w.kleurenkaart': () => kleurkaart(),
} as Record<string, () => JSX.Element>;
