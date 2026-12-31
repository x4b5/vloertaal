import { pindas } from '../echt/thuis';
import type { JSX } from 'react';

export default {
  // "de pinda": the peanut — a whole peanut in its pale, criss-crossed shell with the narrow waist, and next
  // to it an open half shell with the two red-brown peanuts lying in it.
  'w.pinda': pindas,
} as Record<string, () => JSX.Element>;
