import { hijshaak } from '../echt/metaal';
import type { JSX } from 'react';

export default {
  // "de hijshaak": the lifting hook — a big steel crane hook with its yellow safety latch across the
  // opening, hanging from a swivel block at the end of a dark chain.
  // On the intro card: the safety latch snaps shut across the opening, once and slowly (a latch closes: it happens once).
  'w.hijshaak': hijshaak,
} as Record<string, () => JSX.Element>;
