import type { JSX } from 'react';
import { opmaken } from '../echt/kamer';

export default {
  // "opmaken": to make (a bed) — a hotel bed seen from the front left, made up neatly: the white pillow
  // against the wooden headboard, the light-blue duvet smooth over the white sheet, its top edge folded
  // back; two sparkles: done.
  // Once: the duvet comes down onto the bed and settles, then the sparkles appear.
  'w.opmaken': opmaken,
} as Record<string, () => JSX.Element>;
