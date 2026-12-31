import { aardeblok } from '../echt/tweeentwintigste';
import type { JSX } from 'react';

export default {
  // "de aardedraad": the earth wire — a loop of thick wire with green-and-yellow bands, its stripped
  // copper end clamped under the screw of a small earth terminal.
  'w.aardedraad': aardeblok,
} as Record<string, () => JSX.Element>;
