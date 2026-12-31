import { remblok } from '../echt/huishoud';
import type { JSX } from 'react';

export default {
  // "het remblok": the brake pad — the brake disc of a car wheel seen from the side, with the red brake
  // calliper clamped over its top edge; one brake pad has come out of the calliper (an arrow shows where it
  // goes in), big and clear: a steel backing plate with a dark friction block.
  'w.remblok': remblok,
} as Record<string, () => JSX.Element>;
