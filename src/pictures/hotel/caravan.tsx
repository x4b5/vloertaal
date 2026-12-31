import { caravan3d } from '../echt/elfde';
import type { JSX } from 'react';

export default {
  // "de caravan": the touring caravan from its front corner: the round nose with its wide window, the
  // roof with a roof light, a blue stripe along the side, the door, two windows with curtains, one
  // wheel under its arch, the drawbar with the coupling and the jockey wheel, the steadies.
  'w.caravan': () => caravan3d(),
} as Record<string, () => JSX.Element>;
