import { tapijtvloer } from '../echt/slotronde4';
import type { JSX } from 'react';

export default {
  // "het tapijt": the carpet — a red rug on a wooden living-room floor, seen from a little above so it
  // narrows away from us: a darker border, a yellow diamond in the middle, and a fringe at both ends.
  'w.tapijt': () => tapijtvloer(),
} as Record<string, () => JSX.Element>;
