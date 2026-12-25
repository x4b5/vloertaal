import { kliko } from '../echt/zalen';
import type { JSX } from 'react';

export default {
  // "de kliko": the wheelie bin — a tall green bin on two wheels, a little from the right: the body narrows
  // to the bottom, a dark green lid with a lip over the top, the handle sticking out at the back and a black wheel.
  'w.kliko': () => kliko(),
} as Record<string, () => JSX.Element>;
