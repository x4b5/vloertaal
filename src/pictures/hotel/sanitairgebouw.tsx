import { sanitair } from '../echt/panden';
import type { JSX } from 'react';

export default {
  // "het sanitairgebouw": the toilet and shower block of a campsite — a low wooden building under a
  // flat roof, a door, and beside it two blue signs with white pictograms only: a shower head with
  // its spray, and a tap with a drop (no letters).
  'w.sanitairgebouw': () => sanitair(),
} as Record<string, () => JSX.Element>;
