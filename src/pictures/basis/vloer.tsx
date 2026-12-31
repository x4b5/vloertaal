import { houtenvloer } from '../echt/tweeentwintigste';
import type { JSX } from 'react';


export default {
  // "de vloer": the floor — the corner of an empty room, seen from above at a slant: two pale low
  // walls behind, and the big wooden plank floor in front, which is the subject.
  'w.vloer': houtenvloer,
} as Record<string, () => JSX.Element>;
