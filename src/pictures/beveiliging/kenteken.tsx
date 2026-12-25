import type { JSX } from 'react';
import { kenteken } from '../echt/achterkant';


export default {
  // "het kenteken": the registration number (the letters and numbers of a car) — the back of a red car:
  // the rear window, the two tail lights, the bumper, and big in the middle the yellow Dutch number
  // plate with its blue band on the left and three dark groups of characters, a dash between them.
  'w.kenteken': kenteken,
} as Record<string, () => JSX.Element>;
