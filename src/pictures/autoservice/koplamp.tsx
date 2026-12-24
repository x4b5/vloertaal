import type { JSX } from 'react';
import { koplamp } from '../echt/weg';

export default {
  // "de koplamp": the headlight — the front half of a blue car, side on and facing right, with a big bright
  // headlight on its nose shining a fan of yellow light beams forward.
  // On the intro card: the headlight switches on, its beams appear, once and slowly (a lamp goes on: it happens once).
  'w.koplamp': koplamp,
} as Record<string, () => JSX.Element>;
