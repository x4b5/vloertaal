import { papierton } from '../echt/slotronde3';
import type { JSX } from 'react';

export default {
  // "de papierbak": the paper bin (for old paper) — a tall blue bin seen from the front left, its lid with a
  // wide slot, white sheets of old paper sticking up out of the slot.
  'w.papierbak': () => papierton(),
} as Record<string, () => JSX.Element>;
