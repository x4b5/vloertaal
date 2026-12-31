import type { JSX } from 'react';
import { kruiwagen } from '../echt/rijwielen';

export default {
  // "de kruiwagen": the wheelbarrow — a green tub seen a little from above (its dark inside showing),
  // one black wheel at the front left, two long dark handles going back up to the right, and a leg.
  // On the intro card: the wheelbarrow rolls in from the right, wheel first, and stops. Once, slowly.
  'w.kruiwagen': kruiwagen,
} as Record<string, () => JSX.Element>;
