import type { JSX } from 'react';
import { slagmoersleutel } from '../echt/vijfde';

export default {
  // "de slagmoersleutel": the impact wrench, its socket on a nut of a car wheel, a hand round the grip.
  // On the intro card the wrench comes in from the right and sets its socket on the nut.
  'w.slagmoersleutel': slagmoersleutel,
} as Record<string, () => JSX.Element>;
