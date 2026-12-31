import { natteVloer } from '../echt/tiende';
import type { JSX } from 'react';

export default {
  // "nat": wet — a tiled floor with a shining puddle on it, the yellow folding sign for a slippery floor
  // (the warning triangle with the falling figure, no text) standing in it, and drops.
  'w.nat': () => natteVloer(),
} as Record<string, () => JSX.Element>;
