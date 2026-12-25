import { tapepistool } from '../echt/plekken';
import type { JSX } from 'react';

export default {
  // "het tapepistool": the tape gun — a big roll of brown tape on a dark frame with a red pistol
  // grip, standing on the seam of a closed box; the tape runs from the roll under the roller past
  // the steel teeth and lies as a brown strip along the seam behind it.
  'w.tapepistool': tapepistool,
} as Record<string, () => JSX.Element>;
