import { nummerbord } from '../echt/werkspul';
import type { JSX } from 'react';

export default {
  // "de kentekenplaat": the number plate — a yellow Dutch plate with a dark rim, a blue strip with a
  // ring of yellow stars on the left, and three groups of dark blocks for the characters.
  'w.kentekenplaat': () => nummerbord(),
} as Record<string, () => JSX.Element>;
