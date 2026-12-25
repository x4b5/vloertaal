import { sleutelbos } from '../echt/huishoud';
import type { JSX } from 'react';

export default {
  // "de sleutelbos": the bunch of keys — a steel key ring at the top with four keys hanging from it,
  // fanned out: a brass one, a steel one, one with a blue head and one with a red head.
  'w.sleutelbos': sleutelbos,
} as Record<string, () => JSX.Element>;
