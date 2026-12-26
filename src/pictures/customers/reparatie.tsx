import type { JSX } from 'react';
import { reparatie } from '../echt/vijfde';

export default {
  // "de reparatie": a repair: a hand turns the nut under a dripping tap with pliers. (Not "lekkage", the pipe
  // that leaks, or "repareren", the spanner turning a nut with an arrow.)
  'w.reparatie': reparatie,
} as Record<string, () => JSX.Element>;
