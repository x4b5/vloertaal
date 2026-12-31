import { bloemperk } from '../echt/huisspul';
import type { JSX } from 'react';

export default {
  // "het perk": the flower bed — a low bed with a wooden edge, dark soil, and two rows of bright flowers
  // (red, yellow, purple) standing in it.
  'w.perk': () => bloemperk(),
} as Record<string, () => JSX.Element>;
