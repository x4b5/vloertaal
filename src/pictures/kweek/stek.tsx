import { stek } from '../echt/groei';
import type { JSX } from 'react';

export default {
  // "de stek": the cutting — a short green stem with two big leaves, its light, slanting cut end just
  // going into the hole of a small brown block of soil; a little knife lies beside it.
  'w.stek': () => stek(),
} as Record<string, () => JSX.Element>;
