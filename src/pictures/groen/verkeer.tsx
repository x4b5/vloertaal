import type { JSX } from 'react';
import { verkeer } from '../echt/weg';


export default {
  // "het verkeer": the traffic — a stretch of road with a dashed middle line: a red car drives right in
  // the near lane, a blue van drives left in the far lane, speed lines behind both.
  // Three rounds on the intro card: the car and the van drive past each other (traffic keeps flowing).
  'w.verkeer': verkeer,
} as Record<string, () => JSX.Element>;
