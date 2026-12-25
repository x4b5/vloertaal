import { waterpomptang } from '../echt/tangen';
import type { JSX } from 'react';


export default {
  // "de waterpomptang": the slip-joint (water-pump) pliers — two long handles with blue grips going down
  // to the bottom left, the joint with its long slot of grooves, and two serrated steel jaws bent away
  // to the right and wide open.
  // On the intro card the front handle and the upper jaw swing open around the joint (from gripping).
  'w.waterpomptang': () => waterpomptang(),
} as Record<string, () => JSX.Element>;
