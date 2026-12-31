import { wortels } from '../echt/dertiende';
import type { JSX } from 'react';

export default {
  // "de wortel": the root (of a plant) — a block of soil cut open like a slice of cake: a small plant on
  // the grass on top, and under the ground its pale roots branching out through the dark soil.
  'w.wortel': () => wortels(),
} as Record<string, () => JSX.Element>;
