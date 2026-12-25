import { dakgoot } from '../echt/klein';
import type { JSX } from 'react';

export default {
  // "de dakgoot": the gutter — the foot of a tiled roof and under it the grey zinc gutter along the edge,
  // rain falling on the roof and running into the gutter, and out of the bottom of the downpipe at the
  // corner a stream of water.
  'w.dakgoot': dakgoot,
} as Record<string, () => JSX.Element>;
