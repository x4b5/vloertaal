import { graszode } from '../echt/negende';
import type { JSX } from 'react';

export default {
  // "het gras": the grass — a square of turf seen a little from above: a brown slab of soil with a
  // thick tuft of green blades on it, dark at the back and light at the front.
  'w.gras': () => graszode(),
} as Record<string, () => JSX.Element>;
