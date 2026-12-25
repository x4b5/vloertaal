import { levering } from '../echt/loods';
import type { JSX } from 'react';

export default {
  // "de levering": the delivery (the goods that come in) — a pallet loaded with what came in: a big
  // box, a sack of flour and a crate of tomatoes, with a sky-blue arrow curving in from the left: the
  // goods arriving.
  'w.levering': levering,
} as Record<string, () => JSX.Element>;
