import type { JSX } from 'react';
import { heg } from '../echt/groen';

export default {
  // "de heg": the hedge — a long, neatly trimmed green hedge in a slanted view: a flat light top, a
  // front full of leaves and a darker end, standing on the ground.
  'w.heg': heg,
} as Record<string, () => JSX.Element>;
