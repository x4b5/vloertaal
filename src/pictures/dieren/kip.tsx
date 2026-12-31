import type { JSX } from 'react';
import { kip } from '../echt/dieren';

export default {
  // "de kip": the chicken — a brown hen, side view, head to the left: the red comb and wattle, the
  // yellow beak, a round body with a folded wing and the tail feathers up at the back, yellow legs
  // with three toes.
  'w.kip': kip,
} as Record<string, () => JSX.Element>;
