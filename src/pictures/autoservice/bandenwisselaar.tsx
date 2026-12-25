import { bandenwisselaar } from '../echt/apparaten';
import type { JSX } from 'react';

export default {
  // "de bandenwisselaar": the tyre changer — a red workshop machine: a box base with foot pedals, a round
  // steel turntable on top holding a wheel lying flat, an upright red column at the back with an arm
  // reaching over the wheel, its black head pressing down on the tyre's edge.
  'w.bandenwisselaar': bandenwisselaar,
} as Record<string, () => JSX.Element>;
