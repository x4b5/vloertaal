import { bungalow } from '../echt/kratten';
import type { JSX } from 'react';

export default {
  // "de bungalow": the holiday cottage — a small wooden cottage with a pitched tiled roof, seen
  // from the front: a gable with a round window, and under a lower porch roof on two posts the front
  // door, a window and a wooden deck with a step.
  'w.bungalow': () => bungalow(),
} as Record<string, () => JSX.Element>;
