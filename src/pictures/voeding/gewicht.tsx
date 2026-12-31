import { gewicht } from '../echt/metaal';
import type { JSX } from 'react';

export default {
  // "het gewicht": the weight — a big grey cast-iron weight with its ring handle on top: the classic shape
  // for "how heavy".
  'w.gewicht': gewicht,
} as Record<string, () => JSX.Element>;
