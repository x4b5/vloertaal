import { gluten } from '../echt/hapje';
import type { JSX } from 'react';

export default {
  // "de gluten": the gluten (in wheat, so in bread and cake) — a golden ear of wheat standing up on the
  // left, and in front a loaf of bread and a slice of it: the wheat is in the bread.
  'w.gluten': () => gluten(),
} as Record<string, () => JSX.Element>;
