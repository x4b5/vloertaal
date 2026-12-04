import type { JSX } from 'react';
import { placeholder } from '../placeholder';

export default {
  // "gewacht": waited (a worker on a chair beside a clock, at the loading dock). PLACEHOLDER (4 December 2026): a tinted rounded
  // square with the word's emoji, until an illustrator draws it in the house style (docs/tekenstijl.md).
  'w.gewacht': placeholder('🪑', 'past'),
} as Record<string, () => JSX.Element>;
