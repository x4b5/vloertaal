import { bunkers } from '../echt/gebouwtjes';
import type { JSX } from 'react';

export default {
  // "de bunker": the bay — seen from the front on the yard: a back wall and four short walls of big
  // grey concrete blocks make three open bays side by side, each with one kind of waste: broken
  // stone on the left, a big heap of wooden planks in the middle, green garden waste on the right.
  'w.bunker': () => bunkers(),
} as Record<string, () => JSX.Element>;
