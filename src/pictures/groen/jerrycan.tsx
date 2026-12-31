import { jerrycan } from '../echt/gerei';
import type { JSX } from 'react';

export default {
  // "de jerrycan": the jerrycan — a red fuel can in a slanted view: a flat body with the big pressed X
  // on its front, the narrow dark-red side, three grips in the frame on top and a dark spout cap at the
  // front corner.
  'w.jerrycan': () => jerrycan(),
} as Record<string, () => JSX.Element>;
