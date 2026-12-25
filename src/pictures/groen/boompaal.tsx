import { boompaal } from '../echt/groei';
import type { JSX } from 'react';

export default {
  // "de boompaal": the tree stake (a pole that holds a young tree) — a thick wooden pole stuck in the grass
  // next to a thin young tree, the two tied together with two black rubber bands.
  'w.boompaal': () => boompaal(),
} as Record<string, () => JSX.Element>;
